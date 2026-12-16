/* global Response */
// Trang làm thử cho chị: máy chủ /api/t6 giả trong trình duyệt (lưu localStorage), mã em T6-THU.
(function () {
  const K = 't6thu-srv';
  let S = { rev: 0, state: null };
  try {
    S = JSON.parse(localStorage.getItem(K) || 'null') || S;
  } catch {
    // trình duyệt chặn bộ nhớ: bỏ qua
  }
  const keep = () => {
    try {
      localStorage.setItem(K, JSON.stringify(S));
    } catch {
      // trình duyệt chặn bộ nhớ: bỏ qua
    }
  };
  const J = (code, o) =>
    new Response(JSON.stringify(o), { status: code, headers: { 'content-type': 'application/json' } });
  const of = window.fetch.bind(window);
  window.fetch = async (u, o = {}) => {
    const p = String(u);
    if (!p.startsWith('/api/t6/')) return of(u, o);
    const r = p.slice(8).split('?')[0];
    if (r === 'me' || r === 'login') return J(200, { code: 'T6-THU', rev: S.rev, state: S.state });
    if (r === 'state' && o.method === 'PUT') {
      const j = JSON.parse(o.body);
      if (j.baseRev !== S.rev)
        return J(409, { rev: S.rev, state: S.state, error: { code: 'CONFLICT', message: 'rev' } });
      S.state = j.state;
      S.rev++;
      keep();
      return J(200, { rev: S.rev });
    }
    if (r === 'grants') return J(200, { grants: [] });
    return J(200, { ok: true });
  };
})();
