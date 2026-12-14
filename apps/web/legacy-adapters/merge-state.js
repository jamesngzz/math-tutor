// ================= Gộp hai bản trạng thái (thay cho "bản này ghi đè bản kia") =================
// Lỗi 13/12 (T-025): hai tab / hai máy / lần gửi lúc ẩn tab cùng ghi → máy chủ trả 409 → trang cũ lấy nguyên bản
// máy chủ (mất phần máy này vừa làm) hoặc gửi đè nguyên bản máy này (mất phần máy kia vừa làm).
// Giờ: luôn GỘP. Nguyên tắc: không bao giờ làm mất thứ em đã đạt được ở bất kỳ bên nào.
//  - lượt quay nhận: hợp lịch sử nhận (hist); cầu thủ: hợp; đội hình: giữ bên a, điền ô trống từ bên b;
//  - mức thạo / mức nắm từng mảnh: lấy bên đã làm nhiều câu hơn của mảnh đó; thạo thắng chưa thạo;
//  - kết quả làm đề / luyện theo dạng: hợp theo từng câu; cờ, bài dẫn đã xong: hợp;
//  - bài kiểm tra: bên đã xong / làm xa hơn.
// a = bản ưu tiên khi hoà (máy đang dùng), b = bản còn lại. Hàm thuần: không đọc S, không DOM.
function mergeState(a, b) {
  if (!b) return a;
  if (!a) return b;
  const arr = (x) => (Array.isArray(x) ? x : []);
  const obj = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? x : {});
  const unionBy = (xs, ys, key) => {
    const seen = new Set(),
      out = [];
    for (const x of arr(xs).concat(arr(ys))) {
      if (x == null) continue;
      const k = key(x);
      if (!seen.has(k)) {
        seen.add(k);
        out.push(x);
      }
    }
    return out;
  };
  const uniq = (xs, ys) => unionBy(xs, ys, (x) => (typeof x === 'object' ? JSON.stringify(x) : String(x)));

  // ---- mức thạo theo phần (S.mast) ----
  const mast = Object.assign({}, obj(b.mast));
  for (const [k, va] of Object.entries(obj(a.mast))) {
    const vb = mast[k];
    if (!vb) mast[k] = va;
    else if (va && va.mastered) mast[k] = va;
    else if (vb.mastered) mast[k] = vb;
    else mast[k] = (va && va.s) >= (vb.s || 0) ? va : vb;
  }

  // ---- bài kiểm tra ----
  const da = a.diag || null,
    db = b.diag || null;
  const diag = !da ? db : !db ? da : da.done !== db.done ? (da.done ? da : db) : (db.u || 0) > (da.u || 0) ? db : da;

  // ---- trò chơi ----
  const game = mergeGame(a.game, b.game);

  // ---- làm đề: hợp kết quả từng câu ----
  const mergeRes = (A, B) => {
    if (!A) return B || null;
    if (!B) return A;
    return Object.assign({}, B, A, { res: Object.assign({}, obj(B.res), obj(A.res)) });
  };
  let de = null;
  if (a.de || b.de) {
    de = {};
    for (const k of new Set(Object.keys(obj(a.de)).concat(Object.keys(obj(b.de))))) {
      const A = obj(a.de)[k],
        B = obj(b.de)[k];
      const m = mergeRes(A, B);
      if (A && B) m.finished = A.finished || B.finished || null;
      de[k] = m;
    }
  }
  const dang = a.dang || b.dang ? mergeRes(a.dang, b.dang) : null;

  // ---- tự luyện thích ứng: từng mảnh lấy bên đã làm nhiều câu hơn ----
  let learn = a.learn || b.learn || null;
  const la = a.learn,
    lb = b.learn;
  if (la && lb) {
    if (la.v !== lb.v) learn = String(la.v) >= String(lb.v) ? la : lb; // khác phiên bản luật: lấy bản luật mới
    else {
      const sk = Object.assign({}, obj(lb.sk));
      for (const [k, sa] of Object.entries(obj(la.sk))) {
        const sb = sk[k];
        if (!sb) sk[k] = sa;
        else if (sa.mastered && !sb.mastered) sk[k] = sa;
        else if (sb.mastered && !sa.mastered) sk[k] = sb;
        else sk[k] = (sb.n || 0) > (sa.n || 0) ? sb : sa;
      }
      learn = Object.assign({}, lb, la, { sk, intro: !!(la.intro || lb.intro), reset: Math.min(la.reset || Infinity, lb.reset || Infinity) });
      if (!Number.isFinite(learn.reset)) delete learn.reset;
    }
  }

  // ---- bài về nhà ----
  let hw = a.hw || b.hw || null;
  if (a.hw && b.hw && a.hw.key === b.hw.key) hw = Object.assign({}, b.hw, a.hw, { done: Object.assign({}, obj(b.hw.done), obj(a.hw.done)) });

  return Object.assign({}, b, a, {
    name: a.name || b.name || '',
    mast,
    diag,
    flags: unionBy(a.flags, b.flags, (f) => f.t + '|' + f.d + '|' + f.why).sort((x, y) => x.t - y.t),
    game,
    hw,
    gdone: unionBy(a.gdone, b.gdone, (g) => g.t + '|' + g.pid).sort((x, y) => x.t - y.t),
    guide: a.guide || b.guide || null,
    de,
    dang,
    learn,
    learnOld: unionBy(a.learnOld, b.learnOld, (x) => x.at).sort((x, y) => x.at - y.at).slice(-3),
    nlogs: Math.max(a.nlogs || 0, b.nlogs || 0),
    at: Math.max(a.at || 0, b.at || 0),
  });

  function mergeGame(ga, gb) {
    if (!ga) return gb || null;
    if (!gb) return ga;
    const hk = (h) => h.t + '|' + h.n + '|' + h.why;
    const inA = new Set(arr(ga.hist).map(hk));
    const extra = arr(gb.hist).filter((h) => h && !inA.has(hk(h)));
    const hist = unionBy(ga.hist, gb.hist, hk).sort((x, y) => x.t - y.t);
    // lượt nhận: bên a cộng phần bên b nhận mà bên a chưa có; không thấp hơn bên nào
    const got = Math.max(ga.got || 0, gb.got || 0, (ga.got || 0) + extra.reduce((s, h) => s + (h.n || 0), 0));
    const used = Math.max(ga.used || 0, gb.used || 0);
    const coll = uniq(ga.coll, gb.coll);
    const xi = Object.assign({}, obj(ga.xi));
    const onPitch = new Set(Object.values(xi));
    for (const [slot, name] of Object.entries(obj(gb.xi)))
      if (!xi[slot] && !onPitch.has(name)) {
        xi[slot] = name;
        onPitch.add(name);
      }
    const daily = ga.daily && gb.daily && ga.daily.d === gb.daily.d ? { d: ga.daily.d, n: Math.max(ga.daily.n || 0, gb.daily.n || 0) } : ga.daily || gb.daily;
    return Object.assign({}, gb, ga, {
      got,
      used,
      // luật legacy: lượt còn = nhận − đã quay. Bản nào không theo luật đó (vd demo) thì cộng phần nhận thêm vào bên a.
      spins:
        (ga.spins || 0) === (ga.got || 0) - (ga.used || 0) && (gb.spins || 0) === (gb.got || 0) - (gb.used || 0)
          ? Math.max(0, got - used)
          : (ga.spins || 0) + extra.reduce((s, h) => s + (h.n || 0), 0),
      hist,
      coll,
      xi,
      pending: ga.pending || gb.pending || null,
      gift: ga.gift || gb.gift || null,
      wish: ga.wish || gb.wish || '',
      days: uniq(ga.days, gb.days),
      introSeen: !!(ga.introSeen || gb.introSeen),
      diagCnt: Math.max(ga.diagCnt || 0, gb.diagCnt || 0),
      daily,
      grantIds: uniq(ga.grantIds, gb.grantIds),
    });
  }
}
if (typeof module !== 'undefined') module.exports = { mergeState };
