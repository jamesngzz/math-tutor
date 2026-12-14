# Nhóm kc_hinh · Phần 1 hình học (KC:H1, KC:D3, KC:D4, KC:D5)

Soạn 14/12/2026, sửa vòng 1 cùng ngày. File dữ liệu: `kc_hinh.json` (29 câu). Mỗi câu một ô trả lời, đo một mảnh, 1–2 phút.

| Vị trí | Số câu | Có câu gốc nguyên văn | Dựng lại | Không có câu gốc |
|---|---|---|---|---|
| KC:H1 Tỉ số lượng giác | 7 | 6 | 0 | 1 (H1-02 góc phụ nhau) |
| KC:D3 Tiếp tuyến | 7 | 6 | 0 | 1 (D3-01 so d với R) |
| KC:D4 Góc ở tâm, số đo cung | 7 | 4 | 1 (D4-05, ý nan tre) | 2 (D4-04 cộng cung, D4-07 dây và cung) |
| KC:D5 Cung, quạt, vành khuyên | 8 | 8 | 0 | 0 |
| **Tổng** | **29** | **24** | **1** | **4** |

"Nguyên văn" ở đây nghĩa là đã đọc được chữ đề: PDF có lớp chữ, hoặc tôi tự đọc ảnh trang đề (Ngọc Hà, Ngô Gia Tự, Thành Công,
Tây Hồ, Ngô Sĩ Liên, Quảng Tân, Yên Thường, Nguyễn Trường Tộ, Newton-Pascal HK1). Riêng quạt Newton-Pascal GK1 thì số liệu nằm trên hình
(ảnh) nên lấy từ lời giải; chữ đề vẫn đọc được.

## Nguồn đã đọc

Bộ 22 đề trong `/tmp/t9/raw` (nhóm khác đã tải) và hai tài liệu tải thêm:
- **Đề cuối kì I THCS Ngô Gia Tự (Việt Hưng) 2025–2026**, có ma trận và hướng dẫn chấm: đề HK1 thật của năm trước. Câu IV.1 máy bay (sin),
  IV.2 hai tiếp tuyến. Ma trận ghi tỉ số lượng giác 10%, đường tròn và tiếp tuyến 30%.
- **Đề cương ôn tập HK1 Toán 9 THCS Giảng Võ 2, 2026–2027**: Bài 24 thang, 25 diều, 27 đĩa CD, 28 logo, 29 OA = 2R, 33 nửa đường tròn
  có tiếp tuyến, đề minh hoạ (vòi phun 135°, chu vi tam giác AEF). Lớp chữ mất dấu =, °, nên tôi đối chiếu với ảnh trang.

URL từng đề ghi trong `nguon_da_doc` của JSON.

## Dạng đề tìm thấy (đếm theo đề, một đề có thể có nhiều dạng)

**Tỉ số lượng giác (Câu III hoặc IV.1).** Có 8 đề: cột cờ có bóng, tan (Trần Phú B); tàu ngầm lặn, sin (Lương Thế Vinh); đài quan sát
với góc hạ, tan (Quảng Tân); khinh khí cầu, tan (Hoài Đức); cây/toà nhà, tan (Yên Nghĩa, Yên Thường); máy bay cất cánh, sin
(Ngô Gia Tự 2025–2026); tính góc từ hai cạnh (Trần Phú B IV.2a). Đề cương Giảng Võ 2 có thêm thang (tính góc), diều (góc với phương
thẳng đứng), cây gãy, góc hạ hai điểm. Không đề nào hỏi riêng tỉ số của hai góc phụ nhau. Tỉ số của góc đặc biệt chỉ xuất hiện trong
chứng minh (Quảng Tân: 2cos ABC = tan ABC).

**Tiếp tuyến (Câu IV.2).** Có 6 đề dùng hai tiếp tuyến cắt nhau: Newton-Pascal GK1, Ngô Gia Tự (2 năm), Nguyễn Trường Tộ, Tây Hồ, cùng
3 bài trong đề cương Giảng Võ 2. **Tất cả đều là chứng minh**: bốn điểm cùng thuộc đường tròn, OH · OM = R², MO ⊥ AB. Phần tính chỉ có
trong đề cương (chu vi tam giác AEF theo R; cho AM = 2R thì tính BD). Không đề nào hỏi so sánh d với R bằng số.

**Góc ở tâm, số đo cung.** Có 6 đề: pizza 8 miếng (Thành Công); hoạ tiết 8 quạt 45° (Trưng Vương); hình vuông trong đường tròn có
góc AOB = 90° (Tây Hồ); cung COD = 60° của lối vào (Ngô Gia Tự); tấm bìa 20 hình quạt trong câu xác suất (Yên Thường, Trần Phú B); quạt
nan tre (Ngô Sĩ Liên). Dạng này luôn là bước phụ của bài diện tích hoặc độ dài, không thấy đứng riêng.

**Độ dài cung, hình quạt, vành khuyên.** Có 10 đề:
- độ dài cung: Ngọc Hà, Newton-Pascal GK1, Ngô Sĩ Liên, Đông Ngạc, Trưng Vương;
- diện tích quạt: Ngô Sĩ Liên, Đông Ngạc, Tây Hồ, Ngô Gia Tự;
- vành khuyên hoặc vành quạt: Giảng Võ (khăn), Ngô Gia Tự (sân chơi), Trưng Vương, Ngọc Hà, Newton-Pascal GK1;
- hình tròn: khăn bàn (Newton-Pascal HK1), tính ngược từ diện tích (Thành Công);
- chu vi hình quạt (dây LED): Đông Ngạc.

Đề nào cũng có π ≈ 3,14 và yêu cầu làm tròn (đơn vị, phần mười, phần trăm).

**Kiểm π:** 3/10 câu gốc cho đáp số khác nhau sau làm tròn nếu em dùng phím π thay cho 3,14:
- Trưng Vương: 15,31 với 3,14, nhưng 15,32 với phím π;
- Ngọc Hà: 61,06 với 3,14, nhưng 61,09 với phím π;
- Newton-Pascal (hai mặt quạt): 971 với 3,14, nhưng 972 với phím π.

Các câu này đều đã đổi yêu cầu làm tròn hoặc đổi câu hỏi (ghi trong `da_doi`), để mọi câu D5 trong ngân hàng cho cùng đáp số với cả
hai cách lấy π.

## Kiểu hỏng chính đã chặn, theo vị trí

**KC:H1**
- Bẫy được đo:
  - nhầm đối/kề;
  - nhầm sin/cos;
  - đặt góc hạ sai chỗ (H1-04);
  - góc cho với phương thẳng đứng thay vì mặt đất (H1-06, sai thì ra góc phụ);
  - dùng tan khi cần sin, tức tính hình chiếu (H1-07);
  - tìm góc ra góc phụ (H1-05: đúng 68°, sai 22°).
- H1-01 cho đủ ba cạnh và hỏi tỉ số dạng phân số, để tách lỗi chọn cạnh khỏi lỗi bấm máy.
- H1-02 hỏi góc phụ dưới dạng chọn một lần (4 phương án), không cho số đo góc để em không bấm máy dò được.

**KC:D3**
- Bẫy được đo:
  - so d với đường kính (D3-01);
  - không biết tiếp tuyến ⊥ bán kính, nên Pythagore sai cạnh huyền (D3-02) hoặc tính góc sai (D3-03, D3-05; hình cố ý không vẽ
    kí hiệu góc vuông);
  - không dùng MA = MB của hai tiếp tuyến (D3-04: tam giác MAB cân), hoặc nghĩ tiếp tuyến vuông góc với dây;
  - tưởng H nằm trên đường tròn (D3-06: OH = OM − R);
  - ra đường kính thay vì bán kính (D3-07).
- Toạ độ trong `hinh` đã kiểm bằng script: tiếp điểm nằm trên đường tròn, góc vuông đúng  khác nhau.

**KC:D4**
- Bẫy được đo:
  - cung lớn/cung nhỏ (D4-02, D4-03, D4-06, D4-07);
  - chia đều rồi đếm số cung (D4-03: 5 cọc, cung nhỏ AC = 144°);
  - cộng cung khi tổng vượt 180° (D4-04);
  - đếm nan thay vì đếm khoảng (D4-05);
  - nghĩ số đo cung thay đổi theo bán kính (D4-02);
  - quên tam giác cân khi tìm góc ở tâm từ góc giữa dây và bán kính (D4-07: 26° → 128°);
  - đếm cả hai đầu (D4-06).
- Pizza đổi từ 8 miếng sang 15 miếng vì 45° quá quen.

**KC:D5**
- Bẫy được đo:
  - nhầm công thức độ dài cung với diện tích quạt (D5-01, D5-02);
  - chia 180/360 sai;
  - quên n/360;
  - dùng đường kính làm bán kính (D5-02, D5-08);
  - bề rộng tưởng là bán kính (D5-03);
  - quên trừ hình tròn nhỏ (D5-03, D5-04, D5-06, D5-08);
  - bình phương hiệu thay cho hiệu bình phương;
  - quên chia đôi phần đen (D5-04);
  - chu vi quạt quên hai bán kính (D5-05);
  - ngược từ diện tích: quên khai căn, ra đường kính (D5-07);
  - quên đổi cm² sang m² (D5-08).
- Mọi đáp số đúng đã kiểm: π ≈ 3,14 và phím π cho cùng một số sau làm tròn.
- Đáp án sai nào lệch theo cách lấy π thì `lo_hong` ghi cả hai giá trị.

## Kiểm tra

`/tmp/kch/check.py` (ngoài repo) giải lại độc lập từng câu từ công thức, không đọc đáp án trong file. Script kiểm:
- đáp án đúng khớp, và hai cách lấy π cho cùng đáp số;
- `chap_nhan` khớp đáp án đúng;
- mọi đáp án sai khác đáp án đúng và khác nhau;
- các đáp án sai tính được thì có mặt trong danh sách;
- hình dựng bằng toạ độ đúng giả thiết.

Kết quả: 0 lỗi.

## Còn mở, cần người duyệt

1. **Bốn câu không có câu gốc** (H1-02, D3-01, D4-04, D4-07). Lý do giữ ghi trong `da_doi`: chúng đo mảnh mà đề thi dùng ngầm (góc phụ,
   so d với R, cộng cung, dây và cung) nhưng không hỏi riêng. Nếu chị muốn chỉ giữ dạng có trong đề thì bỏ 4 câu này; mỗi vị trí vẫn còn
   ≥ 5 câu.
2. **D3 trong đề thật toàn là chứng minh.** Các câu D3 ở đây biến ý chứng minh thành tính số (OH = R²/OM, R² = AM · BD). Đó là
   "phát triển", không phải dạng đề hỏi. D3-06 và D3-07 dùng thêm hệ thức lượng (ghi ở `kieu_hong` H3).
3. (Đã sửa ở vòng 1) D4-03, D4-07 không còn đáp số quen.
4. **D3-01** chỉ có 3 đáp số khả dĩ (0/1/2).
5. (Đã sửa ở vòng 1) D4-05 đổi sang 156°, 13 nan: lỗi đếm nan ra số nguyên 12.
6. **Gộp lỗi vào một mã:**
   - D5-01: lỗi CHIA_360 và lỗi dùng nửa bán kính cùng ra 30,5, nên gộp chung một mã;
   - D5-02: ba mã CHIA_180, QUEN_N, DUONG_KINH lệch 1 đơn vị tuỳ cách lấy π, người cài chấm nên nhận cả hai giá trị (đã ghi trong `kiem_tra`).
7. Câu khăn Newton-Pascal HK1 và tàu ngầm Lương Thế Vinh đã đọc nhưng không dùng, vì trùng dạng với D5-08 và H1-07.
8. Các câu D5 dùng "lấy π ≈ 3,14" như đề gốc. Riêng D5-01 ghi "hoặc dùng phím π" vì đã kiểm cả hai cách cho cùng đáp số. Có thể thêm câu
   này vào mọi câu D5 nếu chị muốn.

## Vòng sửa 1 (sau kiểm tra chéo bằng agent giải mù)

1. **Hình vẽ.** `hinh` đã chuyển sang khuôn toạ độ chung `HINH.md`, lời mô tả giữ ở `mo_ta`.
   - Nhãn chỉ ghi dữ kiện đề cho. Script kiểm: không nhãn nào chứa đáp số, mọi đoạn đều nối điểm có toạ độ.
   - Hình câu tiếp tuyến bỏ kí hiệu góc vuông tại tiếp điểm, vì đó chính là mảnh cần đo.
   - KCD3-07: không ghi bán kính. KCD4-04: chỉ ghi 80° và 110°. KCD4-06: chỉ ghi số 1–20 và hai điểm P, Q. Toạ độ đúng tỉ lệ nhưng không hiện cho em.
2. **Làm tròn.**
   - KCH1-04 và KCH1-07 đổi sang làm tròn hàng đơn vị: đáp số 962 m và 5848 m.
   - Làm tròn trung gian lấy 3–4 chữ số vẫn ra cùng đáp số. Lấy 2 chữ số (tan 20° ≈ 0,36; sin 20° ≈ 0,34) ra 972 và 5882; hai số này đã đưa vào `chap_nhan`.
   - H1-03, H1-06: làm tròn trung gian 2–4 chữ số không đổi đáp số.
3. **Trùng giữa các vị trí.**
   - KCD4-05 đổi sang quạt 156°, 13 nan, đáp số 13°.
   - KCD4-02 đổi sang bánh xe hai vành 20/33 cm, góc 48°, đáp số 312°.
   - KCD3-04 thay câu chu vi AEF (trùng Câu 4) bằng câu góc MAB khi biết góc AMB = 50° (MA = MB, đáp số 65°).
4. **Đáp số quen.**
   - KCD4-03: 5 cọc chia đều đường tròn, hỏi cung nhỏ AC, đáp số 144°.
   - KCD4-07: biết góc OAB = 26°, hỏi cung nhỏ AB, đáp số 128°.
5. **KCD3-02.** Đề ghi rõ hai dạng được nhận: căn chính xác hoặc làm tròn hàng phần trăm. `chap_nhan`: 2√14, √56, 7,48.
6. **Câu không có câu gốc.** Chị Nam chốt giữ. Bốn câu (H1-02, D3-01, D4-04, D4-07) có trường `gan_nhan: ["khong-co-cau-goc"]` và `da_doi` mở đầu bằng "[Không có câu gốc, chị Nam đã chốt giữ]".

`/tmp/kch/check.py` chạy lại: 0 lỗi.
