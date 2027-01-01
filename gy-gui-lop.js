/* =====================================================================
   gy-gui-lop.js · (10.8) Gửi trang bài giảng Thầy đã ghi chú lên trang "Lớp của tôi"
   Bộ công cụ giáo viên (gy-tools.js) nạp file này khi Thầy bấm 📤 hoặc phím U.
   · Chụp phần trang có ghi chú (bài slide: từng slide có ghi chú; bài cuộn: các đoạn quanh ghi chú)
   · Thầy chọn lớp (tự đoán lớp đang có buổi học giờ này), bỏ ảnh không cần → Gửi
   · Gửi xong tự xoá ghi chú đã gửi; lỗi thì giữ nguyên để gửi lại.
   Dùng phiên đăng nhập của app quản lý trên cùng trình duyệt (không lưu mật khẩu ở đây).
   ===================================================================== */
(function () {
  if (window.GYGuiLop) return;
  var SB = 'https://tifzrefqfygavobfjysi.supabase.co', K = 'sb_publishable_PS5aOpMFzG8tC25KC5yFMg_XZFV1uli';
  var GOC = 'https://guangyuhanyu.github.io/quanly/vendor/';
  var sb = null, P = window.GYPresent;
  function nap(src, ok) { return new Promise(function (res, rej) { if (ok()) return res(); var s = document.createElement('script'); s.src = src; s.onload = function () { ok() ? res() : rej(new Error('Không nạp được ' + src)); }; s.onerror = function () { rej(new Error('Mất mạng – chưa nạp được công cụ chụp')); }; document.head.appendChild(s); }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function homNay() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var CSS = '#gyGL{position:fixed;inset:0;z-index:2147483000;background:rgba(20,35,45,.45);display:flex;align-items:center;justify-content:center;padding:16px;font:15px/1.5 "Be Vietnam Pro",system-ui,sans-serif;color:#24383f}' +
    '#gyGL .h{width:min(880px,100%);max-height:92vh;overflow:auto;background:#FBF8F2;border-radius:18px;padding:18px 20px;box-shadow:0 14px 44px rgba(0,0,0,.3)}' +
    '#gyGL h3{margin:0 0 6px;font:700 19px Lora,Georgia,serif;color:#2a5d76}#gyGL .m{color:#6b7b80;font-size:13px;margin:0 0 10px}' +
    '#gyGL .anh{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:10px;margin:10px 0}' +
    '#gyGL .anh label{position:relative;border:2px solid #d8d2c4;border-radius:10px;overflow:hidden;cursor:pointer;background:#fff}#gyGL .anh label.bo{opacity:.35}' +
    '#gyGL .anh img{display:block;width:100%;height:150px;object-fit:cover;object-position:top}#gyGL .anh input{position:absolute;top:6px;left:6px;width:18px;height:18px}' +
    '#gyGL .anh span{display:block;font-size:12px;padding:3px 6px;color:#6b7b80}' +
    '#gyGL select{width:100%;font:inherit;padding:8px;border-radius:10px;border:1px solid #cfc8b8;background:#fff}' +
    '#gyGL .n{display:flex;gap:8px;justify-content:flex-end;align-items:center;margin-top:12px;flex-wrap:wrap}#gyGL .n button{border:0;border-radius:999px;padding:10px 18px;font:600 14px inherit;cursor:pointer;background:#e9e3d6;color:#2c3a40}' +
    '#gyGL .n .c{background:#2a5d76;color:#fff}#gyGL .n .c:disabled{opacity:.5}#gyGL .tt{flex:1;color:#6b7b80;font-size:13px}#gyGL .loi{color:#b23a2e}';

  function hop(html) {
    var d = document.getElementById('gyGL');
    if (!d) { var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st); d = document.createElement('div'); d.id = 'gyGL'; document.body.appendChild(d); }
    d.innerHTML = '<div class="h">' + html + '</div>'; return d;
  }
  function dong() { var d = document.getElementById('gyGL'); if (d) d.remove(); }

  /* ---------- chụp ---------- */
  function vungGhiChu(s) {   // các khoảng dọc [y0,y1] có ghi chú, toạ độ theo mặt vẽ
    var r = [];
    [].forEach.call(s.G.querySelectorAll('path'), function (p) { try { var b = p.getBBox(); r.push([b.y, b.y + b.height]); } catch (e) { } });
    s.N.forEach(function (n) { if (n.el) r.push([n.el.offsetTop, n.el.offsetTop + n.el.offsetHeight]); });
    return r.sort(function (a, b) { return a[0] - b[0]; });
  }
  function dai(s, H) {   // gộp thành các dải chụp (bài cuộn dài)
    var v = vungGhiChu(s), out = [], PADV = 170, MIN = 520, MAX = 1700;
    if (!v.length) return out;
    if (H <= MAX) return [[0, H]];
    v.forEach(function (x) { var a = Math.max(0, x[0] - PADV), b = Math.min(H, x[1] + PADV); var l = out[out.length - 1]; if (l && a <= l[1] + 220) l[1] = Math.max(l[1], b); else out.push([a, b]); });
    var ra = [];
    out.forEach(function (x) {
      if (x[1] - x[0] < MIN) { var m = (x[0] + x[1]) / 2; x = [Math.max(0, m - MIN / 2), Math.min(H, m + MIN / 2)]; }
      for (var y = x[0]; y < x[1]; y += MAX) ra.push([y, Math.min(x[1], y + MAX)]);
    });
    return ra;
  }
  function anUI(an) { ['gyBar', 'gyTip', 'gyHelp', 'gyNutHv', 'gyChuMo', 'gyGL', 'gyDkLz'].forEach(function (id) { var e = document.getElementById(id); if (e) e.style.visibility = an ? 'hidden' : ''; }); }
  function locNode(n) { return !(n && n.id && /^(gyBar|gyTip|gyHelp|gyNutHv|gyChuMo|gyGL|gyWm)$/.test(n.id)); }
  function dauAnh(cv) {   // in chìm nhỏ góc phải dưới
    var c = cv.getContext('2d'), d = new Date(), t = 'Guangyu Hanyu · ' + pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear();
    var f = Math.max(14, Math.round(cv.width / 70)); c.font = '600 ' + f + 'px "Be Vietnam Pro",Helvetica,Arial,sans-serif'; c.textAlign = P.deck ? 'left' : 'right';   // bài slide: bên phải đã có logo của slide
    c.fillStyle = 'rgba(42,93,118,.55)'; c.fillText(t, P.deck ? f * 1.4 : cv.width - f, cv.height - f * (P.deck ? 1 : 0.8));
  }
  /* ---------- bài slide: LUÔN ra ảnh khổ ngang, đúng tỉ lệ màn chiếu (Thầy dặn 01/2027) ---------- */
  function khoNgang(W, host) {   // chiều cao 1 khung ngang
    var m = document.querySelector('#deck .slide.active'), chieu = m && m.offsetWidth && getComputedStyle(host.parentNode).display !== 'none' && [].filter.call(host.parentNode.children, function (x) { return x.classList.contains('slide') && x.offsetWidth; }).length <= 2;
    var h = chieu ? m.clientHeight * W / m.offsetWidth : W * 9 / 16;
    return Math.round(Math.max(W * 0.42, Math.min(W * 0.66, h)));
  }
  function khungNgang(s, H, h) {   // slide phải cuộn: cắt thành các khung ngang, mỗi khung ôm trọn cụm ghi chú
    var v = vungGhiChu(s), out = [], cum = null;
    v.forEach(function (x) { if (cum && x[1] - cum[0] <= h * 0.9) cum[1] = Math.max(cum[1], x[1]); else { cum = [x[0], x[1]]; out.push(cum); } });
    return out.reduce(function (r, c) {
      for (var y = c[0]; ; y += h) { var het = c[1] - y <= h, a = het ? (y + c[1]) / 2 - h / 2 : y; a = Math.max(0, Math.min(H - h, a)); r.push([a, a + h]); if (het) break; }
      return r;
    }, []);
  }
  function nenCua(el) { for (var e = el; e; e = e.parentElement) { var c = getComputedStyle(e).backgroundColor; if (c && !/rgba\(.*,\s*0(\.\d+)?\)|transparent/.test(c)) return c; } return '#ffffff'; }
  function datNen(cv, nen, tiLe) {   // lót nền (ảnh JPG không có nền sẽ bị đen); slide hơi dài thì thu vừa khung ngang
    var w = tiLe ? Math.round(cv.height * tiLe) : cv.width, o = document.createElement('canvas'); o.width = w; o.height = cv.height;
    var c = o.getContext('2d'); c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, cv.height); c.fillStyle = nen; c.fillRect(0, 0, w, cv.height); c.drawImage(cv, Math.round((w - cv.width) / 2), 0); return o;
  }
  async function chupMat(s) {
    var host = s.host, MS = window.modernScreenshot, ra = [];
    /* chữ Hán nét viết: khung cắt nét ghi bằng link đầy đủ → ảnh chụp mất khung, chữ thành mảng đặc. Đổi sang link trong trang */
    [].forEach.call(host.querySelectorAll('[clip-path*="http"],[mask*="http"],[fill*="url(http"],[filter*="url(http"]'), function (x) { ['clip-path', 'mask', 'fill', 'filter'].forEach(function (k) { var v = x.getAttribute(k); if (v && /url\(["']?http/.test(v)) x.setAttribute(k, v.replace(/url\(["']?[^#)]*#([^"')]+)["']?\)/, 'url(#$1)')); }); });
    var an = getComputedStyle(host).display === 'none', cu = host.style.cssText, pend = [];
    if (an) {   // slide đang ẩn: dựng vô hình, đè đúng chỗ slide đang xem → màn hình Thầy đứng yên, không lật slide
      var mau = host.parentNode.querySelector(':scope > .slide.active') || [].filter.call(host.parentNode.children, function (x) { return x !== host && x.classList.contains('slide') && x.offsetWidth; })[0];
      host.classList.add('active'); var kieu = getComputedStyle(host).display; host.classList.remove('active');   // slide bìa dùng flex, slide thường dùng block
      var dat = { display: kieu === 'none' ? 'block' : kieu, position: 'absolute', left: '0', top: '0', margin: '0', opacity: '0', 'z-index': '-1', 'pointer-events': 'none', animation: 'none', transition: 'none' };
      if (mau) { dat.width = mau.offsetWidth + 'px'; dat.height = mau.offsetHeight + 'px'; dat['max-width'] = 'none'; }
      for (var kk in dat) host.style.setProperty(kk, dat[kk], 'important');
    }
    [].forEach.call(host.querySelectorAll('[data-st].pend'), function (x) { if (an) { x.classList.remove('pend'); pend.push(x); } });   // phần hiện từng bước: cho hiện đủ trong ảnh
    try {
      var W = host.offsetWidth, H = Math.max(host.scrollHeight, host.offsetHeight), scale = Math.min(2, 1800 / Math.max(1, W));
      var nen = nenCua(host), NG = P.deck ? khoNgang(W, host) : 0, gon = P.deck && H > NG + 4 && H <= NG * 1.35;
      var ds = P.deck ? (H <= NG * 1.35 ? [[0, H]] : khungNgang(s, H, NG)) : dai(s, H);
      for (var i = 0; i < ds.length; i++) {
        var y0 = ds[i][0], h = Math.round(ds[i][1] - y0);
        var opt = { scale: scale, backgroundColor: nen, width: W, height: h, filter: locNode, style: { transform: 'translateY(' + (-y0) + 'px)', transformOrigin: '0 0', margin: '0' } };
        if (P.deck) { opt.style.height = H + 'px'; opt.style.overflow = 'hidden'; opt.style.animation = 'none'; }
        if (an) { opt.style.opacity = '1'; opt.style.position = 'relative'; opt.style.zIndex = 'auto'; }
        if (/feTurbulence|filter/i.test(getComputedStyle(host).backgroundImage)) opt.style.backgroundImage = 'none';   // nền giấy nhám (HSK 3–4) chụp ra thành đen
        try { await MS.domToCanvas(host, opt); } catch (e) { }   // Safari: lần đầu để nạp ảnh/phông
        var cv = datNen(await MS.domToCanvas(host, opt), nen, gon ? W / NG : 0); dauAnh(cv); ra.push(cv);
      }
    } finally { pend.forEach(function (x) { x.classList.add('pend'); }); if (an) host.style.cssText = cu; }
    return ra;
  }

  /* ---------- Supabase (phiên đăng nhập của app quản lý) ---------- */
  async function ketNoi() {
    await nap(GOC + 'supabase.js', function () { return !!(window.supabase && window.supabase.createClient); });
    if (!sb) sb = window.supabase.createClient(SB, K, { auth: { persistSession: true, autoRefreshToken: true, storageKey: 'gyq_auth' } });
    var r = await sb.auth.getSession();
    if (!r.data || !r.data.session) throw new Error('CHUA_DANG_NHAP');
  }
  async function dsLop() {
    var hn = homNay();
    var a = await sb.from('lop').select('id,ten,ma_lop,dang_hoat_dong').order('ten');
    var b = await sb.from('buoi_hoc').select('id,lop_id,ngay,gio_bat_dau,thoi_luong_phut,trang_thai').eq('ngay', hn);
    if (a.error) throw a.error;
    var lop = (a.data || []).filter(function (l) { return l.dang_hoat_dong !== false; }), buoi = (b.data || []).filter(function (x) { return x.trang_thai !== 'huy' && x.trang_thai !== 'nghi'; });
    var now = new Date(), phut = now.getHours() * 60 + now.getMinutes(), goiY = null, cach = 1e9;
    buoi.forEach(function (x) { if (!x.gio_bat_dau) return; var g = x.gio_bat_dau.split(':'), bd = +g[0] * 60 + +g[1], kt = bd + (x.thoi_luong_phut || 90);
      var d = phut < bd - 30 ? bd - 30 - phut : phut > kt + 90 ? phut - kt - 90 : 0; if (d < cach) { cach = d; goiY = x; } });
    if (goiY && cach > 180) goiY = null;
    return { lop: lop, buoi: buoi, goiY: goiY };
  }

  /* ---------- luồng chính ---------- */
  var DS = [];   // [{s, cv, chon}]
  async function mo() {
    if (!P) return;
    var mat = P.surfaces().filter(function (s) { return s.S.length || s.N.length; });
    if (!mat.length) { hop('<h3>📤 Gửi ghi chú cho lớp</h3><p class="m">Trang này chưa có ghi chú nào để gửi.</p><div class="n"><button class="c" data-x>Đóng</button></div>').addEventListener('click', function (e) { if (e.target.hasAttribute('data-x')) dong(); }); return; }
    hop('<h3>📤 Gửi ghi chú cho lớp</h3><p class="m">Đang chụp ' + mat.length + (P.deck ? ' slide' : ' phần') + ' có ghi chú…</p>');
    try {
      await nap(GOC + 'modern-screenshot.js', function () { return !!window.modernScreenshot; });
      var ketQua = ketNoi().then(dsLop).catch(function (e) { return { loi: e }; });
      DS = []; anUI(true);
      try { for (var i = 0; i < mat.length; i++) { var cvs = await chupMat(mat[i]); cvs.forEach(function (cv) { DS.push({ s: mat[i], cv: cv, chon: true }); }); } }
      finally { anUI(false); }
      var kq = await ketQua;
      bang(kq, mat);
    } catch (e) {
      hop('<h3>📤 Gửi ghi chú cho lớp</h3><p class="m loi">Chưa chụp được: ' + esc(e.message || e) + '</p><div class="n"><button class="c" data-x>Đóng</button></div>').addEventListener('click', function (ev) { if (ev.target.hasAttribute('data-x')) dong(); });
    }
  }
  function bang(kq, mat) {
    if (kq.loi) {
      var chua = String(kq.loi.message || kq.loi) === 'CHUA_DANG_NHAP';
      hop('<h3>📤 Gửi ghi chú cho lớp</h3><p class="m loi">' + (chua ? 'Safari này chưa đăng nhập app quản lý. Thầy mở <b>guangyuhanyu.github.io/quanly</b> trong cùng Safari, đăng nhập 1 lần, rồi quay lại bấm 📤 nhé (ghi chú vẫn còn nguyên).' : 'Chưa kết nối được: ' + esc(kq.loi.message || kq.loi)) + '</p><div class="n"><button class="c" data-x>Đóng</button></div>')
        .addEventListener('click', function (e) { if (e.target.hasAttribute('data-x')) dong(); });
      return;
    }
    var gy = kq.goiY, lopGY = gy ? gy.lop_id : (kq.buoi[0] ? kq.buoi[0].lop_id : '');
    var coBuoi = {}; kq.buoi.forEach(function (b) { coBuoi[b.lop_id] = b; });
    var tenL = function (l) { return l.ten + (l.ma_lop ? ' · ' + l.ma_lop : ''); };
    var opts = '<option value="">— Chọn lớp —</option>' +
      (kq.buoi.length ? '<optgroup label="Có buổi học hôm nay">' + kq.lop.filter(function (l) { return coBuoi[l.id]; }).map(function (l) { var b = coBuoi[l.id]; return '<option value="' + l.id + '"' + (l.id === lopGY ? ' selected' : '') + '>' + esc(tenL(l)) + (b.gio_bat_dau ? ' · ' + b.gio_bat_dau.slice(0, 5) : '') + '</option>'; }).join('') + '</optgroup>' : '') +
      '<optgroup label="Các lớp khác">' + kq.lop.filter(function (l) { return !coBuoi[l.id]; }).map(function (l) { return '<option value="' + l.id + '">' + esc(tenL(l)) + '</option>'; }).join('') + '</optgroup>';
    var d = hop('<h3>📤 Gửi ghi chú cho lớp</h3><p class="m">Bấm vào ảnh để bỏ những trang nháp. Ảnh gửi lên trang <b>Lớp của tôi</b> của lớp đã chọn, đúng ngày hôm nay. Gửi xong ghi chú trên trang sẽ tự xoá.</p>' +
      '<select data-lop>' + opts + '</select>' +
      '<div class="anh">' + DS.map(function (x, i) { return '<label data-i="' + i + '"><input type="checkbox" checked><img src="' + x.cv.toDataURL('image/jpeg', 0.6) + '"><span>' + (P.deck ? 'Slide' : 'Phần') + ' ' + (i + 1) + '</span></label>'; }).join('') + '</div>' +
      '<div class="n"><span class="tt"></span><button data-x>Huỷ</button><button class="c" data-g>Gửi lớp & xoá ghi chú</button></div>');
    d.addEventListener('change', function (e) { var lb = e.target.closest('label[data-i]'); if (lb) { DS[+lb.dataset.i].chon = e.target.checked; lb.classList.toggle('bo', !e.target.checked); } });
    d.addEventListener('click', function (e) {
      if (e.target === d || e.target.hasAttribute('data-x')) return dong();
      if (e.target.hasAttribute('data-g')) gui(d, coBuoi, mat);
    });
  }
  function blob(cv) { return new Promise(function (ok) { cv.toBlob(ok, 'image/jpeg', 0.85); }); }
  async function gui(d, coBuoi, mat) {
    var lopId = +d.querySelector('[data-lop]').value, tt = d.querySelector('.tt'), nut = d.querySelector('[data-g]');
    var chon = DS.filter(function (x) { return x.chon; });
    if (!lopId) { tt.innerHTML = '<span class="loi">Thầy chọn lớp trước nhé.</span>'; return; }
    if (!chon.length) { tt.innerHTML = '<span class="loi">Chưa chọn ảnh nào.</span>'; return; }
    nut.disabled = true;
    var hn = homNay(), b = coBuoi[lopId], rows = [], sach = (location.pathname.split('/')[1] || '').toLowerCase(), trang = location.pathname.split('/').pop(), tieuDe = (document.title || '').replace(/\s*[·|–-]\s*Guangyu.*$/i, '');
    try {
      for (var i = 0; i < chon.length; i++) {
        tt.textContent = 'Đang gửi ảnh ' + (i + 1) + '/' + chon.length + '…';
        var id = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : (Date.now().toString(36) + Math.random().toString(36).slice(2));
        var path = lopId + '/' + hn + '/' + id + '.jpg';
        var up = await sb.storage.from('ghi-chu').upload(path, await blob(chon[i].cv), { contentType: 'image/jpeg', upsert: false });
        if (up.error) throw up.error;
        rows.push({ lop_id: lopId, buoi_id: b ? b.id : null, ngay: hn, duong_dan: path, sach: sach, trang: trang, tieu_de: tieuDe, thu_tu: i });
      }
      var ins = await sb.from('ghi_chu_buoi').insert(rows);
      if (ins.error) throw ins.error;
      /* (28) buổi hôm nay chưa ghi nội dung → ghi luôn tên bài giảng (hiện trên bảng PNG, trang lớp, tiến độ giáo trình) */
      if (b && tieuDe) { try { await sb.from('buoi_hoc').update({ noi_dung: tieuDe.slice(0, 120) }).eq('id', b.id).or('noi_dung.is.null,noi_dung.eq.'); } catch (x) { } }
      /* xoá ghi chú của những mặt đã gửi hết ảnh */
      var daGui = []; mat.forEach(function (s) { var cua = DS.filter(function (x) { return x.s === s; }); if (cua.length && cua.every(function (x) { return x.chon; })) daGui.push(s); });
      if (P.clear) daGui.forEach(function (s) { P.clear(s); });
      hop('<h3>✓ Đã gửi ' + rows.length + ' ảnh cho lớp</h3><p class="m">Học viên xem ở trang <b>Lớp của tôi</b> → tab Tài liệu. ' + (daGui.length ? 'Ghi chú đã gửi đã được xoá khỏi trang (Z để lấy lại nếu cần).' : '') + '</p><div class="n"><button class="c" data-x>Đóng</button></div>')
        .addEventListener('click', function (e) { if (e.target.hasAttribute('data-x')) dong(); });
    } catch (e) {
      nut.disabled = false; nut.textContent = 'Gửi lại';
      tt.innerHTML = '<span class="loi">Chưa gửi được: ' + esc(e.message || e) + (/bucket|not found|relation|ghi_chu_buoi/i.test(e.message || '') ? ' (Thầy chạy file SQL 18 chưa?)' : '') + '. Ghi chú vẫn giữ nguyên.</span>';
    }
  }
  /* đang mở hộp này: phím không lọt xuống bài (mũi tên, Space, Enter từng làm slide chạy); Esc = đóng */
  addEventListener('keydown', function (e) {
    var d = document.getElementById('gyGL'); if (!d || e.metaKey || e.ctrlKey) return;
    e.stopImmediatePropagation();
    if (e.key === 'Escape') { var x = d.querySelector('[data-x]'); if (x) { e.preventDefault(); dong(); } return; }
    if (!d.contains(e.target)) e.preventDefault();
  }, true);
  window.GYGuiLop = { mo: mo };
})();
