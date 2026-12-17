// 実行: node --test
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const code = ["data.js", "store.js"].map(f => fs.readFileSync(new URL(`../${f}`, import.meta.url), "utf-8")).join("\n");
function open(saved, fail) {
  const m = saved === undefined ? {} : { "illumination-collection:v1": typeof saved === "string" ? saved : JSON.stringify(saved) };
  const ctx = vm.createContext({ localStorage: { getItem: k => m[k] ?? null, setItem: (k, v) => { if (fail) throw new Error(); m[k] = v; } } });
  vm.runInContext(`${code}\nglobalThis.x={spots,presets,effects,S,save,restore,backupText}`, ctx);
  return { ...ctx.x, m };
}
const iso = /^\d{4}-\d{2}-\d{2}$/;

test("スポットのデータに書き間違いがない", () => {
  const { spots, presets, effects } = open();
  assert.equal(new Set(spots.map(s => s.id)).size, spots.length);
  for (const s of spots) {
    assert.ok(presets[s.presetId], s.id);
    assert.ok(s.lat > 20 && s.lat < 46 && s.lng > 122 && s.lng < 154, s.id);
    for (const k of ["startDate", "endDate", "checkedAt"]) assert.ok(s[k] === null || (iso.test(s[k]) && !isNaN(new Date(s[k]))), `${s.id} ${k}`);
    if (s.startDate && s.endDate) assert.ok(s.startDate <= s.endDate, s.id);
    if (s.officialUrl) assert.equal(new URL(s.officialUrl).protocol, "https:");
  }
  for (const p of Object.values(presets)) {
    assert.ok(effects.some(e => e[0] === p.effectType), p.id);
    for (const c of [p.backgroundColor, ...p.palette]) assert.match(c, /^#[0-9a-f]{6}$/i);
  }
});

test("これまでの保存データを読み、おかしな値は直す", () => {
  const { S } = open({ selectedPresetId: "p2", brightness: 999, palette: ["red;}"], favoriteSpotIds: ["ebisu", "<img>", 3], favoriteLights: [{ id: "l1", presetId: "p1", theme: "constructor" }, { id: '"><b>', presetId: "p1" }, { id: "l2", presetId: "__proto__" }] });
  assert.deepEqual([...S.fav], ["ebisu"]);
  assert.equal(S.il.br, 75);
  assert.equal(S.favLights.length, 1);
  assert.equal(S.favLights[0].theme, null);
});

test("壊れた保存データは別名で残す", () => {
  assert.equal(open("{x").m["illumination-collection:v1:broken"], "{x");
});

test("復元は今あるものを消さずに加え、保存できなければ元に戻す", () => {
  const a = open({ favoriteSpotIds: ["ebisu", "marunouchi"], favoriteLights: [{ id: "l1", presetId: "p1" }] });
  const text = a.backupText();
  const b = open({ favoriteSpotIds: ["ashikaga"] });
  assert.equal(b.restore(text).added, 3);
  assert.equal(b.S.fav.size, 3);
  assert.equal(b.restore(text).added, 0);
  const c = open({ favoriteSpotIds: ["ashikaga"] }, true);
  assert.ok(c.restore(text).error);
  assert.equal(c.S.fav.size, 1);
  for (const t of ["", "{}", '{"app":"illumination-collection","version":2,"data":{}}']) assert.ok(b.restore(t).error);
});
