begin;
create extension if not exists pgtap with schema extensions;
select plan(3);

insert into auth.users (id, email) values ('00000000-0000-0000-0000-0000000000c1', 'c@test.local');
insert into public.teachers (id, email) values ('00000000-0000-0000-0000-0000000000c1', 'c@test.local');
insert into public.students (id, teacher_id, code, token_hash) values
  ('20000000-0000-0000-0000-0000000000c1', '00000000-0000-0000-0000-0000000000c1', 'T7-91', 'h1');

-- Ngày 1: 3 log cộng dồn (ms 100 nghìn mỗi dòng → bản cũ ra 5 phút) + 4 hb = 2 phút tích cực
insert into public.events (student_id, cid, kind, ts_client, payload) values
  ('20000000-0000-0000-0000-0000000000c1', 'a1', 'log', '2026-12-10 03:00+00', '{"ok":true,"ms":100000}'),
  ('20000000-0000-0000-0000-0000000000c1', 'a2', 'log', '2026-12-10 03:01+00', '{"ok":true,"ms":100000}'),
  ('20000000-0000-0000-0000-0000000000c1', 'a3', 'log', '2026-12-10 03:02+00', '{"ok":true,"ms":100000}'),
  ('20000000-0000-0000-0000-0000000000c1', 'h1', 'hb',  '2026-12-10 03:00+00', '{}'),
  ('20000000-0000-0000-0000-0000000000c1', 'h2', 'hb',  '2026-12-10 03:01+00', '{}'),
  ('20000000-0000-0000-0000-0000000000c1', 'h3', 'hb',  '2026-12-10 03:02+00', '{}'),
  ('20000000-0000-0000-0000-0000000000c1', 'h4', 'hb',  '2026-12-10 03:03+00', '{}'),
-- Ngày 2: có act, không hb → phút = tổng act
  ('20000000-0000-0000-0000-0000000000c1', 'b1', 'log', '2026-12-11 03:00+00', '{"ok":true,"ms":900000,"act":60000}'),
  ('20000000-0000-0000-0000-0000000000c1', 'b2', 'log', '2026-12-11 03:05+00', '{"ok":true,"ms":900000,"act":120000}'),
-- Ngày 3: dữ liệu cũ, không hb, không act → không đo được
  ('20000000-0000-0000-0000-0000000000c1', 'c1', 'log', '2026-12-08 03:00+00', '{"ok":true,"ms":900000}');

select is((select phut from public.v_activity where student_code = 'T7-91' and ngay = '2026-12-10'), 2::numeric, 'phút = số hb × 30 giây, không cộng ms cộng dồn');
select is((select phut from public.v_activity where student_code = 'T7-91' and ngay = '2026-12-11'), 3::numeric, 'chưa có hb: phút = tổng act');
select is((select phut from public.v_activity where student_code = 'T7-91' and ngay = '2026-12-08'), null::numeric, 'không có hb, không có act: để trống, không đoán');

select * from finish();
rollback;
