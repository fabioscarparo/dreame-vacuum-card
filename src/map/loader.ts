// Map loader for camera.*_map_data.
//
// Downloads and decodes the map whenever the camera's picture URL (or frame key)
// changes. Serialised to one request at a time, throttled to `minInterval`, timed
// out so a hung request never locks future updates, and keeps the last good map
// on transient errors.

import type { HomeAssistant } from "../types";
import { decodeMapPng, type VectorMap } from "./model";

/** True when two decoded maps represent the same floor (segments and rough bounds match). */
function sameFloor(a: VectorMap, b: VectorMap): boolean {
  if (a.segments.length !== b.segments.length) return false;
  for (let i = 0; i < a.segments.length; i++) if (a.segments[i].id !== b.segments[i].id) return false;
  return Math.abs(a.bounds.minX - b.bounds.minX) < 100 && Math.abs(a.bounds.maxY - b.bounds.maxY) < 100;
}

export class MapLoader {
  map?: VectorMap;
  error?: string;
  loading = false;
  private hass?: HomeAssistant;
  private loadedKey?: string;
  private queued?: { url: string; key: string };
  private keepPath = false;
  /** Key of the frame being downloaded, if any. */
  private inflight?: string;
  private abort?: AbortController;
  private nextAllowed = 0;
  private timer?: ReturnType<typeof setTimeout>;
  private disposed = false;

  constructor(
    private onChange: () => void,
    private minInterval = 2500,
    private fetchTimeout = 15000,
    private retryDelay = 5000,
  ) {}

  /** Call on every hass update with the camera's entity_picture; fetches only when `key` changed. */
  update(hass: HomeAssistant, picture: string | undefined, key: string | undefined = picture, keepPath = false) {
    this.disposed = false;
    this.hass = hass;
    this.keepPath = keepPath;
    if (!picture) {
      this._cancelPending();
      this.loadedKey = undefined;
      if (this.map || this.error || this.loading) {
        this.map = undefined;
        this.error = undefined;
        this.loading = false;
        this.onChange();
      }
      return;
    }
    const versionKey = key || picture;
    if (versionKey === this.loadedKey || versionKey === this.inflight || versionKey === this.queued?.key) return;
    this.queued = { url: picture, key: versionKey };
    this.schedule();
  }

  /** Cancels any pending or in-flight download (card disconnected); keeps the last decoded map. */
  dispose() {
    this.disposed = true;
    this._cancelPending();
    this.hass = undefined;
    this.loading = false;
  }

  /** Forgets everything about the current map (the card now shows another robot). */
  reset() {
    this._cancelPending();
    this.map = undefined;
    this.error = undefined;
    this.loadedKey = undefined;
    this.loading = false;
    this.nextAllowed = 0;
  }

  private _cancelPending() {
    if (this.timer !== undefined) {
      clearTimeout(this.timer);
      this.timer = undefined;
    }
    this.queued = undefined;
    const ctrl = this.abort;
    this.abort = undefined;
    ctrl?.abort();
    this.inflight = undefined;
  }

  /** Starts the next download once the throttle/backoff window passes, unless one is running. */
  private schedule() {
    if (this.disposed || this.inflight !== undefined) return;
    if (this.timer !== undefined) clearTimeout(this.timer);
    const wait = Math.max(0, this.nextAllowed - Date.now());
    this.timer = setTimeout(() => {
      this.timer = undefined;
      void this.fetch();
    }, wait);
  }

  /** Downloads and decodes the queued URL; keeps the previous map if it fails. */
  private async fetch() {
    const req = this.queued;
    const hass = this.hass;
    if (this.disposed || !req || !hass) return;
    this.queued = undefined;
    this.inflight = req.key;
    this.nextAllowed = Date.now() + this.minInterval;
    if (!this.map) {
      this.loading = true;
      this.onChange();
    }
    const controller = new AbortController();
    this.abort = controller;
    const timeout = setTimeout(() => controller.abort(), this.fetchTimeout);
    try {
      const { url } = req;
      const signed = /[?&]token=/.test(url);
      const res = !signed && hass.fetchWithAuth
        ? await hass.fetchWithAuth(url, { signal: controller.signal, cache: "no-store" })
        : await fetch(hass.hassUrl ? hass.hassUrl(url) : url, { credentials: "same-origin", cache: "no-store", signal: controller.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const next = await decodeMapPng(new Uint8Array(await res.arrayBuffer()));
      if (this.abort !== controller) return;
      // dreame-vacuum's JSON map renderer omits `path` entities when a frame re-renders without
      // changing path length; preserve the active run's path on the same floor instead of wiping it.
      if (!next.paths.length && this.keepPath && this.map?.paths.length && sameFloor(this.map, next)) {
        next.paths = this.map.paths;
      }
      this.map = next;
      this.loadedKey = req.key;
      this.error = undefined;
    } catch (err: any) {
      if (this.abort !== controller || this.disposed) return;
      this.error = err?.name === "AbortError" ? "Request timed out" : (err?.message ?? String(err));
      this.nextAllowed = Date.now() + this.retryDelay;
    } finally {
      clearTimeout(timeout);
      if (this.abort === controller) {
        this.abort = undefined;
        this.loading = false;
        this.inflight = undefined;
        if (!this.disposed) {
          this.onChange();
          if (this.queued) this.schedule();
        }
      }
    }
  }
}
