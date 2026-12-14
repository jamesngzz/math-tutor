import { expect, test } from '@playwright/test';

// Bài chẩn đoán Toán 9 ở /toan9/chan-doan: tách hẳn khỏi web Toán 7 (không cần đăng nhập,
// không gọi /api, không có link nào về trang Toán 7). Test này không cần database.
test('toan9: chẩn đoán chạy độc lập, không gọi API Toán 7, không link về trang Toán 7', async ({ page }) => {
  const api: string[] = [];
  page.on('request', (r) => {
    if (new URL(r.url()).pathname.startsWith('/api')) api.push(r.url());
  });
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));

  await page.goto('/toan9/chan-doan');
  await expect(page.getByRole('heading', { name: 'Bài chẩn đoán Toán 9 · Học kỳ I' })).toBeVisible();
  expect(await page.locator('a[href]').count()).toBe(0);

  await page.fill('#nm', 'T9-TEST');
  await page.click('#new');
  // làm 3 câu đầu bằng đáp án đúng (đọc từ hook kiểm thử), rồi bỏ qua một câu
  for (let i = 0; i < 3; i++) {
    const cur = await page.evaluate(() => {
      type Fr = { n: number; d: number };
      type Key = { t: string; v?: Fr | Fr[]; s?: string; a?: Fr };
      const c = (window as unknown as { __t9: { cur: { kind: string; it: { ans: string }; key: Key } } }).__t9
        .cur;
      const f = (z: Fr) => (z.d === 1 ? String(z.n) : `${z.n}/${z.d}`);
      if (c.kind === 'choice') return { choice: c.it.ans };
      const k = c.key;
      if (k.t === 'num') return { text: f(k.v as Fr) };
      if (k.t === 'set')
        return (k.v as Fr[]).length ? { text: (k.v as Fr[]).map(f).join('; ') } : { btn: 'NONE' };
      if (k.t === 'ineq') return { text: `x ${k.s} ${f(k.a as Fr)}` };
      if (k.t === 'pair') return { text: `(${(k.v as Fr[]).map(f).join('; ')})` };
      return { btn: k.t };
    });
    if ('choice' in cur) await page.locator('.opt').filter({ hasText: cur.choice }).first().click();
    else if ('btn' in cur) await page.locator(`.tog[data-b="${cur.btn}"]`).click();
    else await page.fill('#i0', cur.text as string);
    await page.click('#chk');
  }
  await page.click('#skip');
  const logs = await page.evaluate(
    () => (window as unknown as { __t9: { S: { logs: { ok: boolean; skip?: boolean }[] } } }).__t9.S.logs,
  );
  expect(logs.slice(0, 3).every((l) => l.ok)).toBe(true);
  expect(logs[3].skip).toBe(true);
  // tiến độ lưu ở khoá riêng, không đụng khoá của Toán 7
  const keys = await page.evaluate(() => Object.keys(localStorage));
  expect(keys).toContain('t9diag');
  expect(keys).not.toContain('toan7-hk1-v2');
  expect(api).toEqual([]);
  expect(errors).toEqual([]);
});

// Lỗi 14/12: gõ phím vào ô trả lời không ra chữ (onkeydown trả về false → trình duyệt huỷ phím).
// fill() đi vòng qua bàn phím nên test cũ không bắt được: ở đây gõ thật từng phím.
test('toan9: gõ bàn phím vào ô trả lời được, Enter vẫn nộp bài', async ({ page }) => {
  await page.goto('/toan9/chan-doan');
  await page.fill('#nm', 'T9-TEST');
  await page.click('#new');
  const box = page.locator('#i0');
  await box.click();
  await page.keyboard.type('-1,5');
  await expect(box).toHaveValue('-1,5');
  await page.keyboard.press('Backspace');
  await expect(box).toHaveValue('-1,');
  await page.keyboard.type('5');
  await page.keyboard.press('Enter');
  await expect(page.locator('.top .small')).not.toHaveText('1/27');
});
