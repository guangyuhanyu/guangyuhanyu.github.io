/* =========================================================
   Guangyu Hanyu · Thầy tự sửa trang bài giảng (gắn vào mọi bộ sách q1–q6, h1–h6, nhapmon)
   A. Chế độ "Thầy sửa": bấm vào chữ trên trang → gõ lại → Lưu (bảng bai_sua). Học viên thấy bản đã sửa ngay.
   B. Khung "Thầy dặn" đầu mỗi bài (bảng bai_dan).
   C. Dải thông báo trên trang bài giảng (cai_dat 'bai_tb', soạn ở web quản lý → Nội dung web).
   Chỉ máy đã đăng nhập web quản lý (localStorage 'gyq_auth', cùng trang guangyuhanyu.github.io) mới thấy nút ✏️.
   ========================================================= */
/* chân trang (Zalo, email) cho mọi trang bài */
(function(){try{if(window.__gyChanTrangInit){window.__gyChanTrangInit();return;}if(document.getElementById('gy-chan-trang-js'))return;var s=document.createElement('script');s.id='gy-chan-trang-js';s.src='https://guangyuhanyu.github.io/tai-nguyen/js/gy-chan-trang.js?v=19';s.defer=true;(document.head||document.documentElement).appendChild(s);}catch(e){}})();
(function () {
  if (document.getElementById('code') && document.getElementById('go')) return;          // màn hình nhập mã (bài chưa mở khoá)
  if (document.getElementById('gy-thay-goc')) return;                                      // đã chạy trên trang này
  var seg = location.pathname.split('/').filter(Boolean), khoa = (seg[0] || '').toLowerCase(), trang = seg.slice(1).join('/') || 'index.html';
  if (!/^(q[1-9]|h[1-9]|nhapmon)$/.test(khoa)) return;
  var dau = document.createElement('meta'); dau.id = 'gy-thay-goc'; (document.head || document.documentElement).appendChild(dau);
  var SB = 'https://tifzrefqfygavobfjysi.supabase.co', K = 'sb_publishable_PS5aOpMFzG8tC25KC5yFMg_XZFV1uli';
  var D = { tb: null, dan: null, sua: [] }, GOC = new WeakMap(), SUA = false;
  var TEN_BO = { q1: 'Quyển 1', q2: 'Quyển 2', q3: 'Quyển 3', q4: 'Quyển 4', q5: 'Quyển 5', q6: 'Quyển 6', h1: 'HSK 1', h2: 'HSK 2', h3: 'HSK 3', h4: 'HSK 4', h5: 'HSK 5', nhapmon: 'Nhập môn' };

  function e(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  /* chữ thường → HTML an toàn: xuống dòng, link, video, file nghe */
  function chuHTML(t) {
    return e(t).split(/\n/).map(function (dong) {
      return dong.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(https?:\/\/[^\s<]+)/g, function (u) {
        var uu = u.replace(/&amp;/g, '&');
        if (/\.(mp3|m4a|wav|ogg)(\?|$)/i.test(uu)) return '<audio controls preload="none" src="' + e(uu) + '" style="width:100%;max-width:420px;vertical-align:middle"></audio>';
        if (/youtu\.?be/i.test(uu)) return '<a href="' + e(uu) + '" target="_blank" rel="noopener">▶ Xem video</a>';
        if (/drive\.google\.com/i.test(uu)) return '<a href="' + e(uu) + '" target="_blank" rel="noopener">📎 Mở tài liệu</a>';
        return '<a href="' + e(uu) + '" target="_blank" rel="noopener">' + u + '</a>';
      });
    }).join('<br>');
  }
  function goi(ham, body) {
    return fetch(SB + '/rest/v1/rpc/' + ham, { method: 'POST', headers: { apikey: K, Authorization: 'Bearer ' + K, 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then(function (r) { return r.ok ? r.json() : null; });
  }

  /* ---------- Thầy đăng nhập? (phiên của web quản lý) ---------- */
  function phien() { try { var s = JSON.parse(localStorage.getItem('gyq_auth') || 'null'); return s && s.refresh_token ? s : null; } catch (x) { return null; } }
  /* Lấy token qua thư viện Supabase dùng chung khoá 'gyq_auth' (có khoá liên tab) — KHÔNG tự gọi refresh_token,
     vì làm mới ngoài thư viện sẽ đụng với web quản lý đang mở và làm Thầy bị đăng xuất. */
  var SBC = null;
  function napSB() {
    if (window.supabase && window.supabase.createClient) return Promise.resolve();
    return new Promise(function (ok, loi) { var t = document.createElement('script'); t.src = 'https://guangyuhanyu.github.io/quanly/vendor/supabase.js'; t.onload = ok; t.onerror = loi; document.head.appendChild(t); });
  }
  function token() {
    if (!phien()) return Promise.resolve(null);
    return napSB().then(function () {
      if (!SBC) SBC = window.supabase.createClient(SB, K, { auth: { persistSession: true, autoRefreshToken: false, detectSessionInUrl: false, storageKey: 'gyq_auth' } });
      return SBC.auth.getSession();
    }).then(function (r) { var ss = r && r.data && r.data.session; return ss ? ss.access_token : null; }).catch(function () { return null; });
  }
  function rest(method, path, body, extra) {
    return token().then(function (tk) {
      if (!tk) throw new Error('Thầy mở web quản lý và đăng nhập lại giúp em');
      var h = { apikey: K, Authorization: 'Bearer ' + tk, 'Content-Type': 'application/json', Prefer: 'return=representation' + (extra || '') };
      return fetch(SB + '/rest/v1/' + path, { method: method, headers: h, body: body ? JSON.stringify(body) : undefined }).then(function (r) {
        if (!r.ok) return r.text().then(function (t) { throw new Error(t || r.status); });
        return r.status === 204 ? null : r.json();
      });
    });
  }

  /* ---------- A. áp các chỗ đã sửa ---------- */
  function map() { var m = {}; D.sua.forEach(function (x) { m[x.goc] = x.moi; }); return m; }
  function boQua(n) { var p = n.parentNode; return !p || /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|INPUT)$/.test(p.nodeName) || (p.closest && p.closest('#gy-thay-ui,.gy-thay-hop,#gy-tb,#gy-dan')); }
  function apNut(n, m) {
    if (boQua(n)) return;
    var goc = GOC.has(n) ? GOC.get(n) : n.nodeValue, t = goc.trim(); if (!t) return;
    if (Object.prototype.hasOwnProperty.call(m, t)) {
      var moi = goc.replace(t, m[t]); if (n.nodeValue !== moi) { GOC.set(n, goc); n.nodeValue = moi; }
    } else if (GOC.has(n)) { n.nodeValue = GOC.get(n); GOC.delete(n); }
  }
  function apTatCa(goc) {
    if (!document.body) return; var m = map(), it = document.createTreeWalker(goc || document.body, 4), n;
    while ((n = it.nextNode())) apNut(n, m);
  }
  var hen = null;
  new MutationObserver(function (ds) {
    if (!D.sua.length) return; clearTimeout(hen);
    hen = setTimeout(function () { ds.forEach(function (d) { d.addedNodes && d.addedNodes.forEach(function (n) { if (n.nodeType === 3) apNut(n, map()); else if (n.nodeType === 1) apTatCa(n); }); if (d.type === 'characterData' && d.target.nodeType === 3 && !GOC.has(d.target)) apNut(d.target, map()); }); }, 30);
  }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });

  /* ---------- giao diện ---------- */
  var css = document.createElement('style');
  css.textContent = '#gy-tb{position:relative;z-index:40;background:#425961;color:#F9F3E3;font:500 14px/1.5 "Be Vietnam Pro",system-ui,sans-serif;padding:8px 44px 8px 16px;text-align:center}#gy-tb a{color:#F5D77A}#gy-tb .x{position:absolute;right:8px;top:50%;transform:translateY(-50%);background:none;border:0;color:#F9F3E3;font-size:20px;cursor:pointer;line-height:1}#gy-tb .tb+.tb{margin-top:4px;padding-top:4px;border-top:1px solid rgba(255,255,255,.18)}'
    + '#gy-dan{max-width:1100px;margin:14px auto;background:#FFFCF4;border:1px solid #E6DCC0;border-left:4px solid #CF3D2F;border-radius:12px;padding:12px 16px;font:400 15px/1.65 "Be Vietnam Pro",system-ui,sans-serif;color:#2f3d44;box-shadow:0 2px 10px rgba(66,89,97,.08);position:relative;z-index:5}#gy-dan.gon .nd{display:none}#gy-dan h4 .gon-nut{float:right;border:0;background:none;color:#5D6F73;font:500 12.5px "Be Vietnam Pro",system-ui,sans-serif;cursor:pointer}body.gy-toan-man #gy-dan,body.gy-toan-man #gy-tb{display:none}#gy-dan h4{margin:0 0 4px;font:700 15px "Lora",Georgia,serif;color:#8E2C22}#gy-dan a{color:#8E2C22}'
    + '#gy-thay-ui{position:fixed;left:14px;bottom:14px;z-index:2147483000;font:500 14px "Be Vietnam Pro",system-ui,sans-serif}#gy-thay-ui .nut-tron{width:48px;height:48px;border-radius:50%;border:0;background:#8E2C22;color:#fff;font-size:21px;box-shadow:0 6px 18px rgba(0,0,0,.25);cursor:pointer}#gy-thay-ui .menu{position:absolute;left:0;bottom:58px;background:#FFFCF4;border:1px solid #E6DCC0;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.18);padding:6px;min-width:230px;display:none}#gy-thay-ui.mo .menu{display:block}#gy-thay-ui .menu button{display:block;width:100%;text-align:left;border:0;background:none;padding:9px 12px;border-radius:8px;font:inherit;color:#2f3d44;cursor:pointer}#gy-thay-ui .menu button:hover{background:#F1EAD6}'
    + '#gy-sua-thanh{position:fixed;top:0;left:0;right:0;z-index:2147483000;background:#CF3D2F;color:#fff;text-align:center;font:600 14px "Be Vietnam Pro",system-ui,sans-serif;padding:8px}#gy-sua-thanh button{margin-left:10px;border:0;border-radius:999px;padding:3px 12px;background:#fff;color:#8E2C22;font:inherit;cursor:pointer}'
    + 'body.gy-dang-sua *:not(#gy-thay-ui):not(#gy-thay-ui *):not(#gy-sua-thanh):not(#gy-sua-thanh *):hover{outline:1.5px dashed #CF3D2F;outline-offset:1px;cursor:text}'
    + '.gy-thay-nen{position:fixed;inset:0;z-index:2147483600;background:rgba(30,40,45,.5);display:flex;align-items:center;justify-content:center;padding:16px}.gy-thay-hop{background:#FFFCF4;border-radius:16px;max-width:560px;width:100%;max-height:90vh;overflow:auto;padding:18px 20px;font:400 14.5px/1.5 "Be Vietnam Pro",system-ui,sans-serif;color:#2f3d44;box-shadow:0 20px 50px rgba(0,0,0,.3)}.gy-thay-hop h3{margin:0 0 10px;font:700 18px "Lora",Georgia,serif;color:#5E1F0B}.gy-thay-hop label{display:block;font-size:12.5px;font-weight:600;color:#5D6F73;margin:10px 0 4px}.gy-thay-hop textarea,.gy-thay-hop input[type=text]{width:100%;box-sizing:border-box;font:16px/1.5 "Be Vietnam Pro","Noto Sans SC",system-ui,sans-serif;padding:8px 10px;border:1px solid #D6C997;border-radius:8px;background:#fff}.gy-thay-hop .goc{background:#F1EAD6;border-radius:8px;padding:8px 10px;font-size:16px;white-space:pre-wrap}.gy-thay-hop .hang{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;margin-top:14px}.gy-thay-hop .hang button{border:1px solid #D6C997;background:#fff;border-radius:999px;padding:7px 16px;font:600 14px "Be Vietnam Pro",system-ui,sans-serif;cursor:pointer;color:#2f3d44}.gy-thay-hop .hang .chinh{background:#8E2C22;border-color:#8E2C22;color:#fff}.gy-thay-hop .hang .trai{margin-right:auto;color:#8E2C22}.gy-thay-hop .mo{color:#5D6F73;font-size:12.5px}.gy-thay-hop .dong{display:flex;gap:8px;align-items:flex-start;padding:8px 0;border-top:1px dashed #E3D6B4}.gy-thay-hop .dong div{flex:1}.gy-thay-hop .dong s{color:#8A9A9F}.gy-thay-hop .chon{display:flex;gap:14px;font-size:14px}.gy-thay-hop .chon label{display:flex;gap:5px;align-items:center;margin:0;font-weight:500;color:#2f3d44}';
  (document.head || document.documentElement).appendChild(css);

  function hop(html, khiMo) {
    var n = document.createElement('div'); n.className = 'gy-thay-nen'; n.innerHTML = '<div class="gy-thay-hop">' + html + '</div>';
    n.addEventListener('click', function (ev) { if (ev.target === n || (ev.target.closest && ev.target.closest('[data-dong]'))) n.remove(); });
    document.body.appendChild(n); if (khiMo) khiMo(n); return n;
  }
  function bao(t) { var b = document.createElement('div'); b.textContent = t; b.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483647;background:#2f3d44;color:#fff;padding:9px 18px;border-radius:999px;font:500 14px "Be Vietnam Pro",system-ui,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.25)'; document.body.appendChild(b); setTimeout(function () { b.remove(); }, 2600); }

  /* ---------- C. thông báo ---------- */
  function homNay() { var d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); }
  function veTB() {
    var old = document.getElementById('gy-tb'); if (old) old.remove();
    var ds = ((D.tb && D.tb.ds) || []).filter(function (x) { var h = homNay(); return x.bat !== false && x.chu && (!x.bo || x.bo === '*' || x.bo === khoa) && (!x.tu || x.tu <= h) && (!x.den || x.den >= h); });
    if (!ds.length) return;
    var khoaX = 'gy-tb-x-' + ds.map(function (x) { return x.id; }).join('.') + '-' + homNay();
    try { if (localStorage.getItem(khoaX)) return; } catch (x) { }
    var n = document.createElement('div'); n.id = 'gy-tb';
    n.innerHTML = ds.map(function (x) { return '<div class="tb">📣 ' + chuHTML(x.chu) + '</div>'; }).join('') + '<button class="x" aria-label="Đóng">×</button>';
    n.querySelector('.x').onclick = function () { n.remove(); try { localStorage.setItem(khoaX, '1'); } catch (x) { } };
    document.body.insertBefore(n, document.body.firstChild);
  }
  /* ---------- B. Thầy dặn ---------- */
  function choDan() {
    var c = document.querySelector('main, .container, .wrap, .page, #app, article');
    var h = document.querySelector('header, .hero, .top, .head');
    return { cha: c || document.body, sau: (!c && h && h.parentNode === document.body) ? h : null };
  }
  function veDan() {
    var old = document.getElementById('gy-dan'); if (old) old.remove();
    if (!D.dan) return;
    var kGon = 'gy-dan-gon-' + khoa + '/' + trang, gon = false; try { gon = localStorage.getItem(kGon) === '1'; } catch (x) { }
    var n = document.createElement('section'); n.id = 'gy-dan'; if (gon) n.className = 'gon';
    n.innerHTML = '<h4>📝 Thầy dặn <button type="button" class="gon-nut" aria-label="Thu gọn">' + (gon ? 'Mở ▾' : 'Thu gọn ▴') + '</button></h4><div class="nd">' + chuHTML(D.dan) + '</div>';
    n.querySelector('.gon-nut').onclick = function () { var g = !n.classList.contains('gon'); n.classList.toggle('gon', g); this.textContent = g ? 'Mở ▾' : 'Thu gọn ▴'; try { localStorage.setItem(kGon, g ? '1' : ''); } catch (x) { } };
    var v = choDan(); if (v.sau) v.sau.insertAdjacentElement('afterend', n); else v.cha.insertBefore(n, v.cha.firstChild);
  }

  /* ---------- tải dữ liệu ---------- */
  function tai() {
    return goi('bai_noi_dung', { p_khoa: khoa, p_trang: trang }).then(function (d) {
      if (!d) return; D.tb = d.tb || null; D.dan = d.dan || null; D.sua = d.sua || [];
      veTB(); veDan(); if (D.sua.length) apTatCa();
    }).catch(function () { });
  }

  /* ---------- công cụ của Thầy ---------- */
  function ui() {
    if (!phien() || document.getElementById('gy-thay-ui')) return;
    var u = document.createElement('div'); u.id = 'gy-thay-ui';
    u.innerHTML = '<div class="menu"><button data-a="sua">✏️ Sửa chữ trên trang</button><button data-a="dan">📝 Thầy dặn bài này</button><button data-a="ds">📋 Các chỗ đã sửa</button><button data-a="an">🙈 Ẩn nút này (tải lại trang để hiện)</button></div><button class="nut-tron" title="Công cụ của Thầy">✏️</button>';
    u.querySelector('.nut-tron').onclick = function () { u.classList.toggle('mo'); };
    u.querySelector('.menu').onclick = function (ev) {
      var a = ev.target.closest('[data-a]'); if (!a) return; u.classList.remove('mo');
      if (a.dataset.a === 'sua') batSua(!SUA); else if (a.dataset.a === 'dan') suaDan(); else if (a.dataset.a === 'ds') dsSua(); else u.remove();
    };
    document.body.appendChild(u);
  }
  function batSua(on) {
    SUA = on; document.body.classList.toggle('gy-dang-sua', on);
    var t = document.getElementById('gy-sua-thanh'); if (t) t.remove();
    if (on) { t = document.createElement('div'); t.id = 'gy-sua-thanh'; t.innerHTML = '✏️ Đang sửa: bấm vào chữ muốn sửa <button>Xong</button>'; t.querySelector('button').onclick = function () { batSua(false); }; document.body.appendChild(t); }
  }
  function nutChu(ev) {
    var n = null;
    if (document.caretRangeFromPoint) { var r = document.caretRangeFromPoint(ev.clientX, ev.clientY); if (r && r.startContainer.nodeType === 3) n = r.startContainer; }
    else if (document.caretPositionFromPoint) { var p = document.caretPositionFromPoint(ev.clientX, ev.clientY); if (p && p.offsetNode.nodeType === 3) n = p.offsetNode; }
    if (!n || !n.nodeValue.trim() || !ev.target.contains(n)) {
      var it = document.createTreeWalker(ev.target, 4), x; n = null; while ((x = it.nextNode())) { if (x.nodeValue.trim()) { n = x; break; } }
    }
    return n && !boQua(n) ? n : null;
  }
  document.addEventListener('click', function (ev) {
    if (!SUA || (ev.target.closest && ev.target.closest('#gy-thay-ui,#gy-sua-thanh,.gy-thay-nen'))) return;
    ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation();
    var n = nutChu(ev); if (!n) { bao('Chỗ này không có chữ để sửa'); return; }
    suaChu(n);
  }, true);
  ['mousedown', 'pointerdown', 'touchstart', 'keydown'].forEach(function (t) { document.addEventListener(t, function (ev) { if (SUA && !(ev.target.closest && ev.target.closest('#gy-thay-ui,#gy-sua-thanh,.gy-thay-nen'))) { if (t !== 'touchstart') ev.preventDefault(); ev.stopPropagation(); } }, true); });

  function suaChu(n) {
    var goc = (GOC.has(n) ? GOC.get(n) : n.nodeValue).trim(), cu = D.sua.filter(function (x) { return x.goc === goc; })[0], hien = n.nodeValue.trim();
    hop('<h3>✏️ Sửa chữ</h3><label>Chữ gốc</label><div class="goc">' + e(goc) + '</div>'
      + '<label>Sửa thành</label><textarea rows="3" data-moi>' + e(hien) + '</textarea>'
      + '<label>Áp dụng cho</label><div class="chon"><label><input type="radio" name="pv" value="trang" ' + (!cu || !cu.ca_bo ? 'checked' : '') + '> Chỉ bài này</label><label><input type="radio" name="pv" value="bo" ' + (cu && cu.ca_bo ? 'checked' : '') + '> Cả ' + e(TEN_BO[khoa] || khoa) + '</label></div>'
      + '<p class="mo">Mọi chỗ trên trang có đúng đoạn chữ gốc này đều được sửa theo.</p>'
      + '<div class="hang">' + (cu ? '<button class="trai" data-bo>↩ Về chữ gốc</button>' : '') + '<button data-dong>Huỷ</button><button class="chinh" data-luu>Lưu</button></div>', function (h) {
        var ta = h.querySelector('[data-moi]'); ta.focus(); ta.select();
        h.querySelector('[data-luu]').onclick = function () {
          var moi = ta.value.trim(); if (!moi) { bao('Chữ mới đang trống'); return; }
          if (moi === goc && !cu) { h.remove(); return; }
          var tr = h.querySelector('[name=pv]:checked').value === 'bo' ? '*' : trang;
          var lam = cu && (cu.ca_bo ? '*' : trang) !== tr ? rest('DELETE', 'bai_sua?id=eq.' + cu.id) : Promise.resolve();
          lam.then(function () { return rest('POST', 'bai_sua?on_conflict=khoa,trang,goc', { khoa: khoa, trang: tr, goc: goc, moi: moi, cap_nhat: new Date().toISOString() }, ',resolution=merge-duplicates'); })
            .then(function (r) { var x = r && r[0]; D.sua = D.sua.filter(function (y) { return y.goc !== goc; }); if (x) D.sua.push({ id: x.id, goc: x.goc, moi: x.moi, ca_bo: x.trang === '*' }); apTatCa(); h.remove(); bao('Đã lưu ✓ Học viên thấy ngay'); })
            .catch(function (er) { bao('Chưa lưu được: ' + er.message); });
        };
        var b = h.querySelector('[data-bo]'); if (b) b.onclick = function () { boSua(cu.id).then(function () { h.remove(); }); };
      });
  }
  function boSua(id) {
    return rest('DELETE', 'bai_sua?id=eq.' + id).then(function () { D.sua = D.sua.filter(function (y) { return y.id !== id; }); apTatCa(); bao('Đã về chữ gốc ✓'); })
      .catch(function (er) { bao('Chưa bỏ được: ' + er.message); });
  }
  function dsSua() {
    hop('<h3>📋 Các chỗ đã sửa</h3>' + (D.sua.length ? D.sua.map(function (x) { return '<div class="dong"><div><s>' + e(x.goc) + '</s><br>→ <b>' + e(x.moi) + '</b><br><span class="mo">' + (x.ca_bo ? 'Cả ' + e(TEN_BO[khoa] || khoa) : 'Chỉ bài này') + '</span></div><button data-bo="' + x.id + '" style="border:1px solid #D6C997;background:#fff;border-radius:999px;padding:4px 12px;cursor:pointer">↩ Bỏ</button></div>'; }).join('') : '<p class="mo">Trang này chưa có chỗ nào Thầy sửa.</p>')
      + '<div class="hang"><button data-dong>Đóng</button></div>', function (h) {
        h.addEventListener('click', function (ev) { var b = ev.target.closest('[data-bo]'); if (!b) return; boSua(Number(b.dataset.bo)).then(function () { h.remove(); dsSua(); }); });
      });
  }
  function suaDan() {
    hop('<h3>📝 Thầy dặn · ' + e(TEN_BO[khoa] || khoa) + '</h3><p class="mo" style="margin:0">Hiện trong khung đầu bài cho học viên. Dán link video YouTube, file nghe .mp3 hoặc Google Drive là tự thành nút. Viết **chữ** để in đậm.</p>'
      + '<textarea rows="7" data-dan placeholder="VD: Bài này các bạn chú ý phân biệt 二 và 两. Xem thêm video: https://youtu.be/...">' + e(D.dan || '') + '</textarea>'
      + '<div class="hang">' + (D.dan ? '<button class="trai" data-xoa>Xoá lời dặn</button>' : '') + '<button data-dong>Huỷ</button><button class="chinh" data-luu>Lưu</button></div>', function (h) {
        var ta = h.querySelector('[data-dan]'); ta.focus();
        function luu(nd) {
          return rest('POST', 'bai_dan?on_conflict=khoa,trang', { khoa: khoa, trang: trang, html: nd, bat: true, cap_nhat: new Date().toISOString() }, ',resolution=merge-duplicates')
            .then(function () { D.dan = nd || null; veDan(); h.remove(); bao(nd ? 'Đã lưu lời dặn ✓' : 'Đã xoá lời dặn ✓'); }).catch(function (er) { bao('Chưa lưu được: ' + er.message); });
        }
        h.querySelector('[data-luu]').onclick = function () { luu(ta.value.trim()); };
        var x = h.querySelector('[data-xoa]'); if (x) x.onclick = function () { luu(''); };
      });
  }

  /* toàn màn hình (đang trình chiếu) thì ẩn khung dặn + thông báo */
  document.addEventListener('fullscreenchange', function () { document.body.classList.toggle('gy-toan-man', !!document.fullscreenElement); });
  document.addEventListener('webkitfullscreenchange', function () { document.body.classList.toggle('gy-toan-man', !!document.webkitFullscreenElement); });
  function batDau() { tai(); ui(); }
  if (document.body) batDau(); else document.addEventListener('DOMContentLoaded', batDau);
})();
