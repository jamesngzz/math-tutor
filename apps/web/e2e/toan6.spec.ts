import { expect, test, type Browser, type Page } from '@playwright/test';

// Web Toán 6 ở /toan6 (bài chẩn đoán HK1): chị tạo mã T6- ở /chi → em đăng nhập → làm hết bài bằng đáp án đúng
// (đọc qua hook kiểm thử window.__t6) → kết quả báo đúng hết. Tách lớp: mã T6- không vào web Toán 7 / Toán 9,
// mã T9- và mã lớp 7 không vào web Toán 6.

// Giới hạn đăng nhập tính theo IP (10 lần/phút): test này dùng IP riêng để không ăn vào lượt của các test khác.
const IP6 = { 'x-forwarded-for': '10.66.0.6' };
test.use({ extraHTTPHeaders: IP6 });

async function loginChi(page: Page) {
  await page.goto('/chi');
  await page.locator('#em').fill('chi@test.local');
  await page.locator('#pw').fill('matkhau-local');
  await page.locator('#li').click();
  await expect(page.locator('#nc')).toBeVisible();
}
async function createStudent(browser: Browser, code: string) {
  const chi = await browser.newPage();
  await loginChi(chi);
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
}

type Step =
  | { t: 'tb'; bad: boolean; loc: string; type: string }
  | { t: 'end' }
  | { t: 'y'; kind: string; idx: number[]; raw?: string; btn?: string; two?: string[]; order?: string[] };

// Đọc câu đang hiện và đáp án đúng ở dạng em nhập (hook kiểm thử)
const readStep = (page: Page) =>
  page.evaluate((): Step => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- dữ liệu câu đọc từ trang, kiểu tự do
    const c = (window as any).__t6.cur;
    if (c.t === 'tb') return { t: 'tb', bad: c.it.bad, loc: c.it.loc[0], type: c.type };
    if (c.end) return { t: 'end' };
    const y = c.y;
    const keys: string[] = (y.opts || []).map((o: { k: string }) => o.k);
    const sol = c.sol;
    if (y.kind === 'ans') return { t: 'y', kind: 'ans', idx: [], raw: sol.raw, btn: sol.btn };
    if (y.kind === 'two') return { t: 'y', kind: 'two', idx: [], two: sol };
    if (y.kind === 'order') return { t: 'y', kind: 'order', idx: [], order: sol };
    const L: string[] = Array.isArray(sol) ? sol : [sol];
    return { t: 'y', kind: y.kind, idx: L.map((k) => keys.indexOf(k)) };
  });

async function answer(page: Page, s: Step) {
  if (s.t === 'end') return page.locator('#nx').click();
  if (s.t === 'tb') {
    const opts = page.locator('.card .opts').first().locator('.opt');
    if (!s.bad) await opts.nth(0).click();
    else {
      await opts.nth(1).click();
      await page.locator(`.paper [data-p="${s.loc}"]`).click();
      await page.locator('#types .opt').filter({ hasText: s.type }).first().click();
    }
    return page.locator('#chk').click();
  }
  const yc = page.locator('.yc');
  if (s.kind === 'ans') {
    if (s.btn) await yc.locator(`.tog[data-b="${s.btn}"]`).click();
    else await yc.locator('#i0').fill(s.raw!);
  } else if (s.kind === 'two') {
    await yc.locator('#t0').fill(s.two![0]);
    await yc.locator('#t1').fill(s.two![1]);
  } else if (s.kind === 'order') {
    // xếp lại bằng nút "lên" (dùng được bằng bàn phím)
    for (let p = 0; p < s.order!.length; p++) {
      const texts = await yc.locator('.ordi .ot').allTextContents();
      const j = texts.findIndex((t) => t.trim() === s.order![p]);
      for (let k = j; k > p; k--) await yc.locator('.ordi').nth(k).locator('.up').click();
    }
  } else if (s.kind === 'pick') {
    for (const i of s.idx) await yc.locator('.pkb').nth(i).click();
  } else for (const i of s.idx) await yc.locator('.opt').nth(i).click();
  await page.locator('#chk').click();
}

test('Toán 6: làm hết bài chẩn đoán bằng đáp án đúng, tải lại giữa bài vẫn làm tiếp, kết quả đúng hết', async ({
  page,
  browser,
}) => {
  test.setTimeout(240_000);
  const n = Date.now() % 100000;
  const code = `T6-E${n}`;
  const password = await createStudent(browser, code);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));

  // mã T6- không vào được web Toán 7 và Toán 9
  await page.goto('/');
  await page.locator('#code').fill(code);
  await page.locator('#pw').fill(password);
  await page.locator('#go').click();
  await expect(page.locator('#err')).toHaveText('Mã hoặc mật khẩu chưa đúng');
  await page.goto('/toan9');
  await page.locator('#lc').fill(code);
  await page.locator('#lp').fill(password);
  await page.locator('#lf button').click();
  await expect(page.locator('#msg')).toHaveText('Mã hoặc mật khẩu chưa đúng');

  // web Toán 6
  await login6(page, code, password);
  await expect(page.getByRole('heading', { name: `Chào em ${code}` })).toBeVisible();
  await expect(page.locator('#tab-diag')).toBeVisible();
  expect(await page.locator('.tabs .tab').count()).toBe(5);
  expect(await page.locator('a[href]').count()).toBe(0);
  await page.locator('#cta').click();
  await expect(page.getByText('Không dùng máy tính cầm tay.').first()).toBeVisible();
  await page.locator('#new').click();

  let reloaded = false;
  for (let i = 0; i < 200; i++) {
    if (await page.getByRole('heading', { name: 'Kết quả bài chẩn đoán' }).isVisible()) break;
    // máy chậm: câu làm quá 4 giây thì có thể nhận lượt quay giữa bài → "Để sau, làm tiếp"
    if (await page.locator('#ds').isVisible()) await page.locator('#ds').click();
    await expect(page.locator('#chk, #nx').first()).toBeVisible();
    // D-001: trong bài không có dấu đúng/sai
    expect(await page.locator('.okb, .stp.ok, .stp.no').count()).toBe(0);
    const s = await readStep(page);
    await answer(page, s);
    if (i === 6 && !reloaded) {
      // tải lại giữa bài: đăng nhập còn, tiến độ lấy từ máy chủ, làm tiếp đúng câu đang dở
      reloaded = true;
      await page.waitForTimeout(1500);
      const pos = await page.evaluate(
        () => (window as unknown as { __t6: { S: { pos: number } } }).__t6.S.pos,
      );
      await page.reload();
      await expect(page.locator('#cta')).toContainText('Làm tiếp');
      await page.locator('#cta').click();
      const pos2 = await page.evaluate(
        () => (window as unknown as { __t6: { S: { pos: number } } }).__t6.S.pos,
      );
      expect(pos2).toBe(pos);
    }
  }
  await expect(page.getByRole('heading', { name: 'Kết quả bài chẩn đoán' })).toBeVisible();
  // đúng hết: mọi mảnh "chắc", mọi ý Phần 2 "đúng ngay", mọi lời giải Phần 3 "nhận ra đúng"
  expect(await page.locator('.rgrid .dot.ok, .card .dot.ok').count()).toBeGreaterThan(30);
  expect(await page.locator('.rgrid .dot.no, .rgrid .dot.mid, .rgrid .dot.unk').count()).toBe(0);
  expect(await page.locator('.card .dot.sm.no, .card .dot.sm.mid').count()).toBe(0);
  const sum = await page.evaluate(
    () =>
      (
        window as unknown as { __t6: { summary: () => { kc: Record<string, { st: string }> } } }
      ).__t6.summary().kc,
  );
  expect(Object.values(sum).every((r) => r.st === 'ok')).toBe(true);
  expect(Object.keys(sum).length).toBe(22);
  expect(await page.locator('a[href]').count()).toBe(0);

  // tải lại: vẫn xong, trang chủ có nút Xem kết quả
  await page.waitForTimeout(1500);
  await page.reload();
  await expect(page.locator('#cta')).toContainText('Xem kết quả');
  expect(errors, errors.join('\n')).toEqual([]);

  // mã T9- và mã lớp 7 không vào được web Toán 6
  for (const other of [`T9-X${n}`, `E6X${n}`]) {
    const pw = await createStudent(browser, other);
    const ctx = await browser.newContext({ extraHTTPHeaders: IP6 });
    const p = await ctx.newPage();
    await login6(p, other, pw);
    await expect(p.locator('#msg')).toHaveText('Mã hoặc mật khẩu chưa đúng');
    await ctx.close();
  }
});

test('Toán 6: chưa đăng nhập thì API /api/t6 từ chối, trang không gọi API khác', async ({
  page,
  request,
}) => {
  const r = await request.get('/api/t6/me');
  expect(r.status()).toBe(401);
  const s = await request.put('/api/t6/state', { data: { state: {}, baseRev: 0 } });
  expect(s.status()).toBe(401);
  const api: string[] = [];
  page.on('request', (q) => {
    const p = new URL(q.url()).pathname;
    if (p.startsWith('/api')) api.push(p);
  });
  await page.goto('/toan6');
  await expect(page.locator('#lf')).toBeVisible();
  expect(api.every((p) => p.startsWith('/api/t6/'))).toBe(true);
});

// ---------- trò chơi "Đội hình trong mơ" ----------
type G6 = {
  spins: number;
  got: number;
  coll: string[];
  xi: Record<string, string>;
  diagCnt: number;
  hist: unknown[];
};
const game6 = (page: Page) =>
  page.evaluate(() => (window as unknown as { __t6app: { S: { game: G6 } } }).__t6app.S.game);
const saved = (page: Page) => expect(page.locator('#sync .lbl')).toHaveText('Đã lưu', { timeout: 15_000 });

test('Toán 6 · trò chơi: làm 6 câu nghiêm túc → nhận 1 lượt → quay thẻ → xếp vào đội; câu quá nhanh không tính', async ({
  page,
  browser,
}) => {
  test.setTimeout(180_000);
  const code = `T6-G${Date.now() % 100000}`;
  const password = await createStudent(browser, code);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await login6(page, code, password);
  await expect(page.getByRole('heading', { name: `Chào em ${code}` })).toBeVisible();

  // trang chủ: thẻ Đội hình trong mơ (sân nhỏ, số lượt, nút Quay thẻ) + tab Đội hình
  const team = page.locator('.teamc');
  await expect(team.getByRole('heading', { name: 'Đội hình trong mơ' })).toBeVisible();
  await expect(team.locator('.mpitch span')).toHaveCount(11);
  await expect(page.locator('#gspins')).toHaveText('0');
  await expect(page.locator('#gspin')).toBeDisabled();
  await expect(page.locator('#tab-squad')).toBeVisible();

  await page.locator('#cta').click();
  await page.locator('#new').click();
  // câu 1 làm thật nhanh (dưới 4 giây): không được tính
  await answer(page, await readStep(page));
  await expect.poll(async () => (await game6(page)).diagCnt).toBe(0);
  // 6 câu tiếp, mỗi câu làm ≥ 4 giây
  for (let i = 0; i < 40 && !(await page.locator('.ovl').isVisible()); i++) {
    await page.waitForTimeout(4200);
    await answer(page, await readStep(page));
  }
  const ov = page.locator('.ovl');
  await expect(ov.getByRole('heading', { name: 'Em nhận 1 lượt quay!' })).toBeVisible();
  // D-001: thông báo không nói gì về đúng/sai, không lộ điểm
  await expect(ov).not.toContainText(/đúng|sai|điểm/i);
  let g = await game6(page);
  expect(g.diagCnt).toBe(6);
  expect(g.got).toBe(1);
  expect(g.spins).toBe(1);

  // Quay ngay: 3 thẻ, tranh minh hoạ, chọn 1 → vào đội
  await ov.locator('#qn').click();
  await expect(page.locator('.ovl [data-pick]')).toHaveCount(3);
  await expect(page.locator('.ovl')).toContainText('tranh minh hoạ');
  await page.locator('.ovl [data-pick]').first().click();
  await expect(page.locator('.ovl h2')).toContainText('Đã chọn');
  await page.locator('#ok2').click();
  await expect(page.locator('.ovl')).toHaveCount(0);
  // vẫn ở câu đang làm, làm tiếp được
  await expect(page.locator('#chk, #nx').first()).toBeVisible();
  g = await game6(page);
  expect(g.spins).toBe(0);
  expect(g.coll.length).toBe(1);
  expect(Object.values(g.xi)).toEqual(g.coll);
  const name = g.coll[0];
  await saved(page);

  // tab Đội hình: lần đầu xem luật chơi, rồi tới sân
  await page.locator('#tab-squad').click();
  await expect(page.getByRole('heading', { name: 'Trò chơi: Đội hình trong mơ' })).toBeVisible();
  await page.locator('#nx').click();
  await expect(page.getByRole('heading', { name: 'Cách nhận lượt quay' })).toBeVisible();
  await page.locator('#nx').click();
  await expect(page.getByRole('heading', { name: 'Đội hình của em' })).toBeVisible();
  await expect(page.locator('#pitch .slot')).toHaveCount(11);
  await expect(page.locator('#pitch [data-card]')).toHaveCount(1);
  await expect(page.locator('#trate')).not.toHaveText('–');
  await expect(page.getByText('tranh minh hoạ').first()).toBeVisible();
  // kéo cầu thủ về ghế dự bị
  const onPitch = page.locator('#pitch [data-card]');
  const from = (await onPitch.boundingBox())!;
  const to = (await page.locator('#bench').boundingBox())!;
  await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
  await page.mouse.down();
  await page.mouse.move(from.x + 40, from.y + 40, { steps: 4 });
  await page.mouse.move(to.x + 20, to.y + 20, { steps: 8 });
  await page.mouse.up();
  await expect(page.locator('#bench [data-card]')).toHaveCount(1);
  await expect(page.locator('#pitch [data-card]')).toHaveCount(0);
  // bấm thẻ rồi bấm vị trí sáng màu: xếp lại vào sân
  await page.locator('#bench [data-card]').click();
  await expect(page.locator('#pitch .slot.can').first()).toBeVisible();
  await page.locator('#pitch .slot.can').first().click();
  await expect(page.locator(`#pitch [data-card="${name}"]`)).toHaveCount(1);
  await saved(page);

  // tải lại: đội hình còn nguyên (lưu ở máy chủ, trong state lớp 6)
  await page.reload();
  await expect(page.locator('.teamc .mpitch span:not(.e)')).toHaveCount(1);
  await page.locator('#tab-squad').click();
  await expect(page.locator(`#pitch [data-card="${name}"]`)).toHaveCount(1);
  // chỉ dùng khoá localStorage của lớp 6
  const keys = await page.evaluate(() => Object.keys(localStorage));
  expect(keys.every((k) => k.startsWith('t6'))).toBe(true);
  expect(errors, errors.join('\n')).toEqual([]);
});

test('Toán 6 · trò chơi: chị thưởng lượt ở /chi → em lớp 6 nhận; em lớp 7 không thấy gì của lớp 6', async ({
  page,
  browser,
}) => {
  test.setTimeout(90_000);
  const code = `T6-R${Date.now() % 100000}`;
  const password = await createStudent(browser, code);
  await login6(page, code, password);
  await expect(page.locator('#gspins')).toHaveText('0');

  const chi = await browser.newPage();
  await loginChi(chi);
  await chi.locator(`[data-s="${code}"]`).click();
  const answers = ['3', 'Đi học đúng giờ'];
  chi.on('dialog', (d) => d.accept(answers.shift()));
  await chi.locator('#gsp').click();
  await expect(chi.locator('#rm')).toContainText('Đã thưởng +3');
  await chi.close();

  // trang em tự nhận (mỗi phút, và mỗi lần mở trang): tải lại để không phải đợi
  await page.reload();
  await expect(page.locator('#gspins')).toHaveText('3', { timeout: 20_000 });
  await expect(page.locator('#gspin')).toBeEnabled();
  await saved(page);
  // đã báo nhận: không còn lệnh thưởng chờ, tải lại không cộng lần 2
  await expect
    .poll(async () => (await (await page.request.get('/api/t6/grants')).json()).grants.length)
    .toBe(0);
  await page.reload();
  await expect(page.locator('#gspins')).toHaveText('3');
  const g = await game6(page);
  expect(g.got).toBe(3);
  expect(g.hist).toEqual([expect.objectContaining({ n: 3, why: 'Chị thưởng: Đi học đúng giờ' })]);
  // quay ngay từ trang chủ
  await page.locator('#gspin').click();
  await page.locator('.ovl [data-pick]').nth(2).click();
  await page.locator('#ok2').click();
  await expect(page.locator('#gspins')).toHaveText('2');

  // em lớp 7 (mã TEST, seed): API lớp 6 từ chối, trạng thái lớp 7 không có gì của lớp 6
  const ctx7 = await browser.newContext();
  const p7 = await ctx7.newPage();
  await p7.goto('/s/test-token-local-0001');
  await expect(p7.locator('#sdot')).toHaveClass(/\bok\b/, { timeout: 20_000 });
  expect((await p7.request.get('/api/t6/grants')).status()).toBe(401);
  expect((await p7.request.get('/api/t6/me')).status()).toBe(401);
  const me7 = await (await p7.request.get('/api/me')).json();
  expect(JSON.stringify(me7)).not.toContain(code);
  expect(JSON.stringify(me7)).not.toContain('Đi học đúng giờ');
  const gr7 = await (await p7.request.get('/api/grants')).json();
  expect(JSON.stringify(gr7)).not.toContain('Đi học đúng giờ');
  await ctx7.close();
  // và ngược lại: phiên lớp 6 không gọi được API lớp 7
  expect((await page.request.get('/api/grants')).status()).toBe(401);
  expect((await page.request.get('/api/me')).status()).toBe(401);
});

test('Toán 6: làm sai / chưa học hiện chi tiết câu sai và đáp án đúng ở trang kết quả', async ({
  page,
  browser,
}) => {
  test.setTimeout(120_000);
  const code = `T6-W${Date.now() % 100000}`;
  const password = await createStudent(browser, code);
  await login6(page, code, password);
  await page.locator('#cta').click();
  await page.locator('#new').click();

  // câu đầu: nhập sai (gõ '999999' nếu là ô số, hoặc chọn phương án sai nếu trắc nghiệm) rồi bỏ qua phần còn lại
  const firstStep = await readStep(page);
  if (firstStep.t === 'kc' && (firstStep.y.kind === 'ans' || firstStep.y.kind === 'two')) {
    await page.locator('.yc input').first().fill('999999');
    if ((await page.locator('.yc input').count()) > 1) await page.locator('.yc input').nth(1).fill('999999');
    await page.locator('#chk').click();
    if (await page.locator('.yc input').count()) {
      await expect(page.locator('.yc input').first()).toHaveValue('');
    }
  }
  for (let i = 0; i < 120; i++) {
    if (await page.getByRole('heading', { name: 'Kết quả bài chẩn đoán' }).isVisible()) break;
    if (await page.locator('#ds').isVisible()) await page.locator('#ds').click();
    if (await page.locator('#skip').count()) await page.locator('#skip').click();
    else await answer(page, await readStep(page));
  }
  await expect(page.getByRole('heading', { name: 'Kết quả bài chẩn đoán' })).toBeVisible();
  await expect(page.locator('.r8rev')).toContainText('Chi tiết câu làm sai hoặc chưa làm được');
  await expect(page.locator('.r8rev')).toContainText('Đáp án đúng:');
});
