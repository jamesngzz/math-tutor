# Tự luyện theo dạng · khối N (số tự nhiên) · Toán 6 HK1

Soạn 16/12/2026 theo `toan6/bank/tuluyen/BRIEF.md`. Dữ liệu: `n.json` (cùng thư mục). Mỗi dạng 5 câu, mỗi câu từ một câu đề thật trong `khop` của dạng (`toan6/research/dang.json` → `de.json`), ý chính là kết quả cuối, `buoc` dẫn 2–4 bước (bước cuối là chính câu hỏi).

- Không lấy câu gốc của 4 đề luyện (`de_idx` 0, 4, 8, 14) và các câu gốc bài chẩn đoán đã dùng; script `/tmp/tl6-n/overlap.py` so biểu thức với `toan6/bank/chandoan`, `toan6/bank/de`: không trùng.
- Tự giải lại bằng script (`/tmp/tl6-n/n*.py`: tính trực tiếp/vét cạn, mỗi đáp án sai tính lại theo đúng quy tắc sai), chấm thử bằng `gradeY6` của web lớp 6 (`/tmp/tl6-n/grade.mjs`): đáp án và mọi `chap_nhan` đúng, mỗi đáp án sai ra đúng mã, ở cả ý chính và từng bước.
- `quan_he`: giu-nguyen = giữ câu đề (có thể đổi cách trả lời trên máy); doi-so = đổi số, ghi lý do ở `da_doi`; phat-trien = dạng thiếu câu gốc hoặc câu gốc không đo được lỗi của dạng.

## Tổng hợp

| Dạng | Số câu | Dễ nhầm | Giữ nguyên | Đổi số | Phát triển |
|---|---|---|---|---|---|
| `N1.liet-ke-tap` | 5 | 4 | 4 | 1 | 0 |
| `N1.phan-tu` | 5 | 5 | 4 | 0 | 1 |
| `N1.so-phan-tu` | 5 | 5 | 2 | 0 | 3 |
| `N1.la-ma` | 5 | 4 | 2 | 2 | 1 |
| `N2.nhom-so-hang` | 5 | 2 | 3 | 0 | 2 |
| `N2.thua-so-chung` | 5 | 3 | 5 | 0 | 0 |
| `N2.tien-mua-hang` | 5 | 4 | 5 | 0 | 0 |
| `N2.chia-lam-tron` | 5 | 4 | 4 | 1 | 0 |
| `N3.gia-tri-luy-thua` | 5 | 5 | 1 | 3 | 1 |
| `N3.nhan-chia-cung-co-so` | 5 | 4 | 4 | 1 | 0 |
| `N4.mot-tang` | 5 | 4 | 5 | 0 | 0 |
| `N4.nhieu-tang` | 5 | 4 | 5 | 0 | 0 |
| `N5.mot-buoc` | 5 | 5 | 4 | 0 | 1 |
| `N5.nhieu-buoc` | 5 | 5 | 5 | 0 | 0 |
| `N5.an-o-so-mu` | 5 | 5 | 5 | 0 | 0 |
| `N5.an-o-co-so` | 5 | 5 | 5 | 0 | 0 |

## `N1.liet-ke-tap` · Viết tập hợp bằng cách liệt kê phần tử (trong N)

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Đề trên máy | Ý chính | Dễ nhầm | Mã lỗi |
|---|---|---|---|---|---|---|---|
| TL-N1-01 | Đề giữa HK1 Toán 6, Trường TH&THCS Tiên Dương (phân hiệu THCS) (2026-2027), TL1b | giu-nguyen | ki-hieu | Viết tập hợp B = {x ∈ N ∣ 24 ≤ x < 29} bằng cách liệt kê các phần tử. | ans: {24; 25; 26; 27; 28} (3 bước) | có | BO_BIEN_LAY_BANG, LAY_BIEN_NHO_HON, DAO_HAI_BIEN |
| TL-N1-02 | Đề HK1 Toán 6, xã Đông Anh (Phòng Văn hóa - Xã hội) (2025-2026), TL1a | giu-nguyen | ki-hieu | Cho tập hợp M = {x ∈ N ∣ −4 < x ≤ 5}. Viết tập hợp M bằng cách liệt kê các phần tử. | ans: {0; 1; 2; 3; 4; 5} (3 bước) | có | LAY_SO_AM, QUEN_0, BO_BIEN_LAY_BANG |
| TL-N1-03 | Đề giữa HK1 Toán 6, THCS Văn Yên (phường Hà Đông) (2026-2027), TN5 | giu-nguyen | N-sao | Viết tập hợp M các số tự nhiên khác 0 và nhỏ hơn 5 bằng cách liệt kê các phần tử. | ans: {1; 2; 3; 4} (3 bước) | có | LAY_0_KHI_KHAC_0, LAY_BIEN_NHO_HON |
| TL-N1-04 | Đề kiểm tra cuối kì 1 Toán 6, Phòng GD&ĐT Quốc Oai (2024-2025), TN1 | doi-so | cach-viet | Cho tập hợp M các số tự nhiên lẻ nhỏ hơn 6. Cách viết nào sau đây là đúng? | choice: M = {1; 3; 5} (3 bước) | — | NHAM_CHAN_LE, NGOAC_TRON, BO_DIEU_KIEN_LE |
| TL-N1-05 | Đề giữa HK1 Toán 6, Trường TH&THCS Tiên Dương (phân hiệu THCS) (2026-2027), TL1a | giu-nguyen | loi-mo-ta | Viết tập hợp A các số tự nhiên chẵn nhỏ hơn 8 bằng cách liệt kê các phần tử. | ans: {0; 2; 4; 6} (3 bước) | có | QUEN_0_LA_SO_CHAN, LAY_BIEN_NHO_HON, NHAM_CHAN_LE |

## `N1.phan-tu` · Kí hiệu ∈, ∉; nhận biết N, N*

*Phải phát triển:* không thiếu câu gốc (10 câu). TL-N1-08 phát triển câu “số nào là số tự nhiên” (chỉ một số nguyên trong 4 lựa chọn, đoán ngay) thành chọn tất cả, thêm số 0.

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Đề trên máy | Ý chính | Dễ nhầm | Mã lỗi |
|---|---|---|---|---|---|---|---|
| TL-N1-06 | Đề giữa HK1 Toán 6, THCS Phú Diễn – Phân hiệu 2 (phường Phú Diễn) (2026-2027), TN2 | giu-nguyen | thuoc-khong-thuoc | Cho H = {x ∈ N ∣ 20 < x ≤ 23}. Chọn khẳng định SAI. | choice: 22 ∉ H (2 bước) | có | BIEN_NHO_HON, BIEN_LAY_BANG, NHAM_KI_HIEU |
| TL-N1-07 | Đề giữa HK1 Toán 6, THCS Trịnh Thế Xương (2026-2027), DS7 | giu-nguyen | thuoc-khong-thuoc | Cho tập hợp M = {x ∈ N ∣ 12 ≤ x < 17}. | multi: 15 ∈ M (2 bước) | có | BIEN_LAY_BANG, BIEN_NHO_HON, NGOAI_TAP |
| TL-N1-08 | Đề giữa HK1 Toán 6, Trường TH & THCS Lê Quý Đôn (xã Sóc Sơn) (2026-2027), TN1 | phat-trien | nhan-biet-N | Trong các số sau, chọn tất cả các số tự nhiên. | multi: 2026; 0; 105 (2 bước) | có | QUEN_0_LA_SO_TU_NHIEN, PHAN_SO_LA_SO_TU_NHIEN, THAP_PHAN_LA_SO_TU_NHIEN |
| TL-N1-09 | Đề kiểm tra cuối kì I Toán 6, Phòng GD&ĐT huyện Chương Mỹ (2024-2025), TN1 | giu-nguyen | nhan-biet-N | Tập hợp nào sau đây là tập hợp N các số tự nhiên? | choice: {0; 1; 2; 3; 4; ...} (2 bước) | có | NHAM_N_SAO, LAY_SO_AM, TAP_HUU_HAN |
| TL-N1-10 | Đề giữa HK1 Toán 6, Trường TH & THCS Lê Quý Đôn (xã Sóc Sơn) (2026-2027), TN2 | giu-nguyen | thuoc-khong-thuoc | Cho A là tập hợp các số tự nhiên chẵn nhỏ hơn 10. Khẳng định nào sau đây là đúng? | choice: 4 ∈ A (2 bước) | có | LAY_BIEN_NHO_HON, NHAM_CHAN_LE, NHAM_KI_HIEU |

## `N1.so-phan-tu` · Đếm số phần tử của tập hợp

*Phải phát triển:* chỉ 3 câu gốc trong 37 đề (Hoài Đức DS5a, Thiên Lộc TL1a, Tây Hồ TLN9). TL-N1-13 (dãy cách đều 2), TL-N1-14 (hai dấu <), TL-N1-15 (chữ số lặp) phát triển từ câu gốc gần nhất.

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Đề trên máy | Ý chính | Dễ nhầm | Mã lỗi |
|---|---|---|---|---|---|---|---|
| TL-N1-11 | Đề giữa HK1 Toán 6, Trường TH và THCS Tây Hồ (phường Tây Hồ) (2026-2027), TLN9 | giu-nguyen | day-cach-deu | Tập hợp B = {10; 11; 12; ...; 29} có bao nhiêu phần tử? | ans: 20 (2 bước) | có | QUEN_CONG_1, LAY_SO_CUOI |
| TL-N1-12 | Đề giữa HK1 Toán 6, THCS Thiên Lộc (xã Thiên Lộc) (2026-2027), TL1a | giu-nguyen | liet-ke-roi-dem | Cho tập hợp A = {x ∈ N ∣ x ≤ 12}. Tập hợp A có bao nhiêu phần tử? | ans: 13 (3 bước) | có | QUEN_0, QUEN_0_BO_BIEN |
| TL-N1-13 | Đề giữa HK1 Toán 6, Trường TH và THCS Tây Hồ (phường Tây Hồ) (2026-2027), TLN9 | phat-trien | day-cach-deu | Tập hợp C = {11; 13; 15; ...; 49} có bao nhiêu phần tử? | ans: 20 (3 bước) | có | QUEN_CONG_1, QUEN_CHIA_KHOANG_CACH |
| TL-N1-14 | Đề giữa HK1 Toán 6, THCS Thiên Lộc (xã Thiên Lộc) (2026-2027), TL1a | phat-trien | liet-ke-roi-dem | Cho tập hợp D = {x ∈ N ∣ 15 < x < 40}. Tập hợp D có bao nhiêu phần tử? | ans: 24 (3 bước) | có | TRU_HAI_CAN, LAY_CA_HAI_BIEN, QUEN_CONG_1 |
| TL-N1-15 | Đề giữa HK1 Toán 6, THCS Hoài Đức (Hà Nội) (2026-2027), DS5a | phat-trien | liet-ke-roi-dem | Gọi E là tập hợp các chữ số của số 20262. Tập hợp E có bao nhiêu phần tử? | ans: 3 (2 bước) | có | DEM_PHAN_TU_LAP, BO_CHU_SO_0 |

## `N1.la-ma` · Số La Mã đến 30

*Phải phát triển:* chỉ 4 câu gốc, hai câu cùng viết số 24. TL-N1-19 đổi 24 → 29, TL-N1-20 phát triển câu đọc XXI thành đọc XXVI.

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Đề trên máy | Ý chính | Dễ nhầm | Mã lỗi |
|---|---|---|---|---|---|---|---|
| TL-N1-16 | Đề cuối HK1 Toán 6, THCS Hát Môn (xã Hát Môn) (2025-2026), TN11 | doi-so | doc | Số La Mã XIV biểu diễn số tự nhiên nào? | ans: 14 (2 bước) | có | CONG_HET, BO_X |
| TL-N1-17 | Đề giữa HK1 Toán 6, THCS Hoài Đức (Hà Nội) (2026-2027), TN1 | giu-nguyen | viet | Số 21 trong hệ La Mã viết là: | choice: XXI (2 bước) | — | DAT_I_BEN_TRAI, NHAM_19, NHAM_12 |
| TL-N1-18 | Đề giữa HK1 Toán 6, Trường TH và THCS Vân Canh (2026-2027), TN2 | giu-nguyen | viet | Số 24 viết bằng số La Mã là: | choice: XXIV (2 bước) | có | LAP_4_LAN, DAO_IV_VI, GHEP_SAI |
| TL-N1-19 | Đề giữa HK1 Toán 6, Trường TH và THCS Tây Hồ (phường Tây Hồ) (2026-2027), TN2 | doi-so | viet | Số 29 được viết dưới dạng chữ số La Mã là: | choice: XXIX (2 bước) | có | LAP_4_LAN, TRU_CA_NHOM, CONG_THAY_TRU |
| TL-N1-20 | Đề cuối HK1 Toán 6, THCS Hát Môn (xã Hát Môn) (2025-2026), TN11 | phat-trien | doc | Số La Mã XXVI biểu diễn số tự nhiên nào? | ans: 26 (2 bước) | có | NHAM_VI_IV, DEM_THIEU_X |

## `N2.nhom-so-hang` · Tính hợp lí tổng, hiệu trong N bằng cách nhóm số hạng

*Phải phát triển:* không thiếu câu gốc (13 câu). TL-N2-03, TL-N2-04 ghi phat-trien vì đổi câu hỏi “tính” thành “chọn cách nhóm” (K3): đáp số tính lần lượt vẫn đúng nên không đo được cách làm.

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Đề trên máy | Ý chính | Dễ nhầm | Mã lỗi |
|---|---|---|---|---|---|---|---|
| TL-N2-01 | Đề giữa HK1 Toán 6, THCS Chu Văn An (phường Thanh Liệt) (2026-2027), TL1a | giu-nguyen | chi-cong | Tính hợp lí: 243 + 361 + 57 + 229. | ans: 890 (3 bước) | — | CONG_QUEN_NHO |
| TL-N2-02 | Đề giữa HK1 Toán 6, THCS Phú Diễn – Phân hiệu 2 (phường Phú Diễn) (2026-2027), TL1a | giu-nguyen | cong-tru | Tính hợp lí: 153 + 328 + 47 − 128. | ans: 400 (3 bước) | có | CONG_SO_TRU, DOI_DAU_NHOM |
| TL-N2-03 | Đề giữa HK1 Toán 6, THCS Giảng Võ (phường Giảng Võ) (2026-2027), TL1a | phat-trien | cong-tru | Để tính hợp lí 2026 + 3494 − 26, nên nhóm các số hạng theo cách nào? | choice: (2026 − 26) + 3494 (2 bước) | — | CONG_SO_TRU, TINH_LAN_LUOT, GHEP_SAI_CAP |
| TL-N2-04 | Đề giữa HK1 Toán 6, Trường TH & THCS Lê Quý Đôn (xã Sóc Sơn) (2026-2027), TL1a | phat-trien | chi-cong | Để tính nhanh 17 + 214 + 283 + 86, nên nhóm các số hạng theo cách nào? | choice: (17 + 283) + (214 + 86) (2 bước) | — | GHEP_SAI_CAP, CONG_LAN_LUOT, CHUA_GHEP_HET |
| TL-N2-05 | Đề giữa HK1 Toán 6, Trường TH và THCS Tây Hồ (phường Tây Hồ) (2026-2027), TL2a | giu-nguyen | cong-tru | Tính hợp lí: 142 + 85 − 42. | ans: 185 (2 bước) | có | CONG_SO_TRU, DOI_DAU_NHOM |

## `N2.thua-so-chung` · Đặt thừa số chung a.b + a.c (trong N)

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Đề trên máy | Ý chính | Dễ nhầm | Mã lỗi |
|---|---|---|---|---|---|---|---|
| TL-N2-06 | Đề kiểm tra học kì I Toán 6, THCS Phúc Diễn (Bắc Từ Liêm) (2024-2025), TL1b | giu-nguyen | hai-hang | Tính hợp lí: 73 · 21 + 79 · 73. | ans: 7300 (2 bước) | — | CONG_CA_THUA_SO_CHUNG |
| TL-N2-07 | Đề giữa HK1 Toán 6, THCS Hoài Đức (Hà Nội) (2026-2027), TL1b | giu-nguyen | ba-hang | Tính hợp lí: 19 · 163 − 75 · 19 + 19 · 12. | ans: 1900 (2 bước) | có | MAT_DAU_TRU, TRU_CA_NHOM |
| TL-N2-08 | Đề giữa HK1 Toán 6, THCS Văn Yên (phường Hà Đông) (2026-2027), TL1b | giu-nguyen | thua-so-an | Tính hợp lí: 64 · 42 + 64 · 59 − 8<sup>2</sup>. | ans: 6400 (3 bước) | có | LUY_THUA_NHAN, QUEN_SO_1 |
| TL-N2-09 | Đề giữa HK1 Toán 6, Trường TH và THCS Vân Canh (2026-2027), TL1b | giu-nguyen | thua-so-an | Tính hợp lí: 9<sup>2</sup> + 81 · 57 − 58 · 80. | ans: 58 (3 bước) | — |  |
| TL-N2-10 | Đề giữa HK1 Toán 6, THCS Chu Văn An (phường Thanh Liệt) (2026-2027), TL1b | giu-nguyen | co-luy-thua | Tính hợp lí: 2<sup>3</sup> · 29 − 2<sup>3</sup> · 24 + 10. | ans: 50 (3 bước) | có | LUY_THUA_NHAN, DAT_CHUNG_SO_KHONG_CHUNG |

## `N2.tien-mua-hang` · Bài toán tiền, mua hàng, sản xuất (số tự nhiên)

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Đề trên máy | Ý chính | Dễ nhầm | Mã lỗi |
|---|---|---|---|---|---|---|---|
| TL-N2-11 | Đề kiểm tra học kì I Toán 6, THCS Phúc Diễn (Bắc Từ Liêm) (2024-2025), TL4 | giu-nguyen | tong-tien | Để chuẩn bị cho buổi liên hoan của lớp 6A1, các bác phụ huynh đã mua 5 hộp bánh, mỗi hộp bánh giá 53 nghìn đồng; 45 gói bim bim, mỗi gói bim bim giá 9 nghìn đồng. Hỏi các bác phụ huynh đã mua hết tất cả bao nhiêu tiền? | ans: 670 nghìn đồng (3 bước) | có | QUEN_NHAN_SO_LUONG, NHAM_DON_VI |
| TL-N2-12 | Đề giữa HK1 Toán 6, Trường TH & THCS Lê Quý Đôn (xã Sóc Sơn) (2026-2027), TL3b | giu-nguyen | du-thieu-tien | Bác Lan đi siêu thị dự định mua một số vật dụng cần thiết. Bác định mua 2 bao gạo giá 220 000 đồng/bao; 3 kg lạc giá 50 000 đồng/kg; 5 gói gia vị giá 5 000 đồng/gói, 2 chai dầu ăn giá 40 000 đồng/chai. Trong ví bác Lan có 5 tờ 50 000 đồng và 3 tờ 200 000 đồng (hai ý: thừa/thiếu/vừa đủ? số tiền thừa hoặc thiếu?) | choice: Thừa tiền + ans: 155000 (3 bước) | có | QUEN_NHAN_SO_LUONG, BO_SOT_MON, QUEN_NHAN_SO_TO |
| TL-N2-13 | Đề giữa HK1 Toán 6, Trường TH và THCS Vân Canh (2026-2027), TL3a | giu-nguyen | san-xuat | Một nhà máy sản xuất bút có hai phân xưởng. Phân xưởng A có 26 công nhân, mỗi công nhân làm được 48 chiếc bút trong một ngày. Phân xưởng B có số công nhân nhiều hơn phân xưởng A là 4 người, mỗi công nhân làm được 42 chiếc bút trong một ngày. Hỏi mỗi ngày nhà máy sản xuất được bao nhiêu chiếc bút? | ans: 2508 (3 bước) | có | QUEN_NHIEU_HON, NHIEU_HON_THANH_IT_HON |
| TL-N2-14 | Đề giữa HK1 Toán 6, THCS Hoài Đức (Hà Nội) (2026-2027), TL3b | giu-nguyen | lai-ban-hang | Trong 6 tháng đầu năm, một hiệu sách bán được 534 chiếc bút bi. Trong 6 tháng cuối năm, mỗi tháng cửa hàng bán được 136 chiếc bút bi cùng loại. Biết cửa hàng nhập mỗi chiếc bút bi với giá 3 800 đồng và bán ra với giá 5 000 đồng. Tính tổng số tiền lãi cửa hàng thu được từ việc bán loại bút này trong năm đó. | ans: 1620000 (3 bước) | có | QUEN_NHAN_6_THANG, LAY_GIA_BAN |
| TL-N2-15 | Đề giữa HK1 Toán 6, THCS Phú Diễn – Phân hiệu 2 (phường Phú Diễn) (2026-2027), TL3 | giu-nguyen | tong-tien | Đầu năm học An được mẹ dẫn đi mua sách vở và đồ dùng học tập chuẩn bị cho năm học mới. An đã mua một bộ sách giáo khoa có giá 230 000 đồng/bộ, mười quyển vở có giá 7 500 đồng/quyển, ba chiếc bút chì có giá 4 000 đồng/chiếc và hai hộp bút bi có giá 40 000 đồng/hộp. Hỏi mẹ bạn An phải trả tất cả bao nhiêu tiền? | ans: 397000 (3 bước) | — | QUEN_NHAN_SO_LUONG, QUEN_NHAN_VO |

## `N2.chia-lam-tron` · Chia có dư trong thực tế: ít nhất / nhiều nhất bao nhiêu

*Phải phát triển:* đủ 5 câu gốc (dạng chỉ có đúng 5 câu trong 37 đề); TL-N2-20 đổi số vì câu gốc nối với ý a đã dùng ở N2.tien-mua-hang.

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Đề trên máy | Ý chính | Dễ nhầm | Mã lỗi |
|---|---|---|---|---|---|---|---|
| TL-N2-16 | Đề kiểm tra cuối kì 1 Toán 6, Phòng GD&ĐT Quốc Oai (2024-2025), TN6 | giu-nguyen | lam-tron-xuong | Bạn Mai có 100 000 đồng. Mỗi quyển vở có giá 6 000 đồng. Hỏi bạn Mai mua được nhiều nhất bao nhiêu quyển vở? | ans: 16 (2 bước) | có | LAM_TRON_LEN |
| TL-N2-17 | Đề giữa HK1 Toán 6, THCS Giảng Võ 2 (phường Giảng Võ) (2026-2027), TL3.2 | giu-nguyen | lam-tron-len | Hưởng ứng chương trình “Cùng em đến trường”, Nam dự định mua một phần quà tặng các em nhỏ có hoàn cảnh khó khăn. Phần quà gồm 10 quyển vở giá 12 000 đồng/quyển và 5 chiếc bút mực giá 18 000 đồng/chiếc. Hiện tại Nam chưa có tiền để dành. Để mua phần quà đó, Nam lên kế hoạch mỗi tuần tiết kiệm 50 000 đồng từ tiền tiêu vặt. Hỏi sau ít nhất bao nhiêu tuần thì Nam sẽ có đủ tiền? | ans: 5 (3 bước) | có | QUEN_CONG_1 |
| TL-N2-18 | Đề giữa HK1 Toán 6, THCS Văn Yên (phường Hà Đông) (2026-2027), TL3b | giu-nguyen | lam-tron-xuong | Bạn An có 200 000 đồng. Mỗi cuốn vở có giá 17 000 đồng. Nếu chỉ mua vở thì với 200 000 đồng bạn An có thể mua được nhiều nhất bao nhiêu quyển vở mà không thiếu tiền? | ans: 11 (2 bước) | có | LAM_TRON_LEN |
| TL-N2-19 | Đề giữa HK1 Toán 6, Trường TH và THCS Tây Hồ (phường Tây Hồ) (2026-2027), TL4 | giu-nguyen | lam-tron-len | Cô giáo chủ nhiệm cần xếp 165 học sinh khối 6 lên các xe ô tô để đi tham quan. Mỗi xe ô tô chở được nhiều nhất 45 học sinh. Hỏi cô giáo cần thuê ít nhất bao nhiêu xe ô tô để chở hết số học sinh trên? | ans: 4 (2 bước) | có | QUEN_CONG_1 |
| TL-N2-20 | Đề giữa HK1 Toán 6, Trường TH và THCS Vân Canh (2026-2027), TL3b | doi-so | lam-tron-len | Một nhà máy sản xuất được 2 415 chiếc bút. Người ta đóng gói toàn bộ số bút vào các hộp, mỗi hộp chứa tối đa 50 chiếc. Hỏi cần ít nhất bao nhiêu hộp để đóng gói hết số bút đó? | ans: 49 (2 bước) | — | QUEN_CONG_1 |

## `N3.gia-tri-luy-thua` · Tính giá trị lũy thừa, a⁰, 1ⁿ

*Phải phát triển:* chỉ 4 câu gốc, một câu (3⁴) trùng chẩn đoán N3-03, một câu (2025⁰ + 1²⁰²⁵) có hai lỗi ra cùng đáp số. Đổi số 3 câu, phát triển 1 câu (TL-N3-05: 0³ + 3⁰ + 1⁶).

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Đề trên máy | Ý chính | Dễ nhầm | Mã lỗi |
|---|---|---|---|---|---|---|---|
| TL-N3-01 | Đề cuối HK1 Toán 6, THCS Nguyễn Bỉnh Khiêm (phường Phúc Lợi) (2025-2026), TN1 | doi-so | luy-thua-thuong | Tính giá trị của 2<sup>5</sup>. | ans: 32 (2 bước) | có | NHAN_CO_SO_SO_MU, DAO_CO_SO_SO_MU, CONG_CO_SO_SO_MU |
| TL-N3-02 | Đề giữa HK1 Toán 6, THCS Chu Văn An (phường Thanh Liệt) (2026-2027), TN4 | doi-so | luy-thua-thuong | Tính giá trị của 10<sup>6</sup>. | ans: 1000000 (2 bước) | có | NHAN_CO_SO_SO_MU, THIEU_CHU_SO_0, THUA_CHU_SO_0 |
| TL-N3-03 | Đề kiểm tra cuối học kì 1 Toán 6, THCS Phúc Đồng (Long Biên) (2024-2025), TN3 | giu-nguyen | mu-0-co-so-1 | Tính 2025<sup>0</sup> + 3<sup>2</sup>. | ans: 10 (3 bước) | có | NHAN_CO_SO_SO_MU, A_MU_0_BANG_A, A_MU_0_BANG_0 |
| TL-N3-04 | Đề kiểm tra học kì 1 Toán 6, Trường THCS và THPT M.V. Lô-mô-nô-xốp (Nam Từ Liêm) (2024-2025), TN3 | doi-so | mu-0-co-so-1 | Tính 2026<sup>0</sup> + 1<sup>2025</sup>. | ans: 2 (3 bước) | có | MOT_MU_N_BANG_N, A_MU_0_BANG_A, A_MU_0_BANG_0 |
| TL-N3-05 | Đề kiểm tra cuối học kì 1 Toán 6, THCS Phúc Đồng (Long Biên) (2024-2025), TN3 | phat-trien | mu-0-co-so-1 | Tính 0<sup>3</sup> + 3<sup>0</sup> + 1<sup>6</sup>. | ans: 2 (3 bước) | có | A_MU_0_BANG_A, A_MU_0_BANG_0, MOT_MU_N_BANG_N, KHONG_MU_N_BANG_N |

## `N3.nhan-chia-cung-co-so` · Nhân, chia hai lũy thừa cùng cơ số

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Đề trên máy | Ý chính | Dễ nhầm | Mã lỗi |
|---|---|---|---|---|---|---|---|
| TL-N3-06 | Đề kiểm tra học kì I Toán 6, THCS Phúc Diễn (Bắc Từ Liêm) (2024-2025), TN2 | giu-nguyen | chia | Viết kết quả phép tính 13<sup>6</sup> : 13<sup>2</sup> dưới dạng một lũy thừa của 13. | ans: 13<sup>4</sup> (2 bước) | có | CHIA_SO_MU, CONG_SO_MU, NHAN_SO_MU |
| TL-N3-07 | Đề giữa HK1 Toán 6, THCS Chu Văn An (phường Thanh Liệt) (2026-2027), TN3 | giu-nguyen | chia | Viết thương 9<sup>4</sup> : 9 dưới dạng một lũy thừa của 9. | ans: 9<sup>3</sup> (2 bước) | có | QUEN_MU_1, CHIA_CO_SO |
| TL-N3-08 | Đề giữa HK1 Toán 6, THCS Giảng Võ 2 (phường Giảng Võ) (2026-2027), TN2 | giu-nguyen | an-co-so | Viết tích 5<sup>9</sup> · 25 dưới dạng một lũy thừa của 5. | ans: 5<sup>11</sup> (2 bước) | có | DUNG_25_LAM_SO_MU, NHAN_SO_MU, NHAN_CO_SO, COI_25_LA_5 |
| TL-N3-09 | Đề giữa HK1 Toán 6, THCS Trịnh Thế Xương (2026-2027), TLN8 | doi-so | nhan | Viết kết quả phép tính 7<sup>4</sup> · 7<sup>3</sup> dưới dạng một lũy thừa. | ans: 7<sup>7</sup> (2 bước) | có | NHAN_SO_MU, NHAN_CO_SO, TRU_SO_MU |
| TL-N3-10 | Đề giữa HK1 Toán 6, THCS Phú Diễn – Phân hiệu 2 (phường Phú Diễn) (2026-2027), TN3 | giu-nguyen | cong-thuc-khang-dinh | Công thức chia hai lũy thừa cùng cơ số (a ≠ 0, m ≥ n) là: | choice: a<sup>m</sup> : a<sup>n</sup> = a<sup>m − n</sup> (2 bước) | — | NHAN_SO_MU, CONG_SO_MU, CHIA_SO_MU |

## `N4.mot-tang` · Thứ tự thực hiện phép tính: không ngoặc hoặc một ngoặc tròn

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Đề trên máy | Ý chính | Dễ nhầm | Mã lỗi |
|---|---|---|---|---|---|---|---|
| TL-N4-01 | Đề cuối HK1 Toán 6, THCS Ái Mộ (phường Bồ Đề) (2025-2026), TL1c | giu-nguyen | khong-ngoac | Tính giá trị biểu thức: 5 · 2<sup>3</sup> − 4<sup>5</sup> : 4<sup>3</sup> + 81 : 3<sup>2</sup>. | ans: 33 (3 bước) | có | NHAN_TRUOC_LUY_THUA, CHIA_CO_SO, CONG_TRUOC_TRU |
| TL-N4-02 | Đề kiểm tra học kỳ I Toán 6, THCS Ngô Sĩ Liên (Hoàn Kiếm) (2024-2025), TL1c | giu-nguyen | khong-ngoac | Tính giá trị biểu thức: 3 · 4<sup>2</sup> − 80 : 2<sup>3</sup> + 5 · 1<sup>2024</sup>. | ans: 43 (3 bước) | có | NHAN_TRUOC_LUY_THUA, CONG_TRUOC_TRU, MOT_MU_N_BANG_N |
| TL-N4-03 | Đề giữa HK1 Toán 6, Trường THCS & THPT Lương Thế Vinh (Hà Nội) (2026-2027), TL1a | giu-nguyen | khong-ngoac | Tính giá trị biểu thức: 146 − 34 + 12 · 2. | ans: 136 (2 bước) | có | CONG_TRU_TRUOC_NHAN, CONG_TRUOC_TRU |
| TL-N4-04 | Đề cuối HK1 Toán 6, THCS Ngọc Lâm (phường Bồ Đề) (2025-2026), TL1d | giu-nguyen | ngoac-tron | Tính giá trị biểu thức: (3<sup>2</sup> · 2<sup>3</sup> − 24) : 3 + 2025<sup>0</sup>. | ans: 17 (3 bước) | có | A_MU_0_BANG_A, A_MU_0_BANG_0, BO_NGOAC |
| TL-N4-05 | Đề giữa HK1 Toán 6, THCS Chu Văn An (phường Thanh Liệt) (2026-2027), TL1d | giu-nguyen | meo-thua-so-0 | Tính giá trị biểu thức: (5<sup>7</sup> + 7<sup>5</sup>) · (6<sup>8</sup> + 8<sup>6</sup>) · (2<sup>4</sup> − 4<sup>2</sup>). | ans: 0 (3 bước) | — |  |

## `N4.nhieu-tang` · Thứ tự thực hiện phép tính: ngoặc nhiều tầng ( ) → [ ] → { }

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Đề trên máy | Ý chính | Dễ nhầm | Mã lỗi |
|---|---|---|---|---|---|---|---|
| TL-N4-06 | Đề giữa HK1 Toán 6, THCS Trịnh Thế Xương (2026-2027), TL1b | giu-nguyen | hai-tang | Tính giá trị biểu thức: 120 − [40 − (8 − 3)<sup>2</sup>]. | ans: 105 (3 bước) | có | LUY_THUA_NHAN, BO_NGOAC_KHONG_DOI_DAU |
| TL-N4-07 | Đề giữa HK1 Toán 6, THCS Hoài Đức (Hà Nội) (2026-2027), TL1c | giu-nguyen | ba-tang | Tính giá trị biểu thức: 210 : {38 − [12 + 3 · (32 : 2<sup>3</sup>)]}. | ans: 15 (4 bước) | — |  |
| TL-N4-08 | Đề giữa HK1 Toán 6, THCS Giảng Võ 2 (phường Giảng Võ) (2026-2027), TL1.3 | giu-nguyen | co-mu-0-1 | Tính giá trị biểu thức: 120 : [54 − (5 + 2)<sup>2</sup>] + 2026<sup>0</sup>. | ans: 25 (3 bước) | có | A_MU_0_BANG_A, A_MU_0_BANG_0, CONG_TRUOC_CHIA |
| TL-N4-09 | Đề giữa HK1 Toán 6, THCS Phú Diễn – Phân hiệu 2 (phường Phú Diễn) (2026-2027), TL1d | giu-nguyen | meo-co-so-1 | Tính giá trị biểu thức: 170 − [2026<sup>0</sup> + 15 · (5<sup>2</sup> · 2 − 7<sup>2</sup>)<sup>2025</sup>]. | ans: 154 (4 bước) | có | A_MU_0_BANG_0, BO_NGOAC_KHONG_DOI_DAU |
| TL-N4-10 | Đề giữa HK1 Toán 6, Trường TH & THCS Lê Quý Đôn (xã Sóc Sơn) (2026-2027), TL1c | giu-nguyen | ba-tang | Tính giá trị biểu thức: 60 + {25 − [17 + (15 − 13)<sup>2</sup>]} · 2<sup>3</sup>. | ans: 92 (3 bước) | có | CONG_TRUOC_NHAN, LUY_THUA_NHAN |

## `N5.mot-buoc` · Tìm x trong N: một phép tính

*Phải phát triển:* biến thể nhan-chia (a · x = b, a : x = b) không có câu gốc nào; TL-N5-05 (96 : x = 8) phát triển từ câu a − x = b gần nhất. Các câu khác giữ nguyên đề.

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Đề trên máy | Ý chính | Dễ nhầm | Mã lỗi |
|---|---|---|---|---|---|---|---|
| TL-N5-01 | Đề giữa HK1 Toán 6, Trường TH&THCS Tiên Dương (phân hiệu THCS) (2026-2027), TL3a | giu-nguyen | x-cong-tru | Tìm số tự nhiên x, biết: x − 57 = 168. | ans: 225 (2 bước) | có | TRU_THAY_CONG |
| TL-N5-02 | Đề cuối HK1 Toán 6, THCS Nguyễn Bỉnh Khiêm (phường Phúc Lợi) (2025-2026), TL2a | giu-nguyen | a-tru-x | Tìm số tự nhiên x, biết: 27 − x = 7. | ans: 20 (2 bước) | có | SO_TRU_BANG_CONG |
| TL-N5-03 | Đề giữa HK1 Toán 6, THCS Hoài Đức (Hà Nội) (2026-2027), TL2.1a | giu-nguyen | x-cong-tru | Tìm số tự nhiên x, biết: 15 + x = 254. | ans: 239 (2 bước) | có | CONG_THAY_TRU |
| TL-N5-04 | Đề giữa HK1 Toán 6, THCS Thiên Lộc (xã Thiên Lộc) (2026-2027), TL3a | giu-nguyen | ve-phai-tinh-truoc | Tìm số tự nhiên x, biết: x + 19 = 8<sup>6</sup> : 8<sup>4</sup>. | ans: 45 (2 bước) | có | CONG_THAY_TRU |
| TL-N5-05 | Đề giữa HK1 Toán 6, THCS Phú Diễn – Phân hiệu 2 (phường Phú Diễn) (2026-2027), TL2a | phat-trien | nhan-chia | Tìm số tự nhiên x, biết: 96 : x = 8. | ans: 12 (2 bước) | có | NHAN_THAY_CHIA, TRU_THAY_CHIA |

## `N5.nhieu-buoc` · Tìm x trong N: hai bước trở lên (có ngoặc, nhân chia)

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Đề trên máy | Ý chính | Dễ nhầm | Mã lỗi |
|---|---|---|---|---|---|---|---|
| TL-N5-06 | Đề kiểm tra học kì I Toán 6, THCS Phúc Diễn (Bắc Từ Liêm) (2024-2025), TL2a | giu-nguyen | hai-buoc | Tìm số tự nhiên x, biết: 3x − 48 = 63. | ans: 37 (2 bước) | có | TRU_THAY_CONG, NHAN_THAY_CHIA |
| TL-N5-07 | Đề giữa HK1 Toán 6, THCS Chu Văn An (phường Thanh Liệt) (2026-2027), TL2a | giu-nguyen | hai-buoc | Tìm số tự nhiên x, biết: 126 − (x + 32) = 80. | ans: 14 (2 bước) | có | SO_TRU_BANG_CONG, BO_NGOAC_KHONG_DOI_DAU |
| TL-N5-08 | Đề giữa HK1 Toán 6, Trường THCS & THPT Lương Thế Vinh (Hà Nội) (2026-2027), TL2b | giu-nguyen | ba-buoc | Tìm số tự nhiên x, biết: 42 − 3 · (7 − 2x) = 33. | ans: 2 (4 bước) | có | SO_TRU_BANG_CONG |
| TL-N5-09 | Đề kiểm tra cuối kì I Toán 6, Phòng GD&ĐT huyện Chương Mỹ (2024-2025), TL2b | giu-nguyen | x-o-so-chia | Tìm số tự nhiên x, biết: 56 : (x − 3) = 8. | ans: 10 (2 bước) | có | NHAN_THAY_CHIA, TRU_THAY_CONG |
| TL-N5-10 | Đề giữa HK1 Toán 6, THCS Giảng Võ 2 (phường Giảng Võ) (2026-2027), TL2.1b | giu-nguyen | ve-phai-co-luy-thua | Tìm số tự nhiên x, biết: 4 + 5x = 11<sup>2</sup> − 22. | ans: 19 (3 bước) | có | GOP_SO_VOI_HE_SO |

## `N5.an-o-so-mu` · Tìm x ở số mũ

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Đề trên máy | Ý chính | Dễ nhầm | Mã lỗi |
|---|---|---|---|---|---|---|---|
| TL-N5-11 | Đề giữa HK1 Toán 6, THCS Thiên Lộc (xã Thiên Lộc) (2026-2027), TL3c | giu-nguyen | mot-luy-thua | Tìm số tự nhiên x, biết: 3<sup>x + 1</sup> = 27. | ans: 2 (3 bước) | có | QUEN_TRU_1, CHIA_CO_SO, KHONG_DUA_VE_LUY_THUA |
| TL-N5-12 | Đề HK1 Toán 6, xã Đông Anh (Phòng Văn hóa - Xã hội) (2025-2026), TL2c | giu-nguyen | mot-luy-thua | Tìm số tự nhiên x, biết: 7<sup>2x − 6</sup> = 49. | ans: 4 (4 bước) | có | NHAN_THAY_CHIA, TRU_THAY_CHIA |
| TL-N5-13 | Đề giữa HK1 Toán 6, Trường THCS & THPT Lương Thế Vinh (Hà Nội) (2026-2027), TL2c | giu-nguyen | mot-luy-thua-them-buoc | Tìm số tự nhiên x, biết: 32 − 3 · 2<sup>x</sup> = 3<sup>2</sup> · 2<sup>3</sup> − 8<sup>2</sup>. | ans: 3 (4 bước) | có | CHIA_CO_SO |
| TL-N5-14 | Đề giữa HK1 Toán 6, THCS Giảng Võ 2 (phường Giảng Võ) (2026-2027), TL2.1c | giu-nguyen | tong-luy-thua-cung-co-so | Tìm số tự nhiên x, biết: 3<sup>x</sup> + 3<sup>x + 2</sup> = 270. | ans: 3 (3 bước) | có | CHIA_CO_SO |
| TL-N5-15 | Đề cuối HK1 Toán 6, THCS Nguyễn Bỉnh Khiêm (phường Phúc Lợi) (2025-2026), TL2b | giu-nguyen | tong-luy-thua-cung-co-so | Tìm số tự nhiên x, biết: 2<sup>x − 2</sup> + 2<sup>x</sup> = 10. | ans: 3 (4 bước) | có | QUEN_CONG_2 |

## `N5.an-o-co-so` · Tìm x ở cơ số (biểu thức chứa x được nâng lũy thừa)

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Đề trên máy | Ý chính | Dễ nhầm | Mã lỗi |
|---|---|---|---|---|---|---|---|
| TL-N5-16 | Đề cuối HK1 Toán 6, THCS Ái Mộ (phường Bồ Đề) (2025-2026), TL2c | giu-nguyen | truc-tiep | Tìm số tự nhiên x, biết: (x − 1)<sup>3</sup> = 27. | ans: 4 (2 bước) | có | CHIA_CHO_SO_MU, TRU_THAY_CONG |
| TL-N5-17 | Đề giữa HK1 Toán 6, THCS Chu Văn An (phường Thanh Liệt) (2026-2027), TL2b | giu-nguyen | x-mu | Tìm số tự nhiên x, biết: x<sup>3</sup> + 18 = 3<sup>2</sup> · 5. | ans: 3 (3 bước) | có | CHIA_CHO_SO_MU |
| TL-N5-18 | Đề kiểm tra học kì I Toán 6, THCS Phúc Diễn (Bắc Từ Liêm) (2024-2025), TL2c | giu-nguyen | them-buoc | Tìm số tự nhiên x, biết: (2x − 1)<sup>3</sup> − 21 = 104. | ans: 3 (4 bước) | có | TRU_THAY_CONG, NHAN_THAY_CHIA |
| TL-N5-19 | Đề giữa HK1 Toán 6, THCS Hoài Đức (Hà Nội) (2026-2027), TL2.1b | giu-nguyen | them-buoc | Tìm số tự nhiên x, biết: 150 − 2 · (x + 1)<sup>3</sup> = 22. | ans: 3 (4 bước) | có | NHAM_SO_MU, TRU_THAY_CONG |
| TL-N5-20 | Đề giữa HK1 Toán 6, THCS Thiên Lộc (xã Thiên Lộc) (2026-2027), TL3d | giu-nguyen | them-buoc | Tìm số tự nhiên x, biết: 13 · (x − 2)<sup>4</sup> = 208. | ans: 4 (3 bước) | có | CHIA_CHO_SO_MU, TRU_THAY_CONG |

## Vấn đề mở

1. TL-N1-02 (M = {x ∈ N | −4 < x ≤ 5}, đề cuối HK1) có số âm: nếu em luyện N1 ở đầu năm (chưa học số nguyên) thì engine nên cho câu này sau cùng hoặc chỉ mở sau khi học Z1.
2. ~~TL-N1-04~~ (đã xử lý vòng 2, 17/12): bỏ hai phương án chỉ khác dấu phẩy (chỉ sai theo quy ước, mâu thuẫn với ô tập nhận cả dấu phẩy); phương án sai giờ là lỗi thật: M = {0; 2; 4} (nhầm chẵn/lẻ), M = {1; 2; 3; 4; 5} (bỏ điều kiện lẻ), M = (1; 3; 5) (ngoặc tròn).
3. N2.chia-lam-tron: ô “Số dư (đồng)” ở bước dẫn chỉ nhận số dư theo đồng (4000, 13 000…); em chia gọn 100 : 6 và gõ số dư 4 (nghìn đồng) sẽ bị chấm sai ở bước đó. Có thể thêm chap_nhan dạng nghìn đồng nếu thấy em hay gõ vậy.
4. N2.nhom-so-hang TL-N2-03, TL-N2-04 (chọn cách nhóm): phương án tính lần lượt cho đúng giá trị nhưng chấm sai, như N2-01 của bài chẩn đoán. Nếu founder muốn tự luyện chỉ chấm kết quả thì đổi hai câu này sang đáp số.
5. N3.nhan-chia-cung-co-so TL-N3-08 (5⁹ · 25) cùng bẫy và gần số với chẩn đoán N3-01 (5¹⁰ · 25): khác số liệu, nhưng em đã xem lời giải N3-01 có thể làm theo trí nhớ. Nếu muốn khác hẳn, đổi sang an-co-so với cơ số khác (ví dụ 3⁷ · 27).
6. N4.mot-tang TL-N4-05 và N4.nhieu-tang TL-N4-07, N2.thua-so-chung TL-N2-09: ý chính không có đáp án sai mang mã (lỗi hay gặp làm biểu thức không tính được trong N); lỗi chỉ đo ở bước dẫn.
7. Các câu choice dễ nhầm (TL-N1-06, 09, 10, 18, 19) giữ 4 lựa chọn của đề gốc (mỗi phương án sai một lỗi), đoán trúng 25%; engine đã tính GUESS choice = 0,3 nên vẫn dùng được, nhưng cần ít nhất một câu ans dễ nhầm trong mỗi dạng N1 để xác nhận thạo (đã có: TL-N1-01, 11, 16, 20…).
8. Ô lũy thừa (N3.nhan-chia-cung-co-so, bước “viết dưới dạng lũy thừa” ở N5.an-o-so-mu) cần nút ^ như bài chẩn đoán N3-01; em gõ giá trị số (ví dụ 28561 thay cho 13⁴) bị chấm sai, không có mã riêng.
9. Đã giải mù vòng 1 (17/12): khớp đáp án 100%. Vòng 2 sửa thiết kế: TL-N2-11 (ô trả lời ghi "nghìn đồng" như dữ kiện, nhận "670 nghìn đồng", "670 000 đồng"; gõ 670000 không kèm đơn vị là NHAM_DON_VI), TL-N2-12 (tách hai ý: chọn thừa/thiếu/vừa đủ rồi gõ số tiền), TL-N1-04 (xem mục 2). Mỗi câu sửa có trường `sua_vong`.
10. Trường `buoc[].dap_an_sai` và `y[].don_vi`, `nhan_o` dùng cùng tên với bài chẩn đoán (build.mjs của chẩn đoán đọc được); web tự luyện lớp 6 chưa có, người làm web cần map `buoc` sang `steps` (ask, kind, ans, acc, errs, hint = goi_y, show).
