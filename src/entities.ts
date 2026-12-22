// Entity discovery for one robot.
//
// The card never asks for entity ids: it takes the device (or the vacuum
// entity) and reads every entity of that device from the entity registry,
// keyed by "domain.translation_key". This survives renamed entities, the
// "_2" suffixes Home Assistant adds, and every UI language.
// Per-room entities share their key with the global ones (cleaning_mode,
// suction_level...): they are told apart by "_room_<id>_" in the entity id.
// When two entities share a key, the one with a real state wins.

import type { CardConfig, HassEntity, HomeAssistant } from "./types";

export const DOMAIN = "dreame_vacuum";
const ROOM_RE = /_room_(\d+)_/;

export interface Resolved {
  deviceId?: string;
  deviceName: string;
  vacuum?: string;
  /** "domain.translation_key" -> entity id, for the robot-wide entities. */
  global: Map<string, string>;
  /** Room id -> ("domain.translation_key" -> entity id). */
  rooms: Map<number, Map<string, string>>;
  /** Every entity of the device. */
  all: string[];
}

const NO_VALUE = new Set(["unavailable", "unknown", ""]);

/** Vacuum states of a run under way: the robot keeps its map (floor) until it ends. */
export const RUNNING = new Set(["cleaning", "returning", "paused"]);

/** The robot's current map (its floor), from the vacuum's attributes; undefined while unknown. */
export function floorOf(vacuum?: HassEntity): string | undefined {
  const id = vacuum?.attributes.selected_map_id ?? vacuum?.attributes.selected_map;
  return id === undefined || id === null || id === "" ? undefined : String(id);
}

/** True when the entity exists and reports a real state. */
export function hasValue(st?: HassEntity): st is HassEntity {
  return !!st && !NO_VALUE.has(st.state);
}

/** "self_clean" as "Self clean", for keys without an entity to name them. */
export function humanize(key: string): string {
  return key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, " ");
}

/** A select whose options are only "unavailable" is a setting the current mode doesn't use. */
export function isUsable(st?: HassEntity): st is HassEntity {
  if (!hasValue(st)) return false;
  if (st.attributes.restored) return false;
  const opts = st.attributes.options;
  if (Array.isArray(opts) && (opts.length === 0 || (opts.length === 1 && opts[0] === "unavailable"))) return false;
  return true;
}

/** True when `candidate` should replace `current` for the same key (real state beats restored or unavailable). */
function better(hass: HomeAssistant, candidate: string, current: string): boolean {
  const a = hass.states[candidate];
  const b = hass.states[current];
  const score = (s?: HassEntity) => (s ? (hasValue(s) ? 2 : 0) + (s.attributes.restored ? 0 : 1) : -1);
  return score(a) > score(b);
}

/**
 * True when something every entity is shown with differs between two hass objects: the
 * registries, the language, or the state formatter, which Home Assistant replaces once
 * the translations are loaded, without touching any state.
 */
export function displayChanged(old: HomeAssistant, hass: HomeAssistant): boolean {
  return (
    old.entities !== hass.entities ||
    old.devices !== hass.devices ||
    old.locale !== hass.locale ||
    old.language !== hass.language ||
    old.formatEntityState !== hass.formatEntityState
  );
}

/** Device id from the config: `device_id`, or the device of `entity`. */
export function findDeviceId(hass: HomeAssistant, config: CardConfig): string | undefined {
  if (config.device_id) return config.device_id;
  if (config.entity) return hass.entities?.[config.entity]?.device_id ?? undefined;
  return undefined;
}

/** Builds the key -> entity id maps for the configured robot. Call again only when the registry changes. */
export function resolve(hass: HomeAssistant, config: CardConfig): Resolved {
  const deviceId = findDeviceId(hass, config);
  const device = deviceId ? hass.devices?.[deviceId] : undefined;
  const res: Resolved = {
    deviceId,
    deviceName: device?.name_by_user || device?.name || "",
    global: new Map(),
    rooms: new Map(),
    all: [],
  };
  if (!deviceId) {
    if (config.entity) res.vacuum = config.entity;
    return res;
  }
  for (const entry of Object.values(hass.entities || {})) {
    if (entry.device_id !== deviceId) continue;
    const id = entry.entity_id;
    res.all.push(id);
    const domain = id.split(".")[0];
    const tk = entry.translation_key || (domain === "vacuum" ? "vacuum" : undefined);
    if (domain === "vacuum") {
      if (!res.vacuum || better(hass, id, res.vacuum)) res.vacuum = id;
      continue;
    }
    if (!tk) continue;
    const key = `${domain}.${tk}`;
    const room = domain !== "camera" ? ROOM_RE.exec(id) : null;
    if (room) {
      const rid = Number(room[1]);
      let map = res.rooms.get(rid);
      if (!map) res.rooms.set(rid, (map = new Map()));
      if (!map.has(key) || better(hass, id, map.get(key)!)) map.set(key, id);
    } else if (!res.global.has(key) || better(hass, id, res.global.get(key)!)) {
      res.global.set(key, id);
    }
  }
  if (!res.vacuum && config.entity) res.vacuum = config.entity;
  res.all.sort();
  return res;
}

/** First device of the integration with a vacuum entity, for the card picker. */
export function firstDevice(hass: HomeAssistant): string | undefined {
  const entry = Object.values(hass.entities || {}).find(
    (e) => e.platform === DOMAIN && e.entity_id.startsWith("vacuum.") && e.device_id,
  );
  return entry?.device_id ?? undefined;
}

/**
 * Installed version of the dreame-vacuum integration, from the update entity
 * the Marketplace (or HACS) creates for it. Matched by the integration's icon
 * or by its repository, named dreame-vacuum, so that other repositories with
 * "dreame vacuum" in their name, such as this card, are not taken for it.
 */
export function integrationVersion(hass: HomeAssistant): string | undefined {
  const repo = /github\.com\/[^/]+\/dreame-vacuum(?:[/?#]|$)/i;
  const update = Object.values(hass.states).find(
    (s) =>
      s.entity_id.startsWith("update.") &&
      (String(s.attributes.entity_picture ?? "").includes(`/${DOMAIN}/icon`) || repo.test(String(s.attributes.release_url ?? ""))),
  );
  const version = update?.attributes.installed_version;
  return typeof version === "string" ? version : undefined;
}

/**
 * The entity's own name: its friendly name without the device name in front
 * (and without the room name at the end, for per-room entities).
 */
export function entityLabel(st: HassEntity | undefined, deviceName: string, roomName?: string): string {
  if (!st) return "";
  let name = String(st.attributes.friendly_name ?? st.entity_id);
  const dn = deviceName.trim();
  if (dn && name.startsWith(dn)) name = name.slice(dn.length).trim();
  if (roomName && name.endsWith(roomName)) name = name.slice(0, -roomName.length).trim();
  if (!name) name = String(st.attributes.friendly_name ?? st.entity_id);
  return name.charAt(0).toUpperCase() + name.slice(1);
}

/** A room of the selected map, for the card's chips and labels. */
export interface RoomInfo {
  id: number;
  name: string;
  icon?: string;
  hidden?: boolean;
}

/**
 * Rooms of the robot's selected map, from the vacuum's `rooms` attribute (map name ->
 * rooms), with visibility from the per-room select; `fallback` (the map's own segments)
 * when the attribute is missing.
 */
export function listRooms(hass: HomeAssistant, res: Resolved, fallback?: Array<{ id: number; name: string }>): RoomInfo[] {
  const attrs = (res.vacuum ? hass.states[res.vacuum]?.attributes : undefined) ?? {};
  const byMap = attrs.rooms;
  let list: any[] | undefined;
  if (byMap && typeof byMap === "object" && !Array.isArray(byMap)) list = byMap[attrs.selected_map] ?? Object.values(byMap)[0];
  else if (Array.isArray(byMap)) list = byMap;
  if (!list?.length && fallback) list = fallback;
  return (list ?? [])
    .filter((r) => Number.isFinite(Number(r.id)))
    .map((r) => {
      const id = Number(r.id);
      const vis = res.rooms.get(id)?.get("select.visibility");
      return { id, name: String(r.name ?? `#${id}`), icon: r.icon, hidden: vis ? hass.states[vis]?.state === "hidden" : false };
    });
}
