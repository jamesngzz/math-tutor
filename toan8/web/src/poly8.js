// Chấm biểu thức đại số lớp 8 (nhiều biến x, y, …): đọc thành cây, khai triển CHÍNH XÁC thành đa thức hệ số hữu tỉ
// (BigInt), rồi so. Không dùng eval, không thay số ngẫu nhiên (thay số không phân biệt được "đã thu gọn",
// "đã là tích", "phân tích triệt để").
// Không sửa toan9/web/src/expr.js (lớp 9 chỉ một biến x, có căn): module riêng, hàm thuần, không DOM.
//
// Nhận: 2xy, 3x^2y, x², x³, 2·x, 2*x, 2.x (dấu chấm giữa hai thừa số như sách lớp 8), x(x+1), (x+1)(x−1), −, –, :, /,
// số thập phân dấu phẩy (1,5), phân số 1/2, ngoặc tròn/vuông. Biến: một chữ cái a–z (mặc định x, y, z, a, b, t).
// "1/2x" là MƠ HỒ ((1/2)·x hay 1/(2x)?): trả về null, máy nhắc em gõ (1/2)x hoặc x/2 (chờ founder chốt quy ước).

// ---------- số hữu tỉ ----------
const gcd = (a, b) => {
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while (b) [a, b] = [b, a % b];
  return a;
};
export class Q {
  constructor(n, d = 1n) {
    if (d === 0n) throw new Error('chia cho 0');
    if (d < 0n) {
      n = -n;
      d = -d;
    }
    const g = gcd(n, d) || 1n;
    this.n = n / g;
    this.d = d / g;
  }
  static of(x) {
    if (x instanceof Q) return x;
    if (typeof x === 'bigint') return new Q(x);
    const s = String(x);
    if (/^-?\d+$/.test(s)) return new Q(BigInt(s));
    const m = s.match(/^(-?)(\d*)\.(\d+)$/);
    if (m) return new Q(BigInt(m[1] + (m[2] || '0') + m[3]), 10n ** BigInt(m[3].length));
    throw new Error('không đọc được số ' + s);
  }
  add(o) {
    return new Q(this.n * o.d + o.n * this.d, this.d * o.d);
  }
  mul(o) {
    return new Q(this.n * o.n, this.d * o.d);
  }
  neg() {
    return new Q(-this.n, this.d);
  }
  inv() {
    return new Q(this.d, this.n);
  }
  isZero() {
    return this.n === 0n;
  }
  eq(o) {
    return this.n === o.n && this.d === o.d;
  }
  toString() {
    return this.d === 1n ? String(this.n) : `${this.n}/${this.d}`;
  }
}

// ---------- đa thức nhiều biến: Map 'x^2*y' → Q ----------
const ONE = '';
const monoKey = (pows) =>
  Object.entries(pows)
    .filter(([, e]) => e > 0)
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .map(([v, e]) => (e === 1 ? v : `${v}^${e}`))
    .join('*');
const monoParse = (k) => {
  const o = {};
  if (!k) return o;
  for (const p of k.split('*')) {
    const [v, e] = p.split('^');
    o[v] = e ? +e : 1;
  }
  return o;
};
export class P {
  constructor(m = new Map()) {
    this.m = new Map([...m].filter(([, c]) => !c.isZero()));
  }
  static c(q) {
    return new P(new Map([[ONE, Q.of(q)]]));
  }
  static v(name) {
    return new P(new Map([[name, new Q(1n)]]));
  }
  add(o) {
    const m = new Map(this.m);
    for (const [k, c] of o.m) m.set(k, m.has(k) ? m.get(k).add(c) : c);
    return new P(m);
  }
  neg() {
    return new P(new Map([...this.m].map(([k, c]) => [k, c.neg()])));
  }
  sub(o) {
    return this.add(o.neg());
  }
  mul(o) {
    let r = new P();
    for (const [ka, ca] of this.m)
      for (const [kb, cb] of o.m) {
        const pa = monoParse(ka),
          pb = monoParse(kb);
        for (const [v, e] of Object.entries(pb)) pa[v] = (pa[v] || 0) + e;
        r = r.add(new P(new Map([[monoKey(pa), ca.mul(cb)]])));
      }
    return r;
  }
  pow(n) {
    let r = P.c(1);
    for (let i = 0; i < n; i++) r = r.mul(this);
    return r;
  }
  isConst() {
    return [...this.m.keys()].every((k) => k === ONE);
  }
  constVal() {
    return this.m.get(ONE) || new Q(0n);
  }
  // chia cho một đơn thức (khác 0): chỉ khi chia hết (bậc mỗi biến đủ), không thì null
  divMono(o) {
    if (o.m.size !== 1) return null;
    const [[kb, cb]] = [...o.m];
    const pb = monoParse(kb);
    const m = new Map();
    for (const [ka, ca] of this.m) {
      const pa = monoParse(ka);
      for (const [v, e] of Object.entries(pb)) {
        if ((pa[v] || 0) < e) return null;
        pa[v] -= e;
      }
      m.set(monoKey(pa), ca.mul(cb.inv()));
    }
    return new P(m);
  }
  eq(o) {
    const d = this.sub(o);
    return d.m.size === 0;
  }
  degree() {
    let d = 0;
    for (const k of this.m.keys())
      d = Math.max(
        d,
        Object.values(monoParse(k)).reduce((s, e) => s + e, 0),
      );
    return d;
  }
  nTerms() {
    return this.m.size;
  }
  // nội dung: ƯCLN tử số các hệ số khi đã quy về hệ số nguyên (để biết một nhân tử còn rút được hằng số không)
  content() {
    let L = 1n;
    for (const c of this.m.values()) L = (L * c.d) / gcd(L, c.d);
    let g = 0n;
    for (const c of this.m.values()) g = gcd(g, (c.n * L) / c.d);
    return g;
  }
  toString() {
    if (!this.m.size) return '0';
    return [...this.m]
      .map(([k, c]) => (k ? `${c.eq(new Q(1n)) ? '' : c.eq(new Q(-1n)) ? '-' : c + '*'}${k}` : String(c)))
      .join(' + ')
      .replace(/\+ -/g, '- ');
  }
}

// ---------- đọc biểu thức ----------
const VARS = 'xyzabt';
/**
 * Đọc biểu thức thành cây. Trả null nếu không đọc được hoặc mơ hồ.
 * Nút: { t:'n', v:Q } | { t:'v', v } | { t:'+'|'*', a:[…] } | { t:'neg', a } | { t:'/', a, b } | { t:'^', a, e }
 */
export function parseAlg(src, vars = VARS) {
  let s = String(src ?? '')
    .replace(/<sup>\s*([^<]*?)\s*<\/sup>/gi, '^($1)') // số mũ viết bằng <sup> như đề hiển thị
    .replace(/\^\((\d+)\)/g, '^$1')
    // bàn phím tiếng Việt/IME hay sinh kí tự toàn chiều rộng: （ ） ＋ － ＊ ／ ＝ và chữ số ０–９ (founder 17/12: đừng chấm sai vì gõ)
    .replace(/[\uFF01-\uFF5E]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
    .replace(/[\u00A0\u2009\u202F]/g, ' ')
    .replace(/[−–—‐]/g, '-')
    .replace(/[×·]/g, '*')
    .replace(/[[{]/g, '(')
    .replace(/[\]}]/g, ')')
    // số mũ viết bằng chữ số nhỏ (x², x¹⁰): bàn phím điện thoại sinh ra mọi chữ số ⁰–⁹
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (m) => '^' + [...m].map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join(''))
    .replace(/:/g, '÷') // dấu chia của sách: A : 2x²y chia cho CẢ đơn thức đứng sau
    .replace(/\s+/g, '');
  if (!s || s.length > 200) return null;
  // dấu phẩy là thập phân (1,5); dấu chấm giữa hai thừa số là phép nhân (2.x, 2.(x+1), x.y); 1.5 là thập phân
  s = s.replace(/(\d),(\d)/g, '$1#$2');
  if (/,/.test(s)) return null;
  s = s
    .replace(/(\d)\.(\d)/g, '$1#$2')
    .replace(/\./g, '*')
    .replace(/#/g, '.');
  const toks = [];
  for (let i = 0; i < s.length;) {
    const c = s[i];
    if (/[0-9.]/.test(c)) {
      let j = i;
      while (j < s.length && /[0-9.]/.test(s[j])) j++;
      const raw = s.slice(i, j);
      if (!/^\d+(\.\d+)?$/.test(raw)) return null;
      toks.push({ t: 'n', v: Q.of(raw) });
      i = j;
    } else if (vars.includes(c.toLowerCase())) {
      toks.push({ t: 'v', v: c.toLowerCase() });
      i++;
    } else if (c === '÷') {
      toks.push({ t: '/', colon: true });
      i++;
    } else if ('+-*/^()'.includes(c)) {
      toks.push({ t: c });
      i++;
    } else return null;
  }
  // nhân ngầm: 2x, xy, 2(…), )(…), x(…), )x, x^2y
  const out = [];
  const endsVal = (k) => k && (k.t === 'n' || k.t === 'v' || k.t === ')');
  const startsVal = (k) => k.t === 'n' || k.t === 'v' || k.t === '(';
  for (const k of toks) {
    const prev = out[out.length - 1];
    // số mũ: x^2y → x^2 * y (sau số mũ là chữ thì nhân ngầm)
    if (endsVal(prev) && startsVal(k)) out.push({ t: '*', imp: true });
    out.push(k);
  }
  // "1/2x": chia rồi nhân ngầm ngay sau → mơ hồ
  for (let i = 0; i + 3 < out.length; i++)
    if (
      out[i].t === '/' &&
      !out[i].colon &&
      out[i + 1].t === 'n' &&
      out[i + 2].t === '*' &&
      out[i + 2].imp &&
      out[i + 3].t === 'v'
    )
      return null;
  let p = 0;
  const eat = (t) => (out[p] && out[p].t === t ? out[p++] : null);
  function sum() {
    const a = [prod()];
    if (!a[0]) return null;
    for (;;) {
      if (eat('+')) {
        const b = prod();
        if (!b) return null;
        a.push(b);
      } else if (eat('-')) {
        const b = prod();
        if (!b) return null;
        a.push({ t: 'neg', a: b });
      } else break;
    }
    return a.length === 1 ? a[0] : { t: '+', a };
  }
  function prod() {
    let a = unary();
    if (!a) return null;
    const fs = [a];
    for (;;) {
      if (eat('*')) {
        const b = unary();
        if (!b) return null;
        fs.push(b);
      } else if (out[p] && out[p].t === '/') {
        const colon = out[p++].colon;
        let b = power();
        if (!b) return null;
        // "A : 2x²y": số chia là cả đơn thức viết liền (nhân ngầm) sau dấu ':'
        if (colon) {
          const ds = [b];
          while (out[p] && out[p].t === '*' && out[p].imp) {
            p++;
            const z = power();
            if (!z) return null;
            ds.push(z);
          }
          if (ds.length > 1) b = { t: '*', a: ds };
        }
        const l = fs.length === 1 ? fs[0] : { t: '*', a: fs.splice(0) };
        fs.length = 0;
        fs.push({ t: '/', a: l, b });
      } else break;
    }
    return fs.length === 1 ? fs[0] : { t: '*', a: fs };
  }
  function unary() {
    if (eat('-')) {
      const a = unary();
      return a ? { t: 'neg', a } : null;
    }
    if (eat('+')) return unary();
    return power();
  }
  function power() {
    const a = primary();
    if (!a) return null;
    if (eat('^')) {
      const k = out[p];
      if (!k || k.t !== 'n' || k.v.d !== 1n || k.v.n > 12n) return null;
      p++;
      return { t: '^', a, e: Number(k.v.n) };
    }
    return a;
  }
  function primary() {
    const k = out[p];
    if (!k) return null;
    if (k.t === 'n' || k.t === 'v') {
      p++;
      return k;
    }
    if (eat('(')) {
      const a = sum();
      if (!a || !eat(')')) return null;
      return { t: '()', a };
    }
    return null;
  }
  const tree = sum();
  if (!tree || p !== out.length) return null;
  return tree;
}

/** Khai triển cây thành đa thức. null nếu chia cho thứ không phải đơn thức khác 0, hoặc chia không hết. */
export function expand(n) {
  if (!n) return null;
  if (n.t === 'n') return P.c(n.v);
  if (n.t === 'v') return P.v(n.v);
  if (n.t === '()') return expand(n.a);
  if (n.t === 'neg') {
    const a = expand(n.a);
    return a && a.neg();
  }
  if (n.t === '+') {
    let r = new P();
    for (const z of n.a) {
      const a = expand(z);
      if (!a) return null;
      r = r.add(a);
    }
    return r;
  }
  if (n.t === '*') {
    let r = P.c(1);
    for (const z of n.a) {
      const a = expand(z);
      if (!a) return null;
      r = r.mul(a);
    }
    return r;
  }
  if (n.t === '^') {
    const a = expand(n.a);
    return a && a.pow(n.e);
  }
  if (n.t === '/') {
    const a = expand(n.a),
      b = expand(n.b);
    if (!a || !b || !b.m.size) return null;
    if (b.isConst()) return a.mul(P.c(b.constVal().inv()));
    return a.divMono(b);
  }
  return null;
}

// ---------- hình thức của câu trả lời ----------
const strip = (n) => (n && n.t === '()' ? strip(n.a) : n);
/** Các thừa số ở ngọn: −(…) bỏ dấu; (A)^k là k lần A. */
function factorsOf(n) {
  n = strip(n);
  if (n.t === 'neg') return factorsOf(n.a);
  if (n.t === '*') return n.a.flatMap(factorsOf);
  if (n.t === '^') return Array(n.e).fill(strip(n.a));
  return [n];
}
/** Đã là tích: ở ngọn có ít nhất hai thừa số, trong đó ít nhất một thừa số chứa biến; không phải tổng ở ngọn. */
export function isProduct(tree) {
  const fs = factorsOf(tree);
  if (fs.length < 2) return false;
  const nonConst = fs.filter((f) => {
    const p = expand(f);
    return p && !p.isConst();
  });
  return nonConst.length >= 1 && fs.length >= 2;
}
/** Số thừa số khác hằng (đếm cả lũy thừa) và mọi thừa số khác hằng có nội dung 1 (không rút được hằng số nữa). */
export function factorShape(tree) {
  const fs = factorsOf(tree)
    .map(expand)
    .filter((p) => p && !p.isConst());
  return {
    n: fs.length,
    primitive: fs.every((p) => p.content() === 1n),
    linear: fs.every((p) => p.degree() <= 1),
  };
}
/** Đã thu gọn: tổng các đơn thức, không ngoặc chứa tổng, không hai hạng tử đồng dạng. */
export function isCollected(tree) {
  const terms = [];
  const walk = (n) => {
    n = strip(n);
    if (n.t === '+') n.a.forEach(walk);
    else terms.push(n.t === 'neg' ? strip(n.a) : n);
  };
  walk(tree);
  // Một hạng tử là đơn thức THU GỌN: tích của nhiều nhất một hệ số và các biến, mỗi biến xuất hiện một lần
  // (16/12: trước đây (−4x²y)(1/2)x³y² — tích đơn thức chưa nhân — bị coi là đã thu gọn).
  const coef = (n) => {
    n = strip(n);
    if (n.t === 'n') return true;
    if (n.t === 'neg') return coef(n.a); // "-2x⁵y³" đọc thành (−2)·x⁵·y³
    if (n.t === '/') return coef(n.a) && strip(n.b).t === 'n';
    return false;
  };
  const mono = (n) => {
    n = strip(n);
    if (n.t === 'neg') return mono(n.a);
    let fs = [n];
    let div = null;
    if (n.t === '/') {
      if (strip(n.b).t !== 'n') return false;
      div = n.b;
      fs = [strip(n.a)];
    }
    // dấu trừ đứng trước một thừa số ("−x²y" đọc thành (−x²)·y) không ảnh hưởng việc đã thu gọn hay chưa
    const unneg = (f) => (f.t === 'neg' ? unneg(strip(f.a)) : f);
    fs = fs.flatMap((f) => (f.t === '*' ? f.a.map(strip) : [f])).map(unneg);
    let nCoef = div ? 1 : 0;
    const seen = new Set();
    for (const f of fs) {
      if (coef(f)) {
        nCoef++;
        continue;
      }
      const v = f.t === 'v' ? f : f.t === '^' && strip(f.a).t === 'v' ? strip(f.a) : null;
      if (!v || seen.has(v.v)) return false;
      seen.add(v.v);
    }
    return nCoef <= 1;
  };
  if (!terms.every(mono)) return false;
  const keys = terms.map((t) => [...expand(t).m.keys()].join('|'));
  return new Set(keys).size === keys.length;
}

// ---------- chấm ----------
/**
 * Chấm một ý biểu thức. y = { ans, acc?, errs?: [[đáp án sai, mã, lỗ hổng]], cham: 'bang'|'thu-gon'|'nhan-tu', goc? }
 *  - 'bang': chỉ cần bằng đáp án (sau khai triển).
 *  - 'thu-gon': bằng đáp án VÀ đã thu gọn (không ngoặc, không hạng tử đồng dạng). Bằng mà chưa thu gọn: CHUA_THU_GON.
 *  - 'nhan-tu': bằng biểu thức gốc VÀ là tích. Khai triển lại (tổng): CHUA_PHAN_TICH. Là tích nhưng ít thừa số hơn
 *    đáp án, hoặc còn thừa số rút được hằng số: CHUA_TRIET_DE (biểu điểm thật trừ 0,25 "phân tích chưa triệt để").
 * Trả null nếu không đọc được (máy nhắc em gõ lại, không tính sai); { ok, e:[mã], note? }.
 */
export function gradeAlg(y, raw) {
  const t = parseAlg(raw);
  if (!t) return null;
  const pin = expand(t);
  if (!pin) return null;
  const key = expand(parseAlg(y.ans));
  const target = y.cham === 'nhan-tu' && y.goc ? expand(parseAlg(y.goc)) : key;
  if (!key || !target) throw new Error('đáp án trong ngân hàng không đọc được: ' + y.ans);
  if (pin.eq(target)) {
    if (y.cham === 'thu-gon' && !isCollected(t))
      return { ok: false, e: ['CHUA_THU_GON'], note: 'Bằng nhưng chưa thu gọn' };
    if (y.cham === 'nhan-tu') {
      if (!isProduct(t)) return { ok: false, e: ['CHUA_PHAN_TICH'], note: 'Chưa viết thành tích' };
      const want = factorShape(parseAlg(y.ans)),
        got = factorShape(t);
      if (got.n < want.n || (want.primitive && !got.primitive))
        return { ok: false, e: ['CHUA_TRIET_DE'], note: 'Phân tích chưa triệt để' };
    }
    return { ok: true, e: [] };
  }
  for (const [w, code, note] of y.errs || []) {
    const wt = parseAlg(w);
    const wp = wt && expand(wt);
    if (wp && wp.eq(pin)) return { ok: false, e: [code], note };
  }
  return { ok: false, e: ['X'] };
}
