# Ngân hàng câu chẩn đoán · nhóm kc_can (Phần 1: C1, C2D, C3, C8, C4)

Soạn 14/12/2026, **vòng 2** (sau kiểm tra chéo bằng agent giải mù). File máy đọc: `kc_can.json` (bản gốc). 35 câu: C1 7 · C2D 8 · C3 6 · C8 7 · C4 7. 27/35 câu có câu gốc đọc nguyên văn từ ảnh trang đề; 8 câu `nguon: null` (C2D-08, C3-03, C8-02, C8-03, C8-04, C4-02, C4-05, C4-06), chị đã chốt giữ, lý do ở trường `da_doi`.

## Vòng 2 đã sửa

1. **C3-05**: đổi 0,75√80 thành 0,25√80, đáp số m = 2 (trước là m = 0 trong khi đề nói "dạng m√5").
2. **C4 làm lại cho khác khuôn thật**: C4-01 mẫu hiệu hai căn (hỏi m) · C4-02 mẫu có hệ số 3√2 − √3 (x√2 + y√3) · C4-03 tử chứa căn √5/(√5 − 2) · C4-04 mẫu tổng có biến 3/(√x + 2), hỏi mẫu · C4-05 mẫu hiệu có hệ số 1/(2√x − 3), hỏi mẫu · C4-06 khử mẫu một căn có biến 6/√(2x), hỏi tử · C4-07 hai phân số (Ngọc Hà). Bỏ C4-03 cũ (√3 − √7, m = −3, dễ rối dạng), bỏ hai câu cùng khuôn "k/(√a ± √b), tìm m".
3. **C2D-01** viết lại bằng ngoặc vuông [(√x + 1)/(√x − 2)] : [(√x − 3)/(√x + 2)], chỉ một loại điều kiện chính: số chia khác 0. **C2D-02** còn đúng một loại: √x ở mẫu ((√x − 1)/√x → x > 0). Các câu C2D khác mỗi câu một loại chính (ghi trong `dang`).
4. **Máy tính cầm tay**: thay các câu bấm máy ra ngay bằng câu có biến/điều kiện dấu hoặc hỏi đại lượng máy không hiện (mẫu sau khi trục, hệ số khi kết quả có hai căn khác nhau). Mỗi câu có dòng "MÁY TÍNH: …" cuối `kieu_hong`. Số câu máy không giải hộ: C1 4/7 · C2D 8/8 · C3 3/6 · C8 4/7 · C4 4/7.
   - Vẫn bấm máy được: C1-01, C1-02, C1-05, C3-02, C3-03, C3-05, C8-01, C8-04, C8-06, C4-01, C4-03, C4-07.
   - Câu mới: C1-03 √(x − 4√x + 4) (0 ≤ x < 4), C1-04 √((4 − x)²) − 6 (x > 4), C3-01 √(12x) + 2√(27x) − 3√(48x), C3-06 √(50x³), C8-02 √(18x/50), C8-03 √(2x)·√(8x), C8-05 √(27x³)/√(3x), C4-02 … C4-06 như mục 2. Bỏ: √(7 − 4√3), √(6 − 2√5) − √5, 3√5 = √a, √(50/72), √(0,09·64), √(1 9/16).

## Nguồn đã đọc

Đọc ảnh trang đề (pdftoppm, không tin lớp chữ PDF vì mất dấu căn) của 18 file đề Hà Nội 2026–2027 trên thcs.toanmath.com. Các đề có câu dùng được:

- [THCS Giảng Võ, KSCL tháng 11/2026](https://thcs.toanmath.com/2026/11/de-khao-sat-toan-9-thang-11-nam-2026-truong-thcs-giang-vo-ha-noi.html): Đọc ảnh trang đề. Bài I.1 (C3), I.2 (C8, C4, C1), Bài II (ĐKXĐ cho sẵn).
- [TH&THCS Đông Ngạc, KS lần 2 (28/11/2026)](https://thcs.toanmath.com/2026/11/de-khao-sat-toan-9-lan-2-nam-2026-2027-truong-ththcs-dong-ngac-ha-noi.html): Bài I.1b: (7√3 − 7)/(√3 − 1) − 2/(√2 − 1) + √((1 − √2)²); I.2b √(x² − 6x + 9).
- [THCS Thành Công, KS tháng 11](https://thcs.toanmath.com/2026/11/de-khao-sat-toan-9-thang-11-nam-2026-truong-thcs-thanh-cong-ha-noi.html): Bài 1.2: 1/(√2 − 1) + (2√2 + 2)/(√2 + 1) − √((1 − √2)²).
- [THCS Ngọc Hà, KS tháng 11](https://thcs.toanmath.com/2026/12/de-khao-sat-toan-9-thang-11-nam-2026-truong-thcs-ngoc-ha-ha-noi.html): Bài 1a (C3), 1b (C4 + C1 bình phương ẩn), Bài 2 ĐKXĐ cho sẵn x > 0, x ≠ 1, x ≠ 9.
- [TH&THCS Tây Hồ, KS tháng 11](https://thcs.toanmath.com/2026/11/de-khao-sat-toan-9-thang-11-nam-2026-truong-ththcs-tay-ho-ha-noi.html): Bài 1: √18 + √32 − √72; √((1 − √3)²) − √(7 − 4√3) − 2/(2 − √3).
- [THCS Ngô Sĩ Liên, KS 16/11/2026 (Đề 2)](https://thcs.toanmath.com/2026/11/de-khao-sat-toan-9-thang-11-nam-2026-truong-thcs-ngo-si-lien-ha-noi.html): Câu I.1b √(6 − 2√5) − √5; I.2 ĐKXĐ √(3x − 12), 1/√(7 − 2x) (đề duy nhất hỏi thẳng ĐKXĐ của căn).
- [Newton – Pascal, KSCL giữa HK1](https://thcs.toanmath.com/2026/10/de-giua-ki-1-toan-9-nam-2026-2027-he-thong-giao-duc-newton-pascal-ha-noi.html): Bài I a (chia cho √3), b (đưa ra ngoài), c (√(A²)); Bài II.2 hỏi thẳng ĐKXĐ có phép chia phân thức.
- [Newton – Pascal, đề HK1](https://thcs.toanmath.com/2026/11/de-hoc-ki-1-toan-9-nam-2026-2027-he-thong-giao-duc-newton-pascal-ha-noi.html): Câu I cho sẵn x ≥ 0, x ≠ 9; không có câu căn riêng.
- [THCS Quang Tân, KS tháng 11](https://thcs.toanmath.com/2026/12/de-khao-sat-toan-9-thang-11-nam-2026-truong-thcs-quang-tan-ha-noi.html): Bài I.1a √18 − 2√50 + 3√8; I.1b √(18(x − 2)²)/√2, (x < 2).
- [THCS Trưng Vương, KS tháng 12](https://thcs.toanmath.com/2026/12/de-khao-sat-toan-9-thang-12-nam-2026-truong-thcs-trung-vuong-ha-noi.html): Bài I.1 √32 + √8 + 3(√2 − 1)²; Bài II ĐKXĐ cho sẵn.
- [THCS Ngô Gia Tự, KS 28/11/2026](https://thcs.toanmath.com/2026/11/de-khao-sat-toan-9-thang-11-nam-2026-truong-thcs-ngo-gia-tu-ha-noi.html): Bài I.1 √45 − 3√20 + 5√15/√3; Bài II cho sẵn x > 0; x ≠ 16.
- [THCS Nguyễn Trường Tộ, KS 26/11/2026](https://thcs.toanmath.com/2026/11/de-khao-sat-toan-9-thang-11-nam-2026-truong-thcs-nguyen-truong-to-ha-noi.html): Bài II.1 mẫu x + 2√x, cho sẵn x > 0, x ≠ 4.
- [THCS Hoài Đức, KSCL lần 1](https://thcs.toanmath.com/2026/12/de-khao-sat-toan-9-lan-1-nam-2026-2027-truong-thcs-hoai-duc-ha-noi.html): Bài II.1a √20 + (1/3)√45 − 0,75√80; 1b có 3/(√5 − √2). Đề làm theo format thi vào 10 (có thống kê – xác suất), 90 phút.
- [THCS Yên Nghĩa, KS tháng 11](https://thcs.toanmath.com/2026/12/de-khao-sat-toan-9-thang-11-nam-2026-truong-thcs-yen-nghia-ha-noi.html): Đã xem: Bài II cho sẵn x > 0; x ≠ 9, không có câu căn riêng. Không dùng.
- [TH&THCS Đông Ngạc giữa HK1; THCS & THPT Lương Thế Vinh giữa HK1; Yên Thường; Trần Phú B](https://thcs.toanmath.com/2026/10/de-giua-ki-1-toan-9-nam-2026-2027-truong-th-thcs-dong-ngac-ha-noi.html): Đã xem trang đề: không có câu tính căn/ĐKXĐ/trục căn riêng (Trần Phú B chỉ có PT √(1 − 6x + 9x²) = 7, đã bỏ khỏi chẩn đoán). Không dùng.

## Dạng đề tìm thấy (đếm trên các đề đã xem)

| Mảnh | Dạng trong đề HN | Số đề |
|---|---|---|
| C1 | √((số)²), số trong ngoặc âm: √((√3 − 5)²), √((1 − √2)²), √((√3 − 4)²) | 5 (Giảng Võ, Đông Ngạc, Thành Công, Tây Hồ, Newton-Pascal GK) |
| C1 | Bình phương ẩn √(7 − 4√3), √(6 − 2√5) | 3 (Ngọc Hà, Tây Hồ, Ngô Sĩ Liên) |
| C1 | Có biến + điều kiện dấu: √(18(x − 2)²)/√2, (x < 2) | 1 (Quang Tân) |
| C1 | PT chứa căn √(x² − 6x + 9) = … (đã bỏ khỏi chẩn đoán, chỉ mượn biểu thức) | 4 (Đông Ngạc, Trưng Vương, Trần Phú B, Hoài Đức) |
| C2 | Hỏi thẳng ĐKXĐ | 2 (Newton-Pascal GK: có phép chia phân thức; Ngô Sĩ Liên: √(3x − 12), 1/√(7 − 2x)) |
| C2 | ĐKXĐ cho sẵn trong Câu I/II (x ≥ 0, x ≠ 9; x > 0, x ≠ 16; x > 0, x ≠ 1, x ≠ 9 …) | ~11 |
| C3 | Rút gọn tổng các căn đồng dạng (đưa thừa số ra ngoài) | 10 |
| C3 | Đưa thừa số vào trong | 0 |
| C8 | Thương hai căn √27/√3, 5√15/√3, (…) : √3, √(18(x − 2)²)/√2 | 4 |
| C8 | Căn của cả phân số, căn một tích | 0 |
| C4 | Trục căn mẫu hai số hạng trong ý rút gọn (2/(√3 + 1), 1/(2 − √3), 3/(√5 − √2) …) | 6 (Đông Ngạc, Giảng Võ, Ngọc Hà, Tây Hồ, Thành Công, Hoài Đức) |
| C4 | Khử mẫu một căn, mẫu p√a − √b | 0 |

## Kiểu hỏng chính từng vị trí và cách chặn

- **C1**: H2 đổi dấu máy móc → có cặp C1-01 (trong ngoặc âm) / C1-02 (trong ngoặc dương có dấu trừ). H3 bình phương ẩn → mã ABS chỉ gán khi em gõ đúng dạng đã nhận ra bình phương. Có biến: điều kiện x < 3, x < 0 ghi như đề Quang Tân.
- **C2D**: đề không nhắc điều kiện nào; em gõ đủ điều kiện. Đáp án sai bao phủ NOROOT (quên x ≥ 0), NODEN, NOSQ (x ≠ 5 thay vì 25), STRICT (√x ở mẫu hoặc ẩn trong x + 2√x, x − 2√x), NODIV (quên số chia ≠ 0), CHIA/CHIEU/K (bất phương trình, hệ số).
- **C3**: 6 câu khác cấu trúc: tổng hệ số nguyên, tổng hệ số phân số/thập phân, một số có nhiều ước chính phương (bẫy đưa ra chưa hết), có biến âm, đưa vào trong với thừa số âm (chọn một), đưa vào trong số dương.
- **C8**: thương hai căn (có hệ số), căn cả phân số phải rút gọn trước (comment của chị), hỗn số, tích số thập phân, tích thừa số âm, chia cả tổng cho √3, thương có biến (Quang Tân).
- **C4**: đúng cách hỏi chị viết, không xưng hô: "Trục căn thức ở mẫu của …. Sau khi rút gọn, kết quả có dạng m(√a + √b) hoặc m(√a − √b), trong đó a, b là hai số dưới dấu căn ở mẫu, a > b. Tìm m." Ghi cả hai dạng để không lộ biểu thức liên hợp; "a, b là số dưới căn ở mẫu, a > b" để m duy nhất. Câu có hệ số hoặc hai phân số dùng dạng x√2 + y√3 / x + y√3.

## Danh sách câu

| id | dạng | đề bài | đáp án | đáp án sai (mã) | nguồn | máy tính |
|---|---|---|---|---|---|---|
| C1-01 | can-binh-phuong-so-am | Tính giá trị của biểu thức √((√3 − 5)²). | 5 − √3 | √3 − 5 (ABS); 28 − 10√3 (SQ) | THCS Giảng Võ (Hà Nội) Bài I.2, phat-trien | bấm được |
| C1-02 | can-binh-phuong-so-duong-co-dau-tru | Tính giá trị của biểu thức √((2√3 − 3)²). | 2√3 − 3 | 3 − 2√3 (DOIDAU); 21 − 12√3 (SQ) | THCS Thành Công (Hà Nội) Bài 1.2, phat-trien | bấm được |
| C1-03 | binh-phuong-an-co-bien | Rút gọn biểu thức √(x − 4√x + 4) với 0 ≤ x < 4. | 2 − √x | √x − 2 (ABS); √x + 2 (HDT) | THCS Ngọc Hà (Hà Nội) Bài 1b, phat-trien | không giải hộ |
| C1-04 | binh-phuong-ro-co-bien-dang-duong | Rút gọn biểu thức √((4 − x)²) − 6 với x > 4. | x − 10 | -x - 2 (ABS); x - 2 (DAU) | THCS Ngô Sĩ Liên (Hà Nội) Câu II.2, phat-trien | không giải hộ |
| C1-05 | tong-hai-can-binh-phuong | Thực hiện phép tính: √((√3 + 2)²) + √((√3 − 4)²). | 6 | 2√3 − 2 (ABS); 26 − 4√3 (SQ) | Hệ thống giáo dục Newton – Pascal (Hà Nội) Bài I.c, giu-nguyen | bấm được |
| C1-06 | rut-gon-co-bien-hang-dang-thuc | Rút gọn biểu thức P = √(x² − 6x + 9) − x với x < 3. | 3 − 2x | -3 (ABS); -2x - 3 (DAU) | TH&THCS Đông Ngạc (Hà Nội) Bài I.2b, phat-trien | không giải hộ |
| C1-07 | rut-gon-co-bien-he-so | Rút gọn biểu thức Q = √(4x²) − 3x với x < 0. | -5x | -x (ABS); x (SQ) | THCS Quang Tân (Hà Nội) Bài I.1b, phat-trien | không giải hộ |
| C2D-01 | dkxd-so-chia-khac-0 | Tìm điều kiện xác định của biểu thức A = [(√x + 1)/(√x − 2)] : [(√x − 3)/(√x + 2)]. | x ≥ 0; x ≠ 4; x ≠ 9 | x ≥ 0; x ≠ 4 (NODIV); x ≥ 0; x ≠ 2; x ≠ 3 (NOSQ) | Hệ thống giáo dục Newton – Pascal (Hà Nội) Bài II.2, phat-trien | không giải hộ |
| C2D-02 | dkxd-can-o-mau-don | Tìm điều kiện xác định của biểu thức A = (√x − 1)/√x. | x > 0 | x ≥ 0 (STRICT); x ≠ 0 (NOROOT); x ≥ 1 (TU) | THCS Ngô Gia Tự (Hà Nội) Bài II, phat-trien | không giải hộ |
| C2D-03 | dkxd-mau-can-tru-so-binh-phuong | Tìm điều kiện xác định của biểu thức A = (√x + 2)/(√x − 5). | x ≥ 0; x ≠ 25 | x ≠ 25 (NOROOT); x ≥ 0; x ≠ 5 (NOSQ); x ≥ 0 (NODEN) | THCS Giảng Võ (Hà Nội) Bài II, phat-trien | không giải hộ |
| C2D-04 | dkxd-mau-x-tru-binh-phuong | Tìm điều kiện xác định của biểu thức A = 1/(√x + 2) + (√x + 6)/(4 − x). | x ≥ 0; x ≠ 4 | x ≠ 4 (NOROOT); x ≥ 0; x ≠ 2 (NOSQ) | THCS Trưng Vương (Hà Nội) Bài II, phat-trien | không giải hộ |
| C2D-05 | dkxd-can-bieu-thuc-bac-nhat | Tìm điều kiện của x để biểu thức √(3x − 12) có nghĩa. | x ≥ 4 | x ≥ 12 (CHIA); x > 4 (STRICT); x ≤ 4 (CHIEU) | THCS Ngô Sĩ Liên (Hà Nội) Câu I.2a, giu-nguyen | không giải hộ |
| C2D-06 | dkxd-can-o-mau-bieu-thuc-bac-nhat | Tìm điều kiện của x để biểu thức 1/√(7 − 2x) có nghĩa. | x < 7/2 | x ≤ 7/2 (STRICT); x > 7/2 (CHIEU) | THCS Ngô Sĩ Liên (Hà Nội) Câu I.2b, giu-nguyen | không giải hộ |
| C2D-07 | dkxd-mau-x-cong-2canx | Tìm điều kiện xác định của biểu thức A = 5√x/(x − 4) + 3/(x + 2√x). | x > 0; x ≠ 4 | x ≥ 0; x ≠ 4 (STRICT); x > 0 (NODEN) | THCS Nguyễn Trường Tộ (Hà Nội) Bài II.1, phat-trien | không giải hộ |
| C2D-08 | dkxd-mau-he-so-can | Tìm điều kiện xác định của biểu thức A = √x/(2√x − 3). | x ≥ 0; x ≠ 9/4 | x ≥ 0; x ≠ 3/2 (NOSQ); x ≥ 0; x ≠ 9/2 (K); x ≥ 0; x ≠ 9 (K) | null | không giải hộ |
| C3-01 | rut-gon-tong-co-bien | Rút gọn biểu thức A = √(12x) + 2√(27x) − 3√(48x) với x ≥ 0. | -4√(3x) | -26√(3x) (NOSQ); √(3x) (COEF) | THCS Giảng Võ (Hà Nội) Bài I.1, phat-trien | không giải hộ |
| C3-02 | dua-ra-ngoai-het-thua-so | Viết √288 dưới dạng a√b, trong đó a, b là số tự nhiên và b nhỏ nhất có thể. Tìm a. | 12 | 6 (PART); 4 (PART); 144 (NOSQ) | Hệ thống giáo dục Newton – Pascal (Hà Nội) Bài I.b, phat-trien | bấm được |
| C3-03 | dua-vao-trong-thua-so-am | Khẳng định nào sau đây đúng? | −2√3 = −√12 | −2√3 = √12 (NEGIN); −2√3 = √(−12) (NEGIN2); −2√3 = −√6 (NOSQ) | null | bấm được |
| C3-04 | dua-ra-ngoai-co-bien-am | Đưa thừa số ra ngoài dấu căn: √(18x²) với x < 0. | -3x√2 | 3x√2 (ABS); -9x√2 (NOSQ) | THCS Quang Tân (Hà Nội) Bài I.1b, phat-trien | không giải hộ |
| C3-05 | rut-gon-tong-he-so-phan-so-thap-phan | Rút gọn biểu thức A = √20 + (1/3)√45 − 0,25√80. Kết quả có dạng m√5. Tìm m. | 2 | -1 (COEF); 4 (COEF); 3 (NOSQ) | THCS Hoài Đức (Hà Nội) Bài II.1a, doi-so | bấm được |
| C3-06 | dua-ra-ngoai-luy-thua-bien | Đưa thừa số ra ngoài dấu căn: √(50x³) với x ≥ 0. | 5x√(2x) | 25x√(2x) (NOSQ); 5x√2 (PARTX) | THCS Quang Tân (Hà Nội) Bài I.1a, phat-trien | không giải hộ |
| C8-01 | chia-hai-can-co-he-so | Thực hiện phép tính: 5√15/√3. | 5√5 | 25 (NOSQ); 5√12 (ADD); 15√5 (MUL) | THCS Ngô Gia Tự (Hà Nội) Bài I.1, phat-trien | bấm được |
| C8-02 | can-ca-phan-so-co-bien | Rút gọn biểu thức √(18x/50) với x ≥ 0. | 3√x/5 | 9x/25 (NOSQ); 3√x/25 (HALF); 3x/5 (HALFX) | null | không giải hộ |
| C8-03 | tich-hai-can-co-bien | Rút gọn biểu thức √(2x) · √(8x) với x ≥ 0. | 4x | 16x^2 (NOSQ); 4x^2 (NOSQX); √(10x) (ADD) | null | không giải hộ |
| C8-04 | can-tich-thua-so-am | Tính √((−4) · (−25)). | 10 | UNDEF (NEGSPLIT); -10 (NEG) | null | bấm được |
| C8-05 | thuong-hai-can-co-bien | Rút gọn biểu thức √(27x³)/√(3x) với x > 0. | 3x | 9x^2 (NOSQ); 3x^2 (NOSQX); 3√x (POW) | THCS Giảng Võ (Hà Nội) Bài I.2, phat-trien | không giải hộ |
| C8-06 | chia-tong-cho-can | Thực hiện phép tính: (4√12 + 2√27 − 5√48) : √3. | -6 | -46 (NOSQ); -6√3 (NODIV) | Hệ thống giáo dục Newton – Pascal (Hà Nội) Bài I.a, giu-nguyen | bấm được |
| C8-07 | thuong-hai-can-co-bien | Rút gọn biểu thức B = √(18(x − 2)²)/√2 với x < 2. | 6 − 3x | 18 - 9x (NOSQ); 3x - 6 (ABS) | THCS Quang Tân (Hà Nội) Bài I.1b, giu-nguyen | không giải hộ |
| C4-01 | truc-can-mau-hieu-hai-can | Trục căn thức ở mẫu của 6/(√7 − √3). Sau khi rút gọn, kết quả có dạng m(√a + √b) hoặc m(√a − √b), trong đó a, b là hai số dưới dấu căn ở mẫu, a > b. Tìm m. | 3/2 | 3/5 (CONJ); 6 (NODEN); -3/2 (SIGNDEN) | THCS Hoài Đức (Hà Nội) Bài II.1b, doi-so | bấm được |
| C4-02 | truc-can-mau-co-he-so | Trục căn thức ở mẫu của 30/(3√2 − √3). Sau khi rút gọn, kết quả có dạng x√2 + y√3 với x, y là số hữu tỉ. Tìm x. | 6 | 30 (HESO); 90 (NODEN); 30/7 (CONJ) | null | không giải hộ |
| C4-03 | truc-can-tu-chua-can | Trục căn thức ở mẫu của √5/(√5 − 2). Sau khi rút gọn, kết quả có dạng x + y√5 với x, y là số hữu tỉ. Tìm x. | 5 | 5/3 (NOSQ); 5/9 (CONJ); -5 (SIGNDEN) | THCS Thành Công (Hà Nội) Bài 1.2, phat-trien | bấm được |
| C4-04 | truc-can-mau-tong-co-bien | Trục căn thức ở mẫu của 3/(√x + 2) với x ≥ 0, x ≠ 4. Phân thức nhận được có mẫu không chứa căn, viết dưới dạng x + c (c là số). Mẫu đó là biểu thức nào? | x − 4 | x + 4 (CONJ); x - 2 (NOSQ); x + 4√x + 4 (NHANMAU) | THCS Giảng Võ (Hà Nội) Bài I.2, phat-trien | không giải hộ |
| C4-05 | truc-can-mau-hieu-he-so-co-bien | Trục căn thức ở mẫu của 1/(2√x − 3) với x ≥ 0, x ≠ 9/4. Phân thức nhận được có mẫu không chứa căn, viết dưới dạng ax + b với a > 0. Mẫu đó là biểu thức nào? | 4x − 9 | 2x - 9 (HESO); 4x + 9 (CONJ); 4x - 3 (NOSQ) | null | không giải hộ |
| C4-06 | khu-mau-mot-can-co-bien | Trục căn thức ở mẫu rồi rút gọn biểu thức 6/√(2x) với x > 0, được một phân thức có mẫu là x. Tử của phân thức đó là biểu thức nào? | 3√(2x) | 6√(2x) (BINH); (3/2)√(2x) (BINH2) | null | không giải hộ |
| C4-07 | truc-can-hai-phan-so | Trục căn thức ở mẫu rồi rút gọn biểu thức 1/(2 − √3) − 2/(2 + √3). Kết quả có dạng x + y√3 với x, y là số nguyên. Tìm y. | 3 | -3 (NOSQ); -1 (TRU); 3/7 (CONJ) | THCS Ngọc Hà (Hà Nội) Bài 1b, giu-nguyen | bấm được |

## Kiểm tra đã chạy

- Vòng 2 giải lại toàn bộ bằng script /tmp (sympy): câu số rút gọn biểu thức gốc; câu có biến so biểu thức gốc với đáp án trên miền điều kiện; câu hỏi mẫu/tử kiểm bằng nhân liên hợp. 35/35 khớp; không đáp án sai nào trùng đáp án đúng (trên miền điều kiện) hoặc trùng nhau.
- ĐKXĐ: dò x từ −10 đến 40 bước 0,25: tập xác định trùng điều kiện đáp án ở cả 8 câu.
- Node + `web/src/ans.js`, `expr.js`: mọi `dap_an`, `chap_nhan` đọc được và chấm đúng; mọi đáp án sai gõ được và bị chấm sai đúng mã khi truyền danh sách errs.

## Việc cho người tích hợp và việc còn mở

1. **Phải truyền `dap_an_sai` (errs) khi chấm C2D.** Bộ tự suy mã `condErrs` của ans.js ra mã khác ở: C2D-01 "x ≥ 0; x ≠ 4" (tự suy NODEN, đúng là NODIV: quên số chia khác 0); C2D-02 "x ≠ 0" (tự suy NOROOT + POS, đúng chỉ NOROOT) và "x ≥ 1" (tự suy STRICT, đúng là TU); C2D-05, C2D-06 (tự suy ROOT chung chung thay vì CHIA/STRICT/CHIEU); C2D-08 "x ≠ 9/2", "x ≠ 9" (tự suy NODEN + POS, đúng là K). Đã chạy thử: truyền errs thì mọi đáp án sai ra đúng mã trong file.
2. **H2 do chấm theo giá trị:** câu đáp số có căn (C1-01, C1-02, C8-01) em gõ lại nguyên biểu thức đề vẫn được tính đúng. Đề nghị ô trả lời từ chối đáp án còn dấu mũ, căn lồng căn hoặc căn ở mẫu. Câu có biến có điều kiện dấu thì gõ lại đề sẽ lệch ở điểm thử ngoài miền nên bị chấm sai; C4 hỏi m/mẫu/tử nên không gõ lại đề được.
3. **H1 với điều kiện thừa vô hại:** em ghi thêm "x ≠ −2" khi đã có x ≥ 0 thì bộ chấm báo POS dù tập vẫn đúng. Đề nghị bỏ qua điều kiện "≠ số âm" khi đã có x ≥ 0 hoặc x > 0.
4. **Câu `expr` có điều kiện dấu** (C1-03, C1-04, C1-06, C1-07, C3-04, C8-07) nhưng `PTS` của diag.js toàn số dương. Hàm chuẩn là biểu thức đã rút gọn nên chấm vẫn đúng; không lấy biểu thức gốc làm hàm chuẩn. Đáp án có x² gõ là x^2 (expr.js không đọc ký tự ²).
5. Câu không có câu gốc: chị đã chốt giữ (danh sách ở đầu file).
6. Đề thật ngày 18/12 chưa thi; nên đối chiếu lại dạng sau ngày thi.
