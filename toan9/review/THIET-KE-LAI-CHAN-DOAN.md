# Thiết kế lại bài chẩn đoán Toán 9 HK1 · 14/12/2026

Đầu vào:
- comment của chị trên bảng duyệt (26 vị trí);
- Công văn 6950/SGDĐT-GDTrH-GDTH ngày 04/12/2026 (cấu trúc đề chung của Hà Nội);
- 22 đề tham khảo, khảo sát và giữa kì của các trường Hà Nội năm học 2026–2027.

## 0. Độ tin cậy của bằng chứng

- **Công văn 6950 chỉ quy định cấu trúc:** 5 câu, 11 ý, tự luận 90 phút. **Không có phạm vi theo bài hay tuần, không có biểu điểm.** Muốn biết "có thi không" thì phải nhìn đề thật.
- **Đề đọc nguyên văn được 7 đề:** Giảng Võ, Trần Phú B, Đông Ngạc (2 đề), Trưng Vương, một phần Lương Thế Vinh và Newton-Pascal GK1.
- **Phần lớn đề còn lại đăng dạng ảnh:** nội dung được dựng lại từ lời giải tham khảo do AI viết trên toanmath, nên **chỉ tin được ở mức "có dạng bài này"**, không tin cách chấm.
- **4 đề khảo sát làm theo format thi vào 10** (Trần Phú B, Hoài Đức, Yên Thường, Yên Nghĩa): 120 phút, có thống kê–xác suất. Không tính vào cấu trúc HK1.
- **Biểu điểm thật chỉ có 1** (Trưng Vương, khảo sát tháng 12).
- **Đề thật ngày 18/12 chưa thi.** Nên đối chiếu lại sau ngày 18/12.

## 1. Đề Hà Nội thật sự hỏi gì (đếm trên 22 đề)

| Câu | Dạng xuất hiện nhiều | Không thấy |
|---|---|---|
| I.3 (ý phụ) | Tìm x để P = a (5 đề) · P < a kèm x nguyên/tự nhiên nhỏ nhất/nguyên tố (4) · GTLN/GTNN (4) · x nguyên để P nguyên (3) | So sánh P với 1 |
| II.1 | BPT có mẫu số (~11) · **BPT lời văn thực tế, đáp số phải làm tròn theo nghĩa thực tế (10 đề)** · PT chứa ẩn ở mẫu có loại nghiệm (5) · PT tích, A² = B² (3) | |
| II.2 | Làm chung công việc (7) · giá niêm yết + giảm % (5) · chuyển động (3) · vượt mức % (2) · lãi suất (2) · vé/doanh thu (2) | |
| Kiểu số ở II.2 | Hệ số % là số thập phân (0,85; 6,5%), thời gian là phân số (36 phút = 3/5 giờ), đổi đơn vị tiền. Đáp số luôn nguyên | |
| III | Lượng giác (12 đề): thang, cầu trượt, diều, bóng cây/cột cờ/hải đăng, góc hạ, khinh khí cầu, tàu ngầm · **Đường tròn (10 đề): khăn bàn, bánh chia hình quạt, quạt giấy, logo, vành khuyên** · gần như luôn phải làm tròn (đơn vị, 1 chữ số, phần trăm), thường cho π ≈ 3,14 | Tỉ số lượng giác góc đặc biệt hiếm (2 đề) |
| IV | Hai/ba đường cao (7) · tam giác vuông + đường cao + hình chiếu (7) · hai tiếp tuyến (4) · nửa đường tròn + tiếp tuyến (2). Ý 1 luôn là 4 điểm cùng thuộc đường tròn; ý 2 hệ thức tích từ đồng dạng | |
| V | Cực trị thực tế (rào vườn, giá bán, thuê xe) | |
| **Không thấy trong đề nào** | | **Căn bậc ba · vị trí tương đối hai đường tròn · bất đẳng thức theo tính chất (so sánh −a + 5 và −b + 5)** |

**Biểu điểm thật (Trưng Vương)** có điểm riêng cho từng việc trình bày:
- "Thay x = 9 (TMĐK) vào A: 0,25";
- "Thử lại … (ktm) … (tm). Vậy x = 4": 0,25;
- "Hs không dùng dấu xấp xỉ: trừ 0,25đ";
- câu kết luận có 0,25 riêng.

## 2. Bài test hỏng theo những kiểu nào

Mỗi câu chẩn đoán là một **phép đo**: em làm sai thì máy kết luận "em hổng mảnh X". Mọi lỗi thiết kế quy về 6 kiểu:

| Kiểu hỏng | Nghĩa | Ví dụ đang có |
|---|---|---|
| **H1. Báo hổng oan** (em biết nhưng bị chấm sai) | Không nhập được, đề mơ hồ, có 2 lỗi trong một lời giải | P2: không có nút ≥; Câu 1: không có nút √; TB "thiếu đơn vị" có 2 chỗ sai cùng lúc; TB "thiếu điều kiện (1)" có 9/6 chưa rút gọn |
| **H2. Báo biết nhầm** (em không biết mà vẫn đúng) | Đề lộ đáp án hoặc lộ cách làm; đoán được; câu lặp nên nhớ đáp án | C2: đề cho sẵn "ngoài điều kiện x ≥ 0", nên không đo được lỗi quên x ≥ 0; C4: đề cho sẵn dạng m(√11 + √3), lộ biểu thức liên hợp; Phần 3 câu 1 chỉ có 2 lựa chọn |
| **H3. Đổ lỗi sai mảnh** | Một câu đo nhiều kỹ năng, sai không biết vì đâu | Hệ có hệ số phân số: sai vì giải hệ hay vì tính phân số? Bài lập hệ: sai vì lập sai hay giải sai? |
| **H4. Hổng độ phủ** | Đề thi có mà bài không đo | BPT lời văn (10/22 đề); I.3 chỉ có một dạng "B = v"; Câu II.2 chỉ có "hai lớp quyên góp"; Câu III chỉ có cây/thang; Câu IV chỉ có hai tiếp tuyến; thiếu vành khuyên, hình quạt có làm tròn |
| **H5. Tốn thời gian vô ích** | Đo thứ không thi, ăn vào 40 phút | C6 căn bậc ba, D6 hai đường tròn, P5 tính chất bất đẳng thức: không đề nào có |
| **H6. Hỏi lại vô nghĩa / lặp** | Bộ câu nhỏ: câu hỏi lại sau khi sai trùng câu vừa sai, hai em cạnh nhau cùng một câu | C3, C6, C8, Câu 4, TB "thiếu lý do" (12 lần sinh ra đúng 1 đề) |

**Nguyên tắc chung rút ra:**
1. Một câu chỉ đo một mảnh. Câu tổng hợp thì tách bước để biết sai ở đâu.
2. Đề không được lộ điều kiện, dạng đáp án hay cách làm. Đây là luật A10 sẵn có.
3. Em biết thì phải nhập được.
4. Mỗi lời giải ở Phần 3 có đúng một lỗi, mọi chỗ khác trình bày chuẩn theo biểu điểm.
5. Bỏ thứ đề không thi; dồn thời gian cho thứ thi nhiều.
6. Câu hỏi lại phải khác câu vừa sai.

## 3. Trả lời từng comment

| Vị trí | Chị viết | Đối chiếu | Đề xuất |
|---|---|---|---|
| C2 Điều kiện xác định | Đề đang nhắc em về ĐKXĐ; lỗi hay gặp là quên một vài trường hợp (nhớ mẫu ≠ 0, quên căn) | Đúng, đây là kiểu hỏng H2. Ngô Sĩ Liên có hỏi thẳng ĐKXĐ của √(3x − 12), 1/√(7 − 2x) | Hỏi "Tìm điều kiện xác định của A", em **gõ đủ các điều kiện** (có nút ≥, >, ≠). Thêm câu dễ nhầm 1/√x (phải x > 0). Mã lỗi: thiếu x ≥ 0, thiếu x ≠ …, ra x ≠ 5 thay vì 25, dùng ≥ thay vì > |
| C3 Đưa thừa số ra ngoài | Lặp 2 câu | Bộ câu dễ nhầm chỉ có 56 câu (H6) | Mở rộng bộ câu (thêm a√b · c, thừa số âm, căn có biến); chặn câu hỏi lại trùng câu vừa sai |
| C8 Khai căn tích/thương | Lặp; cần thêm căn của cả phân số | Đúng | Thêm dạng √(a/b) bên cạnh √a/√b và √(a + b); không lặp dạng giữa câu đầu và câu hỏi lại |
| C4 Trục căn thức | Đổi cách hỏi: "…Sau khi rút gọn, kết quả có dạng m(…). Tìm m" | Đúng hướng. Lưu ý: nếu điền sẵn (√11 + √3) trong ngoặc thì lộ biểu thức liên hợp (H2) | Đổi đúng câu chị viết, xưng "em" theo luật xưng hô của web (chị viết "Bạn": cần chị chốt). Trong ngoặc ghi dạng chung "m(√a + √b)" |
| C6 Căn bậc ba | Lặp | **Không đề nào có căn bậc ba** (H5) | Bỏ khỏi bài chẩn đoán (vẫn để trong tự luyện) |
| P2 BPT | Cần nút ≥ | Đúng (H1) | Thêm thanh nút ≥ ≤ > < ≠ √ ; − cho mọi ô trả lời |
| P3 Hệ phương trình | Hệ có quá đơn giản không; thêm phân số/thập phân thì nhiễu, sai không biết vì sao | Đề thật: giải hệ trực tiếp hệ số nguyên; phân số/thập phân nằm ở bài lập hệ (%, giờ lẻ) | **Tách hai mảnh**: P3 giữ hệ số nguyên (đo thuần thao tác cộng/thế); thêm cặp "cùng hệ đó viết bằng hệ số thập phân/phân số". Đúng P3 mà sai cặp thì lỗi là tính toán, không phải giải hệ (đúng tinh thần ma trận Q của học thích ứng). Ở Câu II.2, tách bước "lập hệ" khỏi "đáp số" |
| D4 Góc ở tâm, D5 Độ dài cung | Có chắc HK1 Hà Nội ra không | **Có: 7 đề (góc ở tâm, số đo cung), ~10 đề (độ dài cung, hình quạt, vành khuyên)**, luôn trong bối cảnh thực tế ở Câu III/IV.1, có làm tròn và π ≈ 3,14 | Giữ, nhưng đổi sang bài thực tế (quạt giấy, bánh chia phần, khăn bàn, vành khuyên), có làm tròn |
| D6 Hai đường tròn | (chị để "ổn") | **Không đề nào có** | Đề xuất bỏ khỏi chẩn đoán (cần chị chốt) |
| P5 Tính chất BĐT | (chị để "ổn") | **Không đề nào có** dạng so sánh −a + 5 và −b + 5 | Đề xuất bỏ (cần chị chốt) |
| Câu 1 (biểu thức) | Cần nút √ | Đúng (H1). Ý c chỉ có "B = v" (H4) | Thanh nút như P2; ý c xoay vòng 4 dạng thật: P = a; P < a + x nguyên/tự nhiên nhỏ nhất; x nguyên để P nguyên; GTLN/GTNN |
| Câu 2.2 lập hệ | Chỉ một dạng, sao không có vận tốc, năng suất | **Chị đúng.** Đề thật: làm chung (7), giảm giá % (5), chuyển động (3), vượt mức %, lãi suất, vé | 6 bối cảnh, số liệu %, giờ lẻ như đề thật. Hỏi thêm một bước lập hệ để biết sai do lập hay do giải |
| Câu 3 hình thực tế | Chỉ một dạng | Đề thật: 12 bối cảnh lượng giác + 10 bối cảnh đường tròn | Xoay vòng: bóng, góc hạ, diều hai góc, cầu trượt, hình quạt/vành khuyên; làm tròn đúng kiểu đề (đơn vị/1 chữ số/phần trăm, có π ≈ 3,14) |
| Câu 4 hình | 3 hình giống hệt | Đề thật: đường cao (7), tam giác vuông + đường cao (7), hai tiếp tuyến (4), nửa đường tròn (2) | 4 họ hình. Phần tính (độ dài, góc làm tròn đến độ) cho mỗi họ. Phần chứng minh vẫn trong backlog |
| TB thiếu điều kiện (1) | Thiếu điều kiện mà sao đề có điều kiện? | Tên loại lỗi gộp hai việc khác nhau ("thiếu điều kiện" và "chưa đối chiếu") nên gây nhầm (H1). Lời giải còn 9/6 chưa rút gọn (2 lỗi) | Tách bảng loại lỗi (mục 4). Câu này là "thay giá trị mà không nói TMĐK", đúng dòng biểu điểm Trưng Vương; sửa 9/6 |
| TB thiếu điều kiện (2) | Đây là thiếu đối chiếu điều kiện | **Chị đúng** | Xếp vào "chưa đối chiếu điều kiện" |
| TB thiếu kết luận | Trùng với (2) | Do hai loại lỗi chồng lên nhau | Bảng loại lỗi mới tách rõ |
| TB thiếu đơn vị | Hay sai ở chỗ gọi chiều cao không có (m) | Đúng. Lời giải hiện còn 2 lỗi cùng lúc (thiếu làm tròn và thiếu đơn vị) | Thêm kiểu "gọi ẩn thiếu đơn vị"; thêm kiểu "thiếu dấu ≈" (Trưng Vương trừ 0,25); mỗi lời giải một lỗi |
| TB thiếu lý do | Lặp cả 3 câu; nên có hình, thấy 2 cạnh/2 góc bằng nhau nhưng đề không cho, phải chứng minh | Đúng, đây là lỗi hay gặp nhất ở Câu IV | Thiết kế lại: lời giải dùng điều "nhìn hình thấy" mà chưa chứng minh. Có hình, nhiều họ hình, nhiều bối cảnh |
| TB "an" | Thiếu chuỗi giải hệ; bảo tính sai mà không thấy tính sai | Tên "tính sai" là **lỗi bảng duyệt của mình** (kiểu này là thiếu điều kiện của ẩn). Nhưng chị đúng: dòng "Giải hệ được …" bỏ cả chuỗi giải là lỗi thứ hai | Viết đủ chuỗi giải hệ; chỉ thiếu điều kiện của ẩn |
| TB biến đổi sai | 3 câu như nhau; nếu xuất hiện 2 lần phải khác, có lỗi tính toán thật chứ không chỉ đổi dấu | Đúng | Thêm lỗi tính toán thật (cộng phân số sai, nhân phân phối sai, chuyển vế sai); không bao giờ ra 2 câu cùng kiểu trong một bài |

## 4. Bảng loại lỗi trình bày mới (Phần 3)

Hiện tại "Thiếu điều kiện, hoặc chưa đối chiếu điều kiện" gộp hai việc khác nhau, nên chị và em đều nhầm. Đề xuất tách theo **việc em làm thiếu**, mỗi loại khớp một dòng biểu điểm:

1. Thiếu điều kiện: không nêu ĐKXĐ hoặc điều kiện của ẩn (ví dụ "Gọi số học sinh là x" mà không ghi x nguyên dương).
2. Không đối chiếu điều kiện: có điều kiện nhưng không kiểm tra giá trị tìm được hoặc giá trị được thay vào (nhận x = 3 khi ĐKXĐ là x ≠ 3; "Thay x = 9 vào A" mà không nói TMĐK).
3. Thiếu kết luận, hoặc kết luận không trả lời đúng câu hỏi.
4. Thiếu đơn vị, thiếu dấu ≈, hoặc làm tròn sai yêu cầu.
5. Thiếu lý do, hoặc dùng điều chưa chứng minh (nhìn hình mà suy ra).
6. Tính toán hoặc biến đổi sai.

## 5. Việc cần chị chốt
1. **Bỏ khỏi bài chẩn đoán** C6 (căn bậc ba), D6 (hai đường tròn), P5 (tính chất BĐT): không đề nào có. Vẫn giữ trong tự luyện.
2. **Xưng hô trong câu hỏi:** chị viết "Bạn hãy…", luật web đang là "em". Đề xuất "Em hãy…" hoặc câu không xưng hô như đề thi.
3. **PT chứa căn** (√(A²) = …, √(k(x + a)) = …) có ở 6 đề khảo sát, nhưng toàn là đề khảo sát (có thể là kiến thức học vượt). Có đưa vào không?
4. **Độ dài bài:** thêm bước lập hệ, thêm I.3 và các họ hình thì bài dài hơn 40 phút, trừ khi bỏ bớt mục 1. Đề xuất giữ khoảng 40 phút.

## 6. Chị đã chốt (14/12) và đã làm (chưa deploy, chờ chị duyệt vòng 2 trên bảng)

**Chị chốt:**
- Bỏ C6, D6, P5 khỏi bài chẩn đoán (vẫn còn trong tự luyện).
- Câu hỏi không xưng hô, viết như đề thi.
- PT chứa căn chỉ đưa vào tự luyện.
- Sửa hết rồi chị duyệt lại trên bảng.

**Đã làm:**

| Phần | Thay đổi |
|---|---|
| Ô trả lời | Thanh nút ≥ ≤ > < ≠ √ ; − / ở mọi ô. Đọc được "x ≥ 0; x ≠ 25", "x>=0, x khác 25" |
| Phần 1 (13 câu, trước là 15) | C1 · **C2D** (ghi đủ ĐKXĐ, có dạng 1/√x phải x > 0; mã lỗi tự suy ra từ chỗ thiếu: NOROOT, NODEN, NOSQ, STRICT, POS) · C3 (bộ câu lớn hơn) · C8 (thêm √(a/b)) · C4 (đổi cách hỏi, không lộ biểu thức liên hợp) · **P2M** (BPT có mẫu số) · P1T · P3 · **P3S** (cặp với P3: hệ số thập phân/phân số) · H1 · D3 · D4, D5 (bối cảnh thực tế, π ≈ 3,14, làm tròn; chỉ chọn số liệu mà π ≈ 3,14 hay phím π ra cùng đáp số) |
| Câu hỏi lại khi sai | Luôn khác câu vừa sai |
| Câu 1 ý c | 4 dạng: P = a · số tự nhiên nhỏ nhất để P < a / P > a · x nguyên để P nguyên · GTLN/GTNN |
| Câu 2.1 | Thêm **bất phương trình lời văn** (mua hàng giảm giá, taxi, thang máy, điểm thi, tiết kiệm), đáp số nguyên, bắt lỗi làm tròn sai chiều |
| Câu 2.2 | 6 bối cảnh (quyên góp, giảm giá %, làm chung công việc, xuôi ngược dòng, vượt mức %, lãi suất). **Ý a: chọn hệ đúng (một lần)**, ý b: đáp số. Hai đáp số luôn khác nhau |
| Câu 3 | 8 bối cảnh: cây có tầm mắt, thang (2 kiểu), diều, góc tia nắng, bóng cột cờ/hải đăng/toà nhà, góc hạ từ đài quan sát, máng trượt |
| Câu 4 | 4 họ hình: hai tiếp tuyến, tam giác vuông + đường cao, nửa đường tròn, hai đường cao (có hình vẽ, có lời giải từng ý) |
| Phần 3 | Bảng 6 loại lỗi mới; 16 kiểu lời giải (mỗi loại 2–3 kiểu), **mỗi lời giải đúng một lỗi**; bài hình có hình vẽ; mỗi bài chẩn đoán lấy mỗi loại một câu + một lời giải đủ điểm |
| Bài đang làm dở của phiên bản cũ | Tự bắt đầu bài mới (T9-TEST đang có một bài làm dở) |

**Còn hạn chế:**
- Loại lỗi 4 (thiếu lý do/chưa chứng minh) mới có **3 bài chứng minh** viết tay. Muốn đa dạng hơn phải viết thêm từng bài, vì máy không sinh tự động được.
- Phần chứng minh Câu IV và Câu V vẫn làm vào vở.

## 7. Bản 3 (14/12 tối): bỏ máy sinh câu, dùng ngân hàng câu soạn sẵn

Chị yêu cầu: không sinh câu bằng thuật toán thay số; lấy câu từ đề thật, học từ đó rồi phát triển.

**Cách làm:**
1. 9 agent soạn song song, mỗi agent một nhóm vị trí, theo `toan9/bank/chandoan/BRIEF.md`.
   Với mỗi câu, agent tìm câu gốc trong đề Hà Nội và trích nguyên văn, liệt kê bước giải và lỗi hay gặp ở từng bước, rồi soạn câu sao cho mỗi đáp án sai ứng với một lỗ hổng.
2. 4 agent khác giải mù (không xem đáp án) toàn bộ 195 câu. Đáp số khớp 234/235 ý; ý lệch là do cách gõ, đã sửa bộ đọc. Agent giải mù cũng báo các kiểu hỏng; mỗi nhóm đã sửa một vòng.
3. Web đọc ngân hàng qua `bank/chandoan/build.mjs` → `web/src/bankdata.js`. Câu chị đánh dấu "Bỏ câu" trên bảng duyệt sẽ không vào web.

**Ngân hàng:** 195 câu. Phần 1 có 95 câu (6–8 câu mỗi mảnh), Phần 2 có 69 bài (8–14 bài mỗi câu đề), Phần 3 có 33 lời giải (4–5 cho mỗi loại lỗi và cho lời giải đủ điểm). 170 câu có câu gốc nguyên văn, 19 câu không có câu gốc (giữ theo chị chốt).

**Chị chốt 14/12 (vòng câu hỏi thứ hai):**
- Làm tròn trung gian hợp lý được chấp nhận. Các nhóm hình đã đổi số liệu để mọi cách làm tròn hợp lý ra cùng đáp số.
- Câu không có câu gốc vẫn giữ, có gắn nhãn.
- Chấp nhận việc em dùng máy tính giải hệ: P3/P3S chỉ đo việc ra đúng nghiệm.
- Giữ ý hỏi ĐKXĐ ở 3 câu của Câu 1.

**Kiểu hỏng kiểm tra chéo bắt được (đã sửa):**
- Ý "chọn hệ đúng" bị lộ: phương án đúng luôn là phương án giống các phương án khác nhất, đoán trúng 14/14. Nay các phương án xếp theo lưới 2×2, đoán theo hình thức chỉ trúng khoảng 25%.
- Câu nhắc "bấm nút Vô nghiệm" chỉ có ở câu đáp án vô nghiệm, nên lộ đáp án.
- Hình hoặc toạ độ để lộ đáp số.
- Đáp số dễ đoán: 90°, 60°, m = 0.
- Câu có lỗi định đo vẫn ra đúng đáp số (cước xe).
- Có cặp câu trùng nhau giữa các vị trí.
- Lời giải ở Phần 3 có lỗi quá nhẹ, giáo viên có thể không trừ điểm.
- Có 5 cách gõ đúng nhưng bị chấm oan: đơn vị (56°, 6 cm), bất đẳng thức kép, "x = 0,05; y = 1/30", x², chữ "vô nghiệm".

**Còn mở:**
- Câu 2.2 ý a: chọn phương án "nhất quán" vẫn đoán trúng 50%. Muốn chặn hẳn thì phải đổi thiết kế lưới.
- Khối căn ở Phần 1: 12/35 câu vẫn bấm máy ra đáp số. Đã ghi trong `kieu_hong` từng câu.
- Dạng A² = B² chưa có câu gốc đúng dạng. Đối chiếu lại sau đề ngày 18/12.
