import { expect, test, type Browser, type Page } from '@playwright/test';

// Web Toán 6 ở /toan6 (bài chẩn đoán HK1): chị tạo mã T6- ở /chi → em đăng nhập → làm hết bài bằng đáp án đúng
// (đọc qua hook kiểm thử window.__t6) → kết quả báo đúng hết. Tách lớp: mã T6- không vào web Toán 7 / Toán 9,
// mã T9- và mã lớp 7 không vào web Toán 6.

// Giới hạn đăng nhập tính theo IP (10 lần/phút): test này dùng IP riêng để không ăn vào lượt của các test khác.
const IP6 = { 'x-forwarded-for': '10.66.0.6' };
test.use({ extraHTTPHeaders: IP6 });

async function loginChi(page: Page) {
  await page.goto('/chi');
  await page.locator('#em').fill('chi@test.local');
  await page.locator('#pw').fill('matkhau-local');
  await page.locator('#li').click();
  await expect(page.locator('#nc')).toBeVisible();
}
async function createStudent(browser: Browser, code: string) {
  const chi = await browser.newPage();
  await loginChi(chi);
  await chi.locator('#nc').fill(code);
  await chi.locator('#add').click();
  const pwBox = chi.locator('b[style*="letter-spacing"]');
  await expect(pwBox).toHaveText(/^\d{6}$/);
  const password = (await pwBox.textContent())!.trim();
  await chi.close();
  return password;
}
async function login6(page: Page, code: string, password: string) {
  await page.goto('/toan6');
  await page.locator('#lc').fill(code);
  await page.locator('#lp').fill(password);
  await page.locator('#lf button').click();
}

type Step =
  | { t: 'tb'; bad: boolean; loc: string; type: string }
  | { t: 'end' }
  | { t: 'y'; kind: string; idx: number[]; raw?: string; btn?: string; two?: string[]; order?: string[] };

// Đọc câu đang hiện và đáp án đúng ở dạng em nhập (hook kiểm thử)
const readStep = (page: Page) =>
  page.evaluate((): Step => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- dữ liệu câu đọc từ trang, kiểu tự do
    const c = (window as any).__t6.cur;
    if (c.t === 'tb') return { t: 'tb', bad: c.it.bad, loc: c.it.loc[0], type: c.type };
    if (c.end) return { t: 'end' };
    const y = c.y;
    const keys: string[] = (y.opts || []).map((o: { k: string }) => o.k);
    const sol = c.sol;
    if (y.kind === 'ans') return { t: 'y', kind: 'ans', idx: [], raw: sol.raw, btn: sol.btn };
    if (y.kind === 'two') return { t: 'y', kind: 'two', idx: [], two: sol };
    if (y.kind === 'order') return { t: 'y', kind: 'order', idx: [], order: sol };
    const L: string[] = Array.isArray(sol) ? sol : [sol];
    return { t: 'y', kind: y.kind, idx: L.map((k) => keys.indexOf(k)) };
  });

async function answer(page: Page, s: Step) {
  if (s.t === 'end') return page.locator('#nx').click();
  if (s.t === 'tb') {
    const opts = page.locator('.card .opts').first().locator('.opt');
    if (!s.bad) await opts.nth(0).click();
    else {
      await opts.nth(1).click();
      await page.locator(`.paper [data-p="${s.loc}"]`).click();
      await page.locator('#types .opt').filter({ hasText: s.type }).first().click();
    }
    return page.locator('#chk').click();
  }
  const yc = page.locator('.yc');
  if (s.kind === 'ans') {
    if (s.btn) await yc.locator(`.tog[data-b="${s.btn}"]`).click();
    else await yc.locator('#i0').fill(s.raw!);
  } else if (s.kind === 'two') {
    await yc.locator('#t0').fill(s.two![0]);
    await yc.locator('#t1').fill(s.two![1]);
  } else if (s.kind === 'order') {
    // xếp lại bằng nút "lên" (dùng được bằng bàn phím)
    for (let p = 0; p < s.order!.length; p++) {
      const texts = await yc.locator('.ordi .ot').allTextContents();
      const j = texts.findIndex((t) => t.trim() === s.order![p]);
      for (let k = j; k > p; k--) await yc.locator('.ordi').nth(k).locator('.up').click();
    }
  } else if (s.kind === 'pick') {
    for (const i of s.idx) await yc.locator('.pkb').nth(i).click();
  } else for (const i of s.idx) await yc.locator('.opt').nth(i).click();
  await page.locator('#chk').click();
}

test('Toán 6: làm hết bài chẩn đoán bằng đáp án đúng, tải lại giữa bài vẫn làm tiếp, kết quả đúng hết', async ({
  page,
  browser,
}) => {
  test.setTimeout(240_000);
  const n = Date.now() % 100000;
  const code = `T6-E${n}`;
  const password = await createStudent(browser, code);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));

  // mã T6- không vào được web Toán 7 và Toán 9
  await page.goto('/');
  await page.locator('#code').fill(code);
  await page.locator('#pw').fill(password);
  await page.locator('#go').click();
  await expect(page.locator('#err')).toHaveText('Mã hoặc mật khẩu chưa đúng');
  await page.goto('/toan9');
  await page.locator('#lc').fill(code);
  await page.locator('#lp').fill(password);
  await page.locator('#lf button').click();
  await expect(page.locator('#msg')).toHaveText('Mã hoặc mật khẩu chưa đúng');

  // web Toán 6
  await login6(page, code, password);
  await expect(page.getByRole('heading', { name: `Chào em ${code}` })).toBeVisible();
  await expect(page.locator('#tab-diag')).toBeVisible();
  expect(await page.locator('.tabs .tab').count()).toBe(2);
  expect(await page.locator('a[href]').count()).toBe(0);
  await page.locator('#cta').click();
  await expect(page.getByText('Không dùng máy tính cầm tay.').first()).toBeVisible();
  await page.locator('#new').click();

  let reloaded = false;
  for (let i = 0; i < 200; i++) {
    if (await page.getByRole('heading', { name: 'Kết quả bài chẩn đoán' }).isVisible()) break;
    await expect(page.locator('#chk, #nx').first()).toBeVisible();
    // D-001: trong bài không có dấu đúng/sai
    expect(await page.locator('.okb, .stp.ok, .stp.no').count()).toBe(0);
    const s = await readStep(page);
    await answer(page, s);
    if (i === 6 && !reloaded) {
      // tải lại giữa bài: đăng nhập còn, tiến độ lấy từ máy chủ, làm tiếp đúng câu đang dở
      reloaded = true;
      await page.waitForTimeout(1500);
      const pos = await page.evaluate(
        () => (window as unknown as { __t6: { S: { pos: number } } }).__t6.S.pos,
      );
      await page.reload();
      await expect(page.locator('#cta')).toContainText('Làm tiếp');
      await page.locator('#cta').click();
      const pos2 = await page.evaluate(
        () => (window as unknown as { __t6: { S: { pos: number } } }).__t6.S.pos,
      );
      expect(pos2).toBe(pos);
    }
  }
  await expect(page.getByRole('heading', { name: 'Kết quả bài chẩn đoán' })).toBeVisible();
  // đúng hết: mọi mảnh "chắc", mọi ý Phần 2 "đúng ngay", mọi lời giải Phần 3 "nhận ra đúng"
  expect(await page.locator('.rgrid .dot.ok, .card .dot.ok').count()).toBeGreaterThan(30);
  expect(await page.locator('.rgrid .dot.no, .rgrid .dot.mid, .rgrid .dot.unk').count()).toBe(0);
  expect(await page.locator('.card .dot.sm.no, .card .dot.sm.mid').count()).toBe(0);
  const sum = await page.evaluate(
    () =>
      (
        window as unknown as { __t6: { summary: () => { kc: Record<string, { st: string }> } } }
      ).__t6.summary().kc,
  );
  expect(Object.values(sum).every((r) => r.st === 'ok')).toBe(true);
  expect(Object.keys(sum).length).toBe(22);
  expect(await page.locator('a[href]').count()).toBe(0);

  // tải lại: vẫn xong, trang chủ có nút Xem kết quả
  await page.waitForTimeout(1500);
  await page.reload();
  await expect(page.locator('#cta')).toContainText('Xem kết quả');
  expect(errors, errors.join('\n')).toEqual([]);

  // mã T9- và mã lớp 7 không vào được web Toán 6
  for (const other of [`T9-X${n}`, `E6X${n}`]) {
    const pw = await createStudent(browser, other);
    const ctx = await browser.newContext({ extraHTTPHeaders: IP6 });
    const p = await ctx.newPage();
    await login6(p, other, pw);
    await expect(p.locator('#msg')).toHaveText('Mã hoặc mật khẩu chưa đúng');
    await ctx.close();
  }
});

test('Toán 6: chưa đăng nhập thì API /api/t6 từ chối, trang không gọi API khác', async ({
  page,
  request,
}) => {
  const r = await request.get('/api/t6/me');
  expect(r.status()).toBe(401);
  const s = await request.put('/api/t6/state', { data: { state: {}, baseRev: 0 } });
  expect(s.status()).toBe(401);
  const api: string[] = [];
  page.on('request', (q) => {
    const p = new URL(q.url()).pathname;
    if (p.startsWith('/api')) api.push(p);
  });
  await page.goto('/toan6');
  await expect(page.locator('#lf')).toBeVisible();
  expect(api.every((p) => p.startsWith('/api/t6/'))).toBe(true);
});
