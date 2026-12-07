// Sinh golden từ bản đang chạy (legacy/toan7/index.html) để đối chiếu engine mới ở M1.
// Chạy: node legacy/toan7/tests/make-golden.mjs [đường-dẫn-index.html] [file-ra.json]
// Math.random được thay bằng mulberry32 có seed TRƯỚC khi trang chạy, nên cùng seed → cùng câu hỏi.
import { chromium } from 'playwright';
import fs from 'node:fs'; import path from 'node:path';
const src = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname);
const out = process.argv[3] || new URL('./golden-legacy.json', import.meta.url).pathname;
const b = await chromium.launch(); const p = await b.newPage();
await p.addInitScript(() => {
  let a = 1; const mb = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  Math.random = mb; window.__seed = s => { a = s >>> 0; };
  try { localStorage.clear(); } catch (e) {}
});
await p.goto('file://' + src);
const data = await p.evaluate(() => {
  const L = window.__legacy; const ser = v => JSON.parse(JSON.stringify(v, (k, x) => (x && typeof x === 'object' && 'n' in x && 'd' in x && Object.keys(x).length === 2) ? { n: x.n, d: x.d } : x));
  const kc = {}; for (const k of L.KC_ORDER) { if (k === 'ORDER') continue; kc[k] = []; for (const att of [0, 1]) for (let s = 1; s <= 50; s++) { __seed(s * 7919 + att); const g = L.KC[k].gen(att); kc[k].push({ seed: s * 7919 + att, att, q: g.q, ans: ser(g.ans), sols: ser(g.sols || null), errs: ser((g.errs || []).map(e => [e[0], e[1]])) }); } }
  const eq = {}; for (const kind of ['E1', 'E2', 'E3', 'E4', 'E5', 'E6']) { eq[kind] = []; for (let s = 1; s <= 50; s++) { __seed(s * 104729); const it = L.genEQ(kind); eq[kind].push({ seed: s * 104729, item: ser(it) }); } }
  const tk = {}; for (const q of ['Q1', 'Q2', 'Q3', 'Q4']) { tk[q] = []; for (let s = 1; s <= 20; s++) { __seed(s * 31337); tk[q].push({ seed: s * 31337, item: ser(L.genTK(q)) }); } }
  const G = L.GUIDES, M3 = G.D3.model, st = G.D3.steps, J = (M, x, r) => { const o = L.judgeStep(M, x, r); return o && { ok: o.ok, err: o.err, msg: o.msg }; };
  const guide = [
    ['ang', ['DAC', 'DMB']], ['ang', ['MAC', 'BMD']], ['ang', ['dmb', 'cad']], ['ang', ['ACD', 'MBD']], ['ang', ['ADC', 'MDB']], ['ang', ['XYZ', 'DMB']],
  ].map(([k, r]) => ({ case: 'D3.step3.' + r.join('/'), res: J(M3, st[2], r) }))
    .concat([['ADC', 'MDB'], ['DCA', 'DBM'], ['ADC', 'BDM'], ['ABD', 'ACD'], ['ADM', 'BDC']].map(r => ({ case: 'D3.step5.' + r.join('='), res: J(M3, st[4], r) })))
    .concat([[0, 1, 3], [0, 1], [0, 1, 3, 7], [0, 1, 2, 3, 4]].map(r => ({ case: 'D3.step1.' + r.join(','), res: J(M3, st[0], r) })))
    .concat([
      { rows: [{ f: 'DA=DM', s: 0 }, { f: 'DC = DB', s: 1 }, { f: '∠ADC=∠MDB', s: 3 }], kase: 1 },
      { rows: [{ f: 'DA=DM', s: 0 }, { f: 'AC=MB', s: 0 }, { f: '∠ADC=∠MDB', s: 3 }], kase: 1 },
      { rows: [{ f: 'DA=DM', s: 0 }, { f: 'DC=DB', s: 9 }, { f: 'ADC=MDB', s: 3 }], kase: 1 },
      { rows: [{ f: 'DA=DM', s: 0 }, { f: 'DC=DB', s: 1 }], kase: 1 },
      { rows: [{ f: 'MD=AD', s: 0 }, { f: 'BD=CD', s: 1 }, { f: '∠CDA=∠BDM', s: 3 }, { f: 'AB=AC', s: 0 }], kase: 1 },
      { rows: [{ f: 'DA=DM', s: 0 }, { f: 'DC=DB', s: 1 }, { f: '∠ADC=∠MDB', s: 3 }], kase: 2 }].map((r, i) => ({ case: 'D3.step6.case' + (i + 1), res: J(M3, st[5], r) })))
    .concat([['b', 'a', 'c', 'd', 'e', 'f'], ['a', 'b', 'd', 'c', 'e', 'f']].map(r => ({ case: 'D3.step7.' + r.join(''), res: J(M3, st[6], r) })));
  return { generated: new Date().toISOString(), note: 'Math.random = mulberry32(seed); seed đặt ngay trước mỗi lần sinh', kc, eq, tk, guide, diagPlanLength: L.diagPlan().length, hinhDiag: L.HINH_DIAG, geoCount: L.GEO.length, players: L.PLAYERS.length, game: { goal: L.GAME.GOAL, odds: L.GAME.ODDS } };
});
fs.writeFileSync(out, JSON.stringify(data));
console.log('golden →', out, 'kc', Object.keys(data.kc).length, 'eq', Object.keys(data.eq).length, 'guide cases', data.guide.length);
await b.close();
