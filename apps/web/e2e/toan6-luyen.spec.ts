import { expect, test, type Browser, type Page } from '@playwright/test';

// Tự luyện theo dạng Toán 6 (tab "Tự luyện" ở /toan6, luyen6.js): chị tạo mã T6- → em đọc luật → vào một dạng →
// sai lần đầu chỉ báo "xem lại" (D-014) → sai lần hai được dẫn từng bước → làm đúng ngay các câu mới (đáp án đọc qua
// hook kiểm thử window.__t6luyen) tới "Gần thạo" → máy chủ lưu S.learn, tải lại trang vẫn giữ độ chắc và câu đã gặp.

const IPD = { 'x-forwarded-for': '10.66.0.17' }; // IP riêng: giới hạn đăng nhập 10 lần/phút/IP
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
async function login6(page: Page, code: string, password: string) {
  await page.goto('/toan6');
  await page.locator('#lc').fill(code);
  await page.locator('#lp').fill(password);
  await page.locator('#lf button').click();
  await expect(page.locator('#cta')).toBeVisible();
}

test('tự luyện lớp 6: xem lại, dẫn từng bước, gần thạo, lưu lên máy chủ', async ({ browser, page }) => {
  test.setTimeout(120_000);
  const code = 'T6-LU' + String(Date.now()).slice(-4);
  const pw = await createStudent(browser, code);
  await login6(page, code, pw);
  await page.locator('#tab-luyen').click();
  await page.locator('#go').click();
  await expect(page.locator('.skrow').first()).toBeVisible();

  // một dạng mà mọi câu chỉ có ô gõ, câu cuối có bước dẫn
  const id: string = await page.evaluate(() => {
    const items = (
      window as unknown as { __t6luyen: { items: Record<string, { ys: { kind: string }[] }[]> } }
    ).__t6luyen.items;
    return Object.keys(items).find(
      (k) => items[k].length >= 5 && items[k].every((x) => x.ys.every((y) => y.kind === 'ans')),
    )!;
  });
  await page.evaluate(
    (k) => (window as unknown as { __t6luyen: { practice: (k: string) => void } }).__t6luyen.practice(k),
    id,
  );
  const input = page.locator('#ys .cur input').first();

  // câu 1: sai hai lần → D-014 rồi dẫn từng bước (hoặc lời giải nếu câu không có bước)
  await input.fill('987654');
  await page.locator('#chk').click();
  await expect(page.locator('#ys .cur .fb')).toContainText('xem lại');
  await input.fill('987653');
  await page.locator('#chk').click();
  await expect(page.locator('#ys .nob').first()).toContainText('Chưa đúng');
  // đi hết các bước bằng đáp án đúng (nếu có bước)
  for (let i = 0; i < 6 && (await page.locator('.stps .stp.cur').count()); i++) {
    const step = await page.evaluate((i2) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any -- hook kiểm thử
      const s = (window as any).__t6luyen.cur.item.steps[i2];
      return { kind: s.kind, ans: s.ans };
    }, i);
    const st = page.locator('.stps .stp.cur');
    if (step.kind === 'two') {
      const vals = Array.isArray(step.ans) ? step.ans : String(step.ans).split(';');
      await st.locator('input').nth(0).fill(String(vals[0]).trim());
      await st.locator('input').nth(1).fill(String(vals[1]).trim());
    } else if (await st.locator('input').count()) {
      await st.locator('input').first().fill(String(step.ans));
    } else {
      await st.locator(`.opt[data-k="${String(step.ans).replace(/"/g, '\\"')}"]`).click();
    }
    await st.locator('.sact button').click();
  }
  const ny = page.locator('#ny');
  if (await ny.count()) await ny.click();
  await page.locator('#nx').click();

  // các câu sau: đúng ngay tới "Gần thạo"
  let reached = false;
  for (let k = 0; k < 5 && !reached; k++) {
    const answers: string[] = await page.evaluate(() =>
      (
        window as unknown as { __t6luyen: { cur: { item: { ys: { ans: string }[] } } } }
      ).__t6luyen.cur.item.ys.map((y) => String(y.ans)),
    );
    for (const a of answers) {
      await page.locator('#ys .cur input').first().fill(a);
      await page.waitForTimeout(4200); // ≥ 4 giây: câu làm nghiêm túc
      await page.locator('#chk').click();
    }
    await page.locator('#nx').click();
    reached = /Gần thạo/.test(await page.locator('h1').first().innerText());
  }
  expect(reached).toBe(true);

  // máy chủ đã lưu: tải lại trang vẫn giữ
  await page.waitForTimeout(2500);
  await page.reload();
  await expect(page.locator('#cta')).toBeVisible();
  const st = await page.evaluate((k) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- hook kiểm thử
    const S = (window as any).__t6app.S;
    return { pend: !!S.learn.sk[k].pend, seen: Object.keys(S.learn.seen).length };
  }, id);
  expect(st.pend).toBe(true);
  expect(st.seen).toBeGreaterThanOrEqual(3);
  await page.locator('#tab-luyen').click();
  await expect(page.locator(`.skrow[data-k="${id}"]`)).toContainText('Gần thạo');
});
