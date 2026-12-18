import fs from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';
import { buildMathDashboard, type DashboardStudent } from '../lib/math-dashboard';

const students: DashboardStudent[] = [6, 7, 8, 9].map((g) => ({
  id: `s${g}`,
  code: `T${g}-01`,
  class_id: null,
  active: true,
}));
const now = Date.now();
const data = {
  ...buildMathDashboard(
    students,
    [],
    [
      {
        id: 1,
        studentId: 's6',
        kind: 't6_log',
        sid: 's1',
        t: now - 1000,
        p: { id: 'q1', ok: true, sk: 'N1' },
      },
    ],
    now,
    7,
  ),
  labels: {},
  coverage: { truncated: false, events: 1, maxEvents: 40000 },
};

test('teacher dashboard aggregates all four grades, filters and opens details', async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem(
      'chi-auth',
      JSON.stringify({ at: 'test', rt: 'test', exp: Date.now() + 3600_000, email: 'chi@test.local' }),
    ),
  );
  await page.route('**/api/chi/tong-hop?**', (r) => r.fulfill({ json: data }));
  await page.goto('/chi/tong-hop');
  await expect(page.getByRole('heading', { name: 'Tổng hợp các lớp Toán' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'T6-01', exact: true }).first()).toBeVisible();
  await page.locator('[data-grade="6"]').click();
  await expect(page.getByRole('button', { name: 'T7-01', exact: true })).toHaveCount(0);
  await page.getByRole('button', { name: 'T6-01', exact: true }).first().click();
  await expect(page.locator('#detail')).toContainText('T6-01 · Toán 6');
  await expect(page.locator('#detail a')).toHaveAttribute('href', '/chi/theo-doi?em=T6-01');
  await page.getByRole('button', { name: 'Tất cả các lớp', exact: true }).click();
  await expect(page.getByRole('button', { name: 'T9-01', exact: true })).toBeVisible();
});

test('polls after 15 seconds, preserves filters and keeps stale data on errors', async ({ page }) => {
  await page.clock.install();
  await page.addInitScript(() =>
    localStorage.setItem('chi-auth', JSON.stringify({ at: 'test', exp: Date.now() + 3600_000 })),
  );
  let calls = 0;
  await page.route('**/api/chi/tong-hop?**', (r) => {
    calls++;
    return calls < 3
      ? r.fulfill({ json: data })
      : r.fulfill({ status: 500, json: { error: { message: 'Tạm mất kết nối' } } });
  });
  await page.goto('/chi/tong-hop');
  await expect(page.locator('[data-grade="8"]')).toBeVisible();
  await page.locator('[data-grade="8"]').click();
  await page.clock.fastForward(15000);
  await expect.poll(() => calls).toBe(2);
  await expect(page.locator('[data-grade="8"]')).toHaveClass(/active/);
  await page.clock.fastForward(15000);
  await expect(page.locator('#status')).toContainText('Đang giữ dữ liệu');
  await expect(page.locator('[data-grade="8"]')).toBeVisible();
});

test('unauthenticated users see only the login and no dashboard', async ({ page, request }) => {
  await page.goto('/chi/tong-hop');
  await expect(page.getByRole('button', { name: 'Đăng nhập', exact: true })).toBeVisible();
  await expect(page.locator('#controls')).toBeHidden();
  const response = await request.get('/api/chi/tong-hop');
  expect(response.status()).toBe(401);
});

test('standalone adapter contains no service key or raw data embedded', () => {
  const html = fs.readFileSync(path.resolve('legacy-adapters/tong-hop.html'), 'utf8');
  expect(html).not.toContain('SUPABASE_SERVICE_ROLE_KEY');
  expect(html).toContain('role="status"');
  expect(html).toContain('15000');
});
