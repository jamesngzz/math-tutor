// node --test toan9/web/test-merge.mjs — gộp hai bản trạng thái Toán 9 (merge9.js)
import test from 'node:test';
import assert from 'node:assert/strict';
import { mergeT9 } from './src/merge9.js';

const base = () => ({
  v: 1,
  code: 'T9-X',
  nlogs: 10,
  diag: { pos: 5, logs: [1, 2, 3], done: false },
  learn: {
    sk: { P3: { p: 0.5, n: 4, mast: false }, C1: { p: 0.9, n: 7, mast: false } },
    seen: { a: 1 },
    cards: {},
    day: { d: 100, ms: 60e3 },
  },
  de: { 1: { res: { a: 'ok' }, done: false } },
});

test('gộp: không mất phần nào của hai bên (hai máy cùng làm tiếp từ một bản)', () => {
  const A = base(),
    B = base();
  // máy A làm thêm tự luyện P3 và một ý đề 1
  A.nlogs = 13;
  A.learn.sk.P3 = { p: 0.7, n: 7, mast: false };
  A.learn.seen.b = 1;
  A.de[1].res.b = 'no';
  // máy B làm tiếp chẩn đoán, thạo C1, làm đề 2
  B.nlogs = 12;
  B.diag = { pos: 9, logs: [1, 2, 3, 4, 5], done: false };
  B.learn.sk.C1 = { p: 0.97, n: 8, mast: true };
  B.learn.seen.c = 1;
  B.de[2] = { res: { a: 'ok' }, done: true };
  for (const M of [mergeT9(A, B), mergeT9(B, A)]) {
    assert.equal(M.nlogs, 13);
    assert.equal(M.diag.pos, 9);
    assert.equal(M.learn.sk.P3.n, 7);
    assert.equal(M.learn.sk.C1.mast, true);
    assert.deepEqual(Object.keys(M.learn.seen).sort(), ['a', 'b', 'c']);
    assert.deepEqual(M.de[1].res, { a: 'ok', b: 'no' });
    assert.equal(M.de[2].done, true);
  }
});
test('gộp: chẩn đoán đã xong thắng chưa xong; thạo thắng chưa thạo dù ít câu hơn', () => {
  const A = base(),
    B = base();
  A.diag = { pos: 3, done: true, logs: [] };
  B.diag = { pos: 30, done: false, logs: [] };
  A.learn.sk.P3 = { n: 3, mast: true };
  B.learn.sk.P3 = { n: 9, mast: false };
  const M = mergeT9(B, A);
  assert.equal(M.diag.done, true);
  assert.equal(M.learn.sk.P3.mast, true);
});
test('gộp: thời gian trong ngày cùng ngày lấy lớn hơn, khác ngày lấy ngày mới', () => {
  const A = base(),
    B = base();
  B.learn.day = { d: 100, ms: 90e3 };
  assert.equal(mergeT9(A, B).learn.day.ms, 90e3);
  B.learn.day = { d: 101, ms: 5e3 };
  assert.equal(mergeT9(A, B).learn.day.d, 101);
});
test('gộp: một bên rỗng thì lấy bên kia; bản đã gộp không làm lùi tiến độ (máy chủ nhận)', () => {
  const A = base();
  assert.equal(mergeT9(A, null), A);
  assert.equal(mergeT9(null, A), A);
  const B = base();
  B.de[1].done = true;
  const M = mergeT9(A, B);
  assert.ok(M.nlogs >= A.nlogs && M.nlogs >= B.nlogs);
  assert.equal(M.de[1].done, true);
});
