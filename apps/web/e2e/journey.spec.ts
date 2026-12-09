import { expect, test, type Page } from '@playwright/test';

async function loginChi(page: Page) {
  await page.goto('/chi');
  await page.locator('#em').fill('chi@test.local');
  await page.locator('#pw').fill('matkhau-local');
  await page.locator('#li').click();
  await expect(page.locator('#nc')).toBeVisible();
}

test('chị tạo em → em đăng nhập bằng mã + mật khẩu → làm bài → chị thấy dữ liệu', async ({
  page,
  browser,
}) => {
  const code = `E2E${Date.now() % 100000}`;
  // Chị tạo em, lấy mật khẩu hiện một lần
  const chi = await browser.newPage();
  await loginChi(chi);
  await chi.locator('#nc').fill(code);
  await chi.locator('#add').click();
  const pwBox = chi.locator('b[style*="letter-spacing"]');
  await expect(pwBox).toHaveText(/^\d{6}$/);
  const password = (await pwBox.textContent())!.trim();

  // Em: không có lối vào khu chị; đăng nhập bằng form
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await page.locator('#code').fill(code.toLowerCase()); // gõ thường vẫn vào
  await page.locator('#pw').fill('000000');
  await page.locator('#go').click();
  await expect(page.locator('#err')).toHaveText('Mã hoặc mật khẩu chưa đúng');
  await page.locator('#pw').fill(password);
  await page.locator('#go').click();
  await page.locator('#nm').fill('Em test');
  await page.locator('#go').click();
  await expect(page.getByRole('button', { name: 'Chị xem' })).toHaveCount(0);
  await expect(page.locator('#sdot')).toHaveClass(/\bok\b/, { timeout: 20_000 });
  expect(errors, errors.join('\n')).toEqual([]);

  // Máy thứ hai đăng nhập cùng tài khoản → lấy lại tiến độ
  const ctx2 = await browser.newContext();
  const p2 = await ctx2.newPage();
  await p2.goto('/');
  await p2.locator('#code').fill(code);
  await p2.locator('#pw').fill(password);
  await p2.locator('#go').click();
  await expect(p2.locator('#who')).toContainText('Em test', { timeout: 15_000 });
  await ctx2.close();

  // Chị thấy hoạt động của em
  await chi.reload();
  await chi.locator(`[data-s="${code}"]`).click();
  await expect(chi.locator('.feed')).toContainText('mở web');
});

test('link vào thẳng (dự phòng) vẫn chạy', async ({ page }) => {
  await page.goto('/s/test-token-local-0001'); // supabase/seed.sql
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator('#sdot')).toHaveClass(/\bok\b/, { timeout: 20_000 });
});

test('chưa đăng nhập thì thấy form, API bị chặn', async ({ page, request }) => {
  const r = await page.goto('/');
  expect(r?.status()).toBe(401);
  await expect(page.locator('#code')).toBeVisible();
  const api = await request.post('/api/events', { data: { events: [{ k: 'open', t: 1, cid: 'x' }] } });
  expect(api.status()).toBe(401);
});

test('em đăng xuất được, rồi đăng nhập tài khoản khác', async ({ page }) => {
  await page.goto('/s/test-token-local-0001');
  await expect(page.locator('#sdot')).toHaveClass(/\bok\b/, { timeout: 20_000 });
  await page.getByRole('button', { name: 'Đăng xuất' }).click();
  await expect(page.locator('#code')).toBeVisible();
  const me = await page.request.get('/api/me');
  expect(me.status()).toBe(401);
});

test('chị thưởng lượt quay; em đổi máy rồi quay lại máy cũ không bị ghi đè', async ({ browser }) => {
  test.setTimeout(60_000);
  const LINK = '/s/test-token-local-0001';
  const chip = (p: Page) => p.locator('#gchip');

  // Máy A: vào, đặt tên, đã lưu lên máy chủ
  const ctxA = await browser.newContext();
  const a = await ctxA.newPage();
  await a.goto(LINK);
  if (await a.locator('#nm').isVisible()) {
    await a.locator('#nm').fill('Em test');
    await a.locator('#go').click();
  }
  await expect(a.locator('#sdot')).toHaveClass(/\bok\b/, { timeout: 20_000 });
  const before = Number((await chip(a).innerText()).match(/Lượt quay\s*(\d+)/)?.[1] ?? '0');

  // Chị thưởng 5 lượt trên /chi
  const chi = await browser.newPage();
  await loginChi(chi);
  await chi.locator('[data-s="TEST"]').click();
  const answers = ['5', 'Làm bài chăm'];
  chi.on('dialog', (d) => d.accept(answers.shift()));
  await chi.locator('#gsp').click();
  await expect(chi.locator('#rm')).toContainText('Đã thưởng +5');

  // Máy B: vào cùng tài khoản → nhận tiến độ + nhận thưởng
  const ctxB = await browser.newContext();
  const b = await ctxB.newPage();
  await b.goto(LINK);
  await expect(chip(b)).toContainText(`Lượt quay ${before + 5}`, { timeout: 20_000 });
  await expect(b.locator('#toast')).toContainText('Chị thưởng: Làm bài chăm');
  await expect(b.locator('#sdot')).toHaveClass(/\bok\b/, { timeout: 20_000 });
  await b.waitForTimeout(2500); // đợi lần lưu trạng thái sau khi nhận thưởng

  // Quay lại máy A (đang giữ bản cũ): tải lại phải thấy bản mới, không ghi đè về số cũ
  await a.reload();
  await expect(chip(a)).toContainText(`Lượt quay ${before + 5}`, { timeout: 20_000 });
  // Không cộng lần 2
  await a.waitForTimeout(2000);
  await expect(chip(a)).toContainText(`Lượt quay ${before + 5}`);
  const g = await a.request.get('/api/grants');
  expect((await g.json()).grants).toEqual([]);
  // Máy gửi bản cũ (baseRev lạc hậu) bị từ chối, nhận lại bản mới của máy chủ
  const stale = await a.request.put('/api/state', { data: { state: { at: 1 }, baseRev: 0 } });
  expect(stale.status()).toBe(409);
  const body = await stale.json();
  expect(body.rev).toBeGreaterThan(0);
  expect(body.state.game.grantIds).toHaveLength(1);
  // Sự cố 08/12: máy cũ gửi bản trống (đúng baseRev) → bị từ chối, máy chủ giữ nguyên tiến độ
  const wipe = await a.request.put('/api/state', {
    data: { state: { at: 2, game: { got: 0, coll: [] }, nlogs: 0 }, baseRev: body.rev },
  });
  expect(wipe.status()).toBe(409);
  const keep = await (await a.request.get('/api/me')).json();
  expect(keep.state.game.got).toBe(body.state.game.got);
  // Tab chạy code cũ (không gửi baseRev) cũng không ghi được
  const old = await a.request.put('/api/state', { data: { state: { at: 3 } } });
  expect(old.status()).toBe(409);
  await ctxA.close();
  await ctxB.close();
});

test('trang theo dõi: chị thấy thời gian, lần mở web, diễn biến từng lần', async ({ browser }) => {
  const ctx = await browser.newContext();
  const em = await ctx.newPage();
  await em.goto('/s/test-token-local-0001');
  await expect(em.locator('#sdot')).toHaveClass(/\bok\b/, { timeout: 20_000 });
  await ctx.close();

  const chi = await browser.newPage();
  await loginChi(chi);
  await chi.getByRole('link', { name: 'Theo dõi chi tiết →' }).click();
  await expect(chi).toHaveURL(/\/chi\/theo-doi/);
  await expect(chi.locator('.kpi')).toContainText('Số ngày có học');
  await chi.locator('#em').selectOption({ label: 'TEST' });
  const row = chi.locator('tr.ses').first();
  await expect(row).toBeVisible();
  await row.click();
  await expect(chi.locator('.tlist')).toContainText('mở web');
  const [dl] = await Promise.all([chi.waitForEvent('download'), chi.locator('#csv').click()]);
  expect(dl.suggestedFilename()).toBe('TEST-su-kien.csv');
});
