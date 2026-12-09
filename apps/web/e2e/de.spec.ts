import { expect, test, type Page } from '@playwright/test';

const LINK = '/s/test-token-local-0001'; // supabase/seed.sql

async function toHome(p: Page) {
  await p.goto(LINK);
  if (await p.locator('#nm').isVisible()) {
    await expect(p.locator('#nm')).toHaveValue('TEST'); // ô tên điền sẵn mã, khoá lại
    await p.locator('#go').click();
  }
  for (let i = 0; i < 20 && !(await p.locator('#lamde').isVisible()); i++) {
    const next = p.locator('#app .btn.pri').first();
    if (await next.isVisible()) await next.click({ timeout: 3000 }).catch(() => {});
    else await p.waitForTimeout(300);
  }
  await expect(p.locator('#lamde')).toBeVisible();
}
async function typeAnswer(p: Page, v: string, btn = '#chk') {
  const inp = p.locator('input.mi').first();
  await inp.click();
  await p.keyboard.type(v);
  await p.locator(btn).click();
}

test('Làm đề 1: làm đúng ngay, sai thì được dẫn từng bước, tìm x giữ số như đề, làm tiếp sau khi tải lại', async ({
  page,
}) => {
  test.setTimeout(90_000);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await toHome(page);
  await page.locator('#lamde').click();
  await expect(page.locator('h1')).toHaveText('Làm đề ôn thi học kỳ I');
  await expect(page.locator('[data-de]')).toHaveCount(1);
  await page.locator('[data-de="1"]').click();

  // 1a: đúng ngay
  await expect(page.locator('.sec')).toContainText('Đề 1 · Bài 1 a');
  await typeAnswer(page, '-15/8');
  await expect(page.locator('#fb')).toContainText('Đúng rồi');
  await page.locator('#nx').click();

  // 1b: sai 2 lần → lời giải → dẫn từng bước 10, −1, 9
  await expect(page.locator('.sec')).toContainText('Bài 1 b');
  await typeAnswer(page, '8');
  await expect(page.locator('#fb')).toContainText('Gợi ý');
  await page.locator('input.mi').first().fill('');
  await typeAnswer(page, '7');
  await page.locator('#nx').click();
  for (const [i, v] of [
    ['1/3', '10'],
    ['2/3', '-1'],
    ['3/3', '9'],
  ] as const) {
    await expect(page.locator('.sec')).toContainText(`làm từng bước ${i}`);
    await typeAnswer(page, v);
    await page.locator('#nx').click();
  }

  // 1c, 1d: bỏ qua nhanh bằng đáp án đúng
  for (const v of ['9', '-4/5']) {
    await typeAnswer(page, v);
    await page.locator('#nx').click();
  }

  // 2a: x + 3/2 = 2,5 — hiện đúng "2,5" như đề
  await expect(page.locator('.eqs div').first()).toContainText('= 2,5');
  await page.locator('[data-a="move"]').click();
  await page.locator('[data-t="0"]').click();
  await typeAnswer(page, '1', '#okr');
  await expect(page.locator('.eqs div').first()).toContainText('= 2,5'); // màn tổng kết vẫn giữ số như đề
  await page.locator('#nx').click();
  await expect(page.locator('.sec')).toContainText('Bài 2 b');

  // Tải lại trang → làm tiếp từ câu 2b
  await page.waitForTimeout(2500);
  await page.reload();
  await page.locator('#lamde').click();
  await expect(page.locator('[data-de="1"]')).toContainText('Đang làm');
  await page.locator('[data-de="1"]').click();
  await expect(page.locator('.sec')).toContainText('Bài 2 b');
  await expect(page.locator('.eqs div').first()).toContainText('+ 3x');

  // Máy chủ đã ghi các câu làm đề
  const me = await (await page.request.get('/api/me')).json();
  const de = me.logs.filter((l: { m: string }) => l.m === 'de');
  expect(de.map((l: { id: string }) => l.id)).toEqual(
    expect.arrayContaining(['DE1-1a', 'DE1-1b', 'DE1-1b-b1', 'DE1-1b-b3', 'DE1-2a-act', 'DE1-2a-val']),
  );
  expect(me.state.de['1'].pos).toBe(5);
  expect(me.state.de['1'].res['DE1-1a'].first).toBe(true);
  expect(me.state.de['1'].res['DE1-1b'].steps).toBe(true);
  expect(errors, errors.join('\n')).toEqual([]);
});
