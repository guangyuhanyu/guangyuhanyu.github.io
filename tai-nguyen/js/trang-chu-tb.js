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
    + '#gy-bn{transition:background .8s}html[data-mua=dong] #gy-bn{background:#3F5F7F}html[data-mua=xuan] #gy-bn{background:#B85C78}html[data-mua=ha] #gy-bn{background:#4F8A4A}html[data-mua=thu] #gy-bn{background:#B8691F}html[data-mua=trungthu] #gy-bn{background:#A9791F}html[data-mua=tet] #gy-bn{background:#B5342A}'
    + '#gy-thiep{position:fixed;inset:0;z-index:9990;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(30,40,44,.55);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);animation:gyTh .35s ease}'
    + '#gy-thiep .k{position:relative;max-width:min(560px,92vw);max-height:90vh;display:flex;flex-direction:column;align-items:center;gap:10px}'
    + '#gy-thiep img{display:block;max-width:100%;max-height:calc(90vh - 70px);border-radius:14px;box-shadow:0 18px 50px -10px rgba(0,0,0,.5);background:#F9F3E3}'
    + '#gy-thiep .td{color:#fff;font:700 17px/1.3 Lora,serif;text-align:center;text-shadow:0 1px 6px rgba(0,0,0,.4)}'
    + '#gy-thiep .nut{display:inline-block;background:#C8A33A;color:#2b1d08;font:600 14px "Be Vietnam Pro",sans-serif;padding:9px 20px;border-radius:999px;text-decoration:none}'
    + '#gy-thiep .x{position:absolute;top:-12px;right:-12px;width:36px;height:36px;border-radius:50%;border:0;background:#F9F3E3;color:#5E1F0B;font-size:22px;line-height:36px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.3)}'
    + '@keyframes gyTh{from{opacity:0}to{opacity:1}}';

  function veBanner(ds) {
    if (!ds.length) return;
    /* tin chung (loai 'uu'): tắt là thôi; các loại còn lại: tắt thì hôm sau nhắc lại. Sửa lời thì hiện lại */
    function khoaB(b) { var s = String(b.chu || ''), h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return 'gy-bn-' + b.id + '-' + (h >>> 0).toString(36); }
    ds = ds.filter(function (b) { var v = an(khoaB(b)); return !v || (b.loai !== 'uu' && v !== homNay()); });
    if (!ds.length) return;
    var bar = document.querySelector('header.bar') || document.body;
    var d = document.createElement('div'); d.id = 'gy-bn'; d.setAttribute('role', 'status'); if (ds[0].loai === 'nghi') d.style.setProperty('background', '#C4392B', 'important');
    d.innerHTML = '<span class="c"></span><button class="x" type="button" aria-label="Đóng">×</button>';
    bar.insertBefore(d, bar.firstChild);
    var c = d.querySelector('.c'), i = 0;
    function hien() { var b = ds[i % ds.length]; c.innerHTML = b.link ? '<a href="' + e(b.link) + '">' + e(b.chu) + '</a>' : e(b.chu); }
    hien();
    if (ds.length > 1) setInterval(function () { c.classList.add('mo'); setTimeout(function () { i++; hien(); c.classList.remove('mo'); }, 350); }, 6000);
    d.querySelector('.x').onclick = function () { d.remove(); ds.forEach(function (b) { ghi(khoaB(b), homNay()); }); };
    /* (31/12) ngày lễ đang có dải chúc mừng thì tạm ẩn banner, hết lễ hiện lại */
    function kiemLe() { var st = document.getElementById('mua-strip'); d.style.display = st && !st.hidden ? 'none' : ''; }
    kiemLe(); var st0 = document.getElementById('mua-strip'); if (st0 && window.MutationObserver) new MutationObserver(kiemLe).observe(st0, { attributes: true, attributeFilter: ['hidden'] });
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
  /* khung Thông báo: chỉ giữ thẻ định dạng an toàn (đậm, nghiêng, gạch, màu, font, cỡ, link, danh sách) */
  function locHTML(html) {
    var box = document.createElement('div'); box.innerHTML = html;
    var OK = { B: 1, STRONG: 1, I: 1, EM: 1, U: 1, S: 1, STRIKE: 1, A: 1, SPAN: 1, BR: 1, DIV: 1, P: 1, UL: 1, OL: 1, LI: 1, FONT: 1, SMALL: 1, BIG: 1, IMG: 1, H4: 1, TABLE: 1, THEAD: 1, TBODY: 1, TR: 1, TH: 1, TD: 1 };
    var CSS = /^(color|font-family|font-size|font-weight|font-style|text-decoration(-line)?|background-color|text-align)$/;
    (function di(n) { [].slice.call(n.childNodes).forEach(function (c) {
      if (c.nodeType === 3) return;
      if (c.nodeType !== 1 || !OK[c.tagName]) { if (c.nodeType === 1 && !/^(SCRIPT|STYLE|IFRAME|OBJECT|EMBED)$/.test(c.tagName)) { di(c); while (c.firstChild) n.insertBefore(c.firstChild, c); } c.remove(); return; }
      var giu = {};
      if (c.tagName === 'A') { var h = c.getAttribute('href') || ''; if (/^(https?:|mailto:|tel:|#|\/)/i.test(h)) giu.href = h; giu.target = '_blank'; giu.rel = 'noopener'; }
      if ((c.tagName === 'TD' || c.tagName === 'TH') && /^\d+$/.test(c.getAttribute('colspan') || '')) giu.colspan = c.getAttribute('colspan');
      if (c.tagName === 'IMG') { var sr = c.getAttribute('src') || ''; if (!/^https:\/\/(tifzrefqfygavobfjysi\.supabase\.co|guangyuhanyu\.github\.io)\//i.test(sr)) { c.remove(); return; } giu.src = sr; giu.alt = c.getAttribute('alt') || ''; giu.loading = 'lazy'; }
      if (c.tagName === 'FONT') { if (c.getAttribute('color')) giu.color = c.getAttribute('color'); if (c.getAttribute('face')) giu.face = c.getAttribute('face'); if (c.getAttribute('size')) giu.size = c.getAttribute('size'); }
      var st = c.getAttribute('style') || '', ok = st.split(';').filter(function (x) { var k = (x.split(':')[0] || '').trim().toLowerCase(); return CSS.test(k) && !/url\(|expression/i.test(x); }).join(';');
      [].slice.call(c.attributes).forEach(function (a) { c.removeAttribute(a.name); });
      for (var k in giu) c.setAttribute(k, giu[k]); if (ok) c.setAttribute('style', ok);
      di(c);
    }); })(box);
    return box.innerHTML;
  }
  function chay(cfg) {
    if (!cfg) return;
    var h = homNay();
    var st = document.createElement('style'); st.textContent = css + '#mua-board .bd-html a{color:#8E2C22;text-decoration:underline}#mua-board .bd-html ul,#mua-board .bd-html ol{margin:4px 0;padding-left:1.3em}#mua-board .bd-html p,#mua-board .bd-html div{margin:0}'; document.head.appendChild(st);
    if (cfg.nhac) { window.GY_NHAC = cfg.nhac; if (window.gyNhacLai) window.gyNhacLai(); }
    window.gyLocHTML = locHTML;
    var tb = cfg.thong_bao;
    if (tb && tb.bat !== false && tb.html && (!tb.tu || tb.tu <= h) && (!tb.den || tb.den >= h)) { window.GY_TB = { html: locHTML(tb.html), den: tb.den || '' }; if (/Ma Shan Zheng/.test(tb.html)) { var lk = document.createElement('link'); lk.rel = 'stylesheet'; lk.href = 'https://fonts.googleapis.com/css2?family=Ma+Shan+Zheng&display=swap'; document.head.appendChild(lk); } if (window.gyVeThongBao) window.gyVeThongBao(); }
    /* noi.tc: hiện ở trang chủ (câu cũ chưa có noi thì coi như có); đang có lịch nghỉ thì chỉ hiện lịch nghỉ */
    var bn = (cfg.banner || []).filter(function (b) { return dangChay(b, h) && b.chu && (!b.noi || b.noi.tc); }), ng = bn.filter(function (b) { return b.loai === 'nghi'; });
    veBanner(ng.length ? ng : bn);
    var th = (cfg.thiep || []).filter(function (t) { return dangChay(t, h) && t.anh; });
    if (th.length && !/^#tin[=-]/.test(location.hash)) setTimeout(function () { veThiep(th[0]); }, 900);
  }
  try {
    fetch(URL, { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' }, body: '{}' })
      .then(function (r) { return r.ok ? r.json() : null; }).then(function (c) { if (c && c.le) window.GY_LE = c.le; window.GY_LE_SAN = true; window.GY_TC = c || {}; try { dispatchEvent(new CustomEvent('gy-tc', { detail: window.GY_TC })); } catch (er) { } chay(c); }).catch(function () { window.GY_LE_SAN = true; });
  } catch (er) { }
})();
