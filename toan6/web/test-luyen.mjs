// node --test toan6/web/test-luyen.mjs : tự luyện theo dạng Toán 6 trên TOÀN BỘ ngân hàng (toan6/bank/tuluyen →
// luyen6data.js): máy chấm nhận mọi đáp án và mọi cách viết được chấp nhận, mỗi đáp án sai ra đúng mã; bước dẫn chấm
// được; độ chắc / gần thạo / điểm dừng; gợi ý dạng theo bài chẩn đoán.
import test from 'node:test';
import assert from 'node:assert/strict';
import { NONE, wrongInputs, solution } from './src/bank6.js';
import {
  DANG6,
  ITEMS,
  tlY,
  gradeTl,
  learnOf,
  skOf,
  setDiag,
  prio,
  suggest,
  pickItem,
  recordItem,
  fresh,
} from './src/luyen6core.js';
import { TL6 } from './src/luyen6data.js';

const accInputs = (y) =>
  y.kind === 'ans'
    ? [y.ans, ...y.acc].map((s) => (s === 'NONE' ? { btn: NONE } : { raw: s }))
    : y.kind === 'two'
      ? [y.ans, ...(y.acc || [])]
      : [solution(y)];

test('ngân hàng: mỗi dạng hiện trên web có ≥ 3 câu, có câu dễ nhầm; id không trùng', () => {
  assert.ok(DANG6.length >= 40, `chỉ có ${DANG6.length} dạng`);
  const ids = new Set();
  for (const x of TL6) {
    assert.ok(!ids.has(x.id), `trùng id ${x.id}`);
    ids.add(x.id);
  }
  for (const d of DANG6) {
    const its = ITEMS[d.id] || [];
    assert.ok(its.length >= 3, `${d.id}: ${its.length} câu`);
    assert.ok(
      its.some((x) => x.disc),
      `${d.id}: không có câu dễ nhầm`,
    );
  }
});

test('máy chấm: mọi đáp án và cách viết được chấp nhận đều đúng; mọi đáp án sai ra đúng mã', () => {
  const bad = [];
  for (const x of TL6)
    for (const [i, y0] of [...x.ys, ...x.steps].entries()) {
      const y = tlY(y0);
      const tag = `${x.id}${i < x.ys.length ? '/y' + i : '/b' + (i - x.ys.length)}`;
      for (const a of accInputs(y)) {
        const g = gradeTl(y, a);
        if (!g || !g.ok) bad.push(`${tag}: không nhận ${JSON.stringify(a)}`);
      }
      for (const [a, code, again] of wrongInputs(y)) {
        const g = gradeTl(y, a);
        if (again) continue;
        if (!g || !g.e.includes(code) || (g.ok && !/^GHI_NHAN/.test(code)))
          // mã "chỉ ghi nhận" được phép ok
          bad.push(`${tag}: ${JSON.stringify(a)} → ${JSON.stringify(g)} (mong ${code})`);
      }
    }
  assert.deepEqual(bad.slice(0, 15), [], `${bad.length} lỗi`);
});

test('chọn câu: không lặp câu đã gặp; đã đúng ngay một câu thì ưu tiên câu dễ nhầm; hết câu thì dừng', () => {
  setDiag(null);
  const S = {};
  const id = DANG6.find((d) => ITEMS[d.id].length >= 4 && ITEMS[d.id].some((x) => !x.disc)).id;
  const first = ITEMS[id].find((x) => !x.disc) || ITEMS[id][0];
  recordItem(S, id, first, { first: true, ok: true, ms: 30000, now: Date.now() });
  for (let k = 0; k < 20; k++) {
    const q = pickItem(S, id);
    assert.notEqual(q.id, first.id);
    if (ITEMS[id].some((x) => x.disc && !learnOf(S).seen[x.id]))
      assert.ok(q.disc, 'chưa ưu tiên câu dễ nhầm');
  }
  let last;
  while (fresh(S, id).length)
    last = recordItem(S, id, pickItem(S, id), { first: false, ok: false, ms: 30000, now: Date.now() });
  assert.equal(pickItem(S, id), null);
  assert.ok(last.stop, 'hết câu mà không dừng');
});

test('độ chắc: đúng ngay câu mới (có câu dễ nhầm) → gần thạo; hôm sau đúng ngay → thạo', () => {
  setDiag(null);
  const S = {};
  const id = DANG6.find((d) => ITEMS[d.id].length >= 5).id;
  const t = Date.UTC(2026, 11, 17, 3);
  let ev = null,
    n = 0;
  const its = [...ITEMS[id]].sort((a, b) => a.disc - b.disc);
  while (ev !== 'pending' && n < its.length - 1)
    ev = recordItem(S, id, its[n++], { first: true, ok: true, ms: 40000, now: t }).ev;
  assert.equal(ev, 'pending', `sau ${n} câu chưa gần thạo (p = ${skOf(S, id).p.toFixed(2)})`);
  const r = recordItem(S, id, its[n], { first: true, ok: true, ms: 40000, now: t + 86400e3 });
  assert.equal(r.ev, 'mastered');
});

test('điểm dừng: hai câu liền chưa đúng ngay → dừng mức 1', () => {
  setDiag(null);
  const S = {};
  const id = DANG6.find((d) => ITEMS[d.id].length >= 3).id;
  const now = Date.now();
  recordItem(S, id, ITEMS[id][0], { first: false, ok: false, ms: 30000, now });
  const r = recordItem(S, id, ITEMS[id][1], { first: false, ok: false, ms: 30000, now });
  assert.equal(r.stop, 'lvl1');
});

test('gợi ý: dạng thuộc mảnh hổng ở bài chẩn đoán lên đầu, rồi mảnh chưa chắc; mảnh chắc không gợi ý', () => {
  const ma = [...new Set(DANG6.map((d) => d.manh))];
  const [hong, chac, chuaChac] = ma;
  setDiag({ kc: { [hong]: { st: 'help' }, [chac]: { st: 'ok' }, [chuaChac]: { st: 'self' } }, bai: {} });
  const S = {};
  const sug = suggest(S, 99);
  assert.ok(sug.length > 0);
  assert.equal(sug[0].manh, hong);
  assert.ok(sug.every((d) => d.manh !== chac));
  assert.ok(sug.some((d) => d.manh === chuaChac));
  const iH = sug.findIndex((d) => d.manh === chuaChac);
  assert.ok(sug.slice(0, iH).every((d) => d.manh === hong));
  const dh = DANG6.find((d) => d.manh === hong);
  assert.equal(prio(S, dh.id), 0);
  // độ chắc ban đầu theo kết quả chẩn đoán
  assert.ok(skOf(S, dh.id).p < skOf(S, DANG6.find((d) => d.manh === chac).id).p);
  setDiag(null);
});
