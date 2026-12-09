import type { NextRequest } from 'next/server';
import { asTeacher } from '@/lib/db';
import { readEvents } from '@/lib/events-read';
import { HttpError, rateLimit, route } from '@/lib/http';
import { requireTeacher } from '@/lib/teacher';

export const dynamic = 'force-dynamic';

const cell = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;

/** Tải TOÀN BỘ sự kiện thô của một em (CSV, mở được bằng Excel/Google Sheets). */
export const GET = route(async (req: NextRequest, ctx: { params: Promise<{ id: string }> }) => {
  const t = await requireTeacher(req);
  await rateLimit(`chi:${t.teacherId}`, 30);
  const { id } = await ctx.params;
  const c = asTeacher(t.accessToken);
  const { data: st } = await c.from('students').select('code').eq('id', id).maybeSingle();
  if (!st) throw new HttpError(404, 'not_found', 'Không thấy học sinh');
  const rows = await readEvents(c, id, null);
  const head = ['id', 'luc_may_em', 'luc_may_chu', 'lan_mo_web', 'loai', 'du_lieu'];
  const vn = (iso: string | null) =>
    iso ? new Date(Date.parse(iso) + 7 * 3600_000).toISOString().replace('T', ' ').slice(0, 19) : '';
  const lines = [head.join(',')].concat(
    rows.map((r) =>
      [r.id, vn(r.ts_client), vn(r.ts_server), r.client_sid, r.kind, JSON.stringify(r.payload)]
        .map(cell)
        .join(','),
    ),
  );
  return new Response('﻿' + lines.join('\n'), {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="${st.code}-su-kien.csv"`,
      'Cache-Control': 'no-store',
    },
  });
});
