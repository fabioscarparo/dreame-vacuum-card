// Unit tests for entity helpers: reading the robot's floor (map) from the vacuum,
// which the card and the rooms feature use to forget a pick made on another floor,
// and finding the integration's version for the debug info.

import { test } from "node:test";
import assert from "node:assert/strict";
import { floorOf, integrationVersion } from "../src/entities";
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
