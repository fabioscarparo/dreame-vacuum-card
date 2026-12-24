// <dreame-card-map>: the interactive map element.
//
// Draws the map (vector or image) in an SVG whose viewBox is the current view,
// with HTML overlays for room labels, the picked point and the zone buttons
// (delete, resize). Handles taps, zone drawing, moving (drag inside a zone) and
// resizing (drag the corner handle, or arrow keys on it), pan (drag), zoom
// (pinch, Ctrl + wheel, double tap, buttons) and reports what the user
// picked with events:
//   room-tap   { id }          a room was tapped
//   zones-change { zones }     the drawn zones changed (mm)
//   point-change { point }     a point was picked (mm)
//   tap-undo                   the last tap was the first half of a double tap
//   obstacle-tap { id, anchor, keyboard }  an obstacle marker was tapped
// Furniture and carpets (from the map camera) are drawn on vector maps; image
// maps already show them.
// The parent owns the selection and passes it back as properties.

import { LitElement, html, svg, css, nothing, type PropertyValues } from "lit";
import { contentToMm, mmToContent, pathSvgD, rectCorners, roomAt, zoneAt, zoneFromContent, zoneFromCorners, zoneToContent, type Furniture, type MapModel, type Obstacle, type Vec } from "./model";
import { clampView, fitView, panBy, resizeView, rotate, scaleOf, toScreen, toWorld, worldBox, zoomAt, type View } from "./viewport";
import type { Mode, Point, Zone } from "../types";

export type { RoomInfo } from "../entities";
import type { RoomInfo } from "../entities";

const PALETTE = ["blue", "green", "amber", "purple", "cyan", "deep-orange", "pink", "light-green", "indigo", "teal", "lime", "orange", "light-blue", "brown"];
/** Stable color of a room, from Home Assistant's named palette. */
export const roomColor = (id: number) => `var(--${PALETTE[(Math.abs(id) - 1 + PALETTE.length) % PALETTE.length]}-color)`;

const MAX_ZOOM = 8;
const TAP_SLOP = 6;
/** Two taps make a double tap within this time (ms) and distance (px). */
const DOUBLE_TAP_MS = 400;
const DOUBLE_TAP_SLOP = 24;
export const MAX_ZONES = 5;
/** Smallest zone side, in mm. */
const MIN_ZONE = 200;
/** Arrow key step when editing a zone from the keyboard, in mm. */
const KEY_STEP = 100;

type Gesture = {
  kind: "pan" | "pinch" | "draw" | "tap" | "move" | "resize";
  start: Vec;
  last: Vec;
  dist?: number;
  moved: boolean;
  /** Zone being moved or resized. */
  index?: number;
  /** Move: the zone and the mm point under the finger when the drag started. */
  origin?: Zone;
  grab?: Point;
  /** Resize: the corner that stays still (mm). */
  fixed?: Point;
};

/** A tap on the map: when (event time, ms), where (px), and whether it picked something. */
export interface Tap {
  at: number;
  pos: Vec;
  picked: boolean;
}

/** True when a tap at `pos` completes a double tap started by `last`. */
export function isDoubleTap(last: Tap | undefined, at: number, pos: Vec): boolean {
  return !!last && at - last.at <= DOUBLE_TAP_MS && Math.hypot(pos[0] - last.pos[0], pos[1] - last.pos[1]) <= DOUBLE_TAP_SLOP;
}

/** Keeps only characters valid in an mdi icon name. */
const escapeAttr = (s: string) => s.replace(/[^a-z0-9:_-]/gi, "");

export class DreameCardMap extends LitElement {
  static properties = {
    model: { attribute: false },
    mode: { attribute: false },
    rooms: { attribute: false },
    selected: { attribute: false },
    zones: { attribute: false },
    point: { attribute: false },
    extraRotation: { attribute: false },
    insetBottom: { attribute: false },
    showPath: { attribute: false },
    showRestrictions: { attribute: false },
    showLabels: { attribute: false },
    furniture: { attribute: false },
    carpets: { attribute: false },
    obstacles: { attribute: false },
    labels: { attribute: false },
    _view: { state: true },
    _draft: { state: true },
    _edit: { state: true },
    _size: { state: true },
  };

  declare model?: MapModel;
  declare mode: Mode;
  declare rooms: RoomInfo[];
  declare selected: number[];
  declare zones: Zone[];
  declare point?: Point;
  declare extraRotation: number;
  /** Pixels at the bottom covered by the parent's overlays: the fitted map stays above them. */
  declare insetBottom: number;
  declare showPath: boolean;
  declare showRestrictions: boolean;
  declare showLabels: boolean;
  /** Furniture and carpets to draw (mm); empty to hide them. */
  declare furniture: Furniture[];
  declare carpets: number[][];
  /** Obstacle markers (mm); empty to hide them. */
  declare obstacles: Obstacle[];
  declare labels: { zoomIn: string; zoomOut: string; fit: string; deleteZone: string; editZone: string };
  declare _view?: View;
  declare _draft?: [Vec, Vec];
  /** A zone being moved or resized, shown in place of the original until the drag ends. */
  declare _edit?: { index: number; zone: Zone };
  declare _size: Vec;

  private _ro?: ResizeObserver;
  private _pointers = new Map<number, Vec>();
  private _gesture?: Gesture;
  private _lastTap?: Tap;
  private _fitted?: string;

  constructor() {
    super();
    this.mode = "all";
    this.rooms = [];
    this.selected = [];
    this.zones = [];
    this.extraRotation = 0;
    this.insetBottom = 0;
    this.showPath = true;
    this.showRestrictions = true;
    this.showLabels = true;
    this.furniture = [];
    this.carpets = [];
    this.obstacles = [];
    this.labels = { zoomIn: "+", zoomOut: "-", fit: "Fit", deleteZone: "x", editZone: "Zone" };
    this._size = [0, 0];
    // On the host, so drags that start on the SVG or on a zone handle (both capture the pointer) end up here
    this.addEventListener("pointermove", this._onMove);
    this.addEventListener("pointerup", this._onUp);
    this.addEventListener("pointercancel", this._onUp);
  }

  connectedCallback() {
    super.connectedCallback();
    this._ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width === this._size[0] && height === this._size[1]) return;
      // A zoomed view keeps its place; the whole map stays whole (a rotated tablet, a new layout)
      const zoomed = this._size[0] > 0 && this.zoomed;
      this._size = [width, height];
      if (zoomed) this._view = resizeView(this._view!, width, height);
      if (!zoomed || !this.zoomed) this._fit();
    });
    this._ro.observe(this);
  }

  disconnectedCallback() {
    this._ro?.disconnect();
    this._ro = undefined;
    this._pointers.clear();
    this._gesture = undefined;
    this._draft = undefined;
    this._edit = undefined;
    super.disconnectedCallback();
  }

  /** Total clockwise rotation: the map's own plus the configured one. */
  get rotation(): number {
    return (((this.model?.rotation ?? 0) + (this.extraRotation || 0)) % 360 + 360) % 360;
  }

  /** Map bounds after rotation, in world coordinates. */
  private get _world() {
    return this.model ? worldBox(this.model.bounds, this.rotation) : undefined;
  }

  /** Aspect ratio (width / height) the map would like, for the parent's layout. */
  get preferredAspect(): number {
    const w = this._world;
    if (!w) return 1.25;
    return Math.min(1.8, Math.max(0.8, (w.maxX - w.minX) / Math.max(1, w.maxY - w.minY)));
  }

  /** Refits the view when the map changes shape (another map, rotation), not on every new frame. */
  protected willUpdate(changed: PropertyValues) {
    if (changed.has("insetBottom") && changed.get("insetBottom") !== undefined) this._fit();
    if (changed.has("model") || changed.has("extraRotation")) {
      const key = this.model ? `${this.model.kind}:${this.rotation}:${Math.round(this.model.bounds.minX / 50)}:${Math.round(this.model.bounds.maxY / 50)}` : "";
      if (key !== this._fitted) this._fit();
    }
  }

  /** Shows the whole map. */
  fit() {
    this._fit();
  }

  /** Zooms around the centre; factor > 1 zooms in. */
  zoom(factor: number) {
    if (!this._view) return;
    this._setView(zoomAt(this._view, this._size[0], factor, [this._size[0] / 2, this._size[1] / 2], ...this._limits()));
  }

  /** The whole map fitted above the bottom inset, as a view of the full element. */
  private _fitView(): View | undefined {
    const world = this._world;
    const [w, h] = this._size;
    if (!world || !(w > 0)) return undefined;
    const inset = Math.min(this.insetBottom || 0, h * 0.4);
    const v = fitView(world, w, h - inset);
    return { ...v, h: h * (v.w / w) };
  }

  /** Resets the view to the whole map and remembers which map shape it fits. */
  private _fit() {
    const view = this._fitView();
    if (!view) return;
    this._view = view;
    this._fitted = this.model ? `${this.model.kind}:${this.rotation}:${Math.round(this.model.bounds.minX / 50)}:${Math.round(this.model.bounds.maxY / 50)}` : "";
  }

  /** Smallest and largest view width allowed (max zoom, whole map). */
  private _limits(): [number, number] {
    // A hidden map (zero size) has no fitted view: keep the current one as the limit
    const w = this._fitView()?.w ?? this._view?.w ?? 1;
    return [w / MAX_ZOOM, w];
  }

  /** Applies a view, keeping its centre on the map. */
  private _setView(v: View) {
    const world = this._world;
    this._view = world ? clampView(v, world) : v;
  }

  /** True when the view is zoomed in beyond the whole map. */
  get zoomed(): boolean {
    if (!this._view || !this._world) return false;
    return this._view.w < this._limits()[1] * 0.98;
  }

  // ---------------------------------------------------------------- coords

  /** Event position relative to the element. */
  private _local(ev: PointerEvent | WheelEvent): Vec {
    const r = this.getBoundingClientRect();
    return [ev.clientX - r.left, ev.clientY - r.top];
  }

  /** Screen point -> content coordinates. */
  private _toContent(screen: Vec): Vec {
    return rotate(toWorld(this._view!, this._size[0], screen), -this.rotation);
  }

  /** Content coordinates -> screen point. */
  private _toScreen(content: Vec): Vec {
    return toScreen(this._view!, this._size[0], rotate(content, this.rotation));
  }

  // ---------------------------------------------------------------- gestures

  /** Zones as shown: the one being edited replaced by its draft, and only in zone mode. */
  private get _shownZones(): Zone[] {
    if (this.mode !== "zone") return [];
    const e = this._edit;
    return e ? this.zones.map((z, i) => (i === e.index ? e.zone : z)) : this.zones;
  }

  /** Screen point -> robot millimetres. */
  private _toMm(screen: Vec): Point {
    const c = this._toContent(screen);
    return contentToMm(this.model!, c[0], c[1]);
  }

  /** Corners of a zone (mm, in order around it) and their screen points. */
  private _corners(z: Zone): { mm: Point[]; screen: Vec[] } {
    const mm: Point[] = [[z[0], z[1]], [z[2], z[1]], [z[2], z[3]], [z[0], z[3]]];
    return { mm, screen: mm.map((c) => this._toScreen(mmToContent(this.model!, c[0], c[1]))) };
  }

  /** Index of the corner with the largest x + y on screen (bottom right), where the resize handle sits. */
  private _handleCorner(screen: Vec[]): number {
    return screen.reduce((best, s, i) => (s[0] + s[1] > screen[best][0] + screen[best][1] ? i : best), 0);
  }

  /** First finger: move a zone, draw, or tap; second finger: pinch. */
  private _onDown = (ev: PointerEvent) => {
    if (!this._view || !this.model || ev.button > 0) return;
    if ((ev.target as Element).closest?.(".overlay-control")) return;
    (ev.currentTarget as Element).setPointerCapture?.(ev.pointerId);
    const p = this._local(ev);
    this._pointers.set(ev.pointerId, p);
    if (this._pointers.size === 2) {
      const [a, b] = [...this._pointers.values()];
      // The pinch replaces the zone being drawn, moved or resized: what is shown stays what is sent
      this._draft = undefined;
      this._edit = undefined;
      this._gesture = { kind: "pinch", start: p, last: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], dist: Math.hypot(a[0] - b[0], a[1] - b[1]), moved: true };
      return;
    }
    if (this.mode === "zone") {
      const grab = this._toMm(p);
      const index = zoneAt(this.zones, grab);
      if (index >= 0) {
        this._gesture = { kind: "move", start: p, last: p, moved: false, index, origin: this.zones[index], grab };
        return;
      }
    }
    const draw = this.mode === "zone" && this.zones.length < MAX_ZONES;
    this._gesture = { kind: draw ? "draw" : "tap", start: p, last: p, moved: false };
  };

  /** Pointer down on a resize handle: the opposite corner stays still while the handle follows the finger. */
  private _onHandleDown(ev: PointerEvent, index: number) {
    if (ev.button > 0) return;
    ev.stopPropagation();
    ev.preventDefault();
    (ev.currentTarget as Element).setPointerCapture?.(ev.pointerId);
    const { mm, screen } = this._corners(this.zones[index]);
    const fixed = mm[(this._handleCorner(screen) + 2) % 4];
    const p = this._local(ev);
    this._pointers.set(ev.pointerId, p);
    this._gesture = { kind: "resize", start: p, last: p, moved: false, index, fixed };
  }

  /** Arrow keys on a resize handle grow or shrink the zone; with Shift they move it. Steps follow the screen direction. */
  private _onHandleKey(ev: KeyboardEvent, index: number) {
    const dir: Record<string, Vec> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const d = dir[ev.key];
    if (!d) return;
    ev.preventDefault();
    const z = this.zones[index];
    const { mm, screen } = this._corners(z);
    const k = this._handleCorner(screen);
    // mm vector of one key step in the pressed screen direction
    const a = this._toMm(screen[k]);
    const b = this._toMm([screen[k][0] + d[0] * 20, screen[k][1] + d[1] * 20]);
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const step: Point = [Math.round(((b[0] - a[0]) / len) * KEY_STEP), Math.round(((b[1] - a[1]) / len) * KEY_STEP)];
    const next: Zone = ev.shiftKey
      ? [z[0] + step[0], z[1] + step[1], z[2] + step[0], z[3] + step[1]]
      : zoneFromCorners(mm[(k + 2) % 4], [mm[k][0] + step[0], mm[k][1] + step[1]], MIN_ZONE);
    this._emit("zones-change", { zones: this.zones.map((x, i) => (i === index ? next : x)) });
  }

  /** Pinch zooms; drag moves or resizes a zone, draws one, or pans (only when zoomed on touch). */
  private _onMove = (ev: PointerEvent) => {
    const g = this._gesture;
    if (!g || !this._pointers.has(ev.pointerId)) return;
    const p = this._local(ev);
    this._pointers.set(ev.pointerId, p);
    if (g.kind === "pinch" && this._pointers.size >= 2) {
      const [a, b] = [...this._pointers.values()];
      const mid: Vec = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      const dist = Math.hypot(a[0] - b[0], a[1] - b[1]);
      let v = panBy(this._view!, this._size[0], mid[0] - g.last[0], mid[1] - g.last[1]);
      if (g.dist && dist > 0) v = zoomAt(v, this._size[0], dist / g.dist, mid, ...this._limits());
      this._setView(v);
      g.last = mid;
      g.dist = dist;
      ev.preventDefault();
      return;
    }
    if (!g.moved && Math.hypot(p[0] - g.start[0], p[1] - g.start[1]) < TAP_SLOP) return;
    g.moved = true;
    if (g.kind === "move" && g.origin && g.grab && g.index !== undefined) {
      const at = this._toMm(p);
      const dx = at[0] - g.grab[0];
      const dy = at[1] - g.grab[1];
      const z = g.origin;
      this._edit = { index: g.index, zone: [z[0] + dx, z[1] + dy, z[2] + dx, z[3] + dy] };
    } else if (g.kind === "resize" && g.fixed && g.index !== undefined) {
      this._edit = { index: g.index, zone: zoneFromCorners(g.fixed, this._toMm(p), MIN_ZONE) };
    } else if (g.kind === "draw") {
      this._draft = [this._toContent(g.start), this._toContent(p)];
    } else {
      if (g.kind === "tap") g.kind = "pan";
      // At full view a pan has nowhere to go: let the page scroll instead
      if (!this.zoomed && ev.pointerType === "touch") return;
      this._setView(panBy(this._view!, this._size[0], p[0] - g.last[0], p[1] - g.last[1]));
    }
    g.last = p;
  };

  /** Ends the gesture: commits a moved, resized or drawn zone (at least 20 cm a side), or handles a tap. */
  private _onUp = (ev: PointerEvent) => {
    const g = this._gesture;
    this._pointers.delete(ev.pointerId);
    if (!g) return;
    if (g.kind === "pinch") {
      if (this._pointers.size === 0) this._gesture = undefined;
      else {
        const [p] = [...this._pointers.values()];
        this._gesture = { kind: "pan", start: p, last: p, moved: true };
      }
      return;
    }
    this._gesture = undefined;
    if (ev.type === "pointercancel") {
      this._draft = undefined;
      this._edit = undefined;
      return;
    }
    if (g.kind === "move" || g.kind === "resize") {
      const edit = this._edit;
      this._edit = undefined;
      if (g.moved && edit) this._emit("zones-change", { zones: this.zones.map((z, i) => (i === edit.index ? edit.zone : z)) });
      return;
    }
    if (g.kind === "draw" && g.moved && this._draft) {
      const [a, b] = this._draft;
      this._draft = undefined;
      const zone = zoneFromContent(this.model!, a, b);
      if (zone[2] - zone[0] >= 200 && zone[3] - zone[1] >= 200) {
        this._emit("zones-change", { zones: [...this.zones, zone] });
      }
      return;
    }
    if (g.moved) this._lastTap = undefined;
    else this._onTap(g.start, ev.timeStamp);
  };

  /**
   * A single tap picks at once, without waiting for a second one. When the second one comes,
   * the pick is taken back and the map zooms in. Zones are drawn by dragging: no taps there.
   */
  private _onTap(pos: Vec, at: number) {
    if (this.mode === "zone") return;
    const last = this._lastTap;
    if (!isDoubleTap(last, at, pos)) {
      this._lastTap = { at, pos, picked: this._pick(pos) };
      return;
    }
    this._lastTap = undefined;
    if (last!.picked) this._emit("tap-undo", undefined);
    this._setView(zoomAt(this._view!, this._size[0], 2, pos, ...this._limits()));
  }

  /** Plain wheel scrolls the dashboard; trackpad pinch (ctrlKey) or Ctrl/Cmd + wheel zooms the map. */
  private _onWheel = (ev: WheelEvent) => {
    if (!this._view || !(ev.ctrlKey || ev.metaKey)) return;
    ev.preventDefault();
    const factor = Math.exp(-ev.deltaY * (ev.deltaMode === 1 ? 0.05 : 0.0025));
    this._setView(zoomAt(this._view, this._size[0], factor, this._local(ev), ...this._limits()));
  };

  /** Picks a point (spot, go to) or a room (other modes); false when there is nothing to pick. */
  private _pick(screen: Vec): boolean {
    const model = this.model!;
    const c = this._toContent(screen);
    if (this.mode === "spot" || this.mode === "goto") {
      this._emit("point-change", { point: contentToMm(model, c[0], c[1]) });
      return true;
    }
    const id = roomAt(model, c[0], c[1]);
    if (id === undefined || this.rooms.find((r) => r.id === id)?.hidden) return false;
    this._emit("room-tap", { id });
    return true;
  }

  /** Dispatches a composed event to the card. */
  private _emit(type: string, detail: unknown) {
    this.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
  }

  // ---------------------------------------------------------------- render

  static styles = css`
    :host {
      display: block;
      position: relative;
      overflow: hidden;
      user-select: none;
      -webkit-user-select: none;
      touch-action: pan-y;
      border-radius: var(--ha-border-radius-lg, 12px);
      --map-accent: var(--card-accent, var(--primary-color));
    }
    :host([interactive]) {
      touch-action: none;
    }
    svg.map {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      display: block;
    }
    .floor {
      fill: var(--disabled-color, #bdbdbd);
      opacity: 0.45;
    }
    .walls {
      fill: var(--primary-text-color);
      opacity: 0.55;
    }
    .room {
      fill: var(--room-color);
      opacity: 0.4;
      transition: opacity var(--ha-animation-duration-fast, 150ms) ease-in-out;
    }
    :host([mode="rooms"]) .room {
      opacity: 0.22;
    }
    :host([mode="rooms"]) .room.selected,
    .room.selected {
      opacity: 0.8;
    }
    .room.hidden-room {
      opacity: 0.08;
    }
    .room.current {
      opacity: 0.6;
    }
    /* Cleaning path: white, like the Dreame app; themes can change it with --dreame-card-path-color */
    .path {
      fill: none;
      stroke: var(--dreame-card-path-color, var(--dreame-vacuum-card-path-color, #fff));
      stroke-opacity: 0.9;
      stroke-width: 1.5;
      stroke-linejoin: round;
      stroke-linecap: round;
    }
    .carpet {
      fill: var(--primary-text-color);
      fill-opacity: 0.07;
      stroke: var(--primary-text-color);
      stroke-opacity: 0.3;
      stroke-width: 1;
      stroke-dasharray: 3 2;
    }
    .furniture {
      fill: var(--card-background-color, #fff);
      fill-opacity: 0.55;
      stroke: var(--primary-text-color);
      stroke-opacity: 0.35;
      stroke-width: 1;
      stroke-linejoin: round;
    }
    /* Obstacle markers: warning when the robot avoids them, grey when ignored */
    .obstacle {
      position: absolute;
      transform: translate(-50%, -50%);
      pointer-events: auto;
      width: 22px;
      height: 22px;
      padding: 0;
      border: 2px solid var(--card-background-color, #fff);
      border-radius: 50%;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      background: var(--warning-color, #ffa600);
      color: var(--text-primary-color, #fff);
      --mdc-icon-size: 12px;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
    }
    .obstacle.ignored {
      background: var(--state-inactive-color, #9e9e9e);
    }
    .obstacle::before {
      content: "";
      position: absolute;
      inset: -9px;
    }
    .obstacle:focus-visible {
      outline: 2px solid var(--map-accent);
      outline-offset: 2px;
    }
    .nogo {
      fill: var(--error-color, #db4437);
      fill-opacity: 0.14;
      stroke: var(--error-color, #db4437);
      stroke-width: 1.5;
    }
    .nomop {
      fill: var(--info-color, #039be5);
      fill-opacity: 0.14;
      stroke: var(--info-color, #039be5);
      stroke-width: 1.5;
    }
    .vwall {
      stroke: var(--error-color, #db4437);
      stroke-width: 2.5;
      stroke-linecap: round;
    }
    .active-zone {
      fill: var(--map-accent);
      fill-opacity: 0.12;
      stroke: var(--map-accent);
      stroke-width: 1.5;
      stroke-dasharray: 4 3;
    }
    .zone {
      fill: var(--map-accent);
      fill-opacity: 0.18;
      stroke: var(--map-accent);
      stroke-width: 2;
    }
    .zone.draft,
    .zone.editing {
      stroke-dasharray: 5 4;
    }
    :host([mode="zone"]) .zone {
      cursor: move;
    }
    .charger-base {
      fill: var(--card-background-color, #fff);
      stroke: var(--success-color, #43a047);
      stroke-width: 2;
    }
    .charger-bolt {
      fill: var(--success-color, #43a047);
    }
    .robot-body {
      fill: var(--card-background-color, #fff);
      stroke: var(--map-accent);
      stroke-width: 2.5;
    }
    .robot-lidar {
      fill: var(--map-accent);
    }
    .labels {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    .label {
      position: absolute;
      transform: translate(-50%, -50%);
      display: flex;
      align-items: center;
      gap: 4px;
      max-width: 140px;
      padding: 2px 8px 2px 4px;
      box-sizing: border-box;
      border-radius: var(--ha-border-radius-pill, 9999px);
      background: var(--card-background-color, #fff);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
      font-size: var(--ha-font-size-xs, 10px);
      font-weight: var(--ha-font-weight-medium, 500);
      line-height: 16px;
      color: var(--primary-text-color);
      white-space: nowrap;
      --mdc-icon-size: 14px;
    }
    .label.icon-only {
      padding: 2px;
    }
    .label .name {
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .label ha-icon {
      flex: none;
      color: var(--room-color);
    }
    .label .order {
      flex: none;
      min-width: 16px;
      height: 16px;
      padding: 0 3px;
      box-sizing: border-box;
      border-radius: var(--ha-border-radius-pill, 9999px);
      background: var(--map-accent);
      color: var(--text-primary-color, #fff);
      text-align: center;
      font-size: 10px;
      line-height: 16px;
    }
    .pin {
      position: absolute;
      transform: translate(-50%, -100%);
      color: var(--map-accent);
      --mdc-icon-size: 32px;
      filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.3));
    }
    .zone-delete {
      position: absolute;
      transform: translate(-50%, -50%);
      pointer-events: auto;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      border: none;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      background: var(--map-accent);
      color: var(--text-primary-color, #fff);
      --mdc-icon-size: 16px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
    }
    /* Resize handle: 28 px visible, 44 px to touch */
    .zone-handle {
      position: absolute;
      transform: translate(-50%, -50%);
      pointer-events: auto;
      touch-action: none;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      border: 2px solid var(--map-accent);
      padding: 0;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: nwse-resize;
      background: var(--card-background-color, #fff);
      color: var(--map-accent);
      --mdc-icon-size: 16px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
    }
    .zone-handle::before,
    .zone-delete::before {
      content: "";
      position: absolute;
      inset: -8px;
    }
    .zone-handle:focus-visible,
    .zone-delete:focus-visible {
      outline: 2px solid var(--primary-text-color);
      outline-offset: 2px;
    }
    .controls {
      position: absolute;
      top: var(--ha-space-2, 8px);
      right: var(--ha-space-2, 8px);
      display: flex;
      flex-direction: column;
      gap: var(--ha-space-1, 4px);
    }
    .controls button {
      width: 36px;
      height: 36px;
      border-radius: var(--ha-border-radius-md, 8px);
      border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      padding: 0;
      --mdc-icon-size: 20px;
    }
    @media (hover: hover) and (pointer: fine) {
      .controls button:hover {
        background: color-mix(in srgb, var(--primary-text-color) 6%, var(--card-background-color, #fff));
      }
    }
    .controls button:focus-visible {
      outline: 2px solid var(--map-accent);
      outline-offset: 1px;
    }
    @media (prefers-reduced-motion: reduce) {
      .room {
        transition: none;
      }
    }
  `;

  /** Mirrors mode and interactivity to attributes, for CSS (touch-action, room opacity). */
  protected updated() {
    this.setAttribute("mode", this.mode);
    this.toggleAttribute("interactive", this.mode === "zone" || this.mode === "spot" || this.mode === "goto" || this.zoomed);
  }

  render() {
    const model = this.model;
    const view = this._view;
    if (!model || !view) return html``;
    const rot = this.rotation;
    return html`
      <svg
        class="map"
        viewBox="${view.x} ${view.y} ${view.w} ${view.h}"
        preserveAspectRatio="xMidYMid meet"
        @pointerdown=${this._onDown}
        @wheel=${this._onWheel}
        aria-hidden="true"
      >
        <g transform="rotate(${rot})">${model.kind === "vector" ? this._vector(model) : this._image(model)}${this._overlays(model)}</g>
      </svg>
      ${this._labels(model)}
      <div class="controls overlay-control">
        <button @click=${() => this.zoom(1.6)} aria-label=${this.labels.zoomIn} title=${this.labels.zoomIn}><ha-icon icon="mdi:plus"></ha-icon></button>
        <button @click=${() => this.zoom(1 / 1.6)} aria-label=${this.labels.zoomOut} title=${this.labels.zoomOut}><ha-icon icon="mdi:minus"></ha-icon></button>
        <button @click=${() => this.fit()} aria-label=${this.labels.fit} title=${this.labels.fit}><ha-icon icon="mdi:fit-to-screen-outline"></ha-icon></button>
      </div>
    `;
  }

  /** SVG of a vector map: floor, rooms, walls, restrictions, path, charger, robot. */
  private _vector(m: Extract<MapModel, { kind: "vector" }>) {
    const ps = m.pixelSize;
    const sel = new Set(this.selected);
    const hidden = new Set(this.rooms.filter((r) => r.hidden).map((r) => r.id));
    const poly = (pts: number[]) => pts.join(" ");
    return svg`
      <g transform="scale(${ps})" shape-rendering="crispEdges">
        <path class="floor" d=${m.floor}></path>
        ${m.segments.map(
          (s) => svg`<path class="room ${sel.has(s.id) ? "selected" : ""} ${hidden.has(s.id) ? "hidden-room" : ""}" style="--room-color:${roomColor(s.id)}" d=${s.d}></path>`,
        )}
        <path class="walls" d=${m.walls}></path>
      </g>
      ${this._extras(m)}
      ${this.showRestrictions
        ? svg`
          ${m.noGo.map((p) => svg`<polygon class="nogo" vector-effect="non-scaling-stroke" points=${poly(p)}></polygon>`)}
          ${m.noMop.map((p) => svg`<polygon class="nomop" vector-effect="non-scaling-stroke" points=${poly(p)}></polygon>`)}
          ${m.virtualWalls.map((p) => svg`<line class="vwall" vector-effect="non-scaling-stroke" x1=${p[0]} y1=${p[1]} x2=${p[2]} y2=${p[3]}></line>`)}`
        : nothing}
      ${m.activeZones.map((p) => svg`<polygon class="active-zone" vector-effect="non-scaling-stroke" points=${poly(p)}></polygon>`)}
      ${this.showPath && m.paths.length ? this._path(m.paths) : nothing}
      ${m.charger ? this._charger(m.charger.x, m.charger.y, this._markerScale(15, 9)) : nothing}
      ${m.robot ? this._robot(m.robot.x, m.robot.y, m.robot.angle, this._markerScale(17, 10)) : nothing}
    `;
  }

  /** Cleaning path as one white line of constant width on screen. */
  private _path(paths: number[][]) {
    const d = pathSvgD(paths);
    return d ? svg`<path class="path" vector-effect="non-scaling-stroke" d=${d}></path>` : nothing;
  }

  /** Carpets and furniture, under the path and the robot. */
  private _extras(m: MapModel) {
    const toPoints = (mm: number[]) => {
      const out: number[] = [];
      for (let i = 0; i + 1 < mm.length; i += 2) out.push(...mmToContent(m, mm[i], mm[i + 1]));
      return out.join(" ");
    };
    return svg`
      ${this.carpets.map((c) => svg`<polygon class="carpet" vector-effect="non-scaling-stroke" points=${toPoints(c)}></polygon>`)}
      ${this.furniture.map(
        (f) => svg`<polygon class="furniture" vector-effect="non-scaling-stroke" points=${toPoints(rectCorners(f.x, f.y, f.w, f.h, f.angle).flat())}>${f.type ? svg`<title>${f.type}</title>` : nothing}</polygon>`,
      )}`;
  }

  /** SVG of an image map: the integration's own rendering. */
  private _image(m: Extract<MapModel, { kind: "image" }>) {
    return svg`<image href=${m.url} x="0" y="0" width=${m.width} height=${m.height}></image>`;
  }

  /** Scale for a marker of real radius `r` (content units) so it is at least `minPx` on screen. */
  private _markerScale(r: number, minPx: number): number {
    const px = r * scaleOf(this._view!, this._size[0]);
    return px >= minPx ? 1 : minPx / Math.max(px, 0.001);
  }

  /** Charger marker at real size (about 30 cm, larger when zoomed out), kept upright on screen. */
  private _charger(x: number, y: number, k: number) {
    return svg`
      <g transform="translate(${x} ${y}) rotate(${-this.rotation}) scale(${k})">
        <circle class="charger-base" vector-effect="non-scaling-stroke" r="15"></circle>
        <path class="charger-bolt" transform="translate(-9 -9) scale(0.75)" d="M7,2V13H10V22L17,10H13L17,2H7Z"></path>
      </g>`;
  }

  /** Robot marker at real size (about 35 cm, larger when zoomed out); the lidar dot shows the heading. */
  private _robot(x: number, y: number, angle: number, k: number) {
    return svg`
      <g transform="translate(${x} ${y}) rotate(${angle}) scale(${k})">
        <circle class="robot-body" vector-effect="non-scaling-stroke" r="17"></circle>
        <circle class="robot-lidar" cx="0" cy="-8" r="5.5"></circle>
      </g>`;
  }

  /** Picked zones (zone mode only) and the zone being drawn. */
  private _overlays(model: MapModel) {
    const zones = this._shownZones.map(
      (z, i) => svg`<polygon class="zone ${this._edit?.index === i ? "editing" : ""}" vector-effect="non-scaling-stroke" points=${zoneToContent(model, z).join(" ")}></polygon>`,
    );
    let draft = svg``;
    if (this._draft) {
      const z = zoneFromContent(model, this._draft[0], this._draft[1]);
      draft = svg`<polygon class="zone draft" vector-effect="non-scaling-stroke" points=${zoneToContent(model, z).join(" ")}></polygon>`;
    }
    return svg`${zones}${draft}`;
  }

  /** HTML overlays: room labels (names only where they fit), the picked point, and each zone's delete button and resize handle. */
  private _labels(model: MapModel) {
    const view = this._view!;
    const scale = scaleOf(view, this._size[0]);
    const selOrder = new Map(this.selected.map((id, i) => [id, i + 1]));
    const mids = new Map<number, { mid: Vec; size?: Vec }>();
    if (model.kind === "vector") for (const s of model.segments) mids.set(s.id, { mid: s.mid, size: s.size });
    else for (const r of model.rooms) mids.set(r.id, { mid: r.mid });
    const labels = this.showLabels
      ? this.rooms.map((room) => {
          const at = mids.get(room.id);
          if (!at || room.hidden) return nothing;
          const [sx, sy] = this._toScreen(at.mid);
          if (sx < -40 || sy < -20 || sx > this._size[0] + 40 || sy > this._size[1] + 20) return nothing;
          const order = selOrder.get(room.id);
          // The image already has the integration's own labels: add only the selection order
          if (model.kind === "image" && !order) return nothing;
          const rotated = this.rotation % 180 ? at.size?.[1] : at.size?.[0];
          const roomPx = rotated ? rotated * scale : 999;
          const showName = roomPx > 70;
          const icon = room.icon && /^mdi:[a-z0-9-]+$/.test(room.icon) ? room.icon : "mdi:home-outline";
          return html`<div class="label ${showName || order ? "" : "icon-only"}" style="left:${sx}px;top:${sy}px;--room-color:${roomColor(room.id)}">
            ${order ? html`<span class="order">${order}</span>` : html`<ha-icon icon=${escapeAttr(icon)}></ha-icon>`}
            ${showName ? html`<span class="name">${room.name}</span>` : nothing}
          </div>`;
        })
      : [];
    // Delete at the top right corner on screen, resize handle at the bottom right
    const zoneButtons = this._shownZones.map((z, i) => {
      const { screen } = this._corners(z);
      const del = screen.reduce((a, b) => (b[0] - b[1] > a[0] - a[1] ? b : a));
      const grip = screen[this._handleCorner(screen)];
      return html`<button
          class="zone-delete overlay-control"
          style="left:${del[0]}px;top:${del[1]}px"
          aria-label=${this.labels.deleteZone}
          title=${this.labels.deleteZone}
          @pointerdown=${(e: Event) => e.stopPropagation()}
          @click=${() => this._emit("zones-change", { zones: this.zones.filter((_, j) => j !== i) })}
        ><ha-icon icon="mdi:close"></ha-icon></button>
        <button
          class="zone-handle overlay-control"
          style="left:${grip[0]}px;top:${grip[1]}px"
          aria-label=${this.labels.editZone}
          title=${this.labels.editZone}
          @pointerdown=${(e: PointerEvent) => this._onHandleDown(e, i)}
          @keydown=${(e: KeyboardEvent) => this._onHandleKey(e, i)}
        ><ha-icon icon="mdi:arrow-top-left-bottom-right"></ha-icon></button>`;
    });
    let pin = html``;
    if (this.point && (this.mode === "spot" || this.mode === "goto")) {
      const [sx, sy] = this._toScreen(mmToContent(model, this.point[0], this.point[1]));
      pin = html`<ha-icon class="pin" style="left:${sx}px;top:${sy}px" icon=${this.mode === "goto" ? "mdi:map-marker" : "mdi:map-marker-radius"}></ha-icon>`;
    }
    // Obstacles only where they don't get in the way of picking a point or a zone
    const obstacles = this.mode === "all" || this.mode === "rooms"
      ? this.obstacles.map((o) => {
          const [sx, sy] = this._toScreen(mmToContent(model, o.x, o.y));
          if (sx < 0 || sy < 0 || sx > this._size[0] || sy > this._size[1]) return nothing;
          const label = [o.type, o.room].filter(Boolean).join(", ");
          return html`<button
            class="obstacle overlay-control ${o.ignored ? "ignored" : ""}"
            style="left:${sx}px;top:${sy}px"
            aria-label=${label}
            title=${label}
            @pointerdown=${(e: Event) => e.stopPropagation()}
            @click=${(e: MouseEvent) => this._emit("obstacle-tap", { id: o.id, anchor: e.currentTarget, keyboard: e.detail === 0 })}
          ><ha-icon icon=${o.picture ? "mdi:camera-outline" : "mdi:alert-outline"}></ha-icon></button>`;
        })
      : [];
    return html`<div class="labels">${obstacles}${labels}${pin}${zoneButtons}</div>`;
  }
}
