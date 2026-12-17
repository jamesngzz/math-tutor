begin;
create extension if not exists pgtap with schema extensions;
select plan(5);

insert into auth.users (id, email) values ('00000000-0000-0000-0000-0000000000e1', 'e@test.local');
insert into public.teachers (id, email) values ('00000000-0000-0000-0000-0000000000e1', 'e@test.local');
insert into public.students (id, teacher_id, code, token_hash) values
  ('30000000-0000-0000-0000-0000000000e8', '00000000-0000-0000-0000-0000000000e1', 'T8-Q1', 'h8');

insert into public.events (student_id, cid, kind, ts_client, payload) values
  ('30000000-0000-0000-0000-0000000000e8', 'u1', 't8_log', '2026-12-17 03:00+00', '{"src":"diag8","id":"D1-05","node":"D1","y":0,"a":"6x^3y","ok":true,"e":[],"ms":30000}'),
  ('30000000-0000-0000-0000-0000000000e8', 'u2', 't8_log', '2026-12-17 03:01+00', '{"src":"diag8","id":"H1-05","node":"H1","y":0,"a":"x^2+9","ok":false,"e":["THIEU_2AB"],"ms":40000}'),
  ('30000000-0000-0000-0000-0000000000e8', 'u3', 't8_hb', '2026-12-17 03:01+00', '{}'),
  ('30000000-0000-0000-0000-0000000000e8', 'u4', 't8_hb', '2026-12-17 03:02+00', '{}');

select is((select so_cau from public.v_activity where student_code = 'T8-Q1'), 2::bigint, 'lớp 8: đếm t8_log');
select is((select lop from public.v_activity where student_code = 'T8-Q1'), 8, 'lớp 8: cột lop = 8');
select is((select phut from public.v_activity where student_code = 'T8-Q1'), 1::numeric, 'lớp 8: phút = số t8_hb × 30 giây');
select is((select loi from public.v_answers where student_code = 'T8-Q1' and dung = false), array['THIEU_2AB'], 'lớp 8: v_answers đọc t8_log');
select is((select phan from public.v_answers where student_code = 'T8-Q1' and cau = 'D1-05'), 'D1', 'lớp 8: v_answers đọc node vào cột phan');

select * from finish();
rollback;
