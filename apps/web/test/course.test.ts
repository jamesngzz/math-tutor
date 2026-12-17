import { describe, expect, it } from 'vitest';
import {
  cookieOf,
  courseOf,
  homeOf,
  isT6Code,
  isT8Code,
  isT9Code,
  T6_COOKIE,
  T8_COOKIE,
  T9_COOKIE,
} from '@/lib/course';
import { t8Regressions } from '@/lib/t8-progress';
import { t6Regressions } from '@/lib/t6-progress';
import { SESSION_COOKIE } from '@/lib/session';
import { t9Regressions } from '@/lib/t9-progress';

describe('tách Toán 7 và Toán 9', () => {
  it('mã T9- là lớp 9, mã khác là lớp 7', () => {
    expect(isT9Code('T9-01')).toBe(true);
    expect(isT9Code('t9-khoa')).toBe(true);
    expect(isT9Code('T7-01')).toBe(false);
    expect(isT9Code('KHOA')).toBe(false);
    expect(isT9Code('XT9-01')).toBe(false);
    expect(courseOf('T9-02')).toBe('t9');
  });
  it('mỗi lớp một cookie riêng', () => {
    expect(cookieOf('t9')).toBe(T9_COOKIE);
    expect(cookieOf('t7')).toBe(SESSION_COOKIE);
    expect(T9_COOKIE).not.toBe(SESSION_COOKIE);
  });
});

describe('t9Regressions', () => {
  const cur = {
    nlogs: 20,
    diag: { done: true },
    learn: { sk: { C1: { mast: true } } },
    de: { d1: { done: true } },
  };
  it('cho lưu khi tiến độ tăng hoặc giữ nguyên', () => {
    expect(t9Regressions({ ...cur, nlogs: 25 }, cur)).toEqual([]);
    expect(t9Regressions(cur, null)).toEqual([]);
  });
  it('từ chối bản làm lùi tiến độ', () => {
    expect(t9Regressions({ ...cur, nlogs: 3 }, cur)).toContain('nlogs');
    expect(t9Regressions({ ...cur, diag: { done: false } }, cur)).toContain('diag');
    expect(t9Regressions({ ...cur, learn: { sk: {} } }, cur)).toContain('mast');
    expect(t9Regressions({ ...cur, de: {} }, cur)).toContain('de');
    expect(t9Regressions({}, cur).length).toBe(4);
  });
});

describe('tách Toán 6', () => {
  it('mã T6- là lớp 6, có cookie và trang riêng', () => {
    expect(isT6Code('T6-01')).toBe(true);
    expect(isT6Code('t6-an')).toBe(true);
    expect(isT6Code('XT6-01')).toBe(false);
    expect(courseOf('T6-01')).toBe('t6');
    expect(courseOf('T9-01')).toBe('t9');
    expect(courseOf('T7-01')).toBe('t7');
    expect(cookieOf('t6')).toBe(T6_COOKIE);
    expect(new Set([T6_COOKIE, T9_COOKIE, SESSION_COOKIE]).size).toBe(3);
    expect(homeOf('t6')).toBe('/toan6');
    expect(homeOf('t9')).toBe('/toan9');
    expect(homeOf('t7')).toBe('/');
  });
});

describe('t6Regressions', () => {
  const cur = { nlogs: 20, diag: { done: true } };
  it('cho lưu khi tiến độ tăng hoặc giữ nguyên', () => {
    expect(t6Regressions({ ...cur, nlogs: 25 }, cur)).toEqual([]);
    expect(t6Regressions(cur, null)).toEqual([]);
    expect(t6Regressions({ nlogs: 1, diag: { done: false } }, { nlogs: 0 })).toEqual([]);
  });
  it('từ chối bản làm lùi tiến độ', () => {
    expect(t6Regressions({ ...cur, nlogs: 3 }, cur)).toContain('nlogs');
    expect(t6Regressions({ ...cur, diag: { done: false } }, cur)).toContain('diag');
    expect(t6Regressions({}, cur).length).toBe(2);
  });
  it('luyện đề: đề đã xong không thành chưa xong; số ý đã làm không giảm', () => {
    const c = { nlogs: 9, de: { D1: { done: 1, res: { a: {}, b: {} } }, D2: { res: { a: {} } } } };
    expect(t6Regressions({ nlogs: 9, de: { ...c.de, D2: { res: { a: {}, b: {} } } } }, c)).toEqual([]);
    expect(t6Regressions({ nlogs: 9, de: { ...c.de, D1: { res: { a: {}, b: {} } } } }, c)).toEqual(['de.D1']);
    expect(t6Regressions({ nlogs: 9, de: { ...c.de, D2: { res: {} } } }, c)).toEqual(['de.D2.res']);
    expect(t6Regressions({ nlogs: 9 }, c)).toEqual(['de.D1', 'de.D2.res']);
  });
  it('tự luyện: số câu đã gặp không giảm; dạng đã thạo không thành chưa thạo', () => {
    const c = {
      nlogs: 9,
      learn: { seen: { a: 1, b: 1 }, sk: { 'Z5.x': { mast: true }, 'N1.y': { p: 0.4 } } },
    };
    expect(t6Regressions({ nlogs: 9, learn: { ...c.learn, seen: { a: 1, b: 1, c: 1 } } }, c)).toEqual([]);
    expect(t6Regressions({ nlogs: 9, learn: { ...c.learn, seen: { a: 1 } } }, c)).toEqual(['learn.seen']);
    expect(
      t6Regressions({ nlogs: 9, learn: { seen: c.learn.seen, sk: { 'Z5.x': { mast: false } } } }, c),
    ).toEqual(['learn.sk.Z5.x']);
  });
  it('trò chơi: số lượt đã nhận và số cầu thủ không được giảm (lượt còn, đội hình thì được đổi)', () => {
    const g = { nlogs: 5, game: { got: 3, spins: 1, coll: ['Messi', 'Pelé'], xi: { ST: 'Pelé' } } };
    expect(
      t6Regressions({ nlogs: 5, game: { got: 4, spins: 0, coll: ['Messi', 'Pelé', 'Kane'], xi: {} } }, g),
    ).toEqual([]);
    expect(t6Regressions({ nlogs: 5, game: { got: 2, coll: ['Messi', 'Pelé'] } }, g)).toEqual(['game.got']);
    expect(t6Regressions({ nlogs: 5, game: { got: 3, coll: ['Messi'] } }, g)).toEqual(['game.coll']);
    expect(t6Regressions({ nlogs: 5 }, g)).toEqual(['game.got', 'game.coll']);
    expect(t6Regressions(g, { nlogs: 5 })).toEqual([]);
  });
});

describe('Toán 8 (mã T8-, 17/12)', () => {
  it('mã T8- là lớp 8, cookie và trang riêng', () => {
    expect(isT8Code('T8-01')).toBe(true);
    expect(isT8Code('t8-test')).toBe(true);
    expect(isT8Code('T6-01')).toBe(false);
    expect(courseOf('T8-02')).toBe('t8');
    expect(cookieOf('t8')).toBe(T8_COOKIE);
    expect(homeOf('t8')).toBe('/toan8');
    expect(courseOf('T6-01')).toBe('t6');
  });
  it('chặn ghi lùi: số câu, bài chẩn đoán đã xong, số câu trong bài', () => {
    const cur = { nlogs: 10, d8: { done: false, A: { log: [1, 2, 3] } } };
    expect(t8Regressions({ nlogs: 11, d8: { done: false, A: { log: [1, 2, 3, 4] } } }, cur)).toEqual([]);
    expect(t8Regressions({ nlogs: 10, d8: { done: false, A: { log: [1] } } }, cur)).toEqual(['d8.log']);
    expect(t8Regressions({ nlogs: 10, d8: { done: false } }, { ...cur, d8: { done: true } })).toEqual(['d8']);
    expect(t8Regressions({ nlogs: 2 }, cur)).toContain('nlogs');
  });
});
