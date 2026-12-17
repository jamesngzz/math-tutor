# Ngân hàng tự luyện theo dạng · nhóm x (các dạng còn thiếu) · Toán 6 HK1

Soạn 17/12/2026 theo `toan6/bank/tuluyen/BRIEF.md`. Dữ liệu: `x.json` (90 câu, 18 dạng × 5 câu, 84 câu dễ nhầm, mỗi dạng ≥ 2). Script soạn, tự giải và chấm thử: `/tmp/tl6-x/` (`lib.py`, `n34.py`, `cx.py`, `cx2.py`, `d12.py`, `d3.py`, `t1.py`, `grade.mjs`, `render.mjs`, `finalize.py`).

Trước khi soạn đã kiểm: không dạng nào trong 18 dạng được giao có câu trong `n.json`, `c.json`, `h.json`, nên soạn đủ cả 18. Mã câu nối tiếp số đã dùng ở n/c/h (ví dụ TL-N3-11…15, TL-C1-31…35); D1, D2, D3, T1 bắt đầu từ 01.

## Cách soạn
- Mỗi câu ghi `nguon` (nguyên văn + URL chép từ `research/de.json`, kèm `de_idx`, `dang_khop`). Không lấy câu gốc của 4 đề luyện (de_idx 0, 4, 8, 14) – `lib.py` chặn bằng assert. Dạng có câu trong `khop` (N4.ly-thuyet, C3.khang-dinh, C5.phan-so-toi-gian, C6.nc-bc-chia-du, D1, D2) lấy nguồn từ `khop`. Dạng chưa gặp trong 37 đề (N3.so-sanh-luy-thua, C1.chia-co-du, C6.mau-chung, C7.bc-du-thieu, C7.bcnn-chu-ki, D3.*) và dạng ngang T1 lấy câu đề thật gần nhất, `quan_he: phat-trien`, lý do ở `da_doi` và `nguon.ghi_chu`.
- Không trùng số liệu với bài chẩn đoán và đề luyện: script so tập số của từng câu với `bank/chandoan/*.json`, `bank/de/*.json`; bốn câu T1 trùng đề với câu chẩn đoán (TB3-01, B3-03, TB0-02, B4-04) đã đổi số (`doi-so`). Các câu D1/D2 tránh bộ hình của KCH-D1/D2 (ví dụ TL-D2-01 không dùng lại bộ tên hình của KCH-D2-04; TL-D1-04 không dùng câu con bướm của đề luyện D1).
- Mỗi câu một ý chính; `buoc` 2–4 bước, bước cuối là chính câu hỏi; `goi_y` không chứa kết quả. Câu hỏi không xưng hô, không lời nhắc cách gõ (A10); chữ thì chọn; không máy tính cầm tay; không dùng kiến thức ngoài lớp 6 (so sánh lũy thừa đưa về cùng cơ số/số mũ bằng nhân lũy thừa cùng cơ số, không dùng (aᵐ)ⁿ).
- Dễ nhầm: làm theo `loi_hay_gap` của dạng ra đúng một đáp án sai đã ghi (ví dụ so số mũ → 2⁵ > 6²; nhân hai mẫu → 48; thiếu mà trừ → 242; lật một nếp → 8 cm²; tích bằng 0 chỉ một trường hợp → "Vậy x = 6").

## Thiết kế cho máy ở các dạng hình và trình bày
- **D1, D2**: chọn nhiều hình/chữ/biển báo vẽ bằng nét toạ độ (`cac_hinh`), bấm chọn đường là trục (`pick`, có nút "Không có đường nào"), bấm chọn điểm là tâm / điểm đối xứng trên lưới (`pick`), gõ số trục, gõ độ dài. D1.hinh-co-truc, D1.so-truc, D2.hinh-co-tam dùng lại bản nháp `/tmp/tl6-h/hd.py` của người soạn h.json (chưa từng ghi vào h.json), đã soát lại: đổi nguồn câu đề luyện, đổi quan hệ, đổi bộ hình trùng chẩn đoán.
- **D3.hoan-thien-hinh** (`do_tren_may: khong` trong dang.json): làm được trên máy bằng 3 cách, không có ý "vẽ vào vở": chọn hình đã vẽ thêm đúng (choice, trục ngang/trục đứng, phần cho cách trục một cột), bấm chọn điểm đối xứng của một đỉnh qua d (pick), đếm số ô cần tô thêm / số ô của hình hoàn thiện với một hoặc hai trục (gõ số). Ô của hình vẽ bằng viền đậm trên lưới (renderer không tô màu).
- **D3.gap-cat**: chọn hình khi mở giấy (choice, `cac_hinh`), tính diện tích hình nhận được, đếm số lỗ khi gấp tư. Tờ giấy đã gấp vẽ hình chữ nhật, cạnh nằm trên nếp gấp vẽ nét đứt.
- **T1** (dạng ngang, `do_tren_may: khong`): lời giải của một bạn đặt ở trường `bang` (`cot` = Dòng / Lời giải, `dong` = các dòng) vì `build.mjs` của tự luyện chỉ chuyển `de`, `hinh`, `bang` sang web. Ý chính là chọn loại lỗi trong bảng 6 loại của Phần 3 chẩn đoán (`tb.json` → `quy_uoc.loai`) hoặc "Lời giải đủ điểm"; T1.hinh-don-vi có 3 câu chọn đơn vị cho một dòng tính (K6 + chọn đơn vị); T1.tim-x-ket-luan có 2 câu chọn dòng kết luận đúng và 1 câu chọn dòng sai đầu tiên. Mỗi dạng có một lời giải đủ điểm (đo bắt lỗi thừa).
- Không dạng nào phải bỏ qua.

## Tự kiểm
- Mọi đáp án và đáp án sai tính lại bằng script (vét cạn, gcd/lcm, mô phỏng gấp/lật tập ô, phản xạ toạ độ), ghi trong `kiem_tra`.
- Chấm thử mọi ý và mọi bước bằng `gradeY6` thật của `toan6/web/src/bank6.js` (`/tmp/tl6-x/grade.mjs`): 993 lần chấm, 0 lỗi (đáp án, mọi `chap_nhan` đúng; mọi đáp án sai ra đúng mã; đáp án sai không trùng nhau/không trùng đáp án đúng; đáp án ý chọn nằm trong phương án; bước cuối = câu hỏi; bước nào cũng có `goi_y`).
- Hình: kiểm chữ đè nét bằng `check_fig` (mô phỏng `figPts`) và xem ảnh render bằng chính `figPts` của `toan9/web/src/diag.js` (`/tmp/tl6-x/sheet-*.png`). Đã sửa: nhãn trục d đè nét (đổi thành tên điểm đầu trục), lưới bị cắt (thêm điểm ẩn ở góc lưới), điểm A, O, B, C trên lưới không có chấm (thêm vòng tròn nhỏ), tên O ở giao hai đường chéo đè nét (đặt nhãn O ngay dưới giao điểm), cạnh phần cắt trùng nếp gấp vẽ nét liền (bỏ cạnh đó). Còn một cảnh báo không sửa: nhãn O ở TL-D2-08 cách đường chéo 0,66 đơn vị (trên ảnh không chạm nét).
- JSON đọc được; không sửa file nào khác ngoài `x.json`, `x.md`; không chạy git, không chạy `build.mjs` (build ghi ra `web/src/luyen6data.js`, ngoài phần được giao).

## Bảng dạng → câu

### `N3.so-sanh-luy-thua` · So sánh hai lũy thừa; lũy thừa thực tế

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý | Dễ nhầm | Bước |
|---|---|---|---|---|---|---|
| TL-N3-11 | Đề giữa HK1 Toán 6, THCS Chu Văn An (phường Thanh Liệt) 2026–2027, TN4 | phat-trien | so-sanh | choice | có (THEO_SO_MU, DOAN_BANG) | 3 |
| TL-N3-12 | Đề giữa HK1 Toán 6, THCS Giảng Võ 2 (phường Giảng Võ) 2026–2027, TN2 | phat-trien | so-sanh | choice | có (THEO_SO_MU, DOAN_BANG) | 3 |
| TL-N3-13 | Đề giữa HK1 Toán 6, THCS Trịnh Thế Xương 2026–2027, TLN8 | phat-trien | so-sanh | choice | có (THEO_SO_MU, CONG_SO_MU_SAI) | 3 |
| TL-N3-14 | Đề giữa HK1 Toán 6, THCS Chu Văn An (phường Thanh Liệt) 2026–2027, TN4 | phat-trien | thuc-te | ans | có (NHAN_CO_SO_SO_MU, DAO_CO_SO_SO_MU) | 3 |
| TL-N3-15 | Đề kiểm tra cuối học kì 1 Toán 6, THCS Phúc Đồng (Long Biên) 2024–2025, TN3 | phat-trien | thuc-te | ans | có (NHAN_CO_SO_SO_MU, DAO_CO_SO_SO_MU) | 3 |

### `N4.ly-thuyet` · Lý thuyết thứ tự thực hiện phép tính

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý | Dễ nhầm | Bước |
|---|---|---|---|---|---|---|
| TL-N4-11 | Đề giữa HK1 Toán 6, Trường TH và THCS Vân Canh 2026–2027, TN3 | phat-trien | khong-ngoac | order | có (NHAN_TRUOC_LUY_THUA, TRAI_SANG_PHAI_NGUOC) | 2 |
| TL-N4-12 | Đề kiểm tra cuối kì I Toán 6, Phòng GD&ĐT huyện Chương Mỹ 2024–2025, TN4 | phat-trien | nhan-chia-ngang-hang | choice | có (NHAN_TRUOC_CHIA, TRAI_SANG_PHAI_MOI_PHEP) | 3 |
| TL-N4-13 | Đề giữa HK1 Toán 6, Trường TH và THCS Vân Canh 2026–2027, TN3 | phat-trien | luy-thua | choice | có (NHAN_TRUOC_LUY_THUA, LAM_TU_TRAI_SANG_PHAI) | 2 |
| TL-N4-14 | Đề kiểm tra cuối kì I Toán 6, Phòng GD&ĐT huyện Chương Mỹ 2024–2025, TN4 | phat-trien | ngoac-long | choice | có (NGOAC_NGOAI_TRUOC, NHAN_TRUOC_NGOAC) | 2 |
| TL-N4-15 | Đề giữa HK1 Toán 6, Trường TH và THCS Vân Canh 2026–2027, TN3 | phat-trien | khang-dinh | multi | có (NHAN_TRUOC_CHIA, CONG_TRUOC_NHAN) | 2 |

### `C1.chia-co-du` · Phép chia có dư: tìm số bị chia, số dư

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý | Dễ nhầm | Bước |
|---|---|---|---|---|---|---|
| TL-C1-31 | Đề cuối HK1 Toán 6, THCS Ngô Gia Tự (phường Việt Hưng) 2025–2026, TL5 | phat-trien | so-du | ans | có (BO_DU_0, DU_BANG_SO_CHIA) | 3 |
| TL-C1-32 | Đề cuối HK1 Toán 6, THCS Ngô Gia Tự (phường Việt Hưng) 2025–2026, TL5 | phat-trien | tim-so-bi-chia | ans | có (TRU_SO_DU, QUEN_SO_DU) | 2 |
| TL-C1-33 | Đề kiểm tra cuối kì 1 Toán 6, Phòng GD&ĐT Quốc Oai 2024–2025, TL6 | phat-trien | dieu-kien-du | choice | có (DU_LON_HON_SO_CHIA, DU_LON_HON_SO_CHIA_2) | 2 |
| TL-C1-34 | Đề kiểm tra cuối kì 1 Toán 6, Phòng GD&ĐT Quốc Oai 2024–2025, TL6 | phat-trien | thuc-te | choice | có (BO_SO_DU, DEM_LECH_MOT) | 2 |
| TL-C1-35 | Đề giữa HK1 Toán 6, THCS Chu Văn An (phường Thanh Liệt) 2026–2027, TN2 | phat-trien | du-cua-tong | ans | có (DU_LON_HON_SO_CHIA, TRU_HAI_SO_DU) | 3 |

### `C3.khang-dinh` · Khẳng định đúng/sai về số nguyên tố, hợp số

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý | Dễ nhầm | Bước |
|---|---|---|---|---|---|---|
| TL-C3-11 | Đề giữa HK1 Toán 6, THCS Giảng Võ (phường Giảng Võ) 2026–2027, TN4 | phat-trien | chan-le-0-1 | multi | có (MOT_LA_HOP_SO, MOI_SNT_LE) | 3 |
| TL-C3-12 | Đề giữa HK1 Toán 6, Trường THCS & THPT Lương Thế Vinh (Hà Nội) 2026–2027, TN3 | phat-trien | nho-nhat | choice | có (MOT_LA_SNT, MOI_SNT_LE) | 2 |
| TL-C3-13 | Đề giữa HK1 Toán 6, Trường THCS & THPT Lương Thế Vinh (Hà Nội) 2026–2027, TN3 | phat-trien | chan-le | multi | có (MOI_SNT_LE, HOP_SO_LA_CHAN) | 3 |
| TL-C3-14 | Đề giữa HK1 Toán 6, THCS Văn Yên (phường Hà Đông) 2026–2027, TN3 | phat-trien | phan-vi-du | choice | không | 2 |
| TL-C3-15 | Đề giữa HK1 Toán 6, Trường TH & THCS Lê Quý Đôn (xã Sóc Sơn) 2026–2027, TN6 | phat-trien | chan-le-0-1 | ans | có (KHONG_BIET_SO_0, MOT_LA_SNT) | 3 |

### `C5.phan-so-toi-gian` · Rút gọn phân số về tối giản

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý | Dễ nhầm | Bước |
|---|---|---|---|---|---|---|
| TL-C5-21 | Đề cuối HK1 Toán 6, THCS Lý Sơn (phường Việt Hưng) 2025–2026, TN4 | doi-so | rut-gon | ans | có (CHUA_TOI_GIAN, CHUA_TOI_GIAN) | 2 |
| TL-C5-22 | Đề cuối HK1 Toán 6, THCS Lý Sơn (phường Việt Hưng) 2025–2026, TN4 | phat-trien | nhan-biet | multi | có (CHI_THU_UOC_NHO, CHI_THU_UOC_NHO_17) | 3 |
| TL-C5-23 | Đề cuối HK1 Toán 6, THCS Lý Sơn (phường Việt Hưng) 2025–2026, TN4 | phat-trien | phan-tich | ans | có (CHUA_TOI_GIAN, CHUA_TOI_GIAN) | 2 |
| TL-C5-24 | Đề cuối HK1 Toán 6, THCS Lý Sơn (phường Việt Hưng) 2025–2026, TN4 | phat-trien | thuc-te | ans | có (CHUA_TOI_GIAN, CHUA_TOI_GIAN) | 3 |
| TL-C5-25 | Đề cuối HK1 Toán 6, THCS Lý Sơn (phường Việt Hưng) 2025–2026, TN4 | phat-trien | rut-gon | ans | có (CHUA_TOI_GIAN, CHUA_TOI_GIAN) | 3 |

### `C6.mau-chung` · Mẫu chung nhỏ nhất khi quy đồng

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý | Dễ nhầm | Bước |
|---|---|---|---|---|---|---|
| TL-C6-11 | Đề kiểm tra cuối kì 1 Toán 6, Phòng GD&ĐT Quốc Oai 2024–2025, TN4 | phat-trien | hai-mau | ans | có (NHAN_CAC_MAU, LAY_UCLN) | 2 |
| TL-C6-12 | Đề cuối HK1 Toán 6, THCS Ngô Gia Tự (phường Việt Hưng) 2025–2026, TN3 | phat-trien | hai-mau | ans | có (NHAN_CAC_MAU, LAY_UCLN) | 2 |
| TL-C6-13 | Đề kiểm tra cuối kì 1 Toán 6, Phòng GD&ĐT Quốc Oai 2024–2025, TN4 | phat-trien | mau-chia-het | ans | có (NHAN_CAC_MAU, LAY_UCLN) | 2 |
| TL-C6-14 | Đề kiểm tra học kì 1 Toán 6, Trường THCS và THPT M.V. Lô-mô-nô-xốp (Nam Từ Liêm) 2024–2025, TN5 | phat-trien | ba-mau | ans | có (NHAN_CAC_MAU, MU_NHO_NHAT) | 3 |
| TL-C6-15 | Đề kiểm tra cuối học kì 1 Toán 6, THCS Phúc Đồng (Long Biên) 2024–2025, TN5 | phat-trien | tu-moi | ans | có (GIU_NGUYEN_TU, NHAN_THUA_SO_PHU_SAI) | 3 |

### `C6.nc-bc-chia-du` · Nâng cao: số chia cho các số có dư khác nhau

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý | Dễ nhầm | Bước |
|---|---|---|---|---|---|---|
| TL-C6-16 | Đề kiểm tra cuối học kì 1 Toán 6, THCS Phúc Đồng (Long Biên) 2024–2025, TL5 | giu-nguyen | nhan-de-cung-du | ans | có (LAY_BCNN, QUEN_CHIA_2) | 3 |
| TL-C6-17 | Đề kiểm tra cuối học kì 1 Toán 6, THCS Phúc Đồng (Long Biên) 2024–2025, TL5 | phat-trien | thieu-cung | ans | có (TRU_THAY_CONG, LAY_BCNN) | 3 |
| TL-C6-18 | Đề kiểm tra cuối học kì 1 Toán 6, THCS Phúc Đồng (Long Biên) 2024–2025, TL5 | phat-trien | du-cung | ans | có (CONG_THAY_TRU, LAY_BCNN) | 3 |
| TL-C6-19 | Đề kiểm tra cuối học kì 1 Toán 6, THCS Phúc Đồng (Long Biên) 2024–2025, TL5 | phat-trien | du-khac-nhau | ans | có (LAY_BCNN, CONG_THAY_TRU) | 3 |
| TL-C6-20 | Đề kiểm tra cuối học kì 1 Toán 6, THCS Phúc Đồng (Long Biên) 2024–2025, TL5 | phat-trien | thieu-cung | ans | có (TRU_THAY_CONG, LAY_BCNN) | 3 |

### `C7.bc-du-thieu` · Bài lời văn BC ± r (xếp hàng thừa/thiếu)

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý | Dễ nhầm | Bước |
|---|---|---|---|---|---|---|
| TL-C7-11 | Đề cuối HK1 Toán 6, THCS Ái Mộ (phường Bồ Đề) 2025–2026, TL3 | phat-trien | thua | ans | có (CONG_THAY_TRU, QUEN_PHAN_THUA) | 3 |
| TL-C7-12 | Đề cuối HK1 Toán 6, THCS Lý Sơn (phường Việt Hưng) 2025–2026, TL3 | phat-trien | thieu | ans | có (TRU_THAY_CONG, QUEN_PHAN_THIEU) | 3 |
| TL-C7-13 | Đề cuối HK1 Toán 6, THCS Tân Triều 2025–2026, TL3 | phat-trien | thua-them-chia-het | ans | có (CONG_THAY_TRU, BO_DIEU_KIEN_7) | 3 |
| TL-C7-14 | Đề cuối HK1 Toán 6, THCS Giang Biên (phường Việt Hưng) 2025–2026, TL4 | phat-trien | thieu | ans | có (TRU_THAY_CONG, QUEN_PHAN_THIEU) | 3 |
| TL-C7-15 | Đề HK1 Toán 6, xã Đông Anh (Phòng Văn hóa - Xã hội) 2025–2026, TL4.1 | phat-trien | lap-luan | choice | có (CONG_THAY_TRU, QUEN_PHAN_THUA) | 2 |

### `C7.bcnn-chu-ki` · Bài lời văn BCNN chu kì (đèn nháy, xe buýt gặp lại)

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý | Dễ nhầm | Bước |
|---|---|---|---|---|---|---|
| TL-C7-16 | Đề kiểm tra học kì 1 Toán 6, THCS Phan Đình Giót (Thanh Xuân) 2024–2025, TL3 | phat-trien | hai-chu-ki | ans | có (CONG_CHU_KI, LAY_UCLN) | 2 |
| TL-C7-17 | Đề cuối HK1 Toán 6, THCS Ái Mộ (phường Bồ Đề) 2025–2026, TL3 | phat-trien | ba-chu-ki | ans | có (CONG_CHU_KI, NHAN_CHU_KI) | 2 |
| TL-C7-18 | Đề cuối HK1 Toán 6, THCS Tân Triều 2025–2026, TL3 | phat-trien | thoi-diem | choice | có (CONG_CHU_KI, LAY_UCLN) | 3 |
| TL-C7-19 | Đề kiểm tra học kì 1 Toán 6, Trường THCS và THPT M.V. Lô-mô-nô-xốp (Nam Từ Liêm) 2024–2025, TL3.2 | phat-trien | dem-so-lan | ans | có (TINH_CA_LAN_DAU, CONG_CHU_KI) | 3 |
| TL-C7-20 | Đề HK1 Toán 6, xã Đông Anh (Phòng Văn hóa - Xã hội) 2025–2026, TL4.1 | phat-trien | banh-rang | ans | có (TRA_LOI_SO_RANG, NHAM_BANH_RANG) | 2 |

### `D1.hinh-co-truc` · Chọn hình có/không có trục đối xứng

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý | Dễ nhầm | Bước |
|---|---|---|---|---|---|---|
| TL-D1-01 | Đề cuối HK1 Toán 6, THCS Tân Triều 2025–2026, TN8 | phat-trien |  | multi | có (BINH_HANH_CO_TRUC, THANG_CAN_KHONG_TRUC) | 3 |
| TL-D1-02 | Đề kiểm tra cuối kì 1 Toán 6, Phòng GD&ĐT Quốc Oai 2024–2025, TN8 | giu-nguyen |  | multi | có (TRUC_CHI_DOC_NGANG, CHI_XET_MUI_TEN) | 3 |
| TL-D1-03 | Đề cuối HK1 Toán 6, THCS Hát Môn (xã Hát Môn) 2025–2026, TN6 | phat-trien |  | multi | có (NHAM_TAM_LA_TRUC, CHI_TRUC_DOC) | 3 |
| TL-D1-04 | Đề cuối HK1 Toán 6, THCS Phúc Đồng (phường Phúc Lợi) 2025–2026, TN7 | phat-trien |  | multi | có (XOAY_LA_CO_TRUC, BINH_HANH_CO_TRUC) | 3 |
| TL-D1-05 | Đề kiểm tra học kỳ I Toán 6, THCS Ngô Sĩ Liên (Hoàn Kiếm) 2024–2025, TN8 | giu-nguyen |  | multi | không | 2 |

### `D1.so-truc` · Số trục đối xứng của một hình; chỉ ra trục

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý | Dễ nhầm | Bước |
|---|---|---|---|---|---|---|
| TL-D1-06 | Đề kiểm tra học kì 1 Toán 6, Trường Ban Mai (Ban Mai School) 2024–2025, TN6 | giu-nguyen |  | ans | có (LUC_GIAC_3_TRUC, HAI_TRUC) | 3 |
| TL-D1-07 | Đề kiểm tra cuối kì I Toán 6, Phòng GD&ĐT huyện Chương Mỹ 2024–2025, TN11 | phat-trien |  | ans | có (VUONG_2_TRUC, MOT_TRUC) | 3 |
| TL-D1-08 | Đề cuối HK1 Toán 6, THCS Ái Mộ (phường Bồ Đề) 2025–2026, TN7 | phat-trien |  | multi | có (CHEO_HCN_LA_TRUC, LUC_GIAC_3_TRUC) | 3 |
| TL-D1-09 | Đề kiểm tra học kì 1 Toán 6, Trường Ban Mai (Ban Mai School) 2024–2025, TL7 | phat-trien |  | pick | có (CHI_TRUC_DOC, QUA_TAM_LA_TRUC) | 3 |
| TL-D1-10 | Đề kiểm tra học kỳ I Toán 6, THCS Ngô Sĩ Liên (Hoàn Kiếm) 2024–2025, TL4b | phat-trien |  | multi | có (VUONG_2_TRUC, BINH_HANH_CO_TRUC) | 3 |

### `D2.hinh-co-tam` · Chọn hình/chữ có/không có tâm đối xứng

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý | Dễ nhầm | Bước |
|---|---|---|---|---|---|---|
| TL-D2-01 | Đề kiểm tra học kì I Toán 6, THCS Phúc Diễn (Bắc Từ Liêm) 2024–2025, TN7 | phat-trien |  | multi | có (THANG_CAN_CO_TAM, TAM_GIAC_DEU_CO_TAM) | 3 |
| TL-D2-02 | Đề cuối HK1 Toán 6, THCS Ái Mộ (phường Bồ Đề) 2025–2026, TN8 | phat-trien |  | multi | có (NHAM_TRUC_LA_TAM, CHI_XET_TRUC) | 3 |
| TL-D2-03 | Đề cuối HK1 Toán 6, THCS Hát Môn (xã Hát Môn) 2025–2026, TN12 | phat-trien |  | multi | có (TRUC_LA_TAM, TAM_GIAC_CO_TAM) | 3 |
| TL-D2-04 | Đề cuối HK1 Toán 6, THCS Hát Môn (xã Hát Môn) 2025–2026, TL3.1 | phat-trien |  | pick | không | 2 |
| TL-D2-05 | Đề kiểm tra cuối học kì 1 Toán 6, THCS Phúc Đồng (Long Biên) 2024–2025, TN7 | phat-trien |  | multi | có (SAO_CO_TAM, KHONG_TRUC_NEN_KHONG_TAM) | 3 |

### `D2.tam-la-trung-diem` · Tâm đối xứng là trung điểm: tính độ dài

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý | Dễ nhầm | Bước |
|---|---|---|---|---|---|---|
| TL-D2-06 | Đề kiểm tra học kì I Toán 6, THCS Phúc Diễn (Bắc Từ Liêm) 2024–2025, TN6 | doi-so | doan-thang | ans | có (GAP_DOI, BANG_AB) | 2 |
| TL-D2-07 | Đề kiểm tra học kì I Toán 6, THCS Phúc Diễn (Bắc Từ Liêm) 2024–2025, TN6 | phat-trien | giao-duong-cheo | ans | có (BANG_DUONG_CHEO, GAP_DOI) | 2 |
| TL-D2-08 | Đề kiểm tra học kì I Toán 6, THCS Phúc Diễn (Bắc Từ Liêm) 2024–2025, TN6 | phat-trien | giao-duong-cheo | ans | có (BANG_OA, CONG_OA_OB) | 2 |
| TL-D2-09 | Đề kiểm tra học kì I Toán 6, THCS Phúc Diễn (Bắc Từ Liêm) 2024–2025, TN6 | phat-trien | luoi | pick | có (NHAM_TRUC_DOC, NHAM_TRUC_NGANG) | 3 |
| TL-D2-10 | Đề kiểm tra học kì I Toán 6, THCS Phúc Diễn (Bắc Từ Liêm) 2024–2025, TN6 | phat-trien | tia-so | ans | có (NUA_DO_DAI, TONG_VI_TRI) | 3 |

### `D3.hoan-thien-hinh` · Hoàn thiện hình để nhận d làm trục (lưới ô vuông)

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý | Dễ nhầm | Bước |
|---|---|---|---|---|---|---|
| TL-D3-01 | Đề kiểm tra học kì 1 Toán 6, THCS Ngọc Lâm (Long Biên) 2024–2025, TN8 | phat-trien |  | choice | có (TINH_TIEN_THAY_LAT, LAT_HAI_CHIEU) | 2 |
| TL-D3-02 | Đề kiểm tra học kì 1 Toán 6, THCS Ngọc Lâm (Long Biên) 2024–2025, TN8 | phat-trien |  | pick | có (DEM_TU_MEP, LECH_O) | 2 |
| TL-D3-03 | Đề kiểm tra học kì 1 Toán 6, THCS Ngọc Lâm (Long Biên) 2024–2025, TN8 | phat-trien |  | ans | có (DEM_CA_O_DA_CO, BO_SOT_O_BEN_PHAI) | 2 |
| TL-D3-04 | Đề kiểm tra học kì 1 Toán 6, THCS Ngọc Lâm (Long Biên) 2024–2025, TN8 | phat-trien |  | ans | có (CHI_LAT_MOT_TRUC, QUEN_GOC_DOI_DIEN) | 3 |
| TL-D3-05 | Đề kiểm tra học kì 1 Toán 6, Trường THCS và THPT M.V. Lô-mô-nô-xốp (Nam Từ Liêm) 2024–2025, TN6 | phat-trien |  | choice | có (DAN_SAT_TRUC, TINH_TIEN_THAY_LAT) | 2 |

### `D3.gap-cat` · Gấp, cắt giấy

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý | Dễ nhầm | Bước |
|---|---|---|---|---|---|---|
| TL-D3-06 | Đề cuối HK1 Toán 6, THCS Ngô Gia Tự (phường Việt Hưng) 2025–2026, TN6 | phat-trien |  | choice | có (KHONG_MO, TINH_TIEN) | 2 |
| TL-D3-07 | Đề cuối HK1 Toán 6, THCS Ngô Gia Tự (phường Việt Hưng) 2025–2026, TN6 | phat-trien |  | ans | có (KHONG_NHAN_DOI, NHAN_DOI_HAI_CHIEU) | 2 |
| TL-D3-08 | Đề kiểm tra học kì 1 Toán 6, Trường THCS và THPT M.V. Lô-mô-nô-xốp (Nam Từ Liêm) 2024–2025, TN6 | phat-trien |  | ans | có (CHI_LAT_MOT_NEP, KHONG_MO) | 2 |
| TL-D3-09 | Đề kiểm tra học kì 1 Toán 6, Trường THCS và THPT M.V. Lô-mô-nô-xốp (Nam Từ Liêm) 2024–2025, TN6 | phat-trien |  | ans | có (KHONG_MO, CHI_LAT_MOT_NEP) | 2 |
| TL-D3-10 | Đề kiểm tra học kì 1 Toán 6, THCS Ngọc Lâm (Long Biên) 2024–2025, TN8 | phat-trien |  | choice | không | 2 |

### `T1.loi-van-uc-bc` · Trình bày bài lời văn ƯC/BC

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý | Dễ nhầm | Bước |
|---|---|---|---|---|---|---|
| TL-T1-01 | Đề cuối HK1 Toán 6, THCS Tân Triều 2025–2026, TL3 | doi-so | thieu-lap-luan | choice | có (KHONG_THAY_THIEU_LAP_LUAN, NHAM_TINH_SAI) | 2 |
| TL-T1-02 | Đề kiểm tra học kì 1 Toán 6, THCS Phan Đình Giót (Thanh Xuân) 2024–2025, TL3 | doi-so | khong-doi-chieu | choice | có (KET_LUAN_THAY_DOI_CHIEU, NHAM_TINH_SAI) | 2 |
| TL-T1-03 | Đề kiểm tra học kỳ I Toán 6, THCS Ngô Sĩ Liên (Hoàn Kiếm) 2024–2025, TL3 | giu-nguyen | thieu-ket-luan | choice | có (KHONG_THAY_THIEU_KET_LUAN, NHAM_LAP_LUAN) | 3 |
| TL-T1-04 | Đề giữa HK1 Toán 6, Trường TH&THCS Tiên Dương (phân hiệu THCS) 2026–2027, TL4a | doi-so | khong-goi-an | choice | có (NHAM_LAP_LUAN, KHONG_THAY_THIEU_GOI_AN) | 2 |
| TL-T1-05 | Đề cuối HK1 Toán 6, THCS Phúc Đồng (phường Phúc Lợi) 2025–2026, TL3.2 | giu-nguyen | du-diem | choice | không | 2 |

### `T1.hinh-don-vi` · Trình bày bài hình thực tế: câu dẫn, đơn vị

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý | Dễ nhầm | Bước |
|---|---|---|---|---|---|---|
| TL-T1-06 | Đề giữa HK1 Toán 6, Trường TH & THCS Lê Quý Đôn (xã Sóc Sơn) 2026–2027, TL4a | giu-nguyen | chon-don-vi | choice | có (DIEN_TICH_GHI_M, SAI_DON_VI_GOC) | 2 |
| TL-T1-07 | Đề cuối HK1 Toán 6, THCS Tân Triều 2025–2026, TN7 | phat-trien | chon-don-vi | choice | có (CHU_VI_GHI_M2, SAI_DON_VI_GOC) | 2 |
| TL-T1-08 | Đề giữa HK1 Toán 6, THCS Thiên Lộc (xã Thiên Lộc) 2026–2027, TL5b | doi-so | chon-don-vi | choice | có (SO_GACH_GHI_DM2, SO_GACH_GHI_M2) | 2 |
| TL-T1-09 | Đề kiểm tra học kì 1 Toán 6, Trường Ban Mai (Ban Mai School) 2024–2025, TL4b | phat-trien | ket-luan-lech | choice | có (NHAM_DON_VI, KHONG_THAY_KET_LUAN_LECH) | 2 |
| TL-T1-10 | Đề kiểm tra học kì I Toán 6, THCS Phúc Diễn (Bắc Từ Liêm) 2024–2025, TN8 | phat-trien | sai-don-vi | choice | có (NHAM_TINH_SAI, KHONG_THAY_SAI_DON_VI) | 2 |

### `T1.tim-x-ket-luan` · Trình bày tìm x, tính toán: dòng biến đổi, kết luận, xét trường hợp

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý | Dễ nhầm | Bước |
|---|---|---|---|---|---|---|
| TL-T1-11 | Đề cuối HK1 Toán 6, THCS Ngọc Lâm (phường Bồ Đề) 2025–2026, TL2c | doi-so | tich-bang-0 | choice | có (CHI_MOT_TRUONG_HOP, BO_DAU_AM) | 2 |
| TL-T1-12 | Đề HK1 Toán 6, xã Đông Anh (Phòng Văn hóa - Xã hội) 2025–2026, TL2b | phat-trien | doi-chieu-tap-so | choice | có (KHONG_DOI_CHIEU_TAP_SO, LOAI_NHAM_NGHIEM) | 3 |
| TL-T1-13 | Đề cuối HK1 Toán 6, THCS Giang Biên (phường Việt Hưng) 2025–2026, TL3b | phat-trien | thieu-ket-luan | choice | có (KHONG_THAY_THIEU_KET_LUAN, NHAM_TINH_SAI) | 2 |
| TL-T1-14 | Đề kiểm tra học kì 1 Toán 6, THCS Ngọc Lâm (Long Biên) 2024–2025, TN6 | phat-trien | bo-ngoac | choice | có (BO_NGOAC_KHONG_DOI_DAU, NHAM_DONG_HE_QUA) | 2 |
| TL-T1-15 | Đề HK1 Toán 6, xã Đông Anh (Phòng Văn hóa - Xã hội) 2025–2026, TL2a | phat-trien | du-diem | choice | không | 2 |
## Vấn đề mở
1. **Phân số ở ô gõ (C5.phan-so-toi-gian)**: máy chấm so nguyên văn trước, sau đó so GIÁ TRỊ; một phân số bằng đáp án nhưng chưa tối giản mà không có trong `dap_an_sai` sẽ bị chấm đúng. Đã liệt kê đủ mọi phân số nhận được khi rút gọn dở dang (chia cho một ước chung chưa lớn nhất); riêng phân số bằng đáp án mà không nhận được theo cách đó (ví dụ 12/16 ở câu 90/120) vẫn bị chấm đúng. Cùng hạn chế với câu chẩn đoán C5-03. Nên thêm kiểu chấm `phan-so-toi-gian` cho ô phân số.
2. **T1 hiển thị lời giải qua `bang`**: web tự luyện cần hiện bảng hai cột (đã có `bangHTML` trong `luyen6.js`). Chưa xem trên trình duyệt. Ý chọn loại lỗi có 7 phương án dài (bảng 6 loại + đủ điểm), giống Phần 3.
3. **D2.tam-la-trung-diem**: lỗi "thiếu đơn vị" của đề giấy không đo được trên máy (đơn vị hiện sẵn cạnh ô); câu T1.hinh-don-vi đo đơn vị thay.
4. **D3, C6.mau-chung, C7.bc-du-thieu, C7.bcnn-chu-ki, N3.so-sanh-luy-thua, C1.chia-co-du** chưa gặp trong 37 đề (chỉ có trong đề cương Giảng Võ 2 hoặc manh.json): cả 5 câu mỗi dạng là `phat-trien`. Đối chiếu lại khi có đề HK1 2026–2027 (~05/01/2027).
5. **D3.gap-cat**: hình bông tuyết/hoa văn khi gấp nhiều lần chưa làm (cần hình phức tạp); chỉ dùng gấp đôi, gấp tư.
6. ~~TL-N4-13~~ (đã xử lý vòng 2, 17/12): phương án "7 + 2" thay bằng "100 − 7" (làm từ trái sang phải, mã LAM_TU_TRAI_SANG_PHAI).
7. Đã giải mù vòng 1 (17/12, khớp đáp án 100%). Vòng 2 sửa thiết kế (mỗi câu có trường `sua_vong`): TL-T1-13, TL-T1-15 (viết đủ bước trung gian; barem chung ghi trong `kiem_tra`, xem mục 8), TL-C1-31 (ý chính đổi thành "Có bao nhiêu số dư khác nhau có thể xảy ra?" — đáp án 7; lỗi "dư từ 1 đến 7" cũng ra 7 nên chỉ bắt ở bước dẫn), TL-D3-01 (dời mọi hình lên 1 ô, lưới 5 × 7, Hình D không còn tràn lưới), TL-N4-13 (mục 6), TL-T1-06 (bỏ "a)" thừa). Soát đơn vị: các câu D3.gap-cat hỏi độ dài/diện tích đã có `don_vi` (cm, cm²).
8. **Barem chung T1 tìm x** (TL-T1-11…15): mỗi dòng biến đổi phải đúng; phải có dòng kết luận bắt đầu bằng "Vậy …" (không có → "Thiếu kết luận"); đề hỏi x ∈ N mà kết quả là số tự nhiên thì không bắt viết dòng đối chiếu riêng (chỉ tính "Không đối chiếu" khi có giá trị phải loại); bỏ bước trung gian không tính lỗi, nhưng lời giải mẫu viết đủ bước để em khỏi nghi. TL-T1-11, 12, 14 đã soát theo barem: nhất quán, không sửa.
