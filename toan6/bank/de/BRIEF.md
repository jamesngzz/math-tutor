# Luyện đề Toán 6 HK1 (Hà Nội) · hướng dẫn chung cho người soạn

Soạn 16/12/2026. Đợt này: **4 đề luyện**, mỗi đề là **một đề cuối HK1 thật** của một trường Hà Nội, giữ nguyên khung đề, rồi **thiết kế lại từng ý cho làm trên máy**. Không sinh câu bằng thuật toán thay số.

## Founder đã chốt (16/12)
- **Không dùng máy tính cầm tay** (lớp 6). Ghi ở đầu đề. Vì vậy đáp số cuối của bài tính **có ý nghĩa đo**: em phải tự tính.
- **Mọi câu tự luận phải đưa về được dạng làm trên web.** **KHÔNG** làm kiểu "em làm vào vở, máy không chấm".
- Ý nào **thật sự không thiết kế được** cho máy (ví dụ vẽ hình bằng thước compa) thì **không đưa vào đề trên web**, ghi vào mục `chua_thiet_ke` của file (câu gốc, vì sao không làm được, đề xuất). Tech lead gom lại để nhắc founder.
- Có thưởng lượt quay (theo số ý làm nghiêm túc, không theo đúng/sai, D-001). Người soạn không cần làm gì cho phần này.
- Sau này sẽ có **tự luyện theo dạng**: em sai dạng nào trong đề/chẩn đoán thì luyện dạng đó. Vì vậy **mỗi ý phải gắn đúng `manh` và `dang`** (xem dưới).

## Đọc trước (bắt buộc)
- `CLAUDE.md` (luật A10, D-001, D-014; câu hỏi KHÔNG xưng hô, viết như đề thi).
- `toan6/bank/chandoan/BRIEF.md`: kiểu ý, định dạng JSON, cách ghi nguồn, các kiểu hỏng riêng của máy.
- **Mẫu thiết kế lại tự luận đã được founder duyệt** — học kỹ trước khi soạn:
  - `toan6/bank/chandoan/bai.json` (Phần 2 lớp 6: tính hợp lí hỏi bước trung gian; tìm x tách 2–4 bước, mỗi bước gỡ một lớp phép tính; bài BC/ƯC tách bước; bài hình thực tế tách diện tích → chi phí).
  - `toan6/bank/chandoan/tb.json` (Phần 3 lớp 6: lời giải của một bạn có đúng một lỗi trình bày; em bấm dòng sai + chọn loại lỗi; bảng loại lỗi trong `quy_uoc`).
  - `toan6/bank/chandoan/kc_hinh.json` (bấm chọn trên hình, chọn hình, `cac_hinh`).
  - `toan9/review/THIET-KE-LAI-CHAN-DOAN.md` (6 kiểu hỏng H1–H6) và `toan9/web/src/trinhbay.js` (đầu file: nguyên tắc tìm lỗi trình bày).
  - `legacy/toan7/src/guide.js` (đầu file: bài hình dẫn từng bước lớp 7, kiểu bước `order` trình bày xuôi).
  - `docs/PLAYBOOK-WEB-LOP-MOI.md` mục 4 (30 bài học), nhất là 1–5, 9, 11, 12, 14.
- `toan6/research/manh.json` (30 mảnh) + `KIEN-THUC-HK1.md` (lỗi hay gặp từng mảnh).
- `toan6/research/de.json`: đề gốc của bạn (chỉ số trong mảng `de` ghi ở phần giao việc), có `nguyen_van` từng câu và `bieu_diem_trinh_bay`. **Mở URL gốc để đọc lại đề + hướng dẫn chấm** nếu cần (hình vẽ, số liệu, biểu điểm).

## Bộ kỹ thuật thiết kế lại (chọn kỹ thuật theo ý, ghi rõ trong `tren_may`)
| # | Kỹ thuật | Dùng cho | Kiểu ý |
|---|---|---|---|
| K1 | **Đáp số cuối** (không máy tính nên đo được tính toán) | phép tính, tìm x một bước, bài thực tế một bước | `ans` |
| K2 | **Tách bước**: mỗi bước một ô, mỗi bước gỡ một lớp/một phép tính, sai ở bước nào biết lỗ hổng đó | tìm x nhiều bước, thứ tự thực hiện phép tính {[( )]}, bài thực tế nhiều bước | nhiều `ans`/`two` |
| K3 | **Hỏi bước trung gian của cách làm hợp lí** (nhóm số hạng nào, đặt thừa số chung ra sao, bỏ ngoặc được gì) | "tính hợp lí" — đo cách làm chứ không chỉ kết quả | `choice`/`two`/`ans` |
| K4 | **Chọn lập luận/điều kiện** (x ∈ BC(…) hay ƯC(…); điều kiện của ẩn) | bài BC/ƯC lời văn, chọn trường hợp | `choice` |
| K5 | **Sắp xếp các dòng lời giải** | trình bày bài lời văn, bài nâng cao chứng minh | `order` |
| K6 | **Tìm lỗi trình bày** trong lời giải của một bạn (đúng một lỗi, khớp một dòng biểu điểm bị trừ) | các dòng biểu điểm chấm trình bày: gọi ẩn, điều kiện, kết luận, đơn vị | `tb` |
| K7 | **Bấm/chọn trên hình** | trục/tâm đối xứng, nhận dạng hình, đỉnh, cạnh | `pick`/`multi`/`choice` |
| K8 | **Điền giá trị trung gian của một chứng minh** (ví dụ 2A − A = ?, A = 2ⁿ − 1 nên…) kết hợp K5 | bài nâng cao 0,5đ | `ans` + `order`/`choice` |

Một ý tự luận trên giấy thường thành **1–4 ý trên máy** (K2/K3 + đáp số cuối). Nguyên tắc:
- **Giữ đáp số cuối** khi có thể (đề thật chấm kết quả), **cộng thêm** ý đo cách làm nếu trên giấy giáo viên chấm cách làm (tính hợp lí, trình bày).
- **Mỗi ý trên máy đo đúng MỘT mảnh** (`manh`). Ý cuối "đáp số" của bài nhiều bước được phép gắn mảnh chính của bài, nhưng các bước trước phải tách để sai đâu biết đó (H3).
- **Mỗi đáp án sai = đúng một lỗ hổng**, có `ma` riêng; đáp án sai không trùng đáp án đúng, không trùng nhau. Đổi số nếu hai lỗi ra cùng đáp số, hoặc tính sai vẫn ra đúng (bài học 4) — nhưng **giữ câu gốc nguyên văn khi được**; đổi số thì `quan_he: "doi-so"` và ghi lý do.
- **A10**: không lộ số nghiệm (một ô chung cho nghiệm, em gõ "1; −2"), không lộ dạng đáp án, phương án không chứa chữ nhắc bài; hướng dẫn gõ giống nhau ở mọi ý.
- **Em chỉ gõ số hoặc biểu thức số**; chỗ cần chữ → chọn.
- **Trắc nghiệm gốc**: giữ dạng đề (4 lựa chọn / Đúng–Sai từng ý / trả lời ngắn). Nếu phương án gốc lộ đáp án theo hình thức (đoán trúng > 25%) thì sửa phương án nhiễu cho mỗi phương án sai ứng một lỗ hổng, ghi trong `tren_may`. Câu Đúng/Sai: mỗi ý a, b, c, d là một ý `choice` ["Đúng", "Sai"]. Câu trả lời ngắn: `ans`.
- **Hình**: theo khuôn `toan9/bank/chandoan/HINH.md`; nhãn chỉ ghi dữ kiện đề cho, không lộ đáp số.
- **Không vượt lớp** (bài học 7): kiểm yêu cầu cần đạt trong `manh.json`.
- **Cognitive load** (bài học 8): đề trên máy không dài hơn đề gốc quá nhiều; gộp lời dẫn cho cả bài, mỗi ý chỉ hỏi ngắn.

## Định dạng: `toan6/bank/de/<ma_de>.json`
```json
{
  "ma_de": "D1",
  "de_goc": { "chi_so_de_json": 0, "ten": "...", "nam_hoc": "2025-2026", "url": "...", "thoi_gian": 90, "ti_le_tn_tl": "...", "co_bieu_diem": true },
  "khung": "Mô tả ngắn: TN 2đ (…) + TL 8đ (Bài 1…5)",
  "cau": [
    {
      "id": "D1-TL2",
      "vi_tri": "TL2",                       // vị trí trong đề gốc: TN1…, DS5, TLN6, TL1, TL2, TL3.1 …
      "tieu_de": "Bài 2 (1,5 điểm)",
      "diem": 1.5,                           // điểm câu gốc
      "nguon": { "cau": "TL2a, TL2b, TL2c", "nguyen_van": "…trích đúng từng chữ…", "do_tin_cay": "nguyen-van" },
      "quan_he": "giu-nguyen | doi-so | phat-trien",
      "ban_giay": "Trên giấy hỏi gì, giáo viên chấm những dòng nào (dẫn biểu điểm nếu có)",
      "tren_may": "Kỹ thuật K… đã dùng, đã đổi gì, vì sao",
      "de_bai": "Lời dẫn chung cho cả câu (viết như đề thi, không xưng hô)",
      "hinh": null,
      "y": [
        {
          "nhan": "a1",                      // a, a1, a2… — ý trên máy
          "y_goc": "a",                      // ý gốc trên giấy
          "diem": 0.25,                      // điểm phân cho ý trên máy; tổng các ý của một ý gốc = điểm ý gốc
          "hoi": "…", "kieu": "ans|choice|multi|two|order|pick|tb",
          "dap_an": "…", "chap_nhan": ["…"], "phuong_an": ["…"], "nhan_o": ["…"],
          "dap_an_sai": [{ "dap_an": "…", "ma": "MA_LOI", "lo_hong": "…" }],
          "loi_giai": ["…"],
          "manh": "Z3",
          "dang": "tim-x-nhieu-buoc"        // dạng bài, để nối sang tự luyện theo dạng (dùng lại tên dạng của chandoan nếu trùng)
        }
      ],
      "kieu_hong": ["H… đã chặn thế nào / còn hở gì"],
      "phut": 3,
      "kiem_tra": "Đã tự giải lại bằng script /tmp/… : kết quả …"
    }
  ],
  "chua_thiet_ke": [
    { "vi_tri": "TL4a", "nguyen_van": "…", "ly_do": "…", "de_xuat": "…" }
  ]
}
```
- Ý kiểu `tb` theo đúng định dạng `toan6/bank/chandoan/tb.json` (`dong`, `dong_loi`, `thieu_dong`, `loc`, `loai`, `sua`, `vi_sao`); dùng bảng loại lỗi trong `tb.json` → `quy_uoc`.
- Ý kiểu `order`: `dong` (các dòng), `dap_an` (thứ tự đúng), `chap_nhan` (các thứ tự khác cũng đúng).
- Ý kiểu `pick`: như `kc_hinh.json`.
- **Tổng điểm** các câu trên máy + các ý trong `chua_thiet_ke` = 10 (để tính điểm quy đổi).

## Kèm `toan6/bank/de/<ma_de>.md`
Bảng: vị trí gốc → các ý trên máy (kỹ thuật, mảnh, điểm); đã đổi gì so với đề gốc; danh sách `chua_thiet_ke`; vấn đề mở cần founder chốt.

## Kiểm tra trước khi nộp
- Tự giải lại **từng ý** bằng script trong `/tmp/<ma_de>/` (node/python): đáp án đúng, và **mỗi đáp án sai đúng là kết quả của lỗ hổng ghi kèm**. Ghi vào `kiem_tra`.
- Thử **đoán theo hình thức** mọi ý chọn (không giải, chỉ nhìn phương án): nếu đoán trúng dễ thì sửa phương án.
- `node -e 'JSON.parse(require("fs").readFileSync("<file>"))'` phải chạy được.
- **Ghi file dần** (sau mỗi câu), đừng để cuối.
- Không sửa file ngoài phần của mình; không commit; không chạy lệnh git.
