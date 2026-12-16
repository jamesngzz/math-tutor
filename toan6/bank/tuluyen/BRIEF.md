# Ngân hàng tự luyện theo dạng · Toán 6 HK1 · hướng dẫn chung cho người soạn

Soạn 16/12/2026. Founder chốt: **có tự luyện theo dạng**, để em luyện đúng những dạng em sai trong bài chẩn đoán (và đề luyện). Đi theo cấu trúc **mảnh → dạng chuẩn → câu đề thật khớp dạng** (`toan6/research/dang.json`, `DANG.md`). KHÔNG sinh câu bằng thuật toán thay số. Lớp 6 founder giao tech team tự kiểm (không duyệt từng câu) → tự kiểm kỹ.

## Đọc trước
- `toan6/research/DANG.md` + `dang.json`: dạng chuẩn (`ma`, `manh`, `nhan_dien`, `bien_the`, `loi_hay_gap`, `ky_thuat`), `khop` = các câu đề thật của từng dạng (chỉ số đề `de_idx` trong `toan6/research/de.json` + `vi_tri`).
- `toan6/bank/chandoan/BRIEF.md` (định dạng JSON, kiểu ý, kiểu hỏng của máy), mẫu `toan6/bank/chandoan/*.json`, `toan6/bank/de/BRIEF.md` (kỹ thuật K1–K8).
- `toan6/review/QUYET-DINH.md` (mọi quyết định founder: không máy tính, chỉ gõ số/biểu thức số, chữ thì chọn, không vượt lớp 6, hình không đè chữ, không xưng hô…), `toan6/review/TU-KIEM-2026-12-16.md` (lỗi đã gặp ở vòng tự kiểm — đừng lặp).
- `toan9/web/src/engine.js` đầu file (độ chắc BKT, câu dễ nhầm, điểm dừng) và `toan9/web/src/steps9.js` đầu file (dẫn từng bước khi sai hai lần).

## Mỗi dạng cần gì
- **5 câu** khác nhau thật (khác biến thể trong `bien_the`, khác bẫy — không chỉ khác số), mỗi câu từ **một câu đề thật** trong `khop` của dạng đó (nguyên văn + URL lấy từ `de.json`). Dạng có ít câu gốc: được phát triển từ câu gốc gần nhất (`quan_he: phat-trien`, ghi lý do).
- **Ít nhất 2 câu "dễ nhầm"** (`de_nham: true`): câu mà làm theo quy tắc sai hay gặp (`loi_hay_gap`) sẽ ra một đáp án sai cụ thể — engine cần câu dễ nhầm để xác nhận em đã thạo.
- **Không trùng số liệu** với bài chẩn đoán (`toan6/bank/chandoan`) và đề luyện (`toan6/bank/de`) — em đã gặp các câu đó.
- Mỗi câu một ý chính (tự luyện là luyện một dạng): câu nhiều bước thì ý hỏi là kết quả cuối, các bước đặt ở `buoc`.

## Định dạng: `toan6/bank/tuluyen/<nhom>.json`
```json
{ "nhom": "...", "cau": [ {
  "id": "TL-Z5-01", "dang": "Z5.bo-ngoac", "manh": "Z5",
  "nguon": { "de": "...", "nam_hoc": "...", "cau": "...", "url": "...", "nguyen_van": "...", "do_tin_cay": "..." },
  "quan_he": "giu-nguyen | doi-so | phat-trien", "da_doi": "...", "ban_giay": "...", "tren_may": "...",
  "de_bai": "...", "hinh": null,
  "y": [ { "hoi": "...", "kieu": "ans|choice|multi|two|order|pick", "dap_an": ..., "chap_nhan": [...], "phuong_an": [...],
           "dap_an_sai": [ { "dap_an": ..., "ma": "...", "lo_hong": "..." } ], "loi_giai": ["..."], "manh": "Z5" } ],
  "de_nham": true,
  "buoc": [ { "hoi": "Bước 1 …", "kieu": "ans", "dap_an": "...", "chap_nhan": [...], "goi_y": "câu nhắc hướng làm, KHÔNG chứa kết quả" } ],
  "kieu_hong": ["..."], "phut": 1.5, "kiem_tra": "..."
} ] }
```
- `buoc`: 2–4 bước nhỏ, bước cuối là chính câu hỏi; mỗi bước một thao tác của dạng (theo `ky_thuat`); `goi_y` là lời chị nhắc khi em sai bước đó lần 1 (D-014: không cho đáp án). Bước không lộ đáp án của bước sau (ý hiện lần lượt).
- Kiểu ý, cách gõ, hình: như bài chẩn đoán lớp 6. Lời nhắc cách gõ KHÔNG viết riêng trong câu (A10).

## Kiểm tra trước khi nộp
- Tự giải lại mọi ý và mọi bước bằng script trong `/tmp/tl6-<nhom>/`; mỗi đáp án sai đúng là kết quả của lỗ hổng ghi kèm; đáp án sai không trùng đúng, không trùng nhau; câu dễ nhầm thì kiểm quy tắc sai ra đúng đáp án sai đã ghi.
- Chấm thử bằng máy chấm thật của web lớp 6: `node -e "import('/home/claude/math-tutor/toan6/web/src/bank6.js').then(m=>{const y=m.toY6({lab:'',ask:'',kind:'ans',ans:'…',acc:[],errs:[['…','MA','…']],skill:'Z5'});console.log(m.gradeY6(y,{raw:'…'}))})"` — đáp án và mọi `chap_nhan` ok; mỗi đáp án sai ra đúng `ma`.
- Thử đoán theo hình thức mọi ý chọn. JSON đọc được. **Ghi file dần sau mỗi dạng.** Không sửa file khác; không chạy git.
- Kèm `<nhom>.md`: bảng dạng → câu (nguồn, biến thể, dễ nhầm), vấn đề mở.
