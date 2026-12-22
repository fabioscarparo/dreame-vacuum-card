// Unit tests for MapLoader: timeout recovery, dispose/reconnect, retry after failure,
// frame-key updates, and preserving the active path across upstream omission frames.
// Each test waits for a number of finished downloads, not for a fixed time, so a
// slow or busy machine (CI runs the test files in parallel) cannot fail them.

import { test } from "node:test";
import assert from "node:assert/strict";
import { deflateSync } from "node:zlib";
import { MapLoader } from "../src/map/loader";
import type { HomeAssistant } from "../src/types";

/** Builds a minimal valid PNG carrying a ValetudoMap zTXt chunk. */
function makeMapPng(json: object): Uint8Array {
  const key = Buffer.from("ValetudoMap", "latin1");
  const compressed = deflateSync(Buffer.from(JSON.stringify(json), "utf8"));
  const payload = Buffer.concat([key, Buffer.from([0, 0]), compressed]);
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const chunk = (type: string, data: Buffer) => {
    const out = Buffer.alloc(12 + data.length);
    out.writeUInt32BE(data.length, 0);
    out.write(type, 4, 4, "ascii");
    data.copy(out, 8);
    return out;
  };
  return new Uint8Array(Buffer.concat([sig, chunk("zTXt", payload), chunk("IEND", Buffer.alloc(0))]));
}

function fakeMap(paths: number[][], segmentIds = [1]) {
  return {
    pixelSize: 5,
    layers: segmentIds.map((id) => ({ type: "segment", metaData: { segmentId: id }, compressedPixels: [10 * id, 0, 4] })),
    entities: paths.map((points) => ({ type: "path", points })),
  };
}

function fakeHass(fetchWithAuth: NonNullable<HomeAssistant["fetchWithAuth"]>): HomeAssistant {
  return {
    states: {},
    entities: {},
    devices: {},
    language: "en",
    locale: { language: "en" },
    themes: {},
    config: {},
    callService: async () => undefined,
    callWS: async () => undefined as any,
    fetchWithAuth,
  };
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Waits until `cond` holds, for at most `ms`. Tests wait for downloads to finish rather
 * than for a fixed time: on a busy CI runner, timers and PNG decoding run late.
 */
async function until(cond: () => boolean, ms = 1000) {
  const end = Date.now() + ms;
  while (!cond() && Date.now() < end) await wait(2);
}

/** A MapLoader with its timings, and the count of downloads it finished (decoded or failed). */
function countingLoader(minInterval: number, fetchTimeout: number, retryDelay: number) {
  const out = { done: 0, loader: undefined as unknown as MapLoader };
  // onChange also fires when a first download starts (loading = true): only count the ends
  out.loader = new MapLoader(() => { if (!out.loader.loading) out.done++; }, minInterval, fetchTimeout, retryDelay);
  return out;
}

test("a hung fetch times out and does not block later map updates", async () => {
  let calls = 0;
  const hass = fakeHass((_url, init) => {
    calls++;
    if (calls === 1) {
      return new Promise<Response>((_resolve, reject) => {
        init?.signal?.addEventListener("abort", () => reject(Object.assign(new Error("aborted"), { name: "AbortError" })));
      });
    }
    return Promise.resolve(new Response(makeMapPng(fakeMap([[10, 20, 30, 40]])) as BodyInit, { status: 200 }));
  });
  const counter = countingLoader(10, 30, 10);
  const { loader } = counter;
  loader.update(hass, "/map?v=1");
  await wait(10);
  // Queue a newer frame while the first fetch is hanging
  loader.update(hass, "/map?v=2");
  // The first download times out, then the queued one runs
  await until(() => counter.done === 2);
  assert.equal(calls, 2);
  assert.equal(loader.error, undefined);
  assert.deepEqual(loader.map?.paths, [[10, 20, 30, 40]]);
  loader.dispose();
});

test("dispose while queued or in-flight allows updates to resume after reconnect", async () => {
  let calls = 0;
  const hass = fakeHass(() => {
    calls++;
    return Promise.resolve(new Response(makeMapPng(fakeMap([[10, 20, 30, 40]])) as BodyInit, { status: 200 }));
  });
  const counter = countingLoader(50, 1000, 10);
  const { loader } = counter;
  // First fetch succeeds and arms minInterval throttle
  loader.update(hass, "/map?v=1");
  await until(() => counter.done === 1);
  assert.equal(calls, 1);
  // Second URL is queued behind throttle, then card disconnects before timer fires
  loader.update(hass, "/map?v=2");
  loader.dispose();
  // Nothing may start after dispose: a fixed wait past the throttle window
  await wait(60);
  assert.equal(calls, 1);
  // Card reconnects and receives the same v=2 URL: must not be stuck as already queued
  loader.update(hass, "/map?v=2");
  await until(() => counter.done === 2);
  assert.equal(calls, 2);
  loader.dispose();
});

test("dispose suppresses notifications if an in-flight request resolves later", async () => {
  let changes = 0;
  let resolveFetch!: (response: Response) => void;
  const hass = fakeHass(() => new Promise<Response>((resolve) => { resolveFetch = resolve; }));
  const loader = new MapLoader(() => { changes++; }, 0, 1000, 10);

  loader.update(hass, "/map?v=1");
  await until(() => !!resolveFetch);
  const before = changes;
  loader.dispose();
  resolveFetch(new Response(makeMapPng(fakeMap([])) as BodyInit, { status: 200 }));
  await wait(10);

  assert.equal(changes, before);
});

test("failed fetch does not poison loadedKey and retries on subsequent update", async () => {
  let calls = 0;
  const hass = fakeHass(() => {
    calls++;
    if (calls === 1) return Promise.resolve(new Response("err", { status: 503 }));
    return Promise.resolve(new Response(makeMapPng(fakeMap([[1, 2, 3, 4]])) as BodyInit, { status: 200 }));
  });
  const counter = countingLoader(10, 1000, 15);
  const { loader } = counter;
  loader.update(hass, "/map?v=1");
  await until(() => counter.done === 1);
  assert.equal(calls, 1);
  assert.ok(loader.error);
  loader.update(hass, "/map?v=1");
  await until(() => counter.done === 2);
  assert.equal(calls, 2);
  assert.equal(loader.error, undefined);
  assert.deepEqual(loader.map?.paths, [[1, 2, 3, 4]]);
  loader.dispose();
});

test("same picture URL with a new frame key fetches a fresh frame", async () => {
  let calls = 0;
  const hass = fakeHass(() => {
    calls++;
    const pts = calls === 1 ? [[10, 20, 30, 40]] : [[10, 20, 30, 40, 50, 60]];
    return Promise.resolve(new Response(makeMapPng(fakeMap(pts)) as BodyInit, { status: 200 }));
  });
  const counter = countingLoader(5, 1000, 10);
  const { loader } = counter;
  loader.update(hass, "/map?v=100", "/map?v=100#1");
  await until(() => counter.done === 1);
  assert.deepEqual(loader.map?.paths, [[10, 20, 30, 40]]);
  loader.update(hass, "/map?v=100", "/map?v=100#2");
  await until(() => counter.done === 2);
  assert.equal(calls, 2);
  assert.deepEqual(loader.map?.paths, [[10, 20, 30, 40, 50, 60]]);
  loader.dispose();
});

test("keepPath preserves the active path when a same-floor frame omits paths, and clears on a new run", async () => {
  let calls = 0;
  const frames = [
    fakeMap([[10, 20, 30, 40]]),
    fakeMap([]), // upstream omission frame while running
    fakeMap([]), // new run (keepPath = false)
  ];
  const hass = fakeHass(() => {
    const body = makeMapPng(frames[calls++] ?? frames[frames.length - 1]);
    return Promise.resolve(new Response(body as BodyInit, { status: 200 }));
  });
  const counter = countingLoader(5, 1000, 10);
  const { loader } = counter;
  loader.update(hass, "/map?v=1", "/map?v=1#1", true);
  await until(() => counter.done === 1);
  assert.deepEqual(loader.map?.paths, [[10, 20, 30, 40]]);

  loader.update(hass, "/map?v=2", "/map?v=2#2", true);
  await until(() => counter.done === 2);
  assert.deepEqual(loader.map?.paths, [[10, 20, 30, 40]]);

  loader.update(hass, "/map?v=3", "/map?v=3#3", false);
  await until(() => counter.done === 3);
  assert.deepEqual(loader.map?.paths, []);
  loader.dispose();
});

test("updates with the same frame during its download do not download it again", async () => {
  let calls = 0;
  let resolveFetch!: (response: Response) => void;
  const hass = fakeHass(() => {
    calls++;
    return new Promise<Response>((resolve) => { resolveFetch = resolve; });
  });
  const counter = countingLoader(5, 1000, 10);
  const { loader } = counter;
  loader.update(hass, "/map", "/map#1");
  await until(() => calls === 1);
  for (let i = 0; i < 3; i++) loader.update(hass, "/map", "/map#1");
  resolveFetch(new Response(makeMapPng(fakeMap([])) as BodyInit, { status: 200 }));
  await until(() => counter.done === 1);
  // Nothing more may start: a fixed wait past the throttle window
  await wait(30);
  assert.equal(calls, 1);

  // A newer frame that arrives during a download is still fetched after it
  loader.update(hass, "/map", "/map#2");
  await until(() => calls === 2);
  loader.update(hass, "/map", "/map#3");
  resolveFetch(new Response(makeMapPng(fakeMap([])) as BodyInit, { status: 200 }));
  await until(() => calls === 3);
  assert.equal(calls, 3);
  loader.dispose();
});

test("reset forgets the map, so another robot's failed download does not show it", async () => {
  const hass = fakeHass((url) =>
    Promise.resolve(url.includes("other") ? new Response("err", { status: 404 }) : new Response(makeMapPng(fakeMap([])) as BodyInit, { status: 200 })),
  );
  const counter = countingLoader(5, 1000, 10);
  const { loader } = counter;
  loader.update(hass, "/map?v=1");
  await until(() => counter.done === 1);
  assert.ok(loader.map);
  loader.reset();
  assert.equal(loader.map, undefined);
  loader.update(hass, "/other?v=1");
  await until(() => counter.done === 2);
  assert.ok(loader.error);
  assert.equal(loader.map, undefined);
  loader.dispose();
});
