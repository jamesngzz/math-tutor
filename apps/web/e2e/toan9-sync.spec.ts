import { expect, test, type Browser, type Page } from '@playwright/test';

// Lỗi 14/12 (giống T-025 của Toán 7): hai máy cùng mã cùng làm; máy lưu sau bị 409 thì trước đây lấy nguyên bản máy
// chủ → mất câu vừa làm trên máy đó. Giờ phải GỘP: máy chủ giữ câu của cả hai máy.
async function createStudent(browser: Browser, code: string) {
  const chi = await browser.newPage();
  await chi.goto('/chi');
  await chi.locator('#em').fill('chi@test.local');
  await chi.locator('#pw').fill('matkhau-local');
  await chi.locator('#li').click();
  await chi.locator('#nc').fill(code);
  await chi.locator('#add').click();
  const pwBox = chi.locator('b[style*="letter-spacing"]');
  await expect(pwBox).toHaveText(/^\d{6}$/);
  const pw = (await pwBox.textContent())!.trim();
  await chi.close();
  return pw;
}
async function login(page: Page, code: string, pw: string) {
  await page.goto('/toan9');
  await page.locator('#lc').fill(code);
  await page.locator('#lp').fill(pw);
  await page.locator('#lf button').click();
  await expect(page.getByRole('heading', { name: `Chào em ${code}` })).toBeVisible();
}
// làm đúng một câu tự luyện dạng P5 (câu chọn đáp án; đáp án đọc từ hook kiểm thử)
async function oneItem(page: Page) {
  await page.locator('#lu').click();
  await page.locator('#go').click();
  await page.locator('[data-k="P5"]').click();
  await page.locator('#go').click(); // thẻ lý thuyết
  const ans = await page.evaluate(
    () => (window as unknown as { __t9app: { cur: { q: { ans: string } } } }).__t9app.cur.q.ans,
  );
  await page.locator('.opt').filter({ hasText: ans }).first().click();
  await page.locator('#chk').click();
  await expect(page.locator('.okb')).toBeVisible();
}
const serverState = (page: Page) =>
  page.evaluate(async () => {
    const r = await fetch('/api/t9/me', { credentials: 'same-origin' });
    return (await r.json()) as { rev: number; state: { nlogs?: number; learn?: { seen?: object } } | null };
  });

test('Toán 9: hai máy cùng mã cùng làm, máy chủ giữ câu của cả hai (gộp khi 409)', async ({ browser }) => {
  const code = `T9-S${Date.now() % 100000}`;
  const pw = await createStudent(browser, code);
  const A = await (await browser.newContext()).newPage();
  const B = await (await browser.newContext()).newPage();
  const errors: string[] = [];
  for (const p of [A, B]) p.on('pageerror', (e) => errors.push(e.message));
  await login(A, code, pw);
  await login(B, code, pw); // B đang giữ bản cũ (rev lúc đăng nhập)
  await oneItem(A);
  await expect.poll(async () => (await serverState(A)).state?.nlogs ?? 0, { timeout: 8000 }).toBe(1);
  await oneItem(B); // B lưu với baseRev cũ → 409 → gộp → gửi lại
  await expect.poll(async () => (await serverState(B)).state?.nlogs ?? 0, { timeout: 8000 }).toBe(2);
  const st = await serverState(B);
  expect(Object.keys(st.state?.learn?.seen ?? {}).length).toBeGreaterThanOrEqual(1);
  expect(errors, errors.join('\n')).toEqual([]);
});
