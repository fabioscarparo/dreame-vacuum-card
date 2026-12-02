// Type definitions shared by the whole card.
//
// - The subset of the Home Assistant frontend `hass` object the card reads
//   (states, entity and device registries, locale, theme, services).
// - The card configuration (YAML keys and their meaning).
// - Geometry in robot millimetres, used by zones and points.
// Kept local on purpose: the frontend's own types are not a public package.

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
  last_changed: string;
  last_updated: string;
}

export interface EntityRegistryDisplayEntry {
  entity_id: string;
  device_id?: string | null;
  platform?: string;
  translation_key?: string | null;
  entity_category?: "config" | "diagnostic" | null;
  hidden?: boolean;
  name?: string | null;
  icon?: string | null;
  display_precision?: number;
}

export interface DeviceRegistryEntry {
  id: string;
  name?: string | null;
  name_by_user?: string | null;
  model?: string | null;
  manufacturer?: string | null;
}

export interface HomeAssistant {
  states: Record<string, HassEntity>;
  entities: Record<string, EntityRegistryDisplayEntry>;
  devices: Record<string, DeviceRegistryEntry>;
  language: string;
  locale: { language: string; number_format?: string; time_format?: string; time_zone?: string };
  themes: { darkMode?: boolean };
  config: { time_zone?: string; version?: string };
  user?: { is_admin?: boolean; name?: string };
  /** Services by domain, as Home Assistant describes them (only the names are read). */
  services?: Record<string, Record<string, unknown>>;
  callService(domain: string, service: string, data?: Record<string, unknown>): Promise<unknown>;
  callWS<T = unknown>(msg: Record<string, unknown>): Promise<T>;
  fetchWithAuth?(path: string, init?: RequestInit): Promise<Response>;
  hassUrl?(path?: string): string;
  formatEntityState?(stateObj: HassEntity, state?: string): string;
}

export type Mode = "all" | "rooms" | "zone" | "spot" | "goto";
export const ALL_MODES: Mode[] = ["all", "rooms", "zone", "spot", "goto"];

export type Section = "header" | "alerts" | "status" | "map" | "modes" | "quick" | "actions" | "menu";

export interface CardConfig {
  type: string;
  /** The robot, picked in the editor. */
  device_id?: string;
  /** Alternative to device_id: the vacuum entity. */
  entity?: string;
  name?: string;
  icon?: string;
  /** Accent color: a Home Assistant color name or any CSS color. */
  color?: string;
  modes?: Mode[];
  default_mode?: Mode;
  /** Extra clockwise rotation of the map, on top of the robot's own. */
  rotate?: 0 | 90 | 180 | 270;
  /** Map height in px; 0 or unset follows the map's own shape. */
  map_height?: number;
  show_path?: boolean;
  show_restrictions?: boolean;
  show_room_labels?: boolean;
  /** Furniture and carpets the robot recognised (default true). */
  show_furniture?: boolean;
  /** Obstacle markers with their photos (default true). */
  show_obstacles?: boolean;
  hide?: Section[];
}

/** Rectangle in robot millimetres: [x0, y0, x1, y1]. */
export type Zone = [number, number, number, number];
export type Point = [number, number];
