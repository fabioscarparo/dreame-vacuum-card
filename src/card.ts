// <dreame-card>: the Lovelace card for a Dreame robot (Tasshack dreame-vacuum).
//
// Layout, top to bottom (each part can be hidden with `hide`):
//   header   tile-style: icon tinted by state, name, status line, battery
//   alerts   errors, warnings, maintenance, offline
//   status   chips: progress, area, time, room, station activity, drying
//   map      interactive map (vector from camera.*_map_data, or the image
//            of camera.*_map with calibration points as a fallback)
//   modes    whole home, rooms, zone, spot, go to
//   quick    cleaning settings in use right now (mode, suction, water...)
//   actions  start/pause/resume (by mode), stop, dock, locate
//   menu     opens the sheets: cleaning, rooms, station, maintenance,
//            settings, history
//
// Re-renders only when an entity of the robot, the registry, the language or
// the theme changes. Changes sent to the robot show at once (optimistic) and
// fall back to the real state after 5 s if it doesn't follow.

import { LitElement, html, nothing, type TemplateResult } from "lit";
import { cardStyles, menuStyles } from "./styles";
import { t as translate, type StringKey } from "./localize";
import { DOMAIN, displayChanged, entityLabel, firstDevice, floorOf, hasValue, isUsable, listRooms, resolve, RUNNING, type Resolved } from "./entities";
import { MapLoader } from "./map/loader";
import { buildImageMap, readCarpets, readFurniture, readObstacles, type Furniture, type ImageMap, type MapModel, type Obstacle } from "./map/model";
import { worldBox } from "./map/viewport";
import { MAX_ZONES, roomColor, type RoomInfo } from "./map/map-view";
import { numberInput, onKey, selectPill } from "./controls";
import { HAS_POPOVER, Popover } from "./popover";
import { REMOTE_MOVES, RemoteController, type RemoteDir } from "./remote";
import { buildDebugInfo, downloadJson } from "./debug";
import { lockPage, onStripPointerDown, onStripPointerMove, onStripPointerUp, onStripScroll, unlockPage, updateFade, wheelToHorizontal } from "./scroll";
import { CONSUMABLES, consumablePart, maintenancePart, partText, uniqueParts } from "./consumables";
import {
  QUICK,
  SHEETS,
  cleaningSheet,
  historySheet,
  maintenanceSheet,
  remoteSheet,
  roomsSheet,
  settingsSheet,
  stationSheet,
  type SheetHost,
  type SheetName,
} from "./sheets";
import { ALL_MODES, type CardConfig, type HassEntity, type HomeAssistant, type Mode, type Point, type Section, type Zone } from "./types";

declare const __VERSION__: string;
export const VERSION = typeof __VERSION__ !== "undefined" ? __VERSION__ : "dev";
export const CARD_TYPE = "dreame-card";
export const EDITOR_TYPE = "dreame-card-editor";
/** Where users report problems, with the bug report form preselected. */
export const ISSUE_URL = "https://github.com/fabioscarparo/dreame-vacuum-card/issues/new?template=bug_report.yml";

const HA_COLORS = new Set([
  "primary", "accent", "red", "pink", "purple", "deep-purple", "indigo", "blue", "light-blue", "cyan", "teal", "green",
  "light-green", "lime", "yellow", "amber", "orange", "deep-orange", "brown", "light-grey", "grey", "dark-grey", "blue-grey",
  "black", "white", "disabled",
]);
/** A Home Assistant color name becomes its theme variable; anything else is used as is. */
const colorVar = (c: string) => (HA_COLORS.has(c) ? `var(--${c}-color)` : c);

const MODE_ICONS: Record<Mode, string> = {
  all: "mdi:home-outline",
  rooms: "mdi:floor-plan",
  zone: "mdi:selection-drag",
  spot: "mdi:target",
  goto: "mdi:map-marker-outline",
};

const NO_ERROR = new Set(["no_error", "none", "0", ""]);
const IDLE = new Set(["idle", "completed", "complete", "off", "standby", "no_task", "not_performed", "drying_complete"]);
const TANK_OK = new Set(["installed", "enabled", "normal", "ok", "sufficient", "available", "idle"]);
const TANK_KEYS = ["sensor.clean_water_tank_status", "sensor.dirty_water_tank_status", "sensor.dust_bag_status", "sensor.detergent_status"];
const PENDING_MS = 5000;
/** One empty list for hidden layers, so the map sees the same value every render. */
const NONE: never[] = [];
/** Height of the band at the bottom of the map kept free for the room strip or the hint, in px. */
const MAP_BOTTOM_BAND = 48;
const DEBOUNCE_MS = 700;

/** Battery icon for a level (0-100) and charging state, from the MDI set Home Assistant ships. */
function batteryIcon(level: number, charging: boolean): string {
  if (!Number.isFinite(level)) return "mdi:battery-unknown";
  const r = Math.round(level / 10) * 10;
  if (charging) return r >= 100 ? "mdi:battery-charging-100" : r <= 0 ? "mdi:battery-charging-outline" : `mdi:battery-charging-${r}`;
  return r >= 100 ? "mdi:battery" : r <= 0 ? "mdi:battery-outline" : `mdi:battery-${r}`;
}

interface Alert {
  type: "error" | "warning" | "info";
  icon: string;
  title: string;
  text?: string;
  entity?: string;
  action?: { label: string; run: () => void };
}

export class DreameCard extends LitElement implements SheetHost {
  static styles = [cardStyles, menuStyles];
  static properties = { layout: { reflect: true } };

  /** Set by Home Assistant to where the card is: "panel" when it is the only one of the page. */
  declare layout?: string;

  /** The visual editor. */
  static getConfigElement() {
    return document.createElement(EDITOR_TYPE);
  }

  /** Config for the card picker preview: the first robot of the integration. */
  static getStubConfig(hass: HomeAssistant) {
    const device = firstDevice(hass);
    return device ? { device_id: device } : {};
  }

  res: Resolved = { deviceName: "", global: new Map(), rooms: new Map(), all: [] };
  confirming?: string;
  expanded = new Set<string>();

  private _config?: CardConfig;
  private _hass?: HomeAssistant;
  private _mode: Mode = "all";
  private _selected: number[] = [];
  private _zones: Zone[] = [];
  private _point?: Point;
  /** Mode and targets before the last tap on the map, to take it back if it starts a double tap. */
  private _beforeTap?: { mode: Mode; selected: number[]; point?: Point };
  /** The floor the selection was made on (see floorOf). */
  private _floor?: string;
  private _repeats = 1;
  private _sheet?: SheetName;
  private _pending = new Map<string, { value: string; until: number }>();
  private _drafts = new Map<string, { value: number; timer: number }>();
  private _loader = new MapLoader(() => this.requestUpdate());
  private _image?: { url: string; width: number; height: number };
  private _imageLoading?: string;
  private _imageModel?: { key: HassEntity; image: object; model?: ImageMap };
  /** Option list of the select being changed. */
  private _options = new Popover(this, "select-menu");
  remoteDir?: RemoteDir;
  remoteFast = false;
  private _remote = new RemoteController(
    (move) => this._sendRemoteMove(move),
    400,
    (err) => this._handleRemoteError(err),
  );
  private _pendingExpiryTimer?: ReturnType<typeof setTimeout>;
  /** Photo and details of the obstacle tapped on the map. */
  private _obstaclePop = new Popover(this, "obstacle-pop", 240);
  private _extrasCache?: { key?: HassEntity; furniture: Furniture[]; carpets: number[][]; obstacles: Obstacle[] };
  /** Room the order strip last scrolled to, so it scrolls again only when the robot moves on. */
  private _stripRoom?: string;
  /** Sheet shown at the last render, to react when the user switches to another one. */
  private _shownSheet?: SheetName;

  // ---------------------------------------------------------------- config and hass

  /** Validates and stores the YAML config. */
  setConfig(config: CardConfig) {
    if (!config) throw new Error("Invalid configuration");
    if (config.modes && (!Array.isArray(config.modes) || config.modes.some((m) => !ALL_MODES.includes(m)))) {
      throw new Error(`modes must be a list of: ${ALL_MODES.join(", ")}`);
    }
    const targetChanged = !!this._config && (this._config.device_id !== config.device_id || this._config.entity !== config.entity);
    this._config = { ...config };
    this._mode = config.default_mode && ALL_MODES.includes(config.default_mode) ? config.default_mode : (config.modes?.[0] ?? "all");
    if (targetChanged) this._resetRobotState();
    if (config.color) this.style.setProperty("--card-accent", colorVar(config.color));
    else this.style.removeProperty("--card-accent");
    if (this._hass) {
      this.res = resolve(this._hass, this._config);
      this._syncMap();
    }
    this.requestUpdate();
  }

  /** Clears robot-specific UI state when the card is pointed at another device. */
  private _resetRobotState() {
    if (this.isConnected) {
      this._options.close();
      this._obstaclePop.close();
    }
    this._remoteHalt(false);
    this._sheet = undefined;
    this._shownSheet = undefined;
    this._stripRoom = undefined;
    this.confirming = undefined;
    this.expanded.clear();
    this._selected = [];
    this._zones = [];
    this._point = undefined;
    this._beforeTap = undefined;
    this._floor = undefined;
    this._repeats = 1;
    this._pending.clear();
    if (this._pendingExpiryTimer !== undefined) {
      clearTimeout(this._pendingExpiryTimer);
      this._pendingExpiryTimer = undefined;
    }
    for (const d of this._drafts.values()) window.clearTimeout(d.timer);
    this._drafts.clear();
    this._image = undefined;
    this._imageLoading = undefined;
    this._imageModel = undefined;
    this._extrasCache = undefined;
    this._loader.reset();
  }

  /** Receives every state change of the instance; redraws only when the robot's data changed. */
  set hass(hass: HomeAssistant) {
    const old = this._hass;
    this._hass = hass;
    if (!this._config) return;
    if (!old || old.entities !== hass.entities || old.devices !== hass.devices) this.res = resolve(hass, this._config);
    this._followFloor();
    this._dropSettledPending();
    this._syncMap();
    if (!old || this._changed(old, hass)) this.requestUpdate();
  }

  /**
   * Rooms, zones and the point belong to one floor, and room ids repeat on every
   * floor: forget them when the robot's map changes, from the card or by itself.
   */
  private _followFloor() {
    const floor = floorOf(this.vacuum);
    if (floor === undefined) return;
    if (this._floor !== undefined && floor !== this._floor) this._clearSelection();
    this._floor = floor;
  }

  /**
   * Feeds the latest map URL and frame key to the loader (or image fallback). Only while the
   * card is on the page: Home Assistant keeps updating cards hidden by a visibility condition.
   */
  private _syncMap() {
    const hass = this._hass;
    if (!hass || !this._config || !this.isConnected) return;
    const mapData = this.st(this.eid("camera.map_data"));
    const picture: string | undefined = hasValue(mapData) ? mapData.attributes.entity_picture : undefined;
    const frame = this.mapCamera?.attributes.frame_id;
    const key = picture ? `${picture}#${frame ?? mapData?.last_updated ?? ""}` : undefined;
    const v = this.vacuum;
    const area = Number(this.st(this.eid("sensor.cleaned_area"))?.state);
    const keepPath = !!v && RUNNING.has(v.state) && Number.isFinite(area) && area > 0;
    this._loader.update(hass, picture, key, keepPath);
    if (this._usesImage()) this._loadImage();
  }

  private _onVisibility = () => {
    if (document.visibilityState === "visible") this._syncMap();
  };

  /** Resumes map updates when the card is attached or the tab returns to the foreground. */
  connectedCallback() {
    super.connectedCallback();
    document.addEventListener("visibilitychange", this._onVisibility);
    window.addEventListener("resize", this._measureScreen);
    this._syncMap();
  }

  /** The last hass object received. */
  get hass(): HomeAssistant {
    return this._hass!;
  }

  /** True when something the card shows differs between two hass objects. */
  private _changed(old: HomeAssistant, hass: HomeAssistant): boolean {
    if (displayChanged(old, hass) || old.themes !== hass.themes) return true;
    return this.res.all.some((id) => old.states[id] !== hass.states[id]) || (!!this.res.vacuum && old.states[this.res.vacuum] !== hass.states[this.res.vacuum]);
  }

  /** Stops map downloads and pending number changes when the card leaves the page. */
  disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener("visibilitychange", this._onVisibility);
    window.removeEventListener("resize", this._measureScreen);
    // Out of the page the sheet would lose its place on top: close it
    if (this._sheet) this._closeSheet();
    unlockPage(this);
    this._remoteHalt(true);
    this._loader.dispose();
    this._imageLoading = undefined;
    for (const d of this._drafts.values()) window.clearTimeout(d.timer);
    this._drafts.clear();
    this._pending.clear();
    if (this._pendingExpiryTimer !== undefined) {
      clearTimeout(this._pendingExpiryTimer);
      this._pendingExpiryTimer = undefined;
    }
  }

  /**
   * In a panel view, the height from the card's top to the bottom of the window, for the wide
   * layout (see styles.ts). Measured, because the header above can be hidden (kiosk mode).
   */
  private _measureScreen = () => {
    if (this.layout !== "panel") return;
    const height = Math.round(window.innerHeight - this.getBoundingClientRect().top - window.scrollY);
    this.style.setProperty("--screen-height", `${height}px`);
  };

  /** Masonry height in rows of about 50 px. */
  getCardSize() {
    return 9;
  }

  /** Sections grid: full width by default, half at least. */
  getGridOptions() {
    return { columns: 12, min_columns: 6 };
  }

  // ---------------------------------------------------------------- host API (rows and sheets)

  /** Card string in the user's language. */
  t(key: StringKey, vars?: Record<string, string | number>) {
    return translate(this._hass, key, vars);
  }

  /** State object of an entity id. */
  st(id?: string): HassEntity | undefined {
    return id ? this._hass?.states[id] : undefined;
  }

  /** Robot-wide entity id for "domain.translation_key". */
  eid(key: string): string | undefined {
    return this.res.global.get(key);
  }

  /** Per-room entity id for "domain.translation_key". */
  roomEntity(roomId: number, key: string): string | undefined {
    return this.res.rooms.get(roomId)?.get(key);
  }

  /** The vacuum entity's state. */
  get vacuum(): HassEntity | undefined {
    return this.st(this.res.vacuum);
  }

  /** The camera with the rendered map (calibration, history and obstacle pictures). */
  get mapCamera(): HassEntity | undefined {
    return this.st(this.eid("camera.map"));
  }

  /** Value to show: a debounced number, a value just sent, or the state. */
  value(id: string): string | undefined {
    const draft = this._drafts.get(id);
    if (draft) return String(draft.value);
    const p = this._pending.get(id);
    if (p && p.until > Date.now()) return p.value;
    return this.st(id)?.state;
  }

  /** Entity name without the robot (and room) name. */
  label(id: string, roomName?: string): string {
    return entityLabel(this.st(id), this.res.deviceName, roomName);
  }

  /** State or option translated by Home Assistant, with the raw value as fallback. */
  fmt(st: HassEntity, state?: string): string {
    try {
      return this._hass?.formatEntityState?.(st, state) ?? state ?? st.state;
    } catch {
      return state ?? st.state;
    }
  }

  /** select.select_option, shown at once. */
  setOption(id: string, option: string) {
    this._optimistic(id, option);
    this._call("select", "select_option", { entity_id: id, option });
  }

  /** switch.turn_on / turn_off, shown at once. */
  setSwitch(id: string, on: boolean) {
    this._optimistic(id, on ? "on" : "off");
    this._call("switch", on ? "turn_on" : "turn_off", { entity_id: id });
  }

  /** Shows the new number at once and sends one call when the taps stop. */
  stepNumber(id: string, value: number) {
    const old = this._drafts.get(id);
    if (old) window.clearTimeout(old.timer);
    const timer = window.setTimeout(() => {
      this._drafts.delete(id);
      this._optimistic(id, String(value));
      this._call("number", "set_value", { entity_id: id, value });
    }, DEBOUNCE_MS);
    this._drafts.set(id, { value, timer });
    this.requestUpdate();
  }

  /** button.press */
  press(id: string) {
    this._call("button", "press", { entity_id: id });
  }

  /** time.set_value with "HH:MM:SS". */
  setTime(id: string, value: string) {
    this._optimistic(id, value);
    this._call("time", "set_value", { entity_id: id, time: value });
  }

  /** Opens Home Assistant's more-info dialog of the entity. */
  moreInfo(id: string) {
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: id }, bubbles: true, composed: true }));
  }

  /** Marks the button waiting for confirmation (undefined clears it). */
  confirm(id: string | undefined) {
    this.confirming = id;
    this.requestUpdate();
  }

  /** Opens or closes an expandable item (room, history run). */
  toggleExpanded(key: string) {
    if (this.expanded.has(key)) this.expanded.delete(key);
    else this.expanded.add(key);
    this.requestUpdate();
  }

  /** Opens the option menu of a select, or closes it when it is already open for that select. */
  openMenu(id: string, anchor: HTMLElement, keyboard: boolean) {
    this._options.open(id, anchor, keyboard);
  }

  /** Entity id of the select whose option list is open. */
  get menuFor(): string | undefined {
    return this._options.key;
  }

  /** Starts moving in a direction, repeating the move until remoteStop(). */
  remoteStart(dir: RemoteDir) {
    if (this.remoteDir === dir) return;
    this.remoteDir = dir;
    this._remote.start(() => REMOTE_MOVES[dir](this.remoteFast));
    this.requestUpdate();
  }

  /** Stops the robot (one last move of zero), serialised after any in-flight move. */
  remoteStop() {
    this._remoteHalt(true);
  }

  setRemoteFast(fast: boolean) {
    this.remoteFast = fast;
    this.requestUpdate();
  }

  /** vacuum.return_to_base */
  dock() {
    this._call("vacuum", "return_to_base", { entity_id: this.res.vacuum });
  }

  /** Ends the repeat; `send` adds a stop command when the robot was moving. */
  private _remoteHalt(send: boolean) {
    const active = !!this.remoteDir;
    this.remoteDir = undefined;
    this._remote.stop(send && active);
    if (active) this.requestUpdate();
  }

  /** Sends one remote move step; errors are handled by RemoteController. */
  private _sendRemoteMove(move: { rotation: number; velocity: number }) {
    const hass = this._hass;
    if (!hass) return Promise.reject(new Error("Home Assistant is unavailable"));
    return hass.callService(DOMAIN, "vacuum_remote_control_move_step", { entity_id: this.res.vacuum, ...move });
  }

  /** Stops the repeat on a failure and shows one toast, not one per step. */
  private _handleRemoteError(err: unknown) {
    this._remote.stop(false);
    const msg = err instanceof Error ? err.message : String(err);
    this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message: this.t("error.service", { msg }) }, bubbles: true, composed: true }));
    if (this.remoteDir) {
      this.remoteDir = undefined;
      this.requestUpdate();
    }
  }

  /** The card's version, for the About group. */
  get version(): string {
    return VERSION;
  }

  get issueUrl(): string {
    return ISSUE_URL;
  }

  /** The clipboard is only there in a secure context (https or localhost). */
  get canCopy(): boolean {
    return !!navigator.clipboard?.writeText;
  }

  /** Debug info for a bug report: versions, robot, entities, map (see debug.ts). */
  private _debugInfo() {
    return buildDebugInfo(
      this._hass!,
      this._config!,
      this.res,
      VERSION,
      {
        mapData: this.eid("camera.map_data"),
        mapCamera: this.eid("camera.map"),
        loaded: !!this._loader.map,
        loading: this._loader.loading,
        error: this._loader.error,
        model: this._model(),
        usesImage: this._usesImage(),
      },
      this.getBoundingClientRect().width,
    );
  }

  /** Saves the debug info as dreame-vacuum-card-debug-<date>.json. */
  downloadDebug() {
    const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-");
    downloadJson(this._debugInfo(), `dreame-vacuum-card-debug-${stamp}.json`);
  }

  /** Copies the debug info, for apps where downloads don't work; a toast confirms. */
  async copyDebug() {
    try {
      await navigator.clipboard.writeText(JSON.stringify(this._debugInfo(), null, 2));
      this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message: this.t("about.copied") }, bubbles: true, composed: true }));
    } catch (err: any) {
      this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message: this.t("error.service", { msg: err?.message ?? String(err) }) }, bubbles: true, composed: true }));
    }
  }

  /** Runs one of the robot's shortcuts. */
  startShortcut(id: number) {
    this._call(DOMAIN, "vacuum_start_shortcut", { entity_id: this.res.vacuum, shortcut_id: id });
  }

  /** Date and time in the user's language, 12/24 h preference and time zone. */
  formatDate(ts: number): string {
    const h = this._hass;
    if (!h || !Number.isFinite(ts)) return "";
    const loc = h.locale ?? { language: h.language };
    const hour12 = loc.time_format === "12" ? true : loc.time_format === "24" ? false : undefined;
    const timeZone = loc.time_zone === "server" ? h.config?.time_zone : undefined;
    try {
      return new Intl.DateTimeFormat(loc.language || h.language, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12, timeZone }).format(new Date(ts * 1000));
    } catch {
      return new Date(ts * 1000).toLocaleString();
    }
  }

  // ---------------------------------------------------------------- services

  /** Calls a service; failures go to Home Assistant's toast. */
  private async _call(domain: string, service: string, data: Record<string, unknown>) {
    try {
      await this._hass?.callService(domain, service, data);
    } catch (err: any) {
      this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message: this.t("error.service", { msg: err?.message ?? String(err) }) }, bubbles: true, composed: true }));
    }
  }

  /** Remembers a value sent to the robot until its state follows or 5 s pass. */
  private _optimistic(id: string, value: string) {
    this._pending.set(id, { value, until: Date.now() + PENDING_MS });
    this._schedulePendingExpiry();
    this.requestUpdate();
  }

  private _schedulePendingExpiry() {
    if (this._pendingExpiryTimer !== undefined) clearTimeout(this._pendingExpiryTimer);
    if (!this._pending.size) {
      this._pendingExpiryTimer = undefined;
      return;
    }
    const next = Math.min(...[...this._pending.values()].map((p) => p.until));
    this._pendingExpiryTimer = setTimeout(() => {
      this._pendingExpiryTimer = undefined;
      this._dropSettledPending();
      this.requestUpdate();
    }, Math.max(0, next - Date.now() + 1));
  }

  /** Drops pending values the state has reached, or that timed out. */
  private _dropSettledPending() {
    const now = Date.now();
    for (const [id, p] of this._pending) if (p.until <= now || this.st(id)?.state === p.value) this._pending.delete(id);
    this._schedulePendingExpiry();
  }

  // ---------------------------------------------------------------- modes and selection

  /** Modes offered: the configured ones, without the map-only ones when there is no map. */
  private _modes(): Mode[] {
    const wanted = this._config?.modes?.length ? this._config.modes : ALL_MODES;
    const hasMap = !!this._model();
    return wanted.filter((m) => hasMap || m === "all" || m === "rooms");
  }

  /** The mode in effect: the chosen one, or the first offered while the map it needs is missing. */
  get mode(): Mode {
    const modes = this._modes();
    return modes.includes(this._mode) ? this._mode : modes[0] ?? "all";
  }

  /** Switches mode; a picked point only makes sense in spot and go to. */
  private _setMode(mode: Mode) {
    this._mode = mode;
    if (mode !== "spot" && mode !== "goto") this._point = undefined;
    this.requestUpdate();
  }

  /** Room tap on the map or on a chip: toggles it; in "whole home" it switches to rooms. */
  private _toggleRoom(id: number) {
    if (this.mode !== "rooms") {
      if (!this._modes().includes("rooms")) return;
      this._mode = "rooms";
      this._selected = [];
    }
    this._selected = this._selected.includes(id) ? this._selected.filter((r) => r !== id) : [...this._selected, id];
    this.requestUpdate();
  }

  /** Room or point tapped on the map: remembers what was picked before it. */
  private _onMapTap(pick: () => void) {
    this._beforeTap = { mode: this._mode, selected: this._selected, point: this._point };
    pick();
    this.requestUpdate();
  }

  /** The last tap on the map was half of a double tap (zoom): puts mode and targets back. */
  private _undoMapTap() {
    if (!this._beforeTap) return;
    const { mode, selected, point } = this._beforeTap;
    this._beforeTap = undefined;
    this._mode = mode;
    this._selected = selected;
    this._point = point;
    this.requestUpdate();
  }

  /** Forgets picked rooms, zones and point. */
  private _clearSelection() {
    this._selected = [];
    this._zones = [];
    this._point = undefined;
    this._beforeTap = undefined;
    this.requestUpdate();
  }

  /** Rooms of the selected map, with name, icon and visibility. */
  get rooms(): RoomInfo[] {
    const fallback = this._loader.map?.segments.map((s) => ({ id: s.id, name: s.name ?? `#${s.id}` }));
    return listRooms(this._hass!, this.res, fallback);
  }

  // ---------------------------------------------------------------- map model

  /** True when the card should use the camera image (no usable vector map). */
  private _usesImage(): boolean {
    if (this._loader.map) return false;
    const mapData = this.st(this.eid("camera.map_data"));
    return !hasValue(mapData) || (!!this._loader.error && !this._loader.loading);
  }

  /** Loads the camera image to learn its size (needed for the calibration). */
  private _loadImage() {
    const cam = this.mapCamera;
    const url: string | undefined = hasValue(cam) ? cam.attributes.entity_picture : undefined;
    if (!url || url === this._image?.url || url === this._imageLoading) return;
    if (!Array.isArray(cam?.attributes.calibration_points)) return;
    this._imageLoading = url;
    const img = new Image();
    img.onload = () => {
      if (this._imageLoading !== url) return;
      this._image = { url, width: img.naturalWidth, height: img.naturalHeight };
      this._imageLoading = undefined;
      this.requestUpdate();
    };
    img.onerror = () => {
      if (this._imageLoading === url) this._imageLoading = undefined;
      this.requestUpdate();
    };
    img.src = this._hass?.hassUrl ? this._hass.hassUrl(url) : url;
  }

  /** The map to draw, if any. */
  private _model(): MapModel | undefined {
    if (this._loader.map) return this._loader.map;
    if (!this._usesImage() || !this._image) return undefined;
    const cam = this.mapCamera;
    if (!cam) return undefined;
    if (this._imageModel?.key !== cam || this._imageModel.image !== this._image) {
      this._imageModel = { key: cam, image: this._image, model: buildImageMap(cam.attributes, this._image.url, this._image.width, this._image.height) };
    }
    return this._imageModel.model;
  }

  // ---------------------------------------------------------------- primary action

  /** What the big button does now: pause or resume a job, or start one for the current mode. */
  private _primary(): { label: string; icon: string; run?: () => void } {
    const v = this.vacuum;
    const entity_id = this.res.vacuum;
    if (!v || !hasValue(v)) return { label: this.t("action.start"), icon: "mdi:play" };
    const a = v.attributes;
    if (v.state === "cleaning" || (v.state === "returning" && !a.returning_paused)) {
      return { label: this.t("action.pause"), icon: "mdi:pause", run: () => this._call("vacuum", "pause", { entity_id }) };
    }
    if (v.state === "paused" || a.returning_paused) {
      return { label: this.t("action.resume"), icon: "mdi:play", run: () => this._call("vacuum", "start", { entity_id }) };
    }
    const repeats = this._repeats;
    switch (this.mode) {
      case "rooms": {
        const n = this._selected.length;
        return {
          label: n === 1 ? this.t("action.clean_room") : n ? this.t("action.clean_rooms", { n }) : this.t("action.start"),
          icon: "mdi:play",
          run: n ? () => this._call(DOMAIN, "vacuum_clean_segment", { entity_id, segments: this._selected, repeats }) : undefined,
        };
      }
      case "zone": {
        const n = this._zones.length;
        return {
          label: n === 1 ? this.t("action.clean_zone") : n ? this.t("action.clean_zones", { n }) : this.t("action.start"),
          icon: "mdi:play",
          run: n ? () => this._call(DOMAIN, "vacuum_clean_zone", { entity_id, zone: this._zones, repeats }) : undefined,
        };
      }
      case "spot":
        return {
          label: this.t("action.clean_spot"),
          icon: "mdi:play",
          run: this._point ? () => this._call(DOMAIN, "vacuum_clean_spot", { entity_id, points: [this._point], repeats }) : undefined,
        };
      case "goto":
        return {
          label: this.t("action.go_here"),
          icon: "mdi:map-marker-right-outline",
          run: this._point ? () => this._call(DOMAIN, "vacuum_goto", { entity_id, x: this._point![0], y: this._point![1] }) : undefined,
        };
      default:
        return { label: this.t("action.start"), icon: "mdi:play", run: () => this._call("vacuum", "start", { entity_id }) };
    }
  }

  // ---------------------------------------------------------------- render

  /** True when the config hides that part of the card. */
  private _hidden(section: Section): boolean {
    return !!this._config?.hide?.includes(section);
  }

  /** The whole card, or a short notice when the robot is not configured or not found. */
  protected render() {
    if (!this._config || !this._hass) return nothing;
    if (!this.res.deviceId && !this.res.vacuum) {
      return html`<ha-card><div class="card"><div class="alert warning" style="margin-top:12px"><ha-icon icon="mdi:robot-vacuum"></ha-icon><div class="alert-text">${this.t("error.no_device")}</div></div></div></ha-card>`;
    }
    if (!this.vacuum) {
      return html`<ha-card><div class="card"><div class="alert warning" style="margin-top:12px"><ha-icon icon="mdi:robot-vacuum-alert"></ha-icon><div class="alert-text">${this.t("error.not_found")}</div></div></div></ha-card>`;
    }
    return html`<ha-card>
      <div class="card">
        <div class="layout">
          ${this._hidden("header") ? nothing : this._header()}
          ${this._hidden("alerts") ? nothing : this._alerts()}
          ${this._hidden("status") ? nothing : this._status()}
          ${this._hidden("map") ? nothing : this._map()}
          ${this._hidden("modes") ? nothing : this._modesBar()}
          ${this._hidden("quick") ? nothing : this._quick()}
          ${this._hidden("actions") ? nothing : this._actions()}
          ${this._hidden("menu") ? nothing : this._menu()}
        </div>
      </div>
      ${this._sheet ? nothing : this._selectMenu()}
      ${this._sheet ? nothing : this._obstaclePanel()}
      ${this._dialog()}
    </ha-card>`;
  }

  /** Tile-style header: icon tinted by state, name, status line and battery. */
  private _header() {
    const v = this.vacuum!;
    const err = this.st(this.eid("sensor.error"));
    const hasError = v.state === "error" || (hasValue(err) && !NO_ERROR.has(err.state));
    const active = RUNNING.has(v.state) || !!v.attributes.washing || !!v.attributes.drying;
    const tile = hasError ? "var(--error-color, #db4437)" : active ? "var(--card-accent)" : "var(--state-inactive-color, #9e9e9e)";
    // sensor.state says what the robot is doing ("Charging completed", "Drying", "Sweeping and mopping"); sensor.status is coarser
    const detail = this.st(this.eid("sensor.state"));
    const status = this.st(this.eid("sensor.status"));
    const parts = [hasValue(detail) ? this.fmt(detail) : hasValue(status) ? this.fmt(status) : this.fmt(v)];
    const progress = this.st(this.eid("sensor.cleaning_progress"));
    if (RUNNING.has(v.state) && hasValue(progress) && Number(progress.state) > 0) parts.push(this.fmt(progress));
    const room = this.st(this.eid("sensor.current_room"));
    if (v.state === "cleaning" && hasValue(room)) parts.push(room.state);
    const name = this._config!.name || this.res.deviceName || String(v.attributes.friendly_name ?? "");
    const battery = this.st(this.eid("sensor.battery_level"));
    const level = hasValue(battery) ? Number(battery.state) : Number(v.attributes.battery_level ?? v.attributes.battery);
    const charging = this.st(this.eid("binary_sensor.charging_state"))?.state === "on" || !!v.attributes.charging;
    const batColor = level <= 15 ? "var(--error-color, #db4437)" : level <= 30 ? "var(--warning-color, #ffa600)" : charging ? "var(--success-color, #43a047)" : "var(--secondary-text-color)";
    const icon = this._config!.icon || (hasError ? "mdi:robot-vacuum-alert" : "mdi:robot-vacuum");
    const openVac = () => this.moreInfo(v.entity_id);
    return html`<div class="tile" style="--tile-color:${tile}">
      <div class="tile-main" role="button" tabindex="0" @click=${openVac} @keydown=${onKey(openVac)}>
        <div class="tile-icon"><ha-icon icon=${icon}></ha-icon>${hasError ? html`<span class="badge"><ha-icon icon="mdi:exclamation-thick"></ha-icon></span>` : nothing}</div>
        <div class="tile-info">
          <span class="primary">${name}</span>
          <span class="secondary">${parts.filter(Boolean).join(" · ")}</span>
        </div>
      </div>
      ${Number.isFinite(level)
        ? html`<button class="battery" style="--battery-color:${batColor}" title=${this.t("status.battery")}
            @click=${() => this.moreInfo(battery?.entity_id ?? v.entity_id)}>
            <ha-icon icon=${batteryIcon(level, charging)}></ha-icon>${Math.round(level)}%
          </button>`
        : nothing}
    </div>`;
  }

  /** Errors, warnings and notices that need the user. */
  private _alerts() {
    const list: Alert[] = [];
    const v = this.vacuum!;
    if (!hasValue(v)) list.push({ type: "warning", icon: "mdi:wifi-off", title: this.t("status.offline") });
    const err = this.st(this.eid("sensor.error"));
    const clear = this.eid("button.clear_warning");
    if (hasValue(err) && !NO_ERROR.has(err.state)) {
      const desc = String(err.attributes.description ?? "");
      list.push({
        type: "error",
        icon: "mdi:alert-circle-outline",
        title: this.fmt(err),
        text: desc && desc !== this.fmt(err) ? desc : undefined,
        entity: err.entity_id,
        action: clear && this.st(clear)?.state !== "unavailable" ? { label: this.label(clear), run: () => this.press(clear) } : undefined,
      });
    } else {
      const problem = this.st(this.eid("binary_sensor.problem"));
      if (problem?.state === "on") list.push({ type: "warning", icon: "mdi:alert-outline", title: this.label(problem.entity_id), text: [problem.attributes.type, problem.attributes.code].filter(Boolean).join(" "), entity: problem.entity_id });
    }
    const water = this.st(this.eid("sensor.low_water_warning"));
    if (hasValue(water) && water.state !== "no_warning") list.push({ type: "warning", icon: "mdi:water-alert-outline", title: this.fmt(water), entity: water.entity_id });
    for (const key of TANK_KEYS) {
      const st = this.st(this.eid(key));
      if (hasValue(st) && !TANK_OK.has(st.state)) list.push({ type: "warning", icon: "mdi:alert-outline", title: `${this.label(st.entity_id)}: ${this.fmt(st)}`, entity: st.entity_id });
    }
    const maint = this.st(this.eid("binary_sensor.maintenance"));
    const items: string[] = maint?.state === "on" ? maint.attributes.items ?? [] : [];
    // The card's consumables at 5 % or less, then the integration's notice: mostly the same parts
    const parts = uniqueParts([
      ...CONSUMABLES.map((c) => consumablePart(this, c)).filter(({ left }) => hasValue(left) && Number(left.state) <= 5),
      ...items.map((item) => maintenancePart(this, item)),
    ]);
    if (parts.length) {
      list.push({
        type: "info",
        icon: "mdi:wrench-clock",
        title: this.t("sheet.maintenance"),
        text: parts.map((p) => partText(this, p)).join(" · "),
        action: { label: this.t("common.more_info"), run: () => this._openSheet("maintenance") },
      });
    }
    if (!list.length) return nothing;
    return html`<div class="alerts">
      ${list.map((a) => html`<div class="alert ${a.type}" role=${a.type === "error" ? "alert" : "status"}>
        <ha-icon icon=${a.icon}></ha-icon>
        <div class="alert-text" role=${a.entity ? "button" : nothing} tabindex=${a.entity ? "0" : nothing}
          @click=${() => a.entity && this.moreInfo(a.entity)} @keydown=${onKey(() => a.entity && this.moreInfo(a.entity))}>
          <div class="alert-title">${a.title}</div>
          ${a.text ? html`<div>${a.text}</div>` : nothing}
        </div>
        ${a.action ? html`<button class="text-button" @click=${a.action.run}>${a.action.label}</button>` : nothing}
      </div>`)}
    </div>`;
  }

  /** Chips: job progress while running, station activity, last run when idle. */
  private _status() {
    const v = this.vacuum!;
    if (!hasValue(v)) return nothing;
    const chips: TemplateResult[] = [];
    const chip = (key: string, icon: string, text?: string, label?: string) => {
      const st = this.st(this.eid(key));
      if (!hasValue(st)) return;
      chips.push(html`<button class="chip" @click=${() => this.moreInfo(st.entity_id)}>
        <ha-icon icon=${icon}></ha-icon>${label ? html`<span class="label">${label}</span>` : nothing}<span>${text ?? this.fmt(st)}</span>
      </button>`);
    };
    const running = RUNNING.has(v.state);
    if (running) {
      const progress = this.st(this.eid("sensor.cleaning_progress"));
      if (hasValue(progress) && Number(progress.state) > 0) chip("sensor.cleaning_progress", "mdi:progress-check");
      chip("sensor.cleaned_area", "mdi:texture-box");
      chip("sensor.cleaning_time", "mdi:timer-outline");
      if (v.state === "cleaning") chip("sensor.current_room", "mdi:map-marker-outline");
    }
    for (const [key, icon] of [
      ["sensor.self_wash_base_status", "mdi:water-sync"],
      ["sensor.auto_empty_status", "mdi:delete-empty-outline"],
      ["sensor.drainage_status", "mdi:water-pump"],
      ["sensor.dust_bag_drying_status", "mdi:sack"],
    ] as const) {
      const st = this.st(this.eid(key));
      if (hasValue(st) && !IDLE.has(st.state)) chip(key, icon);
    }
    const drying = this.st(this.eid("sensor.drying_progress"));
    if (hasValue(drying) && Number(drying.state) > 0) {
      const left = this.st(this.eid("sensor.drying_left"));
      chip("sensor.drying_progress", "mdi:fan", `${this.fmt(drying)}${hasValue(left) ? ` · ${this.fmt(left)}` : ""}`, this.t("status.drying"));
    }
    if (!running) {
      const area = this.st(this.eid("sensor.cleaned_area"));
      const time = this.st(this.eid("sensor.cleaning_time"));
      if (hasValue(area) && Number(area.state) > 0) {
        chip("sensor.cleaned_area", "mdi:history", [this.fmt(area), hasValue(time) ? this.fmt(time) : ""].filter(Boolean).join(" · "), this.t("status.last_run"));
      }
    }
    return chips.length ? html`<div class="chips status">${chips}</div>` : nothing;
  }

  /**
   * The map, or a placeholder. Everything that depends on the mode lives on top
   * of the map (room strip at the bottom, passes and clear at the top left), so
   * the card keeps its height when the mode changes. Without a map, the same
   * controls sit below it.
   */
  private _map() {
    const model = this._model();
    const mode = this.mode;
    if (model) {
      const cfg = this._config!;
      const rot = (((model.rotation ?? 0) + (cfg.rotate ?? 0)) % 360 + 360) % 360;
      const wb = worldBox(model.bounds, rot);
      const aspect = Math.min(1.8, Math.max(0.8, (wb.maxX - wb.minX) / Math.max(1, wb.maxY - wb.minY)));
      // Map height from its shape plus the band reserved for the bottom strip (100cqw = card width)
      const size = cfg.map_height ? `height:${Number(cfg.map_height)}px` : `height:calc(100cqw / ${aspect.toFixed(3)} + ${MAP_BOTTOM_BAND}px)`;
      let hint = "";
      if (mode === "zone") {
        hint = this._zones.length >= MAX_ZONES ? this.t("map.max_zones", { n: MAX_ZONES }) : this.t(this._zones.length ? "hint.zone_edit" : "hint.zone");
      } else if (mode === "spot" && !this._point) hint = this.t("hint.spot");
      else if (mode === "goto" && !this._point) hint = this.t("hint.goto");
      const strip = mode === "rooms" ? this._roomChips("map-rooms") : mode === "all" ? this._orderStrip() : nothing;
      const extras = this._mapExtras();
      return html`<div class="map-wrap">
          <dreame-card-map
            style=${size}
            .model=${model}
            .mode=${mode}
            .rooms=${this.rooms}
            .selected=${this._selected}
            .zones=${this._zones}
            .point=${this._point}
            .extraRotation=${cfg.rotate ?? 0}
            .insetBottom=${MAP_BOTTOM_BAND}
            .showPath=${cfg.show_path !== false}
            .showRestrictions=${cfg.show_restrictions !== false}
            .showLabels=${cfg.show_room_labels !== false}
            .furniture=${cfg.show_furniture === false ? NONE : extras.furniture}
            .carpets=${cfg.show_furniture === false ? NONE : extras.carpets}
            .obstacles=${cfg.show_obstacles === false ? NONE : extras.obstacles}
            @obstacle-tap=${(e: CustomEvent) => this._obstaclePop.open(e.detail.id, e.detail.anchor, e.detail.keyboard)}
            .labels=${{
              zoomIn: this.t("map.zoom_in"),
              zoomOut: this.t("map.zoom_out"),
              fit: this.t("map.fit"),
              deleteZone: this.t("map.delete_zone"),
              editZone: this.t("map.edit_zone"),
            }}
            @room-tap=${(e: CustomEvent) => this._onMapTap(() => this._toggleRoom(e.detail.id))}
            @zones-change=${(e: CustomEvent) => { this._zones = e.detail.zones; this.requestUpdate(); }}
            @point-change=${(e: CustomEvent) => this._onMapTap(() => (this._point = e.detail.point))}
            @tap-undo=${() => this._undoMapTap()}
          ></dreame-card-map>
          ${this._targetTools("map-tools")}
          ${strip !== nothing ? strip : hint ? html`<div class="map-hint">${hint}</div>` : nothing}
        </div>
        ${model.kind === "image" ? html`<div class="map-note">${this.t("map.static_hint")}</div>` : nothing}`;
    }
    const hasCamera = !!this.eid("camera.map_data") || !!this.eid("camera.map");
    const loading = this._loader.loading || !!this._imageLoading;
    const placeholder = hasCamera
      ? html`<div class="map-wrap"><div class="map-placeholder">
          <ha-icon icon=${loading ? "mdi:map-clock-outline" : "mdi:map-marker-off-outline"}></ha-icon>
          <span>${this.t(loading ? "map.loading" : "map.unavailable")}</span>
          ${!loading && !this.eid("camera.map_data") ? html`<span>${this.t("map.static_hint")}</span>` : nothing}
        </div></div>`
      : nothing;
    return html`${placeholder}${this._roomChips("chips rooms")}`;
  }

  /**
   * Rooms in the order the robot cleans them: the per-room order selects when
   * every visible room has one, else the robot's cleaning_sequence, else as listed.
   */
  private _cleaningOrder(): RoomInfo[] {
    const rooms = this.rooms.filter((r) => !r.hidden);
    const order = (r: RoomInfo) => Number(this.value(this.roomEntity(r.id, "select.order") ?? ""));
    if (rooms.every((r) => Number.isFinite(order(r)))) return [...rooms].sort((a, b) => order(a) - order(b));
    const seq = this.vacuum?.attributes.cleaning_sequence;
    if (Array.isArray(seq) && seq.length) {
      const pos = new Map(seq.map((id: unknown, i: number) => [Number(id), i]));
      return [...rooms].sort((a, b) => (pos.get(a.id) ?? 99) - (pos.get(b.id) ?? 99));
    }
    return rooms;
  }

  /**
   * Whole-home mode: the cleaning order in the map's bottom band. While a job
   * runs, the current room is filled and the finished ones get a check. A chip
   * opens that room in the Rooms sheet, where the order can be changed.
   */
  private _orderStrip() {
    const rooms = this._cleaningOrder();
    if (rooms.length < 2) return nothing;
    const v = this.vacuum;
    const running = !!v && RUNNING.has(v.state);
    const current = running ? Number(v!.attributes.current_segment) : NaN;
    const done = new Set<number>(running && Array.isArray(v!.attributes.completed_segments) ? v!.attributes.completed_segments.map(Number) : []);
    const title = this.t("group.order");
    return html`<div class="map-rooms" role="group" aria-label=${title} @wheel=${wheelToHorizontal} @scroll=${onStripScroll}
      @pointerdown=${onStripPointerDown} @pointermove=${onStripPointerMove} @pointerup=${onStripPointerUp} @pointercancel=${onStripPointerUp}>
      <span class="strip-label" title=${title}><ha-icon icon="mdi:sort-numeric-ascending"></ha-icon><span>${title}</span></span>
      ${rooms.map((r, i) => {
        const isDone = done.has(r.id);
        return html`<button
          class="chip ${isDone ? "done" : ""}"
          aria-current=${r.id === current ? "true" : nothing}
          title=${`${i + 1}. ${r.name}`}
          @click=${() => this._openRoom(r.id)}
        >
          <span class="order ${isDone ? "check" : ""}">${isDone ? html`<ha-icon icon="mdi:check"></ha-icon>` : i + 1}</span><span>${r.name}</span>
        </button>`;
      })}
    </div>`;
  }

  /** Scrolls the order strip (not the page) so the room being cleaned is in the middle, once per room. */
  /** A newly shown sheet starts at its top, with its tab scrolled into view in the tab row. */
  private _onSheetSwitched() {
    if (this._sheet === this._shownSheet) return;
    this._shownSheet = this._sheet;
    if (!this._sheet) return;
    const content = this.renderRoot.querySelector<HTMLElement>(".dialog-content");
    if (content) content.scrollTop = 0;
    const tabs = this.renderRoot.querySelector<HTMLElement>(".dialog-tabs");
    const tab = tabs?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (tabs && tab) {
      const left = tab.offsetLeft - (tabs.clientWidth - tab.offsetWidth) / 2;
      tabs.scrollTo({ left: Math.max(0, left), behavior: "auto" });
    }
  }

  private _scrollStripToCurrent() {
    const chip = this.renderRoot.querySelector<HTMLElement>('.map-rooms .chip[aria-current="true"]');
    const key = chip?.title;
    if (!chip || key === this._stripRoom) {
      if (!chip) this._stripRoom = undefined;
      return;
    }
    this._stripRoom = key;
    const strip = chip.parentElement!;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    strip.scrollTo({ left: chip.offsetLeft - (strip.clientWidth - chip.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  }

  /** Opens the Rooms sheet with one room expanded. */
  private _openRoom(id: number) {
    this.expanded.add(`room-${id}`);
    this._openSheet("rooms");
  }

  /** Furniture, carpets and obstacles from the map camera, rebuilt only when the camera's state changes. */
  private _mapExtras() {
    const cam = this.mapCamera;
    if (!this._extrasCache || this._extrasCache.key !== cam) {
      const attrs = cam?.attributes;
      this._extrasCache = { key: cam, furniture: readFurniture(attrs), carpets: readCarpets(attrs), obstacles: readObstacles(attrs) };
    }
    return this._extrasCache;
  }

  /** Panel of the obstacle tapped on the map: its photo, type, room and how sure the robot was. */
  private _obstaclePanel() {
    const o = this._mapExtras().obstacles.find((x) => x.id === this._obstaclePop.key);
    const content = o
      ? html`${o.picture
            ? html`<img class="obstacle-photo" src=${o.picture} alt=${o.type ?? ""} />`
            : html`<div class="obstacle-photo none"><ha-icon icon="mdi:image-off-outline"></ha-icon></div>`}
          <div class="obstacle-info">
            <strong>${o.type ?? this.t("obstacle.unknown")}</strong>
            <span class="muted">${[o.room, o.possibility !== undefined ? this.t("obstacle.confidence", { n: o.possibility }) : ""].filter(Boolean).join(" · ")}</span>
            ${o.ignored ? html`<span class="muted">${this.t("obstacle.ignored")}</span>` : nothing}
          </div>`
      : nothing;
    return this._obstaclePop.render(content, "dialog", o?.type ?? this.t("obstacle.unknown"));
  }

  /** Room chips for rooms mode, with the selection order; `cls` picks the on-map strip or the plain row. */
  private _roomChips(cls: string) {
    const rooms = this.rooms.filter((r) => !r.hidden);
    if (this.mode !== "rooms" || !rooms.length) return nothing;
    return html`<div class=${cls} role="group" aria-label=${this.t("mode.rooms")} @wheel=${wheelToHorizontal} @scroll=${onStripScroll}
      @pointerdown=${onStripPointerDown} @pointermove=${onStripPointerMove} @pointerup=${onStripPointerUp} @pointercancel=${onStripPointerUp}>
      ${rooms.map((r) => {
        const i = this._selected.indexOf(r.id);
        return html`<button class="chip" aria-pressed=${i >= 0 ? "true" : "false"} style="--chip-color:${roomColor(r.id)}" @click=${() => this._toggleRoom(r.id)}>
          ${i >= 0 ? html`<span class="order">${i + 1}</span>` : html`<ha-icon icon=${r.icon || "mdi:home-outline"}></ha-icon>`}<span>${r.name}</span>
        </button>`;
      })}
    </div>`;
  }

  /**
   * The robot's floor when it has two or more maps: a chip that lists them. During a
   * run only the name, since the robot keeps its map until the run ends.
   */
  private _floorChip() {
    const id = this.eid("select.selected_map");
    const st = this.st(id);
    const options: string[] = st?.attributes.options ?? [];
    if (!id || !isUsable(st) || options.length < 2) return nothing;
    const name = this.label(id);
    const current = this.value(id) ?? st.state;
    const label = `${name}: ${this.fmt(st, current)}`;
    const content = html`<ha-icon icon="mdi:layers-outline"></ha-icon><span class="chip-value">${this.fmt(st, current)}</span>`;
    const v = this.vacuum;
    if (v && RUNNING.has(v.state)) return html`<span class="chip floor" title=${label}>${content}</span>`;
    if (!HAS_POPOVER) {
      return html`<label class="chip floor" title=${label}>${content}<ha-icon class="chevron" icon="mdi:menu-down"></ha-icon>
        <select aria-label=${name} .value=${current} @change=${(e: Event) => this.setOption(id, (e.target as HTMLSelectElement).value)}>
          ${options.map((o) => html`<option value=${o} ?selected=${o === current}>${this.fmt(st, o)}</option>`)}
        </select>
      </label>`;
    }
    const open = this.menuFor === id;
    return html`<button class="chip floor" aria-haspopup="listbox" aria-expanded=${open ? "true" : "false"} aria-label=${label} title=${label}
      @click=${(e: MouseEvent) => this.openMenu(id, e.currentTarget as HTMLElement, e.detail === 0)}>
      ${content}<ha-icon class="chevron" icon=${open ? "mdi:menu-up" : "mdi:menu-down"}></ha-icon>
    </button>`;
  }

  /** Floor, passes (rooms, zone, spot) and clear selection; `cls` picks the on-map corner or the plain row. */
  private _targetTools(cls: string) {
    const mode = this.mode;
    const targeted = mode === "rooms" || mode === "zone" || mode === "spot";
    const hasSelection = this._selected.length || this._zones.length || this._point;
    const floor = this._floorChip();
    if (!targeted && !hasSelection && floor === nothing) return nothing;
    const passes = `${this.t("action.passes")} ×${this._repeats}`;
    return html`<div class=${cls}>
      ${floor}
      ${targeted
        ? html`<button class="chip" aria-label=${passes} title=${passes} @click=${() => { this._repeats = (this._repeats % 3) + 1; this.requestUpdate(); }}>
            <ha-icon icon="mdi:repeat"></ha-icon><span>×${this._repeats}</span>
          </button>`
        : nothing}
      ${hasSelection
        ? html`<button class="chip" aria-label=${this.t("action.clear")} title=${this.t("action.clear")} @click=${() => this._clearSelection()}>
            <ha-icon icon="mdi:close-circle-outline"></ha-icon><span>${this.t("action.clear")}</span>
          </button>`
        : nothing}
    </div>`;
  }

  /** Segmented control of the cleaning modes; without a map, passes and clear follow it. */
  private _modesBar() {
    const modes = this._modes();
    if (modes.length < 2) return nothing;
    const mode = this.mode;
    return html`<div class="segmented" role="radiogroup">
        ${modes.map((m) => html`<button class="option" role="radio" aria-checked=${mode === m ? "true" : "false"} aria-label=${this.t(`mode.${m}` as StringKey)} title=${this.t(`mode.${m}` as StringKey)} @click=${() => this._setMode(m)}>
          <ha-icon icon=${MODE_ICONS[m]}></ha-icon><span>${this.t(`mode.${m}` as StringKey)}</span>
        </button>`)}
      </div>
      ${this._model() ? nothing : this._targetTools("chips tools")}`;
  }

  /** The cleaning settings in use right now, as compact pills. */
  private _quick() {
    const items = QUICK.map((key) => this.eid(key)).filter((id): id is string => !!id && isUsable(this.st(id)));
    const customized = this.value(this.eid("switch.customized_cleaning") ?? "") === "on";
    if (!items.length && !customized) return nothing;
    return html`<div class="quick">
      ${items.map((id) => {
        const st = this.st(id)!;
        const name = this.label(id);
        const control = id.startsWith("number.") ? numberInput(this, st, name) : selectPill(this, st, name);
        return html`<div class="quick-item"><span class="quick-label">${name}</span>${control}</div>`;
      })}
      ${customized
        ? html`<button class="chip quick-note" @click=${() => this._openSheet("rooms")}>
            <ha-icon icon="mdi:tune-vertical"></ha-icon><span>${this.t("rooms.customize")}</span>
          </button>`
        : nothing}
    </div>`;
  }

  /** Big primary button and the icon buttons. */
  private _actions() {
    const v = this.vacuum!;
    const p = this._primary();
    const entity_id = this.res.vacuum;
    const online = hasValue(v);
    const canStop = online && RUNNING.has(v.state);
    const canDock = online && v.state !== "docked" && v.state !== "returning";
    return html`<div class="actions">
      <button class="button primary" ?disabled=${!p.run} @click=${() => p.run?.()}>
        <ha-icon icon=${p.icon}></ha-icon><span>${p.label}</span>
      </button>
      ${canStop
        ? html`<button class="button icon" aria-label=${this.t("action.stop")} title=${this.t("action.stop")} @click=${() => this._call("vacuum", "stop", { entity_id })}>
            <ha-icon icon="mdi:stop"></ha-icon>
          </button>`
        : nothing}
      <button class="button icon" ?disabled=${!canDock} aria-label=${this.t("action.dock")} title=${this.t("action.dock")} @click=${() => this._call("vacuum", "return_to_base", { entity_id })}>
        <ha-icon icon="mdi:home-import-outline"></ha-icon>
      </button>
      <button class="button icon" ?disabled=${!online} aria-label=${this.t("action.locate")} title=${this.t("action.locate")} @click=${() => this._call("vacuum", "locate", { entity_id })}>
        <ha-icon icon="mdi:bell-ring-outline"></ha-icon>
      </button>
      ${this._hass?.services?.[DOMAIN]?.vacuum_remote_control_move_step
        ? html`<button class="button icon" ?disabled=${!online} aria-label=${this.t("sheet.remote")} title=${this.t("sheet.remote")} @click=${() => this._openSheet("remote")}>
            <ha-icon icon="mdi:gamepad-round-outline"></ha-icon>
          </button>`
        : nothing}
    </div>`;
  }

  /** Buttons that open the sheets; a dot marks the ones that need attention. */
  private _menu() {
    const lowConsumable = CONSUMABLES.some((c) => {
      const st = this.st(this.eid(`sensor.${c.key}_left`));
      return hasValue(st) && Number(st.state) <= 10;
    });
    const tankIssue = TANK_KEYS.some((k) => {
      const st = this.st(this.eid(k));
      return hasValue(st) && !TANK_OK.has(st.state);
    });
    const dots: Partial<Record<SheetName, boolean>> = {
      maintenance: lowConsumable || this.st(this.eid("binary_sensor.maintenance"))?.state === "on",
      station: tankIssue,
    };
    return html`<div class="menu">
      ${SHEETS.map((s) => html`<button class="menu-item" @click=${() => this._openSheet(s.name)}>
        ${dots[s.name] ? html`<span class="dot"></span>` : nothing}
        <ha-icon icon=${s.icon}></ha-icon><span>${this.t(`sheet.${s.name}` as StringKey)}</span>
      </button>`)}
    </div>`;
  }

  // ---------------------------------------------------------------- dialog

  /** Opens a sheet (dialog), closing any pending confirmation, open menu and obstacle panel. */
  private _openSheet(name: SheetName) {
    this._options.close();
    this._obstaclePop.close();
    if (name !== "remote") this._remoteHalt(true);
    this._sheet = name;
    this.confirming = undefined;
    this.requestUpdate();
  }

  /** Closes the sheet dialog (and its option menu). */
  private _closeSheet() {
    this._options.close();
    this._remoteHalt(true);
    this._sheet = undefined;
    this.confirming = undefined;
    this.requestUpdate();
  }

  /** Opens or closes the native dialog to match the selected sheet; keeps the current room in view. Popovers place themselves. */
  protected updated() {
    this._measureScreen();
    this._scrollStripToCurrent();
    this._onSheetSwitched();
    this.renderRoot.querySelectorAll(".map-rooms").forEach(updateFade);
    const dialog = this.renderRoot.querySelector("dialog");
    if (dialog) {
      if (this._sheet && !dialog.open) dialog.showModal();
      else if (!this._sheet && dialog.open) dialog.close();
    }
    if (dialog?.open) lockPage(this);
    else unlockPage(this);
  }

  /** Option list of the open select, styled like Home Assistant's menus. */
  private _selectMenu() {
    const id = this.menuFor;
    const st = this.st(id);
    const current = id ? this.value(id) : undefined;
    const options: string[] = st?.attributes.options ?? [];
    const items = st && id
      ? options.map((o) => html`<button
          class="menu-option"
          role="option"
          aria-selected=${o === current ? "true" : "false"}
          @click=${() => {
            if (o !== current) this.setOption(id, o);
            this._options.close();
          }}
        >
          <ha-icon class="menu-check" icon="mdi:check"></ha-icon><span>${this.fmt(st, o)}</span>
        </button>`)
      : nothing;
    return this._options.render(items, "listbox", id ? this.label(id) : "");
  }

  /** The sheet dialog: title, tabs to switch sheet, content. Becomes a bottom sheet on phones. */
  private _dialog() {
    const name = this._sheet;
    const content = (() => {
      switch (name) {
        case "cleaning": return cleaningSheet(this);
        case "rooms": return roomsSheet(this);
        case "station": return stationSheet(this);
        case "maintenance": return maintenanceSheet(this);
        case "settings": return settingsSheet(this);
        case "history": return historySheet(this);
        case "remote": return remoteSheet(this);
        default: return nothing;
      }
    })();
    return html`<dialog
      class=${name && name !== "remote" ? "tabbed" : ""}
      aria-labelledby="sheet-title"
      @close=${() => this._sheet && this._closeSheet()}
      @click=${(e: Event) => e.target === e.currentTarget && Date.now() - this._options.closedAt > 300 && this._closeSheet()}
    >
      ${name
        ? html`<div class="dialog-header">
              <h2 class="dialog-title" id="sheet-title">${this.t(`sheet.${name}` as StringKey)}</h2>
              <button class="icon-button" aria-label=${this.t("sheet.close")} @click=${() => this._closeSheet()}><ha-icon icon="mdi:close"></ha-icon></button>
            </div>
            ${name === "remote"
              ? nothing
              : html`<div class="dialog-tabs" role="tablist">
                  ${SHEETS.map((s) => html`<button class="chip" role="tab" aria-selected=${s.name === name ? "true" : "false"} aria-pressed=${s.name === name ? "true" : "false"} @click=${() => this._openSheet(s.name)}>
                    <ha-icon icon=${s.icon}></ha-icon><span>${this.t(`sheet.${s.name}` as StringKey)}</span>
                  </button>`)}
                </div>`}
            <div class="dialog-content">${content}</div>
            ${this._selectMenu()}`
        : nothing}
    </dialog>`;
  }
}
