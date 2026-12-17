# Phần 2 · Bài kiểu đề (nhóm bai) · Toán 8 HK1 Hà Nội (Kết nối tri thức)

Soạn 16/12/2026, sửa vòng 3 (16/12, dò gốc). File gốc `bai.json` (file này sinh từ đó bằng `/tmp/t8-bai/build.py`). Được dùng máy tính cầm tay.

## Vai trò mới (vòng 3, founder 16/12 21h: dò gốc, ≤ 30 phút, từ gốc lên)
Bài kiểu đề **không còn là nơi phát hiện lỗ hổng từng mảnh** (Phần 1 làm việc đó, từ gốc lên theo `do_thi.json`). Một bài BAI:TLk chỉ được hỏi khi em đã qua mọi mảnh trong `bai[].can`; bài đo **ghép được các kỹ năng** trong một câu kiểu đề. Vì vậy mỗi bài ngắn: **2–3 ý, `phut` = 2**, mỗi ý ghép ít nhất hai mảnh (trường `manh_ghep`; `manh` vẫn là mảnh chính để báo cáo).

| Vị trí | Tên hiện cho em | `can` (do_thi.json) | Bài | Ý | Mỗi ý ghép |
|---|---|---|---|---|---|
| TL1 | Bài 1 · Rút gọn biểu thức | H1, H2, D3 | 3 | 2 | rút gọn biểu thức có bình phương một tổng/hiệu và hiệu hai bình phương (hoặc nhân đơn thức với đa thức) + bỏ ngoặc, thu gọn |
| TL2 | Bài 2 · Phân tích đa thức thành nhân tử, tìm x | P3, P4 | 3 | 3 | a nhóm + hằng đẳng thức (alg nhan-tu); b1 vế trái dạng tích (hằng đẳng thức / nhân tử chung); b2 tập nghiệm (một ô) |
| TL3 | Bài 3 · Dữ liệu: đọc biểu đồ rồi tính | S23 | 3 | 2 | vòng 5: a đọc biểu đồ/bảng (tổng hoặc một số), b phần trăm (so với cái gì); số nhỏ, không làm tròn |
| TL5 | Bài 5 · Đo đạc thực tế | L1 | 3 | 1 | vòng 5 (tách từ TL3 cũ): Thalès thực tế có hình, lập tỉ lệ từ hình + tính độ dài; số nhỏ, đáp số nguyên |
| TL4 | Bài 4 · Hình học | T5, T4 | 3 | 3 | a chọn dấu hiệu hình chữ nhật (phân biệt với dấu hiệu qua hình bình hành, bẫy cố định); b sắp xếp chứng minh hình chữ nhật (góc vuông + lí do → kết luận → tính chất); c chọn dấu hiệu hình bình hành của ý b |

Tổng 12 bài, 30 ý; mỗi lần chẩn đoán tối đa 4 bài × 2 phút = 8 phút, chỉ khi các nhánh tương ứng đã qua.

## Nguồn vẫn là đề thật
- TL1-01 Amsterdam 25 Bài 1.1b; TL1-02 Phan Chu Trinh (Ba Đình) 24 I.2 (bỏ phần chia) + Giảng Võ 2 24 I.1; TL1-03 Phan Chu Trinh (Giảng Võ) 25 I.1 + Thực Nghiệm 26 I.1a.
- TL2-01 Tân Triều 25 Câu 2 (1b, 2b); TL2-02 Nguyễn Trường Tộ 25 (1c, 2b); TL2-03 Lương Thế Vinh 25 (1b, TN3 đổi thành gõ).
- TL3-01 Lương Thế Vinh 25 Bài 3; TL3-02 Chương Mỹ 24 Câu 4A.1; TL3-03 Thực Nghiệm 26 Bài III. TL5-01 Tân Triều 25 Câu 4.1; TL5-02 Chương Mỹ 24 Câu 4A.2; TL5-03 Phan Chu Trinh (Giảng Võ) 25 III.1 (vòng 5: tách từ TL3 cũ).
- TL4-01 Lý Sơn 25 Bài 4; TL4-02 Giảng Võ 2 giữa kì 26 Bài IV; TL4-03 Thanh Trì 24 Bài 4.1.

## Đổi gì so với đề gốc (giữ từ vòng 1–2)
- Hỏi biểu thức thay vì giá trị máy bấm ra; tìm x gõ vế trái dạng tích + tập nghiệm một ô (chỉ đo "ra đúng kết quả").
- TL3: AB thêm "(làm tròn kết quả đến hàng phần mười của mét)"; Thalès chỉ tỉ số trên hai cạnh (KNTT không có hệ quả). Hình TL3-03 không đúng tỉ lệ (tránh chữ đè). TL3-02 hình ghi "hồ".
- TL4: "là hình gì" đổi thành "chứng minh là …"; TL4-01, TL4-03 ý a thêm "từ đó suy ra AH = MN / DM = KN" (như Giảng Võ 2 cùng khuôn) để bước sắp xếp đo được "tính chất chỉ dùng sau dấu hiệu". Tên đỉnh, góc: chọn, chưa gõ.
- Ý order chấm theo `phu_thuoc`: nhận mọi thứ tự hợp lệ (`so_thu_tu_hop_le`, `cham_order`).

## Vấn đề mở cho chị
1. Bài kiểu đề giờ chỉ ~8 phút trong 30 phút: nếu em hổng gốc sớm thì phần này không được hỏi (đúng thiết kế dò gốc). Kết quả "qua mảnh nhưng hỏng bài ghép" là thông tin mới cần hiển thị riêng trong báo cáo.
2. TL1-01 ý b (B = 5, hằng số) máy CALC bấm ra; ý a có biến mới là ý đo chính. Nếu chị muốn mọi ý đều là biểu thức có biến thì đổi TL1-01 sang câu khác.
3. TL3 ý b bỏ bước chọn tỉ lệ thức: sai ở đây không tách được lập tỉ lệ sai hay tính sai (đáp án sai có mã vẫn chỉ ra phần lớn). Chị xem có giữ lại bước chọn không (thêm ~30 giây).
4. TL4 ý a nhận hai đáp án (ba góc vuông; hình bình hành có một góc vuông). Danh sách dấu hiệu là danh sách cố định (KIEN-THUC 4.3), nên "ba góc vuông" luôn là phương án ngắn nhất.
5. Hộp đồ nghề và "Lấy từ đâu" không còn trong bài chẩn đoán (chỉ còn ở `y_bo_vong3` cho bài dẫn/tự luyện); đề xuất gộp danh sách "Lấy từ đâu" (10 mục) của vòng 2 vẫn chờ chị chốt khi làm bài dẫn.
6. TL4-01 nguồn Lý Sơn (bộ sách "không rõ"), TL4-02 đề giữa kì: như vòng 1.
7. `node --test toan8/web/test-adapt.mjs`: xem báo cáo (lỗi hiện có nằm ở mảnh T3 của kc_hinh, không thuộc nhóm bai).

## Kiểm tra
- Mọi ý `alg` chạy qua `gradeAlg` thật (`/tmp/t8-bai/check.mjs`); `/tmp/t8-bai/validate.py` (mã dạng/mảnh, phương án, đoán theo hình thức, order); tập nghiệm kiểm bằng sympy; toạ độ hình `/tmp/t8-bai/geo.py`.


## Danh sách bài

### TL1-01 · Rút gọn biểu thức · H1.rut-gon (phat-trien, 2 phút)

Nguồn: [Đề cuối HK1 Toán 8, THPT chuyên Hà Nội – Amsterdam](https://thcs.toanmath.com/2025/12/de-hoc-ky-1-toan-8-nam-2025-2026-truong-thpt-chuyen-ha-noi-amsterdam.html) TL1.1b

Đề trên máy: Rút gọn biểu thức: B = (3x + 2)² + (1 − 3x)(1 + 3x) − 12x.

| ý | hỏi | kiểu | mảnh ghép · dạng | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|---|
| a | Thu gọn (3x + 2)² + (1 − 3x)(1 + 3x). | alg | H1+H2+D3 · H1.rut-gon | `12x + 5` (thu-gon) | `5` BP_THIEU_2AB; `6x + 5` THIEU_HE_SO_2; `18x^2 + 12x + 3` HIEU_HAI_BP_DAO; `6x^2 + 12x + 5` BINH_PHUONG_QUEN_HE_SO |
| b | Rút gọn biểu thức B. | alg | H1+H2+D3 · H1.rut-gon | `5` (thu-gon) | `5 - 12x` BP_THIEU_2AB; `18x^2 + 3` HIEU_HAI_BP_DAO; `24x + 5` CONG_THAY_TRU |

Đổi gì: Amsterdam 2025-2026 Bài 1.1b, giữ nguyên biểu thức B (có cả bình phương một tổng và hiệu hai bình phương). Vì B rút gọn ra hằng số 5 (máy CALC bấm ra), ý a hỏi phần có biến: thu gọn (3x + 2)² + (1 − 3x)(1 + 3x); ý b hỏi B. Vòng 3: thay bài Thực Nghiệm (ý b có tổng hai lập phương, H4 không nằm trong mảnh cấu thành của TL1).

Trên giấy: Bài 1 2,0 điểm (hai biểu thức A, B và một câu nâng cao); trường không công bố hướng dẫn chấm.

Kiểu hỏng: Câu dạng đề (vòng 3, dò gốc): chỉ hỏi khi em đã qua H1, H2, D3 ở Phần 1; đo việc ghép hằng đẳng thức với bỏ ngoặc, thu gọn trong một biểu thức, không còn tách bước để tìm mảnh hổng. · Ý b có đáp số là hằng số 5: máy CALC bấm ra nếu em thay số; ý a (có biến) mới là ý đo chính. Ghi rõ: ý b chỉ đo 'ra đúng kết quả'.

Kiểm tra: Máy chấm thật (/tmp/t8-bai/check.mjs, toan8/web/src/poly8.js gradeAlg): a: gradeAlg(thu-gon) đúng + 0 chấp nhận ok; 4 đáp án sai ra đúng mã; b: gradeAlg(thu-gon) đúng + 0 chấp nhận ok; 3 đáp án sai ra đúng mã.

### TL1-02 · Rút gọn biểu thức · H1.rut-gon (ghep, 2 phút)

Nguồn: [Đề cuối HK1 Toán 8, THCS Phan Chu Trinh (Ba Đình)](https://thcs.toanmath.com/2024/12/de-hoc-ki-1-toan-8-nam-2024-2025-truong-thcs-phan-chu-trinh-ha-noi.html) TL1.2; [Đề cuối HK1 Toán 8, THCS Giảng Võ 2 (Ba Đình)](https://thcs.toanmath.com/2024/12/de-hoc-ky-1-toan-8-nam-2024-2025-truong-thcs-giang-vo-2-ha-noi.html) TL1.1

Đề trên máy: Rút gọn biểu thức: a) (x + y)² − (x − y)(x + y); b) A = (x − 2)² − x(x − 6).

| ý | hỏi | kiểu | mảnh ghép · dạng | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|---|
| a | Rút gọn biểu thức a). | alg | H1+H2+D3 · H1.rut-gon | `2xy + 2y^2` (thu-gon) | `2xy` CHI_DOI_DAU_DAU; `2y^2` BP_THIEU_2AB; `2x^2 + 2xy` HIEU_HAI_BP_DAO |
| b | Rút gọn biểu thức A. | alg | H1+D4+D3 · H1.rut-gon | `2x + 4` (thu-gon) | `-10x + 4` NHAN_SAI_DAU; `6x - 4` BP_THANH_HIEU_HAI_BP; `-2x + 4` TRU_SAI_KHI_THU_GON; `10x + 4` SAI_DAU_2AB |

Đổi gì: Ý a: Câu I.2 Phan Chu Trinh (Ba Đình) 2024-2025, giữ hai hằng đẳng thức, BỎ phần chia đa thức cho đơn thức (D5 không thuộc mảnh cấu thành của TL1; phần chia để tự luyện). Ý b: Bài I.1 Giảng Võ 2 (Ba Đình) 2024-2025, giữ nguyên.

Trên giấy: Phan Chu Trinh I.2: 'khai triển cho 0,5, rút gọn cho 0,25'. Giảng Võ 2 I.1: 1,0 điểm.

Kiểu hỏng: Câu dạng đề (vòng 3, dò gốc): chỉ hỏi khi em đã qua H1, H2, D3 ở Phần 1; đo việc ghép hằng đẳng thức với bỏ ngoặc, thu gọn trong một biểu thức, không còn tách bước để tìm mảnh hổng. · Kết quả là biểu thức chứa x: máy tính cầm tay không rút gọn được.

Kiểm tra: Máy chấm thật (/tmp/t8-bai/check.mjs, toan8/web/src/poly8.js gradeAlg): a: gradeAlg(thu-gon) đúng + 0 chấp nhận ok; 3 đáp án sai ra đúng mã; b: gradeAlg(thu-gon) đúng + 0 chấp nhận ok; 4 đáp án sai ra đúng mã.

### TL1-03 · Rút gọn biểu thức · H1.rut-gon (ghep, 2 phút)

Nguồn: [Đề cuối HK1 Toán 8, THCS Phan Chu Trinh (phường Giảng Võ)](https://thcs.toanmath.com/2025/12/de-hoc-ki-1-toan-8-nam-2025-2026-truong-thcs-phan-chu-trinh-ha-noi.html) TL1.1; [Đề thi HK1 Toán 8, Trường Thực Nghiệm KHGD – Đề số 2 (đề HK1 năm nay, thi sớm)](https://thcs.toanmath.com/2026/12/de-hoc-ky-1-toan-8-nam-2026-2027-truong-thuc-nghiem-khgd-ha-noi.html) TL1.1a

Đề trên máy: Rút gọn biểu thức: a) A = (1 − 4x)(1 + 4x) + 7(x² + 1); b) (x + 2)² − 4x.

| ý | hỏi | kiểu | mảnh ghép · dạng | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|---|
| a | Rút gọn biểu thức A. | alg | H2+D4+D3 · H1.rut-gon | `-9x^2 + 8` (thu-gon) | `3x^2 + 8` BINH_PHUONG_QUEN_HE_SO; `23x^2 + 6` HIEU_HAI_BP_DAO; `-9x^2 + 2` NHAN_THIEU |
| b | Rút gọn biểu thức b). | alg | H1+D3 · H1.rut-gon | `x^2 + 4` (thu-gon) | `x^2 - 4x + 4` BP_THIEU_2AB; `x^2 + 8x + 4` CONG_THAY_TRU; `x^2 - 2x + 4` THIEU_HE_SO_2 |

Đổi gì: Ý a: Bài I.1 Phan Chu Trinh (Giảng Võ) 2025-2026, giữ nguyên (hiệu hai bình phương + nhân đơn thức với đa thức). Ý b: Bài I.1a Thực Nghiệm 2026-2027, giữ nguyên (bình phương một tổng).

Trên giấy: Phan Chu Trinh (Giảng Võ) I.1: '= 1 − 16x² + 7x² + 7 = −9x² + 8' 0,5 + 0,25. Thực Nghiệm không có hướng dẫn chấm.

Kiểu hỏng: Câu dạng đề (vòng 3, dò gốc): chỉ hỏi khi em đã qua H1, H2, D3 ở Phần 1; đo việc ghép hằng đẳng thức với bỏ ngoặc, thu gọn trong một biểu thức, không còn tách bước để tìm mảnh hổng. · Kết quả là biểu thức chứa x: máy tính cầm tay không rút gọn được. · Ý b chỉ một hằng đẳng thức (ghép H1 với thu gọn D3); ý a ghép H2 với D4, D3.

Kiểm tra: Máy chấm thật (/tmp/t8-bai/check.mjs, toan8/web/src/poly8.js gradeAlg): a: gradeAlg(thu-gon) đúng + 0 chấp nhận ok; 3 đáp án sai ra đúng mã; b: gradeAlg(thu-gon) đúng + 0 chấp nhận ok; 3 đáp án sai ra đúng mã.

### TL2-01 · Phân tích đa thức thành nhân tử, tìm x · P3.nhom-hdt, P4.hdt (giu-nguyen, 2 phút)

Nguồn: [Đề cuối HK1 Toán 8, THCS Tân Triều](https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ky-1-toan-8-nam-2025-2026-truong-thcs-tan-trieu-ha-noi.html) TL2.1a, TL2.1b, TL2.2b

Đề trên máy: a) Phân tích đa thức thành nhân tử: x² − 6x + 9 − 4y². b) Tìm x, biết: 4x² − (x − 2)² = 0.

| ý | hỏi | kiểu | mảnh ghép · dạng | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|---|
| a | Phân tích đa thức ở ý a) thành nhân tử. | alg | P3+P2 · P3.nhom-hdt | `(x - 3 - 2y)(x - 3 + 2y)` (nhan-tu, gốc `x^2 - 6x + 9 - 4y^2`) | `(x - 3)^2 - 4y^2` CHUA_PHAN_TICH; `(x - 3 - 4y)(x - 3 + 4y)` CAN_SAI; `(x + 3 - 2y)(x + 3 + 2y)` BP_SAI_DAU |
| b1 | Viết vế trái của phương trình ở ý b) thành tích (phân tích đến khi không phân tích tiếp được nữa). | alg | P4+P2 · P4.hdt | `(x + 2)(3x - 2)` (nhan-tu, gốc `4x^2 - (x - 2)^2`) | `(x - 2)(3x - 2)` BO_NGOAC_KHONG_DOI_DAU; `(3x + 2)(5x - 2)` CAN_SAI; `3x^2 + 4x - 4` CHUA_PHAN_TICH |
| b2 | Tìm x ở ý b). Gõ tất cả các giá trị của x, cách nhau bởi dấu ; | ans | P4+P2 · P4.hdt | −2; 2/3 | `−2` THIEU_NGHIEM; `2; 2/3` HQ_BO_NGOAC; `−2; 3/2` NGHICH_DAO |

Đổi gì: Giữ nguyên ba câu của Câu 2 Tân Triều 2025-2026 (bỏ câu tìm x thu gọn 2.2a). Ý b thêm bước chọn cách nhóm (K3) trước khi gõ kết quả; ý c tách: gõ vế trái dạng tích, rồi gõ tập nghiệm. Vòng 3 (dò gốc): còn hai câu của đề, ý a phân tích (nhóm + hằng đẳng thức), ý b tìm x (vế trái dạng tích + tập nghiệm); bỏ câu đặt nhân tử chung và bước chọn cách nhóm (P1, P3 đã đo ở Phần 1).

Trên giấy: Câu 2 2,5 điểm; trường không công bố hướng dẫn chấm. Trên giấy: mỗi bước phân tích, chia trường hợp, câu 'Vậy x ∈ …'.

Kiểu hỏng: Câu dạng đề (vòng 3, dò gốc): chỉ hỏi khi em đã qua đủ các mảnh cấu thành (do_thi.json → bai[].can); đo việc GHÉP các kỹ năng, không còn tách bước để tìm mảnh hổng (việc đó Phần 1 làm). · Ý tập nghiệm chỉ đo 'ra đúng kết quả' (máy tính cầm tay giải được phương trình bậc 2–3): ô chung một ô, không hiện số nghiệm (A10); lỗ hổng chính đo ở ý gõ vế trái dạng tích.

Kiểm tra: Python: (−2; 2/3) là nghiệm của 4x² − (x − 2)² và chỉ hai nghiệm đó (bậc 2). Máy chấm thật (/tmp/t8-bai/check.mjs, toan8/web/src/poly8.js gradeAlg): a: gradeAlg(nhan-tu) đúng + 0 chấp nhận ok; 3 đáp án sai ra đúng mã; b1: gradeAlg(nhan-tu) đúng + 0 chấp nhận ok; 3 đáp án sai ra đúng mã.

### TL2-02 · Phân tích đa thức thành nhân tử, tìm x · P3.nhom-hdt, P4.hdt (giu-nguyen, 2 phút)

Nguồn: [Đề cuối HK1 Toán 8, THCS Nguyễn Trường Tộ](https://thcs.toanmath.com/2025/12/de-hoc-ky-1-toan-8-nam-2025-2026-truong-thcs-nguyen-truong-to-ha-noi.html) TL1a, TL1c, TL2b

Đề trên máy: a) Phân tích đa thức thành nhân tử: 9x² + y² − 6xy − 4z². b) Tìm x, biết: 6(x − 5) + x² − 25 = 0.

| ý | hỏi | kiểu | mảnh ghép · dạng | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|---|
| a | Phân tích đa thức ở ý a) thành nhân tử. | alg | P3+P2 · P3.nhom-hdt | `(3x - y - 2z)(3x - y + 2z)` (nhan-tu, gốc `9x^2 + y^2 - 6xy - 4z^2`) | `(3x - y)^2 - 4z^2` CHUA_PHAN_TICH; `(3x - y - 4z)(3x - y + 4z)` CAN_SAI; `(9x - y - 2z)(9x - y + 2z)` CAN_SAI_9X2 |
| b1 | Viết vế trái của phương trình ở ý b) thành tích (phân tích đến khi không phân tích tiếp được nữa). | alg | P4+P2+P1 · P4.hdt | `(x - 5)(x + 11)` (nhan-tu, gốc `6(x - 5) + x^2 - 25`) | `(x - 5)(x + 1)` NHAM_HIEU_HAI_BP; `(x - 5)(x + 5)(x + 6)` NHAN_TU_THUA; `x^2 + 6x - 55` CHUA_PHAN_TICH |
| b2 | Tìm x ở ý b). Gõ tất cả các giá trị của x, cách nhau bởi dấu ; | ans | P4+P2+P1 · P4.hdt | 5; −11 | `5` THIEU_NGHIEM; `5; −1` HQ_NHAM_HIEU_HAI_BP; `−5; 11` DOI_DAU_NGHIEM |

Đổi gì: Giữ nguyên ba câu của Nguyễn Trường Tộ 2025-2026: Bài 1a, 1c (phân tích, có ba biến x, y, z) và Bài 2b (tìm x). Tách như TL2-01. Vòng 3 (dò gốc): còn hai câu của đề, ý a phân tích (nhóm + hằng đẳng thức), ý b tìm x (vế trái dạng tích + tập nghiệm); bỏ câu đặt nhân tử chung và bước chọn cách nhóm (P1, P3 đã đo ở Phần 1).

Trên giấy: Bài 1 2 điểm, Bài 2 1,5 điểm; không có hướng dẫn chấm công bố.

Kiểu hỏng: Câu dạng đề (vòng 3, dò gốc): chỉ hỏi khi em đã qua đủ các mảnh cấu thành (do_thi.json → bai[].can); đo việc GHÉP các kỹ năng, không còn tách bước để tìm mảnh hổng (việc đó Phần 1 làm). · Ý tập nghiệm chỉ đo 'ra đúng kết quả' (máy tính cầm tay giải được phương trình bậc 2–3): ô chung một ô, không hiện số nghiệm (A10); lỗ hổng chính đo ở ý gõ vế trái dạng tích. · Ý c1 có thể gõ (x − 5)(6 + x + 5): máy chấm khai triển từng nhân tử nên vẫn đúng.

Kiểm tra: Python: 6(x − 5) + x² − 25 = (x − 5)(x + 11) có nghiệm {5; −11}. Máy chấm thật (/tmp/t8-bai/check.mjs, toan8/web/src/poly8.js gradeAlg): a: gradeAlg(nhan-tu) đúng + 0 chấp nhận ok; 3 đáp án sai ra đúng mã; b1: gradeAlg(nhan-tu) đúng + 0 chấp nhận ok; 3 đáp án sai ra đúng mã.

### TL2-03 · Phân tích đa thức thành nhân tử, tìm x · P3.nhom-hdt, P4.hdt (phat-trien, 2 phút)

Nguồn: [Đề cuối HK1 Toán 8, THCS & THPT Lương Thế Vinh](https://thcs.toanmath.com/2025/12/de-hoc-ky-1-toan-8-nam-2025-2026-truong-luong-the-vinh-ha-noi.html) TL1a, TL1b, TN3

Đề trên máy: a) Phân tích đa thức thành nhân tử: x² − 4x + 4 − y². b) Tìm x, biết: 2x³ − 18x = 0.

| ý | hỏi | kiểu | mảnh ghép · dạng | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|---|
| a | Phân tích đa thức ở ý a) thành nhân tử. | alg | P3+P2 · P3.nhom-hdt | `(x - 2 - y)(x - 2 + y)` (nhan-tu, gốc `x^2 - 4x + 4 - y^2`) | `(x - 2)^2 - y^2` CHUA_PHAN_TICH; `(x + 2 - y)(x + 2 + y)` BP_SAI_DAU; `(x - 2 - y)(x + 2 + y)` NHOM_SAI_DAU_NGOAC |
| b1 | Viết vế trái của phương trình ở ý b) thành tích (phân tích đến khi không phân tích tiếp được nữa). | alg | P4+P1+P2 · P4.hdt | `2x(x - 3)(x + 3)` (nhan-tu, gốc `2x^3 - 18x`) | `2x(x^2 - 9)` CHUA_TRIET_DE; `x(2x^2 - 18)` CHUA_TRIET_DE; `2x(x - 9)(x + 9)` CAN_SAI; `2x(x - 3)^2` HIEU_BP_THANH_BP |
| b2 | Tìm x ở ý b). Gõ tất cả các giá trị của x, cách nhau bởi dấu ; | ans | P4+P1+P2 · P4.hdt | 0; 3; −3 | `3; −3` CHIA_HAI_VE_CHO_X; `0; 3` THIEU_NGHIEM_AM; `0; 9` CAN_SAI |

Đổi gì: Cùng đề Lương Thế Vinh 2025-2026: Bài 1a, 1b giữ nguyên; ý c lấy Câu 3 trắc nghiệm '2x³ − 18x = 0' (đề gốc chọn tập nghiệm A/B/C/D, máy giải được) đổi thành gõ vế trái dạng tích + gõ tập nghiệm. Bốn phương án gốc A {0; 3}, B {0; 9}, D {3; −3} giữ làm đáp án sai. Vòng 3 (dò gốc): còn hai câu của đề, ý a phân tích (nhóm + hằng đẳng thức), ý b tìm x (vế trái dạng tích + tập nghiệm); bỏ câu đặt nhân tử chung và bước chọn cách nhóm (P1, P3 đã đo ở Phần 1).

Trên giấy: Hướng dẫn chấm Lương Thế Vinh: 1a 0,5 điểm, 'nếu chỉ đặt x hoặc 5 ra ngoài x(10 + 5xy) hoặc 5(x + x²y) trừ 0,25'; 1b mỗi bước 0,25.

Kiểu hỏng: Câu dạng đề (vòng 3, dò gốc): chỉ hỏi khi em đã qua đủ các mảnh cấu thành (do_thi.json → bai[].can); đo việc GHÉP các kỹ năng, không còn tách bước để tìm mảnh hổng (việc đó Phần 1 làm). · Ý tập nghiệm chỉ đo 'ra đúng kết quả' (máy tính cầm tay giải được phương trình bậc 2–3): ô chung một ô, không hiện số nghiệm (A10); lỗ hổng chính đo ở ý gõ vế trái dạng tích. · Ý c đề gốc là trắc nghiệm (C đúng); trên máy em gõ, nên ba phương án sai gốc thành đáp án sai có mã.

Kiểm tra: Python: 2x³ − 18x có nghiệm {0; 3; −3}; ba phương án sai gốc khác nhau và khác đáp án. Máy chấm thật (/tmp/t8-bai/check.mjs, toan8/web/src/poly8.js gradeAlg): a: gradeAlg(nhan-tu) đúng + 0 chấp nhận ok; 3 đáp án sai ra đúng mã; b1: gradeAlg(nhan-tu) đúng + 0 chấp nhận ok; 4 đáp án sai ra đúng mã.

### TL3-01 · Dữ liệu: đọc biểu đồ rồi tính · S3.doc-so-lieu, S3.ti-le-phan-tram (doi-so, 1 phút)

Nguồn: [Đề cuối HK1 Toán 8, THCS & THPT Lương Thế Vinh](https://thcs.toanmath.com/2025/12/de-hoc-ky-1-toan-8-nam-2025-2026-truong-luong-the-vinh-ha-noi.html) TL3a, TL3c

Đề trên máy: Biểu đồ cột kép dưới đây thống kê số Bánh chưng và số Áo ấm một trường gửi tặng trẻ em vùng cao trong 3 năm.

Biểu đồ: Số Bánh chưng và Áo ấm gửi tặng; Bánh chưng: 30, 40, 60; Áo ấm: 20, 30, 40

| ý | hỏi | kiểu | mảnh · dạng | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|---|
| a | Năm 2024, trường gửi tặng tất cả bao nhiêu phần quà (Bánh chưng và Áo ấm)? | ans | S23 · S3.doc-so-lieu | 100 | `20` HIEU_THAY_TONG; `60` DOC_MOT_DAY; `70` NHAM_NAM |
| b | Số Áo ấm năm 2024 chiếm bao nhiêu phần trăm tổng số phần quà năm đó? | ans | S23 · S3.ti-le-phan-tram | 40 | `66,7` SO_VOI_PHAN_KHAC; `60` LAY_PHAN_KHAC; `0,4` QUEN_NHAN_100 |

Đổi gì: Giữ bối cảnh và biểu đồ cột kép "Tết sẻ chia" của đề gốc, đổi số liệu nhỏ (30, 40, 60 / 20, 30, 40) để không phải làm tròn: tổng năm 2024 là 100, tỉ lệ ra số nguyên. Hai ý một thao tác: (a) đọc hai cột rồi cộng; (b) tính phần trăm. Phần Thalès cũ chuyển sang TL5-01.

Kiểm tra: 60 + 40 = 100; 40/100 = 40%; 40/60 = 66,7%; 60/100 = 60%.

### TL3-02 · Dữ liệu: đọc bảng rồi tính · S3.ti-le-phan-tram (doi-so, 1 phút)

Nguồn: [Đề cuối HK1 Toán 8, Phòng GD&ĐT huyện Chương Mỹ (đề chung huyện)](https://thcs.toanmath.com/2024/12/de-cuoi-ki-1-toan-8-nam-2024-2025-phong-gddt-chuong-my-ha-noi.html) TL4A.1a, TL4A.1b, TL4A.2

Đề trên máy: Bảng thống kê số học sinh tham gia câu lạc bộ nghệ thuật và câu lạc bộ thể thao của các lớp khối 8. Lớp 8A có 40 học sinh.

Bảng: Lớp | 8A | 8B | 8C | 8D — CLB nghệ thuật | 16 | 4 | 8 | 8 / CLB thể thao | 8 | 12 | 10 | 5

| ý | hỏi | kiểu | mảnh · dạng | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|---|
| a | Số học sinh lớp 8A tham gia câu lạc bộ nghệ thuật chiếm bao nhiêu phần trăm số học sinh của lớp? | ans | S23 · S3.ti-le-phan-tram | 40 | `66,7` SO_VOI_TONG_HAI_CLB; `44,4` SO_VOI_TONG_DAY; `16` LAY_SO_LUONG |
| b | Số học sinh lớp 8A tham gia câu lạc bộ thể thao chiếm bao nhiêu phần trăm số học sinh của lớp? | ans | S23 · S3.ti-le-phan-tram | 20 | `33,3` SO_VOI_TONG_HAI_CLB; `22,9` SO_VOI_TONG_DAY; `8` LAY_SO_LUONG |

Đổi gì: Giữ bảng câu lạc bộ của đề gốc (8A: nghệ thuật 16, thể thao 8). Đổi sĩ số 8A từ 45 thành 40 để tỉ lệ ra số nguyên (40% và 20%), không phải làm tròn. Phần Thalès cũ chuyển sang TL5-02.

Kiểm tra: 16/40 = 40%; 8/40 = 20%; 16/24 = 66,7%; 8/24 = 33,3%; 16/36 = 44,4%; 8/35 = 22,9%.

### TL3-03 · Dữ liệu: đọc bảng rồi tính · S3.doc-so-lieu, S3.ti-le-phan-tram (phat-trien, 1 phút)

Nguồn: [Đề thi HK1 Toán 8, Trường Thực Nghiệm KHGD – Đề số 2 (đề HK1 năm nay, thi sớm)](https://thcs.toanmath.com/2026/12/de-hoc-ky-1-toan-8-nam-2026-2027-truong-thuc-nghiem-khgd-ha-noi.html) TL3a, TL3c

Đề trên máy: Lớp trưởng khảo sát môn thể thao yêu thích của các bạn trong lớp (mỗi bạn chọn một môn) và thu được bảng sau.

Bảng: Môn thể thao | Bóng đá | Cầu lông | Bóng chuyền | Chạy bộ — Số bạn | 20 | 12 | 10 | 8

| ý | hỏi | kiểu | mảnh · dạng | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|---|
| a | Lớp có tất cả bao nhiêu bạn tham gia khảo sát? | ans | S23 · S3.doc-so-lieu | 50 | `4` DEM_SO_MON; `30` BO_SOT_COT; `20` DOC_MOT_COT |
| b | Số bạn yêu thích bóng đá chiếm bao nhiêu phần trăm số bạn cả lớp? | ans | S23 · S3.ti-le-phan-tram | 40 | `66,7` SO_VOI_PHAN_CON_LAI; `20` LAY_SO_BAN_LAM_PHAN_TRAM; `25` CHIA_DEU_SO_MON |

Đổi gì: Giữ nguyên bảng và câu hỏi phần trăm của đề gốc (số đã nhỏ: 20, 12, 10, 8). Tách thành hai ý một thao tác: (a) tổng số bạn, (b) phần trăm. Phần đo chiều cao tòa nhà cũ chuyển sang TL5-03.

Kiểm tra: 20 + 12 + 10 + 8 = 50; 20/50 = 40%; 20/30 = 66,7%.

### TL5-01 · Đo khoảng cách · L5.do-khoang-cach (doi-so, 1 phút)

Nguồn: [Đề cuối HK1 Toán 8, THCS Tân Triều](https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ky-1-toan-8-nam-2025-2026-truong-thcs-tan-trieu-ha-noi.html) TL4.1

Đề trên máy: Để đo khoảng cách giữa hai vị trí A và B ở hai bên một khúc sông, người ta dựng ba điểm C, D, E thẳng hàng và ba điểm C, B, A thẳng hàng sao cho BD // AE (như hình vẽ). Biết CB = 6 m, CD = 4 m, DE = 10 m.

Hình: C ở góc dưới; C, B, A thẳng hàng (dọc); C, D, E thẳng hàng (xiên 25°); BD // AE; sông nằm giữa B và A (chữ "sông" bên trái đoạn BA). Toạ độ đúng tỉ lệ số liệu. Chỉ ghi CB, CD, DE.

| ý | hỏi | kiểu | mảnh · dạng | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|---|
| – | Tính khoảng cách AB (m). | ans | L1 · L5.do-khoang-cach | 15 | `21` QUEN_TRU; `9` TRON_DOAN; `2,4` DAO_TI_SO |

Đổi gì: Tách từ TL3-01 cũ (ý Thalès thực tế). Giữ hình và cách dựng điểm của đề gốc; đổi số liệu nhỏ (CB = 6, CD = 4, DE = 10) để AB = 15 là số nguyên, không phải làm tròn.

Kiểm tra: Fraction: AB = 6·10/4 = 15; CA = 6·14/4 = 21; trộn: 9; đảo: 2,4. Toạ độ: BD // AE (assert).

### TL5-02 · Đo khoảng cách · L5.do-khoang-cach (doi-so, 1 phút)

Nguồn: [Đề cuối HK1 Toán 8, Phòng GD&ĐT huyện Chương Mỹ (đề chung huyện)](https://thcs.toanmath.com/2024/12/de-cuoi-ki-1-toan-8-nam-2024-2025-phong-gddt-chuong-my-ha-noi.html) TL4A.1a, TL4A.1b, TL4A.2

Đề trên máy: Để đo khoảng cách giữa hai vị trí A và B bên bờ hồ, bác Hòa chọn ba điểm C, D, E sao cho C, B, A thẳng hàng, C, D, E thẳng hàng và BD // AE (như hình vẽ). Bác đo được CB = 8 m, CD = 4 m, DE = 6 m.

Hình: C ở góc dưới; C, B, A thẳng hàng (dọc); C, D, E thẳng hàng (xiên 25°); BD // AE; hồ nằm giữa B và A (chữ "hồ" bên trái đoạn BA). Toạ độ đúng tỉ lệ số liệu. Chỉ ghi CB, CD, DE.

| ý | hỏi | kiểu | mảnh · dạng | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|---|
| – | Tính khoảng cách AB (m). | ans | L1 · L5.do-khoang-cach | 12 | `20` QUEN_TRU; `4` TRON_DOAN; `16/3` DAO_TI_SO |

Đổi gì: Tách từ TL3-02 cũ (ý Thalès thực tế). Giữ hình và cách dựng điểm của đề gốc; đổi số liệu nhỏ (CB = 8, CD = 4, DE = 6) để AB = 12 là số nguyên, không phải làm tròn.

Kiểm tra: Fraction: AB = 8·6/4 = 12; CA = 8·10/4 = 20; trộn: 4; đảo: 16/3. Toạ độ: BD // AE (assert).

### TL5-03 · Đo chiều cao · L5.do-khoang-cach (doi-so, 1 phút)

Nguồn: [Đề cuối HK1 Toán 8, THCS Phan Chu Trinh (phường Giảng Võ)](https://thcs.toanmath.com/2025/12/de-hoc-ki-1-toan-8-nam-2025-2026-truong-thcs-phan-chu-trinh-ha-noi.html) TL3.1

Đề trên máy: Để đo chiều cao AB của một tòa nhà, người ta lấy các điểm C, D, E như hình bên. Biết DE // BC, AD = 3 m, AE = 4 m, EC = 8 m.

Hình: Tòa nhà AB dựng đứng (A chân, B đỉnh), C trên mặt đất; D trên AB, E trên AC, DE // BC. Vẽ đúng tỉ lệ số liệu mới (AD = 3, AB = 9, AE = 4, AC = 12). Ghi AD, AE, EC.

| ý | hỏi | kiểu | mảnh · dạng | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|---|
| – | Tính chiều cao AB của tòa nhà (m). | ans | L1 · L5.do-khoang-cach | 9 | `6` TINH_DB_QUEN_CONG; `1` DAO_TI_SO; `4,5` LECH_CAP |

Đổi gì: Tách từ TL3-03 cũ (ý đo chiều cao tòa nhà). Giữ hình và cách đặt điểm của đề gốc; đổi AD = 3,2; AE = 1,5; EC = 21 thành AD = 3, AE = 4, EC = 8 để AB = 9 (số nguyên, hình vẽ được đúng tỉ lệ).

Kiểm tra: Fraction: AB = 3·12/4 = 9; DB = 6; đảo 3·4/12 = 1; lệch 3·12/8 = 4,5. Toạ độ: DE // BC (assert).

### TL4-01 · Hình học · T5.chung-minh-hcn, T4.chung-minh-hbh (phat-trien, 2 phút)

Nguồn: [Đề cuối HK1 Toán 8, THCS Lý Sơn (phường Việt Hưng)](https://thcs.toanmath.com/2026/01/de-cuoi-ki-1-toan-8-nam-2025-2026-truong-thcs-ly-son-ha-noi.html) TL4a, TL4b

Đề trên máy: Cho tam giác ABC vuông tại A (AB < AC), đường cao AH. Từ H kẻ HM ⊥ AB (M ∈ AB); HN ⊥ AC (N ∈ AC). a) Chứng minh tứ giác AMHN là hình chữ nhật, từ đó suy ra AH = MN. b) Gọi I là trung điểm của HC, K là điểm đối xứng của A qua I. Chứng minh tứ giác AHKC là hình bình hành, từ đó suy ra AC // HK.

Hình: BC nằm ngang, A phía trên (AB < AC), H chân đường cao; M trên AB, N trên AC; I trung điểm HC; K đối xứng A qua I (phía dưới BC). Vẽ AK, HK, KC. Hình chỉ đánh dấu góc vuông đề cho; không đánh dấu điều cần chứng minh (HINH.md).

| ý | hỏi | kiểu | mảnh ghép · dạng | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|---|
| a | Chọn dấu hiệu dùng để chứng minh tứ giác AMHN là hình chữ nhật. | choice | T5+T4 · T5.chung-minh-hcn | Tứ giác có ba góc vuông (cũng nhận: Hình bình hành có một góc vuông) | `Tứ giác có hai đường chéo bằng nhau` CHEO_BANG_LA_HCN; `Tứ giác có góc vuông` MOT_GOC_VUONG; `Hình bình hành có hai đường chéo bằng nhau` DUNG_KET_LUAN |
| b | Sắp xếp các dòng để được lời giải ý a) (dòng nào dùng điều gì thì điều đó phải có ở dòng phía trên). | order | T5+T8 · T5.chung-minh-hcn | q1 → q2 → q3 → q4 → q5 | `q1 · q2 · q5 · q3 · q4` DUNG_KET_LUAN_TRUOC; `q1 · q2 · q4 · q3 · q5` THIEU_GOC_TRUOC_KET_LUAN |
| c | Chọn dấu hiệu dùng để chứng minh tứ giác AHKC là hình bình hành. | choice | T4+T8 · T4.chung-minh-hbh | Tứ giác có hai đường chéo cắt nhau tại trung điểm mỗi đường | `Tứ giác có các cạnh đối song song` DUNG_KET_LUAN; `Tứ giác có một cặp cạnh đối song song, cặp cạnh đối kia bằng nhau` BAY_HINH_THANG_CAN; `Tứ giác có một cặp cạnh đối song song và bằng nhau` CHUA_CO_DU_KIEN |

Ý b chấm theo phụ thuộc: nhận mọi thứ tự hợp lệ (6 thứ tự).
Dòng ý b: q1) ∠AMH = 90° (HM ⊥ AB) · q4) Tứ giác AMHN là hình chữ nhật [sau q1, q2, q3] · q3) ∠MAN = 90° (ΔABC vuông tại A) · q5) AH = MN (hai đường chéo của hình chữ nhật) [sau q4] · q2) ∠ANH = 90° (HN ⊥ AC)

Đổi gì: Lý Sơn 2025-2026 Bài 4 (đúng khuôn ΔABC vuông tại A, đường cao AH, HM ⊥ AB, HN ⊥ AC). Ý a giữ nguyên. Ý b gốc 'Chứng minh AC // HK': viết rõ bước trung gian 'tứ giác AHKC là hình bình hành' (cách giải của hướng dẫn) rồi suy ra AC // HK. Bỏ ý c (T8, ý khó). Chuỗi ý: Hộp đồ nghề → dấu hiệu → góc lấy từ đề (bẫy nhìn hình) → Hộp đồ nghề → dấu hiệu → tên hai đường chéo (chọn) → 'Lấy từ đâu' → sắp xếp dòng. Vòng 3: ý a thêm 'từ đó suy ra AH = MN' (như Giảng Võ 2, Cụm 14 cùng khuôn) để bước sắp xếp dòng đo được 'tính chất chỉ dùng sau dấu hiệu'. Vòng 3 (dò gốc): ba ý: chọn dấu hiệu hình chữ nhật, sắp xếp chứng minh hình chữ nhật, chọn dấu hiệu hình bình hành ở ý b. Bỏ Hộp đồ nghề, góc lấy từ đề, tên đường chéo/cặp cạnh, 'Lấy từ đâu', sắp xếp chứng minh ý b.

Trên giấy: Đề 3 điểm cho cả bài; trường không công bố hướng dẫn chấm. Theo các hướng dẫn chấm cùng khuôn (Giảng Võ 2, Thanh Trì, Giang Biên): mỗi góc vuông phải ghi lí do trong ngoặc, 0,25/dòng.

Kiểu hỏng: Câu dạng đề (vòng 3, dò gốc): chỉ hỏi khi em đã qua đủ các mảnh cấu thành (do_thi.json → bai[].can); đo việc GHÉP các kỹ năng, không còn tách bước để tìm mảnh hổng (việc đó Phần 1 làm). · Đề Lý Sơn ghi 'không rõ' bộ sách (có phân thức, hình chóp); phần hình đúng khuôn KNTT. Nếu chị muốn chỉ dùng đề KNTT thì thay bằng Ngọc Lâm Bài 4 (cùng khuôn, cũng không rõ bộ sách) hoặc bỏ. · H2 (đoán): ý a đáp án là phương án ngắn nhất, ý c là phương án dài nhất của danh sách cố định (giống mọi bài, không sửa được từng bài); các bài khác có dấu hiệu hbh khác nên đoán 'dài nhất' trượt ở TL4-02, TL4-03. · ý a chấp nhận hai phương án (ba góc vuông; hình bình hành có một góc vuông): cả hai dẫn tới lời giải đúng.

Kiểm tra: Kiểm hình thức (/tmp/t8-bai/validate.py; đáp án/chấp nhận/đáp án sai nằm trong phương án, không trùng; thử đoán dài nhất/ngắn nhất/chọn hết): a: 5 phương án (danh sách cố định, giống mọi bài), đoán dài/ngắn nhất trượt; b: thứ tự đáp án thoả phụ thuộc, các thứ tự sai đều vi phạm; c: 6 phương án (danh sách cố định, giống mọi bài), đoán dài/ngắn nhất trượt. Toạ độ kiểm bằng /tmp/t8-bai/geo.py: góc A (D) vuông, AB < AC (DE > DF), M, N là chân đường vuông góc; tứ giác ở ý b có đúng cặp cạnh song song/bằng nhau theo dấu hiệu; khoảng cách nhỏ nhất giữa hai điểm có tên ≥ 1,08 đơn vị (hình rộng 5–6 đơn vị).

### TL4-02 · Hình học · T5.chung-minh-hcn, T4.chung-minh-hbh (phat-trien, 2 phút)

Nguồn: [Đề giữa HK1 Toán 8, THCS Giảng Võ 2 (phường Giảng Võ) – Mã 001](https://thcs.toanmath.com/2026/10/de-giua-hoc-ky-1-toan-8-nam-2026-2027-truong-thcs-giang-vo-2-ha-noi.html) TL4.1, TL4.2

Đề trên máy: Cho ΔABC vuông tại A, đường cao AH. Kẻ HM vuông góc với AB (M thuộc AB) và HN vuông góc với AC (N thuộc AC). a) Chứng minh tứ giác AMHN là hình chữ nhật, từ đó suy ra AH = MN. b) Qua điểm C kẻ đường thẳng d vuông góc với BC, đường thẳng d cắt đường thẳng MH tại điểm E. Chứng minh tứ giác ACEH là hình bình hành.

Hình: BC nằm ngang, A phía trên, H chân đường cao; M trên AB, N trên AC; đường thẳng MH kéo dài qua H xuống cắt d (dọc qua C) tại E phía dưới BC. Vẽ các cạnh của tứ giác ACEH (AC, CE, EH, HA); nhãn d cạnh đường thẳng qua C. Hình chỉ đánh dấu góc vuông đề cho; không đánh dấu điều cần chứng minh (HINH.md).

| ý | hỏi | kiểu | mảnh ghép · dạng | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|---|
| a | Chọn dấu hiệu dùng để chứng minh tứ giác AMHN là hình chữ nhật. | choice | T5+T4 · T5.chung-minh-hcn | Tứ giác có ba góc vuông (cũng nhận: Hình bình hành có một góc vuông) | `Tứ giác có hai đường chéo bằng nhau` CHEO_BANG_LA_HCN; `Tứ giác có góc vuông` MOT_GOC_VUONG; `Hình bình hành có hai đường chéo bằng nhau` DUNG_KET_LUAN |
| b | Sắp xếp các dòng để được lời giải ý a) (dòng nào dùng điều gì thì điều đó phải có ở dòng phía trên). | order | T5+T8 · T8.tb-thieu-ly-do | q1 → q2 → q3 → q4 → q5 | `q1 · q2 · q5 · q3 · q4` DUNG_KET_LUAN_TRUOC; `q1 · q2 · q4 · q3 · q5` THIEU_GOC_TRUOC_KET_LUAN |
| c | Chọn dấu hiệu dùng để chứng minh tứ giác ACEH là hình bình hành. | choice | T4+T8 · T4.chung-minh-hbh | Tứ giác có các cạnh đối song song | `Tứ giác có hai đường chéo cắt nhau tại trung điểm mỗi đường` CHUA_CO_DU_KIEN; `Tứ giác có một cặp cạnh đối song song, cặp cạnh đối kia bằng nhau` BAY_HINH_THANG_CAN; `Tứ giác có các cạnh đối bằng nhau` CHUA_CO_DU_KIEN_2 |

Ý b chấm theo phụ thuộc: nhận mọi thứ tự hợp lệ (6 thứ tự).
Dòng ý b: q3) ∠MAN = 90° (ΔABC vuông tại A) · q2) ∠ANH = 90° (HN ⊥ AC) · q4) Tứ giác AMHN là hình chữ nhật [sau q1, q2, q3] · q5) AH = MN (hai đường chéo của hình chữ nhật) [sau q4] · q1) ∠AMH = 90° (HM ⊥ AB)

Đổi gì: Giảng Võ 2 giữa HK1 2026-2027 Bài IV (đúng khuôn, KNTT, có hướng dẫn chấm). Ý 1 gốc 'Chứng minh AH = MN' chia hai: chứng minh AMHN là hình chữ nhật (như hướng dẫn chấm) rồi AH = MN (ý a3 sắp xếp dòng). Ý 2 giữ nguyên: ACEH là hình bình hành theo dấu hiệu các cạnh đối song song (cùng vuông góc với đường thứ ba). Bỏ ý 3. Vòng 3 (dò gốc): ba ý: chọn dấu hiệu hình chữ nhật, sắp xếp chứng minh hình chữ nhật, chọn dấu hiệu hình bình hành ở ý b. Bỏ Hộp đồ nghề, góc lấy từ đề, tên đường chéo/cặp cạnh, 'Lấy từ đâu', sắp xếp chứng minh ý b.

Trên giấy: Hướng dẫn chấm IV.1: hình 0,25; 'HM ⊥ AB ⇒ ∠AMH = 90°; HN ⊥ AC ⇒ ∠ANH = 90°' 0,25; 'ΔABC vuông tại A ⇒ ∠BAC = 90°' 0,25; 'AMHN có ba góc vuông nên là hình chữ nhật' 0,5; '⇒ AH = MN' 0,25. IV.2: 1,0 điểm.

Kiểu hỏng: Câu dạng đề (vòng 3, dò gốc): chỉ hỏi khi em đã qua đủ các mảnh cấu thành (do_thi.json → bai[].can); đo việc GHÉP các kỹ năng, không còn tách bước để tìm mảnh hổng (việc đó Phần 1 làm). · Giữa kì (GK1 2026-2027), không phải cuối kì: khuôn và dấu hiệu giống hệt đề cuối kì; dùng vì có hướng dẫn chấm từng dòng và cho dấu hiệu 'các cạnh đối song song' (khác TL4-01, TL4-03).

Kiểm tra: Kiểm hình thức (/tmp/t8-bai/validate.py; đáp án/chấp nhận/đáp án sai nằm trong phương án, không trùng; thử đoán dài nhất/ngắn nhất/chọn hết): a: 5 phương án (danh sách cố định, giống mọi bài), đoán dài/ngắn nhất trượt; b: thứ tự đáp án thoả phụ thuộc, các thứ tự sai đều vi phạm; c: 6 phương án (danh sách cố định, giống mọi bài), đoán dài/ngắn nhất trượt. Toạ độ kiểm bằng /tmp/t8-bai/geo.py: góc A (D) vuông, AB < AC (DE > DF), M, N là chân đường vuông góc; tứ giác ở ý b có đúng cặp cạnh song song/bằng nhau theo dấu hiệu; khoảng cách nhỏ nhất giữa hai điểm có tên ≥ 1,08 đơn vị (hình rộng 5–6 đơn vị).

### TL4-03 · Hình học · T5.chung-minh-hcn, T4.chung-minh-hbh (phat-trien, 2 phút)

Nguồn: [Đề cuối HK1 Toán 8, Phòng GD&ĐT huyện Thanh Trì (đề chung huyện)](https://thcs.toanmath.com/2024/12/de-cuoi-hoc-ki-1-toan-8-nam-2024-2025-phong-gddt-thanh-tri-ha-noi.html) TL4.1a, TL4.1b

Đề trên máy: Cho tam giác DEF vuông tại D có DE > DF, M là điểm bất kì trên cạnh EF (M khác E, khác F). Kẻ MN vuông góc với DE, kẻ MK vuông góc với DF (N thuộc DE, K thuộc DF). Trên tia đối của tia NM lấy điểm H sao cho NH = NM. a) Chứng minh tứ giác DKMN là hình chữ nhật, từ đó suy ra DM = KN. b) Chứng minh tứ giác DKNH là hình bình hành.

Hình: D góc dưới trái, DE nằm ngang (dài hơn), DF dọc; M trên EF; N trên DE, K trên DF; H dưới DE, đối xứng M qua N. Vẽ KN, DH (cạnh tứ giác DKNH). Hình chỉ đánh dấu góc vuông đề cho; không đánh dấu điều cần chứng minh (HINH.md).

| ý | hỏi | kiểu | mảnh ghép · dạng | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|---|
| a | Chọn dấu hiệu dùng để chứng minh tứ giác DKMN là hình chữ nhật. | choice | T5+T4 · T5.chung-minh-hcn | Tứ giác có ba góc vuông (cũng nhận: Hình bình hành có một góc vuông) | `Tứ giác có hai đường chéo bằng nhau` CHEO_BANG_LA_HCN; `Tứ giác có góc vuông` MOT_GOC_VUONG; `Hình bình hành có hai đường chéo bằng nhau` DUNG_KET_LUAN |
| b | Sắp xếp các dòng để được lời giải ý a) (dòng nào dùng điều gì thì điều đó phải có ở dòng phía trên). | order | T5+T8 · T5.chung-minh-hcn | q1 → q2 → q3 → q4 → q5 | `q1 · q2 · q5 · q3 · q4` DUNG_KET_LUAN_TRUOC; `q1 · q2 · q4 · q3 · q5` THIEU_GOC_TRUOC_KET_LUAN |
| c | Chọn dấu hiệu dùng để chứng minh tứ giác DKNH là hình bình hành. | choice | T4+T5 · T4.chung-minh-hbh | Tứ giác có một cặp cạnh đối song song và bằng nhau | `Tứ giác có một cặp cạnh đối song song, cặp cạnh đối kia bằng nhau` BAY_HINH_THANG_CAN; `Tứ giác có các cạnh đối bằng nhau` CHUA_CO_DU_KIEN; `Tứ giác có hai đường chéo cắt nhau tại trung điểm mỗi đường` CHUA_CO_DU_KIEN_2 |

Ý b chấm theo phụ thuộc: nhận mọi thứ tự hợp lệ (6 thứ tự).
Dòng ý b: q4) Tứ giác DKMN là hình chữ nhật [sau q1, q2, q3] · q2) ∠DNM = 90° (MN ⊥ DE) · q3) ∠KDN = 90° (tam giác DEF vuông tại D) · q5) DM = KN (hai đường chéo của hình chữ nhật) [sau q4] · q1) ∠DKM = 90° (MK ⊥ DF)

Đổi gì: Thanh Trì 2024-2025 Bài 4.1 (đề chung huyện, KNTT, có hướng dẫn chấm). Cùng khuôn tam giác vuông + hai đường vuông góc xuống hai cạnh góc vuông, nhưng M là điểm bất kì trên cạnh huyền (không phải chân đường cao) và tên điểm khác (DEF): giữ nguyên tên của đề. Ý a, b gốc hỏi 'là hình gì? Vì sao?': đổi thành 'Chứng minh … là hình chữ nhật / hình bình hành' (nếu để hỏi nhận dạng thì chuỗi ý dấu hiệu bên dưới lộ đáp án). Bỏ ý c. Vòng 3: ý a thêm 'từ đó suy ra DM = KN' để bước sắp xếp dòng đo được 'tính chất chỉ dùng sau dấu hiệu'; ba dòng góc vuông đúng như hướng dẫn chấm Thanh Trì. Vòng 3 (dò gốc): ba ý: chọn dấu hiệu hình chữ nhật, sắp xếp chứng minh hình chữ nhật, chọn dấu hiệu hình bình hành ở ý b. Bỏ Hộp đồ nghề, góc lấy từ đề, tên đường chéo/cặp cạnh, 'Lấy từ đâu', sắp xếp chứng minh ý b.

Trên giấy: Hướng dẫn chấm 4.1a: hình 0,25; ba góc vuông mỗi góc có lí do + kết luận, 4 × 0,25. Ý b không ghi chi tiết.

Kiểu hỏng: Câu dạng đề (vòng 3, dò gốc): chỉ hỏi khi em đã qua đủ các mảnh cấu thành (do_thi.json → bai[].can); đo việc GHÉP các kỹ năng, không còn tách bước để tìm mảnh hổng (việc đó Phần 1 làm).

Kiểm tra: Kiểm hình thức (/tmp/t8-bai/validate.py; đáp án/chấp nhận/đáp án sai nằm trong phương án, không trùng; thử đoán dài nhất/ngắn nhất/chọn hết): a: 5 phương án (danh sách cố định, giống mọi bài), đoán dài/ngắn nhất trượt; b: thứ tự đáp án thoả phụ thuộc, các thứ tự sai đều vi phạm; c: 6 phương án (danh sách cố định, giống mọi bài), đoán dài/ngắn nhất trượt. Toạ độ kiểm bằng /tmp/t8-bai/geo.py: góc A (D) vuông, AB < AC (DE > DF), M, N là chân đường vuông góc; tứ giác ở ý b có đúng cặp cạnh song song/bằng nhau theo dấu hiệu; khoảng cách nhỏ nhất giữa hai điểm có tên ≥ 1,08 đơn vị (hình rộng 5–6 đơn vị).

## Ý đã bỏ ở vòng 3 (dùng cho tự luyện / đề luyện sau)

Lưu nguyên trong `bai.json` → `y_bo_vong3` (đủ phương án, đáp án sai có mã, lời giải). TL1-0x (bản vòng 2) là ba bài rút gọn tách bước cũ (Thực Nghiệm; Phan Chu Trinh + Tân Triều; Giảng Võ 2), giữ cả ý tổng/hiệu hai lập phương.

| bài | ý | hỏi | kiểu | mảnh ghép · dạng | đáp án |
|---|---|---|---|---|---|
| TL1-01 (bản vòng 2) | a1 | Khai triển (x + 2)². | alg | H1 · H1.khai-trien | x^2 + 4x + 4 |
| TL1-01 (bản vòng 2) | a2 | Rút gọn biểu thức a). | alg | H1 · H1.rut-gon | x^2 + 4 |
| TL1-01 (bản vòng 2) | b1 | Khai triển rồi thu gọn (x + 1)(x² − x + 1). | alg | H4 · H4.nhan-biet | x^3 + 1 |
| TL1-01 (bản vòng 2) | b2 | Rút gọn biểu thức b). | alg | H4 · H4.rut-gon | x^2 - 5 |
| TL1-02 (bản vòng 2) | a1 | Thu gọn (x + y)² − (x − y)(x + y). | alg | H1 · H1.rut-gon | 2xy + 2y^2 |
| TL1-02 (bản vòng 2) | a2 | Tính (5x³y² − 10x³y³) : (5x²y²). | alg | D5 · D5.chia-da-thuc | x - 2xy |
| TL1-02 (bản vòng 2) | a3 | Rút gọn biểu thức a). | alg | H1 · H1.rut-gon | x + 2y^2 |
| TL1-02 (bản vòng 2) | b1 | Khai triển rồi thu gọn (x + 2)(x² − 2x + 4). | alg | H4 · H4.nhan-biet | x^3 + 8 |
| TL1-02 (bản vòng 2) | b2 | Thu gọn biểu thức B. | alg | H4 · H4.rut-gon | 2x + 8 |
| TL1-03 (bản vòng 2) | a1 | Khai triển (x − 2)². | alg | H1 · H1.khai-trien | x^2 - 4x + 4 |
| TL1-03 (bản vòng 2) | a2 | Rút gọn biểu thức A. | alg | H1 · H1.rut-gon | 2x + 4 |
| TL1-03 (bản vòng 2) | b1 | Khai triển rồi thu gọn (x − 5)(x² + 5x + 25). | alg | H4 · H4.nhan-biet | x^3 - 125 |
| TL1-03 (bản vòng 2) | b2 | Rút gọn biểu thức b). | alg | H4 · H4.rut-gon | -7x - 125 |
| TL2-01 | a | Phân tích đa thức ở ý a) thành nhân tử. | alg | P1 · P1.ntc-don-thuc | xy(x - 5y) |
| TL2-01 | b1 | Để phân tích đa thức ở ý b), cần nhóm các hạng tử như thế nào? | choice | P3 · P3.nhom-hdt | (x² − 6x + 9) − 4y² |
| TL2-02 | a | Phân tích đa thức ở ý a) thành nhân tử. | alg | P1 · P1.ntc-don-thuc | 2x(x^2y + 3y - x) |
| TL2-02 | b1 | Để phân tích đa thức ở ý b), cần nhóm các hạng tử như thế nào? | choice | P3 · P3.nhom-hdt | (9x² − 6xy + y²) − 4z² |
| TL2-03 | a | Phân tích đa thức ở ý a) thành nhân tử. | alg | P1 · P1.ntc-don-thuc | 5x(2 + xy) |
| TL2-03 | b1 | Để phân tích đa thức ở ý b), cần nhóm các hạng tử như thế nào? | choice | P3 · P3.nhom-hdt | (x² − 4x + 4) − y² |
| TL3-01 | a | Lập bảng thống kê số lượng Bánh chưng và Áo ấm qua các năm. Gõ hai ô của năm 2023. | two | S2 · S2.lap-bang | 1000; 700 |
| TL3-01 | c | Từ BD // AE, theo định lí Thalès ta có tỉ lệ thức nào? | choice | L5 · L5.do-khoang-cach | CB/BA = CD/DE |
| TL3-02 | a | Dạng biểu đồ nào thích hợp nhất để biểu diễn số lượng học sinh tham gia hai câu lạc bộ của các lớp? | choice | S2 · S2.chon-dang | Biểu đồ cột kép |
| TL3-02 | c | Từ BD // AE, theo định lí Thalès ta có tỉ lệ thức nào? | choice | L5 · L5.do-khoang-cach | CB/BA = CD/DE |
| TL3-03 | b | Từ DE // BC, theo định lí Thalès ta có tỉ lệ thức nào? | choice | L5 · L5.do-chieu-cao | AD/AB = AE/AC |
| TL4-01 | a1 | Để chứng minh tứ giác AMHN là hình chữ nhật, dùng mục nào trong Hộp đồ nghề? | choice | T5 · T5.chung-minh-hcn | Dấu hiệu nhận biết hình chữ nhật |
| TL4-01 | a3 | Những góc nào của tứ giác AMHN là góc vuông có thể viết ngay từ đề bài (chưa cần chứng minh)? | multi | T8 · T8.tb-thieu-ly-do | ∠MAN; ∠AMH; ∠ANH |
| TL4-01 | b1 | Để chứng minh tứ giác AHKC là hình bình hành, dùng mục nào trong Hộp đồ nghề? | choice | T4 · T4.chung-minh-hbh | Dấu hiệu nhận biết hình bình hành |
| TL4-01 | b3 | Hai đường chéo của tứ giác AHKC là | choice | T4 · T4.chung-minh-hbh | AK và HC |
| TL4-01 | b4 | Trong lời giải có dòng "AC // HK". Điều này lấy từ đâu? | choice | T4 · T4.chung-minh-hbh | Đã chứng minh ở trên |
| TL4-01 | b5 | Sắp xếp các dòng để được lời giải ý b) (dòng nào dùng điều gì thì điều đó phải có ở dòng phía trên). | order | T8 · T8.tb-thieu-ly-do | p1 → p2 → p3 → p4 → p5 |
| TL4-02 | a1 | Để chứng minh tứ giác AMHN là hình chữ nhật, dùng mục nào trong Hộp đồ nghề? | choice | T5 · T5.chung-minh-hcn | Dấu hiệu nhận biết hình chữ nhật |
| TL4-02 | b1 | Để chứng minh tứ giác ACEH là hình bình hành, dùng mục nào trong Hộp đồ nghề? | choice | T4 · T4.chung-minh-hbh | Dấu hiệu nhận biết hình bình hành |
| TL4-02 | b3 | AC // HE vì cả hai đường thẳng cùng vuông góc với đường thẳng nào? | choice | T4 · T4.chung-minh-hbh | AB |
| TL4-02 | b4 | Trong lời giải có dòng "CE ⊥ BC". Điều này lấy từ đâu? | choice | T8 · T8.tb-thieu-ly-do | Đề cho |
| TL4-02 | b5 | Sắp xếp các dòng để được lời giải ý b) (dòng nào dùng điều gì thì điều đó phải có ở dòng phía trên). | order | T8 · T8.tb-thieu-ly-do | r1 → r2 → r3 → r4 → r5 → r6 → r7 |
| TL4-03 | a1 | Để chứng minh tứ giác DKMN là hình chữ nhật, dùng mục nào trong Hộp đồ nghề? | choice | T5 · T5.chung-minh-hcn | Dấu hiệu nhận biết hình chữ nhật |
| TL4-03 | a3 | Những góc nào của tứ giác DKMN là góc vuông có thể viết ngay từ đề bài (chưa cần chứng minh)? | multi | T8 · T8.tb-thieu-ly-do | ∠KDN; ∠DKM; ∠MND |
| TL4-03 | b1 | Để chứng minh tứ giác DKNH là hình bình hành, dùng mục nào trong Hộp đồ nghề? | choice | T4 · T4.chung-minh-hbh | Dấu hiệu nhận biết hình bình hành |
| TL4-03 | b3 | Cặp cạnh đối song song và bằng nhau dùng trong bài là | choice | T4 · T4.chung-minh-hbh | DK và NH |
| TL4-03 | b4 | Trong lời giải có dòng "DK = MN". Điều này lấy từ đâu? | choice | T4 · T4.chung-minh-hbh | Đã chứng minh ở trên |
| TL4-03 | b5 | Sắp xếp các dòng để được lời giải ý b) (dòng nào dùng điều gì thì điều đó phải có ở dòng phía trên). | order | T8 · T8.tb-thieu-ly-do | t1 → t2 → t3 → t4 → t5 → t6 |

## Vòng 5 (17/12, chị duyệt; sửa bởi agent kc_nt)

- **TL1-01:** bỏ ý a theo nhận xét của chị ("ý a và b hơi giống nhau, chỉ khác −12x. chỉ dùng ý b thôi"); ý a lưu ở `y_bo` của câu. Đổi số: B = (x + 2)<sup>2</sup> + (1 − x)(1 + x) − 3x = x + 5. Bản cũ là (3x + 2)<sup>2</sup> + (1 − 3x)(1 + 3x) − 12x = 5: hằng số, máy CALC bấm ra. Đáp án sai: 5 − 3x (thiếu 2ab), 5 − x (thiếu hệ số 2), 2x<sup>2</sup> + x + 3 (đảo hiệu hai bình phương), 7x + 5 (cộng thay trừ).
- **TL1-03 ý a:** đổi số thành (1 − 2x)(1 + 2x) + 3(x<sup>2</sup> + 1) = −x<sup>2</sup> + 4 (bản cũ có 16, 7).
- **TL1-02:** giữ nguyên.
- TL3, TL4 không đụng (nhóm hình làm).

Kiểm tra (vòng 5):
- `/tmp/t8-nt/chkall.mjs` chấm 104 ý gõ của kc_dt, kc_nt, nen_dt, bai (biểu thức bằng `gradeAlg`, ô số bằng bộ chấm ô số): 0 lỗi.
- sympy xác nhận đáp án mọi câu mới.
- `node --test toan8/web/test-adapt.mjs`: 8/8.
- `node toan8/web/sim-adapt.mjs 200`: em vững 21,7 phút; em mất gốc đại số 17,3 phút; em rất mất gốc 16,7 phút.

Sửa bằng `/tmp/t8-nt/v5.py`, sửa thẳng JSON từ bản lưu `/tmp/t8-nt/v5bak/`. Các script dựng cũ (`build.mjs`, `nen.mjs`, `/tmp/t8-dt/build.py`, `/tmp/t8-bai/build.py`) không còn là nguồn: chạy lại sẽ mất sửa vòng 5.

## Vòng 5 (17/12, chị duyệt; phần TL3, TL4, TL5, sửa bởi nhóm hình)

- **TL3 tách đôi** theo nhận xét của chị ("tách 2 câu ra, không liên quan gì giữa ý a và b, mà ý b còn là hình"):
  - Phần dữ liệu giữ ở BAI:TL3 (`can` S23): 3 bài, mỗi bài 2 ý một thao tác (a đọc/cộng, b phần trăm).
  - Số liệu nhỏ, đáp số nguyên, không phải làm tròn:
    - TL3-01: biểu đồ cột kép Tết sẻ chia, đổi thành 30, 40, 60 / 20, 30, 40. Đáp số: tổng 100, Áo ấm 40%.
    - TL3-02: bảng CLB, đổi sĩ số 8A từ 45 thành 40. Đáp số: 40% và 20%.
    - TL3-03: giữ nguyên bảng 20, 12, 10, 8. Đáp số: tổng 50, bóng đá 40%.
- **TL5 mới** (BAI:TL5, `can` L1, `manh` L1, dạng L5): 3 bài Thalès thực tế có hình, tách từ ý b của TL3 cũ. Giữ nguồn và hình; đổi số nhỏ, đáp số nguyên, mỗi cách lập tỉ lệ sai ra một số riêng:
  - TL5-01 sông: CB = 6, CD = 4, DE = 10. Đáp số AB = 15; sai 21, 9, 2,4.
  - TL5-02 hồ: CB = 8, CD = 4, DE = 6. Đáp số AB = 12; sai 20, 4, 16/3.
  - TL5-03 tòa nhà: AD = 3, AE = 4, EC = 8. Đáp số AB = 9; sai 6, 1, 4,5. Hình nay vẽ đúng tỉ lệ.
- **TL4**: không có số đo, giữ nguyên.
- Script `/tmp/t8-hinh/bai_tl.py` chỉ thay các câu BAI:TL3 và BAI:TL5, đọc file mới nhất ngay trước khi ghi. Lần đầu ghi xong thì bị một bản ghi khác (khôi phục TL3 cũ) đè lên, nên đã chạy lại lúc 17/12. Các câu TL1, TL2, TL4 và `y_bo` của TL1-01 vẫn giữ nguyên. Chạy lại thì script tự dừng nếu TL5 đã có.
- Kiểm tra: kiểm hình (chữ không đè nét); kiểm đáp án sai không trùng; `test-adapt` 8/8; `sim-adapt 200` chạy được.

## Vòng 5b (17/12, sau giải mù; sửa bởi agent kc_nt bằng `/tmp/t8-nt/v5b.py`, đọc bản bai.json mới nhất, giữ nguyên TL3-01, TL3-03, TL5-03, TL2, TL4)

| Câu | Trước | Sau |
|---|---|---|
| TL1-01 | B = (x + 2)<sup>2</sup> + (1 − x)(1 + x) − 3x (3 khối, 4–5 bước) | B = (x + 2)<sup>2</sup> + (1 − x)(1 + x) = 4x + 5. Hai khối rồi gộp (3 bước). Ghép H1, H2, D3. |
| TL1-02 ý a | (x + y)<sup>2</sup> − (x − y)(x + y) (hai HĐT + bỏ ngoặc có dấu trừ) | (x + y)<sup>2</sup> − 2xy = x<sup>2</sup> + y<sup>2</sup> (2 bước). Ghép H1, D3. Ý b giữ nguyên. |
| TL1-03 ý a | (1 − 2x)(1 + 2x) + 3(x<sup>2</sup> + 1) (3 bước) | (1 − x)(1 + x) + 2x<sup>2</sup> = x<sup>2</sup> + 1 (2 bước). Ghép H2, D3. |
| TL5-01 | CB = 6, CD = 4, DE = 10 (người giải mù tính CE, CA rồi trừ) | CB = 5, CD = 4, DE = 8: tỉ lệ thức CB/BA = CD/DE ra thẳng AB = 10. Đáp án sai: 15 (quên trừ), 5 (trộn đoạn), 2,5 (đảo tỉ số). Hình vẽ lại theo thang 0,5. |
| TL5-02 | Đo khoảng cách bờ hồ (trùng dạng và kiểu hình với TL5-01) | Đo chiều cao cây bằng cọc, từ Amsterdam 25 Bài 3.2, đổi số OA = 2, AC = 6, AB = 1 → CD = 4. Hình mới: mặt đất ngang, cột và cây vuông góc. Đáp án sai: 3 (lấy AC thay OC), 4/3 (trộn đoạn), 0,25 (đảo tỉ số). |
| TL3-02 | Bảng 4 lớp (8C, 8D thừa); ý a và ý b cùng thao tác (tỉ lệ %) | Bảng chỉ 8A, 8B. Ý a: tỉ lệ % như cũ, đáp án sai "tổng dòng" nay là 80. Ý b mới: thể thao 8B hơn 8A bao nhiêu học sinh → 4. Đáp án sai: 20 (cộng), 8 (đọc nhầm dòng), 12 (lấy số liệu). |

**Kiểm tra:**
- `/tmp/t8-nt/chkall.mjs`: 23 ý gõ của bai.json (biểu thức bằng `gradeAlg`, ô số bằng bộ chấm ô số), 0 lỗi.
- sympy xác nhận đáp án TL1.
- Toạ độ hình:
  - TL5-01: BD // AE (tích chéo 0); CB : CA = 2,5 : 7,5 và CD : CE = 2 : 6, đúng số liệu.
  - TL5-02: O, B, D thẳng hàng; OA, AC, AB, CD đúng thang 1.
- `node --test toan8/web/test-adapt.mjs`: 8/8.
