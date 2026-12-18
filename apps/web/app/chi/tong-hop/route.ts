import html from '@/generated/tong-hop-html';
import { env } from '@/lib/env';

export const dynamic = 'force-dynamic';
export async function GET() {
  const e = env();
  return new Response(
    html.replace(
      "/*CHI_CONFIG*/{SUPA_URL:'',SUPA_KEY:''}",
      JSON.stringify({ SUPA_URL: e.NEXT_PUBLIC_SUPABASE_URL, SUPA_KEY: e.NEXT_PUBLIC_SUPABASE_ANON_KEY }),
    ),
    {
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
    },
  );
}
