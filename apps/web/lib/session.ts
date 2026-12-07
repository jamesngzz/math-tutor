import { SignJWT, jwtVerify } from 'jose';

export const SESSION_COOKIE = 'sid';
export const SESSION_DAYS = 30;

export type StudentSession = { studentId: string; sessionId: string; code: string };

const key = (secret: string) => new TextEncoder().encode(secret);

/** Cookie phiên ký HS256, hạn 30 ngày (TECH_PLAN §5.1). */
export async function signSession(s: StudentSession, secret: string, now = Date.now()): Promise<string> {
  return new SignJWT({ sid: s.sessionId, code: s.code })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(s.studentId)
    .setIssuedAt(Math.floor(now / 1000))
    .setExpirationTime(Math.floor(now / 1000) + SESSION_DAYS * 86400)
    .sign(key(secret));
}

export async function verifySession(jwt: string | undefined, secret: string): Promise<StudentSession | null> {
  if (!jwt) return null;
  try {
    const { payload } = await jwtVerify(jwt, key(secret), { algorithms: ['HS256'] });
    if (
      typeof payload.sub !== 'string' ||
      typeof payload.sid !== 'string' ||
      typeof payload.code !== 'string'
    )
      return null;
    return { studentId: payload.sub, sessionId: payload.sid, code: payload.code };
  } catch {
    return null;
  }
}

export const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/',
  maxAge: SESSION_DAYS * 86400,
};
