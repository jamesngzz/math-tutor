/* global Response, location */
// Bảng duyệt chạy trên trang tĩnh: đọc dữ liệu câu từ file của trang; comment lưu vào db của trang (mỗi bảng một
// document review/<k>, giữ nguyên JSON của bảng duyệt), không có db thì giữ trong trình duyệt.
(function () {
  const of = window.fetch.bind(window);
  let dbp = null;
  const st = (t) => {
    const e = document.getElementById('dbst');
    if (e) e.textContent = t;
  };
  const getDb = () =>
    dbp ||
    (dbp = new Promise((res) => {
      const to = setTimeout(() => res(null), 12000);
      try {
        (window.claude && window.claude.use ? window.claude.use('db') : Promise.resolve(null)).then(
          (d) => {
            clearTimeout(to);
            res(d);
          },
          () => {
            clearTimeout(to);
            res(null);
          },
        );
      } catch {
        clearTimeout(to);
        res(null);
      }
    }));
  const J = (o) => new Response(JSON.stringify(o), { headers: { 'content-type': 'application/json' } });
  window.fetch = async (u, o = {}) => {
    const s = String(u);
    const m = s.match(/^\/(t6de|t6bank|t6res|t8bank|t8res)\/([\w.-]+)$/);
    if (m) return of('data/' + m[1] + '/' + m[2], { cache: 'no-store' });
    if (s.startsWith('/api/comments')) {
      const k = new URL(s, location.href).searchParams.get('k') || '9';
      const db = await getDb();
      if (!db) {
        st('Chưa nối được nơi lưu: nhận xét chỉ giữ trong trình duyệt này');
        return J(o.method === 'POST' ? { ok: false, error: 'chưa nối được nơi lưu' } : {});
      }
      const doc = db.doc('review/t' + k);
      if (o.method === 'POST') {
        const savedAt = new Date().toISOString();
        await doc.set({ json: String(o.body), savedAt });
        st('Đã lưu lên máy chủ lúc ' + new Date().toLocaleTimeString('vi-VN'));
        return J({ ok: true, savedAt });
      }
      const snap = await doc.get();
      st('Nhận xét được lưu lên máy chủ');
      return J(snap.exists ? JSON.parse(snap.data().json || '{}') : {});
    }
    return of(u, o);
  };
})();
