# Web Toán 9 HK1

| Đường dẫn | Là gì |
|---|---|
| `/toan9` | Web ôn thi: đăng nhập bằng mã `T9-…`, bài chẩn đoán, tự luyện theo dạng, luyện đề kiểu Hà Nội |
| `/toan9/chan-doan` | Bài chẩn đoán chạy độc lập, không đăng nhập, lưu trong trình duyệt (để chị thử) |

**Tách khỏi Toán 7** (dùng chung database, chị chốt 11/12):
- Học sinh lớp 9 có mã bắt đầu bằng `T9-`. Chị tạo ở `/chi` như mọi mã khác. Link riêng `/s/<token>` của em lớp 9 mở `/toan9`.
- Phiên lớp 9 ở cookie riêng `t9sid`; trang chỉ gọi `/api/t9/*`; web Toán 7 không nhận mã `T9-` và ngược lại.
- Không có nút hay link nào giữa hai web. `scripts/build-toan9.mjs` làm build lỗi nếu trang lớp 9 có link về `/` hay gọi API ngoài `/api/t9/`.
- Sự kiện ghi vào bảng `events` với tên `t9_*`; trạng thái ở `student_state` (mỗi em một dòng), chống ghi lùi bằng `lib/t9-progress.ts`.

**Mã nguồn** (`node toan9/web/build.mjs` gộp thành `dist/*.html`):
- `src/diag.js` bài chẩn đoán; `src/skills.js` 24 dạng tự luyện; `src/engine.js` độ chắc và điểm dừng; `src/de9.js` đề luyện;
  `src/cards.js` thẻ lý thuyết; `src/main.js` web `/toan9`; `src/app.js` trang chẩn đoán độc lập.
- Test: `node --test toan9/web/test.mjs toan9/web/test-app.mjs` (chạy trong `pnpm test`), e2e `apps/web/e2e/toan9*.spec.ts`.

**Chưa làm (backlog, chị chốt 11/12):**
- Câu chứng minh hình (Câu IV) và Câu V: cần nghĩ cách làm như bài hình lớp 7 (Hộp đồ nghề, em gõ tên góc, tam giác). Hiện em làm vào vở.
- Trò chơi: để sau.
- Thẻ lý thuyết là bản nháp, chờ chị duyệt.
- Đề thật của trường: chép qua `toan9/bank` khi chị gửi.
