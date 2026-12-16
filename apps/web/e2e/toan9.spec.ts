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
      const y = (
        window as unknown as {
          __t9: { cur: { y: { kind: string; ans: string; raw: string; choices: string[] } } };
        }
      ).__t9.cur.y;
      if (y.kind === 'choice') return { pick: y.choices.indexOf(y.ans) };
      if (y.raw === 'NONE' || y.raw === 'UNDEF') return { btn: y.raw };
      return { text: y.raw };
    });
    if ('pick' in cur) await page.locator('.opt').nth(cur.pick).click();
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
  // Enter đã nộp: câu trả lời được ghi (số thứ tự câu có thể giữ nguyên nếu máy hỏi lại câu khác cùng mảnh — D-001)
  await expect
    .poll(() =>
      page.evaluate(() => (window as unknown as { __t9: { S: { logs: unknown[] } } }).__t9.S.logs.length),
    )
    .toBe(1);
});

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- dữ liệu câu hỏi đọc từ trang, kiểu tự do
type Loose = any;

// Thiết kế lại 14/12: đi hết bài chẩn đoán (câu từ ngân hàng soạn sẵn), làm đúng hết thì kết quả phải báo đúng hết.
test('toan9: làm hết bài chẩn đoán mới, đúng hết, kết quả đúng hết, không lỗi trang', async ({ page }) => {
  test.setTimeout(120_000);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/toan9/chan-doan');
  await page.fill('#nm', 'T9-TEST');
  await page.click('#new');
  for (let step = 0; step < 80; step++) {
    if (await page.locator('h1', { hasText: 'Kết quả bài chẩn đoán' }).isVisible()) break;
    if (await page.locator('#nx').isVisible()) {
      await page.click('#nx');
      continue;
    }
    const a = await page.evaluate(() => {
      const c = (window as unknown as { __t9: { cur: Loose } }).__t9.cur;
      if (c.t === 'tb')
        return {
          tb: { bad: c.it.bad, loc: c.it.bad ? c.it.loc[0] : null, type: c.it.bad ? c.it.type : null },
        };
      // Phần 1 và Phần 2: mỗi ý mang sẵn đáp án đúng như em gõ (raw) từ ngân hàng câu
      const y = c.y;
      if (y.kind === 'choice') return { pick: y.choices.indexOf(y.ans) };
      if (y.kind === 'two')
        return {
          two: String(y.raw)
            .replace(/^\(|\)$/g, '')
            .split(';')
            .map((z: string) => z.trim()),
        };
      if (y.raw === 'NONE' || y.raw === 'UNDEF') return { btn: y.raw };
      return { text: String(y.raw) };
    });
    if ('tb' in a) {
      const t = a.tb as { bad: boolean; loc: string; type: number };
      await page
        .locator('.opts')
        .first()
        .locator('.opt')
        .nth(t.bad ? 1 : 0)
        .click();
      if (t.bad) {
        await page.locator(`.paper [data-p="${t.loc}"]`).click();
        await page.locator('#types .opt').nth(t.type).click();
      }
    } else if ('pick' in a)
      await page
        .locator('.opt')
        .nth(a.pick as number)
        .click();
    else if ('btn' in a) await page.locator(`.tog[data-b="${a.btn}"]`).first().click();
    else if ('two' in a) {
      const v = a.two as string[];
      await page.fill('#t0', v[0]!);
      await page.fill('#t1', v[1]!);
    } else await page.fill('#i0', a.text as string);
    await page.click('#chk');
  }
  await expect(page.locator('h1')).toHaveText('Kết quả bài chẩn đoán');
  const logs = await page.evaluate(
    () =>
      (window as unknown as { __t9: { S: { logs: { ok: boolean; p: string; k: string; a?: unknown }[] } } })
        .__t9.S.logs,
  );
  const wrong = logs.filter((l) => !l.ok);
  expect(wrong, JSON.stringify(wrong)).toEqual([]);
  expect(logs.filter((l) => l.p === 'tb').length).toBe(7);
  expect(errors).toEqual([]);
});

// Lỗi 15/12: trang chẩn đoán độc lập đọc bài đã lưu bằng mã phiên bản cũ nên tải lại trang là mất bài.
test('toan9: chẩn đoán độc lập tải lại trang vẫn làm tiếp được', async ({ page }) => {
  await page.goto('/toan9/chan-doan');
  await page.fill('#nm', 'T9-TEST');
  await page.click('#new');
  await page.locator('#skip').click(); // ghi một câu "chưa học"
  await page.reload();
  await expect(page.locator('#go')).toContainText('Làm tiếp');
});
