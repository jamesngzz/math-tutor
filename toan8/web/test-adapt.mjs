// node --test toan8/web/test-adapt.mjs : bài chẩn đoán lớp 8 dò gốc (adapt8.js) trên ngân hàng THẬT + đồ thị do_thi.json.
// Mô phỏng nhiều kiểu học sinh: vững hết, hổng từ gốc, hổng giữa chừng, lỡ tay một câu.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { next, record, report, ST, itemsFor, newState } from './src/adapt8.js';

const DIR = new URL('../bank/chandoan/', import.meta.url);
const G = JSON.parse(fs.readFileSync(new URL('do_thi.json', DIR), 'utf8'));
const BANK = fs
  .readdirSync(DIR)
  .filter((f) => /^(kc_\w+|nen_\w+|bai|tb)\.json$/.test(f))
  .flatMap((f) => JSON.parse(fs.readFileSync(new URL(f, DIR), 'utf8')).cau)
  .filter((c) => !c.chi_tu_luyen);

// em: hàm (q) → đúng ngay? ; chạy đến hết bài
function run(em) {
  const S = newState();
  for (let i = 0; i < 200; i++) {
    const q = next(G, BANK, S);
    if (!q) break;
    record(G, S, q, { ok: em(q, S) });
  }
  return { S, R: report(G, S) };
}
// em hổng ở các mảnh `gaps` (sai mọi câu của mảnh đó và mọi câu dạng đề/trình bày cần nó)
const withGaps = (gaps) => (q) => {
  if (q.kind === 'manh' || q.kind === 'nen') return !gaps.includes(q.key);
  const need = [
    ...(G.bai.find((b) => b.vi_tri === q.key) || G.trinh_bay.find((t) => t.vi_tri === q.key)).can,
  ];
  return !need.some((k) => gaps.includes(k));
};

test('đồ thị: mọi mảnh tiên quyết đều có, không vòng; mọi mảnh có ít nhất 2 câu', () => {
  const ks = new Set(G.manh.map((m) => m.ma));
  for (const m of G.manh) {
    for (const c of m.can) assert.ok(ks.has(c), `${m.ma} cần ${c} không có`);
    for (const n of m.nen || [])
      assert.ok(
        G.nen.some((z) => z.ma === n),
        `${m.ma}: nền ${n} không có`,
      );
    assert.ok(itemsFor(m, BANK).length >= 2, `${m.ma}: ít hơn 2 câu`);
  }
  for (const m of G.nen) {
    const it = itemsFor(m, BANK);
    assert.ok(it.length >= 2, `${m.ma}: ít hơn 2 câu`);
    for (const c of it.slice(0, 2))
      assert.ok(
        c.y.every((y) => y.kieu !== 'choice' && y.kieu !== 'multi'),
        `${c.id}: câu nền phải gõ`,
      );
  }
  for (const b of [...G.bai, ...G.trinh_bay])
    for (const c of b.can) assert.ok(ks.has(c), `${b.vi_tri} cần ${c}`);
});

test('hổng D1 vì lũy thừa: dò xuống nền N_LT, N_SO ngay sau D1; báo đúng nền hổng', () => {
  const know = (k) => k !== 'D1' && k !== 'N_LT';
  const { S, R } = run((q) => {
    if (q.kind === 'manh' || q.kind === 'nen') return know(q.key);
    const need = (G.bai.find((b) => b.vi_tri === q.key) || G.trinh_bay.find((t) => t.vi_tri === q.key)).can;
    return need.every(know);
  });
  assert.deepEqual(
    R.goc_hong.filter((k) => k === 'D1'),
    ['D1'],
  );
  assert.deepEqual(R.nen_hong, ['N_LT']);
  assert.ok(R.nen_qua.includes('N_SO'));
  const i = S.log.findIndex((e) => e.key === 'D1');
  const after = [];
  for (const e of S.log.slice(i)) {
    if (e.kind === 'manh' && e.key !== 'D1') break;
    after.push(e.key);
  }
  assert.deepEqual([...new Set(after)].slice(0, 3), ['D1', 'N_LT', 'N_SO'], 'nền hỏi ngay sau D1');
  // H2 không cần D1: vẫn được đo
  assert.notEqual(S.node.H2.st, ST.CHAN);
});

test('trắc nghiệm một lựa chọn ở mức 1: đoán trúng câu đầu chưa đủ "qua"', () => {
  const G2 = { ...G, manh: [{ ma: 'X', can: [], vi_tri: ['KC:X'] }], nen: [], bai: [], trinh_bay: [] };
  const mk = (id, kieu) => ({
    id,
    vi_tri: 'KC:X',
    muc: 1,
    phut: 0.5,
    y: [{ kieu, phuong_an: ['a', 'b', 'c', 'd'] }],
  });
  const B2 = [mk('X1', 'choice'), mk('X2', 'choice')];
  const S = newState();
  record(G2, S, next(G2, B2, S), { ok: true });
  const q2 = next(G2, B2, S);
  assert.equal(q2.item.id, 'X2');
  record(G2, S, q2, { ok: false });
  assert.equal(S.node.X.st, ST.CHUA_CHAC);
});

test('em vững hết: không mảnh nào hổng, ≤ 30 phút', () => {
  const { R } = run(withGaps([]));
  assert.deepEqual(R.goc_hong, []);
  assert.deepEqual(R.chan, []);
  assert.ok(R.phut <= G.thoi_gian_toi_da_phut, `${R.phut} phút`);
  console.log(
    '  vững hết:',
    R.so_cau,
    'câu,',
    R.phut,
    'phút; hết giờ chưa đo:',
    R.het_gio.join(' ') || 'không',
  );
});

test('hổng từ gốc D1: chỉ hỏi D1 (2 câu) ở nhánh đại số, mọi mảnh đại số phía trên là "chặn", báo gốc D1', () => {
  const { S, R } = run(withGaps(['D1']));
  assert.ok(R.goc_hong.includes('D1'));
  for (const k of ['D3', 'D4', 'H1', 'P1', 'P3', 'P4']) assert.equal(S.node[k].st, ST.CHAN, k);
  assert.equal(S.log.filter((e) => e.key === 'D1').length, 2);
  assert.ok(!S.log.some((e) => ['D3', 'D4', 'H1', 'P1'].includes(e.key)), 'không hỏi mảnh bị chặn');
  console.log('  hổng D1:', R.so_cau, 'câu,', R.phut, 'phút');
});

test('hổng giữa chừng H1: D1, D3, D4 qua; gốc hổng đúng là H1; H3, P2, P3 chặn; P1, P4 vẫn đo', () => {
  const { S, R } = run(withGaps(['H1']));
  assert.deepEqual(R.goc_hong, ['H1']);
  for (const k of ['H3', 'H4', 'P2', 'P3']) assert.equal(S.node[k].st, ST.CHAN, k);
  for (const k of ['D1', 'D3', 'D4', 'P1', 'P4', 'T4', 'L1']) assert.equal(S.node[k].st, ST.QUA, k);
  assert.ok(R.phut <= G.thoi_gian_toi_da_phut);
});

test('lỡ tay một câu (sai câu đầu, đúng câu thứ hai): "chưa chắc", vẫn cho lên', () => {
  let first = true;
  const { S } = run((q) => {
    if (q.kind === 'manh' && q.key === 'D4' && first) {
      first = false;
      return false;
    }
    return true;
  });
  assert.equal(S.node.D4.st, ST.CHUA_CHAC);
  assert.equal(S.node.P1.st, ST.QUA);
});

test('hổng nhiều nhánh: kết quả chỉ ra mọi gốc, không mảnh nào bị hỏi khi chưa đủ tiên quyết', () => {
  const { S, R } = run(withGaps(['D4', 'T4', 'L1']));
  assert.deepEqual([...R.goc_hong].sort(), ['D4', 'L1', 'T4']);
  const seen = new Set();
  for (const e of S.log) {
    if (e.kind !== 'manh') continue;
    const m = G.manh.find((z) => z.ma === e.key);
    for (const c of m.can) assert.ok(seen.has(c), `${e.key} hỏi trước ${c}`);
    seen.add(e.key);
  }
  console.log('  hổng D4, T4, L1:', R.so_cau, 'câu,', R.phut, 'phút');
});
