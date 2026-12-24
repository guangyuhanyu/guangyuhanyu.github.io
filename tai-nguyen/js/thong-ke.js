/* Thống kê truy cập Guangyu Hanyu – tự làm, lưu trên Supabase (bảng truy_cap).
   Không lưu tên, email, IP: chỉ mã ngẫu nhiên của trình duyệt, trang xem, nguồn, loại thiết bị, thời lượng xem.
   Máy của Thầy (đã mở web quản lý) có gy_khong_dem = 1 nên không bị đếm. */
(function () {
  try { if (localStorage.getItem('gy_khong_dem') === '1') return; } catch (e) { }
  if (/bot|crawl|spider|preview|lighthouse|headless/i.test(navigator.userAgent)) return;
  var API = 'https://tifzrefqfygavobfjysi.supabase.co/rest/v1/rpc/';
  var KEY = 'sb_publishable_PS5aOpMFzG8tC25KC5yFMg_XZFV1uli';
  function ma() { return Math.random().toString(36).slice(2, 12) + Date.now().toString(36); }
  function lay(st, k) { try { var v = st.getItem(k); if (!v) { v = ma(); st.setItem(k, v); } return v; } catch (e) { return ma(); } }
  var vid = lay(localStorage, 'gy_vid'), sid = lay(sessionStorage, 'gy_sid');

  /* nguồn truy cập */
  var q = new URLSearchParams(location.search), ua = navigator.userAgent, ref = document.referrer || '', host = '';
  try { host = ref ? new URL(ref).hostname : ''; } catch (e) { }
  var nguon = q.get('utm_source') || q.get('src') || '';
  if (!nguon) {
    if (/zalo/i.test(ua) || /zalo/i.test(host)) nguon = 'Zalo';
    else if (/FBAN|FBAV|FB_IAB|Messenger/i.test(ua) || /facebook|fb\.|messenger/i.test(host)) nguon = 'Facebook';
    else if (/Instagram/i.test(ua) || /instagram/i.test(host)) nguon = 'Instagram';
    else if (/tiktok/i.test(ua) || /tiktok/i.test(host)) nguon = 'TikTok';
    else if (/youtube/i.test(host)) nguon = 'YouTube';
    else if (/google\./i.test(host)) nguon = 'Google';
    else if (/bing|coccoc|yahoo|duckduckgo/i.test(host)) nguon = 'Tìm kiếm khác';
    else if (host && host === location.hostname) nguon = 'Trong web';
    else if (host) nguon = host.replace(/^www\./, '');
    else nguon = 'Trực tiếp';
  }
  var tb = /iPad|Tablet/i.test(ua) ? 'Máy tính bảng' : /Mobi|Android|iPhone/i.test(ua) ? 'Điện thoại' : 'Máy tính';
  var trang = location.pathname.replace(/index\.html$/, '') || '/';

  function goi(ham, body, giu) {
    return fetch(API + ham, { method: 'POST', keepalive: !!giu, headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then(function (r) { return r.ok ? r.json().catch(function () { return null; }) : null; }).catch(function () { return null; });
  }

  /* thời lượng: chỉ tính lúc trang đang hiện trên màn hình */
  var id = null, tong = 0, moc = document.visibilityState === 'visible' ? Date.now() : 0, gui = 0;
  function giay() { return Math.round((tong + (moc ? Date.now() - moc : 0)) / 1000); }
  function bao(giu) { var g = giay(); if (!id || g <= gui) return; gui = g; goi('tc_giay', { p_id: id, p_sid: sid, p_giay: g }, giu); }
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') { if (moc) { tong += Date.now() - moc; moc = 0; } bao(true); }
    else moc = Date.now();
  });
  window.addEventListener('pagehide', function () { if (moc) { tong += Date.now() - moc; moc = 0; } bao(true); });
  setInterval(function () { if (moc) bao(false); }, 15000);

  goi('tc_ghi', { p_vid: vid, p_sid: sid, p_trang: trang, p_nguon: nguon, p_ref: host, p_tb: tb }).then(function (r) { if (typeof r === 'number') id = r; });
})();
