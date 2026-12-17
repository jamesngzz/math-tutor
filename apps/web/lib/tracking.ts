/**
 * Tính số liệu theo dõi từ dòng sự kiện thô của một em (bảng events).
 * Thuần TS, không gọi DB, để test được.
 *
 * Thời gian học tích cực của một lần mở web:
 *  - có sự kiện 'hb' (trang gửi 30 giây/lần khi tab đang mở và em không ngồi im): số hb × 30 giây;
 *  - dữ liệu cũ chưa có hb: (lúc cuối − lúc đầu) − thời gian rời tab − thời gian ngồi im.
 */

export type RawEvent = {
  kind: string;
  sid: string | null; // client_sid: mỗi lần mở trang một mã
  t: number; // epoch ms (giờ máy em, nếu lệch quá thì giờ máy chủ)
  p: Record<string, unknown>;
};

export const HB_MS = 30_000;
const VN_OFFSET_MS = 7 * 3600_000;

export const vnDay = (t: number) => new Date(t + VN_OFFSET_MS).toISOString().slice(0, 10);
export const vnHour = (t: number) => new Date(t + VN_OFFSET_MS).getUTCHours();

const PART: Record<string, string> = {
  EQ: 'Tìm x từng bước',
  TK: 'Thống kê',
  HINH: 'Hình: câu lẻ',
  GUIDE: 'Hình: bài dẫn',
  DE: 'Làm đề (tính, thống kê, nâng cao)',
};
export const partOf = (d: unknown) => (typeof d === 'string' && PART[d] ? d : 'KC');
export const PART_NAME: Record<string, string> = { KC: 'Kiến thức tính', ...PART };

const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : 0);

export type SessionStat = {
  sid: string;
  start: number;
  end: number;
  wallMs: number;
  activeMs: number;
  idleMs: number;
  awayMs: number;
  appMs: number;
  answers: number;
  correct: number;
  clicks: number;
  hb: number;
  device: { w?: number; h?: number; vw?: number; lang?: string; ua?: string } | null;
  timeline: { t: number; kind: string; p: Record<string, unknown> }[];
};

export type Tracking = ReturnType<typeof computeTracking>;

export const baseKind = (k: string) => k.replace(/^t[689]_/, '');
const TIMELINE_SKIP = new Set(['click', 'hb', 'screen', 'check', 't9_hb', 't6_hb', 't8_hb']);
const MAX_TIMELINE = 400;

/** Tổng độ dài phần hợp của các khoảng, cắt trong [lo, hi] (rời tab và ngồi im có thể chồng nhau: không trừ 2 lần). */
export function unionMs(gaps: [number, number][], lo: number, hi: number): number {
  const xs = gaps
    .map(([a, b]) => [Math.max(a, lo), Math.min(b, hi)] as [number, number])
    .filter(([a, b]) => b > a)
    .sort((p, q) => p[0] - q[0]);
  let total = 0,
    cs = -Infinity,
    ce = -Infinity;
  for (const [a, b] of xs) {
    if (a > ce) {
      if (ce > cs) total += ce - cs;
      cs = a;
      ce = b;
    } else ce = Math.max(ce, b);
  }
  if (ce > cs) total += ce - cs;
  return total;
}

/** Từ các sự kiện 'check' (mỗi lần bấm Kiểm tra): bao lâu mới bắt đầu gõ, sửa bao nhiêu lần. */
export function typingStats(ev: RawEvent[]) {
  const cs = ev.filter((e) => baseKind(e.kind) === 'check' && num(e.p.checks) === 1);
  const firsts = cs
    .map((e) => e.p.first_ms)
    .filter((v): v is number => typeof v === 'number' && v >= 0)
    .sort((a, b) => a - b);
  const median = firsts.length ? firsts[Math.floor(firsts.length / 2)]! : null;
  return {
    questions: cs.length,
    medianFirstMs: median,
    avgEdits: cs.length
      ? Math.round((cs.reduce((a, e) => a + num(e.p.edits), 0) / cs.length) * 10) / 10
      : null,
    withPaste: cs.filter((e) => num(e.p.pastes) > 0).length,
  };
}

/**
 * ms của legacy cộng dồn từ lúc câu hiện ra: các bước (…-act, …-val) của cùng một câu tìm x, các lần thử lại của cùng
 * một bước bài dẫn, và dòng 'kết thúc'. Cộng thẳng thì một câu bị đếm nhiều lần (v_activity ra 232 phút/ngày).
 * Hàm này trả về phần thời gian riêng của từng dòng: ms trừ ms của dòng trước cùng câu (cùng lần mở web).
 */
export function legacyDeltaMs(logs: RawEvent[]): Map<RawEvent, number> {
  const out = new Map<RawEvent, number>();
  const prev = new Map<string, number>();
  for (const e of logs) {
    const ms = num(e.p.ms);
    const base = typeof e.p.id === 'string' ? e.p.id.replace(/-(act|val)$/, '') : '';
    const key = `${e.sid ?? ''}|${base}`;
    const p = prev.get(key);
    out.set(e, p !== undefined && ms >= p ? ms - p : ms);
    prev.set(key, ms);
  }
  return out;
}

/** Dòng 'kết thúc' của tìm x lặp lại mã lỗi của các bước trước: không đếm lại. */
export const isSummaryLog = (p: Record<string, unknown>) => p.a === 'kết thúc';

export function computeTracking(events: RawEvent[]) {
  const ev = [...events].sort((a, b) => a.t - b.t);
  const bySid = new Map<string, RawEvent[]>();
  for (const e of ev) {
    if (e.kind.startsWith('admin_')) continue;
    const k = e.sid ?? `no-sid:${vnDay(e.t)}`;
    if (!bySid.has(k)) bySid.set(k, []);
    bySid.get(k)!.push(e);
  }

  const sessions: SessionStat[] = [];
  const gapsBySid = new Map<string, [number, number][]>();
  for (const [sid, list] of bySid) {
    const start = list[0]!.t;
    const end = list[list.length - 1]!.t;
    let idleMs = 0,
      awayMs = 0,
      answers = 0,
      correct = 0,
      clicks = 0,
      hb = 0;
    let appMs = 0;
    let device: SessionStat['device'] = null;
    const timeline: SessionStat['timeline'] = [];
    const gaps: [number, number][] = []; // khoảng không học: rời tab, ngồi im (có thể chồng nhau)
    gapsBySid.set(sid, gaps);
    for (const e of list) {
      const bk = baseKind(e.kind);
      if (bk === 'idle_end') {
        idleMs += num(e.p.ms);
        gaps.push([e.t - num(e.p.ms), e.t]);
      } else if (bk === 'vis' && e.p.s === 'visible') {
        awayMs += num(e.p.away);
        gaps.push([e.t - num(e.p.away), e.t]);
      } else if (bk === 'focus') {
        appMs += num(e.p.away);
        gaps.push([e.t - num(e.p.away), e.t]);
      } else if (bk === 'log') {
        answers++;
        if (e.p.ok === true) correct++;
      } else if (bk === 'click') clicks++;
      else if (bk === 'hb') hb++;
      else if (bk === 'open' && !device)
        device = {
          w: num(e.p.w) || undefined,
          h: num(e.p.h) || undefined,
          vw: num(e.p.vw) || undefined,
          lang: typeof e.p.lang === 'string' ? e.p.lang : undefined,
          ua: typeof e.p.ua === 'string' ? e.p.ua : undefined,
        };
      if (!TIMELINE_SKIP.has(e.kind) && timeline.length < MAX_TIMELINE)
        timeline.push({ t: e.t, kind: e.kind, p: e.p });
    }
    const wallMs = Math.max(0, end - start);
    const activeMs =
      hb > 0 ? Math.min(wallMs + HB_MS, hb * HB_MS) : Math.max(0, wallMs - unionMs(gaps, start, end));
    sessions.push({
      sid,
      start,
      end,
      wallMs,
      activeMs,
      idleMs: Math.min(idleMs, wallMs),
      appMs: Math.min(appMs, wallMs),
      awayMs: Math.min(awayMs, wallMs),
      answers,
      correct,
      clicks,
      hb,
      device,
      timeline,
    });
  }
  sessions.sort((a, b) => b.start - a.start);

  // Theo ngày (giờ Việt Nam), gán theo lúc bắt đầu lần mở web
  const dayMap = new Map<
    string,
    {
      day: string;
      sessions: number;
      firstAt: number;
      lastAt: number;
      wallMs: number;
      activeMs: number;
      answers: number;
      correct: number;
      clicks: number;
      spins: number;
    }
  >();
  for (const s of sessions) {
    const d = vnDay(s.start);
    const r = dayMap.get(d) ?? {
      day: d,
      sessions: 0,
      firstAt: s.start,
      lastAt: s.end,
      wallMs: 0,
      activeMs: 0,
      answers: 0,
      correct: 0,
      clicks: 0,
      spins: 0,
    };
    r.sessions++;
    r.firstAt = Math.min(r.firstAt, s.start);
    r.lastAt = Math.max(r.lastAt, s.end);
    r.wallMs += s.wallMs;
    r.activeMs += s.activeMs;
    r.answers += s.answers;
    r.correct += s.correct;
    r.clicks += s.clicks;
    dayMap.set(d, r);
  }
  for (const e of ev)
    if (baseKind(e.kind) === 'award') {
      const r = dayMap.get(vnDay(e.t));
      if (r) r.spins += num(e.p.n);
    }
  const byDay = [...dayMap.values()].sort((a, b) => (a.day < b.day ? -1 : 1));

  // Giờ trong ngày: phút tích cực, phân bổ theo lúc bắt đầu lần mở web
  const hours = Array.from({ length: 24 }, () => 0);
  for (const s of sessions) hours[vnHour(s.start)]! += s.activeMs;

  // Theo phần + mã lỗi (mỗi lần bấm Kiểm tra là một dòng 'log')
  const partMap = new Map<
    string,
    {
      part: string;
      name: string;
      answers: number;
      correct: number;
      firstTry: number;
      firstTryOk: number;
      ms: number;
      diag: number;
      prac: number;
      errors: Record<string, number>;
    }
  >();
  const errors: Record<string, number> = {};
  const legacyMs = legacyDeltaMs(ev.filter((e) => e.kind === 'log'));
  for (const e of ev) {
    if (baseKind(e.kind) !== 'log') continue;
    const isPrefixed = e.kind !== 'log';
    const rawPart = isPrefixed
      ? (e.p.node ?? e.p.part ?? e.p.sk ?? e.p.p ?? e.p.src ?? e.p.d)
      : partOf(e.p.d);
    const part = typeof rawPart === 'string' && rawPart ? rawPart : 'KC';
    const r = partMap.get(part) ?? {
      part,
      name: PART_NAME[part] ?? part,
      answers: 0,
      correct: 0,
      firstTry: 0,
      firstTryOk: 0,
      ms: 0,
      diag: 0,
      prac: 0,
      errors: {},
    };
    r.answers++;
    if (e.p.ok === true) r.correct++;
    if (e.p.f === true || e.p.first === true) {
      r.firstTry++;
      if (e.p.ok === true) r.firstTryOk++;
    }
    // act (từ 14/12): thời gian làm thật, đã bỏ lúc ẩn tab và ngồi im > 20 giây. Dữ liệu cũ: phần riêng của ms legacy.
    if (typeof e.p.act === 'number') r.ms += num(e.p.act);
    else if (isPrefixed) r.ms += num(e.p.ms);
    else {
      // dữ liệu cũ: phần riêng của dòng, trừ các khoảng ngồi im > 60 giây / rời tab / ở ứng dụng khác nằm trong đó
      const d = legacyMs.get(e) ?? 0;
      const g = gapsBySid.get(e.sid ?? `no-sid:${vnDay(e.t)}`) ?? [];
      r.ms += Math.max(0, d - unionMs(g, e.t - d, e.t));
    }
    if (e.p.m === 'prac' || e.p.m === 'de' || e.p.m === 'dang' || e.p.src === 'prac' || e.p.src === 'de')
      r.prac++;
    else r.diag++;
    if (Array.isArray(e.p.e) && !isSummaryLog(e.p))
      for (const c of e.p.e) {
        const k = String(c);
        r.errors[k] = (r.errors[k] ?? 0) + 1;
        errors[k] = (errors[k] ?? 0) + 1;
      }
    partMap.set(part, r);
  }
  const order = ['KC', 'EQ', 'TK', 'HINH', 'GUIDE', 'DE'];
  const byPart = [...partMap.values()].sort((a, b) => {
    const ia = order.indexOf(a.part),
      ib = order.indexOf(b.part);
    if (ia >= 0 && ib >= 0) return ia - ib;
    if (ia >= 0) return -1;
    if (ib >= 0) return 1;
    return a.part.localeCompare(b.part);
  });

  // Trò chơi
  const game = {
    awarded: 0,
    spins: 0,
    picks: 0,
    skips: 0,
    places: 0,
    wishes: [] as string[],
    gifts: [] as string[],
  };
  for (const e of ev) {
    const bk = baseKind(e.kind);
    if (bk === 'award') game.awarded += num(e.p.n);
    else if (bk === 'spin') game.spins++;
    else if (bk === 'pick') game.picks++;
    else if (bk === 'skip') game.skips++;
    else if (bk === 'place') game.places++;
    else if (bk === 'wish' && typeof e.p.text === 'string' && e.p.text) game.wishes.push(e.p.text);
    else if (bk === 'gift' && typeof e.p.name === 'string') game.gifts.push(e.p.name);
  }

  const sum = <K extends keyof SessionStat>(k: K) => sessions.reduce((a, s) => a + (s[k] as number), 0);
  const kinds: Record<string, number> = {};
  for (const e of ev) kinds[e.kind] = (kinds[e.kind] ?? 0) + 1;
  const totals = {
    events: ev.length,
    sessions: sessions.length,
    days: byDay.length,
    wallMs: sum('wallMs'),
    activeMs: sum('activeMs'),
    idleMs: sum('idleMs'),
    awayMs: sum('awayMs'),
    answers: sum('answers'),
    correct: sum('correct'),
    clicks: sum('clicks'),
    tabLeaves: ev.filter((e) => baseKind(e.kind) === 'vis' && e.p.s === 'hidden').length,
    appSwitches: ev.filter((e) => baseKind(e.kind) === 'blur').length,
    appMs: sum('appMs'),
    pastes: ev.filter((e) => baseKind(e.kind) === 'paste').length,
    typing: typingStats(ev),
    idles: ev.filter((e) => baseKind(e.kind) === 'idle_start').length,
    pauses: ev.filter((e) => baseKind(e.kind) === 'pause').length,
    first: ev[0]?.t ?? null,
    last: ev[ev.length - 1]?.t ?? null,
  };
  return { totals, byDay, hours, byPart, errors, sessions, game, kinds };
}
