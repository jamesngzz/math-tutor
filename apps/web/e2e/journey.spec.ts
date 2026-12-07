import { expect, test } from '@playwright/test';

const TOKEN = 'test-token-local-0001'; // supabase/seed.sql

test('em mở link riêng → làm bài → dữ liệu về máy chủ; chị thấy trên /chi', async ({ page, browser }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

  await page.goto(`/s/${TOKEN}`);
  await expect(page).toHaveURL(/\/$/);
  // Màn chào của legacy
  await page.locator('#nm').fill('Em test');
  await page.locator('#go').click();
  // Không có lối vào khu chị trên giao diện học sinh
  await expect(page.locator('#tch')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Chị xem' })).toHaveCount(0);
  // Chấm xanh = đã lưu lên máy chủ
  await expect(page.locator('#sdot')).toHaveClass(/\bok\b/, { timeout: 20_000 });
  expect(errors, errors.join('\n')).toEqual([]);

  // Máy thứ hai (trình duyệt khác, cùng link) lấy lại được tiến độ
  const ctx2 = await browser.newContext();
  const p2 = await ctx2.newPage();
  await p2.goto(`/s/${TOKEN}`);
  await expect(p2.locator('#who')).toContainText('Em test', { timeout: 15_000 });
  await ctx2.close();

  // Trang chị: chỉ vào bằng URL, phải đăng nhập
  const chi = await browser.newPage();
  await chi.goto('/chi');
  await chi.locator('#em').fill('chi@test.local');
  await chi.locator('#pw').fill('matkhau-local');
  await chi.locator('#li').click();
  await expect(chi.locator('[data-s="TEST"]')).toBeVisible();
  await expect(chi.locator('.feed')).toContainText('mở web');
});

test('không có link thì không vào được trang em và API', async ({ page, request }) => {
  const r = await page.goto('/');
  expect(r?.status()).toBe(401);
  await expect(page.getByText('Mở bằng link riêng của em')).toBeVisible();
  const api = await request.post('/api/events', { data: { events: [{ k: 'open', t: 1, cid: 'x' }] } });
  expect(api.status()).toBe(401);
});
