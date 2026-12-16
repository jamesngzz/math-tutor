// Dữ liệu thẻ cầu thủ + tranh minh hoạ của trò chơi "Đội hình trong mơ", CHÉP NGUYÊN từ legacy/toan7/src/game.js
// (dòng 8–58 và giftIcon), không sửa nội dung: cùng danh sách cầu thủ, chỉ số, cách vẽ avatar (tranh minh hoạ, không
// phải ảnh thật), thẻ. Web Toán 7 vẫn dùng file legacy của nó; web Toán 6 dùng bản chép này (không đụng file lớp 7).
// Muốn đồng bộ lại: chép lại đúng các dòng đó. Kiểm thử toan6/web/test-game.mjs so danh sách cầu thủ với file legacy.
// esc riêng (không import diag.js của Toán 9 vì module đó đụng document lúc nạp; test node cần nạp được file này)
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const TIER = { B: 'Đồng', S: 'Bạc', G: 'Vàng', L: 'Huyền thoại' };
const tierOf = (o) => (o >= 87 ? 'L' : o >= 78 ? 'G' : o >= 70 ? 'S' : 'B');
const P_RAW = `GK|Alisson|BRA|88;GK|Courtois|BEL|88;GK|Donnarumma|ITA|87;GK|Ter Stegen|GER|86;GK|Maignan|FRA|86;GK|Oblak|SVN|86;GK|Ederson|BRA|85;GK|E. Martínez|ARG|85;GK|Diogo Costa|POR|83;GK|Sommer|SUI|82;GK|Onana|CMR|80;GK|Maarten Paes|IDN|75;GK|Kawin|THA|72;GK|Đặng Văn Lâm|VIE|71;GK|Nguyễn Filip|VIE|70;GK|Trần Nguyên Mạnh|VIE|67;GK|Bùi Tiến Dũng|VIE|65;GK|Buffon|ITA|92;GK|Yashin|URS|93;GK|Casillas|ESP|91;
CB|Van Dijk|NED|89;CB|Rúben Dias|POR|88;CB|Saliba|FRA|87;CB|Marquinhos|BRA|86;CB|Bastoni|ITA|86;CB|Rüdiger|GER|86;CB|Militão|BRA|85;CB|Gvardiol|CRO|85;CB|Kim Min-jae|KOR|84;CB|Araujo|URU|84;CB|Koundé|FRA|84;CB|Stones|ENG|83;CB|Jay Idzes|IDN|75;CB|Justin Hubner|IDN|72;CB|Bùi Hoàng Việt Anh|VIE|69;CB|Quế Ngọc Hải|VIE|68;CB|Đỗ Duy Mạnh|VIE|68;CB|Nguyễn Thành Chung|VIE|67;CB|Maldini|ITA|94;CB|Beckenbauer|GER|94;CB|Cannavaro|ITA|92;CB|Puyol|ESP|91;
LB|Theo Hernández|FRA|85;LB|A. Davies|CAN|84;LB|Grimaldo|ESP|84;LB|Robertson|SCO|83;LB|Nuno Mendes|POR|85;LB|Theerathon|THA|72;LB|Pratama Arhan|IDN|70;LB|Đoàn Văn Hậu|VIE|69;LB|Nguyễn Phong Hồng Duy|VIE|66;LB|Roberto Carlos|BRA|92;LB|Marcelo|BRA|89;
RB|Hakimi|MAR|86;RB|Alexander-Arnold|ENG|86;RB|Carvajal|ESP|85;RB|Cancelo|POR|84;RB|Frimpong|NED|83;RB|Kevin Diks|IDN|74;RB|Vũ Văn Thanh|VIE|68;RB|Hồ Tấn Tài|VIE|67;RB|Cafu|BRA|93;RB|Lahm|GER|91;
CDM|Rodri|ESP|90;CDM|Kimmich|GER|87;CDM|Rice|ENG|87;CDM|Zubimendi|ESP|84;CDM|Tchouaméni|FRA|84;CDM|Casemiro|BRA|82;CDM|Wataru Endo|JPN|79;CDM|Đỗ Hùng Dũng|VIE|69;CDM|Vieira|FRA|91;CDM|Makélélé|FRA|89;
CM|Bellingham|ENG|90;CM|De Bruyne|BEL|88;CM|Pedri|ESP|88;CM|Valverde|URU|88;CM|Vitinha|POR|87;CM|Modrić|CRO|85;CM|Barella|ITA|86;CM|Mac Allister|ARG|86;CM|Thom Haye|IDN|74;CM|Nguyễn Hoàng Đức|VIE|71;CM|Lương Xuân Trường|VIE|67;CM|Nguyễn Tuấn Anh|VIE|66;CM|Zidane|FRA|96;CM|Iniesta|ESP|94;CM|Xavi|ESP|93;CM|Gerrard|ENG|92;CM|Pirlo|ITA|92;CM|Lampard|ENG|91;
CAM|Musiala|GER|88;CAM|Wirtz|GER|88;CAM|Ødegaard|NOR|87;CAM|Bruno Fernandes|POR|86;CAM|Palmer|ENG|86;CAM|Lee Kang-in|KOR|82;CAM|Kubo|JPN|82;CAM|Chanathip|THA|74;CAM|Marselino|IDN|71;CAM|Nguyễn Quang Hải|VIE|72;CAM|Ronaldinho|BRA|94;CAM|Kaká|BRA|92;CAM|Maradona|ARG|97;
LW|Vinícius Jr|BRA|90;LW|Kvaratskhelia|GEO|87;LW|Rafael Leão|POR|85;LW|Son Heung-min|KOR|85;LW|Neymar|BRA|84;LW|Mitoma|JPN|81;LW|Doku|BEL|82;LW|Supachok|THA|73;LW|Nguyễn Văn Toàn|VIE|66;LW|Nguyễn Đình Bắc|VIE|69;LW|Henry|FRA|93;LW|Giggs|WAL|88;
RW|Salah|EGY|89;RW|Lamine Yamal|ESP|89;RW|Dembélé|FRA|89;RW|Saka|ENG|88;RW|Olise|FRA|86;RW|Messi|ARG|88;RW|Foden|ENG|86;RW|Doan Ritsu|JPN|80;RW|Hwang Hee-chan|KOR|78;RW|Nguyễn Công Phượng|VIE|68;RW|Figo|POR|91;RW|Robben|NED|91;RW|Beckham|ENG|89;
ST|Haaland|NOR|91;ST|Mbappé|FRA|91;ST|Kane|ENG|90;ST|Lautaro|ARG|88;ST|Osimhen|NGA|86;ST|Isak|SWE|86;ST|C. Ronaldo|POR|86;ST|Lewandowski|POL|86;ST|Gyökeres|SWE|85;ST|Ole Romeny|IDN|73;ST|Teerasil|THA|71;ST|Nguyễn Xuân Son|VIE|73;ST|Nguyễn Tiến Linh|VIE|70;ST|Phạm Tuấn Hải|VIE|68;ST|Lê Công Vinh|VIE|71;ST|Pelé|BRA|98;ST|Ronaldo Nazário|BRA|96;ST|Cruyff|NED|95;ST|Van Basten|NED|94;ST|Eusébio|POR|93;ST|Ibrahimović|SWE|90`;
const PLAYERS = P_RAW.split(';')
  .map((s) => s.trim())
  .filter(Boolean)
  .map((s) => {
    const [pos, name, nat, o] = s.split('|');
    return { pos, name, nat, ovr: +o, tier: tierOf(+o) };
  });
const PBY = Object.fromEntries(PLAYERS.map((p) => [p.name, p]));
const GROUP = {
  GK: 'GK',
  CB: 'DEF',
  LB: 'DEF',
  RB: 'DEF',
  CDM: 'MID',
  CM: 'MID',
  CAM: 'MID',
  LW: 'ATT',
  RW: 'ATT',
  ST: 'ATT',
};
const GROUPN = { GK: 'thủ môn', DEF: 'hậu vệ', MID: 'tiền vệ', ATT: 'tiền đạo' };
const SLOTS = [
  ['GK', 'GK', 50, 88],
  ['LB', 'DEF', 13, 67],
  ['LCB', 'DEF', 37, 71],
  ['RCB', 'DEF', 63, 71],
  ['RB', 'DEF', 87, 67],
  ['LCM', 'MID', 22, 46],
  ['CM', 'MID', 50, 50],
  ['RCM', 'MID', 78, 46],
  ['LW', 'ATT', 16, 20],
  ['ST', 'ATT', 50, 14],
  ['RW', 'ATT', 84, 20],
];
const NATC = {
  VIE: ['#da251d', '#ffcd00'],
  BRA: ['#ffdf00', '#009c3b'],
  ARG: ['#74acdf', '#fff'],
  FRA: ['#1d2b5c', '#fff'],
  ESP: ['#c60b1e', '#ffc400'],
  ENG: ['#fff', '#cf142b'],
  GER: ['#fff', '#111'],
  POR: ['#a50021', '#046a38'],
  ITA: ['#0055a4', '#fff'],
  NED: ['#ff6a00', '#fff'],
  BEL: ['#c8102e', '#fdda24'],
  NOR: ['#ba0c2f', '#fff'],
  KOR: ['#c60c30', '#fff'],
  JPN: ['#000555', '#fff'],
  THA: ['#2d2a4a', '#fff'],
  IDN: ['#ce1126', '#fff'],
  EGY: ['#c8102e', '#fff'],
  URU: ['#5cbfeb', '#fff'],
  CRO: ['#fff', '#d00'],
  MAR: ['#c1272d', '#006233'],
  SWE: ['#fecc02', '#006aa7'],
  POL: ['#fff', '#dc143c'],
  NGA: ['#008751', '#fff'],
  GEO: ['#fff', '#e00'],
  CMR: ['#007a5e', '#fcd116'],
  SUI: ['#d52b1e', '#fff'],
  SVN: ['#fff', '#005ce6'],
  CAN: ['#d80621', '#fff'],
  SCO: ['#0065bf', '#fff'],
  WAL: ['#c8102e', '#fff'],
  URS: ['#cc0000', '#ffd700'],
};
// --- chỉ số phụ, sinh cố định theo tên ---
const hsh = (s) => {
  let h = 2166136261;
  for (const c of s) {
    h ^= c.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};
function stats(p) {
  const r = hsh(p.name);
  const j = (k) => ((r >> (k * 4)) & 15) - 7;
  const o = p.ovr;
  const base = {
    GK: [o - 30, o - 40, o - 25, o - 30, o - 45, o - 20],
    DEF: [o - 12, o - 35, o - 18, o - 14, o + 1, o - 2],
    MID: [o - 8, o - 8, o + 1, o, o - 25, o - 12],
    ATT: [o + 2, o + 1, o - 8, o, o - 50, o - 15],
  }[GROUP[p.pos]];
  const lab =
    GROUP[p.pos] === 'GK'
      ? ['BẮT', 'PHÁ', 'CHUYỀN', 'PHẢN XẠ', 'TỐC ĐỘ', 'VỊ TRÍ']
      : ['TỐC ĐỘ', 'SÚT', 'CHUYỀN', 'RÊ BÓNG', 'PHÒNG NGỰ', 'THỂ LỰC'];
  return lab.map((l, i) => [l, Math.max(25, Math.min(99, base[i] + j(i)))]);
}
function jersey(p, sz = 54) {
  const [a, b] = NATC[p.nat] || ['#2b6cb0', '#fff'];
  const num = (hsh(p.name) % 23) + 1;
  return `<svg viewBox="0 0 60 60" width="${sz}" height="${sz}" aria-hidden="true"><path d="M18 6 L24 4 Q30 9 36 4 L42 6 L56 16 L49 27 L44 24 L44 56 L16 56 L16 24 L11 27 L4 16 Z" fill="${a}" stroke="rgba(0,0,0,.35)" stroke-width="1.2"/><text x="30" y="42" text-anchor="middle" font-size="18" font-weight="800" fill="${b}" stroke="rgba(0,0,0,.25)" stroke-width=".6">${num}</text></svg>`;
}
// minh hoạ cách điệu, sinh theo tên: không phải chân dung thật của cầu thủ
const ASIA = ['VIE', 'JPN', 'KOR', 'THA', 'IDN'],
  AFR = ['CMR', 'NGA'];
const SKINS = ['#f6d5b5', '#eac09a', '#d9a477', '#b97d55', '#8d5a3a', '#5e3a25'];
// màu da, kiểu tóc gần đúng cho một số cầu thủ (để tranh minh hoạ không lệch quá xa); còn lại sinh theo tên
const SKN = {
  'Vinícius Jr': 4,
  Pelé: 5,
  Ronaldinho: 4,
  Cafu: 4,
  'Roberto Carlos': 4,
  Marcelo: 3,
  Militão: 3,
  Ederson: 2,
  Marquinhos: 2,
  Neymar: 2,
  'Ronaldo Nazário': 3,
  Casemiro: 2,
  Mbappé: 4,
  Saliba: 5,
  Koundé: 4,
  Tchouaméni: 4,
  Dembélé: 5,
  Olise: 4,
  Vieira: 5,
  Makélélé: 5,
  Henry: 4,
  Maignan: 4,
  'Nuno Mendes': 4,
  'Rafael Leão': 4,
  Eusébio: 5,
  Saka: 5,
  Bellingham: 3,
  'A. Davies': 5,
  Frimpong: 4,
  'Van Dijk': 3,
  Doku: 5,
  Hakimi: 3,
  Salah: 3,
  'Lamine Yamal': 3,
  Araujo: 3,
  Rüdiger: 5,
  Musiala: 3,
  Isak: 4,
  'Alexander-Arnold': 2,
  'Kevin Diks': 3,
  'Ole Romeny': 2,
  Ibrahimović: 2,
  Zidane: 2,
  Cancelo: 2,
  Lautaro: 2,
  Valverde: 2,
  Maradona: 2,
  Osimhen: 5,
  Onana: 5,
};
const HAIR = {
  Mbappé: 3,
  Zidane: 3,
  Saliba: 3,
  Rüdiger: 3,
  Henry: 3,
  Vieira: 3,
  Makélélé: 3,
  'Ronaldo Nazário': 3,
  'Roberto Carlos': 3,
  Cafu: 3,
  Pelé: 3,
  Casemiro: 3,
  'A. Davies': 3,
  Ronaldinho: 4,
  Marcelo: 2,
  'Vinícius Jr': 2,
  Dembélé: 2,
  Saka: 2,
  Doku: 2,
  Salah: 2,
  Puyol: 2,
  Osimhen: 5,
  Pirlo: 4,
  Maldini: 4,
  Haaland: 4,
  Kvaratskhelia: 4,
  Modrić: 4,
  Ibrahimović: 4,
  Messi: 0,
  'C. Ronaldo': 1,
  Beckham: 1,
  Neymar: 1,
  'Van Dijk': 0,
  Buffon: 0,
};
function avatar(p, sz = 64) {
  const r = hsh(p.name + '#');
  const pk = (a, k) => a[(r >>> k) % a.length];
  const [ca, cb] = NATC[p.nat] || ['#2b6cb0', '#fff'];
  const si =
    SKN[p.name] != null
      ? SKN[p.name]
      : AFR.includes(p.nat)
        ? 5
        : ASIA.includes(p.nat)
          ? pk([0, 1, 1, 2], 3)
          : pk([0, 0, 1], 3);
  const skin = SKINS[si];
  const HCO = {
    Haaland: '#d6b36a',
    'De Bruyne': '#c9773a',
    Modrić: '#a77b3e',
    Beckham: '#c9a35a',
    Kimmich: '#6b4a2e',
    Ødegaard: '#6b4a2e',
    Wirtz: '#6b4a2e',
    Foden: '#a77b3e',
    Palmer: '#a77b3e',
    Gvardiol: '#6b4a2e',
  };
  const hc =
    HCO[p.name] ||
    (si >= 3 || ASIA.includes(p.nat)
      ? pk(['#1d1a19', '#2b211c'], 6)
      : pk(['#1d1a19', '#3a2a20', '#6b4a2e', '#a77b3e', '#d6b36a'], 6));
  const hs = HAIR[p.name] != null ? HAIR[p.name] : (r >>> 9) % 6,
    beard = (r >>> 13) % 4 === 0,
    brow = (r >>> 15) % 2;
  const hair = [
    `<path d="M16 25 Q16 11 30 10 Q44 11 44 25 Q42 18 30 17 Q19 18 16 25Z" fill="${hc}"/>`,
    `<path d="M16 26 Q15 10 30 9 Q45 10 44 26 L42 22 Q40 15 30 15 Q20 15 18 22Z" fill="${hc}"/><path d="M22 12 Q30 6 38 12" stroke="${hc}" stroke-width="5" fill="none"/>`,
    `<g fill="${hc}"><circle cx="20.5" cy="15" r="4"/><circle cx="25.5" cy="11.5" r="4.2"/><circle cx="30.5" cy="10.5" r="4.2"/><circle cx="35.5" cy="11.5" r="4.2"/><circle cx="40" cy="15" r="4"/><circle cx="17.5" cy="20" r="3"/><circle cx="42.5" cy="20" r="3"/></g>`,
    `<path d="M17 24 Q18 13 30 13 Q42 13 43 24 Q41 19 30 19 Q19 19 17 24Z" fill="${hc}" opacity=".55"/>`,
    `<path d="M15 32 Q13 10 30 9 Q47 10 45 32 L42 32 Q43 18 30 17 Q17 18 18 32Z" fill="${hc}"/>`,
    `<path d="M26 8 Q30 5 34 8 L34 20 L26 20Z" fill="${hc}"/><path d="M17 24 Q18 15 26 14 L26 19 Q20 20 17 24Z M43 24 Q42 15 34 14 L34 19 Q40 20 43 24Z" fill="${hc}" opacity=".5"/>`,
  ][hs];
  return `<svg viewBox="0 0 60 60" width="${sz}" height="${sz}" aria-hidden="true" class="av"><circle cx="30" cy="30" r="29" fill="rgba(255,255,255,.35)"/>
 <path d="M8 60 Q9 44 22 41 L38 41 Q51 44 52 60Z" fill="${ca}"/><path d="M24 41 L30 48 L36 41" fill="none" stroke="${cb}" stroke-width="2.4"/>
 <rect x="26" y="34" width="8" height="8" rx="3" fill="${skin}"/><ellipse cx="16" cy="27" rx="2.6" ry="3.6" fill="${skin}"/><ellipse cx="44" cy="27" rx="2.6" ry="3.6" fill="${skin}"/>
 <ellipse cx="30" cy="25" rx="13.5" ry="15" fill="${skin}"/>${beard ? `<path d="M18 28 Q19 41 30 42 Q41 41 42 28 Q40 36 30 37 Q20 36 18 28Z" fill="${hc}" opacity=".85"/>` : ''}${hair}
 <path d="M${brow ? '21 21 L27 20' : '21 20 L27 21'} M${brow ? '33 20 L39 21' : '33 21 L39 20'}" stroke="${hc}" stroke-width="1.6" stroke-linecap="round"/>
 <circle cx="24.5" cy="25" r="1.7" fill="#1b1b1b"/><circle cx="35.5" cy="25" r="1.7" fill="#1b1b1b"/><path d="M27 32 Q30 34.5 33 32" stroke="#7a3b2b" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>`;
}
function cardHTML(p, { mini = false, attrs = '' } = {}) {
  if (!p) return '';
  const st = stats(p);
  if (mini)
    return `<div class="pc mini t${p.tier}" ${attrs} title="${esc(p.name)} · ${p.pos} · ${p.nat} · ${p.ovr}"><b class="ovr">${p.ovr}</b><span class="pos">${p.pos}</span>${avatar(p, 40)}<span class="nm">${esc(p.name)}</span></div>`;
  return `<div class="pc t${p.tier}" ${attrs}><div class="top"><b class="ovr">${p.ovr}</b><span class="pos">${p.pos}</span><span class="nat">${p.nat}</span></div>${avatar(p, 78)}<div class="nm">${esc(p.name)}</div><div class="tiern">${TIER[p.tier]}</div><div class="st">${st.map(([l, v]) => `<span>${v} <i>${l}</i></span>`).join('')}</div></div>`;
}
function giftIcon(x) {
  const c = '#13753f';
  if (/bóng đá$|Quả bóng/.test(x))
    return `<svg viewBox="0 0 24 24" width="22" height="22"><circle cx="12" cy="12" r="10" fill="#fff" stroke="#222" stroke-width="1.4"/><path d="M12 7 L16 10 L14.5 15 L9.5 15 L8 10Z" fill="#222"/></svg>`;
  if (/Găng/.test(x))
    return `<svg viewBox="0 0 24 24" width="22" height="22"><path d="M6 22 V11 Q6 9 8 9 V5 Q8 3.5 9.5 3.5 Q11 3.5 11 5 V4 Q11 2.5 12.5 2.5 Q14 2.5 14 4 V5 Q14 3.8 15.3 3.8 Q16.6 3.8 16.6 5.2 V9 L18 8 Q19.5 7.6 20 9 L17 16 V22Z" fill="${c}"/></svg>`;
  if (/quần áo|Áo/.test(x))
    return `<svg viewBox="0 0 24 24" width="22" height="22"><path d="M7 3 L10 2 Q12 4 14 2 L17 3 L22 7 L19 11 L17 10 V22 H7 V10 L5 11 L2 7Z" fill="${c}"/></svg>`;
  if (/Băng/.test(x))
    return `<svg viewBox="0 0 24 24" width="22" height="22"><rect x="3" y="8" width="18" height="8" rx="2" fill="#f2a900"/><text x="12" y="14.5" font-size="7" text-anchor="middle" font-weight="800" fill="#222">C</text></svg>`;
  return `<svg viewBox="0 0 24 24" width="22" height="22"><rect x="7" y="4" width="10" height="17" rx="3" fill="${c}"/><rect x="9" y="2" width="6" height="3" rx="1" fill="#555"/></svg>`;
}
export { TIER, PLAYERS, PBY, GROUP, GROUPN, SLOTS, hsh, stats, jersey, avatar, cardHTML, giftIcon };
