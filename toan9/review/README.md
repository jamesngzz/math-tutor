# Bảng duyệt bài chẩn đoán Toán 9 (chạy trên máy)

```
pnpm review:t9          # hoặc: node toan9/review/server.mjs
```
Mở http://127.0.0.1:4719 (chỉ máy này truy cập được).

- **Câu hiện ra là câu thật:** trang gọi đúng các bộ sinh câu của web (`toan9/generators`, `toan9/web/src`). Mỗi vị trí trong bài có nhiều biến thể vì mỗi em nhận số khác nhau. Có 30 vị trí: 15 câu kiến thức, 5 bài kiểu đề, 10 kiểu bài tìm lỗi trình bày.
- **Mỗi biến thể hiện:**
  - đề và hình;
  - đáp án, kèm cách em nhập (gõ hay bấm nút);
  - gợi ý và lời giải;
  - các đáp án sai mà máy nhận ra, kèm mã lỗi và lời nhắc em sẽ thấy;
  - **vấn đề máy tự dò** (xem danh sách bên dưới).
- **Sửa chữ:** bấm "✎ Sửa chữ" (phím `e`) rồi gõ thẳng vào đề, ý hỏi, lời giải, lời nhắc hoặc dòng lời giải. Chỉ cần sửa ở **một** biến thể, phần sửa sẽ được áp vào bộ sinh câu cho mọi biến thể. Mỗi chỗ sửa hiện ngay phần khác biệt từng chữ (đỏ là bỏ, xanh là thêm) và có nút hoàn tác.
- **Comment và trạng thái:**
  - comment viết cho cả vị trí (phím `c`);
  - trạng thái: `1` ổn · `2` cần sửa · `3` bỏ câu · `0` chưa xem;
  - chuyển câu: `j` / `k`.
- **Lưu:** tự lưu vào `toan9/review/data/comments.json` (không commit). Mỗi lần lưu giữ lại bản cũ trong `data/history/`. Nút "Tóm tắt chỉnh sửa" xuất toàn bộ ra markdown.

## Máy tự dò những gì
- Gõ đúng đáp án như hiện ra (cả dấu − lẫn -) mà máy không đọc được hoặc chấm sai.
- Đáp án sai trùng đáp án đúng, hoặc trùng nhau, nên một mã lỗi không bao giờ được ghi.
- Đáp án sai không có lời nhắc cho em.
- Câu "rút gọn" (Câu 1b): gõ đúng biểu thức mà bị chấm sai.
- Câu làm tròn: đáp án sai làm tròn ra trùng đáp án đúng.
- Bài tìm lỗi trình bày:
  - bài bị trừ điểm nhưng không có chỗ đúng để bấm, hoặc loại lỗi không có trong danh sách;
  - bài "đủ điểm" mà lại bị đánh dấu trừ điểm.
- Chữ lạ do lỗi sinh câu (`undefined`, `NaN`…), phân số chưa tối giản.
- Đáp án dài, khó gõ; thiếu lời giải.
- Ít biến thể: sinh 12 lần mà chỉ ra từ 3 đề khác nhau trở xuống, nên em làm lại dễ gặp lại câu cũ.
