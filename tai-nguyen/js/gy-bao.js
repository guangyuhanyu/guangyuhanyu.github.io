/* Guangyu Hanyu · dòng báo tin (ưu đãi, lịch nghỉ) ở trang MỤC LỤC các quyển q1–q6, h1–h4.
   Nạp từ gy-chan-trang.js. Thầy soạn trong web quản lý → Trang chủ → Câu banner, tick "Trang các quyển".
   Nguyên tắc: nằm trong dòng chảy ở đầu trang (không cố định, không dính) nên không bao giờ đè lên bài;
   không hiện trong trang bài, trong khung nhúng, khi chiếu toàn màn hình, và trên máy của Thầy. */
(function () {
  if (window.gyBao) return;
  var API = 'https://tifzrefqfygavobfjysi.supabase.co/rest/v1/rpc/trang_chu_cong_khai', KEY = 'sb_publishable_PS5aOpMFzG8tC25KC5yFMg_XZFV1uli';
  var MAU = { q1: ['#DCE8EE', '#1C4256'], q2: ['#D5E8EC', '#0A404F'], q3: ['#F6E1E7', '#6F2537'], q4: ['#DCEBE5', '#234F45'], q5: ['#E6E1F3', '#433668'], q6: ['#F6E8CF', '#5E3C0C'], h1: ['#FCE6DD', '#9A3B29'], h2: ['#E2EEEA', '#2F6B60'], h3: ['#E6ECF5', '#2C3E60'], h4: ['#FCEEF2', '#8E4E63'] };
  function homNay() { var d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); }
  function doc(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function ghi(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
  function khoa(b) { var s = String(b.chu || ''), h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return 'gy-bao-' + b.id + '-' + (h >>> 0).toString(36); }   /* sửa lời thì hiện lại */
  function nghi(b) { return b.loai === 'nghi'; }
  function daTat(b) { var v = doc(khoa(b)); return nghi(b) || b.loai === 'uu_ngay' ? v === homNay() : !!v; }   /* uu_ngay: tin chung, mỗi ngày nhắc lại */
  function tat(b) { ghi(khoa(b), homNay()); }
  /* chọn đúng MỘT tin cho nơi này: lịch nghỉ trước, rồi tới ưu đãi */
  function chon(ds, noi) {
    var h = homNay(); ds = (ds || []).filter(function (b) { return b && b.bat !== false && b.chu && b.noi && b.noi[noi] && (!b.tu || b.tu <= h) && (!b.den || b.den >= h) && !daTat(b); });
    return ds.filter(nghi)[0] || ds[0] || null;
  }
  function tai() { return fetch(API, { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' }, body: '{}' }).then(function (r) { return r.ok ? r.json() : null; }); }
  function link(b) { return /^https?:\/\//i.test(b.link || '') ? b.link : ''; }
  window.gyBao = { chon: chon, tat: tat, tai: tai, nghi: nghi, link: link };

  var seg = location.pathname.split('/').filter(Boolean), bo = (seg[0] || '').toLowerCase(), trang = seg[1] || '';
  if (!MAU[bo] || (trang && !/^index\.html$/i.test(trang)) || seg.length > 2 || window.top !== window) return;
  var xem = /[?&]xembao=1/.test(location.search);
  if (doc('gy-teacher') === '1' && !xem) return;
  function ve(b) {
    if (!b || document.getElementById('gyBao') || !document.body) return;
    var m = nghi(b) ? ['#C4392B', '#FFFFFF'] : MAU[bo], d = document.createElement('div'); d.id = 'gyBao'; d.setAttribute('role', 'status');
    var st = document.createElement('style'); st.textContent = '#gyBao{all:initial;box-sizing:border-box;position:relative;z-index:1;display:block;width:auto;flex:0 0 auto;margin:0;padding:9px 48px 9px 16px;background:' + m[0] + ';color:' + m[1] + ';font:600 14px/1.45 "Be Vietnam Pro",system-ui,sans-serif;text-align:center;overflow-wrap:anywhere}#gyBao a{color:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer}#gyBao button{all:initial;box-sizing:border-box;position:absolute;right:4px;top:50%;width:40px;height:40px;margin-top:-20px;border-radius:50%;color:' + m[1] + ';font:400 22px/40px system-ui,sans-serif;text-align:center;cursor:pointer;opacity:.8}#gyBao button:focus-visible,#gyBao a:focus-visible{outline:2px solid currentColor;outline-offset:2px}' +
      'html.gy-fs #gyBao,html.gy-trinh-chieu #gyBao,body.present #gyBao,html.present #gyBao,:root:fullscreen #gyBao{display:none!important}@media print{#gyBao{display:none!important}}';
    document.head.appendChild(st);
    var c = document.createElement(link(b) ? 'a' : 'span'); c.textContent = b.chu; if (link(b)) { c.href = link(b); c.target = '_blank'; c.rel = 'noopener'; c.onclick = function () { if (!nghi(b)) { tat(b); setTimeout(function () { d.remove(); }, 0); } }; }
    var x = document.createElement('button'); x.type = 'button'; x.setAttribute('aria-label', 'Tắt dòng báo này'); x.textContent = '×'; x.onclick = function () { tat(b); d.remove(); };
    d.appendChild(c); d.appendChild(x); document.body.insertBefore(d, document.body.firstChild);
    /* trang nào chừa lề quanh thân (h1–h4) thì kéo dải ra sát mép, giữ nguyên khoảng trống phía trên tiêu đề */
    function can() { var q = getComputedStyle(document.body), t = parseFloat(q.paddingTop) || 0; d.style.margin = -t + 'px ' + -(parseFloat(q.paddingRight) || 0) + 'px ' + t + 'px ' + -(parseFloat(q.paddingLeft) || 0) + 'px'; }
    can();
    /* soát: phải nằm trên cùng, rộng hết trang, không bị món nào khác đè; sai thì gỡ luôn */
    function soat() {
      if (!d.isConnected || !d.getClientRects().length) return; var r = d.getBoundingClientRect(), y = r.top + (window.scrollY || 0);
      var loi = Math.abs(y) > 2 || r.width < document.documentElement.clientWidth - 40 || r.height > 140 || document.body.firstElementChild !== d; if (!loi && Math.abs(r.top) < 1) { var e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); if (e && !d.contains(e) && !document.querySelector('dialog[open]') && !e.closest('[role=dialog],[aria-modal]')) { var q = getComputedStyle(e.closest('header') || e).position; if (/fixed|sticky/.test(q)) loi = true; } }
      if (loi) d.remove();
    }
    requestAnimationFrame(soat); addEventListener('load', soat); addEventListener('resize', function () { can(); setTimeout(soat, 200); });
  }
  function chay() { tai().then(function (c) { ve(chon(c && c.banner, 'quyen')); }).catch(function () { }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', chay); else chay();
})();
