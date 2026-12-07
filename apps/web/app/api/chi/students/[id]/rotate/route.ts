import type { NextRequest } from 'next/server';
import { adminEvent } from '@/lib/admin-log';
import { db } from '@/lib/db';
import { env } from '@/lib/env';
import { HttpError, ok, rateLimit, route } from '@/lib/http';
import { requireTeacher } from '@/lib/teacher';
import { hashToken, newToken, tokenHint } from '@/lib/token';

export const dynamic = 'force-dynamic';

/** Tạo link mới: link cũ hết hiệu lực và mọi phiên đang mở của em bị đăng xuất. */
export const POST = route(async (req: NextRequest, ctx: { params: Promise<{ id: string }> }) => {
  const t = await requireTeacher(req);
  await rateLimit(`chi:${t.teacherId}`, 30);
  const { id } = await ctx.params;
  const token = newToken();
  const { data, error } = await db()
    .from('students')
    .update({
      token_hash: hashToken(token, env().TOKEN_PEPPER),
      token_hint: tokenHint(token),
      token_rotated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .eq('teacher_id', t.teacherId)
    .select('id, code')
    .maybeSingle();
  if (error) throw error;
  if (!data) throw new HttpError(404, 'not_found', 'Không thấy học sinh');
  const { error: e2 } = await db().from('sessions').delete().eq('student_id', id);
  if (e2) throw e2;
  await adminEvent(id, 'admin_rotate', t.teacherId);
  return ok({ student: data, token });
});
