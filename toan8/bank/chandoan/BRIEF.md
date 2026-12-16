# Bài chẩn đoán Toán 8 HK1 (Hà Nội, Kết nối tri thức) · hướng dẫn chung cho người soạn

Soạn 16/12/2026. Mỗi câu **lấy từ một câu thật trong đề Hà Nội** rồi **thiết kế lại cho làm trên máy**. KHÔNG dùng thuật toán thay số để tạo câu. **Founder sẽ duyệt từng câu lớp 8** trên bảng duyệt: viết sao cho người đọc hiểu ngay câu đo gì, vì sao.

## Founder đã chốt (16/12)
- Sách **Kết nối tri thức**. Phạm vi = đề cuối HK1 **kiểu A** (thứ tự KNTT): đa thức, hằng đẳng thức, phân tích nhân tử, tứ giác, Thalès / đường trung bình / phân giác, dữ liệu. **Không phân thức** (HK2 với KNTT), không hình chóp, Pythagore, hàm số.
- **Được dùng máy tính cầm tay** (ghi ở đầu bài). Vì vậy **không câu nào chỉ hỏi một con số mà máy bấm ra** (tính giá trị, tìm x bậc 2–3, Thalès một phép nhân chéo…). Hỏi biểu thức, dạng tích, bước, hoặc chọn số liệu để mỗi lỗi ra một đáp số riêng. Câu nào vẫn chỉ đo "ra đúng kết quả" thì ghi rõ trong `kieu_hong`.
- Bài chẩn đoán **đo kiến thức** (mỗi câu một mảnh), là gốc để nối sang **tự luyện theo dạng lỗ hổng** → mỗi ý gắn đúng `manh` và `dang` (mã trong `toan8/research/dang.json`).
- Câu hỏi không xưng hô, viết như đề thi; em chỉ gõ số hoặc biểu thức, chỗ cần chữ thì chọn.

## Đọc trước (bắt buộc)
- `toan8/research/DANG.md` mục 9 (**khung bài chẩn đoán**: vị trí nào, dạng nào, cách đo nào, câu gốc gợi ý) + `dang.json` (dạng chuẩn, lỗi hay gặp, `khop` = danh sách câu đề thật theo dạng).
- `toan8/research/de.json` (38 đề, trích nguyên văn từng câu, `bieu_diem_trinh_bay`), `DE-HK1-HANOI.md`, `KIEN-THUC-HK1.md` + `manh.json` (yêu cầu cần đạt, lỗi hay gặp, mục 4.2–4.3 về chấm biểu thức và Hộp đồ nghề).
- **Mẫu lớp 6 đã được founder duyệt** (làm đúng định dạng này): `toan6/bank/chandoan/BRIEF.md`, `kc_so.json`, `kc_hinh.json`, `bai.json`, `tb.json` (+ `.md`). Bài học: `toan9/review/THIET-KE-LAI-CHAN-DOAN.md` (H1–H6), `docs/PLAYBOOK-WEB-LOP-MOI.md` mục 4, `toan6/review/QUYET-DINH.md` (comment founder: hình rối/chữ đè, vượt lớp, cognitive load, tách bước, chỉ gõ số).
- `CLAUDE.md`: A10, D-001, D-014, D-017.

## Kiểu ý (`kieu`)
Như lớp 6: `ans`, `choice`, `multi`, `two`, `order`, `pick`, `tb`. **Thêm cho lớp 8:**
- `alg` — gõ **biểu thức** (nhiều biến x, y, a, b). Trường: `dap_an` (biểu thức), `cham`:
  - `"bang"`: chỉ cần bằng đáp án;
  - `"thu-gon"`: bằng đáp án VÀ đã thu gọn (bằng mà chưa thu gọn → mã `CHUA_THU_GON`);
  - `"nhan-tu"`: thêm `goc` (biểu thức cần phân tích); phải là tích, bằng `goc`, triệt để như `dap_an` (khai triển lại → `CHUA_PHAN_TICH`; 2(x² − 1) hay (2x + 2)(x − 1) → `CHUA_TRIET_DE`).
  - `dap_an_sai`: mỗi phần tử là **một biểu thức** ứng một lỗ hổng (ví dụ `x^2 - 4y^2` cho "(a − b)² = a² − b²"); máy so bằng khai triển chính xác.
  - Cách gõ máy nhận: `2xy`, `x^2`, `x²`, `2.x` (chấm = nhân như sách), `x(x+1)`, `(x+1)(x-1)`, `A : 2x^2y`, `1,5x`, `(1/2)x`, `x/2`. **"1/2x" bị từ chối (mơ hồ)** — đừng để đáp án cần gõ kiểu đó.
  - **Tự kiểm bằng máy chấm thật**: `node -e "import('/home/claude/math-tutor/toan8/web/src/poly8.js').then(m=>console.log(m.gradeAlg({ans:'…',cham:'…',goc:'…',errs:[['…','MA','…']]}, '…')))"` — đáp án và mọi `chap_nhan` phải `ok:true`; mỗi đáp án sai phải ra đúng `ma` của nó, không bao giờ `ok`.
- **Bài chứng minh hình (TL4, D-017)**: chưa dùng engine dẫn từng bước trong bài chẩn đoán; đo bằng chuỗi ý `choice`/`multi`/`order`: chọn dấu hiệu nhận biết (từ **Hộp đồ nghề lớp 8 dự thảo** ở `KIEN-THUC-HK1.md` mục 4.3 — cùng một danh sách cố định cho mọi câu, founder sẽ chốt số mục), chọn "Lấy từ đâu" cho từng dữ kiện (có bẫy "Nhìn hình thấy"), sắp xếp các dòng chứng minh. Tên góc/tam giác: trong chẩn đoán cho **chọn**, chưa gõ.

## Định dạng JSON
Đúng như lớp 6 (`cau[]`: `id`, `vi_tri` (`KC:<mảnh>` hoặc `KC:<mảnh>-2` cho vị trí thứ hai cùng mảnh / `BAI:TL1…TL4` / `TB:<loại>`), `dang`, `nguon` {de, nam_hoc, cau, url, nguyen_van, do_tin_cay}, `quan_he`, `da_doi`, `ban_giay`, `tren_may`, `de_bai`, `hinh`, `y[]` {nhan, hoi, kieu, dap_an, chap_nhan, phuong_an, dap_an_sai[{dap_an, ma, lo_hong}], loi_giai, manh, dang, cham, goc}, `kieu_hong`, `phut`, `kiem_tra`). Hình theo `toan9/bank/chandoan/HINH.md` (toạ độ; nhãn chỉ ghi dữ kiện đề cho; tên điểm không đè nét — founder từng bắt lỗi chữ đè nhiều lần; hình nhỏ gọn, nhiều hình thì `cac_hinh`).

## Phần 1, 2, 3
- **Phần 1 · Kiến thức**: mỗi vị trí trong bảng mục 9 → **3–4 câu khác nhau thật** (khác cấu trúc/bẫy, không chỉ khác số) để câu hỏi lại khi em sai luôn khác câu đầu.
- **Phần 2 · Bài kiểu đề** (TL1–TL4): mỗi vị trí **3 bài** khác bối cảnh, mỗi bài nhiều ý theo cột "Bài/Kỹ thuật" của mục 9; tách bước để sai đâu biết đó.
- **Phần 3 · Tìm lỗi trình bày**: bảng loại lỗi lớp 8 (viết vào `quy_uoc.loai` của `tb.json`, đánh số 1…): (1) thiếu nghiệm / không xét đủ trường hợp / chia hai vế cho biểu thức chứa x; (2) phân tích chưa triệt để; (3) thiếu lí do hoặc tên định lí trong chứng minh, dùng điều "nhìn hình thấy"; (4) thiếu kết luận "Vậy…" hoặc kết luận thiếu đơn vị; (5) tính toán/biến đổi sai. Mỗi loại 3 lời giải (loại 3: 4–5 lời giải, gồm Thalès không nêu song song và góc vuông không nêu lí do) + 3 lời giải đủ điểm. **Mỗi lời giải đúng một lỗi**, vị trí lỗi khác nhau giữa các biến thể; `loc` chấp nhận mọi vị trí hợp lý (dòng sai hoặc khe thiếu dòng).

## Kiểm tra trước khi nộp
- Tự giải lại từng ý bằng script trong `/tmp/t8-<nhóm>/`; ý `alg` chạy qua `gradeAlg` như trên. Ghi vào `kiem_tra`.
- Đáp án sai mỗi cái một lỗ hổng, không trùng đúng, không trùng nhau; thử **đoán theo hình thức** mọi ý chọn.
- Không câu nào máy tính cầm tay bấm ra ngay mà không ghi.
- `node -e 'JSON.parse(require("fs").readFileSync("<file>"))'` chạy được. **Ghi file dần.** Không sửa file ngoài phần của mình; không commit, không chạy git.
- Nộp `toan8/bank/chandoan/<nhom>.json` + `<nhom>.md` (vị trí, vì sao, nguồn đã đọc, đổi gì cho máy, vấn đề mở cho founder).
