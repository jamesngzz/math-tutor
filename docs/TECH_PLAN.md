# TECH PLAN · Ôn luyện Toán 7 → bản production (P1)

Phiên bản 1 · 07/12/2026 · Người viết: Claude (chat Brain) · Người duyệt: founder (chị gia sư)

Đọc `docs/CONTEXT.md` trước để hiểu vì sao sản phẩm như hiện tại. Dữ liệu đối chiếu (golden) sinh bằng `legacy/toan7/tests/make-golden.mjs`; bản đang chạy có `window.__legacy` để harness đọc logic.

Tài liệu này là đặc tả để Claude Code dựng bản production từ web hiện tại (`legacy/toan7/index.html`, 1 file HTML) mà **không làm thay đổi trải nghiệm đã được founder duyệt**. Đọc cùng `CLAUDE.md` (luật làm việc) và `docs/PROMPTS.md` (câu lệnh theo từng mốc).

---

## 0. Tóm tắt một trang

| Mục | Quyết định |
| --- | --- |
| Mục tiêu | Tách web 1 file thành frontend + backend + database chuẩn; ghi đủ mọi hành động; chấm điểm và phần thưởng do máy chủ quyết định; giáo viên xem theo thời gian thực; vận hành an toàn với dữ liệu trẻ em |
| Stack | Monorepo pnpm + Turborepo · Next.js 15 (App Router, TypeScript strict) trên Vercel · Supabase (Postgres, Auth cho giáo viên, Realtime) · Zod · Vitest · Playwright · pgTAP · Sentry · GitHub Actions |
| Kiến trúc | `packages/engine` (logic thuần, chạy cả trình duyệt lẫn máy chủ) · `packages/content` (câu hỏi, cầu thủ, quà) · `apps/web` (giao diện học sinh + trang chị + API route) · `supabase/` (migrations, seed, test) |
| Nguyên tắc vàng | (1) Giữ nguyên nội dung câu hỏi, cách chấm, giao diện đã duyệt: **parity trước, cải tiến sau**. (2) Máy chủ là nguồn sự thật cho đúng/sai, lượt quay, quay thẻ, quà. (3) Học sinh không bao giờ chạm trực tiếp vào database; mọi thứ đi qua API có kiểm tra. (4) Không lưu tên thật, chỉ mã. |
| Thời điểm | Bắt đầu **sau thi học kỳ I**. Trước thi chạy bản P0.5 (`legacy/` + Supabase schema v2) để không ảnh hưởng học sinh |
| Khối lượng | 8 mốc (M0–M7), khoảng 15–20 phiên làm việc Claude Code |
| Repo và database | **(D-023, thay D-021)** Repo riêng của Toán, project Supabase riêng, biến môi trường riêng; không dính gì tới web Anh 6. Database chỉ thao tác bằng Supabase CLI (`migration new` → `db reset` → `test db` → `db push`) |

---

## 1. Hiện trạng (cái đang có trong `legacy/toan7/`)

### 1.1 Web học sinh `legacy/toan7/index.html` (≈ 175 KB, gộp từ `legacy/toan7/src/*` bằng `build.py`)
| File nguồn | Nội dung | Ghi chú khi port |
| --- | --- | --- |
| `src.html` | Khung HTML/CSS, class `F` (phân số chính xác), `parse`, `Keypad` (ô gõ + nút phân số/căn/mũ 2), 15 generator kiến thức `KC`, bộ giải tìm x từng bước (`genEQ`, `ACTS`, `judgeAct`, `applyAct`, `judgeVals`), các hàm hỏi (`askNum`, `askOrder`, `askSolve`, `askOther`), kế hoạch chẩn đoán `diagPlan`, `summary`, kết quả, tự luyện, trang chính, "Gửi kết quả cho chị", "Chị xem", tạm dừng, đồng hồ, nhắc nhở | Generator dùng `Math.random` → **phải đổi sang PRNG có seed** để máy chủ chấm lại được |
| `tk_v1.js` | Thống kê, biểu đồ quạt (`genTK`, Q1–Q4) | |
| `hinh_v1.js` | Hàm vẽ hình `fig`, các câu hình đã duyệt `HSL` (GA-*, GB-*, P1–P3), ngữ cảnh đề theo từng câu (GA_A, GB_A, GB_B) | Nội dung đã được founder rà, không sửa chữ |
| `geo.js` | Bản đồ 14 mảnh kiến thức hình (G1–G14) × 4 bậc độ sâu, 52 câu (`GEO`), `pairFig`, `HINH_DIAG` (22 câu trong bài kiểm tra), `geoStats`, `pickGeo` | |
| `guide.js` | Bài hình dẫn từng bước: mô hình hình (đường thẳng = dãy điểm thẳng hàng), chuẩn hoá tên góc/tam giác, `judgeStep` (tools, tool1, filter, angles, tri, facts, num, order), thang trợ giúp 0–3, 2 bài D3, D2 | 23 ca chấm có sẵn trong `legacy/toan7/tests/golden-legacy.json` |
| `game.js` | "Đội hình trong mơ": 150 cầu thủ (`P_RAW`), hạng, chỉ số phụ sinh theo tên, avatar SVG minh hoạ, lượt quay, sơ đồ 4-3-3, kéo thả, quà + ô mong muốn, chuỗi ngày, giới thiệu 4 trang | Thưởng và quay thẻ đang chạy ở máy em → chuyển lên máy chủ |
| `sync.js` | Hàng chờ sự kiện (`ev`), gửi Supabase RPC `log_events`/`save_state`/`load_state`, mã `cid`/`sid`, keepalive | Thay bằng API của Next.js |
| `chi.html` | Trang chị xem (đăng nhập Supabase Auth, học sinh, dòng sự kiện, từng câu, theo ngày, tạo học sinh, link, CSV) | Port thành `/chi` |

### 1.2 Trạng thái trên máy em (`localStorage['toan7-hk1-v2']`)
```ts
type LegacyState = {
  v: 2; name: string; created: number; token?: string;
  logs: LegacyLog[];                 // mọi lần bấm Kiểm tra
  mast: Record<string, { s: number; mastered: boolean; at?: number; miss?: number }>;
  diag: { u: number; att: 0|1; plan: Unit[]|null; done: boolean; at?: number; active?: number };
  flags: { t: number; d: string; id?: string; why: string }[];
  hw?: { key: string; sets: ('KC'|'EQ'|'TK'|'HINH'|'GUIDE')[]; given: number; done: Record<string, number> };
  gdone?: { pid: string; mode: 'diag'|'prac'; lv: number[]; fx: boolean[]; t: number }[];
  guide?: { pid; mode; i; lv; fx; at } | null;          // bài dẫn đang làm dở
  game?: { spins; got; used; coll: string[]; xi: Record<SlotId,string>; pending: string[]|null;
           gift: {name; t}|null; wish: string; introSeen; diagCnt; streak; daily:{d;n}; days: string[]; dayBonus; hist };
  outbox?: LegacyEvent[];
};
type LegacyLog = { t; tab; m: 'diag'|'prac'; d: string; id: string; q: string; a: string; ok: boolean; f: boolean;
                   e: string[]; ms: number; n?: string[]; dp?: number; st?: string; lv?: number; self?: string };
```
Mã lỗi (`ERR`): K, HALF, T0, H1, H2, ORD, C, SIGN, DIV, PM, SQRT, X, P, A, L, V, S, H (bấm gợi ý), `?` (em không hiểu).

### 1.3 Backend P0.5 (`legacy/toan7/supabase/schema.sql`, bản 2)
Bảng `students(code, token, class, active)`, `events(student_code, cid, sid, ts, kind, payload)`, `snapshots`, `teachers`; hàm `log_events`, `save_state`, `load_state` (security definer, kiểm tra token), `is_teacher`, `create_student`; view `v_answers`, `v_activity`. Đã kiểm thử trên Postgres 16. **P1 phải nhập được toàn bộ dữ liệu này** (§8).

### 1.3b ~~Database dùng chung với Anh 6~~ (bỏ theo D-023)
Web Anh 6 (T-024) chạy ở project Supabase khác. P1 Toán không đọc, không khớp bảng của Anh 6.

### 1.4 Luật sản phẩm bắt buộc giữ (đã chốt trong project)
- **A10 / D-013:** mỗi câu đo một thành phần; đo bằng việc làm; giao diện không gợi ý cấu trúc đáp án; bài nhiều bước chia thành "chọn thao tác + tự viết kết quả"; mỗi lỗi quy về một nguyên nhân.
- **D-001:** trong bài kiểm tra **không** thưởng theo số câu đúng, không xếp hạng; chỉ thưởng theo số câu đã làm nghiêm túc (≥ 4 giây).
- **D-014:** sai lần đầu chỉ bảo "xem lại", không cho đáp án.
- **D-017:** bài hình dẫn tuyến tính; hướng chứng minh chọn từ Hộp đồ nghề cố định 14 mục; tên góc/tam giác/cặp bằng nhau thì em gõ.
- **D-018 (sửa 07/12):** Đội hình trong mơ, **mục tiêu chỉ số đội ≥ 90**; tỉ lệ thẻ Đồng 50 / Bạc 32 / Vàng 16 / Huyền thoại 2 (%); tự luyện tối đa 6 lượt/ngày; bảng thưởng ở §6.4.
- Xưng hô trên giao diện: **"chị"** (giáo viên) và **"em"** (học sinh). Không ảnh thật, logo hay tên câu lạc bộ; avatar là tranh minh hoạ.
- Ưu tiên laptop; màn hình < 980px tự xếp 1 cột.

---

## 2. Kiến trúc đích

```
                    ┌──────────────────────── Vercel ─────────────────────────┐
 Trình duyệt em ──▶ │ apps/web (Next.js)                                       │
  (laptop)          │  • /                 trang học sinh (client components)  │
  IndexedDB queue   │  • /s/[token]        đổi link riêng → cookie phiên        │
                    │  • /api/*            Route Handlers (Node runtime)        │
 Trình duyệt chị ─▶ │  • /chi/*            trang giáo viên (Supabase Auth)      │
                    │        │ dùng packages/engine để CHẤM LẠI + tính thưởng    │
                    └────────┼─────────────────────────────────────────────────┘
                             │ service-role (chỉ ở máy chủ)      ▲ Realtime (chị)
                    ┌────────▼───────────── Supabase ───────────┴─────────────┐
                    │ Postgres: students, sessions, events, attempts, mastery,│
                    │ diag_runs, guide_runs, homework, spin_ledger, spins,    │
                    │ collection, lineup, gift_*, flags · RLS cho giáo viên   │
                    │ Auth: chỉ giáo viên · Backup hằng ngày (gói Pro)        │
                    └─────────────────────────────────────────────────────────┘
```

**Vì sao như vậy**
- Học sinh không có tài khoản Supabase: đăng nhập bằng link riêng, đổi thành cookie phiên ký bằng khoá máy chủ. Mọi ghi/đọc của em đi qua API, API dùng service-role và tự kiểm tra quyền. Không phải viết RLS phức tạp cho học sinh, và không có khoá nào của database nằm trong trình duyệt em.
- Giáo viên dùng Supabase Auth + RLS theo `teacher_id`, nhờ vậy dùng được Realtime để xem trực tiếp.
- `packages/engine` thuần TypeScript, không phụ thuộc DOM: trình duyệt dùng để phản hồi ngay, máy chủ dùng để chấm lại. Một nguồn logic duy nhất.

### 2.1 Cấu trúc repo (repo riêng của Toán, D-023)
```
/
├─ CLAUDE.md
├─ docs/ TECH_PLAN.md · PROMPTS.md · ADR/ (ghi quyết định kỹ thuật)
├─ legacy/                   # bản P0.5, chỉ đọc, dùng để đối chiếu parity
├─ apps/web/
│  ├─ app/(student)/page.tsx, s/[token]/route.ts, ...
│  ├─ app/chi/...            # trang giáo viên
│  ├─ app/api/...            # Route Handlers
│  ├─ components/            # Keypad, StepSolver, ThmRows, Mcq, Multi, StatsTable, Guide*, Figure*, PlayerCard, Avatar, Pitch, SpinOverlay, Scoreboard, Toast, Modal
│  ├─ lib/ (session.ts, api-client.ts, queue.ts, supabase-server.ts, supabase-browser.ts, rate-limit.ts)
│  └─ styles/ tokens.css     # chép màu, font, khoảng cách từ legacy
├─ packages/engine/          # F, parse, rng, kc/, eq/, stats/, geo/, guide/, game/, diag/, summary/
├─ packages/content/         # items/*.ts, players.ts, gifts.ts, guides/*.ts, version.ts
├─ packages/schemas/         # Zod: payload API, event catalog, kiểu dùng chung
├─ supabase/ migrations/*.sql · seed.sql · tests/*.sql (pgTAP) · config.toml
├─ scripts/ migrate-p05.ts · import-legacy-json.ts · gen-tokens.ts
└─ .github/workflows/ ci.yml · deploy.yml · backup.yml
```

### 2.2 Môi trường
| Môi trường | Supabase | Vercel | Dữ liệu |
| --- | --- | --- | --- |
| local | `supabase start` (Docker) | `pnpm dev` | seed giả |
| staging | project riêng | Preview deployments | học sinh TEST |
| production | project riêng, **gói Pro** (backup hằng ngày, không tự tạm dừng) | Production | thật |

Biến môi trường (Vercel, không commit): `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` (chỉ cho trang chị), `SUPABASE_SERVICE_ROLE_KEY` (chỉ máy chủ), `SESSION_SECRET` (≥ 32 byte), `TOKEN_PEPPER`, `SENTRY_DSN`, `APP_BASE_URL`.

---

## 3. `packages/engine`: port logic, giữ nguyên hành vi

| Module | Từ legacy | Yêu cầu |
| --- | --- | --- |
| `fraction.ts` | class `F`, `gcd`, `parse` (dấu phẩy thập phân, phân số, căn vô tỉ → sentinel) | Bất biến, không float |
| `rng.ts` | (mới) | PRNG có seed (ví dụ mulberry32); mọi generator nhận `rng` thay vì `Math.random` |
| `kc/*.ts` | 15 generator `KC` + `ORDER_ITEMS` | `generate(kcId, attempt, seed) → Item`; chấm `gradeNumeric(item, values)` trả `{correct, errorCodes, note}` |
| `eq/*.ts` | `genEQ(E1..E6)`, `ACTS`, `judgeAct`, `applyAct`, `judgeVals`, `showL/showV` | Bước nào cũng chấm lại được từ `(seed, lịch sử thao tác)` |
| `stats/*.ts` | `genTK` | |
| `geo/*.ts` | `GEO`, `HSL`, `TAG`, `geoStats`, `geoVerdict`, `pickGeo` | `pickGeo` nhận rng |
| `guide/*.ts` | `angKey`, `factKey`, `rayKey`, `judgeStep`, `GUIDES` | Khớp các ca trong golden |
| `diag/*.ts` | `diagPlan`, luật hỏi thêm 1 câu cho KC, `summary`, kết luận | |
| `practice/*.ts` | chọn câu luyện, `weakKCs`, thạo = đúng ngay 3 câu liên tiếp, cờ khi sai 2 câu liên tiếp | |
| `game/*.ts` | `PLAYERS`, `tierOf`, `stats`, `teamRating` (trung bình + tối đa +2 cho nhóm 3 cùng quốc gia), `drawCards(rng)`, `SLOTS`, `GROUP`, luật xếp vị trí, **`rewards.ts`** (§6.4) | Chạy được cả hai phía; máy chủ là nơi quyết định |
| `version.ts` | (mới) | `ENGINE_VERSION`, `CONTENT_VERSION` ghi vào mỗi attempt |

**Item reference** (để máy chủ dựng lại đúng câu đã hỏi):
```ts
type ItemRef =
  | { kind: 'kc'; kc: KcId; attempt: 0|1; seed: number }
  | { kind: 'eq'; form: 'E1'|'E2'|'E3'|'E4'|'E5'|'E6'; seed: number; step: number; history: Action[] }
  | { kind: 'tk'; q: 'Q1'|'Q2'|'Q3'|'Q4'; seed: number }
  | { kind: 'geo'; id: string }                       // câu soạn sẵn, không random
  | { kind: 'guide'; id: 'D3'|'D2'|...; step: number };
```

---

## 4. Database (Supabase Postgres)

Migration viết tay bằng SQL trong `supabase/migrations/`, có pgTAP test.

### 4.0 Project riêng, chỉ dùng CLI (D-023)
- Project Supabase của Toán là riêng; schema §4.1 tạo thẳng trong `public`, không có cột `app`, không khớp bảng của Anh 6.
- Quy trình duy nhất: `supabase migration new <tên>` → viết SQL → `supabase db reset` (local, Docker) → `supabase test db` (pgTAP) → `supabase db push` lên production (đã `supabase link --project-ref <ref>`). Không dùng SQL Editor, không sửa tay trên dashboard.
- Cấu hình Auth, Realtime publication, API cũng khai trong `supabase/config.toml` hoặc migration và đẩy bằng CLI (`supabase config push`) khi được.
- Sinh kiểu TypeScript bằng `supabase gen types typescript --local` (và `--linked` để kiểm tra lệch). Múi giờ hiển thị Asia/Ho_Chi_Minh; lưu `timestamptz`.

### 4.1 Bảng
```sql
-- Người dùng
teachers(id uuid pk references auth.users, email citext unique, name text, created_at)
classes(id uuid pk, teacher_id uuid fk, name text, subject text, grade int, exam_date date, created_at)
students(id uuid pk, class_id uuid fk, teacher_id uuid fk, code text, display_name text null,
         token_hash text unique, token_hint text, token_rotated_at timestamptz,
         active bool default true, created_at, unique(teacher_id, code))
sessions(id uuid pk, student_id fk, started_at, last_seen_at, user_agent text, viewport text, app_version text)

-- Dữ liệu thô (mọi hành động, chỉ thêm, không sửa)
events(id bigint identity, student_id fk, session_id fk null, cid text not null,
       kind text not null, ts_client timestamptz, ts_server timestamptz default now(),
       app_version text, payload jsonb not null, unique(student_id, cid))
  -- index (student_id, ts_server desc), (kind, ts_server desc); cân nhắc partition theo tháng khi > 5 triệu dòng

-- Dữ liệu đã chuẩn hoá (máy chủ ghi sau khi chấm lại)
attempts(id bigint identity, student_id, session_id, cid text, mode text check (mode in ('diag','prac')),
         part text, item_ref jsonb, item_key text, step_index int,
         engine_version text, content_version text, prompt_snapshot text,
         response jsonb, response_text text, correct bool, first_try bool,
         error_codes text[], hint_level smallint, self_fix bool, self_code text,
         active_ms int, tab_switches int, client_correct bool, created_at,
         unique(student_id, cid))
diag_runs(id uuid pk, student_id, plan jsonb, position int, attempt_in_unit smallint,
          active_ms int, status text check (status in ('active','done','abandoned')), started_at, finished_at)
mastery(student_id, skill_id text, streak int, mastered_at timestamptz, misses int, updated_at, primary key(student_id, skill_id))
guide_runs(id uuid pk, student_id, guide_id text, mode text, levels smallint[], fixes bool[], started_at, finished_at)
homework(id uuid pk, student_id, sets text[], assigned_by uuid, assigned_at, due_at, done jsonb default '{}')
flags(id bigint identity, student_id, kind text, item_key text, reason text, created_at, resolved_at, resolved_by)

-- Trò chơi (máy chủ là nguồn sự thật)
players(id text pk, name, nat char(3), pos text, ovr smallint, tier char(1), active bool)   -- seed từ content
spin_ledger(id bigint identity, student_id, delta int, reason text, reason_key text,
            source jsonb, created_at, unique(student_id, reason_key))      -- số dư = sum(delta)
spins(id uuid pk, student_id, cards text[3], picked text null,
      status text check (status in ('pending','picked','skipped')), rng_seed bigint, created_at, resolved_at)
collection(student_id, player_id, acquired_at, primary key(student_id, player_id))
lineup(student_id, slot text, player_id text, updated_at, primary key(student_id, slot))
gift_catalog(id uuid pk, teacher_id, name text, active bool, sort int)
gift_wishes(student_id pk, text varchar(80), updated_at)
gift_claims(id uuid pk, student_id, gift_id uuid null, wish_text text null, team_rating smallint,
            status text check (status in ('requested','approved','delivered','rejected')), created_at, decided_at)
daily_activity(student_id, day date, attempts int, correct int, active_ms bigint, spins_awarded int, primary key(student_id, day))
```

### 4.2 Bảo mật database
- RLS **bật trên mọi bảng**. Không có policy nào cho `anon`. Học sinh không có vai trò database.
- Giáo viên: `select` (và một số `insert/update` có giới hạn) khi `teacher_id = auth.uid()` (qua `students.teacher_id`). Viết hàm `is_teacher_of(student_id)` security definer, stable.
- Thao tác nhạy cảm (tạo học sinh, xoay token, cộng lượt, duyệt quà) đi qua API của máy chủ, có kiểm tra giáo viên và ghi `events` loại `admin_*`.
- Token học sinh: lưu `sha256(token + TOKEN_PEPPER)`; chỉ hiện token đầy đủ một lần lúc tạo hoặc xoay; `token_hint` = 4 ký tự cuối.
- pgTAP: học sinh lạ / giáo viên lạ không đọc được gì; giáo viên chỉ thấy học sinh của mình; ràng buộc unique chặn trùng `cid` và `reason_key`.

### 4.3 View cho trang chị
`v_answers` (giống legacy, đọc từ `attempts`), `v_activity` (từ `daily_activity`), `v_student_overview` (tiến độ bài kiểm tra, mảnh hổng, số dư lượt quay, chỉ số đội, lần cuối hoạt động). Mọi view `security_invoker = true`.

---

## 5. API (Next.js Route Handlers, Node runtime)

Mọi payload kiểm tra bằng Zod (`packages/schemas`). Trả lỗi dạng `{ error: { code, message } }`. Header `x-app-version`. Ghi log có cấu trúc (không chứa token).

### 5.1 Học sinh (cookie `sid` httpOnly, Secure, SameSite=Lax, ký HS256, hạn 30 ngày, gia hạn khi dùng)
| Route | Việc |
| --- | --- |
| `GET /s/[token]` | Tìm `token_hash`; tạo `sessions`; đặt cookie; chuyển về `/`. Token sai thì hiện trang báo nhờ chị gửi lại link |
| `GET /?t=...` (middleware) | Link cũ của P0.5 → chuyển sang `/s/[token]` |
| `GET /api/me` | Hồ sơ + trạng thái gộp: diag_run, mastery, guide dở dang, homework, game (số dư, pending spin, collection, lineup, wish, claim), chuỗi ngày |
| `POST /api/events` | Mảng ≤ 200 sự kiện thô (§7). Idempotent theo `cid`. Trả `{accepted, duplicates}` |
| `POST /api/attempts` | Mảng ≤ 50 attempt. Máy chủ: dựng lại item từ `item_ref` → chấm lại bằng engine → ghi `attempts` (lưu cả `client_correct`; lệch thì ghi event `grade_mismatch`) → cập nhật mastery / diag_run / guide_run / homework / flags → tính thưởng (§6.4) vào `spin_ledger` với `reason_key` idempotent → trả kết quả chính thức + thưởng mới |
| `POST /api/diag/start` · `POST /api/diag/pause` · `POST /api/diag/resume` | Tạo / cập nhật `diag_runs`; thời gian tạm dừng không tính vào `active_ms` |
| `POST /api/game/spin` | Cần số dư ≥ 1 và không có spin `pending`. Máy chủ rút 3 thẻ bằng RNG máy chủ, ghi `spins` + ledger −1 |
| `POST /api/game/pick` · `POST /api/game/skip` | Giải quyết spin pending; pick thêm vào `collection` và tự xếp vào vị trí trống đúng tuyến |
| `PUT /api/game/lineup` | Kiểm tra cầu thủ thuộc collection, đúng tuyến (GK/DEF/MID/ATT), không trùng |
| `PUT /api/game/wish` | ≤ 80 ký tự, lọc ký tự điều khiển |
| `POST /api/game/claim` | Kiểm tra đủ 11 người và `teamRating ≥ 90` ở máy chủ; tạo `gift_claims` trạng thái `requested`; báo cho chị |
| `GET /api/health` | Kiểm tra DB và phiên bản |

### 5.2 Giáo viên (Supabase Auth; trang `/chi`)
Đọc bằng supabase-js + RLS (Realtime trên `attempts`, `events`). Ghi qua API: `POST /api/chi/students` (tạo, trả link một lần), `POST /api/chi/students/:id/rotate`, `PATCH /api/chi/students/:id` (bật/tắt), `POST /api/chi/homework`, `POST /api/chi/spins` (thưởng, có lý do), `PATCH /api/chi/claims/:id`, `GET /api/chi/export.csv?student=`, `POST /api/chi/import-legacy` (§8).

### 5.3 Giới hạn và chống lạm dụng
- Rate limit theo học sinh: events 30 lần/phút, attempts 60 lần/phút, spin 20 lần/phút; theo IP cho `/s/[token]`: 20 lần/phút. Dùng bảng Postgres `rate_buckets` hoặc Upstash nếu founder đồng ý.
- Body ≤ 256 KB. Từ chối `ts_client` lệch quá 7 ngày; luôn lưu thêm `ts_server`.
- Câu làm dưới 4 giây không được tính vào thưởng bài kiểm tra (D-001), làm ở máy chủ dựa trên `active_ms`.

---

## 6. Frontend `apps/web`

### 6.1 Giữ parity
- Chép token thiết kế từ CSS legacy (màu cỏ, vàng, bảng điện tử, font Be Vietnam Pro) vào `tokens.css`. Dùng CSS Modules; không dùng Tailwind trừ khi founder yêu cầu.
- Màn hình phải giống legacy: chào, giới thiệu 4 trang, trang chính (băng chào, nhiệm vụ, tự luyện, sân thu nhỏ, bảng tin), làm bài (câu hỏi + bảng điện tử), tạm dừng, nhắc khi rời bài, thưởng, quay thẻ, đội hình (kéo thả + bấm chọn), quà + ô mong muốn, kết quả, gửi kết quả, chị xem.
- Playwright chụp màn hình so sánh legacy và bản mới ở 1366×820 cho từng màn (§9.3).

### 6.2 Dữ liệu phía trình duyệt
- **Hàng chờ IndexedDB** (`idb-keyval`): attempts và events. Gửi 2 giây sau thao tác, định kỳ 15 giây, `navigator.sendBeacon('/api/events')` khi `pagehide` (cookie đi kèm). Thử lại kiểu backoff.
- **Mất mạng:** vẫn chấm tạm bằng engine để em làm tiếp; thưởng hiện "sẽ cộng khi có mạng". Có mạng lại thì máy chủ chấm chính thức; nếu khác, giao diện cập nhật theo máy chủ.
- **Trạng thái:** TanStack Query cho `/api/me`; cập nhật lạc quan cho đội hình.
- **Nhập dữ liệu P0:** lần đầu mở bản mới, nếu `localStorage['toan7-hk1-v2']` còn, trình duyệt gửi nó lên `POST /api/import-local` (chỉ khi có cookie học sinh). Máy chủ gộp theo `t` + `id`, không ghi đè dữ liệu mới hơn, rồi đánh dấu đã nhập để không gửi lại.

### 6.3 Trợ năng và hiệu năng
Bàn phím dùng được ở mọi màn (Enter = Kiểm tra, mũi tên tử/mẫu); focus nhìn thấy; `aria-live` cho phản hồi; `prefers-reduced-motion`. LCP < 2 giây trên laptop; JS ban đầu < 250 KB gzip (tách nội dung hình, game theo route).

### 6.4 Luật thưởng (`packages/engine/game/rewards.ts`, máy chủ quyết định)
| Sự kiện | Lượt | `reason_key` (idempotent) |
| --- | --- | --- |
| Mỗi 6 câu bài kiểm tra có `active_ms ≥ 4000` | +1 | `diag6:{run}:{k}` |
| Làm xong bài kiểm tra | +1 | `diagdone:{run}` |
| 5 câu tự luyện đúng ngay liên tiếp (mỗi câu ≥ 4 giây) | +1 | `streak5:{student}:{attemptId}` |
| Thạo một phần (mảnh KC: +1) | +2 | `master:{skill}` |
| Xong bài dẫn hình; thêm +1 nếu tổng mức gợi ý ≤ 2 | +1 / +1 | `guide:{run}` / `guidelow:{run}` |
| Mỗi phần bài về nhà | +2 | `hw:{homework}:{set}` |
| Chuỗi 3 ngày liên tiếp có làm bài | +1 | `days:{student}:{date}` |
| Chị thưởng | +n | `admin:{uuid}` |
- Giới hạn tự luyện **6 lượt/ngày** (theo ngày Asia/Ho_Chi_Minh), không tính bài về nhà, chuỗi ngày, chị thưởng.
- **Kiểm thử bất biến:** đổi đúng/sai trong bài kiểm tra không làm đổi số lượt nhận (D-001).
- **Mục tiêu quà: chỉ số đội ≥ 90.** Giả lập với tỉ lệ hiện tại: người chọn tối ưu cần trung vị khoảng 53 lượt (10% nhanh nhất: 45, 10% chậm nhất: 60). Giữ test giả lập này để phát hiện khi ai đó lỡ đổi tỉ lệ.

---

## 7. Danh mục sự kiện (event catalog)

Mỗi sự kiện: `{ cid: uuid, kind, ts: epoch_ms, session_id, app_version, ...payload }`. Định nghĩa Zod trong `packages/schemas/events.ts`; sự kiện lạ vẫn lưu (`kind` bắt đầu `x_`) để không mất dữ liệu.

| Nhóm | kind | payload |
| --- | --- | --- |
| Phiên | `open`, `close`, `vis` | ua, viewport, tz, lang · — · `s: hidden/visible`, `away_ms` |
| Hành trình | `start`, `intro_done`, `view` | name? (mã) · — · `screen` |
| Bài kiểm tra | `diag_start`, `diag_done`, `pause`, `resume`, `leave_nudge`, `leave_nudge_stay` | `resume`, `u` · `active_ms` · `u` · `paused_ms` · `k` · — |
| Tự luyện | `prac_start`, `guide_start`, `mastered` | `set` · `guide_id, mode` · `skill` |
| Trả lời | (đi qua `/api/attempts`, đồng thời có event `attempt_client` để đối chiếu) | ItemRef, response, client_correct, active_ms, tab_switches, hint_level |
| Gợi ý | `hint` | `item_key`, `level` |
| Trò chơi | `spin_view`, `place_drag`, `wish_edit`, `gift_view` | (thao tác giao diện; kết quả chính thức nằm ở bảng game) |
| Bài về nhà | `homework_open` | `set` |
| Khác | `copy`, `restore`, `grade_mismatch`, `error` | `kind` · — · item_key, client, server · message, stack (đã lọc) |

---

## 8. Chuyển dữ liệu và chuyển hệ thống (cutover)

1. **Nhập từ P0.5 (`scripts/migrate-p05.ts`):** đọc từ nguồn P0.5 (`P05_DATABASE_URL` hoặc file `pg_dump`), ghi vào project P1. Nếu P0.5 chưa từng chạy thật thì bỏ qua bước này.
   - Đọc `students`, `events`, `snapshots` của P0.5.
   - Tạo `teachers`, `classes`, `students`. **Giữ nguyên token** (băm lại theo cách mới) để link cũ vẫn chạy.
   - `events.kind='log'` → `attempts`: dựng `item_ref` khi đủ thông tin, không thì `item_ref={kind:'legacy', id}` và giữ nguyên đúng/sai cũ. Mọi event khác chép sang `events` (giữ `cid` để chạy lại script không bị trùng).
   - `snapshots` → `mastery`, `diag_runs` (đang làm dở thì giữ vị trí), `homework`, `collection`, `lineup`, `gift_wishes`, `gift_claims`. Số dư lượt quay ghi thành **một dòng mở đầu** trong ledger: `reason_key='migration_opening'`.
   - Script chạy khô (`--dry-run`) in báo cáo đối chiếu: số dòng, số học sinh, số dư lượt.
2. **Nhập file JSON P0** (dữ liệu "Copy dữ liệu đầy đủ" em gửi qua Zalo): trang chị có ô dán; máy chủ gộp theo `t` + `id`.
3. **Ngày chuyển (sau thi):**
   1. Thông báo em trước 1 ngày.
   2. Đóng ghi ở P0.5.
   3. Chạy migrate.
   4. Đổi domain sang bản mới.
   5. Middleware chuyển `/?t=` sang `/s/`.
   6. Theo dõi Sentry và `grade_mismatch` trong 48 giờ.
   7. Giữ project P0.5 ở chế độ chỉ đọc 30 ngày.
4. **Quay lui:** domain trỏ lại bản P0.5 (vẫn còn nguyên); dữ liệu phát sinh trong lúc chuyển xuất ra CSV.

---

## 9. Kiểm thử (Definition of Done cho từng mốc)

### 9.1 Engine (Vitest)
- `fraction`: phép tính, `parse` (dấu phẩy, âm, phân số, căn), thuộc tính đại số (property test bằng fast-check).
- **KC:** mỗi generator × 500 seed; đáp án chuẩn luôn được chấm đúng; mọi mẫu lỗi chấm đúng mã lỗi và không trùng đáp án.
- **Tìm x:** 1.800 phương trình đi đúng đường ra đúng đáp án; phát hiện được H1, H2, PM, SIGN, DIV, HALF; cùng seed + lịch sử thao tác → cùng kết quả.
- **Hình:** các ca `judgeStep` trong golden (23 ca, mở rộng thêm cho D2) (tên góc tương đương, thứ tự đỉnh, 3 điểm thẳng hàng, thiếu dữ kiện, lập luận vòng, sai nguồn, sai trường hợp, sai thứ tự); `geoVerdict` với hồ sơ "đúng bậc 0–1, sai bậc 2–3".
- **Trò chơi:** `teamRating`, luật vị trí, phân phối `drawCards` (χ² theo tỉ lệ), giả lập số lượt tới 90, bất biến D-001, giới hạn 6 lượt/ngày, idempotent của `reason_key`.
- **Parity tự động:** chạy legacy và engine mới với cùng seed và cùng chuỗi câu trả lời → so sánh từng kết quả chấm (harness Playwright tải `legacy/toan7/index.html`, thay `Math.random` bằng PRNG có seed).

### 9.2 Database (pgTAP)
RLS: anon không đọc/ghi gì; giáo viên A không thấy học sinh của giáo viên B. Unique `cid` và `reason_key`. Ràng buộc check. Hàm `is_teacher_of`.

### 9.3 E2E (Playwright, 1366×820 và 390×844)
- **Hành trình đầy đủ:** link riêng → chào → giới thiệu → bài kiểm tra 12 câu → nhận lượt → quay → chọn → tạm dừng → rời bài bị nhắc → kết quả → tự luyện → thạo → bài về nhà xong → đội hình kéo thả → ghi mong muốn → đủ 90 (dữ liệu seed) → xin quà → chị duyệt.
- **Mất mạng:** tắt mạng giữa chừng, làm 5 câu, bật lại → máy chủ có đủ 5 attempt, không trùng.
- **Hai thiết bị:** cùng học sinh, tiến độ đồng bộ.
- **Trang chị:** đăng nhập, Realtime thấy câu trả lời mới trong ≤ 3 giây, tạo học sinh, xoay token (link cũ hết hiệu lực), tải CSV.
- **So sánh ảnh màn hình** với legacy, ngưỡng sai khác được duyệt.

### 9.4 Tải
k6: 50 học sinh, mỗi em 1 attempt / 5 giây trong 30 phút. p95 `/api/attempts` < 300 ms, không lỗi, không mất sự kiện.

---

## 10. Vận hành production

- **Giám sát:** Sentry cho frontend và backend (lọc PII, không gửi câu trả lời của em). Cảnh báo khi tỉ lệ lỗi API > 1%, `grade_mismatch` > 0,5%, hàng chờ phía trình duyệt > 100 mục.
- **Backup:**
  - Supabase Pro: backup hằng ngày, giữ 7 ngày.
  - Thêm GitHub Action `backup.yml` chạy `pg_dump` mỗi đêm, mã hoá bằng `age`, lưu kho riêng, giữ 30 bản.
  - Mỗi tháng thử khôi phục một lần vào staging.
- **Bảo mật:**
  - Header CSP chặt (`default-src 'self'`, cho phép Supabase và Sentry), HSTS, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, `noindex` toàn site.
  - Dependabot; `pnpm audit` trong CI.
- **Dữ liệu trẻ em:**
  - Chỉ dùng mã, không thu tên thật, email hay số điện thoại của em.
  - Có quy trình xoá dữ liệu một em khi phụ huynh yêu cầu (`scripts/delete-student.ts`, xoá dây chuyền và ghi biên bản).
  - Lưu tối đa 24 tháng.
- **Chi phí dự kiến:** Supabase Pro 25 USD/tháng; Vercel Hobby (đủ dùng lúc đầu, lên Pro 20 USD/tháng khi dùng cho mục đích thương mại hoặc có nhiều người); Sentry gói miễn phí.

---

## 11. Các mốc

| Mốc | Nội dung | Xong khi |
| --- | --- | --- |
| **M0 · Nền** | Monorepo, lint, format, typecheck, CI, Supabase local, Vercel preview, Sentry, `tokens.css` | CI xanh; preview chạy trang "Hello"; ADR-001 ghi lý do chọn stack |
| **M1 · Engine** | Port toàn bộ `packages/engine` + `packages/content`; PRNG có seed; harness parity | §9.1 xanh 100%; parity khớp 100% trên 2.000 phiên giả lập |
| **M2 · Database + API thu thập** | Migrations §4, RLS, pgTAP, `/s/[token]`, cookie phiên, `/api/me`, `/api/events`, `/api/attempts` (chấm lại), rate limit | §9.2 xanh; curl/thử nghiệm: trùng `cid` không ghi 2 lần; anon không đọc được gì |
| **M3 · Giao diện học sinh (parity)** | Mọi màn của legacy bằng React; hàng chờ IndexedDB; mất mạng | E2E hành trình xanh; ảnh màn hình khớp; Lighthouse ≥ 90 |
| **M4 · Trò chơi phía máy chủ** | Ledger, spin/pick/skip, lineup, wish, claim, luật thưởng | Bất biến D-001 và giả lập mục tiêu 90 xanh; không cộng lượt từ trình duyệt được |
| **M5 · Trang chị** | `/chi`: tổng quan, Realtime, từng câu, theo ngày, bài về nhà, cờ, quà, tạo/xoay/khoá học sinh, CSV, nhập JSON cũ | E2E trang chị xanh |
| **M6 · Cứng hoá** | CSP, header, backup Action, cảnh báo Sentry, k6, xoá dữ liệu một em, tài liệu vận hành `docs/RUNBOOK.md` | §9.4 đạt; khôi phục backup thử thành công |
| **M7 · Chuyển hệ thống** | Script migrate P0.5, chạy khô, ngày chuyển, theo dõi 48 giờ | Báo cáo đối chiếu khớp; link cũ chạy; không mất dữ liệu |

Mỗi mốc là một PR (hoặc vài PR nhỏ), có mô tả, ảnh màn hình nếu là giao diện, và ghi chú chạy lại kiểm thử. Founder duyệt sau M1, M3, M5, M7.

---

## 12. Quyết định còn mở (founder chốt trước M0)
1. Tên miền (ví dụ `on.<tên>.vn`)?
2. Đồng ý Supabase **Pro** cho production (25 USD/tháng)?
3. Upstash cho rate limit (miễn phí ở mức này) hay dùng bảng Postgres?
4. ~~Web Anh 6 nhập vào cùng repo?~~ Đã chốt D-023: tách hẳn, repo và project Supabase riêng.
5. Có cần đăng nhập dự phòng bằng mã lớp + PIN khi em mất link không? Đề xuất: có, ở M5.
