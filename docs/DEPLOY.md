# Triển khai và vận hành (chỉ CLI)

## Một lần
```
supabase login                 # đã làm
vercel login
```
Bí mật nằm ở file không commit:
- `.env.local` (gốc): `SUPABASE_PROJECT_REF`, `SUPABASE_DB_PASSWORD`.
- `apps/web/.env.local`: local (khoá của `supabase start`).
- `.env.production.vercel` (gốc repo, **không** để trong `apps/web`: Next.js sẽ tự nạp `.env.production.local` khi `next start` ở máy và nối nhầm vào database thật): production (lấy bằng `supabase projects api-keys --reveal`). **`TOKEN_PEPPER` không được đổi** sau khi đã gửi link cho em.

## Database
```
pnpm db:start                  # Supabase local (Docker, cổng 553xx)
supabase migration new <tên>   # viết SQL
pnpm db:reset && pnpm db:test  # áp migration + seed giả, chạy pgTAP
set -a; . ./.env.local; set +a; SUPABASE_YES=1 supabase db push --linked   # lên production
```

## Web
```
bash scripts/deploy-vercel.sh  # link project, Root Directory = apps/web, đẩy env, deploy --prod
```

## Giáo viên và học sinh
```
node --env-file=.env.production.vercel scripts/create-teacher.mjs <email>   # in mật khẩu một lần
```
Chị đăng nhập `<domain>/chi` → "Thêm học sinh" (mã T7-01, không tên thật) → copy link hiện ngay lúc đó → gửi Zalo. Mất link: "Tạo link mới" (link cũ và phiên cũ hết hiệu lực). Lộ link: "Khoá em này".
Trang học sinh **không có lối vào** trang chị; trang chị chỉ ở URL `/chi`.

## Kiểm tra sau deploy
1. `curl <domain>/api/health` → `{"ok":true,...}`
2. Tạo học sinh `TEST`, mở link trong cửa sổ ẩn danh, làm 3 câu; chấm cạnh tên chuyển xanh.
3. Trang chị: "Đang diễn ra" hiện "mở web", "trả lời"; tab "Từng câu" có 3 dòng.
4. Xong thì "Khoá em này" cho `TEST`.

## Sao lưu
Gói Free không có backup tự động. Tối thiểu mỗi tuần:
```
set -a; . ./.env.local; set +a; supabase db dump --linked --data-only -f backups/$(date +%F).sql
```
(`backups/` không commit.) Lên Pro (25 USD/tháng) để có backup hằng ngày.
