import { describe, expect, it } from 'vitest';
import { computeTracking, HB_MS, vnDay, type RawEvent } from '@/lib/tracking';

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
