begin;
create extension if not exists pgtap with schema extensions;
select plan(7);

insert into auth.users (id, email) values ('00000000-0000-0000-0000-0000000000d1', 'd@test.local');
insert into public.teachers (id, email) values ('00000000-0000-0000-0000-0000000000d1', 'd@test.local');
insert into public.students (id, teacher_id, code, token_hash) values
  ('30000000-0000-0000-0000-0000000000d9', '00000000-0000-0000-0000-0000000000d1', 'T9-Q1', 'h9'),
  ('30000000-0000-0000-0000-0000000000d6', '00000000-0000-0000-0000-0000000000d1', 'T6-Q1', 'h6');

insert into public.events (student_id, cid, kind, ts_client, payload) values
  ('30000000-0000-0000-0000-0000000000d9', 'n1', 't9_log', '2026-12-16 03:00+00', '{"src":"prac","sk":"P5","q":"Câu 1","a":">","ok":true,"e":[],"ms":5000}'),
  ('30000000-0000-0000-0000-0000000000d9', 'n2', 't9_log', '2026-12-16 03:01+00', '{"src":"prac","sk":"P5","q":"Câu 2","a":"<","ok":false,"e":["DAU"],"ms":7000}'),
  ('30000000-0000-0000-0000-0000000000d9', 'n3', 't9_hb', '2026-12-16 03:01+00', '{}'),
  ('30000000-0000-0000-0000-0000000000d9', 'n4', 't9_hb', '2026-12-16 03:02+00', '{}'),
  ('30000000-0000-0000-0000-0000000000d6', 's1', 't6_log', '2026-12-16 04:00+00', '{"src":"diag","p":"kc","part":"C5","id":"C5-01","q":"Tìm x","a":"2; 3; 6; 9","ok":true,"e":[],"ms":49000}'),
  ('30000000-0000-0000-0000-0000000000d6', 's2', 't6_hb', '2026-12-16 04:00+00', '{}');

select is((select so_cau from public.v_activity where student_code = 'T9-Q1'), 2::bigint, 'lớp 9: đếm t9_log');
select is((select so_dung from public.v_activity where student_code = 'T9-Q1'), 1::bigint, 'lớp 9: đếm đúng');
select is((select phut from public.v_activity where student_code = 'T9-Q1'), 1::numeric, 'lớp 9: phút = số t9_hb × 30 giây');
select is((select lop from public.v_activity where student_code = 'T6-Q1'), 6, 'cột lop theo tiền tố mã');
select is((select count(*) from public.v_answers where student_code = 'T9-Q1'), 2::bigint, 'v_answers có câu lớp 9 từ events');
select is((select loi from public.v_answers where student_code = 'T9-Q1' and dung = false), array['DAU'], 'mã lỗi đọc từ payload');
select is((select cau || '|' || phan || '|' || che_do from public.v_answers where student_code = 'T6-Q1'), 'C5-01|C5|diag', 'lớp 6: câu, mảnh, chế độ');

select * from finish();
rollback;
