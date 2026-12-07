# ADR-001 · Stack và bước P1a "deploy được trước" (07/12/2026)

## Bối cảnh
Founder cần frontend + backend + database chạy production để **thu dữ liệu ngay**, trước kỳ thi HK1. Kế hoạch gốc (TECH_PLAN §11) viết lại toàn bộ giao diện bằng React (M3) và port engine (M1) trước khi có backend dùng được: mất 15–20 phiên.

## Quyết định
Chia P1 thành hai bước:
- **P1a (xong):** backend + database chuẩn theo TECH_PLAN (migrations, RLS, pgTAP, API Zod, cookie phiên, token băm, rate limit, header bảo mật). Giao diện học sinh **là chính bản legacy đã duyệt**, Next.js phục vụ, chỉ thay `sync.js` bằng `apps/web/legacy-adapters/sync-p1.js` (gọi `/api/*` bằng cookie). Parity 100% vì cùng mã. Trang chị port từ `chi.html`, đọc dữ liệu qua API (RLS bằng JWT của chị).
- **P1b (tiếp):** M1 engine TS + harness golden → máy chủ chấm lại (`attempts.graded_by='server'`, event `grade_mismatch`) → M4 trò chơi phía máy chủ → M3 React từng màn.

## Stack
- Node 22 (Vitest 5 yêu cầu; Vercel mặc định), pnpm 10 workspaces. **Chưa dùng Turborepo**: 2 package, `pnpm -r` đủ; thêm khi build chậm.
- Next.js 15.5 (App Router, chỉ Route Handlers), `@supabase/supabase-js`, `jose` (ký cookie HS256, nhỏ, không phụ thuộc), `zod` 4.
- Supabase CLI 3.x (`supabase/config.jsonc`). Local chạy cổng **553xx** vì máy dev còn stack Supabase của Anh 6 ở 543xx.
- Chưa có Sentry: thêm ở M6 cùng bộ lọc PII.

## Hệ quả
- Chấm đúng/sai, lượt quay, quà hiện vẫn do trình duyệt quyết (như P0.5). Dữ liệu thô đầy đủ nên chấm lại được sau khi có engine.
- Trang học sinh cần CSP `'unsafe-inline'` (legacy dùng script/style inline). Bỏ được khi lên React.
