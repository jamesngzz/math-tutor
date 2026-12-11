import { expect, test, type Browser, type Page } from '@playwright/test';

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
type Cur = {
  q: {
    kind: string;
    key?: { t: string; v: { n: number; d: number } | { n: number; d: number }[] };
    ans?: string;
  };
};

test('Toán 9: mã T9- chỉ vào được /toan9; tiến độ lưu lên máy chủ; mã lớp 7 không vào được /toan9', async ({
  page,
  browser,
}) => {
  const n = Date.now() % 100000;
  const code = `T9-E${n}`;
  const password = await createStudent(browser, code);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));

  // web Toán 7 không nhận mã lớp 9
  await page.goto('/');
  await page.locator('#code').fill(code);
  await page.locator('#pw').fill(password);
  await page.locator('#go').click();
  await expect(page.locator('#err')).toHaveText('Mã hoặc mật khẩu chưa đúng');

  // web Toán 9
  await page.goto('/toan9');
  await page.locator('#lc').fill(code);
  await page.locator('#lp').fill(password);
  await page.locator('#lf button').click();
  await expect(page.getByRole('heading', { name: `Chào em ${code}` })).toBeVisible();
  expect(await page.locator('a[href]').count()).toBe(0);

  // tự luyện một câu dạng Bất đẳng thức (chọn đáp án đúng từ hook kiểm thử)
  await page.locator('#lu').click();
  await page.locator('#go').click();
  await page.locator('[data-k="P5"]').click();
  await page.locator('#go').click(); // thẻ lý thuyết
  const ans = await page.evaluate(() => (window as unknown as { __t9app: { cur: Cur } }).__t9app.cur.q.ans);
  await page.locator('.opt').filter({ hasText: ans! }).first().click();
  await page.locator('#chk').click();
  await expect(page.locator('.okb')).toBeVisible();
  await page.waitForTimeout(2500); // chờ lưu trạng thái + gửi sự kiện

  // máy khác đăng nhập cùng mã: thấy tiến độ
  const ctx2 = await browser.newContext();
  const p2 = await ctx2.newPage();
  await p2.goto('/toan9');
  await p2.locator('#lc').fill(code);
  await p2.locator('#lp').fill(password);
  await p2.locator('#lf button').click();
  await expect(p2.getByRole('heading', { name: `Chào em ${code}` })).toBeVisible();
  await p2.locator('#lu').click();
  await expect(p2.locator('[data-k="P5"]')).toContainText('Độ chắc');
  await ctx2.close();

  // em lớp 7 không vào được web Toán 9
  const code7 = `E7X${n}`;
  const pw7 = await createStudent(browser, code7);
  const ctx3 = await browser.newContext();
  const p3 = await ctx3.newPage();
  await p3.goto('/toan9');
  await p3.locator('#lc').fill(code7);
  await p3.locator('#lp').fill(pw7);
  await p3.locator('#lf button').click();
  await expect(p3.locator('#msg')).toHaveText('Mã hoặc mật khẩu chưa đúng');
  await ctx3.close();
  expect(errors, errors.join('\n')).toEqual([]);
});
