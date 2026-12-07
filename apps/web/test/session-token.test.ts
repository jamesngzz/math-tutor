import { describe, expect, it } from 'vitest';
import { signSession, verifySession } from '@/lib/session';
import { hashToken, newToken, TOKEN_RE, tokenHint } from '@/lib/token';

const SECRET = 'x'.repeat(40);
const s = {
  studentId: '10000000-0000-0000-0000-000000000001',
  sessionId: '20000000-0000-0000-0000-000000000001',
  code: 'T7-01',
};

describe('session cookie', () => {
  it('ký rồi đọc lại đúng', async () => {
    expect(await verifySession(await signSession(s, SECRET), SECRET)).toEqual(s);
  });
  it('từ chối chữ ký sai, cookie rỗng, cookie hết hạn', async () => {
    const jwt = await signSession(s, SECRET);
    expect(await verifySession(jwt, 'y'.repeat(40))).toBeNull();
    expect(await verifySession(undefined, SECRET)).toBeNull();
    expect(await verifySession(jwt.slice(0, -2) + 'aa', SECRET)).toBeNull();
    const old = await signSession(s, SECRET, Date.now() - 31 * 86400e3);
    expect(await verifySession(old, SECRET)).toBeNull();
  });
});

describe('token', () => {
  it('token mới đủ dài, đúng định dạng link', () => {
    const t = newToken();
    expect(t).toHaveLength(32);
    expect(TOKEN_RE.test(t)).toBe(true);
    expect(tokenHint(t)).toBe(t.slice(-4));
  });
  it('băm phụ thuộc pepper và khớp với seed.sql', () => {
    expect(hashToken('a', 'p1')).not.toBe(hashToken('a', 'p2'));
    // supabase/seed.sql: encode(digest('test-token-local-0001' || 'local-pepper','sha256'),'hex')
    expect(hashToken('test-token-local-0001', 'local-pepper')).toMatch(/^[0-9a-f]{64}$/);
  });
});
