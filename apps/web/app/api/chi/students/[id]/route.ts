import type { NextRequest } from 'next/server';
import { PatchStudent } from '@toan7/schemas';
import { adminEvent } from '@/lib/admin-log';
import { db } from '@/lib/db';
import { HttpError, ok, readJson, route } from '@/lib/http';
import { requireTeacher } from '@/lib/teacher';

export const dynamic = 'force-dynamic';

/** Khoá / mở lại một em. Khoá thì mọi phiên của em bị từ chối ngay. */
export const PATCH = route(async (req: NextRequest, ctx: { params: Promise<{ id: string }> }) => {
  const t = await requireTeacher(req);
  const { id } = await ctx.params;
  const { active } = await readJson(req, PatchStudent);
  const { data, error } = await db()
    .from('students')
    .update({ active })
    .eq('id', id)
    .eq('teacher_id', t.teacherId)
    .select('id, code, active')
    .maybeSingle();
  if (error) throw error;
  if (!data) throw new HttpError(404, 'not_found', 'Không thấy học sinh');
  await adminEvent(id, active ? 'admin_unlock' : 'admin_lock', t.teacherId);
  return ok({ student: data });
});
