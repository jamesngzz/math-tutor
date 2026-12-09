import theoDoiHtml from '@/generated/theo-doi-html';
import { env } from '@/lib/env';

export const dynamic = 'force-dynamic';

/** Trang theo dõi chi tiết từng em (dùng chung phiên đăng nhập với /chi). */
export async function GET() {
  const e = env();
  const cfg = JSON.stringify({
    SUPA_URL: e.NEXT_PUBLIC_SUPABASE_URL,
    SUPA_KEY: e.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  });
  const html = theoDoiHtml.replace("/*CHI_CONFIG*/{SUPA_URL:'',SUPA_KEY:''}", cfg);
  return new Response(html, {
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
