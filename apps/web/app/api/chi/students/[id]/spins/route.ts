import type { NextRequest } from 'next/server';
import { GrantSpins } from '@toan7/schemas';
import { adminEvent } from '@/lib/admin-log';
import { db } from '@/lib/db';
import { HttpError, ok, rateLimit, readJson, route } from '@/lib/http';
import { requireTeacher } from '@/lib/teacher';

export const dynamic = 'force-dynamic';

/** Chị thưởng lượt quay (bắt buộc ghi lý do). Trang em tự nhận trong vòng 1 phút. */
export const POST = route(async (req: NextRequest, ctx: { params: Promise<{ id: string }> }) => {
  const t = await requireTeacher(req);
  await rateLimit(`chi:${t.teacherId}`, 30);
  const { id } = await ctx.params;
  const { n, reason } = await readJson(req, GrantSpins);
  const { data: st } = await db()
    .from('students')
    .select('id')
    .eq('id', id)
    .eq('teacher_id', t.teacherId)
    .maybeSingle();
  if (!st) throw new HttpError(404, 'not_found', 'Không thấy học sinh');
  const { data, error } = await db()
    .from('spin_grants')
    .insert({ student_id: id, n, reason, granted_by: t.teacherId })
    .select('id, n, reason, created_at')
    .single();
  if (error) throw error;
  await adminEvent(id, 'admin_spins', t.teacherId, { n, reason, grant: data.id });
  return ok({ grant: data }, { status: 201 });
});
