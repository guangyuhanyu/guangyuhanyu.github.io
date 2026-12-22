/* =====================================================================
   gy-on.js · (12/2026) "Ôn nhanh" đầu buổi: chiếu 10 từ học viên trong lớp hay sai
   Lấy từ Sổ từ cần ôn (bảng so_tu) của web quản lý. Cần đăng nhập web quản lý trên cùng máy, cùng trình duyệt.
   Thầy hỏi miệng → bấm ✓ Đúng / ✗ Sai → sổ từ tự cập nhật theo lịch ôn cách quãng như web quản lý
   (sai: hỏi lại hôm sau · đúng lần 1: 3 ngày · lần 2: 7 ngày · đúng 3 lần liên tiếp: thuộc, rời sổ).
   Mở: nút 📒 trên thanh công cụ hoặc phím O.
   ===================================================================== */
(function () {
  if (window.GYOn) return;
  var SB = 'https://tifzrefqfygavobfjysi.supabase.co', K = 'sb_publishable_PS5aOpMFzG8tC25KC5yFMg_XZFV1uli';
  var GOC = 'https://guangyuhanyu.github.io/', SO = 10, GIAN = [3, 7], THUOC = 3, LUU = 'gy-on-lop';
  var sb = null, P = window.GYPresent;
  function say(t, ms) { if (P && P.say) P.say(t, ms); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function nap(src, ok) { return new Promise(function (res, rej) { if (ok()) return res(); var s = document.createElement('script'); s.src = src; s.onload = function () { ok() ? res() : rej(new Error('nạp lỗi')); }; s.onerror = function () { rej(new Error('Mất mạng')); }; document.head.appendChild(s); }); }
  function homNay(n) { var d = new Date(Date.now() + 7 * 36e5 + (n || 0) * 864e5); return d.toISOString().slice(0, 10); }   // giờ Việt Nam
  async function ketNoi() {
    await nap(GOC + 'quanly/vendor/supabase.js', function () { return !!(window.supabase && window.supabase.createClient); });
    if (!sb) sb = window.supabase.createClient(SB, K, { auth: { persistSession: true, autoRefreshToken: true, storageKey: 'gyq_auth' } });
    var s = await sb.auth.getSession();
    if (!s || !s.data || !s.data.session) throw new Error('dang-nhap');
  }

  /* ---------- giao diện ---------- */
  var CSS = '#gyOn{position:fixed;inset:0;z-index:2147483000;background:rgba(20,32,38,.55);display:flex;align-items:center;justify-content:center;padding:18px;font:16px/1.5 "Be Vietnam Pro",system-ui,sans-serif;color:#24383f}' +
    '#gyOn .h{position:relative;width:min(980px,100%);max-height:100%;overflow:auto;background:#F9F3E3;border-radius:22px;padding:24px 28px 22px;box-shadow:0 18px 50px rgba(0,0,0,.35)}' +
    '#gyOn .x{position:absolute;right:14px;top:12px;border:0;background:none;font-size:24px;color:#5D6F73;cursor:pointer;padding:4px 10px;border-radius:10px}' +
    '#gyOn h3{margin:0 0 4px;font:700 24px Lora,Georgia,serif;color:#5E1F0B}#gyOn .mo{color:#5D6F73;font-size:14px;margin:0}' +
    '#gyOn .lops{display:flex;flex-wrap:wrap;gap:10px;margin:16px 0 4px}#gyOn .lops button{border:1.5px solid #D6C997;background:#fff;border-radius:999px;padding:9px 16px;font:600 15px inherit;color:#425961;cursor:pointer}#gyOn .lops button:hover{border-color:#425961}' +
    '#gyOn .the{text-align:center;padding:22px 10px 8px}' +
    '#gyOn .so{font:600 14px inherit;color:#5D6F73;letter-spacing:.08em}' +
    '#gyOn .hz{font:700 min(150px,18vw)/1.15 "Noto Serif SC","Songti SC",STSong,serif;color:#5E1F0B;margin:10px 0 4px;cursor:pointer;user-select:none}' +
    '#gyOn .an{min-height:96px}#gyOn .py{font:600 34px "Be Vietnam Pro",sans-serif;color:#49717E}#gyOn .ng{font-size:24px;color:#24383f}' +
    '#gyOn .ai{font-size:14px;color:#8E2C22;margin-top:6px}' +
    '#gyOn .hint{display:inline-block;margin-top:8px;font-size:15px;color:#5D6F73;border:1px dashed #D6C997;border-radius:10px;padding:6px 14px;cursor:pointer;background:#fff}' +
    '#gyOn .n{display:flex;gap:12px;justify-content:center;margin-top:18px;flex-wrap:wrap}#gyOn .n button{border:0;border-radius:16px;padding:14px 26px;font:700 20px inherit;cursor:pointer;min-width:150px}' +
    '#gyOn .dung{background:#2f7d4f;color:#fff}#gyOn .sai{background:#CF3D2F;color:#fff}#gyOn .bo{background:#EBE6D0;color:#425961}' +
    '#gyOn .tg{height:6px;border-radius:9px;background:#EBE6D0;overflow:hidden;margin-top:16px}#gyOn .tg i{display:block;height:100%;background:#C8A33A}' +
    '#gyOn .kq{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin-top:16px}#gyOn .kq div{background:#fff;border:1px solid #D6C997;border-radius:14px;padding:10px 12px;text-align:center}#gyOn .kq b{display:block;font:700 30px "Noto Serif SC",serif;color:#5E1F0B}#gyOn .kq .d{color:#2f7d4f}#gyOn .kq .s{color:#CF3D2F}' +
    '#gyOn .loi{color:#8E2C22;font-weight:600;margin-top:12px}';
  var st = null;
  function dong() { var d = document.getElementById('gyOn'); if (d) d.remove(); window.removeEventListener('keydown', phim, true); st = null; }
  function hop(html) {
    var d = document.getElementById('gyOn');
    if (!d) {
      if (!document.getElementById('gyOnCss')) { var c = document.createElement('style'); c.id = 'gyOnCss'; c.textContent = CSS; document.head.appendChild(c); }
      d = document.createElement('div'); d.id = 'gyOn'; document.body.appendChild(d);
      d.addEventListener('click', bam); window.addEventListener('keydown', phim, true);
    }
    d.innerHTML = '<div class="h"><button class="x" data-on="dong" title="Đóng (Esc)">×</button>' + html + '</div>';
  }
  function phim(e) {
    if (!document.getElementById('gyOn')) return;
    var k = e.key;
    if (k === 'Escape') { e.preventDefault(); e.stopPropagation(); dong(); return; }
    if (!st || !st.ds) return;
    if (k === ' ' || k === 'Enter') { e.preventDefault(); e.stopPropagation(); if (!st.mo) { st.mo = true; veThe(); } return; }
    if (k === '1' || k === 'ArrowRight' && st.mo) { e.preventDefault(); e.stopPropagation(); cham(true); return; }
    if (k === '2' || k === 'ArrowLeft' && st.mo) { e.preventDefault(); e.stopPropagation(); cham(false); return; }
    e.stopPropagation();
  }
  function bam(e) {
    if (e.target.id === 'gyOn') return dong();
    var b = e.target.closest('[data-on]'); if (!b) return;
    var a = b.getAttribute('data-on');
    if (a === 'dong') dong();
    else if (a === 'lop') chonLop(+b.getAttribute('data-id'), b.getAttribute('data-ten'));
    else if (a === 'doi') moChonLop(true);
    else if (a === 'mo') { st.mo = true; veThe(); }
    else if (a === 'dung') cham(true);
    else if (a === 'sai') cham(false);
    else if (a === 'bo') { st.i++; st.mo = false; veThe(); }
    else if (a === 'lai') chonLop(st.lop, st.ten);
  }

  /* ---------- chọn lớp ---------- */
  async function moChonLop(epChon) {
    hop('<h3>📒 Ôn nhanh đầu buổi</h3><p class="mo">Đang tải danh sách lớp…</p>');
    try { await ketNoi(); }
    catch (e) { return hop('<h3>📒 Ôn nhanh đầu buổi</h3><p class="loi">' + (e.message === 'dang-nhap' ? 'Thầy mở <b>web quản lý</b> trên máy này (cùng trình duyệt) và đăng nhập trước, rồi bấm lại nút 📒 nhé.' : 'Chưa kết nối được: ' + esc(e.message)) + '</p>'); }
    var r = await sb.from('lop').select('id,ten,dang_hoat_dong,loai').order('ten');
    if (r.error) return hop('<h3>📒 Ôn nhanh đầu buổi</h3><p class="loi">Chưa đọc được danh sách lớp: ' + esc(r.error.message) + '</p>');
    var ds = (r.data || []).filter(function (l) { return l.dang_hoat_dong !== false && l.loai !== 'thu'; });
    var cu = null; try { cu = JSON.parse(localStorage.getItem(LUU) || 'null'); } catch (e) { }
    if (!epChon && cu && cu.p === location.pathname.split('/')[1] && ds.some(function (l) { return l.id === cu.id; })) return chonLop(cu.id, cu.ten);
    hop('<h3>📒 Ôn nhanh đầu buổi</h3><p class="mo">Chọn lớp đang dạy · máy chiếu 10 từ các bạn trong lớp hay sai nhất (lấy từ Sổ từ cần ôn).</p><div class="lops">' +
      ds.map(function (l) { return '<button data-on="lop" data-id="' + l.id + '" data-ten="' + esc(l.ten) + '">' + esc(l.ten) + '</button>'; }).join('') + '</div>');
  }
  async function chonLop(id, ten) {
    try { localStorage.setItem(LUU, JSON.stringify({ id: id, ten: ten, p: location.pathname.split('/')[1] })); } catch (e) { }
    hop('<h3>📒 Ôn nhanh · ' + esc(ten) + '</h3><p class="mo">Đang lấy từ cần ôn…</p>');
    var a = await sb.from('lop_hoc_vien').select('hoc_vien_id').eq('lop_id', id);
    var ids = (a.data || []).map(function (x) { return x.hoc_vien_id; });
    if (!ids.length) return hop('<h3>📒 Ôn nhanh · ' + esc(ten) + '</h3><p class="mo">Lớp chưa có học viên.</p><p><button class="hint" data-on="doi">Chọn lớp khác</button></p>');
    var hv = await sb.from('hoc_vien').select('id,ho_ten,ten_goi').in('id', ids);
    var tenHv = {}; (hv.data || []).forEach(function (h) { tenHv[h.id] = h.ten_goi || h.ho_ten; });
    var t = await sb.from('so_tu').select('*').in('hoc_vien_id', ids).eq('da_thuoc', false);
    if (t.error) return hop('<h3>📒 Ôn nhanh</h3><p class="loi">Chưa đọc được sổ từ: ' + esc(t.error.message) + '</p>');
    /* gộp theo từ: ai cũng có thì ưu tiên; xếp theo số lần sai + đến hạn */
    var hn = homNay(), g = {};
    (t.data || []).forEach(function (x) {
      var k = x.tu; if (!g[k]) g[k] = { tu: x.tu, py: x.py, nghia: x.nghia, dong: [], sai: 0, han: 0 };
      var o = g[k]; o.dong.push(x); o.sai += x.lan_sai || 0; if ((x.han || '') <= hn) o.han++; if (!o.py && x.py) o.py = x.py; if (!o.nghia && x.nghia) o.nghia = x.nghia;
    });
    var ds = Object.keys(g).map(function (k) { return g[k]; }).sort(function (a, b) { return (b.han > 0) - (a.han > 0) || b.dong.length - a.dong.length || b.sai - a.sai; }).slice(0, SO);
    for (var i = ds.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), tmp = ds[i]; ds[i] = ds[j]; ds[j] = tmp; }
    if (!ds.length) return hop('<h3>📒 Ôn nhanh · ' + esc(ten) + '</h3><p class="mo">Sổ từ của lớp đang trống – các bạn nhớ bài tốt quá! 👏</p><p><button class="hint" data-on="doi">Chọn lớp khác</button></p>');
    st = { lop: id, ten: ten, ds: ds, i: 0, mo: false, tenHv: tenHv, dung: [], sai: [] };
    veThe();
  }

  /* ---------- thẻ từ ---------- */
  function veThe() {
    if (!st) return;
    if (st.i >= st.ds.length) return veKetQua();
    var w = st.ds[st.i], ai = w.dong.map(function (x) { return st.tenHv[x.hoc_vien_id]; }).filter(Boolean);
    hop('<h3 style="font-size:18px">📒 Ôn nhanh · ' + esc(st.ten) + ' <button class="hint" data-on="doi" style="margin:0 0 0 8px;padding:2px 10px;font-size:13px">đổi lớp</button></h3>' +
      '<div class="the"><div class="so">TỪ ' + (st.i + 1) + ' / ' + st.ds.length + '</div>' +
      '<div class="hz" data-on="mo" title="Bấm để xem pinyin và nghĩa (phím cách)">' + esc(w.tu) + '</div>' +
      '<div class="an">' + (st.mo ? '<div class="py">' + esc(w.py || '') + '</div><div class="ng">' + esc(w.nghia || '') + '</div>' : '<span class="hint" data-on="mo">Bấm vào chữ hoặc phím cách để xem pinyin + nghĩa</span>') + '</div>' +
      (ai.length > 1 ? '<div class="ai">' + ai.length + ' bạn trong lớp cần ôn từ này</div>' : '') +   /* không hiện tên: Thầy đang chia sẻ màn hình */
      '<div class="n"><button class="dung" data-on="dung">✓ Đúng <small style="opacity:.7">(1)</small></button><button class="sai" data-on="sai">✗ Sai <small style="opacity:.7">(2)</small></button><button class="bo" data-on="bo">Bỏ qua</button></div>' +
      '<div class="tg"><i style="width:' + Math.round(st.i / st.ds.length * 100) + '%"></i></div></div>');
  }
  async function cham(dung) {
    if (!st || st.i >= st.ds.length) return;
    var w = st.ds[st.i], hn = homNay();
    (dung ? st.dung : st.sai).push(w);
    st.i++; st.mo = false; veThe();
    try {
      await Promise.all(w.dong.map(function (x) {
        var p;
        if (!dung) p = { buoc: 0, han: homNay(1), lan_sai: (x.lan_sai || 0) + 1 };
        else { var b = (x.buoc || 0) + 1; p = b >= THUOC ? { buoc: b, da_thuoc: true } : { buoc: b, han: homNay(GIAN[b - 1]) }; }
        return sb.from('so_tu').update(p).eq('id', x.id).then(function (r) { if (r.error) throw r.error; });
      }));
    } catch (e) { say('Chưa lưu được kết quả từ ' + w.tu + ' (mạng?)', 2600); }
  }
  function veKetQua() {
    hop('<h3>📒 Xong phần ôn nhanh · ' + esc(st.ten) + '</h3><p class="mo">Kết quả đã lưu vào Sổ từ của từng bạn trên web quản lý.</p>' +
      '<div class="kq">' + st.dung.map(function (w) { return '<div><b>' + esc(w.tu) + '</b><span class="d">✓ đúng</span></div>'; }).join('') +
      st.sai.map(function (w) { return '<div><b>' + esc(w.tu) + '</b><span class="s">✗ ôn lại mai</span></div>'; }).join('') + '</div>' +
      '<div class="n"><button class="bo" data-on="lai">Lấy lượt từ khác</button><button class="dung" data-on="dong">Vào bài học</button></div>');
  }
  window.GYOn = { mo: function () { moChonLop(false); } };
})();
