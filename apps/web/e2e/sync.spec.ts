import { expect, test, type Page } from '@playwright/test';

// Kiểm đúng các bước chị ghi trong báo cáo lỗi T-025 (13/12): mở lại không reset mức nắm, hai tab không ghi đè nhau,
// thạo không quá sớm, câu lặp không kẹt 0,7.
const LINK = '/s/test-token-local-0001'; // supabase/seed.sql

type Ev = { k: string; [x: string]: unknown };
function collectEvents(p: Page): Ev[] {
  const out: Ev[] = [];
  p.on('request', (r) => {
    if (r.url().endsWith('/api/events') && r.method() === 'POST') {
      try {
        out.push(...((JSON.parse(r.postData() || '{}').events as Ev[]) || []));
      } catch {
        /* keepalive body rỗng: bỏ qua */
      }
    }
  });
  return out;
}

async function toHome(p: Page) {
  await p.goto(LINK);
  if (await p.locator('#nm').isVisible()) await p.locator('#go').click();
  for (let i = 0; i < 20 && !(await p.locator('#lamdang').isVisible()); i++) {
    const next = p.locator('#app .btn.pri').first();
    if (await next.isVisible()) await next.click({ timeout: 3000 }).catch(() => {});
    else await p.waitForTimeout(300);
  }
  await expect(p.locator('#lamdang')).toBeVisible();
  await expect.poll(() => p.evaluate(() => (window as unknown as W).__sync.ready())).toBe(true);
}

// Móc test của trang: window.__learn (learn.js), window.__sync (sync-p1.js).
type Skill = { p: number; pending: string | null; mastered: number | null; run?: number; runDisc?: number };
type W = {
  __learn: { update: (x: unknown, r: unknown, ms: number) => string | null; skill: (k: string) => Skill };
  __sync: { ready: () => boolean; save: () => void; award: (n: number, why: string) => void };
};
const learnUpdate = (p: Page, x: Record<string, unknown>, first: boolean) =>
  p.evaluate(
    ([x, first]) => {
      const w = window as unknown as W;
      const e = w.__learn.update(x, { first, ok: true }, 1000);
      w.__sync.save();
      return { e, s: JSON.parse(JSON.stringify(w.__learn.skill(String((x as { k: string }).k)))) as Skill };
    },
    [x, first] as const,
  );
const setSkill = (p: Page, k: string, v: Partial<Skill>) =>
  p.evaluate(([k, v]) => void Object.assign((window as unknown as W).__learn.skill(k), v), [k, v] as const);
const award = (p: Page, n: number, why: string) =>
  p.evaluate(([n, why]) => (window as unknown as W).__sync.award(n, why), [n, why] as const);

const serverState = async (p: Page) => (await (await p.request.get('/api/me')).json()).state;

test('lỗi 1: mở lại trên máy khác không reset mức nắm; câu tiếp theo nối tiếp mức nắm cũ', async ({
  browser,
}) => {
  test.setTimeout(90_000);
  const ctxA = await browser.newContext();
  const a = await ctxA.newPage();
  await toHome(a);
  let last = 0;
  for (let i = 0; i < 2; i++)
    last = (await learnUpdate(a, { k: 'SQ_INT', kind: 'num', q: `${20 + i}² = ?`, repeat: false }, true)).s.p;
  await expect.poll(async () => (await serverState(a))?.learn?.sk?.SQ_INT?.p, { timeout: 20_000 }).toBe(last);
  await ctxA.close();

  const ctxB = await browser.newContext(); // máy khác: bộ nhớ trình duyệt trống
  const b = await ctxB.newPage();
  const evs = collectEvents(b);
  await toHome(b);
  const r = await learnUpdate(b, { k: 'SQ_INT', kind: 'num', q: '23² = ?', repeat: false }, true);
  expect(r.s.p).toBeGreaterThanOrEqual(last);
  await expect
    .poll(() => evs.some((e) => e.k === 'learn' && e.sk === 'SQ_INT'), { timeout: 10_000 })
    .toBe(true);
  const first = evs.find((e) => e.k === 'learn' && e.sk === 'SQ_INT')!;
  expect(first.p0).toBeCloseTo(last, 3); // p0 của câu đầu sau khi mở lại = p cuối trước khi đóng
  expect(evs.some((e) => e.k === 'learn_reset')).toBe(false);
  await ctxB.close();
});

test('lỗi 2: hai tab cùng làm, không tab nào đè mất phần của tab kia', async ({ browser }) => {
  test.setTimeout(90_000);
  const ctx = await browser.newContext();
  const a = await ctx.newPage();
  await toHome(a);
  const b = await ctx.newPage();
  const evsA = collectEvents(a),
    evsB = collectEvents(b);
  await toHome(b);
  const got0 = (await serverState(a))?.game?.got ?? 0;
  const tag = String(Date.now());
  // tab A: nhận lượt + mức nắm mảnh A
  await award(a, 1, `e2e A ${tag}`);
  await learnUpdate(a, { k: 'SQ_NEG', kind: 'num', q: '(−7/2)² = ?', repeat: false }, true);
  await expect.poll(async () => (await serverState(a))?.game?.got, { timeout: 20_000 }).toBe(got0 + 1);
  // tab B (vẫn giữ bản cũ trong bộ nhớ): nhận lượt khác + mức nắm mảnh B
  await award(b, 2, `e2e B ${tag}`);
  await learnUpdate(b, { k: 'ABS', kind: 'num', q: '|−17| = ?', repeat: false }, true);
  await expect
    .poll(
      async () => {
        const s = await serverState(a);
        const why = (s?.game?.hist || []).map((h: { why: string }) => h.why);
        return [
          s?.game?.got,
          why.includes(`e2e A ${tag}`),
          why.includes(`e2e B ${tag}`),
          !!s?.learn?.sk?.SQ_NEG,
          !!s?.learn?.sk?.ABS,
        ];
      },
      { timeout: 30_000 },
    )
    .toEqual([got0 + 3, true, true, true, true]);
  const all = [...evsA, ...evsB];
  expect(all.some((e) => e.k === 'sync_conflict')).toBe(false); // nếu lệch thì là sync_merge (gộp), không ghi đè
  await ctx.close();
});

test('lỗi 3 và 4: 2 câu đúng không đủ để thạo; câu lặp đúng không đặt cứng 0,7', async ({ page }) => {
  test.setTimeout(60_000);
  await toHome(page);
  // SQ_DEC: sai đúng câu dễ nhầm, rồi 2 câu dễ nhầm đúng liền → chưa được đưa vào "chờ thạo"
  // giống KHOA 11/12: đã có 4 câu đúng ngay từ trước (2 câu dễ nhầm), rồi mới sai (0,1)² = 0,1
  await setSkill(page, 'SQ_DEC', {
    p: 0.488,
    pending: null,
    mastered: null,
    ok: 4,
    disc: 2,
    run: 2,
    runDisc: 0,
  } as never);
  await learnUpdate(page, { k: 'SQ_DEC', kind: 'num', q: '(0,1)² = ?', repeat: false }, false);
  const r1 = await learnUpdate(page, { k: 'SQ_DEC', kind: 'num', q: '(0,01)² = ?', repeat: false }, true);
  const r2 = await learnUpdate(page, { k: 'SQ_DEC', kind: 'num', q: '(0,03)² = ?', repeat: false }, true);
  expect([r1.e, r2.e]).toEqual([null, null]);
  expect(r2.s.pending).toBeNull();
  expect(r2.s.mastered).toBeNull();

  // ORDER: câu lặp đúng → mức nắm giữ nguyên hoặc tăng, không về đúng 0,7
  await setSkill(page, 'ORDER', { p: 0.8, pending: null, mastered: null });
  const r3 = await learnUpdate(page, { k: 'ORDER', kind: 'order', q: '5 − 2 · 3', repeat: true }, true);
  expect(r3.s.p).toBeGreaterThan(0.8);
  // ngày xác nhận mà máy chỉ còn câu lặp: đúng ngay thì thạo, không bị "xác nhận hỏng" về 0,7
  await setSkill(page, 'ORDER', { p: 0.984, pending: '2026-01-01', mastered: null });
  const r4 = await learnUpdate(page, { k: 'ORDER', kind: 'order', q: '5 − 2 · 3', repeat: true }, true);
  expect(r4.e).toBe('mastered');
  expect(r4.s.p).toBeGreaterThan(0.7);
});
