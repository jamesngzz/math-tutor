// node --test toan6/web/test.mjs : máy chấm và kế hoạch bài chẩn đoán Toán 6 trên TOÀN BỘ ngân hàng câu
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkRng } from '../../toan9/generators/core.js';
import { BANK6, SLOTS6 } from './src/bank6data.js';
import {
  toY6,
  gradeY6,
  solution,
  wrongInputs,
  pickPlan6,
  retryId6,
  item6,
  KC_SLOTS,
  BAI_SLOTS,
  TB_SLOTS,
  TBLIST6,
  readTerms,
  NONE,
} from './src/bank6.js';

const ALL = Object.values(BANK6).flat();
const QS = ALL.filter((it) => it.ys);

// đáp án đúng / chap_nhan ở dạng em nhập
const accInputs = (y) =>
  y.kind === 'ans'
    ? [y.ans, ...y.acc].map((s) => (s === 'NONE' ? { btn: NONE } : { raw: s }))
    : y.kind === 'two'
      ? y.acc
      : [solution(y)];

test('ngân hàng lớp 6: đủ vị trí (22 mảnh, 4 bài, 7 loại lời giải), kiểu ý đúng như đã duyệt', () => {
  assert.equal(KC_SLOTS.length, 22);
  assert.deepEqual(BAI_SLOTS, ['B1', 'B2', 'B3', 'B4']);
  assert.deepEqual([...TB_SLOTS].sort(), ['0', '1', '2', '3', '4', '5', '6']);
  assert.equal(TBLIST6.length, 6);
  const n = {};
  QS.forEach((it) => it.ys.forEach((y) => (n[y.kind] = (n[y.kind] || 0) + 1)));
  // vòng 4 (16/12): 102 = 106 − 4 ý ans của B4-06 (founder chuyển sang tự luyện, chi_tu_luyen)
  // vòng 5 (16/12 tự kiểm): multi 16 → 15 vì Z5-04 (1 ý multi) chuyển sang tự luyện (chi_tu_luyen)
  assert.deepEqual(n, { ans: 102, choice: 19, multi: 15, pick: 7, two: 4, order: 2 });
});

test('mọi ý: đáp án đúng và mọi cách gõ được chấp nhận đều chấm đúng', () => {
  for (const it of QS)
    for (const raw of it.ys) {
      const y = toY6(raw);
      for (const a of accInputs(y)) {
        const g = gradeY6(y, a);
        assert.ok(g && g.ok, `${it.id} ý ${y.lab || '-'}: ${JSON.stringify(a)} → ${JSON.stringify(g)}`);
      }
    }
});

test('mọi ý: mỗi đáp án sai ra đúng mã lỗi và không bao giờ được chấm đúng', () => {
  let n = 0;
  for (const it of QS)
    for (const raw of it.ys) {
      const y = toY6(raw);
      // ý chọn nhiều: mọi đáp án sai phải đổi được sang cách chọn
      if (y.kind === 'multi' || y.kind === 'pick') assert.equal(y.errs.length, raw.errs.length, it.id);
      for (const [a, code, again] of wrongInputs(y)) {
        const g = gradeY6(y, a);
        const at = `${it.id} ý ${y.lab || '-'}: ${JSON.stringify(a)} (${code}) → ${JSON.stringify(g)}`;
        assert.ok(g, at);
        n++;
        if (again) {
          assert.ok(g.again, at); // Z5: tính ra số → nhắc lại yêu cầu, không chấm
          continue;
        }
        if (/^GHI_NHAN/.test(code)) {
          // chị ghi: chỉ ghi nhận, không kết luận hổng → đúng nhưng vẫn có mã
          assert.ok(g.e.includes(code), at);
          continue;
        }
        assert.equal(g.ok, false, at);
        if (code !== '—') assert.ok(g.e.includes(code), at);
        if (y.kind !== 'multi' && y.kind !== 'pick') assert.equal(g.e[0], code, at);
      }
    }
  assert.ok(n > 250, `chỉ thử ${n} đáp án sai`);
});

test('chấm Z5 (bỏ dấu ngoặc) theo luật: tập số hạng kèm dấu, thứ tự tuỳ ý', () => {
  const it = ALL.find((z) => z.id === 'Z5-01');
  const y = toY6(it.ys[0]);
  for (const s of [
    '9 - 2026 + 2025 - 5',
    '+2025-5+9-2026',
    '2025 + (−5) + 9 + (−2026)',
    '2025, -5, 9, -2026',
  ])
    assert.ok(gradeY6(y, { raw: s }).ok, s);
  assert.deepEqual(gradeY6(y, { raw: '2025 − 5 − 9 + 2026' }).e, ['GIU_DAU']);
  assert.equal(gradeY6(y, { raw: '2025 - (5 - 9 + 2026)' }).ok, false); // còn ngoặc
  assert.ok(gradeY6(y, { raw: '3' }).again); // tính luôn: nhắc, không chấm
  assert.equal(gradeY6(y, { raw: '2025 . 5' }), null); // dấu chấm là phép nhân: chưa đọc được
  assert.equal(gradeY6(y, { raw: '2025 - 5 + 9' }).ok, false);
  assert.deepEqual(readTerms('-(-3+5)'), { paren: true });
});

test('ô số lớp 6: tập thứ tự tuỳ ý, đơn vị, dấu chấm nghìn, lũy thừa, theo thứ tự', () => {
  const y = (ans, extra = {}) => toY6({ kind: 'ans', ans, acc: [], errs: [], ...extra });
  assert.ok(gradeY6(y('2; 5; 8'), { raw: '{8, 2, 5}' }).ok);
  assert.ok(gradeY6(y('2; 5; 8'), { raw: 'x ∈ {2; 5; 8}' }).ok);
  assert.ok(!gradeY6(y('2; 5; 8'), { raw: '2; 5' }).ok);
  assert.ok(gradeY6(y('3; 4'), { raw: '4,3' }).ok);
  assert.ok(gradeY6(y('2400000'), { raw: '2.400.000 đồng' }).ok);
  assert.ok(gradeY6(y('2400000'), { raw: '2 400 000' }).ok);
  assert.ok(gradeY6(y('120'), { raw: '120 m²' }).ok);
  assert.ok(gradeY6(y('−12'), { raw: '-12' }).ok);
  assert.ok(gradeY6(y('5<sup>12</sup>'), { raw: '5^12' }).ok);
  assert.ok(gradeY6(y('5<sup>12</sup>'), { raw: '5 ^ (12)' }).ok);
  assert.ok(!gradeY6(y('5<sup>12</sup>'), { raw: '5^13' }).ok);
  assert.ok(!gradeY6(y('5<sup>12</sup>'), { raw: '244140625' }).ok); // tính ra số: chưa viết dạng lũy thừa
  assert.ok(gradeY6(y('5; 3; 6', { cham: 'theo-thu-tu' }), { raw: '5, 3, 6' }).ok);
  assert.ok(!gradeY6(y('5; 3; 6', { cham: 'theo-thu-tu' }), { raw: '3; 5; 6' }).ok);
  assert.equal(gradeY6(y('7'), { raw: 'abc' }), null);
  assert.equal(gradeY6(y('7'), { raw: '' }), null);
  assert.deepEqual(gradeY6(y('7'), { btn: NONE }).e, ['X']);
});

test('chọn nhiều / bấm trên hình / sắp xếp: chấm theo tập và theo thứ tự', () => {
  const m = toY6({
    kind: 'multi',
    choices: { a: 'x', b: 'y', c: 'z' },
    ans: ['a', 'b'],
    acc: [],
    errs: [['chọn c', 'C', 'n']],
  });
  assert.ok(gradeY6(m, ['b', 'a']).ok);
  assert.deepEqual(gradeY6(m, ['a', 'b', 'c']).e, ['C']);
  assert.deepEqual(gradeY6(m, ['a']).e, ['X']);
  assert.equal(gradeY6(m, []), null);
  const o = toY6({ kind: 'order', items: ['1', '3', '2'], ans: ['3', '2', '1'], acc: [], errs: [] });
  assert.ok(gradeY6(o, ['3', '2', '1']).ok);
  assert.ok(!gradeY6(o, ['1', '2', '3']).ok);
});

test('kế hoạch bài: đủ vị trí, Phần 3 mỗi loại một lời giải; câu hỏi lại khác câu đầu', () => {
  for (let s = 1; s < 200; s++) {
    const P = pickPlan6(mkRng(s));
    assert.deepEqual(Object.keys(P.kc), KC_SLOTS);
    assert.deepEqual(Object.keys(P.bai), BAI_SLOTS);
    assert.equal(P.tb.length, 7);
    assert.equal(new Set(P.tb.map((id) => item6(id).type)).size, 7);
    for (const [k, id] of Object.entries(P.kc)) {
      assert.ok(BANK6['KC:' + k].some((z) => z.id === id));
      const r = retryId6(k, id, s * 7919);
      if (BANK6['KC:' + k].length > 1) {
        assert.ok(r && r !== id, `${k}: hỏi lại trùng câu đầu`);
        assert.ok(BANK6['KC:' + k].some((z) => z.id === r));
      } else assert.equal(r, null);
    }
  }
  assert.equal(SLOTS6.length, 33);
  for (const it of ALL) assert.ok(item6(it.id), it.id);
});
