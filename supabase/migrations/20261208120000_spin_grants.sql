-- Chị thưởng lượt quay cho em (TECH_PLAN §5.2 POST /api/chi/spins).
-- Trò chơi hiện vẫn chạy trên trình duyệt em (legacy), nên máy chủ ghi "lệnh thưởng";
-- trang em kéo về, cộng bằng award() của legacy, rồi báo đã nhận (applied_at).
create table public.spin_grants (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students (id) on delete cascade,
  n int not null check (n between 1 and 100),
  reason text not null check (length(reason) between 1 and 120),
  granted_by uuid references public.teachers (id) on delete set null,
  created_at timestamptz not null default now(),
  applied_at timestamptz
);
create index spin_grants_pending on public.spin_grants (student_id) where applied_at is null;

alter table public.spin_grants enable row level security;
create policy spin_grants_own on public.spin_grants for select to authenticated using (public.is_teacher_of(student_id));
revoke all on public.spin_grants from anon, authenticated;
grant select on public.spin_grants to authenticated;
