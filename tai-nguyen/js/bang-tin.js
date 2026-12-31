/* Bảng tin 公告 trên trang chủ: Tin HSK (Thầy đăng trong web quản lý, mục Trang chủ → Bảng tin)
   + Bạn có biết? (phần dưới của ảnh story chữ Hán Thầy đã đánh dấu "Đã đăng"; chạm vào mới hiện cả ảnh có chữ).
   Dữ liệu lấy chung với trang-chu-tb.js (window.GY_TC / sự kiện 'gy-tc'). */
(function () {
  var CH = ['01-ta', '02-beng', '03-mai', '04-bei', '05-kan', '06-jia', '07-ming', '08-jiong', '09-pingpang', '10-aotu', '11-chen', '12-bi', '13-wang',
    'f01-shi', 'f02-yu', 'f03-fu', 'f04-520', 'f05-cha', 'f06-ba', 'f07-jiayou', 'f08-zhong', 'f09-kuaizi', 'f10-mashang', 'f11-dongxi', 'f12-duanwu']; /* f… = fact, đăng xen kẽ với chữ Hán */
  var V = '1';
  function e(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function homNay() { var d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); }
  function cachNgay(a, b) { return Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 864e5); }
  function sapXep(ds) {
    return ds.filter(function (t) { return t && t.bat !== false && t.tieu_de; })
      .map(function (t, i) { return [t, i]; }).sort(function (a, b) { return (b[0].ghim ? 1 : 0) - (a[0].ghim ? 1 : 0) || a[1] - b[1]; }).map(function (x) { return x[0]; });
  }
  var MAU = ['#425961', '#7F2015', '#2B3F5C', '#2E5B4F', '#5B3D2A', '#4A3956', '#4D5636', '#8A6A12'];
  function mauTin() { return '#425961'; }
  function dongTin(t, i) {
    var n = t.ngay || '', moi = n && cachNgay(n, homNay()) <= 7;
    var nhan = (t.ghim ? '<span class="nhan ghim">📌 Ghim</span>' : '') + (moi ? '<span class="nhan moi">Mới</span>' : '') + (t.nhan ? '<span class="nhan hsk">' + e(t.nhan) + '</span>' : '');
    return '<a class="tin' + (t.ghim ? ' ghim' : '') + '" style="--m:' + mauTin(t, i || 0) + '" href="' + (t.link ? e(t.link) : '#') + '"' + (t.link ? ' target="_blank" rel="noopener"' : ' data-tin="' + e(t.id) + '"') + '>'
      + '<span class="ngay"><b>' + (n ? n.slice(8, 10) : '–') + '</b><small>TH ' + (n ? Number(n.slice(5, 7)) : '') + '</small></span>'
      + '<span>' + nhan + '<b class="tt">' + e(t.tieu_de) + '</b>' + (t.tom_tat ? '<p>' + e(t.tom_tat) + '</p>' : '') + '</span></a>';
  }
  function moHop(html) {
    var h = document.getElementById('btHop'); h.querySelector('.nd').innerHTML = html; h.classList.add('on'); document.body.style.overflow = 'hidden';
  }
  function ve(c) {
    var goc = document.getElementById('bang-tin'); if (!goc) return;
    var tin = sapXep((c && c.tin) || []);
    var da = ((c && c.chu_han) || []).map(function (id) { return String(id).replace(/^chu-han-/, ''); }).filter(function (id) { return CH.indexOf(id) >= 0; });
    /* Bạn có biết? = thẻ Thầy tự soạn (cfg.biet) + ảnh story chữ Hán đã đăng. Ghim, rồi thẻ mới trong 7 ngày đứng trước; còn lại sau ảnh chữ Hán mới nhất */
    var B = window.gyTheBiet, hn = homNay(), tt = B ? ((c && c.biet) || []).filter(function (f) { return f && f.bat !== false && f.tieu_de && f.noi_dung && (!f.ngay || f.ngay <= hn); }) : [];
    var dau = tt.filter(function (f) { return f.ghim; }), moiB = tt.filter(function (f) { return !f.ghim && f.ngay && cachNgay(f.ngay, hn) <= 7; }), cuB = tt.filter(function (f) { return dau.indexOf(f) < 0 && moiB.indexOf(f) < 0; });
    if (!tin.length && !da.length && !tt.length) { goc.hidden = true; return; }
    var anhCH = da.slice().reverse(); var tuan = dau.concat(moiB, anhCH.slice(0, 1), cuB, anhCH.slice(1)).slice(0, 8), dang = 0;
    var hien = tin.filter(function (t) { return t.ghim; }); tin.forEach(function (t) { if (!t.ghim && hien.length < 3) hien.push(t); });
    goc.hidden = false;
    goc.innerHTML = '<div class="head"><span class="eyebrow">Bảng tin · 公告</span><h2>Tin tức &amp; Bạn có biết?</h2><div class="knot" data-svg="knot"></div></div>'
      + '<div class="bt-luoi' + (tin.length && tuan.length ? '' : ' mot') + '">'
      + (tin.length ? '<div class="bt-the"><h3>📰 Tin tức Hán ngữ <span class="han">汉语资讯</span></h3>' + hien.map(function (x) { return dongTin(x, tin.indexOf(x)); }).join('')
        + (tin.length > hien.length ? '<button class="xem" type="button" data-tat-ca>Xem tất cả tin (' + tin.length + ') →</button>' : '') + '</div>' : '')
      + (tuan.length ? '<div class="bt-the chu"><h3>💡 Bạn có biết? <span class="han">你知道吗</span></h3><button type="button" class="anh" data-to></button>'
        + (tuan.length > 1 ? '<div class="tuan" aria-label="Các chuyện khác">' + tuan.map(function (x, i) { var f = typeof x !== 'string', m = f && (B.MAU[x.mau] || B.MAU.lam); return '<button type="button" class="' + (i ? '' : 'on') + '" data-ch="' + i + '" aria-label="' + (f ? e(x.tieu_de) : 'Chữ Hán') + '">' + (f ? '<span class="o" style="background:' + m[2] + ';color:' + m[3] + '">💡</span>' : '<img src="chu-han/nho-chu-han-' + x + '.jpg?v=' + V + '" alt="">') + '</button>'; }).join('') + '</div>' : '')
        + '<p class="ghi"></p></div>' : '')
      + '</div>';
    function veBiet(i) {
      var o = goc.querySelector('.chu .anh'), x = tuan[i]; if (!o) return; dang = i;
      if (typeof x === 'string') { o.classList.remove('the'); o.setAttribute('aria-label', 'Xem cả ảnh có chữ Hán'); o.innerHTML = '<img src="chu-han/chu-han-' + x + '.jpg?v=' + V + '" alt="Bạn có biết? Câu chuyện chữ Hán">'; }
      else { o.classList.add('the'); o.setAttribute('aria-label', 'Đọc: ' + x.tieu_de); o.innerHTML = B.the(x); B.vua(o); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { B.vua(o); }); }
      goc.querySelector('.chu .ghi').textContent = x.anh || /^f\d/.test(x) ? 'Chạm vào để xem ảnh' : typeof x === 'string' || x.han ? 'Chạm vào ảnh để xem chữ Hán' : x.bai_html ? 'Chạm vào để đọc thêm' : 'Chạm vào để xem chữ lớn hơn';
    }
    if (tuan.length) veBiet(0);
    var chepNut = function () { var k = document.querySelector('#cam-nhan > .inner > .head .knot'), d = goc.querySelector('.knot'); if (k && d && k.innerHTML.trim() && !d.innerHTML.trim()) d.innerHTML = k.innerHTML; }; chepNut(); setTimeout(chepNut, 400); setTimeout(chepNut, 1500);
    goc.onclick = function (ev) {
      var t = ev.target, a;
      if ((a = t.closest('[data-ch]'))) { veBiet(+a.dataset.ch); goc.querySelectorAll('[data-ch]').forEach(function (x) { x.classList.toggle('on', x === a); }); return; }
      if (t.closest('[data-to]')) { document.querySelector('#btHop .k').style.removeProperty('--m'); moHop(typeof tuan[dang] === 'string' ? '<img class="lon" src="chu-han/chu-han-' + tuan[dang] + '.jpg?v=' + V + '" alt="">' : B.mo(tuan[dang], window.gyLocHTML)); return; }
      if (t.closest('[data-tat-ca]')) { document.querySelector('#btHop .k').style.removeProperty('--m'); moHop('<h3>📰 Tất cả tin</h3>' + tin.map(dongTin).join('')); return; }
      if ((a = t.closest('[data-tin]'))) { ev.preventDefault(); chiTiet(a.dataset.tin); }
    };
    function chiTiet(id) {
      var x = tin.filter(function (t) { return String(t.id) === id; })[0]; if (!x) return;
      var i = tin.indexOf(x); document.querySelector('#btHop .k').style.setProperty('--m', mauTin(x, i)); moHop('<h3>' + e(x.tieu_de) + '</h3><p class="mo">' + (x.ngay ? x.ngay.split('-').reverse().join('/') : '') + (x.nhan ? ' · ' + e(x.nhan) : '') + '</p>'
        + '<div class="than">' + (x.noi_dung_html && window.gyLocHTML ? window.gyLocHTML(x.noi_dung_html) : e(x.noi_dung || x.tom_tat || '').replace(/\n/g, '<br>')) + '</div>');
    }
    /* (31/12) mở thẳng một bài: guangyuhanyu.github.io/#tin=<mã bài> (banner, tin nhắn Zalo…) */
    function theoHash() { var m = /^#tin[=-](.+)$/.exec(location.hash || ''); if (m) { goc.scrollIntoView({ block: 'start' }); chiTiet(decodeURIComponent(m[1])); } }
    window.removeEventListener('hashchange', window.__btHash || function () { }); window.__btHash = theoHash; addEventListener('hashchange', theoHash); setTimeout(theoHash, 300);
    var h = document.getElementById('btHop');
    h.onclick = function (ev) {
      var a = ev.target.closest('[data-tin]'); if (a) { ev.preventDefault(); chiTiet(a.dataset.tin); return; }
      if (ev.target === h || ev.target.closest('.x') || ev.target.classList.contains('lon')) { h.classList.remove('on'); document.body.style.overflow = ''; }
    };
  }
  var hop = document.createElement('div'); hop.id = 'btHop'; hop.innerHTML = '<div class="k"><button class="x" type="button" aria-label="Đóng">×</button><div class="nd"></div></div>';
  document.body.appendChild(hop);
  addEventListener('keydown', function (ev) { if (ev.key === 'Escape') { hop.classList.remove('on'); document.body.style.overflow = ''; } });
  if (window.GY_TC) ve(window.GY_TC); else addEventListener('gy-tc', function (ev) { ve(ev.detail); }, { once: true });
})();
