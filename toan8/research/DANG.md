# Dạng chuẩn Toán 8 HK1 (KNTT) và khớp câu đề thật · 16/12/2026

Dữ liệu máy đọc: `dang.json` (cùng thư mục). File có 5 phần: `meta` (quy ước), `dang` (bảng dạng chuẩn), `khop` (mỗi câu/ý của 38 đề trong `de.json` đúng một dòng), `tong_hop` (độ phủ theo mảnh, top dạng, mảnh/dạng không có câu, câu ngoài phạm vi, cấu trúc thiếu), `de_xuat_chandoan` (khung bài chẩn đoán, chỉ đề xuất).
Đi theo trục founder chốt: **mảnh kiến thức (`manh.json`) → dạng chuẩn → các câu đề thật khớp dạng**. Ngân hàng tự luyện của mỗi dạng lấy từ các dòng `khop` cùng mã dạng (không sinh câu bằng thuật toán).

## 0. Tóm tắt

- **91 dạng chuẩn**: 86 dạng nội dung thuộc 30 mảnh KNTT (trong đó 6 dạng nâng cao, chỉ để tự luyện) + 5 dạng trình bày (dạng ngang, không xếp câu đề). Trung bình 2,9 dạng/mảnh.
- **Đã khớp 588/588 câu/ý** của 38 đề (script kiểm: mỗi câu trong `de.json` có đúng một dòng trong `khop`, không thừa, không trùng). 448 câu vào dạng chuẩn, **138 câu `ngoai-pham-vi-kntt`** (phân thức, hình chóp, Pythagore, hàm số; **toàn bộ ở đề kiểu B**), **2 câu `khong-ro`**.
- Chia theo kiểu đề: kiểu A (KNTT, 14 đề kể cả phần chung + 4A của Chương Mỹ) 259 câu; kiểu B (Cánh diều/CTST, 12 đề + 4B Chương Mỹ) 239 câu, trong đó 138 câu ngoài phạm vi; giữa kì 90 câu (11/12 đề chỉ có mô tả dạng).
- **Thi nhiều nhất ở đề kiểu A** (số đề / 14): `P3.nhom-ntc` 10/14; `P1.ntc-don-thuc` 10/14; `D4.tim-x-thu-gon` 9/14; `P3.nhom-hdt` 8/14; `T5.chung-minh-hcn` 8/14; `L3.chung-minh` 7/14; `P4.hdt` 7/14; `H1.rut-gon` 7/14; `P4.ntc` 7/14; `L5.do-khoang-cach` 6/14; `P4.nhieu-buoc` 6/14; `H4.rut-gon` 6/14.
- **Mảnh KNTT không có câu đề nào: L2** (Thalès đảo). Mảnh không có câu nào ở đề kiểu A: T3, L2.
- **Dạng không có câu gốc** (6): `D3.tim-da-thuc`, `H2.tinh-nhanh`, `T1.yeu-to`, `T7.dieu-kien-hinh-vuong`, `L2.chung-minh-song-song`, `S1.tinh-hop-li`.
- **Cấu trúc kiến thức**: chỉ 2 câu `khong-ro` (đối xứng tâm/trục lớp 6; tính nhanh phân số). Thiếu thật là **mảnh hàm số bậc nhất** cho nhánh Cánh diều (21 câu) và chỗ ghi `dang_bai` của P3, T8, L1, D4 (mục 6). Không sửa `manh.json`.
- **Đề xuất khung chẩn đoán** (mục cuối): Phần 1 có 24 vị trí trên 21 mảnh (~18 phút), Phần 2 có 4 bài TL1–TL4 kiểu A (~16 phút), Phần 3 có 5 lời giải theo 4 lỗi biểu điểm thật (~6 phút). Bỏ L2, T1, T3, D2, D6, T8 khỏi Phần 1 (lí do ở mục cuối).

## 1. Quy ước khớp

- ma = <mảnh>.<tên-ngắn>; mỗi dạng thuộc đúng một mảnh (manh) của manh.json; manh_phu chỉ để tham khảo.
- khop: mỗi phần tử de[i].cau có đúng một dòng (de_idx, vi_tri). dang = mã dạng chuẩn, hoặc "ngoai-pham-vi-kntt" (kèm manh_mo_rong F1/F2/F3/Y1/C1, hoặc null khi là hàm số; bien_the ghi <mảnh mở rộng>.<việc>, HS.* = hàm số) hoặc "khong-ro" (ghi_chu = lý do).
- Câu chùm (Đ/S, trả lời ngắn nhiều ý, trắc nghiệm giữa kì chỉ có mô tả, bài hình giữa kì mô tả cả bài) hoặc ý ghép nhiều dạng: dang = dạng chính (để đếm), dang_phu = các dạng phụ (đếm riêng ở so_lan_y_phu).
- kieu_de: A = 13 đề thứ tự KNTT + phần chung và Câu 4A của Chương Mỹ 24 (đếm thành 14 đề); B = 12 đề thứ tự Cánh diều/CTST + Câu 4B của Chương Mỹ; GK = 12 đề giữa HK1 2026–2027 (11/12 chỉ có mô tả dạng).
- Tìm x: sau thu gọn còn bậc nhất (x² triệt tiêu) → D4.tim-x-thu-gon (kể cả có khai triển hằng đẳng thức); phải viết thành tích bằng 0 → P4.* (ntc / hdt / nhieu-buoc).
- Rút gọn: có lập phương một tổng/hiệu → H3.rut-gon; có tổng/hiệu hai lập phương → H4.rut-gon; có bình phương hoặc hiệu hai bình phương → H1.rut-gon (manh_phu H2); không có hằng đẳng thức → D4.nhan-da-da / D5.chia-da-thuc.
- Phân tích: một hằng đẳng thức trực tiếp → P2; đặt nhân tử chung rồi hằng đẳng thức (hoặc ngược lại) → P3.phoi-hop-ntc-hdt; nhóm → P3.nhom-*; câu 'viết thành tích' không nói 'phân tích' → H2/H4.
- Hình: ý a/b chứng minh hoặc 'là hình gì' → dạng chung-minh của hình đáp án (T2/T4/T5/T6/T7); ý dùng đường trung bình → L3.chung-minh; ý c thẳng hàng/vuông góc/trọng tâm/tam giác bằng nhau → T8.*; thực tế dùng trung điểm → L3.thuc-te, dùng tỉ lệ khác → L5.*.
- Pythagore, hình chóp, phân thức, hàm số luôn là ngoai-pham-vi-kntt (với KNTT chúng ở HK2), kể cả khi nằm trong bài hình tứ giác.
- Dạng ngang (dang_ngang = true): 5 dạng trình bày, không xếp câu đề; đo trên câu của dạng nội dung bằng K6. manh của dạng ngang là mảnh nơi lỗi bị trừ điểm nhiều nhất.
- Dạng nang_cao = true: bài 0,5–1 điểm ngoài yêu cầu cần đạt, gắn mảnh gần nhất; chỉ để tự luyện.
- vi_tri_chuan: TN (nhiều lựa chọn), DS (Đúng/Sai), TLN (trả lời ngắn), TLk (tự luận Bài k theo đề gốc; Hoài Đức đánh số liên tục 13–17 → Bài 1–5).
- do_tren_may: duoc | mot-phan | khong (nghĩa như KIEN-THUC-HK1.md mục 3.1). may_tinh_lam_ho: co = máy tính cầm tay (fx-580VN X) bấm ra đáp số cuối mà không cần kiến thức của dạng; khong = máy không làm hộ hoặc chỉ làm phần số (đáp số vẫn mang mã lỗi nếu chọn số liệu khéo) — xem may_tinh_ghi_chu.
- ky_thuat: K1–K8 theo toan6/bank/de/BRIEF.md; thêm cho lớp 8: K9 = bài dẫn chứng minh hình D-017 với Hộp đồ nghề (KIEN-THUC mục 4.3); K10 = gõ biểu thức nhiều biến có kiểm dạng (thu-gon / bat-ky / dang-luy-thua / nhan-tu, KIEN-THUC mục 4.2). Vì được dùng máy tính: dạng nào máy làm hộ đáp số thì ky_thuat ghi cách đo thay (hỏi biểu thức, dạng tích, bước).
- Đếm: so_lan/so_de trên 38 đề; so_*_kieu_a / kieu_b / giua_ki tách theo kieu_de. 'Thi nhiều ở kiểu A' xếp theo so_de_kieu_a (trên 14).
- **Lệch so với `manh_goi_y` trong `de.json`**: 80 dòng có mảnh của dạng khác `manh_goi_y` (mục 7). **Khi gắn `manh` cho đề luyện, lấy theo mảnh của dạng chuẩn**, không theo `manh_goi_y`.

## 2. Bảng dạng chuẩn theo mảnh

Cột "A / B / GK": số câu (số đề) ở đề kiểu A (trên 14), kiểu B (trên 13), giữa kì (trên 12). "Phụ": số lần là ý phụ (`dang_phu`). "Máy": đo trên web được / một phần / không. "MTCT": máy tính cầm tay làm hộ đáp số (có/không). "Kỹ thuật" là K1–K10 (mục 1). Nhận diện, lỗi hay gặp, ghi chú máy tính đầy đủ trong `dang.json`. Dạng có dấu ★ là nâng cao.

### D1. Đơn thức nhiều biến: nhận biết, thu gọn, hệ số, bậc, đơn thức đồng dạng

Mảnh: 12 câu chính; kiểu A 2/14 đề (kể cả ý phụ 2/14), kiểu B 2/13, giữa kì 6/12. Tiên quyết: –.

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | A | B | GK | Phụ | Vị trí | Máy | MTCT | Kỹ thuật |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `D1.nhan-biet` | Nhận biết đơn thức, đơn thức thu gọn | Chọn/đếm biểu thức là đơn thức; chọn đơn thức thu gọn. Có biến ở mẫu hoặc có phép cộng thì không phải đơn thức. Câu chùm trắc nghiệm giữa kì (mô tả) mở đầu bằng nhận biết đơn thức cũng xếp đây, các ý sau ghi dang_phu. | chon-don-thuc (2); dem (1); thu-gon (1); chum-tn (3) | 1 (1) | 3 (2) | 3 (3) | – | TN (7) | được | không | K1/K7: chọn nhiều (không báo trước số lựa chọn đúng, A10); mỗi phương án sai ứng một lỗi (biến ở mẫu, có phép cộng, số không phải đơn thức). |
| `D1.he-so-bac-dong-dang` | Hệ số, bậc của đơn thức; đơn thức đồng dạng | Hỏi hệ số, phần biến, bậc của một đơn thức; chọn cặp đơn thức đồng dạng/không đồng dạng. | bac (1); dong-dang (1); chum-tn (1) | – | – | 3 (2) | 2 | TN (3) | được | không | K1: gõ số (chọn số liệu để 'số mũ lớn nhất' ≠ 'tổng số mũ'); K7 chọn nhiều cho đồng dạng. |
| `D1.thu-gon-tich` | Thu gọn tích các đơn thức; cộng trừ đơn thức đồng dạng | Thu gọn (−4x²y)·(1/2)x³y²; thu gọn đơn thức rồi nêu hệ số, bậc. | tich (1); tu-luan-mo-ta (1) | 1 (1) | – | 1 (1) | – | TN (1), TL1 (1) | được | không | K10: gõ đơn thức, chấm biểu thức nhiều biến + kiểm dạng 'một đơn thức thu gọn'. Trắc nghiệm: mỗi phương án sai một lỗi (nhân số mũ, sai dấu). |

### D2. Đa thức nhiều biến: thu gọn, bậc, giá trị

Mảnh: 11 câu chính; kiểu A 5/14 đề (kể cả ý phụ 6/14), kiểu B 2/13, giữa kì 4/12. Tiên quyết: D1.

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | A | B | GK | Phụ | Vị trí | Máy | MTCT | Kỹ thuật |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `D2.nhan-biet-da-thuc` | Nhận biết đa thức | Chọn biểu thức không phải là đa thức (có biến ở mẫu, căn), hoặc đa thức không là đơn thức. | – | 1 (1) | 1 (1) | 1 (1) | – | TN (3) | được | không | K1/K7: chọn nhiều; có phương án chia cho hằng số để bắt lỗi ngược. |
| `D2.thu-gon-bac` | Thu gọn đa thức, tìm bậc | Thu gọn đa thức nhiều biến (gộp hạng tử đồng dạng) rồi tìm bậc. | thu-gon (1); bac (0); tu-luan-mo-ta (0) | – | 1 (1) | – | 9 | TN (1) | được | không | K10: gõ đa thức, kiểm dạng thu-gon; K1 gõ bậc với số liệu có hạng tử bậc cao triệt tiêu. |
| `D2.gia-tri` | Tính giá trị đa thức/biểu thức tại giá trị cho trước | Tính giá trị biểu thức (thường sau khi đã rút gọn ở ý trước) tại x, y cho trước. | truc-tiep (2); sau-rut-gon (2); tu-luan-mo-ta (3) | 4 (4) | – | 3 (3) | 7 | TL1 (4), TL2 (3) | một phần | **có** | Không dùng đáp số làm câu chẩn đoán. Trong đề luyện: K1 'chỉ đo ra đúng kết quả', đặt sau ý rút gọn (K10) để điểm nằm ở ý rút gọn; hoặc hỏi 'biểu thức sau rút gọn là gì' trước khi hỏi giá trị. |

### D3. Cộng, trừ đa thức nhiều biến

Mảnh: 2 câu chính; kiểu A 1/14 đề (kể cả ý phụ 2/14), kiểu B 0/13, giữa kì 1/12. Tiên quyết: D2.

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | A | B | GK | Phụ | Vị trí | Máy | MTCT | Kỹ thuật |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `D3.cong-tru` | Cộng, trừ hai đa thức | Tính A + B, A − B với hai đa thức cho trước. | – | 1 (1) | – | 1 (1) | 4 | TN (1), TL2 (1) | được | không | K10: gõ đa thức thu gọn; đáp án sai 'chỉ đổi dấu hạng tử đầu' có mã riêng. |
| `D3.tim-da-thuc` | Tìm đa thức M thỏa M ± A = B | Cho đẳng thức chứa đa thức chưa biết, tìm đa thức đó. | – | – | – | – | 3 | chưa gặp trong 38 đề | được | không | K10: gõ M; K4 chọn 'M = B − A hay A + B' trước khi gõ. |

### D4. Nhân đơn thức, nhân đơn thức với đa thức, nhân hai đa thức

Mảnh: 38 câu chính; kiểu A 10/14 đề (kể cả ý phụ 10/14), kiểu B 5/13, giữa kì 11/12. Tiên quyết: D1, D3.

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | A | B | GK | Phụ | Vị trí | Máy | MTCT | Kỹ thuật |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `D4.nhan-don-da` | Nhân đơn thức với đa thức | Tính A·B với A là đơn thức; chọn kết quả phép nhân. | – | 2 (2) | – | 1 (1) | 7 | TN (2), TL1 (1) | được | không | K10: gõ đa thức thu gọn; trắc nghiệm mỗi phương án sai một lỗi (bỏ hạng tử, sai dấu, nhân hệ số sai). |
| `D4.nhan-da-da` | Nhân hai đa thức; thực hiện phép tính, rút gọn biểu thức không dùng hằng đẳng thức | Tính A·B với hai đa thức; rút gọn biểu thức chỉ cần nhân phá ngoặc và thu gọn (không có hằng đẳng thức). | tich-hai-da-thuc (2); phep-tinh-mo-ta (4) | 2 (2) | – | 4 (4) | 4 | TL1 (6) | được | không | K10: gõ đa thức thu gọn (kiểm dạng thu-gon, nếu không em gõ lại nguyên đề vẫn đúng); K2 tách: tích từng cặp → thu gọn. |
| `D4.chung-minh-bieu-thuc` | Chứng minh biểu thức không phụ thuộc biến / luôn dương / chia hết | Đề yêu cầu chứng minh giá trị biểu thức không phụ thuộc biến, luôn dương với mọi x, hoặc chia hết cho một số với mọi số nguyên. | khong-phu-thuoc (2); luon-duong (1); chia-het (0) | 1 (1) | – | 2 (2) | 2 | TL1 (1), TL2 (1), TL4 (1) | một phần | không | K10: gõ kết quả rút gọn (một số, hoặc (a + b)² + 2025 kiểm dạng); K4 chọn lập luận kết luận ('vì kết quả không chứa biến' / 'vì bình phương ≥ 0'). |
| `D4.tim-x-thu-gon` | Tìm x sau khi nhân phá ngoặc, thu gọn (về bậc nhất) | Tìm x mà sau khi nhân/khai triển hằng đẳng thức và thu gọn, x² triệt tiêu, còn phương trình bậc nhất ax + b = c. Nếu sau thu gọn còn x² và phải phân tích thành tích thì sang P4. | bo-ngoac (3); nhan-da-thuc (8); co-hdt (8); ket-hop-chia (1); mo-ta (6) | 9 (9) | 6 (5) | 11 (10) | 2 | TL1 (3), TL2 (19), TL3 (4) | một phần | **có** | Đáp số x không đo được. K2 + K10: hỏi 'vế trái sau khi thu gọn' (gõ biểu thức bậc nhất, kiểm dạng thu-gon) rồi mới hỏi x; lỗi khai triển nằm ở bước 1. |

### D5. Chia đơn thức cho đơn thức, chia đa thức cho đơn thức

Mảnh: 12 câu chính; kiểu A 4/14 đề (kể cả ý phụ 7/14), kiểu B 1/13, giữa kì 5/12. Tiên quyết: D1, D4.

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | A | B | GK | Phụ | Vị trí | Máy | MTCT | Kỹ thuật |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `D5.chia-don-thuc` | Chia đơn thức cho đơn thức | Tính A : B với A, B là đơn thức; tìm đơn thức bị chia. | – | 1 (1) | – | 2 (2) | 4 | TN (2), TL1 (1) | được | không | K10: gõ đơn thức thu gọn; trắc nghiệm mỗi phương án một lỗi (chia số mũ, sai dấu). |
| `D5.chia-da-thuc` | Chia đa thức cho đơn thức (kể cả rút gọn có phép chia) | Tính (đa thức) : (đơn thức); rút gọn biểu thức mà phép chia đa thức cho đơn thức là phần chính (không có hằng đẳng thức). | mot-phep (3); ket-hop-nhan (2); chon-khang-dinh (1); ds-chum (1) | 4 (3) | 1 (1) | 2 (2) | 9 | TN (3), DS (1), TL1 (2), TL2 (1) | được | không | K10: gõ đa thức thu gọn; mã riêng cho 'thiếu hạng tử 1'. |
| `D5.chia-co-du` ★ | Phép chia đa thức có dư, tìm hệ số (nền lớp 7) | Tìm a, b để đa thức chia cho đa thức bậc hai có dư cho trước; dùng phép chia có dư để tính giá trị. Chia đa thức cho đa thức (một biến) là nội dung lớp 7 KNTT, không có trong yêu cầu cần đạt lớp 8. | – | 1 (1) | – | 1 (1) | – | TL2 (1), TL5 (1) | một phần | không | K2: gõ thương, gõ dư từng bước; K1 gõ a, b. |

### D6. Lập đa thức biểu thị đại lượng thực tế (diện tích, thể tích, chi phí)

Mảnh: 28 câu chính; kiểu A 3/14 đề (kể cả ý phụ 4/14), kiểu B 6/13, giữa kì 12/12. Tiên quyết: D4, D3.

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | A | B | GK | Phụ | Vị trí | Máy | MTCT | Kỹ thuật |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `D6.viet-bieu-thuc` | Viết đa thức biểu thị đại lượng thực tế (diện tích, tiền, quãng đường) | Bài lời văn yêu cầu viết biểu thức (đa thức) theo x, y biểu thị diện tích phần còn lại, số tiền phải trả, quãng đường… | dien-tich (5); tien (8); quang-duong (2); nc-tim-x (1) | 1 (1) | 1 (1) | 14 (12) | 2 | TN (1), TL1 (1), TL2 (1), TL3 (10), TL4 (1), TL5 (2) | một phần | không | K10: gõ biểu thức, chấm 'bat-ky' (chỉ cần tương đương); K2 tách: kích thước mới → biểu thức → thu gọn. |
| `D6.tinh-gia-tri` | Tính giá trị biểu thức thực tế tại số cụ thể | Ý sau của bài D6: thay số vào biểu thức vừa lập để ra diện tích, số tiền. | – | 1 (1) | – | 1 (1) | 9 | TL1 (1), TL3 (1) | một phần | **có** | K1 'chỉ đo ra đúng kết quả'; điểm chính đặt ở ý viết biểu thức. Gắn L5.tb-thieu-ket-luan khi đo trình bày. |
| `D6.nc-cuc-tri` ★ | Cực trị thực tế (doanh thu, diện tích lớn nhất, rào ba mặt) | Bài 0,5đ: lập biểu thức một biến theo đại lượng thay đổi (tăng giá – bớt khách, rào ba mặt, giảm dài tăng rộng) rồi tìm GTLN/GTNN bằng bình phương. Không có trong yêu cầu cần đạt. | doanh-thu (3); hinh-hoc (7) | 2 (2) | 6 (6) | 2 (2) | – | TL5 (7), TL6 (3) | một phần | không | K10 gõ biểu thức theo x + K8 điền dạng a − (x − b)² + K1 gõ giá trị x. Chỉ để tự luyện. |

### H1. Bình phương của một tổng, một hiệu

Mảnh: 39 câu chính; kiểu A 13/14 đề (kể cả ý phụ 13/14), kiểu B 4/13, giữa kì 7/12. Tiên quyết: D4.

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | A | B | GK | Phụ | Vị trí | Máy | MTCT | Kỹ thuật |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `H1.khai-trien` | Khai triển bình phương một tổng, một hiệu | Chọn/gõ khai triển (A ± B)², kể cả hệ số (2x + 3)², (x − 2y)². | – | 3 (3) | – | 1 (1) | 1 | TN (4) | được | không | K10: gõ đa thức thu gọn; trắc nghiệm giữ 4 phương án, mỗi phương án sai một lỗi (thiếu 2ab, không bình phương hệ số, thiếu hệ số 2). |
| `H1.dien-khuyet` | Điền hạng tử còn thiếu; viết dưới dạng bình phương | x² + 6xy + … = (x + 3y)²; (x + 1)² = x² + □ + 1; viết biểu thức thành bình phương. | – | 1 (1) | 2 (2) | – | 1 | TN (3) | được | không | K10: gõ đơn thức/biểu thức, kiểm dạng dang-luy-thua khi hỏi 'viết dưới dạng bình phương'. |
| `H1.rut-gon` | Rút gọn biểu thức có hằng đẳng thức bậc hai (bình phương tổng/hiệu, hiệu hai bình phương) | Bài 1 tự luận: rút gọn biểu thức gồm (A ± B)², (A − B)(A + B), tích đa thức, có thể kèm phép chia cho đơn thức. Có lập phương thì sang H3/H4.rut-gon. | binh-phuong (6); hieu-hai-binh-phuong (1); ket-hop-chia (3); mo-ta (2) | 7 (7) | 1 (1) | 4 (4) | 3 | TL1 (11), TL2 (1) | được | không | K10: gõ kết quả thu gọn (kiểm dạng thu-gon); K2 tách: khai triển từng hằng đẳng thức → thu gọn, để biết sai ở khai triển hay ở dấu ngoặc. |
| `H1.tinh-nhanh` | Tính nhanh bằng hằng đẳng thức bình phương | Tính nhanh 88² + 24·88 + 12², giá trị x² + 2x + 1 tại x = 99, 9x² + 6x + 1 tại x = 333. | – | 3 (3) | – | 2 (2) | – | TL1 (3), TL2 (2) | một phần | **có** | Không hỏi đáp số. K3/K10: hỏi 'viết biểu thức dưới dạng bình phương' (gõ (x + 1)², kiểm dang-luy-thua) hoặc chọn a, b; đáp số chỉ để 'đo ra đúng kết quả'. |
| `H1.nc-tong-binh-phuong-bang-0` ★ | Tổng các bình phương bằng 0 (điều kiện đối xứng) → tìm biến, tính giá trị | Bài 0,5đ: a² + b² + c² = ab + bc + ca; x + y + z = 9 và x² + y² + z² = 27; a³ + b³ + c³ = 3abc; P = −2 ⇒ (x + 1)² + (y − 1)² = 0… Đưa về tổng bình phương bằng 0 rồi suy ra giá trị. | doi-xung (1); tong-va-tong-binh-phuong (2); lap-phuong (2); tim-x-y (3); mo-ta (1) | 5 (5) | 2 (2) | 2 (2) | – | TL1 (1), TL4 (1), TL5 (7) | một phần | không | K8: điền biểu thức trung gian (2(a² + b² + c²) − 2(ab + bc + ca) = ?) + K5 sắp dòng lập luận. Chỉ để tự luyện. |
| `H1.nc-gtnn` ★ | Giá trị nhỏ nhất/lớn nhất của đa thức; bất đẳng thức | Bài 0,5đ: tìm GTNN của đa thức một/hai biến bằng cách đưa về tổng bình phương + hằng số; chứng minh bất đẳng thức có điều kiện. | mot-bien (0); hai-bien (4); bat-dang-thuc (1); mo-ta (1) | 3 (3) | – | 3 (3) | – | TL5 (5), TL6 (1) | một phần | không | K8: điền dạng (x + a)² + (y + b)² + c, gõ c và giá trị x, y. Chỉ để tự luyện. |

### H2. Hiệu hai bình phương

Mảnh: 4 câu chính; kiểu A 1/14 đề (kể cả ý phụ 2/14), kiểu B 3/13, giữa kì 0/12. Tiên quyết: D4.

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | A | B | GK | Phụ | Vị trí | Máy | MTCT | Kỹ thuật |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `H2.khai-trien` | Khai triển (A − B)(A + B) | Kết quả phép nhân (1 − 2x)(1 + 2x), (x − 3)(x + 3). | – | – | 2 (2) | – | 5 | TN (2) | được | không | K10: gõ đa thức; trắc nghiệm mỗi phương án sai một lỗi. |
| `H2.viet-thanh-tich` | Viết A² − B² thành tích (nhận biết hằng đẳng thức) | x² − 4 = ?; x² − 9 theo hằng đẳng thức; hoàn thành hằng đẳng thức hiệu hai bình phương. Nếu đề nói 'phân tích thành nhân tử' thì sang P2. | – | 1 (1) | 1 (1) | – | 2 | TN (2) | được | không | K10 kiểu nhan-tu hoặc trắc nghiệm có phương án (x − 9)(x + 9), (x − 3)². |
| `H2.tinh-nhanh` | Tính nhanh bằng hiệu hai bình phương (102·98, 53² − 47²) | Tính nhanh tích hai số đối xứng quanh số tròn chục, hiệu hai bình phương số. | – | – | – | – | – | chưa gặp trong 38 đề | một phần | **có** | Không hỏi đáp số; hỏi 'viết thành (a − b)(a + b) với a, b = ?' (K3). |

### H3. Lập phương của một tổng, một hiệu

Mảnh: 9 câu chính; kiểu A 6/14 đề (kể cả ý phụ 6/14), kiểu B 1/13, giữa kì 0/12. Tiên quyết: D4, H1.

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | A | B | GK | Phụ | Vị trí | Máy | MTCT | Kỹ thuật |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `H3.khai-trien-nhan-biet` | Lập phương một tổng, một hiệu: nhận biết, khai triển | Chọn cách viết 'lập phương một tổng của 2x và 3y'; khai triển (a ± b)³; tìm hệ số trong khai triển. | – | 1 (1) | – | – | 1 | TN (1) | được | không | K10: gõ khai triển; trắc nghiệm mỗi phương án một lỗi. |
| `H3.rut-gon` | Rút gọn biểu thức có lập phương một tổng/hiệu | Rút gọn (a + b)³ + (a − b)³ − 6ab², (a − b)³ + 3ab(a − b), (x + 3)³ − (x + 9)(x² + 3). | – | 3 (2) | – | – | 1 | TN (2), TLN (1) | được | không | K10: gõ biểu thức thu gọn; nếu đề gốc hỏi 'giá trị bằng bao nhiêu' (kết quả là hằng số) thì vẫn đo được vì phải rút gọn trước, nhưng CALC tại một giá trị x ra ngay → hỏi biểu thức trung gian. |
| `H3.tinh-nhanh` | Tính nhanh giá trị bằng lập phương (x³ + 3x² + 3x + 1 tại x = 19) | Giá trị của đa thức có dạng (x ± a)³ tại số tròn. | – | 1 (1) | – | – | – | TN (1) | một phần | **có** | Không hỏi đáp số; hỏi 'viết dưới dạng lập phương' (K10 kiểm dang-luy-thua). |
| `H3.nc-gia-tri-co-dieu-kien` ★ | Tính giá trị biểu thức có điều kiện (a + b = 1, 2x + y = 1, x + y + z = 0) | Bài 0,5đ: biến đổi biểu thức về lũy thừa của tổng đã biết để tính giá trị (hoặc GTNN có điều kiện). | tong-bang-1 (2); tong-bang-0 (1); gtnn (1) | 3 (3) | 1 (1) | – | – | TL5 (4) | một phần | **có** | K8: điền biểu thức trung gian (a³ + b³ = (a + b)³ − 3ab(a + b) = ?) + K5. Chỉ để tự luyện. |

### H4. Tổng và hiệu hai lập phương

Mảnh: 12 câu chính; kiểu A 10/14 đề (kể cả ý phụ 10/14), kiểu B 2/13, giữa kì 0/12. Tiên quyết: D4, H3.

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | A | B | GK | Phụ | Vị trí | Máy | MTCT | Kỹ thuật |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `H4.nhan-biet` | Tổng, hiệu hai lập phương: viết thành tích, thu gọn tích, điền khuyết | x³ − y³ viết thành tích; 27x³ + 8 viết thành tích; (x + 2)(x² − 2x + 4) thu gọn; điền ( ) trong x³ − y³ = (x − y)( ). | viet-thanh-tich (3); thu-gon-tich (2); dien-khuyet (1) | 4 (4) | 2 (2) | – | – | TN (4), TLN (1), TL2 (1) | được | không | K10 (nhan-tu hoặc thu-gon); trắc nghiệm 4 phương án đổi dấu từng chỗ. |
| `H4.rut-gon` | Rút gọn biểu thức có tổng/hiệu hai lập phương (kể cả rồi tính giá trị) | Rút gọn x³ − (x + 1)(x² − x + 1) + …; (x + 3)(x² − 3x + 9) − x(x² + 2) rồi tính tại x = 10. | rut-gon (3); roi-tinh-gia-tri (3) | 6 (6) | – | – | 2 | TN (2), TL1 (4) | được | không | K10: gõ kết quả rút gọn; với biến thể roi-tinh-gia-tri thì hỏi biểu thức rút gọn thay vì giá trị. |

### P1. Phân tích nhân tử: đặt nhân tử chung (kể cả đổi dấu)

Mảnh: 16 câu chính; kiểu A 12/14 đề (kể cả ý phụ 12/14), kiểu B 2/13, giữa kì 0/12. Tiên quyết: D4.

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | A | B | GK | Phụ | Vị trí | Máy | MTCT | Kỹ thuật |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `P1.ntc-don-thuc` | Phân tích bằng đặt nhân tử chung là đơn thức | x² − 7x; 6x²y − 9xy²; 10x + 5x²y; 2x³y + 6xy − 2x². | – | 10 (10) | 2 (2) | – | – | TL1 (6), TL2 (6) | được | không | K10 kiểu nhan-tu (là tích, bằng giá trị, triệt để): mã chua-triet-de cho 'chưa lấy hết hệ số/biến chung'. |
| `P1.ntc-da-thuc` | Nhân tử chung là đa thức, kể cả đổi dấu | x(x − 3) + 6(3 − x); x(x + 3) − 2(x + 3); 2x(x + 2) − x − 2; 3x(x − y) − 5x + 5y. | san (1); doi-dau (2); nhom-don-gian (1) | 4 (4) | – | – | – | TN (4) | được | không | K10 nhan-tu; trắc nghiệm mỗi phương án sai một lỗi đổi dấu. |

### P2. Phân tích nhân tử bằng hằng đẳng thức

Mảnh: 5 câu chính; kiểu A 2/14 đề (kể cả ý phụ 2/14), kiểu B 3/13, giữa kì 0/12. Tiên quyết: H1, H2, H3, H4.

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | A | B | GK | Phụ | Vị trí | Máy | MTCT | Kỹ thuật |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `P2.hdt-truc-tiep` | Phân tích bằng một hằng đẳng thức trực tiếp | x² − 9; 4x² − 1; (2x + 1)² − x²; 27x⁶ + 64y³. Chỉ một bước hằng đẳng thức, không đặt nhân tử chung trước. | hieu-hai-binh-phuong (4); binh-phuong (0); tong-lap-phuong (1) | 2 (2) | 3 (3) | – | – | TN (1), TL1 (4) | được | không | K10 nhan-tu; trắc nghiệm có phương án (4x − 1)(4x + 1), (2x − 1)². |

### P3. Phân tích nhân tử: nhóm hạng tử, phối hợp nhiều phương pháp

Mảnh: 39 câu chính; kiểu A 14/14 đề (kể cả ý phụ 14/14), kiểu B 5/13, giữa kì 2/12. Tiên quyết: P1, P2.

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | A | B | GK | Phụ | Vị trí | Máy | MTCT | Kỹ thuật |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `P3.nhom-ntc` | Nhóm hạng tử để có nhân tử chung | x² − 5x + xy − 5y; x² + 2x − xy − 2y; x³ + 2x² − x − 2; x² − 36 + xy + 6y; 4x³ − xy² − 4x² + y². | hai-cap (6); bac-ba (3); co-hdt (3); co-ngoac (1) | 11 (10) | 2 (1) | – | – | TN (2), TL1 (6), TL2 (5) | được | không | K10 nhan-tu (mã khong-phai-tich cho dạng dừng giữa chừng, chua-triet-de cho (x + 2)(x² − 1)); K3 hỏi 'nhóm hạng tử nào với nào'. |
| `P3.nhom-hdt` | Nhóm thành bình phương rồi dùng hiệu hai bình phương | x² + 4x + 4 − y²; x² − 6x + 9 − 4y²; 9x² + y² − 6xy − 4z²; 4x² − 4y² + 4x + 1. | – | 8 (8) | 4 (4) | – | – | TL1 (7), TL2 (5) | được | không | K10 nhan-tu; K3 hỏi bước trung gian 'viết thành (…)² − (…)²'. |
| `P3.phoi-hop-ntc-hdt` | Phối hợp đặt nhân tử chung và hằng đẳng thức (triệt để) | x²y − 4xy + 4y; 5x³ − 10x²y + 5xy²; x²y² − 6xy² + 9y²; x(x − 2) + x² − 4; (x³ − 8) − x²(x − 2). | ntc-roi-hdt (4); hdt-roi-ntc (1); hieu-lap-phuong (1) | 4 (3) | 2 (2) | – | – | TN (1), TL1 (3), TL3 (2) | được | không | K10 nhan-tu: mã chua-triet-de; K2 tách 'đặt nhân tử chung được gì' → 'phân tích tiếp'. |
| `P3.tach-hang-tu` | Phân tích bằng tách hạng tử (tam thức bậc hai, bậc ba) — ngoài yêu cầu cần đạt | x² + 6x − 27; x² + 2x − 3; x³ + x² − 5x − 2. Yêu cầu cần đạt KNTT không có tách hạng tử nhưng 3 đề kiểu A vẫn thi ở Bài 2. | tam-thuc (2); bac-ba (1) | 3 (3) | – | – | – | TL1 (1), TL2 (2) | được | không | K10 nhan-tu; K3 hỏi 'tách −27 = ? hay 6x = ?'. Chỉ để tự luyện (KIEN-THUC mục 1.1). |
| `P3.nc-phan-tich-ung-dung` ★ | Ứng dụng phân tích nhân tử nâng cao (số nguyên tố, nghiệm nguyên, điều kiện → giá trị, phương trình thực tế bậc ba) | Bài 0,5–1đ: n⁴ − 16n² + 100 là số nguyên tố; từ điều kiện phân tích được thành tích để tính ab; lập phương trình bậc ba thực tế rồi phân tích. | so-nguyen-to (1); dieu-kien-gia-tri (1); thuc-te-bac-ba (1); nghiem-nguyen (2) | 3 (3) | – | 2 (2) | – | TL1 (1), TL5 (4) | một phần | không | K8 + K5. Chỉ để tự luyện. |

### P4. Tìm x bằng cách đưa về tích bằng 0

Mảnh: 35 câu chính; kiểu A 12/14 đề (kể cả ý phụ 12/14), kiểu B 8/13, giữa kì 1/12. Tiên quyết: P1, P2, P3.

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | A | B | GK | Phụ | Vị trí | Máy | MTCT | Kỹ thuật |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `P4.ntc` | Tìm x: đặt nhân tử chung (kể cả nhóm đơn giản, đổi dấu) → tích bằng 0 | 3x² + 15x = 0; x(x − 4) + 7(x − 4) = 0; 2x(x − 5) − x + 5 = 0; x(x − 5) + 2(5 − x) = 0. | ntc-don-thuc (4); ntc-da-thuc (3); nhom (4); doi-dau (1) | 7 (7) | 5 (5) | – | – | TN (1), TL1 (4), TL2 (6), TL3 (1) | một phần | **có** | Đáp số không đo được. K10 nhan-tu: hỏi 'vế trái viết thành tích' trước; K6 chọn dòng sai (chia hai vế cho x). Tập nghiệm một ô chung (A10), chỉ đo 'ra đúng kết quả'. |
| `P4.hdt` | Tìm x: dùng hằng đẳng thức (kể cả đặt nhân tử chung rồi hằng đẳng thức) → tích bằng 0 | 2x³ − 18x = 0; x² − 9 + 4(x − 3) = 0; 4x² − (x − 2)² = 0; x³ − 4x² + 4x = 0; x² − 4 = 3x(x − 2). | hieu-hai-binh-phuong (1); ntc-hdt (6); hdt-ntc (5); nhom-hdt (1); chuyen-ve (2) | 8 (7) | 6 (5) | 1 (1) | – | TN (2), TL1 (5), TL2 (7), TL3 (1) | một phần | **có** | Như P4.ntc: K10 nhan-tu cho vế trái + K6 dòng sai; mã thiếu nghiệm âm. |
| `P4.nhieu-buoc` | Tìm x: nhóm/tách nhiều bước, bậc ba, có thừa số vô nghiệm | x³ − x² − 9x + 9 = 0; x³ + x² − 4x − 4 = 0; x³ − 11x² + 30x = 0; x² + 2x − 3 = 0; x³ − 64 − (x − 4)(3x + 1) = 0 (phải chỉ ra x² + x + 15 > 0). | nhom-bac-ba (2); tach (3); hieu-lap-phuong (2); thua-so-vo-nghiem (1) | 7 (6) | 1 (1) | – | – | TL1 (1), TL2 (6), TL3 (1) | một phần | **có** | K2 + K10: gõ dạng tích từng bước; K4 chọn lập luận cho thừa số vô nghiệm; tập nghiệm chỉ đo kết quả. |

### T1. Tứ giác, tứ giác lồi, tổng các góc 360°

Mảnh: 5 câu chính; kiểu A 1/14 đề (kể cả ý phụ 1/14), kiểu B 2/13, giữa kì 2/12. Tiên quyết: –.

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | A | B | GK | Phụ | Vị trí | Máy | MTCT | Kỹ thuật |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `T1.tong-goc` | Tổng các góc của tứ giác (tính góc còn lại) | Biết ba góc (hoặc tổng hai góc), tính góc còn lại; tìm x trên hình. | – | 1 (1) | 2 (2) | 2 (2) | 1 | TN (5) | được | không | K1: gõ số đo góc; chọn số liệu để dùng 180° ra đáp số âm/khác. |
| `T1.yeu-to` | Gọi tên cạnh đối, góc đối, đường chéo; tứ giác lồi | Nhận biết yếu tố của tứ giác. | – | – | – | – | – | chưa gặp trong 38 đề | được | không | K7: bấm cạnh/đỉnh trên hình. |

### T2. Hình thang, hình thang cân: tính chất và dấu hiệu

Mảnh: 6 câu chính; kiểu A 3/14 đề (kể cả ý phụ 3/14), kiểu B 1/13, giữa kì 2/12. Tiên quyết: T1.

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | A | B | GK | Phụ | Vị trí | Máy | MTCT | Kỹ thuật |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `T2.goc-thang-can` | Tính góc hình thang cân | Hình thang cân ABCD (AB // CD), biết Â, tính B̂, Ĉ. | – | 1 (1) | – | 2 (2) | 2 | TN (2), TL4 (1) | được | không | K1 với số liệu để mỗi lỗi một đáp số. |
| `T2.dau-hieu` | Dấu hiệu nhận biết hình thang cân (lí thuyết) | Hình thang có hai đường chéo bằng nhau là hình gì; chọn điều kiện đủ. | – | 1 (1) | 1 (1) | – | – | TN (2) | được | không | K4/K7: chọn tất cả điều kiện đủ, có bẫy 'hai cạnh bên bằng nhau'. |
| `T2.chung-minh-thang-can` | Chứng minh/nhận dạng hình thang cân trong bài hình | Ý bài hình: tứ giác … là hình gì (hình thang cân), chứng minh hình thang cân. | nhan-dang (1); chung-minh (0) | 1 (1) | – | – | 4 | TL4 (1) | không | không | K9 bài dẫn D-017 (chọn dấu hiệu từ danh sách cố định, gõ tên tứ giác/góc) + K6 cho lí do. |

### T3. Hình bình hành: tính chất

Mảnh: 2 câu chính; kiểu A 0/14 đề (kể cả ý phụ 1/14), kiểu B 0/13, giữa kì 2/12. Tiên quyết: T1.

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | A | B | GK | Phụ | Vị trí | Máy | MTCT | Kỹ thuật |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `T3.tinh-chat` | Tính chất hình bình hành: tính cạnh, góc, đường chéo | Dùng tính chất (cạnh đối bằng nhau, góc đối bằng nhau, đường chéo cắt nhau tại trung điểm) để tính độ dài/góc, kể cả bài thực tế. | tinh-do-dai (1); thuc-te (1); tia-phan-giac (0) | – | – | 2 (2) | 2 | TN (1), TL4 (1) | được | không | K1 với số liệu để lỗi 'góc kề bằng nhau' ra đáp số riêng. |

### T4. Hình bình hành: dấu hiệu nhận biết (chứng minh tứ giác là hình bình hành)

Mảnh: 15 câu chính; kiểu A 5/14 đề (kể cả ý phụ 6/14), kiểu B 7/13, giữa kì 2/12. Tiên quyết: T3.

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | A | B | GK | Phụ | Vị trí | Máy | MTCT | Kỹ thuật |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `T4.dau-hieu` | Dấu hiệu nhận biết hình bình hành (lí thuyết) | Chọn điều kiện để tứ giác là hình bình hành; Đ/S dấu hiệu. | – | 1 (1) | – | 1 (1) | 4 | TN (1), DS (1) | được | không | K4/K7: chọn tất cả điều kiện đủ, có bẫy cố định. |
| `T4.chung-minh-hbh` | Chứng minh tứ giác là hình bình hành (kể cả nhận dạng, suy ra song song/đoạn bằng nhau) | Ý b thường gặp: điểm đối xứng qua trung điểm, chứng minh tứ giác là hình bình hành; 'tứ giác … là hình gì?' với đáp án hình bình hành; dùng hình bình hành để suy ra AC // HK, HE = AC. | doi-xung-trung-diem (4); song-song-bang (4); nhan-dang (3); suy-ra-song-song (1); suy-ra-doan-bang (1) | 5 (5) | 7 (7) | 1 (1) | 10 | TL3 (1), TL4 (8), TL5 (4) | một phần | không | K9 bài dẫn D-017: chọn mục 'Dấu hiệu nhận biết hình bình hành' → chọn dấu hiệu → gõ cặp đoạn + chọn 'Lấy từ đâu'; K6 cho lỗi trình bày. |

### T5. Hình chữ nhật: tính chất, dấu hiệu; trung tuyến ứng với cạnh huyền

Mảnh: 35 câu chính; kiểu A 8/14 đề (kể cả ý phụ 8/14), kiểu B 10/13, giữa kì 11/12. Tiên quyết: T3, T4.

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | A | B | GK | Phụ | Vị trí | Máy | MTCT | Kỹ thuật |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `T5.dau-hieu` | Định nghĩa, tính chất, dấu hiệu hình chữ nhật (lí thuyết) | Hình chữ nhật là tứ giác…; hình bình hành có hai đường chéo bằng nhau là…; Đ/S dấu hiệu. | dinh-nghia (1); dau-hieu (1); chum-tn (2) | – | 2 (2) | 2 (2) | 4 | TN (3), DS (1) | được | không | K4/K7: chọn điều kiện đủ, có bẫy cố định. |
| `T5.trung-tuyen` | Trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền | Tính trung tuyến khi biết cạnh huyền (hoặc ngược lại); dùng MA = MB = MC trong bài hình. | tinh (1); chung-minh (1) | – | 2 (2) | – | 7 | TN (1), TL5 (1) | được | không | K1 với số liệu để 'nhân đôi' và 'bằng' ra đáp số riêng; trong bài hình dùng K9. |
| `T5.chung-minh-hcn` | Chứng minh tứ giác là hình chữ nhật (ba góc vuông, hình bình hành có góc vuông) | Ý a gần như mọi đề: ΔABC vuông, kẻ HM ⊥ AB, HN ⊥ AC; chứng minh AMHN là hình chữ nhật (kể cả 'là hình gì'); suy ra AH = MN. | ba-goc-vuong (16); hbh-goc-vuong (1); nhan-dang (1); suy-ra-doan-bang (1); bai-mo-ta (10) | 8 (8) | 10 (10) | 11 (11) | – | TL3 (1), TL4 (22), TL5 (5), TL6 (1) | một phần | không | K9 bài dẫn D-017 (chọn dấu hiệu, gõ ba góc, chọn lí do từng góc); K6 cho lỗi thiếu lí do. |

### T6. Hình thoi: tính chất, dấu hiệu

Mảnh: 11 câu chính; kiểu A 4/14 đề (kể cả ý phụ 4/14), kiểu B 5/13, giữa kì 0/12. Tiên quyết: T3, T4.

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | A | B | GK | Phụ | Vị trí | Máy | MTCT | Kỹ thuật |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `T6.tinh-chat-dau-hieu` | Tính chất và dấu hiệu hình thoi (lí thuyết) | Hình thoi không có tính chất nào; khẳng định nào sai về dấu hiệu hình thoi; hình bình hành có đường chéo là phân giác là…; tứ giác trung điểm của hình chữ nhật. | tinh-chat (2); dau-hieu (2); tu-giac-trung-diem (1) | 3 (2) | 2 (2) | – | 1 | TN (5) | được | không | K4/K7: chọn điều kiện đủ, có bẫy cố định. |
| `T6.chung-minh-thoi` | Chứng minh tứ giác là hình thoi | Ý b/c: chứng minh tứ giác là hình thoi (hình bình hành có hai cạnh kề bằng nhau/đường chéo vuông góc, bốn cạnh bằng nhau), kể cả 'là hình gì'. | hbh-canh-ke (2); hbh-cheo-vuong-goc (3); nhan-dang (1) | 3 (3) | 3 (3) | – | 1 | TL4 (6) | một phần | không | K9 bài dẫn D-017 + K6. |

### T7. Hình vuông: tính chất, dấu hiệu; điều kiện để tứ giác là hình vuông

Mảnh: 7 câu chính; kiểu A 3/14 đề (kể cả ý phụ 3/14), kiểu B 4/13, giữa kì 0/12. Tiên quyết: T5, T6.

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | A | B | GK | Phụ | Vị trí | Máy | MTCT | Kỹ thuật |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `T7.dau-hieu` | Dấu hiệu hình vuông (lí thuyết) | Hình chữ nhật có hai cạnh kề bằng nhau là hình gì; Đ/S dấu hiệu hình vuông. | – | 1 (1) | – | – | 1 | TN (1) | được | không | K4/K7 với bẫy cố định. |
| `T7.chung-minh-vuong` | Chứng minh tứ giác là hình vuông | Ý bài hình: chứng minh tứ giác là hình vuông (hình chữ nhật có hai cạnh kề bằng nhau…). | – | 1 (1) | – | – | – | TL3 (1) | một phần | không | K9 bài dẫn D-017. |
| `T7.dieu-kien-hinh-vuong` | Tìm điều kiện của tam giác để tứ giác là hình vuông | Ý c kiểu cũ: ΔABC cần thêm điều kiện gì để AMHN là hình vuông. | – | – | – | – | – | chưa gặp trong 38 đề | một phần | không | K4 chọn điều kiện + K5 sắp dòng. |
| `T7.phan-loai-dung-sai` | Khẳng định đúng/sai tổng hợp về các tứ giác | Chọn phát biểu sai / Đ/S chùm trộn tính chất, dấu hiệu của nhiều loại tứ giác (hình thang cân, bình hành, chữ nhật, thoi, vuông). | chon-sai (3); ds-chum (2) | 1 (1) | 4 (4) | – | – | TN (3), DS (2) | được | không | K1/K7: Đ/S từng ý; mỗi ý sai ứng một bẫy dấu hiệu, gắn mã mảnh của hình đó (T2/T4/T5/T6/T7). |

### T8. Trình bày chứng minh hình học (căn cứ, thứ tự, không lập luận vòng)

Mảnh: 25 câu chính; kiểu A 10/14 đề (kể cả ý phụ 12/14), kiểu B 11/13, giữa kì 1/12. Tiên quyết: T2, T4, T5, T6, T7, L3.

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | A | B | GK | Phụ | Vị trí | Máy | MTCT | Kỹ thuật |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `T8.thang-hang-trung-diem` | Chứng minh ba điểm thẳng hàng, trung điểm, đồng quy | Ý c bài hình: chứng minh P, I, J thẳng hàng; A là trung điểm KQ; I là trung điểm BE; M là trung điểm FB. | – | 3 (3) | 3 (2) | – | 7 | TL4 (5), TL5 (1) | không | không | K9 bài dẫn D-017 (hướng: trung điểm hai đường chéo trùng nhau / cùng song song) + K5. |
| `T8.vuong-goc-goc` | Chứng minh vuông góc, trực tâm, tia phân giác, góc bằng nhau | Ý c bài hình: chứng minh AM ⊥ DE, BF ⊥ KH, M là trực tâm, AK là phân giác góc BAC, NKQ = 90°. | vuong-goc (4); truc-tam (3); tia-phan-giac (3) | 5 (5) | 4 (4) | 1 (1) | 4 | TL4 (9), TL5 (1) | không | không | K9 bài dẫn D-017 + K5; nhiều bài là ý khó, chỉ để tự luyện. |
| `T8.ti-le-trong-tam` | Tỉ lệ đoạn thẳng qua trọng tâm/đường trung bình (AK = 3AD, BG = 2GN, FC = 6IK) | Ý c bài hình: chứng minh hoặc tính tỉ số đoạn thẳng nhờ trọng tâm (giao hai trung tuyến) và đường trung bình. | – | 2 (2) | 5 (5) | – | – | TL3 (1), TL4 (4), TL5 (2) | một phần | không | K4 chọn 'G là trọng tâm của tam giác nào' + K1 gõ tỉ số; chứng minh bằng K9. |
| `T8.tam-giac-bang-nhau` | Chứng minh tam giác bằng nhau, tam giác cân, đoạn bằng nhau (nền lớp 7 trong bài tứ giác) | Ý bài hình yêu cầu ΔOIJ = ΔTHJ, ΔEBD cân, hai đoạn bằng nhau mà không qua dấu hiệu tứ giác. | – | 1 (1) | 1 (1) | – | 1 | TL4 (2) | không | không | K9 bài dẫn D-017 (mục 2 Hộp đồ nghề) + K6 sai thứ tự đỉnh. |

### L1. Định lí Thalès (thuận): đoạn thẳng tỉ lệ, tính độ dài

Mảnh: 8 câu chính; kiểu A 7/14 đề (kể cả ý phụ 7/14), kiểu B 0/13, giữa kì 0/12. Tiên quyết: –.

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | A | B | GK | Phụ | Vị trí | Máy | MTCT | Kỹ thuật |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `L1.ti-so-doan` | Tỉ số hai đoạn thẳng (đổi đơn vị) | Tỉ số của AB = 10 dm và CD = 5 m. | – | 1 (1) | – | – | – | TN (1) | được | không | K1 với phương án ứng lỗi không đổi đơn vị/đảo tỉ số. |
| `L1.tinh-doan` | Định lí Thalès: tính độ dài đoạn thẳng trên hình (MN // BC) | Cho MN // BC (DE // BC) và ba đoạn, tính đoạn thứ tư (kể cả NC, DB, EC; AM = 2MB). | – | 5 (5) | – | – | – | TN (5) | được | không | K2: (a) chọn tỉ lệ thức đúng (K4), (b) gõ độ dài (K1); số liệu để mỗi lỗi lệch cặp ra đáp số riêng. |
| `L1.chung-minh-ti-le` | Chứng minh tỉ lệ thức/đẳng thức tích bằng định lí Thalès trong bài hình | Bài hình: chứng minh AN/NC = BH/HC, CF·CH = CA·CD nhờ hai đường song song. | – | 2 (2) | – | – | – | TL4 (2) | một phần | không | K4 chọn cặp song song + tỉ lệ thức; K9 bài dẫn (mục 15 Hộp đồ nghề). |

### L2. Định lí Thalès đảo: nhận biết, chứng minh hai đường thẳng song song

Mảnh: 0 câu chính; kiểu A 0/14 đề (kể cả ý phụ 0/14), kiểu B 0/13, giữa kì 0/12. Tiên quyết: L1.

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | A | B | GK | Phụ | Vị trí | Máy | MTCT | Kỹ thuật |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `L2.chung-minh-song-song` | Định lí Thalès đảo: kiểm tra/chứng minh hai đường thẳng song song | Cho bốn đoạn, hỏi MN có song song BC không; chứng minh song song bằng tỉ số. | – | – | – | – | – | chưa gặp trong 38 đề | được | không | K4: chọn cặp tỉ số cần so + K1 kết luận Có/Không. |

### L3. Đường trung bình của tam giác

Mảnh: 16 câu chính; kiểu A 10/14 đề (kể cả ý phụ 11/14), kiểu B 0/13, giữa kì 0/12. Tiên quyết: L2, T4.

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | A | B | GK | Phụ | Vị trí | Máy | MTCT | Kỹ thuật |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `L3.tinh-do-dai` | Đường trung bình của tam giác: tính độ dài, chọn khẳng định | D, E là trung điểm AB, AC, DE = 5 cm, tính BC; chọn khẳng định sai về đường trung bình. | tinh (1); chon-sai (1) | 2 (2) | – | – | – | TN (2) | được | không | K1: phương án sai 'chia đôi', 'bằng'. |
| `L3.chung-minh` | Dùng đường trung bình trong bài hình: chứng minh song song, trung điểm, đoạn bằng nhau | Ý a/b bài hình: I, J trung điểm ⇒ IJ // DE; chứng minh D là trung điểm MC; BH = HK = KD. | song-song (4); trung-diem (2); trung-diem-tinh (1); doan-bang (1) | 8 (7) | – | – | 4 | TL3 (1), TL4 (6), TL5 (1) | một phần | không | K4 chọn 'MN là đường trung bình của tam giác nào' + K9 bài dẫn (mục 14). |
| `L3.thuc-te` | Đường trung bình trong thực tế (đo qua hồ bằng trung điểm, kệ gỗ, cây) | M, N là trung điểm OA, OB, MN = 450 m, tính AB; tấm ván nối trung điểm; đo cây bằng bóng (trung điểm). | tinh (5); nhan-biet (1) | 6 (5) | – | – | – | TN (1), TL3 (2), TL4 (3) | được | không | K1 + K4 chọn 'đoạn nào là đường trung bình'; K6 cho thiếu kết luận. |

### L4. Tính chất đường phân giác của tam giác

Mảnh: 13 câu chính; kiểu A 8/14 đề (kể cả ý phụ 8/14), kiểu B 0/13, giữa kì 0/12. Tiên quyết: L1.

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | A | B | GK | Phụ | Vị trí | Máy | MTCT | Kỹ thuật |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `L4.ti-so` | Tính chất đường phân giác: tỉ số hai đoạn | MK là phân giác, MN = 8, MP = 12, tỉ số KN/KP = ?; tỉ số x/y trên hình. | – | 3 (3) | – | – | – | TN (3) | được | không | K1/K4: phương án sai ứng 'đảo', 'chia cạnh tổng'. |
| `L4.tinh-doan` | Tính chất đường phân giác: tính độ dài đoạn (kể cả thực tế) | Biết ba cạnh (hoặc hai cạnh và một đoạn), tính DB, DC; lối đi công viên là phân giác. | ba-canh (2); mot-doan (2); tren-hinh (2); thuc-te (1) | 7 (5) | – | – | – | TN (2), TLN (1), TL4 (3), TL5 (1) | được | không | K2: chọn tỉ lệ thức (K4) → gõ DB, DC (K1); số liệu để 'chia đôi' và 'đảo' ra đáp số riêng. |
| `L4.chung-minh-he-thuc` | Chứng minh hệ thức bằng tính chất phân giác (kết hợp Thalès) | KQ·MC = MB·QN; NI·PC = PI·NB; CE = 2NI. | – | 3 (3) | – | – | – | TL3 (1), TL4 (1), TL5 (1) | không | không | K5 sắp dòng + K4 chọn tỉ lệ thức. Chủ yếu tự luyện. |

### L5. Vận dụng định lí Thalès trong thực tế (đo khoảng cách, chiều cao)

Mảnh: 10 câu chính; kiểu A 8/14 đề (kể cả ý phụ 8/14), kiểu B 0/13, giữa kì 0/12. Tiên quyết: L1.

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | A | B | GK | Phụ | Vị trí | Máy | MTCT | Kỹ thuật |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `L5.do-khoang-cach` | Thalès thực tế: đo khoảng cách qua sông, hồ | C, B, A thẳng hàng; C, D, E thẳng hàng; BD // AE; biết ba đoạn, tính AB (hoặc AM = 2MO, khúc sông BB′ // CC′). | hai-tam-giac (4); doan-song-song (1); ti-le-khac (1); hbh-phu (1) | 7 (6) | – | – | – | TN (2), TL4 (4), TL5 (1) | một phần | không | K2: (a) chọn tỉ lệ thức (K4), (b) gõ đáp số (K1), số liệu để 'quên trừ' ra đáp số riêng; K6 cho thiếu kết luận. |
| `L5.do-chieu-cao` | Thalès thực tế: đo chiều cao (cây, tòa nhà) | Cọc AB, ngọn cây D thẳng hàng với O, biết ba đoạn, tính chiều cao; tòa nhà DE // BC. | tinh (2); buoc-tiep (1) | 3 (2) | – | – | – | TL3 (3) | một phần | không | Như L5.do-khoang-cach. |

### S1. Thu thập, phân loại dữ liệu; tính hợp lí của dữ liệu

Mảnh: 9 câu chính; kiểu A 6/14 đề (kể cả ý phụ 6/14), kiểu B 0/13, giữa kì 0/12. Tiên quyết: –.

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | A | B | GK | Phụ | Vị trí | Máy | MTCT | Kỹ thuật |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `S1.phan-loai` | Phân loại dữ liệu (định tính/định lượng, rời rạc/liên tục, số/không số) | Dữ liệu nào là số liệu rời rạc/liên tục; dữ liệu trong bảng là loại gì; phân loại theo hai tiêu chí. | roi-rac-lien-tuc (2); so-khong-so (3); liet-ke (1) | 6 (6) | – | – | – | TN (3), TLN (1), TL3 (2) | được | không | K7 chọn/kéo từng dữ liệu vào nhóm. |
| `S1.phuong-phap` | Phương pháp thu thập dữ liệu (trực tiếp/gián tiếp, quan sát, phỏng vấn…) | Cách thu thập của An là gì; phương pháp nào là trực tiếp. | – | 3 (3) | – | – | – | TN (2), TL3 (1) | được | không | K7 chọn. |
| `S1.tinh-hop-li` | Tính hợp lí của dữ liệu | Tìm số liệu không hợp lí trong bảng (tổng % khác 100, số âm…). | – | – | – | – | 1 | chưa gặp trong 38 đề | được | không | K7 bấm ô số liệu sai. |

### S2. Biểu diễn dữ liệu: lập bảng, chọn và chuyển dạng biểu đồ

Mảnh: 10 câu chính; kiểu A 9/14 đề (kể cả ý phụ 9/14), kiểu B 0/13, giữa kì 0/12. Tiên quyết: S1.

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | A | B | GK | Phụ | Vị trí | Máy | MTCT | Kỹ thuật |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `S2.lap-bang` | Lập bảng thống kê từ biểu đồ/dữ liệu | Lập bảng thống kê cho dữ liệu biểu diễn trên biểu đồ cột (kép) hoặc từ lời. | – | 5 (5) | – | – | – | TL3 (4), TL4 (1) | được | không | K1: bảng gõ từng ô. |
| `S2.ve-bieu-do` | Chọn và vẽ biểu đồ (cột, cột kép) | Vẽ biểu đồ cột/cột kép từ bảng; 'lựa chọn dạng biểu đồ thích hợp rồi vẽ'. | cot (1); cot-kep (3) | 4 (4) | – | – | – | TL1 (1), TL3 (2), TL4 (1) | không | không | Vẽ không đo được trên máy. Đo phần chọn dạng biểu đồ (K7) và đọc lại số từ biểu đồ đã vẽ sẵn có lỗi (K6 'biểu đồ của bạn sai ở đâu'). |
| `S2.chon-dang` | Chọn dạng biểu đồ phù hợp | Biểu diễn sự thay đổi theo thời gian nên dùng biểu đồ nào. | – | 1 (1) | – | – | 2 | TN (1) | được | không | K7 chọn. |

### S3. Phân tích, xử lí số liệu từ bảng, biểu đồ

Mảnh: 14 câu chính; kiểu A 8/14 đề (kể cả ý phụ 8/14), kiểu B 0/13, giữa kì 0/12. Tiên quyết: S2.

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | A | B | GK | Phụ | Vị trí | Máy | MTCT | Kỹ thuật |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `S3.doc-so-lieu` | Đọc số liệu từ bảng/biểu đồ: giá trị, cao nhất, chênh lệch, tổng | Ngày nào nhiệt độ cao nhất; tăng bao nhiêu so với năm trước; tổng doanh thu; tỉ lệ đọc trên biểu đồ quạt. | bang (1); bieu-do-doan-thang (1); chenh-lech (2); tong (1); quat (1); so-sanh (1) | 7 (5) | – | – | – | TN (3), TL1 (1), TL3 (2), TL4 (1) | được | không | K1 với số liệu để đọc nhầm dãy ra đáp số riêng. |
| `S3.ti-le-phan-tram` | Tính tỉ lệ phần trăm từ số liệu (làm tròn) | Số bạn thích bóng đá chiếm bao nhiêu phần trăm; tỉ lệ áo ấm so với tổng quà (làm tròn 0,1); lượng CO2 ứng 63,3%. | so-voi-tong (2); lam-tron (2); tinh-tu-phan-tram (1) | 5 (5) | – | – | – | TL3 (4), TL4 (1) | được | không | K1 với số liệu để 'chia cho phần khác' ra đáp số riêng; K4 chọn 'chia cho số nào'. |
| `S3.nhan-xet` | Nhận xét, giải thích số liệu | Nhận xét về các môn yêu thích; vì sao năm 2021 lượng khách thấp. | nhan-xet (1); giai-thich (1) | 2 (2) | – | – | – | TL3 (1), TL4 (1) | một phần | không | K7 chọn nhận xét đúng trong các nhận xét (có nhận xét sai số liệu). |

### Dạng trình bày (dạng ngang)

Không xếp câu đề; đo trên câu của dạng nội dung bằng K6 (lời giải của một bạn có đúng một lỗi, bấm dòng sai + chọn loại lỗi). Mỗi dạng ứng một trong 5 lỗi bị trừ điểm thật trong hướng dẫn chấm (`DE-HK1-HANOI.md` mục 5).

| Mã | Mảnh | Tên | Nhận diện, dẫn biểu điểm | Lỗi hay gặp | Kỹ thuật |
|---|---|---|---|---|---|
| `T8.tb-thieu-ly-do` | T8 (+T4, T5, L1) | Trình bày: thiếu lí do/tên định lí trong chứng minh hình | Dạng ngang, không xếp câu đề. Đo trên câu T2/T4/T5/T6/T7/T8/L1/L3/L4: mỗi góc vuông, mỗi cặp bằng nhau/song song phải có lí do trong ngoặc ((gt), (ΔABC vuông tại A), 'áp dụng định lí Thalès'). Biểu điểm Giang Biên, Thanh Trì, Ngô Gia Tự, Giảng Võ 2. | Không ghi lí do từng góc vuông; Không nêu tên định lí/không nêu song song trước khi dùng Thalès; Nhìn hình thấy bằng nhau; Dùng câu sau cho câu trước; lập luận vòng | K6: lời giải của một bạn có đúng một lỗi, bấm dòng sai + chọn loại lỗi (bảng loại lỗi Phần 3). |
| `P4.tb-thieu-nghiem` | P4 (+P1, P2) | Trình bày: thiếu nghiệm, không xét đủ trường hợp, chia hai vế cho x, làm tắt | Dạng ngang, đo trên câu P4.*: 'x ∈ {−1; 2; −2} (thiếu 1 giá trị −0,25)' (Giảng Võ 2); giải 3 trường hợp; thừa số vô nghiệm phải lập luận (Lương Thế Vinh); làm tắt bị trừ (Phan Chu Trinh 25). | Chia hai vế cho x; x² = 4 ⇒ x = 2; Không lập luận thừa số vô nghiệm; Không viết 'hoặc' từng trường hợp | K6: chọn dòng sai trong lời giải tìm x. |
| `P3.tb-chua-triet-de` | P3 (+P1, P2) | Trình bày: phân tích chưa triệt để | Dạng ngang, đo trên câu P1/P2/P3: 'Nếu chỉ đặt x hoặc 5 ra ngoài … trừ 0,25' (Lương Thế Vinh); 'mỗi bước phân tích cho 0,25' (Phan Chu Trinh 24). | Dừng ở x(x² − 1); Chưa đặt hết nhân tử chung (2x + 2)(x − 1); Dừng ở dạng tổng x(x − 2) + 3(x − 2) | K10 nhan-tu bắt tự động (mã chua-triet-de, khong-phai-tich); K6 'lời giải của bạn đã xong chưa'. |
| `F1.tb-thieu-dkxd-tmdk` | F1 (+F2, D6) | Trình bày: thiếu ĐKXĐ, không ghi (tmđk), không đối chiếu điều kiện; gọi ẩn thiếu điều kiện | Dạng ngang, chỉ cho nhánh Cánh diều/CTST (phân thức) và bài lời văn có ẩn: 'ĐKXĐ … 0,25' (Ngô Gia Tự), 'Thay x = 2 (tmđk)' (Giang Biên, Ngô Sĩ Liên, Việt Hưng, Cụm 14, Thạch Thất), 'Gọi x là số lần tăng giá (0 < x < 100)' (Ngô Sĩ Liên). Với KNTT HK1 chỉ còn phần 'gọi ẩn có điều kiện' ở bài cực trị thực tế. | Không ghi điều kiện xác định; Thay giá trị không ghi (tmđk); x nguyên không loại giá trị làm mẫu bằng 0; Gọi ẩn thiếu điều kiện/đơn vị | K6 chọn dòng sai + loại lỗi. Ngoài phạm vi chẩn đoán KNTT HK1. |
| `L5.tb-thieu-ket-luan` | L5 (+L3, S3, D6, P4) | Trình bày: thiếu câu kết luận 'Vậy …' kèm đơn vị | Dạng ngang, đo trên bài thực tế L5/L3.thuc-te/S3/D6 và tìm x: 'Vậy chiều cao của tòa nhà là 48m' (Phan Chu Trinh 25), 'Vậy cây cao khoảng 4,3 mét — 0,25' (Phan Chu Trinh 24), 'Tính được AB = 90 (m) và kết luận' (Nguyễn Công Trứ); câu dẫn + đơn vị mỗi dòng (thống kê). | Không có câu 'Vậy'; Kết luận thiếu đơn vị; Kết luận sai đối tượng (CA thay AB) | K6 (lời giải đúng hết nhưng thiếu dòng kết luận: thieu_dong). |

## 3. Bảng đếm

### 3.1 Dạng thi nhiều nhất ở đề kiểu A (xếp theo số đề trên 14)

| # | Dạng | Đề A | Câu A | Vị trí ở đề A | Đề B | GK | MTCT | Đề kiểu A có dạng |
|---|---|---|---|---|---|---|---|---|
| 1 | `P3.nhom-ntc` | 10/14 | 11 | TN 2, TL1 4, TL2 5 | 1 | 0 | không | Thực Nghiệm 26, Lương Thế Vinh 25, Hát Môn 25, Nguyễn Trường Tộ 25, Phan Chu Trinh 25, Thăng Long 25, Đông Mỹ 25, Amsterdam 25, Giảng Võ 2 24, Nguyễn Công Trứ 24 |
| 2 | `P1.ntc-don-thuc` | 10/14 | 10 | TL1 4, TL2 6 | 2 | 0 | không | Thực Nghiệm 26, Lương Thế Vinh 25, Nguyễn Trường Tộ 25, Phan Chu Trinh 25, Thăng Long 25, Tân Triều 25, Đông Mỹ 25, Thanh Trì 24, Giảng Võ 2 24, Nguyễn Công Trứ 24 |
| 3 | `D4.tim-x-thu-gon` | 9/14 | 9 | TL1 1, TL2 7, TL3 1 | 5 | 10 | có | Thực Nghiệm 26, Lương Thế Vinh 25, Nguyễn Trường Tộ 25, Phan Chu Trinh 25, Thăng Long 25, Tân Triều 25, Đông Mỹ 25, Chương Mỹ 24, Phan Chu Trinh 24 |
| 4 | `P3.nhom-hdt` | 8/14 | 8 | TL1 3, TL2 5 | 4 | 0 | không | Thực Nghiệm 26, Lương Thế Vinh 25, Nguyễn Trường Tộ 25, Phan Chu Trinh 25, Thăng Long 25, Tân Triều 25, Đông Mỹ 25, Giảng Võ 2 24 |
| 5 | `T5.chung-minh-hcn` | 8/14 | 8 | TL3 1, TL4 7 | 10 | 11 | không | Lương Thế Vinh 25, Nguyễn Trường Tộ 25, Phan Chu Trinh 25, Đông Mỹ 25, Amsterdam 25, Chương Mỹ 24, Thanh Trì 24, Nguyễn Công Trứ 24 |
| 6 | `L3.chung-minh` | 7/14 | 8 | TL3 1, TL4 6, TL5 1 | 0 | 0 | không | Thực Nghiệm 26, Hát Môn 25, Phan Chu Trinh 25, Thăng Long 25, Tân Triều 25, Giảng Võ 2 24, Nguyễn Công Trứ 24 |
| 7 | `P4.hdt` | 7/14 | 8 | TN 2, TL2 5, TL3 1 | 5 | 1 | có | Lương Thế Vinh 25, Nguyễn Trường Tộ 25, Thăng Long 25, Tân Triều 25, Chương Mỹ 24, Giảng Võ 2 24, Phan Chu Trinh 24 |
| 8 | `H1.rut-gon` | 7/14 | 7 | TL1 6, TL2 1 | 1 | 4 | không | Thực Nghiệm 26, Phan Chu Trinh 25, Thăng Long 25, Amsterdam 25, Giảng Võ 2 24, Phan Chu Trinh 24, Nguyễn Công Trứ 24 |
| 9 | `P4.ntc` | 7/14 | 7 | TN 1, TL1 1, TL2 4, TL3 1 | 5 | 0 | có | Thực Nghiệm 26, Lương Thế Vinh 25, Hát Môn 25, Phan Chu Trinh 25, Thăng Long 25, Đông Mỹ 25, Nguyễn Công Trứ 24 |
| 10 | `L5.do-khoang-cach` | 6/14 | 7 | TN 2, TL4 4, TL5 1 | 0 | 0 | không | Lương Thế Vinh 25, Thăng Long 25, Tân Triều 25, Chương Mỹ 24, Thanh Trì 24, Giảng Võ 2 24 |
| 11 | `P4.nhieu-buoc` | 6/14 | 7 | TL2 6, TL3 1 | 1 | 0 | có | Lương Thế Vinh 25, Nguyễn Trường Tộ 25, Phan Chu Trinh 25, Thăng Long 25, Đông Mỹ 25, Giảng Võ 2 24 |
| 12 | `H4.rut-gon` | 6/14 | 6 | TN 2, TL1 4 | 0 | 0 | không | Thực Nghiệm 26, Lương Thế Vinh 25, Thăng Long 25, Tân Triều 25, Amsterdam 25, Giảng Võ 2 24 |
| 13 | `S1.phan-loai` | 6/14 | 6 | TN 3, TLN 1, TL3 2 | 0 | 0 | không | Hát Môn 25, Nguyễn Trường Tộ 25, Tân Triều 25, Đông Mỹ 25, Thanh Trì 24, Giảng Võ 2 24 |
| 14 | `L4.tinh-doan` | 5/14 | 7 | TN 2, TLN 1, TL4 3, TL5 1 | 0 | 0 | không | Thực Nghiệm 26, Hát Môn 25, Phan Chu Trinh 25, Thăng Long 25, Phan Chu Trinh 24 |
| 15 | `S3.doc-so-lieu` | 5/14 | 7 | TN 3, TL1 1, TL3 2, TL4 1 | 0 | 0 | không | Lương Thế Vinh 25, Hát Môn 25, Thăng Long 25, Amsterdam 25, Nguyễn Công Trứ 24 |
| 16 | `L3.thuc-te` | 5/14 | 6 | TN 1, TL3 2, TL4 3 | 0 | 0 | không | Hát Môn 25, Đông Mỹ 25, Giảng Võ 2 24, Phan Chu Trinh 24, Nguyễn Công Trứ 24 |
| 17 | `H1.nc-tong-binh-phuong-bang-0` ★ | 5/14 | 5 | TL1 1, TL4 1, TL5 3 | 2 | 2 | không | Hát Môn 25, Tân Triều 25, Chương Mỹ 24, Thanh Trì 24, Phan Chu Trinh 24 |
| 18 | `L1.tinh-doan` | 5/14 | 5 | TN 5 | 0 | 0 | không | Nguyễn Trường Tộ 25, Đông Mỹ 25, Giảng Võ 2 24, Phan Chu Trinh 24, Nguyễn Công Trứ 24 |
| 19 | `S2.lap-bang` | 5/14 | 5 | TL3 4, TL4 1 | 0 | 0 | không | Lương Thế Vinh 25, Nguyễn Trường Tộ 25, Thăng Long 25, Tân Triều 25, Nguyễn Công Trứ 24 |
| 20 | `S3.ti-le-phan-tram` | 5/14 | 5 | TL3 4, TL4 1 | 0 | 0 | không | Thực Nghiệm 26, Lương Thế Vinh 25, Nguyễn Trường Tộ 25, Chương Mỹ 24, Nguyễn Công Trứ 24 |
| 21 | `T4.chung-minh-hbh` | 5/14 | 5 | TL3 1, TL4 3, TL5 1 | 7 | 1 | không | Thăng Long 25, Đông Mỹ 25, Chương Mỹ 24, Thanh Trì 24, Phan Chu Trinh 24 |
| 22 | `T8.vuong-goc-goc` | 5/14 | 5 | TL4 5 | 4 | 1 | không | Lương Thế Vinh 25, Phan Chu Trinh 25, Đông Mỹ 25, Amsterdam 25, Giảng Võ 2 24 |
| 23 | `D2.gia-tri` | 4/14 | 4 | TL1 3, TL2 1 | 0 | 3 | có | Phan Chu Trinh 25, Thanh Trì 24, Phan Chu Trinh 24, Nguyễn Công Trứ 24 |
| 24 | `H4.nhan-biet` | 4/14 | 4 | TN 2, TLN 1, TL2 1 | 2 | 0 | không | Hát Môn 25, Đông Mỹ 25, Thanh Trì 24, Nguyễn Công Trứ 24 |
| 25 | `P1.ntc-da-thuc` | 4/14 | 4 | TN 4 | 0 | 0 | không | Hát Môn 25, Nguyễn Trường Tộ 25, Phan Chu Trinh 24, Nguyễn Công Trứ 24 |

Đọc bảng: khối **phân tích nhân tử + tìm x** (P1, P3, P4) và **rút gọn có hằng đẳng thức** (H1, H4) chiếm TL1–TL2 của gần như mọi đề kiểu A; khối hình chia đều giữa **chứng minh tứ giác** (T5, T4) và **đường trung bình/Thalès/phân giác** (L3, L5, L4, L1). Trong 12 dạng đầu, máy tính cầm tay làm hộ đáp số ở `D4.tim-x-thu-gon`, `P4.hdt`, `P4.ntc`, `P4.nhieu-buoc`: phải đo bằng dạng tích/biểu thức thu gọn.

### 3.2 Theo vị trí trong đề kiểu A: dạng hay gặp nhất

| Vị trí | Dạng (số câu ở đề kiểu A) |
|---|---|
| TN | `L1.tinh-doan` 5; `P1.ntc-da-thuc` 4; `H1.khai-trien` 3; `T6.tinh-chat-dau-hieu` 3; `L4.ti-so` 3; `S3.doc-so-lieu` 3; `S1.phan-loai` 3; `H4.rut-gon` 2 |
| DS | `D5.chia-da-thuc` 1 |
| TLN | `H3.rut-gon` 1; `H4.nhan-biet` 1; `L4.tinh-doan` 1; `S1.phan-loai` 1 |
| TL1 | `H1.rut-gon` 6; `H4.rut-gon` 4; `P1.ntc-don-thuc` 4; `P3.nhom-ntc` 4; `P3.nhom-hdt` 3; `D2.gia-tri` 3; `D4.nhan-da-da` 2; `D4.tim-x-thu-gon` 1 |
| TL2 | `D4.tim-x-thu-gon` 7; `P1.ntc-don-thuc` 6; `P4.nhieu-buoc` 6; `P3.nhom-hdt` 5; `P3.nhom-ntc` 5; `P4.hdt` 5; `P4.ntc` 4; `P3.tach-hang-tu` 2 |
| TL3 | `S3.ti-le-phan-tram` 4; `S2.lap-bang` 4; `L5.do-chieu-cao` 3; `S2.ve-bieu-do` 2; `S3.doc-so-lieu` 2; `S1.phan-loai` 2; `L3.thuc-te` 2; `P3.phoi-hop-ntc-hdt` 2 |
| TL4 | `T5.chung-minh-hcn` 7; `L3.chung-minh` 6; `T8.vuong-goc-goc` 5; `L5.do-khoang-cach` 4; `L4.tinh-doan` 3; `T6.chung-minh-thoi` 3; `T8.thang-hang-trung-diem` 3; `T4.chung-minh-hbh` 3 |
| TL5 | `H1.nc-gtnn` 3; `H3.nc-gia-tri-co-dieu-kien` 3; `H1.nc-tong-binh-phuong-bang-0` 3; `P3.nc-phan-tich-ung-dung` 2; `L5.do-khoang-cach` 1; `L4.tinh-doan` 1; `T4.chung-minh-hbh` 1; `L3.chung-minh` 1 |
| TL6 | `D6.nc-cuc-tri` 1 |

### 3.3 Độ phủ theo mảnh (số đề có câu chính thuộc mảnh)

| Mảnh | Tên | Số dạng | Câu | Đề A /14 | Đề A kể cả ý phụ | Đề B /13 | GK /12 | Máy |
|---|---|---|---|---|---|---|---|---|
| D1 | Đơn thức nhiều biến: nhận biết, thu gọn, hệ số, bậc, đơn thức đồng dạng | 3 | 12 | 2 | 2 | 2 | 6 | được |
| D2 | Đa thức nhiều biến: thu gọn, bậc, giá trị | 3 | 11 | 5 | 6 | 2 | 4 | một phần |
| D3 | Cộng, trừ đa thức nhiều biến | 2 | 2 | 1 | 2 | 0 | 1 | được |
| D4 | Nhân đơn thức, nhân đơn thức với đa thức, nhân hai đa thức | 4 | 38 | 10 | 10 | 5 | 11 | được |
| D5 | Chia đơn thức cho đơn thức, chia đa thức cho đơn thức | 3 | 12 | 4 | 7 | 1 | 5 | được |
| D6 | Lập đa thức biểu thị đại lượng thực tế (diện tích, thể tích, chi phí) | 3 | 28 | 3 | 4 | 6 | 12 | một phần |
| H1 | Bình phương của một tổng, một hiệu | 6 | 39 | 13 | 13 | 4 | 7 | được |
| H2 | Hiệu hai bình phương | 3 | 4 | 1 | 2 | 3 | 0 | được |
| H3 | Lập phương của một tổng, một hiệu | 4 | 9 | 6 | 6 | 1 | 0 | được |
| H4 | Tổng và hiệu hai lập phương | 2 | 12 | 10 | 10 | 2 | 0 | được |
| P1 | Phân tích nhân tử: đặt nhân tử chung (kể cả đổi dấu) | 2 | 16 | 12 | 12 | 2 | 0 | được |
| P2 | Phân tích nhân tử bằng hằng đẳng thức | 1 | 5 | 2 | 2 | 3 | 0 | được |
| P3 | Phân tích nhân tử: nhóm hạng tử, phối hợp nhiều phương pháp | 5 | 39 | 14 | 14 | 5 | 2 | được |
| P4 | Tìm x bằng cách đưa về tích bằng 0 | 3 | 35 | 12 | 12 | 8 | 1 | một phần |
| T1 | Tứ giác, tứ giác lồi, tổng các góc 360° | 2 | 5 | 1 | 1 | 2 | 2 | được |
| T2 | Hình thang, hình thang cân: tính chất và dấu hiệu | 3 | 6 | 3 | 3 | 1 | 2 | một phần |
| T3 | Hình bình hành: tính chất | 1 | 2 | 0 | 1 | 0 | 2 | được |
| T4 | Hình bình hành: dấu hiệu nhận biết (chứng minh tứ giác là hình bình hành) | 2 | 15 | 5 | 6 | 7 | 2 | một phần |
| T5 | Hình chữ nhật: tính chất, dấu hiệu; trung tuyến ứng với cạnh huyền | 3 | 35 | 8 | 8 | 10 | 11 | một phần |
| T6 | Hình thoi: tính chất, dấu hiệu | 2 | 11 | 4 | 4 | 5 | 0 | một phần |
| T7 | Hình vuông: tính chất, dấu hiệu; điều kiện để tứ giác là hình vuông | 4 | 7 | 3 | 3 | 4 | 0 | một phần |
| T8 | Trình bày chứng minh hình học (căn cứ, thứ tự, không lập luận vòng) | 4 | 25 | 10 | 12 | 11 | 1 | không |
| L1 | Định lí Thalès (thuận): đoạn thẳng tỉ lệ, tính độ dài | 3 | 8 | 7 | 7 | 0 | 0 | được |
| L2 | Định lí Thalès đảo: nhận biết, chứng minh hai đường thẳng song song | 1 | 0 | 0 | 0 | 0 | 0 | được |
| L3 | Đường trung bình của tam giác | 3 | 16 | 10 | 11 | 0 | 0 | một phần |
| L4 | Tính chất đường phân giác của tam giác | 3 | 13 | 8 | 8 | 0 | 0 | được |
| L5 | Vận dụng định lí Thalès trong thực tế (đo khoảng cách, chiều cao) | 2 | 10 | 8 | 8 | 0 | 0 | một phần |
| S1 | Thu thập, phân loại dữ liệu; tính hợp lí của dữ liệu | 3 | 9 | 6 | 6 | 0 | 0 | được |
| S2 | Biểu diễn dữ liệu: lập bảng, chọn và chuyển dạng biểu đồ | 3 | 10 | 9 | 9 | 0 | 0 | một phần |
| S3 | Phân tích, xử lí số liệu từ bảng, biểu đồ | 3 | 14 | 8 | 8 | 0 | 0 | được |

### 3.4 Kiểu B và giữa kì khác kiểu A ở đâu

- **Kiểu B** (số đề /13, chỉ phần trong KNTT): `T5.chung-minh-hcn` 10; `T4.chung-minh-hbh` 7; `D6.nc-cuc-tri` 6; `D4.tim-x-thu-gon` 5; `P4.ntc` 5; `P4.hdt` 5; `T8.ti-le-trong-tam` 5; `P3.nhom-hdt` 4; `T7.phan-loai-dung-sai` 4; `T8.vuong-goc-goc` 4. Phần còn lại của đề B là phân thức, hình chóp, Pythagore, hàm số (mục 4). Bài hình tứ giác giống hệt kiểu A (ý a hình chữ nhật 10/13 đề), ý c nghiêng về tỉ lệ qua trọng tâm.
- **Giữa kì 2026–2027** (số đề /12, 11 đề chỉ có mô tả): `D6.viet-bieu-thuc` 12; `T5.chung-minh-hcn` 11; `D4.tim-x-thu-gon` 10; `D4.nhan-da-da` 4; `H1.rut-gon` 4; `D1.nhan-biet` 3; `D2.gia-tri` 3; `H1.nc-gtnn` 3; `D1.he-so-bac-dong-dang` 2; `D4.chung-minh-bieu-thuc` 2. Giữa kì nặng **D6 viết biểu thức thực tế (12/12)** và tìm x thu gọn, không có phân tích nhân tử (trừ 1 câu), không có Thalès, thống kê.

## 4. Câu ngoài phạm vi KNTT (`ngoai-pham-vi-kntt`)

138 câu, toàn bộ ở đề kiểu B (kể cả Câu 4B Chương Mỹ). Số đề có mảnh mở rộng: C1 11, F1 13, F2 13, F3 7, HS 7, Y1 9.

| Mảnh mở rộng | Việc (bien_the) | Số câu |
|---|---|---|
| C1 · Hình chóp tam giác đều, hình chóp tứ giác đều | `C1.the-tich` | 9 |
| C1 · Hình chóp tam giác đều, hình chóp tứ giác đều | `C1.dien-tich` | 5 |
| C1 · Hình chóp tam giác đều, hình chóp tứ giác đều | `C1.thuc-te` | 2 |
| C1 · Hình chóp tam giác đều, hình chóp tứ giác đều | `C1.nhan-biet` | 1 |
| F1 · Phân thức: định nghĩa, điều kiện xác định, giá trị, hai phân thức bằng nhau, rút gọn | `F1.gia-tri` | 13 |
| F1 · Phân thức: định nghĩa, điều kiện xác định, giá trị, hai phân thức bằng nhau, rút gọn | `F1.dkxd` | 7 |
| F1 · Phân thức: định nghĩa, điều kiện xác định, giá trị, hai phân thức bằng nhau, rút gọn | `F1.rut-gon` | 5 |
| F1 · Phân thức: định nghĩa, điều kiện xác định, giá trị, hai phân thức bằng nhau, rút gọn | `F1.tu-mau` | 1 |
| F1 · Phân thức: định nghĩa, điều kiện xác định, giá trị, hai phân thức bằng nhau, rút gọn | `F1.tinh-chat` | 1 |
| F2 · Cộng, trừ, nhân, chia phân thức | `F2.rut-gon-bieu-thuc` | 13 |
| F2 · Cộng, trừ, nhân, chia phân thức | `F2.phep-tinh` | 13 |
| F2 · Cộng, trừ, nhân, chia phân thức | `F2.x-nguyen` | 10 |
| F2 · Cộng, trừ, nhân, chia phân thức | `F2.tim-x` | 3 |
| F2 · Cộng, trừ, nhân, chia phân thức | `F2.nghich-dao` | 2 |
| F2 · Cộng, trừ, nhân, chia phân thức | `F2.nang-cao` | 2 |
| F2 · Cộng, trừ, nhân, chia phân thức | `F2.phan-thuc-doi` | 1 |
| F2 · Cộng, trừ, nhân, chia phân thức | `F2.mau-chung` | 1 |
| F3 · Viết phân thức biểu thị đại lượng thực tế | `F3.viet-phan-thuc` | 14 |
| F3 · Viết phân thức biểu thị đại lượng thực tế | `F3.tinh-gia-tri` | 2 |
| F3 · Viết phân thức biểu thị đại lượng thực tế | `F3.phep-tinh` | 2 |
| HS · Hàm số bậc nhất, mặt phẳng tọa độ (chưa có mảnh) | `HS.gia-tri` | 7 |
| HS · Hàm số bậc nhất, mặt phẳng tọa độ (chưa có mảnh) | `HS.toa-do` | 3 |
| HS · Hàm số bậc nhất, mặt phẳng tọa độ (chưa có mảnh) | `HS.nhan-biet` | 3 |
| HS · Hàm số bậc nhất, mặt phẳng tọa độ (chưa có mảnh) | `HS.viet-cong-thuc` | 2 |
| HS · Hàm số bậc nhất, mặt phẳng tọa độ (chưa có mảnh) | `HS.tim-x` | 2 |
| HS · Hàm số bậc nhất, mặt phẳng tọa độ (chưa có mảnh) | `HS.do-thi` | 2 |
| HS · Hàm số bậc nhất, mặt phẳng tọa độ (chưa có mảnh) | `HS.he-so-goc` | 1 |
| HS · Hàm số bậc nhất, mặt phẳng tọa độ (chưa có mảnh) | `HS.song-song` | 1 |
| Y1 · Định lí Pythagore | `Y1.tinh-canh` | 5 |
| Y1 · Định lí Pythagore | `Y1.chieu-cao-chop` | 2 |
| Y1 · Định lí Pythagore | `Y1.chung-minh-he-thuc` | 1 |
| Y1 · Định lí Pythagore | `Y1.nhan-biet` | 1 |
| Y1 · Định lí Pythagore | `Y1.thuc-te` | 1 |

Nếu sau này mở nhánh Cánh diều/CTST: các bien_the trên đã đủ làm dạng chuẩn của F1–F3, Y1, C1 (ổn định nhất: `F2.x-nguyen` 10 đề, `F3.viet-phan-thuc` 14 câu). Hàm số cần mảnh mới (mục 6).

## 5. Mảnh, dạng không có câu gốc; câu `khong-ro`

**Mảnh KNTT không có câu đề nào (38 đề):** L2 — Định lí Thalès đảo: nhận biết, chứng minh hai đường thẳng song song. Không có câu nào ở cả đề cuối kì lẫn giữa kì.

**Mảnh có câu nhưng không có ở đề kiểu A:** T3 (Hình bình hành: tính chất): chỉ 2 câu giữa kì (mô tả) + 2 lần ý phụ.

**Mảnh thi rất ít ở kiểu A (≤ 2/14 đề):** D1 (2), D3 (1), H2 (1), P2 (2), T1 (1).

**Dạng không có câu gốc nào** (giữ trong cấu trúc vì có trong yêu cầu cần đạt hoặc là bước của dạng khác; tự luyện phải soạn câu mới hoặc lấy từ SGK):

- `D3.tim-da-thuc` — Tìm đa thức M thỏa M ± A = B (có 3 lần là ý phụ).
- `H2.tinh-nhanh` — Tính nhanh bằng hiệu hai bình phương (102·98, 53² − 47²).
- `T1.yeu-to` — Gọi tên cạnh đối, góc đối, đường chéo; tứ giác lồi.
- `T7.dieu-kien-hinh-vuong` — Tìm điều kiện của tam giác để tứ giác là hình vuông.
- `L2.chung-minh-song-song` — Định lí Thalès đảo: kiểm tra/chứng minh hai đường thẳng song song.
- `S1.tinh-hop-li` — Tính hợp lí của dữ liệu (có 1 lần là ý phụ).

**Dạng có câu nhưng không có ở đề kiểu A:** `D1.he-so-bac-dong-dang`, `D2.thu-gon-bac`, `H2.khai-trien`, `T3.tinh-chat`, `T5.dau-hieu`, `T5.trung-tuyen`.

**Câu `khong-ro`:**

- Chương Mỹ 24 TN7: Tâm đối xứng, trục đối xứng: nội dung lớp 6, Chương trình lớp 8 không có; không thuộc mảnh nào
- Thư Lâm (GK) TL7: Tính nhanh biểu thức hỗn số, phân số: số học lớp 6–7, không thuộc mảnh lớp 8 (chỉ có mô tả)

## 6. Chỗ cấu trúc kiến thức (`manh.json`) còn thiếu — đề xuất, chưa sửa

| Đề xuất | Bằng chứng | Ảnh hưởng |
|---|---|---|
| Mảnh hàm số bậc nhất, mặt phẳng tọa độ (nhánh Cánh diều) | 21 câu ở 7 đề kiểu B đang phải ghi bien_the HS.* vì manh.json chưa có mảnh (manh_goi_y = null). | Chỉ nhánh B; KNTT không cần. |
| Khối 'nâng cao 0,5 điểm' (không phải mảnh chẩn đoán) | 36 câu (17 ở đề kiểu A: gần như mọi đề có 1 câu) đã xếp vào 6 dạng nang_cao gắn mảnh gần nhất (H1 ×2, H3, P3, D6, D5). manh.json ghi 'không tạo mảnh'; bảng này giữ như vậy, chỉ đánh dấu nang_cao. | Tự luyện; không vào chẩn đoán. |
| Ghi thêm vào P3.dang_bai: phân tích bằng tách hạng tử (tam thức, bậc ba) | P3.tach-hang-tu có 3 câu ở 3/14 đề kiểu A, P4.nhieu-buoc biến thể tach có thêm 3 câu; yêu cầu cần đạt không có. | Gắn nhãn 'ngoài yêu cầu cần đạt', chỉ tự luyện. |
| Ghi thêm vào T8.dang_bai các dạng ý c: thẳng hàng/trung điểm, vuông góc/trực tâm/tia phân giác, tỉ lệ qua trọng tâm, tam giác bằng nhau | T8 hiện chỉ ghi 'câu a, b, c của bài hình', nhưng 25 câu ý c chia rõ thành 4 dạng; tỉ lệ qua trọng tâm (AK = 3AD, FC = 6IK) có 7 câu, chủ yếu đề kiểu B. | Không cần mảnh mới; T8 có 4 dạng nội dung + 1 dạng ngang. |
| Ghi thêm vào L1.dang_bai: chứng minh tỉ lệ thức/đẳng thức tích trong bài hình | Giảng Võ 2 24 (AN/NC = BH/HC), Lương Thế Vinh 25 (CF·CH = CA·CD). | Không cần mảnh mới. |
| Ghi thêm vào D4.dang_bai: chứng minh biểu thức luôn dương, chia hết cho một số | Phan Chu Trinh 25 (M luôn dương), Phú Diễn GK (chia hết cho 5). | Không cần mảnh mới. |
| Phép chia đa thức có dư (nền lớp 7) | Amsterdam 25 Bài 2.2 và Chu Văn An GK Bài 5: chia đa thức một biến có dư là nội dung lớp 7 KNTT, lớp 8 chỉ có chia cho đơn thức. Đã tạo D5.chia-co-du (nang_cao). | Không đưa vào chẩn đoán. |
| Không thêm mảnh đối xứng tâm/trục | Chương Mỹ 24 TN7 (khong-ro) hỏi hình vừa có tâm vừa có trục đối xứng: nội dung lớp 6; chương trình lớp 8 không có. | Một câu, để khong-ro. |

Kết luận cho bài chẩn đoán: **30 mảnh KNTT đủ để xếp mọi câu đề kiểu A** (trừ 1 câu đối xứng lớp 6); không phải thêm mảnh. Chỗ thiếu chỉ là ghi `dang_bai` và mảnh hàm số cho nhánh B.

## 7. Lệch so với `manh_goi_y` trong `de.json`

80 dòng. Nhóm chính (gợi ý → dạng chuẩn, số dòng):

- P2 → P3 (8): đặt nhân tử chung rồi hằng đẳng thức là phối hợp (P3 theo manh.json)
- H1 → D4 (7): tìm x có khai triển hằng đẳng thức nhưng ra bậc nhất → D4.tim-x-thu-gon
- T8 → T5 (6): bài hình giữa kì chỉ có mô tả: dạng chính là ý a hình chữ nhật, ý khó vào dang_phu
- L5 → L3 (6): đo khoảng cách bằng trung điểm, đường trung bình trong TN/TL → L3
- L5 → L1 (6): tính đoạn trên hình có MN // BC, không phải bối cảnh thực tế → L1
- H1 → H3 (5): nâng cao có điều kiện a + b = 1, 2x + y = 1 dùng lập phương → H3
- H1 → P3 (5): nâng cao dùng phân tích nhân tử (số nguyên tố, nghiệm nguyên, phương trình bậc ba)
- D2 → D1 (5): chùm trắc nghiệm giữa kì mở đầu bằng nhận biết đơn thức; thu gọn đơn thức
- T1 → T7 (4): chọn phát biểu sai tổng hợp nhiều tứ giác → T7.phan-loai-dung-sai (T7 dang_bai có)
- T2 → T5 (4): bài hình giữa kì: ý a là hình chữ nhật, thang cân vào dang_phu
- D4 → P4 (3): tìm x phải viết thành tích → P4
- L3 → T8 (2): ý c vuông góc/thẳng hàng trong bài có đường trung bình → T8 (dạng của ý c)

## 8. Câu cần founder chốt

1. Khung chẩn đoán đo phạm vi **cuối HK1 kiểu A**. Có cần bản giữa kì không? Giữa kì 12/12 đề có D6 (viết biểu thức thực tế) và D4.tim-x-thu-gon, mà khung này bỏ D6.
2. P4 (tìm x, 12/14 đề A): máy tính giải hết nghiệm. Đề xuất chỉ đo 'vế trái dạng tích' + 'chọn dòng sai', tập nghiệm ghi 'chỉ đo ra đúng kết quả'. Chị đồng ý?
3. Phần 2 TL3: làm cả hai bài ngắn (thống kê + Thalès/đường trung bình thực tế, 4 phút) hay chỉ một? Đề kiểu A: 10/14 đề có bài thống kê tự luận, 10/14 có bài đo đạc thực tế tự luận (đặt ở TL3–TL5), 6 đề có cả hai. Đề xuất làm cả hai.
4. Tách hạng tử (x² + 6x − 27, x² + 2x − 3): ngoài yêu cầu cần đạt nhưng 3/14 đề A thi ở Bài 2, thêm 3 câu tìm x cần tách. Đề xuất: không vào chẩn đoán, có trong tự luyện với nhãn 'ngoài chương trình'.
5. Phần 3 bỏ lỗi ĐKXĐ/(tmđk) vì phân thức ở HK2 (KNTT) → còn 4 loại lỗi, đề xuất 5 lời giải (thiếu lí do chứng minh có 2 lời giải vì là lỗi hình, chiếm 3–4 điểm). Có thêm 1 lời giải đủ điểm (đối chứng, em chọn 'không có lỗi') như lớp 6 không? Nếu có thì Phần 3 thành ~7 phút.
6. Hàm số bậc nhất (21 câu, 7 đề kiểu B) chưa có mảnh. Chỉ cần nếu sau này mở nhánh Cánh diều.
7. Chương Mỹ 24 (đề chung có phần 4A cho KNTT, 4B cho Cánh diều): bảng này đếm phần chung + 4A vào kiểu A (14 đề), 4B vào kiểu B. Chị thấy hợp lí?

## 9. Đề xuất khung bài chẩn đoán lớp 8 (chỉ đề xuất, chưa soạn câu)

Theo khung lớp 6 (`toan6/bank/chandoan/BRIEF.md`): ~40 phút, ba phần. Phạm vi: **đề cuối HK1 kiểu A (KNTT)**. Nguyên tắc chọn: mảnh có ở ≥ 3/14 đề kiểu A thì đo; mảnh thi ít nhưng là tiên quyết của mảnh thi nhiều (D1, D3, H2, P2) thì đo; mảnh đề không thi (H5) hoặc máy tính làm hộ phần hay thi thì bỏ. **Không có câu nào chỉ hỏi một con số mà máy tính cầm tay bấm ra**: câu tính toán chọn số liệu để mỗi lỗi một đáp số, còn lại hỏi biểu thức, dạng tích, bước.

### Phần 1 · Kiến thức (mỗi câu một mảnh) (~18 phút)

24 vị trí, khoảng 45 giây/câu; sai câu đầu thì hỏi thêm một câu cùng mảnh khác dạng (như lớp 6). Không có câu nào chỉ hỏi một con số mà máy tính bấm ra.

| # | Mảnh | Dạng đại diện | Vì sao đo | Cách đo |
|---|---|---|---|---|
| 1 | D1 | `D1.thu-gon-tich` | Tiên quyết của D3, D4 (lỗi lũy thừa nền lớp 6–7). 2/14 đề A, 6/12 giữa kì. | K10 gõ đơn thức thu gọn |
| 2 | D3 | `D3.cong-tru` | Ít thi riêng (1/14) nhưng là lỗi dấu ngoặc nằm trong mọi bài rút gọn TL1 (H1.rut-gon 7/14). | K10 gõ đa thức; mã 'chỉ đổi dấu hạng tử đầu' |
| 3 | D4 | `D4.nhan-da-da` | Nút cổ chai của khối đại số (10/14 đề A, kể cả tìm x thu gọn). Cần để không đổ lỗi sai mảnh cho H1–H4. | K10 gõ đa thức thu gọn |
| 4 | D5 | `D5.chia-da-thuc` | 4/14 đề A, 5/12 giữa kì; hay ghép trong bài rút gọn. | K10; mã 'thiếu hạng tử 1' |
| 5 | H1 | `H1.khai-trien` | Mảnh thi nhiều nhất khối HĐT (13/14 đề A). | K10 / trắc nghiệm 4 phương án lỗi |
| 6 | H1 | `H1.dien-khuyet` | Vị trí thứ hai của H1: viết dưới dạng bình phương (điều kiện để làm P2, P3.nhom-hdt). | K10 kiểm dang-luy-thua |
| 7 | H2 | `H2.viet-thanh-tich` | Ít thi riêng (1/14) nhưng tiên quyết P2, P3.nhom-hdt, P4.hdt. | K10 nhan-tu |
| 8 | H3 | `H3.khai-trien-nhan-biet` | 6/14 đề A. | K10 / trắc nghiệm |
| 9 | H4 | `H4.nhan-biet` | 10/14 đề A (TL1 rút gọn). | K10 nhan-tu / thu-gon |
| 10 | P1 | `P1.ntc-don-thuc` | 12/14 đề A; biểu điểm trừ 'chưa đặt hết nhân tử chung'. | K10 nhan-tu (mã chua-triet-de) |
| 11 | P2 | `P2.hdt-truc-tiep` | Tiên quyết P3, P4 (2/14 đề A thi riêng). | K10 nhan-tu |
| 12 | P3 | `P3.nhom-ntc` | 14/14 đề A có P3; vị trí 1: nhóm để có nhân tử chung. | K10 nhan-tu + K3 'nhóm hạng tử nào' |
| 13 | P3 | `P3.nhom-hdt` | Vị trí 2 của P3: nhóm thành bình phương rồi hiệu hai bình phương (8/14 đề A). | K10 nhan-tu |
| 14 | P4 | `P4.ntc` | 12/14 đề A, nhưng máy giải hết nghiệm: chỉ đo dạng tích của vế trái + chọn dòng sai 'chia hai vế cho x'. | K10 nhan-tu + K6 |
| 15 | T2 | `T2.dau-hieu` | 3/14 đề A; bẫy 'hai cạnh bên bằng nhau'. | K4 chọn tất cả điều kiện đủ |
| 16 | T4 | `T4.dau-hieu` | Dấu hiệu hình bình hành: ý b của bài hình (5/14 đề A là ý chính, thêm 10 lần là ý phụ ở mọi kiểu đề). | K4, bẫy cố định |
| 17 | T5 | `T5.dau-hieu` | Dấu hiệu hình chữ nhật: ý a bài hình (8/14 đề A, 11/12 giữa kì). | K4, bẫy 'hai đường chéo bằng nhau' |
| 18 | T5 | `T5.trung-tuyen` | Trung tuyến ứng cạnh huyền: dùng trong hầu hết bài 'tam giác vuông + trung điểm cạnh huyền'. | K1 số liệu tách lỗi |
| 19 | T6 | `T6.tinh-chat-dau-hieu` | 4/14 đề A; bẫy 'hai đường chéo vuông góc'. | K4 |
| 20 | T7 | `T7.dau-hieu` | 3/14 đề A. | K4 |
| 21 | L1 | `L1.tinh-doan` | 7/14 đề A; tách chọn tỉ lệ thức (lỗi Thalès) khỏi nhân chéo (nền lớp 7). | K2: K4 + K1 |
| 22 | L3 | `L3.tinh-do-dai` | 10/14 đề A (L3 cả bài hình lẫn thực tế). | K1 + K4 'đoạn nào là đường trung bình' |
| 23 | L4 | `L4.tinh-doan` | 8/14 đề A; số liệu tách 'đảo cạnh' và 'chia đôi'. | K2: K4 + K1 |
| 24 | S1 | `S1.phan-loai` | 6/14 đề A, câu rẻ. | K7 |

Số mảnh đo ở Phần 1: 21 (D1, D3, D4, D5, H1, H2, H3, H4, P1, P2, P3, P4, T2, T4, T5, T6, T7, L1, L3, L4, S1). H1, P3, T5 có 2 vị trí vì thi nhiều nhất hoặc có hai lỗi khác bản chất.

### Phần 2 · Bài kiểu đề (TL1–TL4 kiểu A) (~16 phút)

| Vị trí | Dạng | Độ phủ kiểu A | Bài | Gốc gợi ý | Kỹ thuật | Phút |
|---|---|---|---|---|---|---|
| TL1 | `H1.rut-gon`, `H4.rut-gon` | H1.rut-gon 7/14, H4.rut-gon 6/14 | Rút gọn biểu thức có hằng đẳng thức, 2 ý (một ý bình phương, một ý tổng/hiệu lập phương). Mỗi ý tách: gõ khai triển từng hằng đẳng thức → gõ kết quả thu gọn. | Thực Nghiệm 26 Bài I.1; Giảng Võ 2 24 Bài I.1; Amsterdam 25 Bài 1.1 | K2 + K10 (thu-gon) | 3 |
| TL2 | `P1.ntc-don-thuc`, `P3.nhom-hdt`, `P4.hdt` | P3 14/14, P1 12/14, P4 12/14 | Phân tích nhân tử + tìm x, 3 ý: (a) đặt nhân tử chung (đo triệt để), (b) nhóm thành hiệu hai bình phương, (c) tìm x: gõ vế trái dạng tích rồi gõ tập nghiệm (một ô chung, chỉ đo 'ra đúng kết quả'). | Thực Nghiệm 26 Bài II; Tân Triều 25 Câu 2; Nguyễn Trường Tộ 25 Bài 1–2 | K10 nhan-tu + K2 | 4 |
| TL3 | `S2.lap-bang`, `S3.ti-le-phan-tram`, `L5.do-khoang-cach` | S2 9/14, S3 8/14, L5 8/14 | Hai bài ngắn: (a) thống kê: gõ 2–4 ô bảng từ biểu đồ cột kép + tỉ lệ % so với tổng (số liệu để 'chia cho phần khác' ra đáp số riêng); (b) Thalès thực tế đo khoảng cách qua sông: chọn tỉ lệ thức → gõ AB (bẫy 'quên trừ' ra CA). | Lương Thế Vinh 25 Bài 3; Nguyễn Công Trứ 24 Câu 3; Tân Triều 25 Câu 4.1; Chương Mỹ 24 Câu 4A.2 | K1 bảng gõ ô + K4 + K1 | 4 |
| TL4 | `T5.chung-minh-hcn`, `T4.chung-minh-hbh`, `T6.chung-minh-thoi` | T5 8/14, T4 5/14 (+10 ý phụ), T6 3/14 | Bài hình 'ΔABC vuông tại A, đường cao AH, kẻ HM ⊥ AB, HN ⊥ AC': (a) bài dẫn D-017 chứng minh AMHN là hình chữ nhật (chọn dấu hiệu, gõ ba góc, chọn lí do từng góc); (b) điểm đối xứng qua trung điểm → hình bình hành (chọn dấu hiệu, gõ cặp đoạn, chọn 'Lấy từ đâu'). Bỏ ý c (T8, ý khó). | Lương Thế Vinh 25 Bài 4a; Tân Triều 25 Câu 4.2; Lý Sơn 25 Bài 4 (khuôn chung cả hai kiểu đề) | K9 bài dẫn D-017 | 5 |

Không đưa TL5 (0,5 điểm nâng cao) vào chẩn đoán; ý c bài hình (T8) để tự luyện.

### Phần 3 · Tìm lỗi trình bày (lời giải của một bạn có đúng một lỗi) (~6 phút)

5 lời giải × khoảng 1,2 phút; theo 5 lỗi biểu điểm thật (DE-HK1-HANOI.md mục 5), bỏ lỗi ĐKXĐ vì ngoài phạm vi KNTT HK1.

| Lỗi biểu điểm thật | Dạng ngang | Dẫn biểu điểm | Trong chẩn đoán KNTT | Số lời giải |
|---|---|---|---|---|
| Thiếu nghiệm / không xét đủ trường hợp / chia hai vế cho x | `P4.tb-thieu-nghiem` | Giảng Võ 2 24 (thiếu 1 giá trị −0,25); Phan Chu Trinh 24 (giải 3 trường hợp 0,25); Lương Thế Vinh 25 (chỉ ra thừa số > 0) | có | 1 |
| Phân tích chưa triệt để | `P3.tb-chua-triet-de` | Lương Thế Vinh 25 (chỉ đặt x hoặc 5 ra ngoài trừ 0,25); Phan Chu Trinh 24 (mỗi bước 0,25) | có | 1 |
| Quên ĐKXĐ / không ghi (tmđk) | `F1.tb-thieu-dkxd-tmdk` | Ngô Gia Tự, Giang Biên, Ngô Sĩ Liên, Việt Hưng, Cụm 14, Thạch Thất (đều đề kiểu B) | không (phân thức ở HK2 với KNTT) | 0 |
| Thiếu lí do / tên định lí trong chứng minh | `T8.tb-thieu-ly-do` | Giang Biên, Thanh Trì, Ngô Gia Tự (lí do từng góc vuông); Giảng Võ 2, Thanh Trì (nêu định lí Thalès) | có (2 lời giải: góc vuông của hình chữ nhật; dùng Thalès không nêu song song) | 2 |
| Thiếu câu kết luận 'Vậy …' kèm đơn vị | `L5.tb-thieu-ket-luan` | Phan Chu Trinh 25, Phan Chu Trinh 24 (0,25), Nguyễn Công Trứ 24 | có | 1 |

### Bỏ khỏi chẩn đoán

| Mảnh/dạng | Lí do | Đưa về |
|---|---|---|
| L2 | H5: không có câu nào trong 38 đề (Thalès đảo). | Tự luyện |
| T1 | H5: 1/14 đề A (chỉ TN tổng góc); lỗi 180°/360° rẻ, không phải nút chặn. | Tự luyện; có thể thêm làm câu dự phòng |
| T3 | H5: 0/14 đề A (chỉ 2 câu giữa kì mô tả). Lỗi tính chất hình bình hành lộ ra qua bẫy của câu T4. | Tự luyện |
| D2 | Đo không được phần hay thi: 4/5 đề A có D2 là 'tính giá trị' (máy CALC làm hộ), đề còn lại là nhận biết đa thức. Thu gọn đa thức đã đo qua D1, D3. | Tự luyện (thu gọn, bậc) |
| D6 | 3/14 đề A cuối kì (nhưng 12/12 đề giữa kì). Khung này là chẩn đoán cuối HK1. | Tự luyện; nếu làm chẩn đoán giữa kì thì phải có |
| T8 | Đo không được bằng câu ngắn (trình bày, ý khó). Lỗi trình bày đo ở Phần 3; ý c bài hình để tự luyện. | Phần 3 + tự luyện |
| L5, S2, S3 | Không đo ở Phần 1 vì đã có trong Phần 2 (TL3). S2 'vẽ biểu đồ' không đo được trên máy. | Phần 2 |
| Dạng nâng cao (nc) và D5.chia-co-du, P3.tach-hang-tu | Ngoài yêu cầu cần đạt. | Tự luyện |
| F1–F3, Y1, C1, hàm số | Ngoài phạm vi KNTT HK1 (138 câu, toàn bộ ở đề kiểu B). | Chỉ khi mở nhánh Cánh diều/CTST |

**Ước thời gian:** Phần 1 ~18 phút + Phần 2 ~16 phút + Phần 3 ~6 phút = ~40 phút.
