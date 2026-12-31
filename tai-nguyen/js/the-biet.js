/* Guangyu Hanyu – thẻ "Bạn có biết?" Thầy tự soạn (web quản lý → Trang chủ → nhãn Bạn có biết?).
   Dùng chung cho trang chủ (bang-tin.js) và khung xem trước trong web quản lý. Kích thước theo cqw (thẻ rộng 929 đơn vị), khớp ảnh story chữ Hán.
   f = { id, nhan, tieu_de, noi_dung, vien, han, pinyin, anh (thay chữ Hán lớn), mau, bai_html, ngay, ghim, bat } */
(function () {
  if (window.gyTheBiet) return;
  var GOC = '/tai-nguyen/anh/';
  var MAU = { hong: ['Hồng', '#FDF0F4', '#F7D7E2', '#A3365A', '#B0587A'], lam: ['Lam', '#EEF4FC', '#D6E5F7', '#1F4C8A', '#4A74AC'], cam: ['Cam', '#FFF5E8', '#FBE3C4', '#9A4F0A', '#AD6A30'], la: ['Lá', '#EFF7EF', '#D6EAD6', '#2F6B3A', '#54835A'], tim: ['Tím', '#F3EEFB', '#DDD2F1', '#5B3E8A', '#7A5FAE'], do: ['Đỏ', '#FFF0EB', '#FAD9CF', '#9E2A1C', '#B4533D'], ngoc: ['Ngọc', '#EEF8F5', '#D2EDE6', '#12645B', '#3B8377'], vang: ['Vàng', '#FFFAE6', '#FBEDB8', '#7A5A00', '#8F6D18'] };
  function e(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function css() {
    if (document.getElementById('bcb-css')) return; var s = document.createElement('style'); s.id = 'bcb-css';
    s.textContent = '.bcb{container-type:inline-size;position:relative;overflow:hidden;width:100%;aspect-ratio:929/975;background:radial-gradient(110% 80% at 50% 0%,#fff 0%,var(--b1) 45%,var(--b2) 100%);text-align:center;font-family:"Be Vietnam Pro",system-ui,sans-serif;color:#3d3833;line-height:1.2}.bcb *{box-sizing:border-box;margin:0}'
      + '.bcb .dau{position:absolute;left:4%;right:4%;top:1.6cqw;height:24.4cqw;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.3cqw}.bcb .nh{font:600 3.9cqw/1.2 "Be Vietnam Pro",sans-serif;color:var(--c2);letter-spacing:.06em}.bcb .td{font:700 5.7cqw/1.2 Lora,"Noto Serif SC",serif;color:var(--c1);text-wrap:balance}.bcb .td.dai{font-size:4.7cqw}'
      + '.bcb .vi{font:700 4cqw/1.2 "Noto Serif SC","Songti SC",Lora,serif;color:var(--c1);background:rgba(255,255,255,.7);border:.2cqw dashed var(--c2);border-radius:99px;padding:.7cqw 3.2cqw}'
      + '.bcb .nd{position:absolute;left:9.3cqw;width:81.4cqw;top:35.5cqw;height:45.75cqw;background:rgba(255,255,255,.62);padding:3.2cqw 6.9cqw 5cqw 8.4cqw;display:flex;flex-direction:column;justify-content:center;text-align:left;--t:3.2cqw}.bcb .nd b{display:block;font:700 3.9cqw/1.3 Lora,serif;color:var(--c1);margin-bottom:.8cqw}.bcb .nd b small{font:600 2.8cqw "Noto Serif SC","Songti SC",serif;color:var(--c2);margin-left:1cqw}.bcb .nd p{font:400 var(--t)/1.5 "Be Vietnam Pro","Noto Serif SC",sans-serif;white-space:pre-line;overflow-wrap:anywhere}'
      + '.bcb .kh{position:absolute;left:-8.14cqw;top:25.8cqw;width:116.25cqw;max-width:none;height:auto;pointer-events:none}.bcb .ky{position:absolute;left:0;right:0;top:87.3cqw;display:flex;justify-content:center;align-items:center;gap:2.1cqw;font:italic 500 4.7cqw/1 Lora,serif;color:var(--c1)}.bcb .ky img{width:8.6cqw;height:auto}.bcb .we{position:absolute;left:0;right:0;top:97.8cqw;font:600 2.8cqw/1.3 "Be Vietnam Pro",sans-serif;letter-spacing:.08em;color:var(--c2)}'
      + '.bcb-anh{display:block;max-width:100%;max-height:58vh;width:auto;height:auto;margin:10px auto 16px;border-radius:14px;box-shadow:0 6px 18px rgba(66,89,97,.2)}.bcb-chu{width:min(300px,66vw);aspect-ratio:1;margin:8px auto 14px;border-radius:50%;border:2px solid;display:grid;place-items:center;align-content:center;background:rgba(255,255,255,.65);text-align:center}.bcb-chu span{font-family:"Kaiti SC",STKaiti,KaiTi,"Noto Serif SC",serif;line-height:1.1}.bcb-chu small{font:600 20px "Be Vietnam Pro",sans-serif;opacity:.8}';
    document.head.appendChild(s);
  }
  function mau(f) { return MAU[f.mau] || MAU.lam; }
  function the(f) {
    css(); var m = mau(f), td = f.tieu_de || '';
    return '<div class="bcb" style="--b1:' + m[1] + ';--b2:' + m[2] + ';--c1:' + m[3] + ';--c2:' + m[4] + '"><div class="dau">' + (f.nhan ? '<div class="nh">' + e(f.nhan) + '</div>' : '') + '<div class="td' + (td.length > 34 ? ' dai' : '') + '">' + e(td) + '</div>' + (f.vien ? '<div class="vi">' + e(f.vien) + '</div>' : '') + '</div>'
      + '<div class="nd"><b>Bạn có biết?<small>你知道吗？</small></b><p>' + e(f.noi_dung) + '</p></div><img class="kh" src="' + GOC + 'bcb-khung-' + (MAU[f.mau] ? f.mau : 'lam') + '.webp" alt=""><div class="ky"><span>Guangyu Laoshi</span><img src="' + GOC + 'bcb-dau.webp" alt=""></div><div class="we">guangyuhanyu.github.io</div></div>';
  }
  /* câu chuyện dài thì chữ tự nhỏ lại cho vừa khung; trả về false nếu nhỏ hết mức vẫn tràn */
  function vua(o) { var n = o && o.querySelector('.bcb .nd'); if (!n) return true; var q = getComputedStyle(n), cho = n.clientHeight - parseFloat(q.paddingTop) - parseFloat(q.paddingBottom), b = n.children[0], p = n.children[1]; for (var t = 3.5; t >= 2.6; t -= .1) { n.style.setProperty('--t', t.toFixed(1) + 'cqw'); if (p.offsetTop + p.offsetHeight - b.offsetTop <= cho + 2) return true; } return false; }
  /* khi chạm vào: chữ Hán lớn (nếu có), câu chuyện, bài đọc thêm (nếu có). loc = hàm lọc HTML */
  function mo(f, loc) {
    css(); var m = mau(f), h = f.han || '', n = Array.from(h).length;
    return '<h3>' + e(f.tieu_de) + '</h3><p class="mo">' + e([f.nhan, f.ngay ? f.ngay.split('-').reverse().join('/') : ''].filter(Boolean).join(' · ')) + '</p>'
      + (/^https:\/\//.test(f.anh || '') ? '<img class="bcb-anh" src="' + e(f.anh) + '" alt="' + e(f.tieu_de) + '">' : h ? '<div class="bcb-chu" style="border-color:' + m[4] + ';color:' + m[3] + '"><span style="font-size:' + (n > 3 ? 56 : n > 2 ? 76 : n > 1 ? 104 : 160) + 'px">' + e(h) + '</span>' + (f.pinyin ? '<small>' + e(f.pinyin) + '</small>' : '') + '</div>' : '')
      + '<div class="than"><p style="white-space:pre-line">' + e(f.noi_dung) + '</p>' + (f.bai_html ? (loc ? loc(f.bai_html) : e(f.bai_html.replace(/<[^>]+>/g, ' '))) : '') + '</div>';
  }
  window.gyTheBiet = { the: the, vua: vua, mo: mo, MAU: MAU, css: css };
})();
