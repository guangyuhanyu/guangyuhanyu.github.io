/* Phong linh theo mùa: đổi tông dây, nút thắt, tua lụa, ánh quả cầu và 2 thẻ giấy (Giao tiếp / HSK khác màu nhau)
   + quả cầu lung linh nhẹ (quầng sáng thở, viền sáng, vệt sáng lướt, đốm lấp lánh). Tự đổi theo data-mua của trang. */
(function(){
var T={
 macdinh:null,
 xuan:{h:342,s:.42,giay:[[350,.55,.97],[345,.45,.92],[340,.38,.84]],chu:[345,.4,.28],ten:'Xuân · hồng đào'},
 ha:{h:165,s:.42,giay:[[150,.35,.96],[160,.32,.9],[165,.3,.8]],chu:[170,.45,.22],ten:'Hạ · xanh ngọc sen'},
 thu:{h:28,s:.55,giay:[[40,.6,.95],[35,.5,.88],[25,.45,.78]],chu:[20,.5,.25],ten:'Thu · hổ phách lá phong'},
 dong:{h:212,s:.22,giay:[[210,.25,.97],[212,.2,.92],[215,.18,.84]],chu:[215,.3,.25],ten:'Đông · xanh bạc tuyết'},
 tet:{h:4,s:.68,giay:[[45,.85,.93],[42,.75,.84],[8,.55,.78]],chu:[2,.65,.32],ten:'Tết · đỏ son vàng kim'},
 trungthu:{h:188,s:.62,giay:[[45,.75,.94],[40,.65,.85],[32,.6,.74]],chu:[25,.6,.27],ten:'Trung thu · vàng trăng'},
 doan:{h:272,s:.46,giay:[[268,.6,.95],[268,.5,.87],[268,.45,.75]],chu:[268,.45,.27],ten:'Đoan Ngọ · tím hoa xương bồ, xanh cốm'},
 nguyen:{h:238,s:.42,giay:[[40,.75,.94],[340,.6,.85],[238,.4,.7]],chu:[238,.45,.28],ten:'Nguyên Tiêu · chàm hoa đăng'},
 noel:{h:150,s:.38,giay:[[0,.55,.96],[355,.45,.9],[150,.3,.82]],chu:[150,.45,.2],ten:'Giáng sinh · xanh tùng đỏ'}
};
var G={"nguyen": [["#F5A3B7", "#E0708F", "#BC4169"], "#FFF6EA", ["#A3A9E6", "#7880C8", "#50559F"], "#FFF6EA"], "xuan": [["#FBEFF1", "#F4D9DE", "#E8B9C2"], "#7A2E44", ["#F3F8EE", "#E1EDD6", "#C5DBB8"], "#3F5A33"], "ha": [["#FCF1F0", "#F6DCDA", "#EDC0BD"], "#7A3B3B", ["#EEF8F5", "#D6EEE7", "#B5DDD0"], "#1F5A4E"], "thu": [["#FBF3E1", "#F2E0B8", "#E4C589"], "#6B4A12", ["#FBEDE6", "#F2D2C4", "#E2AE98"], "#7A3420"], "dong": [["#F5F7FA", "#E3E9F1", "#C9D5E4"], "#2D405A", ["#F3F1F7", "#E0DBEC", "#C6BEDB"], "#44395F"], "tet": [["#FCF4DC", "#F5E2A6", "#E9C86E"], "#7A4A06", ["#FCEDE8", "#F6CFC3", "#EBA595"], "#8E1E14"], "trungthu": [["#F3B49C", "#DE7F68", "#B4503F"], "#FFF6E2", ["#D9A3BF", "#B06A92", "#7D3F68"], "#FFF6E2"], "doan": [["#ECF7FE", "#BFE2F7", "#82BEE8"], "#174C78", ["#FAFBDD", "#EBF0A6", "#CFDB66"], "#4C5A10"], "noel": [["#FCEEEE", "#F4D3D3", "#E5AFAF"], "#7A1E24", ["#EEF5EF", "#D5E6D8", "#B3CFB8"], "#1F4A2C"]};
var HALO={macdinh:'#F3D98B',xuan:'#F6B7C8',ha:'#9FDCC8',thu:'#F2C17A',dong:'#BFD6EE',tet:'#F4CF6A',trungthu:'#4E8FB0',noel:'#F3D98B',doan:'#F3E3A0',nguyen:'#FFC978'};
function hex2hsl(h){h=h.replace('#','');var r=parseInt(h.substr(0,2),16)/255,g=parseInt(h.substr(2,2),16)/255,b=parseInt(h.substr(4,2),16)/255;var mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,s=0,hh=0;if(mx!==mn){var d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);hh=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;hh*=60}return[hh,s,l]}
function hsl(h,s,l){h=((h%360)+360)%360;var c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2,r,g,b;if(h<60){r=c;g=x;b=0}else if(h<120){r=x;g=c;b=0}else if(h<180){r=0;g=c;b=x}else if(h<240){r=0;g=x;b=c}else if(h<300){r=x;g=0;b=c}else{r=c;g=0;b=x}function f(v){return('0'+Math.round((v+m)*255).toString(16)).slice(-2)}return'#'+f(r)+f(g)+f(b)}
var HO=['#3F6670','#638B92','#9FBCC0','#7FA2A8','#C9DADB','#57808A','#7EA1A7','#A9C3C6','#2F5058','#6F959C','#4F7880','#1F3A40','#49717E','#AEC1C6','#8FACC3','#E1EBEC','#EEF4F4'];
var goc=false;
function luuGoc(){if(goc)return;goc=true;document.querySelectorAll('.chime svg [stop-color],.chime svg [fill],.chime svg [stroke],.hang svg [stroke]').forEach(function(el){['stop-color','fill','stroke'].forEach(function(a){var v=el.getAttribute(a);if(v)el.setAttribute('data-g-'+a,v)})})}
function chonKhoa(){var m=document.documentElement.dataset.mua||'',d=new Date();
  if(m==='dong'&&document.documentElement.classList.contains('gy-noel'))return'noel';
  if(m==='ha'&&document.documentElement.classList.contains('gy-doan'))return'doan';
  if(m==='thu'&&document.documentElement.classList.contains('gy-trung'))return'trungthu';
  if(m==='xuan'&&document.documentElement.classList.contains('gy-nguyen'))return'nguyen';
  return T[m]?m:'macdinh'}
var st=document.createElement('style');st.id='pl-mua';document.head.appendChild(st);
function ap(){luuGoc();var k=chonKhoa(),t=T[k],map={};
  if(t)HO.forEach(function(c){var x=hex2hsl(c);map[c.toLowerCase()]=hsl(t.h,t.s*(x[2]>.85?.6:1),x[2])});
  document.querySelectorAll('[data-g-stop-color],[data-g-fill],[data-g-stroke]').forEach(function(el){['stop-color','fill','stroke'].forEach(function(a){var v=el.getAttribute('data-g-'+a);if(!v)return;el.setAttribute(a,(t&&map[v.toLowerCase()])||v)})});
  var q=G[k];st.textContent=q?('.paper.l .sheet{background:linear-gradient(180deg,'+q[0][0]+' 0%,'+q[0][1]+' 55%,'+q[0][2]+' 100%)}.paper.l .sheet .v{color:'+q[1]+'}'
    +'.paper.r .sheet{background:linear-gradient(180deg,'+q[2][0]+' 0%,'+q[2][1]+' 55%,'+q[2][2]+' 100%)}.paper.r .sheet .v{color:'+q[3]+'}'):'';
  var h=HALO[k]||HALO.macdinh;document.querySelectorAll('#qcHalo stop[data-m]').forEach(function(s){s.setAttribute('stop-color',h)});
}
window.QC_MAU='#F3D98B';
/* Quả cầu lung linh: quầng sáng thở nhẹ phía sau, vệt sáng lướt qua mặt kính, vài đốm lấp lánh */
(function(){ /* quả cầu lung linh */
  var svg=document.querySelector('.bellsvg'); if(!svg||svg.querySelector('.qc-sang'))return;
  var NS='http://www.w3.org/2000/svg';
  function el(t,a,p){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
  var mau=window.QC_MAU||'#F3D98B';
  var defs=svg.querySelector('defs');
  var rg=el('radialGradient',{id:'qcHalo',cx:'50%',cy:'50%',r:'50%'},defs);
  el('stop',{offset:'0',  'stop-color':'#FFFFFF','stop-opacity':'.9'},rg);
  el('stop',{offset:'.55','stop-color':mau,'data-m':'1','stop-opacity':'.6'},rg);el('stop',{offset:'.8','stop-color':mau,'data-m':'1','stop-opacity':'.2'},rg);
  el('stop',{offset:'1',  'stop-color':mau,'data-m':'1','stop-opacity':'0'},rg);
  var lg=el('linearGradient',{id:'qcVet',x1:'0',y1:'0',x2:'1',y2:'0'},defs);
  el('stop',{offset:'0','stop-color':'#fff','stop-opacity':'0'},lg);el('stop',{offset:'.5','stop-color':'#fff','stop-opacity':'.95'},lg);el('stop',{offset:'1','stop-color':'#fff','stop-opacity':'0'},lg);
  /* quầng sáng: đặt ngay trước quả cầu */
  var cau=svg.querySelector('g[clip-path="url(#sphere)"]');
  var halo=el('circle',{cx:180,cy:151,r:118,fill:'url(#qcHalo)','class':'qc-sang qc-halo'});
  cau.parentNode.insertBefore(halo,cau);
  /* vệt sáng lướt + đốm lấp lánh: trên mặt kính */
  var g=el('g',{'class':'qc-sang','clip-path':'url(#sphere)'},null);
  el('rect',{x:-40,y:70,width:46,height:170,fill:'url(#qcVet)',transform:'rotate(24 180 151)','class':'qc-vet'},g);
  cau.parentNode.insertBefore(g,cau.nextSibling);
  var vien=el('path',{d:'M133.5 206A72 72 0 1 1 226.5 206',fill:'none',stroke:'#FFF6D8','stroke-width':'2.2','class':'qc-sang qc-vien',style:'filter:drop-shadow(0 0 4px #F6D27A) drop-shadow(0 0 10px rgba(246,210,122,.7))'},null);
  cau.parentNode.insertBefore(vien,g.nextSibling);
  var sao=[[150,108,8,0],[214,126,6,1.1],[164,186,5,2.2],[202,92,4.5,3.1],[132,152,4,1.7],[226,172,5,.6],[96,120,4,2.6],[262,110,4.5,.3],[86,190,3.5,1.4],[272,196,4,2.9]];
  sao.forEach(function(s){var gg=el('g',{transform:'translate('+s[0]+' '+s[1]+')'},null);
    var p=el('path',{d:'M0 -'+s[2]+' Q0 0 '+s[2]+' 0 Q0 0 0 '+s[2]+' Q0 0 -'+s[2]+' 0 Q0 0 0 -'+s[2]+'Z',fill:'#FFFBEA','class':'qc-sao',style:'animation-delay:'+s[3]+'s'},gg);
    svg.appendChild(gg);});
  var st=document.createElement('style');
  st.textContent='.qc-halo{transform-origin:180px 151px;animation:qcTho 4.5s ease-in-out infinite}'
   +'@keyframes qcTho{0%,100%{opacity:.55;transform:scale(.96)}50%{opacity:.85;transform:scale(1.03)}}'
   +'.qc-vien{animation:qcVien 4.5s ease-in-out infinite}@keyframes qcVien{0%,100%{opacity:.45}50%{opacity:1}}'+'.qc-vet{animation:qcLuot 5.5s ease-in-out infinite}'
   +'@keyframes qcLuot{0%,55%{transform:rotate(24deg) translateX(0);transform-origin:180px 151px}85%,100%{transform:rotate(24deg) translateX(250px);transform-origin:180px 151px}}'
   +'.qc-sao{transform-box:fill-box;transform-origin:center;opacity:0;filter:drop-shadow(0 0 3px #F6C64E) drop-shadow(0 0 6px rgba(246,198,78,.8));animation:qcSao 3.2s ease-in-out infinite}'
   +'@keyframes qcSao{0%,100%{opacity:0;transform:scale(.3) rotate(0)}45%{opacity:1;transform:scale(1) rotate(45deg)}70%{opacity:0;transform:scale(.4) rotate(90deg)}}'
   +'@media (prefers-reduced-motion:reduce){.qc-halo,.qc-vet,.qc-sao{animation:none}.qc-sao{opacity:.8}}';
  document.head.appendChild(st);
})();

ap();
new MutationObserver(ap).observe(document.documentElement,{attributes:true,attributeFilter:['data-mua']});
})();
