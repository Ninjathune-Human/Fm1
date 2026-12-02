// Le scratch : la tête suit le chemin réel de la main (banc d'essai hors navigateur, sur le vrai moteur de sample.html)
import test from "node:test";
import assert from "node:assert/strict";
import { simulate, analyse } from "./scratch_bench.mjs";

const gestes = {
  "baby scratch": (t) => 0.12 * Math.sin(2 * Math.PI * 3 * t),
  "scratch rapide": (t) => 0.08 * Math.sin(2 * Math.PI * 6 * t),
  "glissé lent": (t) => 0.5 * t,
  "va-et-vient irrégulier": (t) => 0.1 * Math.sin(2 * Math.PI * 2.3 * t) + 0.05 * Math.sin(2 * Math.PI * 5.7 * t + 1),
};
for (const [nom, hand] of Object.entries(gestes))
  test(`scratch : ${nom}, la tête reste sur la main`, () => {
    for (const [evHz, frameHz] of [[120, 60], [60, 60]]) {
      const a = analyse(simulate({ mode: "new", hand, evHz, frameHz, dur: 3 }));
      assert.ok(a.err_rms_ms < 15, `${evHz} Hz : erreur ${a.err_rms_ms} ms`);     // avant : 25 à 100 ms
      assert.ok(a.err_max_ms < 60, `${evHz} Hz : dépassement ${a.err_max_ms} ms`);  // avant : 30 à 190 ms
    }
  });
