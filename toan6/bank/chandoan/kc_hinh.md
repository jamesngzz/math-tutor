# Nhóm kc_hinh · Phần 1 Toán 6, cụm Hình + Đối xứng

Soạn ngày 16/12/2026. Dữ liệu nằm trong `kc_hinh.json`, gồm 22 câu. Mỗi câu đo **một mảnh**, mất khoảng 0,5–1,5 phút.
Mục đích là chẩn đoán xem em hổng mảnh nào, không phải luyện dạng đề. Vì vậy mỗi đáp án sai gắn với một lỗ hổng của đúng mảnh đó.

| Vị trí | Mảnh | Số câu | Kiểu | Có câu gốc nguyên văn |
|---|---|---|---|---|
| KC:H1 | Tam giác đều, hình vuông, lục giác đều | 3 | multi (cac_hinh) | 3 |
| KC:H2 | Chữ nhật, thoi, bình hành, thang cân: cạnh, góc, đường chéo | 4 | multi | 4 |
| KC:H3 | Vẽ hình (đo thay trên máy) | 2 | pick lưới, multi | 2 |
| KC:H4 | Công thức chu vi, diện tích | 4 | ans (+ choice đơn vị) | 4 |
| KC:D1 | Trục đối xứng | 4 | pick đường | 4 |
| KC:D2 | Tâm đối xứng | 4 | pick điểm, multi | 4 |
| KC:D3 | Hoàn thiện hình đối xứng (dạng mới đề cương) | 1 | choice (5 hình) | 1 (chữ đề đọc được, hình tự dựng) |

## Vị trí đề xuất cho bài chẩn đoán

Đề xuất chính gồm 5 vị trí: **H1, H2, H4, D1, D2**. Mỗi vị trí ra một câu, nếu em sai thì hỏi thêm một câu cùng mảnh nhưng khác dạng.
- **D1, D2** có ở 19/21 đề có phần trắc nghiệm, nhưng là mảnh mới ở lớp 6 (tiểu học chưa học). Lỗi rất đặc trưng: coi đường chéo hình chữ nhật là trục, cho rằng hình bình hành có trục, nhầm trục với tâm. Đo nhanh bằng thao tác bấm chọn.
- **H4** có ở 15/21 đề và là nền cho Bài 4 (hình thực tế, 23/24 đề). Không đo H4 riêng thì khi em sai Bài 4 ở Phần 2 sẽ không biết em sai vì công thức hay vì các bước của bài.
- **H1, H2** là tiên quyết của D1, D2 và H4. Nếu em sai D1 mà H2 đúng thì có thể kết luận em hổng đối xứng, chứ không phải không nhận ra hình.
- **H3** (2 câu) để chị chọn bật/tắt. Việc vẽ thật thì máy không đo được. Hai câu này đo **kiến thức để vẽ đúng**: điều kiện của đỉnh thứ tư, quy ước đặt tên đỉnh. Chỉ 2/24 đề có ý vẽ hình.
- **Đề xuất: kỹ năng vẽ hình (H3) → câu tự luận làm vào vở**, chị chấm (ví dụ Lý Sơn: "Vẽ hình bình hành ABCD biết AB = 5 cm, BC = 3 cm"). Câu "tìm bước sai trong mô tả cách vẽ" (H3-02 cũ) đã bỏ theo duyệt của chị: tải nhận thức là đọc hiểu, không phải kiến thức hình.
- **D3** (1 câu "dạng mới đề cương", Giảng Võ 2 Câu 24 và Bài 28): làm theo yêu cầu bổ sung. Câu này đo được trên máy bằng cách chọn hình hoàn thiện đúng trong 5 hình. Phần tính diện tích của câu gốc đã bỏ, vì đó là mảnh H4 và phụ thuộc vào việc vẽ đúng. Chị đã chốt D3 để tự luyện, nên câu này để chị quyết có đưa vào chẩn đoán hay không.

Thứ tự hỏi lại khi em sai câu đầu:
- H1: 02 → 03 → 01 (01 giờ là câu lục giác đều ghép từ tam giác đều)
- H2: 01 → 04 → 02 → 03 (đổi hình)
- H4: 02 → 01 → 03 → 04
- D1: 01 → 02 → 03 → 04
- D2: 01 → 03 → 02 → 04

Riêng D2-04 không có hình. Nó dùng để tách hai trường hợp: em không nhớ tính chất, hay em nhớ nhưng không nhìn ra trên hình.

## Đổi gì cho máy (tóm tắt; chi tiết ở `ban_giay` / `tren_may` của từng câu)

- **Trắc nghiệm 4 lựa chọn đổi thành chọn nhiều, không báo số đáp án đúng.** Áp dụng cho H1-01, H1-02, H1-03, mọi câu H2, D2-03 và D2-04. Xác suất đoán mò giảm từ 25% xuống ≤ 1/16.
  - Câu H2 gốc thường hỏi "chọn câu sai". Ở đây đổi thành "chọn mọi khẳng định đúng", và mỗi khẳng định sai là tính chất của một hình "anh em". Nhờ vậy lựa chọn sai chỉ ra em đang nhầm hình đó sang hình nào.
- **Đối xứng trục (D1): kiểu `pick` đường.** Trên hình có sẵn 4–5 đường nét đứt có nhãn d1…d5, em bấm chọn mọi đường là trục. Câu nào cũng có nút "Không có đường nào", nên nút này không gợi ý đáp án.
  - Bẫy theo từng hình:
    - hình chữ nhật: hai đường chéo;
    - hình bình hành: hai đường chéo, hai đường nối trung điểm cạnh đối và đường dọc qua tâm; đáp án là "Không có";
    - hình thoi: hai đường nối trung điểm cạnh đối; ở đây đường chéo lại là trục;
    - hình thang cân: trục ngang và hai đường chéo.
  - Bốn câu có đáp án đúng khác nhau: d2+d4, Không có, d1+d3, d3.
- **Tâm đối xứng (D2): kiểu `pick` điểm.** Các điểm ứng viên đặt tên P, Q, R, không dùng tên O để khỏi gợi ý. Có nút "Hình không có tâm đối xứng". Không vẽ đường chéo.
  - Hình bình hành có tâm (bắt lỗi "không có trục nên không có tâm"). Cả ba điểm ứng viên đều nằm trong lòng hình, không thẳng hàng, nên không loại được điểm nào bằng mắt.
  - Hình thang cân không có tâm (bẫy là giao điểm hai đường chéo).
  - Chữ cái được vẽ bằng nét toạ độ, không dùng phông chữ, để tâm và trục chính xác.
- **H4: gõ số, đơn vị hiện sẵn**, để tách lỗi công thức khỏi lỗi đơn vị. Lỗi đơn vị đo riêng ở H4-03 ý b (chọn trong m, m², m³, cm² — vòng 4).
  - Số liệu đổi để đáp số không tròn: 126, 60, 48, 54.
  - Mỗi lỗi trong manh.json cho một đáp số riêng: hình thoi quên chia 2 ra 252; hình bình hành nhân cạnh bên ra 84 (hình có ghi thêm số đo thừa); nhầm chu vi với diện tích ra 38/64/576; quên nửa chu vi ra 144/90/108.
- **H3: đo thay việc vẽ.** Gồm hai câu:
  - chọn đỉnh D trên lưới (bẫy: hình thang cân, hình thang, tên đỉnh đi chéo);
  - chọn tên đường chéo của MNPQ khi không có hình.
- **D3:** chọn 1 trong 5 hình hoàn thiện (tịnh tiến / lệch ngang 1 ô / lật đúng / lật cả trên–dưới / lệch dọc 1 ô). Đáp án đúng là Hình C, không đứng đầu.

## Đề xuất mở rộng khuôn hình (HINH.md chưa có, giao diện cần làm)

- `hinh.chon`: các phần tử bấm được.
  - Dạng đường: `{"id":"d1","duong":["u_d1","v_d1"],"nhan_tai":"v_d1"}`. Vẽ đường nét đứt giữa hai điểm ẩn và ghi nhãn `id` tại `nhan_tai`.
  - Dạng điểm: `{"id":"P","diem":"P"}`.
  - `phuong_an` của ý `pick` gồm các `id` cộng nút chữ ("Không có đường nào" / "Hình không có tâm đối xứng"). Nút chữ loại trừ các lựa chọn khác.
- `hinh.luoi`: `{"tu":[x0,y0],"den":[x1,y1],"buoc":1}`, hoặc một mảng nhiều khung (D3 có 6 khung). Dùng để vẽ lưới ô vuông.
- Mọi điểm phụ (đầu mút đường ứng viên, điểm đặt chữ "Hình 1") đều nằm trong `an_ten`. Nhãn trên hình chỉ ghi số đo đề cho, không ghi đáp số. Chương trình kiểm `/tmp/kch6/check.py` đã xác nhận điều này.

## Nguồn đã đọc

- `toan6/research/de.json`: lọc toàn bộ câu gắn H1–H4, D1–D2. Có 99 câu, từ 30 đề cuối HK1 2024–2026 và giữa HK1 2026–2027. 15 đề có câu được dùng làm gốc (URL trong `nguon_da_doc` và trong từng câu).
- Đề cương Giảng Võ 2 (2026–2027) và Thành Công (2026–2027): đọc lớp chữ PDF trong `/tmp/t6pdf`.
  - Giảng Võ 2: lấy Câu 12 (D2-04) và Câu 24 (D3-01).
  - Thành Công: đọc nhưng không lấy câu nào, vì trùng dạng với các câu đã chọn.
- Tất cả `nguyen_van` là chữ đề đọc được (`do_tin_cay: nguyen-van`). Riêng các câu có hình gốc là ảnh: mô tả hình lấy từ `hinh_mo_ta` của de.json, còn hình trong ngân hàng là tự dựng (toạ độ nằm trong `diem`).

## Vòng sửa 1 (sau kiểm tra chéo bằng agent giải mù)

- **`mo_ta`** viết lại thành chữ thay thế trung tính: chỉ tả những gì em nhìn thấy. Bỏ mọi chữ lộ đáp án ("đúng", "giao điểm hai đường chéo", tên hình của từng lựa chọn, đường nào là đường chéo). Lý do thiết kế của từng phương án nằm ở `loi_giai` và `kiem_tra`.
- **H2-02:** xoay hình thoi 25°, để hai đường chéo không nằm ngang và dọc (trước đây nhìn là thấy vuông góc ngay).
- **D1-01, D1-02, D1-03:** bỏ chú thích trong ngoặc ở đề ("không phải hình chữ nhật, không phải hình thoi"…) vì gợi ý đáp án.
- **D2-01, D2-02:** ba điểm ứng viên P, Q, R đều nằm trong lòng hình. Ở D2-01, ba điểm không thẳng hàng và Q không phải trung điểm của PR. Mã lỗi cho điểm sai đổi thành TAM_UOC_LUONG (D2-01) và THANG_CAN_CO_TAM (D2-02).
- **D3-01:** bỏ ý diện tích (đó là H4 và phụ thuộc ý chọn hình), thêm phương án lệch dọc 1 ô thành 5 phương án, đáp án chuyển sang Hình C.
- **Hình đã có sẵn từ bản đầu** trong JSON, không cần thêm:
  - H4-01: `net_dut` MP, NQ;
  - H4-02: `net_dut` DH và `vuong` tại H;
  - H1-02: `vuong` ở Hình 1, 3, 4;
  - H2-01: `vuong` ở 4 đỉnh.

  Đã vẽ lại bằng `/tmp/kch6/render.py` từ đúng các trường `doan`, `net_dut`, `vuong`, `chon`, `luoi`. Nếu renderer vẫn không hiện thì có thể renderer chưa đọc `net_dut`/`vuong`.

## Vòng sửa 2 (chị duyệt trên bảng, 16/12)

- **H1-01 thay mới.** Bỏ câu "đường chéo chính lục giác đều" vì ngoài kiến thức lớp 6. Câu mới: 4 hình ghép từ tam giác đều bằng nhau, em chọn mọi hình là lục giác đều. Câu này đúng yêu cầu cần đạt "tạo lập lục giác đều bằng lắp ghép tam giác đều" (KNTT Bài 18). Gốc là Nguyễn Bỉnh Khiêm TN5. Bẫy là dải 6 tam giác đều: đủ 6 tam giác nhưng viền chỉ có 4 cạnh.
- **Nhiều hình để chọn chuyển sang `hinh.cac_hinh`**, mỗi hình một ô, tên ở dưới. Áp dụng cho H1-01, H1-02, H1-03, D2-03 (chữ cái) và D3-01 (Hình cho, Hình A…E, mỗi ô có lưới riêng). Nhãn độ dài rút gọn chỉ còn số ("3", "2,5"), đơn vị cm nêu trong đề.
- **D2:** đã xem bằng renderer của bảng.
  - D2-01: đặt P, Q, R thành tam giác, không gần thẳng hàng.
  - D2-02: làm hình thang cân cao hơn (cao 5) để giao điểm hai đường chéo P và điểm giữa Q cách nhau rõ; R chuyển vào trong lòng hình.
  - Tên điểm không còn đè lên chấm tròn.
- **H3-02 bỏ** (xem đề xuất ở mục vị trí). Id các câu còn lại giữ nguyên (H3-01, H3-03) để khớp comment trên bảng.
- Tự kiểm: chạy lại generator và `check.py` (duyệt cả `cac_hinh`); chụp bằng hàm `fig()` của bảng duyệt (`/tmp/kch6/shot.mjs`, Playwright) các câu H1-01..03, D2-01..03, D3-01, H3-01.

## Kiểm tra

Các script nằm trong `/tmp/kch6`: `gen1.py`, `gen2.py`, `gen3.py` sinh câu và assert tính chất ngay trên toạ độ; `check.py` kiểm cấu trúc; `render.py` vẽ thử. Nội dung đã kiểm:
- Mỗi hình đúng tính chất:
  - cạnh và góc vuông bằng tích vô hướng;
  - song song bằng tích chéo;
  - trục và tâm bằng phép lấy đối xứng tập cạnh;
  - D3 bằng phép lật tập ô;
  - đỉnh D bằng điều kiện song song và không tự cắt.
- Đáp án đúng do script tính ra, không gõ tay. Đáp án sai không trùng đáp án đúng và không trùng nhau.
- Mọi tên điểm trong `doan`, `nhan`, `vuong`, `chon` đều có trong `diem`.

## Vấn đề mở

1. **Giao diện chưa có** `pick` (đường/điểm), lưới ô vuông và `multi` dạng bấm chọn hình. Nếu chưa làm kịp, D1 và D2 có thể tạm chuyển sang `multi` với lựa chọn "d1…d5" bấm dưới hình (cùng dữ liệu).
2. **(Đã xử lý vòng 4: ý b có 4 đơn vị.)** **H4-03 ý b** chỉ có 2 lựa chọn (đoán đúng 50%). Đề xuất: chỉ kết luận em hổng đơn vị khi em sai cả ý này lẫn đơn vị trong Bài 4 ở Phần 2. Giảng Võ 2 trừ 0,25 điểm nếu thiếu đơn vị từ 2 lần trở lên.
3. **D3-01** là chọn 1 trong 5 (đoán đúng 20%). Khi có lưới tô ô, nên đổi sang cho em tự tô ô (chấm theo tập ô).
4. **H3** chỉ đo kiến thức để vẽ đúng, không đo thao tác cầm thước và compa. Phần vẽ thật đề xuất làm câu tự luận vào vở, chị chấm. H3-03 (tên đường chéo) cũng gần với H2. Em xếp vào H3 theo cách đo đã ghi trong manh.json.
5. **Bộ sách:** CTST học đối xứng ở HK2, và Cao Bá Quát không thi đối xứng. Cần bật/tắt khối D theo trường của em, như đã ghi trong KIEN-THUC-HK1.md.
6. **Câu không có hình:** H1-02 dùng số đo và kí hiệu góc vuông để phân biệt hình thoi 70° với hình vuông. Nếu em chỉ nhìn bằng mắt mà bỏ qua kí hiệu thì vẫn có thể bị chấm sai. Chị xem có cần thêm dòng "đọc số đo trên hình" trong hướng dẫn chung không.

## Vòng 4 (16/12, sau giải mù lại: `toan6/review/GIAI-MU-2026-12-16.md`)
| Câu | Đã sửa |
|---|---|
| KCH-H1-01 | thêm hình nhiễu Hình 2 (lục giác 6 góc bằng nhau, cạnh 2-1-1-2-1-1, ghép từ 10 tam giác đều), đánh số lại 5 hình, đáp án thành Hình 4; thêm mã SAU_CANH_KHONG_BANG. |
| KCH-H3-01 | thêm điểm nhiễu Q(6; 2): DC = AB = 4 ô nhưng không song song, để đếm ô cho cạnh đối bằng nhau không còn đủ ra đáp án. |
| KCH-H4-03 | ý b từ 2 phương án (m, m²) thành 4 (m, m², m³, cm²) để không đoán 50%. |

- H1-01: 5 hình, đáp án Hình 4. Hình nhiễu mới (Hình 2) có 6 cạnh, 6 góc bằng nhau nhưng cạnh dài 2-1-1-2-1-1 đoạn ghép, nên phải kiểm cạnh bằng nhau chứ không chỉ đếm cạnh.
- H3-01: thêm Q(6; 2) — DC = AB = 4 ô nhưng DC thẳng đứng. Kiểm bằng `/tmp/fix6/geo.py`: chỉ N cho hai cặp cạnh đối song song, không tự cắt.
- H4-03 ý b: 4 đơn vị (m, m², m³, cm²) thay cho 2 — mục "Vấn đề mở" số 2 (ý b chỉ 2 lựa chọn) đã xử lý.

## Vòng 5 (16/12, tech team tự kiểm: `toan6/review/TU-KIEM-2026-12-16.md`, QUYET-DINH 3f)
| Câu | Đã sửa |
|---|---|
| KCH-H4-02 | hình: nhãn "12 cm" dời dưới AB lệch về phía B (không dính tên H); "5 cm" đặt bên phải nét đứt DH. |

- KCH-H4-02: nhãn 12 cm, 5 cm dời sang điểm ẩn (không dính tên H, không đè nét đứt).
- KCH-H1-02, KCH-H1-03, KCH-D3-01 (chữ quá nhỏ): KHÔNG sửa được bằng dữ liệu. Mỗi ô `cac_hinh` vẽ trên viewBox cố định 380 × 240 rồi thu vào ô rộng tối đa 220 px (CSS `.figcell`), chữ 15 px thành ~8,7 px bất kể toạ độ; đổi khung/đơn vị trong json không đổi tỉ lệ chữ. Cần sửa renderer (viewBox theo kích thước ô, hoặc chữ to hơn trong `.figcell`).
- Không đổi số các câu chẩn đoán trùng đề luyện (QUYET-DINH 3f: đề luyện sẽ đổi số).
