# Nhóm kc_dt · Phần 1 chẩn đoán Toán 8: đa thức và hằng đẳng thức

Soạn 16/12/2026. File dữ liệu `kc_dt.json`: 38 câu ở 9 vị trí. Mỗi câu lấy từ một câu đề thật trong `toan8/research/de.json` (ghi ở `nguon`), đo một mảnh.

| Vị trí | Câu | Mức | Phút | Dạng | Nguồn | Kiểu ý | Bẫy (mã lỗi) |
|---|---|---|---|---|---|---|---|
| KC:D1 | D1-01 | 1 | 0.75 | `D1.thu-gon-tich` | Đề cuối HK1 Toán 8, THCS Hát Môn (xã Hát Môn) (2025–2026) TN Câu 3, nguyen-van, giu-nguyen | alg/thu-gon | NHAN_SO_MU, QUEN_MU_1, SAI_DAU, CONG_HE_SO |
| KC:D1 | D1-02 | 1 | 0.75 | `D1.nhan-biet` | Đề cuối HK1 Toán 8, Phòng GD&ĐT Thạch Thất (đề chung huyện) (2024–2025) TN Câu 2, nguyen-van, phat-trien | multi | BIEN_LAP, HAI_HE_SO, BIEN_LAP, BIEN_LAP, HE_SO_AN |
| KC:D1 | D1-04 | 1 | 0.75 | `D1.thu-gon-tich` | Đề cuối HK1 Toán 8, THCS Nguyễn Bỉnh Khiêm (phường Phúc Lợi) – Mã 801 (2025–2026) TN Câu 1, dung-lai, giu-nguyen | alg/thu-gon | SAI_DAU_HE_SO, SAI_DAU_TU_DO, BO_TU_DO, CONG_SO_MU |
| KC:D1 | D1-03 | 2 | 1.5 | `D1.thu-gon-tich` | Đề giữa HK1 Toán 8, THCS Thiên Lộc (2026–2027) TL Bài 1, dung-lai, phat-trien | alg/thu-gon, ans | QUEN_MU_1, QUEN_MU_1_Y, SAI_DAU, CONG_HE_SO, MU_LON_NHAT, NHAN_SO_MU, MU_CUA_X |
| KC:D3 | D3-01 | 1 | 0.75 | `D3.cong-tru` | Đề cuối HK1 Toán 8, THCS Phan Chu Trinh (Ba Đình) (2024–2025) TN Câu 2, nguyen-van, giu-nguyen | alg/thu-gon | CHI_DOI_DAU_DAU, SOT_DAU_GIUA, SOT_DAU_CUOI, CONG_HANG_TU_DAU, TRU_NGUOC |
| KC:D3 | D3-04 | 1 | 0.75 | `D3.cong-tru` | Đề giữa HK1 Toán 8, THCS Chu Văn An (Thanh Liệt) (2026–2027) TN Câu 4, dung-lai, phat-trien | alg/thu-gon | CONG_SO_MU, HE_SO_AM_1, HE_SO_AM_1_XY, SAI_DAU_TU_DO |
| KC:D3 | D3-02 | 2 | 1 | `D3.cong-tru` | Đề giữa HK1 Toán 8, TH&THCS Tiên Dương (2026–2027) TL Bài 2, dung-lai, phat-trien | alg/thu-gon | CHI_DOI_DAU_DAU, TRU_NGUOC, CONG_THAY_TRU, SOT_DAU_CUOI |
| KC:D3 | D3-03 | 2 | 1.5 | `D3.tim-da-thuc` | Đề cuối HK1 Toán 8, THCS Hát Môn (xã Hát Môn) (2025–2026) TN Câu 13, nguyen-van, phat-trien | alg/thu-gon | CONG_THAY_TRU, CHI_DOI_DAU_DAU, TRU_NGUOC |
| KC:D4 | D4-02 | 1 | 0.75 | `D4.nhan-don-da` | Đề cuối HK1 Toán 8, THCS Phan Chu Trinh (Ba Đình) (2024–2025) TN Câu 1, nguyen-van, giu-nguyen | alg/thu-gon | QUEN_HE_SO_HANG_TU_2, QUEN_MU_1, SAI_DAU |
| KC:D4 | D4-05 | 1 | 0.75 | `D4.nhan-da-da` | Đề giữa HK1 Toán 8, TH&THCS Thư Lâm (2026–2027) TL Bài 1b, dung-lai, phat-trien | alg/thu-gon | DAU_DAU_CUOI_CUOI, SAI_DAU_TICH, GOP_SAI_DAU, SAI_DAU_TU_DO |
| KC:D4 | D4-01 | 2 | 1.5 | `D4.nhan-da-da` | Đề cuối HK1 Toán 8, Phòng GD&ĐT huyện Thanh Trì (đề chung huyện) (2024–2025) TL Bài 1b, nguyen-van, giu-nguyen | alg/thu-gon | SOT_TICH, SAI_DAU_TICH, DAU_DAU_CUOI_CUOI, GOP_SAI |
| KC:D4 | D4-03 | 2 | 1.5 | `D4.tim-x-thu-gon` | Đề cuối HK1 Toán 8, THCS Phan Chu Trinh (phường Giảng Võ) (2025–2026) Bài II.3a, nguyen-van, phat-trien | alg/thu-gon | CHI_DOI_DAU_DAU, CONG_THAY_TRU, DAU_DAU_CUOI_CUOI, SAI_DAU_TICH |
| KC:D4 | D4-04 | 2 | 1 | `D4.tim-x-thu-gon` | Đề cuối HK1 Toán 8, THCS Phan Chu Trinh (Ba Đình) (2024–2025) Câu II.1, nguyen-van, phat-trien | alg/thu-gon | DAU_DAU_CUOI_CUOI, SAI_DAU_TICH_1, SAI_DAU_TICH_2, SOT_TICH |
| KC:D5 | D5-03 | 1 | 0.75 | `D5.chia-don-thuc` | Đề cuối HK1 Toán 8, THCS Hát Môn (xã Hát Môn) (2025–2026) TN Câu 11, nguyen-van, doi-so | alg/thu-gon | CHIA_SO_MU, QUEN_MU_1, SAI_DAU, CONG_SO_MU |
| KC:D5 | D5-02 | 1 | 0.75 | `D5.chia-da-thuc` | Đề HK1 Toán 8 (Cánh Diều), Cụm chuyên môn số 14 Hà Nội (2025–2026) TN Câu 3, nguyen-van, doi-so | alg/thu-gon | THIEU_HANG_TU_1, QUEN_CHIA_HE_SO, CHI_CHIA_HE_SO, CHIA_SO_MU |
| KC:D5 | D5-01 | 2 | 1 | `D5.chia-da-thuc` | Đề cuối HK1 Toán 8, Phòng GD&ĐT huyện Chương Mỹ (đề chung huyện) (2024–2025) TN Câu 2, nguyen-van, giu-nguyen | alg/thu-gon | SAI_DAU_SO_CHIA, SAI_DAU_MOT_HANG_TU, CHI_CHIA_BIEN, CHI_CHIA_HANG_TU_DAU |
| KC:D5 | D5-04 | 2 | 1.5 | `D5.chia-da-thuc` | Đề cuối HK1 Toán 8, THCS Nguyễn Trường Tộ (2025–2026) TN Câu 4, dung-lai, phat-trien | multi | CHIA_SO_MU, THIEU_HANG_TU_1, SAI_DAU, CHI_CHIA_HANG_TU_DAU, BO_DUNG |
| KC:H1 | H1-01 | 1 | 0.75 | `H1.khai-trien` | Đề cuối HK1 Toán 8, THCS & THPT Lương Thế Vinh (2025–2026) TN Câu 1, nguyen-van, giu-nguyen | alg/thu-gon | KHONG_BP_HE_SO, THIEU_HE_SO_2, THIEU_2AB |
| KC:H1 | H1-02 | 1 | 0.75 | `H1.khai-trien` | Đề cuối HK1 Toán 8, THCS Giảng Võ 2 (Ba Đình) (2024–2025) TN Câu 1, nguyen-van, giu-nguyen | alg/thu-gon | BP_HIEU_THANH_HIEU_BP, THIEU_HE_SO_2, KHONG_BP_HE_SO, SAI_DAU |
| KC:H1 | H1-03 | 2 | 1 | `H1.khai-trien` | Đề cuối HK1 Toán 8, THCS Phan Chu Trinh (Ba Đình) (2024–2025) TN Câu 3, nguyen-van, giu-nguyen | alg/thu-gon | THIEU_HE_SO_2, SAI_DAU_BP, THIEU_2AB, KHONG_BP_HE_SO |
| KC:H1 | H1-04 | 2 | 1 | `H1.khai-trien` | Đề giữa HK1 Toán 8, THCS Trịnh Thế Xương (2026–2027) TN Câu 5, dung-lai, phat-trien | two, ans | KHONG_BP_HE_SO, NHAN_2_THAY_BP, THIEU_HE_SO_2, THIEU_2AB, KHONG_BP_HE_SO_Y, BO_HE_SO_Y |
| KC:H1-2 | H1-2-01 | 1 | 0.75 | `H1.dien-khuyet` | Đề cuối HK1 Toán 8, Phòng GD&ĐT huyện Chương Mỹ (đề chung huyện) (2024–2025) TN Câu 3, nguyen-van, giu-nguyen | alg/thu-gon | KHONG_BP_HE_SO, QUEN_BP_BIEN, NHAN_2_THAY_BP |
| KC:H1-2 | H1-2-02 | 1 | 0.75 | `H1.tinh-nhanh` | Đề giữa HK1 Toán 8, THCS Giảng Võ 2 (phường Giảng Võ) – Mã 001 (2026–2027) Bài I.3, nguyen-van, phat-trien | alg/nhan-tu | CHUA_CAN_HE_SO, SAI_DAU, NHAM_HIEU_HAI_BP |
| KC:H1-2 | H1-2-03 | 2 | 1 | `H1.dien-khuyet` | Đề giữa HK1 Toán 8, Trường Marie Curie (2026–2027) TN Câu 4, dung-lai, phat-trien | alg/nhan-tu | CHUA_CAN_HE_SO, SAI_DAU, NHAM_HIEU_HAI_BP |
| KC:H1-2 | H1-2-04 | 2 | 1 | `H1.dien-khuyet` | Đề cuối HK1 Toán 8, THCS Nguyễn Bỉnh Khiêm (phường Phúc Lợi) – Mã 801 (2025–2026) TN Câu 4, dung-lai, doi-so | alg/thu-gon | QUEN_DAU, THIEU_HE_SO_2, BO_HE_SO |
| KC:H2 | H2-01 | 1 | 0.75 | `H2.viet-thanh-tich` | Đề khảo sát cuối HK1 Toán 8, THCS Nguyễn Công Trứ (Ba Đình) (2024–2025) TN Câu 1, nguyen-van, giu-nguyen | alg/nhan-tu | NHAM_BP_HIEU, NHAM_BP_TONG, KHONG_LAY_CAN |
| KC:H2 | H2-03 | 1 | 0.75 | `H2.khai-trien` | Đề cuối HK1 Toán 8, THCS Giang Biên (phường Việt Hưng) – Đề 01 (2025–2026) TN Câu 2, nguyen-van, giu-nguyen | alg/thu-gon | DAO_THU_TU, KHONG_BP_HE_SO, NHAM_BP_HIEU |
| KC:H2 | H2-02 | 2 | 1 | `H2.viet-thanh-tich` | Đề HK1 Toán 8 (Cánh Diều), Cụm chuyên môn số 14 Hà Nội (2025–2026) TN Câu 2, nguyen-van, doi-so | alg/nhan-tu | KHONG_LAY_CAN, CHUA_CAN_HE_SO, NHAM_BP_HIEU |
| KC:H2 | H2-04 | 2 | 1 | `H2.khai-trien` | Đề giữa HK1 Toán 8, THCS Giảng Võ 2 (phường Giảng Võ) – Mã 001 (2026–2027) Bài I.2, nguyen-van, phat-trien | alg/thu-gon | CHI_DOI_DAU_DAU, QUEN_DAU_TRU, KHONG_BP_HE_SO, NHAM_BP_HIEU |
| KC:H3 | H3-05 | 1 | 0.75 | `H3.khai-trien-nhan-biet` | Đề cuối HK1 Toán 8, THCS Hát Môn (xã Hát Môn) (2025–2026) TN Câu 14a, nguyen-van, phat-trien | alg/thu-gon | TONG_HAI_LP, QUEN_HE_SO_3, QUEN_BP_B, LP_THANH_BP |
| KC:H3 | H3-02 | 1 | 0.75 | `H3.khai-trien-nhan-biet` | Đề giữa HK1 Toán 8, THCS Trịnh Thế Xương (2026–2027) TN Câu 8, dung-lai, phat-trien | alg/thu-gon | HIEU_LP_SAI, SAI_DAU, QUEN_HE_SO_3, SAI_DAU_CUOI |
| KC:H3 | H3-01 | 2 | 1.5 | `H3.khai-trien-nhan-biet` | Đề cuối HK1 Toán 8, THCS Hát Môn (xã Hát Môn) (2025–2026) TN Câu 8, nguyen-van, phat-trien | alg/thu-gon | TONG_HAI_LP, KHONG_LP_HE_SO, QUEN_HE_SO_3, KHONG_BP_HE_SO_GIUA |
| KC:H3 | H3-03 | 2 | 1 | `H3.tinh-nhanh` | Đề cuối HK1 Toán 8, THCS Đông Mỹ (xã Nam Phù) (2025–2026) TN Câu 3, dung-lai, phat-trien | alg/nhan-tu | CHUA_CAN_HE_SO, SAI_DAU, NHAM_HIEU_HAI_LP |
| KC:H3 | H3-04 | 2 | 1 | `H3.rut-gon` | Đề cuối HK1 Toán 8, THCS Nguyễn Trường Tộ (2025–2026) TN Câu 2, dung-lai, giu-nguyen | alg/thu-gon | HIEU_LP_SAI, SAI_DAU, QUEN_HE_SO_3 |
| KC:H4 | H4-02 | 1 | 0.75 | `H4.nhan-biet` | Đề cuối HK1 Toán 8, Phòng GD&ĐT huyện Thanh Trì (đề chung huyện) (2024–2025) Bài 2c, nguyen-van, giu-nguyen | alg/thu-gon | NHAM_LP_HIEU, SAI_DAU, LP_THANH_BP |
| KC:H4 | H4-03 | 1 | 0.75 | `H4.nhan-biet` | Đề khảo sát cuối HK1 Toán 8, THCS Nguyễn Công Trứ (Ba Đình) (2024–2025) TN Câu 2, nguyen-van, doi-so | alg/thu-gon | BP_DU, SAI_DAU, KHONG_BP_HE_SO |
| KC:H4 | H4-01 | 2 | 1 | `H4.nhan-biet` | Đề cuối HK1 Toán 8, THCS Hát Môn (xã Hát Môn) (2025–2026) TN Câu 14b, nguyen-van, giu-nguyen | alg/nhan-tu | NHAM_LP_TONG, SAI_DAU_NGOAC_2, BP_DU, KHONG_BP_HE_SO |
| KC:H4 | H4-04 | 2 | 1 | `H4.rut-gon` | Đề cuối HK1 Toán 8, THCS & THPT Lương Thế Vinh (2025–2026) TN Câu 2, nguyen-van, phat-trien | alg/thu-gon | NHAM_LP_TONG, SAI_DAU, CHI_DOI_DAU_DAU, LP_THANH_BP |

## 1. Vì sao các vị trí này, đo thế nào

Theo `toan8/research/DANG.md` mục 9 (vị trí 1–9). Khối đa thức và hằng đẳng thức là Bài I (TL1) và một nửa phần trắc nghiệm của mọi đề kiểu A. D4 là nút cổ chai (10/14 đề A), H1 thi nhiều nhất (13/14), H4 10/14, H3 6/14. D1, D3, H2 ít thi riêng nhưng là tiên quyết, nên vẫn đo để không đổ lỗi sai mảnh.

- **Gần hết là `alg`** (33/38 ý): em gõ biểu thức, máy chấm bằng `toan8/web/src/poly8.js`.
  - `thu-gon` cho khai triển, nhân, chia, cộng trừ. Gõ lại nguyên đề thì bị báo `CHUA_THU_GON`.
  - `nhan-tu` cho "viết thành tích / dưới dạng bình phương / lập phương". Gõ lại đa thức thì bị báo `CHUA_PHAN_TICH`.
  - (Vòng 2 bỏ chấm `bang`: H3-01 thành khai triển.)
- **Mỗi câu mỗi vị trí khác cấu trúc**, không chỉ khác số:
  - D1: tích đơn thức / khái niệm thu gọn / thu gọn + bậc / cộng đồng dạng.
  - D3: hiệu cho sẵn / N − M theo tên / tìm đa thức / tổng có hệ số −1 ẩn.
  - D4: đa × đa / đơn × đa / trừ một tích / sai dấu khi nhân −1.
  - D5: số chia âm / thiếu hạng tử 1 / đơn thức : đơn thức / chọn nhiều đẳng thức.
  - H1: tổng có hệ số / hiệu hai biến / số đứng trước / ba hệ số.
  - H1-2: điền b² / viết thành (…)² tổng / hiệu hai biến / điền 2ab có dấu.
  - H2: x² − 9 / 4x² − 9 / tích → hiệu / −(tích).
  - H3: khai triển tổng hai biến / khai triển hiệu / nhận dạng lập phương / rút gọn.
  - H4: tổng → tích / tích → hiệu / điền ngoặc / rút gọn.
- **Trắc nghiệm 4 phương án của đề gốc bỏ hết.** Phương án nhiễu của đề gốc thường đúng là lỗi hay gặp nên được giữ làm `dap_an_sai`, rồi thêm lỗi từ `manh.json`.

## 2. Máy tính cầm tay

Không ý nào hỏi một con số mà máy bấm ra:
- Câu gốc hỏi giá trị (H1-2-02 tại x = 333, H3-03 tại x = 19, H4-04 tại x = 10, H2-04 "không phụ thuộc biến") được đổi sang hỏi biểu thức trung gian.
- Câu gốc tìm x (D4-03, D4-04) chỉ hỏi vế trái sau thu gọn; máy SOLVE ra x nên không hỏi.
- Ý số chỉ có bậc (D1-03b) và các hệ số (H1-04a, b). Máy không tính được hai thứ này.

## 3. Nguồn

- **`nguyen-van`**: 25 câu, từ đề có độ tin cậy cao. Riêng D4-01 (Thanh Trì) được ghép thêm câu dẫn "A = x − y, B = x + y + 2" của ý a vào `nguyen_van`.
- **`dung-lai`**: 11 câu, gồm hai nhóm:
  - 5 câu từ đề độ tin cậy trung bình, dạng ảnh (NBK, Nguyễn Trường Tộ, Đông Mỹ);
  - 6 câu từ đề giữa kì 2026–2027 chỉ có **mô tả trang**, không có chữ đề: D1-03, D3-02, D3-04, H1-04, H1-2-03, H3-02. Số liệu do nhóm tự chọn, theo đúng dạng được mô tả.
- **Không có câu nào thiếu câu gốc.** D3.tim-da-thuc (D3-03) chưa là câu chính ở đề nào, nhưng là ý phụ trong câu Đúng/Sai Hát Môn TN13.

## 4. Vấn đề mở cho founder và tech

1. ~~Lỗi bộ chấm "tích đơn thức chưa nhân được coi là thu gọn"~~ và ~~"số mũ ⁵ không đọc được"~~: **đã sửa ở poly8.js (vòng 2)**. Đã chạy lại `gradeAlg`: gõ lại nguyên đề D1-01, D1-03 bị báo `CHUA_THU_GON`; gõ −2x⁵y³ được nhận. Bàn phím web vẫn cần chữ z cho D3-03.
2. (bỏ)
3. **Đề kiểu B** (Cụm 14, Thạch Thất, NBK, Giang Biên) được dùng ở D1-02, D1-04, D5-02, H1-2-04, H2-02, H2-03. Nội dung đa thức và hằng đẳng thức chung mọi bộ sách nên vẫn dùng. Chị có đồng ý không?
4. **D1-04** lấy câu dang.json xếp vào `D2.thu-gon-bac` (thu gọn đa thức), nhưng gắn `manh` D1, `dang` D1.thu-gon-tich. Lý do: DANG.md mục 9 bỏ D2 và ghi "thu gọn đa thức đã đo qua D1, D3".
5. **H1-2-04:** ô trống đứng sau dấu + (9x² + □ + 4y²) để buộc em gõ dấu −12xy. Lời hỏi ghi "kể cả dấu". Nếu chị thấy dễ gây chấm oan, đổi thành 9x² − □ + 4y² (đáp án 12xy) và bỏ mã QUEN_DAU.
6. **D4-03, D4-04 không hỏi x.** Nếu muốn đo trọn bài tìm x, thêm ý b gõ x, ghi "chỉ đo ra đúng kết quả".
7. **Trùng với Phần 2:** H4-04 (rút gọn có tổng lập phương) cùng dạng với TL1 Phần 2. Khi ghép bài cần chặn câu trùng đề gốc LTV 25.
8. **Chưa qua giải mù.** Mới được tự giải lại bằng script (sympy + gradeAlg).

## 5. Sửa vòng 2 (16/12, sau giải mù: đáp án khớp hết)

| Câu | Sửa |
|---|---|
| D1-01, D1-03 | Máy chấm đã sửa: chạy lại `gradeAlg`, gõ lại nguyên đề bị `CHUA_THU_GON`. Bỏ ghi chú lỗi trong `kieu_hong`. |
| H3-01 | Câu "viết lập phương của một tổng của 2x và 3y" khó hiểu → "Khai triển (2x + 3y)<sup>3</sup>", chấm thu-gon; 4 mã: TONG_HAI_LP, KHONG_LP_HE_SO, QUEN_HE_SO_3, KHONG_BP_HE_SO_GIUA. |
| H2-04 | Rút phần dẫn (biểu thức A của đề gốc), đề chỉ còn "Khai triển và bỏ ngoặc: −(4x − 3y)(4x + 3y)". |
| H1-04 | Thêm ý b "hệ số của y<sup>2</sup>" (đáp án 4) để bắt lỗi quên bình phương hệ số 2 của 2y (mã KHONG_BP_HE_SO_Y; 1 → BO_HE_SO_Y). |
| Mọi câu | Số mũ trong đề, lời hỏi, phương án, lời giải, lỗ hổng viết bằng `<sup>`. Biểu thức máy chấm (`dap_an`, `chap_nhan`, `dap_an_sai` của ý alg, `goc`) viết bằng `^` vì `parseAlg` không đọc `<sup>`. Riêng `nguon.nguyen_van` giữ nguyên như `de.json`. |
| H1-2-02, H1-2-03 | Kiểm bằng `gradeAlg`: (−3x − 1)<sup>2</sup>, (y − 2x)<sup>2</sup>, (−2x + y)<sup>2</sup> được nhận (so tương đương); ghi vào `chap_nhan`. |

Mỗi câu sửa có trường `sua_vong`. Sau sửa: `/tmp/t8-dt/final.mjs` chạy `gradeAlg` trên file JSON cuối: 225 lần gõ (đáp án, chap_nhan, đáp án sai), 0 lỗi; ý chọn/số qua bộ chấm lớp 6 đúng hết.

## 6. Sửa vòng 3 (16/12 21h, dò gốc thích ứng)

Founder đổi mục tiêu: bài chẩn đoán dò gốc theo `do_thi.json` (từ gốc lên; mỗi mảnh hỏi câu mức 1 đầu tiên, sai thì câu mức 1 thứ hai; tối đa 30 phút). Mọi câu có trường `muc`. Trong mỗi vị trí, câu mức 1 đứng đầu (thứ tự trong file = thứ tự hỏi).

- **Mức 1** gồm 19 câu: một thao tác của đúng mảnh đó, mức cơ bản, `phut` 0.75, không bẫy kép, chỉ cần các mảnh trong `can`.
  - D1: 3 câu. Tám vị trí còn lại: mỗi vị trí 2 câu.
  - Câu H1 mức 1 chỉ khai triển (2x + 3)², (x − 2y)².
  - Câu D3 mức 1 chỉ cộng hoặc trừ, không nhân.
- **Mức 2** gồm 19 câu: dài, nhiều bẫy, hoặc cần mảnh khác. Ví dụ D4-03 và H2-04 có dấu trừ trước tích (cần D3); H3-04 và H4-04 là bài rút gọn. Lý do của từng câu ghi trong `sua_vong`.
- **Câu mới (2 câu):**
  - **D4-05** (x + 2)(x − 3): mô tả trang Thư Lâm GK "Nhân đa thức với đa thức". Mã lỗi: đầu-đầu cuối-cuối, sai dấu tích, gộp sai dấu, sai dấu tự do.
  - **H3-05** khai triển (x + 3)³: rút từ Hát Môn TN14a M = (x + 3)³ − (x + 9)(x² + 3). Mã lỗi: TONG_HAI_LP, QUEN_HE_SO_3, QUEN_BP_B, LP_THANH_BP.
- **Thời gian:** tổng phút của các câu mức 1 là 14,25; cả ngân hàng nhóm là 36,25. Khối này trong bài dò gốc có 8 mảnh. Em đúng hết: 8 × 0,75 = 6 phút. Em sai câu đầu ở mọi mảnh: tối đa 12 phút.
- **`node --test toan8/web/test-adapt.mjs`:** 4/6 qua. 2 bài lỗi đều do mảnh T3 (nhóm hình chưa có đủ 2 câu, T4 hỏi trước T3), không phải do kc_dt.

## 7. Kiểm tra

Chạy `python3 /tmp/t8-dt/build.py`:
- sympy khai triển hoặc phân tích lại từng đề, độc lập với lời giải;
- `gradeAlg` chạy trên đáp án, mọi `chap_nhan` (ok:true) và mọi đáp án sai (đúng mã, không bao giờ ok);
- đáp án sai không trùng nhau, không trùng đáp án đúng.

Ý chọn, ý hai ô và ý số chạy qua bộ chấm lớp 6 (`/tmp/t8-dt/multi.mjs`). Kết quả: 0 lỗi. JSON parse được.


## Vòng 3b (16/12, giải mù vòng 3; sửa bởi agent kc_nt theo yêu cầu điều phối)

Sửa thẳng `kc_dt.json`, không qua `/tmp/t8-dt/build.py`. Nếu chạy lại build.py thì phải sửa cả `p1_d1.py` và `p5_h1.py`, nếu không sẽ mất hai sửa dưới đây.

| Câu | Đã sửa |
|---|---|
| D1-02 | Hai phương án đúng từng là hai phương án duy nhất có dấu trừ. Đổi hai phương án sai: 5x·3y thành −5x·3y, 2x<sup>2</sup>y·y thành −2x<sup>2</sup>y·y. Nay 4/6 phương án âm (2 đúng, 2 sai). Lời giải, lỗ hổng, `kieu_hong` sửa theo. Chấm lại bằng `/tmp/t8-dt/multi.mjs`: đáp án đúng ok, mỗi đáp án sai ra đúng mã. |
| H1-04 | Nhãn ý thống nhất: "a", "b" (ý đầu trước đây để rỗng). |

Mỗi câu sửa có `sua_vong` bắt đầu bằng "3b (16/12 giải mù): …".

## Vòng 4 (16/12, nền lớp 7; sửa bởi agent kc_nt theo yêu cầu điều phối)

Sửa thẳng `kc_dt.json` bằng `/tmp/t8-nt/dt4.py`, không qua `/tmp/t8-dt/build.py`. Mỗi câu đổi có `sua_vong` bắt đầu bằng "4 (16/12 nền lớp 7): …".

| Vị trí | Thứ tự hỏi (mức) | Đổi |
|---|---|---|
| KC:D1 | **D1-05** (1) · **D1-06** (1) · D1-01 (2) · D1-02 (2) · D1-03 (2) | **Mới D1-05**: thu gọn 4x<sup>2</sup>y·2x<sup>3</sup>y<sup>2</sup>, hệ số dương, không phân số; khuôn của đề Hát Môn. **Mới D1-06**: gõ bậc của −5x<sup>2</sup>y<sup>3</sup>z<sup>4</sup>, từ đề Thạch Thất TN2. D1-01 (hệ số âm, phân số) và D1-02 (chọn nhiều) xuống mức 2. |
| **KC:D2** (mới) | D1-04 (1) · **D2-02** (1) · **D2-03** (2) | D1-04 (thu gọn T) chuyển sang KC:D2, `manh` D2, giữ id cũ. **Mới D2-02**: bậc của G = 7x<sup>3</sup>y<sup>3</sup>z<sup>2</sup> − 3x<sup>2</sup>z + 2y, từ Hát Môn TN13a. **Mới D2-03**: giá trị 3x<sup>2</sup>y − (1/4)xy<sup>2</sup> tại x = −2, y = 1/3, từ Phan Chu Trinh 24 I.1; đáp số 73/18, mỗi lỗi một đáp số riêng; mức 2 vì máy tính làm hộ. |
| KC:D3 | D3-04 · D3-01 · … | D3-04 (cộng, không đổi dấu) đặt trước D3-01 (hiệu). |
| KC:H1 | **H1-05** (1) · H1-01 (1) · H1-02 (1) · H1-03 (2) · H1-04 (2) | **Mới H1-05**: khai triển (x + 2)<sup>2</sup>, tách từ Thực Nghiệm 26 Bài I.1a. (2x + 3)<sup>2</sup> xuống thứ hai. |

**Kiểm các mảnh còn lại:** câu mức 1 đầu tiên đều một thao tác, giữ nguyên. Cụ thể: D4-02 2y<sup>2</sup>(3x<sup>2</sup> − xy), D5-03 chia đơn thức, H1-2-01 điền đơn thức, H2-01 x<sup>2</sup> − 9, H3-05 (x + 3)<sup>3</sup>, H4-02 (x − 3)(x<sup>2</sup> + 3x + 9).

**Kiểm tra:** `/tmp/t8-nt/chkall.mjs` chấm mọi ý `alg` của kc_dt bằng `gradeAlg` và mọi ý `ans` bằng bộ chấm ô số: 0 lỗi.

## Vòng 5 (17/12, chị duyệt: đơn giản hoá)

**Quy tắc cho câu mức 1 và câu đầu mỗi vị trí:**
- đúng một thao tác;
- hệ số ≤ 10 (ưu tiên 1–5), số mũ ≤ 3, ≤ 3 hạng tử;
- không phân số hay số âm, trừ khi đó chính là thứ cần đo;
- kết quả ngắn.

Mỗi đáp án sai vẫn ứng với một lỗ hổng kiến thức. Mọi câu sửa có `sua_vong` "5 (17/12 founder: đơn giản hoá): …".

| Câu | Trước | Sau |
|---|---|---|
| D1-05 (đầu D1) | Thu gọn 4x<sup>2</sup>y·2x<sup>3</sup>y<sup>2</sup> | "Kết quả sau khi thu gọn của đơn thức 2x<sup>2</sup>y·3x là" (lời dẫn đúng cách đề Hát Môn hỏi, theo nhận xét KC:D1) → 6x<sup>3</sup>y |
| D1-06 | Bậc của −5x<sup>2</sup>y<sup>3</sup>z<sup>4</sup> | Bậc của x<sup>2</sup>y<sup>3</sup> → 5 |
| D1-04 (đầu D2) | T = 3a<sup>2</sup>b + 5ab − 7a<sup>2</sup>b − 2ab + 1 | 3x<sup>2</sup>y + xy − x<sup>2</sup>y → 2x<sup>2</sup>y + xy |
| D2-02 | Bậc của 7x<sup>3</sup>y<sup>3</sup>z<sup>2</sup> − 3x<sup>2</sup>z + 2y | Bậc của x<sup>3</sup>y<sup>2</sup> − 3xy + 2 → 5 |
| D2-03 (mức 2) | 3x<sup>2</sup>y − (1/4)xy<sup>2</sup> tại x = −2, y = 1/3 (73/18) | x<sup>2</sup>y − xy<sup>2</sup> tại x = −1, y = 3 → 12 |
| D3-04 (đầu D3) | P + Q, mỗi đa thức 3 hạng tử | (2x<sup>2</sup>y + xy) + (x<sup>2</sup>y − 3xy) → 3x<sup>2</sup>y − 2xy |
| D3-01 | (xy<sup>3</sup> − 2x<sup>2</sup>y<sup>2</sup> − 2) − (xy<sup>3</sup> + x<sup>2</sup>y<sup>2</sup> + 1) | (2x<sup>2</sup> + 3x) − (x<sup>2</sup> − x) → x<sup>2</sup> + 4x |
| D4-02 (đầu D4) | 2y<sup>2</sup>(3x<sup>2</sup> − xy) | 2x(x + 3y) |
| D5-03 (đầu D5) | (−12x<sup>6</sup>y<sup>4</sup>) : (4x<sup>3</sup>y) | 6x<sup>3</sup>y<sup>2</sup> : 2xy |
| D5-02 | (3x<sup>3</sup>y<sup>5</sup> − 6x<sup>2</sup>y<sup>2</sup> + 3xy) : 3xy | (6x<sup>3</sup> + 3x) : 3x |
| H1-05 (đầu H1, chị "cần sửa") | (x + 2)<sup>2</sup> | "Khai triển hằng đẳng thức (x + 3)<sup>2</sup>". **Lý do:** với b = 2 thì 2<sup>2</sup> = 2·2 = 4, nên lỗi "bình phương thành nhân 2" không lộ ra, và số 4 của 4x trùng số hạng 4. Với (x + 3)<sup>2</sup>, mỗi lỗi (thiếu 2ab, thiếu hệ số 2, 3<sup>2</sup> = 6, sai dấu) ra một đa thức riêng. |
| H3-05 (câu duy nhất của mảnh H3) | (x + 3)<sup>3</sup> (số 27) | (x + 1)<sup>3</sup> |
| H3-01 (mức 2) | (2x + 3y)<sup>3</sup> | (2x + 1)<sup>3</sup> |
| H4-02 (đầu KC:H4, mức 2) | (x − 3)(x<sup>2</sup> + 3x + 9) | (x − 2)(x<sup>2</sup> + 2x + 4) |

**Đổi mức:** H3-02, H4-02, H4-03 xuống mức 2, vì H3 và H4 nay là một mảnh "một câu".

**Đã kiểm, giữ nguyên:** H1-01, H1-02, H1-2-01, H1-2-02, H2-01, H2-03, D4-05.

**Trả lời nhận xét của chị:**
- **D3 khác D2:** D2 là thu gọn MỘT đa thức (bậc, giá trị). D3 là cộng, trừ HAI đa thức có ngoặc. Câu D3 nay viết rõ hai ngoặc.
- **H1-2 khác H1:** H1 là khai triển, chiều thuận. H1-2 là viết thành bình phương hoặc điền hạng tử, chiều ngược, cần cho phân tích nhân tử.
- **Chữ `<sup>` hiện thô trong lời giải (KC:D1):** dữ liệu đúng chuẩn `<sup>`; nếu bảng duyệt hiện thô thì lỗi ở chỗ hiển thị lời giải, cần dùng `rich()` như phương án.

Kiểm tra (vòng 5):
- `/tmp/t8-nt/chkall.mjs` chấm 104 ý gõ của kc_dt, kc_nt, nen_dt, bai (biểu thức bằng `gradeAlg`, ô số bằng bộ chấm ô số): 0 lỗi.
- sympy xác nhận đáp án mọi câu mới.
- `node --test toan8/web/test-adapt.mjs`: 8/8.
- `node toan8/web/sim-adapt.mjs 200`: em vững 21,7 phút; em mất gốc đại số 17,3 phút; em rất mất gốc 16,7 phút.

Sửa bằng `/tmp/t8-nt/v5.py`, sửa thẳng JSON từ bản lưu `/tmp/t8-nt/v5bak/`. Các script dựng cũ (`build.mjs`, `nen.mjs`, `/tmp/t8-dt/build.py`, `/tmp/t8-bai/build.py`) không còn là nguồn: chạy lại sẽ mất sửa vòng 5.
