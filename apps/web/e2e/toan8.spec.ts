import { expect, test, type Browser, type Page } from '@playwright/test';

// Web Toán 8 (/toan8, 17/12): chị tạo mã T8- → em đăng nhập → bài chẩn đoán dò gốc: không báo đúng/sai (D-001),
// "Em chưa làm được" → máy dò xuống nền lớp 7 → kết quả "Cần ôn trước" + "Kiến thức nền lớp 7" → máy chủ lưu S.d8,
// tải lại trang thấy "Xem kết quả". Mã T6- không vào được /toan8.

const IPD = { 'x-forwarded-for': '10.66.0.18' }; // IP riêng: giới hạn đăng nhập 10 lần/phút/IP
test.use({ extraHTTPHeaders: IPD });

async function createStudent(browser: Browser, code: string) {
  const chi = await browser.newPage();
  await chi.goto('/chi');
  await chi.locator('#em').fill('chi@test.local');
  await chi.locator('#pw').fill('matkhau-local');
  await chi.locator('#li').click();
  await expect(chi.locator('#nc')).toBeVisible();
  await chi.locator('#nc').fill(code);
  await chi.locator('#add').click();
  const pwBox = chi.locator('b[style*="letter-spacing"]');
  await expect(pwBox).toHaveText(/^\d{6}$/);
  const password = (await pwBox.textContent())!.trim();
  await chi.close();
  return password;
}
async function login8(page: Page, code: string, password: string) {
  await page.goto('/toan8');
  await page.locator('#lc').fill(code);
  await page.locator('#lp').fill(password);
  await page.locator('#lf button').click();
  await expect(page.locator('#cta')).toBeVisible();
}

test('toán 8: em mất gốc bấm "chưa làm được" → dò nền lớp 7 → kết quả lưu lên máy chủ', async ({
  browser,
  page,
}) => {
  test.setTimeout(120_000);
  const code = 'T8-E' + String(Date.now()).slice(-5);
  const pw = await createStudent(browser, code);
  await login8(page, code, pw);
  await page.locator('#cta').click();
  await page.locator('#go').click();
  // câu đầu: gõ "xy" rồi Enter → sang câu sau ô nhập phải trống, và không có chữ đúng/sai nào
  await page.locator('.yc input').first().fill('xy');
  await page.locator('.yc input').first().press('Enter');
  await expect(page.locator('body')).not.toContainText('Chưa đúng');
  if (await page.locator('.yc input').count()) {
    await expect(page.locator('.yc input').first()).toHaveValue('');
  }
  for (let i = 0; i < 80 && !(await page.locator('#home').count()); i++) {
    await page.locator('#idk').click();
  }
  await expect(page.locator('h1')).toContainText('Em đã làm xong');
  await expect(page.locator('.r8c.no').first()).toContainText('D1');
  await expect(page.locator('body')).toContainText('Kiến thức nền lớp 7');
  await expect(page.locator('.r8rev')).toContainText('Em trả lời: xy');
  await expect(page.locator('.r8rev')).toContainText('Đáp án đúng:');
  await page.waitForTimeout(2500);
  await page.reload();
  await expect(page.locator('#cta')).toContainText('Xem kết quả');
  await page.locator('#cta').click();
  await expect(page.locator('.r8rev')).toContainText('Em trả lời: xy');

  // trang chị (/chi) thấy học sinh lớp 8: Bài chẩn đoán lớp 8 xong, số câu và từng câu trả lời
  const chi = await browser.newPage();
  await chi.goto('/chi');
  await chi.locator('#em').fill('chi@test.local');
  await chi.locator('#pw').fill('matkhau-local');
  await chi.locator('#li').click();
  await expect(chi.locator(`[data-s="${code}"]`)).toBeVisible();
  await chi.locator(`[data-s="${code}"]`).click();
  await expect(chi.locator('.kpi')).toContainText('Bài chẩn đoán lớp 8');
  await expect(chi.locator('.kpi')).toContainText('Xong');
  await expect(chi.locator('.kpi')).toContainText('Kết quả dò gốc');
  await expect(chi.locator('table')).toContainText('D1 ·');

  // mô phỏng rời tab & quay lại ở trang em → kiểm tra /chi/theo-doi hiển thị số lần rời tab của lớp 8
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' });
    document.dispatchEvent(new Event('visibilitychange'));
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => false });
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'visible' });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await page.waitForTimeout(4500); // đợi flush sự kiện
  await chi.goto(`/chi/theo-doi?em=${encodeURIComponent(code)}`);
  await expect(chi.locator('.kpi')).toContainText(/Rời tab[12] lần/);
  await chi.close();
});

test('mã lớp khác không vào được /toan8', async ({ browser, page }) => {
  const code = 'T6-X' + String(Date.now()).slice(-5);
  const pw = await createStudent(browser, code);
  await page.goto('/toan8');
  await page.locator('#lc').fill(code);
  await page.locator('#lp').fill(pw);
  await page.locator('#lf button').click();
  await expect(page.locator('#msg')).toContainText('chưa đúng');
});
