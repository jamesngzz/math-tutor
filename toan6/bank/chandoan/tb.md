# Phần 3 · Tìm lỗi trình bày (nhóm tb) · Toán 6 HK1 Hà Nội

Soạn 16/12/2026. File gốc `tb.json`. Mục đích chẩn đoán: đo mảnh **T1** (trình bày) tách khỏi kiến thức; riêng loại 6 (tính sai) còn chỉ ra mảnh kiến thức bị hổng (Z5, N5, C6), ghi ở trường `manh`.

## Bảng loại lỗi đề xuất cho lớp 6 (đổi từ lớp 9)

| Loại | Tên | Dòng biểu điểm lớp 6 làm căn cứ | So với lớp 9 |
|---|---|---|---|
| 1 | Gọi ẩn thiếu đơn vị hoặc điều kiện, hoặc không gọi ẩn mà dùng luôn chữ | Gọi ẩn "(x ∈ N*)" 0,25 (Lê Ngọc Hân, Giang Biên, Thiên Lộc, Đông Anh, Phan Đình Giót) | mở rộng: mọi lỗi ở dòng gọi ẩn (thiếu điều kiện, thiếu đơn vị, không gọi ẩn); bỏ ĐKXĐ (lớp 6 không có) |
| 2 | Thiếu lập luận (không viết vì sao x ∈ BC(…) hay x = ƯCLN(…)) | "x ⋮ 10, x ⋮ 12, x ⋮ 15 ⇒ x ∈ BC(…)" 0,25 (Cụm 14, Ái Mộ, Đỗ Ngọc Du); "x lớn nhất nên x = ƯCLN(…)" 0,25 (Đông Anh 2d, Ngô Gia Tự) | **mới**, thay loại 5 lớp 9 (thiếu lý do / dùng điều chưa chứng minh trong bài hình). Lớp 6 không có chứng minh hình; lập luận BC/ƯCLN là chỗ hay mất điểm nhất |
| 3 | Không đối chiếu với điều kiện (khoảng đề cho, x ∈ N, x > a…) | "Mà 500 ≤ x ≤ 700 nên x = 540" 0,25 (Đỗ Ngọc Du, Ái Mộ, Cụm 14); "Vì x > 4 nên x ∈ {6; 12}" 0,25 (Trịnh Thế Xương) | giữ; thêm đối chiếu tập số (đề hỏi số tự nhiên mà giữ nghiệm âm) |
| 4 | Thiếu kết luận, hoặc kết luận chưa trả lời đúng câu hỏi | "Vậy x = …" 0,25 (Chương Mỹ, Giang Biên, Thiên Lộc, Phú Diễn); câu hỏi phụ "mỗi nhóm có …" 0,25 (Ngô Sĩ Liên) | giữ |
| 5 | Sai đơn vị | "thiếu hoặc sai đơn vị ở kết quả cuối thì trừ 0,25" (Thiên Lộc); "thiếu đơn vị từ 2 lần trở lên … trừ 0,25" (Giảng Võ 2) | rút gọn: bỏ dấu ≈ và làm tròn (lớp 6 HK1 không có); chỉ dùng SAI đơn vị, hiện ở cả dòng tính và câu trả lời của ý (đủ ngưỡng trường chặt nhất) |
| 6 | Tính toán hoặc biến đổi sai | "Ghi đúng công thức nhưng tính sai được 0,25" (Giảng Võ 2); các dòng BCNN, B(…) chấm riêng | giữ |
| 0 | Lời giải đủ điểm | — | giữ |

Nếu chị muốn đúng 4 loại như lúc giao việc: gộp 1+3 ("điều kiện": thiếu hoặc không đối chiếu) và gộp 5 vào 6. Em đề xuất giữ 6 vì 1 và 3 là hai dòng 0,25 khác nhau trong biểu điểm (bài học lớp 9: gộp thì chị và em đều nhầm).

## Ranh giới các loại

- Loại 1 vs 3: loại 1 = lỗi ở DÒNG GỌI ẨN (không có dòng gọi ẩn; hoặc gọi ẩn thiếu đơn vị; hoặc thiếu điều kiện x ∈ N*, khoảng); loại 3 = điều kiện đã có (đề cho hoặc đã viết) nhưng giá trị chọn ra không được kiểm với điều kiện.
- Loại 2 vs 6: loại 2 = thiếu câu căn cứ "vì … nên x ∈ BC(…) / x = ƯCLN(…)", mọi phép tính đúng; loại 6 = có một con số/biểu thức sai.
- Loại 3 vs 4: lời giải loại 4 luôn có dòng đối chiếu; chỉ câu "Vậy …" thiếu hoặc trả lời sai đối tượng. Nếu kết luận sai VÌ không đối chiếu (giữ nghiệm âm khi đề hỏi số tự nhiên, giữ phần tử ngoài khoảng) thì xếp loại 3.
- Loại 1 vs 5: thiếu đơn vị KHI GỌI ẨN ("Gọi số học sinh là x" thiếu "(học sinh)") là loại 1. Loại 5 chỉ dùng cho SAI đơn vị ở dòng tính/kết quả (m² thay m, m thay m², cm² thay viên); mỗi lời giải loại 5 sai cùng một đơn vị ở cả dòng tính lẫn câu trả lời của ý.
- Dòng sau dòng lỗi được tính đúng THEO dòng lỗi (hệ quả); không có lỗi thứ hai độc lập.

Vị trí lỗi: Số thứ tự dòng (đếm từ 1) chứa lỗi. Nếu thieu_dong = true thì lỗi là THIẾU HẲN một dòng, nằm ngay sau dòng dong_loi (dong_loi = 0: trước dòng đầu). Lời giải đủ điểm: dong_loi = null. Chỗ bấm: Cùng quy ước toan9/web/src/trinhbay.js: "Lk" = dòng thứ k đếm từ 0; "Gk" = khe sau dòng thứ k (G0 = trước dòng đầu). Liệt kê mọi chỗ bấm được chấp nhận.

## Danh sách lời giải (21 = 6 loại × 3 + 3 đủ điểm)

| id | loại | bài đề HN | mảnh | nguồn | lỗi ở đâu | sửa |
|---|---|---|---|---|---|---|
| TB1-01 | 1 | Bài 3 | T1 | kiểm tra học kì I Toán 6, THCS Phúc Diễn (Bắc (TL3, giu-nguyen) | dòng 1 | Gọi số học sinh khối 6 là x (học sinh, x ∈ N*, 300 ≤ x ≤ 400). |
| TB1-02 | 1 | Bài 3 | T1 | giữa HK1 Toán 6, THCS Thiên Lộc (xã Thiên Lộc (TL4.2, giu-nguyen) | thiếu dòng sau dòng 0 | Mở đầu: "Gọi a là số phần quà chia được (a ∈ N*)." |
| TB1-03 | 1 | Bài 3 | T1 | THCS Ngọc Lâm (phường Bồ Đề) (TL3, giu-nguyen) | dòng 1 | Gọi số học sinh khối 6 tham gia chuyến tham quan là a (học sinh, a ∈ N*, 250 ≤ a ≤ 350). |
| TB2-01 | 2 | Bài 3 | T1 | THCS Ái Mộ (phường Bồ Đề) (TL3, giu-nguyen) | thiếu dòng sau dòng 1 | Thêm dòng sau dòng gọi ẩn: "Theo đề bài, ta có x ⋮ 10, x ⋮ 12, x ⋮ 15 ⇒ x ∈ BC(10, 12, 15)." |
| TB2-02 | 2 | Bài 3 | T1 | THCS Ngô Gia Tự (phường Việt Hưng) (TL3, giu-nguyen) | dòng 2 | Dòng 2 viết đủ: "… ⇒ x ∈ ƯC(48, 72); mà x lớn nhất nên x = ƯCLN(48, 72)." |
| TB2-03 | 2 | Bài 3 | T1 | kiểm tra học kì 1 Toán 6, Trường Ban Mai (Ban (TL3a, TL3b, giu-nguyen) | thiếu dòng sau dòng 2 | Thêm sau dòng gọi ẩn: "Vì chia 171 bút bi, 63 bút chì, 27 cục tẩy vào các túi như nhau nên 171 ⋮ x, 63 ⋮ x, 27 ⋮ x; mà x lớn nhất nên x = ƯCLN(171, 63, 27)." |
| TB3-01 | 3 | Bài 3 | T1 | THCS Tân Triều (TL3, giu-nguyen) | thiếu dòng sau dòng 4 | Thêm trước kết luận: "Mà 300 ≤ x ≤ 400 nên x = 360." |
| TB3-02 | 3 | Bài 2 | Z7 | THCS Đỗ Ngọc Du (xã Đại Thanh) (TL2c, phat-trien) | thiếu dòng sau dòng 4 | Thêm: "Vì x là số tự nhiên nên loại x = −2." Kết luận: "Vậy x = 2." |
| TB3-03 | 3 | Bài 2 | T1 | giữa HK1 Toán 6, THCS Trịnh Thế Xương (TL2d, giu-nguyen) | thiếu dòng sau dòng 3 | Thêm: "Vì x > 4 nên x ∈ {6; 12}." Kết luận: "Vậy x ∈ {6; 12}." |
| TB4-01 | 4 | Bài 3 | T1 | THCS Ngô Sĩ Liên (phường Cửa Nam) (TL3, giu-nguyen) | thiếu dòng sau dòng 4 | Thêm sau dòng 4: "Vậy có thể chia nhiều nhất 6 nhóm hát múa." |
| TB4-02 | 4 | Bài 4 | T1 | giữa HK1 Toán 6, Trường TH và THCS Tây Hồ (ph (TL5b, TL5c, giu-nguyen) | dòng 5 | Vậy tổng chi phí lát gạch cho phần còn lại là 16 080 000 đồng. |
| TB4-03 | 4 | Bài 3 | T1 | kiểm tra học kì 1 Toán 6, Trường THCS và THPT (TL3.2, giu-nguyen) | thiếu dòng sau dòng 5 | Thêm dòng cuối: "Vậy khu dân cư đã làm 120 chiếc bánh dày." |
| TB5-01 | 5 | Bài 4 | H4 | THCS Lê Ngọc Hân (TL4a, TL4b, TL4c, giu-nguyen) | dòng 4 | "(60 + 40).40 : 2 = 2000 (m²)" và "Vậy diện tích cái ao ABEF là 2000 m²". |
| TB5-02 | 5 | Bài 4 | H4 | kiểm tra cuối học kì 1 Toán 6, THCS Phúc Đồng (TL4.1, TL4.2a, TL4.2b, giu-nguyen) | dòng 1 | "2.(20 + 15) = 70 (m)" và "Vậy chu vi mảnh vườn ABCD là 70 m". |
| TB5-03 | 5 | Bài 4 | H5 | kiểm tra cuối kì I Toán 6, Phòng GD&ĐT huyện  (TL4a, TL4b, TL4c, giu-nguyen) | dòng 7 | 960 000 : 2500 = 384 (viên); "Vậy cần 384 viên gạch". |
| TB6-01 | 6 | Bài 1 | Z5 | THCS Đỗ Ngọc Du (xã Đại Thanh) (TL1a, giu-nguyen) | dòng 2 | = 123 − 123 + 15 (bỏ ngoặc có dấu − đằng trước phải đổi dấu mọi số hạng trong ngoặc), kết quả 15. |
| TB6-02 | 6 | Bài 2 | N5 | kiểm tra cuối học kì 1 Toán 6, THCS Phúc Đồng (TL2b, giu-nguyen) | dòng 2 | 33 + x = 71 − 26 = 45, suy ra x = 12. Vậy x = 12. |
| TB6-03 | 6 | Bài 3 | C6 | kiểm tra học kì 1 Toán 6, THCS Ngọc Lâm (Long (TL3.1, giu-nguyen) | dòng 3 | BCNN(12, 15, 18) = 2².3².5 = 180; BC(12, 15, 18) = B(180) = {0; 180; 360; 540; …}. |
| TB0-01 | 0 | Bài 3 | T1 | HK1 Toán 6 (bản Kết nối tri thức), Cụm chuyên (TL3.2, giu-nguyen) | — | Không có lỗi. |
| TB0-02 | 0 | Bài 3 | T1 | giữa HK1 Toán 6, Trường TH&THCS Tiên Dương (p (TL4a, TL4b, giu-nguyen) | — | Không có lỗi. |
| TB0-03 | 0 | Bài 2 | Z7 | THCS Lý Sơn (phường Việt Hưng) (TL2.2b, doi-so) | — | Không có lỗi. |

Bài đề HN: Bài 1: 1 · Bài 2: 4 · Bài 3: 12 · Bài 4: 4. Bài 3 nhiều nhất vì có nhiều dòng trình bày có điểm riêng nhất.

Không trùng câu đề với `bai.json` (Phần 2): nếu hai phần dùng cùng câu thì em làm Phần 2 xong sẽ nhận ra lời giải ở Phần 3. Lê Ngọc Hân và Đỗ Ngọc Du có cùng số liệu (12, 18, 30; 500–700) nên Phần 3 không dùng số liệu này.

## Đổi gì cho máy
- Trên giấy em tự trình bày; trên máy em đọc lời giải của một bạn, chọn "đủ điểm" hoặc bấm dòng sai / khe thiếu dòng, rồi chọn loại lỗi (giao diện như `toan9/web/src/trinhbay.js`).
- Mỗi lời giải đúng **một** lỗi; mọi chỗ khác viết đúng các dòng có điểm trong hướng dẫn chấm thật.
- Mỗi bài chẩn đoán lấy mỗi loại một lời giải + một lời giải đủ điểm (7 câu, khoảng 10 phút); ba lời giải cùng loại khác nhau về bài đề (BC / ƯCLN / tìm x / hình).
- TB6-03 cố ý cho BCNN sai mà đáp số vẫn đúng (bội của 60 và của 180 trong (300; 400) đều chỉ có 360), để em không soát lỗi bằng đáp số.

## Nguồn đã đọc

- [Đề HK1 Toán 6 (bản Kết nối tri thức), Cụm chuyên môn số 14 Hà Nội](https://thcs.toanmath.com/2025/12/de-hoc-ky-1-toan-6-nam-2025-2026-cum-chuyen-mon-so-14-ha-noi.html) · nguyen-van · HK1 2025-2026; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=cao); biểu điểm: có
- [Đề cuối HK1 Toán 6, THCS Lê Ngọc Hân](https://thcs.toanmath.com/2026/01/de-hoc-ky-1-toan-6-nam-2025-2026-truong-thcs-le-ngoc-han-ha-noi.html) · nguyen-van · HK1 2025-2026; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=cao); biểu điểm: có
- [Đề cuối HK1 Toán 6, THCS Lý Sơn (phường Việt Hưng)](https://thcs.toanmath.com/2026/01/de-cuoi-ki-1-toan-6-nam-2025-2026-truong-thcs-ly-son-ha-noi.html) · nguyen-van · HK1 2025-2026; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=trung-binh); biểu điểm: không
- [Đề cuối HK1 Toán 6, THCS Ngô Gia Tự (phường Việt Hưng)](https://thcs.toanmath.com/2026/01/de-cuoi-ki-1-toan-6-nam-2025-2026-truong-thcs-ngo-gia-tu-ha-noi.html) · nguyen-van · HK1 2025-2026; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=cao); biểu điểm: có
- [Đề cuối HK1 Toán 6, THCS Ngô Sĩ Liên (phường Cửa Nam)](https://thcs.toanmath.com/2025/12/de-cuoi-hoc-ki-1-toan-6-nam-2025-2026-truong-thcs-ngo-si-lien-ha-noi.html) · nguyen-van · HK1 2025-2026; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=cao); biểu điểm: có
- [Đề cuối HK1 Toán 6, THCS Ngọc Lâm (phường Bồ Đề)](https://thcs.toanmath.com/2026/01/de-hoc-ki-1-toan-6-nam-2025-2026-truong-thcs-ngoc-lam-ha-noi.html) · nguyen-van · HK1 2025-2026; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=trung-binh); biểu điểm: không
- [Đề cuối HK1 Toán 6, THCS Tân Triều](https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ky-1-toan-6-nam-2025-2026-truong-thcs-tan-trieu-ha-noi.html) · nguyen-van · HK1 2025-2026; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=trung-binh); biểu điểm: không
- [Đề cuối HK1 Toán 6, THCS Ái Mộ (phường Bồ Đề)](https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ki-1-toan-6-nam-2025-2026-truong-thcs-ai-mo-ha-noi.html) · nguyen-van · HK1 2025-2026; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=cao); biểu điểm: có
- [Đề cuối HK1 Toán 6, THCS Đỗ Ngọc Du (xã Đại Thanh)](https://thcs.toanmath.com/2026/01/de-hoc-ki-1-toan-6-nam-2025-2026-truong-thcs-do-ngoc-du-ha-noi.html) · nguyen-van · HK1 2025-2026; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=cao); biểu điểm: có
- [Đề kiểm tra cuối học kì 1 Toán 6, THCS Phúc Đồng (Long Biên)](https://thcs.toanmath.com/2025/01/de-cuoi-ki-1-toan-6-nam-2024-2025-truong-thcs-phuc-dong-ha-noi.html) · nguyen-van-anh · HK1 2024-2025; đọc qua toan6/research/de.json (nguon_doc=anh-de-goc, do_tin_cay=cao); biểu điểm: có
- [Đề kiểm tra cuối kì I Toán 6, Phòng GD&ĐT huyện Chương Mỹ](https://thcs.toanmath.com/2024/12/de-cuoi-ki-1-toan-6-nam-2024-2025-phong-gddt-chuong-my-ha-noi.html) · nguyen-van · HK1 2024-2025; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=cao); biểu điểm: có
- [Đề kiểm tra học kì 1 Toán 6, THCS Ngọc Lâm (Long Biên)](https://thcs.toanmath.com/2025/01/de-cuoi-hoc-ki-1-toan-6-nam-2024-2025-truong-thcs-ngoc-lam-ha-noi.html) · nguyen-van-anh · HK1 2024-2025; đọc qua toan6/research/de.json (nguon_doc=anh-de-goc, do_tin_cay=trung-binh); biểu điểm: không
- [Đề kiểm tra học kì 1 Toán 6, Trường Ban Mai (Ban Mai School)](https://thcs.toanmath.com/2025/01/de-cuoi-hoc-ki-1-toan-6-nam-2024-2025-truong-ban-mai-school-ha-noi.html) · nguyen-van · HK1 2024-2025; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=cao); biểu điểm: có
- [Đề kiểm tra học kì 1 Toán 6, Trường THCS và THPT M.V. Lô-mô-nô-xốp (Nam Từ Liêm)](https://thcs.toanmath.com/2024/12/de-cuoi-hoc-ki-1-toan-6-nam-2024-2025-truong-m-v-lomonoxop-ha-noi.html) · nguyen-van-anh · HK1 2024-2025; đọc qua toan6/research/de.json (nguon_doc=anh-de-goc, do_tin_cay=trung-binh); biểu điểm: không
- [Đề kiểm tra học kì I Toán 6, THCS Phúc Diễn (Bắc Từ Liêm)](https://thcs.toanmath.com/2024/12/de-hoc-ki-1-toan-6-nam-2024-2025-truong-thcs-phuc-dien-ha-noi.html) · nguyen-van-anh · HK1 2024-2025; đọc qua toan6/research/de.json (nguon_doc=anh-de-goc, do_tin_cay=trung-binh); biểu điểm: không
- [Đề giữa HK1 Toán 6, THCS Thiên Lộc (xã Thiên Lộc)](https://thcs.toanmath.com/2026/11/de-giua-hoc-ki-1-toan-6-nam-2026-2027-truong-thcs-thien-loc-ha-noi.html) · nguyen-van · GK1 2026-2027; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=cao); biểu điểm: có
- [Đề giữa HK1 Toán 6, THCS Trịnh Thế Xương](https://thcs.toanmath.com/2026/11/de-giua-ki-1-toan-6-nam-2026-2027-truong-thcs-trinh-the-xuong-ha-noi.html) · nguyen-van · GK1 2026-2027; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=cao); biểu điểm: có
- [Đề giữa HK1 Toán 6, Trường TH và THCS Tây Hồ (phường Tây Hồ)](https://thcs.toanmath.com/2026/11/de-giua-hoc-ki-1-toan-6-nam-2026-2027-truong-th-thcs-tay-ho-ha-noi.html) · nguyen-van · GK1 2026-2027; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=cao); biểu điểm: có
- [Đề giữa HK1 Toán 6, Trường TH&THCS Tiên Dương (phân hiệu THCS)](https://thcs.toanmath.com/2026/11/de-giua-ky-1-toan-6-nam-2026-2027-truong-ththcs-tien-duong-ha-noi.html) · nguyen-van · GK1 2026-2027; đọc qua toan6/research/de.json (nguon_doc=pdf-chu, do_tin_cay=cao); biểu điểm: có

`do_tin_cay`: "nguyen-van" = PDF có chữ; "nguyen-van-anh" = đề ảnh được chép tay vào de.json (de.json ghi tin cậy trung bình). Tất cả câu trích nguyên văn qua `toan6/research/de.json`; không đọc lại URL trong đợt này.

## Vòng 2 (sau kiểm tra chéo giải mù: 18 lời giải bắt đúng 1 lỗi, 3 đủ điểm)
| Vấn đề | Sửa |
|---|---|
| TB4-02 chỉ thiếu "Vậy x = −6" (quá nhẹ) | Thay bằng bài Tây Hồ: tính đủ đến số tiền nhưng kết luận trả lời diện tích |
| TB2-03 tìm x thuần thiếu lập luận ƯCLN (quá nhẹ) | Thay bằng bài thực tế Ban Mai (ƯCLN 3 số), hướng dẫn chấm có câu lập luận |
| TB1-02 chỉ thiếu a ∈ N* (quá nhẹ) | Bỏ hẳn dòng gọi ẩn (a xuất hiện không giới thiệu); loại 1 đổi tên thành "Thiếu gọi ẩn, hoặc thiếu điều kiện của ẩn" |
| TB1-01 và TB1-03 gần như một lời giải | TB1-03 đổi sang Ngọc Lâm 2025, cách giải liệt kê bội của 18 trong khoảng |
| TB5-01/02/03 lỗi đơn vị nhẹ | Sai đơn vị hiện ở cả dòng tính lẫn câu trả lời của ý; TB5-03 đổi sang Chương Mỹ (số viên gạch ghi cm²) |
| TB4-01 thiếu hẳn một ý trả lời | Đủ mọi phép tính; kết luận "Vậy x = 6 và 4" không trả lời câu hỏi bằng lời: đúng loại 4 |
| TB6-03 BCNN sai mà đáp số đúng | Giữ; thêm trường `chu_y` ghi rõ chủ ý |

## Vấn đề mở (cần chị chốt)
1. Giữ 6 loại hay gộp còn 4 (xem trên).
2. TB3-02 là câu phát triển (đề gốc hỏi số nguyên, đổi thành số tự nhiên để có nghiệm phải loại).
3. Loại 5: mỗi lời giải sai cùng một đơn vị ở 2 dòng (một lỗi hiểu, hiện 2 lần); chị xem có coi là đúng một lỗi không.
4. Chưa có dữ liệu bài làm thật.

## Vòng 3 (chị duyệt: loại 2–6 và đủ điểm ổn; loại 1 cần đa dạng)
- Loại 1 đổi tên: "Gọi ẩn thiếu đơn vị hoặc điều kiện, hoặc không gọi ẩn mà dùng luôn chữ".
- Ba lời giải loại 1 là ba biến thể: TB1-01 gọi ẩn thiếu điều kiện (có đơn vị); TB1-02 không gọi ẩn, dùng luôn chữ a; TB1-03 gọi ẩn có điều kiện nhưng thiếu đơn vị "(học sinh)".
- Ranh giới 1/5 (ghi trong `quy_uoc`): thiếu đơn vị KHI GỌI ẨN là loại 1; loại 5 chỉ là sai đơn vị ở dòng tính/kết quả.

## Vòng 4 (16/12, sau giải mù lại: `toan6/review/GIAI-MU-2026-12-16.md`)
| Câu | Đã sửa |
|---|---|
| TB2-02 | đổi vị trí lỗi: lập luận có nhưng thiếu "x lớn nhất nên x = ƯCLN" ở dòng 2 (loc L1, G2, L3), thay cho thiếu cả dòng ở khe sau dòng 1. |
| TB2-03 | đổi vị trí lỗi: tính ƯCLN ở dòng 1, gọi ẩn ở dòng 2, thiếu lập luận ở khe sau dòng 2 (loc G2, L2). |
| TB4-01 | thêm dòng "Suy ra x = 6 (thoả mãn)" để lời giải chỉ còn một lỗi; lỗi chuyển thành thiếu câu trả lời câu hỏi thứ nhất ở khe sau dòng 4 (loc G4, L3), dòng cuối trả lời đúng câu hỏi thứ hai. |
| TB4-03 | đổi vị trí lỗi: bỏ câu kết luận (lỗi thành thiếu dòng ở khe sau dòng 5, loc G5, L4) thay cho kết luận trả lời BCNN ở dòng cuối. |
| TB5-01 | đổi vị trí lỗi: từ ý a (dòng 1–2, chu vi ghi m²) sang ý b (dòng 4–5, diện tích ao ghi m); thêm câu "Vậy" đúng cho ý a. |
| TB5-02 | đổi vị trí lỗi: từ ý 2a (dòng 3–4, diện tích ghi m) sang ý 1 (dòng 1–2, chu vi ghi m²); thêm câu "Vậy" đúng cho ý 2a. |
| TB5-03 | thêm câu "Vậy" đúng cho ý b (dòng 4); lỗi vẫn ở ý c, giờ là dòng 7–8 (loc L6, L7). |
| TB0-03 | sửa "4¹" thành "2²" ở đề và dòng 1 (giá trị không đổi, nghiệm x = −8). |

Vị trí lỗi sau khi sửa (để không bấm theo thói quen):
- Loại 2: TB2-01 khe sau dòng 1; TB2-02 dòng 2 (lập luận thiếu một nửa); TB2-03 khe sau dòng 2 (tính ƯCLN trước, gọi ẩn sau).
- Loại 4: TB4-01 khe sau dòng 4 (giữa bài, thiếu câu trả lời câu hỏi thứ nhất); TB4-02 dòng cuối (trả lời diện tích thay tiền); TB4-03 khe sau dòng cuối (thiếu hẳn kết luận).
- Loại 5: TB5-02 đầu bài (dòng 1–2), TB5-01 giữa bài (dòng 4–5), TB5-03 cuối bài (dòng 7–8); mỗi lời giải có câu "Vậy" đúng ở ý khác.
- TB1-01, TB1-03 giữ nguyên (founder chốt 16/12).

## Vòng 5 (16/12, tech team tự kiểm: `toan6/review/TU-KIEM-2026-12-16.md`, QUYET-DINH 3f)
| Câu | Đã sửa |
|---|---|
| TB2-03 | thêm G0, L0 vào loc (chỗ thiếu lập luận có thể nhìn là trước/tại dòng tính ƯCLN). |
| TB4-03 | bỏ "Em hãy" ở đề (câu hỏi không xưng hô). |
| TB5-02 | hình: nhãn "20 m" dời vào bên phải nét đứt AD; hai nhãn "3 m" đặt dưới đáy, lệch ra ngoài tên D, C; thêm lề dưới (điểm ẩn) để không bị cắt mép khung. |
| TB5-03 | thêm câu "Vậy diện tích mảnh đất là 600 m²" cho ý a (dòng 2) để lời giải chỉ còn đúng một lỗi; lỗi ở dòng 8–9 (loc L7, L8). |

- TB4-03 bỏ "Em hãy"; TB5-03 thêm câu Vậy cho ý a (lỗi dời sang dòng 8–9); TB2-03 loc thêm G0, L0; TB5-02 nhãn hình 20 m, 3 m dời, thêm lề dưới.
- Không đổi số các câu chẩn đoán trùng đề luyện (QUYET-DINH 3f: đề luyện sẽ đổi số).
