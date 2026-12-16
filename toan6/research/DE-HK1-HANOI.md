# Đề cuối HK1 Toán 6 ở Hà Nội: đếm dạng bài và dự đoán đề 2026–2027 · 16/12/2026

Dữ liệu máy đọc nằm ở `de.json`, cùng thư mục. File có 37 đề và 746 câu/ý. Mỗi câu có nguyên văn, dạng bài, mã mảnh theo `manh.json`, điểm và mô tả hình.
Tất cả đề lấy từ thcs.toanmath.com. Các bản PDF ở đó là đề gốc của trường, nhiều bản kèm hướng dẫn chấm.

## 0. Độ tin cậy của bằng chứng

- **Lớp 6 Hà Nội không có đề chung toàn thành phố.** Công văn 6950/SGDĐT-GDTrH-GDTH (04/12/2026) chỉ áp dụng cho lớp 5, 9 và 12. Các lớp còn lại thì văn bản ghi: "không thuộc phạm vi kiểm tra chung, nhà trường tổ chức kiểm tra, đánh giá theo quy định hiện hành". Vì vậy mỗi trường tự ra đề.
- **Đơn vị nào ra đề chung lớp 6:**
  - 2024–2025: **Phòng GD&ĐT huyện Chương Mỹ** và **Phòng GD&ĐT Quốc Oai** (đề chung của huyện).
  - 2025–2026: cấp quận/huyện đã bỏ từ 01/7/2025. Có hai đề chung: **Phòng Văn hóa – Xã hội xã Đông Anh** và **Cụm chuyên môn số 14**. Cụm 14 ra 3 bản đề theo 3 bộ sách; chưa rõ cụm gồm những trường nào.
  - Còn lại đều do trường tự ra.
- **Đã đọc nguyên văn 37 đề.**

  | Loại đề | Năm học | Số đề | Ghi chú |
  |---|---|---|---|
  | Cuối HK1 | 2025–2026 | 15 | Cùng chương trình GDPT 2018 với năm nay |
  | Cuối HK1 | 2024–2025 | 9 | Cùng chương trình |
  | Giữa HK1 | 2026–2027 | 13 | Chỉ phủ Chương I–II và hình. Dùng để thấy **hình thức trắc nghiệm** năm nay, không dùng để đếm dạng cuối kì |

  - 26/37 đề đọc từ PDF có chữ. 11 đề là ảnh scan, đã chép từ ảnh trang đề gốc (`nguon_doc = "anh-de-goc"`).
  - Công thức trong mọi đề đã đối chiếu với ảnh, vì pdftotext làm mất ký hiệu MathType.
  - **Không đề nào phải dựng lại từ lời giải** (không có đề "dung-lai").
- **Hướng dẫn chấm thật của trường có ở 24/37 đề.**
  - 8 đề giữa kì 2026–2027 chỉ kèm "lời giải tham khảo do AI & toanmath thực hiện". Các đề này **không có biểu điểm**, nên điểm từng ý để `null`.
  - Một số hướng dẫn chấm có lỗi, đã ghi trong `ghi_chu` của từng đề:
    - Hát Môn: Câu 14 ghi −35, đúng là −50.
    - Quốc Oai: các dòng điểm chỉ cộng được 9,25.
    - Đông Anh: hướng dẫn chấm giải số 2a5b, trong khi đề hỏi 3a4b.
- **Thiên lệch mẫu:**
  - 10/24 đề cuối HK1 là của Long Biên cũ (Ái Mộ, Ngọc Thụy, Phúc Đồng ×2, Giang Biên, Lý Sơn, Ngô Gia Tự, Ngọc Lâm ×2, Nguyễn Bỉnh Khiêm).
  - Không có đề của các trường "top" như Giảng Võ, Lương Thế Vinh, Archimedes, Ngôi Sao ở kì cuối HK1. Mẫu chỉ có đề giữa kì của Giảng Võ, Giảng Võ 2 và Lương Thế Vinh.
- **Không tìm thấy:**
  - đề khảo sát tháng 11–12/2026 của Toán 6 Hà Nội;
  - ma trận chung của Sở hay của phường/xã cho lớp 6.

  Ma trận và đặc tả chỉ có ở cấp trường (Hát Môn, Giang Biên, Phúc Đồng, Ái Mộ, Đỗ Ngọc Du, Trịnh Thế Xương, Tiên Dương).
- **Đề cương 2026–2027 đã xem** (Thành Công, Giảng Võ 2, Tân Khai, Archimedes Đông Anh; bản Ngôi Sao Hoàng Mai là ảnh nên chưa đọc). Hai việc rút ra:
  - (a) **Phạm vi lệch nhau.** Thành Công và Archimedes ôn đủ Chương I–V. Giảng Võ 2 và Tân Khai chỉ ôn từ ƯC/ƯCLN trở đi: số nguyên, chu vi/diện tích, đối xứng.
  - (b) **Giảng Võ 2 và Thành Công ôn theo 3 dạng trắc nghiệm** (nhiều lựa chọn + Đúng/Sai + điền đáp số). Đây là dấu hiệu đề cuối kì năm nay của các trường này có Đ/S và trả lời ngắn.
- **Đề HK1 2026–2027 chưa thi.** Năm trước các trường thi từ 18/12 đến 02/01. Nên đếm lại sau khoảng 05/01/2027.

## 1. Đề cuối HK1 hỏi gì (đếm trên 24 đề cuối HK1 2024–2026)

### 1.1 Hình thức

| Hình thức | 2025–2026 (15 đề) | 2024–2025 (9 đề) | Giữa HK1 2026–2027 (13 đề) |
|---|---|---|---|
| **2 điểm TN / 8 điểm TL** | **12** | 7 | 7 |
| 3 TN / 7 TL | 0 | 1 (Chương Mỹ, 12 câu) | 4 (Tây Hồ, Hoài Đức, Trịnh Thế Xương, Lê Quý Đôn) |
| 5 TN / 5 TL | 1 (Hát Môn) | 0 | 0 |
| 100% tự luận | 2 (Ngọc Thụy, Đông Anh) | 1 (Phan Đình Giót) | 2 (Thiên Lộc, Tiên Dương) |
| Có Đúng/Sai hoặc trả lời ngắn | 5 (Ngô Sĩ Liên, Hát Môn, Lý Sơn, Ngọc Lâm, Cụm 14) | 0 | 3 (Tây Hồ, Hoài Đức, Trịnh Thế Xương) |

- **Kiểm giả thuyết "nhiều đề theo CV 7991: 3 TN + 7 TL": không đúng với Hà Nội.**
  - Đề cuối HK1: chỉ 1/24 đề là 3/7. Mẫu phổ biến là **2/8 với 8 câu nhiều lựa chọn × 0,25**.
  - Giữa kì 2026–2027: 4/13 đề là 3/7, tức là có tăng.
  - Mình chưa đọc nguyên văn CV 7991. Đề mẫu "theo CV 7991" trên toanmath không phải đề Hà Nội; nó dùng 3 điểm nhiều lựa chọn + 2 Đ/S + 2 trả lời ngắn + 3 tự luận.
- **Đúng/Sai và trả lời ngắn đang tăng:** 0/9 đề năm 2024–2025, 5/15 đề năm 2025–2026. Dạng Đ/S có hai kiểu:
  - câu chùm 4 ý (Cụm 14). Cách chấm: đúng 1 ý 0,1; 2 ý 0,2; 3 ý 0,3; 4 ý 0,5;
  - 4 khẳng định rời, mỗi khẳng định 0,25 (Lý Sơn, Tây Hồ).
- Mọi đề đều làm 90 phút, thang 10. Nhiều đề ghi "không sử dụng máy tính cầm tay".

### 1.2 Phần trắc nghiệm: 21 đề có trắc nghiệm, 176 câu

**Thứ tự quen thuộc** (mẫu 8 câu): câu 1–5 là Số, câu 6–8 là Hình. Đúng ở 14/15 đề có 8 câu.

| Mảnh (mã `manh.json`) | Số câu | Số đề có | Ví dụ nguyên văn |
|---|---|---|---|
| Số nguyên: tập Z, số đối, so sánh, sắp xếp, liệt kê trong khoảng (Z1, Z2) | 41 | **20/21** | "Sắp xếp các số 3; −12; 9; 0; −45; −6; 17 theo thứ tự giảm dần" (Ngô Sĩ Liên 25) |
| Trục/tâm đối xứng (D1, D2): chữ cái, hình, số trục của lục giác đều | 25 | **19/21** | "Số trục đối xứng của hình lục giác đều là A. 2. B. 3. C. 4. D. 6." (Ban Mai) |
| Chu vi/diện tích theo công thức (H4) | 19 | 15/21 | "Diện tích của hình vuông có chu vi bằng 40 cm là: ……" (Ngô Sĩ Liên 25) |
| Số nguyên thực tế (Z9): chỉ nhiệt độ và độ cao/tàu ngầm | 14 | 13/21 | "Tàu ngầm ở độ sâu 1200 m, nghĩa là tàu ngầm đang ở độ cao: A. −1200 m …" (Ái Mộ) |
| Phép tính số nguyên, bỏ ngoặc, tổng các x nguyên trong khoảng (Z3–Z6) | 13 | 11/21 | "Tổng các số nguyên x thoả mãn −5 < x < 4 là" (Ban Mai) |
| Nhận biết hình, tính chất cạnh/đường chéo (H1, H2) | 13 | 8/21 | "Hình bình hành có hai đường chéo bằng nhau" (Ngô Gia Tự, chọn câu sai) |
| Số nguyên tố, phân tích thừa số (C3, C4) | 12 | 11/21 | "Tập hợp các ước nguyên tố của 12 là" |
| Dấu hiệu chia hết, chia hết của tổng (C1, C2) | 11 | 11/21 | "Để số 30* chia hết cho cả 2; 3 và 9 thì * bằng" |
| ƯC, ƯCLN, BC, BCNN thuần (C5, C6) | 9 | 8/21 | "Cho a = 2⁴·3; b = 2·3·7. Khi đó BCNN(a, b) bằng" (lặp ở 3 đề) |
| Luỹ thừa, thứ tự phép tính (N3, N4) | 7 | 7/21 | "Kết quả của phép tính 2025⁰ + 1²⁰²⁵ là" |
| Tập hợp, số La Mã (N1) | 5 | 4/21 | "Số La Mã XXI biểu diễn số tự nhiên" |
| Ước của số nguyên (Z8) | 3 | 3/21 | "Tập hợp các ước của 7 là A. {1; 7} …" |

### 1.3 Phần tự luận: thứ tự bài gần như cố định

Ở 20/24 đề, thứ tự là: **Bài 1 tính → Bài 2 tìm x → Bài 3 ƯCLN/BCNN thực tế → Bài 4 hình thực tế → Bài 5 nâng cao 0,5**.

| Vị trí | Dạng | Tần suất (24 đề) | Điểm thường gặp | Chi tiết |
|---|---|---|---|---|
| **Bài 1** | Thực hiện phép tính (tính hợp lí nếu có thể), 2–4 ý | **24/24** | 2,0 (1,5–2,0) | Ý cụ thể bên dưới |
| **Bài 2** | Tìm x, 2–4 ý (Hát Môn không có) | **23/24** | 2,0 (1,5–2,0) | Ý cụ thể bên dưới |
| **Bài 3** | Bài toán thực tế ƯCLN hoặc BCNN | **24/24** (ƯCLN 11, BCNN 13) | 1,5 (1,0–3,0) | Ý cụ thể bên dưới |
| Bài 3 (ý phụ) | Số nguyên thực tế | 8/24 | 0,5–1,0 | Nhiệt độ lên xuống theo giờ (Quốc Oai, Cụm 14, Ngọc Lâm 24, Nguyễn Bỉnh Khiêm); tàu ngầm/Fansipan (Phúc Đồng 2 năm); thuỷ ngân (Lô-mô-nô-xốp) |
| **Bài 4** | Hình thực tế: mảnh vườn, sân, khu đất | **23/24** | 2,0 (1,5–2,5) | Ý cụ thể bên dưới |
| Bài 4 (ý phụ) | Vẽ hoặc chỉ trục/tâm đối xứng | 5/24 | 0,5–1,0 | Hát Môn, Ngọc Thụy, Phan Đình Giót, Ngô Sĩ Liên 24, Ban Mai |
| Bài 4 (ý phụ) | Vẽ hình bằng dụng cụ | 2/24 | | Lý Sơn: "Vẽ hình bình hành ABCD biết BC = 3 cm, AB = 5 cm"; Ngô Sĩ Liên 24: vẽ hình chữ nhật 6 cm × 3 cm |
| **Bài 5** | Nâng cao 0,5 điểm | **24/24** | 0,5 | Phân nhóm bên dưới |

**Bài 1 (thực hiện phép tính):**
- cộng trừ số nguyên, nhóm số đối (24/24), ví dụ "(−141) + (−62) + (−38) + 141";
- tính nhanh a·b + a·c (19/24, khoảng một nửa có số âm), ví dụ "(−25).64 + 36.(−25)";
- luỹ thừa + ngoặc nhiều tầng (19/24; 16 đề có [ ] hoặc { }), ví dụ "{62.5 − [13 + (10 − 7)³]} : 9 + 2025⁰";
- có a⁰ hoặc 1ⁿ (9/24).

**Bài 2 (tìm x):**
- x nguyên (18/24): "15 − (2 − x) = −7", "3 + 9(x − 4) = 12";
- x tự nhiên có luỹ thừa (13/24): ẩn ở mũ (6) "3ˣ⁺¹ − 2025⁰ = 2⁴ : 2"; (…)³ (6) "(3x − 1)³ − 21 = 104";
- **tích bằng 0** (8/24): "(x − 3)(2x − 8) = 0", có cả bẫy "(x² + 9)(x − 2) = 0";
- **x ∈ ƯC/BC kèm điều kiện** (9/24): dạng "48 ⋮ x, 36 ⋮ x và x lớn nhất" (5) và dạng "x ⋮ 12, x ⋮ 18, x ⋮ 30 và 500 < x < 700" (4).

**Bài 3 (ƯCLN/BCNN thực tế):**
- ƯCLN: chia vở/bút/quà thành nhiều phần nhất, rồi hỏi mỗi phần có bao nhiêu (11).
- BCNN: **luôn kèm khoảng** "từ 300 đến 400" (13/13). Ngữ cảnh: xếp hàng, xếp xe, đội đồng diễn, sách, trứng. 4 đề có dạng "thừa/thiếu" (Phúc Đồng 24 nằm ở Bài 5).
- Một bài lặp nguyên văn ở 2 đơn vị: "Cô Hoa muốn chia 160 quyển vở, 96 chiếc bút chì và 192 chiếc bút bi…" (Chương Mỹ 24, Hát Môn 25).

**Bài 4 (hình thực tế):**
- Hình chữ nhật bao ngoài, bên trong có phần hình thang cân (10 đề), hình bình hành (5), hình thoi (4), hoặc lối đi.
- Chuỗi ý: a) chu vi hoặc diện tích → b) diện tích phần trồng → c) **tiền** (16/24) hoặc **số cây/sản lượng** (13/24).
- Rào xung quanh/trừ cửa (12/24), lát gạch đổi cm² sang m² (3/24).

**Bài 5 (nâng cao 0,5):**

| Nhóm | Số đề | Ví dụ |
|---|---|---|
| Hai số nguyên tố cùng nhau / phân số tối giản / rút gọn được | 6 | "Chứng tỏ rằng với n là số tự nhiên thì 7n + 10 và 5n + 7 là hai số nguyên tố cùng nhau" |
| Tổng luỹ thừa chia hết | 4 | "A = 2 + 2² + … + 2²⁰²⁵. Chứng minh rằng A chia hết cho 7" |
| n nguyên để chia hết, là ước | 4 | "Tìm số nguyên x sao cho 2x − 1 là ước của 4x + 3" |
| Chia có dư / ƯC, BC nâng cao | 4 | "khi chia 566 cho a thì dư 34…" |
| Phương trình nghiệm nguyên xy | 2 | "2xy − 4x + y = 14" |
| Số nguyên tố p | 2 | "Cho p là số nguyên tố lớn hơn 3…" |
| Bài tư duy hình/đếm | 3 | Gạch trên hai đường chéo; thảm Sierpinski; diện tích theo % |

### 1.4 Dạng hiếm hoặc chưa thấy trong 24 đề cuối HK1

| Dạng | Thấy ở đâu |
|---|---|
| Số nguyên thực tế dạng **lãi/lỗ, nợ/có, trước công nguyên** | **0 đề**; chỉ có nhiệt độ và độ cao. Đề cương Tân Khai 2026–2027 đã có thẻ tín dụng ghi nợ, lợi nhuận âm, tủ đông, cá chuồn. Đề cương Giảng Võ 2 có lợi nhuận −5 triệu/tháng. **Cần theo dõi** |
| BCNN dạng **chu kì gặp lại nhau** (đèn nháy, xe buýt) | 0 đề cuối kì; có trong đề cương Giảng Võ 2 (đèn cây thông Noel, Câu Đ/S) và Archimedes (3 đèn tín hiệu) |
| **Hoàn thiện hình đối xứng trên lưới ô vuông**, gấp cắt giấy (D3) | 0 đề; có trong đề cương Giảng Võ 2 (Câu 24) |
| Vẽ tam giác đều, lục giác đều bằng thước compa | 0 đề cuối kì; giữa kì có vẽ hình vuông (Tiên Dương) và vẽ hình (Chu Văn An) |
| Tập hợp con, số phần tử; số La Mã ở tự luận | 0 |
| Thống kê | 0 ở bản KNTT; chỉ có trong bản Chân trời sáng tạo của Cụm 14 |
| Phép chia số nguyên có dư; luỹ thừa số âm | Không thấy ở vị trí riêng |
| Bài tiền thuần số tự nhiên (mua hàng, trả lại) ở cuối kì | Hiếm (Phúc Diễn 24). Ở **giữa kì 2026–2027 rất nhiều (8/13, đứng ở Bài 3)**. Cuối kì thì Bài 3 nhường chỗ cho ƯCLN/BCNN |

## 2. Cấu trúc đề cuối HK1 2026–2027 dự đoán (trường tự ra, 90 phút, 10 điểm)

| Phần | Dự đoán | Độ tin cậy |
|---|---|---|
| **Tỉ lệ** | 2 TN / 8 TL ở đa số trường; 3/7 ở một số trường; vài trường 100% tự luận | **Cao** cho "2/8 là phổ biến" (19/24 đề cũ). **Trung bình** cho tỉ lệ 3/7, vì đang tăng (4/13 đề giữa kì năm nay) |
| **TN dạng mới** | Khoảng 1/3 số trường có Đúng/Sai và/hoặc trả lời ngắn, nhất là các trường đã ôn theo 3 dạng (Giảng Võ 2, Thành Công) | Trung bình |
| TN câu 1–5 (Số) | ≥ 1 câu số nguyên (đối, so sánh, sắp xếp, liệt kê trong khoảng); 1 câu nhiệt độ/độ cao; 1–2 câu số nguyên tố/chia hết/ƯCLN–BCNN; có thể 1 câu luỹ thừa a⁰ | Cao |
| TN câu 6–8 (Hình) | 1–2 câu trục/tâm đối xứng (chữ cái, lục giác đều); 1 câu chu vi/diện tích (hình vuông biết chu vi; hình thoi biết đường chéo); có thể 1 câu tính chất hình | Cao |
| **Bài 1 (1,5–2,0)** | 3–4 ý: cộng trừ số nguyên nhóm hợp lí; a·b + a·c có số âm; biểu thức luỹ thừa + ngoặc [ ] { } có 2026⁰ | **Cao** |
| **Bài 2 (1,5–2,0)** | 3–4 ý: x nguyên có ngoặc, chuyển vế; tích bằng 0; luỹ thừa (ẩn ở mũ hoặc (…)³); có thể 1 ý x ∈ ƯC/BC kèm điều kiện | **Cao** (ý tích bằng 0: trung bình, 8/24) |
| **Bài 3 (1,5)** | Bài lời văn ƯCLN (chia quà nhiều nhất + mỗi phần bao nhiêu) **hoặc** BCNN (số học sinh trong khoảng a–b). Đôi khi kèm 1 ý nhiệt độ/độ cao | **Cao** (24/24). ƯCLN hay BCNN thì khoảng 50/50 |
| **Bài 4 (2,0–2,5)** | Mảnh vườn hình chữ nhật chứa phần hình thang cân/bình hành/thoi. Chuỗi: chu vi/diện tích → diện tích phần trồng → tiền hoặc số cây. Có thể thêm ý trục/tâm đối xứng hoặc vẽ hình | **Cao** (23/24). Ý đối xứng ở tự luận: thấp (5/24) |
| **Bài 5 (0,5)** | Nguyên tố cùng nhau/phân số tối giản; tổng luỹ thừa chia hết; n để chia hết; hoặc một bài tư duy | Cao cho "có 0,5 nâng cao"; thấp cho việc đoán đúng nhóm |
| Phạm vi | Chương I–V KNTT, nặng phần sau giữa kì (ƯCLN, BCNN, số nguyên, chu vi, diện tích, đối xứng). Phân số, đoạn thẳng, thống kê không thi | Cao |

**Gợi ý cho bài chẩn đoán:** dồn câu vào 6 mảnh xuất hiện gần như 100%: Z3–Z6, Z7, C7, H5, Z1/Z2, D1/D2. Phần trình bày lời giải (T1) nên tập trung vào Bài 3 và Bài 4, vì biểu điểm chia nhỏ theo từng dòng ở đúng hai bài này (mục 3).

## 3. Các dòng biểu điểm cho điểm hoặc trừ điểm phần trình bày

Trích nguyên văn từ hướng dẫn chấm thật (24 đề có hướng dẫn chấm). Toàn bộ nằm ở `de.json` → `bieu_diem_trinh_bay`.

**Bài ƯCLN/BCNN thực tế (chấm theo từng dòng, mỗi dòng 0,25):**
- Gọi ẩn **kèm đơn vị và điều kiện**:
  - "Gọi số học sinh của khối 6 là x (học sinh, x ∈ N, 280 ≤ x ≤ 350) — 0,25" (Ái Mộ)
  - "Gọi số học sinh khối 6 trường đó là x (học sinh, x ∈ N* ; 500 ≤ x ≤ 700 ) — 0,25" (Đỗ Ngọc Du)
  - "Gọi số phần quà nhiều nhất là x ( x ∈ N*) 0,25" (Tiên Dương)
- Lập luận ra quan hệ chia hết:
  - "Vì nếu gói mỗi phần quà thành 10 quyển, 18 quyển, 20 quyển thì vừa đủ số vở nên x ⋮ 10, x ⋮ 18, x ⋮ 20 — 0,25" (Giang Biên)
  - "mà x lớn nhất nên x = ƯCLN(160, 96, 192) 0,25" (Chương Mỹ)
- Phân tích thừa số nguyên tố, rồi ra BCNN/ƯCLN: mỗi bước 0,25. Liệt kê "BC(12,18,30) = B(180) = {0;180;360;540;720;.....} — 0,25" (Đỗ Ngọc Du).
- Đối chiếu khoảng: "Mà 500 ≤ x ≤ 700 nên x = 540 — 0,25"; "x = 24 (t/m)" (Ngô Gia Tự).
- **Câu kết luận có điểm riêng:** "Vậy khối 6 có 300 học sinh. — 0,25" (Ái Mộ); "Vậy có thể chia nhiều nhất thành 6 nhóm hát múa. — 0,25" (Ngô Sĩ Liên).
- Ý "mỗi phần có bao nhiêu": "Khi đó, mỗi nhóm có số học sinh khối 6 là: 24 : 6 = 4 (học sinh). — 0,25" (Ngô Sĩ Liên).

**Tìm x:**
- **Dòng "Vậy x = …" được 0,25:** "x = 24 − 30 … x = −6 0,25; Vậy x = −6 0,25" (Chương Mỹ); "Vậy x = 126 — 0,25" (Giang Biên). Thiên Lộc, Phú Diễn, Giảng Võ 2 và Tiên Dương cũng gắn 0,25 cuối mỗi ý với câu kết luận.
- Tích bằng 0 chấm theo trường hợp: "Trường hợp 1: x² + 9 = 0; x² = −9; Không có giá trị x thỏa mãn 0,25; Trường hợp 2: x − 2 = 0; x = 2 0,25" (Phan Đình Giót).

**Hình thực tế:**
- Mỗi phép tính có câu dẫn + đơn vị: "Chu vi sân vườn là (18 + 4).2 = 44 (m) — 0,5; Diện tích sân vườn là 18.4 = 72 (m²) — 0,5" (Ngô Sĩ Liên).
- **Trừ điểm thiếu đơn vị:**
  - "**thiếu đơn vị từ 2 lần trở lên trong cả bài thì trừ 0,25**" (Giảng Võ 2)
  - "**Bài 5: thiếu hoặc sai đơn vị ở kết quả cuối thì trừ 0,25 điểm cho toàn bài (trừ một lần)**" (Thiên Lộc)
- Chấm từng bước: "(Ghi đúng công thức nhưng tính sai được 0,25 điểm)" (Giảng Võ 2); "Diện tích một viên gạch là: 50 . 50 = 2500 (cm²) = 0,25 m² … — 0,25" (Ái Mộ, Phú Diễn).
- Câu dẫn có điểm riêng: "Diện tích mảnh vườn hình chữ nhật là: 0,25 — 20 · 12 = 240 (m²) 0,5" (Trịnh Thế Xương).
- Vẽ hình có điểm: "Hình vẽ đúng (kí hiệu 4 cạnh bằng nhau và bằng 5cm, 4 góc vuông) 0,5" (Chu Văn An); "Vẽ đúng hình vuông có cạnh bằng [4] cm. 0,25 — Ghi đúng các đỉnh M; N; P; Q theo thứ tự quanh hình. 0,25" (Tiên Dương).

**Bài tiền, bài nâng cao:**
- "Làm gộp 1 phép tính vẫn cho 1,0. Viết biểu thức gộp đúng nhưng tính sai kết quả: được 0,5 điểm" (Giảng Võ 2).
- Bài "ít nhất": "Nên Nam cần ít nhất 4 + 1 = 5 (tuần)… 0,25" (Giảng Võ 2); "Cần thuê ít nhất: 3 + 1 = 4 (xe ô tô). (0,25đ)" (Tây Hồ).
- Nâng cao: "Gọi d là ƯC(7n + 10, 5n + 7) (đk d ∈ N*) … 0,25"; "Thử lại: 34 chia hết cho 17. Vậy n = 7. 0,25" (Tiên Dương).

**Dòng chung:**
- "Học sinh làm cách khác đúng vẫn cho điểm tối đa" (gần như mọi hướng dẫn chấm).
- "Điểm toàn bài làm tròn đến 0,5" (Chương Mỹ); "làm tròn đến chữ số thập phân thứ nhất" (Cụm 14); "để lẻ đến 0,25" (Giảng Võ 2).
- Trắc nghiệm: 0,25/câu. Riêng Đỗ Ngọc Du 0,5/câu; Đ/S chùm của Cụm 14 chấm 0,1/0,2/0,3/0,5.

**Tóm lại, 4 lỗi trình bày bị trừ thật:**
1. Gọi ẩn thiếu đơn vị hoặc điều kiện.
2. Thiếu câu kết luận "Vậy …".
3. Không đối chiếu điều kiện hoặc khoảng.
4. Thiếu đơn vị ở kết quả (Giảng Võ 2, Thiên Lộc trừ 0,25).

Cả 4 khớp với mảnh T1 trong `manh.json`.

## 4. Bảng mã nhóm dùng để đếm (`nhom` trong de.json)

`manh_goi_y` trong de.json dùng mã của `manh.json`. Riêng `nhom` là mã thô dùng để đếm ở mục 1:

| nhom | Nghĩa | Mảnh tương ứng |
|---|---|---|
| N1 | Tập hợp, số La Mã | N1 |
| N2 | Phép tính số tự nhiên, luỹ thừa, thứ tự | N2/N3/N4 |
| N3 | Chia hết, dấu hiệu | C1/C2 |
| N4 | Số nguyên tố, phân tích | C3/C4 |
| N5 | ƯC, ƯCLN, BC, BCNN thuần | C5/C6 |
| Z1 | Số nguyên: khái niệm, so sánh | Z1/Z2 |
| Z2 | Phép tính số nguyên | Z3–Z6 |
| Z3 | Bội, ước trong Z | Z8 |
| Z4 | Số nguyên thực tế | Z9 |
| X1 | Tìm x trong N | N5 |
| X2 | Tìm x trong Z | Z7 |
| X3 | x ∈ ƯC/BC | C5/C6 |
| R1, R2 | ƯCLN/BCNN thực tế | C7 |
| R3 | Bài tiền | N2 |
| G1 | Nhận biết hình, vẽ | H1/H2/H3 |
| G2 | Chu vi/diện tích theo công thức | H4 |
| G3 | Chu vi/diện tích thực tế | H5 |
| G4 | Đối xứng | D1/D2 |
| K1 | Nâng cao (gắn mảnh gần nhất) | |
| KH | Ngoài phạm vi (`manh_goi_y = null`) | |

## 5. Danh sách nguồn

| Loại | Đề | Địa bàn | TN/TL | Biểu điểm | Cách đọc | Tin cậy |
|---|---|---|---|---|---|---|
| HK1 2025-26 | [Cụm chuyên môn số 14 (bản KNTT)](https://thcs.toanmath.com/2025/12/de-hoc-ky-1-toan-6-nam-2025-2026-cum-chuyen-mon-so-14-ha-noi.html) | không rõ | 2/8 | có | pdf-chu | cao |
| HK1 2025-26 | [Xã Đông Anh (Phòng VH-XH)](https://thcs.toanmath.com/2025/12/de-hoc-ki-1-toan-6-nam-2025-2026-xa-dong-anh-ha-noi.html) | xã Đông Anh | 0/10 | có | pdf-chu | cao |
| HK1 2025-26 | [THCS Giang Biên](https://thcs.toanmath.com/2026/01/de-cuoi-ki-1-toan-6-nam-2025-2026-truong-thcs-giang-bien-ha-noi.html) | p. Việt Hưng | 2/8 | có | pdf-chu | cao |
| HK1 2025-26 | [THCS Hát Môn](https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ki-1-toan-6-nam-2025-2026-truong-thcs-hat-mon-ha-noi.html) | xã Hát Môn | 5/5 | có | pdf-chu | cao |
| HK1 2025-26 | [THCS Lê Ngọc Hân](https://thcs.toanmath.com/2026/01/de-hoc-ky-1-toan-6-nam-2025-2026-truong-thcs-le-ngoc-han-ha-noi.html) | Hai Bà Trưng cũ | 2/8 | có | pdf-chu | cao |
| HK1 2025-26 | [THCS Lý Sơn](https://thcs.toanmath.com/2026/01/de-cuoi-ki-1-toan-6-nam-2025-2026-truong-thcs-ly-son-ha-noi.html) | p. Việt Hưng | 2/8 | không | pdf-chu | trung bình |
| HK1 2025-26 | [THCS Nguyễn Bỉnh Khiêm](https://thcs.toanmath.com/2026/01/de-hoc-ky-1-toan-6-nam-2025-2026-truong-thcs-nguyen-binh-khiem-ha-noi.html) | p. Phúc Lợi | 2/8 | không | ảnh đề gốc | trung bình |
| HK1 2025-26 | [THCS Ngô Gia Tự](https://thcs.toanmath.com/2026/01/de-cuoi-ki-1-toan-6-nam-2025-2026-truong-thcs-ngo-gia-tu-ha-noi.html) | p. Việt Hưng | 2/8 | có | pdf-chu | cao |
| HK1 2025-26 | [THCS Ngô Sĩ Liên](https://thcs.toanmath.com/2025/12/de-cuoi-hoc-ki-1-toan-6-nam-2025-2026-truong-thcs-ngo-si-lien-ha-noi.html) | p. Cửa Nam | 2/8 | có | pdf-chu | cao |
| HK1 2025-26 | [THCS Ngọc Lâm](https://thcs.toanmath.com/2026/01/de-hoc-ki-1-toan-6-nam-2025-2026-truong-thcs-ngoc-lam-ha-noi.html) | p. Bồ Đề | 2/8 | không | pdf-chu | trung bình |
| HK1 2025-26 | [THCS Ngọc Thụy](https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ki-1-toan-6-nam-2025-2026-truong-thcs-ngoc-thuy-ha-noi.html) | p. Bồ Đề | 0/10 | không | pdf-chu | trung bình |
| HK1 2025-26 | [THCS Phúc Đồng](https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ki-1-toan-6-nam-2025-2026-truong-thcs-phuc-dong-ha-noi.html) | p. Phúc Lợi | 2/8 | không | ảnh đề gốc | trung bình |
| HK1 2025-26 | [THCS Tân Triều](https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ky-1-toan-6-nam-2025-2026-truong-thcs-tan-trieu-ha-noi.html) | Thanh Trì cũ | 2/8 | không | pdf-chu | trung bình |
| HK1 2025-26 | [THCS Ái Mộ](https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ki-1-toan-6-nam-2025-2026-truong-thcs-ai-mo-ha-noi.html) | p. Bồ Đề | 2/8 | có | pdf-chu | cao |
| HK1 2025-26 | [THCS Đỗ Ngọc Du](https://thcs.toanmath.com/2026/01/de-hoc-ki-1-toan-6-nam-2025-2026-truong-thcs-do-ngoc-du-ha-noi.html) | xã Đại Thanh | 2/8 | có | pdf-chu | cao |
| HK1 2024-25 | [THCS Phúc Đồng](https://thcs.toanmath.com/2025/01/de-cuoi-ki-1-toan-6-nam-2024-2025-truong-thcs-phuc-dong-ha-noi.html) | Long Biên | 2/8 | có | ảnh đề gốc | cao |
| HK1 2024-25 | [Phòng GD&ĐT Quốc Oai](https://thcs.toanmath.com/2025/01/de-cuoi-ki-1-toan-6-nam-2024-2025-phong-gddt-quoc-oai-ha-noi.html) | Quốc Oai | 2/8 | có | pdf-chu | cao |
| HK1 2024-25 | [Phòng GD&ĐT Chương Mỹ](https://thcs.toanmath.com/2024/12/de-cuoi-ki-1-toan-6-nam-2024-2025-phong-gddt-chuong-my-ha-noi.html) | Chương Mỹ | 3/7 | có | pdf-chu | cao |
| HK1 2024-25 | [THCS Ngọc Lâm](https://thcs.toanmath.com/2025/01/de-cuoi-hoc-ki-1-toan-6-nam-2024-2025-truong-thcs-ngoc-lam-ha-noi.html) | Long Biên | 2/8 | không | ảnh đề gốc | trung bình |
| HK1 2024-25 | [THCS Phan Đình Giót](https://thcs.toanmath.com/2025/01/de-hoc-ki-1-toan-6-nam-2024-2025-truong-thcs-phan-dinh-giot-ha-noi.html) | Thanh Xuân | 0/10 | có | pdf-chu | cao |
| HK1 2024-25 | [Ban Mai School](https://thcs.toanmath.com/2025/01/de-cuoi-hoc-ki-1-toan-6-nam-2024-2025-truong-ban-mai-school-ha-noi.html) | không rõ | 2/8 | có | pdf-chu | cao |
| HK1 2024-25 | [M.V. Lô-mô-nô-xốp](https://thcs.toanmath.com/2024/12/de-cuoi-hoc-ki-1-toan-6-nam-2024-2025-truong-m-v-lomonoxop-ha-noi.html) | Nam Từ Liêm | 2/8 | không | ảnh đề gốc | trung bình |
| HK1 2024-25 | [THCS Phúc Diễn](https://thcs.toanmath.com/2024/12/de-hoc-ki-1-toan-6-nam-2024-2025-truong-thcs-phuc-dien-ha-noi.html) | Bắc Từ Liêm | 2/8 | không | ảnh đề gốc | trung bình |
| HK1 2024-25 | [THCS Ngô Sĩ Liên](https://thcs.toanmath.com/2024/12/de-hoc-ky-1-toan-6-nam-2024-2025-truong-thcs-ngo-si-lien-ha-noi.html) | Hoàn Kiếm | 2/8 | không | pdf-chu | trung bình |
| GK1 2026-27 | [THCS Chu Văn An](https://thcs.toanmath.com/2026/11/de-giua-ky-1-toan-6-nam-2026-2027-truong-thcs-chu-van-an-ha-noi.html) | p. Thanh Liệt | 2/8 | có | pdf-chu | cao |
| GK1 2026-27 | [THCS Giảng Võ](https://thcs.toanmath.com/2026/11/de-giua-hoc-ky-1-toan-6-nam-2026-2027-truong-thcs-giang-vo-ha-noi.html) | p. Giảng Võ | 2/8 | không | ảnh đề gốc | trung bình |
| GK1 2026-27 | [THCS Giảng Võ 2](https://thcs.toanmath.com/2026/10/de-giua-hoc-ky-1-toan-6-nam-2026-2027-truong-thcs-giang-vo-2-ha-noi.html) | p. Giảng Võ | 2/8 | có | pdf-chu | cao |
| GK1 2026-27 | [THCS Hoài Đức](https://thcs.toanmath.com/2026/11/de-giua-hoc-ki-1-toan-6-nam-2026-2027-truong-thcs-hoai-duc-ha-noi.html) | không rõ | 3/7 | không | ảnh đề gốc | trung bình |
| GK1 2026-27 | [THCS Phú Diễn](https://thcs.toanmath.com/2026/11/de-giua-hoc-ki-1-toan-6-nam-2026-2027-truong-thcs-phu-dien-ha-noi.html) | p. Phú Diễn | 2/8 | có | pdf-chu | cao |
| GK1 2026-27 | [THCS Thiên Lộc](https://thcs.toanmath.com/2026/11/de-giua-hoc-ki-1-toan-6-nam-2026-2027-truong-thcs-thien-loc-ha-noi.html) | xã Thiên Lộc | 0/10 | có | pdf-chu | cao |
| GK1 2026-27 | [THCS Trịnh Thế Xương](https://thcs.toanmath.com/2026/11/de-giua-ki-1-toan-6-nam-2026-2027-truong-thcs-trinh-the-xuong-ha-noi.html) | không rõ | 3/7 | có | pdf-chu | cao |
| GK1 2026-27 | [THCS Văn Yên](https://thcs.toanmath.com/2026/11/de-giua-hoc-ki-1-toan-6-nam-2026-2027-truong-thcs-van-yen-ha-noi.html) | p. Hà Đông | 2/8 | không | ảnh đề gốc | trung bình |
| GK1 2026-27 | [TH&THCS Lê Quý Đôn](https://thcs.toanmath.com/2026/11/de-giua-ki-1-toan-6-nam-2026-2027-truong-ththcs-le-quy-don-ha-noi.html) | xã Sóc Sơn | 3/7 | có | pdf-chu | cao |
| GK1 2026-27 | [TH&THCS Tây Hồ](https://thcs.toanmath.com/2026/11/de-giua-hoc-ki-1-toan-6-nam-2026-2027-truong-th-thcs-tay-ho-ha-noi.html) | p. Tây Hồ | 3/7 | có | pdf-chu | cao |
| GK1 2026-27 | [TH&THCS Vân Canh](https://thcs.toanmath.com/2026/11/de-giua-ki-1-toan-6-nam-2026-2027-truong-th-thcs-van-canh-ha-noi.html) | Hoài Đức cũ | 2/8 | không | ảnh đề gốc | trung bình |
| GK1 2026-27 | [TH&THCS Tiên Dương](https://thcs.toanmath.com/2026/11/de-giua-ky-1-toan-6-nam-2026-2027-truong-ththcs-tien-duong-ha-noi.html) | Đông Anh cũ | 0/10 | có | pdf-chu | cao |
| GK1 2026-27 | [THCS & THPT Lương Thế Vinh](https://thcs.toanmath.com/2026/10/de-giua-hoc-ki-1-toan-6-nam-2026-2027-truong-luong-the-vinh-ha-noi.html) | không rõ | 2/8 | không | ảnh đề gốc | trung bình |

**Văn bản và đề cương đã đối chiếu:**
- [Công văn 6950/SGDĐT-GDTrH-GDTH (hoatieu)](https://hoatieu.vn/phap-luat/cong-van-6950-sgddt-gdtrh-gdth-huong-dan-kiem-tra-cuoi-hoc-ky-i-lop-5-9-12-tai-ha-noi-264606)
- Đề cương cuối HK1 2026–2027:
  - [Thành Công](https://thcs.toanmath.com/2026/12/de-cuong-cuoi-hoc-ki-1-toan-6-nam-2026-2027-truong-thcs-thanh-cong-ha-noi.html)
  - [Giảng Võ 2](https://thcs.toanmath.com/2026/12/on-tap-hoc-ky-1-toan-6-nam-2026-2027-truong-thcs-giang-vo-2-ha-noi.html)
  - [Tân Khai](https://thcs.toanmath.com/2026/12/de-cuong-hoc-ki-1-toan-6-nam-2026-2027-truong-ththcs-tan-khai-ha-noi.html)
  - [Archimedes Đông Anh](https://thcs.toanmath.com/2026/11/de-cuong-hoc-ki-1-toan-6-nam-2026-2027-truong-archimedes-dong-anh-ha-noi.html)
- [Đề mẫu "theo CV 7991"](https://thcs.toanmath.com/2026/10/de-kiem-tra-giua-hoc-ki-1-toan-6-knttvcs-nam-2026-2027-theo-cong-van-7991.html). Đề này không phải của Hà Nội, chỉ dùng để so hình thức.
