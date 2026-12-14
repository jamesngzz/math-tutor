import { expect, test, type Browser, type Page } from '@playwright/test';

// 14/12: sai lần 2 ở tự luyện thì máy dẫn từng bước (em tự gõ kết quả từng bước), xong mới hiện lời giải;
// bài hình dẫn từng bước (Hộp đồ nghề lớp 9) mở được từ danh sách dạng, làm dở thì làm tiếp được.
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
async function toPracticeList(page: Page, code: string, pw: string) {
  await page.goto('/toan9');
  await page.locator('#lc').fill(code);
  await page.locator('#lp').fill(pw);
  await page.locator('#lf button').click();
  await expect(page.getByRole('heading', { name: `Chào em ${code}` })).toBeVisible();
  await page.locator('#lu').click();
  await page.locator('#go').click(); // luật tự luyện
}

test('Toán 9: sai lần 2 thì dẫn từng bước, đi hết bước mới hiện lời giải', async ({ page, browser }) => {
  const code = `T9-L${Date.now() % 100000}`;
  const pw = await createStudent(browser, code);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await toPracticeList(page, code, pw);
  await page.locator('[data-k="P3"]').click();
  if (await page.locator('#go').isVisible()) await page.locator('#go').click(); // thẻ lý thuyết
  for (let i = 0; i < 2; i++) {
    await page.locator('.cur #i0').fill('(999; 999)');
    await page.locator('#chk').click();
  }
  await expect(page.locator('#stp .stp.cur')).toBeVisible();
  await expect(page.locator('#fb')).not.toContainText('Lời giải:');
  // đi hết các bước: mỗi bước gõ sai hai lần thì máy hiện kết quả bước và cho sang bước sau
  for (let k = 0; k < 30 && !(await page.locator('#nx').isVisible()); k++) {
    const nxt = page.locator('#stp button', { hasText: /Sang bước|Xem lời giải/ });
    if (await nxt.first().isVisible()) {
      await nxt.first().click();
      continue;
    }
    const cur = page.locator('#stp .stp.cur');
    const opt = cur.locator('.opt');
    if (await opt.first().isVisible()) await opt.last().click();
    else await cur.locator('input').first().fill('999');
    await cur.locator('.btn.pri').first().click();
  }
  await expect(page.locator('#fb')).toContainText('Lời giải:');
  await expect(page.locator('#nx')).toBeVisible();
  expect(errors, errors.join('\n')).toEqual([]);
});

test('Toán 9: bài hình dẫn từng bước mở được, thoát giữa chừng rồi làm tiếp đúng bước', async ({
  page,
  browser,
}) => {
  const code = `T9-G${Date.now() % 100000}`;
  const pw = await createStudent(browser, code);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await toPracticeList(page, code, pw);
  await page.locator('[data-g]').first().click();
  await expect(page.getByText(/Bước 1\/\d+/)).toBeVisible();
  // xem đáp án bước 1 bằng gợi ý (ba lần) rồi sang bước 2
  for (let i = 0; i < 3; i++) await page.locator('#g9hn').click();
  await page.locator('#g9nx').click();
  await expect(page.getByText(/Bước 2\/\d+/)).toBeVisible();
  await page.locator('#g9out2').click();
  await expect(page.locator('#g9list')).toContainText('Đang làm dở');
  await page.locator('[data-g]').first().click();
  await expect(page.getByText(/Bước 2\/\d+/)).toBeVisible();
  expect(errors, errors.join('\n')).toEqual([]);
});
