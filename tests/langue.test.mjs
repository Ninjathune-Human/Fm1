// Le japonais dit tout ce que l'anglais dit : mêmes textes du français, mêmes motifs, mêmes balises.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (n) => JSON.parse(readFileSync(join(ROOT, "assets", n), "utf8"));
const en = read("lang-en.json"), ja = read("lang-ja.json");
const tags = (s) => (s.match(/<\/?[a-z]+[^>]*>/g) || []).join("");

test("lang-ja.json a chaque texte de lang-en.json", () => {
  const manque = Object.keys(en.exact).filter((k) => !(k in ja.exact));
  assert.deepEqual(manque, []);
});

test("lang-ja.json : mêmes motifs, mêmes balises, mêmes $n", () => {
  assert.equal(ja.patterns.length, en.patterns.length);
  en.patterns.forEach(([re, to], i) => {
    assert.equal(ja.patterns[i][0], re, `motif ${i}`);
    const refs = (s) => [...new Set(s.match(/\$\d/g) || [])].sort().join();
    assert.equal(refs(ja.patterns[i][1]), refs(to), `motif ${i} : les $n`);
  });
  for (const [k, v] of Object.entries(ja.exact)) if (k in en.exact) assert.equal(tags(v), tags(en.exact[k]), `balises : ${k.slice(0, 50)}`);
});

test("lang-ja.json : pas de texte vide", () => {
  for (const [k, v] of Object.entries(ja.exact)) assert.ok(v.trim(), k.slice(0, 50));
});
