import type { NextRequest } from 'next/server';
import { CreateStudent } from '@toan7/schemas';
import { adminEvent } from '@/lib/admin-log';
import { db } from '@/lib/db';
import { env } from '@/lib/env';
import { HttpError, ok, rateLimit, readJson, route } from '@/lib/http';
import { requireTeacher } from '@/lib/teacher';
import { hashPassword, newPassword } from '@/lib/password';
import { hashToken, newToken, tokenHint } from '@/lib/token';

export const dynamic = 'force-dynamic';

/** Tạo học sinh (chỉ mã). Trả mật khẩu + token đúng một lần; máy chủ chỉ giữ bản băm. */
export const POST = route(async (req: NextRequest) => {
  const t = await requireTeacher(req);
  await rateLimit(`chi:${t.teacherId}`, 30);
  const code = (await readJson(req, CreateStudent)).code.toUpperCase();
  const token = newToken();
  const password = newPassword();
  const { data, error } = await db()
    .from('students')
    .insert({
      teacher_id: t.teacherId,
      code,
      token_hash: hashToken(token, env().TOKEN_PEPPER),
      token_hint: tokenHint(token),
      token_rotated_at: new Date().toISOString(),
      password_hash: hashPassword(password),
      password_set_at: new Date().toISOString(),
    })
    .select('id, code')
    .single();
  if (error?.code === '23505') throw new HttpError(409, 'exists', `Mã ${code} đã có`);
  if (error) throw error;
  await adminEvent(data.id, 'admin_create', t.teacherId);
  return ok({ student: data, token, password }, { status: 201 });
});
