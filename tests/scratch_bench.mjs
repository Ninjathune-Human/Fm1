// banc d'essai du scratch (node tests/scratch_bench.mjs) : le worklet réel (extrait de sample.html) + la chaîne de la page (handVel, messages)
import fs from "node:fs";
const html = fs.readFileSync(process.argv[2] || new URL("../sample.html", import.meta.url).pathname, "utf8");
const grab = (id) => { const m = html.match(new RegExp(`<script[^>]*id="${id}"[^>]*>([\\s\\S]*?)</script>`)); return m[1]; };
const lib = grab("sample-lib"), wk = grab("sample-worklet");
const SR = 48000, N = 128;
function makeProc() {
  const g = { currentTime: 0, currentFrame: 0, sampleRate: SR };
  let Proc;
  const ctx = { AudioWorkletProcessor: class { constructor() { this.port = { onmessage: null, postMessage() {} }; } }, registerProcessor: (n, c) => { if (n === "sample") Proc = c; } };
  const f = new Function("g", "ctx", `with (ctx) { const sampleRate = g.sampleRate; let currentTime, currentFrame; const __set = () => { currentTime = g.currentTime; currentFrame = g.currentFrame; };
    ${lib}\n${wk}\n return { Proc: typeof Proc, run: (p, out) => { __set(); return p.process(null, out); }, set: __set }; }`);
  return { g, f };
}
// le moteur lit currentTime/currentFrame comme globales : on les expose par un proxy simple
const src = `
const sampleRate = ${SR};
let currentTime = 0, currentFrame = 0;
const __api = { setT: (t, f) => { currentTime = t; currentFrame = f; } };
class AudioWorkletProcessor { constructor() { this.port = { postMessage() {} }; } }
let __Proc; const registerProcessor = (n, c) => { if (n === "sample") __Proc = c; };
${lib}
${wk}
return { Proc: __Proc, api: __api };`;
const mod = new Function(src)();
export function simulate({ mode = 'old', outLat = 0.025, hand, evHz = 120, frameHz = 60, jitterMs = 1, noiseTurn = 0.0004, dur = 3, label, TURN = 1.8, opts = {} }) {
  const p = new mod.Proc();
  // un sample qui est une rampe : la position de la tête se lit sans ambiguïté ; 16 s de « son »
  const len = SR * 16; const ch = [new Float32Array(len)];
  p.msg({ t: "load", ch, rate: SR, slices: Array.from({ length: 17 }, (_, i) => Math.floor(len * i / 16)), bars: 4 });
  p.bars = 4; p.playing = false;
  const out = [new Float32Array(N), new Float32Array(N)];
  let rng = 12345; const rnd = () => (rng = (rng * 1664525 + 1013904223) >>> 0) / 2 ** 32;
  // événements du doigt : angle (en tours) mesuré, daté ; livrés par groupes à chaque image (Chrome aligne les pointermove sur rAF)
  const evs = []; for (let t = 0; t < dur; t += 1 / evHz) evs.push({ t: t + (rnd() - 0.5) * 2 * jitterMs / 1000, a: hand(t) + (rnd() - 0.5) * 2 * noiseTurn });
  let ei = 0, frameNext = 0, hist = [], turned0 = hand(0);
  const F = {}; const EURO = { minCut: opts.minCut ?? 6, beta: opts.beta ?? 6, dCut: 30 };
  const al = (fc, dt) => 1 / (1 + 1 / (2 * Math.PI * fc) / dt);
  const euroF = (x, t) => { if (F.t === undefined) { F.x = x; F.dx = 0; F.t = t; return x; } const dt = Math.max(1e-4, t - F.t); F.t = t; const dx = (x - F.x) / dt; F.dx += (dx - F.dx) * al(EURO.dCut, dt); F.x += (x - F.x) * al(EURO.minCut + EURO.beta * Math.abs(F.dx), dt); return F.x; };
  p.head = 8; p.msg({ t: "scratch", grab: true }); p.mode = "scratch";
  const rec = [];
  const blocks = Math.floor(dur * SR / N);
  for (let b = 0; b < blocks; b++) {
    const t = b * N / SR; mod.api.setT(t, b * N);
    while (t >= frameNext) {                          // une image : les points arrivés depuis la précédente, d'un seul message
      frameNext += 1 / frameHz;
      let last = null; const burst = [];
      while (ei < evs.length && evs[ei].t <= frameNext - 1 / frameHz + 0.0001 + 1 / frameHz) { const e = evs[ei++]; hist.push([e.t * 1000, e.a - turned0]); if (hist.length > 12) hist.shift(); last = e; burst.push([e.t, (e.a - turned0) * TURN]); }
      if (last && mode === 'old') {
        const pos = (last.a - turned0) * TURN;
        const vel = handVelPage(hist, TURN);
        p.msg({ t: "scratch", delta: pos, vel, at: last.t - outLat });
      } else if (burst.length && mode === 'new') {
        p.msg({ t: "scratch", pts: burst.map(([tt, x]) => [tt - outLat, euroF(x, tt)]) });
      }
    }
    mod.api.setT(t, b * N);
    p.process(null, [out]);
    rec.push({ t, head: p.head, hand: 8 + (hand(t) - turned0) * TURN });
  }
  return rec;
}
export function handVelPage(h, TURN) {                // copie de handVel de la page
  const [t1, a1] = h[h.length - 1];
  let k = h.length - 1;
  if (k > 0) k--;
  while (k > 0 && t1 - h[k - 1][0] <= 24) k--;
  const [t0, a0] = h[k];
  return t1 - t0 >= 4 ? ((a1 - a0) / (t1 - t0)) * 1000 * TURN : 0;
}
export function analyse(rec, TURN = 1.8) {
  // décalage optimal (retard de la tête sur la main) : minimise l'erreur RMS ; puis a-coups = écart-type de l'accélération de la tête
  const dt = rec[1].t - rec[0].t; let best = { err: 1e9, lag: 0 };
  for (let lag = 0; lag <= 0.08; lag += dt) {
    const k = Math.round(lag / dt); let s = 0, n = 0;
    for (let i = k + 200; i < rec.length; i++) { const e = rec[i].head - rec[i - k].hand; s += e * e; n++; }
    const err = Math.sqrt(s / n); if (err < best.err) best = { err, lag };
  }
  const k = Math.round(best.lag / dt);
  let mx = 0; for (let i = k + 200; i < rec.length; i++) mx = Math.max(mx, Math.abs(rec[i].head - rec[i - k].hand));
  // vitesse de la tête, lissée sur 1 ms, et sa rugosité (variation de vitesse d'un bloc à l'autre, en s de sample/s par bloc)
  const v = []; for (let i = 1; i < rec.length; i++) v.push((rec[i].head - rec[i - 1].head) / dt);
  let rough = 0; for (let i = 1; i < v.length; i++) rough += (v[i] - v[i - 1]) ** 2; rough = Math.sqrt(rough / v.length);
  // vitesse idéale
  const hv = []; for (let i = k + 1; i < rec.length; i++) hv.push((rec[i - k].hand - rec[i - k - 1].hand) / dt);
  let rr = 0; for (let i = 1; i < hv.length; i++) rr += (hv[i] - hv[i - 1]) ** 2; rr = Math.sqrt(rr / hv.length);
  return { lag_ms: +(best.lag * 1000).toFixed(1), err_rms_ms: +(best.err * 1000).toFixed(1), err_max_ms: +(mx * 1000).toFixed(1), rugosite: +rough.toFixed(2), rugosite_main: +rr.toFixed(2) };
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const gestes = {
    "baby scratch 3 Hz ±0,12 tr": (t) => 0.12 * Math.sin(2 * Math.PI * 3 * t),
    "scratch rapide 6 Hz ±0,08 tr": (t) => 0.08 * Math.sin(2 * Math.PI * 6 * t),
    "glissé lent 0,5 tr/s": (t) => 0.5 * t,
    "va-et-vient irrégulier": (t) => 0.1 * Math.sin(2 * Math.PI * 2.3 * t) + 0.05 * Math.sin(2 * Math.PI * 5.7 * t + 1),
  };
  for (const [nom, hand] of Object.entries(gestes))
    for (const [evHz, frameHz] of [[120, 60], [60, 60]]) {
      const o = analyse(simulate({ mode: 'old', hand, evHz, frameHz, dur: 3 })), n = analyse(simulate({ mode: 'new', hand, evHz, frameHz, dur: 3 }));
      console.log(nom.padEnd(30), `${evHz}Hz`, 'AVANT', JSON.stringify(o), '\n'.padEnd(44), 'APRES', JSON.stringify(n));
    }
}
