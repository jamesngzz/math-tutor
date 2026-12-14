import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';

// merge-state.js là script chèn vào trang legacy; cuối file có module.exports để test được.
const require = createRequire(import.meta.url);
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { mergeState } = require('../legacy-adapters/merge-state.js') as {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- trạng thái legacy là JSON tự do
  mergeState: (a: any, b: any) => any;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- trạng thái legacy là JSON tự do
const base = (): any => ({
  v: 2,
  name: 'TEST',
  mast: {},
  diag: { u: 49, done: true },
  flags: [],
  game: {
    got: 5,
    used: 3,
    spins: 2,
    coll: ['A', 'B', 'C'],
    xi: { GK: 'A', ST: 'B' },
    hist: [1, 2, 3, 4, 5].map((t) => ({ t, n: 1, why: 'x' })),
    grantIds: [],
  },
  gdone: [],
  de: null,
  dang: null,
  learn: { v: '2026-12-10', sk: { SQ_DEC: { p: 0.6, n: 3 } }, intro: true },
  nlogs: 100,
  at: 1,
});

describe('mergeState: hai tab / hai máy cùng ghi (T-025 lỗi 2)', () => {
  it('tab A quay 1 lượt + nhận lượt, tab B làm câu: gộp giữ cả hai', () => {
    const A = base();
    A.game = {
      ...A.game,
      got: 6,
      used: 4,
      spins: 2,
      coll: [...A.game.coll, 'D'],
      xi: { ...A.game.xi, LW: 'D' },
      hist: [...A.game.hist, { t: 6, n: 1, why: 'x' }],
    };
    const B = base();
    B.nlogs = 110;
    B.learn = { ...B.learn, sk: { SQ_DEC: { p: 0.9, n: 6 }, RT_DEC: { p: 0.7, n: 2 } } };
    for (const [a, b] of [
      [B, A],
      [A, B],
    ]) {
      const m = mergeState(a, b);
      expect(m.game.got).toBe(6);
      expect(m.game.used).toBe(4);
      expect(m.game.spins).toBe(2);
      expect(m.game.coll).toEqual(expect.arrayContaining(['A', 'B', 'C', 'D']));
      expect(m.game.xi.LW).toBe('D');
      expect(m.nlogs).toBe(110);
      expect(m.learn.sk.SQ_DEC).toEqual({ p: 0.9, n: 6 });
      expect(m.learn.sk.RT_DEC).toEqual({ p: 0.7, n: 2 });
    }
  });

  it('cả hai bên cùng nhận lượt khác nhau: cộng đủ, không mất lượt', () => {
    const A = base(),
      B = base();
    A.game = { ...A.game, got: 6, spins: 3, hist: [...A.game.hist, { t: 10, n: 1, why: 'a' }] };
    B.game = { ...B.game, got: 7, spins: 4, hist: [...B.game.hist, { t: 11, n: 2, why: 'b' }] };
    const m = mergeState(A, B);
    expect(m.game.got).toBe(8);
    expect(m.game.spins).toBe(5);
    expect(m.game.hist).toHaveLength(7);
  });

  it('mức nắm đã thạo không bị bản chưa thạo đè, kể cả khi bản kia làm nhiều câu hơn', () => {
    const A = base(),
      B = base();
    A.learn.sk.SQ_DEC = { p: 0.999, n: 7, mastered: 123 } as never;
    B.learn.sk.SQ_DEC = { p: 0.4, n: 9 };
    expect(mergeState(B, A).learn.sk.SQ_DEC.mastered).toBe(123);
    A.mast = { SQ_DEC: { s: 3, mastered: true } } as never;
    expect(mergeState(B, A).mast.SQ_DEC.mastered).toBe(true);
  });

  it('máy chủ chưa có mức nắm (trước 13/12 chưa đồng bộ): giữ mức nắm của máy em, không reset', () => {
    const local = base(),
      server = { ...base(), learn: null };
    expect(mergeState(local, server).learn.sk.SQ_DEC.n).toBe(3);
    expect(mergeState(server, local).learn.sk.SQ_DEC.n).toBe(3);
  });

  it('làm đề / luyện theo dạng: hợp kết quả từng câu', () => {
    const A = { ...base(), de: { 1: { pos: 3, res: { a: { ok: true } } } }, dang: { res: { x: { ok: 1 } } } };
    const B = {
      ...base(),
      de: { 1: { pos: 1, res: { b: { ok: false } } }, 2: { pos: 1, res: { c: {} } } },
      dang: { res: { y: { ok: 0 } } },
    };
    const m = mergeState(A, B);
    expect(Object.keys(m.de[1].res).sort()).toEqual(['a', 'b']);
    expect(m.de[2].res.c).toBeDefined();
    expect(Object.keys(m.dang.res).sort()).toEqual(['x', 'y']);
  });

  it('bài kiểm tra: bên đã xong thắng; cờ và bài dẫn đã xong: hợp', () => {
    const A = { ...base(), diag: { u: 30, done: false }, flags: [{ t: 1, d: 'EQ', why: 'a' }] };
    const B = { ...base(), flags: [{ t: 2, d: 'EQ', why: 'b' }], gdone: [{ t: 5, pid: 'D3' }] };
    const m = mergeState(A, B);
    expect(m.diag.done).toBe(true);
    expect(m.flags).toHaveLength(2);
    expect(m.gdone).toHaveLength(1);
  });

  it('không bao giờ làm lùi các chỉ số máy chủ kiểm (lượt nhận, cầu thủ, số câu, cờ xong bài kiểm tra)', () => {
    const A = base(),
      B = base();
    B.game = { ...B.game, got: 9, coll: ['A', 'B', 'C', 'E', 'F'] };
    B.nlogs = 150;
    const m = mergeState(A, B);
    expect(m.game.got).toBeGreaterThanOrEqual(9);
    expect(m.game.coll.length).toBeGreaterThanOrEqual(5);
    expect(m.nlogs).toBe(150);
  });
});
