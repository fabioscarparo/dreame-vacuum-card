// Unit tests for RemoteController: serialised remote-control moves and stop ordering.

import { test } from "node:test";
import assert from "node:assert/strict";
import { REMOTE_MOVES, RemoteController, type RemoteMove } from "../src/remote";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

test("serialises overlapping moves and ensures stop runs after an in-flight step", async () => {
  const sent: RemoteMove[] = [];
  const pending: Array<() => void> = [];
  const controller = new RemoteController(
    (move) => {
      sent.push(move);
      return new Promise<void>((resolve) => pending.push(resolve));
    },
    10,
  );

  controller.start(() => REMOTE_MOVES.forward(false));
  assert.deepEqual(sent, [{ rotation: 0, velocity: 150 }]);

  // Let a repeat tick fire while the first call is still in flight
  await wait(25);
  assert.equal(sent.length, 1);

  // Stop supersedes any queued forward step
  controller.stop(true);
  assert.equal(sent.length, 1);

  pending.shift()!();
  await wait(5);
  assert.deepEqual(sent, [
    { rotation: 0, velocity: 150 },
    { rotation: 0, velocity: 0 },
  ]);

  pending.shift()!();
  await wait(20);
  assert.equal(sent.length, 2);
});

test("reports an error for the active move and ignores stale failures after stop", async () => {
  const errors: unknown[] = [];
  let rejectMove!: (err: Error) => void;
  const controller = new RemoteController(
    () => new Promise<void>((_, reject) => { rejectMove = reject; }),
    100,
    (err) => errors.push(err),
  );

  controller.start(() => REMOTE_MOVES.left(true));
  rejectMove(new Error("timeout"));
  await wait(5);
  assert.equal(errors.length, 1);

  controller.start(() => REMOTE_MOVES.right(false));
  controller.stop(false);
  rejectMove(new Error("stale"));
  await wait(5);
  assert.equal(errors.length, 1);
});

test("a second stop, as lostpointercapture sends after pointerup, keeps the queued stop", async () => {
  const sent: RemoteMove[] = [];
  const pending: Array<() => void> = [];
  const controller = new RemoteController((move) => {
    sent.push(move);
    return new Promise<void>((resolve) => pending.push(resolve));
  }, 100);

  controller.start(() => REMOTE_MOVES.forward(false));
  controller.stop(true);
  controller.stop(false);
  controller.stop(true);

  pending.shift()!();
  await wait(5);
  assert.deepEqual(sent, [
    { rotation: 0, velocity: 150 },
    { rotation: 0, velocity: 0 },
  ]);

  // A new press goes on working after it
  pending.shift()!();
  await wait(5);
  controller.start(() => REMOTE_MOVES.left(false));
  assert.deepEqual(sent.at(-1), { rotation: 45, velocity: 0 });
  controller.stop(false);
});
