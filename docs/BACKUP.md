# Sao lưu và khôi phục database

## Tự động
- Máy của Nam chạy `scripts/backup-db.sh` lúc **23:30 mỗi đêm** (launchd `vn.hoctoansieuvui.backup`). Máy ngủ lúc đó thì macOS chạy bù khi thức dậy.
- File: `~/Backups/math-tutor/math-tutor_YYYY-MM-DD_HHMMSS.tar` (quyền 600, **ngoài repo**: có dữ liệu học sinh). Giữ 30 bản mới nhất. Nhật ký: `~/Backups/math-tutor/backup.log`.
- Mỗi gói có 2 file: `public.dump` (toàn bộ bảng của web: cấu trúc + dữ liệu) và `auth.dump` (tài khoản giáo viên).
- Ngoài ra trong DB có bảng `student_state_history` (trigger tự lưu trạng thái cũ của từng em, ≤ 1 bản / 10 phút) để khôi phục một em mà không cần gói sao lưu.

Chạy tay: `bash scripts/backup-db.sh`. Kiểm tra lịch: `launchctl print gui/$(id -u)/vn.hoctoansieuvui.backup | grep -E "state|last exit"`.

Cài lại lịch trên máy khác: tạo `~/Library/LaunchAgents/vn.hoctoansieuvui.backup.plist` (ProgramArguments = `/bin/bash <repo>/scripts/backup-db.sh`, StartCalendarInterval 23:30, PATH có `/opt/homebrew/bin`), rồi `launchctl bootstrap gui/$(id -u) <plist>`. Cần Postgres client 17 (`brew install postgresql@17`).

## Khôi phục
**Xem thử / lấy lại một phần dữ liệu** (an toàn, không đụng production):
```
tar -xf ~/Backups/math-tutor/math-tutor_<ngày>.tar -C /tmp/khoiphuc
pnpm db:start   # Supabase local
PGPASSWORD=postgres /opt/homebrew/opt/postgresql@17/bin/pg_restore -h 127.0.0.1 -p 55322 -U postgres \
  -d postgres --data-only --no-owner --disable-triggers /tmp/khoiphuc/public.dump
```
(trước đó `supabase db reset` để có đúng cấu trúc; rồi truy vấn bảng cần lấy).

**Khôi phục cả production** (chỉ khi mất dữ liệu thật; báo Nam trước):
1. `bash scripts/backup-db.sh` để giữ lại trạng thái hiện tại trước khi đè.
2. Xoá dữ liệu các bảng public trên production (giữ cấu trúc), rồi `pg_restore --data-only --disable-triggers` file `public.dump` vào production qua pooler (chuỗi kết nối trong `scripts/backup-db.sh`).
3. Nếu mất cả tài khoản giáo viên: `pg_restore --data-only auth.dump`.
4. Kiểm tra `/api/health`, đăng nhập `/chi`, xem số sự kiện khớp với `backup.log`.

Đã thử khôi phục bản 09/12/2026 vào database trống: đủ 872 sự kiện, 160 câu trả lời, 2 em, trạng thái KHOA (9 lượt quay, đã xong bài kiểm tra).
