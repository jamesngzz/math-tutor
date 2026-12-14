// ================= Tự luyện thích ứng (chị chốt 10/12/2026) =================
// Vì sao: KHOA luyện lại phần sai nhưng câu bị lặp (máy sinh số chỉ có vài số; câu vừa sửa hiện lại y hệt), và
// "thạo = đúng ngay 3 câu liên tiếp" cho thạo cả khi em làm theo một quy tắc sai mà vẫn ra đúng.
// Cách mới:
//  1. Reset một lần mức thạo cũ của mọi phần tự luyện (lịch sử từng câu vẫn giữ: S.logs, máy chủ).
//  2. Không lặp câu: mỗi câu là câu em chưa gặp (so với mọi câu đã làm ở bài kiểm tra và tự luyện).
//  3. Mức nắm của từng mảnh tính từ cách em làm (Bayesian Knowledge Tracing): đúng ngay câu mới thì tăng,
//     sai thì giảm, đúng nhờ "xem lại" không được tính là biết, câu "dễ nhầm" (quy tắc sai sẽ ra sai) nặng ký hơn.
//  4. Thạo = mức nắm ≥ 95%, ít nhất 3 câu đúng ngay LIỀN NHAU (tính từ lần sai gần nhất), trong đó có câu dễ nhầm,
//     và một ngày khác đúng ngay thêm 1 câu (14/12: sửa đếm dồn và câu lặp kẹt 0,7, xem lUpdate).
// Bài hình câu lẻ giữ cách cũ (đã có bộ chọn riêng). Mỗi câu ghi sự kiện 'learn' để chị xem trên trang theo dõi.
const LEARN_V = '2026-12-10';
const LEARN = {
  SLIP: 0.1, // biết mà vẫn sai (ẩu)
  T: 0.12, // xác suất học được sau mỗi câu
  // Xác suất đoán đúng khi chưa biết. Ở mảnh có câu "dễ nhầm", câu thường (quy tắc sai vẫn ra đúng) gần như
  // không chứng minh được gì nên đặt cao; câu dễ nhầm đặt thấp.
  GUESS: { num: 0.2, eq: 0.15, mcq: 0.3, order: 0.3, table: 0.2 },
  GUESS_DISC: 0.05,
  GUESS_EASY: 0.6,
  MASTER: 0.95,
  MIN_NEW_OK: 3,
};
// Câu "dễ nhầm": quy tắc sai thường gặp sẽ cho ra sai ở những câu này, nên đúng câu này mới chắc là hiểu.
const LEARN_DISC = {
  SQ_DEC: (q) => /\(0,[123]\)|\(0,0\d\)/.test(q), // (0,2)² = 0,04: quy tắc "bình phương chữ số rồi thêm 0," ra 0,4
  RT_DEC: (q) => /√0,0\d$|√0,0\d\D|√0,000\d/.test(q.replace(/\s/g, '')), // √0,04 = 0,2 (không phải 0,02)
  VAL_KX2: (q) => /x = −/.test(q), // 3 · (−2)²: dễ nhầm thành (3 · (−2))² hoặc −12
  VAL_KXSQ: (q) => /x = −/.test(q),
  'EQ:E4': () => true, // có hai nghiệm ±: đúng ngay là nhớ nghiệm âm
  'EQ:E5': () => true,
  'EQ:E6': () => true,
};

// Máy sinh số gốc chỉ có vài câu (√64, (0,3)²…): em làm vài lần là hết câu mới. Bổ sung câu cùng mảnh, cùng
// kiểu chữ, để luyện không lặp. Câu gốc vẫn được dùng trước.
const LEARN_MORE = {
  SQ_DEC() {
    const t = pick(['a', 'a', 'b', 'c']);
    if (t === 'a') { const k = ri(1, 9); return { q: `(${ds(k / 10)})<sup>2</sup> = ?`, ans: new F(k * k, 100), errs: [[new F(k * k, 10), 'K', 'Bình phương số có 1 chữ số thập phân ra số có 2 chữ số thập phân'], [new F(2 * k, 10), 'K', 'Bình phương không phải nhân 2']], hint: `${ds(k / 10)} = ${fr(k, 10)}`, sol: `(${ds(k / 10)})<sup>2</sup> = ${fr(k * k, 100)} = ${ds(k * k / 100)}` }; }
    if (t === 'b') { const k = ri(1, 5); return { q: `(${ds(k / 100)})<sup>2</sup> = ?`, ans: new F(k * k, 10000), errs: [[new F(k * k, 100), 'K', 'Số có 2 chữ số thập phân bình phương lên ra 4 chữ số thập phân']], hint: `${ds(k / 100)} = ${fr(k, 100)}`, sol: `(${ds(k / 100)})<sup>2</sup> = ${fr(k * k, 10000)} = ${ds(k * k / 10000)}` }; }
    const k = ri(11, 15); return { q: `(${ds(k / 10)})<sup>2</sup> = ?`, ans: new F(k * k, 100), errs: [[new F(k * k, 10), 'K', 'Bình phương số có 1 chữ số thập phân ra số có 2 chữ số thập phân']], hint: `${ds(k / 10)} = ${fr(k, 10)}`, sol: `(${ds(k / 10)})<sup>2</sup> = ${fr(k * k, 100)} = ${ds(k * k / 100)}` };
  },
  RT_DEC() {
    if (Math.random() < 0.7) { const k = ri(1, 12); return { q: `${sq(ds(k * k / 100))} = ?`, ans: new F(k, 10), errs: [[new F(k, 100), 'K', 'Thử lại: bình phương kết quả phải ra số trong căn'], [new F(k * k, 200), 'HALF', 'Căn không phải chia đôi']], hint: `${ds(k * k / 100)} = ${fr(k * k, 100)}`, sol: `${sq(ds(k * k / 100))} = ${sq(fr(k * k, 100))} = ${fr(k, 10)} = ${ds(k / 10)}` }; }
    const k = ri(1, 9); return { q: `${sq(ds(k * k / 10000))} = ?`, ans: new F(k, 100), errs: [[new F(k, 1000), 'K', 'Thử lại: bình phương kết quả phải ra số trong căn']], hint: `${ds(k * k / 10000)} = ${fr(k * k, 10000)}`, sol: `${sq(ds(k * k / 10000))} = ${sq(fr(k * k, 10000))} = ${fr(k, 100)} = ${ds(k / 100)}` };
  },
  RT_INT() { const n = ri(4, 25); return { q: `${sq(n * n)} = ?`, ans: new F(n), errs: [[new F(n * n / 2), 'HALF', 'Căn không phải chia đôi: tìm số nhân với chính nó']], hint: `Số nào nhân với chính nó bằng ${n * n}?`, sol: `${sq(n * n)} = ${n} vì ${n} · ${n} = ${n * n}` }; },
  SQ_INT() { const n = ri(2, 25); return { q: `${n}<sup>2</sup> = ?`, ans: new F(n * n), errs: [[new F(2 * n), 'K', 'Bình phương là nhân số đó với chính nó, không phải nhân 2']], hint: `${n}<sup>2</sup> = ${n} · ${n}`, sol: `${n}<sup>2</sup> = ${n} · ${n} = ${n * n}` }; },
  POW0() {
    const b = pick(['(−7)', '1000', '(−' + fr(1, 2) + ')', '(' + fr(2, 3) + ')', '0,5', '(−3,5)', '(−1)', '2026', '(−' + fr(9, 4) + ')', '(' + fr(1, 100) + ')', '(−0,25)', '15']);
    return { q: `${b}<sup>0</sup> = ?`, ans: new F(1), errs: [[new F(0), 'T0', 'Mọi số khác 0 mũ 0 đều bằng 1'], [new F(-1), 'T0', 'Mũ 0 luôn bằng 1, kể cả số âm']], hint: 'Mọi số khác 0 mũ 0 đều bằng 1.', sol: `${b}<sup>0</sup> = 1` };
  },
  DIV() {
    let a, b, c, d;
    do { b = ri(2, 9); a = ri(1, 9); d = ri(2, 9); c = ri(1, 9); } while (gcd(a, b) !== 1 || gcd(c, d) !== 1 || (a === c && b === d));
    const X = new F(a, b), Y = new F(c, d), ans = X.div(Y);
    return { q: `${fh(X)} : ${fh(Y)} = ?`, ans, errs: [[X.mul(Y), 'K', 'Chia cho một phân số là nhân với phân số đảo ngược']], hint: `Chia cho ${fh(Y)} là nhân với ${fh(new F(d, c))}.`, sol: `${fh(X)} : ${fh(Y)} = ${fh(X)} · ${fh(new F(d, c))} = ${fh(ans)}` };
  },
  VAL_KX2() { const k = ri(2, 6), x = pick([2, 3, 4, 5, -1, -2, -3]), xs = x < 0 ? `−${-x}` : x; return { q: `Khi x = ${xs}, tính ${k}x<sup>2</sup>.`, ans: new F(k * x * x), errs: [[new F(k * k * x * x), 'H1', `${k}x² = ${k} · x · x: bình phương x trước rồi mới nhân ${k}`], [new F(-k * x * x), 'K', 'Bình phương của số âm là số dương']], hint: `${k}x² nghĩa là ${k} · x · x.`, sol: `${k}x<sup>2</sup> = ${k} · (${xs})<sup>2</sup> = ${k} · ${x * x} = ${k * x * x}` }; },
  VAL_KXSQ() { const k = ri(2, 6), x = pick([2, 3, 4, -1, -2, -3]), xs = x < 0 ? `−${-x}` : x; return { q: `Khi x = ${xs}, tính (${k}x)<sup>2</sup>.`, ans: new F(k * k * x * x), errs: [[new F(k * x * x), 'H1', `(${k}x)² = ${k}x · ${k}x`], [new F(-k * k * x * x), 'K', 'Bình phương luôn không âm']], hint: `(${k}x)² = ${k}x · ${k}x.`, sol: `(${k}x)<sup>2</sup> = (${k * x})<sup>2</sup> = ${k * k * x * x}` }; },
};
const LEARN_SETS = {
  KC: () => KC_ORDER.map((k) => ({ k, name: KC[k].name })),
  EQ: () => ['E1', 'E2', 'E3', 'E4', 'E5', 'E6'].map((f) => ({ k: 'EQ:' + f, name: 'Tìm x · dạng ' + f.slice(1) })),
  TK: () => ['Q1', 'Q2', 'Q3', 'Q4'].map((q) => ({ k: 'TK:' + q, name: 'Thống kê · câu ' + q.slice(1) })),
};

// ---- Thiết kế 10/12 chiều: "chính xác mà không nản" (xem tài liệu "Luyện tập Toán 7: chính xác mà không nản") ----
const STOP = {
  RUN: 2, // số bài liền chưa đúng ngay thì dừng (Tiếng Anh dùng 3: bài Toán dài hơn)
  WIN_MS: 12 * 60e3, // 12 phút trong một mảnh mà độ chắc không lên thì dừng mức 1
  LOW_N: 6, // đã làm từ 6 câu mà độ chắc vẫn dưới LOW_P: mức 2
  LOW_P: 0.3,
  WAIT_S: 10, // nút làm tiếp ở màn dừng khoá 10 giây
  IDLE_MS: 3 * 60e3, // 3 phút không gõ gì: mời gợi ý
  BREAK_MS: 20 * 60e3, // 20 phút học thật trong ngày: gợi ý nghỉ, cho xem tiến bộ
};
// Mảnh nền của từng dạng tìm x: rối ở tìm x mà mảnh nền còn yếu thì luyện mảnh nền trước.
const LEARN_PREREQ = {
  'EQ:E1': ['DIV', 'SUBNEG', 'MIXED'],
  'EQ:E2': ['DIV', 'SUBNEG'],
  'EQ:E3': ['SUBNEG'],
  'EQ:E4': ['RT_INT', 'RT_FRAC'],
  'EQ:E5': ['RT_INT', 'RT_FRAC'],
  'EQ:E6': ['RT_FRAC', 'SUBNEG'],
};
// Gợi ý sau lần sai đầu theo đúng lỗi, dạng câu hỏi, không chứa đáp án.
// (Ghi chú lỗi gốc của mảnh này có câu "(0,3)² = 0,09": đúng câu đang hỏi thì lộ đáp án.)
const LEARN_NOTE = {
  SQ_DEC: { K: 'Kết quả của em cần có mấy chữ số sau dấu phẩy? Đếm lại nhé.' },
  RT_DEC: { K: 'Thử bình phương kết quả của em xem có ra đúng số trong căn không.', HALF: 'Căn không phải chia đôi: tìm số nhân với chính nó.' },
};
// Thẻ bài học (BẢN NHÁP, chờ chị duyệt chữ). seen = các câu dùng làm ví dụ trên thẻ: không bao giờ ra lại làm câu hỏi.
const LEARN_CARD = {
  SQ_DEC: {
    t: 'Bình phương số thập phân',
    rule: 'Bình phương phần chữ số (bỏ dấu phẩy), rồi đặt dấu phẩy sao cho số chữ số sau dấu phẩy gấp đôi số ban đầu.',
    steps: ['Bỏ dấu phẩy: 0,6 → 6, rồi 6² = 36.', '0,6 có 1 chữ số sau dấu phẩy, nên kết quả có 2 chữ số sau dấu phẩy: 0,36.'],
    ok: '(0,2)² = 0,04', bad: '(0,2)² = 0,4',
    trap: 'Khi bình phương ra số có 1 chữ số (2² = 4) thì phải thêm số 0: 0,04.',
    seen: ['(0,6)² = ?', '(0,2)² = ?'],
  },
  RT_DEC: {
    t: 'Căn bậc hai số thập phân',
    rule: 'Căn bậc hai của a là số không âm mà bình phương lên bằng a.',
    steps: ['√0,49: số nào bình phương bằng 0,49? 0,7² = 0,49, nên √0,49 = 0,7.', 'Luôn thử lại bằng cách bình phương kết quả.'],
    ok: '√0,04 = 0,2 (vì 0,2² = 0,04)', bad: '√0,04 = 0,02 (vì 0,02² = 0,0004, không phải 0,04)',
    trap: 'Số chữ số sau dấu phẩy của căn bằng một nửa số chữ số trong căn.',
    seen: ['√0,49 = ?', '√0,04 = ?'],
  },
  'EQ:E4': 'PM', 'EQ:E5': 'PM', 'EQ:E6': 'PM',
  'EQ:E1': 'MOVE', 'EQ:E2': 'MOVE', 'EQ:E3': 'MOVE',
  PM: {
    t: 'Tìm x khi có bình phương',
    rule: 'Nếu A² = c với c > 0 thì A = √c hoặc A = −√c. Có hai giá trị.',
    steps: ['x² = 25 → x = 5 hoặc x = −5.', '(x + 1)² = 9 → x + 1 = 3 hoặc x + 1 = −3, rồi giải tiếp từng trường hợp.'],
    ok: 'x² = 25 ⇒ x = 5 hoặc x = −5', bad: 'x² = 25 ⇒ x = 5',
    trap: '(−5)² cũng bằng 25: đừng quên giá trị âm. Gõ thêm giá trị bằng nút "+ thêm giá trị".',
    seen: [],
  },
  MOVE: {
    t: 'Tìm x: chuyển vế',
    rule: 'Chuyển một số hạng từ vế này sang vế kia thì đổi dấu số hạng đó.',
    steps: ['x + 3/4 = 2 → x = 2 − 3/4 = 5/4.', 'Có hệ số nhân với x thì chuyển số hạng trước, chia cho hệ số sau.'],
    ok: '2x + 1 = 7 ⇒ 2x = 7 − 1', bad: '2x + 1 = 7 ⇒ 2x = 7 + 1',
    trap: 'Vế phải có hai giá trị (… hoặc …) thì trừ ở cả hai giá trị.',
    seen: [],
  },
};
const lCard = (k) => { let c = LEARN_CARD[k]; if (typeof c === 'string') c = LEARN_CARD[c]; return c || null; };
function lCardHTML(c) {
  return `<h2>${esc(c.t)}</h2><div style="text-align:left"><p><b>Quy tắc:</b> ${esc(c.rule)}</p><p><b>Cách làm:</b></p><ol>${c.steps.map((x) => `<li>${esc(x)}</li>`).join('')}</ol><div class="row" style="gap:10px;flex-wrap:wrap"><div class="card" style="flex:1;min-width:200px;border-left:4px solid #13753f"><b>Đúng</b><br>${esc(c.ok)}</div><div class="card" style="flex:1;min-width:200px;border-left:4px solid #d64533"><b>Sai</b><br>${esc(c.bad)}</div></div><p><b>Bẫy hay gặp:</b> ${esc(c.trap)}</p></div>`;
}
function lCardOverlay(k, cb) {
  const c = lCard(k);
  if (!c) return cb && cb();
  const ov = document.createElement('div');
  ov.className = 'ovl';
  ov.innerHTML = `<div class="ovc">${lCardHTML(c)}<button class="btn pri" id="lc-ok">Em hiểu rồi, làm bài</button></div>`;
  document.body.appendChild(ov);
  ev('learn_card', { sk: k });
  ov.querySelector('#lc-ok').onclick = () => { ov.remove(); cb && cb(); };
}
window.__showCard = (k) => lCardOverlay(k);

const vnDay = (t) => new Date(t + 7 * 3600e3).toISOString().slice(0, 10);

// Reset một lần cho mỗi phiên bản luật. Giữ bản cũ trong S.learnOld để khôi phục được.
function lState() {
  if (S.learn && S.learn.v === LEARN_V) return S.learn;
  S.learnOld = (S.learnOld || []).concat([{ at: Date.now(), mast: S.mast || {}, learn: S.learn || null }]).slice(-3);
  S.mast = {};
  const g = GS();
  g.streak = 0;
  S.learn = { v: LEARN_V, reset: Date.now(), sk: {}, intro: false };
  ev('learn_reset', { v: LEARN_V });
  save();
  return S.learn;
}
// Mức nắm ban đầu lấy từ bài kiểm tra.
function lInit(k) {
  if (k.startsWith('EQ:')) {
    const L = S.logs.filter((l) => l.m === 'diag' && l.id === 'EQ-' + k.slice(3));
    return L.length ? (L[0].ok ? 0.5 : 0.2) : 0.3;
  }
  if (k.startsWith('TK:')) {
    const L = S.logs.filter((l) => l.m === 'diag' && l.id === 'TK-' + k.slice(3));
    return L.length ? (L[0].ok ? 0.5 : 0.2) : 0.3;
  }
  const st = (summary().kc[k] || {}).st;
  return st === 'ok' ? 0.6 : st === 'self' ? 0.35 : st === 'help' ? 0.15 : 0.3;
}
function lSkill(k) {
  const L = lState();
  return L.sk[k] || (L.sk[k] = { p: lInit(k), n: 0, ok: 0, disc: 0, nudge: 0, miss: 0, pending: null, mastered: null });
}
function lSeen(d) {
  const s = new Set();
  const c = lCard(d);
  if (c) c.seen.forEach((q) => s.add(q.replace(/\s+/g, '')));
  S.logs.forEach((l) => {
    if (l.d === d && l.q) s.add(String(l.q).replace(/\s+/g, ''));
  });
  return s;
}
// Sinh câu em chưa gặp. Hết câu mới (dạng có ít số) thì cho câu cũ nhưng không dùng làm bằng chứng.
function lItem(k) {
  const fresh = (d, q) => !lSeen(d).has(String(strip(q)).replace(/\s+/g, ''));
  // Ưu tiên câu dễ nhầm khi: kiểm tra lại hôm sau, hoặc mức nắm đã khá mà chưa đúng câu dễ nhầm nào.
  const s0 = lSkill(k),
    D = LEARN_DISC[k];
  const wantDisc = !!D && ((s0.pending && s0.pending < vnDay(Date.now())) || (s0.p > 0.6 && !s0.disc) || Math.random() < 0.3);
  if (wantDisc && !k.startsWith('EQ:')) {
    for (let i = 0; i < 80; i++) {
      const g = LEARN_MORE[k] && i % 2 ? LEARN_MORE[k]() : KC[k].gen(1);
      if (D(strip(g.q)) && fresh(k, g.q)) {
        g.errs = (g.errs || []).filter((e) => !e[0].eq(g.ans)).map((e) => (LEARN_NOTE[k] && LEARN_NOTE[k][e[1]] ? [e[0], e[1], LEARN_NOTE[k][e[1]]] : e));
        return { k, kind: 'num', it: Object.assign({ d: k, id: k + '-p' }, g), q: strip(g.q), repeat: false };
      }
    }
  }
  for (let i = 0; i < 60; i++) {
    if (k === 'ORDER') {
      const oi = ri(1, ORDER_ITEMS.length - 1),
        q = ORDER_ITEMS[oi].parts.join(' ');
      if (!lSeen('ORDER').has(q.replace(/\s+/g, '')) || i > 40) return { k, kind: 'order', oi, q, repeat: i > 40 };
      continue;
    }
    if (k.startsWith('EQ:')) {
      const it = genEQ(k.slice(3)),
        q = `${showL(it.L)} = ${showV(it.R)}`;
      if (fresh('EQ', q) || i > 40) return { k, kind: 'eq', it, q: strip(q), repeat: i > 40 };
      continue;
    }
    if (k.startsWith('TK:')) {
      const it = genTK(k.slice(3)),
        q = it.q + '|' + (it.ctx || '').replace(/<[^>]*>/g, '');
      if (!lSeen('TK').has(strip(it.q).replace(/\s+/g, '')) || i > 20) return { k, kind: it.kind === 'num' ? 'num' : 'table', it, q, repeat: false };
      continue;
    }
    const g = LEARN_MORE[k] && (i >= 15 || Math.random() < 0.4) ? LEARN_MORE[k]() : KC[k].gen(1);
    g.errs = (g.errs || []).filter((e) => !e[0].eq(g.ans)).map((e) => (LEARN_NOTE[k] && LEARN_NOTE[k][e[1]] ? [e[0], e[1], LEARN_NOTE[k][e[1]]] : e));
    if (fresh(k, g.q) || i > 55) return { k, kind: 'num', it: Object.assign({ d: k, id: k + '-p' }, g), q: strip(g.q), repeat: i > 55 };
  }
}
function lLabel(s) {
  if (s.mastered) return ['Thạo', 'ok'];
  if (s.pending) return ['Chờ kiểm tra lại ngày mai', 'mid'];
  return s.p < 0.4 ? ['Còn hổng', 'no'] : s.p < 0.7 ? ['Chưa chắc', 'mid'] : ['Khá chắc', 'mid'];
}
// "Còn khoảng N câu": nếu từ giờ em đúng ngay liên tiếp thì cần bao nhiêu câu để gần thạo.
function lNeed(k, kind) {
  const s = lSkill(k);
  if (s.mastered || s.pending) return 0;
  let q = s.p, n = 0, needDisc = !!LEARN_DISC[k] && !s.runDisc;
  while ((q < LEARN.MASTER || needDisc || (s.run || 0) + n < LEARN.MIN_NEW_OK) && n < 30) {
    const g = needDisc ? LEARN.GUESS_DISC : LEARN_DISC[k] ? LEARN.GUESS_EASY : LEARN.GUESS[kind] || 0.2;
    const post = (q * (1 - LEARN.SLIP)) / (q * (1 - LEARN.SLIP) + (1 - q) * g);
    q = post + (1 - post) * LEARN.T;
    needDisc = false;
    n++;
  }
  return n;
}
function lBar(k, name, kind) {
  const s = lSkill(k),
    [t] = lLabel(s),
    pc = Math.round(s.p * 100),
    n = lNeed(k, kind);
  const L = lState();
  const d = L.delta;
  const dl = d ? `<div class="small" style="margin-top:4px;color:${d.v >= 0 ? '#13753f' : '#8a5a00'}">Câu trước${d.k !== k ? ' (' + esc(d.name) + ')' : ''}: <b>${d.v >= 0 ? '+' : '−'}${Math.abs(d.v)}%</b> · ${esc(d.why)}</div>` : '';
  const next = s.mastered ? 'đã thạo' : s.pending ? 'mai làm đúng 1 câu mới là thạo' : `còn khoảng ${n} câu đúng ngay`;
  const card = lCard(k) ? ` · <a href="#" onclick="window.__showCard('${k}');return false">Xem lý thuyết</a>` : '';
  return `<div class="small" style="margin-top:6px"><b>${esc(name)}</b> · độ chắc <b>${s.mastered ? 100 : pc}%</b> · ${t} · ${next}${card}<div style="height:8px;background:#e3ece6;border-radius:6px;margin-top:4px"><div style="height:8px;width:${s.mastered ? 100 : pc}%;background:#13753f;border-radius:6px"></div></div>${dl}</div>`;
}
const lLocked = (k) => (lState().lock || {})[k] === vnDay(Date.now());
// Chọn mảnh tiếp theo: đường vòng về mảnh nền (nếu có) → mảnh tới hạn kiểm tra lại → một trong 3 mảnh
// yếu nhất, không quá 3 câu liền một mảnh. Bỏ qua mảnh đang khoá hôm nay. "best": mảnh em đang tốt nhất
// (để kết thúc bằng một lần đúng sau khi dừng).
function lPick(set, best) {
  const today = vnDay(Date.now()),
    L = lState();
  if (L.detour && L.detour.left > 0 && L.detour.set === set) {
    const name = (KC[L.detour.k] || {}).name || L.detour.k;
    return { k: L.detour.k, name, s: lSkill(L.detour.k), detour: true };
  }
  const all = LEARN_SETS[set]().map((x) => Object.assign(x, { s: lSkill(x.k) })).filter((x) => !lLocked(x.k));
  if (!all.length) return null;
  if (best) {
    const c = all.filter((x) => !x.s.mastered).sort((a, b) => b.s.p - a.s.p);
    if (c.length) return c[0];
  }
  const due = all.find((x) => x.s.pending && x.s.pending < today && !x.s.mastered);
  if (due) return due;
  const last = L.last || [];
  let cand = all.filter((x) => !x.s.mastered && !x.s.pending);
  if (!cand.length) cand = all.filter((x) => !x.s.mastered);
  if (!cand.length) cand = all;
  const same = last.length >= 3 && last.slice(-3).every((k) => k === last[last.length - 1]);
  if (same && cand.length > 1) cand = cand.filter((x) => x.k !== last[last.length - 1]);
  cand.sort((a, b) => a.s.p - b.s.p);
  return pick(cand.slice(0, 3));
}
function lUpdate(x, r, ms) {
  const s = lSkill(x.k),
    p0 = s.p;
  const disc = !!(LEARN_DISC[x.k] && LEARN_DISC[x.k](x.q));
  // Câu lặp (máy đã hết câu mới của mảnh này, vd ORDER chỉ có 3 câu): đúng thì chỉ tính nhẹ như câu dễ đoán.
  // Trước 14/12: câu lặp đúng không cập nhật gì, còn ở ngày xác nhận thì bị coi là "xác nhận hỏng" và đặt cứng 0,7 → kẹt mãi.
  const g = x.repeat ? LEARN.GUESS_EASY : disc ? LEARN.GUESS_DISC : LEARN_DISC[x.k] ? LEARN.GUESS_EASY : LEARN.GUESS[x.kind] || 0.2;
  const right = !!r.first;
  const post = right
    ? (s.p * (1 - LEARN.SLIP)) / (s.p * (1 - LEARN.SLIP) + (1 - s.p) * g)
    : (s.p * LEARN.SLIP) / (s.p * LEARN.SLIP + (1 - s.p) * (1 - g));
  s.p = Math.min(0.999, Math.max(0.01, post + (1 - post) * LEARN.T));
  s.n++;
  if (right && !x.repeat) {
    s.ok++;
    if (disc) s.disc++;
  }
  // Chuỗi đúng ngay TÍNH TỪ LẦN SAI GẦN NHẤT (từ 14/12). Trước đây đếm dồn cả những câu đúng trước khi em vừa sai
  // đúng quy tắc sai, nên SQ_DEC: sai (0,1)² = 0,1 rồi 2 câu đúng là đủ điều kiện.
  if (right) {
    s.run = (s.run || 0) + 1;
    if (disc) s.runDisc = (s.runDisc || 0) + 1;
  } else {
    s.run = 0;
    s.runDisc = 0;
  }
  if (!r.first && r.ok) s.nudge++; // đúng nhờ "xem lại": biết khi được nhắc, chưa tự làm được
  const day = vnDay(Date.now());
  let event = null;
  if (s.pending && s.pending < day && !s.mastered) {
    // Ngày xác nhận (sau ngày đạt điều kiện): đúng ngay thì thạo. Câu lặp cũng tính khi mảnh đã hết câu mới.
    if (right) {
      s.mastered = Date.now();
      event = 'mastered';
    } else {
      s.pending = null;
      s.p = Math.min(s.p, 0.7);
      event = 'confirm_fail';
    }
  } else if (!s.pending && !s.mastered && s.p >= LEARN.MASTER && s.run >= LEARN.MIN_NEW_OK && (!LEARN_DISC[x.k] || (s.runDisc || 0) >= 1)) {
    // Thạo cần: mức nắm ≥ 95%, ≥ 3 câu đúng ngay liền (không sai câu nào xen giữa), có câu dễ nhầm, rồi một ngày KHÁC đúng ngay thêm 1 câu.
    s.pending = day;
    event = 'pending';
  }
  const L = lState();
  L.last = (L.last || []).concat([x.k]).slice(-5);
  const dv = Math.round((s.p - p0) * 100);
  const why = right ? (disc ? 'đúng câu dễ nhầm, giỏi lắm' : x.repeat ? 'đúng ngay (câu đã gặp nên tính ít)' : 'đúng ngay') : r.ok ? 'đúng ở lần thử sau: lần tới em tự kiểm tra trước khi bấm nhé' : 'không sao, câu sau sẽ khác';
  L.delta = { k: x.k, name: x.name || x.k, v: dv, why };
  ev('learn', { sk: x.k, p0: +p0.toFixed(3), p: +s.p.toFixed(3), first: right, ok: !!r.ok, disc, rep: !!x.repeat, ms, ev: event });
  return event;
}
// Mảnh "Tìm x" / "Thống kê" của trang chính và bài về nhà vẫn dùng S.mast['EQ'] / S.mast['TK'].
function lSyncMast(set, k) {
  const s = lSkill(k);
  if (s.mastered) {
    const id = set === 'KC' ? k : null;
    if (id && !(S.mast[id] && S.mast[id].mastered)) S.mast[id] = { s: 3, mastered: true, at: s.mastered };
  }
  if (set !== 'KC') {
    const all = LEARN_SETS[set]().every((x) => lSkill(x.k).mastered);
    if (all && !(S.mast[set] && S.mast[set].mastered)) S.mast[set] = { s: 3, mastered: true, at: Date.now() };
  }
}
// Câu em vừa làm (đề, em gõ gì, đáp án): gửi kèm sự kiện dừng để chị thấy em hiểu nhầm ở đâu.
function lRecent(x, r, t0) {
  const logs = (S.logs || []).filter((l) => l.t >= t0);
  const a = logs.length ? logs[logs.length - 1].a : '';
  const ans = x.kind === 'eq' ? (x.it.ans || []).map((v) => v.txt()).join(' ; ') : x.it && x.it.ans && x.it.ans.txt ? x.it.ans.txt() : '';
  return { q: x.q, a: String(a || '').slice(0, 80), ans, first: !!r.first, ok: !!r.ok, t: Date.now() };
}
// Dừng: trả về màn hình cần hiện (null = làm tiếp bình thường).
function lStop(set, sk, x, r, ms) {
  const s = lSkill(sk.k),
    L = lState();
  s.recent = (s.recent || []).concat([x.rec]).slice(-4);
  if (r.first) { s.run = 0; } else s.run = (s.run || 0) + 1;
  // cửa sổ "không lên": cộng dồn thời gian khi độ chắc chưa lên quá 5 điểm so với đầu cửa sổ
  if (!s.win || s.p > s.win.p0 + 0.05) s.win = { p0: s.p, ms: 0 };
  else s.win.ms += ms;
  if (L.detour && L.detour.k === sk.k) {
    L.detour.left--;
    if (r.first) L.detour.ok = (L.detour.ok || 0) + 1;
    if (L.detour.left <= 0 || L.detour.ok >= 2) L.detour = null;
    return null; // mảnh nền: không dừng thêm
  }
  const sinceN = s.n - (s.nAtStop || 0);
  const lvl2 = (s.run >= STOP.RUN && s.stop1) || (sinceN >= STOP.LOW_N && s.p < STOP.LOW_P);
  const lvl1 = !lvl2 && (s.run >= STOP.RUN || s.win.ms >= STOP.WIN_MS);
  if (!lvl1 && !lvl2) { if (r.first && s.run === 0 && s.stop1 && s.p > (s.pStop || 0) + 0.1) s.stop1 = false; return null; }
  const why = s.run >= STOP.RUN ? `${s.run} bài liền chưa đúng ngay` : s.win.ms >= STOP.WIN_MS ? '12 phút mà độ chắc chưa lên' : `đã làm ${sinceN} câu, độ chắc dưới 30%`;
  s.run = 0; s.win = null; s.nAtStop = s.n; s.pStop = s.p;
  if (lvl2) {
    L.lock = L.lock || {};
    L.lock[sk.k] = vnDay(Date.now());
    s.stop1 = false;
    S.flags.push({ t: Date.now(), d: sk.k, why: 'Cần chị giảng: ' + sk.name });
    ev('stuck', { sk: sk.k, lvl: 2, why, p: +s.p.toFixed(3), lock: true, items: s.recent });
    return 'lvl2';
  }
  s.stop1 = true;
  // Rối ở tìm x mà mảnh nền còn yếu: luyện mảnh nền trước (tối đa 3 câu, xong sớm nếu đúng ngay 2 câu).
  const weak = (LEARN_PREREQ[sk.k] || []).map((k) => ({ k, p: lSkill(k).p })).filter((o) => o.p < 0.5 && !lLocked(o.k)).sort((a, b) => a.p - b.p)[0];
  if (weak) L.detour = { set, k: weak.k, from: sk.k, left: 3 };
  S.flags.push({ t: Date.now(), d: sk.k, why: 'Rối ở ' + sk.name + ' (máy đã bắt đọc lại)' });
  ev('stuck', { sk: sk.k, lvl: 1, why, p: +s.p.toFixed(3), lock: false, prereq: weak ? weak.k : null, items: s.recent });
  return weak ? 'lvl1_prereq' : 'lvl1';
}
function lStopScreen(kind, sk, go) {
  const s = lSkill(sk.k), L = lState();
  const rows = (s.recent || []).slice(-3).map((it) => `<tr><td>${esc(it.q)}</td><td>${esc(it.a)}</td><td><b>${esc(it.ans)}</b></td></tr>`).join('');
  const tbl = rows ? `<table class="log"><tr><th>Câu</th><th>Em gõ</th><th>Đáp án</th></tr>${rows}</table>` : '';
  const c = lCard(sk.k);
  if (kind === 'lvl2') {
    app.innerHTML = `<h1>Mảnh này chị sẽ giảng cho em</h1><div class="card"><p>Có những bài cần chị giảng trực tiếp mới dễ hiểu. Đây không phải lỗi của em. Chị đã được báo và sẽ giảng phần <b>${esc(sk.name)}</b> cho em.</p><p>Hôm nay mình tạm để mảnh này lại, em sang phần em đang làm tốt nhé.</p></div><div class="row"><button class="btn pri" id="m">Sang phần khác</button><button class="btn" id="h">Về trang chính</button></div>`;
    $('h').onclick = home;
    $('m').onclick = () => go(true);
    return;
  }
  const pre = kind === 'lvl1_prereq' ? `<p>Phần này cần chắc <b>${esc((KC[L.detour.k] || {}).name || L.detour.k)}</b> trước. Mình luyện nhanh vài câu phần đó, tìm x sẽ dễ hơn.</p>` : '';
  app.innerHTML = `<h1>Mảnh này em đang rối</h1><div class="card"><p>Mình xem lại mấy câu vừa làm nhé.</p>${tbl}${pre}</div>${c ? `<div class="card">${lCardHTML(c)}</div>` : ''}<div class="row"><button class="btn pri" id="m" disabled>Làm tiếp (${STOP.WAIT_S})</button><button class="btn" id="h">Về trang chính</button></div>`;
  $('h').onclick = home;
  let n = STOP.WAIT_S;
  const b = $('m');
  const tick = setInterval(() => { n--; if (!b.isConnected) return clearInterval(tick); if (n <= 0) { clearInterval(tick); b.disabled = false; b.textContent = 'Làm tiếp'; } else b.textContent = `Làm tiếp (${n})`; }, 1000);
  b.onclick = () => go(true);
}
// Bí: 3 phút không gõ/bấm gì khi tab đang mở → mời gợi ý (một lần mỗi câu).
let L_ACT = Date.now();
['keydown', 'pointerdown', 'input'].forEach((t) => document.addEventListener(t, () => { L_ACT = Date.now(); }, true));
function lIdleWatch(id) {
  const t = setInterval(() => {
    const fb = document.getElementById('fb');
    if (!fb || lIdleWatch.cur !== id) return clearInterval(t);
    if (document.visibilityState !== 'visible' || Date.now() - L_ACT < STOP.IDLE_MS || fb.innerHTML) return;
    clearInterval(t);
    fb.innerHTML = fbHTML('hint', 'Bí à? Bấm <b>Em không hiểu</b> để xem gợi ý nhé' + (document.getElementById('idk') ? '' : ', hoặc chọn một bước rồi thử') + '.');
    ev('learn_idle', { id });
  }, 15000);
}
// "Em không hiểu" khi chưa làm: chỉ gợi ý + thẻ bài học, chưa cho lời giải (scripts/build-legacy.mjs gọi hàm này).
window.__idk = (it) => {
  const k = lIdk.k;
  ev('learn_idk', { sk: k });
  const s = k ? lSkill(k) : null;
  if (s) s.idk = (s.idk || 0) + 1;
  return `<b>Gợi ý:</b> ${it.hint}${k && lCard(k) ? ` <a href="#" onclick="window.__showCard('${k}');return false">Xem lý thuyết</a>` : ''}<br><span class="small">Em thử làm nhé. Sau khi thử, nếu vẫn chưa đúng thì máy sẽ hiện lời giải.</span>`;
};
const lIdk = { k: null };
{
  const _practice = practice;
  practice = function (set) {
    if (!LEARN_SETS[set]) return _practice(set);
    const L = lState();
    if (!L.intro) {
      setProg(null);
      app.innerHTML = `<h1>Tự luyện kiểu mới</h1><div class="card"><p>Phần tự luyện bắt đầu lại từ đầu, theo cách mới:</p><ul><li><b>Không lặp câu:</b> mỗi câu là câu em chưa gặp.</li><li>Máy theo dõi <b>độ chắc</b> từng phần dựa trên cách em làm. Đúng ngay câu mới thì tăng. Phải bấm "xem lại" mới đúng thì chưa tính là nắm.</li><li><b>Thạo</b> khi em đúng ngay nhiều câu mới, đúng cả những câu dễ nhầm, và <b>hôm sau</b> vẫn làm đúng.</li><li>Phần nào em đang rối, máy sẽ dừng lại cho em xem lại bài, hoặc báo chị giảng.</li></ul><p class="small mut">Lượt quay đã nhận vẫn giữ nguyên.</p></div><button class="btn pri" id="go">Bắt đầu</button>`;
      $('go').onclick = () => { L.intro = true; save(); practice(set); };
      return;
    }
    ev('prac_start', { set, v: LEARN_V });
    const go = (best) => {
      const sk = lPick(set, best);
      if (!sk) {
        app.innerHTML = `<h1>Hôm nay xong phần này rồi</h1><div class="card"><p>Các mảnh còn lại của phần này chị sẽ giảng cho em. Em sang phần khác hoặc nghỉ nhé.</p></div><button class="btn pri" id="h">Về trang chính</button>`;
        $('h').onclick = home;
        return;
      }
      // Nghỉ: 20 phút học thật trong ngày → cho xem tiến bộ hôm nay (một lần mỗi ngày).
      const day = vnDay(Date.now());
      if (!L.day || L.day.d !== day) L.day = { d: day, ms: 0, shown: false, p0: {} };
      if (L.day.ms >= STOP.BREAK_MS && !L.day.shown) {
        L.day.shown = true;
        save();
        const up = Object.entries(L.day.p0).map(([k, p0]) => ({ k, p0, p: lSkill(k).p })).filter((o) => o.p - o.p0 >= 0.05);
        app.innerHTML = `<h1>Em học được 20 phút rồi</h1><div class="card">${up.length ? `<p>Hôm nay em đã tiến lên:</p><ul>${up.map((o) => `<li>${esc((KC[o.k] || {}).name || o.k)}: ${Math.round(o.p0 * 100)}% → <b>${Math.round(o.p * 100)}%</b></li>`).join('')}</ul>` : '<p>Em đã làm đều tay. Nghỉ một chút để đầu óc tỉnh táo rồi làm tiếp nhé.</p>'}</div><div class="row"><button class="btn pri" id="h">Nghỉ thôi</button><button class="btn" id="m">Làm tiếp</button></div>`;
        $('h').onclick = home;
        $('m').onclick = () => go();
        return;
      }
      const first = !(lSkill(sk.k).n || lSkill(sk.k).cardSeen);
      if (first && lCard(sk.k)) { lSkill(sk.k).cardSeen = true; save(); return lCardOverlay(sk.k, () => go()); }
      const x = lItem(sk.k);
      x.name = sk.name;
      if (!(sk.k in L.day.p0)) L.day.p0[sk.k] = lSkill(sk.k).p;
      setProg(null);
      CURPRAC = true;
      lIdk.k = sk.k;
      const t0 = Date.now();
      const kind = x.kind === 'eq' ? 'eq' : x.kind;
      const opts = {
        title: 'Luyện · ' + sk.name + (sk.detour ? ' (luyện phần nền trước)' : ''),
        mode: 'prac',
        extra: lBar(sk.k, sk.name, kind),
        done: (r) => {
          lIdleWatch.cur = null;
          const ms = Date.now() - t0;
          L.day.ms += Math.min(ms, 10 * 60e3);
          const g = GS();
          if (r.first && ms >= GAME.MIN_MS) {
            g.streak = (g.streak || 0) + 1;
            if (g.streak >= GAME.PRAC_STREAK) { g.streak = 0; award(1, GAME.PRAC_STREAK + ' câu đúng ngay liên tiếp', { prac: true }); }
          } else if (!r.first) g.streak = 0;
          x.rec = lRecent(x, r, t0);
          const e = lUpdate(x, r, ms);
          lSyncMast(set, sk.k);
          const stop = lStop(set, sk, x, r, ms);
          save();
          if (e === 'mastered') {
            ev('mastered', { id: sk.k, via: 'learn' });
            const got = award(set === 'KC' ? 1 : 2, 'Thạo ' + sk.name, { prac: true });
            hwCheck();
            save();
            app.innerHTML = `<h1>Thạo rồi!</h1><div class="card"><p>Hôm qua em đã gần thạo <b>${esc(sk.name)}</b>, hôm nay vẫn làm đúng câu mới. Em đã <b>thạo</b> phần này.</p>${got ? `<p>Em được <b>+${got} lượt quay</b>.</p>` : ''}<div class="row"><button class="btn pri" id="h">Về trang chính</button><button class="btn" id="m">Luyện tiếp</button></div></div>`;
            $('h').onclick = home;
            $('m').onclick = () => go();
            return;
          }
          if (e === 'pending') {
            app.innerHTML = `<h1>Gần thạo!</h1><div class="card"><p>Em đã làm đúng nhiều câu mới phần <b>${esc(sk.name)}</b>, kể cả câu dễ nhầm.</p><p><b>Ngày mai</b> máy hỏi lại 1 câu mới. Đúng ngay là em thạo phần này.</p><div class="row"><button class="btn pri" id="m">Luyện phần khác</button><button class="btn" id="h">Về trang chính</button></div></div>`;
            $('h').onclick = home;
            $('m').onclick = () => go();
            return;
          }
          if (stop) return lStopScreen(stop, sk, go);
          if (e === 'confirm_fail') {
            app.innerHTML = `<h1>Chưa chắc lắm</h1><div class="card"><p>Câu kiểm tra lại phần <b>${esc(sk.name)}</b> chưa đúng ngay. Mình luyện thêm vài câu mới nhé.</p><div class="row"><button class="btn pri" id="m">Luyện tiếp</button></div></div>`;
            $('m').onclick = () => go();
            return;
          }
          go();
        },
      };
      lIdleWatch.cur = x.k + '|' + t0;
      lIdleWatch(lIdleWatch.cur);
      if (x.kind === 'order') return askOrder(x.oi, opts);
      if (x.kind === 'eq') return askSolve(x.it, opts);
      if (x.k.startsWith('TK:')) return x.it.kind === 'num' ? askNum(x.it, opts) : askOther(x.it, opts);
      return askNum(x.it, opts);
    };
    go();
  };
  // Trang chính: lần đầu mở sau khi có luật mới thì reset (sau khi đã tải tiến độ từ máy chủ) và vẽ lại.
  const lHome = () => {
    try {
      if (typeof SYNC === 'undefined' || !SYNC.ready || !S || (S.learn && S.learn.v === LEARN_V)) return;
      // Chỉ reset khi đã tải được bản máy chủ (mất mạng lúc mở trang → chưa biết máy chủ đã có mức nắm hay chưa → không reset).
      if (SYNC.on() && !SYNC.restored) return;
      if (!(S.diag && S.diag.done)) return; // chưa mở tự luyện thì chưa cần reset
      lState();
      if (document.querySelector('[data-p]')) home();
    } catch (e) {}
  };
  const go2 = () => {
    const a = document.getElementById('app');
    if (!a) return setTimeout(go2, 200);
    new MutationObserver(lHome).observe(a, { childList: true });
    lHome();
  };
  go2();
}
// Cho test (Playwright).
window.__learn = { state: () => S.learn, skill: lSkill, item: lItem, update: lUpdate, pick: lPick };
