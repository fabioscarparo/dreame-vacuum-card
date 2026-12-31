// Unit tests for the card's translations: every language has every English key,
// keeps the same {placeholders}, and follows the writing rules of the project
// (no long dashes, no empty strings or stray spaces).

import { test } from "node:test";
import assert from "node:assert/strict";
import { STRINGS, inSentence, t } from "../src/localize";
import type { HomeAssistant } from "../src/types";

const en = STRINGS.en as Record<string, string>;
const languages = Object.entries(STRINGS) as Array<[string, Record<string, string>]>;
const placeholders = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort();
const hassIn = (language: string) => ({ locale: { language } }) as unknown as HomeAssistant;

test("every language has exactly the English keys", () => {
  const keys = Object.keys(en).sort();
  for (const [l, table] of languages) assert.deepEqual(Object.keys(table).sort(), keys, l);
});

test("translations keep the English placeholders", () => {
  for (const [l, table] of languages)
    for (const [key, s] of Object.entries(table)) assert.deepEqual(placeholders(s), placeholders(en[key]), `${l} ${key}`);
});

test("no long dashes, empty strings or stray spaces", () => {
  for (const [l, table] of languages)
    for (const [key, s] of Object.entries(table)) {
      assert.ok(s.length > 0 && s === s.trim(), `${l} ${key} is empty or has spaces at the ends`);
      assert.ok(!/[–—]/.test(s), `${l} ${key} has a long dash`);
    }
});

test("regional languages use their base table, unknown ones English", () => {
  assert.equal(t(hassIn("de-CH"), "sheet.maintenance"), "Wartung");
  assert.equal(t(hassIn("fr-CA"), "sheet.maintenance"), "Entretien");
  assert.equal(t(hassIn("ja"), "sheet.maintenance"), "Maintenance");
});

test("Home Assistant's Simplified Chinese locale uses the translated table", () => {
  const hans = hassIn("zh-Hans");
  assert.equal(t(hans, "sheet.maintenance"), "维护");
  assert.equal(t(hans, "action.clean_rooms", { n: 3 }), "清洁 3 个房间");
  assert.equal(t(hans, "consumable.confirm", { name: "主刷" }), "确定要重置主刷吗？");
  assert.equal(t(hassIn("zh-Hant"), "sheet.maintenance"), "Maintenance");
});

test("names keep their capital inside German sentences only", () => {
  assert.equal(inSentence(hassIn("de"), "Hauptbürste"), "Hauptbürste");
  assert.equal(inSentence(hassIn("it"), "Spazzola principale"), "spazzola principale");
  assert.equal(t(hassIn("de"), "consumable.confirm", { name: inSentence(hassIn("de"), "Hauptbürste") }), "Hauptbürste zurücksetzen?");
});
