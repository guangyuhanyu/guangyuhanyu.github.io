/* =========================================================
   Guangyu Hanyu · Chân trang dùng chung (q1–q6, h1–h4)
   · Bấm số Zalo  → hộp có mã QR Zalo + số điện thoại + nút Mở Zalo / Sao chép
   · Bấm email    → hộp có địa chỉ email + nút Soạn email / Sao chép
   Gắn vào phần tử có data-gy-zalo / data-gy-mail.
   ========================================================= */
(function () {
  if (window.__gyChanTrang) return; window.__gyChanTrang = 1;
  var SDT = '0358 840 411', SDT_SO = '0358840411', MAIL = 'guangyuhanyu@gmail.com';
  var ZALO = 'https://zalo.me/' + SDT_SO, QR_ZALO = 'https://zaloapp.com/qr/p/vs0t8h8mbf45'; /* mã QR danh thiếp Zalo của Thầy */
  var css = '' +
    'footer.gyf{position:relative;z-index:2;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;color:#fff!important}' +
    'footer.gyf span{font-size:13.5px;font-weight:500;letter-spacing:.015em;text-shadow:0 1px 2px rgba(0,0,0,.3);-webkit-font-smoothing:antialiased}' +
    '@media print{footer.gyf{color:#333!important}footer.gyf span{text-shadow:none}}' +
    '[data-gy-zalo],[data-gy-mail]{all:unset;cursor:pointer;color:inherit;font:inherit;text-decoration:underline;text-decoration-style:dotted;text-underline-offset:3px;border-radius:4px}' +
    '[data-gy-zalo]:hover,[data-gy-mail]:hover{text-decoration-style:solid}' +
    '[data-gy-zalo][data-ic],[data-gy-mail][data-ic]{display:inline-flex!important;align-items:center;gap:6px;text-decoration:none!important;vertical-align:middle}' +
    '[data-ic]>span{text-decoration:underline;text-decoration-style:dotted;text-underline-offset:3px}' +
    '[data-ic]:hover>span{text-decoration-style:solid}' +
    '.gy-ic{width:1.6em;height:1.6em;flex:none;display:block;background:none;box-shadow:none}' +
    '[data-gy-zalo]:focus-visible,[data-gy-mail]:focus-visible{outline:2px solid currentColor;outline-offset:2px}' +
    '#gyCT{position:fixed;inset:0;z-index:2147480700;background:rgba(20,32,38,.45);display:flex;align-items:center;justify-content:center;padding:16px;animation:gyCTi .15s ease}' +
    '@keyframes gyCTi{from{opacity:0}to{opacity:1}}' +
    '#gyCT .h{position:relative;width:min(340px,100%);background:#FBF8F2;border-radius:20px;padding:24px 22px 20px;text-align:center;box-shadow:0 16px 44px rgba(0,0,0,.28);font:15px/1.5 "Be Vietnam Pro",system-ui,-apple-system,sans-serif;color:#24383f}' +
    '#gyCT .h::before{content:"";position:absolute;inset:7px;border-radius:15px;border:1px solid rgba(200,163,58,.5);pointer-events:none}' +
    '#gyCT .x{position:absolute;top:10px;right:12px;width:32px;height:32px;border:0;border-radius:50%;background:transparent;color:#6b7b80;font-size:20px;cursor:pointer;z-index:1}' +
    '#gyCT .x:hover{background:#eee8da}' +
    '#gyCT h3{margin:0 0 2px;font:700 19px "Lora",Georgia,serif;color:#425961}' +
    '#gyCT .p{margin:0 0 14px;color:#6b7b80;font-size:13.5px}' +
    '#gyCT .qr{width:210px;height:210px;margin:0 auto 12px;padding:10px;background:#fff;border-radius:14px;border:1.5px solid #e2d3ae;position:relative;box-sizing:border-box}' +
    '#gyCT .qr img,#gyCT .qr svg{width:100%;height:100%;display:block;image-rendering:pixelated}' +
    '#gyCT .qr .z{position:absolute;left:50%;top:50%;width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:10px;background:#0068ff;color:#fff;font:800 13px/40px "Be Vietnam Pro",sans-serif;box-shadow:0 0 0 4px #fff}' +
    '#gyCT .v{font:700 22px/1.3 "Be Vietnam Pro",sans-serif;color:#5E1F0B;letter-spacing:.02em;margin:2px 0 14px;word-break:break-all;-webkit-user-select:all;user-select:all}' +
    '#gyCT .v.m{font-size:17px}' +
    '#gyCT .n{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}' +
    '#gyCT .n a,#gyCT .n button{flex:1 1 120px;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:42px;padding:0 14px;border-radius:999px;border:1.5px solid #425961;background:#fff;color:#425961;font:600 14px "Be Vietnam Pro",sans-serif;text-decoration:none;cursor:pointer}' +
    '#gyCT .n .c{background:#0068ff;border-color:#0068ff;color:#fff}' +
    '#gyCT .n .d{background:#425961;color:#fff}' +
    '#gyCT .ok{min-height:20px;margin-top:8px;font-size:13px;color:#2f6e2b}';
  var st = null;
  function datCSS() {
    if (document.getElementById('gy-chan-trang-css')) return;
    st = document.createElement('style'); st.id = 'gy-chan-trang-css'; st.textContent = css;
    (document.head || document.documentElement).appendChild(st);
  }
  datCSS();
  /* (31/12) dòng báo tin ưu đãi / lịch nghỉ: chỉ ở trang mục lục q1–q6, h1–h4 */
  (function () { try { var s = location.pathname.split('/').filter(Boolean); if (!/^(q[1-6]|h[1-4])$/i.test(s[0] || '') || (s[1] && !/^index\.html$/i.test(s[1])) || s.length > 2 || window.top !== window || document.getElementById('gy-bao-js')) return; var j = document.createElement('script'); j.id = 'gy-bao-js'; j.src = 'https://guangyuhanyu.github.io/tai-nguyen/js/gy-bao.js?v=2'; j.defer = true; document.head.appendChild(j); } catch (e) { } })();
  /* (31/12) chiếu toàn màn hình: ẩn chân trang để không đè lên bài */
  function dangFS() {
    if (document.fullscreenElement || document.webkitFullscreenElement) return true;
    /* phóng to bằng nút xanh của máy Mac / F11: trình duyệt không báo fullscreen → đo theo chiều cao màn hình */
    try { return matchMedia('(hover:hover) and (pointer:fine)').matches && innerWidth >= 900 && innerWidth >= screen.width - 4 && innerHeight >= screen.height - 90; } catch (e) { return false; }
  }
  function mayThay() { try { return localStorage.getItem('gy-teacher') === '1'; } catch (e) { return false; } }
  function tungKhung(fn) { fn(document, false); [].forEach.call(document.querySelectorAll('iframe'), function (fr) { try { if (fr.contentDocument && fr.contentDocument.body) fn(fr.contentDocument, true); } catch (e) { } }); }
  /* chân trang chỉ được nằm SAU hết nội dung; nếu bố cục trang làm nó chen vào giữa bài thì ẩn đi */
  /* trang có lề quanh thân (ôn tập, thi thử, tra cứu…): kéo chân trang sát mép và sát đáy (1/1/2027) */
  function sat(f, d) {
    if (f.parentNode !== d.body) return; var b = (d.defaultView || window).getComputedStyle(d.body); if (b.display !== 'block') return;
    f.style.marginTop = ''; f.style.width = 'auto'; f.style.marginLeft = '-' + b.paddingLeft; f.style.marginRight = '-' + b.paddingRight; f.style.marginBottom = '-' + b.paddingBottom;
  }
  /* trang ngắn hơn màn hình: đẩy chân trang xuống đáy (trừ trang dựng bằng khung nổi kín màn hình) */
  function ngan(f, d, r) {
    var R = d.documentElement, w = d.defaultView || window; if (f.parentNode !== d.body || R.scrollHeight > R.clientHeight + 2 || r.top < 200) return false;
    return ![].some.call(d.body.children, function (e) {
      if (e === f) return false; var p = w.getComputedStyle(e), q = e.getBoundingClientRect(); if (!q.width || !q.height || p.visibility === 'hidden') return false;
      if (/fixed|absolute/.test(p.position)) return p.pointerEvents !== 'none' && +p.zIndex !== -1 && q.width * q.height > R.clientWidth * R.clientHeight * .4;
      return !!(f.compareDocumentPosition(e) & 4);
    });
  }
  function soatChanTrang() {
    var fs = dangFS(), thay = mayThay();
    tungKhung(function (d, khung) {
      var R = d.documentElement; R.classList.toggle('gy-fs', fs);
      [].forEach.call(d.querySelectorAll('footer.gyf-bai,footer.gyf-phu'), function (f) {
        if (fs || (khung && thay)) { f.style.setProperty('display', 'none', 'important'); return; }
        f.style.removeProperty('display'); if (!f.getClientRects().length) return; sat(f, d);
        var r = f.getBoundingClientRect(), cuon = Math.max(R.scrollHeight - R.scrollTop, d.body.scrollHeight - d.body.scrollTop - (d.body.scrollTop ? 0 : R.scrollTop));
        if (cuon - r.bottom > 2 && ngan(f, d, r)) { f.style.marginTop = (parseFloat((d.defaultView || window).getComputedStyle(f).marginTop) || 0) + cuon - r.bottom + 'px'; return; }
        if (cuon - r.bottom > 60) f.style.setProperty('display', 'none', 'important');
      });
    });
  }
  function fsDoi() { soatChanTrang(); setTimeout(soatChanTrang, 250); setTimeout(soatChanTrang, 900); }
  addEventListener('resize', fsDoi); addEventListener('load', fsDoi); setInterval(function () { if (!document.hidden) soatChanTrang(); }, 1500);
  document.addEventListener('fullscreenchange', fsDoi); document.addEventListener('webkitfullscreenchange', fsDoi);


  /* biểu tượng thay cho chữ "Zalo" / email */
  var IC_ZALO = '<svg class="gy-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4.2h14a2.8 2.8 0 0 1 2.8 2.8v8.4a2.8 2.8 0 0 1-2.8 2.8h-7.2l-4.6 3.4v-3.4H5a2.8 2.8 0 0 1-2.8-2.8V7A2.8 2.8 0 0 1 5 4.2z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><text x="12" y="13.6" text-anchor="middle" font-family="Be Vietnam Pro,Arial,sans-serif" font-size="6.4" font-weight="800" fill="currentColor">Zalo</text></svg>';
  var IC_MAIL = '<svg class="gy-ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2.4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3.8 7 12 13l8.2-6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/></svg>';
  window.GY_IC = { zalo: IC_ZALO, mail: IC_MAIL };
  function gan() {
    [].forEach.call(document.querySelectorAll('[data-gy-zalo]:not([data-ic])'), function (b) { b.setAttribute('data-ic', '1'); b.setAttribute('aria-label', 'Zalo ' + SDT); b.innerHTML = IC_ZALO + '<span>' + SDT + '</span>'; });
    [].forEach.call(document.querySelectorAll('[data-gy-mail]:not([data-ic])'), function (b) { b.setAttribute('data-ic', '1'); b.setAttribute('aria-label', 'Email ' + MAIL); b.innerHTML = IC_MAIL + '<span>' + MAIL + '</span>'; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', gan); else gan();


  /* ---------- chân trang cho trang bài (q1–q6, h1–h4): tự gắn nếu trang chưa có ---------- */
  var MAU_BO = {
    q1: { toi: '28,66,86' }, q2: { toi: '10,64,79' }, q3: { toi: '111,37,55' }, q4: { toi: '35,79,69' }, q5: { toi: '67,54,104' }, q6: { toi: '94,60,12' },
    h1: { soft: '#FCE6DD', line: '#F3C3B4', d: '#C4533E' }, h2: { soft: '#E2EEEA', line: '#B9D3CB', d: '#2F6B60' },
    h3: { soft: '#EDF1F7', line: '#A3BBDB', d: '#2C3E60' }, h4: { soft: '#FCEEF2', line: '#EDC3CF', d: '#8E4E63' }
  };
  function taoChanTrang(bo, d) {
    var m = MAU_BO[bo], logo = m.toi ? 'logo-ngang-trang.png' : 'logo-ngang-k2-sang.png';
    var f = d.createElement('footer'); f.className = 'gyf-bai' + (m.toi ? ' toi' : ' sang');
    f.style.setProperty('--gyb-rgb', m.toi || '0,0,0'); if (!m.toi) { f.style.setProperty('--gyb-soft', m.soft); f.style.setProperty('--gyb-line', m.line); f.style.setProperty('--gyb-d', m.d); }
    f.innerHTML = '<div class="gyf-in"><a href="https://guangyuhanyu.github.io/' + bo + '/" title="Về danh sách bài"><img src="https://guangyuhanyu.github.io/tai-nguyen/anh/' + logo + '" alt="Guangyu Hanyu" width="131" height="44"></a>' +
      '<span><button type="button" data-gy-mail>guangyuhanyu@gmail.com</button> · <button type="button" data-gy-zalo>Zalo 0358 840 411</button> · © Guangyu Hanyu</span></div>';
    return f;
  }
  function anCu(d) {   /* ẩn dòng "Liên hệ Zalo … (Thầy Vy)" kiểu cũ khi đã có chân trang mới */
    [].forEach.call(d.querySelectorAll('footer:not(.gyf):not(.gyf-bai)'), function (f) { if (/Zalo\s*0358/.test(f.textContent) && f.textContent.length < 80) f.style.display = 'none'; });
    [].forEach.call(d.querySelectorAll('div,p'), function (e) { var t = (e.textContent || '').trim(); if (t.length < 60 && /^Guangyu Hanyu\s*·\s*0358/.test(t)) e.style.display = 'none'; });
    [].forEach.call(d.querySelectorAll('p,div,span'), function (e) { if (e.children.length < 2 && /^Liên hệ Zalo\s*[\d\s]+\(Thầy Vy\)$/.test((e.textContent || '').trim())) e.style.display = 'none'; });
  }
  function ganKhung() {   /* khung "Học từ vựng" / "Ôn từ vựng" mở trong trang bài: dùng chân trang giống bên ngoài */
    var seg = location.pathname.split('/').filter(Boolean), bo = (seg[0] || '').toLowerCase();
    if (!MAU_BO[bo]) return;
    [].forEach.call(document.querySelectorAll('.gy-ov iframe, .fov iframe, .bai-xem iframe'), function (fr) {
      if (!fr.__gyL) { fr.__gyL = 1; fr.addEventListener('load', function () { setTimeout(ganKhung, 30); }); }
      var d; try { d = fr.contentDocument; } catch (e) { return; }
      if (!d || !d.body || d.readyState === 'loading' || d.querySelector('footer.gyf-bai')) return;
      if (!d.querySelector('h1,h2,.lesson,main') || d.body.scrollHeight < 300) return;
      var st = d.createElement('style'); st.textContent = css; (d.head || d.documentElement).appendChild(st);
      var ft = taoChanTrang(bo, d); ft.querySelector('a').target = '_top'; d.body.appendChild(ft); anCu(d); soatChanTrang();
      [].forEach.call(d.querySelectorAll('[data-gy-zalo]:not([data-ic])'), function (b) { b.setAttribute('data-ic', '1'); b.innerHTML = IC_ZALO + '<span>' + SDT + '</span>'; });
      [].forEach.call(d.querySelectorAll('[data-gy-mail]:not([data-ic])'), function (b) { b.setAttribute('data-ic', '1'); b.innerHTML = IC_MAIL + '<span>' + MAIL + '</span>'; });
      d.addEventListener('click', function (e) {
        var z = e.target.closest && e.target.closest('[data-gy-zalo]'), m = e.target.closest && e.target.closest('[data-gy-mail]');
        if (z) { e.preventDefault(); moZalo(); } else if (m) { e.preventDefault(); moMail(); }
      });
    });
  }
  function ganChanTrangBai() {
    var seg = location.pathname.split('/').filter(Boolean), bo = (seg[0] || '').toLowerCase(), trang = seg[seg.length - 1] || '';
    if (!MAU_BO[bo] || !/\.html$/i.test(trang) || /^index\.html$/i.test(trang) || seg.length < 2) return;
    if (!document.body || document.getElementById('gy-data') || document.getElementById('gy-payload')) return;   /* màn hình nhập mã */
    if (document.querySelector('footer.gyf, footer.gyf-bai')) return;
    if (/\bemb\b/.test(document.documentElement.className)) return;                                           /* trang nhúng trong khung */
    document.body.appendChild(taoChanTrang(bo, document)); gan(); anCu(document); fsDoi();
  }
  /* ---------- chân trang Ôn luyện / Nhập môn: giống trang chủ, màu theo từng phần ---------- */
  var MAU_PHU = { onluyen: '#435962', nhapmon: '#6B4A26', 'nhapmon/ly-thuyet-chu-han.html': '#6B130E' };
  function ganChanTrangPhu() {
    var seg = location.pathname.split('/').filter(Boolean), bo = (seg[0] || '').toLowerCase();
    if (!/^(onluyen|nhapmon)$/.test(bo) || window.top !== window || !document.body) return;
    if (document.querySelector('footer.gyf, footer.gyf-bai, footer.gyf-phu')) return;
    var mau = MAU_PHU[bo + '/' + (seg[1] || '').toLowerCase()] || MAU_PHU[bo];
    var f = document.createElement('footer'); f.className = 'gyf-phu'; f.style.background = mau;
    f.innerHTML = '<div class="gyf-in"><a href="https://guangyuhanyu.github.io/" title="Về trang chủ"><img src="https://guangyuhanyu.github.io/tai-nguyen/anh/logo-ngang-trang.png" alt="Guangyu Hanyu" width="131" height="44"></a>' +
      '<span><button type="button" data-gy-mail>guangyuhanyu@gmail.com</button> · <button type="button" data-gy-zalo>Zalo 0358 840 411</button> · © Guangyu Hanyu</span></div>';
    document.body.appendChild(f); gan();
  }
  css += 'footer.gyf-phu{position:relative;z-index:2;clear:both;flex:0 0 100%;width:100%;box-sizing:border-box;margin:40px 0 0;color:rgba(255,255,255,.9);font:500 13.5px/1.5 "Be Vietnam Pro",system-ui,sans-serif}' +
    'footer.gyf-phu .gyf-in{max-width:1160px;margin:0 auto;padding:20px max(16px,env(safe-area-inset-left,0px));display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}' +
    'footer.gyf-phu img{height:44px;width:auto;display:block}footer.gyf-phu button{color:inherit}' +
    'html.present footer.gyf-phu,body.present footer.gyf-phu{display:none}body:has(footer.gyf-phu) .hub-foot{display:none}' +
    '@media(max-width:560px){footer.gyf-phu .gyf-in{justify-content:center;text-align:center}footer.gyf-phu span{font-size:12.5px}}@media print{footer.gyf-phu{display:none}}';
  css += 'footer.gyf-bai{position:relative;z-index:2;clear:both;flex:0 0 100%;width:100%;box-sizing:border-box;margin:36px 0 0;border-radius:0;font:500 14px/1.5 "Be Vietnam Pro",system-ui,sans-serif}' +
    'footer.gyf-bai .gyf-in{max-width:1180px;margin:0 auto;padding:30px 24px 18px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}' +
    'footer.gyf-bai img{height:44px;width:auto;display:block}' +
    'footer.gyf-bai.toi{color:#fff;background:linear-gradient(180deg,rgba(var(--gyb-rgb),0) 0%,rgba(var(--gyb-rgb),.82) 34%,rgba(var(--gyb-rgb),.94) 100%)}' +
    'footer.gyf-bai.toi span{text-shadow:0 1px 2px rgba(0,0,0,.3)}' +
    'footer.gyf-bai.sang{color:var(--gyb-d);border-top:1px solid var(--gyb-line);background:linear-gradient(180deg,rgba(255,255,255,0) 0%,var(--gyb-soft) 42%,var(--gyb-soft) 100%)}' +
    'html.gy-fs{min-height:100%}' + /* nền phủ kín khi chiếu, không bị lặp vệt */
    'body.present footer.gyf-bai,html.gy-trinh-chieu footer.gyf-bai,html.gy-fs footer.gyf-bai,html.gy-fs footer.gyf-phu,:root:has(:fullscreen) footer.gyf-bai{display:none!important}' +
    '@media(max-width:560px){footer.gyf-bai .gyf-in{justify-content:center;text-align:center;padding:24px 14px 16px}footer.gyf-bai span{font-size:12.5px}}' +
    '@media print{footer.gyf-bai{display:none}}';
  /* ---------- lời chào theo buổi + "buổi trước bạn đang xem" (trang chủ q1–q6, h1–h4) ---------- */
  var KHOA_XEM = 'gy-xem';
  function docXem() { try { return JSON.parse(localStorage.getItem(KHOA_XEM) || '{}') || {}; } catch (e) { return {}; } }
  function tenBai(trang) {
    var t = (document.title || '').replace(/\s*[–—-]\s*Tiếng Trung cùng Guangyu Laoshi\s*$/, '').replace(/\s*·\s*Guangyu Hanyu\s*$/, '').trim();
    var m = trang.match(/Bai[-_]?(\d+)/i);
    t = t.replace(/^第\s*(\d+)\s*课\s*[：:·]?\s*/, 'Bài $1 · ').replace(/\s*·\s*$/, '');
    if (m && !/Bài\s*\d+/.test(t)) t = 'Bài ' + m[1] + (t ? ' · ' + t : '');
    return t || trang.replace(/\.html$/i, '');
  }
  function ghiBai() {   /* trang bài đã mở khoá: nhớ lại bài đang xem của bộ sách này */
    var seg = location.pathname.split('/').filter(Boolean), bo = (seg[0] || '').toLowerCase(), trang = seg[seg.length - 1] || '';
    if (!MAU_BO[bo] || !/\.html$/i.test(trang) || /^index\.html$/i.test(trang) || seg.length < 2) return;
    if (!document.body || document.getElementById('gy-data') || document.getElementById('gy-payload')) return;
    if (/\bemb\b/.test(document.documentElement.className) || window.top !== window) return;
    var u = location.pathname + location.search.replace(/[?&]gv=[01]/, '').replace(/^&/, '?');
    var x = docXem(), cu = x[bo];
    if (cu && cu.u === u && Date.now() - cu.ts < 6e4) return;
    x[bo] = { u: u, t: tenBai(trang), ts: Date.now() };
    try { localStorage.setItem(KHOA_XEM, JSON.stringify(x)); } catch (e) { }
  }
  var BUOI = [
    [5, 11, '早上好', 'zǎoshang hǎo', 'Chào buổi sáng'],
    [11, 13, '中午好', 'zhōngwǔ hǎo', 'Chào buổi trưa'],
    [13, 18, '下午好', 'xiàwǔ hǎo', 'Chào buổi chiều'],
    [18, 23, '晚上好', 'wǎnshang hǎo', 'Chào buổi tối'],
    [23, 29, '夜深了', 'yè shēn le', 'Khuya rồi, nhớ nghỉ ngơi sớm nhé']
  ];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function luc(ts) {
    var d = Math.floor((Date.now() - ts) / 864e5), n = new Date(ts);
    var g = ('0' + n.getHours()).slice(-2) + ':' + ('0' + n.getMinutes()).slice(-2);
    var homNay = new Date(); homNay.setHours(0, 0, 0, 0);
    if (ts >= homNay.getTime()) return 'hôm nay lúc ' + g;
    if (ts >= homNay.getTime() - 864e5) return 'hôm qua lúc ' + g;
    return n.getDate() + '/' + (n.getMonth() + 1) + ' lúc ' + g;
  }
  css += '#gyChao{box-sizing:border-box;margin:0 0 12px;padding:12px 16px;border-radius:14px;background:rgba(255,255,255,.72);border:1px solid rgba(0,0,0,.08);color:#2b3a40;font:500 14px/1.5 "Be Vietnam Pro",system-ui,sans-serif;text-align:left}' +
    '#gyChao .c1{font:600 20px/1.35 "Noto Serif SC","Lora",serif;color:var(--gyc-d,#5E1F0B)}' +
    '#gyChao .c2{font-size:13px;color:#5d6f73;margin-top:1px}#gyChao .c2 i{font-style:normal;color:var(--gyc-d,#49717E);opacity:.85}' +
    '#gyChao .c3{margin-top:8px;padding-top:8px;border-top:1px dashed rgba(0,0,0,.14);display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px}' +
    '#gyChao .c3 a{color:var(--gyc-d,#5E1F0B);font-weight:700;text-decoration:underline;text-underline-offset:3px}' +
    '#gyChao .c3 .tiep{text-decoration:none;font-weight:600;font-size:13px;padding:4px 12px;border-radius:999px;background:var(--gyc-d,#5E1F0B);color:#fff}' +
    '#gyChao .c3 small{color:#7a888b;font-size:12px}' +
    '#gyChao.trong{flex:1 0 100%;width:100%;background:none;border:0;border-bottom:1px dashed rgba(0,0,0,.14);border-radius:0;padding:0 0 10px;margin:0 0 12px}' +
    '@media(max-width:560px){#gyChao{padding:10px 12px}#gyChao.trong{padding:0 0 10px}#gyChao .c1{font-size:18px}}' +
    '@media print{#gyChao{display:none}}' +
    '.gyXemO a{color:inherit;font-weight:700;text-decoration:underline;text-underline-offset:3px}.gyXemO .gyXemT{display:inline-block;text-decoration:none;font-weight:600;font-size:.9em;padding:2px 10px;border-radius:999px;background:var(--gyc-d,#5E1F0B);color:#fff;margin-left:4px}.gyXemO small{opacity:.7;font-size:.85em}';
  var MAU_CHU = { q1: '#1C4256', q2: '#0A404F', q3: '#6F2537', q4: '#234F45', q5: '#433668', q6: '#5E3C0C', h1: '#C4533E', h2: '#2F6B60', h3: '#2C3E60', h4: '#8E4E63' };
  function chuaDien() { var o = document.querySelector('.gyXemO'); return !!(o && o.__h === undefined); }
  function chaoHV() {
    var seg = location.pathname.split('/').filter(Boolean), bo = (seg[0] || '').toLowerCase();
    if (!MAU_BO[bo] || (seg.length > 1 && !/^index\.html$/i.test(seg[seg.length - 1]))) return;
    var trong = document.getElementById('mbox') || document.getElementById('acc') || document.getElementById('mbar'),
      ngoai = document.getElementById('member');
    if (!trong && !ngoai) return;
    var el = document.getElementById('gyChao');
    document.documentElement.style.setProperty('--gyc-d', MAU_CHU[bo]);
    if (!el) { el = document.createElement('div'); el.id = 'gyChao'; el.setAttribute('aria-live', 'polite'); el.style.setProperty('--gyc-d', MAU_CHU[bo]); }
    if (trong) {
      el.className = 'trong';
      if (trong.id === 'mbar') trong.style.flexWrap = 'wrap';
      if (trong.firstChild !== el) trong.insertBefore(el, trong.firstChild);
      if (!trong.__gyQS && window.MutationObserver) { trong.__gyQS = 1; new MutationObserver(function () { if (el.parentNode !== trong) trong.insertBefore(el, trong.firstChild); if (chuaDien()) chaoHV(); }).observe(trong, { childList: true, subtree: true }); }
    } else if (el.nextElementSibling !== ngoai) ngoai.parentNode.insertBefore(el, ngoai);
    if (ngoai && !ngoai.__gyQS && window.MutationObserver) { ngoai.__gyQS = 1; new MutationObserver(function () { if (chuaDien()) chaoHV(); }).observe(ngoai, { childList: true, subtree: true }); }
    var ten = ''; try { var s = window.GY && GY.session && GY.session(); if (s && s.name) ten = String(s.name).trim(); } catch (e) { }
    var h = new Date().getHours(), b = BUOI[4];
    for (var i = 0; i < BUOI.length; i++) if ((h >= BUOI[i][0] && h < BUOI[i][1]) || (i === 4 && h < 5)) { b = BUOI[i]; break; }
    var zh = b[2] + (ten ? '，' + esc(ten) : '') + '！';
    var vi = b[4] + (ten && i !== 4 ? ', ' + esc(ten) : '') + (i === 4 ? '' : '!');
    if (i === 4) { zh = b[2] + (ten ? '，' + esc(ten) : '') + '，早点儿休息吧！'; }
    var html = '<div class="c1">' + zh + '</div><div class="c2"><i>' + b[3] + (i === 4 ? ', zǎo diǎnr xiūxi ba' : '') + '</i> · ' + vi + '</div>';
    var x = docXem()[bo], o = [].filter.call(document.querySelectorAll('.gyXemO'), function (k) { return k.getClientRects().length; })[0];
    if (o) {   /* đã nhập mã: dòng dưới lời chào chỉ hiện bài đang xem dở */
      var oh = x && x.u ? 'Buổi trước bạn đang xem: <a href="' + esc(x.u) + '">' + esc(x.t) + '</a> <a class="gyXemT" href="' + esc(x.u) + '">Xem tiếp →</a> <small>(' + luc(x.ts) + ')</small>' : 'Chọn một bài bên dưới để bắt đầu học nhé.';
      if (o.__h !== oh) { o.innerHTML = oh; o.__h = oh; }
      x = null;
    }
    if (x && x.u) html += '<div class="c3"><span>📖 Buổi trước bạn đang xem:</span><a href="' + esc(x.u) + '">' + esc(x.t) + '</a><a class="tiep" href="' + esc(x.u) + '">Xem tiếp →</a><small>' + luc(x.ts) + '</small></div>';
    if (el.__h !== html) { el.innerHTML = html; el.__h = html; }
  }
  /* ---------- mục lục bên trái cho học viên (Q1–Q6) — máy giáo viên đã có sẵn trong gy-tools ---------- */
  var SNAV = null, SNAVS = [], snRaf = 0, snHold = 0;
  css += '#gySNav{position:fixed;left:0;top:50%;transform:translateY(-50%);z-index:8990;display:flex;flex-direction:column;gap:2px;padding:8px 6px 8px 5px;background:rgba(251,246,236,.55);border:1px solid rgba(42,93,118,.18);border-left:0;border-radius:0 12px 12px 0;font:600 14px/1.2 "Be Vietnam Pro",system-ui,sans-serif;-webkit-user-select:none;user-select:none;transition:background .15s,box-shadow .15s}' +
    '#gySNav a{display:flex;align-items:center;gap:9px;padding:4px 2px;color:#2a5d76;text-decoration:none;cursor:pointer;white-space:nowrap}' +
    '#gySNav i{flex:none;width:9px;height:9px;border-radius:50%;border:1.5px solid #2a5d76;opacity:.75;transition:all .15s}' +
    '#gySNav b{display:none;font-weight:600}#gySNav a.on i{background:#c0392b;border-color:#c0392b;opacity:1;transform:scale(1.25)}#gySNav a.on b{color:#c0392b;font-weight:700}' +
    '#gySNav a.ex i{border-radius:2px;border-style:dashed}' +
    '#gySNav.mo,#gySNav:hover{background:rgba(251,246,236,.97);box-shadow:3px 4px 18px rgba(60,40,20,.2);padding-right:14px}#gySNav.mo b,#gySNav:hover b{display:inline}' +
    '@media(hover:none){#gySNav:hover{background:rgba(251,246,236,.55);box-shadow:none;padding-right:6px}#gySNav:hover b{display:none}#gySNav.mo{background:rgba(251,246,236,.97);box-shadow:3px 4px 18px rgba(60,40,20,.2);padding-right:14px}#gySNav.mo b{display:inline}#gySNav a{padding:6px 3px}}' +
    'html.gyCoNut #gySNav{top:calc(50% + 50px);transform:none;max-height:calc(50% - 60px);overflow-y:auto}body.present #gySNav{display:none}@media print{#gySNav{display:none!important}}';
  function snTen(t) {
    if (/综合/.test(t)) return 'Tổng hợp'; if (/生词/.test(t)) return 'Từ vựng'; if (/课文/.test(t)) return 'Bài khóa';
    if (/语法|注释/.test(t)) return 'Ngữ pháp'; if (/会话/.test(t)) return 'Hội thoại'; if (/练习/.test(t)) return 'Luyện tập';
    if (/自我介绍/.test(t)) return 'Tự giới thiệu'; return '';
  }
  function snChu(h) { var c = h.cloneNode(true); [].slice.call(c.querySelectorAll('rt,rp')).forEach(function (r) { r.parentNode.removeChild(r); }); return (c.textContent || '').replace(/\s+/g, ' ').trim(); }
  function snSpy() {
    if (!SNAV || snRaf) return;
    snRaf = requestAnimationFrame(function () {
      snRaf = 0; if (Date.now() < snHold) return;
      var line = innerHeight * 0.3, c = 0;
      for (var i = 0; i < SNAVS.length; i++) if (SNAVS[i].el.getBoundingClientRect().top <= line) c = i;
      SNAVS.forEach(function (it, k) { it.a.classList.toggle('on', k === c); });
    });
  }
  function mucLucHV() {
    if (SNAV || document.getElementById('gyNav')) { if (SNAV && document.getElementById('gyNav')) { SNAV.remove(); SNAV = null; } return; }
    var seg = location.pathname.split('/').filter(Boolean), bo = (seg[0] || '').toLowerCase(), trang = seg[seg.length - 1] || '';
    if (!/^q[1-6]$/.test(bo) || seg.length < 2 || !/\.html$/i.test(trang) || /^index\.html$/i.test(trang)) return;
    if (!document.body || document.getElementById('gy-data') || document.getElementById('gy-payload') || document.getElementById('deck')) return;
    if (/\bemb\b/.test(document.documentElement.className) || window.top !== window) return;
    try { if (localStorage.getItem('gy-teacher') === '1') return; } catch (e) { }
    var root = null, ba = 0;
    [].slice.call(document.querySelectorAll('.gy-root,.lesson,.wrap,.app,#app,.page,main,.bai,.gy-khung,.box')).forEach(function (e) { var ar = e.offsetWidth * e.offsetHeight; if (ar > ba * 1.05) { ba = ar; root = e; } });
    if (!root || /absolute|fixed/.test(getComputedStyle(root).position)) return;
    var items = [], known = 0;
    [].slice.call(root.querySelectorAll('h2')).forEach(function (h) {
      if (h.offsetParent === null || h.closest('#gyHelp,.gyNote')) return;
      var t = snChu(h), v = snTen(t); if (!t) return; if (v || /^\d+[.、．]/.test(t)) known++;
      items.push({ el: h, lb: v || (t.length > 14 ? t.slice(0, 14) + '…' : t) });
    });
    if (items.length < 2 || !known) return;
    var ex = [].slice.call(document.querySelectorAll('a[href]')).filter(function (a) { return /Làm bài tập bài này/.test(a.textContent); })[0];
    SNAV = document.createElement('nav'); SNAV.id = 'gySNav'; SNAV.setAttribute('aria-label', 'Mục lục bài');
    var dongMo = 0;
    function mo(v) { SNAV.classList.toggle('mo', v); clearTimeout(dongMo); if (v) dongMo = setTimeout(function () { SNAV.classList.remove('mo'); }, 4000); }
    var cham = matchMedia('(hover:none)').matches;
    items.forEach(function (it, i) {
      var a = document.createElement('a'); a.href = '#'; a.innerHTML = '<i></i><b></b>'; a.querySelector('b').textContent = it.lb; a.title = it.lb;
      a.addEventListener('click', function (e) {
        e.preventDefault();
        if (cham && !SNAV.classList.contains('mo')) { mo(true); return; }   /* điện thoại: chạm lần đầu để mở tên mục */
        var y = Math.max(0, it.el.getBoundingClientRect().top + (window.scrollY || 0) - 14);
        try { window.scrollTo({ top: y, behavior: 'smooth' }); } catch (x) { window.scrollTo(0, y); }
        SNAVS.forEach(function (o, k) { o.a.classList.toggle('on', k === i); }); snHold = Date.now() + 900;
        if (cham) setTimeout(function () { mo(false); }, 600);
      });
      it.a = a; SNAV.appendChild(a);
    });
    if (ex) { var a = document.createElement('a'); a.className = 'ex'; a.href = ex.href; a.innerHTML = '<i></i><b>📝 Làm bài tập</b>'; a.title = 'Làm bài tập';
      a.addEventListener('click', function (e) { if (cham && !SNAV.classList.contains('mo')) { e.preventDefault(); mo(true); } }); SNAV.appendChild(a); }
    document.addEventListener('click', function (e) { if (SNAV && !SNAV.contains(e.target)) mo(false); }, true);
    SNAVS = items; document.body.appendChild(SNAV);
    var xepNut = function () { document.documentElement.classList.toggle('gyCoNut', !!document.getElementById('gyNutHv')); }; xepNut(); setTimeout(xepNut, 1500); setTimeout(xepNut, 5000);
    addEventListener('scroll', snSpy, { passive: true }); snSpy();
  }
  /* Quyển 5: nền sơn thuỷ tím */
  /* thẻ từ HSK 1–2: nút "Hán tự + Pinyin" và mặt sau luôn hiện pinyin, dù nút Pinyin chung của bài đang tắt */
  if (/^\/h[12]\//i.test(location.pathname)) css += 'body.nopy .fc .bpy{visibility:visible!important;pointer-events:none}';
  if (/^\/q5\//i.test(location.pathname)) css += 'body::before{background:#ece6f2 url(/q5/nen-q5.jpg) center top/cover no-repeat!important}header.gyb{background:#fbf9fe!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}button.card,a.card,.scr{background-color:#fffdfb!important}html body a.card.locked{background-color:#f8f5fc!important}.tool,header.banner,.lesson,button.gy-tab:not(.on){background-color:#fbf9fe!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}div.banner,#paper,div.note,div.qz,div.passage{background-color:#fff!important}';
  if (st) st.textContent = css;
  function canh() { try { datCSS(); batBam(); gan(); ganChanTrangBai(); ganChanTrangPhu(); } catch (x) { } try { ghiBai(); chaoHV(); } catch (x) { } try { mucLucHV(); } catch (x) { } try { ganKhung(); if (document.querySelector('footer.gyf-bai')) anCu(document); } catch (x) { } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', canh); else canh();
  /* trang bài khoá được viết lại cả trang sau khi giải mã → kiểm tra lại vài lần */
  var lan = 0, hen = setInterval(function () { canh(); if (++lan > 60) clearInterval(hen); }, 1500);
  window.__gyChanTrangInit = canh;
  try { new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) if (ms[i].addedNodes.length) { try { ganKhung(); } catch (x) { } break; } }).observe(document.documentElement, { childList: true, subtree: true }); } catch (x) { }
  window.addEventListener('pageshow', canh); document.addEventListener('visibilitychange', function () { if (!document.hidden) canh(); });

  var qrLib = null;
  function napQR() {
    if (window.qrcode) return Promise.resolve();
    if (qrLib) return qrLib;
    qrLib = new Promise(function (ok, no) {
      var s = document.createElement('script'); s.src = 'https://guangyuhanyu.github.io/vendor/qrcode.js';
      s.onload = ok; s.onerror = no; document.head.appendChild(s);
    });
    return qrLib;
  }
  function dong() { var o = document.getElementById('gyCT'); if (o) o.remove(); document.removeEventListener('keydown', phim); }
  function phim(e) { if (e.key === 'Escape') dong(); }
  function chep(t, o) {
    var xong = function () { var k = o.querySelector('.ok'); if (k) k.textContent = 'Đã sao chép ✓'; };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(xong, function () { cu(t); xong(); });
    else { cu(t); xong(); }
  }
  function cu(t) { var a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); } catch (e) { } a.remove(); }
  function hop(html) {
    dong();
    var o = document.createElement('div'); o.id = 'gyCT'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true');
    o.innerHTML = '<div class="h"><button type="button" class="x" aria-label="Đóng">✕</button>' + html + '<div class="ok" aria-live="polite"></div></div>';
    o.addEventListener('click', function (e) { if (e.target === o || e.target.closest('.x')) dong(); });
    document.body.appendChild(o); document.addEventListener('keydown', phim);
    var b = o.querySelector('.x'); if (b) b.focus();
    return o;
  }
  function moZalo() {
    var o = hop('<h3>Zalo của Thầy</h3><p class="p">Quét mã bằng Zalo để kết bạn với Thầy</p>' +
      '<div class="qr" aria-label="Mã QR Zalo"></div><div class="v">' + SDT + '</div>' +
      '<div class="n"><a class="c" href="' + ZALO + '" target="_blank" rel="noopener">Mở Zalo</a><button type="button" data-chep>Sao chép số</button></div>');
    o.querySelector('[data-chep]').onclick = function () { chep(SDT_SO, o); };
    napQR().then(function () {
      var q = window.qrcode(0, 'M'); q.addData(QR_ZALO); q.make();
      var box = o.querySelector('.qr'); if (!box) return;
      box.innerHTML = q.createSvgTag({ cellSize: 6, margin: 0, scalable: true }) + '<span class="z">Zalo</span>';
    }).catch(function () { var box = o.querySelector('.qr'); if (box) box.outerHTML = ''; });
  }
  function moMail() {
    var o = hop('<h3>Gửi email cho Thầy</h3><p class="p">Anh/chị/bạn có thể gửi câu hỏi, bài tập hoặc góp ý qua địa chỉ này</p>' +
      '<div class="v m">' + MAIL + '</div>' +
      '<div class="n"><a class="d" href="mailto:' + MAIL + '">Soạn email</a><button type="button" data-chep>Sao chép</button></div>');
    o.querySelector('[data-chep]').onclick = function () { chep(MAIL, o); };
  }
  function batBam() {
    if (document.__gyCTbam) return; document.__gyCTbam = 1;
    document.addEventListener('click', function (e) {
      var z = e.target.closest && e.target.closest('[data-gy-zalo]'), m = e.target.closest && e.target.closest('[data-gy-mail]');
      if (z) { e.preventDefault(); moZalo(); } else if (m) { e.preventDefault(); moMail(); }
    });
  }
  batBam();
})();
