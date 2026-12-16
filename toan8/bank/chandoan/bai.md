# Phần 2 · Bài kiểu đề (nhóm bai) · Toán 8 HK1 Hà Nội (Kết nối tri thức)

Soạn 16/12/2026, sửa vòng 3 (16/12, dò gốc). File gốc `bai.json` (file này sinh từ đó bằng `/tmp/t8-bai/build.py`). Được dùng máy tính cầm tay.

## Vai trò mới (vòng 3, founder 16/12 21h: dò gốc, ≤ 30 phút, từ gốc lên)
Bài kiểu đề **không còn là nơi phát hiện lỗ hổng từng mảnh** (Phần 1 làm việc đó, từ gốc lên theo `do_thi.json`). Một bài BAI:TLk chỉ được hỏi khi em đã qua mọi mảnh trong `bai[].can`; bài đo **ghép được các kỹ năng** trong một câu kiểu đề. Vì vậy mỗi bài ngắn: **2–3 ý, `phut` = 2**, mỗi ý ghép ít nhất hai mảnh (trường `manh_ghep`; `manh` vẫn là mảnh chính để báo cáo).

| Vị trí | Tên hiện cho em | `can` (do_thi.json) | Bài | Ý | Mỗi ý ghép |
|---|---|---|---|---|---|
| TL1 | Bài 1 · Rút gọn biểu thức | H1, H2, D3 | 3 | 2 | rút gọn biểu thức có bình phương một tổng/hiệu và hiệu hai bình phương (hoặc nhân đơn thức với đa thức) + bỏ ngoặc, thu gọn |
| TL2 | Bài 2 · Phân tích đa thức thành nhân tử, tìm x | P3, P4 | 3 | 3 | a nhóm + hằng đẳng thức (alg nhan-tu); b1 vế trái dạng tích (hằng đẳng thức / nhân tử chung); b2 tập nghiệm (một ô) |
| TL3 | Bài 3 · Dữ liệu và đo đạc thực tế | S1, L1 | 3 | 2 | a đọc bảng/biểu đồ + phần trăm (so với cái gì); b Thalès thực tế: lập tỉ lệ từ hình + tính độ dài |
| TL4 | Bài 4 · Hình học | T5, T4 | 3 | 3 | a chọn dấu hiệu hình chữ nhật (phân biệt với dấu hiệu qua hình bình hành, bẫy cố định); b sắp xếp chứng minh hình chữ nhật (góc vuông + lí do → kết luận → tính chất); c chọn dấu hiệu hình bình hành của ý b |

Tổng 12 bài, 30 ý; mỗi lần chẩn đoán tối đa 4 bài × 2 phút = 8 phút, chỉ khi các nhánh tương ứng đã qua.

## Nguồn vẫn là đề thật
- TL1-01 Amsterdam 25 Bài 1.1b; TL1-02 Phan Chu Trinh (Ba Đình) 24 I.2 (bỏ phần chia) + Giảng Võ 2 24 I.1; TL1-03 Phan Chu Trinh (Giảng Võ) 25 I.1 + Thực Nghiệm 26 I.1a.
- TL2-01 Tân Triều 25 Câu 2 (1b, 2b); TL2-02 Nguyễn Trường Tộ 25 (1c, 2b); TL2-03 Lương Thế Vinh 25 (1b, TN3 đổi thành gõ).
- TL3-01 Lương Thế Vinh 25 Bài 3c + Tân Triều 25 Câu 4.1; TL3-02 Chương Mỹ 24 Câu 4A (1b, 2); TL3-03 Thực Nghiệm 26 Bài III c + Phan Chu Trinh (Giảng Võ) 25 III.1.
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

### TL3-01 · Dữ liệu và đo đạc thực tế · S3.ti-le-phan-tram, L5.do-khoang-cach (ghep, 2 phút)

Nguồn: [Đề cuối HK1 Toán 8, THCS & THPT Lương Thế Vinh](https://thcs.toanmath.com/2025/12/de-hoc-ky-1-toan-8-nam-2025-2026-truong-luong-the-vinh-ha-noi.html) TL3a, TL3c; [Đề cuối HK1 Toán 8, THCS Tân Triều](https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ky-1-toan-8-nam-2025-2026-truong-thcs-tan-trieu-ha-noi.html) TL4.1

Đề trên máy: a) Chương trình "Tết sẻ chia" là hoạt động thường niên của một trường nhằm mang cái Tết ấm áp đến với trẻ em vùng cao. Biểu đồ cột kép dưới đây thống kê số lượng Bánh chưng (do học sinh tự gói) và Áo ấm (quyên góp) mà nhà trường đã gửi tặng trong 3 năm gần đây. b) Để đo khoảng cách giữa hai vị trí A và B của một khúc sông, người ta dựng ba điểm C, D, E thẳng hàng và ba điểm C, B, A thẳng hàng; BD // AE (như hình vẽ). Biết CB = 38 m, CD = 32 m, DE = 78 m.

Hình: C ở góc dưới; C, B, A thẳng hàng (đường dọc), sông nằm giữa B và A (chữ 'sông' bên trái đoạn BA); C, D, E thẳng hàng (đường xiên 25°); BD // AE. Toạ độ đúng tỉ lệ số liệu đề cho. Chỉ ghi CB, CD, DE.

Biểu đồ: Số lượng Bánh chưng và Áo ấm gửi tặng; Bánh chưng: 800, 1000, 1200; Áo ấm: 500, 700, 900

| ý | hỏi | kiểu | mảnh ghép · dạng | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|---|
| a | Tính tỉ lệ phần trăm số lượng Áo ấm so với tổng số phần quà (tính cả Bánh chưng và Áo ấm) trong năm 2024 (làm tròn kết quả đến chữ số thập phân thứ nhất). | ans | S2+S3 · S3.ti-le-phan-tram | 42,9 | `75` SO_VOI_PHAN_KHAC; `57,1` LAY_PHAN_KHAC; `17,6` SO_VOI_TONG_BA_NAM; `42,8` LAM_TRON_SAI |
| b | Tính khoảng cách AB (làm tròn kết quả đến hàng phần mười của mét). | ans | L1+L5 · L5.do-khoang-cach | 92,6 | `130,6` QUEN_TRU; `54,6` TRON_DOAN; `15,6` DAO_TI_SO |

Đổi gì: Ghép hai câu thật: thống kê là Bài 3 Lương Thế Vinh 2025-2026 (biểu đồ cột kép 'Tết sẻ chia', giữ nguyên số liệu); đo khoảng cách là Câu 4.1 Tân Triều 2025-2026 (giữ nguyên số liệu). Ý lập bảng: gõ hai ô của năm 2023 (không gõ cả bảng). Bỏ ý b gốc (tăng 400 chiếc: cả Bánh chưng lẫn Áo ấm đều tăng 400 nên không tách được lỗi đọc nhầm dãy). Thalès: chọn tỉ lệ thức rồi gõ AB. Vòng 3 (dò gốc): mỗi bài còn hai ý: một ý đọc bảng/biểu đồ rồi tính phần trăm, một ý Thalès thực tế (gõ thẳng độ dài; bỏ bước chọn tỉ lệ thức vì L1 đã đo ở Phần 1). Bỏ lập bảng / chọn dạng biểu đồ.

Trên giấy: Lương Thế Vinh: 3a bảng có đơn vị 0,5; 3c tổng 2100 0,25 + tỉ lệ 42,9% 0,25 (làm tròn đúng yêu cầu). Tân Triều không có hướng dẫn chấm; trên giấy phải nêu BD // AE và tên định lí Thalès, câu 'Vậy …' có đơn vị (Phần 3 đo riêng).

Kiểu hỏng: Câu dạng đề (vòng 3, dò gốc): chỉ hỏi khi em đã qua đủ các mảnh cấu thành (do_thi.json → bai[].can); đo việc GHÉP các kỹ năng, không còn tách bước để tìm mảnh hổng (việc đó Phần 1 làm). · Ý a: máy bấm phép chia; đo được việc đọc đúng số liệu và chọn 'so với cái gì' vì mỗi cách sai ra một số riêng. · Ý b: máy bấm phép nhân chéo; đo được việc lập đúng tỉ lệ từ hình thực tế vì mỗi tỉ lệ sai (trộn đoạn, đảo tỉ số, quên trừ/quên cộng) ra một số riêng. Bước chọn tỉ lệ thức đã bỏ: đúng/sai ở đây không còn tách được lỗi lập tỉ lệ với lỗi tính. · Ghép hai đề (thống kê + đo khoảng cách) vì không đề nào có cả biểu đồ cột kép và Thalès hai cạnh.

Kiểm tra: Python: 900/2100 = 0,4286 → 42,9; 900/1200 = 75; 1200/2100 = 57,1; 900/5100 = 17,6. AB = 38.78/32 = 92,625; CA = 38.110/32 = 130,625; trộn đoạn: 38.78/32 − 38 = 54,625; đảo tỉ số: 38.32/78 ≈ 15,59; bốn số đôi một khác nhau; làm tròn hàng phần mười (vòng 2): 92,6; 130,6; 54,6; 15,6 vẫn khác nhau. Toạ độ: CB/CA = 3,8/13,062 = 0,2909 = CD/CE = 3,2/11 ⇒ BD // AE.

### TL3-02 · Dữ liệu và đo đạc thực tế · S3.ti-le-phan-tram, L5.do-khoang-cach (phat-trien, 2 phút)

Nguồn: [Đề cuối HK1 Toán 8, Phòng GD&ĐT huyện Chương Mỹ (đề chung huyện)](https://thcs.toanmath.com/2024/12/de-cuoi-ki-1-toan-8-nam-2024-2025-phong-gddt-chuong-my-ha-noi.html) TL4A.1a, TL4A.1b, TL4A.2

Đề trên máy: a) Điều tra số lượng học sinh tham gia Câu lạc bộ nghệ thuật và câu lạc bộ thể thao của các lớp khối 8 một trường thu được bảng thống kê sau. Biết số học sinh của lớp 8A là 45 học sinh. b) Để đo khoảng cách giữa hai vị trí A và B bên bờ hồ, Bác Hòa chọn ba vị trí C, D, E nằm trên bờ sao cho ba điểm C, B, A thẳng hàng, ba điểm C, D, E thẳng hàng và BD // AE (như hình vẽ). Sau đó bác Hòa đo được CD = 20 m, DE = 45 m và CB = 30 m.

Hình: C ở góc dưới; C, B, A thẳng hàng (dọc); C, D, E thẳng hàng (xiên 25°); BD // AE; hồ nằm giữa B và A (chữ 'hồ' bên trái đoạn BA, khớp đề 'bờ hồ'). Toạ độ đúng tỉ lệ số liệu đề cho. Chỉ ghi CB, CD, DE.

Bảng: Lớp | 8A | 8B | 8C | 8D — CLB nghệ thuật | 16 | 4 | 8 | 8 ; CLB thể thao | 8 | 12 | 10 | 5

| ý | hỏi | kiểu | mảnh ghép · dạng | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|---|
| a | Số học sinh lớp 8A tham gia từng câu lạc bộ nghệ thuật và thể thao chiếm bao nhiêu phần trăm số học sinh của lớp? (Làm tròn đến chữ số thập phân thứ nhất.) | two | S2+S3 · S3.ti-le-phan-tram | 35,6; 17,8 | `66,7 · 33,3` SO_VOI_TONG_HAI_CLB; `44,4 · 22,9` SO_VOI_TONG_CAC_LOP; `35,5 · 17,7` LAM_TRON_SAI; `17,8 · 35,6` DAO_HAI_DAY |
| b | Tính khoảng cách AB (làm tròn kết quả đến hàng phần mười của mét). | ans | L1+L5 · L5.do-khoang-cach | 67,5 | `97,5` QUEN_TRU; `37,5` TRON_DOAN; `13,3` DAO_TI_SO |

Đổi gì: Cùng một đề (Chương Mỹ 2024-2025, Câu 4A dành cho KNTT). Ý 1a gốc 'vẽ biểu đồ thích hợp' không đo được trên máy: đổi thành chọn dạng biểu đồ (phần vẽ làm vào vở). Ý 1b giữ nguyên (hai ô %). Ý 2 giữ số liệu: chọn tỉ lệ thức rồi gõ AB. Vòng 3 (dò gốc): mỗi bài còn hai ý: một ý đọc bảng/biểu đồ rồi tính phần trăm, một ý Thalès thực tế (gõ thẳng độ dài; bỏ bước chọn tỉ lệ thức vì L1 đã đo ở Phần 1). Bỏ lập bảng / chọn dạng biểu đồ.

Trên giấy: Câu 4A 3,0 điểm; đề chung huyện không công bố hướng dẫn chấm.

Kiểu hỏng: Câu dạng đề (vòng 3, dò gốc): chỉ hỏi khi em đã qua đủ các mảnh cấu thành (do_thi.json → bai[].can); đo việc GHÉP các kỹ năng, không còn tách bước để tìm mảnh hổng (việc đó Phần 1 làm). · Ý a: máy bấm phép chia; đo được việc đọc đúng số liệu và chọn 'so với cái gì' vì mỗi cách sai ra một số riêng. · Ý b: máy bấm phép nhân chéo; đo được việc lập đúng tỉ lệ từ hình thực tế vì mỗi tỉ lệ sai (trộn đoạn, đảo tỉ số, quên trừ/quên cộng) ra một số riêng. Bước chọn tỉ lệ thức đã bỏ: đúng/sai ở đây không còn tách được lỗi lập tỉ lệ với lỗi tính.

Kiểm tra: Python: 16/45 = 0,3556 → 35,6; 8/45 = 0,1778 → 17,8; 16/24 = 66,7; 8/24 = 33,3; 16/36 = 44,4; 8/35 = 22,9. AB = 30.45/20 = 67,5; CA = 30.65/20 = 97,5; trộn đoạn 67,5 − 30 = 37,5; đảo 30.20/45 ≈ 13,3. Toạ độ CB/CA = 3/9,75 = CD/CE = 2/6,5 ⇒ BD // AE.

### TL3-03 · Dữ liệu và đo đạc thực tế · S3.ti-le-phan-tram, L5.do-chieu-cao (ghep, 2 phút)

Nguồn: [Đề thi HK1 Toán 8, Trường Thực Nghiệm KHGD – Đề số 2 (đề HK1 năm nay, thi sớm)](https://thcs.toanmath.com/2026/12/de-hoc-ky-1-toan-8-nam-2026-2027-truong-thuc-nghiem-khgd-ha-noi.html) TL3a, TL3c; [Đề cuối HK1 Toán 8, THCS Phan Chu Trinh (phường Giảng Võ)](https://thcs.toanmath.com/2025/12/de-hoc-ki-1-toan-8-nam-2025-2026-truong-thcs-phan-chu-trinh-ha-noi.html) TL3.1

Đề trên máy: a) Để chuẩn bị cho Hội khỏe Phù Đổng, lớp trưởng khảo sát các môn thể thao yêu thích của các bạn trong lớp (mỗi bạn chọn một môn) và thu được kết quả trong bảng sau. b) Để đo chiều cao AB của một tòa nhà, người ta lấy các điểm C, D, E như hình bên. Biết: DE // BC; AE = 1,5 m; EC = 21 m; AD = 3,2 m.

Hình: Tòa nhà AB dựng đứng (A chân, B đỉnh), C trên mặt đất; D trên AB, E trên AC, DE // BC. Vẽ KHÔNG đúng tỉ lệ số liệu (AD : AB thật là 1 : 15, vẽ 1 : 3 để tên D, E không đè lên A). Ghi AD, AE, EC.

Bảng: Môn thể thao | Bóng đá | Cầu lông | Bóng chuyền | Chạy bộ — Số bạn | 20 | 12 | 10 | 8

| ý | hỏi | kiểu | mảnh ghép · dạng | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|---|
| a | Số bạn yêu thích bóng đá chiếm bao nhiêu phần trăm số bạn cả lớp? | ans | S2+S3 · S3.ti-le-phan-tram | 40 | `66,7` SO_VOI_PHAN_CON_LAI; `20` LAY_SO_BAN_LAM_PHAN_TRAM; `25` CHIA_DEU_SO_MON |
| b | Tính chiều cao AB của tòa nhà. | ans | L1+L5 · L5.do-chieu-cao | 48 | `44,8` QUEN_CONG; `0,21` DAO_TI_SO; `10,5` NHAN_CHEO_SAI |

Đổi gì: Ghép hai câu thật: thống kê là Bài III Thực Nghiệm 2026-2027 (giữ bảng và câu c; bỏ a 'vẽ biểu đồ cột' và b 'nhận xét' vì không đo được trên máy); đo chiều cao là Bài III.1 Phan Chu Trinh (Giảng Võ) 2025-2026, giữ số liệu. Đổi hình: tỉ lệ thật AD : AB = 1 : 15 làm D, E dính vào A (chữ đè), nên vẽ theo tỉ lệ 1 : 3, vẫn giữ DE // BC (ghi trong mo_ta). Vòng 3 (dò gốc): mỗi bài còn hai ý: một ý đọc bảng/biểu đồ rồi tính phần trăm, một ý Thalès thực tế (gõ thẳng độ dài; bỏ bước chọn tỉ lệ thức vì L1 đã đo ở Phần 1). Bỏ lập bảng / chọn dạng biểu đồ.

Trên giấy: Phan Chu Trinh (Giảng Võ) III.1: 'Xét tam giác ABC có DE // BC ⇒ AD/AB = AE/AC ⇒ … ⇒ AB = 48' 0,25 + 0,25; 'Vậy chiều cao của tòa nhà là 48 m' (câu kết luận). Ý III.2 của đề tính BD = 48 − 3,2 = 44,8 m: đúng con số của lỗi 'quên cộng'.

Kiểu hỏng: Câu dạng đề (vòng 3, dò gốc): chỉ hỏi khi em đã qua đủ các mảnh cấu thành (do_thi.json → bai[].can); đo việc GHÉP các kỹ năng, không còn tách bước để tìm mảnh hổng (việc đó Phần 1 làm). · Ý a: máy bấm phép chia; đo được việc đọc đúng số liệu và chọn 'so với cái gì' vì mỗi cách sai ra một số riêng. · Ý b: máy bấm phép nhân chéo; đo được việc lập đúng tỉ lệ từ hình thực tế vì mỗi tỉ lệ sai (trộn đoạn, đảo tỉ số, quên trừ/quên cộng) ra một số riêng. Bước chọn tỉ lệ thức đã bỏ: đúng/sai ở đây không còn tách được lỗi lập tỉ lệ với lỗi tính. · Đáp án sai 44,8 ứng với hai lỗi (quên cộng, trộn đoạn): mã QUEN_CONG ghi cả hai; ý b tách được (ai chọn AD/AB = AE/EC là trộn đoạn). · Ý a máy bấm phép chia; số liệu để mỗi cách chọn sai ra số riêng (66,7; 20; 25). Đề gốc không nói 'mỗi bạn chọn một môn': thêm vào để tổng 50 là cả lớp (đúng ý đề).

Kiểm tra: Python: 20/50 = 40%; 20/30 = 66,7; AB = 3,2.22,5/1,5 = 48; 3,2.21/1,5 = 44,8; 3,2.1,5/22,5 = 0,213; 1,5.22,5/3,2 = 10,55: bốn số khác nhau. Hình: AD/AB = 2,133/6,4 = 1/3 = AE/AC ⇒ DE // BC.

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
