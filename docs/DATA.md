# Dữ liệu của web Toán 7 · từ điển và hiện trạng

Cập nhật 09/12/2026. Database: Supabase project `math-tutor` (Postgres 17, Seoul). Mọi thay đổi cấu trúc chỉ qua `supabase/migrations/` + CLI.

## 1. Nguyên tắc
- **Ghi thô trước, tính sau.** Mọi hành động của em là một dòng trong `events` (chỉ thêm, không sửa). Các bảng/trang khác đều tính lại được từ đây.
- **Không trùng, không mất khi mất mạng.** Mỗi sự kiện có `cid` riêng do máy em tạo; gửi lại bao nhiêu lần máy chủ cũng chỉ lưu 1 lần (`unique(student_id, cid)`). Hàng chờ nằm trên máy em, có mạng lại thì gửi tiếp; đóng tab thì gửi ngay bằng `keepalive`.
- **Hai đồng hồ.** `ts_client` = giờ máy em lúc xảy ra (lệch quá 7 ngày thì bỏ), `ts_server` = giờ máy chủ lúc nhận. Hiển thị theo giờ Việt Nam.
- **Dữ liệu trẻ em:** em chỉ có **mã** (ví dụ `KHOA`, `T7-01`) do chị tạo. Không lưu email, số điện thoại. Mật khẩu và link chỉ lưu dạng băm. Lưu ý: màn chào của legacy hỏi "Tên hoặc mã chị đặt cho em" và lưu chữ em gõ vào `state.name` và sự kiện `start`.

## 2. Bảng
| Bảng | Một dòng là | Cột chính | Ai ghi |
| --- | --- | --- | --- |
| `teachers` | một giáo viên (tài khoản Supabase Auth) | `id`, `email` | `scripts/create-teacher.mjs` |
| `classes` | một lớp | `teacher_id`, `name`, `grade` | script |
| `students` | một em | `code` (duy nhất), `active`, `token_hint`, `password_hash`*, `token_hash`* | trang chị / script |
| `sessions` | một lần đăng nhập | `started_at`, `last_seen_at`, `user_agent`, `app_version` = `password` hoặc `link` | `/api/login`, `/s/[token]` |
| `events` | **một hành động** (xem mục 3) | `kind`, `payload` (jsonb), `ts_client`, `ts_server`, `client_sid` (một lần mở trang), `session_id` | `/api/events` |
| `attempts` | một lần bấm "Kiểm tra" (chuẩn hoá từ event `log`) | `mode` (diag/prac/de), `part`, `item_key`, `prompt_snapshot`, `response_text`, `correct`, `first_try`, `error_codes[]`, `hint_level`, `active_ms`, `tab_switches`, `graded_by` | `/api/events` |
| `student_state` | trạng thái gộp hiện tại của em | `state` (jsonb: tiến độ bài kiểm tra, mức thạo, cờ, trò chơi, làm đề…), `rev` | `/api/state` (chống ghi lùi) |
| `student_state_history` | bản trạng thái cũ (≤ 1 bản / 10 phút) | `rev`, `state`, `saved_at` | trigger DB |
| `spin_grants` | một lần chị thưởng lượt quay | `n`, `reason`, `applied_at` | trang chị |
| `rate_buckets` | bộ đếm chống spam | | API |

\* không đọc được từ trình duyệt, kể cả của chị.

## 3. Danh mục sự kiện (`events.kind`)
| Nhóm | kind | Khi nào | Trường trong `payload` |
| --- | --- | --- | --- |
| Phiên | `open` | mở trang | `ua`, `w`,`h` (màn hình), `vw`,`vh` (cửa sổ), `lang`, `tz`, `hw`, `logs` |
| | `close` | đóng / rời trang | |
| | `vis` | ẩn / hiện tab | `s` = hidden/visible, `away` (ms ở ngoài) |
| | `blur` / `focus` | **chuyển sang ứng dụng khác** khi tab vẫn hiện (từ 09/12) | `away` (ms) ở `focus` |
| | `idle_start` / `idle_end` | ngồi im > 60 giây (không chuột, không phím) | `after` / `ms` |
| | `hb` | **tín hiệu đang học** 30 giây/lần khi tab hiện, cửa sổ đang dùng, không ngồi im (từ 09/12) | |
| | `restore`, `sync_merge`, `tab_merge` (từ 14/12); cũ: `restore_keep_local`, `sync_conflict`, `state_rejected` | đồng bộ nhiều máy / nhiều tab. Từ 14/12 hai bản luôn được **gộp** (`legacy-adapters/merge-state.js`), không bản nào ghi đè bản nào | `rev`, `from`, `merged`, `changed` |
| | `logout` | bấm Đăng xuất | |
| Màn hình | `screen` | mỗi màn câu hỏi hiện ra | `title` (vd "Phần 2 · Tìm x · 17/49"), `diag`, `prac` |
| | `view` | mở màn khác (kết quả, đội hình, gửi kết quả, chọn đề…) | `s`, `de` |
| | `click` | mọi cú bấm nút / lựa chọn | `el` (id), `d` (data-*: lựa chọn nào, thao tác nào), `txt`, `on` |
| Trả lời | `log` | **mỗi lần bấm Kiểm tra** | `m` (diag/prac/de/dang), `d` (phần), `id` (câu/bước), `q` (đề), `a` (em trả lời), `ok`, `f` (lần đầu), `e` (mã lỗi), `ms` (của legacy: tính cả lúc ngồi im, **cộng dồn** qua các bước của cùng một câu và các lần thử lại), `act` (từ 14/12: thời gian làm thật, bỏ lúc ẩn tab, mỗi khoảng không thao tác tính tối đa 20 giây; `attempts.active_ms` lấy `act` khi có), `tab` (số lần rời tab trong câu), `lv` (mức gợi ý, bài dẫn), `st` (bước bài dẫn), `n`,`dp` (mảnh, bậc câu hình) |
| | `check` | **cùng lúc với log** (từ 09/12) | `first_ms` (từ lúc thấy câu tới lúc bắt đầu gõ), `edits`, `dels` (số lần gõ/xoá), `pastes`, `checks` (lần thử thứ mấy), `since_ms`, `inputs` (giá trị mọi ô đã điền: bảng thống kê, số đo góc, tên góc…) |
| | `paste` | dán vào ô trả lời | `len` (không lưu nội dung) |
| Học | `start`, `intro_done` | bắt đầu, xem xong giới thiệu | `name` |
| | `diag_start`, `diag_done`, `pause`, `resume`, `leave_nudge`, `leave_nudge_stay` | bài kiểm tra | `u`, `active`, `ms`, `k` |
| | `prac_start`, `mastered`, `hw_done`, `guide_start`, `homework` | tự luyện, thạo, bài về nhà, bài dẫn | `set`, `id`, `pid`, `sets` |
| | `de_start`, `de_done`, `de_redo` | làm đề | `de`, `pos`, `n` |
| | `dang_start`, `dang_item` | luyện theo dạng (13/12) | `dang` (TINH, TIMX, TIMX_VO, BD_QUAT, BD_DOAN, THUCTE, HINH, NC), `id`, `ok`, `first`, `paper`, `self` |
| | `learn`, `learn_card`, `learn_reset`… | tự luyện thích ứng (10/12) | mức nắm từng mảnh trước/sau |
| Trò chơi | `award` | nhận lượt quay | `n`, `why` |
| | `spin`, `pick`, `skip`, `place`, `wish`, `gift` | quay thẻ, chọn cầu thủ, xếp đội, mong muốn quà | `cards`, `name`, `slot`, `text` |
| | `copy` | copy kết quả gửi chị | `kind` |
| Chị | `admin_create`, `admin_lock`, `admin_unlock`, `admin_rotate`, `admin_password`, `admin_spins`, `admin_restore` | thao tác của giáo viên | `by`, `n`, `reason`… |

## 3b. Những điều cần biết khi đọc dữ liệu (sửa 14/12, báo cáo T-025)
- `events.app_version`: trước 14/12 luôn là `toan7-p1-2026-12-07`, không dùng được. Từ 14/12 là `toan7-<giờ build UTC>-<commit>`, mỗi lần deploy một mã.
- Dòng log `a = "kết thúc"` của tìm x lặp lại mã lỗi của các bước: **không đếm** khi thống kê mã lỗi.
- `v_activity.phut` từ 14/12 = số `hb` × 30 giây (trước đây cộng `ms` cộng dồn nên ra 232–239 phút/ngày). Ngày không có `hb` thì lấy tổng `act`, không có cả hai thì để trống. Cột mới `phut_lam_cau` = tổng `act`.
- Luật thạo của tự luyện thích ứng (từ 14/12): mức nắm ≥ 95% + ≥ 3 câu đúng ngay **liền nhau tính từ lần sai gần nhất** (có câu dễ nhầm) + một ngày khác đúng ngay thêm 1 câu. Câu lặp (mảnh đã hết câu mới) đúng thì tăng nhẹ, không còn bị đặt cứng 0,7.
- `graded_by = client` cho 100% câu: máy chủ chưa chấm lại (việc của P1).

## 4. Số liệu tính sẵn (trang `/chi/theo-doi`)
- **Thời gian học tích cực** của một lần mở web = số `hb` × 30 giây. Dữ liệu trước 09/12 (chưa có `hb`): (lúc cuối − lúc đầu) − phần hợp của [rời tab, ngồi im, ở ứng dụng khác].
- Theo ngày / giờ trong ngày (giờ VN), theo phần (% đúng, % đúng ngay lần đầu, giây trung bình, mã lỗi), từng lần mở web (+ diễn biến từng giây), đăng nhập, trò chơi, số liệu gõ (bắt đầu gõ sau bao lâu, sửa bao nhiêu, dán).
- Code: `apps/web/lib/tracking.ts` (có test).

## 5. Xem / lấy dữ liệu ở đâu
| Cách | Dùng khi |
| --- | --- |
| `/chi` | xem nhanh hôm nay, từng câu, theo ngày, cờ |
| `/chi/theo-doi` | theo dõi chi tiết một em |
| Nút "Tải CSV toàn bộ sự kiện" (trang theo dõi) | mở bằng Excel / Google Sheets, phân tích tuỳ ý |
| `psql` qua pooler (xem `docs/DEPLOY.md`) | truy vấn SQL trực tiếp |

## 6. Hiện trạng (production, 09/12/2026)
| | Số lượng |
| --- | --- |
| Học sinh | 2 (KHOA, TEST) · 1 giáo viên |
| Sự kiện | 872 (KHOA 848, từ 07/12 đến 09/12, 10 lần mở web) |
| Câu trả lời chuẩn hoá (`attempts`) | 160 (bài kiểm tra 96, tự luyện 64) |
| Dung lượng DB | 13 MB (bảng events 576 KB) |

## 7. Còn thiếu / việc nên làm
1. ~~Sao lưu tự động~~: **đã có** (09/12): sao lưu mỗi đêm 23:30 về máy Nam, giữ 30 bản, đã thử khôi phục. Xem `docs/BACKUP.md`.
2. **Xoá dữ liệu một em** khi phụ huynh yêu cầu: **đã có** `scripts/delete-student.mjs <MÃ>` (mặc định chỉ xem trước; `--yes` mới xoá, xoá dây chuyền, ghi biên bản `~/Backups/math-tutor/deletions.log`; pgTAP kiểm không sót dòng). **Tự xoá dữ liệu quá 24 tháng: chưa bật**, chờ quyết định (xoá vĩnh viễn trên production).
3. **Máy chủ chưa chấm lại** (đúng/sai do trình duyệt em quyết, `graded_by='client'`). Cần engine TypeScript (mốc M1).
4. ~~Tên em gõ ở màn chào~~: **đã sửa** (09/12): ô tên điền sẵn mã và khoá; tên đã lưu khác mã tự đổi về mã.
5. Phân tích theo câu của cả lớp (câu nào nhiều em sai) khi có thêm học sinh.
