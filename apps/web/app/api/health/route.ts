import { db } from '@/lib/db';
import { ok, route } from '@/lib/http';

export const dynamic = 'force-dynamic';

export const GET = route(async () => {
  const { error } = await db().from('teachers').select('id', { count: 'exact', head: true });
  if (error) throw error;
  return ok({ ok: true, db: 'up', commit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? 'local' });
});
