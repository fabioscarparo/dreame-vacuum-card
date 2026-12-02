// Unit tests for the redaction of the debug info: nothing personal may reach a
// bug report, while the data needed to debug the card stays.

import { test } from "node:test";
import assert from "node:assert/strict";
import { redact } from "../src/redact";

test("tokens in URLs, IP and MAC addresses and emails are replaced inside strings", () => {
  const out = redact({
    picture: "/api/camera_proxy/camera.robot_map?token=abc123&v=5",
    note: "robot at 192.168.1.40, mac 70:C9:32:AB:CD:EF, owner me@example.com",
  }) as Record<string, string>;
  assert.equal(out.picture, "/api/camera_proxy/camera.robot_map?token=REDACTED&v=5");
  assert.equal(out.note, "robot at x.x.x.x, mac xx:xx:xx:xx:xx:xx, owner x@x");
});

test("values of personal keys are dropped at any depth", () => {
  const out = redact({ ap: { ssid: "Home", bssid: "x", rssi: -40, ip: "10.0.0.2" }, serial_number: "SN1", list: [{ token: "t" }] }) as any;
  assert.deepEqual(out.ap, { ssid: "REDACTED", bssid: "REDACTED", rssi: -40, ip: "REDACTED" });
  assert.equal(out.serial_number, "REDACTED");
  assert.equal(out.list[0].token, "REDACTED");
});

test("what the card needs to debug stays as it is", () => {
  const value = { options: ["sweeping", "mopping"], unit_of_measurement: "%", rooms: [{ id: 1, name: "Kitchen" }], battery: 90, version: "4.3.9_3955" };
  assert.deepEqual(redact(value), value);
});
