# Nhóm kc_nguyen · Phần 1 (kiến thức), cụm Số nguyên Z1–Z9

Soạn 16/12/2026. Dữ liệu: `kc_nguyen.json`, 26 câu, 7 vị trí. Mỗi câu một ô (riêng Z9-04 hai ô: lãi/lỗ và số tiền), đo đúng một mảnh. Mục đích theo chị chốt: chẩn đoán mảnh nào hổng, không luyện dạng đề.

| Vị trí | Số câu | Câu gốc nguyên văn | Quan hệ với câu gốc |
|---|---|---|---|
| Z2 so sánh, sắp xếp, liệt kê tập Z | 4 | 4 | 2 giữ nguyên, 2 phát triển |
| Z3 cộng số nguyên | 3 | 3 | giữ nguyên (bỏ phương án) |
| Z4 trừ số nguyên | 3 | 3 | 1 giữ nguyên, 2 phát triển |
| Z5 quy tắc dấu ngoặc | 4 | 4 | 2 giữ nguyên, 2 phát triển |
| Z6 nhân/chia, dấu của tích, luỹ thừa số âm | 4 | 4 | phát triển |
| Z7 tìm x trong Z, tích bằng 0 | 4 | 4 | giữ nguyên |
| Z9 bài thực tế | 4 | 4 (1 từ đề cương) | 2 giữ nguyên, 2 phát triển |

Tất cả câu đều có câu gốc trích nguyên văn: 25 câu lấy từ `de.json`, 1 câu lấy từ đề cương Tân Khai 2026–2027 (PDF chữ, có URL). Riêng Z4-03 không có câu gốc đúng dạng: câu này mượn phép trừ số âm của Ngọc Lâm và đổi số bị trừ thành số dương.

## 1. Chọn và bỏ mảnh

| Mảnh | Quyết định | Vì sao |
|---|---|---|
| **Z2** so sánh, sắp xếp | **Giữ** | Có ở 20/21 đề có trắc nghiệm, là dạng hay gặp nhất của cụm. Lỗi "so sánh số âm như số tự nhiên" là gốc của nhiều lỗi khác |
| **Z3** cộng | **Giữ** | Bài 1 có ở 24/24 đề. Z3 là tiên quyết của Z4, Z7, Z9: không đo Z3 thì em sai Z4 cũng không biết vì đâu (H3). Ba câu ứng với ba cặp dấu |
| **Z4** trừ | **Giữ** | Tách 3 câu: âm trừ âm, nhỏ trừ lớn, dương trừ âm. Mỗi câu ứng với một lỗi riêng trong manh.json. Đã bỏ câu 2 − 7 + (−4) của Quốc Oai vì câu này đo lẫn cả Z3 |
| **Z5** dấu ngoặc | **Giữ, đo bằng biểu thức** | Hỏi đáp số thì không đo được: tính trong ngoặc trước hoặc bấm máy vẫn ra đúng. Vì vậy 3 câu yêu cầu **gõ biểu thức sau khi bỏ ngoặc, chưa tính**, 1 câu yêu cầu chọn mọi cách viết đúng. Hai đề (Cụm 14, Hát Môn) cũng hỏi đúng kiểu này |
| **Z6** dấu tích, luỹ thừa số âm | **Giữ** | Có 1 câu tính tích thuần, 1 câu kết hợp chia số âm với (−1)²⁰²⁵, 1 câu chọn các biểu thức có giá trị âm (mũ chẵn/lẻ, đếm số thừa số âm, thừa số 0), 1 câu chọn cách đặt thừa số chung đúng khi có −35 và 35. Đề có a·b + a·c có số âm ở 19/24 đề Bài 1. Luỹ thừa số âm không đứng thành câu riêng trong đề, chỉ có (−1)ⁿ nằm trong bài tính, nên không dùng −2⁴ |
| **Z7** tìm x | **Giữ, chỉ phần dấu** | Gồm x − 3 = −5, 75 − x = −24, tích bằng 0, và tích có thừa số x² + 9 (bẫy cố tìm nghiệm thứ hai). Các dạng có ngoặc nhiều tầng hay luỹ thừa thuộc Phần 2 (Bài 2) và mảnh N5, nên không đưa vào đây |
| **Z9** thực tế | **Giữ** | Câu tàu ngầm/Fansipan: em phải tự đặt −150, đề không cho trước. Có 2 câu nhiệt độ: một câu nhiều mốc (bẫy tính sai mốc), một câu đổi theo mỗi giờ. Có 1 câu lãi/lỗ "(dạng mới đề cương)" |
| Z1 số âm, số đối | **Bỏ (gộp)** | Câu số đối quá dễ, gần như ai cũng đúng nên không phân loại được em. Ý "độ sâu là số âm" đã nằm trong Z9-01. Lỗi đọc số âm cũng lộ ra ở Z2 |
| Z8 ước trong Z | **Bỏ** | Chỉ có ở 3/21 đề. Phần nâng cao (2x − 1 là ước của 4x + 3) thuộc nhóm 0,5 điểm, để tự luyện. Nếu chị muốn thêm thì chỉ cần 1 câu: gõ tập ước của −12 |

## 2. Đổi gì cho máy (tóm tắt; từng câu có `ban_giay`/`tren_may`)
- **Bỏ trắc nghiệm 4 phương án** (đoán đúng 25%). Câu tính đổi sang gõ số. Các phương án sai cũ được giữ lại làm mã lỗi, vì đề gốc thường đặt đúng các bẫy hay gặp (ví dụ (−12) + 7 có các phương án −19, 5, 19).
- **Sắp xếp:** em kéo thả thẻ (Z2-01, Z2-04).
- **Khẳng định Đúng/Sai** đổi sang chọn nhiều, không báo có bao nhiêu đáp án đúng (Z2-03, Z5-02, Z6-03, Z6-04).
- **Tích bằng 0, liệt kê tập:** một ô duy nhất, em gõ các giá trị cách nhau bởi `;`. Không báo số nghiệm (A10).
- **Chặn bấm máy tính:**
  - Z5 hỏi biểu thức, không hỏi đáp số. Nếu em gõ ra giá trị (mã `TINH_LUON`), máy nhắc "viết biểu thức, chưa tính" và **không** kết luận em hổng Z5.
  - Z6-04 hỏi cách đặt thừa số chung, không hỏi đáp số −3500.
  - Z6-03 hỏi dấu, không cần tính giá trị.
- **Cách gõ được chấp nhận** (`quy_uoc_cham` trong JSON):
  - số âm: − (U+2212), -, –, (−5), x = −5;
  - tập hợp: thứ tự tùy ý, có hoặc không có { }, có "hoặc";
  - biểu thức sau khi bỏ ngoặc: chấm theo tập các số hạng kèm dấu, thứ tự tùy ý, nhận cả cách viết + (−5);
  - đơn vị m, °C, "triệu đồng".

## 3. Kiểu hỏng còn lại, vấn đề mở
1. **Máy tính cầm tay: đã chốt (16/12).** Đầu bài chẩn đoán ghi "không dùng máy tính cầm tay". Các câu tính giữ như đề thật, không sửa vì lý do máy tính làm hộ. Z5 vẫn hỏi biểu thức vì đó là cách đo quy tắc dấu ngoặc, không phải để chặn máy tính.
2. **Z5 chấm theo số hạng:** cần viết bộ đọc biểu thức mới, vì web Toán 9 chưa có kiểu chấm này. Chưa quyết định có nhận cách viết `2025 + (−5) + 9 + (−2026)` không. Hiện đang nhận.
3. **Mã lỗi thuộc mảnh khác:**
   - Z7-02 có mã `TRU_AM_KHONG_DOI_DAU`: đây là lỗi Z4, không tính là hổng Z7.
   - Z9-03 có mã `DEM_GIO_THUA`: đây là lỗi đếm khoảng, không phải lỗi số nguyên.
   - Z5-02 khi em bỏ phương án e: lỗi giao hoán.

   Với các mã này, máy chỉ ghi nhận, không kết luận em hổng mảnh của câu.
4. **Z9-04, dạng lãi/lỗ, chưa có trong đề thật nào.** Câu gốc ở đề cương Tân Khai bị mơ hồ: "Hai tháng đầu công ty lỗ 225 triệu" có thể hiểu là tổng hai tháng (khi đó phương án A, lãi 137, đúng) hoặc mỗi tháng (phương án D, lỗ 88, đúng). Bản trên máy đã viết rõ là "mỗi tháng". Câu này đo đúng mảnh Z9: đặt dấu cho lỗ và lãi, rồi đọc dấu của kết quả.
5. **Thứ tự hỏi đề xuất:**
   - Z3 trước Z4.
   - Z4-01 (âm trừ âm) trước, sai thì hỏi Z4-03 (dương trừ âm) để tách lỗi.
   - Z5-01 hoặc Z5-03 trước, Z5-04 sau (hai ngoặc).
   - Z7-04 chỉ hỏi khi em đã đúng Z7-03.
6. **Chưa có câu "tìm số tự nhiên x" có nghiệm âm** (Ban Mai: "Tìm số tự nhiên x, biết x − 8 = −12"). Câu này cần nút "Không có giá trị nào" trên web Toán 6. Hợp với Phần 3 (T1, đối chiếu tập số) hơn là Phần 1.

## 4. Nguồn đã đọc
- `toan6/research/de.json`: lọc mọi câu gắn Z1–Z9, khoảng 130 câu từ 24 đề cuối HK1 và 13 đề giữa HK1. URL của từng câu ghi trong `nguon`.
- `toan6/research/DE-HK1-HANOI.md`, `KIEN-THUC-HK1.md`, `manh.json`.
- Đề cương Tân Khai 2026–2027: https://thcs.toanmath.com/2026/12/de-cuong-hoc-ki-1-toan-6-nam-2026-2027-truong-ththcs-tan-khai-ha-noi.html (PDF: `…/thcs-pdf/de-cuong-hoc-ki-1-toan-6-nam-2026-2027-truong-ththcs-tan-khai-ha-noi.pdf`). Đã đọc Câu 13 (lãi/lỗ), Câu 16 (quy tắc bỏ ngoặc), Bài 4–6 (cá chuồn, thẻ tín dụng, tủ đông). Các câu có công thức bị mất chữ khi trích.
- Lời giải đã kiểm lại độc lập bằng `/tmp/kcng/check.py` (eval, duyệt x, so tập số hạng): 26/26 khớp. Mọi đáp án sai đều khác đáp án đúng và khác nhau.

## 5. Vòng sửa 2 (16/12, sau kiểm tra chéo giải mù)
| Góp ý | Đã sửa |
|---|---|
| Z5 gõ biểu thức: cách viết tương đương | Z5-01 và Z5-03 có `luat_cham`: bỏ khoảng trắng; coi −, – và - như nhau; bỏ phần sau dấu =; nhận `+(−a)`; tách thành các số hạng kèm dấu rồi so như tập (thứ tự tùy ý). `chap_nhan` liệt kê sẵn mọi hoán vị số hạng, viết − hoặc -, có hoặc không khoảng trắng, có hoặc không dấu + ở đầu (144 cách gõ cho Z5-01, 40 cho Z5-03) |
| Z5-02 phương án e | **Quyết: e tính là đúng.** Câu hỏi nay ghi rõ "đổi chỗ các số hạng kèm theo dấu vẫn tính là đúng". Kết luận về Z5 dựa trên các phương án a, b, c, d. Nếu em bỏ e thì máy chỉ ghi nhận lỗi giao hoán |
| Z5-01 và Z5-04 gần giống nhau | Z5-04 đổi sang hỏi **dấu của từng số hạng** (A–D) trong hai ngoặc, một ngoặc sau dấu −, một ngoặc sau dấu +. Em chọn mọi số hạng mang dấu −. Câu này đo riêng lỗi đổi dấu cả ngoặc đứng sau dấu +. Có 16 cách chọn |
| Z9-04 phải gõ chữ "Lãi/Lỗ" | Ý a là chọn (Lãi / Lỗ / Không lãi không lỗ); ý b gõ số tiền |
| Z2-03 có d và f mâu thuẫn nhau | f đổi thành "−99 < −100" (sai). Nay không cặp khẳng định nào loại trừ nhau |
| Z2-02 hiện "&amp;lt;" | Đã ghi đúng dấu < |
| Z7-04 (x² + 9)(x − 2) = 0 | Dạng này chỉ có ở 1/24 đề và cần lập luận x² + 9 > 0, nên đã thay bằng 24 − (30 + x) = −7 (Phan Đình Giót). Tìm x có ngoặc, chuyển vế có ở 18/24 đề. Đáp án sai: −13 (lỗi Z4), −61 (tìm số trừ sai), −1 (giữ dấu khi bỏ ngoặc, lỗi Z5), 61 (tìm số hạng sai). Z7-03 (tích bằng 0) vẫn giữ vì có ở 8/24 đề |
| Z6-02 trộn luỹ thừa với phép chia | Chỉ còn 50 : (−2) = −25 (dấu của thương). Phần luỹ thừa số âm chỉ đo ở Z6-03 |
| Máy tính cầm tay (Z3, Z4, Z6, Z7) | Chị đã chốt: đầu bài ghi "không dùng máy tính cầm tay", giữ câu như đề thật |

Đã giải lại bằng script: 26/26 câu khớp đáp án.

## 6. Vòng sửa 3 (16/12, sau khi chị duyệt trên bảng)
- **Không còn ý nào phải gõ chữ.** Đã rà cả nhóm. Mọi ý gõ chỉ là số, tập số hoặc biểu thức số. Lãi/lỗ của Z9-04 là ô chọn (đã đổi ở vòng 2). Sắp xếp tên chất ở Z2-04 là kéo thả. Đơn vị (m, °C, triệu đồng) không bắt gõ: em gõ hay không gõ đơn vị đều được nhận.
- **Z5 nhận thêm cách gõ:**
  - khoảng trắng lệch, ví dụ `2025 -5 +9 -2026`;
  - số có khoảng trắng phân cách nghìn, ví dụ `2 026`;
  - các số hạng cách nhau bằng dấu phẩy hoặc dấu ;, ví dụ `2025, −5, +9, −2026`;
  - dạng `+ −5`.

  Luật chấm (`luat_cham`) đã bổ sung tương ứng. Riêng dấu chấm không nhận làm phân cách nghìn, vì ở lớp 6 dấu chấm là phép nhân. Đã kiểm bằng script: 153 cách gõ của Z5-01 và 48 cách gõ của Z5-03 đều ra đúng tập số hạng; không đáp án sai nào trùng.
- **Luỹ thừa:** mọi số mũ trong `de_bai`, `hoi`, `phuong_an`, `dap_an`, `loi_giai`, `dap_an_sai` đều viết thống nhất bằng `<sup>…</sup>`. Phần `nguon.nguyen_van` giữ nguyên như đề gốc.

## 7. Đề xuất: đo cách trình bày bài thực tế số nguyên (Z9), chưa làm
Phần 1 hiện chỉ đo được đáp số và mã lỗi đặt dấu. Đề xuất thêm hai dạng câu, thuộc Phần 3 hoặc Phần 2:
1. **Tìm lỗi trình bày (Phần 3, kiểu `tb`).** Cho một lời giải bài nhiệt độ nhiều mốc hoặc bài lãi/lỗ có **đúng một** lỗi, ví dụ:
   - viết phép tính thiếu dấu âm cho đại lượng ("nhiệt độ giảm 5 °C" ghi là + 5);
   - tính so với sai mốc;
   - kết luận thiếu "lãi" hoặc "lỗ", thiếu đơn vị °C hoặc m;
   - viết −88 triệu mà kết luận "lãi 88 triệu".

   Em chọn dòng sai và loại lỗi.
2. **Tự luận ngắn làm vào vở**, chị chấm tay: một bài nhiệt độ qua nhiều mốc như Z9-02, có dòng phép tính và câu trả lời.

Cần chị chốt chọn dạng nào và có cần bảng loại lỗi riêng cho số nguyên thực tế không.

## Vòng 4 (16/12, sau giải mù lại: `toan6/review/GIAI-MU-2026-12-16.md`)
| Câu | Đã sửa |
|---|---|
| Z2-03 | đổi khẳng định (e) thành −47 > −74 (vẫn đúng), không trùng −102, −114 với Z2-04. |
| Z5-04 | sửa chữ câu hỏi: hỏi số hạng nào có dấu − đứng ngay trước trong biểu thức sau khi bỏ ngoặc (thay "mang dấu −", tránh hiểu thành "bị đổi dấu"); đáp án không đổi (A, B, D). |

- Z6-03 giữ nguyên (founder chốt 16/12).
- Z2-04 không đổi; số liệu −102, −114 chỉ còn ở Z2-04.

## Vòng 5 (16/12, tech team tự kiểm: `toan6/review/TU-KIEM-2026-12-16.md`, QUYET-DINH 3f)
| Câu | Đã sửa |
|---|---|
| Z5-04 | bỏ khỏi chẩn đoán (tải đọc quá cao, QUYET-DINH 3f); Z5 còn Z5-01…03. |
| Z7-01 | A10: bỏ lời nhắc cách gõ riêng trong câu hỏi ("Gõ một số" / "Gõ tất cả giá trị…" lộ số nghiệm); mọi câu Z7 cùng lời "Giá trị của x:", web có lời nhắc gõ chung ở mọi ô. |
| Z7-02 | A10: bỏ lời nhắc cách gõ riêng trong câu hỏi ("Gõ một số" / "Gõ tất cả giá trị…" lộ số nghiệm); mọi câu Z7 cùng lời "Giá trị của x:", web có lời nhắc gõ chung ở mọi ô. |
| Z7-03 | A10: bỏ lời nhắc cách gõ riêng trong câu hỏi ("Gõ một số" / "Gõ tất cả giá trị…" lộ số nghiệm); mọi câu Z7 cùng lời "Giá trị của x:", web có lời nhắc gõ chung ở mọi ô. |
| Z7-04 | A10: bỏ lời nhắc cách gõ riêng trong câu hỏi ("Gõ một số" / "Gõ tất cả giá trị…" lộ số nghiệm); mọi câu Z7 cùng lời "Giá trị của x:", web có lời nhắc gõ chung ở mọi ô. |

- Z5-04 chuyển sang tự luyện (`chi_tu_luyen: true`, build bỏ qua); Z5 còn Z5-01…03. `toan6/web/test.mjs`: số ý multi 16 → 15 (ghi chú trong test).
- Z7-01…04: lời hỏi chung "Giá trị của x:" (A10).
- Không đổi số các câu chẩn đoán trùng đề luyện (QUYET-DINH 3f: đề luyện sẽ đổi số).
