# Ngân hàng chẩn đoán · Câu I (BAI:CAU1) · soạn 14/12/2026

12 câu, mỗi câu đủ 3 ý (1 tính giá trị · 2 rút gọn `expr` · 3 ý phụ). 3 câu có thêm ý 2a "tìm ĐKXĐ".
File dữ liệu: `cau1.json`. Mọi đáp án đã được tự giải lại bằng script (xem `kiem_tra` từng câu): 0 sai, 0 trùng,
mọi chuỗi đáp án đọc được bằng `parseAns`/`parseExpr` của web.

## 1. Nguồn đã đọc

Đọc **ảnh trang đề gốc** (PDF trên thcs.toanmath.com, mục `/thcs-pdf/…`), không dùng lời giải AI, nên mọi trích dẫn là
**nguyên văn**. Có 26 đề có Câu I dạng "cho A, B chứa căn":

- **2026–2027 (6 đề trường):** Trưng Vương (KS tháng 12), Thành Công (KS tháng 11), Newton-Pascal (KS HK1), Ngọc Hà (KS tháng 11),
  Yên Nghĩa (KS tháng 11), Tây Hồ (KS tháng 11). Thêm 2 đề tham khảo của mathvn (Đề số 01 và số 6, theo cấu trúc Sở).
- **2025–2026, đề cuối HK1 thật (18 đề):** Giảng Võ, Ba Đình, Đống Đa, Hoàng Liệt, Tạ Quang Bửu, Nguyễn Du, Marie Curie,
  Chu Văn An, Trưng Vương, Hà Đông, Cụm chuyên môn 14, Cầu Diễn, Ngọc Lâm, Nguyễn Trường Tộ, Nhật Tân, Phúc Đồng, Tân Triều, Ngô Sĩ Liên.
  Cùng chương trình 2018, nên dùng được.
- **Không có câu dạng này:** Quảng Tân, Hoài Đức (KS 2026), Ái Mộ, Ngọc Thụy (2025). Các đề giữa HK1 2026–2027 cũng không có, vì
  lúc đó chưa học căn thức (đã kiểm Thiên Lộc, Lê Quý Đôn).
- Đề cuối HK1 2026–2027 của các trường chưa thi (18/12). Đề Dịch Vọng mới xem trang 1.

Danh sách đủ, có URL và ghi chú từng đề: `nguon_da_doc` trong `cau1.json`.

## 2. Ý 3 trong đề thật (đếm trên 26 đề)

| Dạng ý 3 | Số đề | Đề | Câu trong ngân hàng |
|---|---|---|---|
| P < a / ≤ / > kèm x nguyên / tự nhiên / nguyên tố (tất cả, nhỏ nhất, lớn nhất) | **11** | Thành Công, Ngọc Hà, Ba Đình, Hoàng Liệt, Marie Curie, Chu Văn An, Hà Đông, Cụm 14, Nhật Tân, Tân Triều, Ngô Sĩ Liên | 01 (nguyên), 02 (nguyên nhỏ nhất), 09 (nguyên tố), 10 (tự nhiên nhỏ nhất, có √P) |
| P = a (cả A.B = a, \|P\| = a) | 5 | Yên Nghĩa, Tây Hồ, Ngọc Lâm, Nguyễn Trường Tộ, Giảng Võ | 04 (bậc hai theo √x), 11 (\|P\| = a) |
| Giải BĐT ra tập nghiệm (P < a, P > 0, P ≤ f(x), \|P\| − P = 0) | 4 | Phúc Đồng, Đống Đa, Trưng Vương 2026, Trưng Vương 2025 | 03 (khoảng + loại điểm), 12 (về bình phương, nghiệm bị loại) |
| x nguyên / x thực để P nguyên (hoặc nguyên tố) | 3 | mathvn 01, Nguyễn Du (x thực), Cầu Diễn (Q nguyên tố) | 07 (x thực), 08 (x nguyên) |
| GTLN / GTNN | 2 | Newton-Pascal, mathvn 06 | 05 (đơn điệu, đạt tại x = 0), 06 (bình phương, đạt ở điểm trong) |
| Chứng minh BĐT (A/B > 2) | 1 | Tạ Quang Bửu | không đưa vào (không chấm được bằng đáp số) |

So với bảng ở THIET-KE-LAI-CHAN-DOAN mục 1 (đếm trên 22 đề 2026–2027, phần lớn dựng lại từ lời giải): đề thật cuối HK1 nghiêng
hẳn về **P < a kèm x nguyên/nguyên tố** (11/26). GTLN/GTNN ít hơn bảng cũ ước (2/26).

Những điều khác thấy trong đề thật:
- **Tất cả 26 đề đều ghi sẵn ĐKXĐ** ở Câu I. 9/26 đề có x > 0 (vì có √x ở mẫu), nhiều đề có ba điều kiện (x ≥ 0, x ≠ 4, x ≠ 9).
- P thường là **A.B, A:B, B:A** (19/26), ít khi là A − B.
- Ý 2 phần lớn là **"Chứng minh B = …"** (lộ kết quả). Ngân hàng đổi thành "Rút gọn" để đo được.
- Bẫy đối chiếu ĐK có thật trong đề: Chu Văn An (phải loại x = 1), Ngô Sĩ Liên (x ≥ 9 nhưng x ≠ 9, ra 10), Ba Đình (x > 9),
  Cụm 14 (loại x = 4), Phúc Đồng (loại 4 và 9 trong khoảng nghiệm).

## 3. Mười hai câu

| id | Gốc | Quan hệ | P | Ý 3 | Đáp số ý 3 | Bẫy chính |
|---|---|---|---|---|---|---|
| 01 | Chu Văn An 25 | đổi số | B/A | x nguyên, P < 1/3 | 0; 2 | không loại x = 1; quên bình phương; bỏ x = 0 |
| 02 | Ngô Sĩ Liên 25 | phát triển | D/C | nguyên nhỏ nhất, I ≤ 0 | 10 | 9 (không đối chiếu). **Ý 1 hỏi "khi \|x − 2\| = 2"**, phải loại x = 4 |
| 03 | Phúc Đồng 25 | đổi số | B:A | mọi x, P < 1/3 | x ≥ 0; x < 121/4; x ≠ 4; x ≠ 9 | quên loại 4 và 9; quên bình phương |
| 04 | Tây Hồ 26 | phát triển | A.B | A.B = 5 | 9 | nhận √x = −1/2. **ĐKXĐ x > 0** (√x ở mẫu). Ý 1 x = 3 + 2√2 → 2√2 |
| 05 | Newton-Pascal 26 | đổi số | P.Q | GTLN | 3/2 | lấy 1/2 (giới hạn); "không có GTLN" |
| 06 | mathvn 06 | phát triển | A.B | GTLN và x | 1/2; 9 | x = 3 (quên bình phương). **ĐKXĐ có số chia ≠ 0** → x > 0 |
| 07 | Nguyễn Du 25 | đổi số | A:B | x thực để M nguyên | 25; 9/4; 1/9 | dùng ước như x nguyên → chỉ 25 |
| 08 | mathvn 01 | phát triển | B:A | x nguyên để P nguyên | 1; 25 | không loại 9; thiếu ước âm; quên bình phương |
| 09 | Ngọc Hà 26 | đổi số | A.B | nguyên tố, P < 1/2 | 2; 3; 5; 7; 11; 13 | nhân chéo không xét dấu → "vô nghiệm". Ý 1 x = 7 − 4√3 → 5√3 − 9 (√(A²) = \|A\|) |
| 10 | Thành Công 26 | đổi số | A.B | tự nhiên nhỏ nhất, √P < 1/2 | 26 | 25 (dấu nghiêm ngặt), 6, 2. **ĐKXĐ x ≥ 0** (đối chứng với 04, 06) |
| 11 | Giảng Võ 25 | đổi số | A.B | \|P\| = 3/2 | 16/25 | bỏ dấu \|…\| (chỉ giải P = 3/2) → "vô nghiệm"; không loại √x = −16 |
| 12 | Trưng Vương 26 | đổi số | A.B | P ≤ 5 − √x | **không có giá trị nào** | x = 4 bị loại theo ĐKXĐ; biến đổi ngược chiều |

Các đáp án sai ở ý 1: hầu hết câu có mã NOSQRT (thay x vào chỗ √x). Ở ý 2, mỗi câu có 2 mã lấy từ các lỗi quy đồng hay gặp: DOI_DAU_MAU
(đổi 4 − x thành x − 4 mà không đổi dấu), PHAN_PHOI (nhân phân phối thiếu), DAU (bỏ ngoặc sai dấu), RUT_NHAM, QUY_DONG, NHAN_TU,
CHIA_NHAN.

## 4. Kiểu hỏng chính và cách chặn

- **Quên ĐKXĐ, quên một vài trường hợp, không đối chiếu** (người duyệt nhấn mạnh). Đo ở ba chỗ, mỗi chỗ một đáp số riêng:
  1. **Ghi ĐKXĐ:** 04 (√x ở mẫu → x > 0), 06 (số chia ≠ 0 → x > 0), 10 (x ≥ 0, không loại thừa x = 0). Có các mã STRICT, QUEN_CHIA,
     NOROOT, NODEN, THUA_DK, THUA_TU.
  2. **Đối chiếu khi thay giá trị:** 02 ý 1.
  3. **Đối chiếu nghiệm ở ý 3:** 01, 02, 03, 08, 12 (mã QUEN_DK). Riêng 12, đối chiếu xong thì không còn giá trị nào.
- **H2, lộ đáp án:** ý 2 hỏi "Rút gọn", không hỏi "Chứng minh B = …". Không câu nào nhắc "kết hợp điều kiện". Đáp số tránh số tròn
  (3/2, 1/2; 9, 26, 121/4, 5√3 − 9). Đáp số "không có giá trị nào" chỉ có ở câu 12.
- **H3, đổ lỗi sai mảnh:** ý 3 chỉ chấm khi ý 2 đúng (`need`, như bài hiện tại). Mỗi đáp án sai ứng với đúng một bước.
  Câu 06 hỏi thêm x đạt GTLN để tách lỗi quên bình phương khỏi lỗi đánh giá.
- **H6, lặp:** mười hai câu khác nhau ở cấu trúc P (A.B, A:B, B:A, B/A, D/C, P.Q), ở dạng ý 3 và ở bẫy.
  Các cặp gần nhau (01/09, 02/10, 05/06, 04/11, 07/08) đã ghi chỗ khác nhau trong `kieu_hong`.
- **Mảnh:** ý 1 → C1, ý 2a → C2, ý 2 → C5, ý 3 → C7. Riêng 02 ý 1 → C2, vì nó đo việc đối chiếu ĐK.

## 5. Vòng sửa 1 (sau kiểm tra chéo bằng agent giải mù)

- **CAU1-11 làm lại ý 3.** Bản đầu P = (√x + 5)/(√x + 2) luôn dương, nên dấu |P| chỉ để trang trí: bỏ đi vẫn ra x = 49. Nay
  A = (√x − 5)/√x, P = (√x − 5)/(√x + 2) đổi dấu được. Với |P| = 3/2, trường hợp P = 3/2 cho √x = −16 (loại), chỉ trường hợp
  P = −3/2 cho nghiệm x = 16/25. Em bỏ dấu giá trị tuyệt đối sẽ ra "vô nghiệm" (mã BO_TRI_TUYET_DOI). Ý 1 đổi đáp số theo: 1/6.
- **CAU1-02 ý 1 giữ nguyên** "khi x thoả mãn |x − 2| = 2". `da_doi` nay ghi rõ cách hỏi này không có trong 26 đề, và vì sao không dùng
  hai cách khác: "C khi x = 4" có hai cách hiểu, vì C vẫn xác định tại 4; "C khi x = 9" thì em chia cho 0 là thấy ngay.
- **chap_nhan đủ dạng tương đương** cho ý 3 dạng tập: đổi thứ tự, "x = a hoặc x = b", "{…}", "S = {…}". Riêng CAU1-03 có thêm
  bất đẳng thức kép "0 ≤ x < 121/4; x ≠ 4; x ≠ 9", số thập phân 30,25, "khác", "và". Script chuẩn hoá từng dạng rồi so bằng
  giá trị với dap_an: khớp hết. Bộ đọc hiện tại của web (node) cũng đọc được mọi chuỗi. Đã bỏ dạng "x ∈ {…}" vì bộ đọc chưa nhận.
- **Chị đã chốt giữ ý 2a (ĐKXĐ)** ở câu 04, 06, 10.

## 6. Chưa làm được / cần chị chốt

1. Ý 2a (ĐKXĐ) là phần phát triển (đề Hà Nội nào cũng ghi sẵn ĐKXĐ). **Chị đã chốt giữ.**
2. **Câu 03 cần web đọc bất đẳng thức kép** (người phối hợp đang sửa bộ đọc; bản node hiện tại đã đọc được mọi chuỗi trong chap_nhan). `parseAns` hiện không đọc được "0 ≤ x < 121/4; x ≠ 4; x ≠ 9", chỉ đọc
   "x ≥ 0; x < 121/4; x ≠ 4; x ≠ 9". Có hai cách: sửa parser, hoặc ghi hướng dẫn dưới ô. Chưa sửa thì **chưa nên bật câu 03**
   (em biết làm vẫn có thể bị chấm sai).
3. **Kiểu `two` (câu 06)** cần nhãn hai ô. Đã ghi trong trường `nhan_hai`, trường này không có trong khuôn BRIEF.
4. **Câu 02 ý 1** ("khi x thoả mãn |x − 2| = 2") không lấy từ đề Câu I nào trong 26 đề. Nó được dựng để đo lỗi thay giá trị mà không
   đối chiếu ĐK, đúng dòng biểu điểm Trưng Vương "Thay x = … (TMĐK)". Thấy lạ so với đề thật thì đổi về "x = 16".
5. **Câu 06 và 08 lấy gốc từ đề tham khảo của mathvn**, không phải đề trường. 26 đề trường chỉ có 1 câu GTLN và 1 câu "x nguyên để P
   nguyên" dễ đổi số. Câu 06 khó hơn mặt bằng (tương đương câu phân loại). Bài cần nhẹ thì ưu tiên 05.
6. **Không đưa vào:** "|P| − P = 0" (Trưng Vương 2025, đáp số "x = 0 hoặc x > 4" khó gõ) và "chứng minh A/B > 2" (Tạ Quang Bửu).
7. Đề cuối HK1 2026–2027 thi ngày 18/12. Sau ngày đó nên đếm lại dạng ý 3.
