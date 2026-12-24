/* Thông báo trang chủ do Thầy tự quản lý trong web quản lý (mục "Trang chủ"):
   - Thiệp / ảnh thông báo: hiện giữa màn hình khi mở trang, mỗi máy 1 lần/ngày cho mỗi thiệp.
   - Câu banner nhỏ: dải chữ mảnh trên đầu trang, có thể kèm link; nhiều câu thì tự chạy vòng.
   Dữ liệu đọc từ Supabase (hàm trang_chu_cong_khai), chỉ lấy mục đang bật và trong khoảng ngày. */
(function () {
  var URL = 'https://tifzrefqfygavobfjysi.supabase.co/rest/v1/rpc/trang_chu_cong_khai';
  var KEY = 'sb_publishable_PS5aOpMFzG8tC25KC5yFMg_XZFV1uli';
  function homNay() { var d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); }
  function dangChay(x, h) { return x && x.bat !== false && (!x.tu || x.tu <= h) && (!x.den || x.den >= h); }
  function e(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function an(k) { try { return localStorage.getItem(k); } catch (er) { return null; } }
  function ghi(k, v) { try { localStorage.setItem(k, v); } catch (er) { } }

  var css = '#gy-bn{position:relative;z-index:5;background:#425961;color:#F9F3E3;font:500 13.5px/1.4 "Be Vietnam Pro",system-ui,sans-serif;text-align:center;padding:7px 40px;letter-spacing:.01em}'
    + '#gy-bn a{color:#F4E3A1;text-decoration:underline;text-underline-offset:3px}#gy-bn .x{position:absolute;right:8px;top:50%;transform:translateY(-50%);background:none;border:0;color:#cfd8d6;font-size:18px;cursor:pointer;padding:4px 8px}'
    + '#gy-bn .c{transition:opacity .35s}#gy-bn .c.mo{opacity:0}'
    + '#gy-thiep{position:fixed;inset:0;z-index:9990;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(30,40,44,.55);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);animation:gyTh .35s ease}'
    + '#gy-thiep .k{position:relative;max-width:min(560px,92vw);max-height:90vh;display:flex;flex-direction:column;align-items:center;gap:10px}'
    + '#gy-thiep img{display:block;max-width:100%;max-height:calc(90vh - 70px);border-radius:14px;box-shadow:0 18px 50px -10px rgba(0,0,0,.5);background:#F9F3E3}'
    + '#gy-thiep .td{color:#fff;font:700 17px/1.3 Lora,serif;text-align:center;text-shadow:0 1px 6px rgba(0,0,0,.4)}'
    + '#gy-thiep .nut{display:inline-block;background:#C8A33A;color:#2b1d08;font:600 14px "Be Vietnam Pro",sans-serif;padding:9px 20px;border-radius:999px;text-decoration:none}'
    + '#gy-thiep .x{position:absolute;top:-12px;right:-12px;width:36px;height:36px;border-radius:50%;border:0;background:#F9F3E3;color:#5E1F0B;font-size:22px;line-height:36px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.3)}'
    + '@keyframes gyTh{from{opacity:0}to{opacity:1}}';

  function veBanner(ds) {
    if (!ds.length) return;
    var khoa = 'gy-bn-tat-' + ds.map(function (b) { return b.id; }).join('-');
    if (an(khoa) === homNay()) return;
    var bar = document.querySelector('header.bar') || document.body;
    var d = document.createElement('div'); d.id = 'gy-bn'; d.setAttribute('role', 'status');
    d.innerHTML = '<span class="c"></span><button class="x" type="button" aria-label="Đóng">×</button>';
    bar.insertBefore(d, bar.firstChild);
    var c = d.querySelector('.c'), i = 0;
    function hien() { var b = ds[i % ds.length]; c.innerHTML = b.link ? '<a href="' + e(b.link) + '">' + e(b.chu) + '</a>' : e(b.chu); }
    hien();
    if (ds.length > 1) setInterval(function () { c.classList.add('mo'); setTimeout(function () { i++; hien(); c.classList.remove('mo'); }, 350); }, 6000);
    d.querySelector('.x').onclick = function () { d.remove(); ghi(khoa, homNay()); };
  }
  function veThiep(t) {
    if (!t || !t.anh) return;
    var khoa = 'gy-thiep-' + t.id;
    if (an(khoa) === homNay()) return;
    var n = document.createElement('div'); n.id = 'gy-thiep'; n.setAttribute('role', 'dialog'); n.setAttribute('aria-modal', 'true');
    n.innerHTML = '<div class="k"><button class="x" type="button" aria-label="Đóng">×</button>'
      + (t.nut_link && !t.nut_chu ? '<a href="' + e(t.nut_link) + '"><img alt="' + e(t.tieu_de || 'Thông báo') + '" src="' + e(t.anh) + '"></a>' : '<img alt="' + e(t.tieu_de || 'Thông báo') + '" src="' + e(t.anh) + '">')
      + (t.tieu_de ? '<div class="td">' + e(t.tieu_de) + '</div>' : '')
      + (t.nut_link && t.nut_chu ? '<a class="nut" href="' + e(t.nut_link) + '">' + e(t.nut_chu) + '</a>' : '') + '</div>';
    function dong() { n.remove(); ghi(khoa, homNay()); document.removeEventListener('keydown', esc); }
    function esc(ev) { if (ev.key === 'Escape') dong(); }
    n.addEventListener('click', function (ev) { if (ev.target === n || ev.target.closest('.x')) dong(); });
    document.addEventListener('keydown', esc);
    /* thiệp của Thầy thay cho ảnh lễ tự động hôm đó (tránh hiện 2 ảnh chồng nhau) */
    ghi('gy_le_pop_' + homNay(), '1'); var cu = document.getElementById('le-pop'); if (cu) cu.remove();
    var img = new Image(); img.onload = function () { var c2 = document.getElementById('le-pop'); if (c2) c2.remove(); document.body.appendChild(n); }; img.src = t.anh;
  }
  function chay(cfg) {
    if (!cfg) return;
    var h = homNay();
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    veBanner((cfg.banner || []).filter(function (b) { return dangChay(b, h) && b.chu; }));
    var th = (cfg.thiep || []).filter(function (t) { return dangChay(t, h) && t.anh; });
    if (th.length) setTimeout(function () { veThiep(th[0]); }, 900);
  }
  try {
    fetch(URL, { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' }, body: '{}' })
      .then(function (r) { return r.ok ? r.json() : null; }).then(chay).catch(function () { });
  } catch (er) { }
})();
