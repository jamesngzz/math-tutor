# Phần 2 · Bài kiểu đề (nhóm bai) · Toán 6 HK1 Hà Nội

Soạn 16/12/2026. File gốc `bai.json`. Theo chị chốt: bài chẩn đoán đo **kiến thức** (mảnh nào hổng), không luyện dạng. Khung bài giữ như tự luận Hà Nội (Bài 1–4), nhưng **mỗi ý gắn đúng một mảnh** (trường `manh` của ý) và bài nhiều bước được tách để biết hổng ở bước nào.

## Vị trí đề xuất

| Vị trí | Dạng đề HN (DE-HK1-HANOI.md §1.3, 24 đề cuối HK1) | Số bài | Số ý | Mảnh được đo |
|---|---|---|---|---|
| B1 | Bài 1 · Thực hiện phép tính, tính hợp lí (6/6 đề) | 4 | 11 | Z3×2, Z5×2, N3×2, N4×2, N2×2, Z6×1 |
| B2 | Bài 2 · Tìm x (6/6 đề) | 5 | 15 | Z7×4, N5×4, C1×3, C5×2, N3×1, C6×1 |
| B3 | Bài 3 · Bài thực tế BC trong khoảng (5/6) / ƯCLN chia quà (1/6) | 5 | 16 | C7×10, C6×3, C5×2, N2×1 |
| B4 | Bài 4 · Vườn, lát gạch, rào, chi phí (6/6) | 5 (+ B4-06 chỉ tự luyện, vòng 4) | 17 | H4×8, H5×8, N2×1 |

Tổng 20 bài, 63 ý. Mỗi bài chẩn đoán lấy 1 bài ở mỗi vị trí (khoảng 11–13 phút cho Phần 2); câu hỏi lại khi sai lấy bài khác cùng vị trí.

## Vì sao chọn các mảnh này
- **B1** đo Z3 (cộng khác dấu), Z5 (dấu ngoặc), Z6 (dấu khi đặt thừa số chung), N2 (đặt thừa số chung, quên số hạng), N3 (lũy thừa), N4 (thứ tự phép tính): đúng các lỗi hay gặp trong manh.json, mỗi lỗi ra một đáp số khác nhau.
- **B2** đo Z7 (dấu khi chuyển vế, tích bằng 0), N5 (thứ tự gỡ, phép ngược, lũy thừa), N3 (nhân hai lũy thừa cùng cơ số, x = 0), C5 (ƯCLN, ƯC có điều kiện), C1/C6 (bội, BC có điều kiện).
- **B3** tách nhận dạng (C7, ý a chọn cách làm) khỏi cách tính (C6 BCNN / C5 ƯCLN, ý b) và chọn trong khoảng / chia lại (C7, ý c). Đúng a sai b là hổng cách tính; sai a là hổng nhận dạng.
- **B4** tách công thức (H4: diện tích, chu vi, chiều cao suy ra) khỏi bài thực tế (H5: phần còn lại, đổi đơn vị, số viên, số cọc, chi phí).

## Đổi gì cho máy (tóm tắt)
- **B1 tính hợp lí:** chị chốt bài chẩn đoán ghi "không dùng máy tính cầm tay", nên giữ biểu thức như đề thật. Mỗi ý hỏi một chỗ gắn một mảnh: tổng từng nhóm, biểu thức sau khi bỏ ngoặc (chọn trong lưới 2×2), thừa số A trong 68.A / 35.A / 79.A, một lũy thừa hoặc một ngoặc; B1-02b hỏi kết quả (thứ tự phép tính có số âm).
- **B2 tìm x:** gõ x, không hiện số ô (A10). Câu nhiều giá trị ghi "gõ các giá trị cách nhau bởi dấu ;"; chấm tập hợp không theo thứ tự, có/không { } (trường `cham`, `chap_nhan`). Cần nút "Không có giá trị nào" ở mọi câu (B2-03b có đáp án x = 0).
- **B3:** ý a chọn một lần: số cần tìm là gì của các số trong đề (BCNN / một bội chung / ƯCLN / một ước chung; lưới 2×2, không nhắc "khoảng", dùng chung mọi bài). Ý b không lộ: bài BC hỏi "cần tính BCNN hay ƯCLN? gõ giá trị" (nêu cả hai tên); bài ƯCLN hỏi đúng câu hỏi của đề. Ý c đáp số; ba số mỗi loại chấm theo thứ tự đề nêu.
- **B4:** đơn vị ghi sẵn cạnh ô (lỗi đơn vị đo ở Phần 3), tiền chấp nhận dấu cách/dấu chấm nghìn. Hình theo khuôn HINH.md, chỉ ghi dữ kiện đề cho.

## Danh sách bài

### B1-01 · tinh-hop-li-so-nguyen (phat-trien, 3 phút)

Nguồn: [Đề cuối HK1 Toán 6, THCS Lê Ngọc Hân](https://thcs.toanmath.com/2026/01/de-hoc-ky-1-toan-6-nam-2025-2026-truong-thcs-le-ngoc-han-ha-noi.html) TL1a, TL1b, TL1c

Đề: Bài 1. Tính hợp lí nếu có thể: a) 45 + (−128) + 55 + 28; b) (−53 − 23) − (567 + 53); c) 65.37 + 65.63 − 4³.10².

| ý | hỏi | mảnh | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|
| a | Ở biểu thức a), nhóm hai số dương với nhau và hai số còn lại với nhau: (45 + 55) + [(−128) + 28]. Gõ giá trị của hai nhóm, theo thứ tự đó. | Z3 | `100; −100` | `100; −156` KHAC_DAU_CONG_PHAN_SO; `100; 100` KHAC_DAU_SAI_DAU |
| b | Bỏ dấu ngoặc trong biểu thức b) (chưa tính), ta được: | Z5 | `−53 − 23 − 567 − 53` | `−53 − 23 − 567 + 53` CHI_DOI_DAU_DAU; `−53 − 23 + 567 + 53` KHONG_DOI_DAU; `−53 − 23 + 567 − 53` DOI_DAU_SAI_CHO |
| c | Trong biểu thức c), tính 4³.10². | N3 | `6400` | `1200` LUY_THUA_NHAN_SO_MU; `1280` LUY_THUA_NHAN_SO_MU_2; `240` LUY_THUA_NHAN_CA_HAI |

Đổi cho máy: Giữ ba biểu thức của Bài 1 Lê Ngọc Hân; không hỏi kết quả cuối (máy tính làm hộ) mà hỏi bước trung gian của cách làm hợp lí. Ý c chỉ lấy phần lũy thừa 4³.10² của biểu thức 65.37 + 65.63 − 4³.10².

Kiểu hỏng: H2: ý b có 4 phương án theo lưới 2×2 (dấu của 567 × dấu của 53), đoán theo hình thức trúng 25%. · H2 (đoán): ý b có 4 phương án theo lưới 2×2 (dấu của 567 × dấu của 53), đoán theo hình thức trúng 25%. · H3: mỗi ý một mảnh (Z3 cộng khác dấu, Z5 dấu ngoặc, N3 lũy thừa).

Kiểm tra: Python: 45+55=100; −128+28=−100; (−53−23)−(567+53) = −53−23−567−53 = −696; 4³·10² = 6400; các đáp án sai đôi một khác nhau và khác đáp án đúng.

### B1-02 · dat-thua-so-chung-so-am (phat-trien, 2.5 phút)

Nguồn: [Đề cuối HK1 Toán 6, THCS Đỗ Ngọc Du (xã Đại Thanh)](https://thcs.toanmath.com/2026/01/de-hoc-ki-1-toan-6-nam-2025-2026-truong-thcs-do-ngoc-du-ha-noi.html) TL1c, TL1d

Đề: Bài 1. Thực hiện phép tính: a) 35.(−17) + (−35).83; b) 18 + 50 : (−2) − 1²⁰²⁵.

| ý | hỏi | mảnh | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|
| a | Viết biểu thức a) dưới dạng 35.A. Tìm A. | Z6 | `−100` | `66` DAT_TSC_SAI_DAU; `100` MAT_DAU_AM; `−66` DAT_TSC_SAI_DAU_2 |
| b | Tính giá trị biểu thức b). | N4 | `−8` | `−35` TRAI_SANG_PHAI; `−2032` LUY_THUA_1; `42` CHIA_SAI_DAU |

Đổi cho máy: Giữ hai biểu thức của Bài 1 Đỗ Ngọc Du. Ý a hỏi thừa số trong ngoặc sau khi đặt 35 làm thừa số chung (đo đúng lỗi Z6 "đặt thừa số chung sai dấu" với chính biểu thức này). Ý b giữ hỏi kết quả vì lỗi cần đo là thứ tự phép tính và dấu của thương.

Kiểu hỏng: H3: đáp án sai 42 ở ý b là lỗi dấu (Z6), không phải thứ tự; mã CHIA_SAI_DAU ghi rõ để không đổ cho N4.

Kiểm tra: Python: 35·(−17) + (−35)·83 = −3500 = 35·(−100); 18 + 50:(−2) − 1 = −8; (18+50):(−2) − 1 = −35; 18 − 25 − 2025 = −2032; 18 + 25 − 1 = 42.

### B1-03 · nhom-so-hang-thua-so-chung-ngoac-nhieu-tang (doi-so, 3 phút)

Nguồn: [Đề cuối HK1 Toán 6, THCS Ngô Gia Tự (phường Việt Hưng)](https://thcs.toanmath.com/2026/01/de-cuoi-ki-1-toan-6-nam-2025-2026-truong-thcs-ngo-gia-tu-ha-noi.html) TL1b, TL1c, TL1d

Đề: Bài 1. Thực hiện phép tính: a) –36 + 95 + 136 + (–95); b) 68.18 + 68.33 + 68.39; c) 80 : [(63 − 5.3²).2 + 4⁶ : 4⁵].

| ý | hỏi | mảnh | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|
| a | Ở biểu thức a), ghép [(−36) + 136] và [95 + (−95)]. Gõ giá trị của hai nhóm, theo thứ tự đó. | Z3 | `100; 0` | `−172; 0` KHAC_DAU_CONG_PHAN_SO; `100; 190` SO_DOI |
| b | Viết biểu thức b) dưới dạng 68.A. Tìm A. | N2 | `90` | `51` QUEN_SO_HANG; `72` QUEN_SO_HANG_DAU |
| c | Ở biểu thức c), tính giá trị trong ngoặc vuông: (63 − 5.3²).2 + 4⁶ : 4⁵. | N4 | `40` | `70` LUY_THUA_NHAN_SO_MU; `1048` TRU_TRUOC_NHAN |

Đổi cho máy: Giữ ba biểu thức của Bài 1 Ngô Gia Tự. Ý a, b hỏi tổng sau khi nhóm / tổng trong ngoặc sau khi đặt thừa số chung; ý c hỏi giá trị ngoặc vuông thay cho kết quả cuối. Vòng 2: đổi 68.49 thành 68.39 ở biểu thức b) để A = 90, không trùng A = 100 của B1-04 và không còn đáp số tròn trăm dễ đoán.

Kiểu hỏng: H3: ý c có đáp án sai 70 thuộc mảnh N3; mã ghi rõ. · H6 (vòng 2): A = 90, khác A = 100 ở B1-04.

Kiểm tra: Python: −36+136 = 100; 95−95 = 0; 68·(18+33+39) = 6120 = 68·90; (63−5·9)·2 + 4⁶:4⁵ = 40; (63−5·6)·2+4 = 70; (63−5)·9·2+4 = 1048.

### B1-04 · bo-ngoac-thua-so-an-luy-thua (phat-trien, 3 phút)

Nguồn: [Đề cuối HK1 Toán 6, THCS Ngọc Thụy (phường Bồ Đề)](https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ki-1-toan-6-nam-2025-2026-truong-thcs-ngoc-thuy-ha-noi.html) TL1b, TL1c, TL1d

Đề: Câu 1. Thực hiện phép tính (tính hợp lí nếu có thể): a) 2025 − (122 + 2025) + (122 − 325); b) 63.79 + 79.38 − 79; c) [137 − 12.(2026 − 2025)¹⁷] − 5¹² : 5¹⁰.

| ý | hỏi | mảnh | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|
| a | Bỏ các dấu ngoặc trong biểu thức a) (chưa tính), ta được: | Z5 | `2025 − 122 − 2025 + 122 − 325` | `2025 − 122 + 2025 + 122 − 325` CHI_DOI_DAU_DAU; `2025 + 122 + 2025 + 122 − 325` KHONG_DOI_DAU; `2025 − 122 − 2025 − 122 + 325` DOI_DAU_NGOAC_CONG |
| b | Viết biểu thức b) dưới dạng 79.A. Tìm A. | N2 | `100` | `101` QUEN_SO_HANG_79; `102` SAI_DAU_79 |
| c | Trong biểu thức c), tính 5¹² : 5¹⁰. | N3 | `25` | `1` CHIA_CO_SO; `10` NHAN_SO_MU |

Đổi cho máy: Giữ ba biểu thức của Câu 1 Ngọc Thụy. Ý a hỏi biểu thức sau khi bỏ hai ngoặc (một ngoặc có dấu −, một ngoặc có dấu +); ý b đo việc nhận ra −79 = −79.1 khi đặt thừa số chung; ý c lấy phép chia hai lũy thừa cùng cơ số trong biểu thức d). Vòng 2: đánh lại nhãn biểu thức a), b), c) cho khớp với ý a, b, c (trong đề gốc là b), c), d)).

Kiểu hỏng: H6: ý a khác B1-01b: có cả ngoặc có dấu + (bẫy đổi dấu thừa), các số hạng triệt tiêu được. · H2: ý b đáp số 100 dễ đoán; đáp án sai 101 bắt đúng lỗi quên −79.1.

Kiểm tra: Python: 2025−(122+2025)+(122−325) = −325 = 2025−122−2025+122−325; 63·79+79·38−79 = 7900 = 79·100; 5¹²:5¹⁰ = 25.

### B2-01 · tim-x-mot-lop-hai-lop (giu-nguyen, 2.5 phút)

Nguồn: [Đề cuối HK1 Toán 6, THCS Ngô Gia Tự (phường Việt Hưng)](https://thcs.toanmath.com/2026/01/de-cuoi-ki-1-toan-6-nam-2025-2026-truong-thcs-ngo-gia-tu-ha-noi.html) TL2a, TL2b, TL2c

Đề: Bài 2. Tìm số nguyên x, biết: a) x – 3 = –5; b) 3.(x – 9) = 45; c) 13 + (x – 7) : 4 = 18.

| ý | hỏi | mảnh | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|
| a | Tìm x: x – 3 = –5. | Z7 | `−2` | `−8` CHUYEN_VE_SAI_DAU; `2` MAT_DAU |
| b | Tìm x: 3.(x – 9) = 45. | N5 | `24` | `6` PHEP_NGUOC_SAI; `12` GO_SAI_THU_TU |
| c | Tìm x: 13 + (x – 7) : 4 = 18. | N5 | `27` | `12` QUEN_NHAN; `66` GO_SAI_THU_TU |

Đổi cho máy: Giữ nguyên ba câu.

Kiểu hỏng: H3: ý a đo dấu (Z7), ý b, c đo thứ tự gỡ và phép ngược (N5).

Kiểm tra: Python duyệt x ∈ [−500; 500): a) {−2}, b) {24}, c) {27}.

### B2-02 · tim-x-so-nguyen-ngoac-tich (giu-nguyen, 3 phút)

Nguồn: [Đề cuối HK1 Toán 6, THCS Đỗ Ngọc Du (xã Đại Thanh)](https://thcs.toanmath.com/2026/01/de-hoc-ki-1-toan-6-nam-2025-2026-truong-thcs-do-ngoc-du-ha-noi.html) TL2b, TL2d; [Đề cuối HK1 Toán 6, THCS Ngọc Lâm (phường Bồ Đề)](https://thcs.toanmath.com/2026/01/de-hoc-ki-1-toan-6-nam-2025-2026-truong-thcs-ngoc-lam-ha-noi.html) TL2c

Đề: Tìm số nguyên x, biết: a) 100 − 2.(1 − x) = 16; b) (x − 3)(2x − 8) = 0; c) 2(x + 1) − 5(x + 1) = 12.

| ý | hỏi | mảnh | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|
| a | Tìm x: 100 − 2.(1 − x) = 16. | Z7 | `−41` | `41` TIM_SO_TRU |
| b | Tìm x: (x − 3)(2x − 8) = 0. | Z7 | `3; 4` | `3` MOT_NGHIEM; `3; 6` PHEP_NGUOC_SAI; `−3; −4` DOI_DAU |
| c | Tìm x: 2(x + 1) − 5(x + 1) = 12. | Z7 | `−5` | `3` SAI_DAU_TSC; `−3` CHUYEN_VE_SAI |

Đổi cho máy: Giữ nguyên ba câu (hai câu Đỗ Ngọc Du, một câu Ngọc Lâm).

Kiểu hỏng: A10: ý b không hiện 2 ô; em gõ mọi giá trị cách nhau bằng ;. · Ý a chỉ giữ một mã lỗi chắc chắn (tìm số trừ: x = 42 − 1); các cách bỏ ngoặc sai khác không ra số nguyên hoặc trùng đáp số.

Kiểm tra: Python duyệt x ∈ [−500; 500): a) {−41}, b) {3; 4}, c) {−5}. Mã lỗi: 1 − x = 42 ⇒ x = 41 (sai); 3(x + 1) = 12 ⇒ x = 3; x + 1 = −4 ⇒ x = −3 (sai).

Sửa vòng 5 (16/12 tự kiểm): A10: bỏ "(gõ các giá trị cách nhau bởi dấu ;)" chỉ có ở ý nhiều giá trị (lộ số nghiệm); web có lời nhắc gõ chung ở mọi ô.

### B2-03 · tim-x-luy-thua (phat-trien, 3 phút)

Nguồn: [Đề cuối HK1 Toán 6, THCS Ngô Sĩ Liên (phường Cửa Nam)](https://thcs.toanmath.com/2025/12/de-cuoi-hoc-ki-1-toan-6-nam-2025-2026-truong-thcs-ngo-si-lien-ha-noi.html) TL2.2b; [Đề cuối HK1 Toán 6, THCS Lê Ngọc Hân](https://thcs.toanmath.com/2026/01/de-hoc-ky-1-toan-6-nam-2025-2026-truong-thcs-le-ngoc-han-ha-noi.html) TL2c; [Đề giữa HK1 Toán 6, Trường TH&THCS Tiên Dương (phân hiệu THCS)](https://thcs.toanmath.com/2026/11/de-giua-ky-1-toan-6-nam-2026-2027-truong-ththcs-tien-duong-ha-noi.html) TL3c

Đề: Tìm số tự nhiên x, biết: a) (x + 1)² = 1³ + 2³ + 3³; b) 2^(x + 3) · 2^2 = 2^2 · 3 + 52; c) 5^x − 19 = 106.

| ý | hỏi | mảnh | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|
| a | Tìm x: (x + 1)² = 1³ + 2³ + 3³. | N5 | `5` | `17` BINH_PHUONG_NHAN_2; `35` QUEN_KHAI |
| b | Tìm x: 2^(x + 3) · 2^2 = 2^2 · 3 + 52. | N3 | `1` | `3` QUEN_THUA_SO_2MU2; `0` NHAN_SO_MU; `NONE` NHAN_TRUOC_LUY_THUA |
| c | Tìm x: 5^x − 19 = 106. | N5 | `3` | `25` LUY_THUA_THANH_NHAN |

Đổi cho máy: Giữ nguyên câu a (Ngô Sĩ Liên) và c (Tiên Dương). Vòng 4: câu b (Lê Ngọc Hân 2ˣ⁺³.2² = 2².3 + 20, nghiệm x = 0) đổi số hạng 20 thành 52 để nghiệm x = 1: nghiệm 0 khiến em nghi đề sai; giờ lỗi nhân số mũ ra 0, lỗi quên 2² ra 3, lỗi tính 2².3 = 6² ra "không có x" (mỗi lỗi một đáp số riêng). Số mũ viết bằng chỉ số trên (sup) cho dễ đọc.

Kiểu hỏng: H1 (vòng 4): ý b nghiệm x = 1 (không còn x = 0); nút "Không có giá trị nào" vẫn hiện ở mọi câu tìm x để không lộ. · H1 (vòng 4): số mũ x + 3 viết bằng chỉ số trên cả cụm, không còn "2ˣ⁺³.2²" khó đọc.

Kiểm tra: Vòng 4: tự giải lại độc lập bằng /tmp/fix6/verify.py (duyệt/tính trực tiếp, không dùng lời giải) và thử đoán theo hình thức bằng /tmp/fix6/guess.mjs (giống nhất / dài nhất / lạc nhất / ngắn nhất): duyệt x ∈ [0; 50): a) {5}; b) 2^(x+3)·2² = 64 ⇔ x = 1; bỏ 2²: x = 3; nhân số mũ 2(x + 3) = 6: x = 0; tính 2².3 thành 36: vế phải 88 không là lũy thừa của 2 (không có x); c) {3}.

Sửa vòng 4 (16/12): ý b đổi 2².3 + 20 thành 2².3 + 52 để x = 1 ≠ 0; viết số mũ bằng <sup> (cả câu c); đáp án sai mới 3, 0, NONE.

Sửa vòng 5 (16/12 tự kiểm): đổi "^" thô trong loi_giai và lo_hong ý b sang <sup>.

### B2-04 · tim-x-uoc-chung (giu-nguyen, 3 phút)

Nguồn: [Đề cuối HK1 Toán 6, THCS Ngọc Lâm (phường Bồ Đề)](https://thcs.toanmath.com/2026/01/de-hoc-ki-1-toan-6-nam-2025-2026-truong-thcs-ngoc-lam-ha-noi.html) TL2d; [Đề cuối HK1 Toán 6, THCS Ái Mộ (phường Bồ Đề)](https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ki-1-toan-6-nam-2025-2026-truong-thcs-ai-mo-ha-noi.html) TL2d; [Đề giữa HK1 Toán 6, Trường TH&THCS Tiên Dương (phân hiệu THCS)](https://thcs.toanmath.com/2026/11/de-giua-ky-1-toan-6-nam-2026-2027-truong-ththcs-tien-duong-ha-noi.html) TL3d

Đề: Tìm số tự nhiên x, biết: a) 48 ⋮ x và 36 ⋮ x và x là lớn nhất; b) 36 ⋮ x, 54 ⋮ x và 1 < x ≤ 9; c) x ∈ Ư(30) và x ≤ 13.

| ý | hỏi | mảnh | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|
| a | Tìm x: 48 ⋮ x và 36 ⋮ x và x là lớn nhất. | C5 | `12` | `144` UCLN_LAY_MU_LON; `6` UCLN_THIEU |
| b | Tìm x: 36 ⋮ x, 54 ⋮ x và 1 < x ≤ 9. | C5 | `2; 3; 6; 9` | `1; 2; 3; 6; 9` QUEN_DK_DUOI; `2; 3; 6` BANG_THANH_NHO; `2; 3; 6; 9; 18` BO_DK_TREN |
| c | Tìm x: x ∈ Ư(30) và x ≤ 13. | C1 | `1; 2; 3; 5; 6; 10` | `2; 3; 5; 6; 10` QUEN_UOC_1; `1; 2; 3; 5; 6; 10; 15; 30` QUEN_DK; `1; 2; 3; 5; 6` THIEU_UOC |

Đổi cho máy: Giữ nguyên ba câu (Ngọc Lâm, Ái Mộ, Tiên Dương); ba kiểu điều kiện khác nhau: lớn nhất, khoảng 1 < x ≤ 9, x ≤ 13.

Kiểu hỏng: H1: chấm tập hợp không phụ thuộc thứ tự, có/không ngoặc. · H6: ba điều kiện khác nhau.

Kiểm tra: Python: ƯCLN(48,36)=12; ƯC(36,54) ∩ (1;9] = {2,3,6,9}; Ư(30) ∩ [0;13] = {1,2,3,5,6,10}.

Sửa vòng 5 (16/12 tự kiểm): A10: bỏ "(gõ các giá trị cách nhau bởi dấu ;)" chỉ có ở ý nhiều giá trị (lộ số nghiệm); web có lời nhắc gõ chung ở mọi ô.

### B2-05 · tim-x-boi-chung (giu-nguyen, 3 phút)

Nguồn: [Đề kiểm tra cuối kì I Toán 6, Phòng GD&ĐT huyện Chương Mỹ](https://thcs.toanmath.com/2024/12/de-cuoi-ki-1-toan-6-nam-2024-2025-phong-gddt-chuong-my-ha-noi.html) TL2c; [Đề giữa HK1 Toán 6, Trường TH và THCS Tây Hồ (phường Tây Hồ)](https://thcs.toanmath.com/2026/11/de-giua-hoc-ki-1-toan-6-nam-2026-2027-truong-th-thcs-tay-ho-ha-noi.html) TL3d; [Đề giữa HK1 Toán 6, THCS Phú Diễn – Phân hiệu 2 (phường Phú Diễn)](https://thcs.toanmath.com/2026/11/de-giua-hoc-ki-1-toan-6-nam-2026-2027-truong-thcs-phu-dien-ha-noi.html) TL2d

Đề: Tìm số tự nhiên x, biết: a) x ⋮ 10; x ⋮ 16; x ⋮ 32 và 200 < x < 380; b) x ⋮ 12 và 20 < x ≤ 50; c) x là bội của 17 và 31 ≤ x ≤ 100.

| ý | hỏi | mảnh | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|
| a | Tìm x: x ⋮ 10; x ⋮ 16; x ⋮ 32 và 200 < x < 380. | C6 | `320` | `160` BCNN_QUEN_KHOANG; `5120` BCNN_NHAN_TICH; `480` CHON_SAI_BOI |
| b | Tìm x: x ⋮ 12 và 20 < x ≤ 50. | C1 | `24; 36; 48` | `0; 12; 24; 36; 48` QUEN_DK_DUOI; `24; 36` THIEU_BOI |
| c | Tìm x: x là bội của 17 và 31 ≤ x ≤ 100. | C1 | `34; 51; 68; 85` | `17; 34; 51; 68; 85` QUEN_DK_DUOI; `34; 51; 68; 85; 102` QUEN_DK_TREN |

Đổi cho máy: Giữ nguyên ba câu (Chương Mỹ, Tây Hồ, Phú Diễn).

Kiểu hỏng: H2: ý a không lộ BCNN (đề không nói "tìm BCNN"). · H6: khác B3 (bài lời văn): ở đây đề cho sẵn x ⋮ …, chỉ đo C6/C1, không đo nhận dạng.

Kiểm tra: Python: BCNN(10,16,32)=160; bội trong (200;380) = {320}; bội 12 trong (20;50] = {24,36,48}; bội 17 trong [31;100] = {34,51,68,85}.

Sửa vòng 5 (16/12 tự kiểm): A10: bỏ "(gõ các giá trị cách nhau bởi dấu ;)" chỉ có ở ý nhiều giá trị (lộ số nghiệm); web có lời nhắc gõ chung ở mọi ô.

### B3-01 · bc-trong-khoang (giu-nguyen, 3 phút)

Nguồn: [Đề cuối HK1 Toán 6, THCS Lê Ngọc Hân](https://thcs.toanmath.com/2026/01/de-hoc-ky-1-toan-6-nam-2025-2026-truong-thcs-le-ngoc-han-ha-noi.html) TL3

Đề: Khối 6 của một trường THCS đi tham quan dã ngoại. Nếu chia số học sinh thành các đội sao cho mỗi đội có 12 bạn, 18 bạn và 30 bạn thì đều vừa đủ không thừa bạn nào. Biết số học sinh khối 6 trong khoảng từ 500 đến 700 em. Tính số học sinh khối 6 của trường đó đi tham quan dã ngoại.

| ý | hỏi | mảnh | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|
| a | Gọi x là số học sinh khối 6 đi tham quan. Từ điều kiện chia đội 12 bạn, 18 bạn hoặc 30 bạn đều vừa đủ, suy ra khẳng định nào? | C7 | `x là một bội chung của 12, 18 và 30` | `x là bội chung nhỏ nhất của 12, 18 và 30` TRA_LOI_BCNN; `x là một ước chung của 12, 18 và 30` UC_THAY_BC; `x là ước chung lớn nhất của 12, 18 và 30` UCLN_THAY_BC |
| b | Bài này cần tính BCNN hay ƯCLN của 12, 18, 30? Gõ giá trị của số cần tính đó. | C6 | `180` | `6` TINH_UCLN; `6480` BCNN_NHAN_TICH; `30` BCNN_MU_NHO |
| c | Trả lời câu hỏi của bài toán (gõ số). | C7 | `540` | `180` TRA_LOI_BCNN; `360` CHON_SAI_BOI; `720` CHON_SAI_BOI_TREN |

Phương án ý a: `x là bội chung nhỏ nhất của 12, 18 và 30` · `x là một ước chung của 12, 18 và 30` · `x là một bội chung của 12, 18 và 30` · `x là ước chung lớn nhất của 12, 18 và 30`

Đổi cho máy: Giữ nguyên câu đề; tách 3 ý.

Kiểu hỏng: H6: cùng số liệu với Đỗ Ngọc Du Bài 3; không dùng câu đó ở Phần 3. · H2 (vòng 4): ý a có bộ phương án riêng, không còn danh sách chung với chú thích "(không nhất thiết là …)" làm phương án đúng dài nhất. · H2 (vòng 2): ý b không gọi tên đúng một trong hai (BCNN/ƯCLN).

Kiểm tra: Vòng 4: tự giải lại độc lập bằng /tmp/fix6/verify.py (duyệt/tính trực tiếp, không dùng lời giải) và thử đoán theo hình thức bằng /tmp/fix6/guess.mjs (giống nhất / dài nhất / lạc nhất / ngắn nhất): x ∈ [500; 700] là bội chung của 12, 18, 30: chỉ 540; BCNN 180 ≠ 540; 540 ∉ ƯC; ƯCLN 6 ≠ 540. Đoán ý a theo hình thức: đều trượt.

Sửa vòng 4 (16/12): viết lại phương án ý a: 4 khẳng định "x là …" (một bội chung / bội chung nhỏ nhất / một ước chung / ước chung lớn nhất), không chú thích, hỏi điều suy ra từ điều kiện chia đội (x = 540 nên "bội chung nhỏ nhất" sai rõ).

### B3-02 · bc-trong-khoang (giu-nguyen, 3 phút)

Nguồn: [Đề HK1 Toán 6, xã Đông Anh (Phòng Văn hóa - Xã hội)](https://thcs.toanmath.com/2025/12/de-hoc-ki-1-toan-6-nam-2025-2026-xa-dong-anh-ha-noi.html) TL4.1

Đề: Học sinh của một trường THCS đồng diễn thể dục thể thao. Biết số học sinh của trường khi xếp thành 12 hàng, 18 hàng, 28 hàng đều vừa đủ. Hỏi trường đó có bao nhiêu học sinh? Biết số học sinh trong khoảng từ 500 đến 600 em.

| ý | hỏi | mảnh | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|
| a | Gọi x là số học sinh của trường. Từ điều kiện xếp 12 hàng, 18 hàng, 28 hàng đều vừa đủ, suy ra khẳng định nào? | C7 | `x chia hết cho cả 12, 18 và 28` | `12, 18 và 28 đều chia hết cho x` UC_THAY_BC; `x bằng BCNN(12, 18, 28)` TRA_LOI_BCNN; `x bằng ƯCLN(12, 18, 28)` UCLN_THAY_BC |
| b | Bài này cần tính BCNN hay ƯCLN của 12, 18, 28? Gõ giá trị của số cần tính đó. | C6 | `252` | `2` TINH_UCLN; `6048` BCNN_NHAN_TICH; `42` BCNN_MU_NHO |
| c | Trả lời câu hỏi của bài toán (gõ số). | C7 | `504` | `252` TRA_LOI_BCNN; `756` CHON_SAI_BOI_TREN |

Phương án ý a: `x chia hết cho cả 12, 18 và 28` · `12, 18 và 28 đều chia hết cho x` · `x bằng BCNN(12, 18, 28)` · `x bằng ƯCLN(12, 18, 28)`

Đổi cho máy: Giữ nguyên câu đề (khoảng 500 đến 600, đáp số 504 sát cận dưới).

Kiểu hỏng: H1: "xếp thành 12 hàng" (số hàng, không phải số người mỗi hàng) vẫn cho x ⋮ 12; hướng dẫn chấm cũng hiểu như vậy. · H2: BCNN 252 không đẹp, khó đoán. · H2 (vòng 4): ý a có bộ phương án riêng, không còn danh sách chung với chú thích "(không nhất thiết là …)" làm phương án đúng dài nhất. · H2 (vòng 2): ý b không gọi tên đúng một trong hai (BCNN/ƯCLN).

Kiểm tra: Vòng 4: tự giải lại độc lập bằng /tmp/fix6/verify.py (duyệt/tính trực tiếp, không dùng lời giải) và thử đoán theo hình thức bằng /tmp/fix6/guess.mjs (giống nhất / dài nhất / lạc nhất / ngắn nhất): x ∈ (500; 600) bội chung của 12, 18, 28: chỉ 504; BCNN 252, ƯCLN 2 khác 504; 504 không là ước. Đoán ý a: đều trượt.

Sửa vòng 4 (16/12): viết lại phương án ý a bằng lời "chia hết" (x chia hết cho cả ba / ba số chia hết cho x / x bằng BCNN / x bằng ƯCLN), lưới 2×2, cùng độ dài, bỏ chú thích.

### B3-03 · bc-trong-khoang-them-phep-chia (giu-nguyen, 3.5 phút)

Nguồn: [Đề kiểm tra học kì 1 Toán 6, THCS Phan Đình Giót (Thanh Xuân)](https://thcs.toanmath.com/2025/01/de-hoc-ki-1-toan-6-nam-2024-2025-truong-thcs-phan-dinh-giot-ha-noi.html) TL3

Đề: Một trường THCS tổ chức cho học sinh đi tham quan bằng ô tô. Khi xếp lên các xe 36 chỗ ngồi, xe 40 chỗ ngồi hay xe 45 chỗ ngồi thì các xe đều vừa đủ chỗ. Tính số học sinh đi tham quan của trường đó? Biết rằng số học sinh của trường đó khoảng 1000 đến 1100 học sinh. Nếu cả trường cùng đi xe 45 chỗ ngồi thì cần bao nhiêu xe để xếp đủ học sinh?

| ý | hỏi | mảnh | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|
| a | Gọi x là số học sinh đi tham quan. Từ điều kiện xếp lên xe 36 chỗ, 40 chỗ hay 45 chỗ đều vừa đủ, suy ra khẳng định nào? | C7 | `x là bội chung của 36, 40 và 45` | `x là ước chung của 36, 40 và 45` UC_THAY_BC; `x chia hết cho 36 + 40 + 45` CONG_SO_CHO; `x là ước chung lớn nhất của 36, 40 và 45` UCLN_THAY_BC; `x là BCNN của 36, 40 và 45` TRA_LOI_BCNN |
| b | Bài này cần tính BCNN hay ƯCLN của 36, 40, 45? Gõ giá trị của số cần tính đó. | C6 | `360` | `1` TINH_UCLN; `64800` BCNN_NHAN_TICH; `180` BCNN_MU_NHO |
| c | Trả lời câu hỏi của bài toán (gõ số). | C7 | `1080` | `360` TRA_LOI_BCNN; `720` CHON_SAI_BOI; `1440` CHON_SAI_BOI_TREN |
| d | Nếu cả trường cùng đi xe 45 chỗ ngồi thì cần bao nhiêu xe? | N2 | `24` | `8` DUNG_BCNN; `30` CHIA_NHAM_SO |

Phương án ý a: `x là ước chung của 36, 40 và 45` · `x chia hết cho 36 + 40 + 45` · `x là ước chung lớn nhất của 36, 40 và 45` · `x là bội chung của 36, 40 và 45` · `x là BCNN của 36, 40 và 45`

Đổi cho máy: Giữ nguyên câu đề; tách 4 ý (thêm ý số xe của đề).

Kiểu hỏng: H3: ý d tách riêng phép chia cuối (N2), sai ý d mà đúng ý c là lỗi đọc câu hỏi phụ. · H2 (vòng 4): ý a có bộ phương án riêng, không còn danh sách chung với chú thích "(không nhất thiết là …)" làm phương án đúng dài nhất. · H2 (vòng 2): ý b không gọi tên đúng một trong hai (BCNN/ƯCLN).

Kiểm tra: Vòng 4: tự giải lại độc lập bằng /tmp/fix6/verify.py (duyệt/tính trực tiếp, không dùng lời giải) và thử đoán theo hình thức bằng /tmp/fix6/guess.mjs (giống nhất / dài nhất / lạc nhất / ngắn nhất): x ∈ [1000; 1100] bội chung của 36, 40, 45: chỉ 1080; BCNN 360, ƯCLN 1; 1080 không chia hết cho 121; 1080 : 45 = 24. Đoán ý a: đều trượt.

Sửa vòng 4 (16/12): viết lại phương án ý a: 5 khẳng định ngắn (bội chung / BCNN / ước chung / ƯCLN / chia hết cho tổng số chỗ), bộ riêng của bài, bỏ chú thích.

### B3-04 · ucln-chia-qua (giu-nguyen, 3 phút)

Nguồn: [Đề cuối HK1 Toán 6, THCS Hát Môn (xã Hát Môn)](https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ki-1-toan-6-nam-2025-2026-truong-thcs-hat-mon-ha-noi.html) TL2

Đề: Cô Hoa muốn chia 160 quyển vở, 96 chiếc bút chì và 192 chiếc bút bi thành một số phần thưởng như nhau để trao trong dịp tổng kết học kì I. Hỏi cô Hoa có thể chia thành nhiều nhất bao nhiêu phần thưởng? Khi chia được số phần thưởng nhiều nhất thì mỗi phần thưởng có bao nhiêu quyển vở, bao nhiêu bút chì và bao nhiêu bút bi?

| ý | hỏi | mảnh | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|
| a | Cô Hoa chia đều được số vở, bút chì, bút bi vào p phần thưởng khi nào? | C7 | `p ∈ ƯC(160, 96, 192)` | `p ∈ BC(160, 96, 192)` BC_THAY_UC; `p ∈ ƯC(96, 192)` BO_SOT_MOT_LOAI; `p ∈ B(160 + 96 + 192)` GOP_TONG_BOI; `p ∈ BC(96, 192)` BC_BO_SOT |
| b | Cô Hoa có thể chia thành nhiều nhất bao nhiêu phần thưởng? | C5 | `32` | `960` TINH_BCNN; `64` UCLN_MU_LON; `16` UC_KHONG_LON_NHAT |
| c | Khi đó mỗi phần thưởng có bao nhiêu quyển vở, bao nhiêu bút chì, bao nhiêu bút bi? Gõ ba số theo đúng thứ tự vở; bút chì; bút bi, các giá trị cách nhau bởi dấu ;. | C7 | `5; 3; 6` | `10; 6; 12` DUNG_UC_NHO; `5; 6; 3` DAO_THU_TU |

Phương án ý a: `p ∈ BC(160, 96, 192)` · `p ∈ ƯC(96, 192)` · `p ∈ ƯC(160, 96, 192)` · `p ∈ B(160 + 96 + 192)` · `p ∈ BC(96, 192)`

Đổi cho máy: Giữ nguyên câu đề (cùng câu có ở đề Chương Mỹ 2024-2025); tách 3 ý.

Kiểu hỏng: H3: đáp án sai 16 ở ý b rồi 10; 6; 12 ở ý c là hệ quả; máy chỉ gắn lỗi ở ý b. · Ý c có đáp án sai DAO_THU_TU là lỗi đọc thứ tự nhập, không phải lỗ hổng kiến thức; nếu chị muốn bỏ thì đổi thành kiểu two/ba ô có nhãn. · H2 (vòng 5): ý a hỏi điều kiện chia đều cụ thể, không có chữ "nhất", 5 phương án viết bằng kí hiệu tập hợp (khác bộ C7-02, B3-05); thử đoán theo hình thức không vượt mức ngẫu nhiên. · H2 (vòng 2): ý b không gọi tên đúng một trong hai (BCNN/ƯCLN).

Kiểm tra: Vòng 5: /tmp/fix6/verify5.py (duyệt k, p, t từ 1 đến 1999) — chỉ phương án đúng tương đương với điều kiện chia đều; phương án sai không tương đương (p = 3; các phương án bội sai chiều); ý b 32. Đoán theo hình thức: đều trượt.

Sửa vòng 4 (16/12): viết lại ý a: hỏi về một số phần thưởng chia được (chưa cần nhiều nhất), 6 khẳng định kí hiệu (p ∈ ƯC / p = ƯCLN / p ∈ BC / p = BCNN / p ∈ B(tổng) / p = tổng), để chữ "nhiều nhất" không chỉ ra ƯCLN; bỏ chú thích.

Sửa vòng 5 (16/12 tự kiểm): viết lại ý a ngắn, cụ thể: "chia đều được … vào p phần thưởng khi nào?", 5 điều kiện kí hiệu tập hợp (ƯC ba số / BC ba số / ƯC bỏ sót vở / BC bỏ sót vở / B của tổng), không có chữ "nhất"; bỏ các phương án "= ƯCLN", "= BCNN", "= tổng".

### B3-05 · ucln-chia-qua (giu-nguyen, 3 phút)

Nguồn: [Đề kiểm tra cuối kì 1 Toán 6, Phòng GD&ĐT Quốc Oai](https://thcs.toanmath.com/2025/01/de-cuoi-ki-1-toan-6-nam-2024-2025-phong-gddt-quoc-oai-ha-noi.html) TL4

Đề: Bạn Hùng có 84 quả bóng màu xanh, bạn Dũng có 72 quả bóng màu đỏ và bạn Mạnh có 120 quả bóng màu vàng. Ba bạn muốn chia đều và chia hết số bóng của mình vào các túi (các túi có số bóng xanh bằng nhau, số bóng đỏ bằng nhau và số bóng vàng bằng nhau). Tìm số túi nhiều nhất mà ba bạn chia được? Khi đó mỗi túi có bao nhiêu bóng xanh, bao nhiêu bóng đỏ và bao nhiêu bóng vàng?

| ý | hỏi | mảnh | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|
| a | Ba bạn chia đều được số bóng của mình vào t túi khi nào? | C7 | `khi 84, 72 và 120 đều chia hết cho t` | `khi 72 và 120 đều chia hết cho t` BO_SOT_MOT_LOAI; `khi t chia hết cho cả 84, 72 và 120` BC_THAY_UC; `khi tổng 84 + 72 + 120 chia hết cho t` GOP_TONG; `khi 84 chia hết cho t` CHI_MOT_LOAI |
| b | Số túi nhiều nhất mà ba bạn chia được là bao nhiêu? | C5 | `12` | `2520` TINH_BCNN; `24` UCLN_MU_LON; `6` UC_KHONG_LON_NHAT |
| c | Khi đó mỗi túi có bao nhiêu bóng xanh, bóng đỏ, bóng vàng? Gõ ba số theo đúng thứ tự bóng xanh; bóng đỏ; bóng vàng, các giá trị cách nhau bởi dấu ;. | C7 | `7; 6; 10` | `14; 12; 20` DUNG_UC_NHO |

Phương án ý a: `khi 72 và 120 đều chia hết cho t` · `khi 84, 72 và 120 đều chia hết cho t` · `khi t chia hết cho cả 84, 72 và 120` · `khi tổng 84 + 72 + 120 chia hết cho t` · `khi 84 chia hết cho t`

Đổi cho máy: Giữ nguyên câu đề; tách 3 ý.

Kiểu hỏng: H1: 84 = 2².3.7 có thừa số 7 không chung; bẫy lấy cả thừa số không chung cho BCNN 2520. · H6: khác B3-04 ở thừa số không chung (7, 5) và ƯCLN không phải lũy thừa của 2. · H2 (vòng 5): ý a hỏi điều kiện chia đều cụ thể bằng lời "… chia hết cho t", không có chữ "nhất" (khác bộ C7-02, B3-04); thử đoán theo hình thức (giống nhất / dài nhất / lạc nhất / ngắn nhất) đều trượt. · H2 (vòng 2): ý b không gọi tên đúng một trong hai (BCNN/ƯCLN).

Kiểm tra: Vòng 5: /tmp/fix6/verify5.py (duyệt k, p, t từ 1 đến 1999) — chỉ phương án đúng tương đương với điều kiện chia đều; phương án sai không tương đương (t = 8, 23, 7); ý b 12. Đoán theo hình thức: đều trượt.

Sửa vòng 4 (16/12): viết lại ý a: hỏi tập tất cả số túi chia được (chưa cần nhiều nhất), 6 phương án ngắn (ước chung / số chia hết cho cả ba / chỉ ƯCLN / chỉ BCNN / ước của tổng / ước của tích); bỏ chú thích; chữ "nhiều nhất" không chỉ ra đáp án.

Sửa vòng 5 (16/12 tự kiểm): viết lại ý a ngắn, cụ thể: "chia đều được … vào t túi khi nào?", 5 phương án bằng lời "… chia hết cho t" (ba số / bỏ sót bóng xanh / chỉ bóng xanh / tổng / t chia hết cho cả ba), không có chữ "nhất", khác bộ C7-02 (kí hiệu ⋮) và B3-04 (kí hiệu tập hợp).

### B4-01 · hcn-hinh-binh-hanh-phan-con-lai (doi-so, 3 phút)

Nguồn: [Đề HK1 Toán 6 (bản Kết nối tri thức), Cụm chuyên môn số 14 Hà Nội](https://thcs.toanmath.com/2025/12/de-hoc-ky-1-toan-6-nam-2025-2026-cum-chuyen-mon-so-14-ha-noi.html) TL4a, TL4b, TL4c

Đề: Một mảnh đất hình chữ nhật có chiều dài là 12 m, chiều rộng 10 m. Người ta chia mảnh đất thành hai khu, một khu trồng hoa và một khu trồng cỏ. Hoa sẽ trồng trong khu vực hình bình hành và cỏ trồng ở phần đất còn lại (như hình vẽ). Giá mỗi mét vuông trồng cỏ là 30 000 đồng.

| ý | hỏi | mảnh | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|
| a | Tính diện tích mảnh đất hình chữ nhật. | H4 | `120` | `44` CHU_VI_THAY_DT; `22` NUA_CHU_VI |
| b | Tính diện tích trồng hoa. | H4 | `40` | `20` BH_CHIA_2; `32` BH_DAY_NHAN_CANH_DAI |
| c | Tính diện tích trồng cỏ. | H5 | `80` | `160` CONG_THAY_TRU; `100` THEO_BH_CHIA_2 |
| d | Tính số tiền cần trả để trồng cỏ. | H5 | `2400000` | `3600000` DUNG_CA_MANH_DAT; `1200000` DUNG_DT_HOA |

Đổi cho máy: Vòng 2: đề gốc chia cạnh 6 m + 6 m nên hoa và cỏ cùng 60 m² (đoán được). Đổi: cạnh trên chia 4 m + 8 m, cạnh dưới 8 m + 4 m, hình bình hành đáy 4 m ⇒ hoa 40 m², cỏ 80 m². Tách ý c đề gốc thành diện tích cỏ và số tiền.

Kiểu hỏng: H2 (vòng 2): hoa 40 m², cỏ 80 m², không còn trùng đáp số. · H3: ý c có mã THEO_BH_CHIA_2 là hệ quả của ý b; máy chỉ gắn lỗi H5 khi ý b đúng. · Hình: nhãn "Trồng hoa"/"Trồng cỏ" đặt ở điểm ẩn bên trong mỗi phần.

Kiểm tra: Python: 12·10 = 120; 4·10 = 40; 120 − 40 = 80; 80·30000 = 2 400 000; AN ∥ MC (cùng véc-tơ (8; −10)).

Sửa vòng 5 (16/12 tự kiểm): hình: bỏ nhãn tổng "12 m" ở cạnh dưới (chồng "8 m", "4 m"; đề đã cho 12 m); nhãn vùng rút thành "Hoa"/"Cỏ" và dời Q(3; 2), R(9; 8) để cách nét ≥ 1 đơn vị.

### B4-02 · hinh-thang-can-trong-hcn-suy-ra-chieu-cao (doi-so, 3 phút)

Nguồn: [Đề cuối HK1 Toán 6, THCS Ngô Gia Tự (phường Việt Hưng)](https://thcs.toanmath.com/2026/01/de-cuoi-ki-1-toan-6-nam-2025-2026-truong-thcs-ngo-gia-tu-ha-noi.html) TL4.1, TL4.2a, TL4.2b

Đề: Mảnh vườn nhà cô An có dạng hình chữ nhật với chiều dài là 17 m, chiều rộng là 10 m. Cô An sử dụng một phần diện tích của mảnh vườn để trồng hoa, phần diện tích này có dạng hình thang cân với các kích thước cho trong hình vẽ.

| ý | hỏi | mảnh | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|
| a | Tính chu vi mảnh vườn hình chữ nhật nhà cô An. | H4 | `54` | `27` QUEN_NHAN_2; `170` DT_THAY_CHU_VI |
| b | Tính chiều cao của hình thang cân (phần trồng hoa). | H4 | `4` | `5` CANH_BEN_LAM_CAO; `6` DOAN_TREN_LAM_CAO; `10` CHIEU_RONG_LAM_CAO |
| c | Tính diện tích phần đất trồng hoa. | H4 | `40` | `80` QUEN_CHIA_2; `50` CANH_BEN_LAM_CAO; `60` DOAN_TREN_LAM_CAO |
| d | Tính số tiền cô An cần để trồng hoa, biết rằng chi phí trồng 1 m² hoa là 100 000 đồng. | H5 | `4000000` | `17000000` DUNG_CA_VUON; `5400000` NHAN_CHU_VI |

Đổi cho máy: Giữ đề Ngô Gia Tự; tách thêm ý "chiều cao hình thang" (hướng dẫn chấm cho 0,25 riêng dòng tính chiều cao) để biết sai ở suy ra chiều cao hay ở công thức. Vòng 4: đổi chiều rộng vườn 9 m thành 10 m, nên đoạn từ cạnh trên xuống đáy nhỏ là 6 m (khác cạnh bên 5 m): hình gốc có hai nhãn "5 m" dễ lấy nhầm; giờ mỗi số đo sai làm chiều cao ra một đáp số riêng (5, 6, 10). Vòng 5: hai khoảng hai bên đáy lớn đổi 4 m → 2 m (nhãn 4 m trùng đáp số chiều cao 4 m: lấy nhầm nhãn vẫn được chấm đúng, bài học 4); đáy lớn 13 m, đáy nhỏ 7 m, cạnh bên vẫn 5 m.

Kiểu hỏng: H1: đáy lớn không ghi trên hình (em suy ra 17 − 4 − 4 = 9); nếu hình gốc ghi 9 m thì chị cho ghi thêm. · H3: ý b tách lỗi chọn sai chiều cao khỏi lỗi công thức ở ý c; vòng 4: cạnh bên (5 m) và đoạn phía trên (6 m) là hai mã riêng.

Kiểm tra: Vòng 5 (python): (17 + 10)·2 = 54; chiều cao 10 − 6 = 4; cạnh bên √(3² + 4²) = 5; đáy lớn 17 − 2 − 2 = 13, đáy nhỏ 7; (13 + 7)·4 : 2 = 40; 40·100 000 = 4 000 000. Sai: 27, 170; 5, 6, 10; 80, 50, 60; 17 000 000, 5 400 000 — khác nhau, khác đáp án.

Sửa vòng 4 (16/12): đổi chiều rộng vườn 9 → 10 m, đoạn phía trên đáy nhỏ 5 → 6 m (cạnh bên giữ 5 m), để hình không còn hai nhãn 5 m; đáp số mới 54 m, 4 m, 24 m², 2 400 000 đồng; thêm mã DOAN_TREN_LAM_CAO.

Sửa vòng 5 (16/12 tự kiểm): đổi hai khoảng hai bên 4 m → 2 m (E(2; 0), F(15; 0), G(5; 4), H(12; 4)): đáy lớn 13 m, đáy nhỏ 7 m; ý c 40 m² (sai 80, 50, 60), ý d 4 000 000 đồng (sai 17 000 000, 5 400 000); ý a, b không đổi; hình: thêm hai điểm ẩn làm lề để nhãn "2 m", "10 m" không bị cắt mép khung.

### B4-03 · loi-di-chu-L-tien-lai (giu-nguyen, 3 phút)

Nguồn: [Đề kiểm tra cuối kì 1 Toán 6, Phòng GD&ĐT Quốc Oai](https://thcs.toanmath.com/2025/01/de-cuoi-ki-1-toan-6-nam-2024-2025-phong-gddt-quoc-oai-ha-noi.html) TL5a, TL5b, TL5c

Đề: Nhà bác Hoa có một mảnh vườn hình chữ nhật có chiều dài 25 m, chiều rộng 15 m. Bác làm lối đi rộng 2 m như hình vẽ. Phần đất còn lại bác Hoa để trồng cà chua.

| ý | hỏi | mảnh | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|
| a | Tính diện tích mảnh vườn. | H4 | `375` | `80` CHU_VI_THAY_DT; `40` NUA_CHU_VI |
| b | Tính diện tích phần vườn trồng cà chua. | H5 | `299` | `295` TRU_TRUNG_GOC; `231` TRU_HAI_PHIA |
| c | Biết mỗi m² chi phí trồng cà chua hết 15 000 đồng, mỗi m² thu hoạch bán được 25 000 đồng. Tính số tiền lãi bác Hoa thu được từ phần vườn trồng cà chua (tiền lãi là hiệu doanh thu và tổng chi phí). | H5 | `2990000` | `7475000` DOANH_THU; `3750000` DUNG_CA_VUON |

Đổi cho máy: Giữ nguyên đề; ba ý như đề.

Kiểu hỏng: H1: hình ghi rõ lối đi chạy dọc cạnh trên và cạnh phải (một dải mỗi chiều), tránh hiểu thành lối đi bao quanh. · H6: lối đi chữ L, khác B4-05 (bồn ở góc) và B4-01 (hình bình hành).

Kiểm tra: Python: 25·15=375; 23·13=299 = 375 − (50+30−4); bẫy 295, 231; lãi 10000·299 = 2 990 000.

Sửa vòng 5 (16/12 tự kiểm): hình: "Cà chua" dời vào giữa phần trồng (11,5; 6,5); thêm hai điểm ẩn làm lề để nhãn "15 m", "2 m" không bị cắt mép khung.

### B4-04 · lat-gach-doi-don-vi (giu-nguyen, 3 phút)

Nguồn: [Đề giữa HK1 Toán 6, THCS Thiên Lộc (xã Thiên Lộc)](https://thcs.toanmath.com/2026/11/de-giua-hoc-ki-1-toan-6-nam-2026-2027-truong-thcs-thien-loc-ha-noi.html) TL5a, TL5b, TL5c

Đề: Một nền nhà hình chữ nhật có chiều dài 24 m và chiều rộng kém chiều dài 16 m. Người ta lát nền nhà bằng những viên gạch hoa hình vuông cạnh 4 dm (coi diện tích mạch nối giữa các viên gạch không đáng kể). Giá mỗi viên gạch là 40 000 đồng.

| ý | hỏi | mảnh | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|
| a | Tính diện tích nền nhà. | H4 | `192` m² | `384` CHIEU_RONG_LA_16; `64` CHU_VI |
| b | Cần dùng bao nhiêu viên gạch để lát kín nền nhà? | H5 | `1200` viên | `12` KHONG_DOI_DON_VI; `4800` DT_VIEN_BANG_CANH; `120` DOI_SAI_M2_DM2 |
| c | Tính số tiền mua gạch để lát nền nhà đó. | N2 | `48000000` đồng | `7680000` NHAN_DIEN_TICH |

Đổi cho máy: Giữ nguyên đề; ý a chỉ hỏi diện tích (chiều rộng, chu vi bỏ vì không đo thêm mảnh mới). Đề không có hình.

Kiểu hỏng: H3: ý b là bước có hai lỗi hay gặp (đổi m² sang dm², diện tích viên gạch); ba mã lỗi ra ba đáp số khác nhau. · Số thập phân là HK2, nên chọn đề này (cạnh 4 dm, đổi sang dm² ra số nguyên) thay cho đề gạch 50 cm (phải dùng 0,25 m²).

Kiểm tra: Python: 24−16=8; 24·8=192; 19200:16=1200; 1200·40000 = 48 000 000; bẫy 12, 4800, 120, 7 680 000.

### B4-05 · bon-hoa-goc-tru-phan-con-lai (giu-nguyen, 2.5 phút)

Nguồn: [Đề giữa HK1 Toán 6, THCS Trịnh Thế Xương](https://thcs.toanmath.com/2026/11/de-giua-ki-1-toan-6-nam-2026-2027-truong-thcs-trinh-the-xuong-ha-noi.html) TL4a, TL4b, TL4c

Đề: Một mảnh vườn hình chữ nhật có chiều dài 20 m và chiều rộng 12 m. Người ta xây 4 bồn hoa hình vuông bằng nhau ở 4 góc vườn, mỗi bồn hoa có cạnh dài 2 m. Phần đất còn lại dùng để trồng cỏ.

| ý | hỏi | mảnh | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|
| a | Tính diện tích của cả mảnh vườn hình chữ nhật. | H4 | `240` | `64` CHU_VI; `32` NUA_CHU_VI |
| b | Tính diện tích phần đất dùng để trồng cỏ. | H5 | `224` | `232` BON_CANH_NHAN_2; `236` TRU_MOT_BON |
| c | Chi phí trồng 1 m² cỏ là 45 000 đồng. Tính tổng số tiền cần dùng để trồng cỏ cho phần đất còn lại đó. | H5 | `10080000` | `10800000` DUNG_CA_VUON |

Đổi cho máy: Giữ nguyên đề.

Kiểu hỏng: H2: đáp án sai 232 (4.2 = 8) gộp lỗi "lấy cạnh nhân 4" và "cạnh nhân 2"; cả hai đều là không bình phương cạnh.

Kiểm tra: Python: 20·12=240; 240−4·4=224; 224·45000 = 10 080 000; bẫy 232, 236, 10 800 000.

Sửa vòng 5 (16/12 tự kiểm): hình: nhãn "2 m" chuyển sang cạnh trên của bồn hoa góc trái (đặt ngoài vườn, không đè bồn); thêm hai điểm ẩn làm lề để "12 m" không bị cắt.

### B4-06 · rao-coc-nua-chi-phi (doi-so, 3.5 phút) · CHỈ TỰ LUYỆN

Nguồn: [Đề cuối HK1 Toán 6, THCS Giang Biên (phường Việt Hưng)](https://thcs.toanmath.com/2026/01/de-cuoi-ki-1-toan-6-nam-2025-2026-truong-thcs-giang-bien-ha-noi.html) TL5.1, TL5.2

Đề: Một miếng đất có dạng hình thang cân, đáy nhỏ 10 m, đáy lớn 16 m, mỗi cạnh bên 5 m, chiều cao 4 m (hình vẽ). Người ta rào kín xung quanh miếng đất: đóng một cọc ở mỗi đỉnh, các cọc dọc hàng rào cách đều nhau 1 m, và đan nứa giữa các cọc. Biết rằng mỗi mét hàng rào cần 3 cây nứa. Giá 1 cây nứa là 3000 đồng. Giá 1 cọc rào là 5000 đồng.

| ý | hỏi | mảnh | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|
| a | Tính diện tích miếng đất. | H4 | `52` | `104` QUEN_CHIA_2; `65` CANH_BEN_LAM_CAO |
| b | Tính chu vi miếng đất. | H4 | `36` | `31` QUEN_CANH_BEN; `26` CHI_HAI_DAY |
| c | Cần bao nhiêu cọc rào? | H5 | `36` | `37` COC_DUONG_HO; `40` COC_DINH_DEM_HAI_LAN |
| d | Tính tổng chi phí mua cọc và nứa để rào quanh miếng đất. | H5 | `504000` | `288000` QUEN_3_CAY_NUA; `180000` QUEN_TIEN_NUA |

Đổi cho máy: Vòng 2: đề gốc Giang Biên (đáy 10 m, 15 m, cạnh bên 8 m, cao 6 m) không nhất quán (cạnh bên đúng ra 6,5 m). Đổi số: đáy nhỏ 10 m, đáy lớn 16 m, cao 4 m, cạnh bên 5 m (3² + 4² = 5²). Ghi rõ cách đóng cọc (có cọc ở mỗi đỉnh, cọc cách đều 1 m dọc hàng rào khép kín) để chỉ có một cách đếm. Giữ đơn giá của đề. Tách chu vi → số cọc → tổng chi phí.

Kiểu hỏng: H1 (vòng 2): số liệu nhất quán (3-4-5); đề nói rõ có cọc ở mỗi đỉnh và cọc cách đều 1 m dọc hàng rào khép kín, nên chỉ có một cách đếm (36). · H6: rào/cọc, khác các bài diện tích còn lại.

Kiểm tra: Python: (16−10)/2 = 3, 3² + 4² = 5²; (10+16)·4:2 = 52; chu vi 36; số cọc trên đường khép kín = 36 : 1 = 36; 36·5000 + 36·3·3000 = 504 000; bẫy 104, 65, 31, 26, 37, 40, 288 000, 180 000.

Sửa vòng 4 (16/12): founder chuyển sang tự luyện, bỏ khỏi bài chẩn đoán

## Nguồn đã đọc

- [Đề HK1 Toán 6 (bản Kết nối tri thức), Cụm chuyên môn số 14 Hà Nội](https://thcs.toanmath.com/2025/12/de-hoc-ky-1-toan-6-nam-2025-2026-cum-chuyen-mon-so-14-ha-noi.html) · nguyen-van · HK1 2025-2026; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=cao); biểu điểm: có
- [Đề HK1 Toán 6, xã Đông Anh (Phòng Văn hóa - Xã hội)](https://thcs.toanmath.com/2025/12/de-hoc-ki-1-toan-6-nam-2025-2026-xa-dong-anh-ha-noi.html) · nguyen-van · HK1 2025-2026; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=cao); biểu điểm: có
- [Đề cuối HK1 Toán 6, THCS Giang Biên (phường Việt Hưng)](https://thcs.toanmath.com/2026/01/de-cuoi-ki-1-toan-6-nam-2025-2026-truong-thcs-giang-bien-ha-noi.html) · nguyen-van · HK1 2025-2026; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=cao); biểu điểm: có
- [Đề cuối HK1 Toán 6, THCS Hát Môn (xã Hát Môn)](https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ki-1-toan-6-nam-2025-2026-truong-thcs-hat-mon-ha-noi.html) · nguyen-van · HK1 2025-2026; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=cao); biểu điểm: có
- [Đề cuối HK1 Toán 6, THCS Lê Ngọc Hân](https://thcs.toanmath.com/2026/01/de-hoc-ky-1-toan-6-nam-2025-2026-truong-thcs-le-ngoc-han-ha-noi.html) · nguyen-van · HK1 2025-2026; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=cao); biểu điểm: có
- [Đề cuối HK1 Toán 6, THCS Ngô Gia Tự (phường Việt Hưng)](https://thcs.toanmath.com/2026/01/de-cuoi-ki-1-toan-6-nam-2025-2026-truong-thcs-ngo-gia-tu-ha-noi.html) · nguyen-van · HK1 2025-2026; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=cao); biểu điểm: có
- [Đề cuối HK1 Toán 6, THCS Ngô Sĩ Liên (phường Cửa Nam)](https://thcs.toanmath.com/2025/12/de-cuoi-hoc-ki-1-toan-6-nam-2025-2026-truong-thcs-ngo-si-lien-ha-noi.html) · nguyen-van · HK1 2025-2026; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=cao); biểu điểm: có
- [Đề cuối HK1 Toán 6, THCS Ngọc Lâm (phường Bồ Đề)](https://thcs.toanmath.com/2026/01/de-hoc-ki-1-toan-6-nam-2025-2026-truong-thcs-ngoc-lam-ha-noi.html) · nguyen-van · HK1 2025-2026; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=trung-binh); biểu điểm: không
- [Đề cuối HK1 Toán 6, THCS Ngọc Thụy (phường Bồ Đề)](https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ki-1-toan-6-nam-2025-2026-truong-thcs-ngoc-thuy-ha-noi.html) · nguyen-van · HK1 2025-2026; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=trung-binh); biểu điểm: không
- [Đề cuối HK1 Toán 6, THCS Ái Mộ (phường Bồ Đề)](https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ki-1-toan-6-nam-2025-2026-truong-thcs-ai-mo-ha-noi.html) · nguyen-van · HK1 2025-2026; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=cao); biểu điểm: có
- [Đề cuối HK1 Toán 6, THCS Đỗ Ngọc Du (xã Đại Thanh)](https://thcs.toanmath.com/2026/01/de-hoc-ki-1-toan-6-nam-2025-2026-truong-thcs-do-ngoc-du-ha-noi.html) · nguyen-van · HK1 2025-2026; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=cao); biểu điểm: có
- [Đề kiểm tra cuối kì 1 Toán 6, Phòng GD&ĐT Quốc Oai](https://thcs.toanmath.com/2025/01/de-cuoi-ki-1-toan-6-nam-2024-2025-phong-gddt-quoc-oai-ha-noi.html) · nguyen-van · HK1 2024-2025; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=cao); biểu điểm: có
- [Đề kiểm tra cuối kì I Toán 6, Phòng GD&ĐT huyện Chương Mỹ](https://thcs.toanmath.com/2024/12/de-cuoi-ki-1-toan-6-nam-2024-2025-phong-gddt-chuong-my-ha-noi.html) · nguyen-van · HK1 2024-2025; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=cao); biểu điểm: có
- [Đề kiểm tra học kì 1 Toán 6, THCS Phan Đình Giót (Thanh Xuân)](https://thcs.toanmath.com/2025/01/de-hoc-ki-1-toan-6-nam-2024-2025-truong-thcs-phan-dinh-giot-ha-noi.html) · nguyen-van · HK1 2024-2025; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=cao); biểu điểm: có
- [Đề giữa HK1 Toán 6, THCS Phú Diễn – Phân hiệu 2 (phường Phú Diễn)](https://thcs.toanmath.com/2026/11/de-giua-hoc-ki-1-toan-6-nam-2026-2027-truong-thcs-phu-dien-ha-noi.html) · nguyen-van · GK1 2026-2027; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=cao); biểu điểm: có
- [Đề giữa HK1 Toán 6, THCS Thiên Lộc (xã Thiên Lộc)](https://thcs.toanmath.com/2026/11/de-giua-hoc-ki-1-toan-6-nam-2026-2027-truong-thcs-thien-loc-ha-noi.html) · nguyen-van · GK1 2026-2027; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=cao); biểu điểm: có
- [Đề giữa HK1 Toán 6, THCS Trịnh Thế Xương](https://thcs.toanmath.com/2026/11/de-giua-ki-1-toan-6-nam-2026-2027-truong-thcs-trinh-the-xuong-ha-noi.html) · nguyen-van · GK1 2026-2027; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=cao); biểu điểm: có
- [Đề giữa HK1 Toán 6, Trường TH và THCS Tây Hồ (phường Tây Hồ)](https://thcs.toanmath.com/2026/11/de-giua-hoc-ki-1-toan-6-nam-2026-2027-truong-th-thcs-tay-ho-ha-noi.html) · nguyen-van · GK1 2026-2027; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=cao); biểu điểm: có
- [Đề giữa HK1 Toán 6, Trường TH&THCS Tiên Dương (phân hiệu THCS)](https://thcs.toanmath.com/2026/11/de-giua-ky-1-toan-6-nam-2026-2027-truong-ththcs-tien-duong-ha-noi.html) · nguyen-van · GK1 2026-2027; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=cao); biểu điểm: có

Mọi câu trích nguyên văn qua `toan6/research/de.json` (37 đề, chép từ PDF/ảnh toanmath); `nguyen-van-anh` = đề ảnh được chép lại (de.json ghi tin cậy trung bình). Số đếm dạng bài: `toan6/research/DE-HK1-HANOI.md` §1.3 (24 đề cuối HK1: Bài 1 24/24, Bài 2 23/24, Bài 3 24/24 gồm ƯCLN 11 và BCNN 13 luôn kèm khoảng, Bài 4 23/24). Không đọc lại URL trong đợt này.

## Kiểm tra
Tự giải lại bằng Python: `/tmp/t6/gen_bai.py`, `gen_bai2.py` (97 phép kiểm vòng 1) và `patch_bai.py` (vòng 2: hình học 3-4-5, số cọc, diện tích, BCNN/ƯCLN, A khác nhau). Mọi đáp án sai khác đáp án đúng và khác nhau; phương án choice chứa đáp án. Không có câu đề nào dùng chung giữa bai và tb. Kiểm tra chéo giải mù (vòng 1): đáp án Phần 2 khớp hết.

## Vòng 2 (sau kiểm tra chéo giải mù)
| Vấn đề | Sửa |
|---|---|
| B4-06 số liệu không nhất quán (cạnh bên phải là 6,5 m); số cọc 41/42 | Đổi số: đáy 10 m, 16 m, cao 4 m, cạnh bên 5 m; đề ghi "đóng một cọc ở mỗi đỉnh, các cọc dọc hàng rào cách đều 1 m": 36 cọc; bẫy 37 (đường hở), 40 (đếm cọc ở đỉnh hai lần) |
| B3 lộ: ý b gọi tên BCNN/ƯCLN; phương án có chữ "khoảng" bị loại ở bài ƯCLN | Ý a lưới 2×2 bội/ước × nhỏ nhất-lớn nhất/không nhất thiết, không nhắc khoảng; ý b bài BC nêu cả hai tên, thêm mã TINH_UCLN |
| B4-01 hoa và cỏ cùng 60 m²; nhãn "Trồng hoa" trên cạnh | Đổi số (đáy hình bình hành 4 m): hoa 40, cỏ 80, tiền 2 400 000; nhãn đặt ở điểm ẩn trong hình |
| B1-04 nhãn biểu thức lệch | Đánh lại a), b), c) |
| B1-03b và B1-04b cùng A = 100 | B1-03b: 68.49 → 68.39, A = 90 |
| Ô nhiều giá trị | Ghi rõ "cách nhau bởi dấu ;", chap_nhan đủ |
| Máy tính cầm tay ở B1 | Chị chốt: đề ghi không dùng máy tính; giữ như đề thật |

## Vấn đề mở (cần chị chốt)
1. B4-01, B4-06, B1-03 nay là `doi-so` (đề gốc trùng đáp số / lệch số liệu).
2. B3 ý c (ba số theo thứ tự) có thể đổi sang ba ô có nhãn nếu giao diện hỗ trợ.
3. Giao diện cần: nút "Không có giá trị nào" ở mọi câu tìm x; ô `two` có nhãn; chấm tập hợp không theo thứ tự.
4. Phần 2 và Phần 3 (tb) không dùng chung câu đề.

## Vòng 3 (chị duyệt: Phần 2 không có comment)
- Chị chốt em chỉ gõ số. Rà lại cả 63 ý: mọi ý `ans`/`two` có đáp án là số; mọi ý cần chữ hoặc biểu thức (bỏ ngoặc, chọn cách làm Bài 3) đã là `choice`. B2-03b dùng nút "Không có giá trị nào" (bấm, không gõ).
- 9 ý nhiều số (B1-01a, B1-03a, B2-02b, B2-04b/c, B2-05b/c, B3-04c, B3-05c) thêm vào `chap_nhan` dạng gõ bằng dấu phẩy ("24, 36, 48", "24,36,48", có/không { } với tập hợp).

## Vòng 4 (16/12, sau giải mù lại 117 câu: `toan6/review/GIAI-MU-2026-12-16.md`)
| Câu | Đã sửa |
|---|---|
| B3-01 | viết lại phương án ý a: 4 khẳng định "x là …" (một bội chung / bội chung nhỏ nhất / một ước chung / ước chung lớn nhất), không chú thích, hỏi điều suy ra từ điều kiện chia đội (x = 540 nên "bội chung nhỏ nhất" sai rõ). |
| B3-02 | viết lại phương án ý a bằng lời "chia hết" (x chia hết cho cả ba / ba số chia hết cho x / x bằng BCNN / x bằng ƯCLN), lưới 2×2, cùng độ dài, bỏ chú thích. |
| B3-03 | viết lại phương án ý a: 5 khẳng định ngắn (bội chung / BCNN / ước chung / ƯCLN / chia hết cho tổng số chỗ), bộ riêng của bài, bỏ chú thích. |
| B3-04 | viết lại ý a: hỏi về một số phần thưởng chia được (chưa cần nhiều nhất), 6 khẳng định kí hiệu (p ∈ ƯC / p = ƯCLN / p ∈ BC / p = BCNN / p ∈ B(tổng) / p = tổng), để chữ "nhiều nhất" không chỉ ra ƯCLN; bỏ chú thích. |
| B3-05 | viết lại ý a: hỏi tập tất cả số túi chia được (chưa cần nhiều nhất), 6 phương án ngắn (ước chung / số chia hết cho cả ba / chỉ ƯCLN / chỉ BCNN / ước của tổng / ước của tích); bỏ chú thích; chữ "nhiều nhất" không chỉ ra đáp án. |
| B4-02 | đổi chiều rộng vườn 9 → 10 m, đoạn phía trên đáy nhỏ 5 → 6 m (cạnh bên giữ 5 m), để hình không còn hai nhãn 5 m; đáp số mới 54 m, 4 m, 24 m², 2 400 000 đồng; thêm mã DOAN_TREN_LAM_CAO. |
| B2-03 | ý b đổi 2².3 + 20 thành 2².3 + 52 để x = 1 ≠ 0; viết số mũ bằng <sup> (cả câu c); đáp án sai mới 3, 0, NONE. |
| B4-06 | founder chuyển sang tự luyện, bỏ khỏi bài chẩn đoán |

- Ý a Bài 3: mỗi bài một bộ phương án riêng, ngắn, cùng độ dài, không chú thích trong ngoặc. Bài BC hỏi "từ điều kiện … suy ra khẳng định nào" về số thật của bài (nên "x là BCNN" sai rõ vì đáp số nằm trong khoảng); bài ƯCLN hỏi về MỘT số phần chia được, chưa cần nhiều nhất (nên chữ "nhiều nhất" của đề không chỉ ra ƯCLN; "nhiều nhất" đo ở ý b).
- Thử đoán theo hình thức sau khi sửa (`/tmp/fix6/guess.mjs`: giống các phương án khác nhất / dài nhất / lạc nhất / ngắn nhất): cả 5 ý a đều trượt.
- B4-06: founder chốt chuyển sang tự luyện. Câu vẫn giữ trong `bai.json` với `"chi_tu_luyen": true`; `build.mjs` bỏ qua câu này khi sinh `bank6data.js`. BAI:B4 còn 5 câu (B4-01…05) cho câu đầu và câu hỏi lại.
- `toan6/web/test.mjs`: số ý `ans` 106 → 102 (đúng 4 ý của B4-06), đã ghi chú trong test.

## Vòng 5 (16/12, tech team tự kiểm: `toan6/review/TU-KIEM-2026-12-16.md`, QUYET-DINH 3f)
| Câu | Đã sửa |
|---|---|
| B2-02 | A10: bỏ "(gõ các giá trị cách nhau bởi dấu ;)" chỉ có ở ý nhiều giá trị (lộ số nghiệm); web có lời nhắc gõ chung ở mọi ô. |
| B2-03 | đổi "^" thô trong loi_giai và lo_hong ý b sang <sup>. |
| B2-04 | A10: bỏ "(gõ các giá trị cách nhau bởi dấu ;)" chỉ có ở ý nhiều giá trị (lộ số nghiệm); web có lời nhắc gõ chung ở mọi ô. |
| B2-05 | A10: bỏ "(gõ các giá trị cách nhau bởi dấu ;)" chỉ có ở ý nhiều giá trị (lộ số nghiệm); web có lời nhắc gõ chung ở mọi ô. |
| B3-04 | viết lại ý a ngắn, cụ thể: "chia đều được … vào p phần thưởng khi nào?", 5 điều kiện kí hiệu tập hợp (ƯC ba số / BC ba số / ƯC bỏ sót vở / BC bỏ sót vở / B của tổng), không có chữ "nhất"; bỏ các phương án "= ƯCLN", "= BCNN", "= tổng". |
| B3-05 | viết lại ý a ngắn, cụ thể: "chia đều được … vào t túi khi nào?", 5 phương án bằng lời "… chia hết cho t" (ba số / bỏ sót bóng xanh / chỉ bóng xanh / tổng / t chia hết cho cả ba), không có chữ "nhất", khác bộ C7-02 (kí hiệu ⋮) và B3-04 (kí hiệu tập hợp). |
| B4-01 | hình: bỏ nhãn tổng "12 m" ở cạnh dưới (chồng "8 m", "4 m"; đề đã cho 12 m); nhãn vùng rút thành "Hoa"/"Cỏ" và dời Q(3; 2), R(9; 8) để cách nét ≥ 1 đơn vị. |
| B4-02 | đổi hai khoảng hai bên 4 m → 2 m (E(2; 0), F(15; 0), G(5; 4), H(12; 4)): đáy lớn 13 m, đáy nhỏ 7 m; ý c 40 m² (sai 80, 50, 60), ý d 4 000 000 đồng (sai 17 000 000, 5 400 000); ý a, b không đổi; hình: thêm hai điểm ẩn làm lề để nhãn "2 m", "10 m" không bị cắt mép khung. |
| B4-03 | hình: "Cà chua" dời vào giữa phần trồng (11,5; 6,5); thêm hai điểm ẩn làm lề để nhãn "15 m", "2 m" không bị cắt mép khung. |
| B4-05 | hình: nhãn "2 m" chuyển sang cạnh trên của bồn hoa góc trái (đặt ngoài vườn, không đè bồn); thêm hai điểm ẩn làm lề để "12 m" không bị cắt. |

- A10: bỏ lời nhắc cách gõ riêng ở ý nhiều giá trị (B2-02, B2-04, B2-05); web có lời nhắc chung ở mọi ô.
- Ý a Bài 3 (B3-04, B3-05) và C7-02 nay hỏi "chia đều được … khi nào?" với ba bộ phương án khác nhau (kí hiệu ⋮ / kí hiệu tập hợp / lời); thử đoán theo hình thức đều trượt.
- Hình B4-01, B4-03, B4-05, B4-02: nhãn vùng cách nét ≥ 1 đơn vị, bỏ nhãn tổng chồng nhãn thành phần, thêm điểm ẩn làm lề để nhãn không bị cắt. Đã xem lại bằng figPts + rsvg-convert (/tmp/fix6/render.mjs).
- Không đổi số các câu chẩn đoán trùng đề luyện (QUYET-DINH 3f: đề luyện sẽ đổi số).
