-- Toán 7 · database trên Supabase (bản 2, 07/12/2026)
-- Chạy một lần: Supabase → SQL Editor → New query → dán toàn bộ → Run. Chạy lại nhiều lần cũng không sao.
-- Bảo mật:
--   * Trình duyệt của em chỉ gọi được 3 hàm, phải kèm mã bí mật (token) của em. Không đọc/ghi thẳng bảng.
--   * Chị (giáo viên) đăng nhập bằng email trong bảng teachers mới đọc được dữ liệu (trang chi.html).

create table if not exists students(
  code text primary key,                 -- mã em, ví dụ T7-01 (không dùng tên thật)
  token text unique not null,            -- mã bí mật trong link riêng của em
  class text,
  active boolean not null default true,
  created_at timestamptz default now()
);
create table if not exists events(
  id bigserial primary key,
  student_code text not null references students(code),
  cid text,                              -- mã sự kiện do máy em tạo: gửi lại nhiều lần cũng chỉ lưu 1 lần
  sid text,                              -- phiên mở web
  ts timestamptz not null,               -- lúc xảy ra trên máy em
  kind text not null,                    -- log (mỗi lần bấm Kiểm tra), open, vis, pause, resume, spin, pick, place, award, homework, ...
  payload jsonb not null,
  received_at timestamptz default now()
);
alter table events add column if not exists cid text;
alter table events add column if not exists sid text;
create unique index if not exists events_cid_uq on events(student_code, cid);
create index if not exists events_student_ts on events(student_code, ts);
create index if not exists events_received on events(received_at desc);
create table if not exists snapshots(
  student_code text primary key references students(code),
  state jsonb not null,
  updated_at timestamptz default now()
);
create table if not exists teachers(
  email text primary key,
  name text
);
alter table students enable row level security;
alter table events enable row level security;
alter table snapshots enable row level security;
alter table teachers enable row level security;

-- ===== hàm cho trình duyệt của em (khoá anon) =====
create or replace function log_events(p_token text, p_events jsonb) returns int
language plpgsql security definer set search_path = public as $$
declare c text; n int;
begin
  select code into c from students where token = p_token and active;
  if c is null then raise exception 'bad token'; end if;
  if jsonb_typeof(p_events) <> 'array' or jsonb_array_length(p_events) > 500 then raise exception 'bad batch'; end if;
  insert into events(student_code, cid, sid, ts, kind, payload)
  select c, e->>'cid', e->>'sid',
         to_timestamp(coalesce((e->>'t')::double precision, extract(epoch from now())*1000) / 1000),
         coalesce(e->>'k','log'), e
  from jsonb_array_elements(p_events) e
  on conflict (student_code, cid) do nothing;
  get diagnostics n = row_count;
  return n;
end $$;

create or replace function save_state(p_token text, p_state jsonb) returns void
language plpgsql security definer set search_path = public as $$
declare c text;
begin
  select code into c from students where token = p_token and active;
  if c is null then raise exception 'bad token'; end if;
  insert into snapshots(student_code, state, updated_at) values (c, p_state, now())
  on conflict (student_code) do update set state = excluded.state, updated_at = now();
end $$;

create or replace function load_state(p_token text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare c text; s jsonb;
begin
  select code into c from students where token = p_token and active;
  if c is null then raise exception 'bad token'; end if;
  select state into s from snapshots where student_code = c;
  return s;
end $$;

revoke all on function log_events(text, jsonb), save_state(text, jsonb), load_state(text) from public;
grant execute on function log_events(text, jsonb), save_state(text, jsonb), load_state(text) to anon, authenticated;

-- ===== quyền của chị (đăng nhập Supabase Auth, email nằm trong bảng teachers) =====
create or replace function is_teacher() returns boolean
language sql stable security definer set search_path = public as $$
  select exists(select 1 from teachers where lower(email) = lower(coalesce(auth.jwt()->>'email','')));
$$;
grant execute on function is_teacher() to authenticated;

drop policy if exists t_students on students;
drop policy if exists t_events on events;
drop policy if exists t_snapshots on snapshots;
drop policy if exists t_teachers on teachers;
create policy t_students on students for select to authenticated using (is_teacher());
create policy t_events on events for select to authenticated using (is_teacher());
create policy t_snapshots on snapshots for select to authenticated using (is_teacher());
create policy t_teachers on teachers for select to authenticated using (is_teacher());
grant select on students, events, snapshots, teachers to authenticated;

-- chị tạo học sinh mới ngay trên trang chi.html; trả về token để làm link
create or replace function create_student(p_code text, p_class text default null) returns text
language plpgsql security definer set search_path = public as $$
declare t text;
begin
  if not is_teacher() then raise exception 'not teacher'; end if;
  if p_code !~ '^[A-Za-z0-9_-]{2,20}$' then raise exception 'bad code'; end if;
  t := replace(gen_random_uuid()::text, '-', '');
  insert into students(code, token, class) values (p_code, t, p_class)
  on conflict (code) do update set active = true returning token into t;
  return t;
end $$;
revoke all on function create_student(text, text) from public;
grant execute on function create_student(text, text) to authenticated;

-- ===== bảng xem nhanh (theo quyền của người xem) =====
create or replace view v_answers with (security_invoker = true) as
select student_code, ts at time zone 'Asia/Ho_Chi_Minh' as luc,
  payload->>'m' as che_do, payload->>'d' as phan, payload->>'id' as cau,
  payload->>'q' as de, payload->>'a' as em_tra_loi, (payload->>'ok')::boolean as dung,
  payload->'e' as loi, round(((payload->>'ms')::numeric)/1000) as giay, payload->>'lv' as muc_goi_y, sid
from events where kind = 'log';

create or replace view v_activity with (security_invoker = true) as
select student_code, date(ts at time zone 'Asia/Ho_Chi_Minh') as ngay,
  count(*) filter (where kind='log') as so_cau,
  count(*) filter (where kind='log' and (payload->>'ok')::boolean) as so_dung,
  round(coalesce(sum((payload->>'ms')::numeric) filter (where kind='log'),0)/60000) as phut,
  count(*) filter (where kind='pause') as lan_tam_dung,
  coalesce(sum((payload->>'n')::int) filter (where kind='award'),0) as luot_quay_nhan,
  count(distinct sid) as so_lan_mo_web,
  max(ts) as lan_cuoi
from events group by 1,2;
revoke all on v_answers, v_activity from anon;
grant select on v_answers, v_activity to authenticated;

-- ===== dữ liệu ban đầu: đổi email cho đúng email chị dùng để đăng nhập =====
insert into teachers(email, name) values ('EMAIL_CUA_CHI@example.com', 'Chị') on conflict do nothing;
insert into students(code, token, class) values ('T7-01', replace(gen_random_uuid()::text, '-', ''), 'Toan7')
on conflict (code) do nothing;
