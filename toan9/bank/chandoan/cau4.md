# Nhóm cau4 · `BAI:CAU4` (Câu IV hình học, phần tính) · soạn 14/12/2026

File dữ liệu: `cau4.json` (12 câu, 36 ý, mỗi câu có `hinh` toạ độ). Phần chứng minh của đề gốc được ghi lại trong `de_bai`
(dòng "Phần chứng minh (làm vào vở, không chấm)") để em biết bối cảnh. Chỉ các ý tính (độ dài, góc làm tròn đến độ, bán kính) được chấm.

## 1. Nguồn đã đọc (19 đề Hà Nội, đều 2026–2027)

Đọc PDF trên thcs.toanmath.com: đề có lớp chữ thì đọc lớp chữ, đề dạng ảnh thì xem ảnh trang (không dùng lời giải AI để dựng đề).

| Đề | Câu IV (hình) | Họ | Dùng cho |
|---|---|---|---|
| Giảng Võ KS T11 | AB > AC, ba đường cao AD, BE, CF; A, E, H, F; AF·AB = AE·AC | đường cao | CAU4-01 |
| Hoài Đức KS lần 1 | trùng nguyên văn Giảng Võ | đường cao | |
| Ngô Sĩ Liên KS T11 (Câu V) | ba đường cao; A, F, H, E; AE·AC = AF·AB | đường cao | |
| Thành Công KS T11 | hai đường cao BD, CE; B, D, C, E (tâm I); AE·AB = AD·AC | đường cao | CAU4-02 |
| Trưng Vương KS T12 | hai đường cao BE, CF; I trung điểm AH; BF·BA = BH·BE; IE tiếp tuyến (O) đường kính BC | đường cao | CAU4-03 |
| Đông Ngạc KS lần 2 | hai đường cao BD, CE; A, E, H, D; AE·EB = EH·EC | đường cao | CAU4-04 |
| Ngọc Hà KS T11 | hai đường cao BD, CE; A, E, H, D; BE·BA + CD·CA = BC² | đường cao | |
| Đông Ngạc GK1 | vuông tại A, AH; **tính BC, AH, góc ACB** (AB = 12, AC = 16); AB² = BE·BM | vuông + đường cao | CAU4-05 |
| Yên Nghĩa KS T11 | vuông tại A, AH; D, E hình chiếu của H; DB·DA = DH² | vuông + đường cao | CAU4-06 |
| Quảng Tân KS T11 | vuông tại A, AH; E trung điểm AC, K hình chiếu A trên BE; BK·BE = BH·BC | vuông + đường cao | CAU4-07 |
| Trần Phú B KS lần 2 | nhọn, đường cao AH, M, N hình chiếu của H; **tính AC, góc HCA** (AH = 8, HC = 6) | đường cao + hình chiếu | CAU4-08 |
| Yên Thường KS T11 | vuông tại A, AH; HA² = HB·HC; MC² = 4CH·CB | vuông + đường cao | |
| Lương Thế Vinh GK1 | vuông tại A, đường cao AD, M trung điểm AD; A, B, E, M; FA·FE = FM·FB | vuông + đường cao | |
| Đề tham khảo số 1 (mathvn, cấu trúc Sở HN) | hai tiếp tuyến AB, AC, OA = 2R; **tính góc BAC, BC theo R**; chu vi APQ không đổi | hai tiếp tuyến | CAU4-09 |
| Nguyễn Trường Tộ KS T11 | tiếp tuyến tại B, C cắt tại A; đường kính CD; AM·AD = AE·AO | hai tiếp tuyến | CAU4-10 |
| Tây Hồ KS T11 | (O) đường kính BC, tiếp tuyến tại B và tại A cắt tại M; A, M, B, O tâm K | hai tiếp tuyến + đường kính | CAU4-11 |
| Newton-Pascal GK1 | hai tiếp tuyến MA, MB; MO ⊥ AB, OH·OM = R² | hai tiếp tuyến | |
| Ngô Gia Tự KS T11 | hai tiếp tuyến MA, MB (M trên d ⊥ OH); OH·OK = R² | hai tiếp tuyến | |
| Newton-Pascal HK1 | nửa đường tròn, tiếp tuyến tại A, B, M; PA·PO = PC·PM | nửa đường tròn | CAU4-12 |

Độ tin cậy: 11/12 câu có nguồn `nguyen-van`. CAU4-09 (mathvn) là `dung-lai`: đọc qua công cụ tải trang (bản trích), chưa xem ảnh đề.

## 2. Đếm dạng và phân bổ

| Họ hình | Đề thật (19 đề đọc) | Số câu trong ngân hàng |
|---|---|---|
| Hai/ba đường cao tam giác nhọn | 7 | 4 (01–04) |
| Tam giác vuông/nhọn + đường cao + hình chiếu | 7 | 4 (05–08) |
| Hai tiếp tuyến | 4 (+ Tây Hồ) | 3 (09–11) |
| Nửa đường tròn + tiếp tuyến | 1 | 1 (12) |

Không có họ khác trong đề thật. Ý 1 luôn là "4 điểm cùng thuộc một đường tròn" (trừ Yên Thường), ý 2 là hệ thức tích từ đồng dạng.
Chỉ 3 đề có ý tính trong Câu IV (Đông Ngạc GK1, Trần Phú B, mathvn): đều là độ dài + góc làm tròn đến độ. Ngân hàng theo đúng kiểu đó.

Không hai câu cùng cấu hình: mỗi câu khác nhau ở điểm phụ (tâm đường tròn, hệ thức tích, tiếp tuyến thứ ba, đường kính) chứ không chỉ khác số.
Góc đáp số: 74° (01), 62° (02), 68° (04), 16° (05), 37° (07), 53° (08), 74° (09), 22° (12). Hai câu 01 và 09 cùng ra 74° nhưng khác họ hình.
CAU4-09 phải dùng bộ 3-4-5 (R = 9, OA = 15): đã dò mọi bộ ba Pythagore có OA ≤ 45, chỉ bộ 3-4-5 cho cùng góc BAC theo mọi cách làm tròn trung gian.

## 3. Kiểu hỏng chính của vị trí này và cách chặn

- **H3 (một ý đo nhiều mảnh):** mỗi câu tách 3 ý, mỗi ý gắn một `manh`: Pythagore/hệ thức lượng (H2), tỉ số lượng giác (H1),
  tâm và bán kính đường tròn qua 4 điểm (D2), tính chất tiếp tuyến (D3), đường kính = 2R (D1). Ba câu có ý sau phụ thuộc ý trước
  (04, 06, 10, 11): thêm đáp án sai mã `DAY_CHUYEN` (giá trị em sẽ gõ nếu sai từ ý trước) để quy lỗi đúng chỗ.
- **H2 (đoán được):** bỏ các bộ số "quen" (OA = 2R → 60°; 12-16-20) trừ khi giữ nguyên đề thật (CAU4-08). Đáp án sai luôn có
  các đoạn khác trên cùng hình (đường cao thay hình chiếu, ME thay BE, OE thay AE, BC/2 thay AH) nên đoán theo hình không đúng.
- **Lỗi được nhắm (mã):** `HT_NHAM` nhầm h² = b'c' / b² = ab' (tính hình chiếu thay đường cao và ngược lại), `DOI_KE` nhầm cạnh
  đối/kề, `TI_SO` dùng sai sin/cos/tan, `DK_BK` lấy đường kính làm bán kính, `QUEN_2R` quên đường kính = 2R hoặc R = AB/2,
  `TAM_SAI` chọn sai tâm đường tròn qua 4 điểm, `NHIN_HINH` dùng điều chưa chứng minh (trung điểm, bằng nhau theo hình),
  `DD_DAO` ghép sai cặp cạnh tương ứng của tam giác đồng dạng, `PY_CONG` cộng thay trừ trong Pythagore, `THANG_HANG` cộng
  hai đoạn không thẳng hàng, `QUEN_NHAN2` quên BC = 2BH / góc BAC = 2 góc BAO, `LAM_TRON` (bỏ chữ số thay vì làm tròn), `CONG_THUC_S`.
- **H1:** làm tròn ghi rõ trong từng ý, đơn vị cm/°; đáp số hữu hạn hoặc làm tròn; `chap_nhan` có dạng phân số/căn tương đương.
  Không hỏi "xác định tâm" (không gõ được) mà hỏi bán kính.
- **Làm tròn trung gian (chị chốt 14/12: chấp nhận):** số liệu được chọn để mọi cách làm tròn hợp lý ra **cùng** đáp án, nên không
  phải nới `chap_nhan`. Đã thử: độ dài làm tròn 2 chữ số thập phân ở bước giữa; sin/cos/tan làm tròn 2–4 chữ số (kể cả khi
  cạnh huyền đã làm tròn); góc làm tròn đến độ rồi dùng tiếp (CAU4-09: 37° · 2 = 74°). Chỗ phải đổi số vì làm tròn trung gian
  cho kết quả khác: 04 (cos B = 5/13 ≈ 0,38 ra 68° ≠ 67°), 05 (sin C ≈ 0,38 ra 22° ≠ 23°), 07 (33° ≠ 34°), 09 (16° · 2 = 32° ≠ 33°;
  với 8-15-17 thì cos ≈ 0,88 ra 57° ≠ 56°). CAU4-12 ý 2 đổi sang làm tròn đến hàng phần mười (√29 ≈ 5,39 chia 2 = 2,695).
  Đã bỏ mã `LAM_TRON_SOM`.

## 4. Kiểm tra

Script trong /tmp (không ghi vào repo) dựng toạ độ mọi điểm từ số liệu đề, kiểm số liệu cho trong đề khớp toạ độ (độ dài, vuông góc,
tam giác nhọn, AB so với AC, điểm thuộc đường tròn, hệ thức tích của ý chứng minh), tính lại mỗi đáp số **từ toạ độ** (không dùng
công thức của lời giải), so với `dap_an` sau làm tròn; kiểm `chap_nhan` bằng giá trị; kiểm đáp án sai khác đáp án đúng (cả sau
làm tròn), không trùng `chap_nhan`, khác nhau từng đôi; chạy mọi cách làm tròn trung gian nêu ở mục 3. 36/36 ý qua (chạy lại 14/12
sau kiểm tra chéo). Đã vẽ lại 12 hình từ `hinh` (khuôn `HINH.md`) để kiểm hình dạng.

## 5. Ghi chú cho người tích hợp và việc còn mở

- Mỗi ý có thêm trường `manh_chi_tiet` (pythagore, he-thuc-luong, dong-dang-he-thuc-tich, ti-so-luong-giac,
  tinh-chat-tiep-tuyen, duong-tron-qua-4-diem, duong-kinh-2R, …) vì bảng mã `manh` không có mã riêng cho Pythagore và đồng dạng
  (đang xếp vào H2). Bỏ trường này nếu khuôn không cho phép.
- `hinh` theo khuôn chung `HINH.md`: `mo_ta`, `diem`, `doan`, `vuong[{dinh,tu,den}]`, `duong_tron[{tam,r}|{tam,qua}]`, `cung`
  (nửa đường tròn CAU4-12). **Không có `nhan`/`goc`**, nên không có số nào hiện trên hình (số liệu đã có trong đề).
- Không vẽ đường tròn phụ mà ý hỏi bán kính (02, 03, 07, 08, 11) và ẩn điểm I ở CAU4-02 (đề bắt "xác định tâm I"): vẽ ra là lộ tâm.
  Ở 03 cũng không vẽ (O) đường kính BC (vẽ ra là lộ OE = BC/2). Chỉ đánh dấu góc vuông mà đề cho sẵn (đường cao, chân đường
  vuông góc, d ⊥ OB, Bx ⊥ BC, Ay ⊥ AO); không đánh dấu góc vuông ở tiếp điểm (09, 12), IE ⊥ OE (03) hay góc BAC (11).
- Toạ độ đúng tỉ lệ nên đo trên toạ độ ra được đáp số (ví dụ CAU4-12: BD = 12,5). Web không hiện toạ độ nên không lộ; đã ghi
  trong `mo_ta`.
- CAU4-10: đã bỏ điểm K (không có trong phần đề đã giữ lại).
- CAU4-06 ý 3: bỏ DE (= AH = 12 cho sẵn, đoán được), thay bằng diện tích hình chữ nhật ADHE = 69,12 cm².
- CAU4-04 ý 3, CAU4-05 ý 3, CAU4-07 ý 2: đề ghi rõ "làm tròn kết quả đến hàng phần trăm"; `chap_nhan` có dạng căn đúng
  (√41,76/2; 49/√193; 18√13/13). Các đáp số hữu hạn (2,4; 6,72; 3,125) không cần làm tròn.
- Đáp án sai dạng căn (√674, 3√61, …) ghi theo giá trị đúng của lỗi; em gõ số thập phân gần đúng (25,96) sẽ không khớp đúng giá trị.
  Cần quy ước khớp gần đúng cho đáp án sai nếu muốn bắt cả cách gõ đó.
- **Phạm vi HK1:** đề Newton-Pascal HK1 hỏi "tứ giác ACMO nội tiếp" (Chương 9, HK2) nên CAU4-12 đổi thành "bốn điểm cùng thuộc
  một đường tròn". CAU4-11 cần góc BAC vuông khi A thuộc đường tròn đường kính BC: lời giải dùng trung tuyến bằng nửa cạnh (lớp 8),
  không dùng góc nội tiếp.
- Ý dùng hệ thức của phần chứng minh (AF·AB = AE·AC, AM·AD = AE·AO, …) ghi sẵn hệ thức trong đề như đề thật. Vậy ý tính
  đo việc **áp dụng** hệ thức, không đo việc tìm ra cặp tam giác đồng dạng (phần đó vẫn làm vào vở).
- CAU4-09: nên đối chiếu ảnh đề mathvn số 1 trước khi dùng nguồn làm trích dẫn nguyên văn.
- Đề thật ngày 18/12 chưa thi: nên đối chiếu lại họ hình sau ngày 18/12.
