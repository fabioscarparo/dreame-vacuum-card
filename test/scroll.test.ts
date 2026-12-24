// Unit tests for the page lock: the page scrolls again only when no sheet needs
// it still, and gets its own styles back.

import { test } from "node:test";
import assert from "node:assert/strict";
import { lockPage, unlockPage } from "../src/scroll";

/** A page with (or without) a scrollbar that takes room. */
function page(clientWidth: number) {
  const style = { overflow: "auto", scrollbarGutter: "" };
  Object.assign(globalThis, { window: { innerWidth: 1000 }, document: { documentElement: { clientWidth, style } } });
  return style;
}

test("the page stays still until the last sheet closes", () => {
  const style = page(985);
  const a = {};
  const b = {};
  lockPage(a);
  lockPage(a);
  assert.deepEqual(style, { overflow: "hidden", scrollbarGutter: "stable" });
  lockPage(b);
  unlockPage(a);
  assert.equal(style.overflow, "hidden");
  unlockPage(b);
  assert.deepEqual(style, { overflow: "auto", scrollbarGutter: "" });
});

test("unlocking without a lock leaves the page alone", () => {
  const style = page(1000);
  unlockPage({});
  assert.deepEqual(style, { overflow: "auto", scrollbarGutter: "" });
  const a = {};
  lockPage(a);
  // No scrollbar in the way: no room to keep
  assert.deepEqual(style, { overflow: "hidden", scrollbarGutter: "" });
  unlockPage(a);
  assert.equal(style.overflow, "auto");
});
