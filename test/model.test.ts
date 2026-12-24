// Unit tests for the map geometry: coordinate conversions, calibration,
// viewport math and, when a real export is in fixtures/, the decoded map
// against the integration's own robot position.

import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { affineFromCalibration, buildVectorMap, contentToMm, decodeMapPng, mmToContent, pathSvgD, readCarpets, roomAt, zoneAt, zoneFromContent, zoneFromCorners } from "../src/map/model";
import { fitView, rotate, toScreen, toWorld, zoomAt } from "../src/map/viewport";

const vector = buildVectorMap({ pixelSize: 5, layers: [], entities: [], metaData: { rotation: 270 } });

test("mm -> vector content -> mm round trip within the 10 mm grid", () => {
  for (const [x, y] of [[0, 0], [-498, -1], [1234, -5678], [-32000, 32000]]) {
    const [cx, cy] = mmToContent(vector, x, y);
    const [bx, by] = contentToMm(vector, cx, cy);
    assert.ok(Math.abs(bx - x) <= 10 && Math.abs(by - y) <= 10, `${x},${y} -> ${bx},${by}`);
  }
});

test("document rotation is applied counter-clockwise", () => {
  assert.equal(vector.rotation, 90);
  assert.equal(buildVectorMap({ layers: [], metaData: { rotation: 90 } }).rotation, 270);
  assert.equal(buildVectorMap({ layers: [] }).rotation, 0);
});

test("zones are normalised whatever the drag direction", () => {
  const a = mmToContent(vector, 1000, 2000);
  const b = mmToContent(vector, -500, 300);
  assert.deepEqual(zoneFromContent(vector, a, b), [-500, 300, 1000, 2000]);
});

test("resizing keeps the fixed corner and a minimum side", () => {
  assert.deepEqual(zoneFromCorners([0, 0], [1000, -500]), [0, -500, 1000, 0]);
  // Dragged past the fixed corner by less than the minimum: the zone keeps 200 mm on that side
  assert.deepEqual(zoneFromCorners([0, 0], [50, 1000], 200), [0, 0, 200, 1000]);
  assert.deepEqual(zoneFromCorners([0, 0], [-50, 1000], 200), [-200, 0, 0, 1000]);
});

test("zoneAt finds the topmost zone under a point", () => {
  const zones: [number, number, number, number][] = [[0, 0, 1000, 1000], [500, 500, 1500, 1500]];
  assert.equal(zoneAt(zones, [700, 700]), 1);
  assert.equal(zoneAt(zones, [100, 100]), 0);
  assert.equal(zoneAt(zones, [2000, 0]), -1);
});

test("runs on consecutive rows merge into one rectangle", () => {
  const map = buildVectorMap({
    pixelSize: 5,
    layers: [{ type: "segment", metaData: { segmentId: 1 }, compressedPixels: [10, 0, 4, 10, 1, 4, 10, 2, 4, 20, 2, 3] }],
    entities: [],
  });
  assert.equal(map.segments[0].d, "M10 0h4v3h-4zM20 2h3v1h-3z");
  assert.equal(roomAt(map, 11 * 5, 1 * 5), 1);
});

test("calibration points give the integration's affine transform", () => {
  const cal = [
    { vacuum: { x: 0, y: 0 }, map: { x: 930, y: 434 } },
    { vacuum: { x: 1000, y: 0 }, map: { x: 930, y: 514 } },
    { vacuum: { x: 0, y: 1000 }, map: { x: 1010, y: 434 } },
  ];
  const [a, b, c, d, e, f] = affineFromCalibration(cal)!;
  for (const p of cal) {
    assert.ok(Math.abs(a * p.vacuum.x + b * p.vacuum.y + c - p.map.x) < 1e-6);
    assert.ok(Math.abs(d * p.vacuum.x + e * p.vacuum.y + f - p.map.y) < 1e-6);
  }
});

test("rotate by -r undoes rotate by r", () => {
  for (const r of [0, 90, 180, 270]) assert.deepEqual(rotate(rotate([3, -7], r), -r), [3, -7]);
});

test("screen <-> world are inverse and zoom keeps the anchor still", () => {
  const view = fitView({ minX: 0, minY: 0, maxX: 1000, maxY: 500 }, 400, 300);
  const p: [number, number] = [123, 45];
  const back = toScreen(view, 400, toWorld(view, 400, p));
  assert.ok(Math.abs(back[0] - p[0]) < 1e-9 && Math.abs(back[1] - p[1]) < 1e-9);
  const before = toWorld(view, 400, p);
  const zoomed = zoomAt(view, 400, 2, p, 10, 5000);
  const after = toWorld(zoomed, 400, p);
  assert.ok(Math.abs(before[0] - after[0]) < 1e-9 && Math.abs(before[1] - after[1]) < 1e-9);
});

test("empty and single-point path entries are dropped so SVG path data stays valid", () => {
  const map = buildVectorMap({
    pixelSize: 5,
    layers: [],
    entities: [
      { type: "path", points: [10, 20, 30, 40, 30, 40, 50, 60] },
      { type: "path", points: [] },
      { type: "path", points: [70, 80] },
      { type: "path", points: [90, 100, 90, 100] },
      { type: "path", points: [110, 120, 130, 140, 150] },
    ],
  });
  assert.deepEqual(map.paths, [
    [10, 20, 30, 40, 50, 60],
    [110, 120, 130, 140],
  ]);
  assert.equal(pathSvgD(map.paths), "M10 20L30 40 50 60M110 120L130 140");
  // Even if raw degenerate entries reach pathSvgD directly, it never emits "ML" or trailing "L"
  assert.equal(pathSvgD([[], [1, 2], [10, 20, 30, 40]]), "M10 20L30 40");
  assert.equal(pathSvgD([[], [1, 2]]), "");
});

const area = (x0: number, y0: number, x1: number, y1: number) => ({ x0, y0, x1, y1: y0, x2: x1, y2: y1, x3: x0, y3: y1, angle: null });

test("carpets include the detected ones, without those the user ignored", () => {
  const added = area(0, 0, 1000, 500);
  const detected = area(2000, 0, 3000, 800);
  const ignored = area(-3000, 0, -2000, 800);
  const rect = (a: ReturnType<typeof area>) => [a.x0, a.y0, a.x1, a.y1, a.x2, a.y2, a.x3, a.y3];
  assert.deepEqual(readCarpets({ carpets: [added] }), [rect(added)]);
  // The ignored copy comes back slightly rounded
  const attrs = { carpets: [added], detected_carpets: [detected, ignored], deleted_carpets: [area(-2990, 10, -2010, 790)] };
  assert.deepEqual(readCarpets(attrs), [rect(added), rect(detected)]);
  // An ignored area that only touches a carpet doesn't hide it
  assert.deepEqual(readCarpets({ detected_carpets: [detected], deleted_carpets: [area(2900, 0, 4000, 800)] }), [rect(detected)]);
  assert.deepEqual(readCarpets(undefined), []);
  assert.deepEqual(readCarpets({ detected_carpets: null, carpets: "x" }), []);
});

// ------------------------------------------------------------ real export (local only)

const dir = "fixtures";
const json = existsSync(dir) ? readdirSync(dir).find((f) => /^dreame-.*\d\.json$/.test(f) && readFileSync(`${dir}/${f}`, "utf8").includes('"script_version": 2')) : undefined;
const png = json ? readdirSync(dir).find((f) => f.startsWith(json.replace(/\.json$/, "")) && f.includes("map_data")) : undefined;

test("decoded map puts the robot where the integration says", { skip: !png && "no local export" }, async () => {
  const model = await decodeMapPng(new Uint8Array(readFileSync(`${dir}/${png}`)));
  const data = JSON.parse(readFileSync(`${dir}/${json}`, "utf8"));
  const robot = data.devices.find((d: any) => d.integrations.includes("dreame_vacuum"));
  const cam = robot.entities.find((e: any) => e.domain === "camera" && e.translation_key === "map");
  const pos = cam.attributes.vacuum_position;
  const [x, y] = contentToMm(model, model.robot!.x, model.robot!.y);
  assert.ok(Math.abs(x - pos.x) <= 10 && Math.abs(y - pos.y) <= 10, `robot ${x},${y} vs ${pos.x},${pos.y}`);
  // Every room's label point lies inside that room
  for (const s of model.segments) assert.equal(roomAt(model, s.mid[0], s.mid[1]), s.id, `room ${s.id}`);
});
