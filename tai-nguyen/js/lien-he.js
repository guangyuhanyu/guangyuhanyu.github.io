/* Thông tin liên hệ Thầy sửa ở web quản lý (mục Nội dung web) → tự thay số Zalo, email, tài khoản trên trang. */
(function () {
  var MAC = { zalo: '0358 840 411', email: 'guangyuhanyu@gmail.com', ngan_hang: 'VietinBank', stk: '1098 7076 3995', chu_tk: 'Chi Quang Vy' };
  function thay(l) {
    var cap = [[MAC.zalo, l.zalo], [MAC.zalo.replace(/\s/g, ''), String(l.zalo || '').replace(/\s/g, '')], [MAC.stk, l.stk], [MAC.email, l.email], [MAC.ngan_hang, l.ngan_hang], [MAC.chu_tk.toUpperCase(), String(l.chu_tk || '').toUpperCase()], [MAC.chu_tk, l.chu_tk]]
      .filter(function (x) { return x[0] && x[1] && x[0] !== x[1]; });
    if (!cap.length) return;
    function doi(s) { cap.forEach(function (x) { s = s.split(x[0]).join(x[1]); }); return s; }
    function chay() {
      var it = document.createTreeWalker(document.body, 4), n; while ((n = it.nextNode())) { var t = doi(n.nodeValue); if (t !== n.nodeValue) n.nodeValue = t; }
      document.querySelectorAll('a[href]').forEach(function (a) { var h = a.getAttribute('href'), t = doi(h); if (t !== h) a.setAttribute('href', t); });
    }
    chay(); new MutationObserver(function () { clearTimeout(window.__lhH); window.__lhH = setTimeout(chay, 200); }).observe(document.body, { childList: true, subtree: true });
  }
  fetch('https://tifzrefqfygavobfjysi.supabase.co/rest/v1/rpc/noi_dung_cong_khai', { method: 'POST', headers: { apikey: 'sb_publishable_PS5aOpMFzG8tC25KC5yFMg_XZFV1uli', Authorization: 'Bearer sb_publishable_PS5aOpMFzG8tC25KC5yFMg_XZFV1uli', 'Content-Type': 'application/json' }, body: '{}' })
    .then(function (r) { return r.ok ? r.json() : null; }).then(function (d) { if (d && d.lien_he) thay(d.lien_he); }).catch(function () { });
})();
