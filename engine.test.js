import test from "node:test";
import assert from "node:assert/strict";
import * as core from "./engine.js";
test("reproducible weights", () =>
  assert.equal(core.network().predict(0, 1), core.network().predict(0, 1)));
for (const mode of [0, 1])
  test("learns dataset " + mode, () => {
    const m = core.network(),
      p = core.dataset(mode);
    for (let i = 0; i < 300; i++) m.epoch(p, 0.08);
    assert.ok(
      p.filter(([x, y, t]) => Math.abs(t - m.predict(x, y)) < 0.5).length > 65,
    );
  });
