# Đề cương 15 đề ôn HKI Toán 7 · ngân hàng câu hỏi (chị đã chốt các chỗ nghi ngờ ngày 10/12)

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
- **Cả 15 đề đã lên web** (chế độ "Làm đề", `apps/web/legacy-adapters/de.js` + `de-items.js`), kèm bộ "Câu nâng cao". Ý web chưa chấm được thì hiện dạng "làm vào vở" (em tự chấm theo lời giải).
- **Luyện theo dạng** (13/12, `apps/web/legacy-adapters/dang.js`): cùng các câu đó, gom thành 8 dạng (tính, tìm x, tìm x dạng khác, biểu đồ quạt, biểu đồ đoạn thẳng, toán thực tế, hình học, nâng cao). Câu đã làm ở "Làm đề" không hỏi lại.

## Chị đã chốt (10/12/2026)
Áp bằng `tools/quyet-dinh-2026-12-10.py`. Từ nay **file `.json` là bản gốc**: các script `gen_*` cũ chạy lại sẽ mất các sửa này.

| Ý | Quyết định |
| --- | --- |
| Đề 8 Bài 2b | Sửa vế phải thành **7/12** (đề gõ thừa dấu trừ) → x = −1/10 hoặc x = −31/10 |
| Đề 7 Bài 3 | **Bỏ** (đề không có câu hỏi) |
| Đề 8 Bài 3 | Sửa "điểm M" thành **"trung điểm M"**; ý d chấm "△ABC cân tại A" |
| Đề 9 Bài 5 | Giữ. Câu nâng cao: em tự nhân 50 000 000 với 1,015 tám lần, không dùng máy tính |
| Đề 10 Bài 5b | **Bỏ** (cần trực tâm, kiến thức học kỳ II) |
| Đề 11 Bài 3, Đề 15 Bài 3 | Chỉ chấm **2237** và **667**. Luật chung: bài thực tế hỏi "ít nhất" để đủ/hết thì **làm tròn lên** |
| Đề 4 Bài 3a | Đúng là **41%** gạo thơm, 16% gạo nếp |
| Đề 3 Bài 3a | Đồng ý đổi "vẽ biểu đồ" thành **chọn biểu đồ đúng** |
| Nhãn bài dẫn D2 | Sửa thành **"Đề 3 – Bài 4b"** trên web (`scripts/build-legacy.mjs`) |

### Câu nâng cao là chủ đề riêng
Bài cuối của mỗi đề (thường 0,5 điểm) là câu nâng cao, cần kỹ năng khác hẳn các câu còn lại. Các ý này có `nhom: "NANG_CAO"` (17 ý) và **không trộn vào luyện tập theo đề hay theo dạng**: web gom chúng vào một chủ đề "Nâng cao" riêng.

### Trường mới trong `.json`
- `nhom`: `"NANG_CAO"` hoặc `null`.
- `bo_khoi_web`: lý do bỏ (2 ý) hoặc `null`. Web bỏ qua các ý này.
- `chi_chot`: ghi chú quyết định của chị, hoặc `null`.

Sau khi chốt: 192 ý = 173 ý luyện theo đề + 17 ý nâng cao + 2 ý bỏ.

## Chạy lại script trên máy khác
Script được viết khi làm việc trên máy của Nam, có **đường dẫn cố định**: sửa các chỗ `/Users/admin/data teencare/...` (nơi ghi file ra) và `/tmp/de610s/` (thư mục làm việc của bộ Đề 6–10) cho đúng máy mới, rồi `python3 tools/gen_de01-05.py`, `python3 tools/de06-10/main.py`, `python3 tools/gen_de11-15.py`. Script dừng ngay nếu có đáp án nào kiểm sai.
