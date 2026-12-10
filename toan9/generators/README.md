# Máy sinh câu Toán 9 · đại số (ôn HK1 Hà Nội)

Thuần JS, không thư viện. `core.js` chép tối thiểu lớp phân số `F` và helper hiển thị từ `legacy/toan7/src/src.html` (legacy không bị sửa), thêm `mkRng` (rng có seed), `cb` (căn bậc ba), `lin` (viết biểu thức bậc nhất kiểu vở). `gen9.js` export `PIECES` (các mảnh), `ORDER`, `SIGNS`.

Chạy test: `node --test toan9/generators/test.mjs`

## Khuôn một mảnh

```js
PIECES.C1 = { id, name, main, kind, gen(rng = Math.random, { disc }?), disc(item) }
```

- `gen(rng, { disc: true })` sinh câu dễ nhầm, `{ disc: false }` sinh câu thường, bỏ trống thì ngẫu nhiên 50/50.
- Câu trả về giống KC của legacy: `{ q (HTML), ans, errs: [[đáp án sai, mã lỗi, ghi chú]], hint, sol }`, thêm:
  - `kind`: `'num'` (ans là một `F`), `'set'` (ans là mảng `F`, tập nghiệm, chấm bằng `setEq`; mảng rỗng là phương trình vô nghiệm), `'parts'` (các câu con trong `parts: [{ ask, kind: 'num' | 'sign', ans, errs, choices? }]`).
  - `v`: tham số của câu, để `disc()` và test kiểm độc lập mà không phải đọc lại HTML.
- `main`: mã của quy tắc sai chính. **`disc(item)` đúng khi và chỉ khi quy tắc sai chính cho ra đáp án sai**, tức là khi `errs` (hoặc `errs` của một câu con) có mã `main`. Ở câu thường, quy tắc sai chính ra đúng đáp án nên bị lọc khỏi `errs`.
- `errs` đã lọc: không trùng đáp án đúng, không trùng nhau.

Số câu khác nhau khi sinh 3.000 lần (seed cố định trong test):

| Mảnh | Khác nhau | Dễ nhầm | Thường |
| --- | --- | --- | --- |
| C1 | 585 | 307 | 278 |
| C2 | 1693 | 956 | 737 |
| C3 | 112 | 56 | 56 |
| C6 | 70 | 35 | 35 |
| P1 | 1609 | 566 | 1043 |
| P1T | 1698 | 1393 | 305 |
| P2 | 2971 | 1483 | 1488 |
| P3 | 2959 | 1460 | 1499 |

## Các mảnh

Ví dụ dưới đây viết lại dạng chữ thường; trên web là HTML kiểu vở (căn có gạch trên, phân số hai tầng).

### C1 · √(A²) = |A| với A là số
- Dạng: √((a − b)²); √((−5)²), √((−2/3)²), √((−0,7)²); "Với x = −2, tính √(x²)"; "Với x = 3, tính √((x − 7)²)".
- Quy tắc sai chính `ABS`: bỏ căn và mũ 2 mà giữ nguyên dấu (ra A). Thêm `SQ`: bỏ căn nhưng còn bình phương (ra A²).
- Câu dễ nhầm: A âm (a < b, số âm, x âm, x < c). Câu thường: A dương, quy tắc sai vẫn ra đúng.
- Ví dụ:
  - [dễ nhầm] √((−11)²) = ? → 11 (ABS: −11, SQ: 121)
  - [dễ nhầm] Với x = −2, tính √(x²). → 2 (ABS: −2)
  - [thường] √((5 − 1)²) = ? → 4 (SQ: 16)

### C2 · Điều kiện xác định, đáp án là số
- Dạng: "Cho biểu thức A = …. Ngoài điều kiện x ≥ 0, x còn phải khác số nào để A xác định?". A là một phân số có mẫu k√x − m, hoặc tổng/hiệu với một phân số có mẫu √x + p (mẫu luôn dương).
- Quy tắc sai chính `NOSQ`: quên bình phương (trả m/k thay vì (m/k)²). Thêm `K` (bình phương sai khi k > 1), `POS` (loại cả p² của mẫu √x + p).
- Câu dễ nhầm: m ≠ k (ví dụ √x − 3 → 9). Câu thường: m = k (√x − 1, 2√x − 2, …) vì 1² = 1.
- Ví dụ:
  - [dễ nhầm] A = √x/(√x − 8) → 64 (NOSQ: 8)
  - [dễ nhầm] A = 1/(√x + 3) + 2√x/(√x − 4) → 16 (NOSQ: 4, POS: 9)
  - [thường] A = 3/(√x + 4) + 3√x/(4√x − 4) → 1

### C3 · Đưa thừa số ra ngoài dấu căn
- Hai cách hỏi: "√72 = k√2. Tìm k." và "viết √252 dưới dạng a√b, với a, b là số tự nhiên và b nhỏ nhất có thể. Tìm a." n = k²·m, m ∈ {2, 3, 5, 6, 7, 10, 11}, n ≤ 600.
- Quy tắc sai chính `PART`: đưa chưa hết thừa số chính phương ra ngoài (√72 = 2√18, trả 2). Thêm `NOSQ` (đưa ra mà không khai căn: 36), `HALF` (căn là chia đôi).
- Câu dễ nhầm: k là hợp số (4, 6, 8, 9, 10): k² còn ước chính phương nhỏ hơn. Câu thường: k nguyên tố (2, 3, 5, 7), chỉ có một cách tách.
- Ví dụ:
  - [dễ nhầm] √396 = k√11. Tìm k. → 6 (PART: 2, NOSQ: 36, HALF: 18)
  - [dễ nhầm] √252 = a√b, b nhỏ nhất. Tìm a. → 6 (PART: 2)
  - [thường] √20 = a√b, b nhỏ nhất. Tìm a. → 2 (NOSQ: 4)

### C6 · Căn bậc ba
- Dạng: ∛(±n³) với n = 1…10; ∛(±a³/b³); ∛(±0,001 … 0,729).
- Quy tắc sai chính `CBNEG`: "căn bậc ba số âm không xác định" / bỏ dấu âm (ra số dương). Thêm `DIV3` (chia 3), `DEC` (sai số chữ số thập phân).
- Câu dễ nhầm: số trong căn âm. Câu thường: số dương. (`DIV3` không bao giờ trùng đáp án nên không dùng để chia loại câu.)
- Ví dụ:
  - [dễ nhầm] ∛(−8) = ? → −2 (CBNEG: 2, DIV3: −8/3)
  - [dễ nhầm] ∛(−0,064) = ? → −0,4 (CBNEG: 0,4, DEC: −0,04)
  - [thường] ∛(125/8) = ? → 5/2 (DIV3: 125/24)

### P2 · Bất phương trình bậc nhất một ẩn
- Dạng: ax + b ⋚ c, b + ax ⋚ c, a(x − p) ⋚ c. Đề ghi "Nghiệm của bất phương trình có dạng x ▢ a." rồi hai câu con: số a (gõ số, 30% là phân số) và dấu ▢ chọn từ danh sách cố định `SIGNS = ['<', '≤', '>', '≥']`, giống nhau ở mọi câu.
- Quy tắc sai chính `FLIP`: chia cho số âm mà không đổi chiều. Thêm `FLIPX` (đổi chiều khi không cần), `STRICT` (thêm/bớt dấu bằng), `SIGN` (chuyển vế không đổi dấu), `DIVNEG` (chia cho số âm mà thương không đổi dấu), `DIV` (nhân thay vì chia).
- Câu dễ nhầm: hệ số của x âm. Câu thường: hệ số dương.
- Ví dụ:
  - [dễ nhầm] 9 − x ≥ 9 → a = 0, dấu ≤ (FLIP: ≥)
  - [dễ nhầm] −9x − 1 ≥ 80 → a = −9, dấu ≤ (FLIP: ≥, DIVNEG: 9)
  - [thường] 8x + 1 ≥ −63 → a = −8, dấu ≥ (FLIPX: ≤)

### P3 · Hệ hai phương trình bậc nhất hai ẩn
- Dạng: hệ có một ẩn cùng hệ số ở hai phương trình (khử bằng trừ từng vế), nghiệm nguyên từ −5 đến 5. Hai câu con: x = ? rồi y = ?.
- Quy tắc sai chính `SUBNEG`: trừ một số âm mà không đổi dấu (p − (−q) thành p − q), áp vào hệ số và vế phải. Em có thể trừ PT1 − PT2 hoặc PT2 − PT1 nên máy tính cả hai thứ tự; ẩn còn lại tính bằng cách thay vào phương trình đầu.
- Câu dễ nhầm: cả hai thứ tự trừ đều ra sai. Câu thường: cả hai thứ tự đều ra đúng (không phải trừ số âm). Câu lưng chừng không sinh.
- Ví dụ:
  - [dễ nhầm] {x − 3y = −8; 6x − 3y = −33} → x = −5, y = 1
  - [dễ nhầm] {x + y = −5; x − 4y = 10} → x = −2, y = −3 (SUBNEG: y = −1 hoặc 5, …)
  - [thường] {x + 2y = 4; 2x + 2y = 8} → x = 4, y = 0
- Giao diện hỏi x trước. Em sai x thì máy hiện x đúng rồi mới hỏi y, nên lỗi của y không suy từ x sai:
  - khử x (trừ ra y trước): lỗi của y là kết quả trừ sai (`SUBNEG`); lỗi của x là x tính từ y sai đó (vì phải tìm y trước mới ra x).
  - khử y (trừ ra x trước): lỗi của y tính từ x đúng, là lỗi chuyển vế khi thay x vào một trong hai phương trình (`SUBST`: c − a·x với a·x âm mà trừ như số dương).
- Hiện chỉ có hệ trừ từng vế. Làm sau: hệ cộng từng vế (hệ số đối nhau), hệ phải nhân trước, phương pháp thế.
- HTML của hệ dùng class `he`, `ngoac`, `pt` (chưa có CSS: nhánh giao diện cần thêm, `pt` xếp hai dòng).

### P1 · Phương trình chứa ẩn ở mẫu (quy về bậc nhất)
- Phạm vi (founder chốt): Toán 9 Kết nối tri thức tập 1, "phương trình chứa ẩn ở mẫu quy về bậc nhất". Khử mẫu xong là phương trình bậc nhất, hoặc x(ax + b) = 0 (đặt nhân tử chung, kĩ năng lớp 8). Không có tam thức bậc hai tổng quát.
- Ba khuôn:
  - m/(x − a) + n/(x − b) = k/((x − a)(x − b)): khử mẫu ra m(x − b) + n(x − a) = k, bậc nhất.
  - x/(x − a) + p = q/(x − a): khử mẫu ra x + p(x − a) = q, bậc nhất.
  - x/(x − a) + p/(x + a) = q/(x² − a²) với q = −pa: khử mẫu ra x(x + a + p) = 0.
- Đáp án là tập nghiệm (`kind: 'set'`), em nhập bằng ô số có "+ thêm giá trị". **Tập nghiệm có thể rỗng** (`ans = []`): ở hai khuôn bậc nhất, câu dễ nhầm có nghiệm duy nhất bị loại nên phương trình vô nghiệm.
- Quy tắc sai chính `DKXD`: không đối chiếu điều kiện, giữ cả nghiệm làm mẫu bằng 0.
- Câu dễ nhầm: nghiệm của phương trình sau khử mẫu (hoặc một trong hai nghiệm của x(…) = 0) là giá trị bị loại. Câu thường: mọi nghiệm sau khử mẫu đều thoả ĐKXĐ.
- `v.cl = [c0, c1, c2]`: phương trình sau khử mẫu c0 + c1·x + c2·x² = 0, luôn có c2 = 0 hoặc c0 = 0.
- Ví dụ:
  - [dễ nhầm] x/(x + 5) − 3 = −5/(x + 5) → vô nghiệm (DKXD: {−5})
  - [dễ nhầm] 6/(x − 4) + 3/(x − 6) = −12/((x − 4)(x − 6)) → vô nghiệm (DKXD: {4})
  - [thường] x/(x − 1) − 11/(x + 1) = 11/(x² − 1) → {0; 10}

### P1T · Phương trình tích (nhân tử cho sẵn)
- Dạng: (ax + b)(cx + d) = 0, hai nghiệm phân biệt (có thể là phân số). Đáp án là tập nghiệm.
- Quy tắc sai chính `COEF`: giải ax + b = 0 mà quên chia cho hệ số a (ra x = −b). Thêm `SIGN` (x = b/a, chuyển vế không đổi dấu), `INV` (x = −a/b, chia ngược).
- Câu dễ nhầm: có nhân tử với hệ số của x khác 1. Câu thường: cả hai nhân tử dạng x + b.
- Ví dụ:
  - [dễ nhầm] (3x + 5)(−x − 2) = 0 → {−2; −5/3} (COEF: {−5; 2})
  - [dễ nhầm] (−3x + 3)(−x − 3) = 0 → {−3; 1} (COEF: {−3; 3})
  - [thường] (x − 9)(x + 9) = 0 → {−9; 9} (INV: {1/9; −1/9})

## Test (`test.mjs`)
Mỗi mảnh sinh 3.000 câu với seed cố định và kiểm: ≥ 20 câu `q` khác nhau; có cả câu dễ nhầm lẫn câu thường (mỗi loại ≥ 5 câu khác nhau); đáp án đúng, kiểm độc lập từ `v` (C1: ans ≥ 0 và ans² = A²; C2: thay x vào mẫu ra 0; C3: a²·m = n, m không còn thừa số chính phương; C6: ans³ = số trong căn; P2: tại x = a hai vế bằng nhau, thử x = a ± 1 và x = a để kiểm chiều và dấu bằng; P3: thay nghiệm vào hai phương trình, khi khử y thì lỗi của y chỉ là `SUBST`; P1: tính lại hai vế bằng phân số với mọi x nguyên từ −40 đến 40, giá trị bị loại làm mẫu bằng 0, phương trình sau khử mẫu là bậc nhất hoặc x(ax + b) = 0 và có cùng nghiệm với phương trình gốc ngoài các giá trị bị loại; P1T: thay nghiệm vào tích, mọi x nguyên từ −40 đến 40); `disc` khớp với việc quy tắc sai chính có trong `errs`; `errs` không trùng đáp án và không trùng nhau; dấu trừ hiển thị là "−"; `gen(rng, { disc })` ra đúng loại; cùng seed ra cùng câu.

## Ghép vào tự luyện (`learn.js`)
- `LEARN_DISC[k]` hiện nhận chuỗi `q`; các mảnh này nhận cả câu (`disc(item)`). Khi ghép: gọi `disc` lúc sinh câu và lưu kết quả cùng câu, hoặc đổi `LEARN_DISC` sang nhận item.
- Thay vòng lặp "sinh 80 lần tìm câu dễ nhầm" bằng `gen(rng, { disc: true })`.
- `cb` dùng cùng class `.sq` với căn bậc hai.

## Đã chốt (founder, 10/12/2026)
- Phạm vi: Toán 9 Kết nối tri thức tập 1. Tam thức bậc hai tổng quát, phương trình bậc hai, Viète là tập 2, không làm.
- C6: không thêm lựa chọn "không xác định" (căn bậc ba luôn xác định); giữ nguyên.
- P3: trước mắt chỉ hệ trừ từng vế; em sai x thì giao diện hiện x đúng trước khi hỏi y.

## Cần chị duyệt
1. **C2:** có dùng mẫu k√x − m với k = 2, 3 (đáp án có thể là phân số, ví dụ 2√x − 3 → x ≠ 9/4) không, hay chỉ √x − m? Câu thường hiện chỉ lấy từ mẫu √x − 1, 2√x − 2, 3√x − 3, 4√x − 4 (trường hợp duy nhất quên bình phương vẫn ra đúng); chị xem có tự nhiên không.
2. **C3:** quy tắc sai chính chọn là "đưa chưa hết thừa số chính phương" (`PART`), vì "đưa ra mà không khai căn" (√72 → 36) sai ở mọi câu nên không chia được câu dễ nhầm và câu thường. Nhưng khi đề cho sẵn dạng k√2 thì em khó mắc `PART`; cách hỏi thứ hai ("a√b với b nhỏ nhất") bắt lỗi này tốt hơn. Chị chọn giữ một hay cả hai cách hỏi, và giới hạn n ≤ 600 có hợp không.
3. **P2:** chưa sinh dạng có x ở hai vế (2x + 1 < 5x − 8), vì em chuyển x sang vế nào cũng được nên không chắc quy tắc sai bị bắt. Chị duyệt câu chữ "Nghiệm của bất phương trình có dạng x ▢ a." và việc ngưỡng a đôi khi là phân số.
4. **P1:** câu dễ nhầm ở hai khuôn bậc nhất có đáp án "vô nghiệm" (tập rỗng). Ô nhập cần một cách ghi "phương trình vô nghiệm", đặt cố định ở mọi câu P1 để không gợi ý đáp án. Chị duyệt cách này (khoảng 2/3 câu dễ nhầm của P1 là vô nghiệm).
5. **P1T:** quy tắc sai chính chọn là "quên chia cho hệ số" (`COEF`); câu thường chỉ có nhân tử dạng x + b.
6. **Mã lỗi mới** chưa có trong bảng `ERR` của legacy: `ABS`, `SQ`, `NOSQ`, `POS`, `PART`, `CBNEG`, `DIV3`, `DEC`, `DIVNEG`, `FLIP`, `FLIPX`, `STRICT`, `SUBNEG`, `SUBST`, `DKXD`, `COEF`, `INV` (dùng lại `K`, `HALF`, `SIGN`, `DIV`). Chị duyệt tên và cách gọi trên trang theo dõi.
