# Playbook: dựng web ôn thi cho một lớp mới (ví dụ Toán 8)

Soạn 16/12/2026, rút từ quá trình làm Toán 7 (07–14/12), Toán 9 (10–16/12) và Toán 6 (15–16/12).
Dành cho tech team mới. Đọc hết mục 0–3 trước khi viết dòng code nào.

---

## 0. Đọc trước

| Tài liệu | Để làm gì |
|---|---|
| `CLAUDE.md` | Luật sản phẩm (D-001, A10, D-014, D-017, xưng hô, dữ liệu trẻ em) và luật kỹ thuật. **Luật này áp cho mọi lớp.** |
| `docs/CONTEXT.md`, `docs/TECH_PLAN.md` | Bối cảnh, vì sao làm như vậy; đặc tả kỹ thuật gốc (Toán 7) |
| `docs/DEPLOY.md`, `docs/BACKUP.md`, `docs/DATA.md` | Triển khai, sao lưu, dữ liệu |
| `toan9/review/THIET-KE-LAI-CHAN-DOAN.md` | **Tài liệu quan trọng nhất về thiết kế câu hỏi**: 6 kiểu hỏng của bài test, cách đối chiếu đề thật |
| `toan6/research/KIEN-THUC-HK1.md`, `toan6/research/DE-HK1-HANOI.md` | Mẫu đầu ra của giai đoạn nghiên cứu (lớp 6) |
| `toan9/bank/chandoan/BRIEF.md`, `toan6/bank/chandoan/BRIEF.md` | Mẫu brief giao cho người soạn câu |

---

## 1. Hệ thống hiện tại (một repo, một database, ba web)

```
hoctoansieuvui.vercel.app
├── /                 Toán 7   (legacy/toan7 → scripts/build-legacy.mjs, adapters ở apps/web/legacy-adapters)
├── /toan9            Toán 9   (toan9/web/src → toan9/web/build.mjs → scripts/build-toan9.mjs)
├── /toan9/chan-doan  Toán 9   bài chẩn đoán độc lập, không đăng nhập
├── /toan6            Toán 6   (toan6/web/src → toan6/web/build.mjs → scripts/build-toan6.mjs)
├── /chi              Trang chị (giáo viên) — chung cho mọi lớp, đăng nhập Supabase Auth
└── /s/<token>        Link vào thẳng của em — tự chuyển theo tiền tố mã
```

- **Next.js 15 trên Vercel**, push lên `main` là tự deploy. Mỗi web học sinh là **một file HTML gộp sẵn** (bundler tự viết, không framework) được sinh vào `apps/web/generated/*.ts` lúc `prebuild`/`predev`/`pretypecheck`, rồi một `route.ts` trả về.
- **Supabase Postgres dùng chung** cho mọi lớp. Phân lớp bằng **tiền tố mã em**: `T9-…` lớp 9, `T6-…` lớp 6, không tiền tố là lớp 7 (`apps/web/lib/course.ts`). Mỗi lớp có **cookie phiên riêng** (`t9sid`, `t6sid`) và **API riêng** (`/api/t9/*`, `/api/t6/*`). Mã lớp này không vào được web lớp kia.
- **Bảng dùng chung**: `students`, `sessions`, `student_state` (+ `student_state_history` tự lưu mỗi bản), `events` (mọi sự kiện, tiền tố tên `t9_`, `t6_`), `spin_grants` (chị thưởng lượt quay), `attempts` (chỉ Toán 7 ghi). View cho trang chị: `v_activity`, `v_answers` (đã gộp lớp 9, lớp 6 từ `events`, migration `20261216120000`).
- **Trạng thái của em** là một JSON (`S`) lưu ở `student_state`, có `rev` (khoá lạc quan). Máy chủ từ chối bản làm lùi tiến độ (`lib/t9-progress.ts`, `lib/t6-progress.ts`).

---

## 2. Quy trình 9 giai đoạn

Mỗi giai đoạn có **đầu ra** và **cổng duyệt** (ai duyệt, duyệt cái gì). Không sang giai đoạn sau khi cổng chưa qua.
Thời gian ghi theo thực tế lớp 6/9, khi làm song song bằng agent.

| # | Giai đoạn | Đầu ra | Cổng duyệt | Thời gian |
|---|---|---|---|---|
| G0 | Chốt phạm vi sản phẩm | 1 trang quyết định | Founder | 0,5 giờ |
| G1 | Nghiên cứu kiến thức + đề thật | `toan8/research/*` | Founder đọc | 3–4 giờ |
| G2 | Soạn bài chẩn đoán từ đề thật | `toan8/bank/chandoan/*.json` | — | 3–4 giờ |
| G3 | Kiểm tra chéo mù + sửa | báo cáo lệch, vòng sửa | Tech lead | 1–2 giờ |
| G4 | Bảng duyệt, founder comment | `comments.json`, vòng sửa | **Founder duyệt từng câu** | 1 ngày (chờ người) |
| G5 | Web core (đăng nhập + chẩn đoán + kết quả + đồng bộ) | `/toan8` chạy local, e2e xanh | Founder xem ảnh/thử local | 4–6 giờ |
| G6 | Deploy + tài khoản + kiểm production | production | Founder nói "deploy" | 0,5 giờ |
| G7 | Trang chị + game + migration view | `/chi` thấy lớp 8 | Founder | 2–4 giờ |
| G8 | Tự luyện, luyện đề, bài hình dẫn | đủ chức năng như lớp 9 | Founder | 1–3 ngày |

### G0. Chốt phạm vi sản phẩm (hỏi founder TRƯỚC khi làm)
Danh sách câu cần chốt (lớp 6 đã hỏi muộn, tốn vòng sửa):
1. Bộ sách nào (Kết nối tri thức / Chân trời sáng tạo / Cánh diều)? Trường của em đầu tiên? — phạm vi HK1 lệch giữa các bộ sách và giữa các trường.
2. Bài chẩn đoán **đo kiến thức** (mỗi câu một mảnh), không luyện dạng đề (founder chốt 16/12).
3. Có cho dùng **máy tính cầm tay** không? (lớp 9: cho, chỉ đo "ra đúng kết quả"; lớp 6: không, ghi rõ đầu bài).
4. Câu hỏi **không xưng hô**, viết như đề thi; giao diện xưng chị/em.
5. Mã em: `T8-…` (luật: chỉ dùng mã, không tên thật; founder đôi khi muốn mã có tên — ghi nhận là ngoại lệ).
6. Có game không, có trang chẩn đoán độc lập không, có tự luyện/luyện đề ngay không hay làm core trước.

### G1. Nghiên cứu: cấu trúc kiến thức và cấu trúc đề
Hai agent song song (mẫu prompt ở mục 6):
- **Cấu trúc kiến thức** → `KIEN-THUC-HK1.md` + `manh.json`: phạm vi HK1 theo 3 bộ sách, **20–30 mảnh** (mã ngắn), yêu cầu cần đạt trích nguyên văn Chương trình 2018, nền lớp dưới, mảnh tiên quyết, **lỗi hay gặp cụ thể**, dạng bài, và **cột "đo trên máy được không"** (được / một phần / không + cách đo).
- **Đề thật** → `DE-HK1-HANOI.md` + `de.json`: ≥ 20 đề cuối HK1 (2 năm gần nhất, cùng chương trình 2018) + đề giữa HK1 năm nay; **trích nguyên văn từng câu**; ghi độ tin cậy (`nguyen-van` / `dung-lai`); bảng đếm dạng theo vị trí câu; cấu trúc đề dự đoán; **các dòng biểu điểm bị trừ điểm trình bày**.

Lưu ý riêng Hà Nội: **chỉ lớp 5, 9, 12 có đề chung của Sở** (Công văn 6950/SGDĐT 04/12/2026). Lớp 6, 7, 8 mỗi trường/phường tự ra đề → phải đếm trên nhiều trường. Đề cuối HK1 năm nay **chưa thi** khi làm (thi từ ~18/12) → ghi lịch đối chiếu lại sau ~05/01.

### G2. Soạn bài chẩn đoán từ đề thật (KHÔNG sinh câu bằng thuật toán)
Founder đã **bác bỏ** cách "máy sinh câu thay số" (14/12): đa dạng giả, không bắt được kiểu hỏng, không chứng minh "giống đề thật". Làm thế này:
1. Viết `toan8/bank/chandoan/BRIEF.md` (copy từ `toan6/bank/chandoan/BRIEF.md`, đổi lớp).
2. Chia 4–5 nhóm theo cụm mảnh, mỗi nhóm một agent: ví dụ lớp 8 → Đa thức & hằng đẳng thức · Phân tích nhân tử · Phân thức (nếu trong HK1) · Hình (tứ giác, Thalès) · Phần 2 bài kiểu đề + Phần 3 lỗi trình bày.
3. Mỗi câu: lấy **một câu thật** trong `de.json`, ghi `nguon` (trích nguyên văn + URL), `quan_he` (giu-nguyen / doi-so / phat-trien), **`ban_giay` / `tren_may`** (câu gốc trên giấy hỏi gì, đã đổi gì cho máy và vì sao), các ý `y[]` với `dap_an`, `chap_nhan`, `dap_an_sai[{dap_an, ma, lo_hong}]` (mỗi đáp án sai = đúng một lỗ hổng), `loi_giai`, `manh`, `kieu_hong`, `kiem_tra` (đã tự giải lại bằng script).
4. Mỗi vị trí 3–4 câu khác nhau **thật** (khác cấu trúc/bẫy, không chỉ khác số) — để câu hỏi lại khi em sai luôn khác câu đầu.

**6 kiểu hỏng của bài test (H1–H6)** — mỗi câu phải chặn:
H1 báo hổng oan (đề mơ hồ, khó gõ đáp án) · H2 báo biết nhầm (lộ đáp án/cách làm, đoán mò, bấm máy) · H3 đổ lỗi sai mảnh (một câu đo nhiều mảnh) · H4 hổng độ phủ (đề thi có mà bài không đo) · H5 tốn thời gian (đo thứ không thi) · H6 lặp.

### G3. Kiểm tra chéo mù
1. Tách đề bài **không kèm đáp án**: `node scripts/bank-blind-export.mjs toan8/bank/chandoan /tmp/blind8 --group A=<file1>,<file2> --group B=<file3>`.
2. 2–4 agent **giải mù** (không được đọc thư mục bank), đóng vai giáo viên khó tính + học sinh; ghi đáp số + vấn đề (MO_HO, LO, DOAN, NHIEU_MANH, LAP, SAI_DE, KHO_LOPx); với câu chọn: **đoán theo hình thức trước khi giải**.
3. So đáp số mù với đáp án bank **theo giá trị**: `node scripts/bank-blind-compare.mjs toan8/bank/chandoan /tmp/blind8` (lệch do cách ghi không tính). **Sau mỗi vòng sửa lớn, giải mù lại các câu đã đổi** — lớp 6 vòng 2–3 chưa làm bước này.
4. Gửi danh sách sửa về đúng agent đã soạn (nó còn ngữ cảnh) bằng `SendMessage`.
Kết quả thực tế: lớp 9 khớp 234/235 ý; lớp 6 khớp 147/147 — nhưng **lần nào cũng bắt được kiểu hỏng thiết kế** (mục 4).

### G4. Bảng duyệt cho founder
- `node toan9/review/server.mjs` → lớp 9 ở `http://127.0.0.1:4719`, lớp 6 ở `/t6/`. Thêm lớp 8: thêm prefix vào `T6`-map trong `server.mjs` (đổi thành map theo lớp), tạo `toan8/review/index.html` (đặt `window.T_ITEMS`, `window.T_KEY = '8'`) và `items8.js` (copy `toan6/review/items6.js`, đổi danh sách file).
- Bảng hiện: đề (sửa chữ trực tiếp), hình, phương án, đáp án, đáp án sai + lỗ hổng, lời giải, **trên giấy / trên máy**, câu gốc nguyên văn + link, kiểu hỏng, máy chấm thử. Mỗi câu có Ổn / Cần sửa / Bỏ câu + comment; comment lưu `toan8/review/data/comments.json` (gitignore, có lịch sử).
- Đọc comment bằng script, phân loại: **hiển thị/chấm** (tech sửa) vs **nội dung** (giao lại agent soạn). Câu bị "Bỏ" mà thay bằng câu mới cùng id → **đặt lại trạng thái** để founder duyệt lại.

### G5. Web core
Phạm vi core: đăng nhập mã `T8-` · trang chủ 1 nút chính · bài chẩn đoán 3 phần · tạm dừng/làm tiếp · màn kết quả theo cụm mảnh · đồng bộ an toàn · sự kiện cho trang chị. **Copy cấu trúc lớp 6** (gọn hơn lớp 9), xem bảng reuse mục 3.
Checklist backend (`T8` = thay `T6`):
- `apps/web/lib/course.ts`: thêm `'t8'`, `isT8Code`, cookie `t8sid`; `apps/web/app/api/login/route.ts` (lớp 7) và login của t9, t6 phải **từ chối** mã `T8-`; `app/s/[token]/route.ts` chuyển `T8-` sang `/toan8`.
- `apps/web/app/api/t8/{login,logout,me,state,events,grants}` copy từ `t6`; `lib/t8-progress.ts` chống ghi lùi.
- `scripts/build-toan8.mjs` + thêm vào `prebuild`/`predev`/`pretypecheck` của `apps/web/package.json`; `apps/web/app/toan8/route.ts`.
- `eslint.config.mjs` (globals trình duyệt cho `toan8/**`), `.prettierignore` (`toan8/bank/`, `toan8/research/`, `toan8/review/data/`, `toan8/web/dist` qua `.gitignore`), `package.json` script `test`.
Checklist frontend: `toan8/web/src/{main8.js, diag8.js, bank8.js, merge8.js, style8.css}` + `toan8/bank/chandoan/build.mjs` sinh `bank8data.js`.

### G6. Deploy
1. `pnpm lint && pnpm typecheck && pnpm test`.
2. **Tắt server e2e cũ** rồi chạy sạch: `lsof -ti tcp:3100 | xargs kill; pnpm db:reset; pnpm e2e` — mọi test (cũ + mới) xanh.
3. Rà file sắp commit (không có `review/data`, không có `.env*`, không có dữ liệu em). Commit Conventional Commits, push `main`.
4. Chờ `/api/health` trả commit mới; đăng nhập thử bằng mã test trên production.
5. Tạo tài khoản: ở `/chi` (ô "Thêm học sinh", mã `T8-…`), hoặc `node --env-file=.env.production.vercel scripts/create-student.mjs T8-01 --teacher <email>` (Node 22, chỉ khi founder đồng ý). Mật khẩu/link chỉ hiện một lần.

### G7. Trang chị, migration, game
- **Migration bắt buộc khi thêm lớp**: `v_activity` và `v_answers` đang liệt kê tên sự kiện theo lớp (`'log','t9_log','t6_log'`…) — **thêm `t8_*`**, nếu không trang chị sẽ hiện "0 câu, 0 phút". Viết pgTAP (`supabase/tests/database/v_t9_t6.test.sql` làm mẫu). Quy trình: `supabase migration new` → `pnpm db:reset` → `pnpm db:test` → `supabase db push --remote --dry-run` → **xin founder đồng ý** → `supabase db push --remote --yes`.
- `apps/web/legacy-adapters/chi.html`: nhãn tiếng Việt cho `t8_*` (biến `KN`), ô tổng quan theo lớp (biến `lop`); `apps/web/app/api/chi/overview/route.ts`: lọc `t8_hb`, `t8_idle_*`, `t8_vis` khỏi bảng tin; `lib/tracking.ts`: `TIMELINE_SKIP`.
- Game "Đội hình trong mơ": copy `toan6/web/src/game6.js` + `game6data.js` (dữ liệu soi theo `legacy/toan7/src/game.js`, có test đồng bộ), luật thưởng: mỗi 6 câu làm nghiêm túc ≥ 4 giây +1 lượt, xong bài +1, **không tính câu hỏi lại**, **không thưởng theo đúng/sai**.

### G8. Tự luyện, luyện đề, bài hình dẫn (đủ chức năng như lớp 9)
Chỉ làm sau khi founder duyệt bài chẩn đoán. Gồm: ngân hàng câu tự luyện theo dạng (từ đề thật, như G2), độ chắc BKT + điểm dừng + mốc thạo (`toan9/web/src/engine.js`), dẫn từng bước khi sai lần 2 (`steps9.js`), luyện đề kiểu đề trường (`de9.js`), bài hình dẫn từng bước + Hộp đồ nghề (`guide9.js`, luật D-017), thẻ lý thuyết (`cards.js`).

---

## 3. Bản đồ dùng lại

| Thành phần | Ở đâu | Lớp 8 làm gì |
|---|---|---|
| Ô trả lời chung, chấm số/tập/BĐT/cặp/điều kiện, căn, đơn vị, dấu phẩy danh sách, chấm nghìn | `toan9/web/src/ans.js` (`parseAns`, `gradeAns`, `numVal`) | **Dùng nguyên** (import) |
| Biểu thức theo x (rút gọn, chấm bằng thay số) | `toan9/web/src/expr.js` | Dùng; **lớp 8 cần mở rộng nhiều biến (x, y)** cho đa thức/hằng đẳng thức — viết thêm, có test |
| Vẽ hình từ toạ độ (đoạn, nét đứt, góc vuông, cung, nhãn, lưới, đường/điểm bấm chọn, nhiều hình mỗi ô) | `toan9/web/src/diag.js` → `fig`, `figPts`; khuôn `toan9/bank/chandoan/HINH.md` | **Dùng nguyên** |
| Hiện phương án có số mũ an toàn | `rich()` trong `diag.js` | Dùng nguyên |
| Bài chẩn đoán 3 phần (plan, hỏi lại khác câu, D-001 bộ đếm, tạm dừng, Phần 2 lưu từng ý, Phần 3 tìm lỗi) | `toan6/web/src/diag6.js` (gọn) / `toan9/web/src/diag.js` (đầy đủ) | **Copy `diag6.js`** → `diag8.js`, đổi cụm mảnh, tên phần |
| Kiểu ý mới: chọn nhiều, sắp xếp, bấm trên hình, biểu thức theo số hạng | `toan6/web/src/bank6.js` | Copy `bank6.js` |
| Khung app (header, tab, footer, toast, chấm đồng bộ, trang chủ 1 nút chính) | `toan6/web/src/main6.js`, `style6.css` | Copy, đổi tên |
| Đồng bộ an toàn (gộp khi 409, backup localStorage, keepalive ≤ 64KB, heartbeat, hàng chờ sự kiện có khoá, theo mã em, pull khi quay lại tab) | `main6.js` (chép từ `toan9/web/src/main.js`) | Copy; đổi API `/api/t8`, khoá `t8s:`, `t8q`, tiền tố sự kiện `t8_` |
| Gộp trạng thái | `toan9/web/src/merge9.js`, `toan6/web/src/merge6.js` (+ game) | Copy `merge6.js` |
| Bundler | `toan6/web/build.mjs` | Copy, đổi danh sách module |
| API lớp (login/logout/me/state/events/grants) + chống ghi lùi | `apps/web/app/api/t6/*`, `lib/t6-progress.ts` | Copy, đổi course `'t8'` |
| Game | `toan6/web/src/game6.js`, `game6data.js` | Copy |
| Bảng duyệt câu | `toan9/review/{server.mjs, review.js, review.css}` + `toan6/review/items6.js` | Dùng chung `review.js`; copy `items6.js` |
| Mẫu brief, mẫu nghiên cứu, JSON bank | `toan6/bank/chandoan/BRIEF.md`, `toan6/research/*` | Copy làm khuôn |
| Kiểm tra chéo, tạo mã em | `scripts/bank-blind-export.mjs`, `scripts/bank-blind-compare.mjs`, `scripts/create-student.mjs` | Dùng nguyên |
| Quyết định founder (mẫu) | `toan9/review/THIET-KE-LAI-CHAN-DOAN.md`, `toan6/review/QUYET-DINH.md` | Viết `toan8/review/QUYET-DINH.md` sau mỗi vòng duyệt |
| Tự luyện BKT, dẫn từng bước, bài hình dẫn, luyện đề | `toan9/web/src/{engine,skills,steps9,guide9,guide9data,de9,cards}.js` | G8: dùng engine nguyên; nội dung (dạng, bước, bài hình) **viết mới cho lớp 8** |

**Nguyên tắc**: module chấm và vẽ dùng chung bằng import tương đối từ `toan9/web/src`. Module có hằng số theo lớp (danh sách mảnh, tên phần, API, khoá lưu) thì **copy rồi sửa**, không thêm cờ vào code lớp khác. Mọi thay đổi vào module dùng chung phải chạy lại test của **tất cả** các lớp.

---

## 4. Bài học (lỗi đã gặp — đừng lặp lại)

### Nội dung câu hỏi
1. **Câu "chọn hệ đúng" lộ 14/14**: mỗi phương án sai chỉ khác đáp án đúng một chỗ → phương án đúng là phương án "giống các phương án khác nhất". Sửa: xếp phương án theo lưới 2×2 (lỗi ở chỗ 1, lỗi ở chỗ 2, cùng lỗi ở cả hai) để đoán theo hình thức chỉ ~25%. **Luôn chạy thử "đoán trước khi giải".**
2. **Câu nhắc "bấm nút Vô nghiệm" chỉ có ở câu đáp án vô nghiệm** → lộ. Hướng dẫn phải giống nhau ở mọi câu (A10).
3. **Hình lộ đáp án**: nhãn ghi số là đáp số; `mo_ta` ghi "(đúng)"; điểm đáp án là điểm duy nhất nằm trong lòng hình. Kiểm cả nhãn, chú thích, vị trí.
4. **Tính sai vẫn ra đúng đáp số** (cước taxi đồng giá) → báo biết nhầm. Đổi số để mỗi lỗi ra một đáp số riêng.
5. **Làm tròn trung gian**: chọn số liệu sao cho làm tròn tỉ số lượng giác 2–4 chữ số và π ≈ 3,14 / phím π cho **cùng đáp số**; nếu không thì `chap_nhan`.
6. **Máy tính cầm tay** giải hộ hệ, căn, ƯCLN/BCNN, SOLVE. Phải chốt chính sách ở G0.
7. **Kiến thức vượt lớp**: đường chéo lục giác đều (lớp 6) bị founder bỏ. Agent soạn câu hay "nâng độ khó" — kiểm yêu cầu cần đạt.
8. **Cognitive load**: câu mô tả cách vẽ nhiều bước bị bỏ; kỹ năng vẽ/trình bày dài → tự luận làm vào vở hoặc Phần 3.
9. **Em không gõ chữ**: mọi ý cần chữ → chuyển thành chọn; chỉ cho gõ số/biểu thức (founder chốt).
10. **Lời nhắc khi sai lần 2 làm lộ Bước 1 của phần dẫn từng bước** → hiện lời nhắc cùng lời giải ở cuối.

### Chấm điểm
11. **Xoá dấu √ khỏi đáp án được chấp nhận** (`replace(/[^\d,./−-]/g,'')`) → "2√13" thành 213 và em gõ 213 được chấm đúng. **Không bao giờ lọc ký tự để "làm sạch" đáp án** — đọc theo giá trị (`numVal`).
12. Cách gõ phải nhận: số âm (−, -, –), đơn vị kèm (18,2 m; 15 hộp; 22°), chấm nghìn (1.840), danh sách bằng dấu phẩy ("2,3,6,9", "2, 3"), "x = 0,05; y = 1/30", bất đẳng thức kép, x², chữ "vô nghiệm". Test cho **mọi `chap_nhan` của mọi câu** (`toan6/web/test.mjs` làm mẫu).
13. `<sup>` trong phương án hiện thô vì `esc()` → dùng `rich()`.

### Luật sản phẩm
14. **D-001 bị lộ gián tiếp**: bộ đếm "1/26 → 1/27" khi chèn câu hỏi lại; trang chủ đếm cả câu hỏi lại; dấu ✓ ở Phần 2; lượt quay đến sớm vì tính cả câu hỏi lại. Mọi bộ đếm/thưởng **không tính câu hỏi lại**.
15. Em sai rồi bấm sang mục khác để né "chưa đúng ngay" → rời câu sau khi sai vẫn ghi kết quả.

### Đồng bộ và dữ liệu
16. **Ghi đè khi 409** (T-025): lấy nguyên bản máy chủ làm mất phần em vừa làm. Luôn **gộp**; bộ đếm (`nlogs`) cộng phần mỗi bên làm thêm từ lần đồng bộ chung (`BASE_N`), không lấy max.
17. Gộp tạo object mới → màn đang làm giữ tham chiếu cũ → ghi sau đó rơi mất. **Gộp vào chính object** (`keepInto`).
18. Hết phiên (chị tạo link mới) / mất mạng rồi đóng trang → mất phần chưa gửi. **Backup localStorage theo mã**, đăng nhập lại thì gộp lên.
19. `flush` sự kiện chồng nhau xoá nhầm sự kiện mới → khoá + xoá theo `cid`. Keepalive giới hạn **64KB** cho cả trang → state lớn thì gửi thường, sự kiện tối đa 30.
20. Máy dùng chung: sự kiện của em A gửi dưới phiên em B → gắn mã vào sự kiện trong hàng chờ.
21. **Reset theo phiên bản luật** (ví dụ luật thạo mới) xoá mức thạo cũ một lần và cất ở `learnOld` — không phải lỗi mất dữ liệu; không "khôi phục" mức thạo đạt dưới luật sai.
22. Trang chị đếm theo **tên sự kiện** → thêm lớp mới phải sửa view (G7).

### Vận hành và kiểm thử
23. **e2e dùng lại server cũ** (`reuseExistingServer`) → test chạy trên bản build cũ. Luôn `kill` cổng 3100 trước khi chạy.
24. Hai người cùng `db:reset` khi e2e đang chạy → test hỏng ngẫu nhiên. Phối hợp trước khi reset.
25. Đăng nhập nhiều lần trong test chạm **giới hạn 10 lần/phút/IP** → test lớp mới dùng IP riêng (`x-forwarded-for`), không nới luật.
26. **Docker tắt khi máy ngủ** → Supabase local chết, server báo "Máy chủ lỗi". `open -a Docker; pnpm db:start`.
27. Agent bị ngắt khi máy ngủ / hết phiên → yêu cầu agent **ghi file dần**, không để cuối; tiếp tục bằng `SendMessage`.
28. File dữ liệu agent ghi (JSON lớn) làm `prettier --check` đỏ → thêm vào `.prettierignore` ngay khi tạo thư mục.
29. Hai agent cùng sửa một file → giao vùng rõ ràng (ai sửa file nào), chỉ dùng Edit, đọc lại file trước khi sửa.
30. Script Supabase cần **Node 22** (`~/.nvm/versions/node/v22.*`); `supabase db push` từ agent cần `--yes` **sau khi founder đồng ý**.

---

## 5. Checklist "xong" cho mỗi lớp

**Bài chẩn đoán (trước G5)**
- [ ] Mọi câu có câu gốc trích nguyên văn hoặc lý do "không có câu gốc"; có `ban_giay`/`tren_may`.
- [ ] Đáp án khớp kiểm tra mù 100% (sau khi lọc lệch cách ghi).
- [ ] Không câu nào đoán theo hình thức trúng > ngẫu nhiên; không hình nào lộ đáp án.
- [ ] Founder duyệt hết trên bảng; mọi comment đã xử lý.

**Web (trước G6)**
- [ ] Unit: mọi ý của mọi câu — đáp án đúng và mọi `chap_nhan` → đúng; mỗi đáp án sai → đúng mã, không bao giờ đúng.
- [ ] e2e: chị tạo mã → em đăng nhập → làm hết bài đúng → kết quả đúng hết; tải lại giữa bài làm tiếp được; mã lớp khác không vào được (cả hai chiều); không có `a[href]`; không lỗi trang.
- [ ] Bộ đếm, thông báo, thưởng không lộ đúng/sai (D-001).
- [ ] `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm e2e` (server mới, DB sạch) đều xanh.
- [ ] Ảnh laptop 1440×900 + mobile 390×844 mọi màn, không chữ đè, dưới 980px 1 cột.

**Sau deploy**
- [ ] `/api/health` đúng commit; đăng nhập thử production.
- [ ] Migration view đã thêm sự kiện lớp mới; `/chi` hiện số câu/phút/từng câu của em lớp mới.

---

## 6. Mẫu giao việc cho agent

**Nghiên cứu kiến thức**: "Dựng cấu trúc kiến thức Toán 8 HK1 … theo 3 bộ sách … 20–30 mảnh (mã, tên, yêu cầu cần đạt trích nguyên văn, nền lớp 7, tiên quyết, lỗi hay gặp cụ thể, dạng bài, đo trên máy được/một phần/không + cách đo) … nộp `toan8/research/KIEN-THUC-HK1.md` + `manh.json` … trích nguồn, không bịa."
**Gom đề**: "≥ 20 đề cuối HK1 Toán 8 Hà Nội 2024–2026 + đề giữa HK1 2026–2027 … trích nguyên văn từng câu, độ tin cậy, đếm dạng theo vị trí, cấu trúc dự đoán, dòng biểu điểm trừ điểm … `de.json` + `DE-HK1-HANOI.md`."
**Soạn câu**: "Đọc KỸ `toan8/bank/chandoan/BRIEF.md` … nhóm <tên> … chọn vị trí đáng đo, mỗi vị trí 3–4 câu khác nhau thật, mỗi câu từ câu thật … ghi `ban_giay`/`tren_may` … tự giải lại bằng script /tmp … **ghi file dần** … không sửa file khác, không commit."
**Giải mù**: "Bạn là người kiểm tra độc lập … KHÔNG đọc thư mục bank … tự giải, đoán theo hình thức trước khi giải, ghi vấn đề theo loại … `/tmp/blind8/*.ans.json`."
**Dựng web**: dùng prompt của lớp 6 (phạm vi core, khuôn mẫu, kiểm tra bắt buộc) — đổi `t6` → `t8`.

Quy tắc chung khi dùng agent: brief đủ để agent không cần hỏi lại; chia vùng file rõ ràng; agent không commit/deploy; mọi việc ghi lên production (tạo mã, migration, khôi phục dữ liệu) **chỉ người chạy, sau khi founder đồng ý**.

---

## 7. Riêng cho Toán 8 (cần xác minh ở G1)

- Phạm vi HK1 Kết nối tri thức (dự kiến, **phải kiểm lại**): Đa thức (đơn thức, đa thức nhiều biến, cộng trừ nhân chia) · Hằng đẳng thức đáng nhớ và phân tích đa thức thành nhân tử · Tứ giác (hình thang, hình bình hành, chữ nhật, thoi, vuông — dấu hiệu nhận biết) · Định lí Thalès, đường trung bình, tính chất đường phân giác · có thể có Dữ liệu và biểu đồ. Phân thức đại số thường ở HK2 — kiểm theo trường.
- Hà Nội lớp 8 **không có đề chung của Sở** (kiểm lại) → đếm trên nhiều trường như lớp 6.
- Việc kỹ thuật mới so với lớp 6/9:
  - **Chấm biểu thức nhiều biến** (x, y) cho thu gọn đa thức, khai triển hằng đẳng thức → mở rộng `expr.js` (thay số ngẫu nhiên nhiều biến), test kỹ dạng tương đương.
  - **Phân tích nhân tử**: chấm "đã là tích" + "tích bằng biểu thức gốc" (không nhận khai triển lại) — kiểu ý mới.
  - **Chứng minh tứ giác** là trọng tâm Câu hình → bài hình dẫn từng bước (D-017) với Hộp đồ nghề cố định cho lớp 8 (dấu hiệu nhận biết các tứ giác, Thalès, đường trung bình) — dùng engine `guide9.js`, nội dung viết mới; Hộp đồ nghề phải founder chốt số mục.

---

## 8. Lệnh hay dùng

```
pnpm i · pnpm db:start · pnpm db:reset · pnpm db:test · pnpm dev
pnpm lint && pnpm typecheck && pnpm test
lsof -ti tcp:3100 | xargs kill; pnpm db:reset; pnpm e2e
node toan9/review/server.mjs                       # bảng duyệt (lớp 9: /, lớp 6: /t6/)
node toan6/bank/chandoan/build.mjs                 # sinh bank6data.js từ JSON đã duyệt
supabase migration new <tên> · supabase db push --remote --dry-run · supabase db push --remote --yes
~/.nvm/versions/node/v22.*/bin/node --env-file=.env.production.vercel <script>   # script đọc/ghi production (cẩn thận)
```
