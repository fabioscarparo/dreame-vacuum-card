// Unit tests for the tap handling of the map: a double tap is two taps close in
// time and place.

import { test } from "node:test";
import assert from "node:assert/strict";
import { isDoubleTap } from "../src/map/map-view";

test("two quick taps in the same place are a double tap", () => {
  const last = { at: 1000, pos: [100, 100] as [number, number], picked: true };
  assert.equal(isDoubleTap(last, 1200, [105, 96]), true);
  assert.equal(isDoubleTap(undefined, 1200, [100, 100]), false);
  // Too late, or on another room
  assert.equal(isDoubleTap(last, 1600, [100, 100]), false);
  assert.equal(isDoubleTap(last, 1200, [160, 100]), false);
});
