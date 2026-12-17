# Nhóm nen_hinh · tầng nền lớp 7 cho khối hình và Thalès (bài chẩn đoán lớp 8 dò gốc)

`nen_hinh.json` có 9 câu cho 3 vị trí, soạn ngày 16/12/2026 (vòng 4, founder đồng ý lúc 22h).

**Khi nào hỏi.** Chỉ hỏi khi em hổng một mảnh lớp 8 có trường `nen` trỏ tới (theo `do_thi.json`):

| Mảnh lớp 8 | Nền được hỏi |
|---|---|
| T1 | N_TG |
| T2, T3 | N_GOC |
| L1 | N_TLT |

**Câu làm theo khuôn chung:**
- `muc: 1`, đúng **một thao tác**, `phut` 0,5;
- **gõ số**, không có trắc nghiệm;
- mỗi câu 3 đáp án sai, mỗi cái có mã lỗi và lỗ hổng;
- có hình nếu câu cần hình.

| Vị trí | Mảnh | Nội dung |
|---|---|---|
| NEN:GOC | N_GOC | Hai đường thẳng song song bị cắt: góc so le trong, đồng vị (bằng nhau), trong cùng phía (bù nhau) |
| NEN:TG | N_TG | Tổng ba góc tam giác; góc ở đáy của tam giác cân; hai góc nhọn của tam giác vuông |
| NEN:TLT | N_TLT | Tỉ lệ thức: tìm số chưa biết (hai đại lượng tỉ lệ; x/5 = 12/3) |

## Câu

| Id | Vị trí | Mảnh | Đề bài | Đáp án | Đáp án sai (mã) | Nguồn (đề cuối HK1 Toán 7, 2025–2026) |
|---|---|---|---|---|---|---|
| NEN-GOC-01 | NEN:GOC | N_GOC | Cho hình vẽ, biết a // b. Tính x (độ). | 60 | 120 (SO_LE_LA_BU), 30 (LAY_PHU), 300 (TRU_360) | Cụm chuyên môn số 14 (Hà Nội) |
| NEN-GOC-02 | NEN:GOC | N_GOC | Cho hình vẽ, biết a // b. Tính x (độ). | 70 | 110 (DONG_VI_LA_BU), 20 (LAY_PHU), 290 (TRU_360) | THCS Ngô Sĩ Liên (Hà Nội) |
| NEN-GOC-03 | NEN:GOC | N_GOC | Cho hình vẽ, biết a // b. Tính x (độ). | 100 | 80 (TRONG_CUNG_PHIA_BANG), 10 (LAY_PHU), 280 (TRU_360) | Cụm chuyên môn số 14 (Hà Nội) |
| NEN-TG-01 | NEN:TG | N_TG | Tam giác MNP có góc N = góc P = 50°. Tính góc M (độ). | 80 | 130 (TRU_MOT_GOC), 100 (CONG_KHONG_TRU), 260 (TONG_360) | THCS Ngọc Thụy (Hà Nội) |
| NEN-TG-02 | NEN:TG | N_TG | Cho tam giác ABC cân tại A có góc A = 50°. Tính góc B (độ). | 65 | 130 (QUEN_CHIA_DOI), 50 (DAY_BANG_DINH), 40 (LAY_PHU) | THCS Ngọc Thụy (Hà Nội) |
| NEN-TG-03 | NEN:TG | N_TG | Cho tam giác ABC vuông tại A có góc B = 40°. Tính góc C (độ). | 50 | 140 (QUEN_GOC_VUONG), 40 (HAI_GOC_BANG), 130 (CONG_SAI) | THCS Thái Thịnh (Hà Nội) |
| NEN-TLT-01 | NEN:TLT | N_TLT | Số quyển vở hai lớp 7A, 7B góp được tỉ lệ với 2 và 3. Lớp 7A góp được 10 quyển. Lớp 7B góp được bao nhiêu quyển? | 15 | 20/3 (DAO_TI_SO), 5 (DUNG_GIUA), 11 (TRU_HIEU) | THCS Ái Mộ (Hà Nội) |
| NEN-TLT-02 | NEN:TLT | N_TLT | Tìm x, biết x/5 = 12/3. | 20 | 7,2 (DAO_TI_SO), 4 (DUNG_GIUA), 14 (TRU_HIEU) | Trường M.V. Lômônôxốp (Hà Nội) |
| NEN-TLT-03 | NEN:TLT | N_TLT | Số sách hai lớp 7A, 7C quyên góp tỉ lệ thuận với 3 và 4. Lớp 7C góp được 12 quyển. Lớp 7A góp được bao nhiêu quyển? | 9 | 16 (DAO_TI_SO), 3 (DUNG_GIUA), 11 (TRU_HIEU) | Cụm chuyên môn số 14 (Hà Nội) |

## Nguồn và độ tin cậy
- Nguồn là đề cuối HK1 Toán 7 năm 2025–2026 của Hà Nội trên thcs.toanmath.com:
  - [Cụm chuyên môn số 14](https://thcs.toanmath.com/2025/12/de-hoc-ky-1-toan-7-nam-2025-2026-cum-chuyen-mon-so-14-ha-noi.html);
  - [Ngô Sĩ Liên](https://thcs.toanmath.com/2025/12/de-cuoi-hoc-ki-1-toan-7-nam-2025-2026-truong-thcs-ngo-si-lien-ha-noi.html);
  - [Ngọc Thụy](https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ki-1-toan-7-nam-2025-2026-truong-thcs-ngoc-thuy-ha-noi.html);
  - [Thái Thịnh](https://thcs.toanmath.com/2025/12/de-cuoi-hoc-ki-1-toan-7-nam-2025-2026-truong-thcs-thai-thinh-ha-noi.html);
  - [Ái Mộ](https://thcs.toanmath.com/2026/01/de-cuoi-hoc-ki-1-toan-7-nam-2025-2026-truong-thcs-ai-mo-ha-noi.html);
  - [Lômônôxốp](https://thcs.toanmath.com/2025/12/de-cuoi-hoc-ki-1-toan-7-nam-2025-2026-truong-m-v-lomonoxop-ha-noi.html).
- Từ môi trường soạn không tải được PDF đề (máy chủ chặn), nên tôi chỉ đọc được **phần trích dẫn trên trang bài viết**. Vì thế `do_tin_cay = "trich-trang"`, và `nguyen_van` chỉ là đoạn trích ngắn kèm tóm tắt. Cần đối chiếu PDF trước khi dùng rộng.
- Câu gốc lớp 7 là bài nhiều bước (bài hình chứng minh, bài chia tỉ lệ). Mọi câu đều tách lấy đúng một thao tác (`quan_he: phat-trien`). Riêng NEN-TG-01 (biển báo tam giác MNP, N = P = 50°, tính M) giữ nguyên câu gốc.

## Hình
- Hình hai đường song song:
  - tên đường a, b, c ghi bằng nhãn tại điểm ẩn; góc cần tìm ghi "x";
  - giao điểm A, B không ghi tên: đề không cần, và ghi vào thì chữ kẹt giữa bốn tia.
- Đã kiểm góc bằng toạ độ (assert): so le trong 60°, đồng vị 70°, trong cùng phía 80° và 100°.
- Hình tam giác:
  - góc ở đỉnh tam giác cân lấy 50°; góc nhọn của tam giác vuông lấy 40°. Dưới khoảng 40° thì nhãn góc đè cạnh (theo cách renderer đặt chữ).
  - "cân tại A" ghi trong đề, vì renderer chưa có kí hiệu cạnh bằng nhau.
- Script `/tmp/t8-hinh/build_nen.py`: tự giải lại, kiểm hình theo `figPts`, kiểm đáp án sai không trùng. Kết quả: 0 lỗi.

## Vấn đề mở
1. Phải đối chiếu nguyên văn bằng PDF đề.
2. NEN-TLT-01 có đáp án sai 20/3 (không hữu hạn), cần quy ước so gần đúng.
3. `toan8/web/test-adapt.mjs`, hàm `withGaps`: khi câu có `kind` là nền thì hàm tìm trong `bai`/`trinh_bay`, không thấy, rồi lỗi `TypeError`. Test cần thêm nhánh cho câu nền.

## Vòng 5 (17/12, founder: đơn giản hoá)

| Câu | Trước | Sau |
|---|---|---|
| NEN-GOC-01 | 65° | 60° |
| NEN-GOC-03 | 72° (đáp số 108) | 80° (đáp số 100) |
| NEN-TG-03 | 42° | 40° (đáp số 50) |
| NEN-TLT-01 | 8 : 7, biết 120 | 2 : 3, biết 10, đáp số 15 |
| NEN-TLT-03 | 5 : 8, biết 56 | 3 : 4, biết 12, đáp số 9 |

- Mọi câu: một thao tác, góc tròn chục, số ≤ 20.
- Mỗi câu ghi lí do sửa ở `sua_vong` ("… | 5 (17/12 founder: đơn giản hoá): …").
