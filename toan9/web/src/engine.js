// Độ chắc từng dạng (Bayesian Knowledge Tracing), giống cách tự luyện Toán 7 (legacy-adapters/learn.js):
// - đúng ngay câu mới thì độ chắc tăng; phải "xem lại" mới đúng thì không tính là nắm;
// - câu dễ nhầm đúng ngay có trọng lượng lớn hơn câu thường (câu thường làm theo quy tắc sai vẫn đúng);
// - "Gần thạo" khi độ chắc ≥ 95%, đã đúng ngay ≥ 3 câu mới và ≥ 1 câu dễ nhầm; "Thạo" khi hôm sau đúng ngay thêm 1 câu.
// - Điểm dừng: 2 câu liền chưa đúng ngay, hoặc 12 phút không lên → dừng mức 1 (xem lại + thẻ);
//   vẫn rối, hoặc ≥ 6 câu mà độ chắc < 30% → dừng mức 2 (khoá dạng hôm nay, báo chị).
export const BKT = {
  SLIP: 0.1,
  T: 0.12,
  GUESS: { ans: 0.2, expr: 0.1, two: 0.15, round: 0.2, choice: 0.3 },
  GUESS_EASY: 0.6,
  MASTER: 0.95,
  MIN_NEW_OK: 3,
};
export const STOP = {
  RUN: 2,
  WIN_MS: 12 * 60e3,
  LOW_N: 6,
  LOW_P: 0.3,
  WAIT_S: 10,
  BREAK_MS: 20 * 60e3,
  IDLE_MS: 3 * 60e3,
};
export const P0 = { ok: 0.6, self: 0.35, help: 0.15, unk: 0.2, none: 0.3 };

// Ngày theo giờ Việt Nam (UTC+7), để "hôm sau" đúng với em.
export const vnDay = (t) => Math.floor((t + 7 * 3600e3) / 86400e3);

export function newSkill(p = P0.none) {
  return {
    p,
    n: 0,
    okf: 0,
    okDisc: 0,
    run: 0,
    pend: null,
    mast: false,
    win: null,
    stop1: false,
    nAtStop: 0,
    lock: null,
    recent: [],
  };
}

/** Cập nhật sau một câu. r = { first, ok, disc, kind, ms, now }. Trả về sự kiện: 'pending' | 'mastered' | 'confirm_fail' | null. */
export function update(s, r) {
  const g = r.disc ? (BKT.GUESS[r.kind] ?? 0.15) : BKT.GUESS_EASY;
  const p = s.p;
  const post = r.first
    ? (p * (1 - BKT.SLIP)) / (p * (1 - BKT.SLIP) + (1 - p) * g)
    : (p * BKT.SLIP) / (p * BKT.SLIP + (1 - p) * (1 - g));
  s.p = Math.min(0.999, post + (1 - post) * (r.first ? BKT.T : BKT.T / 2));
  s.n++;
  if (r.first) {
    s.okf++;
    if (r.disc) s.okDisc++;
  }
  const today = vnDay(r.now);
  let ev = null;
  if (s.pend && !s.mast && today > s.pend) {
    if (r.first) {
      s.mast = true;
      ev = 'mastered';
    } else {
      s.pend = null;
      s.okf = Math.min(s.okf, 1);
      ev = 'confirm_fail';
    }
  } else if (!s.pend && !s.mast && s.p >= BKT.MASTER && s.okf >= BKT.MIN_NEW_OK && s.okDisc >= 1) {
    s.pend = today;
    ev = 'pending';
  }
  return ev;
}

/** Điểm dừng. Gọi sau update. Trả về 'lvl1' | 'lvl2' | null và ghi vào s. */
export function stopCheck(s, r) {
  s.run = r.first ? 0 : s.run + 1;
  if (!s.win || s.p > s.win.p0 + 0.05) s.win = { p0: s.p, ms: 0 };
  else s.win.ms += Math.min(r.ms || 0, 10 * 60e3);
  const since = s.n - (s.nAtStop || 0);
  const lvl2 = (s.run >= STOP.RUN && s.stop1) || (since >= STOP.LOW_N && s.p < STOP.LOW_P);
  const lvl1 = !lvl2 && (s.run >= STOP.RUN || s.win.ms >= STOP.WIN_MS);
  if (!lvl1 && !lvl2) {
    if (r.first && s.stop1 && s.p > (s.pStop || 0) + 0.1) s.stop1 = false;
    return null;
  }
  s.run = 0;
  s.win = null;
  s.nAtStop = s.n;
  s.pStop = s.p;
  if (lvl2) {
    s.lock = vnDay(r.now);
    s.stop1 = false;
    return 'lvl2';
  }
  s.stop1 = true;
  return 'lvl1';
}

export const locked = (s, now) => !!s && s.lock === vnDay(now);

/** Số câu đúng ngay còn cần (ước lượng) để gần thạo, cho em biết còn bao xa. */
export function need(s) {
  if (s.mast) return 0;
  if (s.pend) return 1;
  let p = s.p,
    k = 0;
  while ((p < BKT.MASTER || s.okf + k < BKT.MIN_NEW_OK) && k < 20) {
    const post = (p * (1 - BKT.SLIP)) / (p * (1 - BKT.SLIP) + (1 - p) * 0.15);
    p = post + (1 - post) * BKT.T;
    k++;
  }
  return Math.max(k, s.okDisc ? 0 : 1);
}
