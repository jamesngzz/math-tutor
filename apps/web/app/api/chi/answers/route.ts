import type { NextRequest } from 'next/server';
import { StudentCode } from '@toan7/schemas';
import { asTeacher } from '@/lib/db';
import { HttpError, ok, route } from '@/lib/http';
import { requireTeacher } from '@/lib/teacher';

export const dynamic = 'force-dynamic';

/** Từng câu trả lời của một em (400 dòng gần nhất), qua RLS. */
export const GET = route(async (req: NextRequest) => {
  const t = await requireTeacher(req);
  const code = StudentCode.safeParse(req.nextUrl.searchParams.get('student'));
  if (!code.success) throw new HttpError(400, 'bad_input', 'Thiếu mã học sinh');
  const { data, error } = await asTeacher(t.accessToken)
    .from('v_answers')
    .select('*')
    .eq('student_code', code.data)
    .order('luc', { ascending: false })
    .limit(400);
  if (error) throw error;
  return ok(data);
});
