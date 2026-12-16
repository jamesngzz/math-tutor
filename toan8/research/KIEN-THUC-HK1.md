# Cấu trúc kiến thức Toán 8 HK1 (bản nghiên cứu, chờ chị duyệt)

Soạn 16/12/2026. Dữ liệu máy đọc nằm ở `manh.json`, cùng thư mục: đủ yêu cầu cần đạt, nền lớp 7, lỗi hay gặp, dạng bài, cách đo của từng mảnh.
Yêu cầu cần đạt trích nguyên văn từ Chương trình môn Toán 2018 (TT 32/2018/TT-BGDĐT), phần lớp 8. Từng câu đã được đối chiếu chữ với bản PDF chương trình lớp 8 (xem Nguồn), kể cả một câu "mồi" cố ý chép sai để chắc việc đối chiếu không phải gật bừa (câu mồi bị bắt đúng).

## Quyết định founder đã chốt cho lớp 8 (16/12/2026, xem `toan8/review/QUYET-DINH.md`)

1. **Được dùng máy tính cầm tay.** Mảnh nào máy tính làm hộ thì phải đổi cách hỏi: hỏi **biểu thức** (kết quả thu gọn, khai triển, dạng tích), hỏi **bước** (tỉ lệ thức nào, dấu hiệu nào), không hỏi một con số mà máy bấm ra được. Mục 4 ghi rõ từng mảnh: máy tính làm hộ phần nào, đo cái gì thì vẫn có ý nghĩa.
2. Có **bài chẩn đoán độc lập** (như `/toan9/chan-doan`), nối sang **tự luyện theo dạng lỗ hổng**.
3. **Làm bài chẩn đoán trước**, để chắc cấu trúc kiến thức gốc (file này) đủ và đúng, rồi mới làm ngân hàng tự luyện.
4. Bộ sách: chưa chốt, mặc định **Kết nối tri thức (KNTT)**.

## 0. Độ tin cậy của bằng chứng

- **Mục lục 3 bộ sách** lấy từ loigiaihay (trang mục lục SGK từng bộ). Đọc đủ cả tập 1 và tập 2 của cả 3 bộ.
- **Phân phối chương trình KNTT** lấy từ khung tham khảo trên hoatieu.vn (70 tiết tập 1, 70 tiết tập 2), không phải kế hoạch của một trường cụ thể.
- **Đề cương cuối HK1 2026–2027 Hà Nội đọc được phần phạm vi: 7 bản** (Đống Đa, Giảng Võ 2, Cao Bá Quát, Thành Công, TH&THCS Chu Văn An, TH&THCS Tân Khai, Nguyễn Trường Tộ). Bản Trưng Vương chỉ có file PDF, không đọc được. Thêm 3 đề cương giữa HK1 2026–2027 (Đoàn Thị Điểm, Lương Thế Vinh, Giảng Võ 2) và 4 đề cương HK1 2025–2026 (Tây Mỗ, Thọ Lộc, Phúc Diễn, Nguyễn Trường Tộ).
- **Đề cuối HK1 2025–2026 Hà Nội đọc được phần trích trên trang: 8 đề** (Cụm chuyên môn số 14, Ngô Sĩ Liên, Lương Thế Vinh, Phúc Đồng, Thăng Long, Ngọc Thụy, Chu Văn An, Amsterdam), thêm 1 đề 2026–2027 (Thực Nghiệm KHGD). Các trang đề Lý Sơn, Giang Biên, Nguyễn Bỉnh Khiêm, Đức Giang không có phần trích. Toanmath chỉ trích 2–3 bài mỗi đề, **không đọc được file PDF đầy đủ** (máy này không tải được PDF từ toanmath). Vì vậy dòng "không thấy đa thức" ở các đề này nghĩa là phần trích không có, **không** có nghĩa là đề không có. Việc đếm dạng đầy đủ do agent làm `DE-HK1-HANOI.md` phụ trách.
- **Hà Nội không có đề chung cho lớp 8.** Công văn 6950/SGDĐT (04/12/2026) chỉ áp dụng cho lớp 5, 9, 12 (đã dẫn trong nghiên cứu lớp 6; chưa đọc lại văn bản cho lớp 8).
- Bảng "lỗi hay gặp" tổng hợp từ kinh nghiệm sư phạm chung và các dạng trong đề cương. **Chưa có dữ liệu bài làm thật của học sinh để kiểm chứng.**

## 1. Phạm vi HK1 theo 3 bộ sách

Tập 1 của mỗi bộ sách tương ứng HK1. Chỗ in đậm là chỗ lệch so với KNTT.

| Nội dung | KNTT (mặc định) | Chân trời sáng tạo (CTST) | Cánh diều (CD) |
|---|---|---|---|
| Đơn thức, đa thức nhiều biến; cộng, trừ, nhân, chia | Ch. I, Bài 1–5 (tập 1) | Ch. 1, Bài 1–2 (tập 1) | Ch. I, Bài 1–2 (tập 1) |
| Hằng đẳng thức đáng nhớ | Ch. II, Bài 6–8 (tập 1) | Ch. 1, Bài 3 (tập 1) | Ch. I, Bài 3 (tập 1) |
| Phân tích đa thức thành nhân tử | Ch. II, Bài 9 (tập 1) | Ch. 1, Bài 4 (tập 1) | Ch. I, Bài 4 "Vận dụng hằng đẳng thức vào phân tích…" (tập 1) |
| **Phân thức đại số** | Ch. VI, Bài 21–24 (**tập 2, HK2**) | **Ch. 1, Bài 5–7 (tập 1, HK1)** | **Ch. II, Bài 1–3 (tập 1, HK1)** |
| Tứ giác, hình thang cân, hình bình hành, chữ nhật, thoi, vuông | Ch. III, Bài 10–14 (tập 1) | Ch. 3, Bài 2–5 (tập 1; gộp "Hình thang – Hình thang cân", "Hình bình hành – Hình thoi", "Hình chữ nhật – Hình vuông") | Ch. V, Bài 2–7 (tập 1) |
| **Định lí Pythagore** | Ch. IX, Bài 35 (**tập 2**) | **Ch. 3, Bài 1 (tập 1)** | **Ch. V, Bài 1 (tập 1)** |
| Định lí Thalès, đường trung bình, đường phân giác | **Ch. IV, Bài 15–17 (tập 1, HK1)** | Ch. 7, Bài 1–3 (**tập 2, HK2**) | Ch. VIII, Bài 1–4 (**tập 2, HK2**; thêm "Ứng dụng của định lí Thalès") |
| Dữ liệu và biểu đồ | **Ch. V, Bài 18–20 (tập 1)** | **Ch. 4, Bài 1–3 (tập 1)** | Ch. VI, Bài 1–3 (**tập 2**, gộp với xác suất) |
| **Hình chóp tam giác đều, tứ giác đều** | Ch. X, Bài 38–39 (**tập 2**) | **Ch. 2 (tập 1)** | **Ch. IV (tập 1)** |
| **Hàm số, đồ thị, hàm số bậc nhất** | Ch. VII (**tập 2**) | Ch. 5 (**tập 2**) | **Ch. III (tập 1)** |

**Khung phân phối chương trình KNTT** (hoatieu): tập 1 có 70 tiết: Ch. I 11 tiết, Ch. II 15 tiết, Ch. III 15 tiết, Ch. IV 8 tiết, Ch. V 8 tiết, hoạt động trải nghiệm 6 tiết, hai đợt "Ôn tập và kiểm tra" (A sau Ch. II, B cuối tập 1). Tập 2 bắt đầu bằng Ch. VI Phân thức đại số.

Tóm lại, **ba bộ sách chỉ chung nhau phần đa thức, hằng đẳng thức, phân tích nhân tử và tứ giác.** Phần còn lại của HK1 lệch hẳn:
- KNTT: thêm Thalès, đường trung bình, phân giác, dữ liệu và biểu đồ.
- CTST: thêm phân thức, hình chóp, Pythagore, dữ liệu và biểu đồ.
- CD: thêm phân thức, hàm số bậc nhất, hình chóp, Pythagore.

### 1.1. Phạm vi thật ở Hà Nội

**Đề cương cuối HK1 2026–2027 (năm nay): cả 7 bản đọc được đều theo KNTT, không có phân thức.**

| Trường | Phạm vi ghi trong đề cương | Lệch |
|---|---|---|
| Đống Đa | "Chương I – Đa thức." … "Chương V – Dữ liệu và biểu đồ." | Đủ 5 chương KNTT |
| Nguyễn Trường Tộ | "Toàn bộ kiến thức từ chương I đến hết chương V." | Đủ 5 chương (năm 2025–2026 cũng ghi y hệt) |
| Cao Bá Quát | Đơn thức, đa thức; "Bảy hằng đẳng thức đáng nhớ"; phân tích nhân tử; dữ liệu và biểu đồ; tứ giác; Thales; đường trung bình; "Định lí tính chất đường phân giác của tam giác" | Đủ |
| TH&THCS Chu Văn An | Đa thức, hằng đẳng thức, phân tích nhân tử; tứ giác, Thalès, đường trung bình, phân giác; thu thập, phân loại dữ liệu, phân tích số liệu dựa vào biểu đồ | Đủ |
| TH&THCS Tân Khai | Ch. III Tứ giác; "Chương IV. Định lý Thales; Đường trung bình của tam giác; Đường phân giác."; đa thức, hằng đẳng thức, phân tích nhân tử; dữ liệu, biểu đồ | Đủ |
| Thành Công | Đa thức; hằng đẳng thức, phân tích nhân tử; tứ giác đặc biệt; "Định lý Thales trong tam giác, đường trung bình của tam giác" | **Không ghi phân giác, không ghi thống kê** |
| Giảng Võ 2 | "Các hằng đẳng thức đáng nhớ." "Phân tích đa thức thành nhân tử." "Định lí Thalès trong tam giác." "Đường trung bình của tam giác." "Thu thập và phân loại dữ liệu." | **Chỉ ôn phần sau giữa kì**: không ghi đa thức cơ bản, tứ giác, phân giác (giữa kì đã thi phép nhân, chia đa thức, hai hằng đẳng thức đầu, hình bình hành, hình chữ nhật) |

Đề cương giữa HK1 2026–2027 cũng khớp số bài KNTT: Lương Thế Vinh ghi "Chương 1 + Chương 2 đến hết bài 7 (Lập phương của một tổng, một hiệu)" và "Chương 3 đến hết bài 13 (Hình chữ nhật)"; Đoàn Thị Điểm thi đa thức và đủ 5 loại tứ giác.

Đề cương HK1 2025–2026 của Tây Mỗ và Thọ Lộc ghi cùng 5 mục: đa thức; hằng đẳng thức, phân tích nhân tử; tứ giác đặc biệt; "Định lý Thales trong tam giác, đường trung bình, tính chất đường phân giác trong tam giác"; "Dữ liệu và biểu đồ".

**Nhưng đề cuối HK1 2025–2026 cho thấy một nhóm trường Hà Nội học theo CTST hoặc CD:**

| Đề 2025–2026 | Phần trích có | Bộ sách suy ra (trang không ghi) |
|---|---|---|
| Ngô Sĩ Liên | Bài "Viết phân thức biểu thị số chiếc bút chì…"; khối bê tông hình chóp tứ giác đều, tính chiều cao từ trung đoạn (Pythagore) | CTST hoặc CD |
| Chu Văn An | "Viết phân thức biểu thị theo x số sản phẩm…"; hình chóp tứ giác đều | CTST hoặc CD |
| Phúc Đồng | Phân thức theo x biểu thị thời gian (chuyển động); hình chữ nhật, hình bình hành | CTST hoặc CD |
| Ngọc Thụy | Thời gian làm sản phẩm theo x (phân thức); hình chữ nhật AMHN | CTST hoặc CD |
| Cụm chuyên môn số 14 | Thể tích kim tự tháp (hình chóp); "Viết công thức y theo x" (dừa sáp); tính BC trong tam giác vuông; hình chữ nhật, hình thoi | Có thể CD (hàm số ở HK1) |
| Lương Thế Vinh | Biểu đồ cột kép; đo khoảng cách qua hồ bằng AM = 2MO, BN = 2NO (Thalès) | KNTT |
| Thăng Long | Đo độ rộng khúc sông (Thalès); "AM là phân giác", "Tính độ dài đoạn thẳng BM và MC"; hình bình hành | KNTT |
| Amsterdam | Bảng huy chương SEA Games, vẽ biểu đồ; đo chiều cao cây; phân giác, hình chữ nhật | KNTT |
| Thực Nghiệm KHGD (2026–2027) | Hằng đẳng thức; phân tích nhân tử; biểu đồ cột; phân giác; đường trung bình; GTNN | KNTT |

**Kết luận về phân thức:** theo KNTT, phân thức **không** thuộc HK1 (Ch. VI, tập 2; phân phối chương trình bắt đầu tập 2 bằng Ch. VI). Cả 7 đề cương cuối HK1 2026–2027 đọc được đều không có phân thức. Nhưng **trường học CTST hoặc CD thì phân thức nằm trong HK1**, và 4/8 đề 2025–2026 đọc được (Ngô Sĩ Liên, Chu Văn An, Phúc Đồng, Ngọc Thụy) có câu viết phân thức biểu thị đại lượng. Cũng nhóm trường đó thi Pythagore và hình chóp thay cho Thalès. Vì vậy **phải hỏi bộ sách của trường em trước khi chốt bài chẩn đoán** (câu 1 ở mục 5). Mục 3.2 đề xuất sẵn 6 mảnh mở rộng cho nhóm trường CTST/CD, chưa tính vào 30 mảnh.

**Các chỗ lệch nhỏ khác cần biết khi soạn câu:**
- **Hệ quả của định lí Thalès** (MN/BC = AM/AB, tỉ số đoạn song song) không được phát biểu riêng trong lí thuyết Bài 15 KNTT (theo bản tóm tắt lí thuyết của vietjack). Chương trình 2018 cũng không nêu. Nhưng bài đo khúc sông của Thăng Long ("BB' = 30m, CC' = 40m, AC = 90m. Hãy tính độ rộng x của khúc sông") cần đúng tỉ số này. Đề xuất: câu chẩn đoán chỉ dùng tỉ số trên hai cạnh (AM/AB = AN/AC); tỉ số đoạn song song để ở tự luyện, gắn nhãn "vận dụng".
- **Đường trung bình của hình thang** không có trong KNTT (Bài 16 chỉ có đường trung bình của tam giác). Không tạo câu về đường trung bình hình thang.
- **Phân tích nhân tử bằng tách hạng tử** (ví dụ x² − 5x + 6) không có trong yêu cầu cần đạt (chỉ có: vận dụng trực tiếp hằng đẳng thức; nhóm hạng tử và đặt nhân tử chung). Chỉ để ở tự luyện nâng cao.
- **Bài 0,5 điểm nâng cao** (giá trị nhỏ nhất bằng tổng bình phương, như Thực Nghiệm; tối ưu doanh thu, như Ngô Sĩ Liên, Chu Văn An) không có trong yêu cầu cần đạt. Không tạo mảnh; để ở tự luyện.
- KNTT gọi "Hình thang cân" là tên bài, định nghĩa hình thang nằm trong bài đó; CTST gộp "Hình thang – Hình thang cân". Nội dung đo như nhau.
- Lớp 8 theo chương trình 2018 **không còn** đối xứng trục, đối xứng tâm như một bài riêng. Đề Phúc Đồng có "E đối xứng với A qua D" chỉ dùng như định nghĩa (D là trung điểm AE).

## 2. Đề Hà Nội trông thế nào (tóm tắt; đếm đầy đủ ở `DE-HK1-HANOI.md`)

| Hình thức | Trường (theo trang toanmath) |
|---|---|
| 90 phút, **chỉ tự luận**, 5–6 bài | Thăng Long (6 bài), Chu Văn An (5 bài), Amsterdam (5 bài), Thực Nghiệm KHGD (5 bài) |
| 90 phút, **20% trắc nghiệm + 80% tự luận** | Lương Thế Vinh (cuối kì 2025–2026; giữa kì 2026–2027 cũng 8 câu trắc nghiệm 2 điểm + 5 bài tự luận) |
| Theo cấu trúc CV 7991 (nhiều lựa chọn + đúng/sai + trả lời ngắn + tự luận) | Cụm chuyên môn số 14 (4 + 1 + 2 câu trắc nghiệm 2 điểm, 5 bài tự luận 8 điểm); bộ đề ôn tập CV 7991 trên toanmath (3 + 2 + 2 + 3 điểm) |

Khung tự luận ghi rõ nhất là đề cương giữa kì Lương Thế Vinh 2026–2027: **Bài 1 rút gọn biểu thức (1,5 điểm) · Bài 2 tìm x (2,0) · Bài 3 bài toán thực tế (1,0) · Bài 4 hình học, 3 ý (3,0) · Bài 5 nâng cao (0,5).** Đề cương cuối kì các trường liệt kê dạng gần như cùng khung: thực hiện phép tính, rút gọn; phân tích nhân tử và tìm x; bài toán thực tế; dữ liệu và biểu đồ; hình học tổng hợp; hình thực tế (Thalès); bài nâng cao (Phúc Diễn, Tây Mỗ, Tân Khai, Chu Văn An).

## 3. Mảnh kiến thức

### 3.1. 30 mảnh chính (theo KNTT)

Cột "Máy" ghi mảnh có đo được trên web không:
- **được:** gõ đáp số/biểu thức hoặc chọn là đủ;
- **một phần:** đo được một phần, phần còn lại là cách làm/trình bày, hoặc máy tính cầm tay làm hộ đáp số nên phải đổi cách hỏi;
- **không:** bản chất là trình bày trên giấy.

Cột "MTCT" ghi máy tính cầm tay làm hộ gì: **hết** (đáp số cuối không còn đo được kiến thức) · **phần số** (máy làm phép tính, nhưng chọn số liệu thì đáp số sai vẫn mang mã lỗi) · **không**.

| Mã | Mảnh | Tiên quyết | Lỗi tiêu biểu | Máy | MTCT |
|---|---|---|---|---|---|
| D1 | Đơn thức: nhận biết, thu gọn, hệ số, bậc, đồng dạng | – | Bậc của −3x²y³ là 3; 2x²·3x³ = 6x⁶; 3x²y + 2x²y = 5x⁴y²; 2x²y và 2xy² đồng dạng | được | không |
| D2 | Đa thức: thu gọn, bậc, giá trị | D1 | Tính bậc trước khi thu gọn; x²y + xy² = 2x²y²; x = −2 thì x² = −4 | một phần | **hết** (giá trị) |
| D3 | Cộng, trừ đa thức | D2 | **A − (x² − 2xy + y²) chỉ đổi dấu hạng tử đầu**; M + A = B suy ra M = A + B | được | không |
| D4 | Nhân đơn thức, đơn thức với đa thức, hai đa thức | D1, D3 | 2x(x − 3y + 1) = 2x² − 6xy + 1; **(x + 2)(x − 3) = x² − 6**; −3x(x − 2) = −3x² − 6x | được | không (tìm x: hết) |
| D5 | Chia đơn thức, chia đa thức cho đơn thức | D1, D4 | x⁶ : x² = x³; **(6x²y + 3xy) : 3xy = 2x** (thiếu + 1) | được | không |
| D6 | Lập đa thức biểu thị đại lượng thực tế | D4, D3 | Lối đi rộng x quanh vườn: (a + x)(b + x); hộp cắt góc: x(a − x)² | một phần | phần số |
| H1 | Bình phương của tổng, hiệu | D4 | **(a − b)² = a² − b²**; (2x + 3)² = 2x² + 12x + 9; x² + 4x + 4 = (x + 4)² | được | tính nhanh: hết |
| H2 | Hiệu hai bình phương | D4 | a² − b² = (a − b)²; (x − 3)(x + 3) = x² − 3; a² + b² = (a + b)(a − b) | được | tính nhanh: hết |
| H3 | Lập phương của tổng, hiệu | D4, H1 | **(a + b)³ = a³ + b³**; quên hệ số 3; (2x)³ = 2x³ | được | tính giá trị: hết |
| H4 | Tổng, hiệu hai lập phương | D4, H3 | a³ + b³ = (a + b)³; a³ + b³ = (a + b)(a² − 2ab + b²); sai dấu ngoặc hai | được | không |
| P1 | Phân tích: đặt nhân tử chung, đổi dấu | D4 | **x² + x = x·x**; chưa lấy hết nhân tử chung; dừng ở x(x − 2) + 3(x − 2) | được | không |
| P2 | Phân tích bằng hằng đẳng thức | H1–H4 | x² − 6x + 9 = (x + 3)²; 4x² − 9 = (4x − 9)(4x + 9); áp ép x² − 6x − 9 = (x − 3)² | được | không |
| P3 | Phân tích: nhóm hạng tử, phối hợp | P1, P2 | (x² − xy) − (x + y) quên đổi dấu; **chưa triệt để x³ − x = x(x² − 1)** | được | không |
| P4 | Tìm x bằng cách đưa về tích bằng 0 | P1–P3 | **x² = 3x ⇒ x = 3** (chia hai vế cho x); x² = 4 ⇒ x = 2; x(x − 1) = 2 ⇒ x = 2 | một phần | **hết** |
| T1 | Tứ giác, tổng các góc 360° | – | Tổng 180°; nhầm góc ngoài; tỉ lệ 1:2:3:4 chia 4 | được | phần số |
| T2 | Hình thang, hình thang cân | T1 | **Hình thang có hai cạnh bên bằng nhau là hình thang cân**; góc kề cạnh bên bằng nhau | một phần | không |
| T3 | Hình bình hành: tính chất | T1 | Đường chéo bằng nhau; Â = 70° ⇒ B̂ = 70° | được | không |
| T4 | Hình bình hành: dấu hiệu | T3 | **Một cặp cạnh đối song song, cặp kia bằng nhau**; lập luận vòng | một phần | không |
| T5 | Hình chữ nhật; trung tuyến tam giác vuông | T3, T4 | **Tứ giác có hai đường chéo bằng nhau là hình chữ nhật**; một góc vuông là đủ | một phần | không |
| T6 | Hình thoi | T3, T4 | **Tứ giác có hai đường chéo vuông góc là hình thoi**; đường chéo bằng nhau | một phần | không |
| T7 | Hình vuông; điều kiện để là hình vuông | T5, T6 | Hình thoi có hai đường chéo vuông góc là hình vuông; 4 cạnh bằng nhau là hình vuông | một phần | không |
| T8 | Trình bày chứng minh hình | T2, T4–T7, L3 | Lập luận vòng; "nhìn hình thấy"; dùng câu sau cho câu trước; cặp cạnh đối thành cạnh kề | **không** | – |
| L1 | Thalès thuận: tỉ số, tính độ dài | – | **AM/MB = AN/AC** (lệch cặp); AM/MB = MN/BC; tính AN khi hỏi NC | được | phần số |
| L2 | Thalès đảo: chứng minh song song | L1 | So sai cặp tỉ số; AM = AN nên song song | được | không |
| L3 | Đường trung bình của tam giác | L2, T4 | Bằng cạnh thứ ba / nửa cạnh kề; MN = 5 ⇒ BC = 2,5 | một phần | phần số |
| L4 | Tính chất đường phân giác | L1 | **DB/DC = AC/AB** (đảo); phân giác chia đôi cạnh đối diện; DB = BC·AB/AC | được | phần số |
| L5 | Thalès trong thực tế (sông, hồ, cây) | L1 | Ghép sai đoạn tương ứng; nhầm tỉ số đoạn song song với tỉ số trên cạnh | một phần | phần số |
| S1 | Thu thập, phân loại dữ liệu; tính hợp lí | – | Số áo là định lượng; chiều cao là rời rạc; không thấy tổng % khác 100 | được | không |
| S2 | Lập bảng, chọn và chuyển dạng biểu đồ | S1 | Hình quạt cho dữ liệu theo thời gian; đảo hai dãy của biểu đồ cột kép | một phần | không |
| S3 | Phân tích số liệu từ bảng, biểu đồ | S2 | Tăng bao nhiêu % chia cho năm sau; % so với phần khác thay vì tổng | được | phần số |

Chi tiết từng mảnh nằm trong `manh.json`: yêu cầu cần đạt nguyên văn, nền lớp 7, đủ danh sách lỗi, dạng bài (kèm trường có dạng đó), cách đo, kiểu chấm.

**Số mảnh theo khối:** Đa thức 6 · Hằng đẳng thức 4 · Phân tích nhân tử 4 · Tứ giác 8 · Thalès 5 · Dữ liệu 3. Khối Tứ giác và Thalès cộng lại 13 mảnh vì câu hình chiếm 2,5–3 điểm và có nhiều lỗi "điều kiện đủ" khác nhau theo từng hình.

**Không tạo mảnh** (giải thích ở mục 1.1): bài 0,5 điểm nâng cao (giá trị nhỏ nhất, tối ưu); phân tích bằng tách hạng tử; hệ quả Thalès như một mảnh riêng; đường trung bình hình thang.

### 3.2. Khối mở rộng cho trường học CTST hoặc CD (chưa tính vào 30 mảnh)

Chỉ bật nếu trường của em học CTST/CD. Khi đó **tắt L1–L5** (Thalès ở HK2 của hai bộ này), và với CD tắt thêm S1–S3. Chi tiết trong `manh.json`, mục `manh_mo_rong`.

| Mã | Mảnh | Có trong đề 2025–2026 | Lỗi tiêu biểu |
|---|---|---|---|
| F1 | Phân thức: điều kiện xác định, giá trị, bằng nhau, rút gọn | – | Rút gọn bằng gạch hạng tử (x + 2)/(x + 5) = 2/5; (x − 1)/(1 − x) = 1 |
| F2 | Cộng, trừ, nhân, chia phân thức | – | Cộng tử với tử, mẫu với mẫu; chia không nghịch đảo |
| F3 | Viết phân thức biểu thị đại lượng thực tế | Ngô Sĩ Liên, Chu Văn An, Phúc Đồng, Ngọc Thụy | 120/x − 10 thay vì 120/(x − 10) |
| Y1 | Định lí Pythagore | Cụm 14, Ngô Sĩ Liên | Cộng thay vì trừ khi tìm cạnh góc vuông |
| C1 | Hình chóp tam giác đều, tứ giác đều | Cụm 14, Ngô Sĩ Liên, Chu Văn An | Thể tích quên 1/3; nhầm chiều cao với trung đoạn |

Hàm số bậc nhất (CD, HK1) chưa làm mảnh vì chưa đối chiếu yêu cầu cần đạt phần hàm số.

### 3.3. Đồ thị phụ thuộc tóm tắt

- D1 → D2 → D3 → D4 → {D5, D6, H1, H2, H3, H4, P1}
- H1 → H3 → H4; {H1, H2, H3, H4} → P2; {P1, P2} → P3 → P4
- T1 → {T2, T3}; T3 → T4 → {T5, T6} → T7; {T2, T4–T7, L3} → T8
- L1 → {L2, L4, L5}; L2 + T4 → L3
- S1 → S2 → S3

Đại số (D, H, P), Hình (T, L) và Dữ liệu (S) gần như độc lập nhau, nên bài chẩn đoán chia được thành ba khối. Trong khối Đại số, **D4 (nhân đa thức) là nút cổ chai**: sai D4 thì mọi câu khai triển hằng đẳng thức đều sai theo. Khi em sai H1 hay P2, cần một câu D4 riêng để không đổ lỗi sai mảnh (H3).

### 3.4. Nền lớp 7 đáng lưu ý

Mục lục Toán 7 KNTT (loigiaihay) cho thấy lứa này **đã học** ở lớp 7: đa thức MỘT biến và đủ 4 phép tính (Ch. VII, Bài 24–28); tỉ lệ thức, dãy tỉ số bằng nhau (Ch. VI); tam giác bằng nhau, tam giác cân, đường trung trực (Ch. IV); định lí và chứng minh định lí (Bài 11); thu thập, phân loại dữ liệu, biểu đồ hình quạt tròn, biểu đồ đoạn thẳng (Ch. V); ba đường phân giác đồng quy (Bài 34).

Hệ quả cho việc chẩn đoán:
- Lỗi lũy thừa (x²·x³ = x⁶) và lỗi dấu ngoặc là lỗi **nền lớp 6–7** kéo sang. Một câu D1/D3 sai do lũy thừa thì gắn mã nền, không gắn "chưa biết hằng đẳng thức".
- Lỗi lập tỉ lệ thức (nhân chéo sai) là nền lớp 7, khác với lỗi chọn sai cặp đoạn (lỗi Thalès lớp 8). Câu L1 nên tách hai ý: chọn tỉ lệ thức, rồi gõ độ dài.
- **Định lí Pythagore chưa học** ở lớp 7 và (với KNTT) chưa học ở HK1 lớp 8. Câu chẩn đoán KNTT không được cần Pythagore (ví dụ tính cạnh huyền để dùng trung tuyến).
- Hình bình hành, hình thoi, hình chữ nhật đã gặp ở lớp 6 (nhận biết, chu vi, diện tích), nhưng **dấu hiệu nhận biết và chứng minh là mới hoàn toàn ở lớp 8**.

## 4. Đo trên máy: mảnh nào đo được, đo bằng cách nào

**Tổng: 18 mảnh được · 11 mảnh một phần · 1 mảnh không (T8).**

### 4.1. Máy tính cầm tay (founder cho dùng): mảnh nào máy làm hộ, đo gì thì còn ý nghĩa

Máy tính cầm tay phổ biến ở lớp 8 (dòng fx-580VN X và tương đương) **không xử lí biểu thức chữ**, nhưng có CALC (tính giá trị biểu thức nhiều biến), SOLVE và chế độ giải phương trình bậc 2–4. Từ đó:

| Máy làm hộ HẾT đáp số cuối | Vì sao | Đổi cách hỏi |
|---|---|---|
| D2 tính giá trị đa thức | CALC thay x, y | Không dùng câu "tính giá trị" để chẩn đoán. Hỏi thu gọn (biểu thức), bậc |
| H1, H2 tính nhanh (99², 102·98) | Bấm thẳng | Hỏi khai triển hoặc "viết thành …" (biểu thức), không hỏi số |
| H3 tính giá trị x³ + 3x² + 3x + 1 tại x = 99 | Bấm thẳng | Hỏi viết dạng lập phương |
| P4 tìm x (và D4 tìm x bậc nhất) | SOLVE, giải phương trình bậc 2–4 | Hỏi vế trái dạng tích; chọn dòng sai trong lời giải ("chia hai vế cho x"). Tập nghiệm chỉ ở tự luyện, ghi "chỉ đo ra đúng kết quả" |

| Máy làm **phần số** (đáp số vẫn mang thông tin nếu chọn số liệu khéo) | Điều kiện |
|---|---|
| D6, T1, L1, L3, L4, L5, S3 | Chọn số liệu để **mỗi lỗi ra một đáp số riêng** và khác đáp số đúng (bài học 4 của playbook). Ở L1, L4, L5 thêm ý chọn tỉ lệ thức để tách lỗi nhận dạng khỏi lỗi tính |

Các mảnh còn lại (D1, D3, D4, D5, H4, P1–P3, T2–T8, L2, S1, S2) máy **không làm hộ**: đáp án là biểu thức, dạng tích, điều kiện đủ, cặp tỉ số hay lập luận.

**Lưu ý:** em có thể dùng CALC để **thử** một biểu thức mình gõ có bằng biểu thức gốc tại một điểm không. Như vậy máy giúp em tự kiểm, nhưng không sinh ra đáp án; lỗi "chưa thu gọn / chưa triệt để" vẫn bị bắt nhờ kiểm dạng (mục 4.2).

### 4.2. Việc kỹ thuật mới: chấm biểu thức nhiều biến và chấm phân tích nhân tử

**(a) Chấm biểu thức nhiều biến** (mở rộng `toan9/web/src/expr.js`, có test riêng):
- Biến: x, y (thêm a, b, z nếu đề dùng). Nhận nhân ngầm (2xy, 3x(x + 1), (x + 1)(x − 1)), lũy thừa `^` và ký tự ², ³, dấu − – -, hệ số phân số (1/2x² hiểu là (1/2)x²: cần chốt quy ước), dấu phẩy thập phân.
- **Tương đương:** thay ≥ 6 bộ (x, y) hữu tỉ sinh có seed, tính bằng **phân số chính xác** (không dùng số thực) để tránh sai số làm tròn; với phân thức thì bỏ các điểm làm mẫu bằng 0.
- **Kiểm dạng theo yêu cầu đề** (bắt buộc, nếu không em gõ lại nguyên đề vẫn được chấm đúng):
  - `thu-gon`: là tổng các đơn thức, mỗi đơn thức một hệ số, không trùng phần biến, không còn ngoặc. Dùng cho D1–D5, H1–H3 khai triển.
  - `bat-ky`: chỉ cần tương đương. Dùng cho D6 ý "viết biểu thức", F3.
  - `dang-luy-thua`: dạng (…)² hoặc (…)³ và tương đương. Dùng cho "viết dưới dạng bình phương/lập phương".
- Đáp án sai có mã lấy từ `dap_an_sai` trong bank: so tương đương với từng đáp án sai **sau** khi so với đáp án đúng, giống cách lớp 9 làm.

**(b) Chấm phân tích nhân tử** (`nhan-tu`, kiểu ý mới):
1. **Là tích:** nút ngoài cùng của cây biểu thức là phép nhân có ít nhất hai nhân tử khác hằng số, hoặc lũy thừa của một nhân tử khác hằng số ((x − 3)²). Nếu không → mã `khong-phai-tich` (bắt cả việc gõ lại khai triển và dạng dừng giữa chừng x(x − 2) + 3(x − 2)).
2. **Bằng biểu thức gốc:** thay số như (a). Nếu không → mã `sai-gia-tri` (rồi dò `dap_an_sai`).
3. **Triệt để:** khai triển từng nhân tử thành đa thức, chuẩn hoá (chia cho nội dung số, hệ số đầu dương), so **bội tập nhân tử** với đáp án (bỏ qua thứ tự, hằng số, đổi dấu từng cặp). Thiếu nhân tử/còn nhân tử phân tích tiếp được → mã `chua-triet-de`.
4. Nhận: (x − 3)² và (x − 3)(x − 3); −(x − 1)(x + 2) và (1 − x)(x + 2); thứ tự nhân tử tuỳ ý.
5. **Cần chốt:** có nhận 2(x + 1)(x − 1) viết thành (2x + 2)(x − 1) không (còn nhân tử số chung chưa đặt ra)? Đề xuất: không nhận, mã `chua-triet-de`, vì hướng dẫn chấm thường đòi "đặt hết nhân tử chung".

### 4.3. Bài chứng minh tứ giác: dẫn từng bước kiểu D-017, Hộp đồ nghề lớp 8

Dùng engine `toan9/web/src/guide9.js`, nội dung viết mới. Theo D-017: bài dẫn tuyến tính; **hướng chứng minh chọn từ Hộp đồ nghề cố định**, giống nhau ở mọi bài (không nhắc bài); tên tứ giác, tên góc, cặp đoạn bằng nhau thì em **gõ**.

**Đề xuất Hộp đồ nghề lớp 8 HK1 (KNTT), bản 17 mục — chị chốt số mục:**

| # | Mục | Ghi chú |
|---|---|---|
| 1 | Tổng các góc của một tứ giác bằng 360° | T1 |
| 2 | Hai tam giác bằng nhau (c.c.c / c.g.c / g.c.g / tam giác vuông) | nền lớp 7 |
| 3 | Tam giác cân, tam giác đều | nền lớp 7 |
| 4 | Hai đường thẳng song song (so le trong, đồng vị; cùng vuông góc hoặc cùng song song với đường thứ ba) | nền lớp 7 |
| 5 | Hình thang cân (tính chất, dấu hiệu) | T2 |
| 6 | Tính chất hình bình hành | T3 |
| 7 | Dấu hiệu nhận biết hình bình hành | T4 |
| 8 | Tính chất hình chữ nhật | T5 |
| 9 | Dấu hiệu nhận biết hình chữ nhật | T5 |
| 10 | Tính chất hình thoi | T6 |
| 11 | Dấu hiệu nhận biết hình thoi | T6 |
| 12 | Hình vuông (tính chất, dấu hiệu) | T7 |
| 13 | Trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền | T5 |
| 14 | Đường trung bình của tam giác | L3 |
| 15 | Định lí Thalès (thuận, đảo) | L1, L2 |
| 16 | Tính chất đường phân giác của tam giác | L4 |
| 17 | Cùng bằng một đại lượng thứ ba (bắc cầu) | |

Phương án gọn **14 mục**: gộp "tính chất + dấu hiệu" của hình bình hành (6 + 7), hình chữ nhật (8 + 9), hình thoi (10 + 11). Gọn hơn nhưng **mất bước đo lỗi lớn nhất của lớp 8**: dùng tính chất thay cho dấu hiệu (lập luận vòng, T4). Đề xuất giữ 17.

**Danh sách dấu hiệu cố định** (bước "chọn dấu hiệu" sau khi chọn mục 7, 9, 11, 12; mỗi danh sách có một bẫy cố định, không bao giờ là đáp án):
- Hình bình hành: các cạnh đối song song · các cạnh đối bằng nhau · một cặp cạnh đối song song và bằng nhau · các góc đối bằng nhau · hai đường chéo cắt nhau tại trung điểm của mỗi đường · *bẫy: một cặp cạnh đối song song, cặp kia bằng nhau*.
- Hình chữ nhật: tứ giác có ba góc vuông · hình bình hành có một góc vuông · hình bình hành có hai đường chéo bằng nhau · *bẫy: tứ giác có hai đường chéo bằng nhau*.
- Hình thoi: tứ giác có bốn cạnh bằng nhau · hình bình hành có hai cạnh kề bằng nhau · hình bình hành có hai đường chéo vuông góc · hình bình hành có một đường chéo là phân giác của một góc · *bẫy: tứ giác có hai đường chéo vuông góc*.
- Hình vuông: hình chữ nhật có hai cạnh kề bằng nhau · hình chữ nhật có hai đường chéo vuông góc · hình chữ nhật có một đường chéo là phân giác của một góc · hình thoi có một góc vuông · *bẫy: hình thoi có hai đường chéo vuông góc*.

Các dấu hiệu hình chữ nhật, thoi, vuông khớp tóm tắt lí thuyết Chương 3 KNTT trên vietjack. "Hình thoi có hai đường chéo bằng nhau là hình vuông" chưa thấy trong tóm tắt đó, nên chưa đưa vào; chị quyết định.

**Danh sách "Lấy từ đâu" cố định** (lí do cho từng cặp bằng nhau/song song): Giả thiết (đề cho) · Trung điểm (đề cho) · Vuông góc (đề cho) · Cạnh chung · Góc chung · Hai góc đối đỉnh · Câu trước đã chứng minh · Tính chất của hình vừa chứng minh · Hai đường thẳng song song (so le trong, đồng vị) · Đường trung bình · Định lí Thalès · Tính chất đường phân giác · *bẫy: Nhìn hình thấy bằng nhau*.

**Kiểm hình bằng toạ độ** như lớp 9 (`test.mjs` khối "bài hình dẫn"): hình bình hành/chữ nhật/thoi đúng, trung điểm, song song, tỉ lệ Thalès, tỉ lệ phân giác. Đề KNTT HK1 không được cần Pythagore.

### 4.4. Mảnh "một phần" và "không": đo thay thế

| Mảnh | Vì sao đáp số chưa đủ | Cách đo |
|---|---|---|
| D2 | Giá trị: máy bấm | Thu gọn (biểu thức) + bậc (số) |
| D6 | Lập biểu thức là phần đáng đo | Ý (a) gõ biểu thức, chấm `bat-ky`; ý (b) thu gọn |
| P4 | Máy giải hết | Dạng tích + chọn dòng sai |
| T2, T4–T7 | Chứng minh | Chọn tất cả điều kiện đủ (có bẫy) + bài dẫn D-017 |
| L3 | Tính toán đo được, chứng minh thì không | Gõ độ dài + chọn đoạn là đường trung bình + bài dẫn |
| L5 | Không biết sai do lập tỉ lệ hay do tính | (a) chọn tỉ lệ thức, (b) gõ đáp số |
| S2 | Vẽ biểu đồ | Lập bảng (gõ từng ô), chọn dạng biểu đồ; vẽ làm vào vở |
| T8 | Trình bày | Bài dẫn D-017; Phần 3: lời giải có đúng một lỗi trình bày, em chọn loại lỗi (lập luận vòng / thiếu căn cứ / nhìn hình / dùng câu sau / sai thứ tự đỉnh / thiếu điều kiện) |

**Cần làm thêm trên giao diện so với lớp 6/9:** ô gõ biểu thức hai biến có nút x, y, ², ³, ( ); kiểu ý `nhan-tu`; danh sách dấu hiệu cố định trong bài dẫn; bảng số liệu gõ từng ô (S2).

## 5. Việc cần chị chốt

1. **Bộ sách của trường em.** Đây là câu quan trọng nhất của lớp 8: ba bộ sách lệch nhau gần nửa HK1. Năm nay cả 7 đề cương Hà Nội đọc được đều theo KNTT, nhưng 5/8 đề 2025–2026 đọc được có dấu hiệu là của trường học CTST/CD (có phân thức, Pythagore, hình chóp, không có Thalès). Đề xuất: hỏi đề cương của chính trường em; KNTT dùng 30 mảnh; CTST/CD bật khối mở rộng mục 3.2 và tắt L1–L5 (CD tắt thêm S1–S3).
2. **Phân thức:** với KNTT, không đưa vào bài chẩn đoán HK1 (bằng chứng ở mục 1.1). Chị đồng ý?
3. **Hộp đồ nghề lớp 8:** 17 mục (đề xuất) hay 14 mục (gộp tính chất + dấu hiệu)? Danh sách dấu hiệu cố định có thêm "hình thoi có hai đường chéo bằng nhau là hình vuông" không?
4. **Chấm phân tích nhân tử:** nhận (2x + 2)(x − 1) thay cho 2(x + 1)(x − 1) không? Đề xuất: không nhận, báo "chưa triệt để".
5. **Quy ước gõ hệ số phân số:** "1/2x" hiểu là (1/2)·x hay 1/(2x)? Đề xuất: (1/2)·x như cách viết trên giấy của học sinh, hiện xem trước công thức để em thấy máy hiểu thế nào.
6. **Dữ liệu và biểu đồ (S1–S3):** 1/7 đề cương năm nay không ghi (Thành Công); Giảng Võ 2 chỉ ghi "Thu thập và phân loại dữ liệu"; đề Lương Thế Vinh, Amsterdam, Thực Nghiệm có cả một bài biểu đồ. Đề xuất giữ S1, S3 trong chẩn đoán (rẻ, đo nhanh), S2 để tự luyện.
7. **Bài 0,5 điểm nâng cao** (giá trị nhỏ nhất, tối ưu): không có trong yêu cầu cần đạt. Đề xuất chỉ để ở tự luyện, như lớp 6 và lớp 9.
8. **T8 và các bài dẫn cần nội dung viết tay** (lời giải có đúng một lỗi trình bày, các bước dẫn). Phải có chị duyệt, máy không sinh tự động được.

## Nguồn

- Chương trình GDPT 2018 môn Toán, phần lớp 8 (yêu cầu cần đạt, đã đối chiếu từng câu): https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-8.pdf · TT 32/2018: https://luatvietnam.vn/giao-duc/thong-tu-32-2018-tt-bgddt-ban-hanh-chuong-trinh-giao-duc-pho-thong-moi-169745-d1.html
- Mục lục SGK Toán 8: KNTT https://loigiaihay.com/sgk-toan-8-ket-noi-tri-thuc-c1390.html · CTST https://loigiaihay.com/sgk-toan-8-chan-troi-sang-tao-c1391.html · Cánh diều https://loigiaihay.com/sgk-toan-8-canh-dieu-c1392.html
- Mục lục SGK Toán 7 KNTT (nền lớp 7): https://loigiaihay.com/sgk-toan-7-ket-noi-tri-thuc-c807.html
- Phân phối chương trình Toán 8 KNTT (khung tham khảo): https://hoatieu.vn/phan-phoi-chuong-trinh-mon-toan-8-ket-noi-tri-thuc-221296
- Lí thuyết KNTT (thứ cấp): Chương 3 Tứ giác (dấu hiệu, trung tuyến tam giác vuông) https://vietjack.com/toan-8-kn/ly-thuyet-bai-tap-cuoi-chuong-3.jsp · Bài 15 Thalès (không có hệ quả) https://vietjack.com/toan-8-kn/ly-thuyet-bai-15-dinh-li-thales-trong-tam-giac.jsp · Bài 16 đường trung bình (không có hình thang) https://vietjack.com/toan-8-kn/ly-thuyet-bai-16-duong-trung-binh-cua-tam-giac.jsp
- CV 6950 Hà Nội (đề chung chỉ lớp 5, 9, 12): https://thuvienphapluat.vn/cong-van/Giao-duc/Cong-van-6950-SGDDT-GDTrH-GDTH-2026-Ke-hoach-kiem-tra-dinh-ky-cuoi-hoc-ky-I-Ha-Noi-737330.aspx
- Đề cương cuối HK1 2026–2027: Đống Đa https://thcs.toanmath.com/2026/12/on-tap-cuoi-hoc-ky-1-toan-8-nam-2026-2027-truong-thcs-dong-da-ha-noi.html · Giảng Võ 2 https://thcs.toanmath.com/2026/12/on-tap-hoc-ky-1-toan-8-nam-2026-2027-truong-thcs-giang-vo-2-ha-noi.html · Cao Bá Quát https://thcs.toanmath.com/2026/12/de-cuong-cuoi-ki-1-toan-8-nam-2026-2027-truong-thcs-cao-ba-quat-ha-noi.html · Thành Công https://thcs.toanmath.com/2026/12/de-cuong-cuoi-hoc-ki-1-toan-8-nam-2026-2027-truong-thcs-thanh-cong-ha-noi.html · TH&THCS Chu Văn An https://thcs.toanmath.com/2026/12/on-tap-cuoi-hoc-ki-1-toan-8-nam-2026-2027-truong-ththcs-chu-van-an-ha-noi.html · TH&THCS Tân Khai https://thcs.toanmath.com/2026/12/de-cuong-hoc-ki-1-toan-8-nam-2026-2027-truong-ththcs-tan-khai-ha-noi.html · Nguyễn Trường Tộ https://thcs.toanmath.com/2026/12/de-cuong-hoc-ky-1-toan-8-nam-2026-2027-truong-thcs-nguyen-truong-to-ha-noi.html · Trưng Vương (chỉ PDF, chưa đọc được) https://thcs.toanmath.com/2026/12/de-cuong-hoc-ki-1-toan-8-nam-2026-2027-truong-thcs-trung-vuong-ha-noi.html
- Đề cương giữa HK1 2026–2027: Đoàn Thị Điểm https://thcs.toanmath.com/2026/09/de-cuong-giua-ki-1-toan-8-nam-2026-2027-truong-thcs-doan-thi-diem-ha-noi.html · Lương Thế Vinh https://thcs.toanmath.com/2026/10/de-cuong-giua-hoc-ky-1-toan-8-nam-2026-2027-truong-luong-the-vinh-ha-noi.html · Giảng Võ 2 https://thcs.toanmath.com/2026/10/on-tap-giua-hoc-ky-1-toan-8-nam-2026-2027-truong-thcs-giang-vo-2-ha-noi.html
- Đề cương HK1 2025–2026: Tây Mỗ https://thcs.toanmath.com/2025/12/de-cuong-hoc-ki-1-toan-8-nam-2025-2026-truong-thcs-tay-mo-ha-noi.html · Thọ Lộc https://thcs.toanmath.com/2025/12/de-cuong-cuoi-hoc-ki-1-toan-8-nam-2025-2026-truong-thcs-tho-loc-ha-noi.html · Phúc Diễn https://thcs.toanmath.com/2025/12/de-cuong-hoc-ki-1-toan-8-nam-2025-2026-truong-thcs-phuc-dien-ha-noi.html · Nguyễn Trường Tộ https://thcs.toanmath.com/2025/11/de-cuong-hoc-ky-1-toan-8-nam-2025-2026-truong-thcs-nguyen-truong-to-ha-noi.html
- Đề cuối HK1 2025–2026: Cụm chuyên môn số 14 https://thcs.toanmath.com/2025/12/de-hoc-ky-1-toan-8-nam-2025-2026-cum-chuyen-mon-so-14-ha-noi.html · Ngô Sĩ Liên https://thcs.toanmath.com/2025/12/de-cuoi-hoc-ki-1-toan-8-nam-2025-2026-truong-thcs-ngo-si-lien-ha-noi.html · Lương Thế Vinh https://thcs.toanmath.com/2025/12/de-hoc-ky-1-toan-8-nam-2025-2026-truong-luong-the-vinh-ha-noi.html · Phúc Đồng https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ki-1-toan-8-nam-2025-2026-truong-thcs-phuc-dong-ha-noi.html · Thăng Long https://thcs.toanmath.com/2025/12/de-cuoi-hoc-ki-1-toan-8-nam-2025-2026-truong-thcs-thang-long-ha-noi.html · Ngọc Thụy https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ki-1-toan-8-nam-2025-2026-truong-thcs-ngoc-thuy-ha-noi.html · Chu Văn An https://thcs.toanmath.com/2025/12/de-hoc-ky-1-toan-8-nam-2025-2026-truong-thcs-chu-van-an-ha-noi.html · Amsterdam https://thcs.toanmath.com/2025/12/de-hoc-ky-1-toan-8-nam-2025-2026-truong-thpt-chuyen-ha-noi-amsterdam.html
- Đề HK1 2026–2027 Thực Nghiệm KHGD: https://thcs.toanmath.com/2026/12/de-hoc-ky-1-toan-8-nam-2026-2027-truong-thuc-nghiem-khgd-ha-noi.html
- Bộ đề ôn tập cuối kì 1 Toán 8 theo CV 7991: https://thcs.toanmath.com/2026/11/bo-de-on-tap-cuoi-ki-1-toan-8-nam-2026-2027-theo-cau-truc-cong-van-7991.html
