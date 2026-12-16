// node --test toan6/web/test-de.mjs : máy chấm luyện đề Toán 6 trên TOÀN BỘ các đề (toan6/bank/de → de6data.js)
import test from 'node:test';
import assert from 'node:assert/strict';
import { NONE, wrongInputs } from './src/bank6.js';
import {
  DE6,
  deItems6,
  gradeDeY,
  deSolution,
  deScore,
  deByManh,
  record,
  skip,
  locked,
  deComplete,
  TBLIST_DE,
} from './src/de6core.js';

const ALL = DE6.flatMap((D) => deItems6(D).map((it) => ({ D, ...it })));
const accInputs = (y) =>
  y.kind === 'ans'
    ? [y.ans, ...y.acc].map((s) => (s === 'NONE' ? { btn: NONE } : { raw: s }))
    : y.kind === 'two'
      ? y.acc
      : [deSolution(y)];

test('đề luyện: mỗi đề đủ 10 điểm (trên máy + phần để lại), mỗi ý có mảnh và điểm', () => {
  assert.ok(DE6.length >= 4);
  for (const D of DE6) {
    const tot = D.caus.reduce((s, c) => s + c.diem, 0) + D.ngoai;
    assert.ok(Math.abs(tot - 10) < 1e-9, `${D.ma}: tổng ${tot}`);
    for (const c of D.caus) {
      const sy = c.ys.reduce((s, y) => s + y.diem, 0);
      assert.ok(Math.abs(sy - c.diem) < 1e-9, `${c.id}: tổng ý ${sy} ≠ ${c.diem}`);
    }
  }
  for (const it of ALL) {
    assert.ok(it.y.skill, `${it.id}: thiếu mảnh`);
    assert.ok(it.y.diem > 0, `${it.id}: thiếu điểm`);
  }
});

test('đề luyện: đáp án đúng và mọi cách gõ được chấp nhận đều chấm đúng', () => {
  for (const it of ALL)
    for (const a of accInputs(it.y)) {
      const g = gradeDeY(it.y, a);
      assert.ok(g && g.ok, `${it.id}: ${JSON.stringify(a)} → ${JSON.stringify(g)}`);
    }
});

test('đề luyện: mỗi đáp án sai ra đúng mã lỗi, không bao giờ chấm đúng', () => {
  let n = 0;
  for (const it of ALL) {
    if (it.y.kind === 'tb') continue;
    for (const [a, code, again] of wrongInputs(it.y)) {
      const g = gradeDeY(it.y, a);
      assert.ok(g, `${it.id}: không đọc được đáp án sai ${JSON.stringify(a)}`);
      if (again) {
        assert.ok(g.again, `${it.id}: ${code} phải nhắc lại yêu cầu`);
        continue;
      }
      assert.equal(g.ok, false, `${it.id}: đáp án sai ${JSON.stringify(a)} bị chấm đúng`);
      assert.deepEqual(g.e, [code], `${it.id}: ${JSON.stringify(a)} ra ${g.e}, cần ${code}`);
      n++;
    }
  }
  assert.ok(n > 100, `chỉ kiểm được ${n} đáp án sai`);
});

test('ý tìm lỗi trình bày: đúng khi đủ 3 điều; mọi cách sai đều bị chấm sai', () => {
  const T = ALL.filter((it) => it.y.kind === 'tb');
  assert.ok(T.length >= 4);
  for (const it of T) {
    const y = it.y;
    assert.ok(gradeDeY(y, deSolution(y)).ok, it.id);
    assert.equal(gradeDeY(y, { bad: true, loc: null, type: null }), null, 'chưa chọn chỗ: nhắc');
    if (y.bad) {
      assert.deepEqual(gradeDeY(y, { bad: false, loc: null, type: null }).e, ['TB_KHONG_THAY']);
      const wrongLoc = ['L0', 'L1', 'L2', 'L3', 'G0', 'G9'].find((l) => !y.loc.includes(l));
      assert.deepEqual(gradeDeY(y, { bad: true, loc: wrongLoc, type: y.type }).e, ['TB_SAI_CHO'], it.id);
      const wt = (y.type + 1) % TBLIST_DE.length;
      assert.deepEqual(gradeDeY(y, { bad: true, loc: y.loc[0], type: wt }).e, ['TB_SAI_LOAI'], it.id);
    } else assert.deepEqual(gradeDeY(y, { bad: true, loc: 'L0', type: 0 }).e, ['TB_THAY_NHAM']);
  }
});

test('điểm: làm đúng hết = 10; làm lại ý sai không thổi phồng điểm đúng ngay; Để sau không làm đề thành xong', () => {
  for (const D of DE6) {
    const items = deItems6(D);
    const res = {};
    items.forEach((it) => record(res, it.id, { ok: true, e: [] }, 1, 'x'));
    const s = deScore(D, res);
    assert.equal(s.got, s.tot, D.ma);
    assert.ok(Math.abs(s.tot + D.ngoai - 10) < 1e-9, D.ma);
    assert.ok(deComplete(D, res));
    // ý đầu sai lần đầu rồi làm lại đúng: không còn "đúng ngay"
    const r2 = {};
    const id = items[0].id;
    record(r2, id, { ok: false, e: ['X'] }, 2, 'a');
    record(r2, id, { ok: true, e: [] }, 1, 'b');
    assert.equal(r2[id].first, false);
    assert.equal(r2[id].redo, true);
    // để sau một ý: chưa xong
    const r3 = {};
    items.forEach((it, i) => (i ? record(r3, it.id, { ok: true, e: [] }, 1, 'x') : skip(r3, it.id)));
    assert.equal(deComplete(D, r3), false);
    // để sau ý đã có kết quả: giữ kết quả
    skip(r3, items[1].id);
    assert.equal(r3[items[1].id].ok, true);
  }
});

test('câu Đúng/Sai chùm chấm như đề gốc (0,1 / 0,2 / 0,3 / 0,5)', () => {
  const D = DE6.find((d) => d.caus.some((c) => c.ds));
  if (!D) return;
  const c = D.caus.find((z) => z.ds);
  for (let k = 0; k <= 4; k++) {
    const res = {};
    c.ys.forEach((y, i) => record(res, `${c.id}/${y.lab}`, { ok: i < k, e: [] }, 1, 'x'));
    const others = D.caus.filter((z) => z !== c);
    const base = deScore({ ...D, caus: others }, res).got;
    assert.equal(Math.round((deScore(D, res).got - base) * 100) / 100, [0, 0.1, 0.2, 0.3, 0.5][k]);
  }
});

test('ý tìm lỗi trình bày chỉ mở khi các ý trước trong câu đã có kết quả thật', () => {
  for (const D of DE6) {
    const items = deItems6(D);
    for (const it of items.filter((z) => z.y.kind === 'tb')) {
      const before = items.filter((z) => z.cau === it.cau && z !== it && z.y.kind !== 'tb');
      const res = {};
      if (before.length) assert.equal(locked(it, res), true, it.id);
      before.forEach((z) => record(res, z.id, { ok: false, e: ['X'] }, 2, 'x'));
      assert.equal(locked(it, res), false, it.id);
      if (before.length) {
        skip(res, before[0].id); // đã có kết quả thì Để sau không xoá → vẫn mở
        assert.equal(locked(it, res), false);
        const r2 = {};
        before.forEach((z, i) => (i ? record(r2, z.id, { ok: true, e: [] }, 1, 'x') : skip(r2, z.id)));
        assert.equal(locked(it, r2), true, `${it.id}: ý trước còn Để sau thì chưa mở`);
      }
    }
  }
});

test('tổng hợp theo mảnh: sai → hổng, đúng ngay hết → chắc', () => {
  const D = DE6[0];
  const items = deItems6(D);
  const res = {};
  items.forEach((it) => record(res, it.id, { ok: true, e: [] }, 1, 'x'));
  const M = deByManh(D, res);
  assert.ok(Object.values(M).every((m) => m.st === 'ok'));
  const k = items[0].y.skill;
  record(res, items[0].id, { ok: false, e: ['X'] }, 2, 'x');
  const r = {};
  items.forEach((it, i) => record(r, it.id, { ok: i !== 0, e: [] }, 2, 'x'));
  assert.equal(deByManh(D, r)[k].st, 'no');
});
