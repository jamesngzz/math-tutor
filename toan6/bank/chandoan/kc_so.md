# Nhóm kc_so · Phần 1 chẩn đoán Toán 6: Số tự nhiên + Chia hết

Soạn 16/12/2026. Đã sửa vòng 2 (mục 3) và vòng 3 theo comment của chị trên bảng duyệt (mục 3b).

File dữ liệu `kc_so.json` có 28 câu ở 8 vị trí. Mỗi câu đo **một mảnh**: chẩn đoán kiến thức, không luyện dạng câu đề mới, không dùng câu Đúng/Sai hay trả lời ngắn. Câu "dạng mới đề cương" duy nhất là C7-03 (BCNN chu kì), vì nó đo được C6/C7.

Chị Nam chốt 16/12: đầu bài ghi **"không dùng máy tính cầm tay"**. Vì vậy các câu giữ cách hỏi như đề thật (gõ đáp số). Riêng N2 vẫn hỏi chọn bước biến đổi, vì đáp số không cho biết em có tính hợp lí hay không (tính thẳng bằng tay vẫn ra đúng).

| Vị trí | Mảnh | Số câu | Kiểu | Bẫy của từng câu |
|---|---|---|---|---|
| KC:N2 | Tính hợp lí | 4 | chọn bước biến đổi / cách nhóm | 01 nhóm tròn trăm (4 phương án cùng giá trị) · 02 số hạng ẩn ·1 · 03 thừa số chung ẩn qua hai bước · 04 nhóm số hạng có dấu trừ (vòng 4) |
| KC:N3 | Lũy thừa | 4 | gõ lũy thừa có ghi cơ số (2), gõ số (1), chọn nhiều (1) | 01 nhân, 25 = 5² ẩn · 02 chia (chia/cộng số mũ) · 03 giá trị 3⁴ (3·4, 3 + 4, 4³) · 04 quy tắc, có a⁰ và 1ⁿ |
| KC:N4 | Thứ tự thực hiện | 3 | chọn (1), gõ số (2) | 01 thứ tự ngoặc · 02 chia trước, cộng trừ từ trái sang · 03 lũy thừa trước nhân |
| KC:N5 | Tìm x trong N | 4 (12 ý) | tìm x từng bước, mỗi ý gõ một số | số trừ có ngoặc (3 bước) · số bị chia lồng ngoặc (4 bước) · cơ số lũy thừa (3 bước, bước 2 đo N3) · ẩn ở số mũ (2 bước, bước 2 đo N3) |
| KC:C2 | Dấu hiệu chia hết | 3 | gõ tập chữ số | chia hết 3, nhiều giá trị · chia hết 9 · hai chữ số, kết hợp 2, 3, 5 |
| KC:C5 | ƯC, ƯCLN, tối giản | 3 | gõ tập / số / phân số | ƯC trong khoảng · ƯCLN từ dạng phân tích · rút gọn 84/126 (dừng sớm ra phân số chưa tối giản) |
| KC:C6 | BC, BCNN | 3 | gõ số / tập | BCNN từ dạng phân tích · mẫu chung nhỏ nhất khi quy đồng (vòng 4) · liệt kê BC khác 0 |
| KC:C7 | Bài thực tế | 4 | (a) chọn khẳng định đúng về số cần tìm, (b) đáp số | BC trong khoảng · ƯCLN chia quà (+ ý c mỗi túi) · BCNN chu kì · BC trừ phần thiếu |

**Nguồn:**
- 26 câu lấy từ `toan6/research/de.json`:
  - 10 câu ghi `nguyen-van`, theo đề có `do_tin_cay` cao;
  - 16 câu ghi `dung-lai`, theo đề có độ tin cậy trung bình, đa số đăng dạng ảnh.
- 2 câu (C7-03, C7-04) lấy từ đề cương Giảng Võ 2 năm 2026–2027. PDF có chữ, đã đọc nguyên văn.

## 1. Chọn mảnh nào, bỏ mảnh nào

**Chọn 8 mảnh** (số trong ngoặc là số câu có trong de.json):
- N2 (50 câu), N4 (42), N5 (60): là Bài 1 và Bài 2 của mọi đề.
- N3 (18): tiền đề của N4 và N5.
- C2 (28): tìm chữ số * có ở nhiều đề tự luận.
- C5 (28), C6 (18): gốc của Bài 3.
- C7 (32): Bài 3 có ở 24/24 đề cuối kì, chiếm 1,5–2 điểm.

**Bỏ:**
- **N1:** chỉ ở trắc nghiệm 0,25 điểm. Lỗi đọc < và ≤ đã đo lại trong C5-01.
- **C1:** phần lớn là bài nâng cao. Phần liệt kê ước, bội đã nằm trong C5, C6.
- **C3:** chỉ là một câu nhớ sự kiện. Nếu chị muốn, có thể thêm một câu chọn nhiều (1; 2; 9; 17; 51; 91).
- **C4:** chỉ có 7 câu, và đã được dùng ngầm trong C5-02, C6-01.
- **Nâng cao 0,5 điểm:** để tự luyện.

Câu đầu của 8 vị trí mất khoảng 14–16 phút (N5 từng bước dài hơn trước khoảng 1 phút).

## 2. Đổi gì để làm được trên máy

Chi tiết ghi ở `ban_giay` và `tren_may` của từng câu.

- **Bỏ trắc nghiệm 4 lựa chọn** (đoán đúng 25%), chuyển sang gõ đáp số. Đáp án nhiễu của đề gốc giữ làm mã lỗi, ví dụ 57 và 60 ở N4-03; 6³, 6²⁰, 1¹⁰ ở N3-02.
- **Không lộ số đáp án (A10):**
  - tập giá trị gõ chung một ô;
  - mọi câu C2 đều hỏi "tất cả các chữ số";
  - N3-04 chọn nhiều, không báo trước có mấy đẳng thức đúng.
- **C7 tách hai ý:**
  - (a) chọn mô hình;
  - (b) gõ đáp số; riêng C7-02 thêm ý (c).
  - Danh sách mô hình **giống hệt nhau ở mọi câu**, viết theo khái niệm và không dùng lại chữ của đề: ƯCLN / BCNN / một bội chung, không nhất thiết là BCNN / một ước chung, không nhất thiết là ƯCLN / một bội chung rồi cộng hoặc trừ thêm một số.
  - Đúng (a) sai (b) là lỗi tính. Sai (a) là lỗi nhận dạng.
- **Cách gõ được nhận:** tập có hoặc không có { }, thứ tự bất kì; ƯCLN/BCNN gõ số hoặc tích lũy thừa; có hoặc không kèm đơn vị (300 học sinh, 240 giây, 4 phút).

## 3. Sửa vòng 2, sau khi agent giải mù kiểm chéo (đáp án khớp hết)

1. **Lộ từ khoá ở ý (a) của C7:** viết lại 5 phương án theo khái niệm, không còn "nằm trong khoảng", "thừa, thiếu".
2. **C7-03 trùng bộ số 12, 18, 30 với C6-02:** đổi thành 10, 12, 16 (đáp số 240 giây).
3. **Câu mơ hồ:**
   - N3-01 và N3-02 ghi rõ "lũy thừa của 5", "của 6" (vì 5¹² = 25⁶).
   - C6-03 thêm "khác 0". Câu này vì vậy không còn đo lỗi quên số 0; thay bằng lỗi lấy số mũ nhỏ nhất (ra 30).
   - C2-03 đặt ô x trước ô y.
4. **Chữ a, b, c khó với lớp 6:** chị đã chốt không dùng máy tính, nên N4-02 và N4-03 trở về hỏi giá trị bằng số như đề thật. N4-02 đổi 10⁰ thành 10 để câu không lẫn sang mảnh N3. N3-04 dùng số cụ thể theo câu Lương Thế Vinh, không còn chữ.
5. **Lặp dạng:**
   - N2-03 thay bằng câu Lương Thế Vinh 25·32 − 48·15 + 16·25 (thừa số chung chỉ lộ ra sau khi gộp bước đầu).
   - N3-03 thay bằng câu tính 3⁴ (lỗi 3·4, 3 + 4, 4³).
   - C5-03 thay bằng câu rút gọn 84/126 về tối giản (đổi số từ câu 75/150 của Lý Sơn).
6. **Máy tính cầm tay:** theo chị chốt, bài ghi không dùng máy. Đã bỏ các ghi chú "máy tính làm hộ" trong JSON.

## 3b. Sửa vòng 3, theo comment của chị trên bảng duyệt

1. **N5 làm từng bước, giống "tìm x từng bước" của lớp 7** (`legacy/toan7/src/src.html`, hàm `askSolve`). Mỗi câu tách thành chuỗi ý; mỗi ý hỏi giá trị của phần còn bọc x sau một bước (ví dụ "Từ 4 · (x − 5) = 48, tính x − 5 = ?") và em gõ một số. Ý sau chỉ hiện khi em đã trả lời ý trước, kèm dòng biến đổi đúng, nên em sai một bước vẫn làm tiếp được và mỗi bước được chấm riêng.
   - **Vì sao chọn số bước này:** mỗi bước là gỡ đúng một lớp phép tính bọc quanh x (tìm số trừ, số bị chia, thừa số, số hạng...), đúng một dòng 0,25 điểm trong biểu điểm. Gộp hai lớp vào một bước thì không biết em sai ở quy tắc nào; chia nhỏ hơn thì thành phép tính cộng trừ thuần, không còn đo quy tắc tìm x. Vì vậy N5-01 có 3 bước, N5-02 có 4, N5-03 có 3, N5-04 có 2.
   - **Mảnh của từng ý:** bước khai lũy thừa ((x + 2)³ = 27 suy ra x + 2 = 3; 3ˣ = 81 suy ra x = 4) gắn mảnh **N3**; các bước tìm thành phần chưa biết gắn **N5**. Không có bước nào đo riêng N4, vì đề gốc không có chỗ dễ sai về thứ tự.
   - **Khác lớp 7:** bỏ bước "chọn việc cần làm". Giá trị em gõ đã đủ cho biết em dùng quy tắc nào: 200 là tìm số trừ bằng phép cộng; 192 là nhân thay chia; 15 là chia thay nhân.
2. **Lũy thừa viết thống nhất bằng `<sup>`:** áp dụng cho mọi `dap_an`, `phuong_an` và đáp án sai (5<sup>12</sup>, 6<sup>10</sup>...). Dạng gõ `5^12` chỉ còn nằm trong `chap_nhan`.
3. **Thêm cách gõ danh sách vào `chap_nhan`** cho C2-01, C2-03, C5-01, C6-03: dấu phẩy, dấu ;, có khoảng trắng, thứ tự bất kì (ví dụ "6; 9 ; 2; 3", "2,3,6,9"). C6-03 bỏ yêu cầu gõ { } (vẫn nhận nếu em gõ).
4. **Không có ý nào bắt em gõ chữ.** Mọi ý `ans`/`two` có đáp án chỉ gồm số, dấu ; và lũy thừa. Script đã kiểm điều này. Các ý có chữ (C7 ý a, N2, N3-04, N4-01) đều là chọn.

## 4. Vấn đề mở

1. **C7-03, C7-04 lấy từ đề cương, không phải đề thi.** Nên đối chiếu lại sau khi có đề HK1 2026–2027, khoảng 05/01/2027.
2. **C7-02 ý (c)** nên chấm theo đáp số em gõ ở ý (b). Bộ chấm hiện chưa làm được việc này.
3. **N4 có 3 câu.**
4. **C3, C4 đã bỏ** (lý do ở mục 1).
5. **C6-03 không còn đo lỗi "quên số 0 là bội chung".** Nếu chị muốn đo lỗi này, cần chốt theo sách: KNTT tính 0 là bội chung.

## 5. Kiểm tra

Tự giải lại bằng `/tmp/kcso/verify.py`, theo cách vét cạn x hoặc tính trực tiếp gcd/lcm, không dùng lời giải trong file. Kết quả khớp cả 28 câu (chi tiết ghi trong `kiem_tra` từng câu).

Script cũng kiểm:
- đáp án sai không trùng đáp án đúng, và không trùng nhau;
- phương án của câu chọn chứa đủ đáp án;
- `do_tin_cay` lấy lại theo de.json.

## Vòng 4 (16/12, sau giải mù lại: `toan6/review/GIAI-MU-2026-12-16.md`)
| Câu | Đã sửa |
|---|---|
| C7-01 | viết lại phương án ý a: 5 khẳng định ngắn cùng độ dài (x chia hết cho cả ba số / x bằng BCNN / ba số chia hết cho x / x bằng ƯCLN / x chia hết cho tích), bỏ chú thích "không nhất thiết", bộ riêng của câu; hỏi điều suy ra từ điều kiện xếp hàng để tách rõ BCNN và một bội chung. |
| C7-02 | viết lại ý a: hỏi tập tất cả số túi chia được (chưa cần nhiều nhất), 6 phương án ngắn (ước chung / số chia hết cho cả hai / chỉ ƯCLN / chỉ BCNN / ước của tổng / chỉ ước của 48); bỏ chú thích; từ khoá "nhiều nhất" không còn chỉ ra đáp án. |
| C7-03 | viết lại ý a: t là một lần cùng sáng bất kì, chọn khẳng định luôn đúng (chia hết cho cả ba / bằng BCNN / ba số chia hết cho t / bằng ƯCLN / chia hết cho tổng); câu ngắn cùng độ dài, bỏ chú thích; chữ "ít nhất" chỉ còn ở ý b. |
| C7-04 | viết lại ý a: 6 khẳng định kí hiệu (x + 3 ∈ BC / x − 3 ∈ BC / x ∈ BC / x ∈ ƯC / x + 3 = BCNN / x = BCNN + 3), bộ riêng của câu, cùng độ dài, bỏ chú thích. |
| N2-02 | sắp lại phương án theo lưới lỗi (1 hay 38 × trong hay ngoài ngoặc, thêm quên số hạng, cộng thừa số chung), câu hỏi nói rõ "cho cả ba số hạng"; bỏ 38·(64 + 37 − 0). |
| N2-03 | sắp lại theo lưới 2×2 dấu ở bước gộp × dấu ở bước đặt thừa số chung (thêm DOI_CHO_MAT_DAU, SAI_DAU_HAI_BUOC; bỏ QUEN_NGOAC và phương án ngắn GOP_KHONG_CHUNG để lưới cân). |
| N2-04 | đổi sang biến thể khác của N2 (nhóm số hạng có dấu trừ: 468 − 127 + 532 − 73) để không trùng thao tác đặt thừa số chung với N2-02; phương án theo lưới 2×2. |
| N3-04 | bỏ cặp loại trừ nhau 2³·2⁴ = 2⁷ / = 2¹²: thay đẳng thức nhân sai bằng 3⁵·3² = 3¹⁰, thêm đẳng thức chia đúng 5⁸ : 5⁴ = 5⁴ (7 phương án, 3 đúng). |
| N4-01 | sắp lại phương án theo lưới: đủ 6 thứ tự của ba loại ngoặc, mỗi vị trí mỗi loại 2 lần; mỗi phương án sai một mã (bỏ mã NGOAC_LON_XON lặp). |
| C6-02 | đổi sang biến thể khác của C6: mẫu chung nhỏ nhất khi quy đồng 5/8; 7/12; 4/15 (đáp số 120), để không trùng thao tác "BC trong khoảng / dưới một số" với C6-03 và không trùng số với B3-01. |

- C7 ý a: mỗi câu một bộ phương án riêng (không còn 5 phương án chung có chú thích "(không nhất thiết là …)"). Ranh giới BCNN / một bội chung tách bằng cách hỏi điều luôn đúng về MỘT giá trị: C7-01, C7-04 hỏi điều suy ra về số thật của bài; C7-02 hỏi tập tất cả số túi chia được (chưa cần nhiều nhất); C7-03 hỏi về một lần cùng sáng bất kì. Chữ "nhiều nhất/ít nhất" chỉ còn ở ý b.
- Bảng vị trí ở đầu file đã cập nhật cho KC:N2 (N2-04 nhóm số hạng có dấu trừ), KC:C6 (C6-02 mẫu chung nhỏ nhất), KC:C7.
- C6-02, N2-04 giữ `nguon` cũ theo luật vòng 4 (không đổi nguồn); `quan_he` = phat-trien, lý do ghi trong `da_doi`. Dạng mẫu chung nhỏ nhất có trong đề cương Giảng Võ 2 (KIEN-THUC-HK1.md), chưa thấy trong 37 đề đã đọc — chị xem có giữ không.
- Thử đoán theo hình thức sau khi sửa (`/tmp/fix6/guess.mjs`: giống các phương án khác nhất / dài nhất / lạc nhất / ngắn nhất): C7-01…04, N2-02 đều trượt; N2-03 (lưới 2×2), N2-04, N4-01 (đủ 6 hoán vị) bằng đúng mức ngẫu nhiên.
- Kiểm tra: `/tmp/fix6/verify.py` giải lại độc lập mọi câu trên; kết quả ghi trong `kiem_tra` từng câu.

## Vòng 5 (16/12, tech team tự kiểm: `toan6/review/TU-KIEM-2026-12-16.md`, QUYET-DINH 3f)
| Câu | Đã sửa |
|---|---|
| C6-02 | A10: bỏ "(gõ một số)" (lời nhắc riêng, lại mâu thuẫn với chap_nhan nhận dạng tích). |
| C7-02 | viết lại ý a ngắn, cụ thể: "chia được … đều vào k túi khi nào?", 5 điều kiện chia hết (48 ⋮ k và 72 ⋮ k / k ⋮ 48 và k ⋮ 72 / 48 ⋮ k / (48 + 72) ⋮ k / k ⋮ 48 hoặc k ⋮ 72), khác bộ của B3-04, B3-05. |

- C6-02: bỏ "(gõ một số)".
- C7-02 ý a: 5 điều kiện viết bằng kí hiệu ⋮, không có chữ "nhất".
- Không đổi số các câu chẩn đoán trùng đề luyện (QUYET-DINH 3f: đề luyện sẽ đổi số).
