// Gộp hai bản trạng thái Toán 9 (thay cho "lấy nguyên bản máy chủ" khi trùng phiên bản, 14/12).
// Lỗi cũ: máy chủ trả 409 (máy khác / tab khác vừa lưu, hoặc bản này bị coi là làm lùi tiến độ) → trang lấy nguyên
// bản máy chủ → mất phần em vừa làm trên máy này mà chưa kịp gửi. Giống lỗi T-025 của Toán 7 (merge-state.js).
// Nguyên tắc: không bao giờ làm mất thứ em đã đạt được ở bất kỳ bên nào.
//  - số câu đã làm (nlogs): lấy lớn hơn;
//  - bài chẩn đoán: bên đã xong; cùng chưa xong thì bên làm xa hơn (pos, rồi số câu đã ghi);
//  - tự luyện: từng dạng lấy bên "thạo" / đã làm nhiều câu hơn; câu đã gặp, thẻ đã xem: hợp; thời gian trong ngày:
//    cùng ngày thì lấy lớn hơn, khác ngày thì lấy ngày mới hơn;
//  - luyện đề: hợp kết quả từng ý; "đã xong" thắng "chưa xong".
// a = bản ưu tiên khi hoà (máy đang dùng), b = bản còn lại. Hàm thuần: không đọc biến ngoài, không DOM.
const obj = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? x : {});
const num = (x) => (typeof x === 'number' && Number.isFinite(x) ? x : 0);

function mergeDiag(da, db) {
  if (!da) return db || null;
  if (!db) return da;
  if (!!da.done !== !!db.done) return da.done ? da : db;
  const fa = [num(da.pos), (da.logs || []).length],
    fb = [num(db.pos), (db.logs || []).length];
  if (fb[0] !== fa[0]) return fb[0] > fa[0] ? db : da;
  return fb[1] > fa[1] ? db : da;
}

function mergeSkill(sa, sb) {
  if (!sa) return sb;
  if (!sb) return sa;
  if (sa.mast !== sb.mast) return sa.mast ? sa : sb;
  if (!!sa.pend !== !!sb.pend && num(sa.n) === num(sb.n)) return sa.pend ? sa : sb;
  return num(sb.n) > num(sa.n) ? sb : sa;
}

function mergeLearn(la, lb) {
  if (!la) return lb || null;
  if (!lb) return la;
  const sk = { ...obj(lb.sk) };
  for (const [k, v] of Object.entries(obj(la.sk))) sk[k] = mergeSkill(v, sk[k]);
  const da = la.day,
    dbb = lb.day;
  let day = da || dbb || null;
  if (da && dbb) day = da.d !== dbb.d ? (da.d > dbb.d ? da : dbb) : num(dbb.ms) > num(da.ms) ? dbb : da;
  return {
    ...lb,
    ...la,
    sk,
    seen: { ...obj(lb.seen), ...obj(la.seen) },
    cards: { ...obj(lb.cards), ...obj(la.cards) },
    ...(day ? { day } : {}),
  };
}

function mergeDe(A, B) {
  if (!A) return B || null;
  if (!B) return A;
  const out = {};
  for (const k of new Set([...Object.keys(obj(A)), ...Object.keys(obj(B))])) {
    const x = obj(A)[k],
      y = obj(B)[k];
    if (!x || !y) {
      out[k] = x || y;
      continue;
    }
    out[k] = { ...y, ...x, res: { ...obj(y.res), ...obj(x.res) }, done: !!(x.done || y.done) };
  }
  return out;
}

export function mergeT9(a, b) {
  if (!b) return a;
  if (!a) return b;
  const m = { ...b, ...a };
  m.nlogs = Math.max(num(a.nlogs), num(b.nlogs));
  const diag = mergeDiag(a.diag, b.diag);
  if (diag) m.diag = diag;
  const learn = mergeLearn(a.learn, b.learn);
  if (learn) m.learn = learn;
  const de = mergeDe(a.de, b.de);
  if (de) m.de = de;
  // bài hình dẫn từng bước đã xong: hợp (mỗi lần xong một bản ghi, khoá theo id + lúc xong)
  if (a.g9done || b.g9done) {
    const seen = new Set();
    m.g9done = [...(a.g9done || []), ...(b.g9done || [])].filter((r) => {
      const k = r && `${r.id}|${r.t}`;
      if (!r || seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  }
  return m;
}
