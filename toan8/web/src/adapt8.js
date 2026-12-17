// Bài chẩn đoán lớp 8 dò gốc thích ứng (founder 16/12 21h): TỪ GỐC LÊN theo cây tiên quyết, chỉ trong lớp 8, tối đa
// 30 phút, tìm lỗi trình bày ở cuối. Đồ thị + quy tắc: toan8/bank/chandoan/do_thi.json. Hàm thuần, không DOM.
//
// Mỗi mảnh: câu mức 1 đầu tiên; đúng ngay → 'qua'. Sai / "chưa làm được" → câu mức 1 thứ hai ngay sau:
// đúng → 'chua-chac' (vẫn cho lên), sai → 'hong' (gốc hổng; mảnh phía trên cần nó → 'chan' = chưa đo vì gốc hổng).
// Mảnh chỉ hỏi khi mọi mảnh trong `can` đã 'qua'/'chua-chac'. Câu dạng đề chỉ hỏi khi đủ `can`; trình bày ở cuối.
// Thứ tự: xen kẽ các nhánh theo tầng (tầng = đường dài nhất từ gốc), để hết giờ thì nhánh nào cũng đo được phần gốc.

export const ST = { QUA: 'qua', CHUA_CHAC: 'chua-chac', HONG: 'hong', CHAN: 'chan', HET_GIO: 'het-gio' };
const OK = new Set([ST.QUA, ST.CHUA_CHAC]);

/** Tầng của từng mảnh (0 = gốc) và nhánh (mảnh gốc đầu tiên dẫn tới nó). */
export function layers(G) {
  const by = Object.fromEntries(G.manh.map((m) => [m.ma, m]));
  const L = {},
    B = {};
  const lay = (k) => {
    if (L[k] != null) return L[k];
    const m = by[k];
    L[k] = m.can.length ? 1 + Math.max(...m.can.map(lay)) : 0;
    B[k] = m.can.length ? B[m.can[0]] || (lay(m.can[0]), B[m.can[0]]) : k;
    return L[k];
  };
  G.manh.forEach((m) => lay(m.ma));
  return { L, B };
}

// 16/12 22h (founder): mảnh lớp 8 HỔNG có trường `nen` → hỏi ngay các mảnh nền lớp 7 của nó (mảng G.nen, cùng quy
// tắc hai câu; mỗi nền hỏi một lần). Câu mức 1 dạng chọn một phương án: đúng câu đầu vẫn phải đúng câu thứ hai mới
// 'qua' (đoán trúng 25% không tính là biết). Bài có `bo_khi_qua_ngay` bỏ khi mọi mảnh cấu thành 'qua'.

/**
 * Câu hỏi cho từng mảnh: mọi câu mức 1 trước (trường `muc`, thiếu thì coi là 1), rồi mức 2; trong cùng mức,
 * xen kẽ giữa các vị trí của mảnh (H1 lấy một câu ở KC:H1, một câu ở KC:H1-2).
 */
export function itemsFor(m, BANK) {
  const out = [];
  for (const lv of [1, 2]) {
    const lists = m.vi_tri.map((v) => BANK.filter((c) => c.vi_tri === v && (c.muc || 1) === lv));
    for (let i = 0; lists.some((l) => l[i]); i++) lists.forEach((l) => l[i] && out.push(l[i]));
  }
  return out.slice(0, 8);
}
const isChoice = (it) => !!it.y && it.y.length > 0 && it.y.every((y) => y.kieu === 'choice');
const allNodes = (G) => [...G.manh, ...(G.nen || [])];

export function newState() {
  return { node: {}, bai: {}, tb: [], log: [], t: 0, nenQ: [], loi: {} };
}

/**
 * Câu tiếp theo. Trả { kind: 'manh'|'nen'|'bai'|'tb', key, item } hoặc null (hết bài).
 * BANK: mọi câu (có vi_tri, phut). Thời gian: S.t (phút đã làm, cộng dồn theo `phut` của câu khi ghi kết quả).
 */
export function next(G, BANK, S) {
  const MAX = G.thoi_gian_toi_da_phut,
    RES = G.du_tru_cuoi_phut || 0;
  const { L, B } = layers(G);
  S.nenQ = S.nenQ || [];
  // đang xác nhận một mảnh (sai câu đầu, hoặc đúng câu trắc nghiệm đầu): hỏi câu thứ hai ngay
  for (const m of allNodes(G)) {
    const n = S.node[m.ma];
    if (n && (n.st === 'xac-nhan' || n.st === 'xac-nhan-tn')) {
      const it = itemsFor(m, BANK)[1];
      if (it) return { kind: G.manh.includes(m) ? 'manh' : 'nen', key: m.ma, item: it };
      S.node[m.ma] = { st: n.st === 'xac-nhan' ? ST.HONG : ST.QUA };
    }
  }
  // dò xuống nền lớp 7 của mảnh vừa hổng
  while (S.nenQ.length && S.t < MAX) {
    const k = S.nenQ[0];
    const m = (G.nen || []).find((z) => z.ma === k);
    const it = m && !S.node[k] && itemsFor(m, BANK)[0];
    if (!it) {
      S.nenQ.shift();
      continue;
    }
    return { kind: 'nen', key: k, item: it };
  }
  // chặn: mảnh có mảnh cần đã hổng/chặn
  let changed = true;
  while (changed) {
    changed = false;
    for (const m of G.manh) {
      if (S.node[m.ma]) continue;
      if (m.can.some((c) => S.node[c] && (S.node[c].st === ST.HONG || S.node[c].st === ST.CHAN))) {
        S.node[m.ma] = { st: ST.CHAN, vi: m.can.filter((c) => S.node[c] && !OK.has(S.node[c].st)) };
        // mảnh bị chặn vẫn dò nền lớp 7 của nó: em mất gốc cần biết còn nền nào để học lại từ đó
        S.nenQ.push(...(m.nen || []).filter((k) => !S.node[k]));
        changed = true;
      }
    }
  }
  if (S.nenQ.some((k) => !S.node[k]) && S.t < MAX) return next(G, BANK, S);
  const ready = G.manh.filter((m) => !S.node[m.ma] && m.can.every((c) => S.node[c] && OK.has(S.node[c].st)));
  if (ready.length) {
    if (S.t >= MAX) return null;
    // tầng thấp nhất trước; trong một tầng, nhánh nào ít câu nhất đã hỏi thì trước (xen kẽ)
    const asked = {};
    for (const e of S.log) if (e.kind === 'manh') asked[B[e.key]] = (asked[B[e.key]] || 0) + 1;
    ready.sort((a, b) => L[a.ma] - L[b.ma] || (asked[B[a.ma]] || 0) - (asked[B[b.ma]] || 0));
    const m = ready[0];
    const it = itemsFor(m, BANK)[0];
    if (!it) {
      S.node[m.ma] = { st: ST.QUA, khong_cau: true };
      return next(G, BANK, S);
    }
    return { kind: 'manh', key: m.ma, item: it };
  }
  // câu dạng đề: đủ mảnh cấu thành và còn giờ
  for (const b of G.bai) {
    if (S.bai[b.vi_tri]) continue;
    if (!b.can.every((c) => S.node[c] && OK.has(S.node[c].st))) {
      S.bai[b.vi_tri] = { st: ST.CHAN };
      continue;
    }
    if (b.bo_khi_qua_ngay && b.can.every((c) => S.node[c].st === ST.QUA)) {
      S.bai[b.vi_tri] = { st: 'bo-qua' };
      continue;
    }
    const it = BANK.find((c) => c.vi_tri === b.vi_tri);
    if (!it) continue;
    if (S.t + (it.phut || 2) > MAX - RES) {
      S.bai[b.vi_tri] = { st: ST.HET_GIO };
      continue;
    }
    return { kind: 'bai', key: b.vi_tri, item: it };
  }
  // trình bày ở cuối: loại có nhánh đã qua, tối đa trinh_bay_toi_da câu, còn giờ
  if (S.tb.length < (G.trinh_bay_toi_da || 2)) {
    for (const t of G.trinh_bay) {
      if (S.tb.some((z) => z.key === t.vi_tri)) continue;
      if (!t.can.every((c) => S.node[c] && OK.has(S.node[c].st))) continue;
      const it = BANK.find((c) => c.vi_tri === t.vi_tri);
      if (!it || S.t + (it.phut || 1) > MAX) continue;
      return { kind: 'tb', key: t.vi_tri, item: it };
    }
  }
  return null;
}

/**
 * Ghi kết quả câu vừa làm. ok = đúng ngay (lần đầu). skip = "chưa làm được" (tính như sai).
 * ma = mã lỗi của đáp án sai khớp (dap_an_sai[].ma), để báo cáo nói em sai vì sao.
 */
export function record(G, S, q, { ok, ms, ma, ans }) {
  S.t += ms != null ? ms / 60000 : q.item.phut || 1;
  S.log.push({
    kind: q.kind,
    key: q.key,
    id: q.item.id,
    ok: !!ok,
    ma: ma || null,
    ...(ans && ans.length ? { ans } : {}),
  });
  if (ma) {
    S.loi = S.loi || {};
    (S.loi[q.key] = S.loi[q.key] || []).push(ma);
  }
  if (q.kind === 'manh' || q.kind === 'nen') {
    const n = S.node[q.key];
    const m1 = allNodes(G).find((z) => z.ma === q.key);
    // mảnh "một câu" (founder 17/12: H3 lập phương, P3 nhóm hạng tử): không hỏi câu thứ hai
    if (!n && m1 && m1.mot_cau) S.node[q.key] = { st: ok ? ST.QUA : ST.HONG };
    else if (!n) S.node[q.key] = ok ? { st: isChoice(q.item) ? 'xac-nhan-tn' : ST.QUA } : { st: 'xac-nhan' };
    else if (n.st === 'xac-nhan') S.node[q.key] = { st: ok ? ST.CHUA_CHAC : ST.HONG };
    else if (n.st === 'xac-nhan-tn') S.node[q.key] = { st: ok ? ST.QUA : ST.CHUA_CHAC };
    if (q.kind === 'manh' && S.node[q.key].st === ST.HONG) {
      const m = G.manh.find((z) => z.ma === q.key);
      S.nenQ = [...(S.nenQ || []), ...((m && m.nen) || [])];
    }
  } else if (q.kind === 'bai') S.bai[q.key] = { st: ok ? ST.QUA : ST.HONG };
  else S.tb.push({ key: q.key, ok: !!ok });
}

/**
 * Kết thúc: mảnh chưa hỏi vì hết giờ → het-gio. Trả báo cáo: gốc hổng, chưa chắc, chặn, qua; nền lớp 7 đã dò
 * (hổng / qua); mã lỗi theo mảnh.
 */
export function report(G, S) {
  for (const m of G.manh) if (!S.node[m.ma]) S.node[m.ma] = { st: ST.HET_GIO };
  const pick = (st) => G.manh.filter((m) => S.node[m.ma].st === st).map((m) => m.ma);
  const nen = (G.nen || []).filter((m) => S.node[m.ma]);
  const pickN = (ok) => nen.filter((m) => OK.has(S.node[m.ma].st) === ok).map((m) => m.ma);
  return {
    goc_hong: pick(ST.HONG),
    chua_chac: pick(ST.CHUA_CHAC),
    chan: pick(ST.CHAN),
    qua: pick(ST.QUA),
    het_gio: pick(ST.HET_GIO),
    nen_hong: pickN(false),
    nen_qua: pickN(true),
    loi: S.loi || {},
    bai: S.bai,
    tb: S.tb,
    phut: Math.round(S.t * 10) / 10,
    so_cau: S.log.length,
  };
}
