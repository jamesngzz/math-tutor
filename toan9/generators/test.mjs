// Chạy: node --test toan9/generators/test.mjs
// Kiểm từng mảnh: ≥ 20 câu khác nhau, đáp án đúng (kiểm độc lập từ tham số, không dùng lại phép tính của máy
// sinh), disc ra cả true lẫn false, disc khớp với việc quy tắc sai chính cho ra đáp án sai, errs ≠ đáp án.
import test from 'node:test';
import assert from 'node:assert/strict';
import { PIECES, SIGNS } from './gen9.js';
import { F, mkRng, same } from './core.js';

const N = 3000;
const text = (h) =>
  h
    .replace(/<[^>]+>/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ');
const allErrs = (it) => (it.kind === 'parts' ? it.parts.flatMap((p) => p.errs) : it.errs);
const P1d = (it) => PIECES.P1.disc(it);
const answers = (it) => (it.kind === 'parts' ? it.parts : [it]);

// ---- kiểm đáp án độc lập cho từng mảnh ----
const CHECK = {
  C1(it) {
    const v = it.v;
    const A =
      v.t === 'diff'
        ? new F(v.a - v.b)
        : v.t === 'num'
          ? new F(v.n, v.m)
          : v.t === 'val'
            ? new F(v.x)
            : new F(v.x - v.c);
    assert.ok(it.ans.n >= 0, 'đáp án phải không âm');
    assert.ok(it.ans.sqr().eq(A.sqr()), 'đáp án bình phương phải bằng A²');
  },
  C2(it) {
    const { k, m } = it.v;
    const r = it.ans.sqrt();
    assert.ok(it.ans.n >= 0 && r, 'x phải là bình phương một số hữu tỉ không âm');
    assert.ok(r.mul(k).sub(m).eq(0), 'thay x vào mẫu k√x − m phải ra 0');
    assert.ok(it.q.includes(`</span></span> − ${m}`), 'mẫu trong đề phải có − m');
  },
  C3(it) {
    const { n, m } = it.v;
    const a = it.ans;
    assert.ok(a.d === 1 && a.n > 0);
    assert.equal(a.n * a.n * m, n);
    for (let p = 2; p * p <= m; p++)
      assert.ok(m % (p * p) !== 0, 'số trong căn còn lại không còn thừa số chính phương');
    assert.ok(it.q.includes(`>${n}<`), 'đề phải có số n');
  },
  C6(it) {
    const r = it.ans;
    assert.ok(r.mul(r).mul(r).eq(new F(it.v.n, it.v.m)), 'lập phương đáp án phải bằng số trong căn');
  },
  P2(it) {
    const { a, l0, r0, op } = it.v;
    const [pa, ps] = it.parts;
    const holds = (x) => {
      const L = new F(a).mul(x).add(l0).val(),
        R = r0;
      return op === '<' ? L < R : op === '≤' ? L <= R : op === '>' ? L > R : L >= R;
    };
    const t = pa.ans;
    assert.ok(new F(a).mul(t).add(l0).eq(r0), 'tại x = a hai vế bằng nhau');
    assert.ok(SIGNS.includes(ps.ans));
    assert.deepEqual(ps.choices, SIGNS, 'danh sách dấu cố định');
    assert.equal(holds(t.add(1)), ps.ans === '>' || ps.ans === '≥', 'chiều của nghiệm');
    assert.equal(holds(t.sub(1)), ps.ans === '<' || ps.ans === '≤', 'chiều của nghiệm');
    assert.equal(holds(t), ps.ans === '≤' || ps.ans === '≥', 'dấu bằng');
  },
  P3(it) {
    const [[A1, B1, C1], [A2, B2, C2]] = it.v.eq;
    const x = it.parts[0].ans,
      y = it.parts[1].ans;
    assert.notEqual(A1 * B2 - A2 * B1, 0, 'hệ có nghiệm duy nhất');
    assert.ok(x.mul(A1).add(y.mul(B1)).eq(C1), 'thoả phương trình 1');
    assert.ok(x.mul(A2).add(y.mul(B2)).eq(C2), 'thoả phương trình 2');
    assert.ok(A1 === A2 || B1 === B2, 'một ẩn có cùng hệ số ở hai phương trình (trừ từng vế để khử)');
    // khử y thì y tìm từ x đúng (giao diện hiện x đúng trước): lỗi của y chỉ là lỗi thay số, không suy từ x sai
    if (it.v.u === 'y') for (const e of it.parts[1].errs) assert.equal(e[1], 'SUBST');
  },
  P1(it) {
    const poly = (c, x) => c.reduceRight((s, k) => s.mul(x).add(k), new F(0));
    const side = (S, x) => {
      let s = new F(0);
      for (const t of S) {
        const d = poly(t.d, x);
        if (d.eq(0)) return null;
        s = s.add(poly(t.n, x).div(d));
      }
      return s;
    };
    const solves = (x) => {
      const L = side(it.v.L, x),
        R = side(it.v.R, x);
      return !!L && !!R && L.eq(R);
    };
    const [c0, c1, c2] = it.v.cl;
    const cl = (x) => c0 + c1 * x + c2 * x * x;
    assert.ok(c2 === 0 || c0 === 0, 'khử mẫu xong là bậc nhất hoặc x(ax + b) = 0');
    assert.ok(c1 !== 0 || c2 !== 0, 'phương trình sau khử mẫu có ẩn');
    for (const x of it.ans) assert.ok(solves(x), 'mỗi nghiệm thoả phương trình');
    for (let x = -40; x <= 40; x++) {
      const inAns = it.ans.some((a) => a.eq(x));
      assert.equal(solves(new F(x)), inAns, `x = ${x}: thuộc tập nghiệm khi và chỉ khi thoả phương trình`);
      if (!it.v.forb.includes(x)) assert.equal(cl(x) === 0, inAns, `x = ${x}: khử mẫu đúng`);
    }
    for (const f of it.v.forb) assert.equal(side(it.v.L, new F(f)) && side(it.v.R, new F(f)), null);
    // câu dễ nhầm: phương trình sau khử mẫu có nghiệm là giá trị bị loại
    assert.equal(
      it.v.forb.some((f) => cl(f) === 0),
      P1d(it),
    );
    for (const e of it.errs)
      for (const x of e[0]) assert.ok(it.ans.some((a) => a.eq(x)) || it.v.forb.some((f) => x.eq(f)));
  },
  P1T(it) {
    const prod = (x) => it.v.fac.reduce((s, [a, b]) => s.mul(x.mul(a).add(b)), new F(1));
    assert.equal(it.ans.length, 2, 'hai nhân tử bậc nhất, hai nghiệm phân biệt');
    for (const x of it.ans) assert.ok(prod(x).eq(0), 'mỗi nghiệm làm tích bằng 0');
    for (let x = -40; x <= 40; x++)
      assert.equal(
        prod(new F(x)).eq(0),
        it.ans.some((a) => a.eq(x)),
        `x = ${x}`,
      );
    assert.ok(it.q.includes(' = 0'));
  },
};

for (const [id, P] of Object.entries(PIECES)) {
  test(`${id} · ${P.name}`, () => {
    const rng = mkRng(9000 + id.charCodeAt(0) * 31 + id.charCodeAt(1));
    const qs = { all: new Set(), true: new Set(), false: new Set() };
    for (let i = 0; i < N; i++) {
      const it = P.gen(rng);
      assert.equal(it.kind, P.kind);
      assert.ok(it.q && it.hint && it.sol);
      const vis = text(it.q);
      assert.ok(!/-/.test(vis), `dấu trừ phải là "−": ${vis}`);
      assert.ok(!/[a-zA-Z]=|\?\?/.test(vis));
      CHECK[id](it);
      // errs: không trùng đáp án, không trùng nhau
      for (const A of answers(it)) {
        for (const [i1, e] of A.errs.entries()) {
          assert.ok(!same(e[0], A.ans), `${id}: errs trùng đáp án (${e[1]})`);
          assert.ok(typeof e[1] === 'string' && typeof e[2] === 'string' && e[2].length > 0);
          for (const e2 of A.errs.slice(i1 + 1)) assert.ok(!same(e[0], e2[0]), 'errs trùng nhau');
        }
      }
      // disc khớp với quy tắc sai chính
      const d = P.disc(it);
      assert.equal(typeof d, 'boolean');
      assert.equal(
        d,
        allErrs(it).some((e) => e[1] === P.main),
        `${id}: disc phải đúng khi và chỉ khi quy tắc sai ${P.main} cho đáp án sai`,
      );
      qs.all.add(it.q);
      qs[d].add(it.q);
    }
    console.log(`${id}: ${qs.all.size} câu khác nhau (dễ nhầm ${qs.true.size}, thường ${qs.false.size})`);
    assert.ok(qs.all.size >= 20, `${id}: chỉ có ${qs.all.size} câu khác nhau`);
    assert.ok(qs.true.size >= 5 && qs.false.size >= 5, `${id}: phải sinh được cả câu dễ nhầm lẫn câu thường`);
    // xin đúng loại câu
    for (const want of [true, false])
      for (let i = 0; i < 200; i++) assert.equal(P.disc(P.gen(rng, { disc: want })), want);
  });
}

test('cùng seed thì ra cùng câu', () => {
  for (const P of Object.values(PIECES)) {
    const a = mkRng(42),
      b = mkRng(42);
    for (let i = 0; i < 50; i++) assert.equal(P.gen(a).q, P.gen(b).q);
  }
});
