# Phần 3 · Tìm lỗi trình bày (nhóm tb) · Toán 8 HK1 Hà Nội (Kết nối tri thức)

Soạn 16/12/2026. File gốc `tb.json`. Mục đích chẩn đoán: đo phần trình bày bị trừ điểm thật ở lớp 8, tách khỏi kiến thức. Loại 1 gắn mảnh P4, loại 2 P1–P3, loại 3 T8 (trên bài T4/T5/L3/L5), loại 4 L5/L3/D6; loại 5 (tính sai) chỉ ra mảnh kiến thức bị hổng (D3, D4, tỉ lệ thức), ghi ở `manh`/`dang`. Mỗi câu có thêm `dang_noi_dung` (dạng của bài đề gốc) để nối sang tự luyện.

## Bảng loại lỗi lớp 8 (đúng như BRIEF)

| Loại | Tên | Dòng biểu điểm làm căn cứ (de.json → `bieu_diem_trinh_bay`) |
|---|---|---|
| 1 | Thiếu nghiệm, không xét đủ trường hợp, hoặc chia hai vế cho biểu thức chứa x | Giảng Võ 2 24 II.2b "thiếu 1 giá trị −0,25 đ"; Phan Chu Trinh 24 II.2 "giải 3 trường hợp cho 0,25"; Phan Chu Trinh 25 II.3c "làm tắt −0,25" |
| 2 | Phân tích thành nhân tử chưa triệt để | Lương Thế Vinh 25 Bài 1a "chỉ đặt x hoặc 5 ra ngoài … trừ 0,25"; Phan Chu Trinh 24 III "mỗi bước phân tích cho 0,25" |
| 3 | Thiếu lí do hoặc tên định lí trong chứng minh, hoặc dùng điều "nhìn hình thấy" | Thanh Trì 24, Giang Biên, Ngô Gia Tự (lí do từng góc vuông); Thanh Trì 24 "Vì AD // BC (gt) nên áp dụng định lý Talet", Giảng Võ 2 24 "Sử dụng định lí Thalès"; Hát Môn "Vì … nên MN là đường trung bình" |
| 4 | Thiếu kết luận "Vậy …", hoặc kết luận/kết quả thiếu đơn vị | Phan Chu Trinh 24 "Vậy cây cao khoảng 4,3 mét — 0,25"; Giảng Võ 2 GK1 26 Bài III "Số tiền lớp 8A phải trả là 4170 − 417 = 3753 (nghìn đồng) — 0,25"; Giảng Võ 2 GK1 26 Bài I.2 "Vậy giá trị của biểu thức … không phụ thuộc vào giá trị của biến — 0,25" |
| 5 | Tính toán hoặc biến đổi sai | Dòng biến đổi có điểm riêng (Ngô Gia Tự Bài 2a, Phan Chu Trinh 25 I.1, Việt Hưng) |
| 0 | Lời giải đủ điểm | — |

Bỏ lỗi "quên ĐKXĐ / không ghi (tmđk)" vì ngoài phạm vi KNTT HK1 (DANG.md mục 9).

## Ranh giới các loại (ghi trong `quy_uoc.ranh_gioi_cac_loai`)
- **1 vs 5:** loại 1 = mọi phép biến đổi đúng nhưng mất nghiệm; loại 5 = có một dòng ra biểu thức/số sai.
- **1 vs 2:** bài tìm x không bắt phân tích triệt để ((x + 1)(x² − 4) = 0 là được); loại 2 chỉ cho bài "Phân tích đa thức thành nhân tử".
- **2 vs 5:** loại 2 = kết quả bằng đa thức đã cho nhưng còn phân tích tiếp được; loại 5 = có dòng không bằng dòng trước.
- **3 vs 4:** loại 3 = một khẳng định không có căn cứ; loại 4 = lập luận đủ, chỉ thiếu câu "Vậy …" hoặc đơn vị.
- **3 vs 5:** viết sai tỉ số (đảo cạnh) là loại 5; tỉ số đúng mà không nêu căn cứ là loại 3.
- Dòng sau dòng lỗi được tính đúng theo dòng lỗi (hệ quả); không có lỗi thứ hai độc lập.

Vị trí: `dong_loi` đếm từ 1 (thieu_dong = true: thiếu hẳn một dòng ngay sau dòng đó). `loc` theo `toan9/web/src/trinhbay.js`: "Lk" = dòng thứ k đếm từ 0; "Gk" = khe sau dòng thứ k (G0 = trước dòng đầu). `loc` chấp nhận dòng sai, khe thiếu dòng, và chỗ hệ quả mà người đọc hợp lí sẽ bấm: dòng kết luận đã mất nghiệm (loại 1), khe ngay sau dòng thiếu lí do/thiếu bước (loại 2, 3, 4). Loại 5 chỉ chấp nhận đúng dòng sai đầu tiên.

## Danh sách lời giải (20 = 3 + 3 + 5 + 3 + 3 + 3 đủ điểm)

| id | loại | bài HN | mảnh | dạng | nguồn | lỗi ở đâu (loc) | sửa |
|---|---|---|---|---|---|---|---|
| TB1-01 | 1 | TL2 (tìm x) | P4 | `P4.tb-thieu-nghiem` | THCS Phan Chu Trinh (Ba Đình) 2024-2025 (TL2.2 (Câu II.2)) | thiếu dòng sau dòng 3 (G3, G4, G5, L5) | Thêm trường hợp "5x = 0, suy ra x = 0" (trước hoặc sau hai trường hợp đã có); kết luận "Vậy x = 0; x = 2; x = −2." |
| TB1-02 | 1 | TL2 (tìm x) | P4 | `P4.tb-thieu-nghiem` | THCS Giảng Võ 2 (Ba Đình) 2024-2025 (TL2.2b (Bài II.2b)) | dòng 5 (L4, L5) | Dòng 5: "x² = 4, suy ra x = 2 hoặc x = −2". Kết luận: "Vậy x ∈ {−1; 2; −2}." |
| TB1-03 | 1 | TL2 (tìm x) | P4 | `P4.tb-thieu-nghiem` | THCS & THPT Lương Thế Vinh 2025-2026 (TL2b (Bài 2b)) | dòng 2 (L1, G1, L4) | Không chia cho x + 3. Viết: (x + 3)[5x − (x + 3)] = 0, tức (x + 3)(4x − 3) = 0, nên x + 3 = 0 hoặc 4x − 3 = 0. Vậy x = −3; x = 3/4. |
| TB2-01 | 2 | TL2 (phân tích) | P1 | `P3.tb-chua-triet-de` | THCS & THPT Lương Thế Vinh 2025-2026 (TL1a, TL1b (Bài 1a, 1b)) | dòng 1 (L0, G1) | a) 10x + 5x²y = 5x(2 + xy). |
| TB2-02 | 2 | TL2 (phân tích) | P3 | `P3.tb-chua-triet-de` | THCS Phan Chu Trinh (phường Giảng Võ) 2025-2026 (TL2.1c (Bài II.1c)) | thiếu dòng sau dòng 3 (G3, L2) | Thêm dòng cuối: "= (x + 2)(x − 1)(x + 1)." |
| TB2-03 | 2 | TL2 (phân tích) | P2 | `P3.tb-chua-triet-de` | Phòng GD&ĐT Thạch Thất (đề chung huyện) 2024-2025 (TL1a, TL1b, TL1c (Bài 1)) | dòng 2 (L1, G2) | b) x²y − 4xy + 4y = y(x² − 4x + 4) = y(x − 2)². |
| TB3-01 | 3 | TL4 (bài hình) | T5 | `T8.tb-thieu-ly-do` | Phòng GD&ĐT huyện Thanh Trì (đề chung huyện) 2024-2025 (TL4.1a (Bài 4.1a)) | dòng 4 (L3, G4) | Dòng 4: "góc KDN = 90° (vì tam giác DEF vuông tại D)." |
| TB3-02 | 3 | TL4.2 (Thalès thực tế) | L5 | `T8.tb-thieu-ly-do` | Phòng GD&ĐT huyện Thanh Trì (đề chung huyện) 2024-2025 (TL4.2a (Bài 4.2a)) | dòng 2 (L0, G1, L1) | Dòng 1–2: "Xét tam giác EBC có AD // BC (gt), A thuộc EB, D thuộc EC. Áp dụng định lí Thalès, ta có EA/AB = ED/DC." |
| TB3-03 | 3 | TL4 (bài hình) | L3 | `T8.tb-thieu-ly-do` | THCS Hát Môn (xã Hát Môn) 2025-2026 (TL3a, TL3b (Bài 3a, 3b)) | dòng 1 (L0, G0, G1) | a) "Vì M là trung điểm của AB, N là trung điểm của BC nên MN là đường trung bình của tam giác ABC. Do đó MN // AC." |
| TB3-04 | 3 | TL4 (bài hình) | T4 | `T8.tb-thieu-ly-do` | THCS Phan Chu Trinh (phường Giảng Võ) 2025-2026 (TL4.2b (Bài IV.2b)) | dòng 2 (L1) | Dòng 2: "Tam giác MAC có I là trung điểm của AM và ID // AC nên D là trung điểm của MC." |
| TB3-05 | 3 | TL4 (bài hình) | T4 | `T8.tb-thieu-ly-do` | THCS Ngô Gia Tự (phường Việt Hưng) – Đề 2 2025-2026 (TL5b (Bài 5b)) | dòng 3 (L2, G2) | Dòng 3: "Vì AMIN là hình chữ nhật (câu a) nên IM = NA." |
| TB4-01 | 4 | TL4.1 (đường trung bình thực tế) | L3 | `L5.tb-thieu-ket-luan` | THCS Phan Chu Trinh (Ba Đình) 2024-2025 (TL4.1b (Câu IV.1b)) | thiếu dòng sau dòng 4 (G4, L3) | Thêm dòng cuối: "Vậy cây cao khoảng 4,3 mét." |
| TB4-02 | 4 | TL3 (biểu thức thực tế) | D6 | `L5.tb-thieu-ket-luan` | GK1 THCS Giảng Võ 2 (phường Giảng Võ) – Mã 001 2026-2027 (TL3a, TL3b (Bài III)) | dòng 6 (L5) | Dòng 6: "Số tiền lớp 8A phải trả là 4170 − 417 = 3753 (nghìn đồng)" (tức 3 753 000 đồng). |
| TB4-03 | 4 | TL1 (biểu thức) | D4 | `L5.tb-thieu-ket-luan` | GK1 THCS Giảng Võ 2 (phường Giảng Võ) – Mã 001 2026-2027 (TL1.2, TL1.3 (Bài I.2, I.3)) | thiếu dòng sau dòng 4 (G4, L3) | Thêm sau dòng 4: "Vậy giá trị của biểu thức A không phụ thuộc vào giá trị của biến." |
| TB5-01 | 5 | TL1 (rút gọn) | D3 | `H1.rut-gon` | THCS Phan Chu Trinh (phường Giảng Võ) 2025-2026 (TL1.1 (Bài I.1)) | dòng 3 (L2) | Dòng 3: "A = −9x² + 8" (−16x² + 7x² = −9x²). |
| TB5-02 | 5 | TL2 (tìm x) | D4 | `D4.tim-x-thu-gon` | THCS Ngô Gia Tự (phường Việt Hưng) – Đề 2 2025-2026 (TL2a (Bài 2a)) | dòng 2 (L1) | Dòng 2: "3x − 6 − 2x + 16 = 0", rồi x + 10 = 0, x = −10. Vậy x = −10. |
| TB5-03 | 5 | TL4.1 (phân giác) | L4 | `L4.tinh-doan` | THCS Phan Chu Trinh (phường Giảng Võ) 2025-2026 (TL4.1 (Bài IV.1)) | dòng 3 (L2) | Dòng 3: "GE = 5.10/13 = 50/13 (cm)"; dòng 4: "GF = 10 − 50/13 = 80/13 (cm)". Vậy GE = 50/13 cm; GF = 80/13 cm. |
| TB0-01 | 0 | TL2 (tìm x) | P4 | `P4.ntc` | THCS Việt Hưng (phường Việt Hưng) – Đề 01 2025-2026 (TL1a (Bài 1a)) | — | Không có lỗi. |
| TB0-02 | 0 | TL4 (bài hình) | T5 | `T5.chung-minh-hcn` | THCS Nguyễn Công Trứ (Ba Đình) 2024-2025 (TL4.2a, TL4.2b (Câu 4.2a, b)) | — | Không có lỗi. |
| TB0-03 | 0 | TL2 (phân tích) | P3 | `P3.phoi-hop-ntc-hdt` | THCS Phan Chu Trinh (Ba Đình) 2024-2025 (TL3.2 (Câu III.2)) | — | Không có lỗi. |

Vị trí lỗi trong từng loại (để không bấm theo thói quen):
- Loại 1: TB1-03 dòng 2/5 (chia hai vế); TB1-02 dòng 5/6 (x² = 4 ⇒ chỉ x = 2); TB1-01 khe giữa bài (thiếu cả một trường hợp).
- Loại 2: TB2-01 dòng đầu (ý a); TB2-03 giữa bài (ý b trong ba ý); TB2-02 khe sau dòng cuối.
- Loại 3: TB3-03 dòng 1; TB3-02 dòng 1–2; TB3-04 dòng 2; TB3-05 dòng 3; TB3-01 dòng 4/5. Năm kiểu căn cứ thiếu: góc vuông (TB3-01, có hình), song song trước Thalès (TB3-02, có hình), tên đường trung bình (TB3-03), "dễ thấy" điều cần chứng minh (TB3-04), kết quả câu trước không dẫn (TB3-05).
- Loại 4: TB4-03 khe giữa bài (thiếu kết luận "không phụ thuộc vào giá trị của biến", ý sau có "Vậy"); TB4-02 dòng cuối (số tiền thiếu "nghìn đồng", sai độ lớn); TB4-01 khe sau dòng cuối (thiếu "Vậy cây cao …").
- Loại 5: TB5-02 dòng 2 (phá ngoặc); TB5-03 dòng 3/5 (đảo tỉ số khi tính); TB5-01 dòng cuối (cộng hệ số).
- Đủ điểm: một tìm x (giữ x = 0), một bài hình (đủ lí do), một phân tích (triệt để đến 2(x − 2)(x + 2)).

Chống đoán theo hình thức: tìm x có ở loại 1, 5, 0; phân tích ở loại 2, 0; rút gọn/biểu thức ở loại 4, 5; bài có hình ở loại 3, 4, 5, 0. Mọi lời giải sai đều có đáp số "trông hợp lí" và câu không hỏi con số (máy tính cầm tay không giúp chọn chỗ lỗi, trừ TB5-02/TB5-03 em có thể soát nghiệm bằng máy, vẫn phải chỉ ra dòng).

## Đổi gì cho máy
- Trên giấy em tự trình bày; trên máy em đọc lời giải của một bạn, chọn "đủ điểm" hoặc bấm dòng sai / khe thiếu dòng, rồi chọn loại lỗi trong bảng 5 loại (giao diện như `toan9/web/src/trinhbay.js`).
- Mỗi lời giải đúng **một** lỗi; mọi chỗ khác viết đúng các dòng có điểm trong hướng dẫn chấm thật (dẫn ở trường `bieu_diem`).
- Mỗi bài chẩn đoán lấy mỗi loại một lời giải + một lời giải đủ điểm (6 câu, khoảng 7 phút; DANG.md mục 9 dự kiến 5 lời giải ~6 phút, nay thêm câu đủ điểm). Câu hỏi lại khi sai lấy lời giải khác cùng loại (khác bài đề, khác vị trí lỗi).
- Bài hình: đề bài viết thêm "Biết … (câu a)" khi lời giải dùng kết quả ý trước (TB3-04, TB3-05), để em không phải tự chứng minh câu a.
- Hình theo khuôn `toan9/bank/chandoan/HINH.md`: chỉ kí hiệu góc vuông đề cho, nhãn chỉ ghi số đo đề cho, không kí hiệu điều cần chứng minh. Toạ độ kiểm bằng script.

## Kiểm tra
- Script `/tmp/t8-tb/run.py head.py c1.py … c5.py`: sympy kiểm mọi dòng đại số (dòng đúng bằng đa thức gốc, dòng sai khác; nghiệm); toạ độ hình kiểm trung điểm, song song, vuông góc, tỉ lệ Thalès/phân giác; `node -e JSON.parse` chạy được; mọi `loc` nằm trong số dòng.
- Không có ý `alg` nên không chạy `gradeAlg`.
- Giải mù vòng 1 (16/12): vị trí khớp 19/20 (xem Vòng 2). Script vòng 2 thêm `c6.py` (kiểm loc).

## Nguồn đã đọc
- [Đề cuối HK1 Toán 8, THCS Phan Chu Trinh (Ba Đình)](https://thcs.toanmath.com/2024/12/de-hoc-ki-1-toan-8-nam-2024-2025-truong-thcs-phan-chu-trinh-ha-noi.html) · nguyen-van-anh · HK1 2024-2025, đề kiểu A; đọc qua toan8/research/de.json (nguon_doc=anh-de-goc); biểu điểm: có (de.json → bieu_diem_trinh_bay)
- [Đề cuối HK1 Toán 8, THCS Giảng Võ 2 (Ba Đình)](https://thcs.toanmath.com/2024/12/de-hoc-ky-1-toan-8-nam-2024-2025-truong-thcs-giang-vo-2-ha-noi.html) · nguyen-van · HK1 2024-2025, đề kiểu A; đọc qua toan8/research/de.json (nguon_doc=pdf-xem-anh); biểu điểm: có (de.json → bieu_diem_trinh_bay)
- [Đề cuối HK1 Toán 8, THCS & THPT Lương Thế Vinh](https://thcs.toanmath.com/2025/12/de-hoc-ky-1-toan-8-nam-2025-2026-truong-luong-the-vinh-ha-noi.html) · nguyen-van-anh · HK1 2025-2026, đề kiểu A; đọc qua toan8/research/de.json (nguon_doc=anh-de-goc); biểu điểm: có (de.json → bieu_diem_trinh_bay)
- [Đề cuối HK1 Toán 8, THCS Phan Chu Trinh (phường Giảng Võ)](https://thcs.toanmath.com/2025/12/de-hoc-ky-1-toan-8-nam-2025-2026-truong-thcs-phan-chu-trinh-ha-noi.html) · nguyen-van · HK1 2025-2026, đề kiểu A; đọc qua toan8/research/de.json (nguon_doc=pdf-xem-anh); biểu điểm: có (de.json → bieu_diem_trinh_bay)
- [Đề cuối HK1 Toán 8, Phòng GD&ĐT Thạch Thất (đề chung huyện)](https://thcs.toanmath.com/2024/12/de-hoc-ki-1-toan-8-nam-2024-2025-phong-gddt-thach-that-ha-noi.html) · nguyen-van · HK1 2024-2025, đề kiểu B; đọc qua toan8/research/de.json (nguon_doc=pdf-xem-anh); biểu điểm: có (de.json → bieu_diem_trinh_bay)
- [Đề cuối HK1 Toán 8, Phòng GD&ĐT huyện Thanh Trì (đề chung huyện)](https://thcs.toanmath.com/2024/12/de-cuoi-hoc-ki-1-toan-8-nam-2024-2025-phong-gddt-thanh-tri-ha-noi.html) · nguyen-van · HK1 2024-2025, đề kiểu A; đọc qua toan8/research/de.json (nguon_doc=pdf-chu); biểu điểm: có (de.json → bieu_diem_trinh_bay)
- [Đề cuối HK1 Toán 8, THCS Hát Môn (xã Hát Môn)](https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ki-1-toan-8-nam-2025-2026-truong-thcs-hat-mon-ha-noi.html) · nguyen-van · HK1 2025-2026, đề kiểu A; đọc qua toan8/research/de.json (nguon_doc=pdf-xem-anh); biểu điểm: có (de.json → bieu_diem_trinh_bay)
- [Đề cuối HK1 Toán 8, THCS Ngô Gia Tự (phường Việt Hưng) – Đề 2](https://thcs.toanmath.com/2026/01/de-cuoi-ki-1-toan-8-nam-2025-2026-truong-thcs-ngo-gia-tu-ha-noi.html) · nguyen-van · HK1 2025-2026, đề kiểu B; đọc qua toan8/research/de.json (nguon_doc=pdf-xem-anh); biểu điểm: có (de.json → bieu_diem_trinh_bay)
- [Đề giữa HK1 Toán 8, THCS Giảng Võ 2 (phường Giảng Võ) – Mã 001](https://thcs.toanmath.com/2026/10/de-giua-hoc-ky-1-toan-8-nam-2026-2027-truong-thcs-giang-vo-2-ha-noi.html) · nguyen-van · GK1 2026-2027, đề kiểu GK (chung hai bộ sách); đọc qua toan8/research/de.json (nguon_doc=pdf-xem-anh); biểu điểm: có (de.json → bieu_diem_trinh_bay)
- [Đề cuối HK1 Toán 8, THCS Việt Hưng (phường Việt Hưng) – Đề 01](https://thcs.toanmath.com/2026/01/de-cuoi-ki-1-toan-8-nam-2025-2026-truong-thcs-viet-hung-ha-noi.html) · nguyen-van · HK1 2025-2026, đề kiểu B; đọc qua toan8/research/de.json (nguon_doc=pdf-xem-anh); biểu điểm: có (de.json → bieu_diem_trinh_bay)
- [Đề khảo sát cuối HK1 Toán 8, THCS Nguyễn Công Trứ (Ba Đình)](https://thcs.toanmath.com/2024/12/de-cuoi-ki-1-toan-8-nam-2024-2025-truong-thcs-nguyen-cong-tru-ha-noi.html) · nguyen-van · HK1 2024-2025, đề kiểu A; đọc qua toan8/research/de.json (nguon_doc=pdf-chu); biểu điểm: có (de.json → bieu_diem_trinh_bay)

Tất cả câu trích nguyên văn qua `toan8/research/de.json` (`nguyen-van` = PDF chữ/xem ảnh; `nguyen-van-anh` = đề ảnh chép tay). Không đọc lại URL trong đợt này. Ba đề kiểu B (Thạch Thất, Ngô Gia Tự, Việt Hưng) chỉ dùng câu chung cho cả hai bộ sách (phân tích nhân tử, tìm x, tứ giác).

## Vấn đề mở (cần chị chốt)
1. **Hướng dẫn chấm thật có chỗ không trừ "chưa triệt để":** Nguyễn Công Trứ 2024-2025 Câu 1b cho đủ điểm (x − 2)(2x + 2) (còn thừa số 2). Lương Thế Vinh thì trừ 0,25. Phần 3 theo Lương Thế Vinh (loại 2 tính là lỗi; TB0-03 đặt cả thừa số 2). Khớp với việc chị chưa chốt ở `toan8/review/QUYET-DINH.md` ("chấm phân tích chưa triệt để").
2. **Lỗi có thể quá nhẹ:** đã xử lí ở vòng 2 (TB4-02, TB4-03 thay bằng câu có 0,25 riêng). TB4-02, TB4-03 mới lấy từ đề **giữa kì** Giảng Võ 2 2026-2027 (đề duy nhất có dòng 0,25 riêng cho đơn vị / câu kết luận mà nội dung trong phạm vi KNTT và chưa dùng ở loại khác); cùng một đề cho hai lời giải.
3. **Loại 3 có 5 lời giải**, ba trên khuôn tam giác vuông + kẻ vuông góc (TB3-01 Thanh Trì, TB3-04 Phan Chu Trinh 25, TB3-05 Ngô Gia Tự). Đã tránh đúng khuôn "đường cao AH, HM ⊥ AB, HN ⊥ AC" của Phần 2 TL4 và mọi câu gốc gợi ý ở DANG.md mục 9 Phần 2; khi nhóm Phần 2 soạn xong cần soát trùng lần nữa.
4. **Phân số viết "a/b" bằng chữ** (lớp 6 không có phân số trong Phần 3; lớp 9 dùng `<span class="fr">`). Cần chốt trước khi lên web lớp 8.
5. **Bỏ ĐKXĐ/(tmđk)** khỏi bảng loại lỗi (theo BRIEF). Nếu sau này mở nhánh Cánh diều/CTST thì thêm loại 6.
6. Chưa có dữ liệu bài làm thật; vòng 2 chưa giải mù lại (TB4-02, TB4-03 mới).

## Vòng 2 (16/12, sau giải mù: vị trí khớp 19/20)
| Câu | Vấn đề | Sửa |
|---|---|---|
| TB4-03 | Người giải mù cho "đủ điểm": thiếu "Vậy chiều cao của tòa nhà là 48 m" sau dòng AB = 48 (m) là quá nhẹ; hướng dẫn chấm Phan Chu Trinh 25 không cho điểm riêng câu đó | Thay bằng Giảng Võ 2 GK1 26 Bài I.2–I.3: ý 1 dừng ở A = 2, thiếu "Vậy giá trị của biểu thức A không phụ thuộc vào giá trị của biến" (0,25 riêng); ý 2 có "Vậy". loc G4, L3 |
| TB4-02 | Có thể quá nhẹ: thiếu (cm²) trong biểu thức (x − 2y)², hướng dẫn chấm gộp câu dẫn + đơn vị trong 0,5 | Thay bằng Giảng Võ 2 GK1 26 Bài III: dòng trả lời cuối "4170 − 417 = 3753" thiếu (nghìn đồng), đọc ra 3753 đồng; hướng dẫn chấm 0,25 riêng dòng này "(nghìn đồng)". loc L5 |
| TB1-01, TB3-02, TB4-01 | Kiểm loc nhận cả hai vị trí hợp lý | Đã có sẵn: TB1-01 G3 + L5 (khe sau dòng 3 / dòng 6); TB3-02 L0 + L1 (dòng 1 / dòng 2); TB4-01 G4 + L3 (khe sau dòng 4 / dòng 4). Không đổi lời giải; ghi `sua_vong` |

Câu cũ đã bỏ: Giảng Võ 2 HK1 24 Bài I.2 (khung cửa sổ), Phan Chu Trinh HK1 25 Bài III (tòa nhà). Script cũ giữ ở `/tmp/t8-tb/c4_v1.py`.
