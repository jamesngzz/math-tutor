# Phần 2 · Bài kiểu đề (nhóm bai) · Toán 8 HK1 Hà Nội (Kết nối tri thức)

Soạn 16/12/2026. File gốc `bai.json` (file này sinh từ đó bằng `/tmp/t8-bai/build.py`). Theo `toan8/bank/chandoan/BRIEF.md` và khung `toan8/research/DANG.md` mục 9 (Phần 2). Được dùng máy tính cầm tay.

## Vị trí

| Vị trí | Tên hiện cho em (trung tính, A10) | Dạng | Số bài | Số ý | Kỹ thuật |
|---|---|---|---|---|---|
| TL1 | Bài 1 · Rút gọn biểu thức | H1.rut-gon, H4.rut-gon (+ H1.khai-trien, H4.nhan-biet, D5.chia-da-thuc) | 3 | 13 | `alg` thu-gon: gõ khai triển từng hằng đẳng thức → gõ kết quả rút gọn |
| TL2 | Bài 2 · Phân tích đa thức thành nhân tử, tìm x | P1.ntc-don-thuc, P3.nhom-hdt, P4.hdt | 3 | 15 | a `alg` nhan-tu (triệt để); b chọn cách nhóm → `alg` nhan-tu; c `alg` vế trái dạng tích → `ans` tập nghiệm (một ô) |
| TL3 | Bài 3 · Dữ liệu và đo đạc thực tế | S2.lap-bang / S2.chon-dang, S3.ti-le-phan-tram, L5.do-khoang-cach / L5.do-chieu-cao | 3 | 11 | `two` ô bảng / chọn dạng biểu đồ; `ans`/`two` phần trăm (số liệu tách lỗi 'so với cái gì'); Thalès: chọn tỉ lệ thức → gõ độ dài |
| TL4 | Bài 4 · Hình học | T5.chung-minh-hcn, T4.chung-minh-hbh (+ T8.tb-thieu-ly-do) | 3 | 24 | chuỗi `choice`/`multi`/`order`: Hộp đồ nghề → dấu hiệu → góc lấy từ đề (bẫy nhìn hình) / tên đường chéo, cặp cạnh → 'Lấy từ đâu' (bẫy 'Nhìn hình thấy') → sắp xếp dòng |

Tổng 12 bài, 63 ý. Mỗi lần chẩn đoán lấy 1 bài mỗi vị trí (~16 phút: 3 + 4 + 4 + 5); câu hỏi lại khi sai lấy bài khác cùng vị trí.

## Vì sao như vậy
- **TL1** tách khai triển (H1/H4) khỏi bỏ ngoặc, thu gọn (D3): đúng khai triển mà sai kết quả là lỗi dấu ngoặc (mã CHI_DOI_DAU_DAU, KHONG_DOI_DAU), sai khai triển là lỗi hằng đẳng thức (BP_THIEU_2AB, NHAM_LAP_PHUONG_TONG…). Đáp án sai ở bước rút gọn gồm cả "hệ quả" (HQ_) của lỗi bước trước, để máy không đổ lỗi hai lần.
- **TL2** b1 (vòng 2): bốn phương án cùng hình thức "(ba hạng tử) ± một hạng tử", chỉ một nhóm là bình phương một hiệu. a đo "đặt hết nhân tử chung" đúng như biểu điểm thật (Lương Thế Vinh trừ 0,25 khi chỉ đặt x hoặc 5); b tách "nhận ra cách nhóm" (chọn) khỏi "dùng hằng đẳng thức" (gõ); c: máy tính giải được phương trình, nên lỗ hổng đo ở vế trái dạng tích, còn tập nghiệm chỉ đo "ra đúng kết quả" (ghi trong `kieu_hong`).
- **TL3** phần trăm: số liệu thật đã cho mỗi cách chọn sai mẫu số một đáp số riêng. Thalès: chỉ dùng tỉ số trên hai cạnh (KNTT Bài 15 không có hệ quả); bước chọn tỉ lệ thức tách lỗi mô hình hoá khỏi phép nhân chéo; đáp án sai "quên trừ / quên cộng" ra con số riêng.
- **TL4** đúng khuôn tam giác vuông + hai đường vuông góc xuống hai cạnh góc vuông; ý a hình chữ nhật (ba góc vuông, có bẫy "tứ giác có hai đường chéo bằng nhau" và góc thứ tư "nhìn hình thấy"), ý b hình bình hành với **ba dấu hiệu khác nhau** ở ba bài: hai đường chéo cắt nhau tại trung điểm (TL4-01), các cạnh đối song song (TL4-02), một cặp cạnh đối song song và bằng nhau (TL4-03). Bỏ ý c.

## Đổi gì cho máy (tóm tắt)
- Đề TN hỏi "giá trị tại x = …" (máy CALC bấm ra) đổi thành "rút gọn" (TL1-03 b). Đề TN chọn tập nghiệm đổi thành gõ vế trái dạng tích + gõ tập nghiệm, ba phương án sai gốc giữ làm đáp án sai (TL2-03 c).
- "Vẽ biểu đồ" (không đo được) đổi thành chọn dạng biểu đồ (TL3-02 a) hoặc bỏ (TL3-03). "Lập bảng từ biểu đồ" chỉ gõ hai ô (TL3-01 a). Bỏ ý "tăng bao nhiêu" của Lương Thế Vinh vì hai dãy cùng tăng 400 (không tách được lỗi đọc nhầm dãy).
- TL3-01, TL3-03 ghép thống kê của một đề với Thalès của đề khác (không đề nào có cả hai đúng kiểu); TL3-02 cả bài từ một đề (Chương Mỹ 4A).
- Bài hình: "chứng minh AC // HK" viết thêm bước "AHKC là hình bình hành"; "chứng minh AH = MN" chia thành hình chữ nhật rồi AH = MN; "là hình gì? vì sao?" đổi thành "chứng minh là …" (nếu giữ nhận dạng thì chuỗi ý bên dưới lộ đáp án). Tên góc, đường chéo, cặp cạnh: chọn, chưa gõ.
- Hình TL3-03 vẽ không đúng tỉ lệ (tỉ lệ thật 1 : 15 làm D, E đè lên A), ghi trong `mo_ta`. Hình bài chứng minh chỉ đánh dấu góc vuông đề cho.
- Trường mới cần web làm: `bieu_do` (cột kép), `alg` (đã có `poly8.js`), `order` có `phu_thuoc` (nhiều thứ tự đúng), `thu_tu_co_dinh` (danh sách cố định không xáo).

## Hộp đồ nghề: dùng bao nhiêu mục
Mọi ý "Hộp đồ nghề" hiện đủ **17 mục** của bản dự thảo (KIEN-THUC-HK1.md 4.3), cùng thứ tự. Trong 12 bài này:
- Đáp án chỉ là **2 mục**: 9 (Dấu hiệu nhận biết hình chữ nhật), 7 (Dấu hiệu nhận biết hình bình hành).
- Bẫy (đáp án sai có mã) dùng thêm 6 mục: 8 và 6 (Tính chất … — bẫy lập luận vòng, là lỗ hổng chính cần đo), 1 (tổng góc 360°), 12 (hình vuông), 4 (hai đường thẳng song song), 2 (hai tam giác bằng nhau).
- Các dòng chứng minh (ý order) dựa vào mục 4 (cùng vuông góc với đường thứ ba), 6, 8 (tính chất) và 17 (cùng bằng một đại lượng thứ ba).
- 8 mục không xuất hiện: 3, 5, 10, 11, 13, 14, 15, 16 (chúng cần cho Phần 1 và tự luyện, không cho khuôn bài này).
- Nếu chị chọn bản **14 mục** (gộp tính chất + dấu hiệu) thì ý a1/b1 mất bẫy chính (tính chất thay dấu hiệu) và chỉ còn đo "biết dùng hình gì": đề xuất giữ 17, hoặc nếu gộp thì bỏ a1/b1 và để a2/b2 (danh sách dấu hiệu, có bẫy cố định) gánh việc đo.

## Vấn đề mở cho chị
1. **Số mục Hộp đồ nghề** (17 hay 14): xem mục trên. Với 17 mục, ý a1/b1 là danh sách dài (17 nút): cần giao diện lưới gọn.
2. **Danh sách "Lấy từ đâu"** (đề xuất, vòng 2 đã áp dụng): bản 13 mục của KIEN-THUC 4.3 có mục chồng nghĩa (giải mù thấy "CE ⊥ BC" khớp cả "Giả thiết (đề cho)" lẫn "Vuông góc (đề cho)", "DK = MN" khớp cả "Câu trước đã chứng minh" lẫn "Tính chất của hình vừa chứng minh"). Đã gộp thành **10 mục cố định, giống nhau mọi bài**: Đề cho · Đã chứng minh ở trên · Cạnh chung · Góc chung · Hai góc đối đỉnh · Hai đường thẳng song song (so le trong, đồng vị) · Đường trung bình · Định lí Thalès · Tính chất đường phân giác · Nhìn hình thấy (bẫy). Mỗi ý "Lấy từ đâu" giờ chỉ khớp một mục, bỏ `chap_nhan`. Chị chốt bản gộp này. Còn mở: (a) thiếu mục "Cùng vuông góc (song song) với một đường thẳng thứ ba" (TL4-02 phải hỏi riêng ở b3); (b) bẫy đổi từ "Nhìn hình thấy bằng nhau" thành "Nhìn hình thấy" (dữ kiện hỏi có cả song song, vuông góc).
3. Ý a2 (dấu hiệu hình chữ nhật) nhận hai đáp án (ba góc vuông; hình bình hành có một góc vuông). Chị chốt có nhận cả hai không.
4. TL4-01 lấy từ Lý Sơn (bộ sách "không rõ" theo de.json, có phân thức/hình chóp); TL4-02 từ đề giữa kì Giảng Võ 2. Nếu chị chỉ muốn đề cuối kì KNTT thì cần nguồn khác cùng khuôn (Lương Thế Vinh 4a chỉ có ý hình chữ nhật, ý b là tam giác đồng dạng/phân giác).
5. TL3: số liệu thật cho đáp số lẻ (AB = 92,625 m): vòng 2 thêm "(làm tròn kết quả đến hàng phần mười của mét)" vào câu hỏi (cả TL3-02), đáp án 92,6, nhận 92,63 và 92,625. Ở TL3-01, tổng Áo ấm 3 năm cũng bằng 2100 nên lỗi "chia cho tổng một dãy" trùng đáp số đúng (không có mã). Đáp án sai làm tròn (15,59; 13,3; 0,21; 10,5) cần máy dò theo khoảng.
6. Ý tập nghiệm (TL2 c2) và các ý phần trăm/Thalès chỉ đo "ra đúng kết quả" nếu đứng riêng; đã ghi `kieu_hong`. Chị xem có bỏ hẳn ô tập nghiệm (chỉ giữ vế trái dạng tích) để rút thời gian không.
7. Trường `bieu_do` mới (web chưa vẽ). **Ý order chấm theo `phu_thuoc`** (như `legacy/toan7/src/guide.js`), không theo một thứ tự duy nhất như lớp 6: đúng khi mọi dòng đứng sau các dòng nó dùng; `dap_an` chỉ là một ví dụ; số thứ tự được nhận ghi ở `so_thu_tu_hop_le` (ví dụ TL4-02 b5: hai khối r1–r3 và r4–r6 đổi chỗ hoặc xen kẽ đều đúng). Đáp án sai của order là thứ tự vi phạm phụ thuộc, có mã.
8. Thời gian: TL4 8 ý (~5 phút) là dài nhất; nếu cần rút, bỏ ý b4 ("Lấy từ đâu") vì lỗi này đã đo ở Phần 3.

## Nguồn đã đọc
`toan8/bank/chandoan/BRIEF.md`; `toan8/research/DANG.md` mục 9, `dang.json` (khop), `de.json` (nguyên văn, URL, `bieu_diem_trinh_bay`), `KIEN-THUC-HK1.md` 4.2–4.3, `manh.json`; mẫu lớp 6 `toan6/bank/chandoan/bai.json`/`.md` (+ `kc_*` cho kiểu `two`, `multi`, `order`); `legacy/toan7/src/guide.js` (Hộp đồ nghề, Lấy từ đâu, order theo phụ thuộc); `toan9/bank/chandoan/HINH.md`; `toan8/web/src/poly8.js` (gradeAlg). Danh sách đề thật: `nguon_da_doc` trong `bai.json`.

## Sửa vòng 2 (16/12, giải mù)
1. Gộp danh sách "Lấy từ đâu" (mục vấn đề mở 2): TL4-02 b4, TL4-03 b4 hết khớp hai mục.
2. Ý order nhận mọi thứ tự thoả phụ thuộc (đếm bằng hoán vị, ghi `so_thu_tu_hop_le`).
3. TL3-02: hình ghi "hồ" khớp đề "bờ hồ".
4. TL2 b1 (ba bài): phương án nhiễu cùng hình thức với phương án đúng.
5. TL3-01, TL3-02: thêm yêu cầu làm tròn cho AB; ý % nhận cách viết chính xác hơn.

## Kiểm tra
- Mọi ý `alg`: chạy qua `gradeAlg` thật (`/tmp/t8-bai/check.mjs`): đáp án và mọi `chap_nhan` ra ok; mỗi đáp án sai ra đúng mã của nó (kể cả CHUA_TRIET_DE, CHUA_PHAN_TICH do máy tự nhận), không trùng nhau.
- `/tmp/t8-bai/validate.py`: mã dạng, mảnh có trong dang.json/manh.json; đáp án, chấp nhận, đáp án sai nằm trong phương án, không trùng; ý order: thứ tự đáp án thoả phụ thuộc, thứ tự sai vi phạm; thử đoán dài nhất/ngắn nhất/chọn hết.
- Tập nghiệm kiểm bằng sympy; Thalès, phần trăm tính lại bằng Python (ghi trong `kiem_tra` từng bài); toạ độ hình kiểm bằng `/tmp/t8-bai/geo.py`.

## Danh sách bài

### TL1-01 · Rút gọn biểu thức · H1.rut-gon, H4.rut-gon (giu-nguyen, 3 phút)

Nguồn: [Đề thi HK1 Toán 8, Trường Thực Nghiệm KHGD – Đề số 2 (đề HK1 năm nay, thi sớm)](https://thcs.toanmath.com/2026/12/de-hoc-ky-1-toan-8-nam-2026-2027-truong-thuc-nghiem-khgd-ha-noi.html) TL1.1a, TL1.1b

Đề trên máy: Rút gọn biểu thức: a) (x + 2)² − 4x; b) x³ − (x + 1)(x² − x + 1) + (x + 2)(x − 2).

| ý | hỏi | kiểu | mảnh · dạng | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|---|
| a1 | Khai triển (x + 2)². | alg | H1 · H1.khai-trien | `x^2 + 4x + 4` (thu-gon) | `x^2 + 4` BP_THIEU_2AB; `x^2 + 2x + 4` THIEU_HE_SO_2; `x^2 + 4x + 2` B_BINH_PHUONG_THANH_2B |
| a2 | Rút gọn biểu thức a). | alg | H1 · H1.rut-gon | `x^2 + 4` (thu-gon) | `x^2 - 4x + 4` HQ_BP_THIEU_2AB; `x^2 + 8x + 4` CONG_THAY_TRU |
| b1 | Khai triển rồi thu gọn (x + 1)(x² − x + 1). | alg | H4 · H4.nhan-biet | `x^3 + 1` (thu-gon) | `x^3 + 3x^2 + 3x + 1` NHAM_LAP_PHUONG_TONG; `x^3 - 1` NHAM_HIEU_HAI_LAP_PHUONG |
| b2 | Rút gọn biểu thức b). | alg | H4 · H4.rut-gon | `x^2 - 5` (thu-gon) | `x^2 - 3` CHI_DOI_DAU_DAU; `2x^3 + x^2 - 3` KHONG_DOI_DAU; `x^2 + 3` HIEU_HAI_BP_SAI; `-2x^2 - 3x - 5` HQ_NHAM_LAP_PHUONG_TONG |

Đổi gì: Giữ nguyên hai biểu thức của Bài I.1 Thực Nghiệm (đề HK1 2026-2027). Mỗi biểu thức tách: gõ khai triển hằng đẳng thức trước, rồi gõ kết quả rút gọn. Bỏ khai triển (x + 2)(x − 2) (dễ, để thời gian cho chỗ hay sai).

Trên giấy: Đề gốc 2,0 điểm cho cả Bài I (rút gọn + tìm x); trường không công bố hướng dẫn chấm (lời giải tham khảo của toanmath). Trên giấy: mỗi dòng khai triển, thu gọn.

Kiểu hỏng: H3 (tách bước): sai a1 mà đúng a2 là không thể (a2 phụ thuộc a1); khi a1 sai, đáp án sai HQ_ ở a2 ghi là hệ quả, máy chỉ gắn lỗ hổng ở a1. · Lỗi dấu ngoặc (CHI_DOI_DAU_DAU, KHONG_DOI_DAU) thuộc mảnh D3 dù ý gắn H4: lo_hong ghi rõ. · Kết quả là biểu thức chứa x: máy tính cầm tay không rút gọn được, nên mọi ý đều đo được dù dùng máy.

Kiểm tra: Máy chấm thật (/tmp/t8-bai/check.mjs, toan8/web/src/poly8.js gradeAlg): a1: gradeAlg(thu-gon) đúng + 0 chấp nhận ok; 3 đáp án sai ra đúng mã; a2: gradeAlg(thu-gon) đúng + 0 chấp nhận ok; 2 đáp án sai ra đúng mã; b1: gradeAlg(thu-gon) đúng + 0 chấp nhận ok; 2 đáp án sai ra đúng mã; b2: gradeAlg(thu-gon) đúng + 0 chấp nhận ok; 4 đáp án sai ra đúng mã.

### TL1-02 · Rút gọn biểu thức · H1.rut-gon, H4.rut-gon (ghep, 3.5 phút)

Nguồn: [Đề cuối HK1 Toán 8, THCS Phan Chu Trinh (Ba Đình)](https://thcs.toanmath.com/2024/12/de-hoc-ki-1-toan-8-nam-2024-2025-truong-thcs-phan-chu-trinh-ha-noi.html) TL1.2; [Đề cuối HK1 Toán 8, THCS Tân Triều](https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ky-1-toan-8-nam-2025-2026-truong-thcs-tan-trieu-ha-noi.html) TL1b

Đề trên máy: a) Rút gọn biểu thức: (x + y)² − (x − y)(x + y) + (5x³y² − 10x³y³) : (5x²y²). b) Thu gọn biểu thức: B = (x + 2)(x² − 2x + 4) − (x³ − 2x).

| ý | hỏi | kiểu | mảnh · dạng | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|---|
| a1 | Thu gọn (x + y)² − (x − y)(x + y). | alg | H1 · H1.rut-gon | `2xy + 2y^2` (thu-gon) | `2xy` CHI_DOI_DAU_DAU; `2y^2` BP_THIEU_2AB; `2x^2 + 2xy` HIEU_HAI_BP_SAI_DAU |
| a2 | Tính (5x³y² − 10x³y³) : (5x²y²). | alg | D5 · D5.chia-da-thuc | `x - 2xy` (thu-gon) | `x - 10x^3y^3` CHI_CHIA_HANG_TU_DAU; `x - 2y` CHIA_SAI_PHAN_BIEN; `x + 2xy` SAI_DAU_HANG_TU_2 |
| a3 | Rút gọn biểu thức a). | alg | H1 · H1.rut-gon | `x + 2y^2` (thu-gon) | `x` HQ_CHI_DOI_DAU_DAU; `x - 2xy + 2y^2` HQ_BP_THIEU_2AB; `4xy + 2y^2 + x` CONG_THAY_TRU |
| b1 | Khai triển rồi thu gọn (x + 2)(x² − 2x + 4). | alg | H4 · H4.nhan-biet | `x^3 + 8` (thu-gon) | `x^3 + 6x^2 + 12x + 8` NHAM_LAP_PHUONG_TONG; `x^3 - 8` NHAM_HIEU_HAI_LAP_PHUONG; `x^3 + 6` LAP_PHUONG_THANH_NHAN_3 |
| b2 | Thu gọn biểu thức B. | alg | H4 · H4.rut-gon | `2x + 8` (thu-gon) | `8 - 2x` CHI_DOI_DAU_DAU; `2x^3 - 2x + 8` KHONG_DOI_DAU; `6x^2 + 14x + 8` HQ_NHAM_LAP_PHUONG_TONG |

Đổi gì: Ghép hai câu thật: ý a là Câu I.2 Phan Chu Trinh (Ba Đình) 2024-2025 (bình phương, hiệu hai bình phương, chia đa thức cho đơn thức, hai biến x, y); ý b là Câu 1b Tân Triều 2025-2026 (tổng hai lập phương). Giữ nguyên biểu thức. Ý a tách ba bước: hai hằng đẳng thức, phép chia, kết quả.

Trên giấy: Phan Chu Trinh (Ba Đình) I.2 0,75 điểm: 'Khai triển cho 0,5, rút gọn cho 0,25'. Tân Triều không có hướng dẫn chấm.

Kiểu hỏng: Ghép hai đề (như B2-02 lớp 6): ý a và ý b đo hai mảnh khác nhau (H1/D5 và H4). · Ý a2 đo D5 nằm trong bài rút gọn vì đề gốc ghép phép chia; không gắn lỗi chia cho H1. · Kết quả là biểu thức chứa x: máy tính cầm tay không rút gọn được, nên mọi ý đều đo được dù dùng máy.

Kiểm tra: Máy chấm thật (/tmp/t8-bai/check.mjs, toan8/web/src/poly8.js gradeAlg): a1: gradeAlg(thu-gon) đúng + 0 chấp nhận ok; 3 đáp án sai ra đúng mã; a2: gradeAlg(thu-gon) đúng + 0 chấp nhận ok; 3 đáp án sai ra đúng mã; a3: gradeAlg(thu-gon) đúng + 0 chấp nhận ok; 3 đáp án sai ra đúng mã; b1: gradeAlg(thu-gon) đúng + 0 chấp nhận ok; 3 đáp án sai ra đúng mã; b2: gradeAlg(thu-gon) đúng + 0 chấp nhận ok; 3 đáp án sai ra đúng mã.

### TL1-03 · Rút gọn biểu thức · H1.rut-gon, H4.rut-gon (phat-trien, 3 phút)

Nguồn: [Đề cuối HK1 Toán 8, THCS Giảng Võ 2 (Ba Đình)](https://thcs.toanmath.com/2024/12/de-hoc-ky-1-toan-8-nam-2024-2025-truong-thcs-giang-vo-2-ha-noi.html) TL1.1, TN2

Đề trên máy: Rút gọn biểu thức: a) A = (x − 2)² − x(x − 6); b) (x − 5)(x² + 5x + 25) − x(x² + 7).

| ý | hỏi | kiểu | mảnh · dạng | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|---|
| a1 | Khai triển (x − 2)². | alg | H1 · H1.khai-trien | `x^2 - 4x + 4` (thu-gon) | `x^2 - 4` BP_THANH_HIEU_HAI_BP; `x^2 + 4x + 4` SAI_DAU_2AB; `x^2 - 2x + 4` THIEU_HE_SO_2 |
| a2 | Rút gọn biểu thức A. | alg | H1 · H1.rut-gon | `2x + 4` (thu-gon) | `-10x + 4` NHAN_SAI_DAU; `6x - 4` HQ_BP_THANH_HIEU; `-2x + 4` TRU_SAI_KHI_THU_GON |
| b1 | Khai triển rồi thu gọn (x − 5)(x² + 5x + 25). | alg | H4 · H4.nhan-biet | `x^3 - 125` (thu-gon) | `x^3 + 125` NHAM_TONG_HAI_LAP_PHUONG; `x^3 - 15x^2 + 75x - 125` NHAM_LAP_PHUONG_HIEU; `x^3 - 15` LAP_PHUONG_THANH_NHAN_3 |
| b2 | Rút gọn biểu thức b). | alg | H4 · H4.rut-gon | `-7x - 125` (thu-gon) | `7x - 125` CHI_DOI_DAU_DAU; `-132` NHAN_THIEU_BIEN; `2x^3 + 7x - 125` KHONG_DOI_DAU |

Đổi gì: Cùng một đề (Giảng Võ 2, Ba Đình, 2024-2025): ý a là Bài I.1 (giữ nguyên). Ý b lấy biểu thức của Câu 2 trắc nghiệm, đề gốc hỏi 'giá trị tại x = 5' (máy CALC bấm ra ngay, chọn A/B/C/D), đổi thành 'rút gọn' để hỏi biểu thức.

Trên giấy: Bài I.1 1,0 điểm (hướng dẫn chấm có, chỉ ghi đáp số). Câu 2 TN 0,25 điểm.

Kiểu hỏng: Ý b đề gốc hỏi giá trị (máy làm hộ): đã đổi thành rút gọn; ghi trong da_doi. · Kết quả là biểu thức chứa x: máy tính cầm tay không rút gọn được, nên mọi ý đều đo được dù dùng máy.

Kiểm tra: Máy chấm thật (/tmp/t8-bai/check.mjs, toan8/web/src/poly8.js gradeAlg): a1: gradeAlg(thu-gon) đúng + 0 chấp nhận ok; 3 đáp án sai ra đúng mã; a2: gradeAlg(thu-gon) đúng + 0 chấp nhận ok; 3 đáp án sai ra đúng mã; b1: gradeAlg(thu-gon) đúng + 0 chấp nhận ok; 3 đáp án sai ra đúng mã; b2: gradeAlg(thu-gon) đúng + 0 chấp nhận ok; 3 đáp án sai ra đúng mã.

### TL2-01 · Phân tích đa thức thành nhân tử, tìm x · P1.ntc-don-thuc, P3.nhom-hdt, P4.hdt (giu-nguyen, 4 phút)

Nguồn: [Đề cuối HK1 Toán 8, THCS Tân Triều](https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ky-1-toan-8-nam-2025-2026-truong-thcs-tan-trieu-ha-noi.html) TL2.1a, TL2.1b, TL2.2b

Đề trên máy: 1) Phân tích đa thức thành nhân tử: a) x²y − 5xy²; b) x² − 6x + 9 − 4y². 2) c) Tìm x, biết: 4x² − (x − 2)² = 0.

| ý | hỏi | kiểu | mảnh · dạng | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|---|
| a | Phân tích đa thức ở ý a) thành nhân tử. | alg | P1 · P1.ntc-don-thuc | `xy(x - 5y)` (nhan-tu, gốc `x^2y - 5xy^2`) | `x(xy - 5y^2)` CHUA_TRIET_DE; `y(x^2 - 5xy)` CHUA_TRIET_DE; `xy(x - 5)` CHIA_SAI_PHAN_BIEN |
| b1 | Để phân tích đa thức ở ý b), cần nhóm các hạng tử như thế nào? | choice | P3 · P3.nhom-hdt | (x² − 6x + 9) − 4y² | `(x² − 6x − 4y²) + 9` NHOM_SAI_TACH_HANG_TU_TU_DO; `(x² + 9 − 4y²) − 6x` NHOM_SAI_GOM_BINH_PHUONG; `(−6x + 9 − 4y²) + x²` NHOM_SAI_TACH_X2 |
| b2 | Phân tích đa thức ở ý b) thành nhân tử. | alg | P3 · P3.nhom-hdt | `(x - 3 - 2y)(x - 3 + 2y)` (nhan-tu, gốc `x^2 - 6x + 9 - 4y^2`) | `(x - 3)^2 - 4y^2` CHUA_PHAN_TICH; `(x - 3 - 4y)(x - 3 + 4y)` CAN_SAI; `(x + 3 - 2y)(x + 3 + 2y)` BP_SAI_DAU |
| c1 | Viết vế trái của phương trình ở ý c) thành tích. | alg | P4 · P4.hdt | `(x + 2)(3x - 2)` (nhan-tu, gốc `4x^2 - (x - 2)^2`) | `(x - 2)(3x - 2)` BO_NGOAC_KHONG_DOI_DAU; `(3x + 2)(5x - 2)` CAN_SAI; `3x^2 + 4x - 4` CHUA_PHAN_TICH |
| c2 | Tìm x. Gõ tất cả các giá trị của x, cách nhau bởi dấu ; | ans | P4 · P4.hdt | −2; 2/3 | `−2` THIEU_NGHIEM; `2; 2/3` HQ_BO_NGOAC; `−2; 3/2` NGHICH_DAO |

Đổi gì: Giữ nguyên ba câu của Câu 2 Tân Triều 2025-2026 (bỏ câu tìm x thu gọn 2.2a). Ý b thêm bước chọn cách nhóm (K3) trước khi gõ kết quả; ý c tách: gõ vế trái dạng tích, rồi gõ tập nghiệm.

Trên giấy: Câu 2 2,5 điểm; trường không công bố hướng dẫn chấm. Trên giấy: mỗi bước phân tích, chia trường hợp, câu 'Vậy x ∈ …'.

Kiểu hỏng: Ý tập nghiệm chỉ đo 'ra đúng kết quả' (máy tính cầm tay giải được phương trình bậc 2–3): ô chung một ô, không hiện số nghiệm (A10); lỗ hổng chính đo ở ý gõ vế trái dạng tích. · H2 (đoán, vòng 2): ý b1 bốn phương án cùng hình thức (một nhóm ba hạng tử trong ngoặc ± một hạng tử còn lại), không còn dấu hiệu 'phương án duy nhất có tam thức'; chỉ nhận ra bình phương một hiệu mới chọn đúng. · Ý b1 hiện trước b2 nên lộ cách nhóm cho b2: chủ ý (sai b1 = không nhận ra nhóm; đúng b1 sai b2 = lỗi hằng đẳng thức).

Kiểm tra: Python: (−2; 2/3) là nghiệm của 4x² − (x − 2)² và chỉ hai nghiệm đó (bậc 2). Máy chấm thật (/tmp/t8-bai/check.mjs, toan8/web/src/poly8.js gradeAlg): a: gradeAlg(nhan-tu) đúng + 0 chấp nhận ok; 3 đáp án sai ra đúng mã; b2: gradeAlg(nhan-tu) đúng + 0 chấp nhận ok; 3 đáp án sai ra đúng mã; c1: gradeAlg(nhan-tu) đúng + 0 chấp nhận ok; 3 đáp án sai ra đúng mã. Kiểm hình thức (/tmp/t8-bai/validate.py; đáp án/chấp nhận/đáp án sai nằm trong phương án, không trùng; thử đoán dài nhất/ngắn nhất/chọn hết): b1: 4 phương án, đoán dài/ngắn nhất trượt.

### TL2-02 · Phân tích đa thức thành nhân tử, tìm x · P1.ntc-don-thuc, P3.nhom-hdt, P4.hdt (giu-nguyen, 4 phút)

Nguồn: [Đề cuối HK1 Toán 8, THCS Nguyễn Trường Tộ](https://thcs.toanmath.com/2025/12/de-hoc-ky-1-toan-8-nam-2025-2026-truong-thcs-nguyen-truong-to-ha-noi.html) TL1a, TL1c, TL2b

Đề trên máy: 1) Phân tích đa thức thành nhân tử: a) 2x³y + 6xy − 2x²; b) 9x² + y² − 6xy − 4z². 2) c) Tìm x, biết: 6(x − 5) + x² − 25 = 0.

| ý | hỏi | kiểu | mảnh · dạng | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|---|
| a | Phân tích đa thức ở ý a) thành nhân tử. | alg | P1 · P1.ntc-don-thuc | `2x(x^2y + 3y - x)` (nhan-tu, gốc `2x^3y + 6xy - 2x^2`) | `x(2x^2y + 6y - 2x)` CHUA_TRIET_DE; `2(x^3y + 3xy - x^2)` CHUA_TRIET_DE; `2x(x^2y + 3y - 1)` CHIA_SAI_HANG_TU |
| b1 | Để phân tích đa thức ở ý b), cần nhóm các hạng tử như thế nào? | choice | P3 · P3.nhom-hdt | (9x² − 6xy + y²) − 4z² | `(9x² − 6xy − 4z²) + y²` NHOM_SAI_TACH_Y2; `(9x² + y² − 4z²) − 6xy` NHOM_SAI_GOM_BINH_PHUONG; `(y² − 6xy − 4z²) + 9x²` NHOM_SAI_TACH_9X2 |
| b2 | Phân tích đa thức ở ý b) thành nhân tử. | alg | P3 · P3.nhom-hdt | `(3x - y - 2z)(3x - y + 2z)` (nhan-tu, gốc `9x^2 + y^2 - 6xy - 4z^2`) | `(3x - y)^2 - 4z^2` CHUA_PHAN_TICH; `(3x - y - 4z)(3x - y + 4z)` CAN_SAI; `(9x - y - 2z)(9x - y + 2z)` CAN_SAI_9X2 |
| c1 | Viết vế trái của phương trình ở ý c) thành tích. | alg | P4 · P4.hdt | `(x - 5)(x + 11)` (nhan-tu, gốc `6(x - 5) + x^2 - 25`) | `(x - 5)(x + 1)` NHAM_HIEU_HAI_BP; `(x - 5)(x + 5)(x + 6)` NHAN_TU_THUA; `x^2 + 6x - 55` CHUA_PHAN_TICH |
| c2 | Tìm x. Gõ tất cả các giá trị của x, cách nhau bởi dấu ; | ans | P4 · P4.hdt | 5; −11 | `5` THIEU_NGHIEM; `5; −1` HQ_NHAM_HIEU_HAI_BP; `−5; 11` DOI_DAU_NGHIEM |

Đổi gì: Giữ nguyên ba câu của Nguyễn Trường Tộ 2025-2026: Bài 1a, 1c (phân tích, có ba biến x, y, z) và Bài 2b (tìm x). Tách như TL2-01.

Trên giấy: Bài 1 2 điểm, Bài 2 1,5 điểm; không có hướng dẫn chấm công bố.

Kiểu hỏng: Ý tập nghiệm chỉ đo 'ra đúng kết quả' (máy tính cầm tay giải được phương trình bậc 2–3): ô chung một ô, không hiện số nghiệm (A10); lỗ hổng chính đo ở ý gõ vế trái dạng tích. · Ý c1 có thể gõ (x − 5)(6 + x + 5): máy chấm khai triển từng nhân tử nên vẫn đúng. · H2 (đoán, vòng 2): ý b1 bốn phương án cùng hình thức (ba hạng tử trong ngoặc ± một hạng tử).

Kiểm tra: Python: 6(x − 5) + x² − 25 = (x − 5)(x + 11) có nghiệm {5; −11}. Máy chấm thật (/tmp/t8-bai/check.mjs, toan8/web/src/poly8.js gradeAlg): a: gradeAlg(nhan-tu) đúng + 0 chấp nhận ok; 3 đáp án sai ra đúng mã; b2: gradeAlg(nhan-tu) đúng + 0 chấp nhận ok; 3 đáp án sai ra đúng mã; c1: gradeAlg(nhan-tu) đúng + 0 chấp nhận ok; 3 đáp án sai ra đúng mã. Kiểm hình thức (/tmp/t8-bai/validate.py; đáp án/chấp nhận/đáp án sai nằm trong phương án, không trùng; thử đoán dài nhất/ngắn nhất/chọn hết): b1: 4 phương án, đoán dài/ngắn nhất trượt.

### TL2-03 · Phân tích đa thức thành nhân tử, tìm x · P1.ntc-don-thuc, P3.nhom-hdt, P4.hdt (phat-trien, 4 phút)

Nguồn: [Đề cuối HK1 Toán 8, THCS & THPT Lương Thế Vinh](https://thcs.toanmath.com/2025/12/de-hoc-ky-1-toan-8-nam-2025-2026-truong-luong-the-vinh-ha-noi.html) TL1a, TL1b, TN3

Đề trên máy: 1) Phân tích các đa thức sau thành nhân tử: a) 10x + 5x²y; b) x² − 4x + 4 − y². 2) c) Tìm x, biết: 2x³ − 18x = 0.

| ý | hỏi | kiểu | mảnh · dạng | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|---|
| a | Phân tích đa thức ở ý a) thành nhân tử. | alg | P1 · P1.ntc-don-thuc | `5x(2 + xy)` (nhan-tu, gốc `10x + 5x^2y`) | `x(10 + 5xy)` CHUA_TRIET_DE; `5(2x + x^2y)` CHUA_TRIET_DE; `5x(2 + y)` CHIA_SAI_PHAN_BIEN |
| b1 | Để phân tích đa thức ở ý b), cần nhóm các hạng tử như thế nào? | choice | P3 · P3.nhom-hdt | (x² − 4x + 4) − y² | `(x² − 4x − y²) + 4` NHOM_SAI_TACH_HANG_TU_TU_DO; `(x² + 4 − y²) − 4x` NHOM_SAI_GOM_BINH_PHUONG; `(−4x + 4 − y²) + x²` NHOM_SAI_TACH_X2 |
| b2 | Phân tích đa thức ở ý b) thành nhân tử. | alg | P3 · P3.nhom-hdt | `(x - 2 - y)(x - 2 + y)` (nhan-tu, gốc `x^2 - 4x + 4 - y^2`) | `(x - 2)^2 - y^2` CHUA_PHAN_TICH; `(x + 2 - y)(x + 2 + y)` BP_SAI_DAU; `(x - 2 - y)(x + 2 + y)` NHOM_SAI_DAU_NGOAC |
| c1 | Viết vế trái của phương trình ở ý c) thành tích. | alg | P4 · P4.hdt | `2x(x - 3)(x + 3)` (nhan-tu, gốc `2x^3 - 18x`) | `2x(x^2 - 9)` CHUA_TRIET_DE; `x(2x^2 - 18)` CHUA_TRIET_DE; `2x(x - 9)(x + 9)` CAN_SAI; `2x(x - 3)^2` HIEU_BP_THANH_BP |
| c2 | Tìm x. Gõ tất cả các giá trị của x, cách nhau bởi dấu ; | ans | P4 · P4.hdt | 0; 3; −3 | `3; −3` CHIA_HAI_VE_CHO_X; `0; 3` THIEU_NGHIEM_AM; `0; 9` CAN_SAI |

Đổi gì: Cùng đề Lương Thế Vinh 2025-2026: Bài 1a, 1b giữ nguyên; ý c lấy Câu 3 trắc nghiệm '2x³ − 18x = 0' (đề gốc chọn tập nghiệm A/B/C/D, máy giải được) đổi thành gõ vế trái dạng tích + gõ tập nghiệm. Bốn phương án gốc A {0; 3}, B {0; 9}, D {3; −3} giữ làm đáp án sai.

Trên giấy: Hướng dẫn chấm Lương Thế Vinh: 1a 0,5 điểm, 'nếu chỉ đặt x hoặc 5 ra ngoài x(10 + 5xy) hoặc 5(x + x²y) trừ 0,25'; 1b mỗi bước 0,25.

Kiểu hỏng: Ý tập nghiệm chỉ đo 'ra đúng kết quả' (máy tính cầm tay giải được phương trình bậc 2–3): ô chung một ô, không hiện số nghiệm (A10); lỗ hổng chính đo ở ý gõ vế trái dạng tích. · Ý c đề gốc là trắc nghiệm (C đúng); trên máy em gõ, nên ba phương án sai gốc thành đáp án sai có mã. · H2 (đoán, vòng 2): ý b1 bốn phương án cùng hình thức (ba hạng tử trong ngoặc ± một hạng tử).

Kiểm tra: Python: 2x³ − 18x có nghiệm {0; 3; −3}; ba phương án sai gốc khác nhau và khác đáp án. Máy chấm thật (/tmp/t8-bai/check.mjs, toan8/web/src/poly8.js gradeAlg): a: gradeAlg(nhan-tu) đúng + 0 chấp nhận ok; 3 đáp án sai ra đúng mã; b2: gradeAlg(nhan-tu) đúng + 0 chấp nhận ok; 3 đáp án sai ra đúng mã; c1: gradeAlg(nhan-tu) đúng + 0 chấp nhận ok; 4 đáp án sai ra đúng mã. Kiểm hình thức (/tmp/t8-bai/validate.py; đáp án/chấp nhận/đáp án sai nằm trong phương án, không trùng; thử đoán dài nhất/ngắn nhất/chọn hết): b1: 4 phương án, đoán dài/ngắn nhất trượt.

### TL3-01 · Dữ liệu và đo đạc thực tế · S2.lap-bang, S3.ti-le-phan-tram, L5.do-khoang-cach (ghep, 4 phút)

Nguồn: [Đề cuối HK1 Toán 8, THCS & THPT Lương Thế Vinh](https://thcs.toanmath.com/2025/12/de-hoc-ky-1-toan-8-nam-2025-2026-truong-luong-the-vinh-ha-noi.html) TL3a, TL3c; [Đề cuối HK1 Toán 8, THCS Tân Triều](https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ky-1-toan-8-nam-2025-2026-truong-thcs-tan-trieu-ha-noi.html) TL4.1

Đề trên máy: 1) Chương trình "Tết sẻ chia" là hoạt động thường niên của một trường nhằm mang cái Tết ấm áp đến với trẻ em vùng cao. Biểu đồ cột kép dưới đây thống kê số lượng Bánh chưng (do học sinh tự gói) và Áo ấm (quyên góp) mà nhà trường đã gửi tặng trong 3 năm gần đây. 2) Để đo khoảng cách giữa hai vị trí A và B của một khúc sông, người ta dựng ba điểm C, D, E thẳng hàng và ba điểm C, B, A thẳng hàng; BD // AE (như hình vẽ). Biết CB = 38 m, CD = 32 m, DE = 78 m.

Hình: C ở góc dưới; C, B, A thẳng hàng (đường dọc), sông nằm giữa B và A (chữ 'sông' bên trái đoạn BA); C, D, E thẳng hàng (đường xiên 25°); BD // AE. Toạ độ đúng tỉ lệ số liệu (CA = 130,625, CE = 110, chia 10). Chỉ ghi CB, CD, DE.

Biểu đồ: Số lượng Bánh chưng và Áo ấm gửi tặng; Bánh chưng: 800, 1000, 1200; Áo ấm: 500, 700, 900

| ý | hỏi | kiểu | mảnh · dạng | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|---|
| a | Lập bảng thống kê số lượng Bánh chưng và Áo ấm qua các năm. Gõ hai ô của năm 2023. | two | S2 · S2.lap-bang | 1000; 700 | `700 · 1000` DAO_HAI_DAY; `1200 · 900` NHAM_NAM |
| b | Tính tỉ lệ phần trăm số lượng Áo ấm so với tổng số phần quà (tính cả Bánh chưng và Áo ấm) trong năm 2024 (làm tròn kết quả đến chữ số thập phân thứ nhất). | ans | S3 · S3.ti-le-phan-tram | 42,9 | `75` SO_VOI_PHAN_KHAC; `57,1` LAY_PHAN_KHAC; `17,6` SO_VOI_TONG_BA_NAM; `42,8` LAM_TRON_SAI |
| c | Từ BD // AE, theo định lí Thalès ta có tỉ lệ thức nào? | choice | L5 · L5.do-khoang-cach | CB/BA = CD/DE | `CB/BA = DE/CD` DAO_TI_SO; `CB/CA = CD/DE` TRON_DOAN; `CB/BA = BD/AE` DUA_DOAN_SONG_SONG |
| d | Tính khoảng cách AB (làm tròn kết quả đến hàng phần mười của mét). | ans | L5 · L5.do-khoang-cach | 92,6 | `130,6` QUEN_TRU; `54,6` TRON_DOAN; `15,6` DAO_TI_SO |

Đổi gì: Ghép hai câu thật: thống kê là Bài 3 Lương Thế Vinh 2025-2026 (biểu đồ cột kép 'Tết sẻ chia', giữ nguyên số liệu); đo khoảng cách là Câu 4.1 Tân Triều 2025-2026 (giữ nguyên số liệu). Ý lập bảng: gõ hai ô của năm 2023 (không gõ cả bảng). Bỏ ý b gốc (tăng 400 chiếc: cả Bánh chưng lẫn Áo ấm đều tăng 400 nên không tách được lỗi đọc nhầm dãy). Thalès: chọn tỉ lệ thức rồi gõ AB.

Trên giấy: Lương Thế Vinh: 3a bảng có đơn vị 0,5; 3c tổng 2100 0,25 + tỉ lệ 42,9% 0,25 (làm tròn đúng yêu cầu). Tân Triều không có hướng dẫn chấm; trên giấy phải nêu BD // AE và tên định lí Thalès, câu 'Vậy …' có đơn vị (Phần 3 đo riêng).

Kiểu hỏng: Ý b máy bấm ra phép chia; đo được việc chọn 'so với cái gì' nhờ số liệu: mỗi cách chọn sai ra một số riêng (kiểm tra trong kiem_tra). Lưu ý: tổng Áo ấm 3 năm cũng là 2100, nên ai chia cho tổng Áo ấm vẫn ra 42,9% (không tách được lỗi này; không ghi làm mã). · Ý d chỉ đo 'ra đúng kết quả' của phép nhân chéo khi đi một mình; đi cùng ý c (chọn tỉ lệ thức) và các đáp án sai QUEN_TRU, TRON_DOAN, DAO_TI_SO ra số riêng. · Ý a là two (hai ô có nhãn của bảng), không phải tập nghiệm: không vi phạm A10. · Ghép hai đề (thống kê + đo khoảng cách) vì không đề nào có cả biểu đồ cột kép và Thalès hai cạnh.

Kiểm tra: Python: 900/2100 = 0,4286 → 42,9; 900/1200 = 75; 1200/2100 = 57,1; 900/5100 = 17,6. AB = 38.78/32 = 92,625; CA = 38.110/32 = 130,625; trộn đoạn: 38.78/32 − 38 = 54,625; đảo tỉ số: 38.32/78 ≈ 15,59; bốn số đôi một khác nhau; làm tròn hàng phần mười (vòng 2): 92,6; 130,6; 54,6; 15,6 vẫn khác nhau. Toạ độ: CB/CA = 3,8/13,062 = 0,2909 = CD/CE = 3,2/11 ⇒ BD // AE. Kiểm hình thức (/tmp/t8-bai/validate.py; đáp án/chấp nhận/đáp án sai nằm trong phương án, không trùng; thử đoán dài nhất/ngắn nhất/chọn hết): c: 4 phương án, đoán dài/ngắn nhất trượt.

### TL3-02 · Dữ liệu và đo đạc thực tế · S2.chon-dang, S3.ti-le-phan-tram, L5.do-khoang-cach (phat-trien, 4 phút)

Nguồn: [Đề cuối HK1 Toán 8, Phòng GD&ĐT huyện Chương Mỹ (đề chung huyện)](https://thcs.toanmath.com/2024/12/de-cuoi-ki-1-toan-8-nam-2024-2025-phong-gddt-chuong-my-ha-noi.html) TL4A.1a, TL4A.1b, TL4A.2

Đề trên máy: 1) Điều tra số lượng học sinh tham gia Câu lạc bộ nghệ thuật và câu lạc bộ thể thao của các lớp khối 8 một trường thu được bảng thống kê sau. Biết số học sinh của lớp 8A là 45 học sinh. 2) Để đo khoảng cách giữa hai vị trí A và B bên bờ hồ, Bác Hòa chọn ba vị trí C, D, E nằm trên bờ sao cho ba điểm C, B, A thẳng hàng, ba điểm C, D, E thẳng hàng và BD // AE (như hình vẽ). Sau đó bác Hòa đo được CD = 20 m, DE = 45 m và CB = 30 m.

Hình: C ở góc dưới; C, B, A thẳng hàng (dọc); C, D, E thẳng hàng (xiên 25°); BD // AE; hồ nằm giữa B và A (chữ 'hồ' bên trái đoạn BA, khớp đề 'bờ hồ'). Toạ độ đúng tỉ lệ (CA = 97,5, CE = 65, chia 10). Chỉ ghi CB, CD, DE.

Bảng: Lớp | 8A | 8B | 8C | 8D — CLB nghệ thuật | 16 | 4 | 8 | 8 ; CLB thể thao | 8 | 12 | 10 | 5

| ý | hỏi | kiểu | mảnh · dạng | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|---|
| a | Dạng biểu đồ nào thích hợp nhất để biểu diễn số lượng học sinh tham gia hai câu lạc bộ của các lớp? | choice | S2 · S2.chon-dang | Biểu đồ cột kép | `Biểu đồ hình quạt tròn` QUAT_TRON_CHO_SO_LUONG; `Biểu đồ đoạn thẳng` DOAN_THANG_KHONG_THOI_GIAN; `Biểu đồ cột` COT_DON_HAI_DAY |
| b | Số học sinh lớp 8A tham gia từng câu lạc bộ nghệ thuật và thể thao chiếm bao nhiêu phần trăm số học sinh của lớp? (Làm tròn đến chữ số thập phân thứ nhất.) | two | S3 · S3.ti-le-phan-tram | 35,6; 17,8 | `66,7 · 33,3` SO_VOI_TONG_HAI_CLB; `44,4 · 22,9` SO_VOI_TONG_CAC_LOP; `35,5 · 17,7` LAM_TRON_SAI; `17,8 · 35,6` DAO_HAI_DAY |
| c | Từ BD // AE, theo định lí Thalès ta có tỉ lệ thức nào? | choice | L5 · L5.do-khoang-cach | CB/BA = CD/DE | `CB/BA = DE/CD` DAO_TI_SO; `CB/CA = CD/DE` TRON_DOAN; `CB/BA = BD/AE` DUA_DOAN_SONG_SONG |
| d | Tính khoảng cách AB (làm tròn kết quả đến hàng phần mười của mét). | ans | L5 · L5.do-khoang-cach | 67,5 | `97,5` QUEN_TRU; `37,5` TRON_DOAN; `13,3` DAO_TI_SO |

Đổi gì: Cùng một đề (Chương Mỹ 2024-2025, Câu 4A dành cho KNTT). Ý 1a gốc 'vẽ biểu đồ thích hợp' không đo được trên máy: đổi thành chọn dạng biểu đồ (phần vẽ làm vào vở). Ý 1b giữ nguyên (hai ô %). Ý 2 giữ số liệu: chọn tỉ lệ thức rồi gõ AB.

Trên giấy: Câu 4A 3,0 điểm; đề chung huyện không công bố hướng dẫn chấm.

Kiểu hỏng: Ý b máy bấm phép chia; đo việc chọn 'so với cái gì': ba cách chọn sai ra ba cặp số riêng. · Ý 1a gốc là vẽ biểu đồ: chỉ đo phần chọn dạng; vẽ không đo trên máy. · Ý d chỉ đo 'ra đúng kết quả' nếu đứng một mình; đi cùng ý c và đáp án sai có mã.

Kiểm tra: Python: 16/45 = 0,3556 → 35,6; 8/45 = 0,1778 → 17,8; 16/24 = 66,7; 8/24 = 33,3; 16/36 = 44,4; 8/35 = 22,9. AB = 30.45/20 = 67,5; CA = 30.65/20 = 97,5; trộn đoạn 67,5 − 30 = 37,5; đảo 30.20/45 ≈ 13,3. Toạ độ CB/CA = 3/9,75 = CD/CE = 2/6,5 ⇒ BD // AE. Kiểm hình thức (/tmp/t8-bai/validate.py; đáp án/chấp nhận/đáp án sai nằm trong phương án, không trùng; thử đoán dài nhất/ngắn nhất/chọn hết): a: 4 phương án, đoán dài/ngắn nhất trượt; c: 4 phương án, đoán dài/ngắn nhất trượt.

### TL3-03 · Dữ liệu và đo đạc thực tế · S3.ti-le-phan-tram, L5.do-chieu-cao (ghep, 3.5 phút)

Nguồn: [Đề thi HK1 Toán 8, Trường Thực Nghiệm KHGD – Đề số 2 (đề HK1 năm nay, thi sớm)](https://thcs.toanmath.com/2026/12/de-hoc-ky-1-toan-8-nam-2026-2027-truong-thuc-nghiem-khgd-ha-noi.html) TL3a, TL3c; [Đề cuối HK1 Toán 8, THCS Phan Chu Trinh (phường Giảng Võ)](https://thcs.toanmath.com/2025/12/de-hoc-ki-1-toan-8-nam-2025-2026-truong-thcs-phan-chu-trinh-ha-noi.html) TL3.1

Đề trên máy: 1) Để chuẩn bị cho Hội khỏe Phù Đổng, lớp trưởng khảo sát các môn thể thao yêu thích của các bạn trong lớp (mỗi bạn chọn một môn) và thu được kết quả trong bảng sau. 2) Để đo chiều cao AB của một tòa nhà, người ta lấy các điểm C, D, E như hình bên. Biết: DE // BC; AE = 1,5 m; EC = 21 m; AD = 3,2 m.

Hình: Tòa nhà AB dựng đứng (A chân, B đỉnh), C trên mặt đất; D trên AB, E trên AC, DE // BC. Vẽ KHÔNG đúng tỉ lệ số liệu (AD : AB thật là 1 : 15, vẽ 1 : 3 để tên D, E không đè lên A). Ghi AD, AE, EC.

Bảng: Môn thể thao | Bóng đá | Cầu lông | Bóng chuyền | Chạy bộ — Số bạn | 20 | 12 | 10 | 8

| ý | hỏi | kiểu | mảnh · dạng | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|---|
| a | Số bạn yêu thích bóng đá chiếm bao nhiêu phần trăm số bạn cả lớp? | ans | S3 · S3.ti-le-phan-tram | 40 | `66,7` SO_VOI_PHAN_CON_LAI; `20` LAY_SO_BAN_LAM_PHAN_TRAM; `25` CHIA_DEU_SO_MON |
| b | Từ DE // BC, theo định lí Thalès ta có tỉ lệ thức nào? | choice | L5 · L5.do-chieu-cao | AD/AB = AE/AC | `AD/AB = AE/EC` TRON_DOAN; `AB/AD = AE/AC` DAO_TI_SO; `AD/AE = AC/AB` NHAN_CHEO_SAI |
| c | Tính chiều cao AB của tòa nhà. | ans | L5 · L5.do-chieu-cao | 48 | `44,8` QUEN_CONG; `0,21` DAO_TI_SO; `10,5` NHAN_CHEO_SAI |

Đổi gì: Ghép hai câu thật: thống kê là Bài III Thực Nghiệm 2026-2027 (giữ bảng và câu c; bỏ a 'vẽ biểu đồ cột' và b 'nhận xét' vì không đo được trên máy); đo chiều cao là Bài III.1 Phan Chu Trinh (Giảng Võ) 2025-2026, giữ số liệu. Đổi hình: tỉ lệ thật AD : AB = 1 : 15 làm D, E dính vào A (chữ đè), nên vẽ theo tỉ lệ 1 : 3, vẫn giữ DE // BC (ghi trong mo_ta).

Trên giấy: Phan Chu Trinh (Giảng Võ) III.1: 'Xét tam giác ABC có DE // BC ⇒ AD/AB = AE/AC ⇒ … ⇒ AB = 48' 0,25 + 0,25; 'Vậy chiều cao của tòa nhà là 48 m' (câu kết luận). Ý III.2 của đề tính BD = 48 − 3,2 = 44,8 m: đúng con số của lỗi 'quên cộng'.

Kiểu hỏng: Đáp án sai 44,8 ứng với hai lỗi (quên cộng, trộn đoạn): mã QUEN_CONG ghi cả hai; ý b tách được (ai chọn AD/AB = AE/EC là trộn đoạn). · Ý a máy bấm phép chia; số liệu để mỗi cách chọn sai ra số riêng (66,7; 20; 25). Đề gốc không nói 'mỗi bạn chọn một môn': thêm vào để tổng 50 là cả lớp (đúng ý đề). · Đáp án sai 0,21 và 10,5 là số làm tròn: máy cần nhận khoảng (0,21–0,213; 10,5–10,55) khi dò mã.

Kiểm tra: Python: 20/50 = 40%; 20/30 = 66,7; AB = 3,2.22,5/1,5 = 48; 3,2.21/1,5 = 44,8; 3,2.1,5/22,5 = 0,213; 1,5.22,5/3,2 = 10,55: bốn số khác nhau. Hình: AD/AB = 2,133/6,4 = 1/3 = AE/AC ⇒ DE // BC. Kiểm hình thức (/tmp/t8-bai/validate.py; đáp án/chấp nhận/đáp án sai nằm trong phương án, không trùng; thử đoán dài nhất/ngắn nhất/chọn hết): b: 4 phương án, đoán dài/ngắn nhất trượt.

### TL4-01 · Hình học · T5.chung-minh-hcn, T4.chung-minh-hbh (phat-trien, 5 phút)

Nguồn: [Đề cuối HK1 Toán 8, THCS Lý Sơn (phường Việt Hưng)](https://thcs.toanmath.com/2026/01/de-cuoi-ki-1-toan-8-nam-2025-2026-truong-thcs-ly-son-ha-noi.html) TL4a, TL4b

Đề trên máy: Cho tam giác ABC vuông tại A (AB < AC), đường cao AH. Từ H kẻ HM ⊥ AB (M ∈ AB); HN ⊥ AC (N ∈ AC). a) Chứng minh tứ giác AMHN là hình chữ nhật. b) Gọi I là trung điểm của HC, K là điểm đối xứng của A qua I. Chứng minh tứ giác AHKC là hình bình hành, từ đó suy ra AC // HK.

Hình: BC nằm ngang, A phía trên (AB < AC), H chân đường cao; M trên AB, N trên AC; I trung điểm HC; K đối xứng A qua I (phía dưới BC). Vẽ AK, HK, KC. Hình chỉ đánh dấu góc vuông đề cho; không đánh dấu điều cần chứng minh (HINH.md).

| ý | hỏi | kiểu | mảnh · dạng | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|---|
| a1 | Để chứng minh tứ giác AMHN là hình chữ nhật, dùng mục nào trong Hộp đồ nghề? | choice | T5 · T5.chung-minh-hcn | Dấu hiệu nhận biết hình chữ nhật | `Tính chất hình chữ nhật` TINH_CHAT_THAY_DAU_HIEU; `Tổng các góc của một tứ giác bằng 360°` TINH_GOC_THU_TU; `Hình vuông (tính chất, dấu hiệu)` NHAM_HINH |
| a2 | Chọn dấu hiệu dùng để chứng minh tứ giác AMHN là hình chữ nhật. | choice | T5 · T5.chung-minh-hcn | Tứ giác có ba góc vuông (cũng nhận: Hình bình hành có một góc vuông) | `Tứ giác có hai đường chéo bằng nhau` CHEO_BANG_LA_HCN; `Hình bình hành có hai đường chéo bằng nhau` DUNG_KET_LUAN |
| a3 | Những góc nào của tứ giác AMHN là góc vuông có thể viết ngay từ đề bài (chưa cần chứng minh)? | multi | T8 · T8.tb-thieu-ly-do | ∠MAN; ∠AMH; ∠ANH | `∠MAN · ∠AMH · ∠MHN · ∠ANH` NHIN_HINH_THAY; `∠AMH · ∠ANH` QUEN_GOC_DE_CHO |
| b1 | Để chứng minh tứ giác AHKC là hình bình hành, dùng mục nào trong Hộp đồ nghề? | choice | T4 · T4.chung-minh-hbh | Dấu hiệu nhận biết hình bình hành | `Tính chất hình bình hành` TINH_CHAT_THAY_DAU_HIEU; `Hai đường thẳng song song (so le trong, đồng vị; cùng vuông góc hoặc cùng song song với đường thẳng thứ ba)` CHI_CHUNG_MINH_SONG_SONG; `Hai tam giác bằng nhau (c.c.c, c.g.c, g.c.g, tam giác vuông)` DUONG_VONG |
| b2 | Chọn dấu hiệu dùng để chứng minh tứ giác AHKC là hình bình hành. | choice | T4 · T4.chung-minh-hbh | Tứ giác có hai đường chéo cắt nhau tại trung điểm của mỗi đường | `Tứ giác có các cạnh đối song song` DUNG_KET_LUAN; `Tứ giác có một cặp cạnh đối song song, cặp kia bằng nhau` BAY_HINH_THANG_CAN; `Tứ giác có một cặp cạnh đối song song và bằng nhau` CHUA_CO_DU_KIEN |
| b3 | Hai đường chéo của tứ giác AHKC là | choice | T4 · T4.chung-minh-hbh | AK và HC | `AC và HK` CANH_LA_CHEO; `AH và KC` CANH_LA_CHEO_2; `AI và HI` NUA_DUONG_CHEO |
| b4 | Trong lời giải có dòng "AC // HK". Điều này lấy từ đâu? | choice | T4 · T4.chung-minh-hbh | Đã chứng minh ở trên | `Nhìn hình thấy` NHIN_HINH; `Đề cho` KET_LUAN_LA_GIA_THIET; `Hai đường thẳng song song (so le trong, đồng vị)` CAN_CU_KHONG_CO |
| b5 | Sắp xếp các dòng để được lời giải ý b) (dòng nào dùng điều gì thì điều đó phải có ở dòng phía trên). | order | T8 · T8.tb-thieu-ly-do | p1 → p2 → p3 → p4 → p5 | `p1 · p2 · p4 · p3 · p5` KET_LUAN_TRUOC_LI_DO; `p1 · p2 · p5 · p3 · p4` DUNG_KET_LUAN_TRUOC |

Ý b5 chấm theo phụ thuộc: nhận mọi thứ tự hợp lệ (2 thứ tự).
Dòng ý b5: p1) I là trung điểm của HC (giả thiết) · p2) I là trung điểm của AK (K là điểm đối xứng của A qua I) · p3) Tứ giác AHKC có hai đường chéo AK và HC cắt nhau tại I, I là trung điểm của mỗi đường [sau p1, p2] · p4) Tứ giác AHKC là hình bình hành [sau p3] · p5) AC // HK (tính chất hình bình hành) [sau p4]

Đổi gì: Lý Sơn 2025-2026 Bài 4 (đúng khuôn ΔABC vuông tại A, đường cao AH, HM ⊥ AB, HN ⊥ AC). Ý a giữ nguyên. Ý b gốc 'Chứng minh AC // HK': viết rõ bước trung gian 'tứ giác AHKC là hình bình hành' (cách giải của hướng dẫn) rồi suy ra AC // HK. Bỏ ý c (T8, ý khó). Chuỗi ý: Hộp đồ nghề → dấu hiệu → góc lấy từ đề (bẫy nhìn hình) → Hộp đồ nghề → dấu hiệu → tên hai đường chéo (chọn) → 'Lấy từ đâu' → sắp xếp dòng.

Trên giấy: Đề 3 điểm cho cả bài; trường không công bố hướng dẫn chấm. Theo các hướng dẫn chấm cùng khuôn (Giảng Võ 2, Thanh Trì, Giang Biên): mỗi góc vuông phải ghi lí do trong ngoặc, 0,25/dòng.

Kiểu hỏng: Đề Lý Sơn ghi 'không rõ' bộ sách (có phân thức, hình chóp); phần hình đúng khuôn KNTT. Nếu chị muốn chỉ dùng đề KNTT thì thay bằng Ngọc Lâm Bài 4 (cùng khuôn, cũng không rõ bộ sách) hoặc bỏ. · H2 (đoán): a1, b1 có 17 phương án cố định; đáp án là 'Dấu hiệu nhận biết …', bẫy 'Tính chất …' đứng ngay cạnh. Em chỉ đoán theo chữ 'chứng minh là' → 'dấu hiệu' thì vẫn trúng: đây chính là điều cần đo (phân biệt dấu hiệu và tính chất). · H2 (đoán): a2 đáp án là phương án ngắn nhất, b2 là phương án dài nhất của danh sách cố định (giống mọi bài, không sửa được từng bài); các bài khác có dấu hiệu hbh khác nên đoán 'dài nhất' trượt ở TL4-02, TL4-03. · a2 chấp nhận hai phương án (ba góc vuông; hình bình hành có một góc vuông): cả hai dẫn tới lời giải đúng. · b4 (vòng 2): danh sách 'Lấy từ đâu' đã gộp, AC // HK chỉ khớp một mục 'Đã chứng minh ở trên' (tính chất của hình bình hành vừa chứng minh).

Kiểm tra: Kiểm hình thức (/tmp/t8-bai/validate.py; đáp án/chấp nhận/đáp án sai nằm trong phương án, không trùng; thử đoán dài nhất/ngắn nhất/chọn hết): a1: 17 phương án (danh sách cố định, giống mọi bài), đoán dài/ngắn nhất trượt; a2: 4 phương án (danh sách cố định, giống mọi bài), đoán ngắn nhất trúng; a3: chọn hết trượt (đúng); b1: 17 phương án (danh sách cố định, giống mọi bài), đoán dài/ngắn nhất trượt; b2: 6 phương án (danh sách cố định, giống mọi bài), đoán dài nhất trúng; b3: 4 phương án, đoán dài/ngắn nhất trượt; b4: 10 phương án (danh sách cố định, giống mọi bài), đoán dài/ngắn nhất trượt; b5: thứ tự đáp án thoả phụ thuộc, các thứ tự sai đều vi phạm. Toạ độ kiểm bằng /tmp/t8-bai/geo.py: góc A (D) vuông, AB < AC (DE > DF), M, N là chân đường vuông góc; tứ giác ở ý b có đúng cặp cạnh song song/bằng nhau theo dấu hiệu; khoảng cách nhỏ nhất giữa hai điểm có tên ≥ 1,08 đơn vị (hình rộng 5–6 đơn vị).

### TL4-02 · Hình học · T5.chung-minh-hcn, T4.chung-minh-hbh (phat-trien, 5 phút)

Nguồn: [Đề giữa HK1 Toán 8, THCS Giảng Võ 2 (phường Giảng Võ) – Mã 001](https://thcs.toanmath.com/2026/10/de-giua-hoc-ky-1-toan-8-nam-2026-2027-truong-thcs-giang-vo-2-ha-noi.html) TL4.1, TL4.2

Đề trên máy: Cho ΔABC vuông tại A, đường cao AH. Kẻ HM vuông góc với AB (M thuộc AB) và HN vuông góc với AC (N thuộc AC). a) Chứng minh tứ giác AMHN là hình chữ nhật, từ đó suy ra AH = MN. b) Qua điểm C kẻ đường thẳng d vuông góc với BC, đường thẳng d cắt đường thẳng MH tại điểm E. Chứng minh tứ giác ACEH là hình bình hành.

Hình: BC nằm ngang, A phía trên, H chân đường cao; M trên AB, N trên AC; đường thẳng MH kéo dài qua H xuống cắt d (dọc qua C) tại E phía dưới BC. Vẽ các cạnh của tứ giác ACEH (AC, CE, EH, HA); nhãn d cạnh đường thẳng qua C. Hình chỉ đánh dấu góc vuông đề cho; không đánh dấu điều cần chứng minh (HINH.md).

| ý | hỏi | kiểu | mảnh · dạng | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|---|
| a1 | Để chứng minh tứ giác AMHN là hình chữ nhật, dùng mục nào trong Hộp đồ nghề? | choice | T5 · T5.chung-minh-hcn | Dấu hiệu nhận biết hình chữ nhật | `Tính chất hình chữ nhật` TINH_CHAT_THAY_DAU_HIEU; `Tổng các góc của một tứ giác bằng 360°` TINH_GOC_THU_TU; `Hình vuông (tính chất, dấu hiệu)` NHAM_HINH |
| a2 | Chọn dấu hiệu dùng để chứng minh tứ giác AMHN là hình chữ nhật. | choice | T5 · T5.chung-minh-hcn | Tứ giác có ba góc vuông (cũng nhận: Hình bình hành có một góc vuông) | `Tứ giác có hai đường chéo bằng nhau` CHEO_BANG_LA_HCN; `Hình bình hành có hai đường chéo bằng nhau` DUNG_KET_LUAN |
| a3 | Sắp xếp các dòng để được lời giải ý a) (dòng nào dùng điều gì thì điều đó phải có ở dòng phía trên). | order | T8 · T8.tb-thieu-ly-do | q1 → q2 → q3 → q4 → q5 | `q1 · q2 · q5 · q3 · q4` DUNG_KET_LUAN_TRUOC; `q1 · q2 · q4 · q3 · q5` THIEU_GOC_TRUOC_KET_LUAN |
| b1 | Để chứng minh tứ giác ACEH là hình bình hành, dùng mục nào trong Hộp đồ nghề? | choice | T4 · T4.chung-minh-hbh | Dấu hiệu nhận biết hình bình hành | `Tính chất hình bình hành` TINH_CHAT_THAY_DAU_HIEU; `Hai đường thẳng song song (so le trong, đồng vị; cùng vuông góc hoặc cùng song song với đường thẳng thứ ba)` CHI_CHUNG_MINH_SONG_SONG; `Hai tam giác bằng nhau (c.c.c, c.g.c, g.c.g, tam giác vuông)` DUONG_VONG |
| b2 | Chọn dấu hiệu dùng để chứng minh tứ giác ACEH là hình bình hành. | choice | T4 · T4.chung-minh-hbh | Tứ giác có các cạnh đối song song | `Tứ giác có hai đường chéo cắt nhau tại trung điểm của mỗi đường` CHUA_CO_DU_KIEN; `Tứ giác có một cặp cạnh đối song song, cặp kia bằng nhau` BAY_HINH_THANG_CAN; `Tứ giác có các cạnh đối bằng nhau` CHUA_CO_DU_KIEN_2 |
| b3 | AC // HE vì cả hai đường thẳng cùng vuông góc với đường thẳng nào? | choice | T4 · T4.chung-minh-hbh | AB | `BC` NHAM_DUONG_VUONG_GOC; `HN` NHAM_DUONG_VUONG_GOC_2; `AH` NHAM_DUONG |
| b4 | Trong lời giải có dòng "CE ⊥ BC". Điều này lấy từ đâu? | choice | T8 · T8.tb-thieu-ly-do | Đề cho | `Nhìn hình thấy` NHIN_HINH; `Đã chứng minh ở trên` DUNG_HINH_CAU_A; `Hai đường thẳng song song (so le trong, đồng vị)` CAN_CU_KHONG_CO |
| b5 | Sắp xếp các dòng để được lời giải ý b) (dòng nào dùng điều gì thì điều đó phải có ở dòng phía trên). | order | T8 · T8.tb-thieu-ly-do | r1 → r2 → r3 → r4 → r5 → r6 → r7 | `r1 · r2 · r3 · r7 · r4 · r5 · r6` KET_LUAN_KHI_MOI_MOT_CAP |

Ý a3 chấm theo phụ thuộc: nhận mọi thứ tự hợp lệ (6 thứ tự).
Dòng ý a3: q1) ∠AMH = 90° (HM ⊥ AB) · q2) ∠ANH = 90° (HN ⊥ AC) · q3) ∠MAN = 90° (ΔABC vuông tại A) · q4) Tứ giác AMHN là hình chữ nhật (tứ giác có ba góc vuông) [sau q1, q2, q3] · q5) AH = MN (hai đường chéo của hình chữ nhật) [sau q4]

Ý b5 chấm theo phụ thuộc: nhận mọi thứ tự hợp lệ (80 thứ tự).
Dòng ý b5: r1) AC ⊥ AB (ΔABC vuông tại A) · r2) HE ⊥ AB (HM ⊥ AB, E thuộc đường thẳng MH) · r3) AC // HE (cùng vuông góc với AB) [sau r1, r2] · r4) AH ⊥ BC (AH là đường cao) · r5) CE ⊥ BC (d ⊥ BC, E ∈ d) · r6) AH // CE (cùng vuông góc với BC) [sau r4, r5] · r7) Tứ giác ACEH là hình bình hành (các cạnh đối song song) [sau r3, r6]

Đổi gì: Giảng Võ 2 giữa HK1 2026-2027 Bài IV (đúng khuôn, KNTT, có hướng dẫn chấm). Ý 1 gốc 'Chứng minh AH = MN' chia hai: chứng minh AMHN là hình chữ nhật (như hướng dẫn chấm) rồi AH = MN (ý a3 sắp xếp dòng). Ý 2 giữ nguyên: ACEH là hình bình hành theo dấu hiệu các cạnh đối song song (cùng vuông góc với đường thứ ba). Bỏ ý 3.

Trên giấy: Hướng dẫn chấm IV.1: hình 0,25; 'HM ⊥ AB ⇒ ∠AMH = 90°; HN ⊥ AC ⇒ ∠ANH = 90°' 0,25; 'ΔABC vuông tại A ⇒ ∠BAC = 90°' 0,25; 'AMHN có ba góc vuông nên là hình chữ nhật' 0,5; '⇒ AH = MN' 0,25. IV.2: 1,0 điểm.

Kiểu hỏng: Giữa kì (GK1 2026-2027), không phải cuối kì: khuôn và dấu hiệu giống hệt đề cuối kì; dùng vì có hướng dẫn chấm từng dòng và cho dấu hiệu 'các cạnh đối song song' (khác TL4-01, TL4-03). · Danh sách 'Lấy từ đâu' cố định không có mục 'Cùng vuông góc với một đường thẳng thứ ba' (lí do của AC // HE): nên hỏi riêng ở b3 (chọn đường thứ ba), còn 'Lấy từ đâu' hỏi CE ⊥ BC. Chị xem có thêm mục này vào danh sách không. · b4 (vòng 2): sau khi gộp danh sách, CE ⊥ BC chỉ khớp một mục 'Đề cho'.

Kiểm tra: Kiểm hình thức (/tmp/t8-bai/validate.py; đáp án/chấp nhận/đáp án sai nằm trong phương án, không trùng; thử đoán dài nhất/ngắn nhất/chọn hết): a1: 17 phương án (danh sách cố định, giống mọi bài), đoán dài/ngắn nhất trượt; a2: 4 phương án (danh sách cố định, giống mọi bài), đoán ngắn nhất trúng; a3: thứ tự đáp án thoả phụ thuộc, các thứ tự sai đều vi phạm; b1: 17 phương án (danh sách cố định, giống mọi bài), đoán dài/ngắn nhất trượt; b2: 6 phương án (danh sách cố định, giống mọi bài), đoán dài/ngắn nhất trượt; b3: 4 phương án, đoán dài/ngắn nhất trượt; b4: 10 phương án (danh sách cố định, giống mọi bài), đoán ngắn nhất trúng; b5: thứ tự đáp án thoả phụ thuộc, các thứ tự sai đều vi phạm. Toạ độ kiểm bằng /tmp/t8-bai/geo.py: góc A (D) vuông, AB < AC (DE > DF), M, N là chân đường vuông góc; tứ giác ở ý b có đúng cặp cạnh song song/bằng nhau theo dấu hiệu; khoảng cách nhỏ nhất giữa hai điểm có tên ≥ 1,08 đơn vị (hình rộng 5–6 đơn vị).

### TL4-03 · Hình học · T5.chung-minh-hcn, T4.chung-minh-hbh (phat-trien, 5 phút)

Nguồn: [Đề cuối HK1 Toán 8, Phòng GD&ĐT huyện Thanh Trì (đề chung huyện)](https://thcs.toanmath.com/2024/12/de-cuoi-hoc-ki-1-toan-8-nam-2024-2025-phong-gddt-thanh-tri-ha-noi.html) TL4.1a, TL4.1b

Đề trên máy: Cho tam giác DEF vuông tại D có DE > DF, M là điểm bất kì trên cạnh EF (M khác E, khác F). Kẻ MN vuông góc với DE, kẻ MK vuông góc với DF (N thuộc DE, K thuộc DF). Trên tia đối của tia NM lấy điểm H sao cho NH = NM. a) Chứng minh tứ giác DKMN là hình chữ nhật. b) Chứng minh tứ giác DKNH là hình bình hành.

Hình: D góc dưới trái, DE nằm ngang (dài hơn), DF dọc; M trên EF; N trên DE, K trên DF; H dưới DE, đối xứng M qua N. Vẽ KN, DH (cạnh tứ giác DKNH). Hình chỉ đánh dấu góc vuông đề cho; không đánh dấu điều cần chứng minh (HINH.md).

| ý | hỏi | kiểu | mảnh · dạng | đáp án | đáp án sai → lỗ hổng |
|---|---|---|---|---|---|
| a1 | Để chứng minh tứ giác DKMN là hình chữ nhật, dùng mục nào trong Hộp đồ nghề? | choice | T5 · T5.chung-minh-hcn | Dấu hiệu nhận biết hình chữ nhật | `Tính chất hình chữ nhật` TINH_CHAT_THAY_DAU_HIEU; `Tổng các góc của một tứ giác bằng 360°` TINH_GOC_THU_TU; `Hình vuông (tính chất, dấu hiệu)` NHAM_HINH |
| a2 | Chọn dấu hiệu dùng để chứng minh tứ giác DKMN là hình chữ nhật. | choice | T5 · T5.chung-minh-hcn | Tứ giác có ba góc vuông (cũng nhận: Hình bình hành có một góc vuông) | `Tứ giác có hai đường chéo bằng nhau` CHEO_BANG_LA_HCN; `Hình bình hành có hai đường chéo bằng nhau` DUNG_KET_LUAN |
| a3 | Những góc nào của tứ giác DKMN là góc vuông có thể viết ngay từ đề bài (chưa cần chứng minh)? | multi | T8 · T8.tb-thieu-ly-do | ∠KDN; ∠DKM; ∠MND | `∠KDN · ∠DKM · ∠KMN · ∠MND` NHIN_HINH_THAY; `∠DKM · ∠MND` QUEN_GOC_DE_CHO |
| b1 | Để chứng minh tứ giác DKNH là hình bình hành, dùng mục nào trong Hộp đồ nghề? | choice | T4 · T4.chung-minh-hbh | Dấu hiệu nhận biết hình bình hành | `Tính chất hình bình hành` TINH_CHAT_THAY_DAU_HIEU; `Hai đường thẳng song song (so le trong, đồng vị; cùng vuông góc hoặc cùng song song với đường thẳng thứ ba)` CHI_CHUNG_MINH_SONG_SONG; `Hai tam giác bằng nhau (c.c.c, c.g.c, g.c.g, tam giác vuông)` DUONG_VONG |
| b2 | Chọn dấu hiệu dùng để chứng minh tứ giác DKNH là hình bình hành. | choice | T4 · T4.chung-minh-hbh | Tứ giác có một cặp cạnh đối song song và bằng nhau | `Tứ giác có một cặp cạnh đối song song, cặp kia bằng nhau` BAY_HINH_THANG_CAN; `Tứ giác có các cạnh đối bằng nhau` CHUA_CO_DU_KIEN; `Tứ giác có hai đường chéo cắt nhau tại trung điểm của mỗi đường` CHUA_CO_DU_KIEN_2 |
| b3 | Cặp cạnh đối song song và bằng nhau dùng trong bài là | choice | T4 · T4.chung-minh-hbh | DK và NH | `KN và DH` CHON_CAP_KHONG_CO_DU_KIEN; `DN và KH` CHEO_LA_CANH; `DK và MN` KHONG_PHAI_CANH |
| b4 | Trong lời giải có dòng "DK = MN". Điều này lấy từ đâu? | choice | T4 · T4.chung-minh-hbh | Đã chứng minh ở trên | `Nhìn hình thấy` NHIN_HINH; `Đề cho` NHAM_GIA_THIET; `Đường trung bình` CAN_CU_KHONG_CO |
| b5 | Sắp xếp các dòng để được lời giải ý b) (dòng nào dùng điều gì thì điều đó phải có ở dòng phía trên). | order | T8 · T8.tb-thieu-ly-do | t1 → t2 → t3 → t4 → t5 → t6 | `t3 · t4 · t1 · t2 · t5 · t6` DUNG_TRUOC_KHI_CO |

Ý b5 chấm theo phụ thuộc: nhận mọi thứ tự hợp lệ (7 thứ tự).
Dòng ý b5: t1) Tứ giác DKMN là hình chữ nhật (câu a) · t2) DK = MN và DK // MN (tính chất hình chữ nhật) [sau t1] · t3) NH = NM (giả thiết) · t4) DK = NH (cùng bằng MN) [sau t2, t3] · t5) DK // NH (H thuộc đường thẳng MN) [sau t2] · t6) Tứ giác DKNH là hình bình hành (một cặp cạnh đối song song và bằng nhau) [sau t4, t5]

Đổi gì: Thanh Trì 2024-2025 Bài 4.1 (đề chung huyện, KNTT, có hướng dẫn chấm). Cùng khuôn tam giác vuông + hai đường vuông góc xuống hai cạnh góc vuông, nhưng M là điểm bất kì trên cạnh huyền (không phải chân đường cao) và tên điểm khác (DEF): giữ nguyên tên của đề. Ý a, b gốc hỏi 'là hình gì? Vì sao?': đổi thành 'Chứng minh … là hình chữ nhật / hình bình hành' (nếu để hỏi nhận dạng thì chuỗi ý dấu hiệu bên dưới lộ đáp án). Bỏ ý c.

Trên giấy: Hướng dẫn chấm 4.1a: hình 0,25; ba góc vuông mỗi góc có lí do + kết luận, 4 × 0,25. Ý b không ghi chi tiết.

Kiểu hỏng: b4 (vòng 2): sau khi gộp danh sách, DK = MN chỉ khớp một mục 'Đã chứng minh ở trên' (tính chất hình chữ nhật câu a). · Đổi 'là hình gì' thành 'chứng minh là …': mất phần nhận dạng của đề gốc (để tự luyện). · H2 (đoán): b3 'DK và MN' gần chữ đáp án nhất; là bẫy có chủ ý (lẫn hai tứ giác).

Kiểm tra: Kiểm hình thức (/tmp/t8-bai/validate.py; đáp án/chấp nhận/đáp án sai nằm trong phương án, không trùng; thử đoán dài nhất/ngắn nhất/chọn hết): a1: 17 phương án (danh sách cố định, giống mọi bài), đoán dài/ngắn nhất trượt; a2: 4 phương án (danh sách cố định, giống mọi bài), đoán ngắn nhất trúng; a3: chọn hết trượt (đúng); b1: 17 phương án (danh sách cố định, giống mọi bài), đoán dài/ngắn nhất trượt; b2: 6 phương án (danh sách cố định, giống mọi bài), đoán dài/ngắn nhất trượt; b3: 4 phương án, đoán dài/ngắn nhất trượt; b4: 10 phương án (danh sách cố định, giống mọi bài), đoán dài/ngắn nhất trượt; b5: thứ tự đáp án thoả phụ thuộc, các thứ tự sai đều vi phạm. Toạ độ kiểm bằng /tmp/t8-bai/geo.py: góc A (D) vuông, AB < AC (DE > DF), M, N là chân đường vuông góc; tứ giác ở ý b có đúng cặp cạnh song song/bằng nhau theo dấu hiệu; khoảng cách nhỏ nhất giữa hai điểm có tên ≥ 1,08 đơn vị (hình rộng 5–6 đơn vị).
