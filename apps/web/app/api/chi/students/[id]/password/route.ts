import type { NextRequest } from 'next/server';
import { SetPassword } from '@toan7/schemas';
import { adminEvent } from '@/lib/admin-log';
import { db } from '@/lib/db';
import { HttpError, ok, rateLimit, readJson, route } from '@/lib/http';
import { hashPassword, newPassword } from '@/lib/password';
import { requireTeacher } from '@/lib/teacher';

export const dynamic = 'force-dynamic';

/** Đặt mật khẩu mới cho em (chị gõ, hoặc để trống thì máy sinh 6 số). Mọi máy đang đăng nhập bị thoát. */
export const POST = route(async (req: NextRequest, ctx: { params: Promise<{ id: string }> }) => {
  const t = await requireTeacher(req);
  await rateLimit(`chi:${t.teacherId}`, 30);
  const { id } = await ctx.params;
  const body = await readJson(req, SetPassword);
  const password = body.password || newPassword();
  const { data, error } = await db()
    .from('students')
    .update({ password_hash: hashPassword(password), password_set_at: new Date().toISOString() })
    .eq('id', id)
    .eq('teacher_id', t.teacherId)
    .select('id, code')
    .maybeSingle();
  if (error) throw error;
  if (!data) throw new HttpError(404, 'not_found', 'Không thấy học sinh');
  const { error: e2 } = await db().from('sessions').delete().eq('student_id', id);
  if (e2) throw e2;
  await adminEvent(id, 'admin_password', t.teacherId);
  return ok({ student: data, password });
});
