# Nhóm kc_hinh · Phần 1 Toán 8, khối hình và dữ liệu

Soạn ngày 16/12/2026. Dữ liệu nằm trong `kc_hinh.json`, gồm **34 câu cho 10 vị trí** của bảng `toan8/research/DANG.md` mục 9.
Mỗi câu đo một mảnh và mất khoảng 0,5–1,5 phút. Mỗi đáp án sai gắn với một lỗ hổng (mã `ma`) của đúng mảnh đó.
Câu hỏi viết như đề thi, không xưng hô. Ở mọi chỗ cần chữ, em chọn chứ không gõ.

## Vị trí và số câu

| Vị trí | Dạng đại diện | Số câu | Kiểu | Có câu gốc nguyên văn |
|---|---|---|---|---|
| KC:T2 (hình thang cân) | `T2.dau-hieu` | 3 | multi | 3 |
| KC:T4 (dấu hiệu hình bình hành) | `T4.dau-hieu` | 3 | multi, choice | 3 |
| KC:T5 (dấu hiệu hình chữ nhật) | `T5.dau-hieu` | 4 | multi | 3 (T5-04 chỉ có mô tả) |
| KC:T5-2 (trung tuyến ứng với cạnh huyền) | `T5.trung-tuyen` | 4 | ans, multi | 3 (T5b-02 chỉ có mô tả) |
| KC:T6 (hình thoi) | `T6.tinh-chat-dau-hieu` | 3 | multi | 3 |
| KC:T7 (hình vuông) | `T7.dau-hieu` | 3 | multi | 3 |
| KC:L1 (Thalès) | `L1.tinh-doan` | 3 | choice + ans | 3 |
| KC:L3 (đường trung bình) | `L3.tinh-do-dai` (+1 câu `L3.thuc-te`) | 4 | ans, multi, choice + ans | 4 |
| KC:L4 (phân giác) | `L4.tinh-doan` (+1 câu `L4.ti-so`) | 3 | choice + ans/two, ans | 3 |
| KC:S1 (dữ liệu) | `S1.phan-loai`, `S1.phuong-phap`, `S1.tinh-hop-li` | 4 | multi | 4 (S1-04 dùng câu có dạng phụ `S1.tinh-hop-li`) |

**Thứ tự hỏi lại** khi em sai câu đầu. Câu đầu là câu gọn nhất; câu cần suy một bước hoặc đọc hình nhiều để sau.
- T2: 01 → 02 → 03
- T4: 01 → 02 → 03
- T5: 01 → 03 → 02 → 04
- T5-2: b01 → b02 → b04 → b03
- T6: 01 → 03 → 02
- T7: 01 → 02 → 03
- L1: 01 → 02 → 03
- L3: 01 → 04 → 03 → 02
- L4: 01 → 03 → 02
- S1: 01 → 02 → 03 → 04 (mỗi câu một dạng con, xem bên dưới)

## Bảng câu

| Id | Vị trí | Dạng | Kiểu ý | Câu gốc | Độ tin cậy | Phút |
|---|---|---|---|---|---|---|
| KC8H-T2-01 | KC:T2 | `T2.dau-hieu` | multi | Chương Mỹ 2024–2025 TN6 (cùng câu: Nguyễn Bỉnh Khiêm 2025–2026 TN7) | nguyên văn | 1 |
| KC8H-T2-02 | KC:T2 | `T2.dau-hieu` | multi | Phan Chu Trinh (Ba Đình) 2024–2025 TN5, Ngô Sĩ Liên 2025–2026 TN6 | nguyên văn | 1 |
| KC8H-T2-03 | KC:T2 | `T2.dau-hieu` | multi | Amsterdam 2025–2026 TL4b ("AHDC là hình gì, vì sao?") | nguyên văn | 1,5 |
| KC8H-T4-01 | KC:T4 | `T4.dau-hieu` | multi | Chương Mỹ 2024–2025 TN8 (DEGH) | nguyên văn | 1 |
| KC8H-T4-02 | KC:T4 | `T4.dau-hieu` | multi (5 hình) | Ngọc Lâm 2025–2026 TN5 ý A | nguyên văn | 1,5 |
| KC8H-T4-03 | KC:T4 | `T4.dau-hieu` | choice + choice | Thăng Long 2025–2026 TL5.2b (APCM) | nguyên văn | 1,5 |
| KC8H-T5-01 | KC:T5 | `T5.dau-hieu` | multi | Đức Giang 2025–2026 TN5 | nguyên văn | 1 |
| KC8H-T5-02 | KC:T5 | `T5.dau-hieu` | multi (4 hình) | Thạch Thất 2024–2025 TN11 | nguyên văn | 1 |
| KC8H-T5-03 | KC:T5 | `T5.dau-hieu` | multi | Ngọc Lâm 2025–2026 TN5 ý B | nguyên văn | 1 |
| KC8H-T5-04 | KC:T5 | `T5.dau-hieu` | multi | Chu Văn An (Thanh Liệt) GK 2026–2027 C8 | **chỉ mô tả** | 1,5 |
| KC8H-T5b-01 | KC:T5-2 | `T5.trung-tuyen` | ans | Đức Giang 2025–2026 TN4 | nguyên văn | 0,5 |
| KC8H-T5b-02 | KC:T5-2 | `T5.trung-tuyen` | ans + ans | Thiên Lộc GK 2026–2027 TL4 | **chỉ mô tả** | 1 |
| KC8H-T5b-03 | KC:T5-2 | `T5.trung-tuyen` | multi + ans | Giang Biên 2025–2026 TL5b (ΔAMC cân) | nguyên văn | 1,5 |
| KC8H-T5b-04 | KC:T5-2 | `T5.trung-tuyen` | multi (4 hình) | Nguyễn Bỉnh Khiêm 2025–2026 TL5b (MA = MB = MC) | nguyên văn | 1 |
| KC8H-T6-01 | KC:T6 | `T6.tinh-chat-dau-hieu` | multi | Nguyễn Trường Tộ 2025–2026 TN6 | nguyên văn | 1 |
| KC8H-T6-02 | KC:T6 | `T6.tinh-chat-dau-hieu` | multi | Giang Biên 2025–2026 TN8 | nguyên văn | 1,5 |
| KC8H-T6-03 | KC:T6 | `T6.tinh-chat-dau-hieu` | multi | Nguyễn Trường Tộ 2025–2026 TN7, Ngô Gia Tự TN8 | nguyên văn | 1 |
| KC8H-T7-01 | KC:T7 | `T7.dau-hieu` | multi | Đông Mỹ 2025–2026 TN6 | nguyên văn | 1 |
| KC8H-T7-02 | KC:T7 | `T7.dau-hieu` | multi | Phan Chu Trinh (Ba Đình) 2024–2025 TN5 ý A, C | nguyên văn | 1 |
| KC8H-T7-03 | KC:T7 | `T7.dau-hieu` | multi | Hát Môn 2025–2026 TL3b | nguyên văn | 1 |
| KC8H-L1-01 | KC:L1 | `L1.tinh-doan` | choice + ans | Giảng Võ 2 2024–2025 TN5 | nguyên văn | 1,5 |
| KC8H-L1-02 | KC:L1 | `L1.tinh-doan` | ans + ans | Nguyễn Trường Tộ 2025–2026 TN8 (AM = 2MB) | nguyên văn | 1 |
| KC8H-L1-03 | KC:L1 | `L1.tinh-doan` | choice + ans | Nguyễn Công Trứ 2024–2025 TN8 (tính cả cạnh AB) | nguyên văn | 1,5 |
| KC8H-L3-01 | KC:L3 | `L3.tinh-do-dai` | ans | Lương Thế Vinh 2025–2026 TN7 | nguyên văn | 0,5 |
| KC8H-L3-02 | KC:L3 | `L3.thuc-te` | ans | Giảng Võ 2 2024–2025 TL3 (kệ gỗ) | nguyên văn | 0,5 |
| KC8H-L3-03 | KC:L3 | `L3.tinh-do-dai` | multi | Phan Chu Trinh (Ba Đình) 2024–2025 TN7 | nguyên văn | 1 |
| KC8H-L3-04 | KC:L3 | `L3.tinh-do-dai` | choice + ans | Hát Môn 2025–2026 TL3a | nguyên văn | 1 |
| KC8H-L4-01 | KC:L4 | `L4.tinh-doan` | choice + ans | Hát Môn 2025–2026 TN12 | nguyên văn | 1,5 |
| KC8H-L4-02 | KC:L4 | `L4.tinh-doan` | choice + two | Thực Nghiệm 2026–2027 TL4.1 (lối đi công viên) | nguyên văn | 1,5 |
| KC8H-L4-03 | KC:L4 | `L4.ti-so` | ans (phân số) | Nguyễn Công Trứ 2024–2025 TN7 | nguyên văn | 0,5 |
| KC8H-S1-01 | KC:S1 | `S1.phan-loai` | multi + multi | Nguyễn Trường Tộ 2025–2026 TN5, Giảng Võ 2 TN8 | nguyên văn | 1,5 |
| KC8H-S1-02 | KC:S1 | `S1.phan-loai` | multi | Đông Mỹ 2025–2026 TN5, Tân Triều TL3b, Hát Môn TN14d | nguyên văn | 1 |
| KC8H-S1-03 | KC:S1 | `S1.phuong-phap` | multi | Giảng Võ 2 2024–2025 TN7, Đông Mỹ TN4 | nguyên văn | 1 |
| KC8H-S1-04 | KC:S1 | `S1.tinh-hop-li` | multi | Hát Môn 2025–2026 TN5 (dạng phụ) | nguyên văn | 1,5 |

URL và nguyên văn từng câu gốc nằm trong trường `nguon` của mỗi câu. Danh sách đề đã đọc nằm trong `nguon_da_doc`. Tất cả lấy qua `toan8/research/de.json` và dòng `khop` của `dang.json`.

## Vì sao làm như vậy

**Câu dấu hiệu (T2, T4, T5, T6, T7): chọn mọi điều kiện đủ.**
- Mỗi danh sách gồm các dấu hiệu KNTT, lấy theo danh sách dự thảo ở `KIEN-THUC-HK1.md` mục 4.3, cộng **bẫy cố định** của hình đó:
  - T2: hình thang có hai cạnh bên bằng nhau;
  - T4: một cặp cạnh đối song song, cặp kia bằng nhau;
  - T5: tứ giác có hai đường chéo bằng nhau;
  - T6: tứ giác có hai đường chéo vuông góc;
  - T7: hình thoi có hai đường chéo vuông góc.
- Thêm các bẫy phụ thật của đề: "hoặc" thay "và", một góc vuông, góc kề cạnh bên, cạnh đối thay cạnh kề, và **điều hình nào cũng có** (Â = Ĉ ở hình bình hành, AN = MP ở hình chữ nhật).
- Không báo trước có mấy lựa chọn đúng. Số lựa chọn đúng thay đổi giữa các câu: 3/6, 4/7, 2/4, 3/5.
- Ba dạng câu khác nhau thật, để câu hỏi lại không lặp câu đầu:
  - (1) Điều kiện viết bằng kí hiệu cho tứ giác ABCD (hoặc DEGH như đề gốc).
  - (2) Phát biểu bằng lời, trộn tính chất với dấu hiệu cùng nội dung. Dạng này đo lỗi **đảo chiều**: em biết "hình chữ nhật có hai đường chéo bằng nhau" nhưng lại tin "tứ giác có hai đường chéo bằng nhau là hình chữ nhật".
  - (3) Câu đặt trong bài hình thật (Amsterdam, Hát Môn, Thăng Long), hoặc các hình nhỏ có số đo. Ở T2-03 và T7-03, mọi điều kiện đều **đúng trên hình**, nên em không loại được bằng cách thấy điều nào sai; em phải biết điều nào là dấu hiệu.
- T5-04 và T6-02 cần suy thêm một bước, nên để làm câu hỏi lại cuối:
  - OA = OB suy ra AC = BD;
  - Â = B̂ suy ra góc vuông;
  - góc BAC = góc BCA suy ra BA = BC.

**Câu tính (T5-2, L1, L3, L4): được dùng máy tính cầm tay.**
- Máy chỉ làm phép nhân, chia. Số liệu được chọn để **mỗi lỗi ra một đáp số riêng**, khác đáp số đúng. Ví dụ ở T5b-01, cho cả ba cạnh 5, 12, 13: lấy bằng cạnh huyền ra 13, nhân đôi ra 26, lấy nửa cạnh góc vuông ra 2,5 hoặc 6.
- L1 và L4 tách **bước chọn tỉ lệ thức** (choice) khỏi **bước tính** (ans). Lí do: một số lỗi tỉ lệ cho ra đúng số của một đoạn khác. Ví dụ "AD/DB = AE/AC" cho DB đúng bằng AB, và "AD/AB = AE/EC" cho AB đúng bằng DB thật. Những lỗi này chỉ bắt được ở ý a. Đã ghi trong `kieu_hong`.
- L1-02 cho tỉ số dạng "AM = 2MB" như đề gốc, và ý a cho **gõ** tỉ số thay vì chọn (4 lựa chọn số thì đoán được theo độ dài).
- L4-02 hỏi đủ hai đoạn như đề gốc nên dùng `two` (hai ô có nhãn QS, SR), không lộ gì.
- L3-04 đổi tam giác vuông cân của đề gốc thành tam giác 8–10–12, để biết em ghép đường trung bình MN với cạnh nào.

**S1**: 4 câu cho 3 dạng con (rời rạc/liên tục; số/không phải số; trực tiếp/gián tiếp; tính hợp lí). Mỗi câu 6–7 dữ liệu lấy từ các đề thật, chọn nhiều.

## Đổi gì cho máy (tóm tắt; chi tiết ở `ban_giay` / `tren_may` / `da_doi` của từng câu)
- Trắc nghiệm 4 lựa chọn, Đ/S một ý, câu "chọn khẳng định sai": đổi thành chọn nhiều (không báo số đúng) hoặc gõ số.
- Tự luận chứng minh (Amsterdam TL4b, Thăng Long TL5.2b, Hát Môn TL3b, Giang Biên TL5b, Nguyễn Bỉnh Khiêm TL5b): chỉ đo **bước kiến thức** của lời chứng minh, gồm chọn dấu hiệu, chọn đường chéo, chọn tam giác cân. Phần trình bày để cho Phần 2 (bài dẫn D-017) và Phần 3.
- **Thứ tự phương án được xáo** bằng seed theo id (trong `build.py`), để đáp án đúng không nằm ở đầu hay cuối danh sách. Không xáo các danh sách "Hình 1…", "Bảng 1…" và cạnh AB/AC/BC.
- Script đã thử đoán theo hình thức với mọi ý chọn: lấy k phương án dài nhất, ngắn nhất, đầu, cuối. Không cách nào trúng đáp án.

## Hình
- Mọi hình vẽ bằng toạ độ, đúng tỉ lệ với dữ kiện (đã kiểm song song, trung điểm, chân phân giác, góc bằng assert trong script).
- Nhãn chỉ ghi dữ kiện đề cho. Song song không có kí hiệu trên hình nên luôn ghi bằng chữ trong đề hoặc ở tên hình.
- Vị trí chữ mô phỏng đúng thuật toán `figPts` của `toan9/web/src/diag.js` (tên điểm đặt về phía không có nét đi ra; nhãn đoạn lệch vuông góc 14 px). Script `/tmp/t8-hinh/lib.py` (`check_fig`) kiểm: hộp chữ không chạm nét nào, chữ không đè chữ, không đè điểm khác, không ra ngoài khung. **34 câu: 0 lỗi.**
- Mấy chỗ đã phải sửa vì chữ đè:
  - T2-03 bỏ đoạn EF: tên H kẹt trong góc nhọn giữa AM và EF. H vẫn được định nghĩa trong đề.
  - T5-04, T6-02 vẽ hình bình hành xoay, để tên O nằm giữa hai đường chéo.
  - T4-02 ẩn tên O vì đề không cần.
  - T5b-01, L3-02, L3-04, L4-01 chỉ ghi độ dài cạnh trong đề, không ghi trên hình: nhãn giữa cạnh trùng chỗ tên trung điểm hoặc đè cạnh dốc.
  - L1-01 xoay hình 10°.
  - T5b-03 lấy góc C = 42°: với góc nhỏ hơn 40°, nhãn góc đè cạnh.

## Kiểm tra đã làm
- `/tmp/t8-hinh/build.py` dựng file từ `pos_*.py`. Mỗi vị trí ghi file ngay sau khi xong. Script kiểm:
  - đáp án sai không trùng đáp án đúng và không trùng nhau;
  - mọi đáp án nằm trong phương án;
  - chữ hình (`check_fig`);
  - đoán theo hình thức.
- Mỗi câu có `kiem_tra` ghi cách tự giải lại: Fraction cho mọi tỉ lệ, toạ độ cho mọi hình, phản ví dụ toạ độ cho mỗi bẫy dấu hiệu.
- Đã kiểm riêng giá trị `chap_nhan` của mọi ý `ans`: đều bằng đáp án.
- `node -e 'JSON.parse(...)'` chạy được.
- Không có ý `alg` nên không chạy `gradeAlg`.

## Vấn đề mở cho founder
1. **Danh sách dấu hiệu cố định** dùng bản 17 mục (tách tính chất / dấu hiệu) ở KIEN-THUC mục 4.3. Nếu founder chốt bản 14 mục, chữ của các phương án vẫn dùng được, chỉ cần đối chiếu lại câu T4-03 ý b (danh sách 6 dấu hiệu hình bình hành).
2. **"Hình thoi có hai đường chéo bằng nhau là hình vuông"** chưa có trong tóm tắt KNTT nên **không** dùng làm phương án đúng hay sai ở T7. Nếu founder xác nhận là dấu hiệu KNTT thì có thể thêm.
3. **Dạng không có câu gốc**:
   - `S1.tinh-hop-li` (S1-04) chỉ dựa trên dạng phụ của Hát Môn TN5.
   - T5-04 và T5b-02 chỉ có mô tả dạng (đề giữa kì 2026–2027), không có nguyên văn.
   - `T7.dieu-kien-hinh-vuong` không soạn.
4. **Đáp án sai không hữu hạn** (L4-01: 10/3): nếu em gõ 3,33 thì máy cần so gần đúng mới ra mã DAO_CANH. Cần chốt quy ước so đáp án sai (gần đúng 2 chữ số?) trong `ans.js` lớp 8. Tương tự 16/3 ở L1-02.
5. **Gộp mã do trùng số vốn có của công thức**: L1-01 (10,5 = AB), L1-02 (12 = AC), L1-03 (4,5 = MB). Một đáp số sai ứng hai lỗi; ý a chọn tỉ lệ thức tách được. Founder xem có chấp nhận không.
6. **Câu bài hình thật** (T2-03 Amsterdam, T7-03 Hát Môn) cho sẵn "các điều đều đúng", nên câu khá dài (đọc ~30 giây). Nếu thấy nặng, có thể để làm câu hỏi lại cuối thay vì câu đầu (đã xếp như vậy).
7. T4-02 Hình 1 vẽ đúng là hình thang cân (dữ kiện cho phép), nên em nhìn hình có thể loại được bẫy mà không cần biết dấu hiệu. Nếu muốn đo chặt hơn thì vẽ thành hình bình hành. Khi đó chọn Hình 1 lại lẫn giữa "tin bẫy" và "nhìn hình", nên tạm giữ hình thang cân.
8. Thanh Trì 2024–2025 TL3a ("nộp bản photo giấy khen" là trực tiếp hay gián tiếp) hiểu được hai cách, nên không dùng.
