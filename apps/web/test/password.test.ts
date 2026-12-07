import { describe, expect, it } from 'vitest';
import { hashPassword, newPassword, verifyPassword } from '@/lib/password';

describe('mật khẩu em', () => {
  it('băm rồi kiểm đúng, sai thì từ chối', () => {
    const h = hashPassword('482913');
    expect(h.startsWith('scrypt$')).toBe(true);
    expect(h).not.toContain('482913');
    expect(verifyPassword('482913', h)).toBe(true);
    expect(verifyPassword('482914', h)).toBe(false);
  });
  it('không có tài khoản thì luôn sai (không ném lỗi)', () => {
    expect(verifyPassword('000000', null)).toBe(false);
    expect(verifyPassword('x', 'rac')).toBe(false);
  });
  it('mật khẩu sinh ra là 6 chữ số', () => {
    for (let i = 0; i < 50; i++) expect(newPassword()).toMatch(/^\d{6}$/);
  });
});
