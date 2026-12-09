-- Lưu lịch sử trạng thái của em (tối đa 1 bản / 10 phút / em) để khôi phục khi có sự cố đồng bộ.
-- Bài học 08/12: một máy cũ đã ghi đè trạng thái của KHOA; dữ liệu dựng lại được từ events nhưng mất công.
create table public.student_state_history (
  id bigint generated always as identity primary key,
  student_id uuid not null references public.students (id) on delete cascade,
  rev int not null,
  state jsonb not null,
  saved_at timestamptz not null default now(),
  reason text not null default 'auto'
);
create index student_state_history_student on public.student_state_history (student_id, saved_at desc);

alter table public.student_state_history enable row level security;
create policy state_history_own on public.student_state_history for select to authenticated using (public.is_teacher_of(student_id));
revoke all on public.student_state_history from anon, authenticated;
grant select on public.student_state_history to authenticated;

create function public.keep_state_history()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not exists (
    select 1 from public.student_state_history h
    where h.student_id = old.student_id and h.saved_at > now() - interval '10 minutes'
  ) then
    insert into public.student_state_history (student_id, rev, state) values (old.student_id, old.rev, old.state);
  end if;
  return new;
end $$;
revoke all on function public.keep_state_history() from public, anon, authenticated;

create trigger student_state_keep_history
before update on public.student_state
for each row execute function public.keep_state_history();
