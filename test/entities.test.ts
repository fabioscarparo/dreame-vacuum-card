// Unit tests for entity helpers: reading the robot's floor (map) from the vacuum,
// which the card and the rooms feature use to forget a pick made on another floor,
// finding the integration's version for the debug info, and telling when entities must
// be shown again although no state changed.

import { test } from "node:test";
import assert from "node:assert/strict";
import { displayChanged, floorOf, integrationVersion, resolve } from "../src/entities";
import type { HassEntity, HomeAssistant } from "../src/types";

const vacuum = (attributes: Record<string, unknown>): HassEntity => ({
  entity_id: "vacuum.robot",
  state: "docked",
  attributes,
  last_changed: "",
  last_updated: "",
});

test("the floor is the map id, else the map name, as a string", () => {
  assert.equal(floorOf(vacuum({ selected_map_id: 3, selected_map: "Map 1" })), "3");
  assert.equal(floorOf(vacuum({ selected_map: "Map 1" })), "Map 1");
  assert.equal(floorOf(vacuum({ selected_map_id: 0 })), "0");
});

test("the floor is unknown without the robot or its map", () => {
  assert.equal(floorOf(undefined), undefined);
  assert.equal(floorOf(vacuum({})), undefined);
  assert.equal(floorOf(vacuum({ selected_map_id: null, selected_map: "" })), undefined);
});

const update = (entity_id: string, attributes: Record<string, unknown>): HassEntity => ({
  entity_id,
  state: "off",
  attributes,
  last_changed: "",
  last_updated: "",
});
const withStates = (...states: HassEntity[]) =>
  ({ states: Object.fromEntries(states.map((s) => [s.entity_id, s])) }) as HomeAssistant;

const card = update("update.dreame_vacuum_card_update", {
  friendly_name: "Dreame Vacuum Card",
  installed_version: "v0.1.6",
  release_url: "https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.6",
  entity_picture: null,
});
const integration = update("update.dreame_vacuum_update", {
  friendly_name: "Dreame Vacuum",
  installed_version: "v2.0.3",
  release_url: "https://github.com/Tasshack/dreame-vacuum/releases/tag/v2.0.3",
  entity_picture: "/api/brands/integration/dreame_vacuum/icon.png",
});

test("the integration version comes from its own update entity, not from this card's", () => {
  assert.equal(integrationVersion(withStates(card, integration)), "v2.0.3");
});

test("the integration is found by its icon or by its repository", () => {
  const byRepo = update("update.a", { ...integration.attributes, entity_picture: null });
  const byIcon = update("update.b", {
    ...integration.attributes,
    release_url: null,
    entity_picture: "https://brands.home-assistant.io/_/dreame_vacuum/icon.png",
  });
  assert.equal(integrationVersion(withStates(card, byRepo)), "v2.0.3");
  assert.equal(integrationVersion(withStates(card, byIcon)), "v2.0.3");
});

test("there is no integration version without its update entity", () => {
  assert.equal(integrationVersion(withStates(card)), undefined);
  assert.equal(integrationVersion(withStates()), undefined);
});

const entityState = (entity_id: string, state: string, attributes: Record<string, unknown> = {}): HassEntity => ({
  entity_id,
  state,
  attributes,
  last_changed: "",
  last_updated: "",
});

const makeHass = (states: HassEntity[], keys: Record<string, string>): HomeAssistant => ({
  states: Object.fromEntries(states.map((s) => [s.entity_id, s])),
  entities: Object.fromEntries(
    Object.entries(keys).map(([entity_id, translation_key]) => [
      entity_id,
      { entity_id, device_id: "device-1", platform: "dreame_vacuum", translation_key },
    ]),
  ),
  devices: { "device-1": { id: "device-1", name: "Robot" } },
  language: "en",
  locale: { language: "en" },
  themes: {},
  config: {},
  callService: async () => undefined,
  callWS: async () => undefined as any,
});

test("resolve prefers a live entity over a restored duplicate with the same key", () => {
  const restored = entityState("select.robot_mode", "sweeping", { restored: true });
  const live = entityState("select.robot_mode_2", "mopping");
  const hass = makeHass([restored, live], {
    "select.robot_mode": "cleaning_mode",
    "select.robot_mode_2": "cleaning_mode",
  });
  const res = resolve(hass, { type: "custom:dreame-card", device_id: "device-1" });
  assert.equal(res.global.get("select.cleaning_mode"), "select.robot_mode_2");
});

test("resolve keeps a live entity even if a restored duplicate appears later", () => {
  const live = entityState("select.robot_mode", "sweeping");
  const restored = entityState("select.robot_mode_2", "mopping", { restored: true });
  const hass = makeHass([live, restored], {
    "select.robot_mode": "cleaning_mode",
    "select.robot_mode_2": "cleaning_mode",
  });
  const res = resolve(hass, { type: "custom:dreame-card", device_id: "device-1" });
  assert.equal(res.global.get("select.cleaning_mode"), "select.robot_mode");
});

test("resolve prefers a live unavailable entity over a restored unavailable one", () => {
  const restored = entityState("sensor.robot_status", "unavailable", { restored: true });
  const live = entityState("sensor.robot_status_2", "unavailable");
  const hass = makeHass([restored, live], {
    "sensor.robot_status": "status",
    "sensor.robot_status_2": "status",
  });
  const res = resolve(hass, { type: "custom:dreame-card", device_id: "device-1" });
  assert.equal(res.global.get("sensor.status"), "sensor.robot_status_2");
});

test("entities are shown again when the formatter arrives with the translations, not on every hass", () => {
  const hass = {
    states: {},
    entities: {},
    devices: {},
    language: "it",
    locale: { language: "it" },
    formatEntityState: () => "charging_completed",
  } as unknown as HomeAssistant;
  assert.equal(displayChanged(hass, { ...hass, states: {} }), false);
  assert.equal(displayChanged(hass, { ...hass, formatEntityState: () => "Ricarica completata" }), true);
  assert.equal(displayChanged(hass, { ...hass, language: "en" }), true);
  assert.equal(displayChanged(hass, { ...hass, entities: {} }), true);
});
