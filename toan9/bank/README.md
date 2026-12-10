# Ngân hàng đề Toán 9 (HK1 Hà Nội) · đường ống chép đề

Chuẩn bị sẵn để khi có PDF đề là giao agent chép ngay. Đề tự luận 5 câu / 11 ý:
Câu 1 biểu thức chứa căn (3 ý) · Câu 2 phương trình/bất phương trình + hệ hoặc lập hệ (2 ý) · Câu 3 hình thực tiễn,
hệ thức lượng, tỉ số lượng giác (2 ý) · Câu 4 hình đường tròn (3 ý) · Câu 5 bất đẳng thức, GTLN–GTNN (1 ý, nâng cao).

**Bài học từ Toán 7** (`docs/de-cuong/`): ba agent chép đề mỗi người một khuôn bước (`lam/nhap`, `op/result`,
`q/ans`, `thao_tac/sau_buoc`), ba kiểu `.md`, điểm ghi dạng chuỗi "2,0 (cả bài)", nên phải viết lớp chuẩn hoá
(`build_web_items.py`, `quyet-dinh-*.py` với ba bộ regex). Toán 9 khoá khuôn từ đầu: **một schema, một câu lệnh
cho mọi agent, một bộ kiểm chạy trước khi báo xong, `.md` sinh bằng máy**.

## Có gì

| File | Việc |
| --- | --- |
| `schema.json` | JSON Schema 2020-12 cho **một ý**. Không cho thêm trường lạ (`additionalProperties: false`). |
| `AGENT_PROMPT.md` | Câu lệnh chuẩn giao cho mỗi agent chép 5 đề (đọc PDF, quy ước ghi đáp án, kiểm, xuất). |
| `validate.py` | Kiểm khuôn theo schema + tổng điểm + mã mảnh + trùng ý + cấu trúc 5 câu / 11 ý / 10 điểm. |
| `verify.py` | Kiểm đáp án bằng sympy, ghi kết quả vào `verified`. `--self-test` tự thử 22 ca đúng/sai cài sẵn. |
| `render_md.py` | Sinh `.md` cho giáo viên duyệt từ `.json` (bảng tóm tắt, chỗ không chắc, ý cần người duyệt). |
| `sample/de-00-mau.json` + `.md` | Đề mẫu **tự soạn** để thử đường ống, không phải đề thật. Chỉ là dữ liệu thử. |
| `de-NN.json` + `.md` | Đề thật, mỗi đề một cặp file (agent tạo). `.json` là bản gốc. |

## Khuôn một ý

```json
{"de": 3, "cau": 1, "y": "b", "diem": 1.0, "nguon": "THCS … 2025-2026", "text": "...", "figure": null,
 "manh": ["C2","C5"], "type": "EXPR_STEPS", "answer": "...", "expr_goc": "...", "dieu_kien": "x ≥ 0, x ≠ 9",
 "steps": [{"q": "Điều kiện xác định", "ans": "x>=0; x!=9", "diem": 0.25}],
 "rubric": ["ĐKXĐ 0,25", "quy đồng 0,25"], "trap": ["quên x ≠ 9"], "verified": {"how": "sympy"},
 "nhom": null, "doubts": null}
```

Luật chính (chi tiết và quy ước ghi `answer`/`expr_goc` theo từng type: `AGENT_PROMPT.md` mục 5):
- `type` ∈ NUM, EXPR, EXPR_STEPS, COND, INEQ, SYS, WORD_SYS, TRIG_REAL, GEO_GUIDE, GEO_NUM, ADV.
- `manh` ∈ C1–C8, P1–P5, H1–H3, D1–D6, N1; nghĩa từng mã ở `toan9/PHAM-VI-HK1.md`.
- `steps[]` chỉ có `q`, `ans`, `diem`; `ans` luôn là chuỗi; tổng `diem` các bước = `diem` của ý.
  Đề không ghi điểm: `diem: null` và ghi vào `doubts`.
- `expr_goc` (cú pháp sympy) bắt buộc với EXPR/EXPR_STEPS; nên có với mọi type máy kiểm được.
- Câu 5 bắt buộc `nhom: "NANG_CAO"`: câu nâng cao là chủ đề riêng trên web, không trộn vào luyện theo đề/dạng
  (như Toán 7).
- `doubts`: `null` hoặc mảng chuỗi. Có `[không chắc: …]` ở đâu trong ý thì `doubts` phải có.

## Quy trình 5 bước

1. **Thu đề.** Gom PDF đề (kèm đáp án/hướng dẫn chấm nếu có) vào `toan9/bank/source/` hoặc nơi agent đọc được.
   Đánh số đề 01, 02, … và chia mỗi agent 5 đề. Ghi lại đề nào lấy từ đâu.
2. **Chép.** Giao mỗi agent nguyên văn `AGENT_PROMPT.md` (thay đường dẫn PDF, số đề; dán bảng nghĩa mã mảnh).
   Agent đọc PDF dạng ảnh, chép nguyên văn, ghi `[không chắc: …]` thay vì đoán, xuất `de-NN.json`.
3. **Kiểm.** Agent (và người gộp) chạy `verify.py` → `validate.py` → `render_md.py`. Điều kiện qua:
   `validate.py` 0 lỗi, `verify.py` 0 SAI; mọi cảnh báo và mọi ý `ok: null` (máy không kiểm được) có giải thích.
4. **Giáo viên duyệt.** Chị đọc `de-NN.md`: phần đầu là bảng tóm tắt, danh sách chỗ không chắc, danh sách ý máy
   không kiểm được (bài chứng minh GEO_GUIDE luôn nằm đây). Chị trả lời từng chỗ.
5. **Chốt bằng script quyết định.** Không sửa tay `.json`. Viết `toan9/bank/tools/quyet-dinh-YYYY-MM-DD.py` ghi
   từng quyết định của chị (khoá `(de, cau, y)` → trường cần đổi, lý do), script sửa `.json`, xoá các dòng
   `doubts` đã chốt, rồi chạy lại bước 3. Chạy lại lần hai không đổi gì thêm. Lý do quyết định nằm trong script và
   commit message (schema không có trường ghi chú quyết định). Khung:

   ```python
   import json, subprocess
   from pathlib import Path
   BANK = Path(__file__).resolve().parents[1]
   CHOT = {  # (de, cau, y): (lý do, {trường: giá trị mới})
       (3, 2, 'b'): ('Chị chốt 12/12: vế phải là 7/12', {'text': '...', 'answer': 'x = ...'}),
   }
   for f in sorted(BANK.glob('de-*.json')):
       items = json.loads(f.read_text(encoding='utf-8'))
       for x in items:
           k = (x['de'], x['cau'], x['y'])
           if k in CHOT:
               x.update(CHOT[k][1])
               x['doubts'] = None
               x['verified'] = None
       f.write_text(json.dumps(items, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
   for s in ('verify.py', 'validate.py', 'render_md.py'):
       subprocess.run(['python3', str(BANK / s)], check=True)
   ```

## Cách chạy

Ở gốc repo (Python 3.9+):

```
pip install --break-system-packages sympy jsonschema   # jsonschema tuỳ chọn: thiếu thì validate.py tự kiểm
python3 toan9/bank/verify.py --self-test     # thử bộ kiểm đáp án (22 ca đúng/sai cài sẵn)
python3 toan9/bank/verify.py                 # kiểm đáp án mọi de-*.json và sample/*.json, ghi "verified"
python3 toan9/bank/verify.py --dry-run de-03.json   # chỉ in, không ghi
python3 toan9/bank/validate.py               # kiểm khuôn; thoát mã 1 nếu có lỗi
python3 toan9/bank/render_md.py              # sinh lại các .md
```

Tham số là tên file trong `toan9/bank/` (`de-03.json`) hoặc đường dẫn đầy đủ; không có tham số thì chạy tất cả.

### verify.py kiểm gì

| type | Cách kiểm |
| --- | --- |
| EXPR, EXPR_STEPS | So `answer` với `expr_goc` tại 5 giá trị của biến thoả `dieu_kien` (tính đúng, không làm tròn). EXPR_STEPS: so thêm bước cuối với `answer` (chỉ ghi chú). |
| NUM | `expr_goc` là biểu thức số: tính và so. Là phương trình: giải trên miền điều kiện, so tập nghiệm, thay từng nghiệm. |
| INEQ, COND | Giải trên miền điều kiện, so tập nghiệm (không giải dạng đóng được thì thay thử dày đặc). COND "x nguyên để P nguyên": dò mọi số nguyên trong [−1000; 10000]. |
| SYS, WORD_SYS | Thay nghiệm vào từng phương trình, kiểm hệ có đúng một nghiệm đó, nghiệm thoả điều kiện của ẩn. |
| TRIG_REAL, GEO_NUM | Tính `expr_goc`, so với `answer`; chấp nhận làm tròn thường/lên/xuống đúng số chữ số của `answer`. Đáp án chứa chữ (R) thì so như EXPR. |
| ADV (và mọi answer "GTNN/GTLN = … khi …") | Thay điểm rơi; một biến: sympy tìm cực trị trên miền; nhiều biến: thử ~20 000 điểm ngẫu nhiên (seed cố định) thoả ràng buộc. |
| GEO_GUIDE | Không kiểm bằng máy: `ok: null`, giáo viên duyệt. Ghi chú kiểm tay có sẵn của người chép được giữ. |

`verified` = `{"how", "ok", "detail", "ngay"}`; `ok` là `true` (máy đúng), `false` (máy sai), `null` (không kiểm
bằng máy được). Giới hạn: máy chỉ kiểm đáp án cuối và tính nhất quán, không kiểm lời văn của bước, rubric hay bẫy;
"5 điểm thử" và "thử ngẫu nhiên" là kiểm thực nghiệm, không phải chứng minh.

## Đề mẫu

`sample/de-00-mau.json`: 11 ý, 10 điểm, mọi type chính (NUM, EXPR_STEPS, COND, INEQ, WORD_SYS, TRIG_REAL,
GEO_GUIDE, GEO_NUM, ADV). `"nguon": "đề mẫu tự soạn để thử đường ống, không phải đề thật"`. Kết quả hiện tại:
validate 0 lỗi 0 cảnh báo; verify 9 đúng, 0 sai, 2 cần người duyệt (hai ý GEO_GUIDE). Không đưa đề này lên web.
