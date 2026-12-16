// node --test toan9/web/test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { F, mkRng } from '../generators/core.js';
import { parseAns, gradeAns, NONE, UNDEF, keyOf } from './src/ans.js';
import { parseExpr, sameFn } from './src/expr.js';
import { cau1, cau2a, cau2b, cau2c, cau3, cau4 } from './src/bai.js';
import { trinhBay, TB_KINDS, TBLIST } from './src/trinhbay.js';
import { PIECES } from '../generators/gen9.js';

test('ô trả lời chung: đọc số, tập, bất đẳng thức, cặp, nút cố định', () => {
  assert.deepEqual(
    parseAns('-18; 18').v.map((f) => f.txt()),
    ['-18', '18'],
  );
  assert.equal(parseAns('2/5').v[0].txt(), '2/5');
  assert.equal(parseAns('1,5').v[0].txt(), '3/2');
  assert.equal(parseAns('x = 3 hoặc x = −1').v.length, 2);
  const i = parseAns('x>=-7');
  assert.equal(i.t, 'ineq');
  assert.equal(i.s, '≥');
  assert.equal(parseAns('-7 < x').s, '>');
  assert.equal(parseAns('(5; -5)').t, 'pair');
  assert.equal(parseAns('x=5; y=-5').v[1].txt(), '-5');
  assert.equal(parseAns('', NONE).t, NONE);
  assert.equal(parseAns('abc'), null);
});

test('chấm: ± của căn bậc hai, nghiệm thừa, vô nghiệm, không xác định', () => {
  const k = { t: 'num', v: new F(18) };
  assert.ok(gradeAns(k, parseAns('18')).ok);
  assert.deepEqual(gradeAns(k, parseAns('-18; 18')).e, ['PM']);
  const s = { t: 'set', v: [new F(0)] };
  assert.deepEqual(gradeAns(s, parseAns('0; 4')).e, ['EXTRA']);
  assert.ok(gradeAns({ t: 'set', v: [] }, parseAns('', NONE)).ok);
  assert.ok(gradeAns({ t: UNDEF }, parseAns('', UNDEF)).ok);
  assert.ok(!gradeAns({ t: UNDEF }, parseAns('3')).ok);
});

test('máy sinh câu cũ đổi sang ô chung: bất phương trình và hệ', () => {
  const r = mkRng(3);
  for (let i = 0; i < 200; i++) {
    const p2 = PIECES.P2.gen(r);
    const { key } = keyOf(p2);
    assert.equal(key.t, 'ineq');
    assert.ok(gradeAns(key, parseAns(`x ${key.s} ${key.a.txt()}`)).ok);
    const p3 = PIECES.P3.gen(r);
    const k3 = keyOf(p3).key;
    assert.ok(gradeAns(k3, parseAns(`(${k3.v[0].txt()}; ${k3.v[1].txt()})`)).ok);
  }
});

test('biểu thức: đọc, nhân ngầm, tương đương', () => {
  const P = parseExpr('(2√x − 1)/(√x + 3)');
  assert.ok(P);
  assert.equal(P.nSqrt, 2);
  assert.ok(sameFn(P.f, (x) => (2 * Math.sqrt(x) - 1) / (Math.sqrt(x) + 3), [1, 4, 9, 16]));
  assert.ok(parseExpr('căn x/(căn x+2)'));
  assert.equal(parseExpr('(√x+1'), null);
  assert.equal(parseExpr('√x + y'), null);
});

test('Câu 1: đáp án rút gọn đúng được nhận, biểu thức gốc chưa rút gọn bị đánh "chưa rút gọn"', () => {
  const r = mkRng(11);
  for (let i = 0; i < 300; i++) {
    const B = cau1(r);
    const { b, m, s, p, q } = B.v;
    const y = B.ys[1];
    const pts = [0.04, 0.36, 2, 5, 11, 30].filter((x) => x !== b * b);
    const right = parseExpr(`(√x + ${s})/(√x + ${b})`);
    assert.ok(sameFn(right.f, y.fn, pts));
    const orig = parseExpr(`√x/(√x − ${b}) + ${m}/(√x + ${b}) − (${p}√x + ${q})/(x − ${b * b})`);
    assert.ok(sameFn(orig.f, y.fn, pts), 'biểu thức gốc phải bằng kết quả rút gọn');
    assert.ok(orig.nDiv > y.maxDiv);
    // ý c dạng "Tìm x để B = v": đáp án khớp với B = v (các dạng khác kiểm ở test riêng)
    if (!/^Tìm x để B =/.test(B.ys[2].ask)) continue;
    const kc = B.ys[2].key;
    for (const x of kc.v) assert.ok(Math.abs(y.fn(x.val()) - (s + B.v.t) / (B.v.t + b)) < 1e-9);
  }
});

test('các bài kiểu đề sinh được và có đáp án', () => {
  const r = mkRng(5);
  for (let i = 0; i < 200; i++) {
    for (const B of [cau1(r), cau2a(r), cau2b(r), cau2c(r), cau3(r), cau4(r)]) {
      assert.ok(B.de && B.ys.length);
      for (const y of B.ys)
        assert.ok(
          y.key || y.fn || Number.isFinite(y.exact) || (y.kind === 'choice' && y.choices.includes(y.ans)),
        );
    }
  }
});

test('Câu 3: tan hay cot đều ra cùng một đáp số (chỉ chấm kết quả)', () => {
  const r = mkRng(8);
  for (let i = 0; i < 100; i++) {
    const B = cau3(r);
    const y = B.ys[0];
    assert.ok(Number.isFinite(y.exact));
    // đáp án của lỗi hay gặp phải khác đáp án đúng sau khi làm tròn, nếu không thì không phân biệt được
    const R = (x) => Math.round(x * 10 ** y.dig) / 10 ** y.dig;
    for (const [w, c] of y.alt)
      if (c !== 'RATIO' || Math.abs(B.v.al - 45) > 0.1) assert.notEqual(R(w), R(y.exact), c);
  }
});

test('Phần 3: mỗi lời giải có vị trí và loại lỗi hợp lệ', () => {
  const r = mkRng(2);
  for (const k of TB_KINDS) {
    const it = trinhBay(r, k);
    assert.ok(it.lines.length >= 3);
    if (it.bad) {
      assert.ok(TBLIST[it.type]);
      for (const l of it.loc) {
        const n = +l.slice(1);
        assert.ok(l[0] === 'L' ? n < it.lines.length : n <= it.lines.length, k + ' ' + l);
      }
    }
  }
});

// ======== Thiết kế lại 14/12 (toan9/review/THIET-KE-LAI-CHAN-DOAN.md) ========
import { EXTRA as EX } from './src/extra.js';
import { TB_CAT, TB_BAD } from './src/trinhbay.js';
import { parseAns as pA, gradeAns as gA, keyOf as kO, showAns as sA } from './src/ans.js';

test('C2D: phải ghi đủ điều kiện; thiếu điều kiện nào ra mã lỗi đó', () => {
  const r = mkRng(31);
  for (let i = 0; i < 200; i++) {
    const it = EX.C2D.gen(r, {});
    const { key, errs } = kO(it);
    assert.ok(gA(key, pA(sA(key)), errs).ok, 'gõ đúng đáp án phải được chấm đúng');
    const bad = key.v.find((c) => c.s === '≠');
    const g1 = gA(key, pA(`x ≠ ${bad.a.txt()}`), errs);
    assert.ok(!g1.ok && g1.e.includes('NOROOT'));
    const root = key.v.find((c) => c.s !== '≠');
    const g2 = gA(key, pA(`x ${root.s} 0`), errs);
    assert.ok(!g2.ok && g2.e.includes('NODEN'));
    assert.ok(!/Ngoài điều kiện/.test(it.q), 'đề không được nhắc sẵn điều kiện');
  }
});

test('P2M, P3S, C4, C8, D4, D5: gõ đúng đáp án thì được chấm đúng; đáp án sai không trùng đáp án đúng', () => {
  const r = mkRng(32);
  for (const k of ['P2M', 'P3S', 'C4', 'C8', 'D4', 'D5']) {
    for (let i = 0; i < 150; i++) {
      const it = EX[k].gen(r, { disc: true });
      const { key, errs } = kO(it);
      assert.ok(gA(key, pA(sA(key)), errs).ok, `${k}: ${sA(key)}`);
      for (const [w] of errs)
        assert.ok(!gA(key, pA(sA(w)), []).ok, `${k}: đáp án sai ${sA(w)} trùng đáp án đúng`);
    }
  }
  // C4 không viết sẵn biểu thức liên hợp trong đề
  for (let i = 0; i < 50; i++)
    assert.ok(/m\(.*a.*\+.*b.*\) hoặc m\(/.test(EX.C4.gen(r).q.replace(/<[^>]+>/g, '')));
});

test('D5: π ≈ 3,14 hay phím π đều ra cùng đáp số (không bắt lỗi oan)', () => {
  const r = mkRng(33);
  for (let i = 0; i < 200; i++) {
    const it = EX.D5.gen(r);
    assert.ok(it.dec && /3,14/.test(it.q));
  }
});

test('Câu 2.1 lời văn: đáp số nguyên, lỗi làm tròn sai chiều được nhận ra', () => {
  const r = mkRng(34);
  for (let i = 0; i < 200; i++) {
    const B = cau2c(r);
    const y = B.ys[0];
    assert.equal(y.kind, 'int');
    assert.equal(y.key.d, 1);
    for (const [w] of y.errs) assert.ok(!w.eq(y.key));
  }
});

test('Câu 2.2: bước chọn hệ có đúng một đáp án đúng, các bối cảnh đều xuất hiện, hai đáp số khác nhau', () => {
  const r = mkRng(35);
  const seen = new Set();
  for (let i = 0; i < 300; i++) {
    const B = cau2b(r);
    seen.add(B.v.ctx);
    const [a, b] = B.ys;
    assert.equal(a.kind, 'choice');
    assert.equal(a.choices.filter((c) => c === a.ans).length, 1);
    assert.equal(new Set(a.choices).size, a.choices.length, 'các lựa chọn không trùng nhau');
    assert.ok(!b.key[0].eq(b.key[1]), 'hai đáp số bằng nhau thì không kiểm được lỗi đổi chỗ');
  }
  assert.equal(seen.size, 6);
});

test('Câu 4: đủ 4 họ hình; Câu 3: đủ các bối cảnh', () => {
  const r = mkRng(36);
  const f4 = new Set(),
    f3 = new Set();
  for (let i = 0; i < 300; i++) {
    f4.add(cau4(r).v.fam);
    f3.add(cau3(r).v.t);
  }
  assert.equal(f4.size, 4);
  assert.ok(f3.size >= 7);
});

test('Phần 3: mỗi loại lỗi có ít nhất 2 kiểu lời giải; mỗi lời giải chỉ có MỘT loại lỗi', () => {
  const byCat = {};
  for (const k of TB_BAD) (byCat[TB_CAT[k]] = byCat[TB_CAT[k]] || []).push(k);
  assert.equal(Object.keys(byCat).length, TBLIST.length);
  for (const ks of Object.values(byCat)) assert.ok(ks.length >= 2);
  const r = mkRng(37);
  for (const k of TB_KINDS)
    for (let i = 0; i < 30; i++) {
      const it = trinhBay(r, k);
      if (it.bad) assert.ok(Number.isInteger(it.type) && it.loc.length >= 1);
    }
});

// ---------- 14/12 bản 3: ngân hàng câu soạn sẵn (toan9/bank/chandoan) ----------
// Mọi ý của mọi câu: gõ đáp án đúng (và mọi cách gõ được chấp nhận) thì được chấm đúng; mỗi đáp án sai ghi đúng mã
// lỗi đã gắn và không bao giờ được chấm đúng. Lời giải Phần 3: loại lỗi hợp lệ, chỗ bấm được chấp nhận có thật.
import { BANK } from './src/bankdata.js';
import { toY, tbItem, pickPlan, retryId } from './src/bank.js';
{
  globalThis.window = globalThis.window || globalThis;
  globalThis.document = globalThis.document || {
    addEventListener() {},
    getElementById() {
      return null;
    },
    visibilityState: 'visible',
  };
  const { gradeY, KC_PLAN, BAI } = await import('./src/diag.js');
  const { parseAns: pA, parseNum: pN, numVal } = await import('./src/ans.js');
  const readAs = (y, s) =>
    y.kind === 'ans'
      ? pA(s, /^NONE$/.test(s) ? 'NONE' : /^UNDEF$/.test(s) ? 'UNDEF' : null)
      : y.kind === 'two'
        ? String(s)
            .replace(/^\(|\)$/g, '')
            .split(';')
            .map((z) => pN(z.replace(/^[a-z]\s*=\s*/i, '')))
        : y.kind === 'num'
          ? numVal(s)
          : s;
  test('ngân hàng chẩn đoán: mọi đáp án đúng chấm đúng, mọi đáp án sai ra đúng mã', () => {
    const bad = [];
    let n = 0;
    for (const [slot, L] of Object.entries(BANK)) {
      if (slot.startsWith('TB:')) continue;
      for (const it of L)
        for (const raw of it.ys) {
          n++;
          const y = toY(raw);
          for (const s of [raw.ans, ...raw.acc]) {
            const g = gradeY(y, readAs(y, s));
            if (!g || !g.ok)
              bad.push(`${it.id}/${raw.lab}: đáp án "${s}" bị chấm ${g ? 'sai' : 'không đọc được'}`);
          }
          for (const [w, c] of raw.errs) {
            const g = gradeY(y, readAs(y, w));
            if (!g || g.ok || g.e[0] !== c)
              bad.push(
                `${it.id}/${raw.lab}: đáp án sai "${w}" → ${g ? (g.ok ? 'ĐÚNG' : g.e) : 'null'}, cần ${c}`,
              );
          }
        }
    }
    assert(n > 200, 'ngân hàng quá ít ý: ' + n);
    assert(!bad.length, bad.slice(0, 10).join('\n'));
  });
  test('ngân hàng chẩn đoán: Phần 3 có đủ 6 loại lỗi + lời giải đủ điểm, chỗ lỗi bấm được', () => {
    for (const t of ['0', '1', '2', '3', '4', '5', '6'])
      assert((BANK['TB:' + t] || []).length >= 3, 'thiếu TB:' + t);
    for (const t of ['1', '2', '3', '4', '5', '6'])
      for (const it of BANK['TB:' + t]) {
        const x = tbItem(it.id);
        assert(x.bad && x.type === +t - 1, it.id);
        assert(
          x.loc.length && x.loc.every((l) => /^[LG]\d+$/.test(l) && +l.slice(1) <= x.lines.length),
          it.id + ' loc',
        );
      }
  });
  test('ngân hàng chẩn đoán: mỗi bài đủ vị trí, câu hỏi lại khác câu đầu, P3S đi cặp P3', () => {
    for (let s = 1; s < 60; s++) {
      const P = pickPlan(mkRng(s), KC_PLAN, Object.keys(BAI));
      assert(KC_PLAN.every((k) => P.kc[k]) && Object.keys(BAI).every((k) => P.bai[k]), 'thiếu vị trí');
      assert(P.tb.length === 7, 'Phần 3 phải 7 lời giải');
      for (const k of KC_PLAN) assert(retryId(k, P.kc[k], s * 7919) !== P.kc[k], 'hỏi lại trùng ' + k);
      const p3s = BANK['KC:P3S'].find((z) => z.id === P.kc.P3S);
      if (BANK['KC:P3S'].some((z) => z.pair === P.kc.P3)) assert(p3s.pair === P.kc.P3, 'P3S không cặp P3');
    }
  });
}

// ---------- bài hình dẫn từng bước (guide9.js, D-017) ----------
{
  const G9 = await import('./src/guide9.js');
  const { GUIDES9, TOOLBOX9, SOURCES9, judgeStep9, sample9, guideFig9, angKey, factKey, prodKey } = G9;
  const D = (h, a, b) => Math.hypot(h.diem[a][0] - h.diem[b][0], h.diem[a][1] - h.diem[b][1]);
  const ANG = (h, s) => {
    const [a, v, b] = s.replace(/[^A-Z]/g, '');
    const P = h.diem;
    const u = [P[a][0] - P[v][0], P[a][1] - P[v][1]],
      w = [P[b][0] - P[v][0], P[b][1] - P[v][1]];
    return (Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)) * 180) / Math.PI;
  };
  const near = (x, y, e = 0.05) => Math.abs(x - y) <= e * Math.max(1, Math.abs(y));
  const TYPED = ['angles', 'seg', 'tri1', 'tri', 'prod', 'facts'];
  test('bài dẫn Toán 9: đủ bài, bước hợp lệ, Hộp đồ nghề cố định', () => {
    const ids = Object.keys(GUIDES9);
    assert(ids.length >= 12, 'ít hơn 12 bài');
    assert(TOOLBOX9.length >= 14 && TOOLBOX9.length <= 18);
    assert(G9.TOOLBOX9 === TOOLBOX9 && Object.isFrozen(TOOLBOX9) === false);
    const srcs = new Set();
    for (const id of ids) {
      const G = GUIDES9[id];
      srcs.add(G.src);
      assert(G.steps.length >= 4, id);
      assert.equal(G.steps.at(-1).kind, 'order', id + ': bước cuối phải là trình bày xuôi');
      for (const st of G.steps) {
        assert(st.q && st.h1 && st.h2 && st.sol, `${id}/${st.t}: thiếu q/h1/h2/sol`);
        assert(!('toolbox' in st) && !('opts' in st), `${id}: bước không được có danh sách hướng riêng`);
        for (const i of [...(st.need && st.kind.startsWith('tool') ? st.need : []), ...(st.okx || [])])
          assert(Number.isInteger(i) && i >= 0 && i < TOOLBOX9.length, `${id}: chỉ số Hộp đồ nghề sai`);
        if (st.kind === 'facts')
          for (const [, s] of st.need)
            assert(
              s.every((j) => j >= 0 && j < SOURCES9.length - 1),
              id + ': nguồn sai',
            );
      }
    }
    assert.equal(srcs.size, 12, 'mỗi hình Câu IV phải có ít nhất một bài dẫn');
  });
  test('bài dẫn Toán 9: đáp án mẫu mỗi bước được chấm đúng, câu hỏi không lộ đáp án', () => {
    const bad = [];
    const flat = (s) =>
      String(s)
        .replace(/<[^>]+>|[\s∠△]/g, '')
        .toUpperCase();
    for (const [id, G] of Object.entries(GUIDES9)) {
      const M = { lines: G.lines };
      G.steps.forEach((st, i) => {
        const a = sample9(st);
        const r = judgeStep9(M, st, a);
        if (!r || !r.ok) bad.push(`${id}#${i + 1}: đáp án mẫu bị chấm sai`);
        if (!TYPED.includes(st.kind)) return;
        const q = flat(st.q);
        const leak =
          st.kind === 'facts'
            ? []
            : st.kind === 'tri'
              ? a
              : st.kind === 'prod'
                ? [a.replace(/\s/g, '').toUpperCase()]
                : (Array.isArray(a) ? a : [a]).flatMap((x) =>
                    x.length === 3 ? [x, [...x].reverse().join('')] : [x],
                  );
        for (const x of leak) if (q.includes(flat(x))) bad.push(`${id}#${i + 1}: câu hỏi lộ "${x}"`);
        if (st.kind === 'facts')
          for (const [f] of st.need)
            for (const x of [f].flat(2)) if (q.includes(flat(x))) bad.push(`${id}#${i + 1}: lộ ${x}`);
      });
    }
    assert(!bad.length, bad.join('\n'));
  });
  test('bài dẫn Toán 9: mô hình hình và mọi khẳng định đúng theo toạ độ ngân hàng', () => {
    const bad = [];
    for (const [id, G] of Object.entries(GUIDES9)) {
      const { hinh: h } = guideFig9(id);
      assert(h && h.diem, id + ': không có hình');
      const M = { lines: G.lines };
      for (const L of G.lines) {
        if (!L.every((p) => h.diem[p])) {
          bad.push(`${id}: điểm lạ trong ${L}`);
          continue;
        }
        for (let k = 2; k < L.length; k++) {
          const [a, b, c] = [L[0], L[k - 1], L[k]];
          if (!near(D(h, a, b) + D(h, b, c), D(h, a, c), 1e-3))
            bad.push(`${id}: ${L.join('')} không thẳng hàng/đúng thứ tự`);
        }
      }
      const val = (s) =>
        /^\d/.test(s) ? +s.replace('°', '') : s.length === 2 ? D(h, s[0], s[1]) : ANG(h, s);
      const truth = (f) => {
        const p = f
          .split('=')
          .map((x) => x.replace(/[^A-Z0-9]/g, ''))
          .map(val);
        return p.every((v) => near(v, p[0], 2e-3));
      };
      for (const st of G.steps) {
        if (st.kind === 'facts')
          for (const f of [...st.need.map((n) => n[0]), ...(st.extra || [])].flat(2))
            if (!truth(f)) bad.push(`${id}: "${f}" sai theo toạ độ`);
        if (st.kind === 'tri')
          for (const m of st.map) {
            const k = Object.keys(m);
            const r = [0, 1, 2].map((i) => D(h, k[i], k[(i + 1) % 3]) / D(h, m[k[i]], m[k[(i + 1) % 3]]));
            if (!r.every((x) => near(x, r[0], 2e-3)))
              bad.push(`${id}: ${k.join('')} ∽ ${Object.values(m).join('')} sai`);
          }
        if (st.kind === 'tri1')
          for (const t of st.accept)
            if (![0, 1, 2].some((i) => near(ANG(h, t[(i + 2) % 3] + t[i] + t[(i + 1) % 3]), 90, 1e-3)))
              bad.push(`${id}: △${t} không vuông`);
        if (st.kind === 'prod')
          for (const s of st.accept) {
            const [L, R] = prodKey(M, s)
              .key.split('=')
              .map((x) => x.split('·').reduce((p, k) => p * D(h, k[2], k[3]), 1));
            if (!near(L, R, 2e-3)) bad.push(`${id}: ${s} sai theo toạ độ`);
          }
      }
    }
    assert(!bad.length, bad.join('\n'));
  });
  test('bài dẫn Toán 9: chấm tên góc/tam giác/tỉ lệ thức theo mô hình hình', () => {
    const G = GUIDES9['G01-B'],
      M = { lines: G.lines };
    assert.equal(angKey(M, '∠FAC'), angKey(M, 'BAE'));
    assert.equal(angKey(M, 'AFB'), null); // góc bẹt
    assert.equal(angKey(M, 'ABX'), null);
    const tri = G.steps.find((s) => s.kind === 'tri');
    assert(judgeStep9(M, tri, ['AEB', 'AFC']).ok); // đổi chiều vẫn đúng
    assert(judgeStep9(M, tri, ['FCA', 'EBA']).ok);
    assert.deepEqual(judgeStep9(M, tri, ['AFC', 'ABE']).err, ['K']); // đúng cặp, sai thứ tự đỉnh
    assert.deepEqual(judgeStep9(M, tri, ['AEF', 'ABC']).err, ['V']);
    const rat = G.steps.find((s) => s.kind === 'prod');
    assert(judgeStep9(M, rat, 'AF/AC = AE/AB').ok);
    assert(judgeStep9(M, rat, 'AC/AB=AF/AE').ok);
    assert(!judgeStep9(M, rat, 'AF/AB = AE/AC').ok);
    assert(!judgeStep9(M, rat, 'AF.AB = AE.AC').ok, 'bước tỉ lệ thức không nhận đẳng thức tích');
    assert.equal(prodKey(M, 'AF·AB = AE·AC').key, prodKey(M, 'AE*AC=AB.AF').key);
    const gg = G.steps.find((s) => s.kind === 'facts');
    const ok = (rows, kase = 0) => judgeStep9(M, gg, { rows, kase });
    assert(
      ok([
        { f: '∠AFC = 90°', s: 1 },
        { f: '∠AEB = 90°', s: 0 },
        { f: '∠A chung', s: 2 },
      ]).ok,
    );
    assert(
      ok([
        { f: '∠AFC = ∠AEB = 90°', s: 1 },
        { f: '∠BAC chung', s: 2 },
      ]).ok,
    );
    assert(
      ok([
        { f: '∠AFC = ∠AEB', s: 14 },
        { f: '∠BAC chung', s: 2 },
      ]).err.includes('S'),
    );
    assert(ok([{ f: '∠ACF = ∠ABE', s: 0 }]).err.includes('V'));
    assert(
      !ok(
        [
          { f: '∠AFC = ∠AEB', s: 1 },
          { f: '∠BAC chung', s: 2 },
        ],
        1,
      ).ok,
      'sai trường hợp',
    );
    assert.equal(typeof factKey(M, '∠A chung'), 'object');
  });
}

// ---------- Tự luyện: dẫn từng bước sau khi sai (q.steps, chạy bằng steps9.js) ----------
{
  globalThis.window = globalThis.window || globalThis;
  globalThis.document = globalThis.document || {
    addEventListener() {},
    getElementById() {
      return null;
    },
    visibilityState: 'visible',
  };
  const { SKILLS } = await import('./src/skills.js');
  const { gradeY } = await import('./src/diag.js');
  const { parseAns: pA, parseNum: pN } = await import('./src/ans.js');
  const { stepShown } = await import('./src/steps9.js');
  // đọc "show" của bước như khi em gõ đúng chuỗi đó vào ô của bước
  const typed = (st) =>
    st.kind === 'ans'
      ? pA(st.show)
      : st.kind === 'two'
        ? st.show.split(';').map((z) => pN(z))
        : st.kind === 'num' || st.kind === 'round'
          ? pN(st.show)
          : st.show;
  const val = (st) => (st.kind === 'num' ? st.acc[0] : st.key.v); // số / tập / cặp của một bước
  const vals = (st) => val(st).map((z) => z.val() + 0); // + 0: bỏ −0
  const each = (fn) => {
    for (const S of SKILLS)
      for (let seed = 1; seed <= 250; seed++)
        for (const disc of [undefined, true, false]) fn(S, S.gen(mkRng(seed * 7 + 3), { disc }), seed);
  };
  test('bước dẫn: dạng nào cũng có 2–5 bước, mỗi bước gõ đúng "show" thì được chấm đúng', () => {
    const bad = [];
    each((S, q, seed) => {
      if (!Array.isArray(q.steps) || q.steps.length < 2 || q.steps.length > 5)
        return bad.push(`${S.id}#${seed}: steps ${q.steps && q.steps.length}`);
      q.steps.forEach((st, i) => {
        if (!st.ask || !st.hint || typeof st.show !== 'string' || !stepShown(st))
          bad.push(`${S.id}#${seed} bước ${i + 1}: thiếu ask/hint/show`);
        const g = gradeY(st, typed(st));
        if (!g || !g.ok)
          bad.push(`${S.id}#${seed} bước ${i + 1} (${st.kind}) "${st.show}" → ${g ? g.e : 'không đọc được'}`);
        if (st.kind === 'choice')
          assert(st.choices.includes(st.ans), `${S.id} bước ${i + 1}: đáp án không có trong lựa chọn`);
      });
    });
    assert(!bad.length, bad.slice(0, 10).join('\n'));
  });
  test('bước dẫn: bước cuối chính là câu hỏi (gõ "show" của bước cuối vào câu hỏi thì đúng); bước giữa không lộ đáp số', () => {
    const bad = [],
      leak = {},
      n = {};
    each((S, q, seed) => {
      const L = q.steps[q.steps.length - 1];
      assert.equal(L.kind, q.kind, S.id);
      const g = gradeY(q, typed(L));
      if (!g || !g.ok) bad.push(`${S.id}#${seed}: bước cuối "${L.show}" không phải đáp án của câu`);
      // bước giữa không được là đáp số cuối: gõ show của bước giữa vào câu hỏi mà ra đúng thì là lộ đáp số.
      // Trùng tình cờ (ví dụ hệ có (k; m) = (x; y)) vẫn có thể xảy ra, nhưng không được là chuyện thường xuyên.
      // Trùng đúng về toán thì bỏ qua: P1 khi không có nghiệm nào bị loại (bước "nghiệm sau khử mẫu" = tập nghiệm),
      // C7 khi √x chỉ là 0, 1 hoặc không có (bình phương không đổi).
      const same = (st) =>
        S.id === 'P1' ||
        (st.kind === 'ans' && st.key.t === 'set' && st.key.v.every((z) => [0, 1].includes(z.val())));
      n[S.id] = (n[S.id] || 0) + 1;
      if (
        q.steps
          .slice(0, -1)
          .some(
            (st) => st.kind === q.kind && q.kind !== 'choice' && !same(st) && (gradeY(q, typed(st)) || {}).ok,
          )
      )
        leak[S.id] = (leak[S.id] || 0) + 1;
    });
    for (const k in leak)
      if (leak[k] > n[k] * 0.05) bad.push(`${k}: bước giữa lộ đáp số ở ${leak[k]}/${n[k]} câu`);
    assert(!bad.length, bad.slice(0, 10).join('\n'));
  });
  test('bước dẫn: số trung gian khớp lời giải', () => {
    const near = (a, b, m) => assert(Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(b)), m);
    each((S, q, seed) => {
      const st = q.steps,
        m = `${S.id}#${seed}`;
      const K = q.kind === 'ans' ? q.key : null;
      if (S.id === 'P3') {
        // (k; m): k·w0 = m; w0, u0 là nghiệm
        const [k, mm] = vals(st[0]),
          w0 = val(st[1]).val(),
          u0 = val(st[2]).val();
        near(k * w0, mm, m);
        const [x, y] = K.v.map((z) => z.val());
        assert(new Set([x, y]).has(w0) && new Set([x, y]).has(u0), m);
      }
      if (S.id === 'P1T') {
        const r = [val(st[0]).val(), val(st[1]).val()].sort((a, b) => a - b);
        assert.deepEqual(
          r,
          K.v.map((z) => z.val()).sort((a, b) => a - b),
          m,
        );
      }
      if (S.id === 'P1') {
        // nghiệm sau khử mẫu bỏ các giá trị bị loại (bước 1) = tập nghiệm
        const forb = st[0].key.v.map((c) => c.a.val());
        const left = vals(st[1]).filter((r) => !forb.includes(r));
        assert.deepEqual(left.sort(), K.v.map((z) => z.val() + 0).sort(), m);
      }
      if (S.id === 'P2') {
        const i = st.findIndex((z) => z.kind === 'num');
        const lhs = st[i].ask.match(/: (.*?)x /)[1].replace('−', '-');
        const a = lhs === '' ? 1 : lhs === '-' ? -1 : +lhs;
        near(val(st[i]).val() / a, K.a.val(), m);
      }
      if (S.id === 'P2W') {
        near(Math.floor(st[1].key.a.val()), K.v.val(), m);
        assert(st[0].fn(0) > 0 && st[0].fn(1) > st[0].fn(0), m);
      }
      if (S.id === 'C1') near(Math.abs(val(st[0]).val()), K.v.val(), m);
      if (S.id === 'C2') near(val(st[st.length - 2]).val() ** 2, K.v.val(), m);
      if (S.id === 'C8') near(Math.sqrt(val(st[0]).val()), K.v.val(), m);
      if (S.id === 'C3') {
        near(Math.sqrt(val(st[0]).val()), K.v.val(), m);
        const n = +q.q.replace(/<[^>]+>/g, '').match(/√(\d+)/)[1];
        near(val(st[0]).val() * val(st[1]).val(), n, m);
      }
      if (S.id === 'C5')
        // tử / mẫu chung = B rút gọn
        for (const x of [0.36, 2, 5, 11, 30]) if (st[0].fn(x)) near(st[1].fn(x) / st[0].fn(x), q.fn(x), m);
      if (S.id === 'C7' && K && /^Cho B/.test(q.q)) {
        if (/Tìm x để B =/.test(q.q)) {
          const t = val(st[0]).val();
          if (K.v.length) near(t * t, K.v[0].val(), m);
        } else if (/nhỏ nhất để B/.test(q.q)) {
          assert(K.v.val() > val(st[1]).val() && val(st[1]).val() >= 0, m);
          near(val(st[0]).val() ** 2, val(st[1]).val(), m);
        } else if (/giá trị nguyên/.test(q.q)) {
          const sq2 = vals(st[1]).map((z) => z * z);
          assert(
            K.v.every((z) => sq2.includes(z.val())),
            m,
          );
        }
      }
      if (S.id === 'C7' && K && /^Cho P/.test(q.q)) {
        const sq2 = vals(st[1]).map((z) => z * z);
        assert.deepEqual(
          sq2.sort((a, b) => a - b),
          K.v.map((z) => z.val()).sort((a, b) => a - b),
          m,
        );
      }
      if (S.id === 'C4') {
        const [, a, b] = st[0].ans.match(/√(\d+) . √(\d+)/).map(Number);
        near(val(st[1]).val(), a - b, m);
      }
      if (S.id === 'HT' && /Tính BC/.test(q.q) && K.t === 'num') near(2 * val(st[1]).val(), K.v.val(), m);
      if (S.id === 'HT' && /Tính AB/.test(q.q)) near(Math.sqrt(val(st[0]).val()), K.v.val(), m);
      if (S.id === 'HT' && /BAC = 60/.test(q.q)) near(2 * st[1].key.v, K.v, m);
      if ((S.id === 'H2' || S.id === 'HT') && q.kind === 'round' && st[st.length - 2].kind === 'num') {
        // tỉ số lượng giác ở bước trước khớp góc đáp số
        const r = val(st[st.length - 2]).val(),
          A = (q.exact * Math.PI) / 180;
        near(/cos/.test(st[st.length - 2].ask) ? Math.cos(A) : Math.tan(A), r, m);
      }
      if (S.id === 'H3' && st[st.length - 2].kind === 'num') {
        const r = val(st[st.length - 2]).val(),
          A = (q.exact * Math.PI) / 180;
        near(/sin/.test(st[st.length - 2].ask) ? Math.sin(A) : Math.tan(A), r, m);
      }
      if (S.id === 'P4') near(val(st[1]).val(), q.key[0].val(), m);
    });
  });
}

// Lỗi 15/12: ô "Đáp số" của câu làm tròn nhận đáp số sai vì dạng căn trong danh sách chấp nhận bị xoá dấu √
// ("2√13" thành 213). Giờ: số sai không bao giờ khớp; dạng căn đúng và đáp số kèm đơn vị được nhận.
test('ô Đáp số: dạng căn không bị biến thành số khác; đơn vị gõ kèm được bỏ', async () => {
  const { toY } = await import('./src/bank.js');
  const { gradeY } = await import('./src/diag.js');
  const { numVal } = await import('./src/ans.js');
  const { BANK } = await import('./src/bankdata.js');
  const bad = [];
  for (const [slot, L] of Object.entries(BANK))
    for (const it of L || [])
      for (const raw of it.ys || []) {
        if (raw.kind !== 'round' && raw.kind !== 'int') continue;
        const y = toY(raw);
        const good = numVal(raw.ans).val();
        // mọi chuỗi chấp nhận có √: bỏ dấu √ đi thì KHÔNG được chấm đúng (trừ khi trùng giá trị thật)
        for (const s of raw.acc.filter((z) => /√/.test(z))) {
          const fake = numVal(String(s).replace(/[^\d,./−-]/g, ''));
          const g = fake && gradeY(y, fake);
          if (g && g.ok && Math.abs(fake.val() - good) > 0.05 * Math.max(1, Math.abs(good)))
            bad.push(`${slot} ${it.id}/${raw.lab}: gõ ${fake.txt()} được chấm đúng`);
          const g2 = gradeY(y, numVal(s));
          if (!g2 || !g2.ok) bad.push(`${slot} ${it.id}/${raw.lab}: gõ đúng ${s} bị chấm sai`);
        }
        const g3 = gradeY(y, numVal(`${raw.ans} ${raw.unit || 'm'}`));
        if (!g3 || !g3.ok) bad.push(`${slot} ${it.id}/${raw.lab}: gõ kèm đơn vị bị chấm sai`);
      }
  assert(!bad.length, bad.slice(0, 8).join('\n'));
});
