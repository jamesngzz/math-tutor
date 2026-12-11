import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import type { z } from 'zod';
import { db } from './db';
import { env } from './env';
import { verifySession, type StudentSession } from './session';
import { cookieOf, courseOf, type Course } from './course';

export const MAX_BODY_BYTES = 256 * 1024;

export function fail(status: number, code: string, message: string) {
  return NextResponse.json(
    { error: { code, message } },
    { status, headers: { 'Cache-Control': 'no-store' } },
  );
}

export function ok(data: unknown, init?: ResponseInit) {
  return NextResponse.json(data, { ...init, headers: { 'Cache-Control': 'no-store', ...init?.headers } });
}

export class HttpError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
  ) {
    super(message);
  }
}

/** Đọc JSON, giới hạn 256 KB, kiểm bằng Zod. */
export async function readJson<T extends z.ZodType>(req: Request, schema: T): Promise<z.infer<T>> {
  const len = Number(req.headers.get('content-length') ?? 0);
  if (len > MAX_BODY_BYTES) throw new HttpError(413, 'too_large', 'Dữ liệu gửi lên quá lớn');
  const text = await req.text();
  if (text.length > MAX_BODY_BYTES) throw new HttpError(413, 'too_large', 'Dữ liệu gửi lên quá lớn');
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new HttpError(400, 'bad_json', 'JSON không hợp lệ');
  }
  const r = schema.safeParse(raw);
  if (!r.success) throw new HttpError(400, 'bad_input', r.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ');
  return r.data;
}

/** Giới hạn tần suất bằng bảng Postgres rate_buckets (TECH_PLAN §5.3). Lỗi DB thì cho qua, không chặn em. */
export async function rateLimit(key: string, limit: number, windowS = 60) {
  const { data, error } = await db().rpc('rate_hit', { p_key: key, p_limit: limit, p_window_s: windowS });
  if (error) {
    console.error(JSON.stringify({ at: 'rate_limit', key: key.split(':')[0], error: error.message }));
    return;
  }
  if (data === false) throw new HttpError(429, 'rate_limited', 'Gửi nhanh quá, đợi một chút');
}

/** Học sinh: cookie phiên hợp lệ VÀ em vẫn đang mở (chị chưa khoá). */
export async function requireStudent(req: NextRequest, course: Course = 't7'): Promise<StudentSession> {
  const s = await verifySession(req.cookies.get(cookieOf(course))?.value, env().SESSION_SECRET);
  if (!s) throw new HttpError(401, 'no_session', 'Chưa vào bằng link riêng');
  // Cookie của web này phải là của học sinh đúng lớp (mã T9- chỉ dùng cho web Toán 9).
  if (courseOf(s.code) !== course) throw new HttpError(401, 'no_session', 'Chưa vào bằng link riêng');
  // Phiên phải còn trong bảng sessions (tạo link mới thì xoá hết phiên cũ) và em chưa bị khoá.
  const { data, error } = await db()
    .from('sessions')
    .select('id, students!inner(active)')
    .eq('id', s.sessionId)
    .eq('student_id', s.studentId)
    .maybeSingle();
  if (error) throw error;
  const st = data?.students as unknown as { active: boolean } | undefined;
  if (!data || !st?.active)
    throw new HttpError(401, 'inactive', 'Link này đã hết hiệu lực, nhờ chị gửi link mới');
  return s;
}

export function clientIp(req: NextRequest): string {
  return (
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || req.headers.get('x-real-ip') || 'unknown'
  );
}

/** Bọc route: HttpError → JSON lỗi chuẩn; lỗi khác → 500, log không chứa token hay câu trả lời. */
export function route<C>(fn: (req: NextRequest, ctx: C) => Promise<Response>) {
  return async (req: NextRequest, ctx: C): Promise<Response> => {
    try {
      return await fn(req, ctx);
    } catch (e) {
      if (e instanceof HttpError) return fail(e.status, e.code, e.message);
      const msg =
        e instanceof Error
          ? e.message
          : e && typeof e === 'object' && 'message' in e
            ? String((e as { message: unknown }).message)
            : String(e);
      console.error(JSON.stringify({ at: 'route', path: req.nextUrl.pathname, error: msg.slice(0, 300) }));
      return fail(500, 'internal', 'Máy chủ lỗi, thử lại sau');
    }
  };
}
