begin;
create extension if not exists pgtap with schema extensions;
select plan(21);

-- Hai giáo viên, mỗi người một em
insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-00000000000a', 'a@test.local'),
  ('00000000-0000-0000-0000-00000000000b', 'b@test.local');
insert into public.teachers (id, email) values
  ('00000000-0000-0000-0000-00000000000a', 'a@test.local'),
  ('00000000-0000-0000-0000-00000000000b', 'b@test.local');
insert into public.students (id, teacher_id, code, token_hash) values
  ('10000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-00000000000a', 'T7-01', 'hash-a'),
  ('10000000-0000-0000-0000-00000000000b', '00000000-0000-0000-0000-00000000000b', 'T7-02', 'hash-b');
insert into public.events (student_id, cid, kind, payload) values
  ('10000000-0000-0000-0000-00000000000a', 'c1', 'log', '{"ok":true,"ms":5000}'),
  ('10000000-0000-0000-0000-00000000000b', 'c1', 'log', '{"ok":false,"ms":3000}');
insert into public.spin_grants (student_id, n, reason) values
  ('10000000-0000-0000-0000-00000000000a', 5, 'test');
insert into public.attempts (student_id, cid, mode, part, item_key, correct) values
  ('10000000-0000-0000-0000-00000000000a', 'c1', 'diag', 'KC', 'RT_INT', true);

-- Ràng buộc
select throws_ok(
  $$insert into public.events (student_id, cid, kind, payload) values ('10000000-0000-0000-0000-00000000000a', 'c1', 'log', '{}')$$,
  '23505', null, 'trùng cid của cùng một em bị chặn');
select throws_ok(
  $$insert into public.students (teacher_id, code) values ('00000000-0000-0000-0000-00000000000a', 'Nguyễn Văn A')$$,
  '23514', null, 'mã em không được chứa tên thật có dấu/khoảng trắng');

select throws_ok(
  $$insert into public.students (teacher_id, code) values ('00000000-0000-0000-0000-00000000000b', 't7-01')$$,
  '23505', null, 'mã em là duy nhất toàn hệ thống (để đăng nhập bằng mã)');

-- anon: không đọc được gì
set local role anon;
select throws_ok($$select count(*) from public.students$$, '42501', null, 'anon không đọc students');
select throws_ok($$select count(*) from public.events$$, '42501', null, 'anon không đọc events');
select throws_ok($$select count(*) from public.v_answers$$, '42501', null, 'anon không đọc v_answers');
select throws_ok($$select public.rate_hit('x', 1, 60)$$, '42501', null, 'anon không gọi rate_hit');
select throws_ok($$select count(*) from public.spin_grants$$, '42501', null, 'anon không đọc spin_grants');
reset role;

-- giáo viên A
set local role authenticated;
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000000a","role":"authenticated"}';
select is((select count(*)::int from public.students), 1, 'A chỉ thấy 1 em của mình');
select is((select count(*)::int from public.events), 1, 'A chỉ thấy event của em mình');
select is((select count(*)::int from public.v_answers), 1, 'A thấy câu trả lời qua view');
select is((select count(*)::int from public.v_activity where so_cau = 1 and so_dung = 1), 1, 'v_activity tính đúng');
select throws_ok($$select token_hash from public.students$$, '42501', null, 'giáo viên không đọc được token_hash');
select throws_ok($$select password_hash from public.students$$, '42501', null, 'giáo viên không đọc được password_hash');
select throws_ok(
  $$insert into public.events (student_id, cid, kind, payload) values ('10000000-0000-0000-0000-00000000000a', 'c9', 'x', '{}')$$,
  '42501', null, 'giáo viên không ghi thẳng vào events');

-- giáo viên B
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000000b","role":"authenticated"}';
select is((select count(*)::int from public.attempts), 0, 'B không thấy attempt của em thuộc A');
select is((select count(*)::int from public.spin_grants), 0, 'B không thấy lượt thưởng của em thuộc A');
reset role;

-- lịch sử trạng thái: lần sửa đầu lưu bản cũ, lần sửa thứ hai trong 10 phút thì không
insert into public.student_state (student_id, state, rev) values ('10000000-0000-0000-0000-00000000000a', '{"v":1}', 1);
update public.student_state set state = '{"v":2}', rev = 2 where student_id = '10000000-0000-0000-0000-00000000000a';
update public.student_state set state = '{"v":3}', rev = 3 where student_id = '10000000-0000-0000-0000-00000000000a';
select is((select count(*)::int from public.student_state_history where student_id = '10000000-0000-0000-0000-00000000000a'), 1, 'lưu 1 bản lịch sử / 10 phút');
select is((select (state->>'v')::int from public.student_state_history where student_id = '10000000-0000-0000-0000-00000000000a'), 1, 'bản lịch sử là bản trước khi sửa');

-- rate_hit
select is(
  (select array_agg(public.rate_hit('t:k', 2, 60)) from generate_series(1, 3)),
  array[true, true, false], 'rate_hit chặn lần thứ 3 trong cùng cửa sổ');

-- xoá một em (phụ huynh yêu cầu): mọi dữ liệu liên quan đi theo
delete from public.students where id = '10000000-0000-0000-0000-00000000000a';
select is(
  (select (select count(*) from public.events where student_id = '10000000-0000-0000-0000-00000000000a')
        + (select count(*) from public.attempts where student_id = '10000000-0000-0000-0000-00000000000a')
        + (select count(*) from public.student_state where student_id = '10000000-0000-0000-0000-00000000000a')
        + (select count(*) from public.student_state_history where student_id = '10000000-0000-0000-0000-00000000000a')
        + (select count(*) from public.spin_grants where student_id = '10000000-0000-0000-0000-00000000000a'))::int,
  0, 'xoá em thì xoá hết sự kiện, câu trả lời, trạng thái, lịch sử, lượt thưởng');

select * from finish();
rollback;
