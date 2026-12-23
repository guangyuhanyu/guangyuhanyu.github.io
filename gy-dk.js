/* =====================================================================
   gy-dk.js · (10.9) Điều khiển bài giảng bằng điện thoại (khi dạy Zoom)
   Máy tính: bộ công cụ GV (gy-tools.js) nạp file này khi Thầy bấm 📱 (phím J),
   hoặc tự nạp nếu trong 12 giờ qua Thầy đã nối điện thoại (mở bài khác vẫn giữ kết nối).
   Điện thoại: quét QR → guangyuhanyu.github.io/dk/?p=PHÒNG → Trước/Sau, chọn slide/mục, bút laze, xoá ghi chú, phát/dừng file nghe.
   Kênh: Supabase Realtime (broadcast, không lưu gì vào cơ sở dữ liệu).
   ===================================================================== */
(function () {
  if (window.GYDk) return;
  var SB = 'https://tifzrefqfygavobfjysi.supabase.co', K = 'sb_publishable_PS5aOpMFzG8tC25KC5yFMg_XZFV1uli';
  var GOC = 'https://guangyuhanyu.github.io/', LUU = 'gy-dk', HAN = 12 * 3600e3;
  var P = window.GYPresent, sb = null, kenh = null, phong = null, noi = false, dtCuoi = 0, sigCu = '';

  function nap(src, ok) { return new Promise(function (res, rej) { if (ok()) return res(); var s = document.createElement('script'); s.src = src; s.onload = function () { ok() ? res() : rej(new Error('nạp lỗi')); }; s.onerror = function () { rej(new Error('Mất mạng')); }; document.head.appendChild(s); }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function say(t, ms) { if (P && P.say) P.say(t, ms); }
  function docLuu() { try { var o = JSON.parse(localStorage.getItem(LUU) || 'null'); return o && o.r && Date.now() - o.t < HAN ? o : null; } catch (e) { return null; } }
  function ghiLuu() { try { localStorage.setItem(LUU, JSON.stringify({ r: phong, t: Date.now() })); } catch (e) { } }
  function maMoi() { var a = 'abcdefghjkmnpqrstuvwxyz23456789', s = '', b = new Uint8Array(12); crypto.getRandomValues(b); for (var i = 0; i < 12; i++) s += a[b[i] % a.length]; return s; }
  function linkDt() { return GOC + 'dk/?p=' + phong; }

  /* ---------- đọc trang ---------- */
  function chu(el) {   // chữ của tiêu đề, bỏ pinyin trong <rt>
    if (!el) return ''; var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: function (t) { return t.parentNode.closest('rt,rp,script,style,button,svg,.gyInkL') ? 2 : 1; } }), a = [], n, d = 0;
    while ((n = w.nextNode()) && d < 90) { var x = n.nodeValue.trim(); if (x) { a.push(x); d += x.length; } }
    return a.join(' ').replace(/\s+/g, ' ').replace(/ ([，。！？：；、）])/g, '$1').replace(/([\u3400-\u9fff，。：]) (?=[\u3400-\u9fff])/g, '$1').trim().slice(0, 60);
  }
  function deck() { return document.getElementById('deck'); }
  function slides() { var d = deck(); return d ? [].slice.call(d.querySelectorAll(':scope>.slide, :scope>section.slide')) : []; }
  function mucCuon() {
    var r = (P && P.root && P.root()) || document.body;
    return [].slice.call(r.querySelectorAll('h1,h2')).filter(function (h) { return h.offsetParent !== null && chu(h); }).slice(0, 90);
  }
  function viTri() {   // {kieu, ds:[nhãn], i}
    var sl = slides();
    if (sl.length > 1) {
      var i = sl.findIndex(function (s) { return s.classList.contains('active'); });
      var tenMuc = {};
      return { kieu: 'deck', i: Math.max(0, i), ds: sl.map(function (s, k) {
        var sec = s.getAttribute('data-sec') || '', m = tenMuc[sec];
        if (m === undefined) { var b = sec && document.querySelector('[data-go="' + sec.replace(/"/g, '') + '"]'); m = tenMuc[sec] = b ? (b.getAttribute('title') || chu(b)) : sec; }
        var t = chu(s.querySelector('h1,h2,h3,.ttl,.title,.tt')) || chu(s).slice(0, 34);
        return (m && t.indexOf(m) < 0 ? m + ' · ' : '') + (t || 'Slide ' + (k + 1)); }) };
    }
    var hs = mucCuon(), j = 0, moc = innerHeight * 0.4;
    hs.forEach(function (h, k) { if (h.getBoundingClientRect().top <= moc) j = k; });
    var ht = document.documentElement, tl = Math.round((scrollY / Math.max(1, ht.scrollHeight - innerHeight)) * 100);
    return { kieu: 'cuon', i: j, ds: hs.map(chu), pt: Math.max(0, Math.min(100, tl)) };
  }
  function trangThai(ep) {
    if (!kenh || document.visibilityState !== 'visible') return;
    var v = viTri(), ng = trangNghe(), sig = v.kieu + v.i + '|' + v.ds.length + '|' + (v.pt || 0) + '|' + location.pathname + '|' + ng.ds.length + ng.cur + ng.play + ng.t + ng.d + ng.r + (LUONG ? 'cs' : '');
    if (!ep && sig === sigCu) return; sigCu = sig;
    kenh.send({ type: 'broadcast', event: 'trang', payload: { cs: !!LUONG, ten: (document.title || '').replace(/\s*[·|–-]\s*Guangyu.*$/i, ''), kieu: v.kieu, i: v.i, ds: v.ds, n: v.ds.length, pt: v.pt, w: innerWidth, h: innerHeight, chieu: !!(P && P.on && P.on()), nghe: ng } });
  }


  /* ---------- (12/2026) file nghe: phát / dừng từ điện thoại ---------- */
  var MAY = new Audio(), CUR = null, moKhoa = false, IM = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
  MAY.preload = 'auto';
  function khoaAm() {   // Safari chỉ cho phát khi đã có 1 lần bấm trên trang → mở khoá trình phát chung
    if (moKhoa) return; moKhoa = true;
    try { MAY.muted = true; MAY.src = IM; var p = MAY.play(); if (p && p.then) p.then(function () { MAY.pause(); MAY.muted = false; }, function () { MAY.muted = false; moKhoa = false; }); else { MAY.pause(); MAY.muted = false; } } catch (e) { moKhoa = false; }
  }
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) { document.addEventListener(ev, khoaAm, { capture: true, passive: true }); });
  var goc = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this !== MAY || this.src !== IM) { if (!CUR || (CUR.el !== this && (CUR.el.paused || CUR.el.ended))) CUR = { el: this, i: -1 }; } return goc.apply(this, arguments); };
  function nhanNghe(el) {
    var t = el.getAttribute('title') || el.getAttribute('aria-label') || '';
    var k = el.closest('.drive,.audio,.nghe,figure,li,tr,section,div');
    var ten = k && k.querySelector('.ten,figcaption,.tieu-de,.title');
    var tt = ten && chu(ten).replace(/^🎧\s*/, '');
    if (tt && !/^nghe$/i.test(tt)) return tt;
    if (t && !/^nghe$/i.test(t)) return t; tt = tt || t;
    for (var n = el, d = 0; n && d < 60; d++) { n = n.previousElementSibling || n.parentElement; if (n && /^H[1-4]$/.test(n.tagName) && chu(n)) return (tt ? 'Nghe · ' : '') + chu(n).slice(0, 30); }
    return tt || 'File nghe';
  }
  function dsNghe() {   // khung nghe 🎧 của bài (gyn) + thẻ <audio> + khung Drive còn nguyên
    var a = [], g = 0;
    [].forEach.call(document.querySelectorAll('iframe[data-gyn-id], audio, iframe[src*="drive.google.com/file/d/"]'), function (el) {
      if (el === MAY || el.closest('#gynKhung')) return;
      if (el.dataset && el.dataset.gynId) { a.push({ el: el, gyn: g++, ten: nhanNghe(el) }); return; }
      if (el.tagName === 'AUDIO') { if (!(el.currentSrc || el.src || el.querySelector('source'))) return; a.push({ el: el, ten: nhanNghe(el) }); }
      else { var m = /\/file\/d\/([\w-]{10,})/.exec(el.src); if (m) a.push({ el: el, id: m[1], ten: nhanNghe(el) }); }
    });
    if (!a.length) {   // bài HSK: không có file, phát bằng nút 🔊 trong slide / mục đang xem
      var vung = (slides().length > 1 ? slides().filter(function (x) { return x.classList.contains('active'); })[0] : null) || document;
      [].forEach.call(vung.querySelectorAll('[data-seq],[data-lqplay],[data-all],button.au:not([data-slow])'), function (el) {
        if (!el.offsetParent || a.length >= 12) return; var r = el.getBoundingClientRect(); if (vung === document && (r.bottom < 0 || r.top > innerHeight)) return;
        a.push({ el: el, nut: true, ten: (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40) || 'Nghe' });
      });
    }
    return a.slice(0, 60);
  }
  function bam(el, ev) { if (el) el.dispatchEvent(new (window.PointerEvent || MouseEvent)(ev || 'pointerdown', { bubbles: true, cancelable: true })); }
  function phatGyn(x, i) {   // bấm hộ vào khung 🎧 trên trang
    var k = document.getElementById('gynKhung'), nut = document.getElementById('gynNut');
    if (!k || !nut) return guiLoi('Không thấy khung nghe trên trang');
    if (!k.classList.contains('mo')) nut.click();
    var b = k.querySelector('[data-i="' + x.gyn + '"]');
    if (b) bam(b); else if (!k.querySelector('.pp')) { nut.click(); nut.click(); b = k.querySelector('[data-i="' + x.gyn + '"]'); if (b) bam(b); }
    setTimeout(function () {
      if (k.querySelector('iframe')) return guiLoi('Trình duyệt này đang mở file bằng khung Drive · Thầy bấm ▶ trong khung trên máy nhé');
      var pp = k.querySelector('.pp'); if (pp && (!CUR || CUR.el.paused)) bam(pp);
      setTimeout(function () { if (!CUR || CUR.el.paused) guiLoi('Trình duyệt chặn tự phát · Thầy bấm 1 lần vào trang trên máy (hoặc cho phép Tự động phát)'); }, 900);
    }, 120);
  }
  function guiLoi(t) { if (kenh) kenh.send({ type: 'broadcast', event: 'nloi', payload: { t: t } }); say(t, 2600); }
  function phatMay(src, el, i) {
    MAY.src = src; MAY.playbackRate = 1; CUR = { el: MAY, i: i, goc: el };
    MAY.onerror = function () { if (CUR && CUR.el === MAY) guiLoi('Chưa phát được file này từ điện thoại · Thầy bấm ▶ ngay trên máy nhé'); };
    return MAY.play().catch(function (e) { guiLoi(e && e.name === 'NotAllowedError' ? 'Trình duyệt chặn tự phát · Thầy bấm 1 lần vào trang bài giảng trên máy rồi thử lại' : 'Chưa phát được file này'); });
  }
  function tatHet() { dsNghe().forEach(function (x) { if (x.el.tagName === 'AUDIO') try { x.el.pause(); } catch (e) { } }); if (CUR && CUR.el) try { CUR.el.pause(); } catch (e) { } try { MAY.pause(); } catch (e) { } try { speechSynthesis.cancel(); } catch (e) { } }
  function nghe(m) {
    if (m.k === 'n-toc') { window.GY_SLOW = (+m.r || 1) < 1; try { localStorage.setItem('gy-slow', window.GY_SLOW ? '1' : '0'); } catch (e) { } if (window.gySlowSync) window.gySlowSync(); }
    var ds = dsNghe(), c = CUR && CUR.el;
    if (m.k === 'n-phat') {
      var x = ds[+m.i]; if (!x) return;
      tatHet();
      if (x.gyn == null) try { (x.el.closest('.drive') || x.el).scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { }
      if (x.nut) { CUR = null; x.el.click(); return; }
      if (x.gyn != null) return phatGyn(x, +m.i);
      if (x.id) return phatMay('https://drive.usercontent.google.com/download?id=' + x.id + '&export=download&confirm=t', x.el, +m.i);
      CUR = { el: x.el, i: +m.i }; x.el.currentTime = 0;
      x.el.play().catch(function () { phatMay(x.el.currentSrc || x.el.src, x.el, +m.i); });
    } else if (!c) {   // chưa chọn file mà bấm ▶ → phát file của phần đang xem trên máy
      if (m.k !== 'n-tiep') return;
      var k = document.getElementById('gynKhung'), nut = document.getElementById('gynNut');
      if (k && nut) { if (!k.classList.contains('mo')) nut.click();
        setTimeout(function () { if (k.querySelector('iframe')) return guiLoi('Trình duyệt này đang mở file bằng khung Drive · Thầy bấm ▶ trong khung trên máy nhé');
          bam(k.querySelector('.pp')); setTimeout(function () { if (!CUR || CUR.el.paused) guiLoi('Trình duyệt chặn tự phát · Thầy bấm 1 lần vào trang trên máy (hoặc cho phép Tự động phát)'); }, 1200); }, 150); return; }
      if (ds.length) return nghe({ k: 'n-phat', i: 0 });
      return guiLoi('Bài này không có file nghe');
    }
    else if (m.k === 'n-dung') c.pause();
    else if (m.k === 'n-tiep') c.play().catch(function () { guiLoi('Trình duyệt chặn tự phát · Thầy bấm 1 lần vào trang trên máy'); });
    else if (m.k === 'n-tua') { try { c.currentTime = Math.max(0, Math.min((c.duration || 1e9) - .2, c.currentTime + (+m.s || 0))); } catch (e) { } }
    else if (m.k === 'n-den') { if (isFinite(c.duration)) c.currentTime = Math.max(0, Math.min(1, +m.p || 0)) * c.duration; }
    else if (m.k === 'n-toc') { c.playbackRate = +m.r || 1; c.preservesPitch = true; }
    else if (m.k === 'n-tat') { tatHet(); }
  }
  function trangNghe() {
    var ds = dsNghe(), c = CUR && CUR.el, o = { ds: ds.map(function (x) { return x.ten; }), cur: -1 };
    if (c) {
      var i = ds.findIndex(function (x) { return x.el === c; });
      if (i < 0 && c !== MAY) { var k = document.getElementById('gynKhung'), on = k && k.querySelector('.ds .on'), gi = on ? +on.dataset.i : 0; var j = ds.findIndex(function (x) { return x.gyn === gi; }); if (j >= 0 && (c.currentSrc || c.src || '').indexOf(ds[j].el.dataset.gynId) >= 0) i = j; }
      if (i < 0 && c === MAY) i = CUR.i;
      o.cur = i; o.ten = i >= 0 && ds[i] ? ds[i].ten : 'Âm thanh trên trang'; o.play = !c.paused && !c.ended; o.t = Math.round(c.currentTime || 0); o.d = isFinite(c.duration) ? Math.round(c.duration) : 0; o.r = c.playbackRate || 1;
    }
    return o;
  }

  /* ---------- làm theo lệnh ---------- */
  function phim(k) {
    var e = new KeyboardEvent('keydown', { key: k, code: k, bubbles: true, cancelable: true });
    try { Object.defineProperty(e, 'keyCode', { get: function () { return k === 'ArrowRight' ? 39 : 37; } }); } catch (x) { }
    (document.body || document.documentElement).dispatchEvent(e);
  }
  function buoc(tien) {   // 1 bước Trước/Sau; trang không nhận phím thì cuộn
    var mo = new MutationObserver(function () { }); mo.observe(document.body, { attributes: true, subtree: true, childList: true });
    var y = scrollY; phim(tien ? 'ArrowRight' : 'ArrowLeft');
    var doi = mo.takeRecords().length; mo.disconnect();
    if (!doi && Math.abs(scrollY - y) < 2) window.scrollBy({ top: (tien ? 1 : -1) * innerHeight * 0.8, behavior: 'smooth' });
  }
  function den(i) {
    var sl = slides();
    if (sl.length > 1) {
      var go = sl[i] && sl[i].id && document.querySelector('[data-go="' + sl[i].id + '"]');
      for (var n = 0; n < 400; n++) {
        var c = sl.findIndex(function (s) { return s.classList.contains('active'); });
        if (c === i || c < 0) break; phim(c < i ? 'ArrowRight' : 'ArrowLeft');
      }
      if (go && !sl[i].classList.contains('active')) go.click();
      return;
    }
    var h = mucCuon()[i]; if (h) h.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  var lz = null, lzT = 0;
  function laze(x, y) {
    if (!lz) { lz = document.createElement('div'); lz.id = 'gyDkLz'; lz.style.cssText = 'position:fixed;left:0;top:0;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;background:rgba(230,40,40,.75);box-shadow:0 0 0 3px rgba(255,255,255,.7),0 0 18px 6px rgba(230,40,40,.55);z-index:2147483600;pointer-events:none;transition:opacity .25s'; document.body.appendChild(lz); }
    if (x == null) { lz.style.opacity = 0; return; }
    lz.style.opacity = 1; lz.style.transform = 'translate(' + Math.round(x * innerWidth) + 'px,' + Math.round(y * innerHeight) + 'px)';
    clearTimeout(lzT); lzT = setTimeout(function () { lz.style.opacity = 0; }, 2500);
  }
  function lenh(m) {
    if (document.visibilityState !== 'visible') return;   // chỉ tab đang hiện trên màn hình làm theo
    dtCuoi = Date.now(); if (!noi) { noi = true; say('📱 Điện thoại đã nối · điều khiển được rồi', 2200); veHop(); }
    if (/^n-/.test(m.k)) { nghe(m); setTimeout(function () { trangThai(); }, 150); setTimeout(function () { trangThai(); }, 900); return; }
    switch (m.k) {
      case 'sau': buoc(true); break;
      case 'truoc': buoc(false); break;
      case 'den': den(+m.i || 0); break;
      case 'dau': den(0); if (slides().length < 2) scrollTo({ top: 0, behavior: 'smooth' }); break;
      case 'lz': laze(m.x, m.y); return;
      case 'lzx': laze(null); return;
      case 'lzc': if (LUONG) { var q = viTriCham(+m.x, +m.y); laze(q[0] / innerWidth, q[1] / innerHeight); } return;
      case 'xoa': if (P && P.clear && P.cur) { P.clear(P.cur()); say('Đã xoá ghi chú (Z để lấy lại)', 1600); } break;
      case 'chieu': if (P && P.on) { P.on() ? P.exit() : P.enter(); } break;
      case 'hoi': trangThai(true); return;
      case 'bang': napKhen(function () { window.GYKhen.bang(); }); return;
      case 'doi': napKhen(function () { window.GYKhen.doi(); }); return;
      case 'tg-py': if (!nutChu(/^(pinyin|phiên âm)/i)) guiLoi('Trang này không có nút Pinyin'); break;
      case 'tg-ng': if (!nutChu(/^nghĩa/i)) guiLoi('Trang này không có nút Nghĩa'); break;
      case 'tg-wb': phimK('w'); break;
      case 'tg-on': phimK('o'); break;
      case 'tg-dh': if (!nutChu(/đồng hồ|^\d{1,2}:\d{2}$/i)) guiLoi('Trang này không có đồng hồ'); break;
      case 'cham': bamDiem(+m.x, +m.y); break;
      case 'g-xin': guiOffer(); return;
    }
    setTimeout(function () { trangThai(); }, 120); setTimeout(function () { trangThai(); }, 700);
  }

  function napKhen(cb) { if (window.GYKhen) return cb(); if (window.gyNapKhen) return window.gyNapKhen(cb); nap(GOC + 'gy-khen.js?v=2', function () { return !!window.GYKhen; }).then(cb, function () { }); }
  function phimK(k) { var e = new KeyboardEvent('keydown', { key: k, code: 'Key' + k.toUpperCase(), bubbles: true, cancelable: true }); (document.body || document.documentElement).dispatchEvent(e); }
  function nutChu(re) {
    var ds = [].slice.call(document.querySelectorAll('button,a,[role=button]')).filter(function (b) { return b.offsetParent !== null && !b.closest('#gyDk,#gyp-bar,.gyBar') && re.test((b.textContent || '').replace(/\s+/g, ' ').trim()); });
    if (!ds.length) return false; ds[0].click(); return true;
  }
  /* ---------- (12/2026) màn hình gương: chia sẻ màn hình máy lên điện thoại (WebRTC, tín hiệu qua kênh Realtime) ---------- */
  var LUONG = null, PC = null, PCID = 0, ICE = { iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }] };
  function guiRtc(o) { if (kenh) kenh.send({ type: 'broadcast', event: 'rtc', payload: o }); }
  function dongPC() { if (PC) { try { PC.close(); } catch (e) { } PC = null; } }
  function chiaSe() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) return veHop('Trình duyệt này chưa cho chia sẻ màn hình.');
    navigator.mediaDevices.getDisplayMedia({ video: { frameRate: { ideal: 12, max: 15 } }, audio: false }).then(function (s) {
      LUONG = s; var tr = s.getVideoTracks()[0]; try { tr.contentHint = 'detail'; } catch (e) { }
      tr.onended = function () { LUONG = null; dongPC(); guiRtc({ t: 'chua' }); veHop(); };
      veHop(); guiOffer(); say('📺 Đang chia sẻ màn hình lên điện thoại', 2200);
    }, function () { veHop('Chưa chia sẻ được màn hình (Thầy bấm Cho phép khi Safari hỏi nhé).'); });
  }
  function dungChiaSe() { if (LUONG) LUONG.getTracks().forEach(function (t) { t.stop(); }); LUONG = null; dongPC(); guiRtc({ t: 'chua' }); veHop(); }
  function guiOffer() {
    if (!kenh) return; if (!LUONG) return guiRtc({ t: 'chua' });
    dongPC(); var id = ++PCID, pc = PC = new RTCPeerConnection(ICE);
    LUONG.getTracks().forEach(function (t) { pc.addTrack(t, LUONG); });
    pc.onicecandidate = function (e) { if (e.candidate && PC === pc) guiRtc({ t: 'ice', c: e.candidate.toJSON(), id: id }); };
    pc.createOffer().then(function (o) { return pc.setLocalDescription(o); }).then(function () {
      try { var sd = pc.getSenders()[0]; var pr = sd.getParameters(); pr.encodings = pr.encodings && pr.encodings.length ? pr.encodings : [{}]; pr.encodings[0].maxBitrate = 2500000; sd.setParameters(pr).catch(function () { }); } catch (e) { }
      guiRtc({ t: 'offer', sdp: pc.localDescription.sdp, id: id });
    }).catch(function () { });
  }
  function nhanRtc(m) {
    if (!PC || !m || m.id !== PCID) return;
    if (m.t === 'answer') PC.setRemoteDescription({ type: 'answer', sdp: m.sdp }).catch(function () { });
    else if (m.t === 'ice' && m.c) PC.addIceCandidate(m.c).catch(function () { });
  }
  function viTriCham(x, y) {   // tỉ lệ trên hình chia sẻ → toạ độ trong trang
    var tr = LUONG && LUONG.getVideoTracks()[0], st = tr && tr.getSettings ? tr.getSettings() : {}, W = st.width || 0, H = st.height || 1, ds = st.displaySurface;
    var bw = Math.max(0, outerWidth - innerWidth), bh = Math.max(0, outerHeight - innerHeight), ar = W / H;
    if (!ds) ds = Math.abs(ar - innerWidth / innerHeight) < .015 ? 'browser' : (Math.abs(ar - screen.width / screen.height) < .015 && Math.abs(ar - outerWidth / outerHeight) > .015 ? 'monitor' : 'window');
    if (ds === 'browser') return [x * innerWidth, y * innerHeight];
    if (ds === 'monitor') return [x * screen.width - (screenX || 0) - bw, y * screen.height - (screenY || 0) - bh];
    return [x * outerWidth - bw, y * outerHeight - bh];
  }
  var gon = null;
  function vongCham(cx, cy) {
    if (!gon) { gon = document.createElement('div'); gon.style.cssText = 'position:fixed;left:0;top:0;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;border:3px solid #CF3D2F;background:rgba(207,61,47,.18);pointer-events:none;z-index:2147483300;opacity:0;transition:opacity .5s,transform .5s'; document.body.appendChild(gon); }
    gon.style.transition = 'none'; gon.style.opacity = 1; gon.style.transform = 'translate(' + cx + 'px,' + cy + 'px) scale(.6)';
    requestAnimationFrame(function () { gon.style.transition = 'opacity .6s,transform .6s'; gon.style.opacity = 0; gon.style.transform = 'translate(' + cx + 'px,' + cy + 'px) scale(1.3)'; });
  }
  function bamDiem(x, y) {
    if (!LUONG) return guiLoi('Mac chưa chia sẻ màn hình');
    var p = viTriCham(x, y), cx = p[0], cy = p[1];
    if (cx < 0 || cy < 0 || cx > innerWidth || cy > innerHeight) return guiLoi('Chỗ vừa chạm nằm ngoài trang bài giảng');
    var el = document.elementFromPoint(cx, cy); if (!el) return;
    vongCham(cx, cy);
    if (el.tagName === 'IFRAME') return guiLoi('Chỗ này là khung ngoài (Drive…) · cần bấm trên máy');
    var o = { bubbles: true, cancelable: true, composed: true, clientX: cx, clientY: cy, screenX: cx, screenY: cy, view: window, button: 0, buttons: 1, pointerId: 1, pointerType: 'mouse', isPrimary: true };
    ['pointerdown', 'mousedown', 'pointerup', 'mouseup'].forEach(function (t) { var ev = t.indexOf('pointer') === 0 && window.PointerEvent ? new PointerEvent(t, o) : new MouseEvent(t, o); el.dispatchEvent(ev); });
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) try { el.focus(); } catch (e) { }
    if (typeof el.click === 'function') el.click(); else el.dispatchEvent(new MouseEvent('click', o));
  }
  /* ---------- kết nối ---------- */
  async function batDau(r) {
    phong = r; ghiLuu();
    await nap(GOC + 'quanly/vendor/supabase.js', function () { return !!(window.supabase && window.supabase.createClient); });
    if (!sb) sb = window.supabase.createClient(SB, K, { auth: { persistSession: false, autoRefreshToken: false, storageKey: 'gy_dk_auth' } });
    if (kenh) { try { sb.removeChannel(kenh); } catch (e) { } }
    kenh = sb.channel('gydk-' + phong, { config: { broadcast: { self: false } } });
    kenh.on('broadcast', { event: 'lenh' }, function (e) { lenh(e.payload || {}); });
    kenh.on('broadcast', { event: 'rtc2' }, function (e) { nhanRtc(e.payload || {}); });
    kenh.subscribe(function (st) { if (st === 'SUBSCRIBED') { trangThai(true); veHop(); } else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') veHop('Chưa kết nối được máy chủ – kiểm tra mạng rồi thử lại.'); });
  }
  setInterval(function () { if (kenh) { trangThai(); if (phong && Date.now() - (dtCuoi || 0) < HAN) ghiLuu(); } }, 800);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') trangThai(true); });
  addEventListener('resize', function () { sigCu = ''; });
  function ngat() { try { localStorage.removeItem(LUU); } catch (e) { } if (kenh) { kenh.send({ type: 'broadcast', event: 'ngat', payload: {} }); try { sb.removeChannel(kenh); } catch (e) { } } kenh = null; phong = null; noi = false; dong(); say('Đã ngắt điện thoại', 1500); }

  /* ---------- hộp mã QR ---------- */
  var CSS = '#gyDk{position:fixed;inset:0;z-index:2147483000;background:rgba(20,35,45,.45);display:flex;align-items:center;justify-content:center;padding:16px;font:15px/1.5 "Be Vietnam Pro",system-ui,sans-serif;color:#24383f}' +
    '#gyDk .h{width:min(420px,100%);background:#FBF8F2;border-radius:18px;padding:20px;box-shadow:0 14px 44px rgba(0,0,0,.3);text-align:center}' +
    '#gyDk h3{margin:0 0 4px;font:700 19px Lora,Georgia,serif;color:#2a5d76}#gyDk p{margin:4px 0;color:#5d6d72;font-size:13.5px}' +
    '#gyDk .qr{display:inline-block;background:#fff;padding:10px;border-radius:14px;border:1px solid #e3dccd;margin:10px 0}#gyDk .qr img{display:block;width:220px;height:220px;image-rendering:pixelated}' +
    '#gyDk .lk{font:600 12.5px ui-monospace,Menlo,monospace;word-break:break-all;color:#2a5d76;background:#eef3f4;border-radius:8px;padding:6px 8px}' +
    '#gyDk .tt{margin:10px 0 0;font-weight:600}#gyDk .tt.ok{color:#2f7d4f}#gyDk .tt.loi{color:#b23a2e}' +
    '#gyDk .n{display:flex;gap:8px;justify-content:center;margin-top:14px;flex-wrap:wrap}#gyDk button{border:0;border-radius:999px;padding:9px 16px;font:600 14px inherit;cursor:pointer;background:#e9e3d6;color:#2c3a40}#gyDk button.c{background:#2a5d76;color:#fff}';
  function dong() { var d = document.getElementById('gyDk'); if (d) d.remove(); }
  function veHop(loi) {
    var d = document.getElementById('gyDk'); if (!d) return;
    var qr = '';
    try { var q = window.qrcode(0, 'M'); q.addData(linkDt()); q.make(); qr = q.createDataURL(6, 2); } catch (e) { }
    var tt = loi ? '<p class="tt loi">' + esc(loi) + '</p>' : noi ? '<p class="tt ok">✓ Điện thoại đã nối</p>' : kenh ? '<p class="tt">Đang chờ điện thoại quét mã…</p>' : '<p class="tt">Đang kết nối…</p>';
    d.innerHTML = '<div class="h"><h3>📱 Điều khiển bằng điện thoại</h3><p>Mở Camera trên iPhone, quét mã để mở bảng điều khiển.</p>' +
      (qr ? '<div class="qr"><img alt="Mã QR" src="' + qr + '"></div>' : '') + '<div class="lk">' + esc(linkDt()) + '</div>' + tt +
      '<p>Nối 1 lần dùng cả buổi: mở bài khác trên máy này vẫn giữ kết nối (12 giờ).</p>' +
      (phong ? '<div class="n" style="margin-bottom:10px">' + (LUONG ? '<button data-cs-dung>⏹ Dừng chia sẻ màn hình</button>' : '<button class="c" data-cs>📺 Chia sẻ màn hình lên điện thoại</button>') + '</div>' : '') + '<div class="n"><button data-moi>Đổi mã mới</button>' + (phong ? '<button data-ngat>Ngắt kết nối</button>' : '') + '<button class="c" data-x>Xong</button></div></div>';
  }
  async function mo() {
    khoaAm();
    var d = document.getElementById('gyDk');
    if (!d) { if (!document.getElementById('gyDkCss')) { var st = document.createElement('style'); st.id = 'gyDkCss'; st.textContent = CSS; document.head.appendChild(st); } d = document.createElement('div'); d.id = 'gyDk'; document.body.appendChild(d);
      d.addEventListener('click', function (e) {
        if (e.target === d || e.target.hasAttribute('data-x')) return dong();
        if (e.target.hasAttribute('data-ngat')) return ngat();
        if (e.target.hasAttribute('data-cs')) return chiaSe();
        if (e.target.hasAttribute('data-cs-dung')) return dungChiaSe();
        if (e.target.hasAttribute('data-moi')) { noi = false; batDau(maMoi()).catch(function (x) { veHop('Chưa kết nối được: ' + x.message); }); veHop(); }
      }); }
    try {
      await nap(GOC + 'vendor/qrcode.js', function () { return !!window.qrcode; });
      if (!phong) { var o = docLuu(); await batDau(o ? o.r : maMoi()); }
      veHop();
    } catch (e) { veHop('Chưa kết nối được: ' + (e.message || e)); }
  }
  window.GYDk = { mo: mo, tuNoi: function () { var o = docLuu(); if (o && !phong) batDau(o.r).catch(function () { }); } };
})();
