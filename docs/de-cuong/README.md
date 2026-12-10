# Đề cương 15 đề ôn HKI Toán 7 · ngân hàng câu hỏi (BẢN NHÁP, chờ chị duyệt)

## Có gì
| File | Nội dung |
| --- | --- |
| `source/15-de-on-hki-lop7.pdf` | Đề gốc (12 trang) |
| `de-01-05.md` / `.json` | Đề 1–5: 71 ý |
| `de-06-10.md` / `.json` | Đề 6–10: 65 ý |
| `de-11-15.md` / `.json` | Đề 11–15: 56 ý |
| `tools/` | Script đã sinh các file trên và **kiểm đáp án bằng Python** (`fractions.Fraction`, thay nghiệm ngược) |

Tổng **192 ý**. File `.md` để giáo viên đọc duyệt (đầu file có bảng tóm tắt, danh sách chỗ chưa chắc, danh sách dạng web mới cần làm). File `.json` để đưa vào web.

## Khuôn mỗi ý (`.json`)
`{de, bai, y, diem, text, figure|null, type, answer, solution, steps, verified, existing|null, new_format_needed|null, doubts|null}`

`type`: `NUM` · `EXPR_STEPS` (biểu thức nhiều bước) · `EQ_STEPS` (tìm x từng bước: chọn thao tác + gõ kết quả) · `STAT_NUM` / `STAT_TABLE` / `STAT_MCQ` · `GEO_GUIDE` (bài hình dẫn từng bước: nho/loc/ten/nguoc/tamgiac/rap/tinh/xuoi) · `GEO_NUM` · `WORD_NUM` · `ADV`.

## Trạng thái đưa lên web
- **Đề 1: đã lên web** (chế độ "Làm đề"): `apps/web/legacy-adapters/de.js`. Bài 4 đang dùng 7 câu GB-* có sẵn; bản bài dẫn D1a/b/c trong `de-01-05.json` chưa dùng.
- Đề 2–15: chưa lên. Cần làm thêm các dạng web mới (xem cuối mỗi file `.md`): biểu đồ đoạn thẳng, thao tác tìm x mới (trị tuyệt đối, tích bằng 0, cùng cơ số, tỉ lệ thức, phá ngoặc…), ~40 bài dẫn hình mới, chuỗi ô số cho bài nâng cao.

## Chỗ chị cần chốt (tóm tắt, chi tiết trong từng file)
Đề 8 Bài 2b (nghiệm vô tỉ, có thể đề gõ sai) · Đề 7 Bài 3 (đề không có câu hỏi) · Đề 8 Bài 3d (mâu thuẫn AB < AC) · Đề 9 Bài 5 (cần tính 1,015⁸, không được dùng máy tính?) · Đề 10 Bài 5b (cần trực tâm, kiến thức HK2) · Đề 11 Bài 3 (2237 hay 2236 bước) · Đề 15 Bài 3 (667 hay 680 viên gạch) · Đề 4 Bài 3 (đọc 41% gạo thơm) · nhãn D2 trong web ghi "Đề 2 – Bài 4b" nhưng thực ra là Đề 3 Bài 4b.

## Chạy lại script trên máy khác
Script được viết khi làm việc trên máy của Nam, có **đường dẫn cố định**: sửa các chỗ `/Users/admin/data teencare/...` (nơi ghi file ra) và `/tmp/de610s/` (thư mục làm việc của bộ Đề 6–10) cho đúng máy mới, rồi `python3 tools/gen_de01-05.py`, `python3 tools/de06-10/main.py`, `python3 tools/gen_de11-15.py`. Script dừng ngay nếu có đáp án nào kiểm sai.
