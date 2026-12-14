// Đọc biểu thức em gõ (theo x, có √x, phân số, ngoặc) thành hàm số để chấm bằng cách thay số.
// Không dùng eval. Nhận: 2√x, √(x), căn x, sqrt(x), (√x+2)/(√x−3), 3:x, 2·x, x^2.
export function parseExpr(src) {
  const s = String(src)
    .replace(/[−–]/g, '-')
    .replace(/[×·]/g, '*')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/:/g, '/')
    .replace(/căn|can|sqrt/gi, '√')
    .replace(/,/g, '.')
    .replace(/\s+/g, '');
  if (!s) return null;
  const toks = [];
  for (let i = 0; i < s.length;) {
    const c = s[i];
    if (/[0-9.]/.test(c)) {
      let j = i;
      while (j < s.length && /[0-9.]/.test(s[j])) j++;
      const v = Number(s.slice(i, j));
      if (!Number.isFinite(v)) return null;
      toks.push({ t: 'n', v });
      i = j;
    } else if (c === 'x' || c === 'X') {
      toks.push({ t: 'x' });
      i++;
    } else if ('+-*/^()√'.includes(c)) {
      toks.push({ t: c });
      i++;
    } else return null;
  }
  // nhân ngầm: 2√x, 2x, 2(…), )(…), x√x, )x
  const out = [];
  const endsVal = (k) => k && (k.t === 'n' || k.t === 'x' || k.t === ')');
  const startsVal = (k) => k.t === 'n' || k.t === 'x' || k.t === '(' || k.t === '√';
  for (const k of toks) {
    if (endsVal(out[out.length - 1]) && startsVal(k)) out.push({ t: '*' });
    out.push(k);
  }
  let p = 0;
  const peek = () => out[p];
  const eat = (t) => (out[p] && out[p].t === t ? out[p++] : null);
  let nSqrt = 0,
    nDiv = 0,
    nX = 0;
  function expr() {
    let a = term();
    if (!a) return null;
    for (;;) {
      if (eat('+')) {
        const b = term();
        if (!b) return null;
        const l = a;
        a = (x) => l(x) + b(x);
      } else if (eat('-')) {
        const b = term();
        if (!b) return null;
        const l = a;
        a = (x) => l(x) - b(x);
      } else return a;
    }
  }
  function term() {
    let a = unary();
    if (!a) return null;
    for (;;) {
      if (eat('*')) {
        const b = unary();
        if (!b) return null;
        const l = a;
        a = (x) => l(x) * b(x);
      } else if (eat('/')) {
        nDiv++;
        const b = unary();
        if (!b) return null;
        const l = a;
        a = (x) => l(x) / b(x);
      } else return a;
    }
  }
  function unary() {
    if (eat('-')) {
      const a = unary();
      return a ? (x) => -a(x) : null;
    }
    if (eat('+')) return unary();
    return power();
  }
  function power() {
    const a = primary();
    if (!a) return null;
    if (eat('^')) {
      const b = unary();
      if (!b) return null;
      return (x) => Math.pow(a(x), b(x));
    }
    return a;
  }
  function primary() {
    const k = peek();
    if (!k) return null;
    if (k.t === 'n') {
      p++;
      return () => k.v;
    }
    if (k.t === 'x') {
      p++;
      nX++;
      return (x) => x;
    }
    if (k.t === '√') {
      p++;
      nSqrt++;
      const a = primary();
      return a ? (x) => Math.sqrt(a(x)) : null;
    }
    if (eat('(')) {
      const a = expr();
      if (!a || !eat(')')) return null;
      return a;
    }
    return null;
  }
  const f = expr();
  if (!f || p !== out.length) return null;
  return { f, nSqrt, nDiv, nX };
}

// Hai hàm bằng nhau trên các điểm thử (bỏ điểm làm một trong hai hàm không xác định).
export function sameFn(f, g, pts) {
  let n = 0;
  for (const x of pts) {
    const a = f(x),
      b = g(x);
    if (!Number.isFinite(b)) continue;
    if (!Number.isFinite(a)) return false;
    if (Math.abs(a - b) > 1e-7 * Math.max(1, Math.abs(b))) return false;
    n++;
  }
  return n >= 3;
}
