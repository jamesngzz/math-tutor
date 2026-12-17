// node --test toan8/web/test-core8.mjs : web Toán 8 chấm đúng TOÀN BỘ ngân hàng bài chẩn đoán (data8.js): mọi đáp án và
// cách viết được chấp nhận đều đúng, mọi đáp án sai ra đúng mã, câu tìm lỗi chấm theo chỗ + loại lỗi.
import test from 'node:test';
import assert from 'node:assert/strict';
import { BANK8 } from './src/data8.js';
import { y8, gradeY8, gradeTb, solution8, solutionTb, NONE } from './src/core8.js';

const accIn = (y) =>
  y.kind === 'alg'
    ? [y.ans, ...(y.g.acc || [])]
    : y.kind === 'ans'
      ? [y.ans, ...y.acc].map((s) => (s === 'NONE' ? { btn: NONE } : { raw: s }))
      : y.kind === 'two'
        ? y.acc
        : [solution8(y), ...(y.acc8 || []).filter((w) => y.kind === 'choice' || Array.isArray(w))];

test('mọi ý: đáp án và cách viết được chấp nhận đều đúng; đáp án sai không bị chấm đúng', () => {
  const bad = [];
  for (const it of BANK8) {
    if (!it.y) continue;
    it.y.forEach((raw, i) => {
      const y = y8(raw);
      const acc = y.kind === 'alg' ? [raw.dap_an, ...(raw.chap_nhan || [])] : accIn(y);
      for (const a of acc) {
        const g = gradeY8(y, a);
        if (!g || !g.ok) bad.push(`${it.id}/${i}: không nhận ${JSON.stringify(a)} → ${JSON.stringify(g)}`);
      }
      for (const [w, code] of raw.sai || []) {
        if (y.kind !== 'alg' && y.kind !== 'ans') continue;
        const a = y.kind === 'alg' ? String(w) : w === 'NONE' ? { btn: NONE } : { raw: String(w) };
        const g = gradeY8(y, a);
        if (g && g.ok && !/^GHI_NHAN/.test(code))
          bad.push(`${it.id}/${i}: đáp án sai ${JSON.stringify(w)} (${code}) bị chấm đúng`);
      }
    });
  }
  assert.deepEqual(bad.slice(0, 20), [], `${bad.length} lỗi`);
});

test('câu tìm lỗi trình bày: đáp án đúng ok; chọn sai chỗ / sai loại / nói đủ điểm đều sai', () => {
  const tbs = BANK8.filter((it) => it.tb);
  assert.ok(tbs.length >= 10);
  for (const it of tbs) {
    const s = solutionTb(it.tb);
    assert.equal(gradeTb(it.tb, s).ok, true, it.id);
    if (s.bad) {
      assert.equal(gradeTb(it.tb, { bad: false }).ok, false);
      assert.equal(gradeTb(it.tb, { ...s, type: (s.type % 5) + 1 }).ok, false);
      assert.equal(gradeTb(it.tb, { ...s, loc: s.loc === 'L0' ? 'L1' : 'L0' }).ok, false);
    } else assert.equal(gradeTb(it.tb, { bad: true, loc: 'L0', type: 5 }).ok, false);
  }
});

test('lớp 8: số thập phân dấu phẩy, gõ có dấu cách vẫn chấm đúng', () => {
  const y = y8({ kieu: 'ans', dap_an: '0,75', chap_nhan: ['3/4'], sai: [['4/3', 'DAO', '']] });
  for (const r of ['0,75', '0.75', ' 3/4 ', '0,750']) assert.equal(gradeY8(y, { raw: r }).ok, true, r);
  assert.equal(gradeY8(y, { raw: '4/3' }).e[0], 'DAO');
  const a = y8({ kieu: 'alg', dap_an: '5x(x - 2)(x + 2)', cham: 'nhan-tu', sai: [] });
  assert.equal(gradeY8(a, '5x (x - 2) (x+2)').ok, true);
});
