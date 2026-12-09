// The robot's consumables: the ones the card shows as tiles, and the parts the
// integration lists in its maintenance notice (binary_sensor.maintenance).
//
// The notice names parts by the integration's own keys ("sensor", "wheel",
// "water_outlet_filter"), not by text: here they get the card's name for the
// part, or the name of the integration's sensor for it.

import { hasValue, humanize } from "./entities";
import type { StringKey } from "./localize";
import type { HassEntity } from "./types";

/** Consumables: remaining-life sensors ("<key>_left", "<key>_time_left") and their reset button. */
export const CONSUMABLES: Array<{ key: string; reset: string }> = [
  { key: "main_brush", reset: "button.reset_main_brush" },
  { key: "side_brush", reset: "button.reset_side_brush" },
  { key: "filter", reset: "button.reset_filter" },
  { key: "mop_pad", reset: "button.reset_mop_pad" },
  { key: "sensor_dirty", reset: "button.reset_sensor" },
  { key: "wheel_dirty", reset: "button.reset_wheel" },
  { key: "water_outlet_filter_dirty", reset: "button.reset_water_outlet_filter" },
  { key: "onboard_dirty_water_tank", reset: "button.reset_onboard_dirty_water_tank" },
];

/** What naming a part needs from the card. */
export interface PartHost {
  t(key: StringKey): string;
  /** Entity id by "domain.translation_key". */
  eid(key: string): string | undefined;
  st(id?: string): HassEntity | undefined;
  /** Display name of the entity, without the device name. */
  label(id: string): string;
  fmt(st: HassEntity): string;
}

/** A part of the robot: its name and, when the robot reports it, its remaining-life sensor. */
export interface Part {
  name: string;
  left?: HassEntity;
}

/** A consumable of the card, with its name and remaining-life sensor. */
export function consumablePart(host: PartHost, c: (typeof CONSUMABLES)[number]): Part {
  return { name: host.t(`consumable.${c.key}` as StringKey), left: host.st(host.eid(`sensor.${c.key}_left`)) };
}

/**
 * A part of the integration's maintenance notice, by its key: the card's consumable when
 * the card shows that part (matched by its reset button, "button.reset_<key>"), else the
 * integration's sensor for it and its name, already translated, else the key in words.
 */
export function maintenancePart(host: PartHost, item: string): Part {
  const known = CONSUMABLES.find((c) => c.reset === `button.reset_${item}`);
  if (known) return consumablePart(host, known);
  const id = host.eid(`sensor.${item}_left`) ?? host.eid(`sensor.${item}_dirty_left`);
  if (id) return { name: host.label(id), left: host.st(id) };
  return { name: humanize(item) };
}

/** Each part once: the same sensor, or the same name without a sensor, counts once. */
export function uniqueParts(parts: Part[]): Part[] {
  const seen = new Set<string>();
  return parts.filter((p) => {
    const key = p.left?.entity_id ?? p.name;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** "Wheel 0 %": the name, with the remaining life when the robot reports it. */
export function partText(host: PartHost, part: Part): string {
  return hasValue(part.left) ? `${part.name} ${host.fmt(part.left)}` : part.name;
}
