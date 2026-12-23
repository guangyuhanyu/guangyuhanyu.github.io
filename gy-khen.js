/* =====================================================================
   gy-khen.js · (12/2026) Khen 棒 tràn màn hình + bảng 等一下 chờ một chút
   Gọi: GYKhen.bang()  ·  GYKhen.doi()  (bật/tắt)  ·  GYKhen.doi(false)
   Nút trên thanh công cụ GV (gy-tools.js) và trên điện thoại (dk).
   ===================================================================== */
(function () {
  if (window.GYKhen) return;
  var CSS = ''
    + '#gyBang{position:fixed;inset:0;z-index:2147483200;pointer-events:none;overflow:hidden}'
    + '#gyBang .b{position:absolute;display:flex;align-items:center;justify-content:center;border-radius:50%;font-family:"Noto Serif SC","Songti SC","STKaiti",serif;font-weight:900;color:#fff;'
    + 'background:radial-gradient(circle at 35% 30%,#F0644F,#CF3D2F 55%,#9E2A1C);box-shadow:0 0 0 3px rgba(255,255,255,.85),0 0 0 5px #C8A33A,0 10px 24px -8px rgba(120,20,10,.55);'
    + 'animation:gyBangBay var(--t,2.6s) cubic-bezier(.2,.7,.3,1) forwards;opacity:0}'
    + '#gyBang .b.v{background:radial-gradient(circle at 35% 30%,#FFE9A8,#E8B93A 55%,#B8860B);color:#7A2A0E;box-shadow:0 0 0 3px rgba(255,255,255,.9),0 0 0 5px #CF3D2F,0 10px 24px -8px rgba(120,80,10,.5)}'
    + '#gyBang .s{position:absolute;font-size:22px;animation:gyBangSao 1.4s ease-out forwards;opacity:0}'
    + '#gyBang .to{position:absolute;left:50%;top:46%;transform:translate(-50%,-50%) scale(.3);text-align:center;animation:gyBangTo 2.8s cubic-bezier(.2,1.4,.4,1) forwards}'
    + '#gyBang .to b{display:block;font:900 min(26vw,220px)/1 "Noto Serif SC","Songti SC","STKaiti",serif;color:#CF3D2F;text-shadow:0 4px 0 #fff,0 0 0 #fff,4px 4px 0 #C8A33A,0 18px 40px rgba(150,40,20,.35)}'
    + '#gyBang .to i{display:block;font:italic 600 min(5vw,40px)/1.2 Lora,Georgia,serif;color:#5E1F0B;margin-top:6px;text-shadow:0 2px 0 #fff}'
    + '@keyframes gyBangBay{0%{opacity:0;transform:translate(0,0) scale(.2) rotate(var(--r0))}12%{opacity:1;transform:translate(calc(var(--dx)*.2),calc(var(--dy)*.2)) scale(1.15) rotate(0deg)}70%{opacity:1}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.9) rotate(var(--r1))}}'
    + '@keyframes gyBangSao{0%{opacity:0;transform:scale(.2)}30%{opacity:1;transform:scale(1.2)}100%{opacity:0;transform:scale(.6) translateY(-30px)}}'
    + '@keyframes gyBangTo{0%{opacity:0;transform:translate(-50%,-50%) scale(.3) rotate(-12deg)}18%{opacity:1;transform:translate(-50%,-50%) scale(1.08) rotate(2deg)}28%{transform:translate(-50%,-50%) scale(1) rotate(0)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-50%) scale(1.04)}}'
    + '#gyDoi{position:fixed;inset:0;z-index:2147483100;display:flex;align-items:center;justify-content:center;background:rgba(249,243,227,.82);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);animation:gyDoiVao .35s ease}'
    + '#gyDoi .k{text-align:center;background:#FBF8F0;border:1px solid #D6C997;border-radius:28px;padding:34px 56px 28px;box-shadow:0 24px 60px -20px rgba(40,60,66,.35);position:relative}'
    + '#gyDoi .k::before{content:"";position:absolute;inset:8px;border:1px solid #E8DFC0;border-radius:22px;pointer-events:none}'
    + '#gyDoi svg{width:min(22vw,150px);height:auto;display:block;margin:0 auto 6px}'
    + '#gyDoi .kim{transform-origin:60px 64px}#gyDoi .ph{animation:gyQuay 6s linear infinite}#gyDoi .gi{animation:gyQuay 72s linear infinite}#gyDoi .chuong{transform-origin:60px 18px;animation:gyRung 2.4s ease-in-out infinite}'
    + '#gyDoi .zh{font:900 min(13vw,104px)/1.1 "Noto Serif SC","Songti SC","STKaiti",serif;color:#425961;letter-spacing:.06em}'
    + '#gyDoi .py{font:600 min(3.6vw,28px)/1.3 "Be Vietnam Pro",system-ui,sans-serif;color:#C8A33A;letter-spacing:.08em;margin-top:4px}'
    + '#gyDoi .vi{font:italic 500 min(3vw,22px)/1.4 Lora,Georgia,serif;color:#5E1F0B;margin-top:10px}'
    + '#gyDoi .ch{display:inline-flex;gap:6px;margin-top:14px}#gyDoi .ch i{width:9px;height:9px;border-radius:50%;background:#C8A33A;animation:gyCham 1.2s ease-in-out infinite}#gyDoi .ch i:nth-child(2){animation-delay:.2s}#gyDoi .ch i:nth-child(3){animation-delay:.4s}'
    + '#gyDoi .tg{font:600 13px "Be Vietnam Pro",system-ui,sans-serif;color:#7a8a8e;margin-top:10px}'
    + '@keyframes gyQuay{to{transform:rotate(360deg)}}@keyframes gyRung{0%,70%,100%{transform:rotate(0)}75%{transform:rotate(-8deg)}80%{transform:rotate(8deg)}85%{transform:rotate(-5deg)}90%{transform:rotate(4deg)}}'
    + '@keyframes gyCham{0%,100%{opacity:.25;transform:translateY(0)}50%{opacity:1;transform:translateY(-5px)}}@keyframes gyDoiVao{from{opacity:0}to{opacity:1}}'
    + '@media (prefers-reduced-motion:reduce){#gyBang .b,#gyBang .s{animation-duration:1.6s}#gyDoi .ph,#gyDoi .gi,#gyDoi .chuong,#gyDoi .ch i{animation:none}}';
  var st = document.createElement('style'); st.textContent = CSS; (document.head || document.documentElement).appendChild(st);

  function tieng(kieu) {   // tiếng chuông ngắn, không cần file
    try {
      var A = window.AudioContext || window.webkitAudioContext; if (!A) return; var c = tieng.c || (tieng.c = new A()); if (c.state === 'suspended') c.resume();
      var nh = kieu === 'bang' ? [784, 988, 1175, 1568] : [660, 523];
      nh.forEach(function (f, i) {
        var o = c.createOscillator(), g = c.createGain(), t = c.currentTime + i * (kieu === 'bang' ? .09 : .22);
        o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.16, t + .02); g.gain.exponentialRampToValueAtTime(.001, t + .7);
        o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + .75);
      });
    } catch (e) { }
  }
  var bangT = 0;
  function bang() {
    var cu = document.getElementById('gyBang'); if (cu) cu.remove(); clearTimeout(bangT);
    var w = innerWidth, h = innerHeight, k = document.createElement('div'); k.id = 'gyBang';
    var n = Math.round(Math.min(46, Math.max(24, w * h / 26000))), html = '';
    for (var i = 0; i < n; i++) {
      var sz = Math.round(46 + Math.random() * 64), x = Math.random() * w, y = h * (.15 + Math.random() * .8), dl = (Math.random() * .7).toFixed(2);
      var ch = Math.random() < .14 ? '赞' : '棒';
      html += '<span class="b' + (Math.random() < .35 ? ' v' : '') + '" style="left:' + (x - sz / 2) + 'px;top:' + (y - sz / 2) + 'px;width:' + sz + 'px;height:' + sz + 'px;font-size:' + Math.round(sz * .56) + 'px;animation-delay:' + dl + 's;'
        + '--dx:' + Math.round((Math.random() - .5) * 160) + 'px;--dy:' + Math.round(-120 - Math.random() * 260) + 'px;--r0:' + Math.round((Math.random() - .5) * 90) + 'deg;--r1:' + Math.round((Math.random() - .5) * 60) + 'deg;--t:' + (2.2 + Math.random() * 1.2).toFixed(2) + 's">' + ch + '</span>';
    }
    for (var j = 0; j < 22; j++) html += '<span class="s" style="left:' + Math.random() * w + 'px;top:' + Math.random() * h + 'px;animation-delay:' + (Math.random() * 1.4).toFixed(2) + 's">' + ['✨', '⭐', '🌟', '🎉'][j % 4] + '</span>';
    html += '<div class="to"><b>棒！</b><i>bàng · Giỏi quá!</i></div>';
    k.innerHTML = html; document.body.appendChild(k); tieng('bang');
    bangT = setTimeout(function () { k.remove(); }, 4200);
  }
  function doi(bat) {
    var cu = document.getElementById('gyDoi');
    if (bat === undefined) bat = !cu;
    if (!bat) { if (cu) cu.remove(); return false; }
    if (cu) return true;
    var k = document.createElement('div'); k.id = 'gyDoi'; k.setAttribute('role', 'dialog'); k.setAttribute('aria-label', 'Chờ một chút');
    k.innerHTML = '<div class="k"><svg viewBox="0 0 120 130" aria-hidden="true"><g class="chuong"><circle cx="60" cy="64" r="46" fill="#F9F3E3" stroke="#425961" stroke-width="6"/>'
      + '<circle cx="60" cy="64" r="38" fill="none" stroke="#C8A33A" stroke-width="1.5" stroke-dasharray="2 7.95"/>'
      + '<path d="M44 14h32M60 14v8M24 30l-8-8M96 30l8-8" stroke="#425961" stroke-width="6" stroke-linecap="round"/>'
      + '<g class="kim gi"><path d="M60 64V40" stroke="#425961" stroke-width="6" stroke-linecap="round"/></g>'
      + '<g class="kim ph"><path d="M60 64V30" stroke="#CF3D2F" stroke-width="4" stroke-linecap="round"/></g>'
      + '<circle cx="60" cy="64" r="5" fill="#CF3D2F"/></g></svg>'
      + '<div class="zh">等一下</div><div class="py">děng yíxià</div><div class="vi">Chờ mình một chút nhé…</div><div class="ch"><i></i><i></i><i></i></div>'
      + '<div class="tg">Bấm vào đây hoặc phím Esc để tắt</div></div>';
    k.addEventListener('click', function () { doi(false); });
    document.body.appendChild(k); tieng('doi');
    return true;
  }
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.getElementById('gyDoi')) { doi(false); } }, true);
  window.GYKhen = { bang: bang, doi: doi, dangDoi: function () { return !!document.getElementById('gyDoi'); } };
})();
