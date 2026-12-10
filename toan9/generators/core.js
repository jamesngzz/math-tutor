// Lõi tối thiểu cho máy sinh câu Toán 9: lớp phân số F và helper hiển thị, chép từ legacy/toan7/src/src.html
// (không sửa legacy). Thêm: rng có seed (để test lặp lại được), căn bậc ba, viết biểu thức bậc nhất kiểu vở.

export const gcd = (a, b) => {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a || 1;
};

export class F {
  constructor(n, d = 1) {
    if (d < 0) {
      n = -n;
      d = -d;
    }
    const g = gcd(n, d);
    this.n = n / g;
    this.d = d / g;
  }
  static of(x) {
    if (x instanceof F) return x;
    if (Number.isInteger(x)) return new F(x, 1);
    const s = String(x),
      k = (s.split('.')[1] || '').length;
    return new F(Math.round(x * 10 ** k), 10 ** k);
  }
  add(o) {
    o = F.of(o);
    return new F(this.n * o.d + o.n * this.d, this.d * o.d);
  }
  sub(o) {
    return this.add(F.of(o).neg());
  }
  mul(o) {
    o = F.of(o);
    return new F(this.n * o.n, this.d * o.d);
  }
  div(o) {
    o = F.of(o);
    return new F(this.n * o.d, this.d * o.n);
  }
  neg() {
    return new F(-this.n, this.d);
  }
  abs() {
    return new F(Math.abs(this.n), this.d);
  }
  sqr() {
    return this.mul(this);
  }
  sqrt() {
    const a = Math.round(Math.sqrt(this.n)),
      b = Math.round(Math.sqrt(this.d));
    return a * a === this.n && b * b === this.d ? new F(a, b) : null;
  }
  eq(o) {
    o = F.of(o);
    return !!o && this.n === o.n && this.d === o.d;
  }
  val() {
    return this.n / this.d;
  }
  txt() {
    return this.d === 1 ? String(this.n) : this.n + '/' + this.d;
  }
}

// ---- hiển thị kiểu vở (giống legacy) ----
export const fr = (a, b) => `<span class="fr"><span class="n">${a}</span><span class="d">${b}</span></span>`;
export const sq = (x) => `<span class="sq">√<span class="rad">${x}</span></span>`;
// Căn bậc ba: cùng khuôn với sq (CSS .sq .rad kẻ gạch trên), chỉ đổi kí hiệu.
export const cb = (x) => `<span class="sq">∛<span class="rad">${x}</span></span>`;
export const ds = (x) => String(+(+x).toFixed(4)).replace('.', ',');
export const isDec = (f) => {
  let d = f.d;
  while (d % 2 === 0) d /= 2;
  while (d % 5 === 0) d /= 5;
  return d === 1;
};
export const fh = (f, pref) => {
  f = F.of(f);
  if (f.d === 1) return String(f.n).replace('-', '−');
  if (pref === 'dec' && isDec(f)) return ds(f.val()).replace('-', '−');
  return (f.n < 0 ? '−' : '') + fr(Math.abs(f.n), f.d);
};
// Số nguyên có dấu trừ kiểu vở.
export const mn = (x) => String(x).replace('-', '−');
// Số có ngoặc khi âm, dùng khi thay số vào biểu thức: (−3).
export const par = (x) => (x < 0 ? `(${mn(x)})` : String(x));

// Biểu thức bậc nhất: lin([[2, 'x'], [-3, 'y'], [5, '']]) = "2x − 3y + 5". Bỏ hệ số 0, hệ số 1 không viết.
export function lin(pairs) {
  let s = '';
  for (const [a, v] of pairs) {
    if (a === 0) continue;
    const m = Math.abs(a),
      body = v ? (m === 1 ? v : m + v) : String(m);
    s += s ? ` ${a < 0 ? '−' : '+'} ${body}` : (a < 0 ? '−' : '') + body;
  }
  return s || '0';
}

// ---- ngẫu nhiên có seed ----
export function mkRng(seed = 1) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const ri = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
export const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)];

export const setEq = (a, b) =>
  a.length === b.length && a.every((x) => b.some((y) => y.eq(x))) && b.every((y) => a.some((x) => x.eq(y)));

// So hai đáp án: số (F), tập số (mảng F) hoặc dấu (chuỗi).
export const same = (a, b) => {
  if (typeof a === 'string' || typeof b === 'string') return a === b;
  if (Array.isArray(a) || Array.isArray(b)) return Array.isArray(a) && Array.isArray(b) && setEq(a, b);
  return a.eq(b);
};
