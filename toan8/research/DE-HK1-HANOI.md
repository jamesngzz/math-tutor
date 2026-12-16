# Đề cuối HK1 Toán 8 ở Hà Nội: đếm dạng bài và dự đoán đề 2026–2027 · 16/12/2026

Dữ liệu máy đọc nằm ở `de.json`, cùng thư mục: **38 đề, 588 câu/ý**. Mỗi câu có nguyên văn, dạng, mã nhóm, điểm, mô tả hình.
Nguồn: thcs.toanmath.com (PDF đề gốc của trường/phòng, nhiều bản kèm hướng dẫn chấm của trường).

## 0. Độ tin cậy của bằng chứng

- **Lớp 8 Hà Nội không có đề chung của Sở.** Công văn 6950/SGDĐT-GDTrH-GDTH (04/12/2026) chỉ áp dụng cho lớp 5, 9, 12 (đã đọc ở bước nghiên cứu lớp 6, xem `toan6/research/DE-HK1-HANOI.md`). Lớp 8 do trường tự ra đề; năm 2024–2025 một số **phòng GD&ĐT huyện** còn ra đề chung (Chương Mỹ, Thạch Thất, Thanh Trì). Từ 01/7/2025 bỏ cấp huyện nên năm 2025–2026 chỉ còn đề trường và **Cụm chuyên môn số 14** (đề cụm, ghi rõ "Toán 8 – Cánh diều").
- **Cách đọc đề.** WebFetch không đọc được `/thcs-pdf/` (robots.txt chặn), curl bị chặn mạng. Đề được đọc bằng **trình xem PDF của chính trang toanmath mở trong trình duyệt tích hợp của ứng dụng Claude trên máy người dùng**: lấy lớp chữ của PDF (cả hướng dẫn chấm) rồi đối chiếu công thức bằng ảnh chụp trang (MathType bị vỡ khi lấy chữ).
  - `nguon_doc = "pdf-xem-anh"`: PDF có chữ, công thức đã đối chiếu ảnh (12 đề).
  - `"anh-de-goc"`: PDF là ảnh scan, chép từ ảnh (11 đề).
  - `"pdf-chu"`: chép từ lớp chữ, công thức suy từ lớp chữ + hướng dẫn chấm, không chụp ảnh (3 đề) — cần soát lại mũ/phân số nếu dùng làm câu chẩn đoán.
  - `"mo-ta-trang"`: **chỉ có mô tả dạng** trên trang bài viết toanmath, không phải nguyên văn (10 đề giữa kì). Các câu này có `muc_nguyen_van = "mo-ta"`, độ tin cậy **thấp**.
  - **Không có đề "dung-lai"** (không dựng lại từ lời giải).
- **Đã đọc:**

  | Loại đề | Năm học | Số đề | Ghi chú |
  |---|---|---|---|
  | Cuối HK1 | 2025–2026 | **19** | 18 trường + Cụm CM 14 |
  | Cuối HK1 | 2024–2025 | **6** | 3 đề chung huyện (Chương Mỹ, Thạch Thất, Thanh Trì) + Giảng Võ 2, Phan Chu Trinh, Nguyễn Công Trứ |
  | **Cuối HK1** | **2026–2027** | **1** | **Thực Nghiệm KHGD** — đề HK1 năm nay duy nhất đã lên mạng (đăng 16/12/2026, trường thi sớm) |
  | Giữa HK1 | 2026–2027 | 12 | 1 đọc nguyên văn (Giảng Võ 2), 11 chỉ có mô tả dạng |

  - Độ tin cậy đề cuối kì: **cao 19/26** (PDF chữ/ảnh rõ, phần lớn có HDC), **trung bình 7/26** (ảnh scan không HDC: NBK, Phúc Đồng, Ngọc Lâm, Đông Mỹ, Thăng Long, Nguyễn Trường Tộ, Chu Văn An Tây Hồ).
  - **Có hướng dẫn chấm thật của trường/phòng: 14/26 đề cuối kì** + Giảng Võ 2 giữa kì. Đề Thực Nghiệm 2026 chỉ kèm "lời giải tham khảo do AI & toanmath" → không dùng làm biểu điểm.
  - Lỗi HDC đã ghi trong `ghi_chu`: Nguyễn Công Trứ 24 (Câu 3b lấy nhầm số); Thanh Trì 24 (điểm Bài 1/Bài 4 trong HDC lệch đề).
- **Chưa đọc (còn trên toanmath, có thể bổ sung):** HK1 2024–2025: Ban Mai, Ngọc Lâm, Phan Đình Giót, Phúc Đồng, Phúc Diễn, Lômônôxốp, Amsterdam. Giữa kì 2026–2027: Lê Lợi, Đông Ngạc A, Văn Yên, Thực Nghiệm (PDF chưa mở).
- **Thiên lệch mẫu:** 7/19 đề 2025–2026 là Long Biên cũ (Việt Hưng, Phúc Lợi, Bồ Đề); 6 đề Ba Đình/Hoàn Kiếm cũ. Ít đề ngoại thành.
- **Đề HK1 2026–2027 chưa thi ở đa số trường** (năm trước thi 19/12–30/12). **Đối chiếu lại sau khoảng 05/01/2027**: mở lại `thcs.toanmath.com/de-thi-hk1-toan-8` các trang 1–2.

## 1. Phát hiện quan trọng nhất: Hà Nội có HAI kiểu đề HK1 lớp 8 (theo bộ sách)

Đếm trên 26 đề cuối kì, chia theo nội dung đại số:

| Kiểu | Số đề | Nội dung HK1 | Trường |
|---|---|---|---|
| **A — thứ tự KNTT** | **13** | Đa thức → HĐT → Phân tích nhân tử → Tứ giác → Định lí Thalès, đường trung bình, phân giác → Dữ liệu & biểu đồ. **Không có phân thức** | Hát Môn, Tân Triều, Thăng Long, Đông Mỹ, Phan Chu Trinh (×2), Nguyễn Trường Tộ, Lương Thế Vinh, Amsterdam, Thanh Trì 24, Giảng Võ 2 24, Nguyễn Công Trứ 24, **Thực Nghiệm 2026** |
| **B — thứ tự Cánh Diều/CTST** | **12** | Đa thức, HĐT, phân tích (ít) → **Phân thức đại số (nặng)** → Hàm số bậc nhất, mặt phẳng tọa độ → **Hình chóp** → Pythagore → Tứ giác. **Không có Thalès, gần như không có thống kê** | Cụm 14 (ghi Cánh Diều), Giang Biên (ma trận Cánh Diều), Thạch Thất 24, Lý Sơn, Ngô Gia Tự, NBK, Phúc Đồng, Việt Hưng, Ngọc Lâm, Đức Giang, Ngô Sĩ Liên, Chu Văn An (Tây Hồ) |
| A + B trong một đề | 1 | Chương Mỹ 24: Câu 4A "Dành cho HS học sách KNTT" (thống kê + Thalès), Câu 4B "Dành cho HS học sách Cánh Diều" (phân thức + hình chóp) | Phòng GD&ĐT Chương Mỹ |

**Phân thức trong đề HK1:** có ở **13/26 đề** (2024–2025: 2/6 — Thạch Thất, Chương Mỹ 4B; 2025–2026: **11/19**; 2026–2027: 0/1).
- Khi có thì **rất nặng**: Giang Biên 5,25 điểm (ma trận), Ngô Sĩ Liên 5,25, Ngô Gia Tự 5,0 (cả 6 câu TN đại số là phân thức), Việt Hưng 3,5.
- Hàm số bậc nhất: 7/26 (cùng nhóm B). Hình chóp: 11/26 (10 nhóm B + Chương Mỹ 4B). Thalès/phân giác: 13/26 (nhóm A + Chương Mỹ 4A).
- **Hệ quả cho web:** phải hỏi em học sách nào trước khi giao bài, hoặc dựng 2 nhánh. Agent kiến thức (`KIEN-THUC-HK1.md`) cần kiểm phạm vi phân thức/hàm số/hình chóp ở Cánh Diều/CTST tập 1.
- Giữa HK1 2026–2027 (12 đề): **tất cả** chỉ có đa thức, HĐT, tứ giác (đúng cả hai bộ sách vì phần đầu giống nhau) → chưa phân biệt được kiểu A/B năm nay.

## 2. Hình thức đề (26 đề cuối kì)

| Hình thức | Số đề | Đề |
|---|---|---|
| **2 TN / 8 TL** | **14** | 8 câu × 0,25 là chuẩn; Cụm 14 và Ngọc Lâm dùng 4 NLC + Đ/S + trả lời ngắn |
| **100% tự luận** | **10** | Lý Sơn, Việt Hưng, Phúc Đồng, Tân Triều, Thăng Long, Phan Chu Trinh 25, Chu Văn An, Amsterdam, Thanh Trì 24, Thực Nghiệm 26 |
| 3 TN / 7 TL | 1 | Thạch Thất 24 (12 câu) |
| 5 TN / 5 TL | 1 | Hát Môn (12 NLC + 1 Đ/S chùm + 4 ý trả lời ngắn) |
| Có Đúng/Sai hoặc trả lời ngắn | 3 | Cụm 14, Hát Môn, Ngọc Lâm (đều 2025–2026; 0 đề 2024–2025) |

- Giữa kì 2026–2027: 2/8 ở 4 đề, 3/7 ở 2 đề (Hoài Đức 12 câu, Trịnh Thế Xương có Đ/S), 100% TL ở 6 đề; Thư Lâm có 2 câu Đ/S.
- Thời gian luôn 90 phút, thang 10. Bài cuối **0,5 điểm** ở 25/26 đề.

## 3. Bảng đếm dạng theo vị trí câu (26 đề cuối kì)

Mã nhóm: xem mục 6. Số = số đề có nhóm đó ở vị trí đó (một vị trí có thể có 2 nhóm).

### 3.1 Kiểu A (KNTT) — 13 đề

| Vị trí | Dạng gặp (số đề) | Hay gặp nhất |
|---|---|---|
| **TN** (7 đề có TN) | HĐT D3 (7), Thalès/đường trung bình H3 (7), phân tích D4 (6), tứ giác H1 (5), phân giác H4 (5), dữ liệu S1 (4), tìm x D5 (3), phép tính đa thức D2 (3) | HĐT + Thalès |
| **TL1** | rút gọn bằng HĐT D3 (7), phân tích D4 (4), giá trị đa thức D1 (3), phép tính D2 (3) | **Rút gọn/tính giá trị biểu thức có HĐT** |
| **TL2** | phân tích nhân tử D4 (8), tìm x D5 (8) | **Phân tích nhân tử + tìm x** (thường gộp 1 bài 2 phần) |
| **TL3** | thống kê S2/S1 (8), Thalès thực tế H3 (4) | **Bài thống kê (lập bảng/vẽ biểu đồ/tính %)** hoặc **đo khoảng cách bằng Thalès** |
| **TL4** | chứng minh tứ giác H2 (11), Thalès thực tế H3 (5), phân giác H4 (4) | **Hình tổng hợp: tam giác vuông → hình chữ nhật/bình hành/thoi**, thường kèm 1 ý Thalès/phân giác thực tế |
| **TL5** (0,5đ) | nâng cao đại số K1 (10), cực trị thực tế K2 (1+1 ở TL6) | **Tổng bình phương bằng 0 / GTNN / giá trị có điều kiện** |

### 3.2 Kiểu B (Cánh Diều/CTST) — 12 đề

| Vị trí | Dạng gặp (số đề) | Hay gặp nhất |
|---|---|---|
| **TN** (8 đề có TN) | tứ giác H1 (8), phân thức P1 (7: ĐKXĐ, rút gọn, nghịch đảo, đối, mẫu chung), hàm số/tọa độ F1 (6), HĐT D3 (5), hình chóp H5 (5), Pythagore H6 (4) | **ĐKXĐ phân thức + dấu hiệu tứ giác** |
| **TL1** | phân tích nhân tử D4 (5), tìm x D5 (5), phép tính phân thức P1 (5) | Phân tích nhân tử / tìm x / tính phân thức |
| **TL2** | **biểu thức phân thức A, B (8)**: tính giá trị → rút gọn/chứng minh B = … → tìm x nguyên để A.B nguyên | **"Cho A, B…" 3 ý** (rất ổn định) |
| **TL3** | viết phân thức thực tế (năng suất, chuyển động, mua hàng) P1 (8), hình chóp H5 (3), hàm số thực tế F1 (3) | **Viết phân thức biểu thị thời gian/năng suất** |
| **TL4** | chứng minh tứ giác H2 (8), hình chóp thực tế H5 (6), Pythagore H6 (3) | **Hình chóp (thể tích/diện tích xung quanh, thực tế) + hình tổng hợp tứ giác** |
| **TL5/TL6** (0,5đ) | cực trị thực tế K2 (6), nâng cao đại số K1 (5) | **Cực trị thực tế "tăng giá – bớt khách", rào ba mặt** |

### 3.3 Gộp cả 26 đề

| Vị trí | Dạng số 1 | Dạng số 2 | Dạng số 3 |
|---|---|---|---|
| TN (16 đề) | Tứ giác: tính chất, dấu hiệu, tổng góc (14 đề) | HĐT (13) | Phân thức (7), Thalès (7), phân tích (7) |
| TL1 | Phân tích nhân tử (10) | Rút gọn HĐT (8) | Tìm x (6), phân thức (5) |
| TL2 | Tìm x (12) | Phân tích (8), Biểu thức phân thức (8) | |
| TL3 | Phân thức thực tế (8) | Thống kê (8) | Thalès thực tế (4), hình chóp (3), hàm số (3) |
| TL4 | Chứng minh tứ giác (19) | Hình chóp (7), Thalès (6) | Phân giác (4), Pythagore (3) |
| Bài cuối (0,5đ) | Nâng cao đại số K1 (17) | Cực trị thực tế K2 (8) | |

**Bài cuối 0,5 điểm (26 đề):**
- Tổng bình phương bằng 0 / điều kiện đối xứng (a² + b² + c² = ab + bc + ca; x + y + z = 9 và x² + y² + z² = 27; a³ + b³ + c³ = 3abc): **7 đề** — dạng lặp nhiều nhất.
- GTNN/GTLN đa thức hoặc phân thức: 5.
- Tính giá trị biểu thức với điều kiện a + b = 1, 2x + y = 1, x + y = 1: 4.
- **Cực trị thực tế** (doanh thu tăng giá/giảm giá vé, rào ba mặt, diện tích nền nhà, trang giấy, hình thoi chu vi không đổi): **8 đề, đều 2025–2026** — xu hướng mới.
- Khác: số nguyên tố n⁴ − 16n² + 100 (Giảng Võ 2), phương trình bậc ba thực tế (Thanh Trì).

## 4. Cấu trúc đề cuối HK1 2026–2027 dự đoán (trường tự ra, 90 phút, 10 điểm)

| Phần | Dự đoán | Độ tin cậy |
|---|---|---|
| Tỉ lệ | **2 TN (8 câu × 0,25) / 8 TL** ở khoảng một nửa trường; **100% tự luận** ở khoảng 40% (nhiều trường Ba Đình, Long Biên); vài trường 3/7 | Cao cho "2/8 hoặc 0/10" (24/26 đề) |
| TN dạng mới | Đ/S và trả lời ngắn ở một số ít trường (3/19 năm 2025–2026; giữa kì năm nay 2/12) | Trung bình |
| **Kiểu A (KNTT)** | TL1 rút gọn/tính giá trị có HĐT (1–2đ) → TL2 phân tích nhân tử + tìm x (2–2,5đ) → TL3 thống kê (lập bảng/vẽ biểu đồ/tính %) hoặc Thalès đo khoảng cách (1–1,5đ) → TL4 hình: 1 ý Thalès/phân giác thực tế + tam giác vuông chứng minh HCN → HBH/thoi → ý khó (3–4đ) → TL5 0,5đ tổng bình phương/GTNN | **Cao** (13 đề + đề Thực Nghiệm 2026 khớp đúng khuôn này) |
| **Kiểu B (Cánh Diều/CTST)** | TL1 phân tích/tìm x (1,5–3đ) → TL2 "Cho A, B phân thức": giá trị, rút gọn, x nguyên (2–2,5đ) → TL3 viết phân thức thực tế hoặc hàm số y = ax + b thực tế (1–1,5đ) → TL4 hình chóp thực tế (0,5–1đ) + hình tứ giác (2,5–3đ) → TL5 cực trị thực tế 0,5đ | **Cao** cho TL2 phân thức (8/12) và hình chóp (10/12); trung bình cho bài cuối |
| Hình tổng hợp | Gần như luôn bắt đầu "Cho ΔABC vuông tại A, đường cao AH / trung tuyến AM; kẻ HM ⊥ AB, HN ⊥ AC" → a) hình chữ nhật, b) hình bình hành/thoi hoặc đối xứng qua trung điểm, c) thẳng hàng/trọng tâm/vuông góc/hệ thức | **Rất cao** (19/26 có H2 ở TL4; khuôn "tam giác vuông + kẻ vuông góc/hình chiếu" 15/26 đề) |
| Bài cuối | 0,5đ: tổng bình phương = 0 / GTNN / cực trị thực tế "tăng giá bớt khách" | Cao cho "có 0,5 nâng cao"; thấp cho nhóm cụ thể |

## 5. Các dòng biểu điểm cho điểm hoặc trừ điểm phần trình bày

Trích từ 15 hướng dẫn chấm thật (nguyên văn đầy đủ ở `de.json` → `bieu_diem_trinh_bay`).

**Tìm x**
- **Câu "Vậy" có điểm:** "Vậy A = – 1 tại x = 2 — 0,25" (Giang Biên); Phan Chu Trinh 24: "(Phân tích cho 0,25; giải 3 trường hợp cho 0,25, trả lời cho 0,25)".
- **Thiếu nghiệm bị trừ:** "x ∈ {−1; 2; −2} (thiếu 1 giá trị −0,25 đ)" (Giảng Võ 2 24).
- **Làm tắt bị trừ:** "Học sinh làm tắt −0,25" (Phan Chu Trinh 25, câu tìm x bậc ba).
- Phải lập luận thừa số vô nghiệm: "Tìm được x = 4 và chỉ ra x² + x + 15 > 0 ∀x" (Lương Thế Vinh).
- Chia trường hợp rõ: "Ta xét 2 trường hợp sau: Trường hợp 1 … Trường hợp 2 … Vậy x ∈ {0; 1}" (Thạch Thất).

**Phân tích nhân tử**
- "Nếu chỉ đặt x hoặc 5 ra ngoài x(10 + 5xy) hoặc 5(x + x²y) trừ 0,25" (Lương Thế Vinh) — **phân tích chưa triệt để bị trừ**.
- "(Mỗi bước phân tích cho 0,25)" (Phan Chu Trinh 24).

**Phân thức**
- Viết ĐKXĐ có điểm riêng: "a) ĐKXĐ: x − 2 ≠ 0; x + 2 ≠ 0; x² − 4 ≠ 0 — 0,25" (Ngô Gia Tự).
- **Ghi "(tmđk)" khi thay giá trị:** "Thay x = 2 (tmđk) vào biểu thức A" (Giang Biên, Ngô Sĩ Liên, Việt Hưng, Cụm 14, Thạch Thất).
- Đối chiếu điều kiện khi tìm x nguyên: "Mà x ≠ 0, x ≠ 1 và x là số nguyên lớn nhất => x = −2" (Ngô Sĩ Liên); bảng giá trị có cột "TM".
- Phân thức thực tế: câu dẫn + đơn vị — "Thời gian tổ làm xong việc theo kế hoạch 650/x (giờ) — 0,5đ" (Việt Hưng).

**Hình học**
- **Vẽ hình có điểm** (0,25) ở mọi HDC; Giảng Võ 2 (GK 2026): "Bài hình vẽ hình sai thì không cho điểm".
- **Lý do trong ngoặc cho từng góc vuông:** "BAC = 90° (ΔABC vuông tại A); ADH = 90° (HD vuông góc AB tại D)…" (Giang Biên, Thanh Trì, Ngô Gia Tự "(gt)").
- **Nêu tên định lí:** "(ĐL Pytago)" (Đức Giang), "theo định lí Pythagore" (Thạch Thất), "Sử dụng định lí Thalès trong tam giác ABC suy ra …" (Giảng Võ 2), "Vì AD // BE (gt) nên áp dụng định lý Talet" (Thanh Trì).
- Bài thực tế phải kết luận: "Vậy chiều cao của tòa nhà là 48m" (Phan Chu Trinh 25), "Vậy cây cao khoảng 4,3 mét — 0,25" (Phan Chu Trinh 24), "Tính được AB = 90 (m) và kết luận" (Nguyễn Công Trứ).
- Hình chóp/thống kê: câu dẫn + đơn vị mỗi dòng 0,25 ("Thể tích của khối bê tông là … (m³)", "Số lít nước … là …").

**Bài toán lời văn / cực trị**
- **Gọi ẩn có đơn vị + điều kiện:** "Gọi x là số lần tăng giá (0 < x < 100, x ∈ N*)" (Ngô Sĩ Liên); "Gọi độ dài cạnh khối gỗ hình lập phương là x (dm) — 0,25" (Thanh Trì).
- Chỉ dấu bằng: "Dấu "=" xảy ra khi x = 1. Vậy GTLN của A là 3/2 tại x = 1" (Đức Giang).

**Dòng chung:** "Học sinh làm cách khác đúng vẫn cho điểm tối đa" (mọi HDC); "Điểm toàn bài để lẻ đến 0,25" (Giảng Võ 2); "làm tròn đến 0,5" (Thạch Thất); "làm tròn đến chữ số thập phân thứ nhất" (Cụm 14). Đ/S chùm (Cụm 14): đúng 1 ý 0,1; 2 ý 0,2; 3 ý 0,3; 4 ý 0,5.

**Tóm lại, 5 lỗi trình bày bị trừ thật ở lớp 8:** (1) thiếu nghiệm/không xét đủ trường hợp; (2) phân tích chưa triệt để; (3) quên ĐKXĐ hoặc không ghi "(tmđk)"; (4) không ghi lý do/tên định lí trong chứng minh; (5) thiếu câu kết luận "Vậy …" kèm đơn vị.

## 6. Máy tính cầm tay (founder cho lớp 8 dùng máy tính)

- **Đề ghi rõ được dùng máy tính:** Phan Chu Trinh 25 ("Học sinh được sử dụng máy tính cầm tay"), Lương Thế Vinh 25 ("máy tính bỏ túi"), Thanh Trì 24 (ma trận), Giảng Võ 2 GK 2026. Không thấy đề nào ghi cấm. → Cho dùng máy là đúng thực tế Hà Nội.
- **Bấm máy ra ngay (nên chỉ đo "ra đúng kết quả"):**
  - Tính giá trị đa thức/biểu thức tại x cho trước, kể cả "tính nhanh" (88² + 24.88 + 12²; 9x² + 6x + 1 tại x = 333; B tại x = −1, y = 1/2) → CALC ra ngay; ý "tính nhanh" mất ý nghĩa nếu chỉ chấm kết quả.
  - Giá trị phân thức tại x (TL2a kiểu B), giá trị hàm số f(2), f(−1).
  - **Tìm x dạng đa thức bậc 2–3 = 0** (x³ − 11x² + 30x = 0; x² + 2x − 3 = 0; 3x³ − 12x = 0; x³ + x² − 4x − 4 = 0) → máy giải phương trình (fx-580VN X) ra nghiệm ngay; chỉ đo được kết quả, không đo được cách phân tích.
  - Thalès/đường trung bình/phân giác tính đoạn (TN và TL thực tế), Pythagore (BC = √(6² + 8²)), thể tích/diện tích xung quanh hình chóp, tỉ lệ % làm tròn (thống kê), tiền khuyến mãi.
- **Máy không làm hộ (giá trị đo cao):** phân tích nhân tử; rút gọn biểu thức/phân thức về dạng gọn (máy chỉ kiểm bằng CALC); viết phân thức/biểu thức thực tế theo x; chứng minh hình; tìm x nguyên để biểu thức nguyên (phải lập luận ước); bài 0,5 nâng cao.

## 7. Bảng mã nhóm (`nhom` trong de.json)

`nhom` là mã thô để đếm ở mục 3, **khác nghĩa với mã `manh.json` dù trùng chữ** (ví dụ `nhom` D3 = hằng đẳng thức, còn mảnh D3 = cộng trừ đa thức). Trường `manh_goi_y` trong de.json đã gán sang mã `manh.json` (kể cả `manh_mo_rong`: F1–F3 phân thức, Y1 Pythagore, C1 hình chóp) bằng luật tự động theo `nhom` + tên dạng → soát lại khi soạn câu. Hàm số bậc nhất chưa có mảnh (`manh_goi_y = null`).

| Mã | Nghĩa |
|---|---|
| D1 | Đơn thức, đa thức: nhận biết, bậc, đồng dạng, thu gọn, giá trị |
| D2 | Cộng, trừ, nhân, chia đa thức |
| D3 | Hằng đẳng thức: khai triển, rút gọn, tính nhanh, điền khuyết |
| D4 | Phân tích đa thức thành nhân tử |
| D5 | Tìm x (thu gọn; tích bằng 0) |
| D6 | Chứng minh không phụ thuộc biến / luôn dương / chia hết |
| D7 | Viết biểu thức đại số (đa thức) thực tế |
| P1 | Phân thức: ĐKXĐ, rút gọn, phép tính, giá trị, x nguyên, viết phân thức thực tế |
| F1 | Hàm số, mặt phẳng tọa độ, hàm số bậc nhất |
| H1 | Tứ giác: tổng góc, tính chất, dấu hiệu (thường ở TN) |
| H2 | Chứng minh tứ giác đặc biệt, thẳng hàng, vuông góc (bài hình tổng hợp) |
| H3 | Định lí Thalès, đường trung bình (kể cả đo đạc thực tế) |
| H4 | Tính chất đường phân giác |
| H5 | Hình chóp tam giác/tứ giác đều |
| H6 | Định lí Pythagore |
| S1 | Thu thập, phân loại dữ liệu |
| S2 | Bảng, biểu đồ: lập, vẽ, đọc, tính % |
| K1 | Nâng cao đại số 0,5đ |
| K2 | Cực trị thực tế (GTLN/GTNN trong bài lời văn) |

## 8. Danh sách nguồn

| Loại | Đề | Địa bàn | TN/TL | HDC | Cách đọc | Tin cậy |
|---|---|---|---|---|---|---|
| HK1 2026-27 | [Thực Nghiệm KHGD – Đề 2](https://thcs.toanmath.com/2026/12/de-hoc-ky-1-toan-8-nam-2026-2027-truong-thuc-nghiem-khgd-ha-noi.html) | không ghi | 0/10 | không (lời giải AI) | ảnh | cao |
| HK1 2025-26 | [Cụm chuyên môn số 14 (Cánh Diều)](https://thcs.toanmath.com/2025/12/de-hoc-ky-1-toan-8-nam-2025-2026-cum-chuyen-mon-so-14-ha-noi.html) | không rõ | 2/8 (NLC+Đ/S+TLN) | có | pdf+ảnh | cao |
| HK1 2025-26 | [Lương Thế Vinh](https://thcs.toanmath.com/2025/12/de-hoc-ky-1-toan-8-nam-2025-2026-truong-luong-the-vinh-ha-noi.html) | không ghi | 2/8 | có | ảnh | cao |
| HK1 2025-26 | [Chu Văn An](https://thcs.toanmath.com/2025/12/de-hoc-ky-1-toan-8-nam-2025-2026-truong-thcs-chu-van-an-ha-noi.html) | p. Tây Hồ | 0/10 | chưa đọc | ảnh | trung bình |
| HK1 2025-26 | [Giang Biên](https://thcs.toanmath.com/2026/01/de-cuoi-ki-1-toan-8-nam-2025-2026-truong-thcs-giang-bien-ha-noi.html) | p. Việt Hưng | 2/8 | có + ma trận | pdf+ảnh | cao |
| HK1 2025-26 | [Hát Môn](https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ki-1-toan-8-nam-2025-2026-truong-thcs-hat-mon-ha-noi.html) | xã Hát Môn | 5/5 | có + ma trận | pdf+ảnh | cao |
| HK1 2025-26 | [Lý Sơn](https://thcs.toanmath.com/2026/01/de-cuoi-ki-1-toan-8-nam-2025-2026-truong-thcs-ly-son-ha-noi.html) | p. Việt Hưng | 0/10 | không | pdf+ảnh | cao |
| HK1 2025-26 | [Nguyễn Bỉnh Khiêm](https://thcs.toanmath.com/2026/01/de-hoc-ky-1-toan-8-nam-2025-2026-truong-thcs-nguyen-binh-khiem-ha-noi.html) | p. Phúc Lợi | 2/8 | không | ảnh | trung bình |
| HK1 2025-26 | [Nguyễn Trường Tộ](https://thcs.toanmath.com/2025/12/de-hoc-ky-1-toan-8-nam-2025-2026-truong-thcs-nguyen-truong-to-ha-noi.html) | không ghi | 2/8 | không | ảnh | trung bình |
| HK1 2025-26 | [Ngô Gia Tự](https://thcs.toanmath.com/2026/01/de-cuoi-ki-1-toan-8-nam-2025-2026-truong-thcs-ngo-gia-tu-ha-noi.html) | p. Việt Hưng | 2/8 | có | pdf+ảnh | cao |
| HK1 2025-26 | [Ngô Sĩ Liên](https://thcs.toanmath.com/2025/12/de-cuoi-hoc-ki-1-toan-8-nam-2025-2026-truong-thcs-ngo-si-lien-ha-noi.html) | p. Cửa Nam | 2/8 | có | pdf+ảnh | cao |
| HK1 2025-26 | [Ngọc Lâm](https://thcs.toanmath.com/2026/01/de-hoc-ki-1-toan-8-nam-2025-2026-truong-thcs-ngoc-lam-ha-noi.html) | p. Bồ Đề | 2/8 (NLC+Đ/S+TLN) | không | ảnh | trung bình |
| HK1 2025-26 | [Phan Chu Trinh](https://thcs.toanmath.com/2025/12/de-hoc-ki-1-toan-8-nam-2025-2026-truong-thcs-phan-chu-trinh-ha-noi.html) | p. Giảng Võ | 0/10 | có | pdf+ảnh | cao |
| HK1 2025-26 | [Phúc Đồng](https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ki-1-toan-8-nam-2025-2026-truong-thcs-phuc-dong-ha-noi.html) | p. Phúc Lợi | 0/10 | không | ảnh | trung bình |
| HK1 2025-26 | [Thăng Long](https://thcs.toanmath.com/2025/12/de-cuoi-hoc-ki-1-toan-8-nam-2025-2026-truong-thcs-thang-long-ha-noi.html) | p. Giảng Võ | 0/10 | không | ảnh | trung bình |
| HK1 2025-26 | [Tân Triều](https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ky-1-toan-8-nam-2025-2026-truong-thcs-tan-trieu-ha-noi.html) | Thanh Trì cũ | 0/10 | không | pdf chữ | cao |
| HK1 2025-26 | [Việt Hưng](https://thcs.toanmath.com/2026/01/de-cuoi-ki-1-toan-8-nam-2025-2026-truong-thcs-viet-hung-ha-noi.html) | p. Việt Hưng | 0/10 | có | pdf+ảnh | cao |
| HK1 2025-26 | [Đông Mỹ](https://thcs.toanmath.com/2025/12/de-hoc-ki-1-toan-8-nam-2025-2026-truong-thcs-dong-my-ha-noi.html) | xã Nam Phù | 2/8 | không | ảnh | trung bình |
| HK1 2025-26 | [Đức Giang](https://thcs.toanmath.com/2026/01/de-hoc-ki-1-toan-8-nam-2025-2026-truong-thcs-duc-giang-ha-noi.html) | Long Biên cũ | 2/8 | có | pdf+ảnh | cao |
| HK1 2025-26 | [Amsterdam](https://thcs.toanmath.com/2025/12/de-hoc-ky-1-toan-8-nam-2025-2026-truong-thpt-chuyen-ha-noi-amsterdam.html) | không ghi | 0/10 | không | ảnh | cao |
| HK1 2024-25 | [Phòng GD&ĐT Chương Mỹ](https://thcs.toanmath.com/2024/12/de-cuoi-ki-1-toan-8-nam-2024-2025-phong-gddt-chuong-my-ha-noi.html) | Chương Mỹ | 2/8 | không | pdf+ảnh | cao |
| HK1 2024-25 | [Phòng GD&ĐT Thạch Thất](https://thcs.toanmath.com/2024/12/de-hoc-ki-1-toan-8-nam-2024-2025-phong-gddt-thach-that-ha-noi.html) | Thạch Thất | 3/7 | có | pdf+ảnh | cao |
| HK1 2024-25 | [Phòng GD&ĐT Thanh Trì](https://thcs.toanmath.com/2024/12/de-cuoi-hoc-ki-1-toan-8-nam-2024-2025-phong-gddt-thanh-tri-ha-noi.html) | Thanh Trì | 0/10 | có + ma trận | pdf chữ | cao |
| HK1 2024-25 | [Giảng Võ 2](https://thcs.toanmath.com/2024/12/de-hoc-ky-1-toan-8-nam-2024-2025-truong-thcs-giang-vo-2-ha-noi.html) | Ba Đình | 2/8 | có + ma trận | pdf+ảnh | cao |
| HK1 2024-25 | [Phan Chu Trinh](https://thcs.toanmath.com/2024/12/de-hoc-ki-1-toan-8-nam-2024-2025-truong-thcs-phan-chu-trinh-ha-noi.html) | Ba Đình | 2/8 | có | ảnh | cao |
| HK1 2024-25 | [Nguyễn Công Trứ](https://thcs.toanmath.com/2024/12/de-cuoi-ki-1-toan-8-nam-2024-2025-truong-thcs-nguyen-cong-tru-ha-noi.html) | Ba Đình | 2/8 | có | pdf chữ | cao |
| GK1 2026-27 | [Giảng Võ 2](https://thcs.toanmath.com/2026/10/de-giua-hoc-ky-1-toan-8-nam-2026-2027-truong-thcs-giang-vo-2-ha-noi.html) | p. Giảng Võ | 0/10 | có | pdf+ảnh | cao |
| GK1 2026-27 | [Trịnh Thế Xương](https://thcs.toanmath.com/2026/11/de-giua-ki-1-toan-8-nam-2026-2027-truong-thcs-trinh-the-xuong-ha-noi.html), [Thư Lâm](https://thcs.toanmath.com/2026/11/de-giua-ki-1-toan-8-nam-2026-2027-truong-ththcs-thu-lam-ha-noi.html), [Chu Văn An Thanh Liệt](https://thcs.toanmath.com/2026/11/de-giua-ky-1-toan-8-nam-2026-2027-truong-thcs-chu-van-an-ha-noi.html), [Tây Hồ](https://thcs.toanmath.com/2026/11/de-giua-hoc-ki-1-toan-8-nam-2026-2027-truong-th-thcs-tay-ho-ha-noi.html), [Thiên Lộc](https://thcs.toanmath.com/2026/11/de-giua-hoc-ki-1-toan-8-nam-2026-2027-truong-thcs-thien-loc-ha-noi.html), [Phú Diễn](https://thcs.toanmath.com/2026/11/de-giua-hoc-ki-1-toan-8-nam-2026-2027-truong-thcs-phu-dien-ha-noi.html), [Tiên Dương](https://thcs.toanmath.com/2026/11/de-giua-ky-1-toan-8-nam-2026-2027-truong-ththcs-tien-duong-ha-noi.html), [Lương Thế Vinh](https://thcs.toanmath.com/2026/10/de-giua-hoc-ky-1-toan-8-nam-2026-2027-truong-luong-the-vinh-ha-noi.html), [Marie Curie](https://thcs.toanmath.com/2026/10/de-giua-hoc-ky-1-toan-8-nam-2026-2027-truong-marie-curie-ha-noi.html), [Hoài Đức](https://thcs.toanmath.com/2026/11/de-giua-hoc-ki-1-toan-8-nam-2026-2027-truong-thcs-hoai-duc-ha-noi.html), [Lê Quý Đôn](https://thcs.toanmath.com/2026/11/de-giua-ki-1-toan-8-nam-2026-2027-truong-ththcs-le-quy-don-ha-noi.html) | nhiều | xem `de.json` | — | **chỉ mô tả trang** | thấp |
