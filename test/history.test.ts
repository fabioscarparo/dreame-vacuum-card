// Unit tests for cleaning history attribute parsing.

import { test } from "node:test";
import assert from "node:assert/strict";
import { historyRunsFromAttributes } from "../src/sheets";

test("keeps only valid cleaning history runs with positive timestamps", () => {
  const runs = historyRunsFromAttributes({
    "12-13 11:00": { timestamp: 1797181220, cleaned_area: "22 m²", completed: true },
    "": { timestamp: 1797181000, cleaned_area: "10 m²" },
    "   ": { timestamp: 1797180000 },
    invalid_zero: { timestamp: 0 },
    invalid_nan: { timestamp: "not-a-number" },
    device_class: "timestamp",
    friendly_name: "Cleaning History",
    empty_obj: {},
  });

  assert.equal(runs.length, 1);
  assert.equal(runs[0].key, "12-13 11:00");
  assert.equal(runs[0].timestamp, 1797181220);
});
