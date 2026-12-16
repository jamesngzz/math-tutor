// Vẽ biểu đồ và bảng số liệu của câu lớp 8 (trường `bieu_do`, `bang` trong ngân hàng). SVG thuần, không thư viện.
// bieu_do: { loai: 'cot' | 'cot-kep' | 'doan-thang', tieu_de, truc_ngang[], day: [{ ten, so[] }], don_vi, ghi_so_tren_cot }
// bang: { cot: [tiêu đề cột…], dong: [[ô…], …] }
const esc = (s) =>
  String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const MAU = ['#2f6f4f', '#d08a2e', '#4a78b0', '#a04848'];

function nice(max) {
  const p = 10 ** (Math.floor(Math.log10(max || 1)) - 1);
  for (const k of [1, 2, 2.5, 5, 10, 20, 25, 50, 100]) if (max / (k * p) <= 6) return k * p;
  return 100 * p;
}

export function chartSVG(bd) {
  if (!bd || !Array.isArray(bd.truc_ngang) || !Array.isArray(bd.day)) return '';
  const n = bd.truc_ngang.length;
  const all = bd.day.flatMap((d) => d.so).filter((v) => typeof v === 'number');
  const line = bd.loai === 'doan-thang';
  const step = nice(line ? Math.max(...all) - Math.min(...all) || Math.max(...all) : Math.max(...all));
  const y0 = line ? Math.max(0, Math.floor(Math.min(...all) / step) * step - step) : 0;
  const y1 = Math.ceil(Math.max(...all) / step) * step + (bd.ghi_so_tren_cot ? step * 0.3 : 0);
  const cw = Math.max(48, 8 + 7 * Math.max(...bd.truc_ngang.map((t) => String(t).length)));
  const W = Math.max(360, 72 + n * cw),
    H = 280,
    L = 56,
    R = 16,
    T = 40,
    B = 46;
  const pw = W - L - R,
    ph = H - T - B;
  const X = (i) => L + (pw * (i + 0.5)) / n;
  const Y = (v) => T + ph - (ph * (v - y0)) / (y1 - y0);
  let s = `<svg class="chart8" style="width:100%;max-width:${W}px;display:block" viewBox="0 0 ${W} ${H + (bd.day.length > 1 ? 22 : 0)}" xmlns="http://www.w3.org/2000/svg" font-size="12" font-family="inherit"><style>.chart8 text{font-size:12px !important}</style>`;
  if (bd.tieu_de)
    s += `<text x="${W / 2}" y="18" text-anchor="middle" font-weight="600">${esc(bd.tieu_de)}</text>`;
  for (let v = y0; v <= y1 + 1e-9; v += step) {
    s += `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" stroke="#ddd"/>`;
    s += `<text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end" fill="#555">${+v.toFixed(2)}</text>`;
  }
  s += `<line x1="${L}" x2="${L}" y1="${T - 6}" y2="${T + ph}" stroke="#333"/><line x1="${L}" x2="${W - R}" y1="${T + ph}" y2="${T + ph}" stroke="#333"/>`;
  if (bd.don_vi)
    s += `<text x="${L - 6}" y="${T - 12}" text-anchor="end" fill="#555">(${esc(bd.don_vi)})</text>`;
  bd.truc_ngang.forEach((t, i) => {
    s += `<text x="${X(i)}" y="${T + ph + 18}" text-anchor="middle">${esc(t)}</text>`;
  });
  const k = bd.day.length;
  bd.day.forEach((d, j) => {
    const col = MAU[j % MAU.length];
    if (bd.loai === 'doan-thang') {
      s += `<polyline fill="none" stroke="${col}" stroke-width="2" points="${d.so.map((v, i) => `${X(i)},${Y(v)}`).join(' ')}"/>`;
      d.so.forEach((v, i) => {
        s += `<circle cx="${X(i)}" cy="${Y(v)}" r="3.5" fill="${col}"/>`;
        if (bd.ghi_so_tren_cot)
          s += `<text x="${X(i)}" y="${Y(v) - 8}" text-anchor="middle">${esc(v)}</text>`;
      });
    } else {
      const bw = Math.min(40, (pw / n) * 0.7) / k;
      d.so.forEach((v, i) => {
        const x = X(i) - (bw * k) / 2 + j * bw;
        s += `<rect x="${x}" y="${Y(v)}" width="${bw - 2}" height="${T + ph - Y(v)}" fill="${col}"/>`;
        if (bd.ghi_so_tren_cot)
          s += `<text x="${x + (bw - 2) / 2}" y="${Y(v) - 4}" text-anchor="middle" font-size="${k > 1 ? 10 : 12}">${esc(v)}</text>`;
      });
    }
  });
  if (k > 1)
    bd.day.forEach((d, j) => {
      const x = L + j * 140;
      s += `<rect x="${x}" y="${H + 4}" width="12" height="12" fill="${MAU[j % MAU.length]}"/><text x="${x + 16}" y="${H + 14}">${esc(d.ten)}</text>`;
    });
  return s + '</svg>';
}

export function tableHTML(bang) {
  if (!bang || !Array.isArray(bang.cot)) return '';
  const td = (c, th) =>
    `<${th ? 'th' : 'td'} style="border:1px solid #999;padding:4px 10px">${esc(c)}</${th ? 'th' : 'td'}>`;
  return `<table class="bang8" style="border-collapse:collapse;margin:6px 0">
<tr>${bang.cot.map((c) => td(c, true)).join('')}</tr>
${(bang.dong || []).map((r) => `<tr>${r.map((c, i) => td(c, i === 0)).join('')}</tr>`).join('')}</table>`;
}
