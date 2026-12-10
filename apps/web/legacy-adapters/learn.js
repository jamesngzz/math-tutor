// ================= Tự luyện thích ứng (chị chốt 10/12/2026) =================
// Vì sao: KHOA luyện lại phần sai nhưng câu bị lặp (máy sinh số chỉ có vài số; câu vừa sửa hiện lại y hệt), và
// "thạo = đúng ngay 3 câu liên tiếp" cho thạo cả khi em làm theo một quy tắc sai mà vẫn ra đúng.
// Cách mới:
//  1. Reset một lần mức thạo cũ của mọi phần tự luyện (lịch sử từng câu vẫn giữ: S.logs, máy chủ).
//  2. Không lặp câu: mỗi câu là câu em chưa gặp (so với mọi câu đã làm ở bài kiểm tra và tự luyện).
//  3. Mức nắm của từng mảnh tính từ cách em làm (Bayesian Knowledge Tracing): đúng ngay câu mới thì tăng,
//     sai thì giảm, đúng nhờ "xem lại" không được tính là biết, câu "dễ nhầm" (quy tắc sai sẽ ra sai) nặng ký hơn.
//  4. Thạo = mức nắm ≥ 95%, ít nhất 3 câu mới đúng ngay, đúng câu dễ nhầm, và HÔM SAU đúng ngay 1 câu mới.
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
        g.errs = (g.errs || []).filter((e) => !e[0].eq(g.ans));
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
    g.errs = (g.errs || []).filter((e) => !e[0].eq(g.ans));
    if (fresh(k, g.q) || i > 55) return { k, kind: 'num', it: Object.assign({ d: k, id: k + '-p' }, g), q: strip(g.q), repeat: i > 55 };
  }
}
function lLabel(s) {
  if (s.mastered) return ['Thạo', 'ok'];
  if (s.pending) return ['Chờ kiểm tra lại ngày mai', 'mid'];
  return s.p < 0.4 ? ['Còn hổng', 'no'] : s.p < 0.7 ? ['Chưa chắc', 'mid'] : ['Khá chắc', 'mid'];
}
function lBar(k, name) {
  const s = lSkill(k),
    [t] = lLabel(s),
    pc = Math.round(s.p * 100);
  return `<div class="small" style="margin-top:6px"><b>${esc(name)}</b> · mức nắm <b>${s.mastered ? 100 : pc}%</b> · ${t}<div style="height:8px;background:#e3ece6;border-radius:6px;margin-top:4px"><div style="height:8px;width:${s.mastered ? 100 : pc}%;background:#13753f;border-radius:6px"></div></div></div>`;
}
// Chọn mảnh tiếp theo: mảnh tới hạn kiểm tra lại trước; sau đó một trong 3 mảnh có mức nắm thấp nhất,
// không quá 3 câu liền một mảnh (xen kẽ giúp nhớ lâu hơn).
function lPick(set) {
  const today = vnDay(Date.now());
  const all = LEARN_SETS[set]().map((x) => Object.assign(x, { s: lSkill(x.k) }));
  const due = all.find((x) => x.s.pending && x.s.pending < today && !x.s.mastered);
  if (due) return due;
  const L = lState(),
    last = L.last || [];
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
  const g = disc ? LEARN.GUESS_DISC : LEARN_DISC[x.k] ? LEARN.GUESS_EASY : LEARN.GUESS[x.kind] || 0.2;
  const right = !!r.first;
  if (!x.repeat || !right) {
    const post = right
      ? (s.p * (1 - LEARN.SLIP)) / (s.p * (1 - LEARN.SLIP) + (1 - s.p) * g)
      : (s.p * LEARN.SLIP) / (s.p * LEARN.SLIP + (1 - s.p) * (1 - g));
    s.p = post + (1 - post) * LEARN.T;
  }
  s.p = Math.min(0.999, Math.max(0.01, s.p));
  s.n++;
  if (right && !x.repeat) {
    s.ok++;
    if (disc) s.disc++;
  }
  if (!r.first && r.ok) s.nudge++; // đúng nhờ "xem lại": biết khi được nhắc, chưa tự làm được
  const day = vnDay(Date.now());
  let event = null;
  if (s.pending && s.pending < day && !s.mastered) {
    if (right && !x.repeat) {
      s.mastered = Date.now();
      event = 'mastered';
    } else {
      s.pending = null;
      s.p = Math.min(s.p, 0.7);
      event = 'confirm_fail';
    }
  } else if (!s.pending && !s.mastered && s.p >= LEARN.MASTER && s.ok >= LEARN.MIN_NEW_OK && (!LEARN_DISC[x.k] || s.disc >= 1)) {
    s.pending = day;
    event = 'pending';
  }
  const L = lState();
  L.last = (L.last || []).concat([x.k]).slice(-5);
  ev('learn', { k: x.k, p0: +p0.toFixed(3), p: +s.p.toFixed(3), first: right, ok: !!r.ok, disc, rep: !!x.repeat, ms, ev: event });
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
{
  const _practice = practice;
  practice = function (set) {
    if (!LEARN_SETS[set]) return _practice(set);
    const L = lState();
    if (!L.intro) {
      setProg(null);
      app.innerHTML = `<h1>Tự luyện kiểu mới</h1><div class="card"><p>Phần tự luyện bắt đầu lại từ đầu, theo cách mới:</p><ul><li><b>Không lặp câu:</b> mỗi câu là câu em chưa gặp.</li><li>Máy theo dõi <b>mức nắm</b> từng phần dựa trên cách em làm. Đúng ngay câu mới thì tăng. Phải bấm "xem lại" mới đúng thì chưa tính là nắm.</li><li><b>Thạo</b> khi em đúng ngay nhiều câu mới, đúng cả những câu dễ nhầm, và <b>hôm sau</b> vẫn làm đúng.</li></ul><p class="small mut">Lượt quay đã nhận vẫn giữ nguyên.</p></div><button class="btn pri" id="go">Bắt đầu</button>`;
      $('go').onclick = () => {
        L.intro = true;
        save();
        practice(set);
      };
      return;
    }
    ev('prac_start', { set, v: LEARN_V });
    const go = () => {
      const sk = lPick(set),
        x = lItem(sk.k);
      setProg(null);
      CURPRAC = true;
      const t0 = Date.now();
      const opts = {
        title: 'Luyện · ' + sk.name,
        mode: 'prac',
        extra: lBar(sk.k, sk.name),
        done: (r) => {
          const ms = Date.now() - t0;
          const g = GS();
          if (r.first && ms >= GAME.MIN_MS) {
            g.streak = (g.streak || 0) + 1;
            if (g.streak >= GAME.PRAC_STREAK) {
              g.streak = 0;
              award(1, GAME.PRAC_STREAK + ' câu đúng ngay liên tiếp', { prac: true });
            }
          } else if (!r.first) g.streak = 0;
          const s = lSkill(sk.k);
          if (!r.first && r.err && r.err.length) {
            s.miss = (s.miss || 0) + 1;
            if (s.miss >= 2) {
              S.flags.push({ t: Date.now(), d: sk.k, why: 'Sai 2 câu liên tiếp khi tự luyện' });
              s.miss = 0;
            }
          } else s.miss = 0;
          const e = lUpdate(x, r, ms);
          lSyncMast(set, sk.k);
          save();
          if (e === 'mastered') {
            ev('mastered', { id: sk.k, via: 'learn' });
            const got = award(set === 'KC' ? 1 : 2, 'Thạo ' + sk.name, { prac: true });
            hwCheck();
            save();
            app.innerHTML = `<h1>Thạo rồi!</h1><div class="card"><p>Hôm qua em đã gần thạo <b>${esc(sk.name)}</b>, hôm nay vẫn làm đúng câu mới. Em đã <b>thạo</b> phần này.</p>${got ? `<p>Em được <b>+${got} lượt quay</b>.</p>` : ''}<div class="row"><button class="btn pri" id="h">Về trang chính</button><button class="btn" id="m">Luyện tiếp</button></div></div>`;
            $('h').onclick = home;
            $('m').onclick = go;
            return;
          }
          if (e === 'pending') {
            app.innerHTML = `<h1>Gần thạo!</h1><div class="card"><p>Em đã làm đúng nhiều câu mới phần <b>${esc(sk.name)}</b>, kể cả câu dễ nhầm.</p><p><b>Ngày mai</b> máy hỏi lại 1 câu mới. Đúng ngay là em thạo phần này.</p><div class="row"><button class="btn pri" id="m">Luyện phần khác</button><button class="btn" id="h">Về trang chính</button></div></div>`;
            $('h').onclick = home;
            $('m').onclick = go;
            return;
          }
          if (e === 'confirm_fail') {
            app.innerHTML = `<h1>Chưa chắc lắm</h1><div class="card"><p>Câu kiểm tra lại phần <b>${esc(sk.name)}</b> chưa đúng ngay. Mình luyện thêm vài câu mới nhé.</p><div class="row"><button class="btn pri" id="m">Luyện tiếp</button></div></div>`;
            $('m').onclick = go;
            return;
          }
          go();
        },
      };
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
