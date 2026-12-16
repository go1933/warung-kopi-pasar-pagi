import test from "node:test";
import assert from "node:assert/strict";
import { SCENES, sceneSvg, diffAt } from "../game/src/scenes.js";

test("5 scenes x 9 differences, bbox >=64px, no overlap, inside panel", () => {
  assert.equal(SCENES.length, 5);
  for (const s of SCENES) {
    assert.equal(s.diffs.length, 9, s.id);
    for (const d of s.diffs) {
      assert.ok(Math.min(d.w, d.h) >= 64, `${s.id}/${d.id} side`);
      assert.ok(d.x - d.w / 2 >= 0 && d.x + d.w / 2 <= 620, `${s.id}/${d.id} x`);
      assert.ok(d.y - d.h / 2 >= 0 && d.y + d.h / 2 <= 660, `${s.id}/${d.id} y`);
      assert.equal(diffAt(s, d.x, d.y)?.id, d.id, `${s.id}/${d.id} center`);
    }
    for (let i = 0; i < s.diffs.length; i++)
      for (let j = i + 1; j < s.diffs.length; j++) {
        const a = s.diffs[i], b = s.diffs[j];
        assert.ok(!(Math.abs(a.x - b.x) < (a.w + b.w) / 2 && Math.abs(a.y - b.y) < (a.h + b.h) / 2),
          `${s.id} overlap ${a.id}/${b.id}`);
      }
  }
});

test("both variants render as standalone SVG and differ", () => {
  for (const s of SCENES) {
    const a = sceneSvg(s, false, "a-"), b = sceneSvg(s, true, "b-");
    assert.ok(a.startsWith('<svg xmlns="http://www.w3.org/2000/svg" width="620" height="660"'), s.id);
    assert.notEqual(a.replaceAll("a-", "x-"), b.replaceAll("b-", "x-"), s.id);
  }
});
