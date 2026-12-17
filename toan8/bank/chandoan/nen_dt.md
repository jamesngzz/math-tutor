# Nhóm nen_dt · tầng nền lớp 6–7 của nhánh đại số (bài chẩn đoán Toán 8 dò gốc)

Soạn 16/12/2026 (vòng 4, founder đồng ý 22h04; xem `toan8/review/QUYET-DINH.md` mục cuối và `do_thi.json` → `nen`).

File `nen_dt.json` có **18 câu ở 6 vị trí**, mỗi vị trí 3 câu. Mọi câu:
- `muc: 1`, `phut` 0,5;
- đúng một thao tác;
- gõ (biểu thức hoặc một số), không trắc nghiệm;
- có 3 đáp án sai, mỗi cái một mã và một lỗ hổng.

Câu nền chỉ được hỏi khi em hổng một mảnh lớp 8 có trường `nen` trỏ tới nó.

| Vị trí | Mã nền | Câu | Hỏi | Đáp án sai (mã) | Lấy từ |
|---|---|---|---|---|---|
| NEN:LT | N_LT | NEN-LT-01 | x<sup>2</sup>·x<sup>3</sup> | x<sup>6</sup> NHAN_SO_MU · 2x<sup>5</sup> CONG_HE_SO_AN · x TRU_SO_MU | Hát Môn 25 TN3 |
| | | NEN-LT-02 | x<sup>6</sup> : x<sup>3</sup> | x<sup>2</sup> CHIA_SO_MU · x<sup>9</sup> CONG_SO_MU · x<sup>6</sup> − x<sup>3</sup> TRU_THAY_CHIA | Hát Môn 25 TN11 |
| | | NEN-LT-03 | y·y<sup>2</sup> | y<sup>2</sup> QUEN_MU_1 · 2y<sup>3</sup> CONG_HE_SO_AN · y TRU_SO_MU | Hát Môn 25 TN3 |
| NEN:SO | N_SO | NEN-SO-01 | (−6)·(−5) | −30 · −11 · −1 | Đề HK1 Toán 6 xã Đông Anh 25 Bài 3a |
| | | NEN-SO-02 | (−4)·(1/2) | 2 · −8 · −7/2 | Hát Môn 25 TN3 |
| | | NEN-SO-03 | (−12) : (−4) | −3 · 48 · 1/3 | Chương Mỹ 24 TN2 |
| NEN:GOP | N_GOP | NEN-GOP-01 | x<sup>2</sup> + 2x + x<sup>2</sup> + 8x + 16 | cộng số mũ · quên hệ số 1 · gộp khác loại | Lương Thế Vinh 25 Bài 2a (dòng hướng dẫn chấm) |
| | | NEN-GOP-02 | 1 − 16x<sup>2</sup> + 7x<sup>2</sup> + 7 | sai dấu khi gộp · trừ ngược · cộng số mũ | Phan Chu Trinh 25 Bài I.1 (dòng hướng dẫn chấm) |
| | | NEN-GOP-03 | x<sup>2</sup> − 9 + x<sup>2</sup> − 6 | sai dấu hằng số · quên hệ số 1 · cộng số mũ | Thăng Long 25 Bài 1a |
| NEN:NGOAC | N_NGOAC | NEN-NGOAC-01 | −(xy<sup>3</sup> + x<sup>2</sup>y<sup>2</sup> + 1) | chỉ đổi dấu hạng tử đầu · giữ nguyên dấu · quên đổi dấu hạng tử cuối | Phan Chu Trinh 24 TN2 |
| | | NEN-NGOAC-02 | −(x<sup>2</sup> − y<sup>2</sup>) | chỉ đổi dấu đầu · giữ nguyên · chỉ đổi dấu sau | Phan Chu Trinh 24 Câu I.2 |
| | | NEN-NGOAC-03 | −(x<sup>3</sup> + 1) | như trên | Thực Nghiệm 26 Bài I.1b |
| NEN:PP | N_PP | NEN-PP-01 | 2(x + 3) | chỉ nhân hạng tử đầu · chỉ nhân hạng tử sau · cộng thay nhân | Hát Môn 25 Bài 2c |
| | | NEN-PP-02 | 6(x − 5) | chỉ nhân hạng tử đầu · sai dấu · chỉ nhân hạng tử sau | Nguyễn Trường Tộ 25 Bài 2b |
| | | NEN-PP-03 | 3x(x − 2) | chỉ nhân hạng tử đầu · mất biến · sai dấu | Việt Hưng 25 Bài 1c |
| NEN:BP | N_BP | NEN-BP-01 | (xy)<sup>2</sup> | chỉ bình phương một biến (2 mã) · nhân 2 thay bình phương | Phan Chu Trinh 24 Câu III.1 |
| | | NEN-BP-02 | (3y)<sup>2</sup> | không bình phương hệ số · nhân 2 · quên bình phương biến | Phan Chu Trinh 24 Câu III.1 |
| | | NEN-BP-03 | (−2)<sup>2</sup> | −4 · −2 · −1 | Phan Chu Trinh 24 Câu I.1 |

## Nguồn

**Chưa có câu gốc lớp 7 nguyên văn** (vấn đề mở 1).
- Em đã đọc 4 trang đề Toán 7 Hà Nội trên thcs.toanmath.com:
  - Trưng Vương, giữa HK1 2025–2026;
  - Ngọc Lâm, giữa HK1 2025–2026;
  - Nghĩa Tân, HK2 2025–2026;
  - Đống Đa, HK2 2023–2024.
- Trang chỉ hiện phần cuối đề (bài thực tế, hình), không có câu lũy thừa hay đa thức một biến. PDF không đọc được từ đây.

**Vì vậy 17/18 câu tách đúng một thao tác lớp 6–7 từ câu đề lớp 8 thật** trong `toan8/research/de.json` (`quan_he: phat-trien`, nguyên văn và URL của câu lớp 8).
- Thao tác nền được hỏi đúng ở chỗ em lớp 8 hay vấp. Ví dụ phương án nhiễu −2x<sup>5</sup>y<sup>2</sup> của đề Hát Môn chính là lỗi quên số mũ 1 ở NEN-LT-03.
- GOP-01, GOP-02 lấy đúng dòng trong hướng dẫn chấm của đề.

**NEN-SO-01 lấy từ đề lớp 6** (`toan6/research/de.json`), đúng như BRIEF cho phép.

## Đổi cho máy

**Ý biểu thức** (`alg`, `cham: "thu-gon"`):
- Gõ lại đề (ví dụ `2(x + 3)`, `x^2*x^3`, `−(x^3 + 1)`) bị máy báo `CHUA_THU_GON`, nên không ăn may.
- Mọi câu NGOAC chọn sao cho bỏ ngoặc xong là đã thu gọn, nên chỉ có một thao tác.
- Số mũ: trường máy chấm đọc dùng `^`, chỗ hiển thị dùng `<sup>` (như kc_nt).

**Ý số** (`ans`): SO-01…03 và BP-03 máy tính cầm tay bấm ra ngay. Với em dùng máy, các câu này chỉ đo "ra đúng kết quả" (ghi trong `kieu_hong`). Mỗi lỗi ra một số riêng.

## Kiểm tra

- `/tmp/t8-nt/nen.mjs`:
  - Ý biểu thức chấm bằng `gradeAlg`. Đáp án và mọi cách gõ được nhận đều ok, mỗi đáp án sai ra đúng mã, gõ lại đề ra `CHUA_THU_GON`.
  - Ý số chấm bằng bộ chấm ô số lớp 6 (`toY6`/`gradeY6`/`wrongInputs`).
  - Kết quả: 0 lỗi.
- `node --test toan8/web/test-adapt.mjs`: 7/8.
  - Test "hổng D1 vì lũy thừa" hỏng. Test lấy 6 câu sau D1 và chờ chỉ có D1, N_LT, N_SO.
  - Với ngân hàng này: D1 hỏi 2 câu, N_LT hổng hỏi 2 câu, N_SO qua hỏi 1 câu (ô gõ, không cần câu thứ hai), tổng 5 câu. Câu thứ 6 là H2.
  - Đây là giả định của test, không phải lỗi dữ liệu.

## Vấn đề mở

1. **Chưa có câu gốc lớp 7 nguyên văn.** Nếu cần, mở PDF đề lớp 7 (ví dụ đề HK2 có đa thức một biến) để thay câu nguồn; câu hỏi giữ nguyên.
2. **BP-01 và BP-02 cùng một câu gốc** (x<sup>2</sup>y<sup>2</sup> − 6xy<sup>2</sup> + 9y<sup>2</sup>). LT-01 và LT-03 cũng cùng một câu gốc.

## Vòng 5 (17/12, chị duyệt: đơn giản hoá)

| Câu | Trước | Sau |
|---|---|---|
| NEN-GOP-01 | x<sup>2</sup> + 2x + x<sup>2</sup> + 8x + 16 | x<sup>2</sup> + 2x + x<sup>2</sup> |
| NEN-GOP-02 | 1 − 16x<sup>2</sup> + 7x<sup>2</sup> + 7 | 5x<sup>2</sup> − 2x<sup>2</sup> + 1 |
| NEN-GOP-03 | x<sup>2</sup> − 9 + x<sup>2</sup> − 6 | x<sup>2</sup> − 2 + x<sup>2</sup> − 3 |
| NEN-NGOAC-01 | −(xy<sup>3</sup> + x<sup>2</sup>y<sup>2</sup> + 1) | −(x<sup>2</sup> + 2x − 1) |

Các câu còn lại đã đạt quy tắc (số nhỏ; SO và BP-03 có số âm hay phân số vì đó chính là thứ cần đo).

Kiểm tra (vòng 5):
- `/tmp/t8-nt/chkall.mjs` chấm 104 ý gõ của kc_dt, kc_nt, nen_dt, bai (biểu thức bằng `gradeAlg`, ô số bằng bộ chấm ô số): 0 lỗi.
- sympy xác nhận đáp án mọi câu mới.
- `node --test toan8/web/test-adapt.mjs`: 8/8.
- `node toan8/web/sim-adapt.mjs 200`: em vững 21,7 phút; em mất gốc đại số 17,3 phút; em rất mất gốc 16,7 phút.

Sửa bằng `/tmp/t8-nt/v5.py`, sửa thẳng JSON từ bản lưu `/tmp/t8-nt/v5bak/`. Các script dựng cũ (`build.mjs`, `nen.mjs`, `/tmp/t8-dt/build.py`, `/tmp/t8-bai/build.py`) không còn là nguồn: chạy lại sẽ mất sửa vòng 5.
