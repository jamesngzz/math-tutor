import { describe, expect, it } from 'vitest';
import { computeTracking, HB_MS, unionMs, vnDay, type RawEvent } from '@/lib/tracking';

const T0 = Date.UTC(2026, 11, 8, 9, 50); // 16:50 giờ VN
const e = (kind: string, dt: number, p: Record<string, unknown> = {}, sid = 'a'): RawEvent => ({
  kind,
  sid,
  t: T0 + dt * 1000,
  p,
});

describe('computeTracking', () => {
  it('dữ liệu cũ (không hb): tích cực = mở web − rời tab − ngồi im', () => {
    const r = computeTracking([
      e('open', 0, { w: 1368, vw: 1360, lang: 'vi' }),
      e('log', 100, { d: 'RT_INT', ok: true, f: true, ms: 20000, m: 'diag', e: [] }),
      e('vis', 200, { s: 'hidden' }),
      e('vis', 230, { s: 'visible', away: 30000 }),
      e('idle_end', 400, { ms: 90000 }),
      e('log', 600, { d: 'EQ', ok: false, f: true, ms: 50000, m: 'diag', e: ['C'] }),
      e('click', 601),
    ]);
    const s = r.sessions[0]!;
    expect(s.wallMs).toBe(601_000);
    expect(s.activeMs).toBe(601_000 - 30_000 - 90_000);
    expect(r.totals).toMatchObject({ answers: 2, correct: 1, clicks: 1, tabLeaves: 1, sessions: 1, days: 1 });
    expect(r.byPart.map((p) => [p.part, p.answers, p.correct])).toEqual([
      ['KC', 1, 1],
      ['EQ', 1, 0],
    ]);
    expect(r.errors).toEqual({ C: 1 });
    expect(s.device).toMatchObject({ w: 1368, lang: 'vi' });
    expect(s.timeline.some((x) => x.kind === 'click')).toBe(false);
  });

  it('có hb: tích cực = số hb × 30 giây', () => {
    const r = computeTracking([
      e('open', 0),
      ...Array.from({ length: 10 }, (_, i) => e('hb', 30 * (i + 1))),
      e('close', 900),
    ]);
    expect(r.sessions[0]!.activeMs).toBe(10 * HB_MS);
  });

  it('nhiều lần mở web, theo ngày giờ Việt Nam, bỏ qua thao tác của chị', () => {
    const r = computeTracking([
      e('open', 0, {}, 'a'),
      e('award', 10, { n: 2 }, 'a'),
      e('open', 86400, {}, 'b'),
      e('admin_spins', 86401, { n: 20 }, 'x'),
    ]);
    expect(r.totals.sessions).toBe(2);
    expect(r.byDay.map((d) => d.day)).toEqual([vnDay(T0), vnDay(T0 + 86400_000)]);
    expect(r.byDay[0]!.spins).toBe(2);
    expect(r.game.awarded).toBe(2);
    expect(r.hours[16]).toBeGreaterThanOrEqual(0);
  });
});

describe('unionMs', () => {
  it('rời tab và ngồi im chồng nhau thì chỉ trừ một lần', () => {
    expect(
      unionMs(
        [
          [0, 100],
          [50, 150],
          [200, 250],
        ],
        0,
        1000,
      ),
    ).toBe(200);
    expect(unionMs([[-50, 30]], 0, 1000)).toBe(30);
  });
  it('ngồi im 90 giây trong lúc rời tab 60 giây: không học 90 giây', () => {
    const T = Date.UTC(2026, 11, 8, 10);
    const r = computeTracking([
      { kind: 'open', sid: 's', t: T, p: {} },
      { kind: 'vis', sid: 's', t: T + 150_000, p: { s: 'visible', away: 60_000 } },
      { kind: 'idle_end', sid: 's', t: T + 160_000, p: { ms: 90_000 } },
      { kind: 'log', sid: 's', t: T + 300_000, p: { ok: true } },
    ]);
    expect(r.sessions[0]!.activeMs).toBe(300_000 - 90_000);
  });
});

describe('dữ liệu mới: chuyển ứng dụng, gõ', () => {
  it('đếm chuyển ứng dụng, trừ khỏi thời gian học, thống kê gõ', () => {
    const T = Date.UTC(2026, 11, 9, 10);
    const r = computeTracking([
      { kind: 'open', sid: 's', t: T, p: {} },
      { kind: 'blur', sid: 's', t: T + 10_000, p: {} },
      { kind: 'focus', sid: 's', t: T + 70_000, p: { away: 60_000 } },
      { kind: 'check', sid: 's', t: T + 80_000, p: { checks: 1, first_ms: 4000, edits: 3, pastes: 0 } },
      { kind: 'check', sid: 's', t: T + 90_000, p: { checks: 2, first_ms: 4000, edits: 5, pastes: 0 } },
      { kind: 'check', sid: 's', t: T + 100_000, p: { checks: 1, first_ms: 8000, edits: 1, pastes: 1 } },
      { kind: 'paste', sid: 's', t: T + 99_000, p: { len: 3 } },
      { kind: 'log', sid: 's', t: T + 120_000, p: { ok: true } },
    ]);
    expect(r.totals).toMatchObject({ appSwitches: 1, appMs: 60_000, pastes: 1 });
    expect(r.sessions[0]!.activeMs).toBe(120_000 - 60_000);
    expect(r.totals.typing).toEqual({ questions: 2, medianFirstMs: 8000, avgEdits: 2, withPaste: 1 });
  });
});

describe('thời gian làm câu và mã lỗi (sửa 14/12)', () => {
  it('ms legacy cộng dồn theo câu: chỉ tính phần riêng mỗi dòng, dòng "kết thúc" không thêm thời gian, không đếm lại mã lỗi', () => {
    const r = computeTracking([
      e('log', 10, { d: 'EQ', id: 'EQ-E6-act', ok: true, f: true, ms: 5000, m: 'prac', e: [] }),
      e('log', 30, { d: 'EQ', id: 'EQ-E6-val', ok: false, f: true, ms: 24000, m: 'prac', e: ['PM'] }),
      e('log', 40, { d: 'EQ', id: 'EQ-E6-val', ok: true, f: false, ms: 33000, m: 'prac', e: [] }),
      e('log', 40, {
        d: 'EQ',
        id: 'EQ-E6',
        a: 'kết thúc',
        ok: false,
        f: true,
        ms: 33000,
        m: 'prac',
        e: ['PM'],
      }),
    ]);
    const eq = r.byPart.find((p) => p.part === 'EQ')!;
    expect(eq.ms).toBe(33000);
    expect(r.errors).toEqual({ PM: 1 });
  });
  it('dữ liệu cũ: trừ khoảng ngồi im nằm trong thời gian làm câu', () => {
    const r = computeTracking([
      e('idle_end', 500, { ms: 400_000 }),
      e('log', 532, { d: 'GUIDE', id: 'D3-1', ok: true, f: true, ms: 532_000, m: 'prac', e: [] }),
    ]);
    expect(r.byPart[0]!.ms).toBe(132_000);
  });
  it('có act (bản mới) thì dùng act', () => {
    const r = computeTracking([
      e('log', 600, {
        d: 'GUIDE',
        id: 'D3-1',
        ok: true,
        f: true,
        ms: 532_000,
        act: 41_000,
        m: 'prac',
        e: [],
      }),
    ]);
    expect(r.byPart[0]!.ms).toBe(41_000);
  });
});

describe('sự kiện lớp 6, 8, 9 (tiền tố t6_/t8_/t9_)', () => {
  it('đếm rời tab, chuyển app, dán, thời gian học và từng phần cho t8_/t6_', () => {
    const r = computeTracking([
      e('t8_open', 0, { w: 1440, lang: 'vi', ua: 'Chrome' }),
      e('t8_vis', 10, { s: 'hidden' }),
      e('t8_vis', 25, { s: 'visible', away: 15_000 }),
      e('t8_blur', 30, {}),
      e('t8_focus', 50, { away: 20_000 }),
      e('t8_paste', 55, { len: 4 }),
      e('t8_log', 60, { src: 'diag8', node: 'D1', id: 'D1-01', ok: true, ms: 12_000, e: [] }),
      e('t8_hb', 90, {}),
    ]);
    expect(r.totals).toMatchObject({
      tabLeaves: 1,
      awayMs: 15_000,
      appSwitches: 1,
      appMs: 20_000,
      pastes: 1,
      answers: 1,
      correct: 1,
    });
    expect(r.sessions[0]!.activeMs).toBe(30_000);
    expect(r.sessions[0]!.device).toMatchObject({ w: 1440, lang: 'vi' });
    expect(r.byPart[0]).toMatchObject({ part: 'D1', answers: 1, correct: 1, ms: 12_000 });
  });
});
