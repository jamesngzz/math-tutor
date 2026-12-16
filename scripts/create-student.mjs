// Tạo mã học sinh bằng dòng lệnh (cùng cách băm với POST /api/chi/students). Bình thường chị tạo ở /chi;
// dùng script này khi cần tạo nhanh nhiều mã hoặc khi không vào được trang chị.
//   Local:      node --env-file=apps/web/.env.local scripts/create-student.mjs T8-01 --like TEST
//   Production: node --env-file=.env.production.vercel scripts/create-student.mjs T8-01 --teacher chi@...
// Cần Node 22 (supabase-js cần WebSocket có sẵn). Mật khẩu và link chỉ in ra MỘT LẦN — máy chủ chỉ giữ bản băm.
// Ghi vào production là thao tác thật: chỉ chạy khi founder đã đồng ý. Không ghi mật khẩu ra file, không gửi lên đâu khác.
import { createHash, randomBytes, randomInt, randomUUID, scryptSync } from 'node:crypto';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(path.join(ROOT, 'apps/web/package.json'));
const { createClient } = require('@supabase/supabase-js');

const args = process.argv.slice(2);
const code = (args[0] || '').toUpperCase();
const opt = (k) => {
  const i = args.indexOf(k);
  return i > 0 ? args[i + 1] : null;
};
if (!/^[A-Z0-9-]{2,20}$/.test(code) || (!opt('--like') && !opt('--teacher'))) {
  console.error(
    'Dùng: node scripts/create-student.mjs <MÃ> (--like <MÃ-CÓ-SẴN> | --teacher <email giáo viên>)',
  );
  console.error('Mã lớp 9 bắt đầu bằng T9-, lớp 6 bằng T6-, lớp 8 bằng T8- (xem apps/web/lib/course.ts).');
  process.exit(1);
}
const { NEXT_PUBLIC_SUPABASE_URL: url, SUPABASE_SERVICE_ROLE_KEY: key, TOKEN_PEPPER: pepper } = process.env;
if (!url || !key || !pepper) {
  console.error(
    'Thiếu NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY / TOKEN_PEPPER (dùng --env-file).',
  );
  process.exit(1);
}
const sb = createClient(url, key, { auth: { persistSession: false } });

let teacherId;
if (opt('--like')) {
  const r = await sb.from('students').select('teacher_id').eq('code', opt('--like').toUpperCase()).single();
  if (r.error) throw new Error('Không tìm thấy mã ' + opt('--like'));
  teacherId = r.data.teacher_id;
} else {
  const r = await sb.from('teachers').select('id').eq('email', opt('--teacher')).single();
  if (r.error) throw new Error('Không tìm thấy giáo viên ' + opt('--teacher'));
  teacherId = r.data.id;
}
const exists = await sb.from('students').select('id').eq('code', code).maybeSingle();
if (exists.data) {
  console.error('Mã đã có:', code);
  process.exit(1);
}
// giống apps/web/lib/token.ts và apps/web/lib/password.ts
const token = randomBytes(24).toString('base64url');
const password = String(randomInt(0, 1_000_000)).padStart(6, '0');
const salt = randomBytes(16);
const N = 16384;
const passwordHash = `scrypt$${N}$${salt.toString('base64url')}$${scryptSync(password, salt, 32, { N }).toString('base64url')}`;
const now = new Date().toISOString();
const ins = await sb
  .from('students')
  .insert({
    teacher_id: teacherId,
    code,
    token_hash: createHash('sha256')
      .update(token + pepper)
      .digest('hex'),
    token_hint: token.slice(-4),
    token_rotated_at: now,
    password_hash: passwordHash,
    password_set_at: now,
  })
  .select('id, code')
  .single();
if (ins.error) throw ins.error;
await sb.from('events').insert({
  student_id: ins.data.id,
  cid: `admin-${randomUUID()}`,
  kind: 'admin_create',
  payload: { by: teacherId, via: 'cli' },
});
console.log(
  `Mã: ${ins.data.code}\nMật khẩu: ${password}\nLink vào thẳng: <domain>/s/${token}\n(Chỉ hiện lần này.)`,
);
