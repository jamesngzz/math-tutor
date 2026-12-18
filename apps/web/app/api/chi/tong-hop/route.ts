import type { NextRequest } from 'next/server';
import { z } from 'zod';
import { asTeacher } from '@/lib/db';
import { HttpError, ok, rateLimit, route } from '@/lib/http';
import { requireTeacher } from '@/lib/teacher';
import {
  buildMathDashboard,
  object,
  type DashboardEvent,
  type DashboardStudent,
  type DashboardSnapshot,
} from '@/lib/math-dashboard';
import { vnDay } from '@/lib/tracking';
import labels from '@/lib/math-dashboard-labels.json';

export const dynamic = 'force-dynamic';
const Range = z.coerce.number().pipe(z.union([z.literal(1), z.literal(7), z.literal(14)]));
const MAX_EVENTS = 40_000;

/** All reads carry the teacher JWT and RLS. No raw responses, tokens or student snapshots leave this route. */
export const GET = route(async (req: NextRequest) => {
  const t = await requireTeacher(req);
  await rateLimit(`dashboard:${t.teacherId}`, 12);
  const parsed = Range.safeParse(req.nextUrl.searchParams.get('days') ?? 7);
  if (!parsed.success) throw new HttpError(400, 'bad_input', 'Chọn hôm nay, 7 hoặc 14 ngày');
  const days = parsed.data,
    now = Date.now(),
    since = new Date(Date.parse(vnDay(now) + 'T00:00:00+07:00') - (2 * days - 1) * 86400_000).toISOString();
  const c = asTeacher(t.accessToken);
  const [sr, sn] = await Promise.all([
    c.from('students').select('id,code,class_id,active').order('code'),
    c.from('student_state').select('student_id,state,updated_at'),
  ]);
  if (sr.error) throw sr.error;
  if (sn.error) throw sn.error;
  const rows: DashboardEvent[] = [];
  let truncated = false;
  let upperId: number | null = null;
  // Newest first makes the live feed usable even if the bounded history is exceeded.
  for (let offset = 0; offset <= MAX_EVENTS; offset += 1000) {
    let q = c
      .from('events')
      .select('id,student_id,kind,client_sid,ts_client,ts_server,payload')
      .gte('ts_server', since)
      .not('kind', 'like', 'admin_%')
      .order('id', { ascending: false })
      .range(offset, offset + 999);
    if (upperId !== null) q = q.lte('id', upperId);
    const { data, error } = await q;
    if (error) throw error;
    if (upperId === null && data?.length) upperId = Number(data[0]!.id);
    if (offset === MAX_EVENTS) {
      truncated = !!data?.length;
      break;
    }
    for (const e of data ?? [])
      rows.push({
        id: Number(e.id),
        studentId: String(e.student_id),
        kind: String(e.kind),
        sid: e.client_sid as string | null,
        t: Date.parse((e.ts_client ?? e.ts_server) as string),
        p: object(e.payload),
      });
    if (!data || data.length < 1000) break;
  }
  const result = buildMathDashboard(
    (sr.data ?? []) as DashboardStudent[],
    (sn.data ?? []) as DashboardSnapshot[],
    rows,
    now,
    days,
  );
  return ok({
    ...result,
    labels,
    coverage: {
      truncated,
      events: rows.length,
      maxEvents: MAX_EVENTS,
      since,
      mode: 'poll',
      refreshSeconds: 15,
    },
  });
});
