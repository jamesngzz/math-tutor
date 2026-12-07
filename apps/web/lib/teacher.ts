import 'server-only';
import type { NextRequest } from 'next/server';
import { asTeacher, db } from './db';
import { HttpError } from './http';

export type TeacherCtx = { teacherId: string; email: string; accessToken: string };

/** Giáo viên: Bearer = access token Supabase Auth, và phải có dòng trong bảng teachers. */
export async function requireTeacher(req: NextRequest): Promise<TeacherCtx> {
  const h = req.headers.get('authorization') ?? '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : '';
  if (!token) throw new HttpError(401, 'no_auth', 'Chưa đăng nhập');
  const { data, error } = await db().auth.getUser(token);
  if (error || !data.user) throw new HttpError(401, 'bad_auth', 'Phiên đăng nhập hết hạn');
  const { data: t } = await asTeacher(token)
    .from('teachers')
    .select('id,email')
    .eq('id', data.user.id)
    .maybeSingle();
  if (!t) throw new HttpError(403, 'not_teacher', 'Tài khoản này không phải giáo viên');
  return { teacherId: t.id as string, email: t.email as string, accessToken: token };
}
