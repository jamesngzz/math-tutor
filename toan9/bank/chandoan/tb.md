# Ngân hàng Phần 3 · Tìm lỗi trình bày (nhóm tb) · Toán 9 HK1 Hà Nội

Soạn ngày 2026-12-14. File gốc: `tb.json` (file này sinh từ JSON để đọc duyệt).

## Tóm tắt

| Loại | Tên | Số lời giải | Câu đề (HN) |
|---|---|---|---|
| 1 | Thiếu điều kiện (ĐKXĐ, điều kiện của ẩn) | 4 | II.1, II.1, II.2, II.2 |
| 2 | Không đối chiếu với điều kiện | 4 | I.1, I.3, II.1, II.2 |
| 3 | Thiếu kết luận, hoặc kết luận chưa trả lời câu hỏi | 5 | I.3, II.2, II.1, III, IV |
| 4 | Thiếu đơn vị, thiếu dấu ≈, hoặc làm tròn sai yêu cầu | 5 | III, II.2, III, III, III |
| 5 | Thiếu lý do, hoặc dùng điều chưa được chứng minh | 5 | I.3, IV, IV, IV, IV |
| 6 | Tính toán hoặc biến đổi sai | 5 | II.1, I.2, II.2, III, IV |
| 0 | Lời giải đủ điểm | 5 | I.2, II.1, II.2, III, IV |

Tổng 33 lời giải (28 có đúng một lỗi, 5 đủ điểm). Theo câu đề: I: 6, II.1: 6, II.2: 7, III: 7, IV: 7. Tất cả 33 câu lấy từ đề thật đọc nguyên văn (`do_tin_cay: nguyen-van`); 29 giữ nguyên câu đề, 4 phát triển (ghi rõ trong `da_doi`).

## Ranh giới 6 loại (trả lời comment vòng 1)

- Loại 1 vs 2: loại 1 = điều kiện không được viết ra hoặc viết thiếu/sai (đề KHÔNG cho sẵn); loại 2 = điều kiện đã có (đề cho hoặc em đã viết đúng) nhưng giá trị tìm được/giá trị thay vào không được kiểm. Đề có sẵn điều kiện thì không bao giờ là loại 1.
- Loại 2 vs 3: lời giải loại 3 luôn có dòng đối chiếu/kết hợp điều kiện; chỉ câu "Vậy …" thiếu hoặc trả lời sai đối tượng.
- Loại 1 vs 4 ở dòng gọi ẩn: loại 1 có đơn vị nhưng không có điều kiện; loại 4 có điều kiện nhưng không có đơn vị.
- Loại 4 vs 6: loại 4 là số đúng nhưng viết sai hình thức (≈, đơn vị, số chữ số làm tròn); loại 6 là con số/biểu thức sai.
- Loại 5 gồm cả bài đại số lẫn bài hình: (a) khẳng định không có lý do (ví dụ "P > 0 nên |P| = P" không giải thích vì sao P > 0, đúng dòng Giảng Võ "HS không chứng minh P > 0 trừ 0,25 đ"); (b) dùng điều đề không cho mà chưa chứng minh (nhìn hình thấy vuông, thấy bằng nhau).
- Loại 4 gồm cả làm tròn giữa chừng làm sai chữ số cuối (phép tính tự nó đúng); loại 6 gồm mọi sai về toán ở một dòng: tính, biến đổi, dùng sai tỉ số/công thức.
- Dòng sau dòng lỗi được tính đúng THEO dòng lỗi (hệ quả); không có lỗi thứ hai độc lập.

Quy ước vị trí lỗi: Số thứ tự dòng (đếm từ 1) chứa lỗi. Nếu thieu_dong = true thì lỗi là THIẾU HẲN một dòng, nằm ngay sau dòng dong_loi (với TB1-01: trước dòng 1). Các chỗ bấm được chấp nhận, cùng quy ước với web/src/trinhbay.js: "Lk" = dòng thứ k (đếm từ 0), "Gk" = khe sau dòng thứ k (G0 = trước dòng đầu).

### Vòng 2 (sau chấm mù của giáo viên-agent)
Chấm mù vòng 1: 27/28 lời giải có lỗi được bắt đúng một lỗi; 5 lời giải đủ điểm đúng là 0 lỗi; không bài nào ≥ 2 lỗi. Đã sửa:

| Vấn đề | Sửa |
|---|---|
| Lỗi quá nhẹ, giáo viên dễ dãi không trừ: TB1-01, TB2-01, TB3-04, TB4-01 | TB1-01 bỏ dòng thử lại (thiếu ĐKXĐ nên nghiệm cũng không được kiểm). TB2-01 đổi sang thay x = 0 vào P khi điều kiện là x > 0 (Ba Đình): dạng rút gọn vẫn ra 0 nhưng P không xác định. TB3-04 đổi sang khăn trải bàn (Newton-Pascal ý b): kết luận trả lời diện tích thay vì số tiền. TB4-01 đổi sang làm tròn giữa chừng (tan 32° ≈ 0,62 ra 36,6 thay vì 36,9). |
| TB4-01 trùng lỗi với TB4-02 | Kiểu "gọi ẩn thiếu đơn vị" (comment chị) chỉ còn ở TB4-02. Loại 4 bây giờ có 5 kiểu khác nhau: làm tròn giữa chừng, gọi ẩn thiếu đơn vị, thiếu ≈, làm tròn sai số chữ số, sai đơn vị. |
| TB1-02 xếp được cả loại 1 lẫn 2 | Đổi sang 60/x = 90/(x + 20) (Ái Mộ): ĐKXĐ thiếu x ≠ −20 nhưng nghiệm x = 40 đã đối chiếu và đúng, nên chỉ còn loại 1. |
| TB5-01 (đại số) có thuộc loại 5? | Giữ (đúng dòng Giảng Võ "HS không chứng minh P > 0 trừ 0,25 đ"); `quy_uoc` ghi rõ loại 5 gồm cả "khẳng định không có lý do" ở bài đại số. |
| Quá lộ/vô lý: TB6-05, TB6-04 | TB6-05: BC, AH đúng; tính góc lấy tan C = AC/AB ra 53° (thực ra là góc B; số hợp lý). TB6-04: đổi sang gương treo (Ba Đình): MA = OA · tan 30° ≈ 14 cm thay vì OA : tan 30° ≈ 43 cm (số cùng cỡ bán kính 25 cm, không vô lý ngay). |
| Hình | Mọi `hinh` theo khuôn `HINH.md` (diem, doan, duong_tron, cung, nhan, goc, vuong). Hình bài chứng minh không kí hiệu điều cần chứng minh; chỉ kí hiệu vuông góc khi đề cho (đường cao, HD ⊥ AB…), không kí hiệu góc vuông của tiếp tuyến; bỏ điểm I do lời giải dựng khỏi hình TB3-05. |

### Comment vòng 1 (chị) đã xử lý thế nào
| Comment | Xử lý |
|---|---|
| "thiếu điều kiện cơ mà? sao đề lại có điều kiện????" | Đề có sẵn điều kiện thì không bao giờ xếp loại 1; câu thay giá trị là loại 2 (TB2-01). Loại 1 chỉ khi điều kiện phải tự viết: ĐKXĐ của phương trình (TB1-01 thiếu hẳn, TB1-02 thiếu một mẫu) và điều kiện của ẩn (TB1-03, TB1-04). |
| "đây là thiếu kết luận đối chiếu điều kiện mà?" / thiếu kết luận trùng thiếu đối chiếu | Loại 2 = có điều kiện nhưng không kiểm giá trị. Lời giải loại 3 luôn có dòng đối chiếu đầy đủ, chỉ câu "Vậy …" trả lời sai đối tượng (x > 9 thay vì x = 10; số dãy thay vì tổng số ghế; "x ≥ 13" thay vì "ném ít nhất 13 quả"; diện tích thay vì số tiền; "IA = IB = IC = IO" thay vì "bốn điểm cùng thuộc đường tròn"). |
| Thiếu đơn vị ở chỗ gọi ẩn; thêm thiếu dấu ≈ | TB4-02 (gọi giá tiền thiếu "nghìn đồng"), TB4-03 (thiếu ≈ khi thay π ≈ 3,14, đúng dòng Trưng Vương). |
| Thiếu lý do lặp; cần hình, "nhìn ra 2 cạnh/2 góc bằng nhau nhưng đề không cho" | 4 họ hình, mỗi họ một câu: tiếp tuyến + đường kính (góc CMD = 90° nhìn hình), hai đường cao (góc BHF = góc BAE nhìn hình), nửa đường tròn + tiếp tuyến (I là trung điểm AC nhìn hình), tam giác vuông + hình chiếu (ADHE là hình chữ nhật không lý do); thêm TB5-01 ở Câu I. |
| Lời giải hệ phải đủ chuỗi giải | Mọi lời giải lập hệ viết đủ bước thế/cộng đại số (Ba Đình: "bấm máy tính ra kết quả luôn trừ 0,25đ"). |
| Lỗi tính toán thật, các câu khác nhau | Năm lỗi: phá ngoặc −5(2x − 1) (TB6-01), nhân (√x + 1)(√x + 3) thiếu hạng tử (TB6-02), chia 480 : 3 (TB6-03), rút ẩn ở mẫu từ tan (TB6-04), nhầm cạnh đối/kề (TB6-05). |

## Nguồn đã đọc

- [Đề kiểm tra học kì I Toán 9, Phòng VH-XH phường Giảng Võ (Hà Nội), đề chính thức, ngày 19/12/2025 (kèm hướng dẫn chấm)](https://thcs.toanmath.com/2025/12/de-hoc-ki-1-toan-9-nam-2025-2026-phuong-giang-vo-ha-noi.html) · nguyen-van. PDF ảnh 8 trang, đọc trực tiếp ảnh: đề + hướng dẫn chấm đầy đủ. Dòng trừ điểm: "HS không chứng minh P > 0 trừ 0,25 đ"; "Thay x = 9 (tmđk)"; "x = 7 (TMĐK)"; kết luận 0,25 riêng.
- [Đề kiểm tra học kỳ I lớp 9, Phòng VH-XH phường Ba Đình (Hà Nội), đề chính thức, ngày 18/12/2025 (kèm hướng dẫn chấm 9 trang)](https://thcs.toanmath.com/2025/12/de-hoc-ky-1-toan-9-nam-2025-2026-phuong-ba-dinh-ha-noi.html) · nguyen-van. PDF có chữ + đối chiếu ảnh. Hướng dẫn chấm chi tiết nhất: "Kết luận sai hoặc thiếu trừ 1 dấu “-”"; "Thiếu kết hợp ĐKXĐ trừ 1 dấu “-”"; gọi ẩn "thiếu điều kiện và đơn vị trừ 1 dấu “-”"; "Thiếu hoặc sai đơn vị từ 2 lần trừ 1 dấu “-”, sai 3 lần trừ 0,25đ"; "Không giải thích đại lượng 3x; 4y trừ 1 dấu “-”"; "Không đối chiếu kết quả với điều kiện trừ 1 dấu “-”"; "bấm máy tính ra kết quả luôn trừ 0,25đ"; "Làm tròn sai trừ 1 dấu “-”"; "Kết luận dùng sai từ “là” trừ 1 dấu “-”"; "Trên hình không vẽ trung điểm của MO thì trừ 1 dấu “-”".
- [Đề khảo sát chất lượng tháng 12 Toán 9, THCS Trưng Vương (Hà Nội), đề chính thức, ngày 03/12/2026 (kèm biểu điểm)](https://thcs.toanmath.com/thcs-pdf/de-khao-sat-toan-9-thang-12-nam-2026-truong-thcs-trung-vuong-ha-noi.pdf) · nguyen-van. PDF có chữ + ảnh: "Thay x = 9 (TMĐK) vào A: 0,25"; "Thử lại … (ktm) … (tm)"; "Hs không dùng dấu xấp xỉ: trừ 0,25đ"; "(Hs chỉ ghi dấu “=” không có điểm)"; kết luận 0,25.
- [Kiểm tra cuối học kì I Toán 9, THCS Ngô Sĩ Liên (phường Cửa Nam, Hà Nội), đề chính thức, ngày 25/12/2025 (kèm hướng dẫn chấm)](https://thcs.toanmath.com/2025/12/de-cuoi-hoc-ki-1-toan-9-nam-2025-2026-truong-thcs-ngo-si-lien-ha-noi.html) · nguyen-van. PDF có chữ: đề + hướng dẫn chấm (gọi ẩn 0,25, giải 0,5 "(tmđk)", kết luận 0,25; Câu IV từng bước).
- [Đề kiểm tra cuối kì I Toán 9, THCS Ngô Gia Tự (phường Việt Hưng, Hà Nội), mã đề 01, ngày 24/12/2025 (kèm hướng dẫn chấm)](https://thcs.toanmath.com/2026/01/de-cuoi-ki-1-toan-9-nam-2025-2026-truong-thcs-ngo-gia-tu-ha-noi.html) · nguyen-van. PDF có chữ: ma trận, đề, hướng dẫn chấm. Hướng dẫn chấm in nhầm "sin 10" ở câu máy bay 20° (kết quả 5847,6 vẫn đúng).
- [Đề kiểm tra cuối kỳ học kì I Toán 9, THCS Ái Mộ (phường Bồ Đề, Hà Nội), mã đề 902, ngày 25/12/2025 (kèm hướng dẫn chấm)](https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ki-1-toan-9-nam-2025-2026-truong-thcs-ai-mo-ha-noi.html) · nguyen-van. PDF có chữ: đề + hướng dẫn chấm (in nhầm đơn vị cm² ở câu con bò).
- [Đề kiểm tra giữa học kì I Toán 9, TH & THCS Đông Ngạc (Hà Nội), ngày 29/10/2026](https://thcs.toanmath.com/2026/10/de-giua-ki-1-toan-9-nam-2026-2027-truong-th-thcs-dong-ngac-ha-noi.html) · nguyen-van. Đề có chữ; lời giải là "lời giải tham khảo do AI & toanmath viết" nên chỉ dùng làm đối chiếu toán, không dùng làm biểu điểm.
- [Đề thi giữa học kỳ 1 Toán 9, Trường Thực nghiệm KHGD (Hà Nội), đề số 2](https://thcs.toanmath.com/2026/10/de-giua-hoc-ky-1-toan-9-nam-2026-2027-truong-thuc-nghiem-khgd-ha-noi.html) · nguyen-van. Đề có chữ; lời giải tham khảo AI, không có biểu điểm.
- [Đề khảo sát chất lượng học kì I Toán 9, Hệ thống giáo dục Newton-Pascal (Hà Nội), đề chính thức](https://thcs.toanmath.com/2026/11/de-hoc-ki-1-toan-9-nam-2026-2027-he-thong-giao-duc-newton-pascal-ha-noi.html) · nguyen-van. Đề là ảnh, đọc trực tiếp ảnh trang 1; lời giải tham khảo AI. URL trang dựng theo mẫu toanmath (đã tải được PDF thcs-pdf/… cùng tên).

Thêm (chỉ đọc để đếm dạng, không lấy câu): 15 đề ôn cuối kì 1 theo cấu trúc Sở HN (toanmath), khảo sát tháng 11 THCS Thành Công 2026 (lời giải AI, đề dạng ảnh).

## Dạng đề tìm thấy (9 đề lấy câu, đếm theo câu đề HN)
- Câu I: tính giá trị khi x = a (9/9 đề, luôn ghi "(TMĐK)" ở dòng thay số), chứng minh/rút gọn (9/9), ý 3: số nguyên nhỏ nhất (Ba Đình, Ngô Sĩ Liên), |P| = a (Giảng Võ), BPT P ≤ … (Trưng Vương), GTLN (Newton-Pascal).
- Câu II.1: PT chứa ẩn ở mẫu có loại nghiệm (Đông Ngạc, Thực nghiệm, Ái Mộ, Giảng Võ), BPT có mẫu (Giảng Võ, Đông Ngạc, Ngô Gia Tự), BPT lời văn (Thực nghiệm, Newton-Pascal).
- Câu II.2: làm chung (Ngô Sĩ Liên, Ái Mộ, Đông Ngạc), giảm giá % (Đông Ngạc), vượt mức % (Ngô Gia Tự), chuyển động (Ái Mộ, Ngô Sĩ Liên), năng suất (Ba Đình, Newton-Pascal), chở hàng (Giảng Võ), sắp xếp ghế (Trưng Vương), vé (Thực nghiệm).
- Câu III: lượng giác (tàu ngầm, máy bay, hải đăng, tháp, gương treo tiếp tuyến), hình quạt/vành khuyên/khăn bàn/bò gặm cỏ.
- Câu IV: hai tiếp tuyến (Giảng Võ, Ba Đình, Ngô Sĩ Liên, Ngô Gia Tự, Newton-Pascal), hai đường cao (Trưng Vương), tam giác vuông + đường cao (Đông Ngạc, Thực nghiệm), nửa đường tròn + tiếp tuyến (Ái Mộ).

## Những dòng trình bày bị trừ điểm trong hướng dẫn chấm thật
| Việc | Nguồn | Loại |
|---|---|---|
| ĐKXĐ trước khi khử mẫu | Giảng Võ I.1b (trong 0,25) | 1 |
| Gọi ẩn thiếu điều kiện và đơn vị: trừ 1 dấu "-" | Ba Đình III | 1 / 4 |
| Thay x = a (TMĐK) | Trưng Vương II.1 (0,25 riêng), Ba Đình, Giảng Võ, Ngô Gia Tự, Ngô Sĩ Liên | 2 |
| Không đối chiếu kết quả với điều kiện; thiếu kết hợp ĐKXĐ | Ba Đình III, II.3 | 2 |
| Kết luận sai hoặc thiếu: trừ 1 dấu "-"; kết luận 0,25 riêng | Ba Đình I.2; Trưng Vương, Ngô Sĩ Liên, Giảng Võ | 3 |
| Không dùng dấu xấp xỉ: trừ 0,25 | Trưng Vương IV.1a | 4 |
| Làm tròn sai; thiếu/sai đơn vị từ 2 lần | Ba Đình IV.1, III | 4 |
| Không chứng minh P > 0: trừ 0,25 | Giảng Võ II.3 | 5 |
| Không giải thích đại lượng 3x, 4y | Ba Đình III | 5 (chưa dùng) |
| Bấm máy ra nghiệm hệ: trừ 0,25 | Ba Đình III | (lý do mọi lời giải hệ viết đủ chuỗi) |

## Kiểu hỏng chính đã chặn
- H1 (hai lỗi trong một lời giải): mỗi lời giải đúng một chỗ sai; các dòng sau chỉ là hệ quả của dòng sai. `loc` cho phép bấm nhiều chỗ khi lỗi "lan" (ví dụ dòng tìm ra x và dòng kết luận).
- H1 (chồng loại): ranh giới 1/2, 2/3, 1/4, 4/6 ở trên; mỗi lời giải đã đối chiếu với các loại lân cận (`kieu_hong`).
- H2: có 5 lời giải đủ điểm, trong đó có "chỗ trông như sai" làm đúng (đổi dấu 4 − x, đổi chiều BPT, π giữ đến cuối, bài hình đủ lý do) để em không mặc định "có lỗi". Hình không đánh dấu điều cần chứng minh.
- H4: mỗi câu đề HN có ít nhất 5 lời giải; có BPT lời văn, vành khuyên, hình quạt, 5 họ hình.
- H6: trong cùng một loại không có hai câu cùng đề, cùng kiểu lỗi.

## Chưa làm được / cần chị xem
- Loại 1 chỉ có 4 câu và đều ở Câu II (Câu I, III, IV không có chỗ em phải tự nêu điều kiện: đề Câu I luôn cho sẵn ĐKXĐ; Câu III/IV thì hướng dẫn chấm không đòi điều kiện). Loại 2 có 4 câu (không có ở III, IV vì cùng lý do).
- TB1-03, TB1-04: lời giải vẫn kiểm cụ thể ("số nguyên dương", "lớn hơn 4") dù chưa viết điều kiện, để chỉ có một lỗi. TB1-01 (vòng 2) bỏ hẳn bước kiểm: coi "không có (TMĐK)" là hệ quả của thiếu ĐKXĐ, không phải lỗi thứ hai.
- Chỉ còn TB1-01 là lỗi "thiếu hẳn dòng" (khe trước dòng 1, chấp nhận cả dòng 1).
- TB2-01 hỏi giá trị tại x = 0 nằm ngoài điều kiện: đề thật ít hỏi kiểu này (là câu phát triển); nếu chị thấy "lộ bẫy" quá thì đổi giá trị.
- Đề Đông Ngạc, Thực nghiệm, Newton-Pascal chỉ có lời giải tham khảo do AI viết (không có biểu điểm): chỉ lấy câu đề, cách trình bày theo biểu điểm của các trường khác.
- Biểu điểm Ba Đình trừ theo "dấu “-”" (4 dấu = 0,25 điểm theo thông lệ, văn bản không ghi rõ).
- Đề thi chung ngày 18/12/2026 chưa có; nên đối chiếu hướng dẫn chấm của Sở sau ngày thi.

## Từng lời giải

### TB1-01 · loại 1 (Thiếu điều kiện (ĐKXĐ, điều kiện của ẩn)) · Câu II.1 · pt-an-o-mau-khong-dkxd
Nguồn: Đề kiểm tra học kì I Toán 9, Phòng VH-XH phường Giảng Võ (Hà Nội), đề chính thức, ngày 19/12/2025 (kèm hướng dẫn chấm), câu Bài I.1b ([link](https://thcs.toanmath.com/2025/12/de-hoc-ki-1-toan-9-nam-2025-2026-phuong-giang-vo-ha-noi.html), nguyen-van). Quan hệ: giu-nguyen. Giữ nguyên câu đề. Lời giải theo các bước của hướng dẫn chấm Giảng Võ, bỏ dòng "ĐKXĐ: x ≠ −1; x ≠ 2" (vì không có điều kiện nên cũng không có "(TMĐK)").

**Đề:** Giải phương trình (2)/(x + 1) = (3x − 11)/((x + 1)(x − 2)).

1. Quy đồng mẫu hai vế: (2(x − 2))/((x + 1)(x − 2)) = (3x − 11)/((x + 1)(x − 2)) ◀ **thiếu dòng trước**
2. Suy ra 2(x − 2) = 3x − 11
3. ⇔ 2x − 4 = 3x − 11 ⇔ x = 7.
4. Vậy phương trình có nghiệm x = 7.

- Sửa: Trước khi quy đồng, khử mẫu phải viết "ĐKXĐ: x ≠ −1; x ≠ 2", và ghi "x = 7 (TMĐK)" khi tìm ra nghiệm.
- Vì sao: Phương trình chứa ẩn ở mẫu mà không nêu ĐKXĐ: khử mẫu khi chưa có điều kiện là biến đổi không tương đương, và vì không có điều kiện nên nghiệm x = 7 cũng không được kiểm. Hướng dẫn chấm Giảng Võ để dòng "ĐKXĐ: x ≠ −1; x ≠ 2" trong 0,25 điểm đầu. Gốc lỗi là thiếu điều kiện (loại 1); việc không ghi "(TMĐK)" là hệ quả, không tính là lỗi thứ hai.
- Biểu điểm: Giảng Võ HK1 2025-2026, Bài I.1b (0,5đ): "ĐKXĐ: x ≠ −1; x ≠ 2 … quy đồng" 0,25; "2x − 4 = 3x − 11, x = 7 (TMĐK), Vậy …" 0,25.
- Chấp nhận bấm: G0, L0
- Kiểm: Kiểm bằng sympy trong /tmp (chk.py): solve(2/(x+1) = (3x−11)/((x+1)(x−2))) = [7]; 2(x−2) = 3x − 11 ⇔ x = 7 đúng.

### TB1-02 · loại 1 (Thiếu điều kiện (ĐKXĐ, điều kiện của ẩn)) · Câu II.1 · pt-an-o-mau-dkxd-thieu-truong-hop
Nguồn: Đề kiểm tra cuối kỳ học kì I Toán 9, THCS Ái Mộ (phường Bồ Đề, Hà Nội), mã đề 902, ngày 25/12/2025 (kèm hướng dẫn chấm), câu Bài I.2 ([link](https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ki-1-toan-9-nam-2025-2026-truong-thcs-ai-mo-ha-noi.html), nguyen-van). Quan hệ: giu-nguyen. Giữ nguyên câu đề. ĐKXĐ viết thiếu x ≠ −20; nghiệm x = 40 không phụ thuộc chỗ thiếu, nên lỗi chỉ có một cách xếp (loại 1).

**Đề:** Giải phương trình 60/x = (90)/(x + 20).

1. ĐKXĐ: x ≠ 0. ◀ **lỗi**
2. Khử mẫu: 60(x + 20) = 90x
3. ⇔ 60x + 1200 = 90x ⇔ 30x = 1200 ⇔ x = 40 (thoả mãn ĐKXĐ).
4. Vậy phương trình có nghiệm x = 40.

- Sửa: ĐKXĐ: x ≠ 0; x ≠ −20 (cả hai mẫu x và x + 20 đều phải khác 0).
- Vì sao: Điều kiện xác định viết thiếu mẫu x + 20. Nghiệm x = 40 vẫn đúng và đã được đối chiếu, nên không có lỗi "không đối chiếu" (loại 2); lỗi duy nhất là điều kiện viết thiếu. Hướng dẫn chấm Ái Mộ: "ĐKXĐ: x ≠ 0; x ≠ −20" 0,25.
- Biểu điểm: Ái Mộ CK1 2025-2026, Bài I.2 (0,5đ): "ĐKXĐ: x ≠ 0; x ≠ −20" 0,25; "60(x + 20) = 90x, x = 40 (TM), Vậy …" 0,25.
- Chấp nhận bấm: L0
- Kiểm: Kiểm bằng sympy trong /tmp (chk.py): solve(60/x = 90/(x + 20)) = [40]; 60·60 = 3600 = 90·40.

### TB1-03 · loại 1 (Thiếu điều kiện (ĐKXĐ, điều kiện của ẩn)) · Câu II.2 · lap-he-goi-an-khong-dieu-kien
Nguồn: Đề kiểm tra học kì I Toán 9, Phòng VH-XH phường Giảng Võ (Hà Nội), đề chính thức, ngày 19/12/2025 (kèm hướng dẫn chấm), câu Bài III ([link](https://thcs.toanmath.com/2025/12/de-hoc-ki-1-toan-9-nam-2025-2026-phuong-giang-vo-ha-noi.html), nguyen-van). Quan hệ: giu-nguyen. Giữ nguyên câu đề. Lời giải theo hướng dẫn chấm, viết đủ chuỗi giải hệ (hướng dẫn chấm chỉ ghi "Giải hệ … tìm x = 13, y = 7"), bỏ điều kiện ở dòng gọi ẩn (vẫn có đơn vị "xe").

**Đề:** Giải bài toán bằng cách lập hệ phương trình: Trong một chuyến đi ủng hộ đồng bào miền Trung chịu ảnh hưởng bởi bão lũ, một tổ chức từ thiện đã thuê 20 chiếc xe để vận chuyển hàng hóa cứu trợ. Tổ chức đó thuê hai loại phương tiện: xe tải lớn có thể chở được tối đa 7 tấn và xe bán tải có thể chở được tối đa 3 tấn mỗi xe. Biết rằng các xe đều chở tối đa khối lượng hàng cho phép và sau một chuyến vận chuyển, số hàng cứu trợ được chở đi là 112 tấn. Hỏi tổ chức đã thuê bao nhiêu chiếc xe mỗi loại?

1. Gọi số xe tải lớn là x (xe), số xe bán tải là y (xe). ◀ **lỗi**
2. Tổ chức đã thuê tổng cộng 20 chiếc xe nên ta có phương trình: x + y = 20 (1).
3. Xe tải lớn chở được 7x (tấn), xe bán tải chở được 3y (tấn). Số hàng cứu trợ được chở đi là 112 tấn nên ta có phương trình: 7x + 3y = 112 (2).
4. Từ (1) và (2) ta có hệ phương trình: { x + y = 20 ; 7x + 3y = 112 }
5. Từ (1) suy ra y = 20 − x. Thay vào (2): 7x + 3(20 − x) = 112 ⇔ 7x + 60 − 3x = 112 ⇔ 4x = 52 ⇔ x = 13.
6. Suy ra y = 20 − 13 = 7.
7. Ta thấy x = 13 và y = 7 đều là số nguyên dương.
8. Vậy tổ chức đã thuê 13 xe tải lớn và 7 xe bán tải.

- Sửa: Gọi số xe tải lớn là x (xe), số xe bán tải là y (xe) (x, y ∈ ℕ*; x, y < 20).
- Vì sao: Khi gọi ẩn phải nêu điều kiện của ẩn: số xe là số nguyên dương. Hướng dẫn chấm Giảng Võ: "Gọi số xe tải lớn là x (xe, x ∈ ℕ*)" trong 0,25 điểm đầu. Dòng gọi ẩn đã có đơn vị nên đây là thiếu điều kiện (loại 1), không phải thiếu đơn vị (loại 4).
- Biểu điểm: Giảng Võ HK1 2025-2026, Bài III: "Gọi số xe tải lớn là x (xe, x ∈ ℕ*); Số xe bán tải là y (xe, y ∈ ℕ*)" 0,25. Ba Đình HK1 2025-2026, Bài III: "thiếu điều kiện và đơn vị trừ 1 dấu “-”".
- Chấp nhận bấm: L0
- Kiểm: Kiểm bằng sympy trong /tmp (chk.py): solve(x + y = 20, 7x + 3y = 112) = {x: 13, y: 7}; 7·13 + 3·7 = 112.

### TB1-04 · loại 1 (Thiếu điều kiện (ĐKXĐ, điều kiện của ẩn)) · Câu II.2 · lam-chung-goi-an-khong-dieu-kien
Nguồn: Kiểm tra cuối học kì I Toán 9, THCS Ngô Sĩ Liên (phường Cửa Nam, Hà Nội), đề chính thức, ngày 25/12/2025 (kèm hướng dẫn chấm), câu Bài 2.1 ([link](https://thcs.toanmath.com/2025/12/de-cuoi-hoc-ki-1-toan-9-nam-2025-2026-truong-thcs-ngo-si-lien-ha-noi.html), nguyen-van). Quan hệ: giu-nguyen. Giữ nguyên câu đề. Lời giải theo hướng dẫn chấm Ngô Sĩ Liên, viết đủ các bước giải, bỏ điều kiện ở dòng gọi ẩn.

**Đề:** Giải bài toán bằng cách lập hệ phương trình: Hai nhóm họa sĩ được giao nhiệm vụ vẽ một bức tranh bích họa lớn trang trí tường rào trường học. Nếu cả hai nhóm cùng làm thì sau 4 ngày sẽ hoàn thành bức tranh. Tuy nhiên, trên thực tế, hai nhóm chỉ làm chung được 2 ngày thì nhóm I phải chuyển đi làm việc khác. Nhóm II tiếp tục làm một mình trong 6 ngày nữa thì hoàn thành nốt phần việc còn lại. Hỏi nếu làm riêng ngay từ đầu, mỗi nhóm mất bao nhiêu ngày để hoàn thành bức tranh?

1. Gọi thời gian nhóm I và nhóm II làm một mình xong bức tranh lần lượt là x, y (ngày). ◀ **lỗi**
2. Mỗi ngày nhóm I làm được 1/x (bức tranh), nhóm II làm được 1/y (bức tranh). Hai nhóm cùng làm thì sau 4 ngày xong nên ta có phương trình: 1/x + 1/y = 1/4 (1).
3. Hai nhóm làm chung 2 ngày được 2 · 1/4 = 1/2 (bức tranh), nhóm II làm tiếp 6 ngày được 6/y (bức tranh) thì xong nên ta có phương trình: 1/2 + 6/y = 1 (2).
4. Từ (2): 6/y = 1/2 ⇔ y = 12.
5. Thay y = 12 vào (1): 1/x = 1/4 − 1/12 = 3/12 − 1/12 = 2/12 = 1/6 ⇔ x = 6.
6. Ta thấy x = 6 và y = 12 đều lớn hơn 4.
7. Vậy nếu làm riêng ngay từ đầu, nhóm I mất 6 ngày, nhóm II mất 12 ngày để hoàn thành bức tranh.

- Sửa: Gọi thời gian nhóm I và nhóm II làm một mình xong bức tranh lần lượt là x, y (ngày) (x > 4, y > 4). (Hướng dẫn chấm Ngô Sĩ Liên chấp nhận x, y > 0.)
- Vì sao: Dòng gọi ẩn có đơn vị "ngày" nhưng không nêu điều kiện của ẩn. Hướng dẫn chấm Ngô Sĩ Liên cho 0,25 điểm dòng "Gọi … là x, y (ngày) (x, y > 0)".
- Biểu điểm: Ngô Sĩ Liên CK1 2025-2026, Bài 2a: "Gọi thời gian Nhóm I và Nhóm II làm một mình xong bức tranh là x, y (ngày) (x, y > 0)" 0,25; "Giải ra được x = 6 và y = 12 (tmđk)" 0,5; "Kết luận" 0,25.
- Chấp nhận bấm: L0
- Kiểm: Kiểm bằng sympy trong /tmp (chk.py): solve(1/a + 1/b = 1/4, 2(1/a + 1/b) + 6/b = 1) = (6, 12); 1/4 − 1/12 = 1/6.

### TB2-01 · loại 2 (Không đối chiếu với điều kiện) · Câu I.1 · thay-gia-tri-khong-tmdk
Nguồn: Đề kiểm tra học kỳ I lớp 9, Phòng VH-XH phường Ba Đình (Hà Nội), đề chính thức, ngày 18/12/2025 (kèm hướng dẫn chấm 9 trang), câu Bài II ([link](https://thcs.toanmath.com/2025/12/de-hoc-ky-1-toan-9-nam-2025-2026-phuong-ba-dinh-ha-noi.html), nguyen-van). Quan hệ: phat-trien. Giữ A, B, điều kiện và P = A : B của đề; đổi ý tính giá trị sang tính P tại x = 0, giá trị nằm ngoài điều kiện x > 0 (B có mẫu √x) nhưng thay vào dạng rút gọn của P vẫn "ra số", nên lỗi không đối chiếu thấy rõ.

**Đề:** Cho A = (√x + 2)/(√x − 3) và B = (√x + 2)/(√x) với x > 0; x ≠ 9. Cho P = A : B, rút gọn được P = (√x)/(√x − 3). Tính giá trị của P khi x = 0.

1. Thay x = 0 vào biểu thức P, ta được: ◀ **lỗi**
2. P = (√0)/(√0 − 3) = (0)/(−3) = 0.
3. Vậy P = 0 khi x = 0.

- Sửa: x = 0 không thoả mãn điều kiện x > 0 (B có mẫu √x bằng 0) nên P không xác định tại x = 0.
- Vì sao: Phải đối chiếu giá trị được thay với điều kiện của bài trước khi thay. x = 0 vi phạm x > 0, nên không tính được P; thay vào dạng rút gọn vẫn ra 0 là bẫy. Biểu điểm Trưng Vương cho riêng 0,25 dòng "Thay x = 9 (TMĐK) vào A"; ở đây bỏ bước đối chiếu dẫn tới kết quả sai.
- Biểu điểm: Trưng Vương KS 12/2026, Bài II.1: "Thay x = 9 (TMĐK) vào A" 0,25. Ba Đình Bài II.1: "Thay x = 25 (TMĐK) vào biểu thức A" 0,25.
- Chấp nhận bấm: L0, G0, L2
- Kiểm: Tay: x = 0 vi phạm x > 0; B = (√x + 2)/√x không xác định tại 0; công thức rút gọn cho 0/(−3) = 0.

### TB2-02 · loại 2 (Không đối chiếu với điều kiện) · Câu I.3 · tim-x-de-P-bang-a-nhan-x-ngoai-dk
Nguồn: Đề kiểm tra cuối kì I Toán 9, THCS Ngô Gia Tự (phường Việt Hưng, Hà Nội), mã đề 01, ngày 24/12/2025 (kèm hướng dẫn chấm), câu Câu II ([link](https://thcs.toanmath.com/2026/01/de-cuoi-ki-1-toan-9-nam-2025-2026-truong-thcs-ngo-gia-tu-ha-noi.html), nguyen-van). Quan hệ: phat-trien. Đề gốc chỉ có ý 1, 2. Thêm ý I.3 dạng "Tìm x để B = a" (dạng gặp ở 5/22 đề) trên chính biểu thức B đã rút gọn; chọn a = 3/2 để nghiệm √x = 3 rơi đúng vào giá trị bị loại x = 9.

**Đề:** Cho biểu thức B = (3√x)/(√x + 3) với x > 0, x ≠ 9. Tìm x để B = 3/2.

1. B = 3/2 ⇔ (3√x)/(√x + 3) = 3/2
2. ⇔ 2 · 3√x = 3(√x + 3) (vì √x + 3 > 0)
3. ⇔ 6√x = 3√x + 9 ⇔ 3√x = 9 ⇔ √x = 3 ⇔ x = 9. ◀ **lỗi**
4. Vậy x = 9 thì B = 3/2.

- Sửa: x = 9 không thoả mãn điều kiện x ≠ 9 nên loại. Vậy không có giá trị nào của x để B = 3/2.
- Vì sao: Tìm được x = 9 nhưng không đối chiếu với điều kiện x > 0, x ≠ 9 của đề. Kết luận sai là hệ quả của việc không đối chiếu. Biểu điểm Trưng Vương (ý 3) và Giảng Võ (ý 3) đều ghi "(tm)/(tmđk)" cạnh giá trị tìm được.
- Biểu điểm: Giảng Võ HK1 2025-2026, Bài II.3: "√x = 11/2 ⇒ x = 121/4 (tmđk). Vậy x = 121/4" 0,25. Trưng Vương KS 12/2026, Bài II.3: "⇔ x = 1 (tm)" 0,25.
- Chấp nhận bấm: L2, G3, L3
- Kiểm: Kiểm bằng sympy trong /tmp (chk.py): solve(3√x/(√x + 3) = 3/2) = [9] (sympy không biết ĐK), x = 9 vi phạm x ≠ 9 ⇒ vô nghiệm.

### TB2-03 · loại 2 (Không đối chiếu với điều kiện) · Câu II.1 · pt-an-o-mau-giu-nghiem-ngoai-lai
Nguồn: Đề thi giữa học kỳ 1 Toán 9, Trường Thực nghiệm KHGD (Hà Nội), đề số 2, câu Bài I.4 ([link](https://thcs.toanmath.com/2026/10/de-giua-hoc-ky-1-toan-9-nam-2026-2027-truong-thuc-nghiem-khgd-ha-noi.html), nguyen-van). Quan hệ: giu-nguyen. Giữ nguyên câu đề. Lời giải có ĐKXĐ đúng nhưng nhận cả hai giá trị tìm được.

**Đề:** Giải phương trình (x)/(x − 3) + (x² − 5x)/(x² − 9) = (x − 1)/(x + 3).

1. ĐKXĐ: x ≠ 3; x ≠ −3.
2. Quy đồng mẫu x² − 9 = (x − 3)(x + 3) rồi khử mẫu: x(x + 3) + x² − 5x = (x − 1)(x − 3)
3. ⇔ x² + 3x + x² − 5x = x² − 4x + 3 ⇔ 2x² − 2x = x² − 4x + 3 ⇔ x² + 2x − 3 = 0
4. ⇔ x² − x + 3x − 3 = 0 ⇔ x(x − 1) + 3(x − 1) = 0 ⇔ (x − 1)(x + 3) = 0 ⇔ x = 1 hoặc x = −3. ◀ **lỗi**
5. Vậy phương trình có tập nghiệm S = {1; −3}.

- Sửa: x = 1 (thoả mãn ĐKXĐ); x = −3 (không thoả mãn ĐKXĐ, loại). Vậy phương trình có nghiệm x = 1.
- Vì sao: ĐKXĐ đã viết đúng (x ≠ ±3) nhưng giá trị tìm được không được đối chiếu, nên giữ lại x = −3 làm mẫu bằng 0. Khác TB1-02: ở đây điều kiện đúng, chỉ thiếu bước đối chiếu.
- Biểu điểm: Giảng Võ, Bài I.1b: "x = 7 (TMĐK)" nằm trong 0,25 cuối. Lời giải tham khảo đề Thực nghiệm: "x = 1 (thỏa mãn) hoặc x = −3 (không thỏa mãn ĐKXĐ)".
- Chấp nhận bấm: L3, G4, L4
- Kiểm: Kiểm bằng sympy trong /tmp (chk.py): expand x(x+3) + x² − 5x = 2x² − 2x; (x−1)(x−3) = x² − 4x + 3; solve(phương trình gốc) = [1].

### TB2-04 · loại 2 (Không đối chiếu với điều kiện) · Câu II.2 · lap-he-khong-doi-chieu-ket-qua
Nguồn: Đề kiểm tra học kỳ I lớp 9, Phòng VH-XH phường Ba Đình (Hà Nội), đề chính thức, ngày 18/12/2025 (kèm hướng dẫn chấm 9 trang), câu Bài III ([link](https://thcs.toanmath.com/2025/12/de-hoc-ky-1-toan-9-nam-2025-2026-phuong-ba-dinh-ha-noi.html), nguyen-van). Quan hệ: giu-nguyen. Giữ nguyên câu đề. Lời giải theo đúng hướng dẫn chấm Ba Đình (cả điều kiện x > 100), chỉ bỏ "(TM)" sau giá trị tìm được.

**Đề:** Giải bài toán bằng cách lập hệ phương trình: Trong một xưởng có hai chiếc máy sản xuất cốc giấy. Mỗi giờ máy thứ nhất làm được nhiều hơn máy thứ hai 100 chiếc cốc giấy. Nếu máy thứ nhất làm trong 3 giờ và máy thứ hai làm trong 4 giờ thì cả hai máy làm được 1700 cốc giấy. Hỏi mỗi giờ mỗi máy làm được bao nhiêu chiếc cốc giấy?

1. Gọi số chiếc cốc giấy mỗi giờ máy thứ nhất và máy thứ hai làm được lần lượt là x, y (chiếc) (x, y ∈ ℕ*, x > 100).
2. Mỗi giờ máy thứ nhất làm được nhiều hơn máy thứ hai 100 chiếc nên ta có phương trình: x − y = 100 (1).
3. Số cốc máy thứ nhất làm trong 3 giờ là 3x (chiếc), số cốc máy thứ hai làm trong 4 giờ là 4y (chiếc). Cả hai máy làm được 1700 chiếc nên ta có phương trình: 3x + 4y = 1700 (2).
4. Từ (1) và (2) ta có hệ phương trình: { x − y = 100 ; 3x + 4y = 1700 }
5. Từ (1) suy ra x = 100 + y. Thay vào (2): 3(100 + y) + 4y = 1700 ⇔ 300 + 3y + 4y = 1700 ⇔ 7y = 1400 ⇔ y = 200.
6. Suy ra x = 100 + 200 = 300. ◀ **lỗi**
7. Vậy mỗi giờ máy thứ nhất làm được 300 chiếc cốc, máy thứ hai làm được 200 chiếc cốc.

- Sửa: y = 200 (thoả mãn), x = 300 (thoả mãn điều kiện x, y ∈ ℕ*, x > 100).
- Vì sao: Đã nêu điều kiện x, y ∈ ℕ*, x > 100 nhưng tìm ra x, y không đối chiếu lại. Hướng dẫn chấm Ba Đình ghi rõ: "Không đối chiếu kết quả với điều kiện trừ 1 dấu “-”".
- Biểu điểm: Ba Đình HK1 2025-2026, Bài III: "y = 200 (TM), x = 300 (TM)"; "Không đối chiếu kết quả với điều kiện trừ 1 dấu “-”"; "Yêu cầu HS phải giải hệ phương trình đầy đủ. Nếu HS bấm máy tính ra kết quả luôn trừ 0,25đ".
- Chấp nhận bấm: L4, L5, G6
- Kiểm: Kiểm bằng sympy trong /tmp (chk.py): solve(x − y = 100, 3x + 4y = 1700) = {x: 300, y: 200}.

### TB3-01 · loại 3 (Thiếu kết luận, hoặc kết luận chưa trả lời câu hỏi) · Câu I.3 · so-nguyen-nho-nhat-ket-luan-bang-mien
Nguồn: Đề kiểm tra học kỳ I lớp 9, Phòng VH-XH phường Ba Đình (Hà Nội), đề chính thức, ngày 18/12/2025 (kèm hướng dẫn chấm 9 trang), câu Bài II.3 ([link](https://thcs.toanmath.com/2025/12/de-hoc-ky-1-toan-9-nam-2025-2026-phuong-ba-dinh-ha-noi.html), nguyen-van). Quan hệ: giu-nguyen. Thay B bằng dạng đã chứng minh ở ý 2 (B = (√x + 2)/√x) để câu chỉ đo ý 3. Lời giải theo đúng hướng dẫn chấm Ba Đình (có dòng kết hợp ĐKXĐ), dừng ở "x > 9".

**Đề:** Cho A = (√x + 2)/(√x − 3) và B = (√x + 2)/(√x) với x > 0; x ≠ 9. Cho P = A : B. Tìm số nguyên x nhỏ nhất để 2P > 1.

1. P = A : B = (√x + 2)/(√x − 3) : (√x + 2)/(√x) = (√x + 2)/(√x − 3) · (√x)/(√x + 2) = (√x)/(√x − 3).
2. 2P > 1 ⇔ (2√x)/(√x − 3) − 1 > 0 ⇔ (√x + 3)/(√x − 3) > 0.
3. Vì √x + 3 > 0 với mọi x > 0 nên √x − 3 > 0 ⇔ √x > 3 ⇔ x > 9.
4. Kết hợp với ĐKXĐ ta được x > 9.
5. Vậy x > 9 thì 2P > 1. ◀ **lỗi**

- Sửa: Mà x là số nguyên nhỏ nhất nên x = 10. Vậy x = 10 là số nguyên nhỏ nhất để 2P > 1.
- Vì sao: Câu hỏi là "số nguyên x nhỏ nhất", kết luận lại trả lời "x > 9" (một khoảng giá trị). Các bước giải và bước kết hợp ĐKXĐ đều đúng; chỉ có câu kết luận không trả lời đúng câu hỏi.
- Biểu điểm: Ba Đình HK1 2025-2026, Bài II.3 (0,5đ): "Kết hợp với ĐKXĐ suy ra x > 9; mà x là số nguyên nhỏ nhất nên x = 10. Vậy x = 10 thì 2P > 1" 0,25; "Thiếu kết hợp ĐKXĐ trừ 1 dấu “-”".
- Chấp nhận bấm: L4
- Kiểm: Kiểm bằng sympy trong /tmp (chk.py): P = √x/(√x − 3); 2P − 1 = (√x + 3)/(√x − 3) > 0 ⇔ x > 9; số nguyên nhỏ nhất 10.

### TB3-02 · loại 3 (Thiếu kết luận, hoặc kết luận chưa trả lời câu hỏi) · Câu II.2 · lap-he-ket-luan-sai-dai-luong
Nguồn: Đề khảo sát chất lượng tháng 12 Toán 9, THCS Trưng Vương (Hà Nội), đề chính thức, ngày 03/12/2026 (kèm biểu điểm), câu Bài III ([link](https://thcs.toanmath.com/thcs-pdf/de-khao-sat-toan-9-thang-12-nam-2026-truong-thcs-trung-vuong-ha-noi.pdf), nguyen-van). Quan hệ: giu-nguyen. Rút gọn phần dẫn (bỏ câu về sự kiện 24/11). Lời giải theo biểu điểm Trưng Vương, viết đủ chuỗi giải hệ (biểu điểm chỉ ghi "⇒ x = 10, y = 12"), kết luận dừng ở số dãy và số ghế mỗi dãy.

**Đề:** Giải bài toán bằng cách lập hệ phương trình: Một hội trường đa năng có số lượng ghế ngồi cố định được chia thành các dãy ghế với số ghế mỗi dãy như nhau. Ban quản lý xây dựng thêm hai phương án sắp xếp khác mà không làm thay đổi tổng số lượng ghế: / + Phương án 1: Nếu giảm 5 dãy ghế thì mỗi dãy tăng 12 ghế. / + Phương án 2: Nếu tăng thêm 5 dãy ghế thì mỗi dãy phải giảm 4 ghế. / Hỏi hội trường có tổng cộng bao nhiêu ghế?

1. Gọi số dãy ghế và số ghế mỗi dãy ban đầu lần lượt là x (dãy), y (ghế) (x, y ∈ ℕ*, x > 5, y > 4).
2. Nếu giảm 5 dãy ghế thì mỗi dãy tăng 12 ghế, tổng số ghế không đổi nên ta có phương trình: (x − 5)(y + 12) = xy (1).
3. Nếu tăng thêm 5 dãy ghế thì mỗi dãy giảm 4 ghế, tổng số ghế không đổi nên ta có phương trình: (x + 5)(y − 4) = xy (2).
4. (1) ⇔ xy + 12x − 5y − 60 = xy ⇔ 12x − 5y = 60; (2) ⇔ xy − 4x + 5y − 20 = xy ⇔ −4x + 5y = 20. Ta có hệ phương trình: { 12x − 5y = 60 ; −4x + 5y = 20 }
5. Cộng từng vế hai phương trình ta được 8x = 80 ⇔ x = 10. Thay x = 10 vào −4x + 5y = 20: −40 + 5y = 20 ⇔ 5y = 60 ⇔ y = 12.
6. Ta thấy x = 10, y = 12 thoả mãn điều kiện.
7. Vậy ban đầu hội trường có 10 dãy ghế, mỗi dãy có 12 ghế. ◀ **lỗi**

- Sửa: Vậy hội trường có tổng cộng 10 · 12 = 120 ghế.
- Vì sao: Đề hỏi tổng số ghế, kết luận lại trả lời số dãy và số ghế mỗi dãy (là hai ẩn). Biểu điểm Trưng Vương cho riêng 0,25 điểm dòng "Vậy nhà hát có sức chứa là 120 ghế".
- Biểu điểm: Trưng Vương KS 12/2026, Bài III (1,5đ): gọi ẩn 0,25; hai phương trình 0,25 + 0,25; hệ và nghiệm x = 10, y = 12 0,5; "Vậy nhà hát có sức chứa là 120 ghế" 0,25.
- Chấp nhận bấm: L6
- Kiểm: Kiểm bằng sympy trong /tmp (chk.py): expand((x−5)(y+12) − xy) = 12x − 5y − 60; expand((x+5)(y−4) − xy) = −4x + 5y − 20; nghiệm (10; 12); 10·12 = 120.

### TB3-03 · loại 3 (Thiếu kết luận, hoặc kết luận chưa trả lời câu hỏi) · Câu II.1 · bpt-loi-van-ket-luan-bang-bpt
Nguồn: Đề thi giữa học kỳ 1 Toán 9, Trường Thực nghiệm KHGD (Hà Nội), đề số 2, câu Bài II.2 ([link](https://thcs.toanmath.com/2026/10/de-giua-hoc-ky-1-toan-9-nam-2026-2027-truong-thuc-nghiem-khgd-ha-noi.html), nguyen-van). Quan hệ: giu-nguyen. Giữ nguyên câu đề (dạng BPT lời văn, có ở 10/22 đề). Lời giải đủ điều kiện, kết hợp điều kiện, chỉ sai câu kết luận.

**Đề:** Giải bài toán bằng cách lập bất phương trình: Để lập đội tuyển năng khiếu về bóng rổ của trường, thầy thể dục đưa ra quy định tuyển chọn như sau: mỗi bạn dự tuyển sẽ ném 20 quả bóng, quả bóng ném vào rổ được cộng 10 điểm, quả bóng ném ra ngoài bị trừ 4 điểm. Nếu bạn nào có số điểm từ 100 điểm trở lên thì sẽ được chọn vào đội tuyển. Hỏi một học sinh muốn được chọn vào đội tuyển thì cần ném ít nhất bao nhiêu quả vào rổ?

1. Gọi số quả bóng ném vào rổ là x (quả) (x ∈ ℕ, x ≤ 20).
2. Số quả bóng ném ra ngoài là 20 − x (quả). Số điểm đạt được là 10x − 4(20 − x) = 14x − 80 (điểm).
3. Để được chọn vào đội tuyển thì 14x − 80 ≥ 100 ⇔ 14x ≥ 180 ⇔ x ≥ 90/7.
4. Vì x ∈ ℕ, x ≤ 20 và 12 < 90/7 < 13 nên 13 ≤ x ≤ 20.
5. Vậy x ≥ 13. ◀ **lỗi**

- Sửa: Vậy học sinh đó cần ném ít nhất 13 quả vào rổ.
- Vì sao: Kết luận phải trả lời câu hỏi bằng lời của bài toán ("cần ném ít nhất 13 quả"), không dừng ở bất đẳng thức của ẩn. Các bước lập BPT, giải và kết hợp điều kiện đều đúng.
- Biểu điểm: Lời giải tham khảo đề Thực nghiệm kết thúc bằng câu trả lời bằng lời; Ngô Sĩ Liên, Ngô Gia Tự, Trưng Vương đều có 0,25 riêng cho "Kết luận".
- Chấp nhận bấm: L4
- Kiểm: Kiểm bằng sympy trong /tmp (chk.py): 10x − 4(20 − x) = 14x − 80; 180/14 = 90/7 ≈ 12,86; số tự nhiên nhỏ nhất ≥ 90/7 là 13; 14·13 − 80 = 102 ≥ 100, 14·12 − 80 = 88 < 100.

### TB3-04 · loại 3 (Thiếu kết luận, hoặc kết luận chưa trả lời câu hỏi) · Câu III · hinh-tron-ket-luan-sai-dai-luong
Nguồn: Đề khảo sát chất lượng học kì I Toán 9, Hệ thống giáo dục Newton-Pascal (Hà Nội), đề chính thức, câu Câu IV.1b ([link](https://thcs.toanmath.com/2026/11/de-hoc-ki-1-toan-9-nam-2026-2027-he-thong-giao-duc-newton-pascal-ha-noi.html), nguyen-van). Quan hệ: giu-nguyen. Giữ ý b (tiền mua khăn), viết lại phần dẫn chung. Lời giải đủ đổi đơn vị, ≈, làm tròn; câu kết luận trả lời diện tích (ý a) thay vì số tiền.

**Đề:** Một chiếc bàn ăn mặt tròn có đường kính là 1,4 m. Người ta đặt may một chiếc khăn trải bàn hình tròn để phủ lên mặt bàn, sao cho mép khăn rủ xuống xung quanh mép bàn một đoạn đều bằng 15 cm. Tính số tiền cần trả để mua chiếc khăn trải bàn đó, biết giá vải may khăn là 45 000 đồng/m² (làm tròn kết quả đến hàng đơn vị).

1. Đổi 15 cm = 0,15 m. Bán kính mặt bàn là 1,4 : 2 = 0,7 (m).
2. Bán kính chiếc khăn trải bàn là R = 0,7 + 0,15 = 0,85 (m).
3. Diện tích chiếc khăn trải bàn là S = πR² = π · 0,85² = 0,7225π (m²).
4. Số tiền cần trả là 45 000 · 0,7225π = 32 512,5π ≈ 102 141 (đồng).
5. Vậy diện tích chiếc khăn trải bàn khoảng 2,27 m². ◀ **lỗi**

- Sửa: Vậy số tiền cần trả để mua chiếc khăn trải bàn khoảng 102 141 đồng.
- Vì sao: Đề hỏi số tiền, câu kết luận lại trả lời diện tích khăn. Các dòng tính (kể cả số tiền ≈ 102 141 đồng) đều đúng, chỉ câu kết luận không trả lời đúng câu hỏi.
- Biểu điểm: Ngô Gia Tự Câu IV.1, Giảng Võ Bài IV.1: câu "Vậy …" trả lời đúng đại lượng được hỏi có 0,25 riêng. Ba Đình: "Kết luận sai hoặc thiếu trừ 1 dấu “-”".
- Chấp nhận bấm: L4
- Kiểm: Python: 0,85² = 0,7225; 45000·0,7225π = 32512,5π = 102141,03 ≈ 102141; 0,7225π = 2,2698 ≈ 2,27.

### TB3-05 · loại 3 (Thiếu kết luận, hoặc kết luận chưa trả lời câu hỏi) · Câu IV · bon-diem-ket-luan-chua-tra-loi
Nguồn: Đề kiểm tra cuối kì I Toán 9, THCS Ngô Gia Tự (phường Việt Hưng, Hà Nội), mã đề 01, ngày 24/12/2025 (kèm hướng dẫn chấm), câu Câu IV.2a ([link](https://thcs.toanmath.com/2026/01/de-cuoi-ki-1-toan-9-nam-2025-2026-truong-thcs-ngo-gia-tu-ha-noi.html), nguyen-van). Quan hệ: giu-nguyen. Giữ ý a (bỏ điểm H không dùng). Lời giải theo hướng dẫn chấm Ngô Gia Tự (dùng trung tuyến ứng với cạnh huyền, như Ba Đình), câu cuối chỉ nêu các đoạn bằng nhau.

**Đề:** Cho đường tròn (O; R). Từ điểm A nằm ngoài đường tròn kẻ các tiếp tuyến AB, AC với đường tròn (B, C là các tiếp điểm). Chứng minh các điểm A, B, C, O cùng thuộc một đường tròn.

**Hình:** Đường tròn (O; R); A ngoài, bên trái. AB, AC tiếp tuyến (B trên, C dưới). Không vẽ điểm I (do lời giải dựng), không kí hiệu góc vuông.

1. Vì AB là tiếp tuyến của (O) tại B nên AB ⊥ OB, suy ra tam giác OAB vuông tại B.
2. Gọi I là trung điểm của OA. Tam giác OAB vuông tại B có BI là đường trung tuyến ứng với cạnh huyền nên IB = IO = IA = OA/2.
3. Vì AC là tiếp tuyến của (O) tại C nên AC ⊥ OC, suy ra tam giác OAC vuông tại C, có CI là đường trung tuyến ứng với cạnh huyền nên IC = IO = IA = OA/2.
4. Vậy IA = IB = IC = IO. ◀ **lỗi**

- Sửa: Vậy bốn điểm A, B, C, O cùng thuộc đường tròn tâm I, đường kính OA.
- Vì sao: Đề yêu cầu chứng minh bốn điểm cùng thuộc một đường tròn; câu cuối chỉ nhắc lại các đoạn bằng nhau mà chưa kết luận điều phải chứng minh. Hướng dẫn chấm Ngô Gia Tự cho riêng 0,25 điểm câu "Từ (1) và (2) suy ra A, O, B, C cùng thuộc một đường tròn đường kính OA"; Ba Đình 0,25 cho "nên 4 điểm M, A, O, B cùng thuộc một đường tròn".
- Biểu điểm: Ngô Gia Tự CK1 2025-2026, Câu IV.2a: "Chứng minh tam giác OAB vuông tại B" 0,25; "… B thuộc đường tròn đường kính OA" 0,25; "… tam giác OAC vuông tại C" 0,25; "… C thuộc đường tròn đường kính OA" 0,25; "Từ (1) và (2) suy ra A, O, B, C cùng thuộc một đường tròn đường kính OA" 0,25.
- Chấp nhận bấm: L3
- Kiểm: Dựng hình bằng toạ độ (geo.py): IA = IB = IC = IO = 2,5 với O(0,0), A(−5,0), R = 2.

### TB4-01 · loại 4 (Thiếu đơn vị, thiếu dấu ≈, hoặc làm tròn sai yêu cầu) · Câu III · luong-giac-lam-tron-giua-chung
Nguồn: Đề thi giữa học kỳ 1 Toán 9, Trường Thực nghiệm KHGD (Hà Nội), đề số 2, câu Bài III ([link](https://thcs.toanmath.com/2026/10/de-giua-hoc-ky-1-toan-9-nam-2026-2027-truong-thuc-nghiem-khgd-ha-noi.html), nguyen-van). Quan hệ: giu-nguyen. Giữ nguyên câu đề. Lời giải làm tròn tan 32° ≈ 0,62 ở bước giữa rồi mới nhân, nên kết quả cuối làm tròn sai (36,6 thay vì 36,9).

**Đề:** Một tòa tháp có bóng trên mặt đất dài 59 m, biết rằng góc tạo bởi tia nắng mặt trời với mặt đất là 32°. Hỏi tòa tháp cao bao nhiêu m? (làm tròn đến hàng phần mười).

1. Gọi chiều cao của tòa tháp là h (m), h > 0.
2. Tòa tháp, bóng của tháp và tia nắng tạo thành tam giác vuông tại chân tháp, góc tạo bởi tia nắng với mặt đất là 32° nên tan 32° = h/59 (tỉ số lượng giác của góc nhọn).
3. ⇒ h = 59 · tan 32° ≈ 59 · 0,62 = 36,58 ≈ 36,6 (m). ◀ **lỗi**
4. Vậy tòa tháp cao khoảng 36,6 m.

- Sửa: h = 59 · tan 32° ≈ 36,9 (m): bấm máy cả biểu thức 59 · tan 32° rồi mới làm tròn đến hàng phần mười.
- Vì sao: Làm tròn tan 32° ≈ 0,62 ở bước trung gian làm sai chữ số hàng phần mười của kết quả (36,87 → phải là 36,9, lời giải ra 36,6). Đề yêu cầu làm tròn kết quả, không làm tròn giữa chừng. Phép nhân 59 · 0,62 = 36,58 tự nó đúng, nên đây là lỗi làm tròn (loại 4), không phải lỗi tính (loại 6). Kết luận 36,6 là hệ quả.
- Biểu điểm: Ba Đình HK1 2025-2026, Bài IV.1 (làm tròn đến hàng đơn vị): "MA = 43,03… ≈ 43 (cm)" (giữ số máy tính rồi mới làm tròn); "Làm tròn sai trừ 1 dấu “-”".
- Chấp nhận bấm: L2, L3
- Kiểm: Python: 59·tan 32° = 36,867 ≈ 36,9; 59·0,62 = 36,58 ≈ 36,6.

### TB4-02 · loại 4 (Thiếu đơn vị, thiếu dấu ≈, hoặc làm tròn sai yêu cầu) · Câu II.2 · lap-he-goi-an-thieu-don-vi-tien
Nguồn: Đề kiểm tra giữa học kì I Toán 9, TH & THCS Đông Ngạc (Hà Nội), ngày 29/10/2026, câu Bài II.1 ([link](https://thcs.toanmath.com/2026/10/de-giua-ki-1-toan-9-nam-2026-2027-truong-th-thcs-dong-ngac-ha-noi.html), nguyen-van). Quan hệ: giu-nguyen. Giữ nguyên câu đề (dạng giá niêm yết + giảm %, hệ số thập phân như đề thật). Lời giải gọi ẩn có điều kiện, thiếu đơn vị "nghìn đồng".

**Đề:** Giải bài toán bằng cách lập hệ phương trình: Bác Hà muốn mua một chiếc áo sơ mi và một chiếc quần âu. Tổng số tiền theo giá niêm yết của một chiếc áo sơ mi và một chiếc quần âu đó là 700 nghìn đồng. Bác Hà mua vào dịp "Tuần lễ người Việt Nam ưu tiên dùng hàng Việt Nam" nên giá tiền của một chiếc áo sơ mi được giảm 15% và giá tiền của một chiếc quần âu được giảm 18% so với giá tiền niêm yết. Do đó tổng số tiền bác Hà phải trả là 583 nghìn đồng khi mua hai sản phẩm này. Hỏi giá niêm yết của một chiếc áo sơ mi và một chiếc quần âu trên là bao nhiêu?

1. Gọi giá niêm yết của một chiếc áo sơ mi và một chiếc quần âu lần lượt là x, y (0 < x < 700, 0 < y < 700). ◀ **lỗi**
2. Tổng giá niêm yết của áo và quần là 700 nghìn đồng nên ta có phương trình: x + y = 700 (1).
3. Giá áo sau khi giảm 15% là (100% − 15%)x = 0,85x (nghìn đồng), giá quần sau khi giảm 18% là 0,82y (nghìn đồng). Bác Hà phải trả 583 nghìn đồng nên ta có phương trình: 0,85x + 0,82y = 583 (2).
4. Từ (1) và (2) ta có hệ phương trình: { x + y = 700 ; 0,85x + 0,82y = 583 }
5. Từ (1) suy ra y = 700 − x. Thay vào (2): 0,85x + 0,82(700 − x) = 583 ⇔ 0,85x + 574 − 0,82x = 583 ⇔ 0,03x = 9 ⇔ x = 300.
6. Suy ra y = 700 − 300 = 400. Ta thấy x = 300, y = 400 thoả mãn điều kiện.
7. Vậy giá niêm yết của một chiếc áo sơ mi là 300 nghìn đồng, của một chiếc quần âu là 400 nghìn đồng.

- Sửa: Gọi giá niêm yết của một chiếc áo sơ mi và một chiếc quần âu lần lượt là x, y (nghìn đồng) (0 < x < 700, 0 < y < 700).
- Vì sao: Ẩn là số tiền nên khi gọi phải ghi đơn vị (nghìn đồng). Hướng dẫn chấm Ba Đình trừ điểm khi phần gọi ẩn thiếu đơn vị; Ngô Gia Tự, Giảng Võ đều ghi đơn vị trong ngoặc khi gọi ẩn.
- Biểu điểm: Ba Đình HK1 2025-2026, Bài III: "thiếu điều kiện và đơn vị trừ 1 dấu “-”"; Ngô Gia Tự: "Gọi số dụng cụ … lần lượt là x; y (x; y ∈ ℕ*) (dụng cụ)" 0,25.
- Chấp nhận bấm: L0
- Kiểm: Kiểm bằng sympy trong /tmp (chk.py): solve(x + y = 700, 0,85x + 0,82y = 583) = {x: 300, y: 400}; 0,82·700 = 574.

### TB4-03 · loại 4 (Thiếu đơn vị, thiếu dấu ≈, hoặc làm tròn sai yêu cầu) · Câu III · do-dai-cung-thieu-dau-xap-xi
Nguồn: Đề khảo sát chất lượng tháng 12 Toán 9, THCS Trưng Vương (Hà Nội), đề chính thức, ngày 03/12/2026 (kèm biểu điểm), câu Bài IV.1a ([link](https://thcs.toanmath.com/thcs-pdf/de-khao-sat-toan-9-thang-12-nam-2026-truong-thcs-trung-vuong-ha-noi.pdf), nguyen-van). Quan hệ: giu-nguyen. Giữ nguyên câu đề. Lời giải viết "=" ở chỗ thay π ≈ 3,14 (đúng lỗi biểu điểm Trưng Vương nêu).

**Đề:** Một họa tiết trang trí có dạng hình tròn với bán kính 4 dm được chia thành tám hình quạt “bằng nhau” và được tô màu trắng, màu đen xen kẽ như hình vẽ. Số đo góc ở tâm tương ứng của mỗi hình quạt bằng 45°. Lấy π ≈ 3,14. Tính độ dài cung MN của hình quạt như hình vẽ.

**Hình:** Hình tròn tâm O bán kính 4 dm chia 8 hình quạt bằng nhau, tô đen/trắng xen kẽ. ON nằm ngang, OM hợp ON góc 45°; hình quạt MON để trắng. Góc: 45°

1. Cung MN có số đo 45°, bán kính R = 4 dm.
2. Độ dài cung MN là: l = πRn/180 = (π · 4 · 45)/(180) = π = 3,14 (dm). ◀ **lỗi**
3. Vậy độ dài cung MN khoảng 3,14 dm.

- Sửa: l = π · 4 · 45/180 = π ≈ 3,14 (dm).
- Vì sao: π ≈ 3,14 là giá trị gần đúng nên kết quả phải dùng dấu ≈. Biểu điểm Trưng Vương ghi ngay dưới ý này: "Hs không dùng dấu xấp xỉ: trừ 0,25đ".
- Biểu điểm: Trưng Vương KS 12/2026, Bài IV.1a (0,5đ): "Độ dài cung MN … ≈ 3,14 dm" 0,5; "Hs không dùng dấu xấp xỉ: trừ 0,25đ".
- Chấp nhận bấm: L1
- Kiểm: Python: 45/180·3,14·4 = 3,14; với phím π: 3,1416 (làm tròn cũng ra 3,14).

### TB4-04 · loại 4 (Thiếu đơn vị, thiếu dấu ≈, hoặc làm tròn sai yêu cầu) · Câu III · luong-giac-lam-tron-sai-chu-so
Nguồn: Đề kiểm tra cuối kì I Toán 9, THCS Ngô Gia Tự (phường Việt Hưng, Hà Nội), mã đề 01, ngày 24/12/2025 (kèm hướng dẫn chấm), câu Câu IV.1 ([link](https://thcs.toanmath.com/2026/01/de-cuoi-ki-1-toan-9-nam-2025-2026-truong-thcs-ngo-gia-tu-ha-noi.html), nguyen-van). Quan hệ: giu-nguyen. Giữ nguyên câu đề. (Hướng dẫn chấm gốc in nhầm "sin 10" nhưng ra đúng 5847,6 của sin 20°.) Lời giải làm tròn đến hàng đơn vị thay vì hàng phần mười.

**Đề:** Một chiếc máy bay đang cất cánh, đường bay của máy bay tạo với phương nằm ngang một góc 20°. Hỏi khi ở độ cao 2000 m thì máy bay đã bay được một đoạn đường dài bao nhiêu mét? (Làm tròn kết quả tới hàng phần mười).

**Hình:** Lời giải tự vẽ: A cất cánh, H trên mặt đất, B (máy bay) ngay trên H; góc BAH = 20°, BH = 2000 m. Nhãn: 2000 m Góc: 20°

1. Gọi A là vị trí cất cánh, B là vị trí máy bay khi ở độ cao 2000 m, H là hình chiếu của B trên mặt đất (như hình vẽ). Khi đó tam giác ABH vuông tại H, BH = 2000 m, góc BAH = 20°.
2. Xét tam giác ABH vuông tại H, ta có: sin BAH = BH/AB (tỉ số lượng giác của góc nhọn).
3. ⇒ AB = (BH)/(sin BAH) = (2000)/(sin 20°) ≈ 5848 (m). ◀ **lỗi**
4. Vậy máy bay đã bay được một đoạn đường dài khoảng 5848 m.

- Sửa: AB = 2000/sin 20° ≈ 5847,6 (m). Vậy máy bay đã bay được khoảng 5847,6 m.
- Vì sao: Đề yêu cầu làm tròn đến hàng phần mười, lời giải làm tròn đến hàng đơn vị. Hướng dẫn chấm Ba Đình: "Làm tròn sai trừ 1 dấu “-”". Kết luận 5848 là hệ quả của dòng 3.
- Biểu điểm: Ngô Gia Tự CK1 2025-2026, Câu IV.1: "sin A = BH/BA" 0,25; "AB = BH/sin A ≈ 5847,6 (m)" 0,25; "Vậy máy bay đã bay được một đoạn đường dài khoảng 5847,6 mét" 0,25. Ba Đình Bài IV.1: "Làm tròn sai trừ 1 dấu “-”".
- Chấp nhận bấm: L2, L3
- Kiểm: Python: 2000/sin 20° = 5847,61 ≈ 5847,6 (m).

### TB4-05 · loại 4 (Thiếu đơn vị, thiếu dấu ≈, hoặc làm tròn sai yêu cầu) · Câu III · dien-tich-quat-sai-don-vi
Nguồn: Đề kiểm tra cuối kỳ học kì I Toán 9, THCS Ái Mộ (phường Bồ Đề, Hà Nội), mã đề 902, ngày 25/12/2025 (kèm hướng dẫn chấm), câu Bài IV.1 ([link](https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ki-1-toan-9-nam-2025-2026-truong-thcs-ai-mo-ha-noi.html), nguyen-van). Quan hệ: giu-nguyen. Giữ nguyên câu đề. Lời giải ghi đơn vị cm² cho đại lượng tính bằng m² (chính hướng dẫn chấm gốc cũng in nhầm "cm²", cho thấy lỗi này rất dễ xảy ra).

**Đề:** Một con bò được nhốt trong một mảnh vườn cỏ hình vuông cạnh là 5 m. Con bò được buộc bằng một sợi dây dài 1,5 m vào một cái cột ở góc vườn. Nếu diện tích cỏ mà con bò ăn được là nhiều nhất thì diện tích phần cỏ còn lại là bao nhiêu? (lấy π ≈ 3,14)

**Hình:** Hình vuông ABCD cạnh 5 m, cột ở góc A; hình quạt tâm A bán kính 1,5 m trong góc DAB được tô. Nhãn: 5 m; 1,5 m

1. Cột buộc bò ở góc A của mảnh vườn hình vuông ABCD, dây dài 1,5 m nên phần cỏ con bò ăn được nhiều nhất là hình quạt tròn tâm A, bán kính 1,5 m, góc ở tâm 90°.
2. Diện tích hình quạt đó là: S_q = πR²n/360 ≈ (3,14 · 1,5² · 90)/(360) = 1,76625 (m²).
3. Diện tích mảnh vườn là: 5² = 25 (m²).
4. Diện tích phần cỏ còn lại là: S ≈ 25 − 1,76625 = 23,23375 (cm²). ◀ **lỗi**
5. Vậy diện tích phần cỏ còn lại khoảng 23,23375 m².

- Sửa: S ≈ 25 − 1,76625 = 23,23375 (m²).
- Vì sao: Cạnh vườn và dây tính bằng mét nên diện tích phải là m²; dòng 4 ghi cm² là sai đơn vị. Hướng dẫn chấm Ba Đình: "Thiếu hoặc sai đơn vị từ 2 lần trừ 1 dấu “-”".
- Biểu điểm: Ba Đình HK1 2025-2026, Bài III: "Thiếu hoặc sai đơn vị từ 2 lần trừ 1 dấu “-”; sai 3 lần trừ 0,25đ". Ái Mộ, Bài IV.1: "Diện tích phần còn lại là: 5² − π·1,5²·90/360" (hướng dẫn chấm in nhầm đơn vị cm²).
- Chấp nhận bấm: L3
- Kiểm: Python: 3,14·1,5²·90/360 = 1,76625; 25 − 1,76625 = 23,23375.

### TB5-01 · loại 5 (Thiếu lý do, hoặc dùng điều chưa được chứng minh) · Câu I.3 · tri-tuyet-doi-khong-chung-minh-P-duong
Nguồn: Đề kiểm tra học kì I Toán 9, Phòng VH-XH phường Giảng Võ (Hà Nội), đề chính thức, ngày 19/12/2025 (kèm hướng dẫn chấm), câu Bài II.3 ([link](https://thcs.toanmath.com/2025/12/de-hoc-ki-1-toan-9-nam-2025-2026-phuong-giang-vo-ha-noi.html), nguyen-van). Quan hệ: giu-nguyen. Thay B bằng dạng đã chứng minh ở ý 2 để câu chỉ đo ý 3. Lời giải theo đúng hướng dẫn chấm Giảng Võ, chỉ bỏ lý do vì sao P > 0.

**Đề:** Cho A = (√x + 7)/(√x) và B = (√x)/(√x + 2) với x > 0, x ≠ 4. Cho P = A · B. Tìm tất cả các giá trị của x để |P| = 5/3.

1. Ta có P = A · B = (√x + 7)/(√x) · (√x)/(√x + 2) = (√x + 7)/(√x + 2).
2. Ta có P > 0 nên |P| = P. ◀ **lỗi**
3. |P| = 5/3 ⇔ (√x + 7)/(√x + 2) = 5/3 ⇔ 3√x + 21 = 5√x + 10 ⇔ 2√x = 11 ⇔ √x = 11/2 ⇔ x = 121/4 (TMĐK).
4. Vậy x = 121/4.

- Sửa: Vì √x + 7 > 0 và √x + 2 > 0 với mọi x > 0, x ≠ 4 nên P > 0, do đó |P| = P.
- Vì sao: Khẳng định P > 0 mà không giải thích. Hướng dẫn chấm Giảng Võ ghi rõ: "HS không chứng minh P > 0 trừ 0,25 đ".
- Biểu điểm: Giảng Võ HK1 2025-2026, Bài II.3 (0,5đ): "Dễ chứng minh được P > 0 nên |P| = P … " 0,25; "x = 121/4 (tmđk). Vậy x = 121/4" 0,25; "(HS không chứng minh P > 0 trừ 0,25 đ)".
- Chấp nhận bấm: L1
- Kiểm: Kiểm bằng sympy trong /tmp (chk.py): P = (√x + 7)/(√x + 2); solve((√x+7)/(√x+2) = 5/3) = [121/4].

### TB5-02 · loại 5 (Thiếu lý do, hoặc dùng điều chưa được chứng minh) · Câu IV · hai-tiep-tuyen-goc-vuong-nhin-hinh
Nguồn: Đề kiểm tra học kì I Toán 9, Phòng VH-XH phường Giảng Võ (Hà Nội), đề chính thức, ngày 19/12/2025 (kèm hướng dẫn chấm), câu Bài IV.2b ([link](https://thcs.toanmath.com/2025/12/de-hoc-ki-1-toan-9-nam-2025-2026-phuong-giang-vo-ha-noi.html), nguyen-van). Quan hệ: giu-nguyen. Giữ nguyên ý b, cho sẵn kết quả ý a. Lời giải theo hướng chấm Giảng Võ (dùng hai cặp tam giác đồng dạng), nhưng khẳng định góc CMD = 90° vì "nhìn hình thấy vuông".

**Đề:** Cho đường tròn (O; R) và một điểm A nằm ngoài đường tròn. Kẻ tiếp tuyến AB, AC với đường tròn (O) (B, C là các tiếp điểm). Gọi giao điểm của đường thẳng OA và đường thẳng BC là điểm E. Biết OA là đường trung trực của đoạn thẳng BC. Vẽ đường kính CD của đường tròn (O). Đường thẳng DA cắt đường tròn (O) tại điểm thứ hai là M (M ≠ D) và cắt đoạn thẳng BC tại điểm K. Chứng minh tam giác CMD là tam giác vuông và AM · AD = AE · AO.

**Hình:** Đường tròn (O); A ngoài, bên trái. AB, AC tiếp tuyến (B trên, C dưới). E = OA ∩ BC. Đường kính CD. DA cắt (O) tại M, cắt BC tại K. KHÔNG kí hiệu góc vuông nào (góc CMD = 90° là điều phải chứng minh).

1. Ta có góc CMD = 90° nên tam giác CMD vuông tại M. ◀ **lỗi**
2. Vì AC là tiếp tuyến của (O) tại C nên AC ⊥ OC, tức là AC ⊥ CD, góc ACD = 90°.
3. Xét ΔAMC và ΔACD có: góc CAD chung; góc AMC = góc ACD = 90°. Suy ra ΔAMC ∽ ΔACD (g.g), nên AM/AC = AC/AD, hay AM · AD = AC². (1)
4. Vì OA là đường trung trực của BC nên CE ⊥ OA, góc AEC = 90°. Xét ΔAEC và ΔACO có: góc CAO chung; góc AEC = góc ACO = 90°. Suy ra ΔAEC ∽ ΔACO (g.g), nên AE/AC = AC/AO, hay AE · AO = AC². (2)
5. Từ (1) và (2) suy ra AM · AD = AE · AO.

- Sửa: Vì M thuộc (O) nên OM = OC = OD = CD/2. Tam giác CMD có đường trung tuyến MO bằng nửa cạnh CD nên tam giác CMD vuông tại M.
- Vì sao: Góc CMD = 90° là điều đề yêu cầu chứng minh, nhìn hình thấy vuông nhưng chưa có lý do. Hướng dẫn chấm Giảng Võ dành 0,75 điểm cho ba bước: chứng minh MO = CD/2, MO là trung tuyến, suy ra tam giác CMD vuông tại M. Dòng 3 dùng góc AMC = 90° là hệ quả của dòng 1.
- Biểu điểm: Giảng Võ HK1 2025-2026, Bài IV.2b (1,5đ): "Chứng minh MO = CD/2" 0,25; "O là trung điểm của CD nên MO là đường trung tuyến" 0,25; "Xét ΔCMD có MO là trung tuyến mà MO = CD/2 nên ΔCMD vuông tại M" 0,25; "ΔDCM ∽ ΔDAC (g-g) ⇒ AM·AD = AC²" 0,25; "ΔOEC ∽ ΔOCA (g-g) ⇒ AE·AO = AC²" 0,25; kết luận 0,25.
- Chấp nhận bấm: L0
- Kiểm: Dựng hình bằng toạ độ (geo.py): tích vô hướng MC·MD = 0 (góc CMD vuông thật); AM·AD = AE·AO = AC² = 21 với O(0,0), A(−5,0), R = 2.

### TB5-03 · loại 5 (Thiếu lý do, hoặc dùng điều chưa được chứng minh) · Câu IV · hai-duong-cao-goc-bang-nhau-nhin-hinh
Nguồn: Đề khảo sát chất lượng tháng 12 Toán 9, THCS Trưng Vương (Hà Nội), đề chính thức, ngày 03/12/2026 (kèm biểu điểm), câu Bài IV.2b ([link](https://thcs.toanmath.com/thcs-pdf/de-khao-sat-toan-9-thang-12-nam-2026-truong-thcs-trung-vuong-ha-noi.pdf), nguyen-van). Quan hệ: giu-nguyen. Chỉ giữ vế đầu ý b (BF·BA = BH·BE). Lời giải dùng cặp góc "nhìn hình thấy bằng nhau" thay vì hai góc vuông đã có.

**Đề:** Cho tam giác ABC nhọn (AB < AC), hai đường cao BE và CF cắt nhau tại H. Chứng minh BF · BA = BH · BE.

**Hình:** Tam giác ABC nhọn, AB < AC. Hai đường cao BE, CF cắt nhau tại H. Kí hiệu vuông tại E, F (đề cho là đường cao). Không kí hiệu góc BHF, BAE.

1. Xét ΔBFH và ΔBEA có: góc FBH = góc EBA (góc chung);
2. góc BHF = góc BAE. ◀ **lỗi**
3. Suy ra ΔBFH ∽ ΔBEA (g.g).
4. Suy ra BF/BE = BH/BA (các cạnh tương ứng tỉ lệ), do đó BF · BA = BH · BE.

- Sửa: Thay dòng 2 bằng: góc BFH = góc BEA = 90° (vì CF ⊥ AB, BE ⊥ AC).
- Vì sao: Hai góc BHF và BAE đúng là bằng nhau, nhưng điều đó chưa được chứng minh (chỉ nhìn hình mà thấy); thực ra nó là hệ quả của hai tam giác đồng dạng đang cần chứng minh. Biểu điểm Trưng Vương cho 0,5 điểm "Chỉ ra ΔBFH đồng dạng ΔBEA (g – g)", phải có hai cặp góc có lý do.
- Biểu điểm: Trưng Vương KS 12/2026, Bài IV.2 (1,0đ): "Chỉ ra ΔBFH đồng dạng ΔBEA (g – g)" 0,5; "Suy ra BF/BE = BH/BA (cạnh tương ứng)" 0,25; "Suy ra BF·BA = BH·BE" 0,25.
- Chấp nhận bấm: L1
- Kiểm: Dựng hình bằng toạ độ (geo.py): BF·BA = BH·BE = 7,5 (A(1,5;4), B(0;0), C(5;0); BF·BA = vectơ BC·BA = 7,5); góc BHF = góc BAE ≈ 61,7° (đúng nhưng chưa chứng minh).

### TB5-04 · loại 5 (Thiếu lý do, hoặc dùng điều chưa được chứng minh) · Câu IV · nua-duong-tron-trung-diem-nhin-hinh
Nguồn: Đề kiểm tra cuối kỳ học kì I Toán 9, THCS Ái Mộ (phường Bồ Đề, Hà Nội), mã đề 902, ngày 25/12/2025 (kèm hướng dẫn chấm), câu Bài IV.2c ([link](https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ki-1-toan-9-nam-2025-2026-truong-thcs-ai-mo-ha-noi.html), nguyen-van). Quan hệ: giu-nguyen. Chỉ giữ các điểm cần cho vế "BC = 2·IO" (bỏ H, D, F). Lời giải khẳng định I là trung điểm AC mà không chứng minh.

**Đề:** Cho đường tròn (O; R), đường kính AB. Lấy điểm C thuộc (O; R) sao cho AC > BC. Tiếp tuyến tại điểm A và tiếp tuyến tại điểm C của đường tròn (O; R) cắt nhau tại điểm M. Gọi I là giao điểm của OM và AC. Chứng minh BC = 2 · IO.

**Hình:** Đường tròn (O), đường kính AB nằm ngang. C trên nửa trên, gần B (AC > BC). Tiếp tuyến tại A và tại C cắt nhau tại M. I = OM ∩ AC. Không kí hiệu IA = IC, không kí hiệu góc vuông.

1. Ta có I là trung điểm của AC. ◀ **lỗi**
2. Mà O là trung điểm của AB (AB là đường kính của (O)).
3. Nên IO là đường trung bình của tam giác ABC, suy ra IO = BC/2.
4. Vậy BC = 2 · IO.

- Sửa: Vì MA, MC là hai tiếp tuyến của (O) cắt nhau tại M nên MA = MC; lại có OA = OC = R nên OM là đường trung trực của AC. Do đó I là trung điểm của AC.
- Vì sao: Đề không cho I là trung điểm AC, chỉ cho I là giao điểm của OM và AC. Nhìn hình thấy IA = IC nhưng phải chứng minh qua tính chất hai tiếp tuyến cắt nhau. Hướng dẫn chấm Ái Mộ dành riêng 0,25 điểm để chứng minh I là trung điểm AC.
- Biểu điểm: Ái Mộ CK1 2025-2026, Bài IV.2c: "MA và MC là hai tiếp tuyến cắt nhau tại M … OM là tia phân giác của góc AOC; ΔOAC cân … nên OM cũng là đường trung tuyến … I là trung điểm của AC" 0,25; "IO là đường trung bình của ΔABC ⇒ BC = 2IO" 0,25.
- Chấp nhận bấm: L0
- Kiểm: Dựng hình bằng toạ độ (geo.py): I = OM ∩ AC trùng trung điểm AC (−0,75; 1,299); IO = 1,5 = BC/2.

### TB5-05 · loại 5 (Thiếu lý do, hoặc dùng điều chưa được chứng minh) · Câu IV · vuong-duong-cao-hinh-chu-nhat-khong-ly-do
Nguồn: Đề thi giữa học kỳ 1 Toán 9, Trường Thực nghiệm KHGD (Hà Nội), đề số 2, câu Bài IV ([link](https://thcs.toanmath.com/2026/10/de-giua-hoc-ky-1-toan-9-nam-2026-2027-truong-thuc-nghiem-khgd-ha-noi.html), nguyen-van). Quan hệ: phat-trien. Giữ hình của đề (tam giác vuông, đường cao, hai hình chiếu D, E), đổi câu hỏi thành "Chứng minh DE² = HB · HC" (dạng quen thuộc của họ hình này) để có bước "tứ giác ADHE là hình chữ nhật" hay bị bỏ lý do.

**Đề:** Cho ΔABC vuông tại A, đường cao AH. Từ H kẻ HD, HE lần lượt vuông góc với AB, AC tại D và E. Chứng minh DE² = HB · HC.

**Hình:** Tam giác ABC vuông tại A, đường cao AH, HD ⊥ AB, HE ⊥ AC (đều là dữ kiện đề cho, được kí hiệu vuông). Vẽ DE. Không kí hiệu gì thêm.

1. Tứ giác ADHE là hình chữ nhật. ◀ **lỗi**
2. Suy ra DE = AH (hai đường chéo của hình chữ nhật bằng nhau).
3. Xét ΔHBA và ΔHAC có: góc BHA = góc AHC = 90°; góc HBA = góc HAC (cùng phụ với góc HAB). Suy ra ΔHBA ∽ ΔHAC (g.g), nên HB/HA = HA/HC, hay AH² = HB · HC.
4. Do đó DE² = AH² = HB · HC.

- Sửa: Tứ giác ADHE có góc DAE = 90° (ΔABC vuông tại A), góc ADH = 90° (HD ⊥ AB), góc AEH = 90° (HE ⊥ AC) nên là hình chữ nhật.
- Vì sao: Khẳng định ADHE là hình chữ nhật (nhìn hình thấy) mà không nêu dấu hiệu nhận biết (tứ giác có ba góc vuông). Các bước sau đều có lý do.
- Biểu điểm: Các hướng dẫn chấm Câu IV (Ba Đình, Giảng Võ, Ngô Gia Tự, Trưng Vương) đều chấm theo từng bước "chỉ ra/chứng minh được …"; một khẳng định không có lý do thì không được điểm bước đó.
- Chấp nhận bấm: L0
- Kiểm: Dựng hình bằng toạ độ (geo.py): A(0;0), B(0;3), C(4;0): DE = AH = 2,4; DE² = 5,76 = HB·HC = 1,8·3,2.

### TB6-01 · loại 6 (Tính toán hoặc biến đổi sai) · Câu II.1 · bpt-nhan-phan-phoi-voi-so-am-sai
Nguồn: Đề kiểm tra học kì I Toán 9, Phòng VH-XH phường Giảng Võ (Hà Nội), đề chính thức, ngày 19/12/2025 (kèm hướng dẫn chấm), câu Bài I.3 ([link](https://thcs.toanmath.com/2025/12/de-hoc-ki-1-toan-9-nam-2025-2026-phuong-giang-vo-ha-noi.html), nguyen-van). Quan hệ: giu-nguyen. Giữ nguyên câu đề. Lời giải theo các bước của hướng dẫn chấm, sai khi bỏ ngoặc −5(2x − 1).

**Đề:** Giải bất phương trình (x − 2)/(5) + 3 ≤ x/10 − (2x − 1)/(2).

1. (x − 2)/(5) + 3 ≤ x/10 − (2x − 1)/(2)
2. ⇔ (2(x − 2))/(10) + 30/10 ≤ x/10 − (5(2x − 1))/(10)
3. ⇔ 2x − 4 + 30 ≤ x − 10x − 5 ◀ **lỗi**
4. ⇔ 2x + 26 ≤ −9x − 5 ⇔ 11x ≤ −31
5. ⇔ x ≤ (−31)/(11)
6. Vậy bất phương trình có nghiệm x ≤ (−31)/(11).

- Sửa: −5(2x − 1) = −10x + 5, dòng đúng: 2x − 4 + 30 ≤ x − 10x + 5, suy ra 11x ≤ −21, x ≤ −21/11.
- Vì sao: Bỏ ngoặc có dấu trừ đằng trước: −5(2x − 1) = −10x + 5, lời giải viết −10x − 5 (nhân phân phối với số âm sai dấu ở hạng tử thứ hai). Các dòng sau tính đúng từ dòng sai.
- Biểu điểm: Giảng Võ HK1 2025-2026, Bài I.3 (0,5đ): "2x − 4 + 30 ≤ x − 10x + 5" 0,25; "11x ≤ −21, x ≤ −21/11, Vậy …" 0,25.
- Chấp nhận bấm: L2
- Kiểm: Kiểm bằng sympy trong /tmp (chk.py): BPT gốc ⇔ x ≤ −21/11; BPT ở dòng sai 2x − 4 + 30 ≤ x − 10x − 5 ⇔ x ≤ −31/11 (khớp các dòng 4–6).

### TB6-02 · loại 6 (Tính toán hoặc biến đổi sai) · Câu I.2 · rut-gon-nhan-da-thuc-thieu-hang-tu
Nguồn: Đề kiểm tra cuối kì I Toán 9, THCS Ngô Gia Tự (phường Việt Hưng, Hà Nội), mã đề 01, ngày 24/12/2025 (kèm hướng dẫn chấm), câu Câu II.2 ([link](https://thcs.toanmath.com/2026/01/de-cuoi-ki-1-toan-9-nam-2025-2026-truong-thcs-ngo-gia-tu-ha-noi.html), nguyen-van). Quan hệ: phat-trien. Đổi "Chứng minh B = 3√x/(√x + 3)" thành "Rút gọn B" (để lời giải sai không bị dạng đích "kéo" về đúng). Lời giải theo các bước của hướng dẫn chấm, sai khi nhân (√x + 1)(√x + 3).

**Đề:** Cho biểu thức B = (√x + 1)/(√x − 3) + (2√x)/(√x + 3) + (7√x + 3)/(9 − x) với x > 0, x ≠ 9. Rút gọn B.

1. B = (√x + 1)/(√x − 3) + (2√x)/(√x + 3) − (7√x + 3)/((√x − 3)(√x + 3))
2. B = ((√x + 1)(√x + 3) + 2√x(√x − 3) − (7√x + 3))/((√x − 3)(√x + 3))
3. B = (x + 3 + 2x − 6√x − 7√x − 3)/((√x − 3)(√x + 3)) ◀ **lỗi**
4. B = (3x − 13√x)/((√x − 3)(√x + 3)) = (√x(3√x − 13))/(x − 9)
5. Vậy B = (√x(3√x − 13))/(x − 9) với x > 0, x ≠ 9.

- Sửa: (√x + 1)(√x + 3) = x + 4√x + 3. Tử số đúng: x + 4√x + 3 + 2x − 6√x − 7√x − 3 = 3x − 9√x = 3√x(√x − 3), nên B = 3√x/(√x + 3).
- Vì sao: Nhân hai nhị thức (√x + 1)(√x + 3) bỏ mất hạng tử giữa 4√x (chỉ nhân đầu với đầu, cuối với cuối). Các dòng sau rút gọn đúng từ dòng sai.
- Biểu điểm: Ngô Gia Tự CK1 2025-2026, Câu II.2 (1,0đ): quy đồng 0,25; "(x + 4√x + 3 + 2x − 6√x − 7√x − 3)/(x − 9) = (3x − 9√x)/(x − 9)" 0,25; phân tích 0,25; kết quả 0,25.
- Chấp nhận bấm: L2
- Kiểm: Kiểm bằng sympy trong /tmp (chk.py): simplify(B − 3√x/(√x+3)) = 0; tử ở dòng sai: x + 3 + 2x − 6√x − 7√x − 3 = 3x − 13√x (khớp dòng 4).

### TB6-03 · loại 6 (Tính toán hoặc biến đổi sai) · Câu II.2 · lap-he-chia-hai-ve-sai
Nguồn: Đề khảo sát chất lượng học kì I Toán 9, Hệ thống giáo dục Newton-Pascal (Hà Nội), đề chính thức, câu Câu III.1 ([link](https://thcs.toanmath.com/2026/11/de-hoc-ki-1-toan-9-nam-2026-2027-he-thong-giao-duc-newton-pascal-ha-noi.html), nguyen-van). Quan hệ: giu-nguyen. Giữ nguyên câu đề (đổi giờ ra phút như đề thật). Lời giải sai khi chia hai vế 6x + 9y = 480 cho 3.

**Đề:** Giải bài toán bằng cách lập hệ phương trình: Anh Hải là nhân viên giao hàng công nghệ. Mỗi ngày, anh nhận đơn hàng từ hai ứng dụng khác nhau. Với ứng dụng A, anh Hải cần trung bình 6 phút để hoàn thành một đơn hàng. Với ứng dụng B, anh Hải cần trung bình 9 phút để hoàn thành một đơn hàng. Trong một ca làm việc 8 giờ, anh Hải đã hoàn thành tổng cộng 70 đơn hàng từ cả hai ứng dụng trên. Hỏi anh Hải đã nhận bao nhiêu đơn hàng từ mỗi ứng dụng trong ca làm việc đó?

1. Gọi số đơn hàng anh Hải nhận từ ứng dụng A và ứng dụng B lần lượt là x, y (đơn hàng) (x, y ∈ ℕ*; x, y < 70).
2. Anh Hải hoàn thành tổng cộng 70 đơn hàng nên ta có phương trình: x + y = 70 (1).
3. Đổi 8 giờ = 480 phút. Thời gian hoàn thành x đơn của ứng dụng A là 6x (phút), y đơn của ứng dụng B là 9y (phút) nên ta có phương trình: 6x + 9y = 480 ⇔ 2x + 3y = 180 (2). ◀ **lỗi**
4. Từ (1) và (2) ta có hệ phương trình: { x + y = 70 ; 2x + 3y = 180 }
5. Nhân hai vế của (1) với 2 ta được 2x + 2y = 140. Trừ từng vế phương trình (2) cho phương trình này ta được y = 40.
6. Suy ra x = 70 − 40 = 30. Ta thấy x = 30, y = 40 thoả mãn điều kiện.
7. Vậy anh Hải đã nhận 30 đơn hàng từ ứng dụng A và 40 đơn hàng từ ứng dụng B.

- Sửa: 6x + 9y = 480 ⇔ 2x + 3y = 160 (480 : 3 = 160). Giải ra y = 20, x = 50: anh Hải nhận 50 đơn từ ứng dụng A và 20 đơn từ ứng dụng B.
- Vì sao: Chia hai vế cho 3 nhưng tính sai vế phải: 480 : 3 = 160, không phải 180. Phương trình lập đúng, chỉ sai phép chia. Các dòng sau giải đúng hệ đã viết.
- Biểu điểm: Lời giải tham khảo đề Newton-Pascal: "6x + 9y = 480, hay 2x + 3y = 160 (2) … y = 20, x = 50". Ba Đình: "Yêu cầu HS phải giải hệ phương trình đầy đủ".
- Chấp nhận bấm: L2
- Kiểm: Kiểm bằng sympy trong /tmp (chk.py): hệ đúng {x + y = 70, 6x + 9y = 480} ⇒ (50; 20); hệ ở dòng sai {x + y = 70, 2x + 3y = 180} ⇒ (30; 40) (khớp các dòng 5–7).

### TB6-04 · loại 6 (Tính toán hoặc biến đổi sai) · Câu III · luong-giac-rut-an-sai-guong
Nguồn: Đề kiểm tra học kỳ I lớp 9, Phòng VH-XH phường Ba Đình (Hà Nội), đề chính thức, ngày 18/12/2025 (kèm hướng dẫn chấm 9 trang), câu Bài IV.1 ([link](https://thcs.toanmath.com/2025/12/de-hoc-ky-1-toan-9-nam-2025-2026-phuong-ba-dinh-ha-noi.html), nguyen-van). Quan hệ: giu-nguyen. Giữ nguyên câu đề và hình b. Lời giải theo hướng dẫn chấm Ba Đình, sai khi rút MA từ tan AMO = OA/MA (nhân thay vì chia). Kết quả 14 cm không vô lý ngay (cùng cỡ với bán kính 25 cm), em phải kiểm phép biến đổi.

**Đề:** Một người thợ muốn treo một chiếc gương có dạng hình tròn vào một đinh móc tại điểm M bằng hai đoạn dây bằng nhau MA, MB không dãn để gương được cân bằng (không tính các nút thắt buộc tại 2 đầu A và B). Mỗi đoạn dây lần lượt tiếp xúc với viền gỗ của gương tại điểm A và B (như hình vẽ). Biết bán kính của chiếc gương là OA = 25 cm và góc giữa đoạn dây MA với phương thẳng đứng là góc AMO = 30°. Hỏi chiều dài mỗi đoạn dây MA, MB bằng bao nhiêu? (làm tròn kết quả đến hàng đơn vị).

**Hình:** Hình b của đề Ba Đình: gương tròn tâm O bán kính OA = 25 cm, đinh M ở trên, MO thẳng đứng; MA, MB tiếp xúc gương tại A, B; góc AMO = 30°. Nhãn: 25 cm Góc: 30°

1. Vì hai dây MA, MB tiếp xúc với viền gương tại A và B nên MA, MB là tiếp tuyến của đường tròn (O), suy ra MA ⊥ OA.
2. Xét tam giác MAO vuông tại A, ta có: tan AMO = OA/MA (tỉ số lượng giác của góc nhọn).
3. ⇒ MA = OA · tan AMO = 25 · tan 30° ≈ 14 (cm). ◀ **lỗi**
4. Vậy mỗi đoạn dây MA, MB dài khoảng 14 cm.

- Sửa: ⇒ MA = OA : tan AMO = 25 : tan 30° ≈ 43 (cm). Vậy mỗi đoạn dây dài khoảng 43 cm.
- Vì sao: Từ tan AMO = OA/MA phải suy ra MA = OA : tan AMO; lời giải lại nhân (biến đổi đẳng thức sai khi rút ẩn ở mẫu). Tỉ số lượng giác ở dòng 2 đúng; ≈, đơn vị, làm tròn đều đúng hình thức.
- Biểu điểm: Ba Đình HK1 2025-2026, Bài IV.1 (1,0đ): "MA, MB là tiếp tuyến … suy ra MA ⊥ OA" 0,25; "OA/MA = tan AMO" 0,25; "MA = 25/tan 30°" 0,25; "MA = 43,03… ≈ 43 (cm). Vậy mỗi đoạn dây MA, MB khoảng 43 cm" 0,25.
- Chấp nhận bấm: L2
- Kiểm: Python: 25/tan 30° = 43,30 ≈ 43; 25·tan 30° = 14,43 ≈ 14.

### TB6-05 · loại 6 (Tính toán hoặc biến đổi sai) · Câu IV · luong-giac-nham-ti-so
Nguồn: Đề kiểm tra giữa học kì I Toán 9, TH & THCS Đông Ngạc (Hà Nội), ngày 29/10/2026, câu Bài IV.a ([link](https://thcs.toanmath.com/2026/10/de-giua-ki-1-toan-9-nam-2026-2027-truong-th-thcs-dong-ngac-ha-noi.html), nguyen-van). Quan hệ: giu-nguyen. Giữ nguyên câu đề. BC, AH tính đúng; khi tính góc ACB lấy tan bằng cạnh kề chia cạnh đối (16/12), ra 53° (số đo hợp lý nên không lộ).

**Đề:** Cho tam giác ABC vuông tại A (AB < AC), đường cao AH (H ∈ BC). Biết AB = 12 cm, AC = 16 cm. Hãy tính độ dài các đoạn thẳng BC, AH và số đo góc ACB (số đo góc làm tròn đến độ).

**Hình:** Tam giác ABC vuông tại A, BC nằm ngang, đường cao AH. Nhãn AB = 12 cm, AC = 16 cm (dữ kiện). Nhãn: 12 cm; 16 cm

1. Tam giác ABC vuông tại A nên BC² = AB² + AC² = 12² + 16² = 144 + 256 = 400 (định lí Pythagore), suy ra BC = 20 (cm).
2. Tam giác ABC vuông tại A có AH là đường cao nên AH · BC = AB · AC (cùng bằng hai lần diện tích tam giác ABC), suy ra AH = (AB · AC)/(BC) = (12 · 16)/(20) = 9,6 (cm).
3. Xét tam giác ABC vuông tại A, ta có tan ACB = AC/AB = 16/12 = 4/3 ⇒ góc ACB ≈ 53°. ◀ **lỗi**
4. Vậy BC = 20 cm, AH = 9,6 cm, góc ACB ≈ 53°.

- Sửa: tan ACB = AB/AC = 12/16 = 3/4 (cạnh đối chia cạnh kề của góc C) ⇒ góc ACB ≈ 37°.
- Vì sao: Với góc C, cạnh đối là AB, cạnh kề là AC; lời giải lấy AC/AB nên ra góc B (≈ 53°) chứ không phải góc C. BC, AH tính đúng. Kết luận 53° là hệ quả của dòng 3.
- Biểu điểm: Lời giải tham khảo đề Đông Ngạc: BC = 20 cm, AH = 9,6 cm, góc ACB ≈ 37°.
- Chấp nhận bấm: L2, L3
- Kiểm: Python: hypot(12, 16) = 20; 12·16/20 = 9,6; atan(12/16) = 36,87° ≈ 37°; atan(16/12) = 53,13° ≈ 53°.

### TB0-01 · loại 0 (Lời giải đủ điểm) · Câu I.2 · chung-minh-rut-gon-du-diem
Nguồn: Đề khảo sát chất lượng tháng 12 Toán 9, THCS Trưng Vương (Hà Nội), đề chính thức, ngày 03/12/2026 (kèm biểu điểm), câu Bài II.2 ([link](https://thcs.toanmath.com/thcs-pdf/de-khao-sat-toan-9-thang-12-nam-2026-truong-thcs-trung-vuong-ha-noi.pdf), nguyen-van). Quan hệ: giu-nguyen. Chỉ giữ biểu thức B. Lời giải theo đúng các dòng biểu điểm Trưng Vương.

**Đề:** Cho biểu thức B = (2)/(√x − 2) + (1)/(√x + 2) − (√x + 6)/(4 − x) với x ≥ 0, x ≠ 4. Chứng minh B = (4)/(√x − 2).

1. Với x ≥ 0, x ≠ 4 ta có: B = (2)/(√x − 2) + (1)/(√x + 2) + (√x + 6)/((√x + 2)(√x − 2))
2. B = (2(√x + 2) + (√x − 2) + √x + 6)/((√x + 2)(√x − 2))
3. B = (2√x + 4 + √x − 2 + √x + 6)/((√x + 2)(√x − 2)) = (4√x + 8)/((√x + 2)(√x − 2))
4. B = (4(√x + 2))/((√x + 2)(√x − 2)) = (4)/(√x − 2).
5. Vậy B = (4)/(√x − 2) với x ≥ 0, x ≠ 4.

- Sửa: Lời giải đủ điểm: đổi dấu phân thức thứ ba đúng, quy đồng, rút gọn đủ bước, kết luận kèm điều kiện.
- Vì sao: Mỗi dòng ứng với một dòng 0,25 điểm trong biểu điểm Trưng Vương. Bẫy: đổi −(√x + 6)/(4 − x) thành +(√x + 6)/(x − 4) là đúng, không phải lỗi.
- Biểu điểm: Trưng Vương KS 12/2026, Bài II.2 (1,0đ): bốn dòng, mỗi dòng 0,25.
- Chấp nhận bấm: (đủ điểm)
- Kiểm: Kiểm bằng sympy trong /tmp (chk.py): simplify(B − 4/(√x − 2)) = 0; tử 2(√x+2) + (√x−2) + √x + 6 = 4√x + 8.

### TB0-02 · loại 0 (Lời giải đủ điểm) · Câu II.1 · bpt-co-mau-du-diem
Nguồn: Đề kiểm tra giữa học kì I Toán 9, TH & THCS Đông Ngạc (Hà Nội), ngày 29/10/2026, câu Bài I.d ([link](https://thcs.toanmath.com/2026/10/de-giua-ki-1-toan-9-nam-2026-2027-truong-th-thcs-dong-ngac-ha-noi.html), nguyen-van). Quan hệ: giu-nguyen. Giữ nguyên câu đề. Lời giải đủ bước, có lý do đổi chiều.

**Đề:** Giải bất phương trình (2x − 7)/(12) − (x − 1)/(3) ≥ (x + 2)/(4).

1. (2x − 7)/(12) − (4(x − 1))/(12) ≥ (3(x + 2))/(12)
2. ⇔ 2x − 7 − 4(x − 1) ≥ 3(x + 2)
3. ⇔ 2x − 7 − 4x + 4 ≥ 3x + 6
4. ⇔ −2x − 3 ≥ 3x + 6 ⇔ −5x ≥ 9
5. ⇔ x ≤ (−9)/(5) (chia hai vế cho −5 < 0 nên đổi chiều bất phương trình).
6. Vậy bất phương trình có nghiệm x ≤ (−9)/(5).

- Sửa: Lời giải đủ điểm: quy đồng đúng, phá ngoặc −4(x − 1) = −4x + 4 đúng, đổi chiều khi chia cho số âm, có kết luận.
- Vì sao: Đây là lời giải chuẩn; có hai chỗ hay sai (phá ngoặc có dấu trừ, chia cho số âm) đều làm đúng.
- Biểu điểm: Như Giảng Võ Bài I.3: quy đồng và khử mẫu 0,25; giải và kết luận 0,25.
- Chấp nhận bấm: (đủ điểm)
- Kiểm: Kiểm bằng sympy trong /tmp (chk.py): solve((2x−7)/12 − (x−1)/3 ≥ (x+2)/4) ⇔ x ≤ −9/5; 2x − 7 − 4(x − 1) = −2x − 3.

### TB0-03 · loại 0 (Lời giải đủ điểm) · Câu II.2 · chuyen-dong-lap-pt-du-diem
Nguồn: Đề kiểm tra cuối kỳ học kì I Toán 9, THCS Ái Mộ (phường Bồ Đề, Hà Nội), mã đề 902, ngày 25/12/2025 (kèm hướng dẫn chấm), câu Bài III.2 ([link](https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ki-1-toan-9-nam-2025-2026-truong-thcs-ai-mo-ha-noi.html), nguyen-van). Quan hệ: giu-nguyen. Giữ nguyên câu đề (dạng chuyển động, đổi 45 phút ra giờ). Lời giải theo hướng dẫn chấm Ái Mộ, viết đủ bước giải.

**Đề:** Giải bài toán bằng cách lập phương trình: Một người đi xe máy từ A đến B với vận tốc 40 km/h. Lúc về, cũng trên quãng đường đó xe máy đi với vận tốc 30 km/h nên thời gian về nhiều hơn thời gian đi là 45 phút. Tính độ dài quãng đường AB.

1. Gọi độ dài quãng đường AB là x (km) (x > 0).
2. Thời gian người đó đi từ A đến B là x/40 (giờ), thời gian đi từ B về A là x/30 (giờ).
3. Đổi 45 phút = 3/4 giờ. Vì thời gian về nhiều hơn thời gian đi 45 phút nên ta có phương trình: x/30 − x/40 = 3/4.
4. ⇔ 4x/120 − 3x/120 = 90/120 ⇔ 4x − 3x = 90 ⇔ x = 90 (thoả mãn điều kiện).
5. Vậy quãng đường AB dài 90 km.

- Sửa: Lời giải đủ điểm: gọi ẩn có đơn vị và điều kiện, đổi đơn vị thời gian, giải đủ bước, đối chiếu, kết luận.
- Vì sao: Mỗi dòng ứng với một dòng biểu điểm Ái Mộ (gọi ẩn 0,25; hai biểu thức thời gian 0,25 + 0,25; phương trình 0,25; giải 0,5; kết luận 0,25).
- Biểu điểm: Ái Mộ CK1 2025-2026, Bài III.2: "Gọi độ dài quãng đường AB là x (km), x > 0" 0,25; … "x = 90 (thoả mãn ĐK)" 0,25; "Vậy chiều dài của đoạn đường AB dài 90 km" 0,25.
- Chấp nhận bấm: (đủ điểm)
- Kiểm: Kiểm bằng sympy trong /tmp (chk.py): solve(x/30 − x/40 = 3/4) = [90].

### TB0-04 · loại 0 (Lời giải đủ điểm) · Câu III · vanh-khuyen-du-diem
Nguồn: Đề khảo sát chất lượng tháng 12 Toán 9, THCS Trưng Vương (Hà Nội), đề chính thức, ngày 03/12/2026 (kèm biểu điểm), câu Bài IV.1b ([link](https://thcs.toanmath.com/thcs-pdf/de-khao-sat-toan-9-thang-12-nam-2026-truong-thcs-trung-vuong-ha-noi.pdf), nguyen-van). Quan hệ: giu-nguyen. Giữ nguyên câu đề và hình. Lời giải theo biểu điểm Trưng Vương, đủ ≈, đơn vị, làm tròn.

**Đề:** Một họa tiết trang trí có dạng hình tròn với bán kính 4 dm được chia thành tám hình quạt “bằng nhau” và được tô màu trắng, màu đen xen kẽ. Lấy π ≈ 3,14. Người ta cắt bỏ phần bên trong họa tiết theo một hình tròn đồng tâm O bán kính OA = 2,5 dm (như hình vẽ). Hỏi diện tích phần màu đen còn lại là bao nhiêu đề-xi-mét vuông (làm tròn kết quả đến hàng phần trăm)?

**Hình:** Họa tiết tròn tâm O bán kính 4 dm, 8 hình quạt đen/trắng xen kẽ; phần trong hình tròn tâm O bán kính OA = 2,5 dm bị cắt bỏ (vẽ đường tròn trong, để trắng bên trong). Nhãn: 2,5 dm

1. Phần họa tiết còn lại là hình vành khuyên giới hạn bởi hai đường tròn đồng tâm O, bán kính R = 4 dm và r = OA = 2,5 dm.
2. Diện tích hình vành khuyên là: S_v = π(R² − r²) = π(4² − 2,5²) = 9,75π (dm²).
3. Tám hình quạt bằng nhau được tô đen, trắng xen kẽ nên phần màu đen chiếm một nửa hình vành khuyên.
4. Diện tích phần màu đen còn lại là: S = 9,75π : 2 = 4,875π ≈ 4,875 · 3,14 = 15,3075 ≈ 15,31 (dm²).
5. Vậy diện tích phần màu đen còn lại khoảng 15,31 dm².

- Sửa: Lời giải đủ điểm: giữ π đến bước cuối, dùng ≈ khi thay π ≈ 3,14 và khi làm tròn, đơn vị dm², làm tròn đến hàng phần trăm.
- Vì sao: Đúng các dòng biểu điểm Trưng Vương (diện tích vành khăn 0,25; diện tích phần đen ≈ 15,31 dm² 0,25).
- Biểu điểm: Trưng Vương KS 12/2026, Bài IV.1b (0,5đ): "Diện tích hình vành khăn" 0,25; "S = 9,75 : 2 = 4,875·3,14 = 15,3075 ≈ 15,31 (dm²)" 0,25.
- Chấp nhận bấm: (đủ điểm)
- Kiểm: Python: (16 − 6,25)/2·3,14 = 15,3075 ≈ 15,31.

### TB0-05 · loại 0 (Lời giải đủ điểm) · Câu IV · hai-tiep-tuyen-he-thuc-du-diem
Nguồn: Đề kiểm tra học kỳ I lớp 9, Phòng VH-XH phường Ba Đình (Hà Nội), đề chính thức, ngày 18/12/2025 (kèm hướng dẫn chấm 9 trang), câu Bài IV.2b ([link](https://thcs.toanmath.com/2025/12/de-hoc-ky-1-toan-9-nam-2025-2026-phuong-ba-dinh-ha-noi.html), nguyen-van). Quan hệ: giu-nguyen. Giữ nguyên ý b. Lời giải theo đúng hướng dẫn chấm Ba Đình.

**Đề:** Cho đường tròn (O; R) và một điểm M nằm ngoài đường tròn (O). Từ M kẻ các tiếp tuyến MA, MB tới đường tròn (O) (A, B là các tiếp điểm). Gọi giao điểm của MO và AB là H. Chứng minh MO ⊥ AB và OH · OM = R².

**Hình:** Đường tròn (O; R); M ngoài, bên trái. MA, MB tiếp tuyến (A trên, B dưới). H = MO ∩ AB. Không kí hiệu góc vuông (MO ⊥ AB là điều phải chứng minh).

1. Vì MA, MB là hai tiếp tuyến của (O) cắt nhau tại M nên MA = MB, suy ra M thuộc đường trung trực của AB.
2. Lại có OA = OB (= R) nên O thuộc đường trung trực của AB. Suy ra MO là đường trung trực của AB, do đó MO ⊥ AB tại H.
3. Vì MA là tiếp tuyến của (O) tại A nên MA ⊥ OA, tức là góc OAM = 90°.
4. Xét ΔOAH và ΔOMA có: góc AOH chung; góc OHA = góc OAM = 90°. Suy ra ΔOAH ∽ ΔOMA (g.g).
5. Suy ra OA/OM = OH/OA (các cạnh tương ứng tỉ lệ), do đó OH · OM = OA² = R².
6. Vậy MO ⊥ AB và OH · OM = R².

- Sửa: Lời giải đủ điểm: mọi khẳng định đều có lý do (tính chất hai tiếp tuyến, đường trung trực, tiếp tuyến ⊥ bán kính, g.g).
- Vì sao: Đúng các dòng hướng dẫn chấm Ba Đình (0,25 mỗi dòng). Góc OHA = 90° ở dòng 4 đã được chứng minh ở dòng 2, không phải "nhìn hình".
- Biểu điểm: Ba Đình HK1 2025-2026, Bài IV.2b (1,25đ): "MA = MB suy ra M nằm trên đường trung trực của AB" 0,25; "OA = OB (= R) nên O thuộc đường trung trực" 0,25; "MO ⊥ AB" 0,25; "ΔOAH ∽ ΔOMA (g-g)" 0,25; "OH.OM = OA² = R²" 0,25.
- Chấp nhận bấm: (đủ điểm)
- Kiểm: Dựng hình bằng toạ độ (geo.py): O(0,0), M(−5,0), R = 2: H(−0,8; 0), OH·OM = 0,8·5 = 4 = R².

