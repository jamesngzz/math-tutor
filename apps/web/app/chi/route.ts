import chiHtml from '@/generated/chi-html';
import { env } from '@/lib/env';

export const dynamic = 'force-dynamic';

/** Trang chị (port từ legacy chi.html). Chỉ chèn URL Supabase + khoá anon (được phép công khai). */
export async function GET() {
  const e = env();
  const cfg = JSON.stringify({
    SUPA_URL: e.NEXT_PUBLIC_SUPABASE_URL,
    SUPA_KEY: e.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  });
  const html = chiHtml.replace("/*CHI_CONFIG*/{SUPA_URL:'',SUPA_KEY:''}", cfg);
  return new Response(html, {
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
