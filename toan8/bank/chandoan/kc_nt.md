# Nhóm kc_nt · Phần 1 chẩn đoán Toán 8: phân tích nhân tử và tìm x

Soạn 16/12/2026 theo `toan8/bank/chandoan/BRIEF.md` và `toan8/research/DANG.md` mục 9 (vị trí 10–14). Đã sửa vòng 2 sau giải mù (mục 5) và vòng 3 theo hướng **dò gốc** của chị (mục 6). Mỗi câu có trường `sua_vong` và `muc`.

File dữ liệu `kc_nt.json` có **27 câu ở 5 vị trí**: KC:P1 4 câu, KC:P2 5, KC:P3 6, KC:P3-2 5, KC:P4 7. Bảng dưới là 20 câu của vòng 1–2; 7 câu thêm ở vòng 3 xem mục 6. Mọi câu lấy từ một câu đề Hà Nội thật trong `de.json` (đều chép đủ nguyên văn). Có 1 câu không có câu gốc đúng dạng riêng (P2-03, xem mục 4).

Bài cho dùng máy tính cầm tay. Máy không làm hộ việc phân tích nhân tử, nên KC:P1–P3 hỏi thẳng dạng tích, lời hỏi dùng đúng câu đề "Phân tích đa thức thành nhân tử." (triệt để là mặc định). KC:P4 không hỏi tập nghiệm, vì máy giải ra ngay.

| Vị trí | Dạng | Câu | Câu gốc | Bẫy riêng của từng câu |
|---|---|---|---|---|
| KC:P1 | `P1.ntc-don-thuc` (3), `P1.ntc-da-thuc` (1) | P1-01 | Lương Thế Vinh 25, 10x + 5x<sup>2</sup>y | chưa lấy hết nhân tử chung (đúng dòng trừ 0,25 trong hướng dẫn chấm của đề) |
| | | P1-02 | Nguyễn Trường Tộ 25, 2x<sup>3</sup>y + 6xy − 2x<sup>2</sup> | ba hạng tử, dấu của hạng tử trừ, chia phần biến |
| | | P1-03 | Lý Sơn 25, 12x<sup>2</sup> + 6x | quên số 1 (6x·2x); ba dạng chưa triệt để |
| | | P1-04 | Nguyễn Trường Tộ 25 TN3, x(x − 3) + 6(3 − x) | đổi dấu; ba phương án nhiễu của đề gốc thành mã lỗi |
| KC:P2 | `P2.hdt-truc-tiep` | P2-01 | Hát Môn 25 TN1 (4x<sup>2</sup> − 1), đổi thành 9x<sup>2</sup> − 4 | lưới khai căn hệ số × khai căn số; nhầm sang bình phương một hiệu |
| | | P2-02 | Chương Mỹ 24, (2x + 1)<sup>2</sup> − x<sup>2</sup> | A là nhị thức; khai triển rồi bế tắc |
| | | P2-03 | bước đầu của Tân Triều 25 (x<sup>2</sup> − 6x + 9 − 4y<sup>2</sup>) | bình phương một hiệu: (x + 3)<sup>2</sup>, (x − 9)<sup>2</sup> |
| | | P2-04 | Phúc Đồng 25 (27x<sup>6</sup> + 64y<sup>3</sup>), đổi thành 8x<sup>3</sup> − 27 | dấu trong bình phương thiếu; nhầm với (A − B)<sup>3</sup> |
| KC:P3 | `P3.nhom-ntc` | P3-01 | Nguyễn Công Trứ 24, x<sup>2</sup> + 3x − 2xy − 6y | (a) gõ kết quả; (b) chọn cách nhóm, lưới 3 cặp × dấu |
| | | P3-02 | Thực Nghiệm 26, x<sup>2</sup> − 36 + xy + 6y | một nhóm là hiệu hai bình phương |
| | | P3-03 | Phan Chu Trinh 25, x<sup>3</sup> + 2x<sup>2</sup> − x − 2 | chưa triệt để (x + 2)(x<sup>2</sup> − 1) |
| | | P3-04 | Amsterdam 25, 4x<sup>3</sup> − xy<sup>2</sup> − 4x<sup>2</sup> + y<sup>2</sup> | nhân tử chung là 4x<sup>2</sup> − y<sup>2</sup>, phải phân tích tiếp (câu khó, nên để cuối) |
| KC:P3-2 | `P3.nhom-hdt` | P32-01 | Thực Nghiệm 26, x<sup>2</sup> + 4x + 4 − y<sup>2</sup> | dạng gốc |
| | | P32-02 | Giảng Võ 2 24, 4x<sup>2</sup> − 4y<sup>2</sup> + 4x + 1 | hạng tử xếp lẫn; (a) gõ kết quả; (b) chọn cách viết thành (…)<sup>2</sup> − (…)<sup>2</sup>, lưới 2×2 |
| | | P32-03 | Nguyễn Trường Tộ 25, 9x<sup>2</sup> + y<sup>2</sup> − 6xy − 4z<sup>2</sup> | ba biến, bình phương một hiệu xếp lẫn |
| | | P32-04 | Lý Sơn 25, x<sup>2</sup> + 6xy + 9y<sup>2</sup> − 25 | phần bị trừ là một số; khai căn 9y<sup>2</sup> |
| KC:P4 | `P4.ntc` (3), `P4.hdt` (1) | P4-01 | Thực Nghiệm 26, x(x − 4) + 7(x − 4) = 0 | dòng sai: chia hai vế cho x − 4 |
| | | P4-02 | Phan Chu Trinh 25, 2x(x − 5) − x + 5 = 0 | dòng sai: "Suy ra x − 5 = 0" (bỏ trường hợp 2x − 1 = 0) |
| | | P4-03 | Đông Mỹ 25, 18x<sup>2</sup> − 6x = 0 | ba phép chia hai vế (cho 6, cho x, cho 3), chỉ chia cho x sai |
| | | P4-04 | Phan Chu Trinh 24, 5x<sup>3</sup> − 20x = 0 | lời giải xét x = 0 riêng rồi chia cho 5x (hợp lệ); dòng sai: x<sup>2</sup> = 4 ⇒ x = 2 |

Năm học viết tắt theo năm thi: "25" là năm học 2025–2026. Thực Nghiệm 26 là đề HK1 2026–2027, đề duy nhất của năm nay đã thi.

## 1. Vì sao chọn như vậy

- **KC:P1.** Nhân tử chung là đơn thức có ở 10/14 đề kiểu A. Hướng dẫn chấm Lương Thế Vinh trừ 0,25 khi "chỉ đặt x hoặc 5 ra ngoài", nên lỗi chưa triệt để là lỗi bị chấm thật. P1-04 thêm biến thể đổi dấu: có ở 4 đề kiểu A, toàn ở trắc nghiệm.
- **KC:P2.** Ít đề thi riêng, nhưng là tiên quyết của P3 và P4. Bốn câu chia đều cho các hằng đẳng thức phải dùng: hiệu hai bình phương với hệ số, hiệu hai bình phương với A là nhị thức, bình phương một hiệu, hiệu hai lập phương.
- **KC:P3, KC:P3-2.** P3 có ở 14/14 đề kiểu A. Bốn câu của mỗi vị trí khác nhau về cấu trúc, không chỉ khác số:
  - P3: hai cặp có dấu trừ / một nhóm là hằng đẳng thức / bậc ba phải triệt để / nhân tử chung là hằng đẳng thức.
  - P3-2: dạng gốc / xếp lẫn có hệ số / ba biến / phần bị trừ là số.
- **KC:P4.** Ý a gõ vế trái dạng tích. Ý b chọn dòng sai đầu tiên trong lời giải của một bạn. Bốn lời giải sai theo bốn kiểu khác nhau, đúng các lỗi trong manh.json và biểu điểm: chia cho biểu thức x − 4, không xét đủ trường hợp, chia cho x, thiếu nghiệm âm. Dòng sai nằm ở vị trí (2), (3), (3), (4).

## 2. Đổi gì để làm trên máy

- **Mọi ý `alg` dùng `cham: "nhan-tu"` kèm `goc`.**
  - Chưa triệt để (ví dụ x(10 + 5xy), (x + 2)(x<sup>2</sup> − 1), 5x(x<sup>2</sup> − 4), x(18x − 6)): máy tự gắn `CHUA_TRIET_DE`. Trong `dap_an_sai` ghi đúng mã này.
  - Dừng ở tổng hoặc khai triển: máy tự gắn `CHUA_PHAN_TICH`. Cũng ghi đúng mã này.
  - Các lỗi khác (sai dấu, không khai căn, nhầm hằng đẳng thức, quên số 1): máy dò theo biểu thức trong `dap_an_sai`.
- **Số mũ.**
  - Mọi chỗ hiển thị (đề, lời hỏi, phương án, lời giải, lỗ hổng, nguyên văn) viết `<sup>`, không còn ký tự số mũ Unicode.
  - Các trường máy chấm đọc của ý `alg` (`goc`, `dap_an`, `chap_nhan`, `dap_an_sai[].dap_an`) viết `^`, vì `poly8.js` không đọc được `<sup>` (`parseAlg('x<sup>2</sup>')` trả null). Xem vấn đề mở 1.
- **Bỏ trắc nghiệm 4 lựa chọn** ở P1-04 và P2-01, chuyển sang gõ. Các phương án nhiễu của đề gốc giữ làm mã lỗi.
- **P3-01, P32-02: ý gõ dạng tích hỏi trước, ý chọn cách nhóm hỏi sau** (vòng 2). Nhờ vậy ý gõ đo việc em tự tìm cách nhóm. Ý chọn hiện sau khi ý gõ đã nộp, nên không gợi ý ngược lại được.
  - P3-01 ý b: 6 phương án = 3 cách ghép cặp × (dấu đúng / dấu sai), 2 đúng.
  - P32-02 ý b: lưới 2×2.
- **P4 ý b.**
  - Mọi dòng có chú thích việc làm trong ngoặc theo cùng một kiểu. Không còn phép ":" cho biểu thức chứa ẩn.
  - Cụm "chia hai vế cho …" có ở cả dòng đúng lẫn dòng sai, nên không tố giác dòng sai:
    - P4-03: chia cho 6 và cho 3 đúng, chia cho x sai;
    - P4-04: chia cho 5x đúng, vì đã xét riêng x = 0.
  - Luôn có phương án "Không có dòng nào sai".
  - Câu hỏi nói rõ "dòng sai đầu tiên". Dòng kết luận thiếu nghiệm có mã riêng `CHI_THAY_KET_LUAN`, không nhận là đáp án (xem mục 5).
  - Ý b chỉ hiện sau khi ý a đã nộp.
  - Lời giải P4-04 không hiện dạng tích nào của vế trái.
- **Đoán theo hình thức** (giống nhất / lạc nhất / dài nhất / ngắn nhất), chạy lại sau vòng 2:
  - Cả 4 ý b của P4 và P32-02: không trúng.
  - P3-01 ý b: "lạc nhất" trúng 1 trong 2 phương án đúng, không đủ điểm ý.

## 3. Kiểm tra

- Script `/tmp/t8-nt/build.mjs` dựng file (từ `vitri_*.mjs`) và chấm lại mọi ý `alg` bằng `gradeAlg` của `toan8/web/src/poly8.js`, trên đúng các chuỗi `^` ghi trong file:
  - đáp án đúng bằng `goc` và `ok:true`;
  - mọi `chap_nhan` `ok:true`;
  - mỗi đáp án sai ra đúng `ma`, không cái nào `ok`;
  - các đáp án sai ngoài nhóm CHUA_* không bằng nhau.

  Kết quả: 20 câu, 0 lỗi. Chi tiết ghi ở `kiem_tra` từng câu.
- `/tmp/t8-nt/eqcheck.mjs` khai triển chính xác các phương án của P3-01 và P32-02, xác nhận phương án nào bằng đa thức gốc.
- `/tmp/t8-nt/guess*.mjs`: thử đoán theo hình thức cho các biến thể dòng của P4.
- Các dòng lời giải P4 đã thử bằng số hữu tỉ chính xác: nghiệm bị mất (4; 1/2; 0; −2) đều thỏa phương trình gốc; các dòng ghi "đúng" tương đương phương trình trước đó.
- `JSON.parse` chạy được. Không còn ký tự số mũ Unicode trong file.

## 4. Vấn đề mở cho chị

1. **`<sup>` và máy chấm.** `poly8.js` không đọc `<sup>`, nên các trường máy chấm đọc đang dùng `^`. Hướng xử lý: bảng duyệt/web hiển thị `^n` thành số mũ, hoặc `poly8.js` thêm bước đổi `<sup>n</sup>` thành `^n`. Việc này ngoài phần của nhóm; em chưa sửa.
2. **Chưa triệt để trong câu tìm x (P4-03).** Em gõ x(18x − 6) vẫn giải ra đúng nghiệm, nhưng máy gắn `CHUA_TRIET_DE`. Đề xuất: giữ mã này, nhưng ghi lỗ hổng về P1. Chị chốt giúp em.
3. **P2-03 không có câu gốc đúng dạng.** Trong 38 đề không có câu nào chỉ phân tích bình phương một hiệu, nên câu này lấy bước đầu của câu Tân Triều (`phat-trien`).
4. **Hai câu đổi số:**
   - P2-01: 4x<sup>2</sup> − 1 đổi thành 9x<sup>2</sup> − 4.
   - P2-04: 27x<sup>6</sup> + 64y<sup>3</sup> đổi thành 8x<sup>3</sup> − 27.
5. **P4-04 ý b đi đường "xét x = 0 riêng rồi chia cho 5x".** Đường này hợp lệ nhưng ít gặp hơn cách đặt nhân tử chung. Đổi như vậy để không hiện 5x(x<sup>2</sup> − 4). Dòng chia cho 5x là bẫy cho em học vẹt "chia cho x là sai". Nếu chị thấy lạ với lớp 8 thì cần chọn cách khác.
6. **P2-04 (hiệu hai lập phương) có thể trùng với vị trí KC:H4 của nhóm khác.**
7. **Ba câu lấy từ đề kiểu B** (P1-03, P32-04, P2-04). Dạng của chúng giống hệt kiểu A. P3-04 là đề chuyên Amsterdam, nên để làm câu hỏi lại cuối.
8. **P2-02 không có đáp án sai dạng chưa triệt để.** Đa thức bậc hai, đáp án là tích hai nhân tử bậc nhất, nên không có dạng đó. Dạng dừng giữa chừng là khai triển, máy gắn `CHUA_PHAN_TICH`.

## 5. Sửa vòng 2 (16/12, sau giải mù: đáp án khớp hết)

| Mục giải mù | Đã sửa |
|---|---|
| P4-02 b: dòng (3) cũ "x − 5 = 0 nên x = 5" tự nó đúng | Viết lại thành "(3) Suy ra x − 5 = 0 (tích bằng 0)", lỗi bỏ trường hợp nằm rõ ở một dòng. Dòng kết luận "(5) Vậy x = 5" không nhận là đáp án, vì câu hỏi là dòng sai **đầu tiên** và (5) chỉ là hệ quả. Dòng này có mã riêng `CHI_THAY_KET_LUAN` (thấy thiếu nghiệm, không chỉ ra được bước). Nếu chị muốn nhận cả dòng kết luận thì chuyển nó vào `chap_nhan`. |
| P4-01 b, P4-03 b: chú thích và phép ":" chỉ thẳng vào dòng sai | Mọi dòng có chú thích việc làm cùng một kiểu; bỏ ":". P4-03 có ba phép "chia hai vế cho …" (6, x, 3), chỉ một sai; P4-04 có phép chia cho 5x hợp lệ. Thử lại đoán theo hình thức: không trúng. |
| P4-04: ý b hiện sẵn 5x(x<sup>2</sup> − 4) | Lời giải ý b đổi sang xét x = 0 riêng, rồi chia cho 5x khi x ≠ 0. Không dòng nào hiện dạng tích của vế trái. Lỗi giữ nguyên: x<sup>2</sup> = 4 ⇒ x = 2. |
| P3-01, P32-02: ý chọn cách nhóm làm lộ ý gõ | Đảo thứ tự: ý a gõ dạng tích, ý b chọn cách nhóm. |
| Lời hỏi P1-03, P2-02, P3-03, P3-04, P4-04a | Mọi ý gõ của P1–P3 hỏi "Phân tích đa thức thành nhân tử."; ý a của P4 hỏi "Phân tích đa thức ở vế trái thành nhân tử.". Đáp án sai chưa triệt để, mã `CHUA_TRIET_DE`, có ở P1-01, P1-02, P1-03 (thêm x(12x + 6)), P3-03, P3-04, P4-03 (thêm 6(3x<sup>2</sup> − x)), P4-04 (thêm x(5x<sup>2</sup> − 20)). P2-02 không có dạng này (vấn đề mở 8). |
| Số mũ `<sup>` | Mọi chỗ hiển thị dùng `<sup>`; trường máy chấm đọc dùng `^` (vấn đề mở 1). |

## 6. Vòng 3 (16/12 21h): dò gốc

Theo `toan8/review/QUYET-DINH.md` (mục cuối) và `do_thi.json`: mỗi mảnh hỏi câu mức 1 đầu tiên; sai thì hỏi câu mức 1 thứ hai. Mọi câu có `muc`. Câu mức 1 đặt đầu danh sách của vị trí, theo thứ tự hỏi. Câu mức 1 đều một ý, `phut` ≤ 0,75, chỉ cần mảnh trong `can`, và vẫn có đáp án sai theo lỗ hổng.

| Vị trí | Mức 1 (theo thứ tự hỏi) | Mức 2 |
|---|---|---|
| KC:P1 (`can` D4) | P1-03 12x<sup>2</sup> + 6x · P1-01 10x + 5x<sup>2</sup>y | P1-02, P1-04 |
| KC:P2 (`can` H1, H2) | P2-03 x<sup>2</sup> − 6x + 9 · P2-01 9x<sup>2</sup> − 4 | P2-05 x<sup>2</sup> − 9 (mới, Thạch Thất 24; mức 2 từ vòng 3b vì trùng H2-01); P2-02; P2-04 (cần H4, ngoài `can`) |
| KC:P3 (`can` P1, P2) | **P3-05 x<sup>2</sup> − 5x + xy − 5y (mới, Nguyễn Trường Tộ 25)** · **P3-06 x<sup>2</sup> − xy + 9x − 9y (mới, Giảng Võ 2 24 TN4, đổi sang gõ)** | P3-02, P3-01, P3-03, P3-04 |
| KC:P3-2 | **P32-05 x<sup>2</sup> + 2xy + y<sup>2</sup> − 9 (mới, Thạch Thất 24)** · P32-01 x<sup>2</sup> + 4x + 4 − y<sup>2</sup> | P32-04, P32-03, P32-02 |
| KC:P4 (`can` P1) | **P4-05 chọn tập nghiệm của (x − 4)(x + 7) = 0 (mới, rút gọn câu Thực Nghiệm, `phat-trien`)** · **P4-07 chọn tập nghiệm của 5x(x + 3) − (x + 3)<sup>2</sup> = 0 (mới, Lương Thế Vinh 25 Bài 2b)** | P4-06 x<sup>2</sup> − x = 0 (mới, Nguyễn Công Trứ 24 TN4; mức 2 vì đoán được theo hình thức); P4-01…04 (hai ý; P4-04 còn cần P2) |

`adapt8.js` hỏi mảnh P3 theo kiểu xen kẽ: câu đầu là P3-05 (KC:P3), câu thứ hai là P32-05 (KC:P3-2).

**Kiểm tra:**
- `gradeAlg`: 27 câu, 0 lỗi.
- `node --test toan8/web/test-adapt.mjs`: 4/6 qua, gồm các test nhánh đại số "hổng từ gốc D1", "hổng giữa chừng H1 (P1, P4 vẫn đo)" và "lỡ tay một câu".
- 2 test hỏng ("T3: ít hơn 2 câu", "T4 hỏi trước T3") là do KC:T3 chưa có câu trong `kc_hinh.json` của nhóm khác. Không liên quan kc_nt.

**Vấn đề mở thêm:**
- **Mức 1 của P4 (P4-05, P4-07) chỉ đo "ra đúng kết quả" với em dùng máy tính cầm tay**: máy giải được (SOLVE hoặc CALC thử từng phương án). Phần "đưa về tích" của P4 đo ở câu trình bày **TB:1** và bài **TL2** (BAI:TL2). Không em dùng máy thì từng phương án sai chỉ ra một lỗ hổng: quên một nghiệm (chia hai vế cho thừa số), sai dấu nghiệm, bỏ ngoặc sai dấu.
- P4-07: phương án theo lưới 2×2 dấu của hai nghiệm, cộng một phương án một nghiệm; đoán theo hình thức không trúng. P4-06 (4 phương án gốc, phương án đúng là "giống nhất") chuyển xuống mức 2.
- P2-04 (hiệu hai lập phương) để mức 2, vì `can` của P2 chỉ có H1, H2.

## 7. Vòng 3b (16/12, giải mù vòng 3: 162/162 ý khớp đáp án)

| Câu | Đã sửa |
|---|---|
| P2-05 | Chuyển sang mức 2, vì x<sup>2</sup> − 9 trùng H2-01: em đi cả hai nhánh sẽ gặp hai lần. Mức 1 của P2 còn P2-03, P2-01. |
| P32-02 | Bỏ ý chọn bước trung gian "viết thành (…)<sup>2</sup> − (…)<sup>2</sup>". Đặt trước thì lộ cách nhóm cho ý gõ, đặt sau thì thừa. Còn một ý gõ dạng tích, `phut` 1. (Bảng đầu file và mục 2 còn ghi hai ý của vòng 2: nay chỉ còn ý gõ.) |
| P4-05 | 4 phương án cùng hai phần tử, theo lưới dấu 2×2: {4; −7} đúng, {−4; 7}, {4; 7}, {−4; −7}. Bỏ {4} và {−7} vì là tập con của đáp án. Lỗi quên một nghiệm đo ở P4-07, TB:1. |
| P4-06 (mức 2) | Phương án: x = 0; x = 1 (đúng), x = 0; x = −1 (sai dấu), x = −1; x = 1 (làm như x<sup>2</sup> = 1), x = −1 (chia hai vế cho x rồi chuyển vế sai dấu). Đáp án không còn là hợp của hai phương án đơn; đoán theo hình thức không trúng. |
| P4-04 ý a | Lời hỏi: "Phân tích đa thức ở vế trái thành nhân tử (phân tích đến khi không phân tích tiếp được nữa)." Cùng quy ước TL2. |

**Kiểm tra:**
- `gradeAlg`: 27 câu, 0 lỗi.
- Đoán theo hình thức: không trúng ở mọi câu mức 1.
- `node --test toan8/web/test-adapt.mjs`: 6/6 qua.

## 8. Vòng 4 (16/12, nền lớp 7)

Mỗi câu đổi có `sua_vong` bắt đầu bằng "4 (16/12 nền lớp 7): …".

- **KC:P3-2: cả 5 câu là mức 2.** P32-05 và P32-01 xuống mức 2, vì phải nhóm rồi dùng hai hằng đẳng thức. Mức 1 của mảnh P3 chỉ còn P3-05 và P3-06 (nhóm đơn giản, có nhân tử chung ngay).
- **KC:P4, thứ tự hỏi:**
  1. **P4-08 (mới, mức 1)**: tìm x biết 6x(3x − 1) = 0. Em gõ mọi giá trị trong một ô, như TL2 ý b2. Câu tách từ đề Đông Mỹ 18x<sup>2</sup> − 6x = 0. Đáp án sai: 1/3 (thiếu nghiệm 0), 0; 3 (chia ngược), 0; −1/3 (sai dấu), −6; 1/3 (chuyển hệ số).
  2. **P4-05 (mức 1)**: câu trắc nghiệm, đặt sau câu gõ.
  3. P4-07 xuống mức 2. Sau đó là P4-06, P4-01…04, đều mức 2.
- **Kiểm tra:**
  - `gradeAlg` 28 câu: 0 lỗi.
  - Ý `ans` của P4-08 chấm bằng bộ chấm ô số: nhận mọi thứ tự, có hoặc không { }, có "x = …".
  - `test-adapt`: 7/8. Test hỏng là test nền D1 (xem `nen_dt.md`).

## 9. Vòng 5 (17/12, chị duyệt: đơn giản hoá)

| Câu | Trước | Sau |
|---|---|---|
| P1-03 (đầu P1) | 12x<sup>2</sup> + 6x | 4x<sup>2</sup> + 2x → 2x(2x + 1). Giữ hai bẫy "quên số 1" và "chưa triệt để". |
| P4-08 (đầu P4) | 6x(3x − 1) = 0 (nghiệm 1/3) | x(x − 5) = 0 → 0; 5 |

**Đã kiểm, giữ nguyên:** P1-01, P2-03, P2-01, P3-05, P3-06, P4-05.

**KC:P3 "một câu":** câu duy nhất được hỏi là P3-05 (x<sup>2</sup> − 5x + xy − 5y: bốn hạng tử, hệ số ≤ 5, có nhân tử chung ngay). KC:P3-2 toàn mức 2, chỉ để tự luyện. Trả lời nhận xét "trùng P3?": P3-2 là nhóm thành hằng đẳng thức, P3 là nhóm để có nhân tử chung.

**Gõ có dấu cách (nhận xét KC:P4):**
- Bộ chấm biểu thức nhận "5x (x - 2) (x+2)", "5 x(x – 2)(x + 2)", dấu ·, *, chữ số toàn chiều rộng (đã chạy thử).
- Ô số nhận "0 ; 5", "5;0", "{0; 5}", "x = 0; x = 5", "0, 5".
- Gõ chữ ("0 và 5") hoặc chữ số toàn chiều rộng trong ô số thì máy trả "không đọc được": em được nhắc gõ lại, không bị chấm sai.

Kiểm tra (vòng 5):
- `/tmp/t8-nt/chkall.mjs` chấm 104 ý gõ của kc_dt, kc_nt, nen_dt, bai (biểu thức bằng `gradeAlg`, ô số bằng bộ chấm ô số): 0 lỗi.
- sympy xác nhận đáp án mọi câu mới.
- `node --test toan8/web/test-adapt.mjs`: 8/8.
- `node toan8/web/sim-adapt.mjs 200`: em vững 21,7 phút; em mất gốc đại số 17,3 phút; em rất mất gốc 16,7 phút.

Sửa bằng `/tmp/t8-nt/v5.py`, sửa thẳng JSON từ bản lưu `/tmp/t8-nt/v5bak/`. Các script dựng cũ (`build.mjs`, `nen.mjs`, `/tmp/t8-dt/build.py`, `/tmp/t8-bai/build.py`) không còn là nguồn: chạy lại sẽ mất sửa vòng 5.
