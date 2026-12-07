# ADR-003 · Schema P1 (D-023: project Supabase riêng) (07/12/2026)

Migration: `supabase/migrations/20261207120000_core.sql`. Test: `supabase/tests/database/core.test.sql` (14 ca).

## Có ngay (P1a)
| Bảng | Ghi gì | Ai ghi |
| --- | --- | --- |
| `teachers` | id = `auth.users.id`, email | `scripts/create-teacher.mjs` |
| `classes` | lớp của giáo viên | script / sau này trang chị |
| `students` | **chỉ mã** (CHECK `^[A-Za-z0-9_-]{2,20}$`), `token_hash` = sha256(token + TOKEN_PEPPER), `token_hint` 4 ký tự | API `/api/chi/students*` |
| `sessions` | mỗi lần mở link riêng; tạo link mới thì xoá hết → phiên cũ bị đăng xuất | `/s/[token]` |
| `events` | mọi hành động thô, `unique(student_id, cid)`, `ts_client` + `ts_server` | `/api/events` |
| `attempts` | mỗi lần bấm Kiểm tra (từ event `log`), `graded_by='client'` | `/api/events` |
| `student_state` | trạng thái gộp (tiến độ, mastery, trò chơi), `rev` | `/api/state` |
| `rate_buckets` + `rate_hit()` | giới hạn tần suất (chọn bảng Postgres, không Upstash) | API |

View `v_answers`, `v_activity` (giữ tên cột tiếng Việt như legacy), `security_invoker`.

## Quyền
RLS bật mọi bảng. `anon`: không có quyền gì. `authenticated`: chỉ SELECT, lọc `teacher_id = auth.uid()` / `is_teacher_of()`; `token_hash` bị loại bằng grant theo cột. Ghi: chỉ service_role trong Route Handler.

## Để sau (thêm bằng migration mới khi có engine / game phía máy chủ)
`diag_runs`, `mastery`, `guide_runs`, `homework`, `flags`, `players`, `spin_ledger`, `spins`, `collection`, `lineup`, `gift_*`, `daily_activity`. Không tạo bảng rỗng trước khi có code ghi vào. Hiện các dữ liệu này nằm trong `student_state.state` và `events`.

## Lưu ý khi viết migration mới
Supabase tự cấp quyền bảng mới trong `public` cho anon/authenticated: mỗi migration phải `enable row level security` và `revoke ... from anon` như migration đầu.
