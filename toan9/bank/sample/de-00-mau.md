# Ngân hàng đề Toán 9 — de-00-mau

Nguồn: đề mẫu tự soạn để thử đường ống, không phải đề thật. File máy đọc: `de-00-mau.json` (bản gốc; file này sinh bằng `render_md.py`).

## Tóm tắt

- Đề: 0 · số ý: **11** · tổng điểm: **10**
- Máy kiểm đúng: **9** · máy kiểm SAI: **0** · cần người duyệt: **2** · có chỗ không chắc: **0**

| Đề | Ý | Điểm | Dạng | Mảnh | Kiểm | Không chắc |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | Câu 1 – ý a | 0,5 | NUM | C1 | máy ✔ | 0 |
| 0 | Câu 1 – ý b | 1 | EXPR_STEPS | C2, C3 | máy ✔ | 0 |
| 0 | Câu 1 – ý c | 0,5 | COND | C6 | máy ✔ | 0 |
| 0 | Câu 2 – ý a | 1 | INEQ | P3 | máy ✔ | 0 |
| 0 | Câu 2 – ý b | 1,5 | WORD_SYS | P1, P2 | máy ✔ | 0 |
| 0 | Câu 3 – ý a | 0,75 | TRIG_REAL | H2 | máy ✔ | 0 |
| 0 | Câu 3 – ý b | 0,75 | TRIG_REAL | H2, H3 | máy ✔ | 0 |
| 0 | Câu 4 – ý a | 1 | GEO_GUIDE | D2 | người duyệt | 0 |
| 0 | Câu 4 – ý b | 1,5 | GEO_GUIDE | D3, H1 | người duyệt | 0 |
| 0 | Câu 4 – ý c | 1 | GEO_NUM | D3, H1, H2 | máy ✔ | 0 |
| 0 | Câu 5 | 0,5 | ADV | N1 | máy ✔ | 0 |

Theo dạng: ADV 1 · COND 1 · EXPR_STEPS 1 · GEO_GUIDE 2 · GEO_NUM 1 · INEQ 1 · NUM 1 · TRIG_REAL 2 · WORD_SYS 1

### Chỗ không chắc / cần chị duyệt

- (không có)

### Ý máy không kiểm được hoặc kiểm sai

- **Đề 0 – Câu 4 – ý a** (GEO_GUIDE): người duyệt — không kiểm bằng máy (bài chứng minh) — giáo viên duyệt
- **Đề 0 – Câu 4 – ý b** (GEO_GUIDE): người duyệt — không kiểm bằng máy (bài chứng minh) — giáo viên duyệt

## ĐỀ 0

### Câu 1 – ý a · 0,5 điểm · NUM · C1

**Đề:** Cho hai biểu thức A = (√x + 2)/(√x − 3) và B = √x/(√x + 3) + 2√x/(√x − 3) − (3x + 9)/(x − 9) với x ≥ 0, x ≠ 9. a) Tính giá trị của biểu thức A khi x = 16.

**Đáp án:** `6`

**Dạng máy (expr_goc):** `(sqrt(16)+2)/(sqrt(16)-3)`

**Các bước:**
1. Tính √16 → `4` (0,25 đ)
2. Thay √x = 4 vào A, tính A → `6` (0,25 đ)

**Hướng dẫn chấm:** Thay x = 16 (thoả ĐK), tính √16 = 4: 0,25 · Tính đúng A = 6: 0,25

**Lỗi hay gặp:** thay x = 16 thay vì √x = 4 vào biểu thức · quên kiểm tra x = 16 thoả điều kiện

**Kiểm:** máy ✔ — sympy: tính expr_goc, so với answer — 6 = 6

### Câu 1 – ý b · 1 điểm · EXPR_STEPS · C2, C3

**Đề:** Cho hai biểu thức A = (√x + 2)/(√x − 3) và B = √x/(√x + 3) + 2√x/(√x − 3) − (3x + 9)/(x − 9) với x ≥ 0, x ≠ 9. b) Rút gọn biểu thức B.

**Đáp án:** `3/(sqrt(x)+3)`

**Dạng máy (expr_goc):** `sqrt(x)/(sqrt(x)+3) + 2*sqrt(x)/(sqrt(x)-3) - (3*x+9)/(x-9)`

**Điều kiện:** x ≥ 0, x ≠ 9

**Các bước:**
1. Mẫu thức chung của B là → `(sqrt(x)+3)(sqrt(x)-3)` (0,25 đ)
2. Tử thức sau khi quy đồng và thu gọn → `3*sqrt(x)-9` (0,25 đ)
3. Phân tích tử thức thành nhân tử → `3(sqrt(x)-3)` (0,25 đ)
4. B = ? → `3/(sqrt(x)+3)` (0,25 đ)

**Hướng dẫn chấm:** Quy đồng đúng mẫu chung x − 9: 0,25 · Thu gọn tử 3√x − 9: 0,25 · Đặt nhân tử chung 3(√x − 3): 0,25 · Rút gọn B = 3/(√x + 3): 0,25

**Lỗi hay gặp:** không nhận ra x − 9 = (√x + 3)(√x − 3) · sai dấu khi bỏ ngoặc −(3x + 9) · rút gọn mà quên điều kiện x ≠ 9

**Kiểm:** máy ✔ — sympy: so answer với expr_goc tại 5 giá trị thoả dieu_kien — khớp tại 5 điểm x=4; x=1; x=16; x=25; x=2; bước cuối khớp đáp án

### Câu 1 – ý c · 0,5 điểm · COND · C6

**Đề:** Cho hai biểu thức A = (√x + 2)/(√x − 3) và B = √x/(√x + 3) + 2√x/(√x − 3) − (3x + 9)/(x − 9) với x ≥ 0, x ≠ 9. c) Tìm các giá trị của x để B > 1/2.

**Đáp án:** `0 ≤ x < 9`

**Dạng máy (expr_goc):** `3/(sqrt(x)+3) > 1/2`

**Điều kiện:** x ≥ 0, x ≠ 9

**Các bước:**
1. B > 1/2 ⇔ √x + 3 < ? → `6` (0,25 đ)
2. Kết hợp điều kiện, các giá trị của x là → `0 <= x < 9` (0,25 đ)

**Hướng dẫn chấm:** Biến đổi về √x < 3 (mẫu dương): 0,25 · Kết hợp ĐK: 0 ≤ x < 9: 0,25

**Lỗi hay gặp:** quên kết hợp điều kiện x ≥ 0 · nhân chéo mà không lập luận mẫu dương

**Kiểm:** máy ✔ — sympy: giải trên miền dieu_kien, so tập nghiệm với answer — tập nghiệm Interval.Ropen(0, 9)

### Câu 2 – ý a · 1 điểm · INEQ · P3

**Đề:** a) Giải bất phương trình: (2x − 1)/3 − (x + 1)/2 ≥ 1.

**Đáp án:** `x ≥ 11`

**Dạng máy (expr_goc):** `(2*x-1)/3 - (x+1)/2 >= 1`

**Các bước:**
1. Nhân hai vế với 6, vế trái thành → `2(2x-1)-3(x+1)` (0,25 đ)
2. Thu gọn vế trái → `x-5` (0,25 đ)
3. Bất phương trình trở thành x − 5 ≥ ? → `6` (0,25 đ)
4. Nghiệm của bất phương trình → `x >= 11` (0,25 đ)

**Hướng dẫn chấm:** Quy đồng, khử mẫu: 0,25 · Bỏ ngoặc, thu gọn: 0,25 · Chuyển vế: 0,25 · Kết luận x ≥ 11: 0,25

**Lỗi hay gặp:** quên nhân 6 vào vế phải · sai dấu khi bỏ ngoặc −3(x + 1)

**Kiểm:** máy ✔ — sympy: giải trên miền dieu_kien, so tập nghiệm với answer — tập nghiệm Interval(11, oo)

### Câu 2 – ý b · 1,5 điểm · WORD_SYS · P1, P2

**Đề:** b) Giải bài toán bằng cách lập hệ phương trình: Trong tháng đầu, hai tổ sản xuất làm được 800 sản phẩm. Sang tháng thứ hai, tổ I vượt mức 15%, tổ II vượt mức 20% so với tháng đầu, nên cả hai tổ làm được 945 sản phẩm. Hỏi trong tháng đầu mỗi tổ làm được bao nhiêu sản phẩm?

**Đáp án:** `x = 300; y = 500 (tổ I: 300 sản phẩm, tổ II: 500 sản phẩm)`

**Dạng máy (expr_goc):** `x + y = 800; 115*x/100 + 120*y/100 = 945`

**Điều kiện:** x, y nguyên dương; x < 800; y < 800

**Các bước:**
1. Gọi x, y là số sản phẩm tổ I, tổ II làm trong tháng đầu. Điều kiện của x, y → `x, y nguyên dương; x < 800; y < 800` (0,25 đ)
2. Phương trình theo tháng đầu → `x + y = 800` (0,25 đ)
3. Phương trình theo tháng thứ hai → `1.15x + 1.2y = 945` (0,25 đ)
4. Giải hệ: x = ? → `300` (0,25 đ)
5. Giải hệ: y = ? → `500` (0,25 đ)
6. Đối chiếu điều kiện. Tháng đầu tổ I, tổ II làm được (ghi hai số, cách nhau dấu ;) → `300; 500` (0,25 đ)

**Hướng dẫn chấm:** Gọi ẩn, đặt điều kiện: 0,25 · Lập phương trình (1): 0,25 · Lập phương trình (2): 0,25 · Giải hệ ra x: 0,25 · Ra y: 0,25 · Đối chiếu, kết luận: 0,25

**Lỗi hay gặp:** viết 115%·x thành 15%·x (quên phần sản lượng cũ) · trả lời số sản phẩm tháng thứ hai thay vì tháng đầu

**Kiểm:** máy ✔ — sympy: thay nghiệm vào hệ + giải hệ — nghiệm duy nhất x=300, y=500, thoả điều kiện x, y nguyên dương; x < 800; y < 800

### Câu 3 – ý a · 0,75 điểm · TRIG_REAL · H2

**Đề:** Một chiếc thang dài 4 m được đặt dựa vào một bức tường thẳng đứng, chân thang đặt trên mặt đất phẳng. a) Chân thang cách tường 1,5 m. Tính góc tạo bởi thang và mặt đất (làm tròn đến độ).

**Hình:** Tam giác vuông: tường thẳng đứng, mặt đất nằm ngang, thang là cạnh huyền; ý a chân thang cách tường 1,5 m; ý b góc giữa thang và mặt đất 65°, đầu thang ở độ cao 3,8 m.

**Đáp án:** `68°`

**Dạng máy (expr_goc):** `acos(3/8)*180/pi`

**Các bước:**
1. cos của góc tạo bởi thang và mặt đất bằng (phân số) → `3/8` (0,25 đ)
2. Góc đó xấp xỉ (độ, làm tròn đến độ) → `68` (0,5 đ)

**Hướng dẫn chấm:** Chọn đúng tỉ số cos α = 1,5/4: 0,25 · Tính α ≈ 68°: 0,5

**Lỗi hay gặp:** dùng sin thay vì cos (ra 22°) · để máy tính ở chế độ radian

**Kiểm:** máy ✔ — sympy: tính expr_goc, so với answer — giá trị đúng ≈ 67.975687, đáp án 68° là làm tròn đúng 0 chữ số thập phân

### Câu 3 – ý b · 0,75 điểm · TRIG_REAL · H2, H3

**Đề:** Một chiếc thang dài 4 m được đặt dựa vào một bức tường thẳng đứng, chân thang đặt trên mặt đất phẳng. b) Để an toàn, góc tạo bởi thang và mặt đất là 65°. Muốn đầu thang chạm độ cao 3,8 m thì cần chiếc thang dài ít nhất bao nhiêu mét (làm tròn đến chữ số thập phân thứ nhất)?

**Hình:** Tam giác vuông: tường thẳng đứng, mặt đất nằm ngang, thang là cạnh huyền; ý a chân thang cách tường 1,5 m; ý b góc giữa thang và mặt đất 65°, đầu thang ở độ cao 3,8 m.

**Đáp án:** `4,2 m`

**Dạng máy (expr_goc):** `(38/10)/sin(65°)`

**Các bước:**
1. Độ cao đầu thang = độ dài thang × ? → `sin65°` (0,25 đ)
2. Độ dài thang ít nhất (m, làm tròn đến 0,1) → `4.2` (0,5 đ)

**Hướng dẫn chấm:** Lập hệ thức 3,8 = l·sin 65°: 0,25 · Tính l ≈ 4,2 m: 0,5

**Lỗi hay gặp:** dùng cos 65° thay vì sin 65° · làm tròn xuống khi đề hỏi "ít nhất"

**Kiểm:** máy ✔ — sympy: tính expr_goc, so với answer — giá trị đúng ≈ 4.1928361, đáp án 4,2 m là làm tròn đúng 1 chữ số thập phân

### Câu 4 – ý a · 1 điểm · GEO_GUIDE · D2

**Đề:** Cho đường tròn (O; R) và điểm A nằm ngoài đường tròn sao cho OA = 2R. Kẻ hai tiếp tuyến AB, AC với đường tròn (B, C là các tiếp điểm). Gọi H là giao điểm của OA và BC. a) Chứng minh bốn điểm A, B, O, C cùng thuộc một đường tròn.

**Hình:** Đường tròn tâm O bán kính R; A ngoài đường tròn, OA = 2R; AB, AC là hai tiếp tuyến tại B, C; BC cắt OA tại H.

**Đáp án:** `A, B, O, C cùng thuộc đường tròn đường kính OA`

**Các bước:**
1. Số đo góc OBA (độ) → `90` (0,25 đ)
2. Số đo góc OCA (độ) → `90` (0,25 đ)
3. B và C cùng nhìn đoạn nào dưới góc vuông? → `OA` (0,25 đ)
4. Tâm của đường tròn đi qua A, B, O, C là → `trung điểm của OA` (0,25 đ)

**Hướng dẫn chấm:** ∠OBA = 90° (tiếp tuyến ⊥ bán kính): 0,25 · ∠OCA = 90°: 0,25 · B, C thuộc đường tròn đường kính OA: 0,25 · Kết luận: 0,25

**Lỗi hay gặp:** không nêu lý do tiếp tuyến vuông góc với bán kính tại tiếp điểm

**Kiểm:** người duyệt — không kiểm bằng máy (bài chứng minh) — giáo viên duyệt

### Câu 4 – ý b · 1,5 điểm · GEO_GUIDE · D3, H1

**Đề:** Cho đường tròn (O; R) và điểm A nằm ngoài đường tròn sao cho OA = 2R. Kẻ hai tiếp tuyến AB, AC với đường tròn (B, C là các tiếp điểm). Gọi H là giao điểm của OA và BC. b) Chứng minh OA ⊥ BC tại H và OH·OA = R².

**Hình:** Đường tròn tâm O bán kính R; A ngoài đường tròn, OA = 2R; AB, AC là hai tiếp tuyến tại B, C; BC cắt OA tại H.

**Đáp án:** `OA ⊥ BC tại H; OH·OA = R²`

**Các bước:**
1. AB = AC theo tính chất nào? → `hai tiếp tuyến cắt nhau` (0,25 đ)
2. OB = OC = ? → `R` (0,25 đ)
3. Từ đó OA là đường gì của đoạn BC? → `đường trung trực` (0,25 đ)
4. Góc OHB bằng (độ) → `90` (0,25 đ)
5. Trong tam giác OBA vuông tại B, đường cao BH: OB² = OH·? → `OA` (0,25 đ)
6. Vậy OH·OA = ? → `R^2` (0,25 đ)

**Hướng dẫn chấm:** AB = AC (t/c hai tiếp tuyến): 0,25 · OB = OC = R: 0,25 · OA là trung trực của BC: 0,25 · OA ⊥ BC tại H: 0,25 · Hệ thức lượng OB² = OH·OA: 0,25 · Kết luận OH·OA = R²: 0,25

**Lỗi hay gặp:** chỉ nêu AB = AC rồi kết luận vuông góc, thiếu OB = OC · viết hệ thức OB² = OH·HA

**Kiểm:** người duyệt — không kiểm bằng máy (bài chứng minh) — giáo viên duyệt

### Câu 4 – ý c · 1 điểm · GEO_NUM · D3, H1, H2

**Đề:** Cho đường tròn (O; R) và điểm A nằm ngoài đường tròn sao cho OA = 2R. Kẻ hai tiếp tuyến AB, AC với đường tròn (B, C là các tiếp điểm). Gọi H là giao điểm của OA và BC. c) Tính diện tích tam giác ABC theo R.

**Hình:** Đường tròn tâm O bán kính R; A ngoài đường tròn, OA = 2R; AB, AC là hai tiếp tuyến tại B, C; BC cắt OA tại H.

**Đáp án:** `3*sqrt(3)*R**2/4`

**Dạng máy (expr_goc):** `sqrt(3)/4*((2*R)**2 - R**2)`

**Điều kiện:** R > 0

**Các bước:**
1. Độ dài AB theo R → `sqrt(3)R` (0,25 đ)
2. Số đo góc BAC (độ) → `60` (0,25 đ)
3. Tam giác ABC là tam giác gì? → `đều` (0,25 đ)
4. Diện tích tam giác ABC theo R → `3sqrt(3)R^2/4` (0,25 đ)

**Hướng dẫn chấm:** AB = √(OA² − OB²) = R√3: 0,25 · sin∠OAB = 1/2 nên ∠BAC = 60°: 0,25 · △ABC đều cạnh R√3: 0,25 · S = 3√3R²/4: 0,25

**Lỗi hay gặp:** nhầm ∠OAB = 30° thành ∠BAC = 30° · dùng công thức diện tích tam giác đều cạnh R thay vì R√3

**Kiểm:** máy ✔ — sympy: tính expr_goc, so với answer — khớp tại 5 điểm R=4; R=1; R=16; R=25; R=2

### Câu 5 · 0,5 điểm · ADV · N1 — **NÂNG CAO (chủ đề riêng)**

**Đề:** Cho số thực x ≥ 2. Tìm giá trị nhỏ nhất của biểu thức M = x + 1/x.

**Đáp án:** `GTNN = 5/2 khi x = 2`

**Dạng máy (expr_goc):** `x + 1/x`

**Điều kiện:** x ≥ 2

**Các bước:**
1. Viết M = (x/4 + 1/x) + 3x/4. Theo bất đẳng thức Cô-si, x/4 + 1/x ≥ ? → `1` (0,25 đ)
2. Vì x ≥ 2 nên 3x/4 ≥ 3/2. Giá trị nhỏ nhất của M là → `5/2` (0,25 đ)

**Hướng dẫn chấm:** Tách đúng và áp dụng Cô-si: 0,25 · Đánh giá 3x/4 ≥ 3/2, kết luận GTNN = 5/2 khi x = 2: 0,25

**Lỗi hay gặp:** áp dụng Cô-si trực tiếp x + 1/x ≥ 2 (dấu bằng tại x = 1 không thoả x ≥ 2)

**Kiểm:** máy ✔ — sympy: thay điểm rơi + tìm cực trị trên miền — GTNN trên miền = 5/2, đạt tại x=2
