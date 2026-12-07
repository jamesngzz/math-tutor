import { createHash, randomBytes } from 'node:crypto';

/** Token trong link riêng của em: 24 byte ngẫu nhiên, base64url (32 ký tự). */
export function newToken(): string {
  return randomBytes(24).toString('base64url');
}

/** Máy chủ chỉ lưu sha256(token + pepper); lộ database cũng không dựng lại được link. */
export function hashToken(token: string, pepper: string): string {
  return createHash('sha256')
    .update(token + pepper)
    .digest('hex');
}

export const tokenHint = (token: string) => token.slice(-4);

export const TOKEN_RE = /^[A-Za-z0-9_-]{6,64}$/;
