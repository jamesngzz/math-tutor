// node --test toan9/web/test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { F, mkRng } from '../generators/core.js';
import { parseAns, gradeAns, NONE, UNDEF, keyOf } from './src/ans.js';
import { parseExpr, sameFn } from './src/expr.js';
import { cau1, cau2a, cau2b, cau3, cau4 } from './src/bai.js';
import { trinhBay, TB_KINDS, TBLIST } from './src/trinhbay.js';
import { PIECES } from '../generators/gen9.js';

test('ô trả lời chung: đọc số, tập, bất đẳng thức, cặp, nút cố định', () => {
  assert.deepEqual(
    parseAns('-18; 18').v.map((f) => f.txt()),
    ['-18', '18'],
  );
  assert.equal(parseAns('2/5').v[0].txt(), '2/5');
  assert.equal(parseAns('1,5').v[0].txt(), '3/2');
  assert.equal(parseAns('x = 3 hoặc x = −1').v.length, 2);
  const i = parseAns('x>=-7');
  assert.equal(i.t, 'ineq');
  assert.equal(i.s, '≥');
  assert.equal(parseAns('-7 < x').s, '>');
  assert.equal(parseAns('(5; -5)').t, 'pair');
  assert.equal(parseAns('x=5; y=-5').v[1].txt(), '-5');
  assert.equal(parseAns('', NONE).t, NONE);
  assert.equal(parseAns('abc'), null);
});

test('chấm: ± của căn bậc hai, nghiệm thừa, vô nghiệm, không xác định', () => {
  const k = { t: 'num', v: new F(18) };
  assert.ok(gradeAns(k, parseAns('18')).ok);
  assert.deepEqual(gradeAns(k, parseAns('-18; 18')).e, ['PM']);
  const s = { t: 'set', v: [new F(0)] };
  assert.deepEqual(gradeAns(s, parseAns('0; 4')).e, ['EXTRA']);
  assert.ok(gradeAns({ t: 'set', v: [] }, parseAns('', NONE)).ok);
  assert.ok(gradeAns({ t: UNDEF }, parseAns('', UNDEF)).ok);
  assert.ok(!gradeAns({ t: UNDEF }, parseAns('3')).ok);
});

test('máy sinh câu cũ đổi sang ô chung: bất phương trình và hệ', () => {
  const r = mkRng(3);
  for (let i = 0; i < 200; i++) {
    const p2 = PIECES.P2.gen(r);
    const { key } = keyOf(p2);
    assert.equal(key.t, 'ineq');
    assert.ok(gradeAns(key, parseAns(`x ${key.s} ${key.a.txt()}`)).ok);
    const p3 = PIECES.P3.gen(r);
    const k3 = keyOf(p3).key;
    assert.ok(gradeAns(k3, parseAns(`(${k3.v[0].txt()}; ${k3.v[1].txt()})`)).ok);
  }
});

test('biểu thức: đọc, nhân ngầm, tương đương', () => {
  const P = parseExpr('(2√x − 1)/(√x + 3)');
  assert.ok(P);
  assert.equal(P.nSqrt, 2);
  assert.ok(sameFn(P.f, (x) => (2 * Math.sqrt(x) - 1) / (Math.sqrt(x) + 3), [1, 4, 9, 16]));
  assert.ok(parseExpr('căn x/(căn x+2)'));
  assert.equal(parseExpr('(√x+1'), null);
  assert.equal(parseExpr('√x + y'), null);
});

test('Câu 1: đáp án rút gọn đúng được nhận, biểu thức gốc chưa rút gọn bị đánh "chưa rút gọn"', () => {
  const r = mkRng(11);
  for (let i = 0; i < 300; i++) {
    const B = cau1(r);
    const { b, m, s, p, q } = B.v;
    const y = B.ys[1];
    const pts = [0.04, 0.36, 2, 5, 11, 30].filter((x) => x !== b * b);
    const right = parseExpr(`(√x + ${s})/(√x + ${b})`);
    assert.ok(sameFn(right.f, y.fn, pts));
    const orig = parseExpr(`√x/(√x − ${b}) + ${m}/(√x + ${b}) − (${p}√x + ${q})/(x − ${b * b})`);
    assert.ok(sameFn(orig.f, y.fn, pts), 'biểu thức gốc phải bằng kết quả rút gọn');
    assert.ok(orig.nDiv > y.maxDiv);
    // ý c: đáp án khớp với B = v
    const kc = B.ys[2].key;
    for (const x of kc.v) assert.ok(Math.abs(y.fn(x.val()) - (s + B.v.t) / (B.v.t + b)) < 1e-9);
  }
});

test('các bài kiểu đề sinh được và có đáp án', () => {
  const r = mkRng(5);
  for (let i = 0; i < 200; i++) {
    for (const B of [cau1(r), cau2a(r), cau2b(r), cau3(r), cau4(r)]) {
      assert.ok(B.de && B.ys.length);
      for (const y of B.ys) assert.ok(y.key || y.fn || Number.isFinite(y.exact));
    }
  }
});

test('Câu 3: tan hay cot đều ra cùng một đáp số (chỉ chấm kết quả)', () => {
  const r = mkRng(8);
  for (let i = 0; i < 100; i++) {
    const B = cau3(r);
    const y = B.ys[0];
    assert.ok(Number.isFinite(y.exact));
    // đáp án của lỗi hay gặp phải khác đáp án đúng sau khi làm tròn, nếu không thì không phân biệt được
    const R = (x) => Math.round(x * 10 ** y.dig) / 10 ** y.dig;
    for (const [w, c] of y.alt)
      if (c !== 'RATIO' || Math.abs(B.v.al - 45) > 0.1) assert.notEqual(R(w), R(y.exact), c);
  }
});

test('Phần 3: mỗi lời giải có vị trí và loại lỗi hợp lệ', () => {
  const r = mkRng(2);
  for (const k of TB_KINDS) {
    const it = trinhBay(r, k);
    assert.ok(it.lines.length >= 3);
    if (it.bad) {
      assert.ok(TBLIST[it.type]);
      for (const l of it.loc) {
        const n = +l.slice(1);
        assert.ok(l[0] === 'L' ? n < it.lines.length : n <= it.lines.length, k + ' ' + l);
      }
    }
  }
});
