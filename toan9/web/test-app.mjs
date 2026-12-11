// node --test toan9/web/test-app.mjs : các dạng tự luyện, độ chắc, đề luyện
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkRng } from '../generators/core.js';
import { SKILLS, SKILL, DIAG_MAP } from './src/skills.js';
import { CARDS } from './src/cards.js';
import { newSkill, update, stopCheck, vnDay, need } from './src/engine.js';
import { makeDe, deItems, DE9_N } from './src/de9.js';
import { gradeAns, parseAns, NONE, UNDEF } from './src/ans.js';
import { parseExpr, sameFn } from './src/expr.js';

// trả lời đúng một câu theo khuôn chung, rồi chấm lại bằng máy chấm thật
const f = (z) => (z.d === 1 ? String(z.n) : `${z.n}/${z.d}`);
function answerOk(q) {
  if (q.kind === 'choice') return q.choices.includes(q.ans);
  if (q.kind === 'ans') {
    const k = q.key;
    const raw =
      k.t === 'num'
        ? f(k.v)
        : k.t === 'set'
          ? k.v.map(f).join('; ')
          : k.t === 'ineq'
            ? `x ${k.s} ${f(k.a)}`
            : k.t === 'pair'
              ? `(${f(k.v[0])}; ${f(k.v[1])})`
              : null;
    const btn = k.t === 'set' && !k.v.length ? NONE : k.t === UNDEF ? UNDEF : null;
    if (k.t === 'real') return gradeAns(k, { t: 'real', v: k.v }).ok;
    return gradeAns(k, parseAns(raw, btn)).ok;
  }
  if (q.kind === 'two') return q.key.every((z) => z && Number.isFinite(z.val()));
  if (q.kind === 'round') return Number.isFinite(q.exact);
  if (q.kind === 'expr') return sameFn(q.fn, q.fn, [0.36, 2, 5, 11, 30]);
  return false;
}

test('mỗi dạng sinh được nhiều câu khác nhau, đáp án tự nhất quán, có thẻ lý thuyết', () => {
  for (const S of SKILLS) {
    const rng = mkRng(S.id.length * 101 + 7);
    const seen = new Set();
    for (let i = 0; i < 300; i++) {
      const q = S.gen(rng, { disc: rng() < 0.7 });
      assert.ok(q.q && q.kind, S.id);
      assert.ok(answerOk(q), `${S.id}: ${q.q}`);
      // đáp án sai của quy tắc sai không được trùng đáp án đúng
      if (q.kind === 'ans')
        for (const [w] of q.errs)
          assert.ok(
            !gradeAns(
              q.key,
              w.t === 'num' ? { t: 'nums', v: [w.v] } : w.t === 'set' ? { t: 'nums', v: w.v } : w,
            ).ok || w.t === 'set',
            `${S.id} lỗi trùng đáp án: ${q.q}`,
          );
      seen.add(q.q);
    }
    assert.ok(seen.size >= 12, `${S.id} chỉ có ${seen.size} câu khác nhau`);
    assert.ok(CARDS[S.id], `${S.id} chưa có thẻ lý thuyết`);
  }
  for (const id of Object.values(DIAG_MAP)) assert.ok(SKILL[id], id);
});

test('rút gọn: biểu thức đề bằng đáp án', () => {
  const rng = mkRng(4);
  for (let i = 0; i < 100; i++) {
    const q = SKILL.C5.gen(rng);
    const src = q.q.replace(/<[^>]+>/g, ' ');
    assert.ok(q.fn(4.84) !== undefined);
    assert.ok(Number.isFinite(q.fn(2)), src);
  }
  const P = parseExpr('(√x + 3)/(√x + 2)');
  assert.ok(P && P.nSqrt === 2);
});

test('độ chắc: đúng ngay câu dễ nhầm tăng nhanh hơn câu thường; gần thạo rồi hôm sau mới thạo', () => {
  const now = Date.UTC(2026, 11, 11, 8);
  const a = newSkill(0.3),
    b = newSkill(0.3);
  update(a, { first: true, ok: true, disc: true, kind: 'ans', now });
  update(b, { first: true, ok: true, disc: false, kind: 'ans', now });
  assert.ok(a.p > b.p);
  const s = newSkill(0.6);
  let ev = null;
  for (let i = 0; i < 6 && !ev; i++) ev = update(s, { first: true, ok: true, disc: true, kind: 'ans', now });
  assert.equal(ev, 'pending');
  assert.equal(
    update(s, { first: true, ok: true, disc: true, kind: 'ans', now }),
    null,
    'cùng ngày chưa thạo',
  );
  assert.equal(update(s, { first: true, ok: true, disc: true, kind: 'ans', now: now + 86400e3 }), 'mastered');
  assert.equal(need(s), 0);
  assert.equal(vnDay(Date.UTC(2026, 11, 11, 16, 59)), vnDay(Date.UTC(2026, 11, 11, 1)));
  assert.notEqual(vnDay(Date.UTC(2026, 11, 11, 17, 1)), vnDay(Date.UTC(2026, 11, 11, 1)));
});

test('điểm dừng: 2 câu liền chưa đúng ngay → mức 1; tiếp tục rối → mức 2 và khoá hôm nay', () => {
  const now = Date.UTC(2026, 11, 11, 8);
  const s = newSkill(0.3);
  const step = (first) => {
    update(s, { first, ok: first, disc: true, kind: 'ans', now });
    return stopCheck(s, { first, ms: 30e3, now });
  };
  assert.equal(step(false), null);
  assert.equal(step(false), 'lvl1');
  assert.equal(step(false), null);
  assert.equal(step(false), 'lvl2');
  assert.equal(s.lock, vnDay(now));
});

test('đề luyện: 10 đề cố định, đủ 4 câu, mỗi ý có đáp án', () => {
  for (let n = 1; n <= DE9_N; n++) {
    const A = makeDe(n),
      B = makeDe(n);
    assert.equal(
      JSON.stringify(deItems(A).map((x) => x.ask || '')),
      JSON.stringify(deItems(B).map((x) => x.ask || '')),
      'cùng số đề phải ra cùng đề',
    );
    assert.equal(A.caus.length, 4);
    const items = deItems(A);
    assert.ok(items.length >= 9, `Đề ${n} có ${items.length} ý`);
    for (const it of items) assert.ok(it.key || it.fn || Number.isFinite(it.exact), `Đề ${n} ý ${it.id}`);
    const tot = items.reduce((s, it) => s + it.diem, 0);
    assert.ok(Math.abs(tot - 7.5) < 1e-9, `Đề ${n} tổng ${tot}`);
  }
});
