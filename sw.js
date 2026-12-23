/* Guangyu Hanyu · mở bài khi mạng yếu / mất mạng (12/2026)
   - Trang bài (HTML): lấy mạng trước, quá 4 giây hoặc mất mạng thì mở bản đã lưu.
   - JS / CSS: lấy mạng trước (để Thầy sửa là thấy ngay), mất mạng thì dùng bản đã lưu.
   - Hình, âm thanh, phông: dùng bản đã lưu cho nhanh, đồng thời cập nhật ngầm.
   - Không đụng tới: máy chủ mã học viên, Supabase, Drive, trang quản lý, trang lớp, lì xì, điều khiển điện thoại.
   Muốn tắt hẳn: đổi TAT = true rồi đẩy lên. */
const TAT = false;
const BAN = 'gy-v1', C_TRANG = BAN + '-trang', C_TEP = BAN + '-tep', C_NGOAI = BAN + '-ngoai';
const MAX = { [C_TRANG]: 250, [C_TEP]: 1500, [C_NGOAI]: 120 };
const BO_QUA = /^\/(quanly|lop|lixi|dk)(\/|$)/;
const NGOAI_OK = /^(fonts\.googleapis\.com|fonts\.gstatic\.com|cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|unpkg\.com)$/;
const MEDIA = /\.(png|jpe?g|webp|gif|svg|ico|mp3|m4a|wav|ogg|woff2?|ttf|otf)$/i;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  const ks = await caches.keys();
  await Promise.all(ks.filter(k => k.startsWith('gy-') && (TAT || !k.startsWith(BAN + '-'))).map(k => caches.delete(k)));
  if (TAT) { await self.registration.unregister(); return; }
  await self.clients.claim();
})()));

async function cat(ten, req, res) {
  try {
    if (!res || !(res.ok || res.type === 'opaque')) return;
    const c = await caches.open(ten);
    await c.put(req, res);
    const ks = await c.keys();
    const thua = ks.length - (MAX[ten] || 500);
    for (let i = 0; i < thua; i++) await c.delete(ks[i]);
  } catch (e) { }
}
function choToiDa(p, ms) { return new Promise((ok, loi) => { const t = setTimeout(() => loi(new Error('cham')), ms); p.then(r => { clearTimeout(t); ok(r); }, e => { clearTimeout(t); loi(e); }); }); }
async function timLai(req, ten) {
  const c = await caches.open(ten);
  return (await c.match(req)) || (await c.match(req, { ignoreSearch: true }));
}

const TRANG_MAT_MANG = `<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Mất kết nối · Guangyu Hanyu</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#F9F3E3;font:16px/1.6 'Be Vietnam Pro',system-ui,sans-serif;color:#0D0E05}
.b{max-width:420px;margin:24px;padding:28px 26px;background:#fff;border:1px solid #D6C997;border-radius:14px;text-align:center}
h1{font:700 22px Lora,Georgia,serif;color:#5E1F0B;margin:6px 0 8px}.zh{font:600 30px 'Noto Serif SC',serif;color:#CF3D2F}
p{margin:8px 0;color:#425961}button{margin-top:14px;padding:10px 22px;border:0;border-radius:999px;background:#425961;color:#fff;font:600 15px inherit;cursor:pointer}</style>
<div class="b"><div class="zh">网络断了</div><h1>Bạn đang mất kết nối mạng</h1>
<p>Trang này chưa từng mở trên máy này nên chưa có bản lưu để xem khi không có mạng.</p>
<p>Những bài bạn đã mở trước đó vẫn xem được bình thường.</p>
<button onclick="location.reload()">Thử lại</button></div></html>`;

self.addEventListener('fetch', e => {
  if (TAT) return;
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  const cung = u.origin === self.location.origin;
  if (!cung && !NGOAI_OK.test(u.hostname)) return;
  if (cung && (BO_QUA.test(u.pathname) || u.pathname === '/sw.js' || u.searchParams.has('nosw'))) return;

  /* Ngoài (phông Google, thư viện CDN): dùng bản lưu, cập nhật ngầm */
  if (!cung) {
    e.respondWith((async () => {
      const cu = await caches.open(C_NGOAI).then(c => c.match(req));
      const moi = fetch(req).then(r => { e.waitUntil(cat(C_NGOAI, req, r.clone())); return r; });
      if (cu) { moi.catch(() => { }); return cu; }
      return moi;
    })());
    return;
  }

  /* Trang HTML */
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
    e.respondWith((async () => {
      const mang = fetch(req).then(r => { if (r.ok) e.waitUntil(cat(C_TRANG, req, r.clone())); return r; });
      try { return await choToiDa(mang, 4000); }
      catch (err) {
        const cu = await timLai(req, C_TRANG);
        if (cu) { mang.catch(() => { }); return cu; }
        try { return await mang; }
        catch (err2) { return new Response(TRANG_MAT_MANG, { headers: { 'Content-Type': 'text/html; charset=utf-8' } }); }
      }
    })());
    return;
  }

  /* Âm thanh / video tua (Range): Safari luôn hỏi từng đoạn */
  const range = req.headers.get('range');
  if (range) {
    e.respondWith((async () => {
      const cu = await caches.open(C_TEP).then(c => c.match(u.href));
      if (cu) {
        const buf = await cu.arrayBuffer(), m = /bytes=(\d*)-(\d*)/.exec(range) || [];
        const dau = m[1] ? +m[1] : 0, cuoi = m[2] ? Math.min(+m[2], buf.byteLength - 1) : buf.byteLength - 1;
        return new Response(buf.slice(dau, cuoi + 1), { status: 206, headers: {
          'Content-Type': cu.headers.get('Content-Type') || 'audio/mpeg', 'Content-Range': `bytes ${dau}-${cuoi}/${buf.byteLength}`,
          'Content-Length': String(cuoi - dau + 1), 'Accept-Ranges': 'bytes' } });
      }
      /* chưa có: phát từ mạng như cũ, đồng thời tải trọn file (dưới 15 MB) để lần sau nghe khi mất mạng */
      e.waitUntil(fetch(u.href).then(r => { const n = +(r.headers.get('content-length') || 0); if (r.ok && (!n || n < 15e6)) return cat(C_TEP, u.href, r); }).catch(() => { }));
      return fetch(req);
    })());
    return;
  }

  /* Hình, âm thanh, phông: dùng bản lưu + cập nhật ngầm */
  if (MEDIA.test(u.pathname)) {
    e.respondWith((async () => {
      const cu = await caches.open(C_TEP).then(c => c.match(req));
      const moi = fetch(req).then(r => { if (r.ok) e.waitUntil(cat(C_TEP, req, r.clone())); return r; });
      if (cu) { moi.catch(() => { }); return cu; }
      return moi;
    })());
    return;
  }

  /* JS, CSS, JSON…: mạng trước, chậm/mất mạng thì bản lưu */
  e.respondWith((async () => {
    const mang = fetch(req).then(r => { if (r.ok) e.waitUntil(cat(C_TEP, req, r.clone())); return r; });
    try { return await choToiDa(mang, 4000); }
    catch (err) {
      const cu = await timLai(req, C_TEP);
      if (cu) { mang.catch(() => { }); return cu; }
      return mang;
    }
  })());
});
