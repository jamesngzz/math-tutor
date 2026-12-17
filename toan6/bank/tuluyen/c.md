# Ngân hàng tự luyện theo dạng · khối C (chia hết, ƯC, BC) · Toán 6 HK1

Soạn 16/12/2026 theo `toan6/bank/tuluyen/BRIEF.md`. Dữ liệu: `c.json` (95 câu, 19 dạng). Script tự giải và chấm thử: `/tmp/tl6-c/` (`c1.py` … `c7.py`, `grade.mjs`).

## Cách soạn

- Mỗi câu lấy từ một câu đề thật trong `khop` của dạng (`nguon.nguyen_van` + URL từ `de.json`). `giu-nguyen` khi số liệu chưa có trong bài chẩn đoán và đề luyện; `doi-so` khi trùng số liệu chẩn đoán/đề luyện hoặc cần để mỗi lỗi ra một đáp số riêng; `phat-trien` khi dạng có ít câu gốc (ghi lý do ở `da_doi`).
- Mỗi câu một ý chính; các bước trung gian đặt ở `buoc` (2–4 bước, bước cuối là chính câu hỏi), `goi_y` không chứa kết quả (D-014).
- Dạng nâng cao: chứng minh đưa về điền giá trị trung gian (K8: số số hạng, cách nhóm, hệ số khử n, số dư) hoặc sắp xếp các dòng lời giải (K5).
- Câu hỏi không xưng hô, không ghi lời nhắc cách gõ riêng (A10); chỗ cần chữ thì chọn; không dùng máy tính cầm tay.

## Bảng dạng → câu

### `C1.uoc-boi` · Ước và bội của một số

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý chính | Dễ nhầm | Số bước |
|---|---|---|---|---|---|---|
| TL-C1-01 | Đề giữa HK1 Toán 6, Trường TH & THCS Lê Quý Đôn (xã Sóc Sơn) 2026-2027, Câu 4 | phat-trien | chon-uoc-boi | multi | có: QUEN_A_LA_UOC, QUEN_1_LA_UOC | 2 |
| TL-C1-02 | Đề giữa HK1 Toán 6, THCS Giảng Võ (phường Giảng Võ) 2026-2027, Câu 5 | doi-so | dem-uoc-boi | ans | có: QUEN_0_LA_BOI, CHAN_LA_BOI_4 | 2 |
| TL-C1-03 | Đề giữa HK1 Toán 6, THCS Giảng Võ 2 (phường Giảng Võ) 2026-2027, Câu 4 | doi-so | dem-uoc-boi | ans | có: DEM_TRUNG_UOC, QUEN_1_VA_A | 2 |
| TL-C1-04 | Đề giữa HK1 Toán 6, THCS Phú Diễn – Phân hiệu 2 (phường Phú Diễn) 2026-2027, Câu 4 | doi-so | viet-tap | ans | có: BOI_BAT_DAU_TU_A, DAO_CHIEU_UOC_BOI | 2 |
| TL-C1-05 | Đề giữa HK1 Toán 6, Trường TH và THCS Vân Canh 2026-2027, Bài 1d | doi-so | tong-uoc | ans | có: QUEN_A_LA_UOC, QUEN_1_LA_UOC | 2 |

### `C1.tim-x-uoc-boi` · Tìm x là ước/bội của một số, kèm điều kiện

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý chính | Dễ nhầm | Số bước |
|---|---|---|---|---|---|---|
| TL-C1-06 | Đề giữa HK1 Toán 6, THCS Hoài Đức (Hà Nội) 2026-2027, Bài 2.1c | giu-nguyen | x-la-uoc | ans | có: SAI_BIEN_DUOI, BO_DIEU_KIEN_TREN | 2 |
| TL-C1-07 | Đề giữa HK1 Toán 6, THCS Văn Yên (phường Hà Đông) 2026-2027, Bài 2c | giu-nguyen | x-la-uoc | ans | có: SAI_BIEN_TREN, SAI_BIEN_DUOI | 3 |
| TL-C1-08 | Đề giữa HK1 Toán 6, THCS Phú Diễn – Phân hiệu 2 (phường Phú Diễn) 2026-2027, Bài 2d | doi-so | x-la-boi | ans | có: SAI_BIEN_DUOI, SAI_BIEN_TREN | 2 |
| TL-C1-09 | Đề giữa HK1 Toán 6, Trường TH và THCS Vân Canh 2026-2027, Bài 2d | doi-so | x-la-boi | ans | có: LAY_0_KHI_DE_CAM, BO_SOT_BOI | 2 |
| TL-C1-10 | Đề giữa HK1 Toán 6, Trường TH&THCS Tiên Dương (phân hiệu THCS) 2026-2027, Bài 3d | doi-so | x-la-uoc | ans | có: QUEN_1_LA_UOC, SAI_BIEN_TREN | 2 |

### `C1.chia-het-tong` · Tính chất chia hết của tổng, hiệu

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý chính | Dễ nhầm | Số bước |
|---|---|---|---|---|---|---|
| TL-C1-11 | Đề giữa HK1 Toán 6, THCS Chu Văn An (phường Thanh Liệt) 2026-2027, Câu 2 | doi-so | khang-dinh-tong-quat | choice | có: LAY_SO_CHIA_LON, NHAN_HAI_SO_CHIA | 3 |
| TL-C1-12 | Đề kiểm tra cuối kì I Toán 6, Phòng GD&ĐT huyện Chương Mỹ 2024-2025, Câu 2 | doi-so | tim-x-trong-tong | ans | có: CHI_XET_X, MOT_SO_HANG_KHONG_CHIA_HET | 3 |
| TL-C1-13 | Đề giữa HK1 Toán 6, THCS Giảng Võ 2 (phường Giảng Võ) 2026-2027, Câu 3 | doi-so | chon-tong | choice | có: MOT_SO_HANG_KHONG_CHIA_HET, XET_TAN_CUNG_CHO_3 | 3 |
| TL-C1-14 | Đề giữa HK1 Toán 6, THCS Hoài Đức (Hà Nội) 2026-2027, Câu 6 | doi-so | tim-x-trong-tong | ans | có: DAO_YEU_CAU, NHAM_3_VA_9 | 2 |
| TL-C1-15 | Đề giữa HK1 Toán 6, Trường THCS & THPT Lương Thế Vinh (Hà Nội) 2026-2027, Câu 4 | doi-so | chon-tong | choice | có: LUY_THUA_NHAN, MOT_SO_HANG_KHONG_CHIA_HET | 3 |

### `C1.nc-tong-luy-thua` · Nâng cao: tổng lũy thừa cùng cơ số

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý chính | Dễ nhầm | Số bước |
|---|---|---|---|---|---|---|
| TL-C1-16 | Đề cuối HK1 Toán 6, THCS Nguyễn Bỉnh Khiêm (phường Phúc Lợi) 2025-2026, Câu 5 | doi-so | chung-minh-chia-het | choice | có: NHOM_SAI_SO_SO_HANG, DEM_SO_HANG_SAI | 4 |
| TL-C1-17 | Đề giữa HK1 Toán 6, THCS Trịnh Thế Xương 2026-2027, Bài 5 | doi-so | chung-minh-chia-het | ans | có: LAY_MU_DAU_NHOM, LAY_MU_CUOI | 4 |
| TL-C1-18 | Đề giữa HK1 Toán 6, THCS Chu Văn An (phường Thanh Liệt) 2026-2027, Bài 5 | doi-so | chung-minh-chia-het | ans | có: DEM_SO_HANG_SAI, LAY_MU_CUOI | 3 |
| TL-C1-19 | Đề giữa HK1 Toán 6, THCS Phú Diễn – Phân hiệu 2 (phường Phú Diễn) 2026-2027, Bài 6 | doi-so | tinh-tong | ans | có: MU_KHONG_TANG | 3 |
| TL-C1-20 | Đề giữa HK1 Toán 6, Trường TH và THCS Vân Canh 2026-2027, Bài 5 | doi-so | so-du | ans | có: MU_KHONG_TANG, QUEN_TRU_1 | 3 |

### `C1.nc-chia-het-bieu-thuc` · Nâng cao: tìm n ∈ N để (an + b) ⋮ (cn + d)

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý chính | Dễ nhầm | Số bước |
|---|---|---|---|---|---|---|
| TL-C1-21 | Đề kiểm tra học kì I Toán 6, THCS Phúc Diễn (Bắc Từ Liêm) 2024-2025, Bài V.2 | doi-so | he-so-1 | ans | có: BO_SOT_UOC, TRA_LOI_UOC | 3 |
| TL-C1-22 | Đề giữa HK1 Toán 6, Trường TH & THCS Lê Quý Đôn (xã Sóc Sơn) 2026-2027, Bài 5 | doi-so | he-so-1 | ans | có: BO_SOT_UOC, TRA_LOI_UOC | 3 |
| TL-C1-23 | Đề giữa HK1 Toán 6, THCS Hoài Đức (Hà Nội) 2026-2027, Bài 5 | doi-so | he-so-khac-1 | ans | có: TRA_LOI_UOC, NHAN_PHAN_PHOI_THIEU | 3 |
| TL-C1-24 | Đề giữa HK1 Toán 6, Trường TH&THCS Tiên Dương (phân hiệu THCS) 2026-2027, Bài 6b | doi-so | he-so-khac-1 | ans | có: QUEN_DIEU_KIEN_N, TRA_LOI_UOC | 3 |
| TL-C1-25 | Đề HK1 Toán 6, xã Đông Anh (Phòng Văn hóa - Xã hội) 2025-2026, Bài 6 | doi-so | bai-loi-van | two | không | 3 |

### `C1.nc-so-hoc-khac` · Nâng cao: bài số học/tư duy khác

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý chính | Dễ nhầm | Số bước |
|---|---|---|---|---|---|---|
| TL-C1-26 | Đề kiểm tra học kì 1 Toán 6, Trường THCS và THPT M.V. Lô-mô-nô-xốp (Nam Từ Liêm) 2024-2025, Bài V.2 | doi-so | phuong-trinh-luy-thua | ans | có: QUEN_XET_X_0, NHAM_2Y_VOI_Y | 4 |
| TL-C1-27 | Đề giữa HK1 Toán 6, THCS Thiên Lộc (xã Thiên Lộc) 2026-2027, Bài 6 | phat-trien | phuong-trinh-luy-thua | ans | có: QUEN_XET_X_0, DAO_THU_TU | 4 |
| TL-C1-28 | Đề giữa HK1 Toán 6, Trường THCS & THPT Lương Thế Vinh (Hà Nội) 2026-2027, Bài 5 | doi-so | dirichlet-bang-so | ans | có: CHI_TINH_MOT_LAN, MOT_DUONG_CHEO | 4 |
| TL-C1-29 | Đề kiểm tra học kì 1 Toán 6, Trường THCS và THPT M.V. Lô-mô-nô-xốp (Nam Từ Liêm) 2024-2025, Bài V.1 | doi-so | dirichlet-bang-so | order | không | 3 |
| TL-C1-30 | Đề giữa HK1 Toán 6, THCS Giảng Võ (phường Giảng Võ) 2026-2027, Bài V a | doi-so | dem-quy-luat | ans | có: TINH_CA_BUOC_DAU, TRU_BUOC_DAU | 3 |

### `C2.nhan-biet` · Dấu hiệu chia hết cho 2, 5, 3, 9: nhận biết

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý chính | Dễ nhầm | Số bước |
|---|---|---|---|---|---|---|
| TL-C2-01 | Đề cuối HK1 Toán 6, THCS Giang Biên (phường Việt Hưng) 2025-2026, Câu 4 | doi-so | cho-2-5 | ans | không | 2 |
| TL-C2-02 | Đề cuối HK1 Toán 6, THCS Nguyễn Bỉnh Khiêm (phường Phúc Lợi) 2025-2026, Câu 2 | doi-so | cho-3-9 | choice | có: NHAM_3_VA_9, XET_TAN_CUNG_CHO_9 | 2 |
| TL-C2-03 | Đề cuối HK1 Toán 6, THCS Tân Triều 2025-2026, Câu 3 | doi-so | ket-hop | choice | không | 2 |
| TL-C2-04 | Đề kiểm tra cuối kì 1 Toán 6, Phòng GD&ĐT Quốc Oai 2024-2025, Câu 3 | phat-trien | khang-dinh | multi | có: NHAM_3_VA_9, XET_TAN_CUNG_CHO_3 | 3 |
| TL-C2-05 | Đề kiểm tra học kì 1 Toán 6, Trường THCS và THPT M.V. Lô-mô-nô-xốp (Nam Từ Liêm) 2024-2025, Câu 4 | doi-so | ket-hop | ans | có: NHAM_3_VA_9, QUEN_XET_2 | 2 |

### `C2.tim-chu-so` · Tìm chữ số * để số chia hết

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý chính | Dễ nhầm | Số bước |
|---|---|---|---|---|---|---|
| TL-C2-06 | Đề cuối HK1 Toán 6, THCS Ái Mộ (phường Bồ Đề) 2025-2026, Câu 6 | doi-so | mot-chu-so | ans | có: NHAM_3_VA_9, CHI_XET_2 | 2 |
| TL-C2-07 | Đề HK1 Toán 6, xã Đông Anh (Phòng Văn hóa - Xã hội) 2025-2026, Bài 4.2 | doi-so | hai-chu-so | ans | có: BO_SOT_TRUONG_HOP, BO_SOT_TRUONG_HOP | 4 |
| TL-C2-08 | Đề giữa HK1 Toán 6, THCS Giảng Võ 2 (phường Giảng Võ) 2026-2027, Bài 2.2 | doi-so | hai-chu-so | two | có: NHAM_3_VA_9, CHI_XET_5 | 2 |
| TL-C2-09 | Đề giữa HK1 Toán 6, THCS Thiên Lộc (xã Thiên Lộc) 2026-2027, Bài 4.1b | phat-trien | mot-chu-so | ans | có: QUEN_DIEU_KIEN, DAO_DIEU_KIEN | 2 |
| TL-C2-10 | Đề giữa HK1 Toán 6, Trường TH và THCS Tây Hồ (phường Tây Hồ) 2026-2027, Câu 11 | phat-trien | mot-chu-so | ans | có: QUEN_CHU_SO_DAU_KHAC_0, NHAM_3_VA_9 | 2 |

### `C3.nhan-biet` · Nhận biết số nguyên tố, hợp số

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý chính | Dễ nhầm | Số bước |
|---|---|---|---|---|---|---|
| TL-C3-01 | Đề cuối HK1 Toán 6, THCS Ngọc Lâm (phường Bồ Đề) 2025-2026, Câu 1 | phat-trien | chon-so | multi | có: MOT_LA_SO_NGUYEN_TO, QUEN_2 | 3 |
| TL-C3-02 | Đề cuối HK1 Toán 6, THCS Lê Ngọc Hân 2025-2026, Câu 2 | doi-so | chon-tap | choice | có: MOT_LA_SO_NGUYEN_TO, CHUA_THU_CHIA_3 | 2 |
| TL-C3-03 | Đề cuối HK1 Toán 6, THCS Ngô Sĩ Liên (phường Cửa Nam) 2025-2026, Câu 1 | doi-so | liet-ke | ans | có: CHUA_THU_CHIA_3, CHUA_THU_CHIA_7 | 2 |
| TL-C3-04 | Đề giữa HK1 Toán 6, Trường TH và THCS Vân Canh 2026-2027, Câu 6 | doi-so | ket-qua-phep-tinh | choice | có: CHUA_THU_CHIA_7, CHUA_THU_CHIA_3 | 3 |
| TL-C3-05 | Đề giữa HK1 Toán 6, Trường TH & THCS Lê Quý Đôn (xã Sóc Sơn) 2026-2027, Câu 6 | phat-trien | chon-so | ans | có: KHONG_NGUYEN_TO_LA_HOP_SO, CHAN_LA_HOP_SO | 2 |

### `C3.nc-so-nguyen-to-p` · Nâng cao: số nguyên tố p

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý chính | Dễ nhầm | Số bước |
|---|---|---|---|---|---|---|
| TL-C3-06 | Đề cuối HK1 Toán 6, THCS Ngọc Thụy (phường Bồ Đề) 2025-2026, Câu 5 | giu-nguyen |  | order | không | 4 |
| TL-C3-07 | Đề cuối HK1 Toán 6, THCS Ngô Sĩ Liên (phường Cửa Nam) 2025-2026, Bài 5.1 | doi-so |  | ans | có: QUEN_SO_NGUYEN_TO_2, DAO_THU_TU | 4 |
| TL-C3-08 | Đề giữa HK1 Toán 6, THCS Giảng Võ 2 (phường Giảng Võ) 2026-2027, Bài V | giu-nguyen |  | ans | có: QUEN_KIEM_DIEU_KIEN, QUEN_KIEM_DIEU_KIEN | 4 |
| TL-C3-09 | Đề cuối HK1 Toán 6, THCS Ngọc Thụy (phường Bồ Đề) 2025-2026, Câu 5 | phat-trien |  | ans | có: QUEN_XET_P_3, KIEM_THIEU | 4 |
| TL-C3-10 | Đề giữa HK1 Toán 6, THCS Giảng Võ 2 (phường Giảng Võ) 2026-2027, Bài V | phat-trien |  | ans | có: QUEN_SO_NGUYEN_TO_2, KIEM_THIEU | 3 |

### `C4.phan-tich` · Phân tích ra thừa số nguyên tố

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý chính | Dễ nhầm | Số bước |
|---|---|---|---|---|---|---|
| TL-C4-01 | Đề cuối HK1 Toán 6, THCS Phúc Đồng (phường Phúc Lợi) 2025-2026, Câu 4 | doi-so | chon-dap-an | ans | có: THIEU_SO_MU, CON_THUA_SO_HOP_SO | 3 |
| TL-C4-02 | Đề giữa HK1 Toán 6, THCS Hoài Đức (Hà Nội) 2026-2027, Câu 3 | doi-so | chon-dap-an | choice | không | 3 |
| TL-C4-03 | Đề cuối HK1 Toán 6, THCS Phúc Đồng (phường Phúc Lợi) 2025-2026, Câu 6 | doi-so | uoc-nguyen-to | ans | có: TINH_CA_1, LAY_LUY_THUA | 2 |
| TL-C4-04 | Đề giữa HK1 Toán 6, THCS Thiên Lộc (xã Thiên Lộc) 2026-2027, Bài 4.1a | doi-so | tu-luan | ans | có: THIEU_SO_MU, BO_SOT_THUA_SO | 3 |
| TL-C4-05 | Đề giữa HK1 Toán 6, THCS Trịnh Thế Xương 2026-2027, Câu 5 | doi-so | chon-dap-an | choice | không | 2 |

### `C5.ucln-uc` · Tìm ƯCLN, ước chung

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý chính | Dễ nhầm | Số bước |
|---|---|---|---|---|---|---|
| TL-C5-01 | Đề cuối HK1 Toán 6, THCS Lý Sơn (phường Việt Hưng) 2025-2026, Bài 1b | doi-so | so-cu-the | ans | có: LAY_MU_LON, NHAM_BCNN | 3 |
| TL-C5-02 | Đề cuối HK1 Toán 6, THCS Ngô Sĩ Liên (phường Cửa Nam) 2025-2026, Câu 6 | doi-so | so-cu-the | ans | có: KHONG_CO_UCLN, UCLN_BANG_0 | 2 |
| TL-C5-03 | Đề cuối HK1 Toán 6, THCS Phúc Đồng (phường Phúc Lợi) 2025-2026, Câu 5 | doi-so | dang-phan-tich | choice | có: LAY_MU_1, LAY_MU_LON | 2 |
| TL-C5-04 | Đề kiểm tra cuối học kì 1 Toán 6, THCS Phúc Đồng (Long Biên) 2024-2025, Câu 6 | doi-so | tap-uc | ans | có: QUEN_1, CHI_UCLN | 3 |
| TL-C5-05 | Đề cuối HK1 Toán 6, THCS Lý Sơn (phường Việt Hưng) 2025-2026, Bài 1b | phat-trien | so-cu-the | ans | có: LAY_MU_LON, NHAM_BCNN | 3 |

### `C5.tim-x-uc` · Tìm x thuộc ƯC kèm điều kiện

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý chính | Dễ nhầm | Số bước |
|---|---|---|---|---|---|---|
| TL-C5-06 | Đề HK1 Toán 6, xã Đông Anh (Phòng Văn hóa - Xã hội) 2025-2026, Bài 2d | giu-nguyen | x-lon-nhat | ans | có: LAY_MU_LON, NHAM_BCNN | 3 |
| TL-C5-07 | Đề kiểm tra học kì 1 Toán 6, Trường THCS và THPT M.V. Lô-mô-nô-xốp (Nam Từ Liêm) 2024-2025, Bài 2.3 | giu-nguyen | x-lon-nhat | ans | có: LAY_MU_LON, NHAM_BCNN | 2 |
| TL-C5-08 | Đề kiểm tra học kì 1 Toán 6, THCS Ngọc Lâm (Long Biên) 2024-2025, Bài 2d | giu-nguyen | x-trong-khoang | ans | có: CHI_UCLN, SAI_BIEN | 3 |
| TL-C5-09 | Đề cuối HK1 Toán 6, THCS Ái Mộ (phường Bồ Đề) 2025-2026, Bài 2d | doi-so | x-trong-khoang | ans | có: SAI_BIEN, SAI_BIEN | 3 |
| TL-C5-10 | Đề giữa HK1 Toán 6, THCS Trịnh Thế Xương 2026-2027, Bài 2d | doi-so | x-trong-khoang | ans | có: SAI_BIEN, CHI_UCLN | 3 |

### `C5.nc-nguyen-to-cung-nhau` · Nâng cao: nguyên tố cùng nhau, phân số tối giản

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý chính | Dễ nhầm | Số bước |
|---|---|---|---|---|---|---|
| TL-C5-11 | Đề kiểm tra cuối kì I Toán 6, Phòng GD&ĐT huyện Chương Mỹ 2024-2025, Bài 5 | doi-so | chung-minh-ntcn | two | có: NHAN_HE_SO_SAI | 2 |
| TL-C5-12 | Đề cuối HK1 Toán 6, THCS Lý Sơn (phường Việt Hưng) 2025-2026, Câu 5 | doi-so | chung-minh-ntcn | order | không | 3 |
| TL-C5-13 | Đề cuối HK1 Toán 6, THCS Phúc Đồng (phường Phúc Lợi) 2025-2026, Bài V | doi-so | chung-minh-ntcn | order | không | 3 |
| TL-C5-14 | Đề cuối HK1 Toán 6, THCS Ngọc Lâm (phường Bồ Đề) 2025-2026, Bài 5 | doi-so | tim-n-rut-gon | ans | có: CONG_THAY_TRU, TRA_LOI_UOC_CHUNG | 3 |
| TL-C5-15 | Đề kiểm tra cuối kì 1 Toán 6, Phòng GD&ĐT Quốc Oai 2024-2025, Bài 6 | doi-so | bai-loi-van | ans | có: CONG_THAY_TRU | 3 |

### `C5.nc-ucln` · Nâng cao: ƯCLN, ƯC qua phép chia có dư, tổng và ƯCLN

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý chính | Dễ nhầm | Số bước |
|---|---|---|---|---|---|---|
| TL-C5-16 | Đề cuối HK1 Toán 6, THCS Ngô Gia Tự (phường Việt Hưng) 2025-2026, Bài 5 | doi-so | chia-co-du | ans | có: QUEN_SO_CHIA_LON_HON_DU, CHI_XET_MOT_SO_DU | 4 |
| TL-C5-17 | Đề kiểm tra học kì 1 Toán 6, THCS Ngọc Lâm (Long Biên) 2024-2025, Bài 5 | doi-so | tong-va-ucln | ans | có: QUEN_NGUYEN_TO_CUNG_NHAU, TRA_LOI_m | 3 |
| TL-C5-18 | Đề kiểm tra học kỳ I Toán 6, THCS Ngô Sĩ Liên (Hoàn Kiếm) 2024-2025, Bài 6 | doi-so | phuong-trinh | ans | có: QUEN_KIEM_UCLN, BO_SOT_TRUONG_HOP | 4 |
| TL-C5-19 | Đề kiểm tra học kì 1 Toán 6, THCS Ngọc Lâm (Long Biên) 2024-2025, Bài 5 | phat-trien | tong-va-ucln | ans | có: QUEN_NGUYEN_TO_CUNG_NHAU, TRA_LOI_m | 3 |
| TL-C5-20 | Đề cuối HK1 Toán 6, THCS Ngô Gia Tự (phường Việt Hưng) 2025-2026, Bài 5 | phat-trien | chia-co-du | ans | có: CHI_UCLN, CHI_XET_MOT_SO_DU | 3 |

### `C6.bcnn-bc` · Tìm BCNN; nhận biết bội chung

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý chính | Dễ nhầm | Số bước |
|---|---|---|---|---|---|---|
| TL-C6-01 | Đề cuối HK1 Toán 6, THCS Ngô Gia Tự (phường Việt Hưng) 2025-2026, Câu 3 | doi-so | chon-boi-chung | multi | có: NHAN_HAI_SO, CHI_XET_MOT_SO | 2 |
| TL-C6-02 | Đề kiểm tra cuối học kì 1 Toán 6, THCS Phúc Đồng (Long Biên) 2024-2025, Câu 5 | doi-so | dang-phan-tich | ans | có: CHI_THUA_SO_CHUNG, LAY_MU_NHO | 2 |
| TL-C6-03 | Đề kiểm tra cuối kì 1 Toán 6, Phòng GD&ĐT Quốc Oai 2024-2025, Câu 4 | doi-so | so-cu-the | ans | có: NHAN_HAI_SO, NHAM_UCLN | 3 |
| TL-C6-04 | Đề kiểm tra học kì 1 Toán 6, Trường THCS và THPT M.V. Lô-mô-nô-xốp (Nam Từ Liêm) 2024-2025, Câu 5 | doi-so | dang-phan-tich | choice | có: LAY_MU_NHO, CHI_THUA_SO_CHUNG | 2 |
| TL-C6-05 | Đề kiểm tra cuối kì 1 Toán 6, Phòng GD&ĐT Quốc Oai 2024-2025, Câu 4 | phat-trien | so-cu-the | ans | có: NHAN_HAI_SO, NHAM_UCLN | 2 |

### `C6.tim-x-bc` · Tìm x thuộc BC kèm điều kiện; viết tập BC

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý chính | Dễ nhầm | Số bước |
|---|---|---|---|---|---|---|
| TL-C6-06 | Đề cuối HK1 Toán 6, THCS Lý Sơn (phường Việt Hưng) 2025-2026, Bài 1c | doi-so | viet-tap-bc | ans | có: QUEN_0, NHAN_HAI_SO | 2 |
| TL-C6-07 | Đề cuối HK1 Toán 6, THCS Nguyễn Bỉnh Khiêm (phường Phúc Lợi) 2025-2026, Bài 2c | giu-nguyen | x-nho-nhat | ans | có: LAY_0, NHAM_UCLN | 3 |
| TL-C6-08 | Đề cuối HK1 Toán 6, THCS Ngô Sĩ Liên (phường Cửa Nam) 2025-2026, Bài 2.2c | doi-so | x-trong-khoang | ans | có: CHI_BCNN, NHAN_HAI_SO | 2 |
| TL-C6-09 | Đề kiểm tra cuối kì I Toán 6, Phòng GD&ĐT huyện Chương Mỹ 2024-2025, Bài 2c | doi-so | x-trong-khoang | ans | có: CHI_BCNN, SAI_BIEN | 2 |
| TL-C6-10 | Đề kiểm tra học kỳ I Toán 6, THCS Ngô Sĩ Liên (Hoàn Kiếm) 2024-2025, Bài 2d | doi-so | x-trong-khoang | ans | có: QUEN_0, NHAN_HAI_SO | 2 |

### `C7.bc-trong-khoang` · Bài lời văn BC trong khoảng (xếp hàng, bó, vỉ, xe vừa đủ)

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý chính | Dễ nhầm | Số bước |
|---|---|---|---|---|---|---|
| TL-C7-01 | Đề HK1 Toán 6 (bản Kết nối tri thức), Cụm chuyên môn số 14 Hà Nội 2025-2026, Bài 3.2 | doi-so | ba-so | ans | có: CHI_BCNN, NHAM_UCLN | 3 |
| TL-C7-02 | Đề cuối HK1 Toán 6, THCS Giang Biên (phường Việt Hưng) 2025-2026, Bài 4 | doi-so | ba-so | ans | có: CHI_BCNN, NHAM_UCLN | 3 |
| TL-C7-03 | Đề cuối HK1 Toán 6, THCS Lý Sơn (phường Việt Hưng) 2025-2026, Câu 3 | doi-so | ba-so | ans | có: CHI_BCNN, NHAM_UCLN | 3 |
| TL-C7-04 | Đề kiểm tra học kì 1 Toán 6, THCS Phan Đình Giót (Thanh Xuân) 2024-2025, Bài 3 | doi-so | kem-cau-hoi-phu | ans | không | 4 |
| TL-C7-05 | Đề cuối HK1 Toán 6, THCS Tân Triều 2025-2026, Bài 3 | doi-so | ba-so | ans | có: CHI_BCNN, NHAM_UCLN | 3 |

### `C7.ucln-chia-qua` · Bài lời văn ƯCLN: chia đều nhiều nhất, mỗi phần bao nhiêu

| Câu | Nguồn (đề, câu) | Quan hệ | Biến thể | Kiểu ý chính | Dễ nhầm | Số bước |
|---|---|---|---|---|---|---|
| TL-C7-06 | Đề cuối HK1 Toán 6, THCS Nguyễn Bỉnh Khiêm (phường Phúc Lợi) 2025-2026, Bài 3b | giu-nguyen | chi-hoi-so-phan | ans | có: NHAM_BCNN, UC_CHUA_LON_NHAT | 3 |
| TL-C7-07 | Đề cuối HK1 Toán 6, THCS Ngọc Thụy (phường Bồ Đề) 2025-2026, Câu 3 | doi-so | chi-hoi-moi-phan | ans | có: UC_CHUA_LON_NHAT, TRA_LOI_SO_PHAN | 2 |
| TL-C7-08 | Đề cuối HK1 Toán 6, THCS Ngô Gia Tự (phường Việt Hưng) 2025-2026, Bài 3 | doi-so | hai-loai | two | có: UC_CHUA_LON_NHAT, TRA_LOI_SO_PHAN | 3 |
| TL-C7-09 | Đề giữa HK1 Toán 6, THCS Giảng Võ (phường Giảng Võ) 2026-2027, Bài III a | phat-trien | kiem-tra-so-phan | ans | có: CHI_XET_MOT_LOAI, CHI_XET_MOT_LOAI | 3 |
| TL-C7-10 | Đề giữa HK1 Toán 6, Trường THCS & THPT Lương Thế Vinh (Hà Nội) 2026-2027, Bài 3a | doi-so | ba-loai | ans | có: UC_CHUA_LON_NHAT, NHAM_BCNN | 3 |

## Kiểm tra đã làm

- Tự giải: mỗi câu có hàm `ck()` trong `/tmp/tl6-c/c*.py` tính lại đáp án bằng vét cạn / `math.gcd` / BCNN / thử chia nguyên tố (không chép lời giải), và tính lại từng đáp án sai theo quy tắc sai ghi ở `lo_hong` (assert). Kết quả từng câu ghi ở `kiem_tra`.
- Chấm thử: `/tmp/tl6-c/grade.mjs` chạy `toY6` + `gradeY6` của `toan6/web/src/bank6.js` trên ý chính và mọi bước của 95 câu (1702 lần chấm, 0 lỗi): đáp án và mọi `chap_nhan` được chấm đúng; mỗi đáp án sai ra đúng `ma`; đáp án sai không trùng nhau, không trùng đáp án đúng; đáp án `choice` có trong `phuong_an`.
- Đoán theo hình thức: soát mọi ý `choice` 3–4 phương án, đáp án không là phương án dài nhất/ngắn nhất duy nhất (đã sửa TL-C3-04). Chỉ còn hai ý `choice` ở **bước** (TL-C3-05 bước 1, TL-C5-02 bước 1) có đáp án ngắn nhất — bước chỉ hiện sau khi em đã sai hai lần, không tính độ chắc.
- Trùng số liệu: so chuỗi số liệu đặc trưng của 95 câu với toàn bộ `toan6/bank/chandoan/*.json` và `toan6/bank/de/D*.json`: không trùng (câu gốc đã dùng ở chẩn đoán/đề luyện đều đổi số, ghi ở `da_doi`).
- JSON đọc được (`json.load`, `JSON.parse`).

## Vấn đề mở

1. **Định dạng câu hỏi chung "Tìm x."**: mọi câu tìm x / tìm n / tìm p chỉ ghi "Tìm x." (A10), dựa vào lời nhắc gõ chung và nút "Không có giá trị nào" của web. Nếu web tự luyện chưa có lời nhắc chung thì cần thêm trước khi dùng.
2. **Ô gõ cặp theo thứ tự** (TL-C1-26, TL-C1-27, TL-C3-07, TL-C7-07, bước TL-C5-18): dùng `cham: theo-thu-tu` + nút "Không có giá trị nào" (để bắt lỗi "quên x = 0", "quên số nguyên tố 2"). Câu hỏi ghi "(x; y)" / "lần lượt là" để biết thứ tự; không ghi lời nhắc gõ riêng.
3. **Bước kiểu `choice`, `multi`, `two`, `order`**: `toan9/web/src/steps9.js` hiện dẫn bước bằng ô số và `choice`; web lớp 6 cần dùng chung bộ ô của bài chẩn đoán lớp 6 (`bank6.js`) cho bước (đã chấm thử được bằng `gradeY6`).
4. **Bài nâng cao chứng minh** (K5 sắp xếp: TL-C1-29, TL-C3-06, TL-C5-12, TL-C5-13): ý chính kiểu `order` không có `chap_nhan` cho thứ tự khác (máy chấm `order` chỉ nhận một thứ tự), nên các dòng được viết để thứ tự là duy nhất ("Tương tự", "11 tổng này", "Vậy"). Câu `order` không đánh dấu dễ nhầm.
5. ~~**TL-C1-30**~~ (đã xử lý vòng 2, 17/12): đã có hình lồng tứ giác sau bước 2 và câu "chỉ đếm các tam giác nhỏ nằm ở góc mỗi tứ giác (không đếm hình ghép từ nhiều phần)"; hai bước đầu đếm trên hình; đáp án sai 18 thay bằng 8.
6. **TL-C5-15**: đáp số của ý chính có thể đoán từ điều phải chứng minh (hiệu bằng 1). Giữ vì là đề chứng minh nguyên tố cùng nhau cho sẵn; câu vẫn bắt được lỗi "cộng thay trừ" (29). TL-C1-19 đã sửa ở vòng 2 (17/12): đề không còn ghi sẵn (5⁹ − 1) : 4, em phải tính để tìm k.
7. **Số câu dễ nhầm**: mỗi dạng có ≥ 3 câu `de_nham` (đếm ở bảng). Một số câu đánh dấu dễ nhầm vì lỗi đếm/biên (SAI_BIEN, QUEN_0) — đúng `loi_hay_gap` của dạng, nhưng chị có thể muốn chỉ coi là dễ nhầm các lỗi khái niệm (ƯC ↔ BC, 3 ↔ 9).
8. **C3.nc-so-nguyen-to-p, C5.nc-ucln, C5.ucln-uc, C6.bcnn-bc** có 3–4 câu gốc: câu thứ 4–5 là `phat-trien` (lý do ở `da_doi`). TL-C3-08 dùng "số chính phương" như đề thật Giảng Võ 2.
9. **Vòng 2 (17/12, sau giải mù vòng 1 — khớp đáp án 100%)**: sửa thiết kế TL-C1-19 (bỏ kết quả cho sẵn trong đề), TL-C1-30 (thêm hình, nói rõ cách đếm). Mỗi câu sửa có trường `sua_vong`. Kiểm lại: `node toan6/bank/tuluyen/build.mjs && node --test toan6/web/test-luyen.mjs` qua hết.
