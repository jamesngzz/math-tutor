-- Toán 7 · P1 · schema lõi (D-023: project riêng, chỉ CLI)
-- Học sinh không có vai trò database: mọi ghi/đọc của em đi qua API Next.js bằng service_role.
-- Giáo viên đăng nhập Supabase Auth, đọc qua RLS (teacher_id = auth.uid()).

create extension if not exists citext with schema extensions;

-- ===================== Người dùng =====================
create table public.teachers (
  id uuid primary key references auth.users (id) on delete cascade,
  email extensions.citext not null unique,
  name text,
  created_at timestamptz not null default now()
);

create table public.classes (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.teachers (id) on delete cascade,
  name text not null,
  subject text not null default 'toan',
  grade int,
  exam_date date,
  created_at timestamptz not null default now()
);

-- Chỉ mã, không tên thật (luật dữ liệu trẻ em). Token chỉ lưu dạng băm sha256(token + pepper).
create table public.students (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.teachers (id) on delete cascade,
  class_id uuid references public.classes (id) on delete set null,
  code text not null check (code ~ '^[A-Za-z0-9_-]{2,20}$'),
  token_hash text unique,
  token_hint text,
  token_rotated_at timestamptz,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (teacher_id, code)
);
create index students_teacher on public.students (teacher_id);

create table public.sessions (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students (id) on delete cascade,
  started_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  user_agent text,
  app_version text
);
create index sessions_student on public.sessions (student_id, started_at desc);

-- ===================== Dữ liệu thô: mọi hành động, chỉ thêm =====================
create table public.events (
  id bigint generated always as identity primary key,
  student_id uuid not null references public.students (id) on delete cascade,
  session_id uuid references public.sessions (id) on delete set null,
  cid text not null,
  client_sid text,
  kind text not null,
  ts_client timestamptz,
  ts_server timestamptz not null default now(),
  app_version text,
  payload jsonb not null,
  unique (student_id, cid)
);
create index events_student_ts on public.events (student_id, ts_server desc);
create index events_kind_ts on public.events (kind, ts_server desc);
create index events_ts on public.events (ts_server desc);

-- ===================== Câu trả lời đã chuẩn hoá =====================
-- Hiện tại chấm ở trình duyệt (graded_by='client', y hệt legacy). Khi engine TS có (M1),
-- máy chủ chấm lại và ghi graded_by='server'; lệch thì có event grade_mismatch.
create table public.attempts (
  id bigint generated always as identity primary key,
  student_id uuid not null references public.students (id) on delete cascade,
  session_id uuid references public.sessions (id) on delete set null,
  cid text not null,
  mode text,
  part text,
  item_key text,
  item_ref jsonb,
  step text,
  prompt_snapshot text,
  response_text text,
  correct boolean,
  first_try boolean,
  error_codes text[] not null default '{}',
  hint_level smallint,
  self_code text,
  active_ms int,
  tab_switches int,
  client_correct boolean,
  graded_by text not null default 'client' check (graded_by in ('client', 'server')),
  engine_version text,
  content_version text,
  ts_client timestamptz,
  created_at timestamptz not null default now(),
  unique (student_id, cid)
);
create index attempts_student_ts on public.attempts (student_id, coalesce(ts_client, created_at) desc);

-- ===================== Trạng thái gộp của em (đồng bộ nhiều máy) =====================
create table public.student_state (
  student_id uuid primary key references public.students (id) on delete cascade,
  state jsonb not null,
  rev int not null default 1,
  updated_at timestamptz not null default now()
);

-- ===================== Giới hạn tần suất =====================
create table public.rate_buckets (
  key text not null,
  window_start timestamptz not null,
  hits int not null default 0,
  primary key (key, window_start)
);

-- Trả true nếu còn trong giới hạn. Chỉ service_role gọi.
create function public.rate_hit(p_key text, p_limit int, p_window_s int)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  w timestamptz := to_timestamp(floor(extract(epoch from now()) / p_window_s) * p_window_s);
  n int;
begin
  insert into public.rate_buckets as b (key, window_start, hits) values (p_key, w, 1)
  on conflict (key, window_start) do update set hits = b.hits + 1
  returning hits into n;
  if random() < 0.01 then
    delete from public.rate_buckets where window_start < now() - interval '1 day';
  end if;
  return n <= p_limit;
end $$;

-- ===================== Quyền =====================
create function public.is_teacher_of(p_student uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.students s where s.id = p_student and s.teacher_id = auth.uid()
  );
$$;

alter table public.teachers enable row level security;
alter table public.classes enable row level security;
alter table public.students enable row level security;
alter table public.sessions enable row level security;
alter table public.events enable row level security;
alter table public.attempts enable row level security;
alter table public.student_state enable row level security;
alter table public.rate_buckets enable row level security;

create policy teachers_self on public.teachers for select to authenticated using (id = auth.uid());
create policy classes_own on public.classes for select to authenticated using (teacher_id = auth.uid());
create policy students_own on public.students for select to authenticated using (teacher_id = auth.uid());
create policy sessions_own on public.sessions for select to authenticated using (public.is_teacher_of(student_id));
create policy events_own on public.events for select to authenticated using (public.is_teacher_of(student_id));
create policy attempts_own on public.attempts for select to authenticated using (public.is_teacher_of(student_id));
create policy state_own on public.student_state for select to authenticated using (public.is_teacher_of(student_id));
-- rate_buckets: không có policy nào → chỉ service_role.

-- anon không có quyền gì trên dữ liệu; authenticated chỉ được đọc (RLS lọc).
revoke all on all tables in schema public from anon;
revoke all on all tables in schema public from authenticated;
grant select on public.teachers, public.classes, public.sessions,
  public.events, public.attempts, public.student_state to authenticated;
-- token_hash không bao giờ lộ ra trình duyệt, kể cả của giáo viên: chỉ cấp quyền theo cột.
grant select (id, teacher_id, class_id, code, token_hint, token_rotated_at, active, created_at)
  on public.students to authenticated;

revoke all on function public.rate_hit(text, int, int) from public, anon, authenticated;
grant execute on function public.rate_hit(text, int, int) to service_role;
revoke all on function public.is_teacher_of(uuid) from public, anon;
grant execute on function public.is_teacher_of(uuid) to authenticated, service_role;

-- ===================== View cho trang chị (giữ tên cột như legacy) =====================
create view public.v_answers with (security_invoker = true) as
select
  s.code as student_code,
  a.student_id,
  coalesce(a.ts_client, a.created_at) at time zone 'Asia/Ho_Chi_Minh' as luc,
  a.mode as che_do,
  a.part as phan,
  a.item_key as cau,
  a.prompt_snapshot as de,
  a.response_text as em_tra_loi,
  a.correct as dung,
  a.error_codes as loi,
  round(a.active_ms / 1000.0) as giay,
  a.hint_level as muc_goi_y,
  a.step as buoc,
  a.self_code as tu_danh_gia,
  a.tab_switches as so_lan_doi_tab,
  a.session_id
from public.attempts a
join public.students s on s.id = a.student_id;

create view public.v_activity with (security_invoker = true) as
select
  s.code as student_code,
  e.student_id,
  date(coalesce(e.ts_client, e.ts_server) at time zone 'Asia/Ho_Chi_Minh') as ngay,
  count(*) filter (where e.kind = 'log') as so_cau,
  count(*) filter (where e.kind = 'log' and (e.payload ->> 'ok')::boolean) as so_dung,
  round(coalesce(sum((e.payload ->> 'ms')::numeric) filter (where e.kind = 'log'), 0) / 60000) as phut,
  count(*) filter (where e.kind = 'pause') as lan_tam_dung,
  coalesce(sum((e.payload ->> 'n')::int) filter (where e.kind = 'award'), 0) as luot_quay_nhan,
  count(distinct e.client_sid) as so_lan_mo_web,
  max(coalesce(e.ts_client, e.ts_server)) as lan_cuoi
from public.events e
join public.students s on s.id = e.student_id
group by 1, 2, 3;

revoke all on public.v_answers, public.v_activity from anon;
grant select on public.v_answers, public.v_activity to authenticated;
