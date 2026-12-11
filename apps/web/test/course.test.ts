import { describe, expect, it } from 'vitest';
import { cookieOf, courseOf, isT9Code, T9_COOKIE } from '@/lib/course';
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
