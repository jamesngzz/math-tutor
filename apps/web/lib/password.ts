import { randomBytes, randomInt, scryptSync, timingSafeEqual } from 'node:crypto';

const N = 16384;
const KEYLEN = 32;

/** Lưu dạng `scrypt$N$salt$hash` (base64url). Không bao giờ lưu mật khẩu thô. */
export function hashPassword(pw: string): string {
  const salt = randomBytes(16);
  const h = scryptSync(pw, salt, KEYLEN, { N });
  return `scrypt$${N}$${salt.toString('base64url')}$${h.toString('base64url')}`;
}

export function verifyPassword(pw: string, stored: string | null | undefined): boolean {
  // Không có tài khoản vẫn băm một lần để thời gian trả lời như nhau (không dò được mã nào tồn tại).
  const parts = (stored ?? `scrypt$${N}$${'A'.repeat(22)}$${'A'.repeat(43)}`).split('$');
  if (parts.length !== 4 || parts[0] !== 'scrypt') return false;
  const n = Number(parts[1]);
  const salt = Buffer.from(parts[2]!, 'base64url');
  const want = Buffer.from(parts[3]!, 'base64url');
  const got = scryptSync(pw, salt, want.length, { N: n });
  return timingSafeEqual(got, want) && stored != null;
}

/** Mật khẩu 6 số cho em lớp 7: dễ nhớ; chống dò bằng giới hạn số lần thử. */
export const newPassword = () => String(randomInt(0, 1_000_000)).padStart(6, '0');
