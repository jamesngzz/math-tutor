import type { NextRequest } from 'next/server';
import { asTeacher } from '@/lib/db';
import { readEvents, toRaw } from '@/lib/events-read';
import { HttpError, ok, rateLimit, route } from '@/lib/http';
import { requireTeacher } from '@/lib/teacher';
import { computeTracking } from '@/lib/tracking';

export const dynamic = 'force-dynamic';

/** Số liệu theo dõi một em: thời gian, lần mở web, theo ngày, theo giờ, theo phần, mã lỗi, trò chơi, đăng nhập. */
export const GET = route(async (req: NextRequest, ctx: { params: Promise<{ id: string }> }) => {
  const t = await requireTeacher(req);
  await rateLimit(`chi:${t.teacherId}`, 60);
  const { id } = await ctx.params;
  const days = Number(req.nextUrl.searchParams.get('days') ?? '0');
  const since = days > 0 ? new Date(Date.now() - days * 86400_000).toISOString() : null;
  const c = asTeacher(t.accessToken);
  const { data: st } = await c
    .from('students')
    .select('id, code, active, created_at')
    .eq('id', id)
    .maybeSingle();
  if (!st) throw new HttpError(404, 'not_found', 'Không thấy học sinh');
  const [rows, logins, state] = await Promise.all([
    readEvents(c, id, since),
    c
      .from('sessions')
      .select('started_at, last_seen_at, user_agent, app_version')
      .eq('student_id', id)
      .order('started_at', { ascending: false })
      .limit(100),
    c.from('student_state').select('state, rev, updated_at').eq('student_id', id).maybeSingle(),
  ]);
  if (logins.error) throw logins.error;
  const tr = computeTracking(rows.map(toRaw));
  const g = (state.data?.state as { game?: Record<string, unknown> } | undefined)?.game ?? {};
  return ok({
    student: st,
    range: { days: days || null, since },
    ...tr,
    logins: logins.data,
    gameState: {
      spins: g.spins ?? 0,
      got: g.got ?? 0,
      used: g.used ?? 0,
      coll: Array.isArray(g.coll) ? g.coll.length : 0,
      xi: g.xi ? Object.keys(g.xi as object).length : 0,
      wish: g.wish ?? '',
      gift: g.gift ?? null,
    },
    stateUpdatedAt: state.data?.updated_at ?? null,
  });
});
