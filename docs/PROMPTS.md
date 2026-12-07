# Câu lệnh dán vào Claude Code, theo từng mốc

Cách dùng:
- Repo riêng của Toán, project Supabase riêng (D-023). Không liên quan tới repo/database của Anh 6, chạy song song được.
- Database chỉ thao tác bằng Supabase CLI (xem CLAUDE.md).
- Mỗi mốc mở một phiên mới và dán đúng câu lệnh của mốc. Xong mỗi mốc, Claude Code mở PR; chị xem ảnh màn hình và kết quả test rồi mới merge.

---

### Phiên 0 · Đọc và lập kế hoạch (không viết code)
```
Đọc CLAUDE.md, docs/CONTEXT.md, docs/TECH_PLAN.md, toàn bộ legacy/toan7/ (index.html là bản đang chạy, src/* là mã nguồn từng phần, supabase/schema.sql là schema Toán bản 2, tests/make-golden.mjs và tests/golden-legacy.json là dữ liệu đối chiếu).
Không viết code. Hãy:
1) Tóm tắt lại kiến trúc đích bằng lời của bạn, liệt kê chỗ nào trong TECH_PLAN bạn thấy mâu thuẫn hoặc thiếu.
2) Liệt kê toàn bộ hàm và dữ liệu trong legacy/toan7/src, xếp vào module đích của packages/engine và packages/content (bảng: nguồn → đích → ghi chú rủi ro).
3) Đề xuất thứ tự PR cho mốc M0 và M1.
4) Viết docs/ADR/003-schema.md: schema P1 trong project riêng (D-023), các chỗ §4.1 cần làm rõ, và cách nhập dữ liệu P0.5.
Ghi kết quả vào docs/ADR/000-inventory.md.
```

### M0 · Nền
```
Làm mốc M0 trong docs/TECH_PLAN.md §11.
- Dựng pnpm workspaces + Turborepo; thêm apps/web (Next.js 15, App Router, TS strict), packages/engine, packages/content, packages/schemas.
- ESLint, Prettier, Vitest, Playwright, Husky + lint-staged.
- supabase init; config cho local; script pnpm db:reset, db:test.
- Sentry cho Next.js (lọc PII).
- styles/tokens.css: chép màu, font, bo góc, bóng đổ từ CSS trong legacy/toan7/src/src.html (phần "giao diện mới: chủ đề sân bóng").
- GitHub Actions ci.yml: install, lint, typecheck, test, supabase start + db test, playwright (headless).
- docs/ADR/001-stack.md.
Xong khi CI xanh và Vercel preview hiện trang tạm.
```

### M1 · Engine (quan trọng nhất)
```
Làm mốc M1. Port toàn bộ logic từ legacy/toan7/src sang packages/engine và packages/content theo TECH_PLAN §3, giữ nguyên hành vi.
Bắt buộc:
- rng.ts có seed (mulberry32). Mọi chỗ Math.random trong legacy phải nhận rng.
- ItemRef như §3 để máy chủ dựng lại được câu.
- Toàn bộ test §9.1, gồm 25 ca judgeStep, 1.800 phương trình, 500 seed mỗi generator KC, giả lập lượt quay tới mục tiêu 90, bất biến D-001.
- Harness parity: dùng sẵn legacy/toan7/tests/make-golden.mjs (đã thay Math.random bằng mulberry32 có seed trước khi trang chạy, đọc logic qua window.__legacy). Mở rộng nó để ghi thêm đường giải tìm x, kết quả chấm các mẫu sai, summary; engine mới phải khớp từng phần tử. Thêm giả lập 2.000 phiên trả lời ngẫu nhiên có seed, so khớp chấm điểm từng bước.
Không sửa chữ của câu hỏi. Chỗ nào legacy có lỗi rõ ràng thì giữ nguyên hành vi, ghi vào docs/ADR/002-legacy-quirks.md để founder quyết.
```

### M2 · Database và API thu thập
```
Làm mốc M2 theo TECH_PLAN §4 và §5.1 (chưa làm phần game).
- Migrations: teachers, classes, students (token_hash + pepper), sessions, events, attempts, diag_runs, mastery, guide_runs, homework, flags, daily_activity, rate_buckets; RLS; is_teacher_of; view v_answers, v_activity, v_student_overview (security_invoker).
- pgTAP §9.2.
- /s/[token] → cookie phiên ký HS256; middleware chuyển /?t= sang /s/.
- /api/me, /api/events (idempotent theo cid), /api/attempts (chấm lại bằng engine, lưu client_correct, ghi grade_mismatch khi lệch, cập nhật mastery/diag_run/guide_run/homework/flags/daily_activity), /api/diag/start|pause|resume, /api/health.
- Zod trong packages/schemas, rate limit §5.3.
- seed.sql: 1 giáo viên test, lớp Toán 7, học sinh TEST (in link ra console).
Xong khi pgTAP xanh, test tích hợp API xanh (gửi trùng cid không ghi 2 lần; token sai bị 401; anon không đọc được bảng).
```

### M3 · Giao diện học sinh (parity)
```
Làm mốc M3. Dựng lại toàn bộ màn hình học sinh bằng React, giống legacy về chữ, bố cục, màu (1366×820 là màn chính, 390×844 là phụ).
Danh sách màn: chào, giới thiệu 4 trang, trang chính, bài kiểm tra (Keypad, tìm x từng bước, thứ tự phép tính, thống kê, hình câu lẻ, bài dẫn), bảng điện tử bên phải, tạm dừng, nhắc khi rời bài, kết quả, tự luyện (bảng bên phải), bài về nhà, gửi kết quả cho chị.
Trò chơi ở mốc này chỉ hiển thị từ /api/me (chưa quay thật).
Hàng chờ IndexedDB + sendBeacon, chấm tạm khi mất mạng, đồng bộ lại theo máy chủ.
Playwright: hành trình §9.3 (phần không có game), mất mạng, hai thiết bị, so sánh ảnh màn hình với legacy.
```

### M4 · Trò chơi phía máy chủ
```
Làm mốc M4: players (seed từ content), spin_ledger, spins, collection, lineup, gift_catalog, gift_wishes, gift_claims; API /api/game/*; luật thưởng §6.4 tính trong /api/attempts và các API liên quan, idempotent bằng reason_key; giới hạn 6 lượt/ngày tự luyện.
Giao diện: quay thẻ (3 thẻ, chọn hoặc bỏ qua), đội hình kéo thả + bấm chọn, ghế dự bị, danh sách quà + ô mong muốn, xin quà khi đội đủ 11 và chỉ số ≥ 90 (máy chủ kiểm tra).
Test: không thể tự cộng lượt từ trình duyệt; bất biến D-001; giả lập mục tiêu 90; E2E phần game.
```

### M5 · Trang chị
```
Làm mốc M5: /chi với Supabase Auth (email, mật khẩu).
Tổng quan học sinh (đang làm, lần cuối, hôm nay bao nhiêu câu/phút), Realtime dòng sự kiện và câu trả lời, chi tiết em (tiến độ bài kiểm tra, mảnh hổng, bài dẫn theo mức gợi ý, từng câu, theo ngày, cờ, trò chơi, mong muốn quà), tạo/xoay/khoá học sinh (chỉ hiện token một lần), giao bài về nhà, thưởng lượt quay (bắt buộc ghi lý do), duyệt yêu cầu quà, tải CSV, nhập JSON cũ của P0.
Giữ nội dung tương đương legacy/toan7/src/chi.html và mục "Chị xem" trong legacy.
```

### M6 · Cứng hoá
```
Làm mốc M6: CSP và header bảo mật; noindex; backup.yml (pg_dump mã hoá age, giữ 30 bản); cảnh báo Sentry (lỗi API > 1%, grade_mismatch > 0,5%); k6 §9.4; scripts/delete-student.ts; docs/RUNBOOK.md (sự cố thường gặp, khôi phục backup, xoay khoá, thêm giáo viên, thêm học sinh).
```

### M7 · Chuyển hệ thống
```
Làm mốc M7 theo TECH_PLAN §8: scripts/migrate-p05.ts (có --dry-run và báo cáo đối chiếu), chạy trên bản sao dữ liệu P0.5 ở staging, kiểm tra link cũ /?t= vẫn vào đúng em, viết checklist ngày chuyển và kế hoạch quay lui vào docs/CUTOVER.md.
```
