// Unit tests for entity helpers: reading the robot's floor (map) from the vacuum,
// which the card and the rooms feature use to forget a pick made on another floor.

import { test } from "node:test";
import assert from "node:assert/strict";
import { floorOf } from "../src/entities";
import type { HassEntity } from "../src/types";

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
