// node --test toan6/web/test-game.mjs : trò chơi "Đội hình trong mơ" của web Toán 6 (logic thuần + gộp trạng thái)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import {
  GAME6,
  G0,
  gameOf,
  PLAYERS,
  PBY,
  SLOTS,
  teamRating,
  goalReached,
  diagUnit,
  diagLeft,
  diagFinished,
  applyGrants,
  startSpin,
  pickCard,
  skipSpin,
  placeCard,
  toBench,
  chooseGift,
  mergeGame,
} from './src/game6.js';
import { mergeT6 } from './src/merge6.js';

const legacy = fs.readFileSync(
  fileURLToPath(new URL('../../legacy/toan7/src/game.js', import.meta.url)),
  'utf8',
);

test('dữ liệu thẻ giống hệt lớp 7 (danh sách cầu thủ, luật thưởng, quà)', () => {
  const raw = legacy.match(/const P_RAW=`([^`]*)`/)[1];
  const names = raw
    .split(';')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => s.split('|').slice(0, 4).join('|'));
  assert.deepEqual(
    PLAYERS.map((p) => [p.pos, p.name, p.nat, p.ovr].join('|')),
    names,
  );
  assert.match(legacy, /GOAL:90,DIAG_PER:6,[^}]*MIN_MS:4000/);
  for (const x of GAME6.GIFTS) assert.ok(legacy.includes(`'${x}'`), x);
  assert.equal(GAME6.GOAL, 90);
  assert.equal(GAME6.DIAG_PER, 6);
  assert.equal(GAME6.MIN_MS, 4000);
});

test('luật thưởng: mỗi 6 câu làm nghiêm túc (≥ 4 giây) +1, câu quá nhanh và câu hỏi lại không tính', () => {
  const g = G0();
  const got = [];
  for (let i = 0; i < 5; i++) got.push(diagUnit(g, { ms: 4000 }));
  assert.deepEqual(got, [0, 0, 0, 0, 0]);
  assert.equal(diagLeft(g), 1);
  assert.equal(diagUnit(g, { ms: 3999 }), 0, 'dưới 4 giây');
  assert.equal(diagUnit(g, { ms: 90000, retry: true }), 0, 'câu hỏi lại');
  assert.equal(diagUnit(g, { ms: NaN }), 0);
  assert.equal(diagUnit(g, {}), 0);
  assert.equal(g.diagCnt, 5);
  assert.equal(diagUnit(g, { ms: 4000 }), 1);
  assert.equal(g.spins, 1);
  assert.equal(g.got, 1);
  assert.equal(g.hist.length, 1);
  assert.equal(g.hist[0].why, '6 câu bài chẩn đoán');
  for (let i = 0; i < 6; i++) diagUnit(g, { ms: 5000 });
  assert.equal(g.got, 2);
});

test('D-001: lượt quay không phụ thuộc đúng/sai (cùng chuỗi thời gian → cùng số lượt)', () => {
  const run = (okOf) => {
    const g = G0();
    for (let i = 0; i < 30; i++)
      diagUnit(g, { ms: 3000 + (i % 4) * 1000, ok: okOf(i), e: okOf(i) ? [] : ['X'] });
    diagFinished(g, 1);
    return [g.got, g.diagCnt, g.hist.map((h) => h.why)];
  };
  const allRight = run(() => true);
  assert.deepEqual(
    run(() => false),
    allRight,
  );
  assert.deepEqual(
    run((i) => i % 3 === 0),
    allRight,
  );
  assert.equal(diagUnit.length, 1, 'diagUnit chỉ nhận { ms, retry } (+ now), không nhận kết quả chấm');
});

test('làm xong bài: +1 lượt, chỉ một lần', () => {
  const g = G0();
  assert.equal(diagFinished(g, 10), 1);
  assert.equal(diagFinished(g, 20), 0);
  assert.equal(g.got, 1);
});

test('chị thưởng: mỗi lần thưởng cộng một lần, nhớ mã', () => {
  const g = G0();
  const gs = [
    { id: 'a', n: 2, reason: 'chăm' },
    { id: 'b', n: 1, reason: 'đúng giờ' },
  ];
  assert.equal(applyGrants(g, gs, 5), 3);
  assert.equal(applyGrants(g, gs, 6), 0);
  assert.deepEqual(g.grantIds, ['a', 'b']);
  assert.equal(g.spins, 3);
  assert.equal(g.hist[0].why, 'Chị thưởng: chăm');
});

test('quay thẻ: cần lượt, 3 thẻ khác nhau và chưa có, chọn thì vào đội đúng nhóm vị trí', () => {
  const g = G0();
  assert.equal(startSpin(g), null);
  g.spins = 2;
  g.got = 2;
  let k = 0;
  const rnd = () => ((k = (k * 7 + 3) % 97), k / 97);
  const a = startSpin(g, rnd);
  assert.equal(a.length, 3);
  assert.equal(new Set(a).size, 3);
  assert.equal(g.spins, 1);
  assert.equal(g.used, 1);
  assert.equal(startSpin(g, rnd), a, 'lượt đang mở dở không quay lại');
  assert.equal(g.spins, 1);
  const r = pickCard(g, 1);
  assert.equal(r.name, a[1]);
  assert.deepEqual(g.coll, [a[1]]);
  assert.ok(r.slot);
  assert.equal(g.xi[r.slot], a[1]);
  assert.equal(g.pending, null);
  const b = startSpin(g, rnd);
  assert.ok(!b.includes(a[1]), 'không ra lại cầu thủ đã có');
  assert.deepEqual(skipSpin(g), b);
  assert.equal(g.spins, 0);
});

test('xếp đội: sai nhóm vị trí bị từ chối, đổi chỗ, về ghế dự bị; đủ 11 + chỉ số ≥ 90 mới được chọn quà', () => {
  const g = G0();
  g.coll = ['Messi', 'Alisson'];
  assert.match(placeCard(g, 'Alisson', 'ST'), /thủ môn/);
  assert.equal(placeCard(g, 'Alisson', 'GK'), '');
  assert.equal(placeCard(g, 'Kane', 'ST'), 'Không xếp được cầu thủ này.', 'chưa có trong bộ sưu tập');
  assert.equal(placeCard(g, 'Messi', 'RW'), '');
  assert.equal(placeCard(g, 'Messi', 'LW'), '');
  assert.deepEqual(g.xi, { GK: 'Alisson', LW: 'Messi' });
  assert.ok(toBench(g, 'Messi'));
  assert.deepEqual(g.xi, { GK: 'Alisson' });
  assert.equal(chooseGift(g, 0), null, 'chưa đủ 11 người');
  // đội 11 người chỉ số thấp: chưa được quà
  const low = (grp) => PLAYERS.filter((p) => grpOf(p) === grp && p.ovr < 75).map((p) => p.name);
  const grpOf = (p) =>
    ({ GK: 'GK', CB: 'DEF', LB: 'DEF', RB: 'DEF', CDM: 'MID', CM: 'MID', CAM: 'MID' })[p.pos] || 'ATT';
  const fill = (pickName) => {
    const h = G0();
    const used = new Set();
    for (const [id, grp] of SLOTS) {
      const n = pickName(grp).find((x) => !used.has(x));
      used.add(n);
      h.coll.push(n);
      h.xi[id] = n;
    }
    return h;
  };
  const weak = fill(low);
  assert.equal(teamRating(weak).n, 11);
  assert.ok(teamRating(weak).r < 90);
  assert.equal(goalReached(weak), false);
  assert.equal(chooseGift(weak, 1), null);
  const strong = fill((grp) =>
    PLAYERS.filter((p) => grpOf(p) === grp)
      .sort((x, y) => y.ovr - x.ovr)
      .map((p) => p.name),
  );
  assert.ok(teamRating(strong).r >= 90);
  assert.equal(chooseGift(strong, 1, 7).name, 'Quả bóng đá');
  assert.equal(chooseGift(strong, 2), null, 'chỉ chọn một lần');
  assert.ok(PBY.Messi);
});

test('gộp trò chơi: hợp lịch sử nhận, hợp cầu thủ, đội hình giữ bên đang dùng và điền ô trống', () => {
  const base = {
    ...G0(),
    got: 2,
    used: 1,
    spins: 1,
    hist: [
      { t: 1, n: 1, why: 'x' },
      { t: 2, n: 1, why: 'y' },
    ],
  };
  const a = {
    ...base,
    got: 3,
    spins: 1,
    used: 2,
    hist: [...base.hist, { t: 3, n: 1, why: 'A' }],
    coll: ['Messi', 'Alisson'],
    xi: { GK: 'Alisson', RW: 'Messi' },
    grantIds: ['g1'],
  };
  const b = {
    ...base,
    got: 4,
    spins: 3,
    used: 1,
    hist: [...base.hist, { t: 4, n: 2, why: 'Chị thưởng: B' }],
    coll: ['Messi', 'Kane', 'Courtois'],
    xi: { GK: 'Courtois', ST: 'Kane', LW: 'Messi' },
    grantIds: ['g2'],
    diagCnt: 9,
    diagDone: 5,
  };
  const m = mergeGame(a, b);
  assert.equal(m.hist.length, 4);
  assert.equal(m.got, 5);
  assert.equal(m.used, 2);
  assert.equal(m.spins, 3);
  assert.deepEqual(m.coll.sort(), ['Alisson', 'Courtois', 'Kane', 'Messi']);
  assert.deepEqual(m.xi, { GK: 'Alisson', RW: 'Messi', ST: 'Kane' }, 'Messi đã ở RW nên không thêm LW');
  assert.deepEqual(m.grantIds.sort(), ['g1', 'g2']);
  assert.equal(m.diagCnt, 9);
  assert.equal(m.diagDone, 5);
  // gộp hai lần (hoặc với chính nó) không cộng thêm
  assert.equal(mergeGame(m, m).got, 5);
  assert.equal(mergeGame(m, a).got, 5);
  assert.equal(mergeGame(null, b), b);
  assert.equal(mergeGame(a, null), a);
});

test('gộp trạng thái lớp 6: phần chẩn đoán theo mergeT9, phần trò chơi không mất bên nào', () => {
  const a = {
    code: 'T6-1',
    nlogs: 7,
    diag: { pos: 7, logs: [1, 2] },
    game: { ...G0(), got: 1, spins: 1, hist: [{ t: 1, n: 1, why: 'a' }] },
  };
  const b = {
    code: 'T6-1',
    nlogs: 9,
    diag: { pos: 9, logs: [1, 2, 3] },
    game: { ...G0(), coll: ['Pelé'], xi: { ST: 'Pelé' } },
  };
  const m = mergeT6(a, b);
  assert.equal(m.nlogs, 9);
  assert.equal(m.diag.pos, 9);
  assert.equal(m.game.got, 1);
  assert.deepEqual(m.game.coll, ['Pelé']);
  assert.deepEqual(m.game.xi, { ST: 'Pelé' });
  assert.deepEqual(mergeT6({ nlogs: 1 }, b).game, b.game, 'bản không có trò chơi không xoá trò chơi bên kia');
  const S = { nlogs: 0 };
  const g = gameOf(S);
  assert.equal(gameOf(S), g, 'gameOf giữ nguyên object (màn đội hình giữ tham chiếu)');
  const S2 = { game: { got: 2 } };
  assert.equal(gameOf(S2).got, 2);
  assert.deepEqual(gameOf(S2).coll, []);
});

// 16/12: lớp .ghost của hình cầu thủ đang kéo trùng tên nút phụ .btn.ghost → mọi nút "Em chưa học phần này",
// "Để sau" bị position: fixed + pointer-events: none (trôi khỏi chỗ, không bấm được). Không đặt lại tên này.
test('CSS lớp 6 không có luật .ghost đứng riêng (trùng nút .btn.ghost)', async () => {
  const fs = await import('node:fs');
  const css = fs.readFileSync(new URL('./src/style6.css', import.meta.url), 'utf8');
  assert.doesNotMatch(css, /(^|[\s,}])\.ghost\s*[{,]/m);
});
