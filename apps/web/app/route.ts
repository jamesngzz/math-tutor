import { NextResponse, type NextRequest } from 'next/server';
import studentHtml from '@/generated/student-html';
import { env } from '@/lib/env';
import { HttpError, requireStudent } from '@/lib/http';
import { loginPage } from '@/lib/pages';

export const dynamic = 'force-dynamic';

/** Trang học sinh = bản legacy đã duyệt, chỉ thay phần đồng bộ. Chưa đăng nhập thì hiện form mã + mật khẩu. */
export async function GET(req: NextRequest) {
  // Link kiểu P0.5 (/?t=...&bt=...) → /s/<token>
  const t = req.nextUrl.searchParams.get('t');
  if (t) {
    const u = new URL(`/s/${encodeURIComponent(t)}`, req.url);
    const bt = req.nextUrl.searchParams.get('bt');
    if (bt) u.searchParams.set('bt', bt);
    return NextResponse.redirect(u, 307);
  }
  env();
  try {
    const s = await requireStudent(req);
    const boot = `<script>window.__STU=${JSON.stringify({ code: s.code })};</script>`;
    return new Response(studentHtml.replace('<!--STU-->', boot), {
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  } catch (e) {
    if (e instanceof HttpError && e.status === 401) return loginPage(401);
    throw e;
  }
}
