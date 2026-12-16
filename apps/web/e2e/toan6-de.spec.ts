import { expect, test, type Browser, type Page } from '@playwright/test';

// Luyện đề Toán 6 (tab "Luyện đề" ở /toan6, de6.js): chị tạo mã T6- → em vào luyện đề → sai lần đầu chỉ báo "xem
// lại" (D-014) → "Để sau" không làm đề thành xong → tải lại trang làm tiếp được → làm hết đề bằng đáp án đúng
// (đọc qua hook kiểm thử window.__t6de) → kết quả theo mảnh + điểm /10 → máy chủ lưu S.de, đề hiện "Đã xong".

const IPD = { 'x-forwarded-for': '10.66.0.16' }; // IP riêng: giới hạn đăng nhập 10 lần/phút/IP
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

type Cur = { id: string; kind: string; sol: unknown } | null;
const readCur = (page: Page) =>
  page.evaluate((): Cur => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- hook kiểm thử, kiểu tự do
    const c = (window as any).__t6de.cur;
    return c ? { id: c.id, kind: c.y.kind, sol: c.sol } : null;
  });

async function fill(page: Page, c: NonNullable<Cur>) {
  const yc = page.locator('.yc');
  const s = c.sol as Record<string, unknown> & string & string[];
  if (c.kind === 'ans') {
    if (s.btn) await yc.locator(`.tog[data-b="${s.btn}"]`).click();
    else await yc.locator('#i0').fill(String(s.raw));
  } else if (c.kind === 'choice')
    await yc.locator(`.opt[data-k="${String(s).replace(/"/g, '\\"')}"]`).click();
  else if (c.kind === 'two') {
    await yc.locator('#t0').fill(String(s[0]));
    await yc.locator('#t1').fill(String(s[1]));
  } else if (c.kind === 'tb') {
    const t = s as unknown as { bad: boolean; loc: string; type: number };
    await yc
      .locator(`.tbv .opt`)
      .nth(t.bad ? 1 : 0)
      .click();
    if (t.bad) {
      await yc.locator(`.paper [data-p="${t.loc}"]`).click();
      await yc.locator('.tbt .opt').nth(t.type).click();
    }
  } else throw new Error('kiểu ý chưa hỗ trợ trong e2e: ' + c.kind);
}
async function closeReward(page: Page) {
  // nhận lượt quay giữa đề: bấm "Để sau, làm tiếp"
  if (await page.locator('.ovl #ds').isVisible()) await page.locator('.ovl #ds').click();
}

test('luyện đề: D-014, Để sau, làm tiếp sau khi tải lại, làm hết đề, kết quả theo mảnh', async ({
  page,
  browser,
}) => {
  test.setTimeout(240_000);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  const code = 'T6-DE' + Date.now().toString(36).slice(-4).toUpperCase();
  const pw = await createStudent(browser, code);
  await login6(page, code, pw);

  await page.locator('#tab-de').click();
  await expect(page.locator('[data-de]')).toHaveCount(4);
  await page.locator('[data-de="D2"]').click();

  // làm đúng tới ý gõ số đầu tiên (ý chọn có thể là "chọn một lần": sai là hiện lời giải ngay, không xem lại)
  let c = (await readCur(page))!;
  while (c.kind !== 'ans') {
    await fill(page, c);
    await page.locator('#chk').click();
    await page.locator('#nx').click();
    await closeReward(page);
    c = (await readCur(page))!;
  }
  // ý gõ số: sai lần đầu → chỉ "xem lại", không hiện lời giải (D-014); làm lại đúng → "đúng sau khi xem lại"
  await page.locator('.yc #i0').fill('123456789');
  await page.locator('#chk').click();
  await expect(page.locator('#fb')).toContainText('Em xem lại');
  await expect(page.locator('#fb')).not.toContainText('Lời giải');
  await fill(page, c);
  await page.locator('#chk').click();
  await expect(page.locator('#fb')).toContainText('sau khi xem lại');
  await page.locator('#nx').click();

  // ý thứ hai: Để sau
  c = (await readCur(page))!;
  const later = c.id;
  await page.locator('#skip').click();

  // tải lại trang giữa đề: tiến độ còn (đã làm 1 · để sau 1)
  await page.waitForTimeout(2500); // chờ lưu (gửi trạng thái có độ trễ)
  await page.reload();
  await expect(page.locator('#cta')).toBeVisible();
  await page.locator('#tab-de').click();
  await expect(page.locator('[data-de="D2"] .pill')).toHaveText('Đang làm');
  await page.locator('[data-de="D2"]').click();

  // làm hết các ý còn lại bằng đáp án đúng
  for (let i = 0; i < 80; i++) {
    await closeReward(page);
    if (await page.locator('.welcome.res').isVisible()) break;
    c = await readCur(page);
    if (!c) break;
    await fill(page, c);
    await page.locator('#chk').click();
    await expect(page.locator('#fb')).toContainText('Đúng');
    await page.locator('#nx').click();
  }
  // còn ý "Để sau" → chưa xong, có nút làm tiếp
  await expect(page.locator('.welcome.res')).toBeVisible();
  await expect(page.locator('#later')).toContainText('1 ý');
  await page.locator('#later').click();
  c = (await readCur(page))!;
  expect(c.id).toBe(later);
  await fill(page, c);
  await page.locator('#chk').click();
  await page.locator('#nx').click();
  await closeReward(page);

  // kết quả: điểm trên thang 10 (ý đầu đúng sau khi xem lại hoặc sai → không đủ 10), có kết quả theo mảnh
  await expect(page.locator('.welcome.res')).toContainText('/ 10 điểm');
  await expect(page.locator('.welcome.res')).not.toContainText('10 / 10');
  await expect(page.locator('.skill').first()).toContainText('Chưa chắc'); // đúng sau khi xem lại: chưa chắc
  await expect(page.locator('#redo')).toBeVisible();

  // máy chủ đã lưu đề xong
  await page.waitForTimeout(2500);
  const st = await page.evaluate(async () => (await (await fetch('/api/t6/me')).json()).state);
  expect(st.de.D2.done).toBeTruthy();
  await page.locator('#m').click();
  await expect(page.locator('[data-de="D2"] .pill')).toHaveText('Đã xong');
  expect(await page.locator('a[href]').count()).toBe(0);
  expect(errors).toEqual([]);
});
