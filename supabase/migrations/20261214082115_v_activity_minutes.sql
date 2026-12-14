-- v_activity.phut sai (T-025, 13/12): cộng ms của mọi sự kiện log, mà ms legacy cộng dồn theo câu (các bước của
-- một câu tìm x, các lần thử lại một bước bài dẫn) và tính cả lúc ngồi im → 232–239 phút/ngày, không khớp thực tế.
-- Từ nay:
--   phut          = phút học tích cực = số tín hiệu hb × 30 giây (có từ 09/12). Ngày chưa có hb: cộng act
--                   (thời gian làm câu thật, có từ 14/12); không có cả hai thì để trống (không đo được), không đoán.
--   phut_lam_cau  = tổng act / 60 (thời gian làm câu thật sự, đã bỏ lúc ẩn tab và ngồi im > 20 giây). Cột mới, ở cuối.
create or replace view public.v_activity with (security_invoker = true) as
select
  s.code as student_code,
  e.student_id,
  date(coalesce(e.ts_client, e.ts_server) at time zone 'Asia/Ho_Chi_Minh') as ngay,
  count(*) filter (where e.kind = 'log') as so_cau,
  count(*) filter (where e.kind = 'log' and (e.payload ->> 'ok')::boolean) as so_dung,
  case
    when count(*) filter (where e.kind = 'hb') > 0 then round(count(*) filter (where e.kind = 'hb') * 30 / 60.0)
    when count(*) filter (where e.kind = 'log' and e.payload ? 'act') > 0
      then round(sum((e.payload ->> 'act')::numeric) filter (where e.kind = 'log' and e.payload ? 'act') / 60000)
    else null
  end as phut,
  count(*) filter (where e.kind = 'pause') as lan_tam_dung,
  coalesce(sum((e.payload ->> 'n')::int) filter (where e.kind = 'award'), 0) as luot_quay_nhan,
  count(distinct e.client_sid) as so_lan_mo_web,
  max(coalesce(e.ts_client, e.ts_server)) as lan_cuoi,
  round(coalesce(sum((e.payload ->> 'act')::numeric) filter (where e.kind = 'log' and e.payload ? 'act'), 0) / 60000, 1) as phut_lam_cau
from public.events e
join public.students s on s.id = e.student_id
group by 1, 2, 3;

comment on column public.v_activity.phut is 'Phút học tích cực: số hb × 30 giây; ngày chưa có hb thì tổng act; trống = không đo được';
comment on column public.v_activity.phut_lam_cau is 'Tổng thời gian làm câu thật sự (act), phút';

revoke all on public.v_activity from anon;
grant select on public.v_activity to authenticated;
