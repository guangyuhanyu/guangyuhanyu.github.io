/* =========================================================
   Guangyu Hanyu · Bút ghi chú vẽ đè lên trang bài giảng + mở nhanh Bảng trắng
   (cùng bộ màu, phím tắt với Thư viện sách)
   B bút · H dạ quang · E tẩy · 1–6 màu · [ ] cỡ nét · Z hoàn tác · ⇧Z làm lại · X xoá hết
   ⇧N tự xoá ↔ giữ lại · W bảng trắng · Esc tắt bút
   ========================================================= */
(function () {
  if (document.getElementById('gyg-goc')) return;
  var dau = document.createElement('meta'); dau.id = 'gyg-goc'; (document.head || document.documentElement).appendChild(dau);
  var PENS = [['#2b2b2b', '墨 Mực'], ['#b7312c', '朱砂 Chu sa'], ['#2e4e7e', '黛蓝 Chàm'], ['#3a7d5c', '松绿 Xanh tùng'], ['#b5651d', '赭石 Đất son'], ['#6b3f69', '紫檀 Tử đàn']];
  var HLS = [['#f2c94c', '缃黄 Vàng'], ['#f19790', '桃粉 Hồng đào'], ['#8fc1c7', '天青 Thiên thanh'], ['#a8c97f', '柳绿 Lá liễu']];
  var SIZES = { pen: [2, 3, 5, 8, 12], hl: [14, 20, 28, 40], er: [12, 24, 40, 70] };
  var TOOLS = [['pen', '✎', 'B', 'Bút'], ['hl', '▬', 'H', 'Bút dạ quang'], ['er', '⌫', 'E', 'Tẩy']];
  var S = { bat: false, tool: 'pen', pen: 1, hl: 0, si: { pen: 1, hl: 1, er: 1 }, draft: true };
  try { var luu = JSON.parse(localStorage.getItem('gyg-cai') || 'null'); if (luu) { S.pen = luu.pen || 0; S.hl = luu.hl || 0; S.si = luu.si || S.si; S.draft = luu.draft !== false; } } catch (x) { }
  function luuCai() { try { localStorage.setItem('gyg-cai', JSON.stringify({ pen: S.pen, hl: S.hl, si: S.si, draft: S.draft })); } catch (x) { } }
  var NET = [], BO = [], dang = null;        // nét theo toạ độ trang (cuộn theo trang)

  var css = document.createElement('style');
  css.textContent = '#gyg-cv{position:fixed;inset:0;width:100vw;height:100vh;z-index:2147482000;pointer-events:none;touch-action:none}#gyg-cv.ve{pointer-events:auto;cursor:crosshair}'
    + '#gyg-bar{position:fixed;left:50%;top:10px;transform:translateX(-50%);display:none;align-items:center;gap:4px;background:#fffaf0;border:1px solid #e3d6b4;border-radius:14px;padding:6px 8px;box-shadow:0 4px 18px rgba(80,50,20,.14);z-index:2147482100;font:13px "Be Vietnam Pro",system-ui,sans-serif;user-select:none;-webkit-user-select:none}#gyg-bar.hien{display:flex}'
    + '#gyg-bar .tb{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:42px;height:44px;padding:0 4px;border:0;background:none;border-radius:9px;cursor:pointer;color:#4a4339;font:inherit}#gyg-bar .tb:hover{background:#f4eee2}#gyg-bar .tb.on{background:#f7e3df;color:#b7312c}'
    + '#gyg-bar .tb b{font-size:18px;font-weight:500;line-height:1.1;font-family:"Kaiti SC","STKaiti","Songti SC","Noto Serif CJK SC",serif}#gyg-bar .tb i{font-style:normal;font-size:10px;color:#9b9284;border:1px solid #ddd5c5;border-radius:4px;padding:0 4px;margin-top:3px;line-height:14px}#gyg-bar .tb.on i{border-color:#e7b9b3;color:#c0605a}'
    + '#gyg-bar .sep{width:1px;height:30px;background:#e3d6b4;margin:0 3px}#gyg-bar .cols{display:flex;gap:7px;padding:0 4px 8px}#gyg-bar .cdot{width:22px;height:22px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px #cfc6b5;cursor:pointer;position:relative}#gyg-bar .cdot.on{box-shadow:0 0 0 2px #3b352c}#gyg-bar .cdot span{position:absolute;top:22px;left:50%;transform:translateX(-50%);font-size:9.5px;color:#9b9284}#gyg-bar .cdot.hl{border-radius:5px;width:26px;height:18px;margin-top:2px}'
    + '#gyg-bar .szv{width:30px;height:30px;display:flex;align-items:center;justify-content:center}#gyg-bar .szv span{display:block;border-radius:50%}'
    + '#gyg-mo{position:fixed;left:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:2147481900;display:flex;flex-direction:column;gap:8px}#gyg-mo button{width:44px;height:44px;border-radius:50%;border:1px solid #e3d6b4;background:#fffaf0;color:#425961;font:500 19px "Kaiti SC","STKaiti","Noto Serif SC",serif;box-shadow:0 4px 14px rgba(0,0,0,.14);cursor:pointer}#gyg-mo button.on{background:#b7312c;border-color:#b7312c;color:#fff}'
    + '#gyg-bt{position:fixed;inset:0;z-index:2147482500;background:#f9f3e3;display:none}#gyg-bt.hien{display:block}#gyg-bt iframe{width:100%;height:100%;border:0}#gyg-bt .dong{position:absolute;right:12px;top:10px;z-index:2;border:0;border-radius:999px;background:#425961;color:#fff;font:600 13px "Be Vietnam Pro",system-ui,sans-serif;padding:7px 14px;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.2)}'
    + 'body.gy-dang-sua #gyg-mo{display:none}#gy-thay-ui{bottom:calc(120px + env(safe-area-inset-bottom,0px))!important}'
    + '@media print{#gyg-cv,#gyg-bar,#gyg-mo,#gyg-bt{display:none!important}}';
  (document.head || document.documentElement).appendChild(css);

  var cv, cx, bar, mo, bt;
  function dung() {
    cv = document.createElement('canvas'); cv.id = 'gyg-cv'; document.body.appendChild(cv); cx = cv.getContext('2d');
    bar = document.createElement('div'); bar.id = 'gyg-bar'; document.body.appendChild(bar);
    mo = document.createElement('div'); mo.id = 'gyg-mo';
    mo.innerHTML = '<button type="button" data-m="ghi" title="Bút ghi chú (B)">✎</button><button type="button" data-m="bt" title="Bảng trắng (W)">板</button>';
    mo.onclick = function (ev) { var b = ev.target.closest('[data-m]'); if (!b) return; if (b.dataset.m === 'ghi') batTat(!S.bat); else moBang(); };
    document.body.appendChild(mo);
    coLai(); addEventListener('resize', coLai); addEventListener('scroll', ve, { passive: true });
    cv.addEventListener('pointerdown', xuong); cv.addEventListener('pointermove', keo); addEventListener('pointerup', len); addEventListener('pointercancel', len);
    veBar();
  }
  function coLai() { var r = devicePixelRatio || 1; cv.width = innerWidth * r; cv.height = innerHeight * r; cx.setTransform(r, 0, 0, r, 0, 0); ve(); }
  function veNet(n) {
    if (!n.d.length) return; var sx = scrollX, sy = scrollY;
    cx.save(); cx.lineCap = 'round'; cx.lineJoin = 'round'; cx.lineWidth = n.w;
    if (n.t === 'hl') { cx.globalAlpha = .38; cx.globalCompositeOperation = 'multiply'; } cx.strokeStyle = n.c;
    cx.beginPath(); cx.moveTo(n.d[0][0] - sx, n.d[0][1] - sy);
    if (n.d.length === 1) cx.lineTo(n.d[0][0] - sx + .1, n.d[0][1] - sy + .1);
    for (var i = 1; i < n.d.length - 1; i++) { var a = n.d[i], b = n.d[i + 1]; cx.quadraticCurveTo(a[0] - sx, a[1] - sy, (a[0] + b[0]) / 2 - sx, (a[1] + b[1]) / 2 - sy); }
    if (n.d.length > 1) { var z = n.d[n.d.length - 1]; cx.lineTo(z[0] - sx, z[1] - sy); }
    cx.stroke(); cx.restore();
  }
  function ve() { if (!cx) return; cx.clearRect(0, 0, innerWidth, innerHeight); NET.forEach(veNet); if (dang && dang.t !== 'er') veNet(dang); }
  function xuong(ev) {
    if (!S.bat) return; ev.preventDefault(); cv.setPointerCapture && cv.setPointerCapture(ev.pointerId);
    var p = [ev.clientX + scrollX, ev.clientY + scrollY];
    if (S.tool === 'er') { dang = { t: 'er', w: SIZES.er[S.si.er] }; tay(p); return; }
    dang = { t: S.tool, c: S.tool === 'hl' ? HLS[S.hl][0] : PENS[S.pen][0], w: SIZES[S.tool][S.si[S.tool]], d: [p], giu: !S.draft }; ve();
  }
  function keo(ev) {
    if (!dang) return; var p = [ev.clientX + scrollX, ev.clientY + scrollY];
    if (dang.t === 'er') { tay(p); return; }
    var l = dang.d[dang.d.length - 1]; if (Math.abs(l[0] - p[0]) + Math.abs(l[1] - p[1]) < 1.5) return;
    if (dang.t === 'hl' && ev.shiftKey) dang.d = [dang.d[0], [p[0], dang.d[0][1]]]; else dang.d.push(p); ve();
  }
  function len() { if (!dang) return; if (dang.t !== 'er' && dang.d.length) { NET.push(dang); BO = []; } dang = null; ve(); }
  function tay(p) {
    var r = (dang && dang.w || 24) / 2, truoc = NET.length;
    NET = NET.filter(function (n) { return !n.d.some(function (q) { return Math.abs(q[0] - p[0]) < r + n.w / 2 && Math.abs(q[1] - p[1]) < r + n.w / 2; }); });
    if (NET.length !== truoc) { BO = []; ve(); }
  }
  function xoaTuXoa() { var t = NET.length; NET = NET.filter(function (n) { return n.giu; }); if (NET.length !== t) ve(); }

  function veBar() {
    var h = '';
    TOOLS.forEach(function (t) { h += '<button class="tb' + (S.tool === t[0] ? ' on' : '') + '" data-t="' + t[0] + '" title="' + t[3] + ' (' + t[2] + ')"><b>' + t[1] + '</b><i>' + t[2] + '</i></button>'; });
    h += '<div class="sep"></div><div class="cols">';
    if (S.tool === 'hl') HLS.forEach(function (c, i) { h += '<div class="cdot hl' + (S.hl === i ? ' on' : '') + '" data-c="' + i + '" title="' + c[1] + ' (' + (i + 1) + ')" style="background:' + c[0] + '"><span>' + (i + 1) + '</span></div>'; });
    else PENS.forEach(function (c, i) { h += '<div class="cdot' + (S.pen === i ? ' on' : '') + '" data-c="' + i + '" title="' + c[1] + ' (' + (i + 1) + ')" style="background:' + c[0] + '"><span>' + (i + 1) + '</span></div>'; });
    h += '</div><div class="sep"></div>';
    var k = S.tool, sz = SIZES[k][S.si[k]], vis = Math.min(26, Math.max(3, k === 'er' ? sz / 3 : sz));
    h += '<button class="tb" data-a="size" title="Cỡ nét – phím [ nhỏ lại, ] to lên"><div class="szv"><span style="width:' + vis + 'px;height:' + vis + 'px;background:' + (k === 'hl' ? HLS[S.hl][0] : k === 'er' ? '#fff;border:1px solid #888' : PENS[S.pen][0]) + '"></span></div><i>[ ]</i></button>';
    h += '<button class="tb' + (S.draft ? '' : ' on') + '" data-a="draft" title="' + (S.draft ? 'Đang TỰ XOÁ: nét mới xoá khi chuyển trang – bấm để GIỮ LẠI (⇧N)' : 'Đang GIỮ LẠI ghi chú – bấm để về tự xoá (⇧N)') + '"><b>' + (S.draft ? '草' : '留') + '</b><i>' + (S.draft ? 'Tự xoá' : 'Giữ lại') + '</i></button>';
    h += '<div class="sep"></div><button class="tb" data-a="undo" title="Hoàn tác (Z)"><b>↶</b><i>Z</i></button><button class="tb" data-a="redo" title="Làm lại (⇧Z)"><b>↷</b><i>⇧Z</i></button><button class="tb" data-a="clear" title="Xoá hết (X)"><b>✕</b><i>X</i></button>';
    h += '<button class="tb" data-a="bt" title="Bảng trắng (W)"><b>板</b><i>W</i></button><button class="tb" data-a="off" title="Tắt bút (Esc)"><b>⏻</b><i>Esc</i></button>';
    bar.innerHTML = h;
  }
  document.addEventListener('click', function (ev) {
    if (!bar || !bar.contains(ev.target)) return;
    var t = ev.target.closest('[data-t]'), c = ev.target.closest('[data-c]'), a = ev.target.closest('[data-a]');
    if (t) chonCu(t.dataset.t); else if (c) chonMau(Number(c.dataset.c)); else if (a) lam(a.dataset.a);
  });
  function chonCu(t) { S.tool = t; if (!S.bat) batTat(true); veBar(); }
  function chonMau(i) { if (S.tool === 'hl') { if (i < HLS.length) S.hl = i; } else { if (i < PENS.length) S.pen = i; if (S.tool === 'er') S.tool = 'pen'; } luuCai(); veBar(); }
  function lam(a) {
    if (a === 'size') { var k = S.tool; S.si[k] = (S.si[k] + 1) % SIZES[k].length; luuCai(); veBar(); }
    else if (a === 'draft') { S.draft = !S.draft; luuCai(); veBar(); }
    else if (a === 'undo') { if (NET.length) { BO.push(NET.pop()); ve(); } }
    else if (a === 'redo') { if (BO.length) { NET.push(BO.pop()); ve(); } }
    else if (a === 'clear') { if (NET.length) { BO = NET.slice().reverse(); NET = []; ve(); } }
    else if (a === 'bt') moBang();
    else if (a === 'off') batTat(false);
  }
  function batTat(on) {
    S.bat = on; cv.classList.toggle('ve', on); bar.classList.toggle('hien', on);
    var b = mo.querySelector('[data-m=ghi]'); b.classList.toggle('on', on);
  }
  function moBang() {
    if (!bt) {
      bt = document.createElement('div'); bt.id = 'gyg-bt';
      bt.innerHTML = '<button class="dong" type="button">✕ Đóng bảng trắng (W)</button><iframe src="https://guangyuhanyu.github.io/bangtrang/" allow="clipboard-read; clipboard-write; fullscreen"></iframe>';
      bt.querySelector('.dong').onclick = function () { bt.classList.remove('hien'); };
      document.body.appendChild(bt);
    }
    bt.classList.toggle('hien'); if (bt.classList.contains('hien')) setTimeout(function () { try { bt.querySelector('iframe').focus(); } catch (x) { } }, 60);
  }

  /* chuyển trang / chuyển slide → xoá nét "tự xoá" */
  addEventListener('keydown', function (ev) {
    if (/^(INPUT|TEXTAREA|SELECT)$/.test((ev.target || {}).nodeName || '') || (ev.target && ev.target.isContentEditable)) return;
    var k = ev.key;
    if (/^(ArrowLeft|ArrowRight|PageUp|PageDown)$/.test(k)) { xoaTuXoa(); return; }
    if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
    if (k === 'w' || k === 'W') { ev.preventDefault(); moBang(); return; }
    if (bt && bt.classList.contains('hien')) return;
    if (k === 'b' || k === 'B') { ev.preventDefault(); chonCu('pen'); return; }
    if (!S.bat) return;
    if (k === 'Escape') { batTat(false); return; }
    var dung = true;
    if (k === 'h' || k === 'H') chonCu('hl'); else if (k === 'e' || k === 'E') chonCu('er');
    else if (/^[1-6]$/.test(k)) chonMau(Number(k) - 1);
    else if (k === '[' || k === ']') { var t = S.tool; S.si[t] = Math.max(0, Math.min(SIZES[t].length - 1, S.si[t] + (k === ']' ? 1 : -1))); luuCai(); veBar(); }
    else if (k === 'z' || k === 'Z') lam(ev.shiftKey ? 'redo' : 'undo');
    else if (k === 'x' || k === 'X') lam('clear');
    else if (k === 'N' && ev.shiftKey) lam('draft');
    else dung = false;
    if (dung) { ev.preventDefault(); ev.stopPropagation(); }
  }, true);
  document.addEventListener('click', function (ev) {
    if (S.bat || !NET.length) return;
    var b = ev.target.closest && ev.target.closest('button,a,[role=tab]'); if (!b || (bar && bar.contains(b)) || (mo && mo.contains(b))) return;
    var t = ((b.getAttribute('aria-label') || '') + ' ' + (b.textContent || '')).trim();
    if (/trước|sau|tiếp|lùi|next|prev|‹|›|◀|▶|Hàng\s*\d|^\d+$/i.test(t)) setTimeout(xoaTuXoa, 30);
  }, true);
  addEventListener('hashchange', xoaTuXoa);

  if (document.body) dung(); else document.addEventListener('DOMContentLoaded', dung);
})();
