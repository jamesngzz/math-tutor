-- Trang chị (/chi) chưa thấy em lớp 9 (mã T9-) và lớp 6 (mã T6-) (16/12): web hai lớp này ghi sự kiện tên t9_* / t6_*
-- vào cùng bảng events, nhưng v_activity chỉ đếm 'log' / 'hb' của Toán 7 → "0 câu, 0 phút"; v_answers chỉ đọc bảng
-- attempts (chỉ Toán 7 ghi) → tab "Từng câu" và CSV trống. Không sửa / xoá dữ liệu: chỉ thay định nghĩa hai view.

-- 1. Hoạt động theo ngày: đếm cả t9_* và t6_*. Thêm cột lop (7, 9, 6) ở cuối.
create or replace view public.v_activity with (security_invoker = true) as
select
  s.code as student_code,
  e.student_id,
  date(coalesce(e.ts_client, e.ts_server) at time zone 'Asia/Ho_Chi_Minh') as ngay,
  count(*) filter (where e.kind in ('log', 't9_log', 't6_log')) as so_cau,
  count(*) filter (where e.kind in ('log', 't9_log', 't6_log') and (e.payload ->> 'ok')::boolean) as so_dung,
  case
    when count(*) filter (where e.kind in ('hb', 't9_hb', 't6_hb')) > 0
      then round(count(*) filter (where e.kind in ('hb', 't9_hb', 't6_hb')) * 30 / 60.0)
    when count(*) filter (where e.kind = 'log' and e.payload ? 'act') > 0
      then round(sum((e.payload ->> 'act')::numeric) filter (where e.kind = 'log' and e.payload ? 'act') / 60000)
    else null
  end as phut,
  count(*) filter (where e.kind in ('pause', 't9_pause', 't6_pause')) as lan_tam_dung,
  coalesce(sum((e.payload ->> 'n')::int) filter (where e.kind in ('award', 't6_award')), 0) as luot_quay_nhan,
  count(distinct e.client_sid) as so_lan_mo_web,
  max(coalesce(e.ts_client, e.ts_server)) as lan_cuoi,
  round(coalesce(sum((e.payload ->> 'act')::numeric) filter (where e.kind = 'log' and e.payload ? 'act'), 0) / 60000, 1) as phut_lam_cau,
  case when s.code ilike 'T9-%' then 9 when s.code ilike 'T6-%' then 6 else 7 end as lop
from public.events e
join public.students s on s.id = e.student_id
group by 1, 2, 3, s.code;

comment on column public.v_activity.lop is 'Lớp của em theo tiền tố mã: T9- lớp 9, T6- lớp 6, còn lại lớp 7';

-- 2. Từng câu: Toán 7 từ attempts (như cũ) + lớp 9 / lớp 6 từ sự kiện t9_log / t6_log (payload do web ghi).
create or replace view public.v_answers with (security_invoker = true) as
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
join public.students s on s.id = a.student_id
union all
select
  s.code,
  e.student_id,
  coalesce(e.ts_client, e.ts_server) at time zone 'Asia/Ho_Chi_Minh',
  coalesce(e.payload ->> 'src', case when e.payload ? 'p' then 'diag' end),
  coalesce(e.payload ->> 'part', e.payload ->> 'p', e.payload ->> 'sk'),
  coalesce(e.payload ->> 'id', e.payload ->> 'sk', e.payload ->> 'k'),
  left(e.payload ->> 'q', 500),
  left(case when jsonb_typeof(e.payload -> 'a') = 'string' then e.payload ->> 'a' else (e.payload -> 'a')::text end, 300),
  (e.payload ->> 'ok')::boolean,
  coalesce(
    (select array_agg(x) from jsonb_array_elements_text(case when jsonb_typeof(e.payload -> 'e') = 'array' then e.payload -> 'e' else '[]'::jsonb end) x),
    '{}'
  ),
  round((e.payload ->> 'ms')::numeric / 1000.0),
  null::smallint,
  e.payload ->> 'y',
  null::text,
  null::int,
  e.session_id
from public.events e
join public.students s on s.id = e.student_id
where e.kind in ('t9_log', 't6_log');

revoke all on public.v_activity from anon;
grant select on public.v_activity to authenticated;
revoke all on public.v_answers from anon;
grant select on public.v_answers to authenticated;
