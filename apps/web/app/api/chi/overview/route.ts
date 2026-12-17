import type { NextRequest } from 'next/server';
import { asTeacher } from '@/lib/db';
import { ok, route } from '@/lib/http';
import { requireTeacher } from '@/lib/teacher';

export const dynamic = 'force-dynamic';

/** Tổng quan cho trang chị. Đọc bằng JWT của chị → RLS chỉ trả học sinh của chị. */
export const GET = route(async (req: NextRequest) => {
  const t = await requireTeacher(req);
  const c = asTeacher(t.accessToken);
  const [students, act, snaps, feed] = await Promise.all([
    c.from('students').select('id, code, class_id, active, token_hint, created_at').order('code'),
    c.from('v_activity').select('*').order('ngay', { ascending: false }).limit(500),
    c.from('student_state').select('student_id, state, updated_at'),
    c
      .from('events')
      .select('student_id, kind, ts_client, ts_server, payload')
      .not(
        'kind',
        'in',
        '(hb,click,screen,t9_hb,t9_idle_start,t9_idle_end,t9_vis,t6_hb,t6_idle_start,t6_idle_end,t6_vis,t8_hb,t8_idle_start,t8_idle_end,t8_vis)',
      )
      .order('ts_server', { ascending: false })
      .limit(80),
  ]);
  for (const r of [students, act, snaps, feed]) if (r.error) throw r.error;
  const codeOf = new Map((students.data ?? []).map((s) => [s.id as string, s.code as string]));
  return ok({
    teacher: t.email,
    students: students.data,
    act: act.data,
    snaps: (snaps.data ?? []).map((s) => ({
      student_code: codeOf.get(s.student_id),
      state: s.state,
      updated_at: s.updated_at,
    })),
    feed: (feed.data ?? []).map((e) => ({
      student_code: codeOf.get(e.student_id),
      kind: e.kind,
      ts: e.ts_client ?? e.ts_server,
      payload: e.payload,
    })),
  });
});
