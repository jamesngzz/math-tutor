import { z } from 'zod';

const Env = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(20),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(20),
  SESSION_SECRET: z.string().min(32, 'SESSION_SECRET cần ≥ 32 ký tự'),
  TOKEN_PEPPER: z.string().min(8),
});
export type Env = z.infer<typeof Env>;

let cached: Env | null = null;
/** Đọc biến môi trường lúc chạy (không lúc build), báo rõ thiếu biến nào. */
export function env(): Env {
  if (cached) return cached;
  const r = Env.safeParse(process.env);
  if (!r.success) {
    const missing = r.error.issues.map((i) => i.path.join('.')).join(', ');
    throw new Error(`Thiếu hoặc sai biến môi trường: ${missing}`);
  }
  cached = r.data;
  return cached;
}
