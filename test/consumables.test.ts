// Unit tests for the consumables: naming the parts of the integration's maintenance
// notice, which lists them by its own keys ("sensor", "wheel"), not by text.

import { test } from "node:test";
import assert from "node:assert/strict";
import { maintenancePart, partText, uniqueParts, type PartHost } from "../src/consumables";
import type { HassEntity } from "../src/types";

const entity = (entity_id: string, state: string, friendly_name: string): HassEntity => ({
  entity_id,
  state,
  attributes: { friendly_name, unit_of_measurement: "%" },
  last_changed: "",
  last_updated: "",
});

// A robot with a wheel the card shows, and a tank filter it doesn't
const states: Record<string, HassEntity> = {
  "sensor.robot_wheel_dirty_left": entity("sensor.robot_wheel_dirty_left", "0", "Robot Pulizia ruote"),
  "sensor.robot_tank_filter_left": entity("sensor.robot_tank_filter_left", "3", "Robot Filtro serbatoio"),
};
const keys: Record<string, string> = {
  "sensor.wheel_dirty_left": "sensor.robot_wheel_dirty_left",
  "sensor.tank_filter_left": "sensor.robot_tank_filter_left",
};
const host: PartHost = {
  t: (key) => ({ "consumable.wheel_dirty": "Ruota", "consumable.sensor_dirty": "Sensori" })[key as string] ?? key,
  eid: (key) => keys[key],
  st: (id) => (id ? states[id] : undefined),
  label: (id) => String(states[id]?.attributes.friendly_name).replace(/^Robot /, ""),
  fmt: (st) => `${st.state} %`,
};

test("a part the card shows gets the card's name and sensor", () => {
  const part = maintenancePart(host, "wheel");
  assert.equal(part.name, "Ruota");
  assert.equal(part.left?.entity_id, "sensor.robot_wheel_dirty_left");
});

test("another part gets the name of the integration's sensor", () => {
  const part = maintenancePart(host, "tank_filter");
  assert.equal(part.name, "Filtro serbatoio");
  assert.equal(part.left?.entity_id, "sensor.robot_tank_filter_left");
});

test("a part without a sensor gets its key in words", () => {
  assert.deepEqual(maintenancePart(host, "washboard_cleaning"), { name: "Washboard cleaning" });
});

test("a part the card shows keeps its name when the robot has no sensor for it", () => {
  assert.deepEqual(maintenancePart(host, "sensor"), { name: "Sensori", left: undefined });
});

test("each part counts once, by sensor or by name", () => {
  const wheel = maintenancePart(host, "wheel");
  const parts = uniqueParts([wheel, maintenancePart(host, "wheel"), { name: "Sensori" }, { name: "Sensori" }]);
  assert.deepEqual(parts.map((p) => p.name), ["Ruota", "Sensori"]);
});

test("the text has the remaining life when the robot reports it", () => {
  assert.equal(partText(host, maintenancePart(host, "wheel")), "Ruota 0 %");
  assert.equal(partText(host, { name: "Sensori" }), "Sensori");
});
