// Map loader for camera.*_map_data.
//
// Downloads and decodes the map whenever the camera's picture URL changes
// (the integration adds ?v=... on every new frame). One request at a time,
// at most one every `minInterval` ms, and the last good map stays on errors.

import type { HomeAssistant } from "../types";
import { decodeMapPng, type VectorMap } from "./model";

export class MapLoader {
  map?: VectorMap;
  error?: string;
  loading = false;
  private url?: string;
  private queued?: string;
  private inflight = false;
  private last = 0;
  private timer?: number;

  constructor(private onChange: () => void, private minInterval = 2500) {}

  /** Call on every hass update with the camera's entity_picture; fetches only when it changed. */
  update(hass: HomeAssistant, picture: string | undefined) {
    if (!picture) {
      if (this.map || this.error || this.loading) {
        this.map = undefined;
        this.error = undefined;
        this.loading = false;
        this.url = undefined;
        this.onChange();
      }
      return;
    }
    if (picture === this.url || picture === this.queued) return;
    this.queued = picture;
    this.schedule(hass);
  }

  /** Cancels a pending download (card removed). */
  dispose() {
    window.clearTimeout(this.timer);
  }

  /** Starts the next download after the minimum interval, unless one is running. */
  private schedule(hass: HomeAssistant) {
    if (this.inflight) return;
    window.clearTimeout(this.timer);
    const wait = Math.max(0, this.last + this.minInterval - Date.now());
    this.timer = window.setTimeout(() => this.fetch(hass), wait);
  }

  /** Downloads and decodes the queued URL; keeps the previous map if it fails. */
  private async fetch(hass: HomeAssistant) {
    const url = this.queued;
    if (!url) return;
    this.queued = undefined;
    this.inflight = true;
    this.last = Date.now();
    if (!this.map) {
      this.loading = true;
      this.onChange();
    }
    try {
      const signed = /[?&]token=/.test(url);
      const res = !signed && hass.fetchWithAuth ? await hass.fetchWithAuth(url) : await fetch(hass.hassUrl ? hass.hassUrl(url) : url, { credentials: "same-origin" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      this.map = await decodeMapPng(new Uint8Array(await res.arrayBuffer()));
      this.error = undefined;
    } catch (err: any) {
      this.error = err?.message ?? String(err);
    } finally {
      this.url = url;
      this.loading = false;
      this.inflight = false;
      this.onChange();
      if (this.queued) this.schedule(hass);
    }
  }
}
