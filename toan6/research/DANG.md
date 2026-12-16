# Dạng chuẩn Toán 6 HK1 và khớp câu đề thật · 16/12/2026

Dữ liệu máy đọc: `dang.json` (cùng thư mục). File có 3 phần: `dang` (bảng dạng chuẩn), `khop` (mỗi câu/ý của 37 đề trong `de.json` một dòng), `do_phu_chandoan` (đối chiếu với bài chẩn đoán `toan6/bank/chandoan/*.json`).
Đi theo trục: **mảnh kiến thức (`manh.json`) → dạng chuẩn → các câu đề thật khớp dạng**. Ngân hàng tự luyện của mỗi dạng lấy từ các dòng `khop` có cùng mã dạng (không sinh câu bằng thuật toán).

## 0. Tóm tắt

- **94 dạng chuẩn**: 91 dạng nội dung thuộc 29 mảnh + 3 dạng trình bày (T1, dạng ngang, không xếp câu đề). Trung bình 3 dạng/mảnh.
- **Đã khớp 746/746 câu/ý** của 37 đề (script kiểm: mỗi câu trong `de.json` có đúng một dòng trong `khop`). 742 câu vào dạng chuẩn, 4 câu `ngoai-pham-vi` (phần riêng hệ T tiếng Anh của Ban Mai), 0 câu `khong-ro`.
- 82 dạng có câu gốc; **9 dạng nội dung chưa có câu gốc nào** trong 37 đề (mục 4).
- **Thi nhiều nhất ở cuối HK1** (số đề trên 24 đề cuối HK1): `H4.tinh-thuan` 24/24; `H5.chi-phi-san-luong` 17/24; `Z3.nhom-hop-li` 16/24; `D1.hinh-co-truc` 15/24; `H5.dien-tich-phan` 14/24; `N4.nhieu-tang` 13/24; `Z7.mot-buoc` 13/24; `C7.bc-trong-khoang` 13/24; `Z1.so-doi` 12/24; `N5.nhieu-buoc` 11/24.
- **Dạng thi nhiều (≥ 5/37 đề) mà chẩn đoán chưa đo (H4): 14 dạng**. Nặng nhất vì có ở đề cuối HK1: `D1.hinh-co-truc` (15/24 đề cuối kì); `Z1.so-doi` (12/24 đề cuối kì); `C3.nhan-biet` (9/24 đề cuối kì); `C2.nhan-biet` (8/24 đề cuối kì); `N5.mot-buoc` (6/24 đề cuối kì); `Z3.tong-so-nguyen-khoang` (6/24 đề cuối kì); `Z1.y-nghia-thuc-te` (5/24 đề cuối kì). Bài chẩn đoán hiện **không có câu nào** cho các mảnh N1, C3, C4, Z1, Z8 (mục 6).
- **Cấu trúc kiến thức thiếu**: không có câu đề nào phải để `khong-ro`, nhưng phải thêm 13 dạng mà `manh.json` chưa ghi trong `dang_bai` (mục 5), nặng nhất là nhóm **bài nâng cao 0,5 điểm** (tổng lũy thừa chia hết: 10 đề) và **chia làm tròn thực tế** (5 đề).

## 1. Quy ước khớp

- ma = <mảnh>.<tên-ngắn>; mỗi dạng thuộc đúng một mảnh (manh), manh_phu chỉ để tham khảo.
- khop: mỗi phần tử của de[i].cau có đúng một dòng (de_idx, vi_tri). dang = mã dạng chuẩn, hoặc "ngoai-pham-vi" / "khong-ro".
- Câu Đ/S chùm hoặc ý ghép nhiều dạng: dang = dạng chính (để đếm), dang_phu = các dạng phụ (đếm riêng ở so_lan_y_phu).
- Tìm x: xếp N5.* khi mọi giá trị trong đề, bước trung gian và đáp số đều là số tự nhiên (kể cả khi đề ghi "số nguyên"); có số âm ở bất kì đâu thì Z7.*. Tích bằng 0 luôn là Z7.tich-bang-0.
- Biểu thức: có số âm ở phép nhân/chia/lũy thừa → Z6.bieu-thuc-hon-hop; chỉ cộng trừ số nguyên → Z3/Z4/Z5 (ngoặc sau dấu − → Z5); không có số âm → N2/N4.
- Bài hình thực tế: ý chỉ cần một công thức với số đo cho sẵn → H4.tinh-thuan; phải đọc/suy ra kích thước hoặc lấy tổng trừ phần → H5.dien-tich-phan; ra tiền/số cây/sản lượng → H5.chi-phi-san-luong; gạch → H5.lat-gach; rào → H5.rao-chu-vi.
- Ước/bội của MỘT số (kể cả tìm x ∈ Ư(a), B(a) kèm khoảng) → C1; của hai số trở lên → C5/C6.
- T1.* là dạng ngang (trình bày), không xếp câu đề; đo trên câu của dạng nội dung bằng K6.
- so_lan/so_de: đếm trên 37 đề (24 đề cuối HK1 + 13 đề giữa HK1 2026–2027); so_lan_hk1/so_de_hk1: chỉ 24 đề cuối HK1.
- do_phu_chandoan: "thi nhiều" = có ở ≥ 5/37 đề. H4 = dạng thi nhiều mà chẩn đoán chưa đo; H5 = chẩn đoán đo dạng không/ít thi.
- do_tren_may: duoc | mot-phan | khong (theo nghĩa của KIEN-THUC-HK1.md mục 4); ky_thuat dùng mã K1–K8 của toan6/bank/de/BRIEF.md.
- **Cột vị trí**: `TN` = trắc nghiệm nhiều lựa chọn, `DS` = Đúng/Sai, `TLN` = trả lời ngắn, `TLk` = tự luận Bài k (số bài lấy theo đề gốc, nên Bài 2 của trường này có thể là Bài 3 của trường khác).
- **Lệch so với `manh_goi_y` trong `de.json`**: 119 dòng có mảnh của dạng khác `manh_goi_y`. Phần lớn là chủ ý: ý đầu bài hình thực tế chỉ cần một công thức (H5 → H4, 37 dòng); tìm x mà `de.json` gợi ý Z7 nhưng không có số âm nào (Z7 → N5, 9 dòng); ước/bội của một số (C5/C6 → C1, 16 dòng); tính chất chia hết của tổng (C2 → C1, 8 dòng); chọn nhiệt độ thấp nhất, viết số âm cho độ sâu (Z9 → Z2/Z1, 12 dòng). **Khi gắn `manh` cho đề luyện, lấy theo mảnh của dạng chuẩn**, không theo `manh_goi_y`.

## 2. Bảng dạng chuẩn theo mảnh

Cột "Lần (đề)" đếm trên 37 đề; cột "Cuối HK1" đếm trên 24 đề cuối HK1. "Máy": được / một phần / không (như `KIEN-THUC-HK1.md` mục 4). "KT" là kỹ thuật thiết kế lại K1–K8 trong `toan6/bank/de/BRIEF.md`. Biến thể ghi kèm số câu. Mô tả nhận diện, lỗi hay gặp và cách đo đầy đủ nằm trong `dang.json`.

### N1. Tập hợp; ghi số tự nhiên, số La Mã; thứ tự trong N

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | Lần (đề) | Cuối HK1 | Vị trí | Máy | KT |
|---|---|---|---|---|---|---|---|---|
| `N1.liet-ke-tap` | Viết tập hợp bằng cách liệt kê phần tử (trong N) | Đề cho tập hợp bằng tính chất đặc trưng {x ∈ N ∣ …} hoặc bằng lời ("các số tự nhiên chẵn nhỏ hơn 8", "chữ cái trong từ…") và yêu cầu liệt kê hoặc chọn cách viết liệt kê đúng. Nếu x ∈ Z thì sang Z2.liet-ke-khoang. | ki-hieu (3); loi-mo-ta (3); N-sao (2); cach-viet (2) | 10 (9) | 2 (2) | TN (6), TL1 (4) | được | K1 |
| `N1.phan-tu` | Kí hiệu ∈, ∉; nhận biết N, N* | Chọn/điền ∈, ∉; khẳng định đúng/sai về phần tử của một tập cho trước; chọn số là số tự nhiên, chọn tập là N. | thuoc-khong-thuoc (8); nhan-biet-N (2) | 10 (9) | 2 (2) | TN (8), DS (2) | được | K1, K7 |
| `N1.so-phan-tu` | Đếm số phần tử của tập hợp | Hỏi số phần tử của tập cho bằng liệt kê, bằng tính chất hoặc dãy cách đều {10; 11; …; 29}. | liet-ke-roi-dem (2); day-cach-deu (1) | 3 (3) | 0 (0) | DS (1), TL1 (1), TLN (1) | được | K1 |
| `N1.la-ma` | Số La Mã đến 30 | Đọc hoặc viết số La Mã. | doc (1); viet (3) | 4 (4) | 1 (1) | TN (4) | được | K1 |

### N2. Bốn phép tính với số tự nhiên và tính chất (tính nhẩm, tính hợp lí)

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | Lần (đề) | Cuối HK1 | Vị trí | Máy | KT |
|---|---|---|---|---|---|---|---|---|
| `N2.nhom-so-hang` | Tính hợp lí tổng, hiệu trong N bằng cách nhóm số hạng | Tổng/hiệu nhiều số tự nhiên có cặp cộng tròn chục, tròn trăm (giao hoán, kết hợp). Không có thừa số chung, không có số âm. | chi-cong (10); cong-tru (3) | 13 (12) | 1 (1) | TL1 (8), TL2 (5) | một phần | K1, K3 |
| `N2.thua-so-chung` | Đặt thừa số chung a.b + a.c (trong N) | Biểu thức có thừa số chung để dùng tính chất phân phối, các số đều tự nhiên (số âm chỉ có thể xuất hiện ở bước cuối). Thừa số chung có số âm thì sang Z6.thua-so-chung-am. | hai-hang (2); ba-hang (5); tru-them-so (7); thua-so-an (5); hai-cap (1); co-luy-thua (2) | 22 (22) | 10 (10) | TL1 (19), TL2 (3) | một phần | K1, K3 |
| `N2.tien-mua-hang` | Bài toán tiền, mua hàng, sản xuất (số tự nhiên) | Bài lời văn chỉ cần bốn phép tính với số tự nhiên: tổng tiền mua nhiều món, có đủ tiền không, tiền thừa/thiếu, tiền lãi bán hàng, số sản phẩm. | tong-tien (5); du-thieu-tien (2); lai-ban-hang (1); san-xuat (2); suy-luan (1) | 11 (9) | 2 (2) | TL3 (9), TL4 (1), TL7 (1) | được | K1, K2 |
| `N2.chia-lam-tron` | Chia có dư trong thực tế: ít nhất / nhiều nhất bao nhiêu | Hỏi cần ít nhất bao nhiêu xe/hộp/tuần (thương làm tròn lên) hoặc mua được nhiều nhất bao nhiêu món (làm tròn xuống). | lam-tron-len (3); lam-tron-xuong (2) | 5 (5) | 1 (1) | TL3 (3), TN (1), TL4 (1) | được | K1, K2 |

### N3. Lũy thừa với số mũ tự nhiên; nhân, chia hai lũy thừa cùng cơ số

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | Lần (đề) | Cuối HK1 | Vị trí | Máy | KT |
|---|---|---|---|---|---|---|---|---|
| `N3.gia-tri-luy-thua` | Tính giá trị lũy thừa, a⁰, 1ⁿ | Tính giá trị một lũy thừa hoặc tổng hai lũy thừa đơn giản, kể cả a⁰ và 1ⁿ. Biểu thức có thêm phép tính khác thì sang N4. | luy-thua-thuong (2); mu-0-co-so-1 (2) | 4 (4) | 3 (3) | TN (4) | được | K1 |
| `N3.nhan-chia-cung-co-so` | Nhân, chia hai lũy thừa cùng cơ số | Viết kết quả nhân/chia lũy thừa cùng cơ số dưới dạng một lũy thừa; công thức aᵐ : aⁿ; đẳng thức lũy thừa đúng/sai. | nhan (1); chia (4); an-co-so (2); cong-thuc-khang-dinh (2) | 9 (9) | 2 (2) | TN (7), TLN (1), DS (1) | được | K1 |
| `N3.so-sanh-luy-thua` | So sánh hai lũy thừa; lũy thừa thực tế | So sánh 2³⁰ và 3²⁰; bài thực tế cắt giấy, vi khuẩn nhân đôi (theo manh.json, chưa gặp trong đề). | so-sanh (0); thuc-te (0) | 0 (0) | 0 (0) | **chưa gặp** | được | K1 |

### N4. Thứ tự thực hiện các phép tính

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | Lần (đề) | Cuối HK1 | Vị trí | Máy | KT |
|---|---|---|---|---|---|---|---|---|
| `N4.mot-tang` | Thứ tự thực hiện phép tính: không ngoặc hoặc một ngoặc tròn | Biểu thức số tự nhiên có lũy thừa, nhân chia, cộng trừ, không có ngoặc vuông/nhọn (tối đa một cặp ngoặc tròn). Có số âm thì sang Z6.bieu-thuc-hon-hop. | khong-ngoac (12); ngoac-tron (3); meo-thua-so-0 (1) | 16 (14) | 6 (6) | TL1 (10), TN (3), TL2 (2), TLN (1) | được | K1, K2 |
| `N4.nhieu-tang` | Thứ tự thực hiện phép tính: ngoặc nhiều tầng ( ) → [ ] → { } | Biểu thức số tự nhiên có ngoặc vuông hoặc ngoặc nhọn, ngoặc lồng nhau, thường kèm lũy thừa và a⁰, 1ⁿ. | hai-tang (10); ba-tang (9); co-mu-0-1 (5); meo-co-so-1 (2) | 26 (24) | 14 (13) | TL1 (21), TL2 (4), TL3 (1) | được | K1, K2 |
| `N4.ly-thuyet` | Lý thuyết thứ tự thực hiện phép tính | Chọn thứ tự đúng ( ) → [ ] → { } hoặc thứ tự lũy thừa → nhân chia → cộng trừ (câu lý thuyết, không tính). | — | 2 (2) | 1 (1) | TN (2) | được | choice |

### N5. Tìm x trong N (thành phần chưa biết, có ngoặc, có lũy thừa)

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | Lần (đề) | Cuối HK1 | Vị trí | Máy | KT |
|---|---|---|---|---|---|---|---|---|
| `N5.mot-buoc` | Tìm x trong N: một phép tính | x + a = b, x − a = b, a − x = b, a.x = b, a : x = b; kết quả và bước trung gian đều là số tự nhiên. Có số âm thì sang Z7.mot-buoc. | x-cong-tru (8); a-tru-x (4); nhan-chia (0); ve-phai-tinh-truoc (1) | 13 (13) | 6 (6) | TL2 (9), TL3 (4) | được | K1 |
| `N5.nhieu-buoc` | Tìm x trong N: hai bước trở lên (có ngoặc, nhân chia) | ax ± b = c, a(x ± b) = c, a − (x + b) = c, a − b(x − c) = d, (…) : c = d…; mọi giá trị trung gian là số tự nhiên. | hai-buoc (16); ba-buoc (6); bon-buoc (1); ve-phai-co-luy-thua (5); x-o-so-chia (3) | 31 (23) | 14 (11) | TL2 (27), TL3 (4) | được | K2 |
| `N5.an-o-so-mu` | Tìm x ở số mũ | x nằm ở số mũ: 3ˣ⁺¹ = 27, 3ˣ − 23 = 58, 2ˣ⁻² + 2ˣ = 10, 2ˣ⁺³.2² = … | mot-luy-thua (2); mot-luy-thua-them-buoc (5); tong-luy-thua-cung-co-so (5); tich-luy-thua (1) | 13 (13) | 6 (6) | TL2 (10), TL3 (3) | được | K2 |
| `N5.an-o-co-so` | Tìm x ở cơ số (biểu thức chứa x được nâng lũy thừa) | (x − 1)³ = 27, (3x − 1)³ − 21 = 104, x³ + 18 = 3².5, 3(x − 5)² = 147, (x + 1)² = 1³ + 2³ + 3³. | truc-tiep (1); them-buoc (8); ve-phai-tong-luy-thua (1); x-mu (2) | 12 (12) | 6 (6) | TL2 (11), TL3 (1) | được | K2 |

### C1. Quan hệ chia hết, ước và bội, tính chất chia hết của tổng/hiệu; phép chia có dư

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | Lần (đề) | Cuối HK1 | Vị trí | Máy | KT |
|---|---|---|---|---|---|---|---|---|
| `C1.uoc-boi` | Ước và bội của một số | Chọn ước/bội của một số; viết Ư(a), B(a); đếm số ước, số bội trong dãy; tổng các ước. Chỉ một số (hai số trở lên thì sang C5/C6). | chon-uoc-boi (4); viet-tap (1); dem-uoc-boi (2); tong-uoc (1) | 8 (7) | 1 (1) | TN (7), TL1 (1) | được | K1 |
| `C1.tim-x-uoc-boi` | Tìm x là ước/bội của một số, kèm điều kiện | x ∈ Ư(a) hoặc a ⋮ x; x ∈ B(a) hoặc x ⋮ a; kèm khoảng (4 ≤ x < 15, có hai chữ số). Chỉ một số; hai số trở lên thì sang C5.tim-x-uc / C6.tim-x-bc. | x-la-uoc (3); x-la-boi (3) | 6 (6) | 0 (0) | TL2 (4), TL3 (2) | được | K1, K6 |
| `C1.chia-het-tong` | Tính chất chia hết của tổng, hiệu | Xét tổng/hiệu/biểu thức có chia hết cho m không mà không tính; tìm x trong danh sách để tổng (không) chia hết; khẳng định tổng quát (a ⋮ 2, b ⋮ 4 thì a + b ⋮ ?). | chon-tong (6); tim-x-trong-tong (5); khang-dinh-tong-quat (1) | 12 (12) | 2 (2) | TN (11), TLN (1) | được | multi, choice |
| `C1.chia-co-du` | Phép chia có dư: tìm số bị chia, số dư | a = b.q + r, 0 ≤ r < b (theo manh.json, chưa gặp câu riêng trong 37 đề). | — | 0 (0) | 0 (0) | **chưa gặp** | được | K1 |
| `C1.nc-tong-luy-thua` | Nâng cao: tổng lũy thừa cùng cơ số | A = 1 + a + a² + … + aⁿ: chứng minh chia hết (nhóm số hạng), tính tổng (aA − A), so sánh với aⁿ⁺¹, tìm số dư. | chung-minh-chia-het (7); tinh-tong (2); so-du (1) | 10 (10) | 4 (4) | TL5 (8), TL6 (2) | một phần | K5, K8 |
| `C1.nc-chia-het-bieu-thuc` | Nâng cao: tìm n ∈ N để (an + b) ⋮ (cn + d) | n tự nhiên; biến đổi an + b = k(cn + d) + r rồi r ⋮ (cn + d). Bản số nguyên (ước nguyên, phân số có giá trị nguyên) sang Z8.nc-uoc-bieu-thuc. | he-so-1 (3); he-so-khac-1 (2); bai-loi-van (1) | 6 (6) | 2 (2) | TL6 (3), TL5 (3) | một phần | K1, K8 |
| `C1.nc-so-hoc-khac` | Nâng cao: bài số học/tư duy khác | Bài 0,5 điểm không thuộc các dạng nâng cao trên: phương trình lũy thừa nghiệm tự nhiên, tích số liên tiếp, nguyên lí Dirichlet, bảng số, đếm theo quy luật. | phuong-trinh-luy-thua (2); dirichlet-bang-so (2); dem-quy-luat (1) | 5 (4) | 2 (1) | TL5 (4), TL6 (1) | một phần | K5, K8 |

### C2. Dấu hiệu chia hết cho 2, 5, 3, 9

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | Lần (đề) | Cuối HK1 | Vị trí | Máy | KT |
|---|---|---|---|---|---|---|---|---|
| `C2.nhan-biet` | Dấu hiệu chia hết cho 2, 5, 3, 9: nhận biết | Chọn số (trong danh sách) chia hết cho 2, 5, 3, 9 hoặc kết hợp; khẳng định đúng/sai về dấu hiệu. | cho-2-5 (4); cho-3-9 (1); ket-hop (5); khang-dinh (2) | 12 (12) | 8 (8) | TN (10), DS (2) | được | multi, choice |
| `C2.tim-chu-so` | Tìm chữ số * để số chia hết | Tìm một hoặc hai chữ số chưa biết để số chia hết cho 2, 3, 5, 9. | mot-chu-so (4); hai-chu-so (4) | 8 (8) | 2 (2) | TL2 (3), TL4 (2), TN (2), TLN (1) | được | K1 |

### C3. Số nguyên tố, hợp số

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | Lần (đề) | Cuối HK1 | Vị trí | Máy | KT |
|---|---|---|---|---|---|---|---|---|
| `C3.nhan-biet` | Nhận biết số nguyên tố, hợp số | Chọn số/tập toàn số nguyên tố hoặc hợp số; liệt kê số nguyên tố nhỏ hơn n; kết quả phép tính có là số nguyên tố không. | chon-so (7); chon-tap (7); liet-ke (3); ket-qua-phep-tinh (2) | 19 (18) | 9 (9) | TN (17), DS (1), TL1 (1) | được | multi, choice |
| `C3.khang-dinh` | Khẳng định đúng/sai về số nguyên tố, hợp số | Chọn khẳng định đúng/sai: mọi số nguyên tố đều lẻ, 0 và 1, số nguyên tố chẵn duy nhất… | — | 1 (1) | 0 (0) | TN (1) | được | — |
| `C3.nc-so-nguyen-to-p` | Nâng cao: số nguyên tố p | Tìm p (hoặc p, q) nguyên tố thỏa điều kiện; chứng minh với p > 3 (xét dạng 3k ± 1). | — | 3 (3) | 2 (2) | TL5 (3) | một phần | K5, K8 |

### C4. Phân tích một số ra thừa số nguyên tố

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | Lần (đề) | Cuối HK1 | Vị trí | Máy | KT |
|---|---|---|---|---|---|---|---|---|
| `C4.phan-tich` | Phân tích ra thừa số nguyên tố | Phân tích một số ra thừa số nguyên tố (chọn hoặc viết), tập ước nguyên tố. | chon-dap-an (6); tu-luan (1); uoc-nguyen-to (1) | 8 (7) | 3 (2) | TN (7), TL4 (1) | được | K1 |

### C5. Ước chung, ƯCLN; số nguyên tố cùng nhau; rút gọn về phân số tối giản

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | Lần (đề) | Cuối HK1 | Vị trí | Máy | KT |
|---|---|---|---|---|---|---|---|---|
| `C5.ucln-uc` | Tìm ƯCLN, ước chung | Tìm ƯCLN của số cụ thể hoặc cho dạng phân tích; viết tập ƯC. | so-cu-the (2); dang-phan-tich (1); tap-uc (1) | 4 (4) | 4 (4) | TN (2), TL1 (1), TLN (1) | được | K1 |
| `C5.tim-x-uc` | Tìm x thuộc ƯC kèm điều kiện | a ⋮ x, b ⋮ x (x ∈ ƯC(a, b)) và x lớn nhất hoặc x trong khoảng. | x-lon-nhat (3); x-trong-khoang (3) | 6 (6) | 5 (5) | TL2 (6) | được | K1, K4 |
| `C5.phan-so-toi-gian` | Rút gọn phân số về tối giản | Rút gọn bằng ƯCLN; chọn phân số tối giản. | — | 1 (1) | 1 (1) | TN (1) | được | K1 |
| `C5.nc-nguyen-to-cung-nhau` | Nâng cao: nguyên tố cùng nhau, phân số tối giản | Chứng minh hai biểu thức theo n nguyên tố cùng nhau / phân số tối giản; tìm n để phân số rút gọn được. | chung-minh-ntcn (3); phan-so-toi-gian (1); tim-n-rut-gon (1); bai-loi-van (1) | 6 (6) | 6 (6) | TL5 (5), TL6 (1) | một phần | K5, K8 |
| `C5.nc-ucln` | Nâng cao: ƯCLN, ƯC qua phép chia có dư, tổng và ƯCLN | Chia có dư suy ra ƯC (566 chia a dư 34…); biết a + b và ƯCLN tìm a, b; phương trình có ƯCLN. | chia-co-du (1); tong-va-ucln (1); phuong-trinh (1) | 3 (3) | 3 (3) | TL5 (2), TL6 (1) | một phần | K1, K8 |

### C6. Bội chung, BCNN; quy đồng mẫu bằng BCNN

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | Lần (đề) | Cuối HK1 | Vị trí | Máy | KT |
|---|---|---|---|---|---|---|---|---|
| `C6.bcnn-bc` | Tìm BCNN; nhận biết bội chung | Tìm BCNN của số cụ thể hoặc cho dạng phân tích; chọn số là bội chung. | so-cu-the (1); dang-phan-tich (2); chon-boi-chung (1) | 4 (4) | 4 (4) | TN (4) | được | K1 |
| `C6.tim-x-bc` | Tìm x thuộc BC kèm điều kiện; viết tập BC | x ⋮ a, x ⋮ b (…) và x trong khoảng / x nhỏ nhất khác 0; viết tập BC nhỏ hơn n. | x-trong-khoang (3); x-nho-nhat (1); viet-tap-bc (1) | 5 (5) | 5 (5) | TL2 (4), TL1 (1) | được | K1 |
| `C6.mau-chung` | Mẫu chung nhỏ nhất khi quy đồng | Tìm mẫu chung nhỏ nhất của hai phân số bằng BCNN (có trong đề cương Giảng Võ 2, chưa gặp trong 37 đề). | — | 0 (0) | 0 (0) | **chưa gặp** | được | K1 |
| `C6.nc-bc-chia-du` | Nâng cao: số chia cho các số có dư khác nhau | Số nhỏ nhất chia 3 dư 2, chia 5 dư 3, chia 7 dư 4 (thêm/bớt để thành BC); dữ kiện chia có dư suy ra nguyên tố cùng nhau thì xếp C5.nc-nguyen-to-cung-nhau. | — | 1 (1) | 1 (1) | TL5 (1) | một phần | K1, K8 |

### C7. Bài toán thực tế dùng ƯC, ƯCLN, BC, BCNN

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | Lần (đề) | Cuối HK1 | Vị trí | Máy | KT |
|---|---|---|---|---|---|---|---|---|
| `C7.bc-trong-khoang` | Bài lời văn BC trong khoảng (xếp hàng, bó, vỉ, xe vừa đủ) | Xếp hàng/đội/bó/vỉ/khay/xe a, b, c đều vừa đủ, số lượng trong khoảng → x ∈ BC(a, b, c) trong khoảng. | hai-so (0); ba-so (12); kem-cau-hoi-phu (1) | 13 (13) | 13 (13) | TL3 (11), TL4 (2) | một phần | K1, K2, K4, K6 |
| `C7.bc-du-thieu` | Bài lời văn BC ± r (xếp hàng thừa/thiếu) | Xếp hàng a, b, c đều thừa (thiếu) r người → x ∓ r ∈ BC (chưa gặp trong 37 đề; có trong đề cương). | — | 0 (0) | 0 (0) | **chưa gặp** | một phần | K1, K4 |
| `C7.ucln-chia-qua` | Bài lời văn ƯCLN: chia đều nhiều nhất, mỗi phần bao nhiêu | Chia đều a, b, c món thành nhiều nhất bao nhiêu phần → ƯCLN; mỗi phần có bao nhiêu món mỗi loại; hoặc kiểm tra chia được k phần không. | hai-loai (5); ba-loai (6); chi-hoi-so-phan (3); chi-hoi-moi-phan (3); kiem-tra-so-phan (2) | 19 (15) | 12 (11) | TL3 (14), TL4 (4), TL2 (1) | một phần | K1, K4, K6 |
| `C7.bcnn-chu-ki` | Bài lời văn BCNN chu kì (đèn nháy, xe buýt gặp lại) | Các sự việc lặp lại theo chu kì a, b, c; hỏi sau ít nhất bao lâu cùng lặp lại (chưa gặp trong 37 đề; có trong đề cương). | — | 0 (0) | 0 (0) | **chưa gặp** | một phần | K1, K4 |

### Z1. Số nguyên âm, tập Z, số đối, trục số, ý nghĩa thực tế

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | Lần (đề) | Cuối HK1 | Vị trí | Máy | KT |
|---|---|---|---|---|---|---|---|---|
| `Z1.so-doi` | Số đối | Tìm số đối của một số; tập gồm các phần tử và số đối của chúng. | mot-so (3); so-doi-cua-so-am (7); tap-va-so-doi (2) | 12 (12) | 12 (12) | TN (11), TLN (1) | được | K1 |
| `Z1.nhan-biet-Z` | Nhận biết số nguyên, tập Z, kí hiệu ∈ Z/N | Chọn khẳng định về ∈ Z, ∈ N; số nguyên âm/dương; cấu tạo tập Z. | — | 6 (4) | 6 (4) | TN (5), DS (1) | được | multi |
| `Z1.truc-so` | Trục số | Điểm trên trục số biểu diễn số nguyên nào; vẽ/đọc trục số. | — | 1 (1) | 1 (1) | TN (1) | được | K7 |
| `Z1.y-nghia-thuc-te` | Dùng số nguyên biểu diễn đại lượng thực tế | Viết số nguyên âm biểu thị độ sâu, nhiệt độ dưới 0; chọn cách diễn đạt lại thông tin "độ cao −65 m". | — | 5 (5) | 5 (5) | TL3 (3), TN (2) | được | K1 |

### Z2. Thứ tự, so sánh số nguyên; liệt kê tập số nguyên trong khoảng

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | Lần (đề) | Cuối HK1 | Vị trí | Máy | KT |
|---|---|---|---|---|---|---|---|---|
| `Z2.sap-xep` | Sắp xếp số nguyên tăng/giảm dần | Sắp xếp dãy có số âm. | tang-dan (5); giam-dan (3) | 8 (8) | 8 (8) | TN (7), TL1 (1) | được | order |
| `Z2.so-sanh-khang-dinh` | So sánh số nguyên; khẳng định về thứ tự | So sánh hai/ba số; khẳng định: số nguyên âm lớn nhất, số nguyên lớn nhất bé hơn −9, tổng số nguyên âm lớn nhất và số nguyên dương nhỏ nhất… | — | 7 (7) | 7 (7) | TN (7) | được | multi |
| `Z2.liet-ke-khoang` | Liệt kê/đếm số nguyên trong khoảng | {x ∈ Z ∣ a < x ≤ b}: liệt kê, đếm số phần tử, chọn cách viết. | liet-ke (7); dem (2) | 9 (8) | 9 (8) | TN (7), TL1 (1), DS (1) | được | K1 |
| `Z2.nhiet-do-thap-nhat` | Chọn đại lượng âm thấp nhất/cao nhất trong bảng | Bảng nhiệt độ (thành phố, hành tinh, nhiệt độ nóng chảy) — chọn nơi/chất thấp nhất. | — | 7 (7) | 7 (7) | TN (7) | được | order, choice |

### Z3. Cộng hai số nguyên (cùng dấu, khác dấu)

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | Lần (đề) | Cuối HK1 | Vị trí | Máy | KT |
|---|---|---|---|---|---|---|---|---|
| `Z3.cong-hai-so` | Cộng hai số nguyên | Tổng hai số nguyên cùng dấu/khác dấu; khẳng định về dấu của tổng. | cung-dau-am (2); khac-dau (5); khang-dinh (1) | 8 (8) | 8 (8) | TL1 (4), TN (3), DS (1) | được | K1 |
| `Z3.nhom-hop-li` | Tổng nhiều số nguyên: nhóm số đối, nhóm tròn trăm | Tổng/hiệu nhiều số nguyên có cặp số đối hoặc nhóm thành tròn trăm; ngoặc đứng sau dấu + cũng xếp vào đây. Ngoặc sau dấu − thì sang Z5. | cap-so-doi (10); tron-tram (5); ngoac-dau-cong (2) | 17 (16) | 17 (16) | TL1 (17) | một phần | K1, K3 |
| `Z3.tong-so-nguyen-khoang` | Tổng các số nguyên trong khoảng / tổng phần tử của tập | Tổng các số nguyên x thỏa a < x < b (nhóm cặp số đối), tổng các phần tử của tập cho trước. | doi-xung (1); lech (5) | 6 (6) | 6 (6) | TN (4), TLN (1), TL1 (1) | được | K2 |

### Z4. Trừ số nguyên (a − b = a + (−b)), nhất là trừ số âm

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | Lần (đề) | Cuối HK1 | Vị trí | Máy | KT |
|---|---|---|---|---|---|---|---|---|
| `Z4.tru-hai-so` | Trừ hai số nguyên | a − b khi b âm hoặc a < b. | — | 1 (1) | 1 (1) | TL2 (1) | được | K1 |
| `Z4.day-cong-tru` | Biểu thức cộng trừ nhiều số nguyên (không có cặp nhóm đặc biệt) | Ba số hạng trở lên, chỉ + −, không có cặp số đối/tròn trăm rõ ràng; tính lần lượt. | — | 3 (3) | 3 (3) | TL1 (2), TL2 (1) | được | K1, K2 |

### Z5. Quy tắc dấu ngoặc

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | Lần (đề) | Cuối HK1 | Vị trí | Máy | KT |
|---|---|---|---|---|---|---|---|---|
| `Z5.bo-ngoac-viet` | Bỏ dấu ngoặc: viết/chọn biểu thức sau khi bỏ ngoặc | Chọn hoặc viết biểu thức nhận được khi bỏ ngoặc (chưa tính); Đ/S từng cách bỏ ngoặc. | ngoac-dau-tru (2); dau-tru-dau-bieu-thuc (1); dung-sai (2) | 5 (4) | 5 (4) | TN (2), DS (2), TLN (1) | được | K1 |
| `Z5.tinh-hop-li-bo-ngoac` | Tính hợp lí có ngoặc đứng sau dấu − | Biểu thức có ngoặc đứng sau dấu − (kể cả trong N: 123 − (123 − 15)), tính hợp lí bằng cách bỏ ngoặc rồi nhóm. | mot-ngoac (3); hai-ngoac (4); ngoac-vuong (2) | 9 (9) | 9 (9) | TL1 (7), TL3 (1), TL2 (1) | một phần | K1, K3 |

### Z6. Nhân, chia hết số nguyên; dấu của tích và lũy thừa số âm

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | Lần (đề) | Cuối HK1 | Vị trí | Máy | KT |
|---|---|---|---|---|---|---|---|---|
| `Z6.nhan-chia` | Nhân, chia hai số nguyên; dấu của tích; lũy thừa số âm | Tích/thương hai số nguyên, dấu của tích nhiều thừa số, (−2)² và −2², (−1)ⁿ đứng riêng (trong đề chủ yếu nằm trong biểu thức, xem Z6.bieu-thuc-hon-hop). | — | 0 (0) | 0 (0) | **chưa gặp** | được | K1 |
| `Z6.thua-so-chung-am` | Đặt thừa số chung khi có số âm | a.b + a.c có thừa số âm hoặc phải đổi dấu để thấy thừa số chung (47.69 − 31.(−47); 15.(−73) + 73.15). | thua-so-chung-am (4); can-doi-dau (3); tru-them-so (2) | 9 (9) | 9 (9) | TL1 (6), TL2 (2), TL3 (1) | một phần | K1, K3 |
| `Z6.bieu-thuc-hon-hop` | Thứ tự thực hiện phép tính có số nguyên âm | Biểu thức có nhân/chia với số âm, lũy thừa của số âm, ngoặc cho kết quả âm, kết hợp thứ tự thực hiện. | mot-tang (5); nhieu-tang (1); luy-thua-so-am (1) | 7 (6) | 7 (6) | TL1 (6), TL3 (1) | được | K1, K2 |

### Z7. Tìm x trong Z (kể cả có ngoặc, tích bằng 0)

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | Lần (đề) | Cuối HK1 | Vị trí | Máy | KT |
|---|---|---|---|---|---|---|---|---|
| `Z7.mot-buoc` | Tìm x trong Z: một phép tính (có số âm) | x ± a = b, a − x = b có số âm trong đề hoặc đáp số; vế trái/phải có thể cần tính trước. | x-cong-tru (10); a-tru-x (2); ve-phai-tinh-truoc (2) | 14 (13) | 14 (13) | TL2 (14) | được | K1 |
| `Z7.nhieu-buoc` | Tìm x trong Z: nhiều bước (ngoặc, nhân chia, có số âm) | Hai bước trở lên và có số âm ở đề, bước trung gian hoặc đáp số. | hai-buoc (4); ba-buoc (3); ngoac-sau-dau-tru (4); chia-nhan-so-am (2); dat-nhan-tu-chung (1); co-luy-thua (1) | 15 (10) | 15 (10) | TL2 (14), TL3 (1) | được | K2 |
| `Z7.tich-bang-0` | Tích bằng 0 | (x − a)(bx + c) = 0 và biến thể; kể cả khi đề hỏi số tự nhiên (phải loại nghiệm). | hai-nghiem (5); mot-thua-so-vo-nghiem (1); binh-phuong (1); loc-nghiem-N (0) | 7 (7) | 7 (7) | TL2 (7) | được | K1 |

### Z8. Ước và bội trong Z

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | Lần (đề) | Cuối HK1 | Vị trí | Máy | KT |
|---|---|---|---|---|---|---|---|---|
| `Z8.uoc-boi-nguyen` | Ước và bội trong Z | Tập ước nguyên của một số; bội nguyên trong khoảng ({x ∈ Z ∣ x ⋮ 2, −1 < x ≤ 6}). | tap-uoc (3); boi-trong-khoang (1) | 4 (4) | 4 (4) | TN (3), TL1 (1) | được | K1 |
| `Z8.nc-uoc-bieu-thuc` | Nâng cao: x nguyên để (ax + b) ⋮ (cx + d), phân số có giá trị nguyên | x (hoặc n) nguyên; dùng ước nguyên (cả âm). | — | 2 (2) | 2 (2) | TL5 (2) | một phần | K1, K8 |
| `Z8.nc-phuong-trinh-tich` | Nâng cao: tìm x, y nguyên từ phương trình dạng xy | Đưa 2xy − 4x + y = 14 về (2x + 1)(y − 2) = … rồi xét ước. | — | 2 (2) | 2 (2) | TL4 (1), TL5 (1) | một phần | K1, K8 |

### Z9. Bài toán thực tế với số nguyên

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | Lần (đề) | Cuối HK1 | Vị trí | Máy | KT |
|---|---|---|---|---|---|---|---|---|
| `Z9.nhiet-do` | Nhiệt độ tăng/giảm | Nhiệt độ thay đổi qua một hoặc nhiều mốc, theo giờ; nhiệt độ sôi/nóng chảy chênh nhau. | mot-moc (5); nhieu-moc (3); theo-gio (1) | 9 (9) | 9 (9) | TL3 (5), TLN (2), TN (1), TL6 (1) | một phần | K1, K4 |
| `Z9.do-cao` | Độ cao, độ sâu | Tàu ngầm lặn thêm; chênh lệch độ cao giữa hai điểm (núi và tàu ngầm). | lan-them (2); chenh-lech (2) | 4 (4) | 4 (4) | TL3 (2), TLN (1), TN (1) | một phần | K1, K4 |
| `Z9.lai-lo` | Lãi, lỗ, nợ (số nguyên) | Lãi lỗ qua các tháng, nợ/có (chưa gặp trong 37 đề; có trong đề cương Tân Khai, Giảng Võ 2). | — | 0 (0) | 0 (0) | **chưa gặp** | một phần | K1 |

### H1. Tam giác đều, hình vuông, lục giác đều: nhận dạng và yếu tố cơ bản

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | Lần (đề) | Cuối HK1 | Vị trí | Máy | KT |
|---|---|---|---|---|---|---|---|---|
| `H1.nhan-dang` | Nhận dạng tam giác đều, hình vuông, lục giác đều | Chọn hình là tam giác đều/hình vuông/lục giác đều trong hình vẽ, lưới ô vuông hoặc ảnh thực tế. | hinh-ve (4); anh-thuc-te (4) | 8 (8) | 2 (2) | TN (8) | được | K7 |
| `H1.yeu-to` | Yếu tố của tam giác đều, hình vuông, lục giác đều | Khẳng định về cạnh, góc, đường chéo; kể tên cạnh, đường chéo chính/phụ của lục giác đều; hình có 4 cạnh bằng nhau và 4 góc vuông. | — | 4 (3) | 1 (1) | TN (2), TL5 (1), DS (1) | được | multi |

### H2. Hình chữ nhật, hình thoi, hình bình hành, hình thang cân: yếu tố cơ bản

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | Lần (đề) | Cuối HK1 | Vị trí | Máy | KT |
|---|---|---|---|---|---|---|---|---|
| `H2.tinh-chat` | Tính chất cạnh, góc, đường chéo của hình chữ nhật, thoi, bình hành, thang cân | Chọn/Đ-S khẳng định về cạnh, góc, đường chéo của bốn tứ giác. | — | 15 (12) | 7 (4) | TN (9), DS (6) | được | multi |
| `H2.nhan-dang` | Nhận dạng tứ giác; kể tên yếu tố | Chọn hình thang cân/bình hành/chữ nhật/thoi trong hình vẽ; vật có dạng hình gì; kể tên đỉnh, cạnh, góc, đường chéo. | chon-hinh (2); ke-ten-yeu-to (2) | 4 (4) | 2 (2) | TN (3), TL5 (1) | được | K7 |
| `H2.dem-hinh` | Đếm số hình trong hình ghép | Đếm số hình thang/bình hành/vuông tạo thành trong một hình ghép. | — | 3 (3) | 1 (1) | TN (3) | được | K1, K7 |

### H3. Vẽ hình bằng dụng cụ học tập

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | Lần (đề) | Cuối HK1 | Vị trí | Máy | KT |
|---|---|---|---|---|---|---|---|---|
| `H3.ve-hinh` | Vẽ hình bằng dụng cụ | Vẽ hình vuông, chữ nhật, bình hành, tam giác đều theo số đo, kèm câu hỏi nêu đường chéo/đoạn bằng nhau. | — | 3 (3) | 2 (2) | TL4 (2), TL5 (1) | không | K5, K7 |

### H4. Chu vi và diện tích các tứ giác đã học (công thức)

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | Lần (đề) | Cuối HK1 | Vị trí | Máy | KT |
|---|---|---|---|---|---|---|---|---|
| `H4.tinh-thuan` | Chu vi, diện tích khi cho đủ số đo | Áp dụng một công thức chu vi/diện tích (vuông, chữ nhật, thoi, bình hành, thang cân, tam giác đều, lục giác đều), kể cả ý đầu của bài hình thực tế; kích thước có thể cho gián tiếp một bước (rộng bằng nửa dài). | chu-vi (13); dien-tich (28); ca-hai (4); kich-thuoc-gian-tiep (4); khang-dinh-cong-thuc (0) | 49 (33) | 34 (24) | TL4 (25), TN (13), TL5 (8), TLN (2), TL3 (1) | được | K1 |
| `H4.tinh-nguoc` | Bài ngược: biết chu vi/diện tích tìm cạnh, chiều cao; chu vi ↔ diện tích | Cho chu vi hoặc diện tích, tìm cạnh/chiều cao/đường chéo, hoặc tìm đại lượng kia (vuông có chu vi 40 → diện tích). | tim-canh (9); chu-vi-sang-dien-tich (6); dien-tich-sang-chu-vi (2) | 17 (15) | 9 (9) | TN (13), TLN (2), TL4 (2) | được | K2 |
| `H4.so-sanh-ghep` | So sánh diện tích; hình ghép từ nhiều hình bằng nhau | Hình nào có diện tích nhỏ nhất; hình chữ nhật chia thành 5 hình bằng nhau biết chu vi. | so-sanh (2); ghep (1) | 3 (3) | 2 (2) | TN (2), TLN (1) | được | K1 |

### H5. Bài toán thực tế chu vi, diện tích (lát gạch, rào, lối đi, chi phí)

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | Lần (đề) | Cuối HK1 | Vị trí | Máy | KT |
|---|---|---|---|---|---|---|---|---|
| `H5.dien-tich-phan` | Bài hình thực tế: diện tích một phần (hình bên trong, phần còn lại, lối đi) | Trong bài mảnh vườn/sân: tính diện tích phần trồng (hình bên trong đọc số đo từ hình hoặc phải suy ra), phần còn lại (lấy tổng trừ), lối đi; hoặc kích thước phải suy ra trước. | hinh-ben-trong (5); phan-con-lai (6); loi-di (3); suy-ra-kich-thuoc (8) | 22 (21) | 15 (14) | TL4 (18), TL5 (4) | một phần | K2, K6 |
| `H5.rao-chu-vi` | Bài hình thực tế: rào, đi quanh, khung | Rào xung quanh (trừ cổng), số cọc, mét lưới, đi bộ n vòng, tổng độ dài khung kim loại, tiền rào. | tru-cong (3); coc-rao (1); nhieu-vong (1); khung (1) | 7 (7) | 3 (3) | TL4 (4), TL5 (1), TN (1), TL3 (1) | một phần | K2 |
| `H5.chi-phi-san-luong` | Bài hình thực tế: chi phí, số cây, sản lượng, lãi | Từ diện tích tính tiền (× đơn giá), số cây (cây/m² hoặc m²/cây), sản lượng kg, lãi = thu − chi, có đủ tiền không. | nhan-don-gia (11); chia-dien-tich (6); hai-loai (2); nhieu-khoan (1); lai (1); du-tien (1) | 22 (22) | 17 (17) | TL4 (17), TL5 (3), TL3 (2) | một phần | K1, K2 |
| `H5.lat-gach` | Bài hình thực tế: lát gạch, thảm (đổi đơn vị, số viên, số thùng) | Gạch/thảm hình vuông cạnh cho bằng cm/dm: đổi đơn vị, diện tích một viên, số viên, số thùng/bộ (làm tròn lên), tiền. | so-vien (6); so-thung (2); tien-gach (2) | 10 (8) | 4 (3) | TL4 (7), TL5 (2), TN (1) | một phần | K2 |
| `H5.nc-tu-duy-hinh` | Nâng cao: bài tư duy hình, đếm, diện tích theo quy luật | Gạch trên hai đường chéo, thảm Sierpinski, diện tích theo phần trăm/phân số, tổng diện tích qua các bước. | — | 4 (4) | 3 (3) | TL5 (3), TL6 (1) | một phần | K8 |

### D1. Hình có trục đối xứng

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | Lần (đề) | Cuối HK1 | Vị trí | Máy | KT |
|---|---|---|---|---|---|---|---|---|
| `D1.hinh-co-truc` | Chọn hình có/không có trục đối xứng | Trong các hình (hình học, biển báo, cờ, chữ cái, đồ vật) chọn hình có hoặc không có trục đối xứng. | hinh-hoc (5); bien-bao-co (5); chu-cai (3); do-vat (2) | 15 (15) | 15 (15) | TN (13), TL4 (2) | một phần | K7 |
| `D1.so-truc` | Số trục đối xứng của một hình; chỉ ra trục | Số trục đối xứng của hình thoi, chữ nhật, lục giác đều…; khẳng định về trục; vẽ/chỉ trục của một hình. | so-truc (4); khang-dinh (2); ve-chi-truc (1) | 7 (6) | 7 (6) | TN (4), TL3 (1), TL7 (1), TL4 (1) | một phần | K7 |

### D2. Hình có tâm đối xứng

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | Lần (đề) | Cuối HK1 | Vị trí | Máy | KT |
|---|---|---|---|---|---|---|---|---|
| `D2.hinh-co-tam` | Chọn hình/chữ có/không có tâm đối xứng | Chọn hình hình học, chữ cái, biển báo có hoặc không có tâm đối xứng; chỉ tâm của một hình. | hinh-hoc (3); chu-cai (2); bien-bao (2) | 7 (7) | 7 (7) | TN (7) | một phần | K7 |
| `D2.tam-la-trung-diem` | Tâm đối xứng là trung điểm: tính độ dài | M là tâm đối xứng của đoạn AB (hoặc giao điểm đường chéo), tính MB. | — | 1 (1) | 1 (1) | TN (1) | được | K1 |

### D3. Hoàn thiện hình đối xứng, gấp cắt giấy

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | Lần (đề) | Cuối HK1 | Vị trí | Máy | KT |
|---|---|---|---|---|---|---|---|---|
| `D3.hoan-thien-hinh` | Hoàn thiện hình để nhận d làm trục (lưới ô vuông) | Vẽ/tô thêm để được hình nhận d (hoặc d1, d2) làm trục đối xứng (đề cương Giảng Võ 2; chưa gặp trong 37 đề). | — | 0 (0) | 0 (0) | **chưa gặp** | không | choice |
| `D3.gap-cat` | Gấp, cắt giấy | Hình nhận được sau khi gấp/cắt; diện tích hình nhận được (chưa gặp trong 37 đề). | — | 0 (0) | 0 (0) | **chưa gặp** | một phần | choice |

### T1. Trình bày lời giải (bài thực tế ƯC/BC, tìm x, tính hợp lí)

| Mã | Tên dạng | Nhận diện | Biến thể (số câu) | Lần (đề) | Cuối HK1 | Vị trí | Máy | KT |
|---|---|---|---|---|---|---|---|---|
| `T1.loi-van-uc-bc` | Trình bày bài lời văn ƯC/BC | Dạng ngang, đo trên câu C7.*, C5.tim-x-uc, C6.tim-x-bc: gọi ẩn kèm đơn vị và điều kiện, lập luận x ∈ BC/ƯC, đối chiếu khoảng, câu kết luận. Không xếp câu đề vào dạng này. | — | 0 (0) | 0 (0) | ngang | không | K5, K6 |
| `T1.hinh-don-vi` | Trình bày bài hình thực tế: câu dẫn, đơn vị | Dạng ngang, đo trên câu H4/H5 của bài hình thực tế: mỗi phép tính có câu dẫn và đơn vị (m, m², đồng), kết luận trả lời đúng câu hỏi. | — | 0 (0) | 0 (0) | ngang | không | K6 |
| `T1.tim-x-ket-luan` | Trình bày tìm x, tính toán: dòng biến đổi, kết luận, xét trường hợp | Dạng ngang, đo trên câu N5/Z7/Z5: dòng "Vậy x = …", xét đủ trường hợp tích bằng 0, bỏ ngoặc đúng dấu. | — | 0 (0) | 0 (0) | ngang | không | K6 |

## 3. Bảng đếm

### 3.1 Xếp theo số đề cuối HK1 có dạng (top 30)

| # | Mã | Tên | Cuối HK1: đề/24 (câu) | Cả 37 đề: đề (câu) | TN / TL | Ý phụ | Chẩn đoán |
|---|---|---|---|---|---|---|---|
| 1 | `H4.tinh-thuan` | Chu vi, diện tích khi cho đủ số đo | 24 (34) | 33 (49) | 15 / 34 | 1 | 9 câu |
| 2 | `H5.chi-phi-san-luong` | Bài hình thực tế: chi phí, số cây, sản lượng, lãi | 17 (17) | 22 (22) | 0 / 22 | 1 | 4 câu |
| 3 | `Z3.nhom-hop-li` | Tổng nhiều số nguyên: nhóm số đối, nhóm tròn trăm | 16 (17) | 16 (17) | 0 / 17 | 0 | 2 câu |
| 4 | `D1.hinh-co-truc` | Chọn hình có/không có trục đối xứng | 15 (15) | 15 (15) | 13 / 2 | 0 | **chưa đo** |
| 5 | `H5.dien-tich-phan` | Bài hình thực tế: diện tích một phần (hình bên trong, phần còn lại, lối đi) | 14 (15) | 21 (22) | 0 / 22 | 7 | 6 câu |
| 6 | `N4.nhieu-tang` | Thứ tự thực hiện phép tính: ngoặc nhiều tầng ( ) → [ ] → { } | 13 (14) | 24 (26) | 0 / 26 | 0 | 2 câu |
| 7 | `Z7.mot-buoc` | Tìm x trong Z: một phép tính (có số âm) | 13 (14) | 13 (14) | 0 / 14 | 0 | 3 câu |
| 8 | `C7.bc-trong-khoang` | Bài lời văn BC trong khoảng (xếp hàng, bó, vỉ, xe vừa đủ) | 13 (13) | 13 (13) | 0 / 13 | 0 | 11 câu |
| 9 | `Z1.so-doi` | Số đối | 12 (12) | 12 (12) | 12 / 0 | 0 | **chưa đo** |
| 10 | `N5.nhieu-buoc` | Tìm x trong N: hai bước trở lên (có ngoặc, nhân chia) | 11 (14) | 23 (31) | 0 / 31 | 0 | 4 câu |
| 11 | `C7.ucln-chia-qua` | Bài lời văn ƯCLN: chia đều nhiều nhất, mỗi phần bao nhiêu | 11 (12) | 15 (19) | 0 / 19 | 0 | 7 câu |
| 12 | `N2.thua-so-chung` | Đặt thừa số chung a.b + a.c (trong N) | 10 (10) | 22 (22) | 0 / 22 | 0 | 6 câu |
| 13 | `Z7.nhieu-buoc` | Tìm x trong Z: nhiều bước (ngoặc, nhân chia, có số âm) | 10 (15) | 10 (15) | 0 / 15 | 0 | 3 câu |
| 14 | `C3.nhan-biet` | Nhận biết số nguyên tố, hợp số | 9 (9) | 18 (19) | 18 / 1 | 0 | **chưa đo** |
| 15 | `H4.tinh-nguoc` | Bài ngược: biết chu vi/diện tích tìm cạnh, chiều cao; chu vi ↔ diện tích | 9 (9) | 15 (17) | 15 / 2 | 0 | 2 câu |
| 16 | `Z5.tinh-hop-li-bo-ngoac` | Tính hợp lí có ngoặc đứng sau dấu − | 9 (9) | 9 (9) | 0 / 9 | 0 | 2 câu |
| 17 | `Z6.thua-so-chung-am` | Đặt thừa số chung khi có số âm | 9 (9) | 9 (9) | 0 / 9 | 0 | 2 câu |
| 18 | `Z9.nhiet-do` | Nhiệt độ tăng/giảm | 9 (9) | 9 (9) | 3 / 6 | 0 | 2 câu |
| 19 | `C2.nhan-biet` | Dấu hiệu chia hết cho 2, 5, 3, 9: nhận biết | 8 (8) | 12 (12) | 12 / 0 | 0 | **chưa đo** |
| 20 | `Z2.liet-ke-khoang` | Liệt kê/đếm số nguyên trong khoảng | 8 (9) | 8 (9) | 8 / 1 | 0 | 1 câu |
| 21 | `Z2.sap-xep` | Sắp xếp số nguyên tăng/giảm dần | 8 (8) | 8 (8) | 7 / 1 | 0 | 1 câu |
| 22 | `Z3.cong-hai-so` | Cộng hai số nguyên | 8 (8) | 8 (8) | 4 / 4 | 0 | 3 câu |
| 23 | `Z2.so-sanh-khang-dinh` | So sánh số nguyên; khẳng định về thứ tự | 7 (7) | 7 (7) | 7 / 0 | 1 | 1 câu |
| 24 | `Z2.nhiet-do-thap-nhat` | Chọn đại lượng âm thấp nhất/cao nhất trong bảng | 7 (7) | 7 (7) | 7 / 0 | 0 | 1 câu |
| 25 | `Z7.tich-bang-0` | Tích bằng 0 | 7 (7) | 7 (7) | 0 / 7 | 0 | 2 câu |
| 26 | `D2.hinh-co-tam` | Chọn hình/chữ có/không có tâm đối xứng | 7 (7) | 7 (7) | 7 / 0 | 2 | 4 câu |
| 27 | `N4.mot-tang` | Thứ tự thực hiện phép tính: không ngoặc hoặc một ngoặc tròn | 6 (6) | 14 (16) | 4 / 12 | 0 | 2 câu |
| 28 | `N5.mot-buoc` | Tìm x trong N: một phép tính | 6 (6) | 13 (13) | 0 / 13 | 0 | **chưa đo** |
| 29 | `N5.an-o-so-mu` | Tìm x ở số mũ | 6 (6) | 13 (13) | 0 / 13 | 0 | 3 câu |
| 30 | `N5.an-o-co-so` | Tìm x ở cơ số (biểu thức chứa x được nâng lũy thừa) | 6 (6) | 12 (12) | 0 / 12 | 0 | 2 câu |

### 3.2 Theo vị trí trong đề: dạng hay gặp nhất ở mỗi vị trí (cả 37 đề)

| Vị trí | Số câu | Dạng (số câu) |
|---|---|---|
| TN | 238 | `C3.nhan-biet` 17; `D1.hinh-co-truc` 13; `H4.tinh-thuan` 13; `H4.tinh-nguoc` 13; `Z1.so-doi` 11; `C1.chia-het-tong` 11; `C2.nhan-biet` 10; `H2.tinh-chat` 9 … |
| DS | 19 | `H2.tinh-chat` 6; `Z5.bo-ngoac-viet` 2; `N1.phan-tu` 2; `C2.nhan-biet` 2; `Z2.liet-ke-khoang` 1; `Z1.nhan-biet-Z` 1; `Z3.cong-hai-so` 1; `N1.so-phan-tu` 1 … |
| TLN | 17 | `Z9.nhiet-do` 2; `H4.tinh-nguoc` 2; `H4.tinh-thuan` 2; `Z5.bo-ngoac-viet` 1; `Z3.tong-so-nguyen-khoang` 1; `Z9.do-cao` 1; `H4.so-sanh-ghep` 1; `Z1.so-doi` 1 … |
| TL1 | 113 | `N4.nhieu-tang` 21; `N2.thua-so-chung` 19; `Z3.nhom-hop-li` 17; `N4.mot-tang` 10; `N2.nhom-so-hang` 8; `Z5.tinh-hop-li-bo-ngoac` 7; `Z6.thua-so-chung-am` 6; `Z6.bieu-thuc-hon-hop` 6 … |
| TL2 | 129 | `N5.nhieu-buoc` 27; `Z7.mot-buoc` 14; `Z7.nhieu-buoc` 14; `N5.an-o-co-so` 11; `N5.an-o-so-mu` 10; `N5.mot-buoc` 9; `Z7.tich-bang-0` 7; `C5.tim-x-uc` 6 … |
| TL3 | 71 | `C7.ucln-chia-qua` 14; `C7.bc-trong-khoang` 11; `N2.tien-mua-hang` 9; `Z9.nhiet-do` 5; `N5.mot-buoc` 4; `N5.nhieu-buoc` 4; `Z1.y-nghia-thuc-te` 3; `N2.chia-lam-tron` 3 … |
| TL4 | 90 | `H4.tinh-thuan` 25; `H5.dien-tich-phan` 18; `H5.chi-phi-san-luong` 17; `H5.lat-gach` 7; `H5.rao-chu-vi` 4; `C7.ucln-chia-qua` 4; `C7.bc-trong-khoang` 2; `C2.tim-chu-so` 2 … |
| TL5 | 53 | `C1.nc-tong-luy-thua` 8; `H4.tinh-thuan` 8; `C5.nc-nguyen-to-cung-nhau` 5; `H5.dien-tich-phan` 4; `C1.nc-so-hoc-khac` 4; `H5.nc-tu-duy-hinh` 3; `C3.nc-so-nguyen-to-p` 3; `H5.chi-phi-san-luong` 3 … |
| TL6 | 10 | `C1.nc-chia-het-bieu-thuc` 3; `C1.nc-tong-luy-thua` 2; `H5.nc-tu-duy-hinh` 1; `C5.nc-nguyen-to-cung-nhau` 1; `Z9.nhiet-do` 1; `C5.nc-ucln` 1; `C1.nc-so-hoc-khac` 1 |
| TL7 | 2 | `D1.so-truc` 1; `N2.tien-mua-hang` 1 |

### 3.3 Đề cuối HK1 so với đề giữa HK1

Một số dạng gần như chỉ có ở đề giữa HK1 2026–2027 (Chương I–II), nên trọng số cho cuối kì thấp hơn số đếm thô:

- `N2.nhom-so-hang`: 12 đề, trong đó chỉ 1 đề cuối HK1.
- `C1.chia-het-tong`: 12 đề, trong đó chỉ 2 đề cuối HK1.
- `H2.tinh-chat`: 12 đề, trong đó chỉ 4 đề cuối HK1.
- `N1.liet-ke-tap`: 9 đề, trong đó chỉ 2 đề cuối HK1.
- `N1.phan-tu`: 9 đề, trong đó chỉ 2 đề cuối HK1.
- `N2.tien-mua-hang`: 9 đề, trong đó chỉ 2 đề cuối HK1.
- `N3.nhan-chia-cung-co-so`: 9 đề, trong đó chỉ 2 đề cuối HK1.
- `C2.tim-chu-so`: 8 đề, trong đó chỉ 2 đề cuối HK1.
- `H1.nhan-dang`: 8 đề, trong đó chỉ 2 đề cuối HK1.
- `C1.uoc-boi`: 7 đề, trong đó chỉ 1 đề cuối HK1.
- `C4.phan-tich`: 7 đề, trong đó chỉ 2 đề cuối HK1.
- `C1.tim-x-uoc-boi`: 6 đề, trong đó chỉ 0 đề cuối HK1.
- `C1.nc-chia-het-bieu-thuc`: 6 đề, trong đó chỉ 2 đề cuối HK1.
- `N2.chia-lam-tron`: 5 đề, trong đó chỉ 1 đề cuối HK1.
- `N1.la-ma`: 4 đề, trong đó chỉ 1 đề cuối HK1.
- `C1.nc-so-hoc-khac`: 4 đề, trong đó chỉ 1 đề cuối HK1.

## 4. Dạng trong cấu trúc mà không có hoặc có rất ít câu gốc

Ngân hàng tự luyện lấy câu đề thật, nên dạng có dưới 3 câu gốc **chưa đủ để làm bài luyện** nếu chỉ dùng 37 đề này.

**Không có câu nào trong 37 đề** (dạng lấy từ `manh.json` hoặc đề cương):

- `N3.so-sanh-luy-thua` So sánh hai lũy thừa; lũy thừa thực tế.
- `C1.chia-co-du` Phép chia có dư: tìm số bị chia, số dư.
- `C6.mau-chung` Mẫu chung nhỏ nhất khi quy đồng.
- `C7.bc-du-thieu` Bài lời văn BC ± r (xếp hàng thừa/thiếu). Chẩn đoán đã có: C7-04.
- `C7.bcnn-chu-ki` Bài lời văn BCNN chu kì (đèn nháy, xe buýt gặp lại). Chẩn đoán đã có: C7-03.
- `Z6.nhan-chia` Nhân, chia hai số nguyên; dấu của tích; lũy thừa số âm. Chẩn đoán đã có: Z6-01, Z6-02, Z6-03. Có trong đề nhưng chỉ là bước con của biểu thức (xem 6.2).
- `Z9.lai-lo` Lãi, lỗ, nợ (số nguyên). Chẩn đoán đã có: Z9-04.
- `D3.hoan-thien-hinh` Hoàn thiện hình để nhận d làm trục (lưới ô vuông). Chẩn đoán đã có: KCH-D3-01.
- `D3.gap-cat` Gấp, cắt giấy.

**Chỉ 1–2 câu** (kèm vị trí):

- `N4.ly-thuyet`: Phòng GD&ĐT huyện Chương Mỹ HK1 24-25 TN4; TH và THCS Vân Canh GK1 26-27 TN3
- `C3.khang-dinh`: THCS Giảng Võ GK1 26-27 TN4
- `C5.phan-so-toi-gian`: THCS Lý Sơn HK1 25-26 TN4
- `C6.nc-bc-chia-du`: THCS Phúc Đồng HK1 24-25 TL5
- `Z1.truc-so`: THCS Nguyễn Bỉnh Khiêm HK1 25-26 TN7
- `Z4.tru-hai-so`: THCS Giang Biên HK1 25-26 TL2a
- `Z8.nc-uoc-bieu-thuc`: THCS Đỗ Ngọc Du HK1 25-26 TL5; Ban Mai HK1 24-25 TL5
- `Z8.nc-phuong-trinh-tich`: THCS Hát Môn HK1 25-26 TL4; THCS Tân Triều HK1 25-26 TL5
- `D2.tam-la-trung-diem`: THCS Phúc Diễn HK1 24-25 TN6

Nguồn bổ sung câu gốc cho các dạng này: đề cương 2026–2027 (Giảng Võ 2, Tân Khai, Archimedes, Thành Công) đã liệt kê ở `DE-HK1-HANOI.md` mục 1.4, và đề cuối HK1 2026–2027 (có sau khoảng 05/01/2027).

## 5. Chỗ cấu trúc kiến thức (`manh.json`) còn thiếu — đề xuất, chưa sửa

Không câu đề nào phải để `khong-ro`: mọi câu đều xếp được vào một mảnh có sẵn. Nhưng các dạng sau **không có trong `dang_bai` của mảnh tương ứng** (hoặc chỉ được nhắc ở `DE-HK1-HANOI.md`), nên đã phải thêm dạng mới. Đề xuất bổ sung vào `manh.json` khi chị duyệt:

| Dạng đã thêm | Số câu (đề) | Đề xuất cho `manh.json` |
|---|---|---|
| `C1.nc-tong-luy-thua` | 10 (10) | Thêm vào `dang_bai` của C1 (hoặc N3): "Nâng cao: tổng lũy thừa cùng cơ số chia hết, 2A − A". Đây là nhóm nâng cao gặp nhiều nhất. |
| `C1.nc-chia-het-bieu-thuc` | 6 (6) | Thêm vào C1: "Nâng cao: tìm n ∈ N để (an + b) ⋮ (cn + d)". Hiện chỉ có bản số nguyên ở Z8, mà đề giữa kì (chưa học Z) dùng bản số tự nhiên. |
| `C1.tim-x-uoc-boi` | 6 (6) | Thêm vào C1: "Tìm x ∈ Ư(a)/B(a) kèm khoảng". `dang_bai` của N5/C5/C6 chỉ nói x thuộc ƯC/BC (hai số). |
| `N2.chia-lam-tron` | 5 (5) | Thêm vào N2 (hoặc C1, phần chia có dư): "Ít nhất bao nhiêu xe/hộp/tuần (làm tròn lên); nhiều nhất bao nhiêu món (làm tròn xuống)". Lỗi riêng: quên + 1. |
| `Z3.tong-so-nguyen-khoang` | 6 (6) | Thêm vào Z3: "Tổng các số nguyên x thỏa a < x < b" (manh hiện chỉ nói "tổng nhiều số, nhóm số đối"). |
| `C5.nc-ucln` | 3 (3) | Thêm vào C5: "Nâng cao: chia có dư suy ra ƯC; biết tổng và ƯCLN tìm hai số". |
| `C6.nc-bc-chia-du` | 1 (1) | Thêm vào C6: "Nâng cao: số chia các số có dư khác nhau". |
| `Z8.nc-phuong-trinh-tich` | 2 (2) | Thêm vào Z8: "Nâng cao: tìm x, y nguyên từ phương trình dạng xy". |
| `H5.nc-tu-duy-hinh` | 4 (4) | Thêm vào H5: "Nâng cao: bài tư duy hình (gạch trên đường chéo, Sierpinski, diện tích qua các bước)". Có bài dùng % và phân số, vượt HK1. |
| `C1.nc-so-hoc-khac` | 5 (4) | Nhóm gom các bài nâng cao lẻ (Dirichlet, phương trình lũy thừa, bảng số). Không cần thêm vào manh; giữ làm dạng "khác" cho tự luyện. |
| `D2.tam-la-trung-diem` | 1 (1) | Thêm vào D2: "Tâm đối xứng của đoạn thẳng là trung điểm: tính độ dài". |
| `H2.dem-hinh` | 3 (3) | Thêm vào H2: "Đếm số hình (thang, bình hành, vuông) trong hình ghép" (manh chỉ có "kể tên"). |
| `Z6.bieu-thuc-hon-hop` | 7 (6) | Đã có ý trong Z6 ("biểu thức hỗn hợp có lũy thừa của số âm") nhưng nên ghi rõ: thứ tự thực hiện phép tính có nhân/chia số âm, ngoặc ra số âm. Mảnh phụ N4. |

Các điểm khác cần chị biết khi dùng `manh.json` để gắn mảnh:

- **Ranh giới N5/Z7 theo số âm, không theo chữ "số nguyên" trong đề.** 9 câu tìm x được gợi ý Z7 (đề ghi "số nguyên" hoặc x ∈ Z) nhưng mọi số đều tự nhiên; xếp N5 để bài luyện Z7 thật sự có số âm. Ngược lại, Ban Mai TL2a ghi "số tự nhiên" nhưng nghiệm −4 (lỗi đề), xếp Z7.
- **Bài hình thực tế (H5) chiếm cả chuỗi ý nhưng ý đầu thường chỉ là H4** (37 ý). Nếu gắn cả bài vào H5 thì em sai công thức (H4) sẽ bị luyện nhầm dạng thực tế.
- **Ngoài phạm vi HK1 trong đề thật**: phần riêng hệ T của Ban Mai (biểu thức chữ, tiếng Anh, 4 ý); bài 0,5 điểm Giang Biên dùng % và phân số; bài thưởng tiếng Anh Ngô Sĩ Liên 2024 (đã xếp N2.tien-mua-hang, suy luận).
- **Dạng có trong đề cương nhưng 0 câu đề**: C7.bc-du-thieu, C7.bcnn-chu-ki, Z9.lai-lo, D3.*, C6.mau-chung. Giữ trong cấu trúc vì đề cương 2026–2027 đã có; cần lấy câu gốc từ đề cương.

## 6. Độ phủ của bài chẩn đoán (`toan6/bank/chandoan/*.json`)

Mỗi câu chẩn đoán (và mỗi ý của `bai.json`) đã được gắn với một dạng chuẩn theo câu đề gốc mà nó lấy ra. Câu Phần 3 (`tb.json`) gắn với dạng T1 tương ứng và ghi thêm "(trình bày)" ở dạng nội dung của bài gốc.

- Dạng nội dung đã có câu chẩn đoán đo nội dung: **52/91**; chỉ có câu trình bày: 0; chưa đo: 39.
- **Mảnh không có câu chẩn đoán nào**: N1 (Tập hợp), C3 (Số nguyên tố, hợp số), C4 (Phân tích một số ra thừa số nguyên tố), Z1 (Số nguyên âm, tập Z, số đối, trục số, ý nghĩa thực tế), Z8 (Ước và bội trong Z).

### 6.1 H4: dạng thi nhiều (≥ 5/37 đề) mà chẩn đoán chưa đo

| Mã | Cuối HK1 (đề/24) | Cả 37 đề | Vị trí | Máy | Gợi ý câu gốc để lấy |
|---|---|---|---|---|---|
| `D1.hinh-co-truc` | 15 | 15 | TN (13), TL4 (2) | một phần | Cụm chuyên môn số 14 Hà Nội HK1 25-26 TN4; THCS Giang Biên HK1 25-26 TN7; THCS Hát Môn HK1 25-26 TN6 |
| `Z1.so-doi` | 12 | 12 | TN (11), TLN (1) | được | Cụm chuyên môn số 14 Hà Nội HK1 25-26 TN1; THCS Giang Biên HK1 25-26 TN2; THCS Lý Sơn HK1 25-26 TN2 |
| `C3.nhan-biet` | 9 | 18 | TN (17), DS (1), TL1 (1) | được | THCS Hát Môn HK1 25-26 TN3; THCS Lê Ngọc Hân HK1 25-26 TN2; THCS Lý Sơn HK1 25-26 TN3 |
| `C2.nhan-biet` | 8 | 12 | TN (10), DS (2) | được | THCS Giang Biên HK1 25-26 TN4; THCS Lê Ngọc Hân HK1 25-26 TN1; THCS Nguyễn Bỉnh Khiêm HK1 25-26 TN2 |
| `N5.mot-buoc` | 6 | 13 | TL2 (9), TL3 (4) | được | THCS Giang Biên HK1 25-26 TL3a; THCS Nguyễn Bỉnh Khiêm HK1 25-26 TL2a; THCS Phúc Đồng HK1 25-26 TL2a |
| `Z3.tong-so-nguyen-khoang` | 6 | 6 | TN (4), TLN (1), TL1 (1) | được | Cụm chuyên môn số 14 Hà Nội HK1 25-26 TLN7; xã Đông Anh HK1 25-26 TL1b; THCS Lê Ngọc Hân HK1 25-26 TN4 |
| `Z1.y-nghia-thuc-te` | 5 | 5 | TL3 (3), TN (2) | được | THCS Phúc Đồng HK1 25-26 TL3.1a; THCS Ái Mộ HK1 25-26 TN1; THCS Phúc Đồng HK1 24-25 TL3.1a |
| `C1.chia-het-tong` | 2 | 12 | TN (11), TLN (1) | được | THCS Phúc Đồng HK1 24-25 TN4; Phòng GD&ĐT huyện Chương Mỹ HK1 24-25 TN2 |
| `N1.liet-ke-tap` | 2 | 9 | TN (6), TL1 (4) | được | xã Đông Anh HK1 25-26 TL1a; Phòng GD&ĐT Quốc Oai HK1 24-25 TN1 |
| `N1.phan-tu` | 2 | 9 | TN (8), DS (2) | được | THCS Hát Môn HK1 25-26 TN2; Phòng GD&ĐT huyện Chương Mỹ HK1 24-25 TN1 |
| `N2.tien-mua-hang` | 2 | 9 | TL3 (9), TL4 (1), TL7 (1) | được | THCS Phúc Diễn HK1 24-25 TL4; THCS Ngô Sĩ Liên HK1 24-25 TL7 |
| `C4.phan-tich` | 2 | 7 | TN (7), TL4 (1) | được | THCS Giang Biên HK1 25-26 TN3; THCS Phúc Đồng HK1 25-26 TN4; THCS Phúc Đồng HK1 25-26 TN6 |
| `C1.uoc-boi` | 1 | 7 | TN (7), TL1 (1) | được | THCS Nguyễn Bỉnh Khiêm HK1 25-26 TN4 |
| `N2.chia-lam-tron` | 1 | 5 | TL3 (3), TN (1), TL4 (1) | được | Phòng GD&ĐT Quốc Oai HK1 24-25 TN6 |

Ưu tiên theo cột "Cuối HK1": **D1.hinh-co-truc, Z1.so-doi, C3.nhan-biet, C2.nhan-biet, Z3.tong-so-nguyen-khoang, Z1.y-nghia-thuc-te, N5.mot-buoc** là các câu trắc nghiệm có ở phần lớn đề cuối kì. Riêng D1.hinh-co-truc: chẩn đoán có 4 câu D1 nhưng đều là "bấm trục của một hình học cho sẵn" (D1.so-truc); dạng đề hay hỏi nhất là **chọn trong 4 hình/biển báo/chữ cái hình nào có (không có) trục** thì chưa có câu nào. N1.*, C1.chia-het-tong, C1.uoc-boi, N2.tien-mua-hang, N2.chia-lam-tron chủ yếu ở đề giữa kì; nếu chẩn đoán chỉ nhắm cuối kì thì có thể để tự luyện.

Không tính là thiếu (nâng cao 0,5 điểm, theo quyết định chỉ để tự luyện): `C1.nc-tong-luy-thua` (10 đề), `C1.nc-chia-het-bieu-thuc` (6 đề), `C5.nc-nguyen-to-cung-nhau` (6 đề).

### 6.2 H5: chẩn đoán đo dạng không thi hoặc rất ít thi

| Mã | Số câu đề | Câu chẩn đoán | Nhận xét |
|---|---|---|---|
| `C7.bc-du-thieu` | 0 | C7-04 | H5: chẩn đoán đo dạng chưa gặp trong 37 đề |
| `C7.bcnn-chu-ki` | 0 | C7-03 | H5: chẩn đoán đo dạng chưa gặp trong 37 đề |
| `Z4.tru-hai-so` | 1 | Z4-01, Z4-02, Z4-03 | H5 mềm: đề không hỏi riêng nhưng là bước con trong Z3.nhom-hop-li, Z5.tinh-hop-li-bo-ngoac, Z7.* (trừ số âm); giữ nếu cần tách lỗi |
| `Z6.nhan-chia` | 0 | Z6-01, Z6-02, Z6-03 | H5 mềm: đề không hỏi riêng nhưng là bước con trong Z6.bieu-thuc-hon-hop, Z6.thua-so-chung-am, Z7.nhieu-buoc (nhân chia số âm); giữ nếu cần tách lỗi |
| `Z9.lai-lo` | 0 | Z9-04 | H5: chẩn đoán đo dạng chưa gặp trong 37 đề |
| `D3.hoan-thien-hinh` | 0 | KCH-D3-01 | H5: chẩn đoán đo dạng chưa gặp trong 37 đề |

- C7-03 (đèn nháy, BCNN chu kì), C7-04 (bánh, BC trừ phần thiếu), Z9-04 (lãi lỗ), KCH-D3-01 (hoàn thiện hình đối xứng) lấy từ **đề cương** 2026–2027, đúng là dạng "cần theo dõi" ở `DE-HK1-HANOI.md` mục 1.4. Có thể giữ nếu chị muốn đón đầu dạng mới, nhưng nên ghi là câu dự phòng và không để chúng thay chỗ các dạng ở 6.1.
- Z4.tru-hai-so (3 câu), Z6.nhan-chia (3 câu): đề hầu như không hỏi riêng phép trừ/nhân hai số nguyên, nhưng đây là bước con của gần như mọi câu Bài 1, Bài 2 (Z3.nhom-hop-li 16 đề, Z7.* 18 đề, Z6.* 11 đề). Giữ được nếu mục đích là tách lỗi dấu; nếu cần bớt câu thì bớt ở đây trước.

### 6.3 Toàn bộ dạng và câu chẩn đoán

| Mã | Lần (đề) | Câu chẩn đoán |
|---|---|---|
| `N1.liet-ke-tap` | 10 (9) | — |
| `N1.phan-tu` | 10 (9) | — |
| `N1.so-phan-tu` | 3 (3) | — |
| `N1.la-ma` | 4 (4) | — |
| `N2.nhom-so-hang` | 13 (12) | N2-01 |
| `N2.thua-so-chung` | 22 (22) | N2-02, N2-03, N2-04, B1-01.c, B1-03.b, B1-04.b |
| `N2.tien-mua-hang` | 11 (9) | — |
| `N2.chia-lam-tron` | 5 (5) | — |
| `N3.gia-tri-luy-thua` | 4 (4) | N3-03 |
| `N3.nhan-chia-cung-co-so` | 9 (9) | N3-01, N3-02, N3-04 |
| `N3.so-sanh-luy-thua` | 0 (0) | — |
| `N4.mot-tang` | 16 (14) | N4-02, N4-03 |
| `N4.nhieu-tang` | 26 (24) | B1-03.c, B1-04.c |
| `N4.ly-thuyet` | 2 (2) | N4-01 |
| `N5.mot-buoc` | 13 (13) | — |
| `N5.nhieu-buoc` | 31 (23) | N5-01, N5-02, B2-01.b, B2-01.c, TB6-02 (trình bày) |
| `N5.an-o-so-mu` | 13 (13) | N5-04, B2-03.b, B2-03.c |
| `N5.an-o-co-so` | 12 (12) | N5-03, B2-03.a |
| `C1.uoc-boi` | 8 (7) | — |
| `C1.tim-x-uoc-boi` | 6 (6) | B2-04.c, B2-05.b, B2-05.c |
| `C1.chia-het-tong` | 12 (12) | — |
| `C1.chia-co-du` | 0 (0) | — |
| `C1.nc-tong-luy-thua` | 10 (10) | — |
| `C1.nc-chia-het-bieu-thuc` | 6 (6) | — |
| `C1.nc-so-hoc-khac` | 5 (4) | — |
| `C2.nhan-biet` | 12 (12) | — |
| `C2.tim-chu-so` | 8 (8) | C2-01, C2-02, C2-03 |
| `C3.nhan-biet` | 19 (18) | — |
| `C3.khang-dinh` | 1 (1) | — |
| `C3.nc-so-nguyen-to-p` | 3 (3) | — |
| `C4.phan-tich` | 8 (7) | — |
| `C5.ucln-uc` | 4 (4) | C5-02 |
| `C5.tim-x-uc` | 6 (6) | C5-01, B2-04.a, B2-04.b, TB3-03 (trình bày) |
| `C5.phan-so-toi-gian` | 1 (1) | C5-03 |
| `C5.nc-nguyen-to-cung-nhau` | 6 (6) | — |
| `C5.nc-ucln` | 3 (3) | — |
| `C6.bcnn-bc` | 4 (4) | C6-01 |
| `C6.tim-x-bc` | 5 (5) | C6-02, C6-03, B2-05.a |
| `C6.mau-chung` | 0 (0) | — |
| `C6.nc-bc-chia-du` | 1 (1) | — |
| `C7.bc-trong-khoang` | 13 (13) | C7-01, B3-01.a, B3-01.b, B3-01.c, B3-02.a, B3-02.b, B3-02.c, B3-03.a, B3-03.b, B3-03.c, B3-03.d, TB1-01 (trình bày), TB1-03 (trình bày), TB2-01 (trình bày), TB3-01 (trình bày), TB4-03 (trình bày), TB6-03 (trình bày), TB0-01 (trình bày) |
| `C7.bc-du-thieu` | 0 (0) | C7-04 |
| `C7.ucln-chia-qua` | 19 (15) | C7-02, B3-04.a, B3-04.b, B3-04.c, B3-05.a, B3-05.b, B3-05.c, TB1-02 (trình bày), TB2-02 (trình bày), TB2-03 (trình bày), TB4-01 (trình bày), TB0-02 (trình bày) |
| `C7.bcnn-chu-ki` | 0 (0) | C7-03 |
| `Z1.so-doi` | 12 (12) | — |
| `Z1.nhan-biet-Z` | 6 (4) | — |
| `Z1.truc-so` | 1 (1) | — |
| `Z1.y-nghia-thuc-te` | 5 (5) | — |
| `Z2.sap-xep` | 8 (8) | Z2-01 |
| `Z2.so-sanh-khang-dinh` | 7 (7) | Z2-03 |
| `Z2.liet-ke-khoang` | 9 (8) | Z2-02 |
| `Z2.nhiet-do-thap-nhat` | 7 (7) | Z2-04 |
| `Z3.cong-hai-so` | 8 (8) | Z3-01, Z3-02, Z3-03 |
| `Z3.nhom-hop-li` | 17 (16) | B1-01.a, B1-03.a |
| `Z3.tong-so-nguyen-khoang` | 6 (6) | — |
| `Z4.tru-hai-so` | 1 (1) | Z4-01, Z4-02, Z4-03 |
| `Z4.day-cong-tru` | 3 (3) | — |
| `Z5.bo-ngoac-viet` | 5 (4) | Z5-01, Z5-02, Z5-03, Z5-04 |
| `Z5.tinh-hop-li-bo-ngoac` | 9 (9) | B1-01.b, B1-04.a, TB6-01 (trình bày) |
| `Z6.nhan-chia` | 0 (0) | Z6-01, Z6-02, Z6-03 |
| `Z6.thua-so-chung-am` | 9 (9) | Z6-04, B1-02.a |
| `Z6.bieu-thuc-hon-hop` | 7 (6) | B1-02.b |
| `Z7.mot-buoc` | 14 (13) | Z7-01, Z7-02, B2-01.a, TB0-03 (trình bày) |
| `Z7.nhieu-buoc` | 15 (10) | Z7-04, B2-02.a, B2-02.c |
| `Z7.tich-bang-0` | 7 (7) | Z7-03, B2-02.b, TB3-02 (trình bày) |
| `Z8.uoc-boi-nguyen` | 4 (4) | — |
| `Z8.nc-uoc-bieu-thuc` | 2 (2) | — |
| `Z8.nc-phuong-trinh-tich` | 2 (2) | — |
| `Z9.nhiet-do` | 9 (9) | Z9-02, Z9-03 |
| `Z9.do-cao` | 4 (4) | Z9-01 |
| `Z9.lai-lo` | 0 (0) | Z9-04 |
| `H1.nhan-dang` | 8 (8) | KCH-H1-01, KCH-H1-02, KCH-H1-03 |
| `H1.yeu-to` | 4 (3) | — |
| `H2.tinh-chat` | 15 (12) | KCH-H2-01, KCH-H2-02, KCH-H2-03, KCH-H2-04 |
| `H2.nhan-dang` | 4 (4) | KCH-H3-03 |
| `H2.dem-hinh` | 3 (3) | — |
| `H3.ve-hinh` | 3 (3) | KCH-H3-01 |
| `H4.tinh-thuan` | 49 (33) | KCH-H4-01, KCH-H4-02, B4-01.a, B4-02.a, B4-03.a, B4-04.a, B4-05.a, B4-06.a, B4-06.b, TB5-01 (trình bày), TB5-02 (trình bày) |
| `H4.tinh-nguoc` | 17 (15) | KCH-H4-03, KCH-H4-04 |
| `H4.so-sanh-ghep` | 3 (3) | — |
| `H5.dien-tich-phan` | 22 (21) | B4-01.b, B4-01.c, B4-02.b, B4-02.c, B4-03.b, B4-05.b |
| `H5.rao-chu-vi` | 7 (7) | B4-06.c, B4-06.d |
| `H5.chi-phi-san-luong` | 22 (22) | B4-01.d, B4-02.d, B4-03.c, B4-05.c, TB4-02 (trình bày) |
| `H5.lat-gach` | 10 (8) | B4-04.b, B4-04.c, TB5-03 (trình bày) |
| `H5.nc-tu-duy-hinh` | 4 (4) | — |
| `D1.hinh-co-truc` | 15 (15) | — |
| `D1.so-truc` | 7 (6) | KCH-D1-01, KCH-D1-02, KCH-D1-03, KCH-D1-04 |
| `D2.hinh-co-tam` | 7 (7) | KCH-D2-01, KCH-D2-02, KCH-D2-03, KCH-D2-04 |
| `D2.tam-la-trung-diem` | 1 (1) | — |
| `D3.hoan-thien-hinh` | 0 (0) | KCH-D3-01 |
| `D3.gap-cat` | 0 (0) | — |
| `T1.loi-van-uc-bc` | 0 (0) | TB1-01, TB1-02, TB1-03, TB2-01, TB2-02, TB2-03, TB3-01, TB3-03, TB4-01, TB4-03, TB6-03, TB0-01, TB0-02 |
| `T1.hinh-don-vi` | 0 (0) | TB4-02, TB5-01, TB5-02, TB5-03 |
| `T1.tim-x-ket-luan` | 0 (0) | TB3-02, TB6-01, TB6-02, TB0-03 |

## 7. Cách dùng bảng này

- **Gắn `dang` cho đề luyện (`toan6/bank/de/*.json`) và bài chẩn đoán**: dùng đúng mã `ma` trong `dang.json` (ví dụ `Z7.tich-bang-0`); `manh` của ý lấy theo phần trước dấu chấm. Tên `dang` tự do đang dùng trong chẩn đoán được liệt kê ở trường `dang_chandoan_lien_quan` của từng dạng để đổi tên một lần.
- **Tự luyện theo dạng**: em sai ý có `dang = X` → luyện các câu trong `khop` có `dang = X` (đã thiết kế lại cho máy theo `ky_thuat`); có thể lọc theo `bien_the` để luyện đúng biến thể (ví dụ tìm x ở số mũ: `tong-luy-thua-cung-co-so`). Câu có `dang_phu` dùng được cho cả dạng phụ.
- **Đo độ phủ (H4)**: `do_phu_chandoan` tính lại được bằng cách chạy lại phép đếm khi thêm câu chẩn đoán hoặc thêm đề.

