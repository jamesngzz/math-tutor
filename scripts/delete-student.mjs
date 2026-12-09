// Xoá TOÀN BỘ dữ liệu của một em (khi phụ huynh yêu cầu). Ghi biên bản, không giữ lại dữ liệu.
//   node --env-file=.env.production.vercel scripts/delete-student.mjs <MÃ>          # chỉ xem trước, KHÔNG xoá
//   node --env-file=.env.production.vercel scripts/delete-student.mjs <MÃ> --yes    # xoá thật (người vận hành tự chạy)
// Xoá dây chuyền: phiên, sự kiện, câu trả lời, trạng thái, lịch sử trạng thái, lượt thưởng (ON DELETE CASCADE).
// Lưu ý: các bản sao lưu đêm (~/Backups/math-tutor) vẫn còn dữ liệu cũ tối đa 30 ngày rồi tự hết.
import { appendFileSync, mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { createClient } from '@supabase/supabase-js';

const [codeArg, flag] = process.argv.slice(2);
if (!codeArg) {
  console.error('Dùng: node --env-file=.env.production.vercel scripts/delete-student.mjs <MÃ> [--yes]');
  process.exit(1);
}
const code = codeArg.toUpperCase();
const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false },
});
const { data: st, error } = await sb
  .from('students')
  .select('id, code, created_at')
  .eq('code', code)
  .maybeSingle();
if (error) throw error;
if (!st) {
  console.error(`Không có học sinh mã ${code}`);
  process.exit(1);
}
const tables = ['sessions', 'events', 'attempts', 'student_state', 'student_state_history', 'spin_grants'];
const count = async (t) =>
  (await sb.from(t).select('*', { count: 'exact', head: true }).eq('student_id', st.id)).count ?? 0;
const countAll = async () =>
  Object.fromEntries(await Promise.all(tables.map(async (t) => [t, await count(t)])));

const before = await countAll();
console.log(`Học sinh ${code} (tạo ${st.created_at.slice(0, 10)}):`, before);
if (flag !== '--yes') {
  console.log('Chưa xoá gì. Muốn xoá thật thì chạy lại với --yes.');
  process.exit(0);
}
const del = await sb.from('students').delete().eq('id', st.id);
if (del.error) throw del.error;
const after = await countAll();
const dir = join(homedir(), 'Backups', 'math-tutor');
mkdirSync(dir, { recursive: true, mode: 0o700 });
appendFileSync(
  join(dir, 'deletions.log'),
  `${new Date().toISOString()} xoá ${code} · trước ${JSON.stringify(before)} · sau ${JSON.stringify(after)}\n`,
  { mode: 0o600 },
);
console.log(`Đã xoá ${code}. Còn lại:`, after, '· biên bản: ~/Backups/math-tutor/deletions.log');
