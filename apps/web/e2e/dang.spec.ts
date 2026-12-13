import { expect, test, type Page } from '@playwright/test';

const LINK = '/s/test-token-local-0001'; // supabase/seed.sql

async function toHome(p: Page) {
  await p.goto(LINK);
  if (await p.locator('#nm').isVisible()) await p.locator('#go').click();
  for (let i = 0; i < 20 && !(await p.locator('#lamdang').isVisible()); i++) {
    const next = p.locator('#app .btn.pri').first();
    if (await next.isVisible()) await next.click({ timeout: 3000 }).catch(() => {});
    else await p.waitForTimeout(300);
  }
  await expect(p.locator('#lamdang')).toBeVisible();
}

test('Luyện theo dạng: chọn dạng, làm câu, tiến độ và mức nắm lưu lên máy chủ', async ({ page }) => {
  test.setTimeout(90_000);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await toHome(page);
  await page.locator('#lamdang').click();
  await expect(page.locator('h1')).toHaveText('Luyện theo dạng đề thi');
  for (const name of [
    'Thực hiện phép tính',
    'Tìm x từng bước',
    'Biểu đồ đoạn thẳng',
    'Hình học',
    'Câu nâng cao',
  ]) {
    await expect(page.locator('[data-dang]', { hasText: name })).toHaveCount(1);
  }
  await page.locator('[data-dang="TINH"]').click();
  await expect(page.locator('.sec')).toContainText('Thực hiện phép tính, tính nhanh');
  await expect(page.locator('.sec')).toContainText('còn');
  const inp = page.locator('input.mi').first();
  await inp.click();
  await page.keyboard.type('123');
  await page.locator('#chk').click();
  await page.waitForTimeout(2600);
  const me = await (await page.request.get('/api/me')).json();
  expect(me.logs.some((l: { m: string }) => l.m === 'dang')).toBe(true);
  // quay lại menu: câu vừa sai vẫn đang làm (chưa xong) nên chưa tính "đã làm"; mở dạng khác được
  await page.goto('/');
  await page.locator('#lamdang').click();
  await page.locator('[data-dang="BD_DOAN"]').click();
  await expect(page.locator('svg').first()).toBeVisible(); // biểu đồ đoạn thẳng vẽ được
  // sau khi tải lại trang, lần lưu đầu có thể bị 409 (lệch số phiên bản do lần gửi lúc đóng trang trước): trang gửi lại
  await expect
    .poll(async () => (await (await page.request.get('/api/me')).json()).state?.dang?.cur, {
      timeout: 20_000,
    })
    .toBe('BD_DOAN');
  const me2 = await (await page.request.get('/api/me')).json();
  expect('learn' in me2.state).toBe(true);
  expect(errors, errors.join('\n')).toEqual([]);
});
