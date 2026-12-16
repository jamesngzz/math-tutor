# CLAUDE.md · Ôn luyện Toán 7 (bản production)

Đọc trước khi làm bất cứ việc gì: `docs/CONTEXT.md` (bối cảnh, vì sao), `docs/TECH_PLAN.md` (đặc tả), `docs/PROMPTS.md` (mốc đang làm). Bản Toán đang chạy để đối chiếu nằm ở `legacy/toan7/` (chỉ đọc, không sửa).

**Toán độc lập hoàn toàn với web Anh 6 (D-023, thay D-021):** repo riêng, project Supabase riêng, biến môi trường riêng. Không đọc, không sửa, không phụ thuộc gì vào repo hay database của Anh 6. Schema theo đúng TECH_PLAN §4, nằm trong `public` của project Toán.

**Database chỉ thao tác bằng Supabase CLI**, không dùng SQL Editor hay sửa tay trên dashboard: `supabase migration new` → viết SQL → `supabase db reset` (local) → `supabase test db` → `supabase db push` (production, sau khi `supabase link --project-ref <ref>`). Sinh kiểu bằng `supabase gen types typescript`.

## Nhiều lớp: Toán 7, Toán 9, Toán 6 (đọc trước khi làm lớp mới)
Repo này giờ chạy **ba web học sinh** chung một database, tách bằng **tiền tố mã em**:
- Toán 7 ở `/` (legacy, mã không tiền tố); Toán 9 ở `/toan9` (mã `T9-`, cookie `t9sid`, API `/api/t9/*`, code `toan9/web/src`); Toán 6 ở `/toan6` (mã `T6-`, cookie `t6sid`, API `/api/t6/*`, code `toan6/web/src`). Mã lớp này không vào được web lớp kia (`apps/web/lib/course.ts`).
- Bài chẩn đoán lớp 9 và lớp 6 lấy từ **ngân hàng câu soạn từ đề Hà Nội thật** (`toan*/bank/chandoan`), founder duyệt trên bảng duyệt (`node toan9/review/server.mjs`: lớp 9 ở `/`, lớp 6 ở `/t6/`). **Không sinh câu bằng thuật toán thay số** (founder chốt 14/12).
- Làm web cho lớp mới (ví dụ lớp 8): theo **`docs/PLAYBOOK-WEB-LOP-MOI.md`** — quy trình 9 giai đoạn, bản đồ dùng lại, 30 bài học, checklist. Quyết định founder đã chốt: `toan9/review/THIET-KE-LAI-CHAN-DOAN.md` (lớp 9), `toan6/review/QUYET-DINH.md` (lớp 6).
- Thêm lớp mới phải sửa cả view trang chị (`v_activity`, `v_answers` đếm theo tên sự kiện `t9_*`, `t6_*`…) bằng migration + pgTAP.

## Sản phẩm là gì
Web cho học sinh lớp 7 tự dò lỗ hổng kiến thức và tự luyện trước kỳ thi, kèm trò chơi "Đội hình trong mơ" (lượt quay → thẻ cầu thủ → đội 4-3-3; chỉ số đội ≥ 90 thì được chọn quà thật). Giáo viên (chị gia sư) xem dữ liệu từng em theo thời gian thực ở `/chi`.

## Luật sản phẩm, không được phá
1. **Parity trước, cải tiến sau.** Nội dung câu hỏi, cách chấm, mã lỗi, thứ tự bài kiểm tra, chữ trên giao diện phải giống `legacy/`. Muốn đổi thì ghi đề xuất vào PR và hỏi founder trước.
2. **D-001:** trong bài kiểm tra không thưởng theo số câu đúng, không xếp hạng, không báo đúng/sai (trừ những câu legacy có hiện lời giải). Thưởng chỉ theo số câu đã làm nghiêm túc (≥ 4 giây).
3. **A10:** một câu đo một thành phần; giao diện không gợi ý cấu trúc đáp án (ví dụ: không hiện 2 ô khi đáp án có 2 nghiệm); lựa chọn không chứa chữ nhắc bài.
4. **D-014:** sai lần đầu chỉ bảo "xem lại", không cho đáp án.
5. **D-017:** bài hình dẫn làm tuyến tính; hướng chứng minh chọn từ Hộp đồ nghề cố định 14 mục; tên góc, tên tam giác, cặp bằng nhau thì em gõ.
6. **Xưng hô:** giáo viên là "chị", học sinh là "em". Tiếng Việt có dấu đầy đủ.
7. **Dữ liệu trẻ em:** chỉ dùng mã (ví dụ T7-01), không thu tên thật, email hay số điện thoại của em. Không log token, không gửi câu trả lời của em lên Sentry.
8. **Hình ảnh:** không ảnh thật, không logo, không tên câu lạc bộ. Avatar cầu thủ là tranh minh hoạ, luôn ghi "tranh minh hoạ".
9. **Laptop là thiết bị chính**; dưới 980px xếp 1 cột.

## Luật kỹ thuật
- TypeScript `strict`, không `any` nếu không có comment giải thích. ESLint và Prettier phải xanh.
- `packages/engine` thuần TS, không dùng DOM, không `Math.random` (dùng `rng` có seed), không `Date.now()` bên trong logic chấm (truyền vào).
- **Máy chủ là nguồn sự thật** cho đúng/sai, mastery, lượt quay, quay thẻ, quà. Trình duyệt chỉ chấm tạm để phản hồi ngay.
- `SUPABASE_SERVICE_ROLE_KEY` chỉ dùng trong Route Handler và script. Không bao giờ import vào client component.
- Đổi database chỉ bằng file trong `supabase/migrations/`, kèm pgTAP test. Không sửa database bằng tay ở production.
- Mọi API: kiểm tra input bằng Zod, kiểm tra quyền, idempotent khi có thể (`cid`, `reason_key`), trả lỗi dạng `{ error: { code, message } }`.
- Mỗi thay đổi logic phải có test. Mỗi màn hình mới phải có Playwright test. Chạy `pnpm test` và `pnpm e2e` trước khi báo xong.
- Commit nhỏ, đặt tên theo Conventional Commits. Mỗi mốc là một PR, mô tả rõ: làm gì, test gì, còn gì chưa làm.
- Không tự ý thêm thư viện lớn. Thêm phụ thuộc mới thì ghi lý do trong `docs/ADR/`.

## Lệnh (Node 22, pnpm 10)
```
pnpm i            # cài đặt
pnpm db:start     # Supabase local, cổng 553xx (543xx là của Anh 6, đừng đụng)
pnpm dev          # chạy web (cần db:start), sinh lại trang legacy trước
pnpm test         # vitest toàn repo
pnpm e2e          # playwright (cần db:start + db:reset)
pnpm db:reset     # supabase db reset + seed
pnpm db:test      # pgTAP
pnpm typecheck && pnpm lint
```
Triển khai: `docs/DEPLOY.md`. Trạng thái hiện tại và vì sao giao diện học sinh vẫn là legacy: `docs/ADR/001-stack-and-p1a.md`, schema: `docs/ADR/003-schema.md`.

## Trang chị
Trang học sinh **không có nút hay link nào** dẫn tới khu "chị" (founder chốt 07/12). Trang chị chỉ ở URL `/chi`, đăng nhập Supabase Auth. Khu "Chị xem" của legacy bị gỡ lúc build (`scripts/build-legacy.mjs`).

## Khi không chắc
Dừng lại, ghi câu hỏi vào cuối PR hoặc hỏi founder. Đừng đoán nội dung sư phạm (câu hỏi, đáp án, mã lỗi, luật thưởng).
