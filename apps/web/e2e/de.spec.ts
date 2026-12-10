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
  await expect(page.locator('[data-de]')).toHaveCount(16); // 15 đề + bộ câu nâng cao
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

type DeItem = { id: string; k: string; ans: string | string[] };
async function deItems(p: Page, n: number): Promise<DeItem[]> {
  return p.evaluate((n) => {
    const w = window as unknown as { __de: { sets: () => Record<string, { items: DeItem[] }> } };
    return w.__de.sets()[n].items.map((x) => ({ id: x.id, k: x.k, ans: x.ans }));
  }, n);
}
async function numRight(p: Page, ans: string | string[]) {
  await typeAnswer(p, String(Array.isArray(ans) ? ans[0] : ans));
  await p.locator('#nx').click();
}
async function eqStep(p: Page, act: string, extra: string | null, val: string) {
  await p.locator(`[data-a="${act}"]`).click();
  if (act === 'move') await p.locator('[data-t="0"]').click();
  if (extra) {
    await p.locator('input.mi').first().click();
    await p.keyboard.type(extra);
    await p.locator('#okn').click();
  }
  await typeAnswer(p, val, '#okr');
}

test('Làm đề 2–15: câu sinh từ đề cương chạy được, câu trùng ở đề sau không hỏi lại', async ({ page }) => {
  test.setTimeout(120_000);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await toHome(page);
  await expect(page.locator('#lamde')).toContainText('Mới');
  await page.locator('#lamde').click();
  await expect(page.locator('[data-de="nc"]')).toContainText('Câu nâng cao');

  // Đề 2: 1a–1d gõ đáp án; 2a x − 7/6 = 1/3; 2b 1/5 + 4/5 · x = 3/4
  await page.locator('[data-de="2"]').click();
  for (const it of (await deItems(page, 2)).slice(0, 4)) await numRight(page, it.ans);
  await expect(page.locator('.eqs div').first()).toContainText('x − 7');
  await eqStep(page, 'move', null, '3/2');
  await page.locator('#nx').click();
  await eqStep(page, 'move', null, '11/20');
  await eqStep(page, 'div', '4/5', '11/16');
  await page.locator('#nx').click();
  await expect(page.locator('.sec')).toContainText('Bài 2 c');

  // Đề 4: 2b chép lại Đề 2 Bài 2b → làm xong 2a là sang thẳng 2c
  await page.locator('#out').click();
  await page.locator('#lamde').click();
  await page.locator('[data-de="4"]').click();
  for (const it of (await deItems(page, 4)).slice(0, 4)) await numRight(page, it.ans);
  await eqStep(page, 'move', null, '5/6');
  await page.locator('#nx').click();
  await expect(page.locator('.sec')).toContainText('Bài 2 c');
  expect(errors, errors.join('\n')).toEqual([]);
});
