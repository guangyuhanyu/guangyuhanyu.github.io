/* Guangyu Hanyu – Bố cục trang trí do Thầy tự chỉnh (kéo, phóng, xoay, ẩn, lật, thay ảnh, chọn chuyển động)
   Dữ liệu: BC[mùa][may|dt][món] = {x,y,s,r,o,l,an,img,cd,tg,mg,lap,giu,z}. z = lớp: >0 nằm trên, <0 nằm dưới (sau chữ), 0 như cũ. Trang chủ chỉ ÁP DỤNG; phần chỉnh nằm ở cuối file (gyChinh.mo()). */
(function () {
  var D = document.documentElement, NS = 'http://www.w3.org/2000/svg', KHO = 'gy_bo_cuc_thu';
  var $ = function (s, g) { return (g || document).querySelector(s); }, $$ = function (s, g) { return [].slice.call((g || document).querySelectorAll(s)); };
  var f2 = function (n) { return Math.round(n * 100) / 100; };
  function doc() { try { return JSON.parse(localStorage.getItem(KHO) || '{}') || {}; } catch (e) { return {}; } }
  var BC = window.GY_BC || doc();
  function mua() { var m = D.dataset.mua || '', c = D.classList; if (m === 'xuan' && c.contains('gy-nguyen')) return 'nguyen'; if (m === 'ha' && c.contains('gy-doan')) return 'doan'; if (m === 'thu' && c.contains('gy-trung')) return 'trung'; if (m === 'dong' && c.contains('gy-noel')) return 'noel'; return m; }
  function may() { return innerWidth < 700 ? 'dt' : 'may'; }
  function bang(tao) { var m = mua(), d = may(); if (tao) { BC[m] = BC[m] || {}; BC[m][d] = BC[m][d] || {}; } return (BC[m] || {})[d] || {}; }

  /* ---------- tìm các món trên trang ---------- */
  var TEN = { 'la-phong': 'Lá phong', 'dn-chi': 'Chỉ ngũ sắc', 'dn-tui': 'Túi thơm', 'dn-tui-do': 'Túi thơm đỏ', '47e718aaf6': 'Cành đào', '0e23fb7298': 'Cành phong', '5c5a406d99': 'Cành thông', '3f6de6a5e5': 'Cành leo mùa hè', 'dn-canh-truc': 'Cành trúc', 'tt-que': 'Cành quế', 'dong-qua': 'Quả thông', 'day-qua': 'Quả thông', 'day-mong': 'Mầm thông',
    'tt-den1': 'Lồng đèn tròn', 'tt-den2': 'Lồng đèn dài', 'nt-den-vang': 'Lồng đèn vàng', 'nt-den-tim': 'Lồng đèn tím', 'nt-den-hong': 'Lồng đèn hồng', 'nt-den-ngoc': 'Lồng đèn ngọc', 'nt-bat': 'Bát bánh trôi', 'nt-vien-trang': 'Viên bánh trắng', 'nt-vien-hong': 'Viên bánh hồng',
    'xt-nhanh-dao': 'Nhành đào', 'xt-hoa-dao': 'Chùm hoa đào', 'xt-hoa-trang': 'Hoa trắng', 'xt-lieu-1': 'Liễu rủ', 'xt-lieu-2': 'Liễu rủ', 'xt-hong': 'Quả hồng', '1d80fd2eeb': 'Đèn bão', '317b6e8120': 'Đèn bão', '8a17a52ff5': 'Chùm quả đỏ', '8408592eb8': 'Lá ngân hạnh',
    'tt-trang': 'Trăng', 'tt-mu-lan': 'Đầu lân', 'f8c0f84302': 'Chim xanh', 'fb3b4c4a1c': 'Chim cổ đỏ', 'b7bb298120': 'Chim vàng', 'dn-banh': 'Chùm bánh ú', 'dn-tui-banh': 'Túi bánh ú', 'dn-ngai': 'Ngải cứu', 'dn-tui-thom': 'Túi thơm', 'dn-thuyen': 'Thuyền rồng', 'xt-cau-tuyet': 'Người tuyết' };
  var BO = /^(day-la-|xt-la-|xt-mo-tuyet|xt-nhu-bang|dong-tuyet|xt-khan|xt-mat|xt-cau-bong|dn-la)/;
  var HTML = [
    ['chuong', 'Phong linh', '#sway'], ['giayT', 'Giấy trái', '#pGT', 'cha'], ['giayP', 'Giấy phải', '#pHSK', 'cha'], ['ban', 'Bàn viết', '#art .desk,.hero .desk'], ['ten', 'Cả tên Thầy', '.hero h1 em.gl'],
    ['enA', 'Én đậu', '.xt-con.en.a'], ['enB', 'Én bay', '.xt-con.en.b'], ['soc', 'Con sóc', '.xt-con.soc'], ['tho', 'Con thỏ', '.tt-tho'], ['phao', 'Chùm pháo', '.tphao'], ['vang', 'Thỏi vàng', '.hero h1 .tu', 'tet'], ['trangto', 'Trăng lớn', '#tt-troi .tr'], ['banhtt', 'Bánh trung thu', '.tt-banh'],
    ['non', 'Nón Noel', '.hero .gl-t::before', 'noel'], ['cay', 'Cây thông', '.hero .gl-t::after', 'noel'], ['tuyetchu', 'Tuyết phủ chữ', '.hero .gl-t::before', 'dong']
  ];
  function hien(e) {   /* món đang có trên trang (kể cả món Thầy vừa ẩn) */
    if (!e) return false; var w = e.closest('.gybc-w'); if (w) e = w.parentNode; for (var i = 0; e && e.nodeType === 1 && e !== document.body; e = e.parentNode, i++) { if (getComputedStyle(e).display === 'none') { if (!i && !w && HTML.some(function (h) { return (bang()[h[0]] || {}).an && e.matches(h[2].split('::')[0]); })) continue; return false; } } return true;
  }
  function tep(im) { var u = im.getAttribute('data-goc') || im.getAttribute('href') || im.getAttribute('src') || ''; if (/^data:/.test(u)) return 'la-phong'; return (im.getAttribute('data-goc') || im.getAttribute('href') || im.getAttribute('src') || '').split('/').pop().replace(/\.\w+(\?.*)?$/, ''); }
  function ruot(w) { return w.firstElementChild.firstElementChild; }
  function gom() {
    var ds = [], dem = {}, sl = {};
    function them(lop, vung, el) {
      var im = el.tagName.toLowerCase() === 'image' ? [el] : $$('image', el); if (!im.length) return; var t = null; for (var i = 0; i < im.length; i++) if (!BO.test(tep(im[i]))) { t = tep(im[i]); break; } if (!t || !hien(el)) return;
      var k = lop + '|' + t; dem[k] = (dem[k] || 0) + 1; ds.push({ key: k + '|' + dem[k], nhom: k, ten: TEN[t] || 'Hình trang trí', vung: vung, kieu: 'svg', el: el });
    }
    function duyet(lop, vung, g) {
      [].slice.call(g.children).forEach(function (c) {
        if (c._w) c = ruot(c._w); else if (c.classList && c.classList.contains('gybc-w')) c = ruot(c);
        var tag = c.tagName.toLowerCase(); if (tag === 'image') return them(lop, vung, c); if (tag !== 'g' && tag !== 'svg') return;
        var n = $$('image', c).length + $$('.gybc-cho', c).reduce(function (t, x) { return t + (x._w ? $$('image', x._w).length : 0); }, 0); if (!n) { if (/noel-dc/.test(c.getAttribute('class') || '') && hien(c)) ds.push({ key: lop + '|noel-dc|1', ten: 'Đồ treo Noel', vung: vung, kieu: 'svg', el: c }); else if (c.matches('.tbr .sw') && hien(c)) { dem.sw = (dem.sw || 0) + 1; ds.push({ key: lop + '|sw|' + dem.sw, ten: ['Lồng đèn', 'Bao lì xì', 'Dây đồng xu', 'Lồng đèn', 'Bao lì xì'][dem.sw - 1] || 'Đồ treo Tết', vung: vung, kieu: 'svg', el: c }); } else if (c.children.length && $('.sw', c)) duyet(lop, vung, c); return; }
        if (n === 1 || c.hasAttribute('transform') || c.matches('.cum,.tan,.lan,.di,.dt,.bd')) them(lop, vung, c); else duyet(lop, vung, c);
      });
    }
    $$('#art svg.branch:not(.gybc-lop)').forEach(function (s) { if (hien(s)) duyet((s.getAttribute('class') || '').replace('branch', '').trim(), 'Cành cây', s); });
    $$('.hero .gl-t svg:not(.gybc-lop)').forEach(function (s) { if (s.parentNode.classList.contains('gl-t') && hien(s) && !s.matches('.hdl')) duyet((s.getAttribute('class') || '').replace(/\s+/g, '-'), 'Tên Thầy', s); });
    $$('#rope>svg:not(.gybc-lop)').forEach(function (s) { if (!s.matches('.line') && hien(s)) duyet(s.getAttribute('class'), 'Dây lời nhắn', s); });
    ds.forEach(function (d) { if (d.nhom) sl[d.nhom] = (sl[d.nhom] || 0) + 1; });
    ds = ds.filter(function (d) { return !(sl[d.nhom] > (/^xtl\|xt-hoa-dao/.test(d.nhom) ? 9 : 7)); });
    HTML.forEach(function (h) {
      var m = mua(), dk = h[3]; if (dk && dk !== 'cha' && dk !== m) return; var gia = h[2].split('::')[1], el = $(h[2].split('::')[0]); if (!el) return; if (dk === 'cha') el = el.closest('.hang') || el; if (!hien(el)) return;
      if (gia && getComputedStyle(el, '::' + gia).display === 'none') return;
      ds.push({ key: h[0], ten: h[1], vung: /en[AB]|soc|tho/.test(h[0]) ? 'Dây lời nhắn' : /ten|phao|vang|non|cay|tuyet/.test(h[0]) ? 'Tên Thầy' : 'Cành cây', kieu: 'css', el: el, gia: gia || '' });
    });
    var ts = {}; ds.forEach(function (d) { var k = d.vung + d.ten; ts[k] = (ts[k] || 0) + 1; }); var ti = {}; ds.forEach(function (d) { var k = d.vung + d.ten; if (ts[k] > 1) { ti[k] = (ti[k] || 0) + 1; d.ten += ' ' + ti[k]; } });
    return ds;
  }

  /* ---------- chuyển động có sẵn: [mốc %, dx, dy (theo chiều cao món), xoay, cỡ ngang, cỡ dọc, đậm] ---------- */
  var CD = {
    dua: { ten: 'Đung đưa', tg: 4, goc: '50% 0%', k: function (m) { return [[0, 0, 0, -7 * m], [50, 0, 0, 7 * m], [100, 0, 0, -7 * m]]; } },
    lac: { ten: 'Lắc lư', tg: 1.6, goc: '50% 100%', k: function (m) { return [[0, 0, 0, 0], [25, 0, 0, -8 * m], [75, 0, 0, 8 * m], [100, 0, 0, 0]]; } },
    nhun: { ten: 'Nhún nhảy', tg: 1.4, goc: '50% 100%', k: function (m) { return [[0, 0, 0, 0, 1 + .1 * m, 1 - .12 * m], [40, 0, -.24 * m, 0, 1 - .05 * m, 1 + .07 * m], [80, 0, 0, 0, 1, 1], [100, 0, 0, 0, 1 + .1 * m, 1 - .12 * m]]; } },
    bong: { ten: 'Bập bềnh', tg: 4, k: function (m) { return [[0, 0, -.08 * m], [50, 0, .08 * m], [100, 0, -.08 * m]]; } },
    xoay: { ten: 'Xoay tròn', tg: 8, deu: 1, k: function () { return [[0, 0, 0, 0], [100, 0, 0, 360]]; } },
    phong: { ten: 'Phập phồng', tg: 2.4, k: function (m) { return [[0], [50, 0, 0, 0, 1 + .13 * m, 1 + .13 * m], [100]]; } },
    sang: { ten: 'Tỏ rồi mờ', tg: 3.5, k: function (m) { return [[0], [50, 0, 0, 0, 1, 1, Math.max(.1, 1 - .5 * m)], [100]]; } },
    roi: { ten: 'Rơi xuống', tg: 1.8, mot: 1, k: function (m) { return [[0, 0, -1.6 * m, 0, 1, 1, 0], [45, 0, .1 * m, 0, 1, 1, 1], [65, 0, -.09 * m], [83, 0, .03 * m], [100]]; } },
    ngang: { ten: 'Bay ngang', tg: 14, deu: 1, k: function (m) { return [[0, -5 * m, 0, 0, 1, 1, 0], [12, -3.8 * m, -.15, 0, 1, 1, 1], [35, -1.5 * m, .2], [60, 1 * m, -.2], [88, 3.8 * m, .1, 0, 1, 1, 1], [100, 5 * m, 0, 0, 1, 1, 0]]; } },
    len: { ten: 'Bay lên', tg: 9, deu: 1, k: function (m) { return [[0, 0, .3, 0, 1, 1, 0], [15, .08, -.2 * m, 3], [50, -.1, -1.4 * m, -3], [80, .08, -2.6 * m, 3, 1, 1, .8], [100, 0, -3.4 * m, 0, 1, 1, 0]]; } }
  };
  var ST = document.createElement('style'); ST.id = 'gybc-css'; document.head.appendChild(ST);
  function so(v, md) { return v == null || isNaN(v) ? md : +v; }
  function khung(ten, c, cao, css) {   /* css: món là phần tử thường → ghép luôn vị trí gốc vào từng mốc */
    var q = CD[c.cd], s = so(c.s, 1), l = c.l ? -1 : 1;
    return '@keyframes ' + ten + '{' + q.k(so(c.mg, 1)).map(function (f) {
      var dx = so(f[1], 0) * cao, dy = so(f[2], 0) * cao, r = so(f[3], 0), a = so(f[4], 1), b = so(f[5], 1), o = so(f[6], 1);
      return f[0] + '%{' + (css ? 'translate:' + f2(so(c.x, 0) + dx) + 'px ' + f2(so(c.y, 0) + dy) + 'px;rotate:' + f2(so(c.r, 0) + r) + 'deg;scale:' + f2(s * a * l) + ' ' + f2(s * b) + ';' : 'transform:translate(' + f2(dx) + 'px,' + f2(dy) + 'px) rotate(' + f2(r) + 'deg) scale(' + f2(a) + ',' + f2(b) + ');') + 'opacity:' + f2(o * (css ? so(c.o, 1) : 1)) + '}';
    }).join('') + '}\n';
  }
  function dungGoc(el) { try { el.getAnimations({ subtree: true }).forEach(function (a) { if (a.effect && a.effect.target && a.effect.target.classList && a.effect.target.classList.contains('gybc-cd')) return; var t = a.effect.getComputedTiming(); if (t.iterations === Infinity) a.cancel(); else a.finish(); }); } catch (e) { } }
  /* cho chuyển động gốc (CSS) của mọi món chạy lại từ đầu */
  function hoiGoc() { DS.forEach(function (d) { if (!daDung.has(d.el)) return; daDung.delete(d.el); [d.el].concat($$('*', d.el)).forEach(function (e) { if (e.style) e.style.animation = 'none'; }); d.el.getBoundingClientRect(); [d.el].concat($$('*', d.el)).forEach(function (e) { if (e.style) e.style.animation = ''; }); }); }
  var TAM = new WeakMap(), daDung = new WeakMap();
  function doiAnh(d, c) {
    if (d.kieu === 'svg') { var im = d.el.tagName.toLowerCase() === 'image' ? [d.el] : $$('image', d.el).filter(function (i) { return !BO.test(tep(i)); }).slice(0, 1); im.forEach(function (i) { if (!i.hasAttribute('data-goc')) i.setAttribute('data-goc', i.getAttribute('href')); var g = c && c.img || i.getAttribute('data-goc'); if (i.getAttribute('href') !== g) i.setAttribute('href', g); }); return; }
    if (d.gia) return; $$('img', d.el).slice(0, 1).forEach(function (i) { if (/giay|chuong|ban/.test(d.key) && !(c && c.img) && !i.hasAttribute('data-goc')) return; if (!i.hasAttribute('data-goc')) i.setAttribute('data-goc', i.getAttribute('src')); var g = c && c.img || i.getAttribute('data-goc'); if (i.getAttribute('src') !== g) i.setAttribute('src', g); });
  }
  /* ---------- lớp trên / dưới: món được dời sang một tấm svg song song đặt trên hoặc dưới; chỗ cũ giữ một dấu để tên món không đổi ---------- */
  function lopSvg(w, z) {
    var ch = w._cho; if (!z) { if (ch) { w._cho = null; if (ch.isConnected) ch.replaceWith(w); } return; }
    if (!ch) { var g = w.ownerSVGElement; while (g.ownerSVGElement) g = g.ownerSVGElement; ch = document.createElementNS(NS, 'g'); ch.setAttribute('class', 'gybc-cho'); ch._w = w; ch._goc = g; w._cho = ch; w.parentNode.insertBefore(ch, w); }
    var goc = ch._goc, ben = z > 0 ? '_tren' : '_duoi', t = goc[ben];
    if (!t || !t.isConnected) { t = goc[ben] = goc.cloneNode(false); t.removeAttribute('id'); t.classList.add('gybc-lop'); t.setAttribute('aria-hidden', 'true'); t.style.zIndex = z > 0 ? 6 : -1; t.style.pointerEvents = 'none'; goc.parentNode.insertBefore(t, goc.nextSibling); }
    w._z = z; if (w.parentNode !== t) t.appendChild(w);
  }
  function donLop(xep) { $$('svg.gybc-lop').forEach(function (t) { [].slice.call(t.children).forEach(function (w) { if (!w._cho || !w._cho.isConnected) w.remove(); }); if (!t.children.length) return t.remove(); if (!xep) return; var a = [].slice.call(t.children), b = a.map(function (w, i) { return [w._z, i, w]; }).sort(function (x, y) { return x[0] - y[0] || x[1] - y[1]; }); if (b.some(function (x, i) { return x[2] !== a[i]; })) b.forEach(function (x) { t.appendChild(x[2]); }); }); }
  function apSvg(d, c, i) {
    var p = d.el.parentNode, w = p && p.classList && p.classList.contains('gybc-cd') ? p.parentNode : null;
    if (!w) { if (!c) return ''; w = document.createElementNS(NS, 'g'); w.setAttribute('class', 'gybc-w'); var g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'gybc-cd'); w.appendChild(g); p.insertBefore(w, d.el); g.appendChild(d.el); }
    var cd = w.firstElementChild; c = c || {}; var b = TAM.get(d.el); if (!b || !b.width) { try { b = cd.getBBox(); } catch (e) { b = { x: 0, y: 0, width: 0, height: 0 }; } if (b.width) TAM.set(d.el, b); }
    var mx = b.x + b.width / 2, my = b.y + b.height / 2, s = so(c.s, 1);
    w.setAttribute('transform', 'translate(' + f2(mx + so(c.x, 0)) + ' ' + f2(my + so(c.y, 0)) + ') rotate(' + f2(so(c.r, 0)) + ') scale(' + f2(s * (c.l ? -1 : 1)) + ' ' + f2(s) + ') translate(' + f2(-mx) + ' ' + f2(-my) + ')');
    w.style.opacity = c.o == null ? '' : c.o; w.style.display = c.an ? 'none' : ''; doiAnh(d, c);
    lopSvg(w, so(c.z, 0));
    var q = CD[c.cd], ten = 'gybc' + i; if (!q) { cd.style.animation = ''; return ''; }
    var go = (q.goc || '50% 50%').split(' ').map(parseFloat); cd.style.transformOrigin = f2(b.x + b.width * go[0] / 100) + 'px ' + f2(b.y + b.height * go[1] / 100) + 'px';
    var css = khung(ten, c, b.height), ky = JSON.stringify([c.cd, c.tg, c.mg, c.lap]); if (cd.getAttribute('data-ky') !== ky) { cd.setAttribute('data-ky', ky); cd.style.animation = 'none'; cd.getBoundingClientRect(); }
    cd.style.animation = ten + ' ' + f2(so(c.tg, q.tg)) + 's ' + (q.deu ? 'linear' : 'ease-in-out') + ' ' + ((c.lap == null ? !q.mot : c.lap) ? 'infinite' : '1 both'); if (!c.giu && daDung.get(d.el) !== ky) { daDung.set(d.el, ky); dungGoc(d.el); }
    return css;
  }
  function boChon(d) { var b = { chuong: '#sway', ban: '.hero .desk', ten: '.hero h1 em.gl', giayT: '.hang:has(#pGT)', giayP: '.hang:has(#pHSK)' }[d.key]; if (b) return b; for (var i = 0; i < HTML.length; i++) if (HTML[i][0] === d.key) return HTML[i][2]; }
  function apCss(d, c, i) {
    if (!c) return ''; doiAnh(d, c); var q = CD[c.cd], s = so(c.s, 1), sel = 'html ' + boChon(d), r = '', con = /^(enA|enB|soc|tho)$/.test(d.key) ? ' img' : '', z = so(c.z, 0);
    if (z && !c.an) r += sel + '{z-index:' + (z > 0 ? 5 + z : z) + '!important' + (getComputedStyle(d.el, d.gia ? '::' + d.gia : null).position === 'static' ? ';position:relative' : '') + '}\n';
    if (c.an) return 'body:not(.gybc-hienhet) ' + sel.replace('html ', '') + '{display:none!important}\n';
    var h = d.gia ? parseFloat(getComputedStyle(d.el, '::' + d.gia).height) || 60 : d.el.offsetHeight || 60; if (con) { var im = $('img', d.el); h = im ? im.offsetHeight : 50; }
    if (con) { r += sel + '{translate:' + f2(so(c.x, 0)) + 'px ' + f2(so(c.y, 0)) + 'px}\n'; r += sel + con + '{rotate:' + f2(so(c.r, 0)) + 'deg;scale:' + f2(s * (c.l ? -1 : 1)) + ' ' + f2(s) + (c.o == null ? '' : ';filter:opacity(' + c.o + ')') + '}\n'; return r; }
    r += sel + '{' + (d.key === 'vang' ? 'display:inline-block;' : '') + 'translate:' + f2(so(c.x, 0)) + 'px ' + f2(so(c.y, 0)) + 'px;rotate:' + f2(so(c.r, 0)) + 'deg;scale:' + f2(s * (c.l ? -1 : 1)) + ' ' + f2(s) + (c.o == null ? '' : ';opacity:' + c.o) + (d.gia && c.img ? ';background-image:url("' + c.img + '")!important;background-size:contain!important;background-repeat:no-repeat!important' : '') + '}\n';
    if (q) { r += khung('gybc' + i, c, h, 1) + sel + '{animation:gybc' + i + ' ' + f2(so(c.tg, q.tg)) + 's ' + (q.deu ? 'linear' : 'ease-in-out') + ' ' + ((c.lap == null ? !q.mot : c.lap) ? 'infinite' : '1 both') + '!important}\n'; }
    return r;
  }
  var DS = [], dang = 0;
  function ap() {
    dang = 1; var b = bang(); donLop(); DS = gom(); var css = ''; for (var k in b) if (b[k].z) { css = '#art,#rope,.hero,.hero h1 em.gl{isolation:isolate}\n'; break; } DS.forEach(function (d, i) { if (d.kieu === 'svg') css += apSvg(d, b[d.key], i); else css += apCss(d, b[d.key], i); }); donLop(1); if (ST.textContent !== css) ST.textContent = css; setTimeout(function () { dang = 0; }, 0);
  }
  var hen = 0; function goi(ms) { clearTimeout(hen); hen = setTimeout(function () { if (Object.keys(bang()).length || window.gyChinh.dangMo) ap(); }, ms || 60); }
  function rinh() {
    new MutationObserver(function () { goi(120); setTimeout(goi, 900); }).observe(D, { attributes: true, attributeFilter: ['data-mua', 'class'] });
    ['.hero .gl-t', '#rope', '#art'].forEach(function (s) { var e = $(s); if (e) new MutationObserver(function (l) { if (dang) return; if (l.some(function (m) { return ![].some.call(m.addedNodes, function (n) { return n.classList && n.classList.contains('gybc-w'); }) && m.target.tagName !== 'CANVAS'; })) goi(80); }).observe(e, { childList: true, subtree: true }); });
    addEventListener('resize', function () { goi(420); }); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { goi(200); }); goi(300); setTimeout(goi, 1500);
  }
  window.gyChinh = { dangMo: false, ap: ap, ds: function () { return DS; }, BC: function () { return BC; }, dat: function (x) { BC = x || {}; ap(); }, bang: bang, mua: mua, may: may, CD: CD, kho: KHO, khoi: boChon, hoi: hoiGoc };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', rinh); else rinh();
})();
