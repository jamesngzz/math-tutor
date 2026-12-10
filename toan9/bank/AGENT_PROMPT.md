# Câu lệnh chuẩn giao cho agent chép đề Toán 9

> Người giao việc: chép nguyên khối dưới đây cho MỖI agent, chỉ thay các chỗ `<…>`.
> Mọi agent nhận cùng một câu lệnh, cùng một schema: đó là cách tránh lặp lại chuyện ngân hàng Toán 7
> (ba agent, ba khuôn bước `lam/nhap`, `op/result`, `q/ans`, `thao_tac/sau_buoc`).
> Trước khi giao: dán bảng nghĩa mã mảnh vào mục 6 (repo chưa có bảng này).

---

Em chép **<5 đề: Đề N1 … Đề N5>** Toán 9 học kỳ I (Hà Nội) từ file PDF `<đường dẫn PDF>` thành dữ liệu cho ngân hàng
đề. Làm trong thư mục `toan9/bank/` của repo. Chỉ tạo/sửa các file `toan9/bank/de-NN.json` và `toan9/bank/de-NN.md`
của các đề được giao (NN hai chữ số, ví dụ `de-03.json`). Không sửa `schema.json`, `validate.py`, `verify.py`,
`render_md.py`, không sửa file của agent khác. Không push.

Đọc trước: `toan9/bank/README.md`, `toan9/bank/schema.json`, và đề mẫu `toan9/bank/sample/de-00-mau.json` (khuôn
đúng; nội dung là đề tự soạn, không phải đề thật, không chép nội dung của nó).

## 1. Đọc PDF

- Đọc **từng trang dưới dạng ảnh**, không tin lớp chữ của PDF (lớp chữ hay sai căn, mũ, phân số, dấu trừ). Ví dụ:
  `pdftoppm -r 150 -png <pdf> /tmp/de/trang` rồi xem từng ảnh.
- Chỗ nào mờ, chữ nhỏ, căn/mũ/phân số khó đọc: **phóng 300 dpi** trang đó
  (`pdftoppm -r 300 -f <trang> -l <trang> -png <pdf> /tmp/de/ro`) và cắt vùng cần xem.
- Nét bút tay, tô màu, khoanh của người dùng trên PDF: bỏ qua, chỉ chép chữ in của đề.
- Nếu PDF có đáp án / hướng dẫn chấm: dùng nó cho `diem`, `steps[].diem`, `rubric`. Không có thì tự giải (xem mục 4).

## 2. Chép nguyên văn, không đoán

- `text`: chép **nguyên văn** đề của ý, kể cả lỗi chính tả, lỗi đánh máy của đề. Ý cần phần dẫn chung của câu
  (ví dụ "Cho hai biểu thức A = …, B = … với x ≥ 0, x ≠ 9") thì ghép phần dẫn vào đầu `text` của từng ý.
- Ký hiệu toán trong `text`: viết như đề in, dùng ký tự Unicode (√, ², ≥, ≤, ≠, −, ·, °, π, △, ∠, ⊥).
- Chỗ không đọc chắc được: **ghi `[không chắc: <đọc được gì, vì sao không chắc>]` ngay tại chỗ đó** và chép
  cùng nội dung vào `doubts`. Tuyệt đối không đoán cho "hợp lý". Đề sai rõ (vô nghiệm vô lý, thiếu dữ kiện): giữ
  nguyên văn, ghi vào `doubts`, không tự sửa đề.
- Ý trùng ý ở đề khác: vẫn chép đủ, ghi vào `doubts` ("Trùng Đề 3 Câu 1b").

## 3. Đúng schema (`toan9/bank/schema.json`)

Mỗi file `de-NN.json` là **một mảng các ý**, mỗi ý đúng 18 trường, đúng tên, không thêm, không bớt:

```json
{"de": 3, "cau": 1, "y": "b", "diem": 1.0, "nguon": "<trường> <năm học>", "text": "...", "figure": null,
 "manh": ["C2","C5"], "type": "EXPR_STEPS", "answer": "...", "expr_goc": "...", "dieu_kien": "x ≥ 0, x ≠ 9",
 "steps": [{"q": "Điều kiện xác định", "ans": "x>=0; x!=9", "diem": 0.25}],
 "rubric": ["ĐKXĐ 0,25", "quy đồng 0,25"], "trap": ["quên x ≠ 9"], "verified": null, "nhom": null, "doubts": null}
```

- `de`: số đề được giao (khớp tên file). `cau`: 1..5. `y`: nhãn ý như đề in ("a", "b", "c"; "a1" nếu đề tách);
  `null` khi câu chỉ có một ý.
- `nguon`: chép từ đầu đề: trường/phòng GD và năm học.
- `figure`: `null`, hoặc `{"mo_ta": "<tả hình bằng lời: điểm, đoạn, số đo ghi trên hình>", "anh": null}`.
  Câu 3 có hình minh hoạ và Câu 4 (hình học) gần như luôn cần `figure`.
- `steps`: các bước web sẽ hỏi em, theo thứ tự. **Chỉ dùng hai khoá `q` và `ans` (và `diem`)**. `ans` **luôn là
  chuỗi**, kể cả số: `"6"`, không phải `6`. Mỗi bước đo một việc; đáp án bước là thứ em gõ được.
- `rubric`: các dòng hướng dẫn chấm, mỗi dòng kèm điểm ("Quy đồng đúng mẫu chung: 0,25").
- `trap`: lỗi học sinh hay mắc ở ý này (ít nhất 1 nếu nghĩ ra được).
- `verified`: để `null`; `verify.py` sẽ ghi.
- `nhom`: **Câu 5 bắt buộc `"NANG_CAO"`**; các câu khác `null`.
- `doubts`: `null` hoặc mảng chuỗi, mỗi chuỗi một chỗ không chắc / cần giáo viên quyết.

### Cấu trúc đề chuẩn (lệch thì ghi `doubts`)

| Câu | Nội dung | Số ý | type thường gặp |
| --- | --- | --- | --- |
| 1 | Biểu thức chứa căn | 3 (a tính giá trị, b rút gọn, c tìm x / so sánh / GTNN) | NUM, EXPR_STEPS, COND |
| 2 | Phương trình / bất phương trình + hệ hoặc giải bài toán bằng cách lập hệ | 2 | NUM, INEQ, SYS, WORD_SYS |
| 3 | Hình thực tiễn: hệ thức lượng, tỉ số lượng giác | 2 | TRIG_REAL |
| 4 | Hình đường tròn | 3 | GEO_GUIDE, GEO_NUM |
| 5 | Bất đẳng thức, GTLN–GTNN | 1 | ADV (`nhom: "NANG_CAO"`) |

## 4. Điểm

- `diem` của ý: theo đề/hướng dẫn chấm, là bội của 0,25. **Tổng `diem` các bước = `diem` của ý.**
- Đề chỉ ghi điểm cả câu, không ghi từng ý, hoặc không có hướng dẫn chấm: em tự chia (bội 0,25, tổng đúng) và ghi
  vào `doubts`: "Chia điểm ý/bước do người chép đề xuất, đề không ghi".
- Đề **không ghi điểm gì**: `diem: null`, mọi `steps[].diem: null`, và `doubts` có dòng "Đề không ghi điểm".

## 5. Quy ước `type`, `answer`, `expr_goc`, `dieu_kien` (để máy kiểm được)

`answer` là đáp án cuối. `expr_goc` viết theo **cú pháp sympy**: `sqrt(x)`, `x**2` (hoặc `x^2`), `*` cho phép nhân
(viết liền `3x` cũng được), `/`, `pi`, góc độ `sin(35°)`; số thập phân dùng dấu chấm hoặc phẩy liền số (`1.15`,
`1,15`). Nhiều giá trị/phương trình ngăn cách bằng `;`. `dieu_kien` viết như vở, ngăn cách bằng `, ` hoặc `;`:
`"x ≥ 0, x ≠ 9"`, `"0 < x < 800; x nguyên"`, `"x, y nguyên dương"`, `"R > 0"`.

| type | Dùng cho | `answer` | `expr_goc` |
| --- | --- | --- | --- |
| `NUM` | tính giá trị; giải phương trình (nghiệm là số) | `"6"`, `"x = 2; x = −3/2"`, `"vô nghiệm"` | biểu thức đã thay số `"(sqrt(16)+2)/(sqrt(16)-3)"`, hoặc phương trình `"(x-2)(2x+3) = 0"` |
| `EXPR` | rút gọn, một bước | biểu thức rút gọn, cú pháp sympy: `"3/(sqrt(x)+3)"` | **bắt buộc**: biểu thức gốc |
| `EXPR_STEPS` | rút gọn nhiều bước | như EXPR; bước cuối của `steps` nên trùng `answer` | **bắt buộc** |
| `COND` | tìm x thoả điều kiện (P < k, P nguyên, …) | tập nghiệm: `"0 ≤ x < 9"`, `"x ∈ {0; 1; 9}"`, `"x < 0 hoặc x > 4"`, `"không có x"` | điều kiện đã rút gọn: `"3/(sqrt(x)+3) > 1/2"`; với "x nguyên để P nguyên" ghi **biểu thức P** (không có dấu so sánh) và thêm "x nguyên" vào `dieu_kien` |
| `INEQ` | bất phương trình | `"x ≥ 11"` | `"(2x-1)/3 - (x+1)/2 >= 1"` |
| `SYS` | giải hệ | `"x = 2; y = 1"` | `"2x + y = 5; x - y = 1"` |
| `WORD_SYS` | giải bài toán bằng cách lập hệ | `"x = 300; y = 500 (tổ I: 300 sản phẩm, …)"` (giá trị ẩn trước, lời trong ngoặc sau) | hệ đã lập, cùng tên ẩn; `dieu_kien` là điều kiện của ẩn |
| `TRIG_REAL` | hình thực tiễn, tỉ số lượng giác | số đã làm tròn theo đề kèm đơn vị: `"4,2 m"`, `"68°"` | biểu thức tính đúng: `"(38/10)/sin(65°)"`, `"acos(3/8)*180/pi"` |
| `GEO_GUIDE` | bài chứng minh dẫn từng bước | kết luận bằng lời | `null` |
| `GEO_NUM` | tính độ dài/góc/diện tích trong bài hình | số hoặc biểu thức theo R: `"3*sqrt(3)*R**2/4"` | biểu thức tính: `"sqrt(3)/4*((2*R)**2 - R**2)"`, `dieu_kien: "R > 0"` |
| `ADV` | Câu 5 | `"GTNN = 5/2 khi x = 2"` (hoặc `GTLN`; nhiều biến: `"khi a = b = 1/2"`) | biểu thức cần tìm cực trị; ràng buộc vào `dieu_kien` (`"a + b = 1, a > 0, b > 0"`) |

Câu 1c hỏi GTNN/GTLN của P: dùng `type` hợp với câu (thường `COND`) nhưng `answer` viết dạng `"GTNN = … khi x = …"`,
máy sẽ kiểm như ADV. Bài "ít nhất/nhiều nhất" thực tế: làm tròn theo nghĩa bài (ít nhất để đủ thì làm tròn lên).

## 6. Mã mảnh (`manh`)

Chỉ dùng: `C1`–`C8`, `P1`–`P5`, `H1`–`H3`, `D1`–`D6`, `N1`. Mỗi ý ít nhất một mã. Bảng nghĩa từng mã, bài SGK tương
ứng và quy tắc sai hay gặp nằm trong `toan9/PHAM-VI-HK1.md`: đọc hết file đó trước khi chép đề.

Phạm vi là **Toán 9 Kết nối tri thức tập 1**. Ý nào dùng kiến thức ngoài phạm vi (ví dụ góc nội tiếp, tứ giác nội
tiếp, phương trình bậc hai, Viète): vẫn chép nguyên văn, ghi mã gần nhất và ghi vào `doubts`
"ngoài phạm vi HK1: …". Không rõ mã nào hợp: chọn mã gần nhất và ghi vào `doubts`.

## 7. Kiểm trước khi báo xong (bắt buộc)

Chạy ở gốc repo, theo đúng thứ tự, cho từng file của em:

```
python3 toan9/bank/verify.py de-NN.json      # kiểm đáp án bằng sympy, ghi "verified"
python3 toan9/bank/validate.py de-NN.json    # kiểm khuôn, điểm, mã mảnh
python3 toan9/bank/render_md.py de-NN.json   # sinh de-NN.md cho giáo viên
```

(cần `pip install --break-system-packages sympy jsonschema` nếu máy chưa có.)

- `validate.py` phải **0 lỗi**. Cảnh báo được phép nhưng mỗi cảnh báo phải có lời giải thích trong `doubts`.
- `verify.py` báo **SAI**: đọc lại đề ở 300 dpi và giải lại. Nếu đáp án/đề đúng như in mà máy vẫn báo sai (ví dụ
  đề sai), giữ nguyên văn đề và ghi rõ vào `doubts`; không sửa `answer` cho khớp máy khi không chắc.
- `verify.py` báo "không đọc được": sửa `answer` / `expr_goc` / `dieu_kien` cho đúng quy ước mục 5.
- Ý loại máy kiểm được (mọi type trừ GEO_GUIDE) mà verify để `ok: null`: thêm `expr_goc` cho kiểm được, hoặc ghi lý
  do vào `doubts`.
- Không sửa tay file `.md`; muốn đổi thì sửa `.json` rồi chạy lại `render_md.py`.

## 8. Xuất và báo lại

Xuất `toan9/bank/de-NN.json` + `toan9/bank/de-NN.md` cho mỗi đề. Đầu `.md` (do `render_md.py` sinh) có bảng tóm
tắt và danh sách chỗ không chắc để giáo viên duyệt. Báo lại ngắn gọn:

1. Các file đã tạo; số ý mỗi đề; tổng điểm mỗi đề.
2. Kết quả `verify.py` (số đúng / SAI / cần người duyệt) và `validate.py` (lỗi / cảnh báo).
3. Danh sách mọi chỗ `doubts`, mỗi dòng: Đề – Câu – ý: nội dung.
4. Trang PDF nào phải phóng 300 dpi, và chỗ nào vẫn không đọc chắc được.
