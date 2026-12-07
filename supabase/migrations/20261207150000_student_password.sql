-- Em đăng nhập bằng mã + mật khẩu (founder 07/12: một em, không cần link).
-- Link riêng (/s/<token>) vẫn chạy làm đường dự phòng.

alter table public.students
  add column password_hash text,
  add column password_set_at timestamptz;

-- Đăng nhập bằng mã nên mã phải duy nhất trên toàn hệ thống (không phân biệt hoa thường).
create unique index students_code_global_uq on public.students (lower(code));

-- password_hash không nằm trong danh sách cột cấp cho authenticated (grant theo cột ở migration đầu),
-- nên trình duyệt của chị cũng không đọc được. Cấp lại rõ ràng để chắc chắn.
revoke all on public.students from anon;
