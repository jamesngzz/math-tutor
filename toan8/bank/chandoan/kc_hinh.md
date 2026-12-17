# Nhóm kc_hinh · Phần 1 Toán 8, khối hình và dữ liệu

`kc_hinh.json` hiện có **58 câu cho 13 vị trí**. Lịch sử soạn:
- **Vòng 1** (16/12): 34 câu, 10 vị trí.
- **Vòng 2** (16/12, sửa sau giải mù): đáp án khớp 46/46 ý; các sửa liệt kê ở mục "Vòng 2".
- **Vòng 3** (16/12 21h, dò gốc): thêm trường `muc` cho mọi câu, thêm 2 câu mức 1 đầu mỗi vị trí, thêm vị trí **KC:T3**.
- **Vòng 3b** (16/12, giải mù vòng 3): đáp án khớp 59/59 ý; các sửa thiết kế liệt kê ở mục "Vòng 3b".
- **Vòng 5** (17/12, founder duyệt: đơn giản hoá): số nhỏ, góc tròn chục, đáp số nguyên; T5-2 nói rõ liên hệ với hình chữ nhật (mục "Vòng 5").
- **Vòng 4** (16/12 22h, nền lớp 7): thêm KC:T1, KC:S23; xếp câu gõ số lên đầu; tầng nền lớp 7 cho khối hình nằm ở file riêng `nen_hinh.json` (xem `nen_hinh.md`).

Mỗi câu ghi lí do sửa ở trường `sua_vong` (dạng "2 (16/12 giải mù): …", "3 (16/12 dò gốc): …").

## Vị trí, mức, số câu

Theo `do_thi.json`, bài dò từ gốc lên. Ở mỗi mảnh, `adapt8.js` hỏi câu mức 1 đầu tiên; sai thì hỏi câu mức 1 thứ hai.

**Mức 1**: một thao tác của đúng mảnh đó, mức cơ bản, `phut` = 0,5. Câu không cần mảnh nào ngoài `can` của nó. Kiểu câu: chọn một trong 4, hoặc gõ một số.

**Mức 2**: câu chọn mọi điều kiện đủ, câu đặt trong bài hình thật, câu nhiều bước. Dùng để tự luyện hoặc hỏi thêm.

| Vị trí | Mảnh, `can` | Mức 1 (theo thứ tự hỏi) | Mức 2 |
|---|---|---|---|
| **KC:T1** (vòng 4) | T1, không cần mảnh nào (nền N_TG) | T1-01 (tìm x = góc A, đề gốc Nguyễn Bỉnh Khiêm), T1-02 (Â + B̂ = 120°, tính Ĉ + D̂) | T1-03 (Ĉ = D̂, hai bước) |
| **KC:T3** (mới) | T3, cần T1 (nền N_GOC) | T3-01 (Â → B̂, góc kề hay góc đối), T3-02 (OB từ hai đường chéo, bẫy đường chéo bằng nhau) | T3-03 (cạnh từ chu vi) |
| KC:T2 | T2, cần T1 (nền N_GOC) | T2-05 (góc hình thang cân, gõ số), T2-04 (hình thang có hai đường chéo bằng nhau là hình gì) | T2-01, T2-02, T2-03 |
| KC:T4 | T4, cần T3 | T4-04 (hai cặp cạnh song song là hình gì), T4-05 (đã có AB // CD, cần thêm điều kiện gì) | T4-01, T4-02, T4-03 |
| KC:T5 | T5, cần T4 | T5-05 (hình bình hành có đường chéo bằng nhau), T5-06 (định nghĩa hình chữ nhật) | T5-01, T5-02, T5-03, T5-04 |
| KC:T5-2 | T5 (vị trí đầu của mảnh T5 trong do_thi.json) | T5b-01 (hình chữ nhật ABDC: AM là nửa đường chéo BC = 10), T5b-02 (cạnh huyền từ trung tuyến, nét đứt hình chữ nhật) | T5b-03, T5b-04 |
| KC:T6 | T6, cần T4 | T6-04 (đường chéo là phân giác ⇒ AB = AD), T6-05 (chọn tứ giác là hình thoi) | T6-01, T6-02, T6-03 |
| KC:T7 | T7, cần T5 và T6 | T7-04 (hình chữ nhật có hai cạnh kề bằng nhau), T7-05 (hình thoi cần thêm gì) | T7-01, T7-02, T7-03 |
| KC:L1 | L1, không cần mảnh nào (nền N_TLT) | L1-05 (tỉ số hai đoạn khác đơn vị, gõ số), L1-04 (ΔSHK: SM/MH bằng tỉ số nào, không số) | L1-01, L1-02, L1-03 |
| KC:L3 | L3, cần L1 và T4 | L3-01 (đường trung bình → cạnh), L3-02 (kệ gỗ: cạnh → đường trung bình) | L3-03, L3-04 |
| KC:L4 | L4, cần L1 | L4-03 (tỉ số x/y trên hình), L4-04 (chọn tỉ lệ thức, không số) | L4-01, L4-02 |
| KC:S1 | S1, không cần mảnh nào | S1-05 (số liệu liên tục), S1-06 (phương pháp: quan sát) | S1-01, S1-02, S1-03, S1-04 |
| **KC:S23** (vòng 4) | S23, không cần mảnh nào | S23-01 (đọc nhiệt độ cao nhất trên biểu đồ đoạn thẳng), S23-02 (hiệu hai cột) | S23-03 (phần trăm từ bảng, hai bước) |

- Trong file, câu mức 1 đứng đầu mỗi vị trí. `build.py` sắp theo `(vị trí, muc)`.
- T5 có hai vị trí. `itemsFor` hỏi xen kẽ: T5-05 rồi T5b-01, rồi T5-06 rồi T5b-02.
- Kết quả mô phỏng `node --test toan8/web/test-adapt.mjs` (chạy trên cả ngân hàng lớp 8): **6/6 pass**.
  - Em vững hết: 28 câu, 23,8 phút.
  - Em hổng D1: 16 câu, 13 phút.

**Câu mức 1 chỉ đo đúng một mảnh.**
- T4-04 và T4-05 chỉ dùng định nghĩa và dấu hiệu hình bình hành.
- T5-05 dùng dấu hiệu hình chữ nhật, lấy "hình bình hành" làm sẵn (đúng với `can` T4).
- L1-04 và L4-04 chỉ chọn tỉ lệ thức, không có số.
- L1-05 gõ tỉ số hai đoạn: máy tính cầm tay chia được, nhưng không đổi đơn vị hộ.

## Vòng 2 · sửa sau giải mù
1. **T4-02**: năm hình vẽ **cùng một tứ giác lệch nhẹ**; đề ghi "Các hình vẽ không đúng tỉ lệ". Nhìn hình không phân biệt được, chỉ dữ kiện ghi trên hình quyết định. Hình 3 đổi góc thành 110°/70°.
2. **T2-03**:
   - Bỏ E, F, EF. H định nghĩa thẳng là trung điểm AM (trong đề gốc H = AM ∩ EF, cũng là trung điểm AM).
   - Đề ghi "Mỗi dòng dưới đây chỉ được dùng riêng các điều kiện ghi ở dòng đó".
   - Ba phương án đúng viết theo ba khuôn khác nhau: kí hiệu; "AHDC là hình thang … có hai đường chéo … bằng nhau"; "Hai góc kề đáy HD bằng nhau …, biết HD // AC".
3. **Lặp khuôn câu**:
   - T6-02 đổi hình (hình bình hành 5×3, góc 60°, chỉ vẽ đường chéo AC), khác hình T5-04.
   - T5-04, T6-02, T7-03 đổi sang **chọn MỘT** ("Cần thêm điều kiện nào …", 5 phương án).
   - S1-01: ý a và ý b dùng hai danh sách dữ liệu riêng.
4. **Câu lộ đáp án**:
   - T4-03 bỏ ý "gọi tên hai đường chéo".
   - T5b-03 bỏ ý "chọn tam giác cân"; còn gõ góc MAC.
   - T5b-02 bỏ ý "IE = ?" (bằng chính nhãn 4,5 trên hình).
5. **Hình**:
   - T7-03 vẽ hai đường chéo AN, MP (nét đứt).
   - T4-01 vẽ hai đường chéo DG, EH.
6. **Sửa nhẹ**:
   - L3-04 ý a có 4 phương án (thêm "Không song song với cạnh nào").
   - S1-04 rút phương án thành "Bảng 1…5", nội dung bảng đưa lên đề.
   - L4-03 nhận 3/4, 0,75, 6/8.

## Vòng 3 · dò gốc: vị trí mới KC:T3 (tính chất hình bình hành)
Gốc của T4, T5, T6. Câu đề thật của T3 chỉ có mô tả (Lê Quý Đôn GK TL4.1, Trịnh Thế Xương GK TN8) và một phát biểu nguyên văn (Ngô Sĩ Liên TN6 ý B).
- **T3-01** (mức 1): hình bình hành có Â = 65°, gõ B̂ = 115. Phát triển từ câu tính góc gần nhất (Hát Môn TN6, góc hình thang cân). Đáp án sai: 65 (nhầm góc kề với góc đối), 25 (lấy phụ), 295 (lấy 360° − Â).
- **T3-02** (mức 1): AC = 10, BD = 6, gõ OB = 3. Nguồn Ngô Sĩ Liên TN6 ý B. Đáp án sai: 5 (coi hai đường chéo bằng nhau), 6 (không chia đôi), 8.
- **T3-03** (mức 2): mặt kính hình bình hành, AB = 60, chu vi 200, gõ BC = 40. Nguồn Lê Quý Đôn GK, chỉ có mô tả. Đáp án sai: 70 (quên cạnh đối), 50 (chia 4), 140.

## Vòng 5 · founder 17/12: đơn giản hoá (ít bước, số nhỏ)

Founder nhận xét câu đang khó quá so với mục tiêu dò gốc, nên áp quy tắc sau.

**Mọi câu mức 1 và câu đầu mỗi vị trí:**
- đúng một thao tác;
- số nguyên nhỏ (độ dài ≤ 20; góc tròn chục);
- đề ngắn;
- sai không do tính nhẩm: mỗi đáp án sai vẫn ứng với một lỗ hổng kiến thức.

**Câu mức 2:** tối đa 2–3 bước.

| Câu | Trước | Sau |
|---|---|---|
| T3-01 | Â = 65° | Â = 70°, đáp số 110 |
| T3-03 (mức 2) | AB = 60, chu vi 200 | AB = 6 dm, chu vi 20 dm, BC = 4 |
| T2-05 | Â = 115° | Â = 110°; thêm hai đáp án sai có mã |
| **T5b-01** | Tam giác vuông 5–12–13, AM = 6,5 | Hình chữ nhật ABDC có hai đường chéo cắt nhau tại M, BC = 10, hỏi AM = 5. Lời giải nói rõ AM là nửa đường chéo, tức trung tuyến ứng với cạnh huyền của tam giác vuông ABC |
| T5b-02 | DI = 4,5 | DI = 6, EF = 12; nét đứt dựng hình chữ nhật DEGF |
| T5b-03 (mức 2) | Góc C = 42° | Góc C = 40°; nét đứt dựng hình chữ nhật ABDC |
| L1-05 | AB = 30 cm, CD = 1,2 m | AB = 20 cm, CD = 1 m, đáp số 1/5 |
| L1-01 (mức 2) | AD = 6, AE = 4 (DB = 4,5) | Trở về số đề gốc AD = 4, AE = 6, EC = 3, DB = 2 |
| L1-03 (mức 2) | AB = 7,5 | AM = 2, AN = 3, NC = 6, AB = 6 |
| L3-01 | DE = 4,5 | DE = 6, BC = 12 |
| L3-02 | 50, 44, 36 | 14, 12, 16, DE = 8 |
| L3-03 (mức 2) | EF = 3,5 | EF = 4, NP = 8 |
| L4-03 | AB = 6, AC = 4,5 | AB = 8, AC = 6 (vẫn 3/4); BC = 7 |
| L4-01 (mức 2) | DC = 7,5 | BD = 4, DC = 6 |
| L4-02 (mức 2) | 30, 50, 64 | 60, 100, 80, đáp số 30 và 50 |
| S23-03 (mức 2) | 37,5% | Bảng 10, 5, 3, 2, đáp số 50% |

**Hình** (kiểm lại theo cách web đặt chữ: 0 lỗi):
- T5b-01: hình chữ nhật vẽ xoay 30° để tên M ở giao hai đường chéo không đè nét.
- T5b-02, T5b-03: không vẽ nét đứt qua I, M (chữ sẽ đè).
- L1-01, L1-03: xoay 50°. L4-03: xoay −70°. L4-02: xoay −90°.

**Tầng nền** (`nen_hinh.json`) áp cùng quy tắc: xem `nen_hinh.md`.

**Phần 2:** TL3 tách thành TL3 (dữ liệu) và TL5 (Thalès thực tế); xem `bai.md`.

**Kiểm:**
- `node --test toan8/web/test-adapt.mjs`: 8/8 pass.
- `node toan8/web/sim-adapt.mjs 200`: em vững 21,9 phút; em rất mất gốc 16,7 phút.

## Vòng 4 · nền lớp 7, thêm T1 và S23, câu gõ số lên đầu

**KC:T1** (tổng các góc của tứ giác; nền N_TG):

| Câu | Mức | Hỏi gì | Đáp án sai |
|---|---|---|---|
| T1-01 | 1 | Hình của đề gốc Nguyễn Bỉnh Khiêm TN6 (B = 120°, C = 80°, D = 50°), gõ x = 110 | 250 (quên trừ), −70 (dùng tổng 180°), 70 (lấy bù) |
| T1-02 | 1 | Đề gốc Thạch Thất TN10: Â + B̂ = 120°, gõ Ĉ + D̂ = 240 | 60, 120, 480 |
| T1-03 | 2 | Phát triển từ Chương Mỹ TN5: Â = 130°, B̂ = 70°, Ĉ = D̂, gõ Ĉ = 80 (hai bước) | 160, −20, 40 |

T1-03 cố ý lấy Ĉ = D̂ = 80°, không phải 90°, để không nhìn hình ra đáp số.

**KC:S23** (đọc biểu đồ, xử lí số liệu một bước): biểu đồ để trong trường `bieu_do` của câu, như bài TL3.

| Câu | Mức | Nguồn | Hỏi gì | Đáp án sai |
|---|---|---|---|---|
| S23-01 | 1 | Hát Môn TN9, biểu đồ đoạn thẳng nhiệt độ | Gõ nhiệt độ cao nhất = 32 (đề gốc hỏi tên ngày) | 26, 31, 7 |
| S23-02 | 1 | Thăng Long TL4b, biểu đồ cột khách quốc tế | Năm 2023 hơn năm 2022 bao nhiêu = 9 | 16,2, 12,6, 2,6 |
| S23-03 | 2 | Câu hỏi Thực Nghiệm TL3c, bảng số liệu Tân Triều TL3 | Bóng đá chiếm bao nhiêu % = 37,5 | 30, 42,9, 0,375 |

Hai loại mới cần web vẽ:
- `bieu_do.loai = "doan-thang"` (biểu đồ đoạn thẳng);
- `bieu_do.loai = "cot"` (cột đơn, cùng trường với "cot-kep": `tieu_de`, `truc_ngang`, `day[{ten, so}]`, `don_vi`, `ghi_so_tren_cot`).

S23-03 dùng `bang` `{cot[], dong[][]}` như lớp 6.

**Câu gõ số lên đầu** (mỗi mảnh: câu mức 1 đầu tiên là câu một thao tác, dễ nhất):
- KC:T2 xếp T2-05 (gõ góc) trước T2-04.
- KC:L1 xếp L1-05 (gõ tỉ số) trước L1-04.
- T1, T3, T5-2, L3, L4, S23 vốn đã bắt đầu bằng câu gõ số.
- T4, T5, T6, T7, S1 là câu nhận biết tên hình, dấu hiệu, loại dữ liệu: không có câu gõ số đúng ý, nên giữ trắc nghiệm.

**Mảnh T5**: `do_thi.json` (vòng 5) đã đặt KC:T5-2 trước KC:T5, nên câu đầu của mảnh là T5b-01 (gõ số).

## Vòng 3b · sửa sau giải mù vòng 3
1. **T2-03**: năm phương án cùng một khuôn "HD // AC và …", chỉ khác điều kiện thứ hai. Có 3/5 phương án đúng, và độ dài không còn lộ đáp án.
2. **T4-02**: tên Hình 2, Hình 5 và đề ghi rõ "O là giao điểm của AC và BD". Chữ O không in trên hình: đã thử 1 600 cách vẽ, cách nào cũng làm chữ O đè nét.
3. **L3-04**: hình cố ý vẽ lệch, đề ghi "Hình vẽ không đúng tỉ lệ". Trên hình MN không song song AC, nên ý a không trả lời bằng mắt được.
4. **Câu gần trùng trong cùng vị trí**: hai câu mức 1 của một vị trí không trùng nhau, câu mức 2 không trùng câu mức 1.
   - T2-04 trở về đúng câu đề gốc ("Hình thang có hai đường chéo bằng nhau là…"), không còn gần trùng T2-01.
   - T4-05 đổi điều được hỏi: đã có AB // CD, cần thêm điều kiện gì. Bốn phương án cùng độ dài.
   - L1-04 đổi tam giác (SHK), hướng hình, và hỏi một tỉ số thay vì cả tỉ lệ thức.
5. **Độ dài phương án mức 1**:
   - T4-04: "Hình thang cân" đổi thành "Hình thang vuông".
   - T5-06: bẫy đổi thành "Tứ giác có góc vuông".
   - T6-04: đổi sang hỏi hệ quả AB = AD, bốn phương án cùng độ dài.
   - T7-05: bốn phương án viết cùng khuôn "… của nó …".
   - S1-06: bốn phương pháp viết thành cụm động từ dài gần bằng nhau.
   - Script đoán theo hình thức giờ không trúng câu nào.

## Bảng câu (thứ tự như trong file)

| Id | Vị trí | Mức | Dạng | Kiểu ý | Câu gốc | Độ tin cậy | Phút |
|---|---|---|---|---|---|---|---|
| KC8H-T1-01 | KC:T1 | 1 | `T1.tong-goc` | ans | Nguyễn Bỉnh Khiêm (phường Phúc Lợi) 2025–2026 TN6 | nguyên văn | 0,5 |
| KC8H-T1-02 | KC:T1 | 1 | `T1.tong-goc` | ans | Thạch Thất 2024–2025 TN10 | nguyên văn | 0,5 |
| KC8H-T1-03 | KC:T1 | 2 | `T1.tong-goc` | ans | huyện Chương Mỹ 2024–2025 TN5 | nguyên văn | 0,75 |
| KC8H-T3-01 | KC:T3 | 1 | `T3.tinh-chat` | ans | Hát Môn (xã Hát Môn) 2025–2026 TN6 | nguyên văn | 0,5 |
| KC8H-T3-02 | KC:T3 | 1 | `T3.tinh-chat` | ans | Ngô Sĩ Liên (phường Cửa Nam) 2025–2026 TN6 | nguyên văn | 0,5 |
| KC8H-T3-03 | KC:T3 | 2 | `T3.tinh-chat` | ans | (GK) TH&Lê Quý Đôn 2026–2027 TL4.1 | **chỉ mô tả** | 0,75 |
| KC8H-T2-05 | KC:T2 | 1 | `T2.goc-thang-can` | ans | Hát Môn (xã Hát Môn) 2025–2026 TN6 | nguyên văn | 0,5 |
| KC8H-T2-04 | KC:T2 | 1 | `T2.dau-hieu` | choice | huyện Chương Mỹ 2024–2025 TN6 | nguyên văn | 0,5 |
| KC8H-T2-01 | KC:T2 | 2 | `T2.dau-hieu` | multi | huyện Chương Mỹ 2024–2025 TN6 | nguyên văn | 1 |
| KC8H-T2-02 | KC:T2 | 2 | `T2.dau-hieu` | multi | Phan Chu Trinh (Ba Đình) 2024–2025 TN5 | nguyên văn | 1 |
| KC8H-T2-03 | KC:T2 | 2 | `T2.dau-hieu` | multi | THPT chuyên Hà Nội – Amsterdam 2025–2026 TL4b | nguyên văn | 1,5 |
| KC8H-T4-04 | KC:T4 | 1 | `T4.dau-hieu` | choice | Ngọc Lâm (phường Bồ Đề) 2025–2026 TN5 | nguyên văn | 0,5 |
| KC8H-T4-05 | KC:T4 | 1 | `T4.dau-hieu` | choice | huyện Chương Mỹ 2024–2025 TN8 | nguyên văn | 0,5 |
| KC8H-T4-01 | KC:T4 | 2 | `T4.dau-hieu` | multi | huyện Chương Mỹ 2024–2025 TN8 | nguyên văn | 1 |
| KC8H-T4-02 | KC:T4 | 2 | `T4.dau-hieu` | multi | Ngọc Lâm (phường Bồ Đề) 2025–2026 TN5 | nguyên văn | 1,5 |
| KC8H-T4-03 | KC:T4 | 2 | `T4.dau-hieu` | choice | Thăng Long (phường Giảng Võ) 2025–2026 TL5.2b | nguyên văn | 1 |
| KC8H-T5-05 | KC:T5 | 1 | `T5.dau-hieu` | choice | Đức Giang 2025–2026 TN5 | nguyên văn | 0,5 |
| KC8H-T5-06 | KC:T5 | 1 | `T5.dau-hieu` | choice | Thạch Thất 2024–2025 TN11 | nguyên văn | 0,5 |
| KC8H-T5-01 | KC:T5 | 2 | `T5.dau-hieu` | multi | Đức Giang 2025–2026 TN5 | nguyên văn | 1 |
| KC8H-T5-02 | KC:T5 | 2 | `T5.dau-hieu` | multi | Thạch Thất 2024–2025 TN11 | nguyên văn | 1 |
| KC8H-T5-03 | KC:T5 | 2 | `T5.dau-hieu` | multi | Ngọc Lâm (phường Bồ Đề) 2025–2026 TN5 | nguyên văn | 1 |
| KC8H-T5-04 | KC:T5 | 2 | `T5.dau-hieu` | choice | (GK) Chu Văn An (Thanh Liệt) 2026–2027 TN6-8 | **chỉ mô tả** | 1 |
| KC8H-T5b-01 | KC:T5-2 | 1 | `T5.trung-tuyen` | ans | Đức Giang 2025–2026 TN4 | nguyên văn | 0,5 |
| KC8H-T5b-02 | KC:T5-2 | 1 | `T5.trung-tuyen` | ans | (GK) Thiên Lộc 2026–2027 TL4 | **chỉ mô tả** | 0,5 |
| KC8H-T5b-03 | KC:T5-2 | 2 | `T5.trung-tuyen` | ans | Giang Biên (phường Việt Hưng) – Đề 01 2025–2026 TL5b | nguyên văn | 1 |
| KC8H-T5b-04 | KC:T5-2 | 2 | `T5.trung-tuyen` | multi | Nguyễn Bỉnh Khiêm (phường Phúc Lợi) 2025–2026 TL5b | nguyên văn | 1 |
| KC8H-T6-04 | KC:T6 | 1 | `T6.tinh-chat-dau-hieu` | choice | Giang Biên (phường Việt Hưng) – Đề 01 2025–2026 TN8 | nguyên văn | 0,5 |
| KC8H-T6-05 | KC:T6 | 1 | `T6.tinh-chat-dau-hieu` | choice | Nguyễn Trường Tộ 2025–2026 TN6 | nguyên văn | 0,5 |
| KC8H-T6-01 | KC:T6 | 2 | `T6.tinh-chat-dau-hieu` | multi | Nguyễn Trường Tộ 2025–2026 TN6 | nguyên văn | 1 |
| KC8H-T6-02 | KC:T6 | 2 | `T6.tinh-chat-dau-hieu` | choice | Giang Biên (phường Việt Hưng) – Đề 01 2025–2026 TN8 | nguyên văn | 1 |
| KC8H-T6-03 | KC:T6 | 2 | `T6.tinh-chat-dau-hieu` | multi | Nguyễn Trường Tộ 2025–2026 TN7 | nguyên văn | 1 |
| KC8H-T7-04 | KC:T7 | 1 | `T7.dau-hieu` | choice | Đông Mỹ (xã Nam Phù) 2025–2026 TN6 | nguyên văn | 0,5 |
| KC8H-T7-05 | KC:T7 | 1 | `T7.dau-hieu` | choice | Phan Chu Trinh (Ba Đình) 2024–2025 TN5 | nguyên văn | 0,5 |
| KC8H-T7-01 | KC:T7 | 2 | `T7.dau-hieu` | multi | Đông Mỹ (xã Nam Phù) 2025–2026 TN6 | nguyên văn | 1 |
| KC8H-T7-02 | KC:T7 | 2 | `T7.dau-hieu` | multi | Phan Chu Trinh (Ba Đình) 2024–2025 TN5 | nguyên văn | 1 |
| KC8H-T7-03 | KC:T7 | 2 | `T7.dau-hieu` | choice | Hát Môn (xã Hát Môn) 2025–2026 TL3b | nguyên văn | 1 |
| KC8H-L1-05 | KC:L1 | 1 | `L1.ti-so-doan` | ans | Hát Môn (xã Hát Môn) 2025–2026 TN4 | nguyên văn | 0,5 |
| KC8H-L1-04 | KC:L1 | 1 | `L1.tinh-doan` | choice | Đông Mỹ (xã Nam Phù) 2025–2026 TN8 | nguyên văn | 0,5 |
| KC8H-L1-01 | KC:L1 | 2 | `L1.tinh-doan` | choice + ans | Giảng Võ 2 (Ba Đình) 2024–2025 TN5 | nguyên văn | 1,5 |
| KC8H-L1-02 | KC:L1 | 2 | `L1.tinh-doan` | ans + ans | Nguyễn Trường Tộ 2025–2026 TN8 | nguyên văn | 1 |
| KC8H-L1-03 | KC:L1 | 2 | `L1.tinh-doan` | choice + ans | Nguyễn Công Trứ (Ba Đình) 2024–2025 TN8 | nguyên văn | 1,5 |
| KC8H-L3-01 | KC:L3 | 1 | `L3.tinh-do-dai` | ans | Lương Thế Vinh 2025–2026 TN7 | nguyên văn | 0,5 |
| KC8H-L3-02 | KC:L3 | 1 | `L3.thuc-te` | ans | Giảng Võ 2 (Ba Đình) 2024–2025 TL3 | nguyên văn | 0,5 |
| KC8H-L3-03 | KC:L3 | 2 | `L3.tinh-do-dai` | multi | Phan Chu Trinh (Ba Đình) 2024–2025 TN7 | nguyên văn | 1 |
| KC8H-L3-04 | KC:L3 | 2 | `L3.tinh-do-dai` | choice + ans | Hát Môn (xã Hát Môn) 2025–2026 TL3a | nguyên văn | 1 |
| KC8H-L4-03 | KC:L4 | 1 | `L4.ti-so` | ans | Nguyễn Công Trứ (Ba Đình) 2024–2025 TN7 | nguyên văn | 0,5 |
| KC8H-L4-04 | KC:L4 | 1 | `L4.ti-so` | choice | Lương Thế Vinh 2025–2026 TN6 | nguyên văn | 0,5 |
| KC8H-L4-01 | KC:L4 | 2 | `L4.tinh-doan` | choice + ans | Hát Môn (xã Hát Môn) 2025–2026 TN12 | nguyên văn | 1,5 |
| KC8H-L4-02 | KC:L4 | 2 | `L4.tinh-doan` | choice + two | Trường Thực Nghiệm KHGD – Đề số 2 (đề HK1 năm nay, thi sớm) 2026–2027 TL4.1 | nguyên văn | 1,5 |
| KC8H-S1-05 | KC:S1 | 1 | `S1.phan-loai` | choice | Giảng Võ 2 (Ba Đình) 2024–2025 TN8 | nguyên văn | 0,5 |
| KC8H-S1-06 | KC:S1 | 1 | `S1.phuong-phap` | choice | Đông Mỹ (xã Nam Phù) 2025–2026 TN4 | nguyên văn | 0,5 |
| KC8H-S1-01 | KC:S1 | 2 | `S1.phan-loai` | multi + multi | Nguyễn Trường Tộ 2025–2026 TN5 | nguyên văn | 1,5 |
| KC8H-S1-02 | KC:S1 | 2 | `S1.phan-loai` | multi | Đông Mỹ (xã Nam Phù) 2025–2026 TN5 | nguyên văn | 1 |
| KC8H-S1-03 | KC:S1 | 2 | `S1.phuong-phap` | multi | Giảng Võ 2 (Ba Đình) 2024–2025 TN7 | nguyên văn | 1 |
| KC8H-S1-04 | KC:S1 | 2 | `S1.tinh-hop-li` | multi | Hát Môn (xã Hát Môn) 2025–2026 TN5 | nguyên văn | 1,5 |
| KC8H-S23-01 | KC:S23 | 1 | `S3.doc-so-lieu` | ans | Hát Môn (xã Hát Môn) 2025–2026 TN9 | nguyên văn | 0,5 |
| KC8H-S23-02 | KC:S23 | 1 | `S3.doc-so-lieu` | ans | Thăng Long (phường Giảng Võ) 2025–2026 TL4b | nguyên văn | 0,5 |
| KC8H-S23-03 | KC:S23 | 2 | `S3.ti-le-phan-tram` | ans | Trường Thực Nghiệm KHGD – Đề số 2 (đề HK1 năm nay, thi sớm) 2026–2027 TL3c | nguyên văn | 0,75 |

URL và nguyên văn câu gốc nằm trong trường `nguon` của mỗi câu; danh sách đề đã đọc nằm trong `nguon_da_doc`. Tất cả lấy qua `toan8/research/de.json` và dòng `khop` của `dang.json`.

## Cách đo (giữ từ vòng 1)
- **Câu dấu hiệu mức 2** cho chọn mọi điều kiện đủ (không báo trước có mấy lựa chọn đúng), hoặc chọn một trong 5. Mỗi danh sách có bẫy cố định theo KIEN-THUC mục 4.3:
  - T2: hai cạnh bên bằng nhau;
  - T4: một cặp cạnh đối song song, cặp kia bằng nhau;
  - T5: tứ giác có hai đường chéo bằng nhau;
  - T6: tứ giác có hai đường chéo vuông góc;
  - T7: hình thoi có hai đường chéo vuông góc.
- Thêm bẫy "điều hình nào cũng có".
- **Câu tính** (T3, T5-2, L1, L3, L4): được dùng máy tính cầm tay. Số liệu được chọn để mỗi lỗi ra một đáp số riêng. L1 và L4 ở mức 2 tách bước chọn tỉ lệ thức khỏi bước tính.
- **Thứ tự phương án** được xáo bằng seed theo id. Không xáo danh sách "Hình 1…", "Bảng 1…".
- **Đoán theo hình thức**: script thử lấy phương án dài nhất, ngắn nhất, đầu, cuối. Sau vòng 3b, không câu nào trúng đáp án theo cách này.

## Hình
- Mọi hình vẽ bằng toạ độ và đúng tỉ lệ, trừ T4-02 và L3-04 (cố ý không đúng tỉ lệ, đề có ghi).
- Đã kiểm bằng assert: song song, trung điểm, chân phân giác, các góc bằng nhau.
- Nhãn chỉ ghi dữ kiện đề cho. Song song không có kí hiệu trên hình nên luôn ghi bằng chữ.
- `/tmp/t8-hinh/lib.py` (`check_fig`) mô phỏng đúng `figPts` của `toan9/web/src/diag.js`, rồi kiểm: không tên điểm hay nhãn nào đè nét, đè nhau, đè điểm khác, hay ra ngoài khung. **52 câu: 0 lỗi.**
- Mấy chỗ đã phải sửa vì chữ đè:
  - T5b-01, L3-02, L3-04, L4-01, T3-02: chỉ ghi độ dài trong đề, không ghi trên hình.
  - T5-04, T3-02: vẽ xoay để tên O nằm giữa hai đường chéo.
  - T5b-03: lấy góc C = 42°.
  - L1-01: xoay hình 10°.

## Kiểm tra
- `/tmp/t8-hinh/build.py` dựng file từ `pos_*.py` và `meta.py` (mức, `sua_vong`). Script kiểm:
  - đáp án sai không trùng đáp án đúng và không trùng nhau;
  - mọi đáp án nằm trong phương án;
  - câu mức 1 có `phut` ≤ 0,75;
  - chữ trên hình;
  - đoán theo hình thức.
- `kiem_tra` của từng câu ghi cách tự giải lại: Fraction cho tỉ lệ, toạ độ cho hình, phản ví dụ cho mỗi bẫy.
- `node --test toan8/web/test-adapt.mjs`: 6/6 pass.
- JSON đọc được.

## Vấn đề mở cho founder
1. **Hộp đồ nghề 17 hay 14 mục**: nếu chốt 14 mục, cần soát lại T4-03 (danh sách 6 dấu hiệu hình bình hành).
2. **"Hình thoi có hai đường chéo bằng nhau là hình vuông"** chưa có trong tóm tắt KNTT nên không dùng.
3. **Dạng không có câu gốc nguyên văn**:
   - T3-01, T3-03, T5-04, T5b-02 chỉ có mô tả dạng hoặc phát triển từ câu gần nhất.
   - S1-04 dựa trên dạng phụ của câu Hát Môn TN5.
   - `T7.dieu-kien-hinh-vuong` không soạn.
4. **Đáp án sai không hữu hạn** (10/3 ở L4-01, 16/3 ở L1-02): cần quy ước so gần đúng thì máy mới ra mã lỗi.
5. **Một đáp số sai ứng với hai lỗi** ở L1-01, L1-02, L1-03 (do công thức sai cho đúng số của một đoạn khác). Ý chọn tỉ lệ thức đứng trước tách được hai lỗi.
6. **T4-02 và L3-04** vẽ cố ý không đúng tỉ lệ (đề có ghi), để em không trả lời bằng mắt. Founder xem có chấp nhận không.
7. **T7-04** giữ lựa chọn "Hình bình hành" của đề gốc. Về lôgic phương án này không sai (hình vuông cũng là hình bình hành), nhưng đề hỏi tên hình cụ thể.
