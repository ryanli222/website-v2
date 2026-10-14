import test from "node:test";
import assert from "node:assert/strict";

import {
  FPS,
  buildFrameSchedule,
  buildScrollStops,
  loaderWaitOptions,
} from "../scripts/record-kynexa.mjs";

test("frame schedule is a monotonic 0→1 sweep with holds at every stop", () => {
  const schedule = buildFrameSchedule();
  assert.equal(schedule[0], 0);
  assert.equal(schedule.at(-1), 1);
  for (let i = 1; i < schedule.length; i++) {
    assert.ok(schedule[i] >= schedule[i - 1], `frame ${i} scrolls backwards`);
  }
  for (const stop of buildScrollStops()) {
    assert.ok(schedule.filter((p) => p === stop).length >= 0.8 * FPS, `no hold at ${stop}`);
  }
  // ~20 s at 60 fps
  assert.ok(schedule.length > 18 * FPS && schedule.length < 24 * FPS);
});

test("KYNEXA capture stops follow the approved story from start to finish", () => {
  assert.deepEqual(buildScrollStops(), [
    0,
    0.05,
    0.13924,
    0.23715,
    0.34842,
    0.4787,
    0.6213,
    0.75158,
    0.86285,
    1,
  ]);
});

test("capture waits for the KYNEXA loader to become hidden", () => {
  assert.deepEqual(loaderWaitOptions(), { state: "hidden", timeout: 30_000 });
});