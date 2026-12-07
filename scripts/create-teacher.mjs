// Tạo (hoặc cập nhật) tài khoản giáo viên bằng CLI, không cần vào dashboard Supabase.
// Dùng: pnpm teacher:create <email> [mật-khẩu]   (đọc biến từ apps/web/.env.local)
// Production: node --env-file=apps/web/.env.production.local scripts/create-teacher.mjs <email>
import { randomBytes } from 'node:crypto';
import { createClient } from '@supabase/supabase-js';

const [email, given] = process.argv.slice(2);
if (!email || !/^[^@\s]+@[^@\s]+$/.test(email)) {
  console.error('Dùng: pnpm teacher:create <email> [mật-khẩu]');
  process.exit(1);
}
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error('Thiếu NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}
const password = given || randomBytes(9).toString('base64url');
const sb = createClient(url, key, { auth: { persistSession: false } });

let userId;
const created = await sb.auth.admin.createUser({ email, password, email_confirm: true });
if (created.error) {
  if (!/already|registered|exists/i.test(created.error.message)) throw created.error;
  const { data } = await sb.auth.admin.listUsers({ perPage: 1000 });
  const u = data.users.find((x) => x.email?.toLowerCase() === email.toLowerCase());
  if (!u) throw created.error;
  userId = u.id;
  const upd = await sb.auth.admin.updateUserById(userId, { password });
  if (upd.error) throw upd.error;
  console.log('Tài khoản đã có: đặt lại mật khẩu.');
} else {
  userId = created.data.user.id;
}
const t = await sb.from('teachers').upsert({ id: userId, email }).select('id').single();
if (t.error) throw t.error;
const cls = await sb.from('classes').select('id').eq('teacher_id', userId).limit(1);
if (!cls.data?.length) await sb.from('classes').insert({ teacher_id: userId, name: 'Toán 7', grade: 7 });
console.log(`Giáo viên: ${email}\nMật khẩu: ${password}\nĐăng nhập ở <domain>/chi`);
