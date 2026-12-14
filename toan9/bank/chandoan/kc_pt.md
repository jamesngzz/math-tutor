# Nhóm kc_pt · Phần 1, câu kiến thức: P2M · P1T · P3 · P3S

Soạn ngày 14/12/2026, sửa vòng 2 cùng ngày (mục 6). File dữ liệu: `kc_pt.json` (29 câu). Mỗi câu đo một mảnh, một ô trả lời, 1–3 phút.

| Vị trí | Số câu | Câu gốc đọc nguyên văn | Câu gốc dựng lại từ lời giải | Không có câu gốc |
|---|---|---|---|---|
| P2M Bất phương trình có mẫu | 7 | 7 | 0 | 0 |
| P1T Phương trình tích / đưa về tích | 7 | 6 | 1 | 0 |
| P3 Giải hệ, hệ số nguyên | 7 | 5 | 2 | 0 |
| P3S Giải hệ, hệ số thập phân/phân số | 8 | 1 | 1 | 6 |
| **Tổng** | **29** | **19** | **4** | **6** |

## 1. Nguồn đã đọc và dạng đề tìm thấy

Đã đọc 20 nguồn (danh sách đầy đủ và URL ở `nguon_da_doc` trong JSON): 10 đề trường Hà Nội có chữ đọc được (Đông Ngạc GK1, Lương Thế Vinh GK1, Newton-Pascal GK1, Tiền Dương GK1, Thiên Lộc GK1, Chu Văn An GK1, Trịnh Thế Xương GK1, Tây Hồ GK1, Hát Môn CK1 2025–2026, Ngô Gia Tự CK1 2025–2026, Lý Sơn CK1 2025–2026). Có thêm các đề khảo sát chỉ đăng lời giải AI (Nghĩa Tân, Từ Liêm 2, Nguyễn Trường Tộ, Quang Tân, Thành Công, Ngô Sĩ Liên…) và bộ 15 đề ôn tập theo cấu trúc Sở (Iris Math). Thiên Lộc khi trích chữ bị mất dấu phép tính, nên đã đọc lại từ ảnh trang 1.

Đếm trên 19 đề trường có phần giải PT/BPT/hệ (Câu I hoặc II.1):

| Dạng | Số đề | Ghi chú |
|---|---|---|
| BPT bậc nhất có mẫu số | ~14 | Hay có dấu trừ trước phân thức, hằng số không mẫu. Mẫu âm: 2 đề (Lương Thế Vinh, Nguyễn Trường Tộ) |
| PT tích / đưa về tích | 11 | Tích có sẵn (a1x + b1)(a2x + b2) = 0: 6 · nhóm nhân tử chung ẩn: 4 (Chu Văn An, Tây Hồ, Thiên Lộc, Nghĩa Tân) · hai vế có nhân tử đối nhau: 1 (Lương Thế Vinh) · A² − B² = 0: 1 (Hát Môn) |
| Giải hệ trần, hệ số nguyên | 13 | Trong đó **7 đề hệ có ngoặc/phải biến đổi trước** (Thiên Lộc, Chu Văn An, Trịnh Thế Xương, Tây Hồ, Sóc Sơn, Nghĩa Tân, Nguyễn Trường Tộ có tích xy). Dạng rút sẵn x = …, y = …: 1 (Ngô Gia Tự) |
| Hệ vô nghiệm / vô số nghiệm | **0** | Không đề nào có. Đề Hà Nội 100% tự luận, không có trắc nghiệm "hệ có bao nhiêu nghiệm" |
| Hệ trần có hệ số thập phân/phân số | **0** | Hệ số thập phân/phân số chỉ xuất hiện **trong bài lập hệ**: 0,85x + 0,82y (Đông Ngạc), 1,12x + 1,1y (Chu Văn An), 0,15x + 0,25y (Nguyễn Trường Tộ); làm chung công việc có vế phải 1/12, 5/6, nghiệm 1/20, 1/30 (Newton-Pascal, Ngọc Hà, Yên Nghĩa, Quang Tân, Ngô Sĩ Liên) |

**Đã không làm:** câu hệ vô nghiệm/vô số nghiệm, vì không có đề thật nào. Cũng không có nút "vô số nghiệm" trên web. Nếu sau này muốn có, phải dùng `choice`.

Phát hiện thêm: hướng dẫn chấm Trịnh Thế Xương ghi "**Bấm máy tính ra kết quả không cho điểm**" ở câu giải hệ. Đây là biểu điểm thật thứ hai tìm được, sau Trưng Vương.

## 2. Lập luận đo lường cho cặp P3 / P3S (comment của chị)

Chị hỏi: hệ có thêm số thập phân/phân số thì nhiễu, em sai không biết do gì. Đúng vậy. Câu hệ có hệ số thập phân đòi **hai** kỹ năng cùng lúc: (K1) thao tác khử ẩn (cộng/thế), (K2) tính với số thập phân/phân số (khử mẫu, nhân vế phải, cộng trừ thập phân). Theo mô hình ma trận Q trong học thích ứng (mô hình kiểu DINA: câu chỉ đúng khi em có đủ mọi kỹ năng câu đòi), sai một câu cần K1 và K2 chỉ cho biết "thiếu ít nhất một trong hai". Không tách được: đó là kiểu hỏng H3.

Cách tách là thiết kế **cặp câu có ma trận Q lồng nhau**:

- **P3** chỉ đòi K1 (hệ số nguyên).
- **P3S** đòi K1 + K2, và **cùng cấu trúc** với một câu P3 "anh em" (`cap_voi`). Cụ thể: khử thập phân/mẫu xong thì ra **đúng ma trận hệ số** của câu anh em. Nghĩa là cùng phép khử, cùng hệ số phải nhân, cùng dạng (thế hoặc cộng, có ngoặc hoặc tích). Chỉ khác vế phải, nên nghiệm khác.

Suy luận khi có kết quả cả hai câu:

| P3 | P3S | Kết luận |
|---|---|---|
| đúng | đúng | có K1, có K2 |
| đúng | sai | **có K1, hổng K2** (lỗi tính với số, không phải giải hệ). Đây là trường hợp chị muốn đọc được |
| sai | sai | hổng K1. K2 chưa kết luận, cần hỏi lại P3S sau khi K1 ổn |
| sai | đúng | trượt tay hoặc đoán ở P3 (hiếm). Hỏi lại một câu P3 khác |

Vì sao **đổi vế phải** mà không dùng y nguyên hệ của câu anh em: nếu P3S chỉ là P3 nhân thêm hệ số thì hai câu cùng nghiệm. Em làm P3 trước sẽ chép lại đáp số (kiểu hỏng H2), và câu hỏi lại trùng câu vừa làm (H6). Giữ ma trận, đổi vế phải thì độ khó phần giải hệ giữ nguyên, mà đáp số không chép được.

Mã lỗi trong P3S cũng chia hai loại, để máy không quy oan:

- **Mã K2** (lỗi với số): QUEN_NHAN_VP, LECH_THAP_PHAN (nhân vế trái 10, vế phải 100), NHAN_CHEO (x/3 − y/4 nhân 12 ra 3x − 4y), CHIA_THAP_PHAN (3 : 0,02 = 15), CONG_TRU_THAP_PHAN, NHAN_PHAN_SO, NGHICH_DAO (ghi (20; 30) thay vì (1/20; 1/30)), LCD_HANG, BO_NGOAC_PHAN_THUC.
- **Mã K1**, tức cùng lỗi với P3: DAO_THU_TU, BO_NGOAC, BIEN_DOI_SAI_DAU. Ghi chú trong `lo_hong` ghi rõ "lỗi cùng loại P3". Em sai P3S bằng mã K1 thì quy về P3, không quy về K2.
- Em sai P3S bằng một đáp án không có trong danh sách: dựa vào bảng trên. Nếu P3 anh em đúng thì quy về K2.

Thứ tự hỏi đề xuất: hỏi P3 trước. Đúng thì mới hỏi P3S anh em. P3 sai thì hỏi lại một P3 khác, chưa hỏi P3S.

Các dạng số trong P3S lấy theo kiểu số của bài lập hệ thật:

| Câu | Kiểu số |
|---|---|
| P3S-01 | thập phân 1 chữ số kèm hệ số phân số x/3 − y/4 |
| P3S-02 | thập phân ở cả hai phương trình (1,2x − 0,9y) |
| P3S-03 | phân số kèm thập phân, phải nhân cả hai phương trình |
| P3S-04 | phép thế với phân thức lồng nhau |
| P3S-05 | hệ có ngoặc kèm thập phân và phân số |
| P3S-06 | phần trăm kiểu lãi suất (0,04x + 0,06y) |
| P3S-07 | hệ có tích xy kèm thập phân |
| P3S-08 | vế phải phân số kiểu làm chung công việc, nghiệm là phân số (1/20; 1/30) |

P3-06 là anh em của cả P3S-06 và P3S-08 (nên P3S có 8 câu, P3 có 7). Script đã kiểm cả 8 cặp có cùng ma trận hệ số.

## 3. Các kiểu hỏng chính theo từng vị trí

**P2M**: mỗi câu có một bẫy chính khác nhau, để tránh H6 (lặp):

| Câu | Bẫy chính |
|---|---|
| P2M-01 | chia số âm (FLIP) |
| P2M-02 | hằng số vế phải quên nhân mẫu chung (khuôn đề cuối kì Ngô Gia Tự) |
| P2M-03 | hằng số không mẫu |
| P2M-04 | đổi chiều thừa khi vế phải âm (FLIP_THUA) |
| P2M-05 | dấu trừ trước phân thức (MINUS) |
| P2M-06 | tử có hệ số đứng trước ngoặc |
| P2M-07 | vế phải là phân số, nhân đảo thừa số phụ |

- Không đáp số nào là số tròn dễ đoán, trừ P2M-06 (x ≥ −8). Nhưng câu đó có 4 đáp án sai cũng không tròn.
- H1: ô trả lời nhận x ≤ −1,8, −9/5 ≥ x và cách gõ <=.

**P1T**: bẫy chính của vị trí này là **chia hai vế cho biểu thức chứa ẩn, làm mất nghiệm**. Bẫy này xuất hiện ở 5 câu, mỗi câu một dạng nhân tử khác nhau:

| Câu | Nhân tử bị chia |
|---|---|
| P1T-02 | x − 4, và nhân tử đối 4 − x |
| P1T-03 | x − 5, phải tự nhóm từ −2x + 10 |
| P1T-05 | chính x, nên mất nghiệm 0 (phải khai triển x(x + 7) trước) |
| P1T-06 | x + 2, nhân tử chung hiện sẵn |
| P1T-07 | x + 6, chỉ hiện ra sau khi dùng hằng đẳng thức |

Các bẫy khác:

| Câu | Bẫy |
|---|---|
| P1T-01 | sai dấu khi giải nhân tử dạng b − ax |
| P1T-04 | bỏ ngoặc trong A − B |
| P1T-06 | đặt nhân tử chung sai (nhân thay vì cộng phần còn lại) |

- Đề không cho biết phương trình có mấy nghiệm. Ô trả lời chấm như tập hợp, không phân biệt thứ tự.
- 7 câu P1T **không có nghiệm chung** (đã kiểm bằng script), nên em không đoán được nghiệm từ câu trước.

**P3**: các dạng khác nhau thật:

| Câu | Dạng |
|---|---|
| P3-01 | cộng trực tiếp |
| P3-02 | nhân một phương trình |
| P3-03 | nhân cả hai phương trình |
| P3-04 | thế, dạng rút sẵn |
| P3-05 | hệ có ngoặc |
| P3-06 | x + y, lấy từ bài lập hệ |
| P3-07 | hệ có tích xy triệt tiêu |

- Đáp án sai bắt các lỗi: nhân quên vế phải, trừ sai dấu, thế sai dấu, bỏ ngoặc sai, ghi ngược (y; x).

**H3 còn sót (đã ghi trong `kieu_hong` từng câu):**
- P1T-04: đáp án "3" do hai lỗi khác nhau sinh ra (chỉ xét A = B; nhầm A² − B² thành (A − B)²). Cả hai đều là lỗi sót nghiệm.
- P3-07: đáp án (0; 13/5) do khai triển sai dấu hoặc chuyển vế sai dấu. Cả hai đều là lỗi biến đổi PT1, nên gộp một mã.

## 4. Vấn đề còn mở

1. **Giới hạn đã chấp nhận (chị chốt 14/12): máy tính cầm tay giải được hệ** (fx-580VN X có chế độ hệ phương trình, nhập được cả hệ số thập phân). Vì vậy **P3 và P3S chỉ đo "ra đúng nghiệm"**, không chứng minh em biết thao tác cộng/thế bằng tay. Hệ quả cho cách đọc kết quả:
   - đúng P3/P3S: em ra được nghiệm (tay hoặc máy), không kết luận em biết cộng/thế;
   - bảng suy luận cặp ở mục 2 vẫn dùng được cho em làm tay; em bấm máy thì P3S chủ yếu đo bước biến đổi trước khi bấm (bỏ ngoặc, khai triển tích xy, đọc đúng hệ số thập phân);
   - câu có ngoặc hoặc tích xy (P3-05, P3-07, P3S-05, P3S-07) vẫn bắt em biến đổi tay trước khi bấm máy, nên còn đo được thao tác.
2. **6 câu P3S không có câu gốc** (`nguon: null`), chị chốt giữ. Đề Hà Nội không có hệ trần với hệ số thập phân. Các câu này được dựng có chủ đích từ câu anh em P3, và đã ghi lý do trong `da_doi`.
3. **4 câu chỉ dựng lại từ lời giải AI** của toanmath (do_tin_cay "dung-lai"): P1T-05, P3-03, P3-07, P3S-06. Đề gốc của các câu này đăng dạng ảnh. Phép tính đã kiểm lại, nhưng chữ đề gốc chưa đối chiếu được.
4. **P2M-07 và P1T-06 lấy từ bộ đề ôn tập Iris Math**, không phải đề trường (vẫn theo cấu trúc Sở).
5. **Một số đáp án sai là phân số lẻ**, ví dụ (29/13; −14/13). Đây là kết quả thật của lỗi đó. Em mắc lỗi này thường thấy số lẻ và làm lại, nên ít khi gõ đúng y như vậy. Không hại gì, nhưng đáp án sai lẻ sẽ hiếm khi được dùng để chẩn đoán. Trường hợp này dựa vào bảng suy luận cặp ở mục 2.
6. Trường `cap_voi` không có trong khuôn của BRIEF. Đã thêm theo yêu cầu: P3S ghi id câu P3 anh em, P3 ghi danh sách id P3S anh em. Web cần đọc trường này để hỏi theo thứ tự P3 rồi mới đến P3S.

## 5. Kiểm tra

- Mọi đáp án đúng đã giải lại độc lập bằng sympy trong `/tmp`, trên biểu thức gõ lại từ đề, không qua bước quy đồng tay. Dùng `solve_univariate_inequality` cho BPT, `solve` cho PT, `linsolve` cho hệ. Kết quả: 29/29 khớp, mọi hệ có nghiệm duy nhất.
- Mỗi đáp án sai được tính bằng cách chạy đúng phép biến đổi sai tương ứng. Script kiểm: không trùng đáp án đúng, không trùng nhau. Riêng với hệ, kiểm thêm đáp án sai không thỏa hệ.
- Đã kiểm cả 8 cặp P3S / P3: khử thập phân/mẫu xong thì cùng ma trận hệ số.
- `dap_an`, `chap_nhan` và mọi đáp án sai đều đọc được bằng `parseAns` của `web/src/ans.js` (chạy bằng node). `chap_nhan` của P1T có bản đảo thứ tự nghiệm; web chấm tập nghiệm không theo thứ tự nên vẫn đúng.

## 6. Sửa vòng 2 (sau kiểm tra chéo bằng agent giải mù, 14/12)

| Góp ý | Đã sửa |
|---|---|
| P2M-02 lạ so với đề HN (mẫu −8, đáp số 67/33) | Thay bằng khuôn đề cuối kì thật Ngô Gia Tự 2025–2026 (hai phân thức mẫu 4 và 6, vế phải hằng số), đổi số: (x + 3)/4 − (x − 2)/6 < 1, đáp số x < −1. Bỏ bẫy mẫu âm (chỉ 2/19 đề có) |
| P1T-01/02/03 cùng nghiệm 4 | P1T-01 đổi thành (3x + 2)(12 − 2x) = 0 → −2/3; 6. P1T-03 đổi số thành (x − 5)(2x + 3) − 2x + 10 = 0 → 5; −1/2. P1T-02 giữ nguyên văn (4; 2/3). Script kiểm: 7 câu P1T không có nghiệm chung |
| P1T-04 và P1T-06 cùng khuôn A² = B² | P1T-06 đổi sang dạng tổng hai tích có nhân tử chung: 5(x + 2) + (x + 2)(x − 2) = 0 (nguyên văn, Iris Math) → −2; −3 |
| P1T-05 có −2 hai vế triệt tiêu, lộ | Thay bằng 3x² + 2x = x(x + 7) → 0; 5/2: phải khai triển, chuyển vế mới ra x(2x − 5) = 0; giữ bẫy chia cho x mất nghiệm 0 |
| P3-07 và P3S-07 cùng phương trình thứ nhất | P3S-07 PT1 đổi thành (x + 5)(y − 4) = xy − 8x + 10y − 9: nhìn khác hẳn, rút gọn vẫn ra 4x − 5y = 11 nên giữ cặp ma trận hệ số với P3-07 |
| `chap_nhan` dạng tương đương | Liệt kê đủ: phân số và thập phân hữu hạn (−9/5 và −1,8; −1/2 và −0,5…), dấu − và -, ≤ và <=, viết ngược (−9/5 ≥ x), đảo thứ tự nghiệm, "x = … hoặc x = …" |
| P3S-08 nghiệm 1/30 | Ghi rõ trong `kieu_hong`: y **chỉ nhận phân số 1/30** (0,0333… không hữu hạn; gõ 0,03 hay 0,033 là làm tròn, bị chấm sai). x nhận 1/20 hoặc 0,05 |

Câu hỏi của mọi ý thêm một câu dặn chung: "Số không nguyên ghi dạng phân số (ví dụ 7/2) hoặc số thập phân nếu viết được đúng (3,5); không làm tròn." Câu này giống nhau ở mọi câu nên không lộ đáp số có phải phân số không.

Phát hiện khi kiểm: bộ chấm `parseAns` không đọc được cách gõ "x = 0,05; y = 1/30" (dấu phẩy thập phân bị hiểu là dấu tách x và y). Dạng "(0,05; 1/30)" thì đọc được. Đã bỏ dạng "x = …; y = …" có số thập phân khỏi `chap_nhan`. Đây là lỗi nhỏ của web cần sửa riêng (kiểu hỏng H1).

Kiểm lại sau khi sửa: sympy giải lại 29/29 khớp; đáp án sai không trùng đáp án đúng, không trùng nhau; 8 cặp P3S/P3 cùng ma trận; mọi `chap_nhan` đọc ra cùng giá trị với `dap_an` qua `parseAns` (P1T chỉ khác thứ tự, web chấm theo tập hợp).
