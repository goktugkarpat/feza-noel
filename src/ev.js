/* Fezan Noel • Gece köyü. Ölçek metre. Kapı eşiği 0,0,0, cephe +Z. */
(function (W) {
'use strict';
const T=W.THREE, PI=Math.PI, TAU=2*PI, {sin,cos,abs,sqrt,pow,min,max}=Math;
const clip=x=>max(0,min(1,x)), ru=x=>x*x*(3-2*x), mix=(a,b,t)=>a+(b-a)*t;
const COLORS=new Map();
function rgb(c){if(typeof c!=='number')return c;let v=COLORS.get(c);if(!v){const a=new T.Color(c);v=[a.r,a.g,a.b];COLORS.set(c,v)}return v}
function tint(c,h){const a=rgb(c);return [a[0]*h,a[1]*h,a[2]*h]}
function mixColor(c,d,t){const a=rgb(c),b=rgb(d);return [mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)]}
const snow=0xf6fbff, ice=0xc5e1fa, blueIce=0x91badf,cream=0xffebc9, timber=0x773532, gold=0xf4ae43, brass=0xb6652e, pine=0x11684c, fir=0x239060, cherry=0xe82e43;
const bulbs=[0xff355f,0xffaf3d,0x3de1d9,0xffe094,0xe062ff,0xa4ed5c];
const palette=[
 [[0x9e393b,0x4e2534,0xe79749,0x06675e],[0x227c75,0x183d49,0xc48646,0xc4363c],[0xce6536,0x633441,0xecae65,0x126456],[0xf5c678,0x613834,0xbb5933,0x0e7277]],
 [[0xff8f99,0x9b3152,0xf7d0aa,0xb5394e],[0x49ac9b,0x165662,0xaff2df,0xdf3151],[0xd66a4e,0x772b38,0xf5c896,0x247766],[0xebaa63,0x772941,0xffe8ba,0x913950]],
 [[0x488cb6,0x183251,0x83cbd6,0xca3640],[0x296174,0x1c344c,0x82c4cb,0xe09a32],[0x935a90,0x442848,0xe2ac6e,0x197d97],[0xcb4947,0x4d2839,0xfac374,0x245577]],
 [[0xb24f37,0x432535,0xe99351,0x186457],[0x865234,0x3b2431,0xedaf58,0x22907d],[0xdf9349,0x652d39,0x9e5535,0x9c2439],[0x326361,0x213749,0xd7995e,0xc9393e]],
 [[0x8b63ad,0x392652,0xe49668,0x24605d],[0xe04051,0x702145,0xffbe5e,0x295585],[0x24978b,0x164556,0x99e3cf,0xa5324c],[0xd99e48,0x583055,0x9e5358,0xd13f4c]]];
function seed(s){return ()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
const atlasMap={};
function atlas(){
 if(atlasMap.main)return atlasMap.main;
 if(typeof document==='undefined')return null;
 const c=document.createElement('canvas');c.width=1024;c.height=1280;const g=c.getContext('2d');
 const rect=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)};
 function oval(x,y,r,s,cl){g.fillStyle=cl;g.beginPath();g.ellipse(x,y,r,s,0,0,TAU);g.fill()}
 function poly(p,f){g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fillStyle=f;g.fill()}
 function line(x,y,u,v,f,w){g.strokeStyle=f;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()}
 function star(x,y,r,f){let a=[];for(let j=0;j<10;j++){let q=j*PI/5-PI/2,z=j%2?r*.45:r;a.push(x+cos(q)*z,y+sin(q)*z)}poly(a,f)}
 for(let n=0;n<20;n++){
 g.save();g.translate(n%4*256,(n>>2)*256);g.beginPath();g.rect(0,0,256,256);g.clip();
 const rn=seed(n*133+111),cl=[['#ffe37a','#fff8cf','#ff9870','#b74335'],['#ffc472','#ffffcf','#f59b4a','#bf4c2e'],['#ffdf70','#fffad3','#ffb548','#ca5751'],['#fcd576','#fff7b1','#f68358','#9a313e']][n%4];
 let bg=g.createRadialGradient(124,94,45,125,108,169);[0,.38,.75,1].forEach((s,i)=>bg.addColorStop(s,cl[[1,0,2,3][i]]));rect(0,0,256,256,bg);
 const dk='#8d3142',shade='#c35233',lt='#f18e44',sil='#a44233';
 if(n>=15){
  // Açık kapının ardındaki ahşap oda. Halı, aplikler ve bezemeler her sokağa özeldir.
  const district=n-15;
  const rug=['#b03829','#a02a50','#317996','#a64234','#90466b'][district];
  const leaf=['#537455','#b64536','#38758a','#867136','#b13d62'][district];
  const wall=g.createLinearGradient(0,0,256,0);
  [[0,'#973427'],[.2,'#f5a24c'],[.43,'#ffe197'],[.59,'#ffe294'],[.8,'#f2a551'],[1,'#a03c21']].forEach(a=>wall.addColorStop(a[0],a[1]));rect(0,0,256,260,wall);
  poly([35,39,221,39,198,187,55,187],'rgba(255,241,179,.28)');
  for(let i=0;i<9;i++)rect(46+i*21,58,2,140,'rgba(191,95,47,.14)');
  rect(0,176,256,27,'#dd8a48');rect(0,178,256,4,'#eaa04b');rect(0,188,256,7,'#ba5f35');
  poly([0,194,256,194,256,256,0,256],'#db8444');
  for(let i=0;i<8;i++)line(0,194+i*12,256,194+i*12,'rgba(168,85,53,.33)',1);
  for(let i=-4;i<=4;i++)line(125+i*18,194,125+i*52,256,'rgba(168,85,53,.35)',1);
  poly([88,198,168,198,261,256,-6,256],rug);
  line(64,217,194,217,'#f9b763',3);line(20,244,236,244,'#ffc865',5);
  for(let j=-2;j<=2;j++)star(128+j*29,230,7,'#ffd37e');
  for(let s=0;s<=1;s++){
   g.save();if(s){g.translate(256,0);g.scale(-1,1)}
   g.translate(15,0);
   poly([-16,22,44,53,44,194,0,216],'#cc713a');
   for(let i=0;i<3;i++)rect(5+i*14,31,5,161,'rgba(255,172,95,.47)');
   rect(34,45,12,151,'#ab5537');
   rect(4,142,55,56,leaf);rect(1,138,63,9,'#b85536');rect(6,153,50,3,'#faab51');rect(6,187,52,5,'#e88230');
   if(s===0){
    for(let j=0;j<3;j++){
     const x=13+16*j,y=j===1?92:105;
     rect(x,y,9,139-y,'#ffebae');oval(x+4,y-6,4,7,'#fffbe2')
    }
   }else{
    rect(26,119,7,20,'#6b3c32');
    for(let j=2;j>=0;j--)poly([31,61+j*17,17-7*j,97+17*j,45+7*j,97+17*j],leaf);
    star(31,67,10,'#ffea7e');for(let j=0;j<7;j++)oval(31+sin(j*5)*14,89+j*6,3,3,j%2?'#ffe78d':'#ee7440')
   }
   g.restore()
  }
  // Arkadaki şöminenin alevleri ve rafında küçük oyuncaklar.
  rect(81,149,94,43,'#c9733b');rect(75,145,105,8,'#b96036');rect(79,141,99,5,'#e99642');
  rect(94,165,67,25,'#91412d');oval(127,166,33,10,'#91412d');
  for(let i=0;i<4;i++){
   const x=104+i*15;oval(x,184,9,7,'#ff9e42');poly([x-7,185,x+5,175-8*rn(),x+7,185],'#fff0ac')
  }
  for(let i=0;i<3;i++){let x=101+i*27;oval(x,134,8,6,i%2?leaf:rug);oval(x,128,5,4,'#fec46e')}
    // Kapıdan görülen duvar: her semte ayrı bir minik yılbaşı hikâyesi.
  const brass='#d7802d',amber='#ffbf44',ivory='#fff0ba',umber='#7b3840',spruce='#387256',blue='#376781';
  g.save();g.translate(128,89);g.scale(1,.655);
  if(!district){
   line(0,-80,0,-39,brass,4);star(0,-19,46,brass);star(0,-19,36,ivory);
   for(let i=-1;i<=1;i+=2){
    line(38*i,-72,38*i,20,brass,3);star(38*i,26,13,brass);star(38*i,26,8,ivory)
   }
  }else if(district===1){
   // Baharatlı tarçın kurabiyesi ve minik krema düğmeleri.
   g.strokeStyle='#bc542f';g.lineCap='round';g.lineWidth=21;
   g.beginPath();g.moveTo(-38,-7);g.quadraticCurveTo(-4,28,36,-9);g.moveTo(-21,44);g.lineTo(0,18);g.lineTo(20,46);g.stroke();
   oval(0,8,21,25,'#c45a29');oval(0,-28,31,28,'#b14d23');oval(0,-30,28,24,'#e68632');
   for(let j=-1;j<=1;j+=2){
    oval(j*11,-36,4,5,umber);oval(j*17,-24,5,4,'#cf3829');
    poly([0,-1,j*15,-9,j*15,8],spruce)
   }
   g.beginPath();g.arc(0,-29,10,.2,2.94);g.strokeStyle=ivory;g.lineWidth=3.8;g.stroke();
   for(const y of [8,22])oval(0,y,5,5,ivory)
  }else if(district===2){
   oval(0,0,54,54,umber);oval(0,0,50,50,amber);oval(0,0,43,43,blue);
   oval(-18,-18,11,11,ivory);star(22,-22,7,ivory);
   poly([-29,10,27,10,21,25,-15,25],ivory);
   poly([-1,-25,-1,6,-21,6],ivory);poly([3,-21,25,6,3,6],amber);
   for(let j=0;j<8;j++)oval(cos(j*PI/4)*46,sin(j*PI/4)*46,3,3,ivory)
  }else if(district===3){
   oval(0,-8,51,51,umber);oval(0,-8,47,47,amber);oval(0,-8,42,42,'#fff3b1');
   rect(-24,-28,22,19,rug);rect(-18,-23,11,11,ivory);
   rect(-25,-10,49,13,blue);rect(-29,-33,31,7,blue);rect(11,-25,9,22,blue);
   rect(6,-26,18,6,umber);rect(-28,1,58,6,rug);
   for(let j=0;j<2;j++){oval(-13+j*28,11,11,11,umber);oval(-13+j*28,11,6,6,amber)}
   for(let j=-2;j<=2;j++)poly([j*22-11,36,j*22,56,j*22+9,36],j%2?blue:rug)
  }else{
   // Boyalı gramofonun çiçek biçimli borusu ve kurmalı dolabı.
   oval(0,-3,52,53,umber);oval(0,-3,48,49,'#fece67');oval(0,-3,43,44,'#a44c59');
   line(-24,23,-23,-9,amber,6);line(-23,-9,7,-14,amber,7);
   poly([-17,-11,24,-34,24,1],ivory);oval(25,-16,6,18,amber);
   rect(-26,11,48,15,ivory);rect(-20,15,36,8,brass);
   for(let j of [-1,1]){const x=j*36;line(x,-61,x,-37,brass,4);oval(x-5,-36,8,6,brass)}
  }
  g.restore();
  for(let j=0;j<=16;j++){
   const x=16+14*j,y=19+17*sin(j*PI/16);
   oval(x,y,13,6,leaf);if(j%2===0)oval(x,y+5,5,4,j%4?'#ffce59':'#ff8569')
  }
 }else{
 for(let k=0;k<29;k++)oval(8+rn()*240,6+rn()*235,2,2,'#fffbe2');
 const typ=n;
 if(typ===0){let x=92;
 rect(x-7,164,14,57,sil);for(let r=2;r>=0;r--){let y=75+r*28,w=26+r*15;poly([x,y-9,x-w,y+57,x+w,y+57],r===2?sil:shade);line(x-w*.6,y+40,x+w*.5,y+51,'#ffbb57',5)}
 star(x,60,19,'#fffce4');for(let j=0;j<12;j++)oval(x+sin(j*5)*j*3,87+j*9,4,4,'#ffdb6f');
 rect(116,192,43,29,dk);rect(133,192,6,29,'#ffed82');rect(75,202,34,20,shade)
 }else if(typ===1){
 for(let k=0;k<2;k++){let y=122+k*68;rect(0,y,256,10,shade);for(let x=0;x<225;x+=27+22*rn()){let h=22+25*rn();rect(x,y-h,23,h,k?sil:lt);rect(x-2,y-h-4,27,7,shade);rect(x+5,y-h*.72,13,11,'#ffce77')}}
 }else if(typ===2){
 for(let j=0;j<2;j++){let x=68+j*125,h=j?121:94;line(x,0,x,h-13,shade,3);star(x,h,31,j?'#ffeb8a':'#ffca4b')}
 let x=89;oval(x,206,36,46,sil);oval(x,165,35,27,sil);poly([x-32,163,x-34,124,x-5,149,x+32,126,x+30,165],sil);g.lineCap='round';g.strokeStyle=sil;g.lineWidth=12;g.beginPath();g.moveTo(x+17,219);g.bezierCurveTo(x+96,215,x+48,155,x+87,171);g.stroke()
 }else if(typ===3){
 for(let j=1;j<=4;j++){let x=50*j,y=36+36*rn();line(x,0,x,y,shade,2);oval(x,y,10,12,j%2?shade:lt)}
 for(let k=0;k<2;k++){let y=174+50*k;rect(0,y,256,10,sil);for(let j=0;j<3;j++){let x=54+74*j;oval(x,y-15,33,16,k?dk:shade);for(let v=0;v<3;v++)line(x-18+v*13,y-26,x-10+v*13,y-14,lt,4)}}
 }else if(typ===4){
 rect(0,192,256,64,sil);for(let j=0;j<3;j++){let x=43+81*j;rect(x-29,143,56,54,j%2?shade:dk);rect(x-34,140,67,13,sil);rect(x-6,142,12,59,'#f8b759');oval(x-11,129,13,10,shade);oval(x+11,129,13,10,shade)}
 }else if(typ===5){
 for(let j=0;j<4;j++){let x=44+j*55,h=70+rn()*46;line(x,0,x,h,shade,3);star(x,h,18,'#fff');rect(x-9,h+56,18,90,shade);oval(x,h+42,6,12,'#fff')}rect(0,220,256,36,dk)
 }else if(typ===6){
 // Sıcak kakao.
 g.strokeStyle=sil;g.lineWidth=15;g.beginPath();g.arc(167,159,29,0,TAU);g.stroke();
 oval(117,211,85,9,shade);rect(62,134,108,27,dk);oval(116,158,54,50,dk);
 oval(116,134,54,8,shade);oval(115,134,43,5,lt);
 star(104,173,19,'#ffce70');star(148,170,9,'#ffe299');
 for(let j=0;j<3;j++)for(let i=0;i<10;i++)line(87+j*29+sin(i*.6)*7,126-i*7,87+j*29+sin(i*.6+.6)*7,119-i*7,'#ffffee',7-i*.41);
 }else if(typ===7){
 // Ocağın üzerine asılı çoraplar.
 rect(0,87,256,8,sil);rect(0,101,256,4,lt);
 for(let i=0;i<2;i++){
  const x=62+i*96,l=i?143:164;
  line(x,91,x+13,l,sil,30);oval(x+26,l,26,18,sil);
  line(x-20,107,x+24,99,'#ffbe61',12);star(x+7,126,9,'#ffd080')
 }
 for(let i=0;i<4;i++){let x=55+i*49;rect(x-9,192,18,34,dk);oval(x,180,6,12,'#fffde0')}
 }else if(typ===8){
 // Tahta tren.
 line(5,216,242,216,sil,9);rect(63,148,149,41,sil);rect(156,108,51,74,dk);rect(148,99,65,12,sil);rect(67,118,18,45,shade);rect(63,111,26,11,sil);
 rect(45,151,34,31,dk);rect(166,118,29,26,'#ffcd73');
 for(let j=0;j<3;j++){let x=j===2?176:69+j*42,r=j===2?25:18;oval(x,191,r,r,dk);oval(x,191,r*.54,r*.54,lt);oval(76+j*11,99-17*j,6+j*3,6+j*3,'#fffceb')}
 }else if(typ===9){
 // Küçük bir şömine.
 rect(37,130,182,99,sil);rect(24,119,207,14,dk);rect(58,157,141,67,dk);oval(128,163,70,29,dk);
 for(let i=0;i<3;i++){
  const x=87+42*i;oval(x,199,22,29,lt);poly([x-21,189,x+6,151,x+19,186],'#ff9733');
  oval(x,203,13,23,'#fff281')
 }
 for(let i=0;i<3;i++){let x=65+63*i;rect(x-11,79,22,40,shade);oval(x,74,7,8,'#ffffbd');star(x,72,13,'#fffce9')}
 }else if(typ===10){
 // Denizcinin yelkenlisi.
 poly([45,163,213,163,172,203,76,203],sil);rect(138,55,7,126,dk);
 poly([133,46,133,154,51,154],dk);poly([149,63,149,154,207,154],shade);
 poly([142,40,184,53,142,68],sil);star(98,124,16,'#ffbd61');
 for(let i=0;i<4;i++)oval(86+i*30,178,5,5,'#fff4a0');
 for(let x=25;x<231;x+=32)oval(x,224,19,15,shade)
 }else if(typ===11){
 // Ayıcık.
 for(let i of [-1,1]){
  const x=112+i*46;oval(x,102,22,22,sil);oval(x,102,12,11,lt);oval(x,160,19,31,sil);oval(x,206,27,24,dk)
 }
 oval(112,186,41,48,sil);oval(112,123,53,41,sil);
 oval(112,137,28,19,'#f8ad69');oval(112,129,12,7,dk);
 for(let i of [-1,1])oval(112+i*23,115,6,7,'#ffe694');star(112,187,16,'#ffe695')
 }else if(typ===12){
 // Buz kremalı pasta.
 for(let j=0;j<3;j++){
  let y=191-j*34,w=85-18*j;
  rect(128-w,y,w*2,29,j%2?lt:sil);rect(123-w,y-4,w*2+10,10,shade);
  for(let i=0;i<=4;i++)oval(128+(i*.5-1)*(w-7),y+5,9,10,'#ffeebd')
 }
 for(let j=0;j<4;j++){let x=87+28*j;rect(x-5,83,10,36,dk);oval(x,73,5,11,'#fffce0')}
 }else if(typ===13){
 // Kitaplar ve masa lambası.
 rect(0,208,256,15,dk);
 for(let i=0;i<5;i++){let x=124+i*21,y=126+29*sin(i*2.71);rect(x,y,17,212-y,i%2?sil:shade);rect(x,y+15,17,7,'#ffd678');rect(x,181,17,4,'#ffce75')}
 rect(81,123,8,82,dk);oval(85,203,31,8,dk);poly([42,137,63,79,110,79,131,137],sil);oval(86,136,44,8,'#ffffdf');star(86,106,13,'#ffce67')
 }else{
 for(let i=0;i<3;i++){let x=62+i*67,y=i===1?105:169;line(x,0,x,y,shade,4);star(x,y,i===1?54:38,sil);star(x,y,i===1?38:23,'#fff3aa');for(let j=0;j<3;j++)oval(x,26+j*18,4,4,'#fff5af')}
 }
 rect(0,222,256,34,'#aa412f');
 const curtain=['#b03a20','#8d2839','#a94e22','#a71c2d','#b03c21','#c14a32','#b5364a','#873234','#8f2d2d','#a73c21','#8e3338','#c23a21','#a9262e','#a33526','#cc5523'][n];
 for(let j=0;j<2;j++){g.save();if(j){g.translate(256,0);g.scale(-1,1)}g.beginPath();g.moveTo(0,0);g.lineTo(79,0);g.quadraticCurveTo(63,96,24,137);g.lineTo(42,256);g.lineTo(0,256);g.closePath();g.fillStyle=curtain;g.fill();line(7,145,44,6,shade,7);line(0,143,33,135,'#ffcd64',11);g.restore()}
 }
 let sh=g.createLinearGradient(0,0,0,256);sh.addColorStop(0,'rgba(123,17,20,.75)');sh.addColorStop(.23,'rgba(254,200,50,.01)');sh.addColorStop(.74,'rgba(255,190,99,.18)');sh.addColorStop(1,'rgba(153,52,13,.79)');rect(0,0,256,256,sh);
 g.restore()
 }
 let tex=atlasMap.main=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=2;return tex
}

/* Bez, ahşap ve karda aynı boyalı yüzey pürüzü.
   Bir kez üretilir, çevrimdışı WebGL'de ek dosya bekletmez. */
function patina(){
 if(atlasMap.grain)return atlasMap.grain;
 if(typeof document==='undefined')return null;
 const canvas=document.createElement('canvas');canvas.width=canvas.height=512;
 const g=canvas.getContext('2d'),img=g.createImageData(512,512),p=img.data,rnd=seed(30391),waves=[];
 for(let n of [8,16,32,128]){
  const noise=Array.from({length:n*n},()=>rnd()-.5);
  waves.push((x,y)=>{
   const a=x*n/512,b=y*n/512,i=a|0,j=b|0,f=ru(a-i),h=ru(b-j);
   const point=(u,v)=>noise[u%n+(v%n)*n];
   return mix(mix(point(i,j),point(i+1,j),f),mix(point(i,j+1),point(i+1,j+1),f),h)
  })
 }
 for(let i=0;i<512*512;i++){
  const x=i%512,y=i>>9;
  const q=235+16*waves[0](x,y)+14*waves[1](x,y)+13*waves[2](x,y)+8*waves[3](x,y)+14*(rnd()-.5);
  p[i*4]=p[i*4+1]=p[i*4+2]=q;p[i*4+3]=255
 }
 g.putImageData(img,0,0);
 for(let j=0;j<1370;j++){
  const x=rnd()*512,y=rnd()*512,span=2+20*rnd();
  g.strokeStyle=rnd()<.55?'rgba(245,247,255,.23)':'rgba(83,78,70,.036)';g.lineWidth=.5+1.73*rnd();
  g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+span*.4,y+1,x+span*.8,y-1,x+span,y-2);g.stroke()
 }
 const t=atlasMap.grain=new T.CanvasTexture(canvas);t.anisotropy=2;t.wrapS=t.wrapT=T.RepeatWrapping;
 t.colorSpace=T.SRGBColorSpace;return t
}



const unit=new Map();
function primitive(k,n=8,m=5){
 const id=k+n+'_'+m;
 if(unit.has(id))return unit.get(id);
 const g=k==='b'?new T.BoxGeometry():k==='s'?new T.SphereGeometry(1,n,m):k==='c'?new T.CylinderGeometry(1,1,1,n):k==='o'?new T.OctahedronGeometry(1):new T.ConeGeometry(1,1,n);
 const p=g.attributes.position.array,h=g.attributes.normal.array;
 // Küre dilimi birleşimleri ve silindir tabanlarındaki çoklu merkezler,
 // boya ve yüz yönü aynıysa tek köşe olabilir. Kutu kenarı keskin kalır.
 const ids=new Map(),xyz=[],indices=[];
 const addPoint=i=>{
  const j=i*3;
  const tag=[p[j],p[j+1],p[j+2],h[j],h[j+1],h[j+2]].map(r=>Math.round(1e5*r)).join(',');
  if(!ids.has(tag)){ids.set(tag,xyz.length/3);xyz.push(p[j],p[j+1],p[j+2])}
  indices.push(ids.get(tag))
 };
 if(g.index)for(const i of g.index.array)addPoint(i);
 else for(let i=0;i<p.length/3;i++)addPoint(i);
 const v={a:new Float32Array(xyz),idx:new Uint16Array(indices)};
 unit.set(id,v);g.dispose();return v
}
// Üçgenlerin alan ağırlıklı ortak normalleri. Sonuçta her normal üç bayt.
let scratchNormals=new Float32Array(0);
function normalsFor(p,idx){
 if(scratchNormals.length<p.length)scratchNormals=new Float32Array(p.length);
 const q=scratchNormals;q.fill(0,0,p.length);
 for(let j=0;j<idx.length;j+=3){
  const a=idx[j]*3,b=idx[j+1]*3,c=idx[j+2]*3;
  const x=p[c]-p[b],y=p[c+1]-p[b+1],z=p[c+2]-p[b+2];
  const u=p[a]-p[b],v=p[a+1]-p[b+1],w=p[a+2]-p[b+2];
  const X=y*w-v*z,Y=z*u-w*x,Z=x*v-u*y;
  q[a]+=X;q[b]+=X;q[c]+=X;q[a+1]+=Y;q[b+1]+=Y;q[c+1]+=Y;q[a+2]+=Z;q[b+2]+=Z;q[c+2]+=Z
 }
 const out=new Int8Array(p.length);
 for(let j=0;j<p.length;j+=3){
  const x=q[j],y=q[j+1],z=q[j+2],h=127/(Math.sqrt(x*x+y*y+z*z)||1);
  out[j]=Math.round(x*h);out[j+1]=Math.round(y*h);out[j+2]=Math.round(z*h)
 }
 return out
}

// Sabit katı cisimlerin, ön taraftaki bütün oyun kameralarından kesin
// olarak ters kalan yüzlerini kaldır. Normaller tam kapalı hacimden çıkar.
// Kapı ve hareketli parçalarda açı sürekli değişir, onlara dokunma.
function trimClosed(p,idx,spans){
 if(!spans.length)return idx;
 let o=0,k=0;
 for(let i=0;i<idx.length;i+=3){
  while(k<spans.length&&i>=spans[k+1])k+=2;
  const a=idx[i]*3,b=idx[i+1]*3,c=idx[i+2]*3;
  if(k<spans.length&&i>=spans[k]){
   const x=p[c]-p[b],y=p[c+1]-p[b+1],z=p[c+2]-p[b+2];
   const u=p[a]-p[b],v=p[a+1]-p[b+1],w=p[a+2]-p[b+2];
   const X=y*w-v*z,Y=z*u-w*x,Z=x*v-u*y;
   if(Z<0&&-Z>2.244*abs(X)+1.092*abs(Y))continue;
   if(Y<0&&max(p[a+1],p[b+1],p[c+1])<.54&&abs(X)+abs(Z)<-.015*Y)continue
  }
  idx[o++]=idx[i];idx[o++]=idx[i+1];idx[o++]=idx[i+2]
 }
 return idx.subarray(0,o)
}

const cache=new Map();
function kit(no,k,special,landmark){
 const pins=[];
 const G=()=>({p:[],c:[],u:[],i:[],closed:[]}),buffers=[G(),G(),G(),G()],lights=[],windows=[],chim=[],glows=[],rnd=seed(82+no*289+k*325);
 const shuf=n=>Math.floor(rnd()*n), r=(a,b)=>mix(a,b,rnd());
 let rot=new T.Matrix4(),block=0;
 const M=new T.Matrix4(), E=new T.Euler(), Q=new T.Quaternion();
 function move(x,y,z,angle,fn,rz=0,rx=0){
  const old=rot;rot=new T.Matrix4().makeRotationFromEuler(E.set(rx,angle,rz,'YXZ')).setPosition(x,y,z).premultiply(old);fn();rot=old
 }
 const vec=(x,y,z)=>new T.Vector3(x,y,z).applyMatrix4(rot);
 function add(b,x,y,z,c,u=0,v=0,A=rot.elements){
  const i=b.p.length/3;b.p.push(A[0]*x+A[4]*y+A[8]*z+A[12],A[1]*x+A[5]*y+A[9]*z+A[13],A[2]*x+A[6]*y+A[10]*z+A[14]);b.c.push(c[0],c[1],c[2]);if(b===buffers[1])b.u.push(u,v);return i
 }
 function solid(k,x,y,z,w,h,d,color,n,m,rz,rx,q){
  if(!w||!h||!d)return;
  const b=buffers[block],{a,idx}=primitive(k,n,m),p=b.p.length/3,cc=rgb(color);
  if(q)M.makeRotationFromQuaternion(q);else if(rz||rx)M.makeRotationFromEuler(E.set(rx||0,0,rz||0));else M.identity();
  const e=M.elements;e[0]*=w;e[1]*=w;e[2]*=w;e[4]*=h;e[5]*=h;e[6]*=h;e[8]*=d;e[9]*=d;e[10]*=d;M.setPosition(x,y,z).premultiply(rot);
  // Sabit yapıdaki kutuların kameraya tam ters bakan kapalı arka yüzü.
  const rear=block===0&&k==='b'&&e[10]>.997*d;
  const al=a.length-(rear?12:0),end=idx.length-(rear?6:0);
  if(block===0||block===2)b.closed.push(b.i.length,b.i.length+end);
  for(let j=0;j<al;j+=3)add(b,a[j],a[j+1],a[j+2],cc,0,0,e);
  for(let j=0;j<end;j++)b.i.push(p+idx[j]);
 }
 function box(x,y,z,w,h,d,c,rz=0,rx=0){solid('b',x,y,z,w,h,d,c,0,0,rz,rx)}
 function egg(x,y,z,w,h,d,c,n=8,m=4,rz=0){solid('s',x,y,z,w,h,d,c,n,m,rz)}
 function berry(x,y,z,rad,c){solid('o',x,y,z,rad,rad,rad,c)}
 function rod(x,y,z,w,h,d,c,n=8,rz=0,rx=0){solid('c',x,y,z,w,h,d,c,n,0,rz,rx)}
 const dy=new T.Vector3(0,1,0),seg=new T.Vector3();
 function bar(a,b,w,c,n=0,d){
  seg.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);const len=seg.length();if(len<1e-5)return;
  Q.setFromUnitVectors(dy,seg.normalize());solid(n?'c':'b',(a[0]+b[0])*.5,(a[1]+b[1])*.5,(a[2]+b[2])*.5,n?w*.5:w,len+.002,d||(n?w*.5:w),c,n,0,0,0,Q)
 }
 function flat(path,z,c,layer=block,cell=-1){
  const b=buffers[layer],p=b.p.length/3,l=path.length;
  const vs=path.map(([x,y])=>new T.Vector2(x,y));
  let idx;if(l===4&&cell>=0)idx=[[0,1,2],[2,3,0]];else idx=T.ShapeUtils.triangulateShape(vs,[]);
  const cc=rgb(c);let x0=1e3,x1=-1e3,y0=1e3,y1=-1e3;
  if(cell>=0)for(const [x,y] of path){x0=min(x,x0);x1=max(x,x1);y0=min(y,y0);y1=max(y,y1)}
  for(const [x,y] of path)add(b,x,y,z,cc,cell<0?0:(.02+cell%4+.96*(x-x0)/(x1-x0))/4,cell<0?0:(.02+4-(cell>>2)+.96*(y-y0)/(y1-y0))/5);
  for(const e of idx)b.i.push(p+e[0],p+e[1],p+e[2])
 }
 function strip(rows,cols,fn,flip=false,layer=block){
  const b=buffers[layer],p=b.p.length/3;
  for(let y=0;y<=rows;y++)for(let x=0;x<=cols;x++){
   const [u,v,w,c]=fn(x/cols,y/rows,x,y);
   add(b,u,v,w,rgb(c));if(x&&y){const d=p+y*(cols+1)+x,a=d-cols-2,e=a+1,f=d-1;if(!flip)b.i.push(a,e,d,d,f,a);else b.i.push(a,f,d,d,e,a)}
  }
 }
 // Köşe noktalarını ortak tutarak kemer ve kasa kenarlarını kesintisiz birleştir.
 function outline(path,z,w,c,n=0,depth=0){
  const count=path.length;
  const side=path.map(([x,y],i)=>{
    const p=path[(i+1)%count],a=p[1]-y,b=x-p[0],d=Math.hypot(a,b)||1;
    return [a/d,b/d]
  });
  const normal=side.map(([u,v],i)=>{
    const a=side[(i+count-1)%count],s=w*.5/max(.25,1+a[0]*u+a[1]*v);
    return [(u+a[0])*s,(v+a[1])*s]
  });
  const edge=(i,r,d)=>{i%=count;return [path[i][0]+r*normal[i][0],path[i][1]+r*normal[i][1],d,c]};
  strip(1,count,(u,v,i)=>edge(i,1-2*v,z+depth*.5));
  for(let s of [-1,1])strip(1,count,(u,v,i)=>edge(i,s,z+depth*(v-.5)),s===-1)
 }
 function lathe(x,y,z,profile,c,n=12){
  strip(profile.length-1,n,(a,t,i,j)=>{const [v,b,cl]=profile[j];return [x+b*sin(TAU*a),y+v,z+b*cos(TAU*a),cl||c]})
 }
 function star(x,y,z,w,c,back){
  const ring=[];for(let i=0;i<10;i++){const f=i*PI/5,b=i%2?.45:1;ring.push([x+w*b*sin(f),y+w*b*cos(f)])}
  flat(ring,z,c,back?block:2);
  if(back){const B=buffers[block];for(let j=0;j<10;j++){
   const v=ring[j],u=ring[(j+1)%10],a=rgb(j%2?c:back),n=add(B,x,y,z+.21*w,a);
   add(B,v[0],v[1],z,a);add(B,u[0],u[1],z,a);B.i.push(n,n+1,n+2)}}
 }
 function light(x,y,z,c,r,peak=.34){
  const p=vec(x,y,z);glows.push([p.x,p.y,p.z,r,...tint(c,peak)])
 }
 function warm(x,y,z,w,h,cl=0xffa950,intensity=.21){
  const p=vec(x,y,z);lights.push([p.x,p.y,p.z,1/(w*w),1/(h*h),...tint(cl,intensity)])
 }
 function bulbsOn(x,y,z,r,c,glow=.5){const old=block;block=2;egg(x,y,z,r,r*1.18,r,c,6,3);block=old;light(x,y,z+.018,c,r*6.1,glow)}
 function cable(a,b,cnt,sag,w=.05,off=0){
  const wire=[];
  for(let i=0;i<=cnt;i++){const f=i/cnt,u=mix(a[0],b[0],f),v=mix(a[1],b[1],f)-4*f*(1-f)*sag,q=mix(a[2],b[2],f);
  wire.push([u,v,q]);
  if(i%2===1){
   rod(u,v-.04,q,.032,.095,.032,brass,5);bulbsOn(u,v-.1-w*.6,q,w,bulbs[((i>>1)+k+off)%6],.76)
  }}
  // İpin her boğumunda iki ayrı kapalı silindir yerine ortak kesit.
  const dx=b[0]-a[0],dz=b[2]-a[2],len=Math.hypot(dx,dz)||1;
  strip(4,cnt,(s,t,i,j)=>{
    const at=wire[i],A=wire[max(0,i-1)],B=wire[min(cnt,i+1)];
    const dy=(B[1]-A[1])/(Math.hypot(B[0]-A[0],B[2]-A[2])||1);
    const k=.011/Math.sqrt(1+dy*dy),c=.011*cos(TAU*t),r=k*sin(TAU*t);
    return [at[0]+(c*dz-r*dy*dx)/len,at[1]+r,at[2]-(c*dx+r*dy*dz)/len,0x35242b]
  });
 }
 function cap(x,y,z,w,h,d){
  egg(x,y,z,w*.5,h*.55,d*.5,ice);egg(x-.025,y+h*.17,z+.009,w*.495,h*.51,d*.49,snow)
 }
 const dest=no%25;
 const schemes=[
   [0,1,2,3,1], [2,1,0,2,3], [0,1,2,0,3], [0,3,2,1,2], [0,1,2,3,1]
 ];
 const P=palette[k][schemes[k][dest%5]];let [wall,dark,trim,accent]=P;
 if(special==='feza')[wall,dark,trim,accent]=[0xc54041,0x502435,0xfbb970,0x148575];
 if(special==='saat')[wall,dark,trim,accent]=[0x306084,0x24304c,0xfcc066,0xcd2946];
 if(special==='firin')[wall,dark,trim,accent]=[0xdc6a47,0x772635,0xffcd8e,0xa02a48];
 if(!special){
   if(dest===4)[wall,dark,trim,accent]=[0x47885b,0x233c3d,0xe8b46b,0xb63d32];
   if(dest===9)[wall,dark,trim,accent]=[0x9674ce,0x593165,0xebae9d,0xb93e5e];
   if(dest===19)[wall,dark,trim,accent]=[0xbc5e4a,0x632448,0xf3bc6a,0x3c6e9a];
   if(dest===24)[wall,dark,trim,accent]=[0xd98f39,0x652842,0xffbd69,0xb51d3d]
 }
 const roofCol=mixColor(dark,0x5c3746,.17);
 function arch(w,h,top,steps=10){
  const a=[[-w*.5,0],[w*.5,0]];
  if(!top){a.push([w*.5,h],[-w*.5,h]);return a}
  for(let i=0;i<=steps;i++)a.push([w*.5*cos(PI*i/steps),h-top+top*sin(PI*i/steps)]);
  return a
 }
 function bow(x,y,z,w){
  for(const i of [-1,1]){egg(x+.24*w*i,y,z,w*.235,w*.16,w*.107,0xee243e,7,4,i*.24);
   box(x+i*.126*w,y-.186*w,z-.006,w*.141,w*.39,w*.073,0xb5193c,i*.35)}
  egg(x,y,z+.065*w,.116*w,.12*w,.095*w,gold,7,4)
 }
 function wreath(x,y,z,w,steps=14){
  for(let i=0;i<steps;i++){const a=TAU*i/steps,u=x+.39*w*sin(a),v=y+.39*w*cos(a);egg(u,v,z,.154*w,.161*w,.135*w,[pine,fir,0x06432f][i%3],6,3);
   if(i%2===0)egg(u,v,z+.117*w,.065*w,.063*w,.06*w,i%3?cherry:gold,6,3)}
  bow(x,y-.34*w,z+.155*w,w*.71)
 }



 function pane(x,y,z,w,h,style=0,side=false,idx=-1){
  move(x,y,z,0,()=>{
   const half=w*.5,cush=style===1?w*.35:style===3?w*.245:style===4?w*.39:0;
   const hole=arch(w,h,cush,8);
   if(!side){windows.push(vec(0,h*.53,.12));warm(0,h*.49,.11,w*.94,h,0xff9e40,.135)}
   flat(hole,.056,0xffffff,1,idx<0?shuf(15):idx);
   outline(hole,.055,.123,dark,0,.135);outline(hole,.115,.059,cream,0,.057);
   if(style===4){
    const base=h-cush-.012;
    box(0,base,.109,w,.062,.053,dark);
    box(0,base*.51,.109,.044,base,.053,dark);
    for(let i=1;i<6;i++){
      const a=i*PI/6;
      bar([0,base,.109],[cos(a)*half,base+sin(a)*cush,.11],.029,dark)
    }
    disk(0,base,.134,.068,.032,gold)
   }else if(style===5){
    for(const s of [-1,1])box(s*w*.223,h*.5,.115,.041,h,.061,dark);
    box(0,h*.78,.113,w,.046,.054,dark)
   }else{
    box(0,h*.5,.108,.045,h,.054,dark);
    box(0,h*.589,.113,w,.05,.054,dark)
   }
   box(0,-.054,.082,w+.29,.139,.26,trim);cap(.02,.006,.18,w+.21,.109,.24);
   if(!side){
    const col=mixColor(accent,dark,.18);
    if(style<4&&style!==2&&w<1.32){
     for(let sign of [-1,1]){
      const ww=.198*w,xc=sign*(half+ww*.51+.073);
      box(xc,.44*h,.067,ww,.82*h,.085,col);
      for(let i=0;i<4;i++)box(xc,.165*h+i*.188*h,.115,ww*.935,.145*h,.039,i%2?accent:tint(accent,1.26),0,-.12);
      box(xc,.184*h,.141,.043,.041,.03,gold)
     }
    }
    if(style===2||style===4){
     if(style===2)for(let sign of [-1,1])box(sign*w*.28,h*.288,.114,.028,h*.58,.035,dark);
     box(0,-.186,.18,w+.22,.183,.29,accent);box(0,-.119,.204,w+.31,.078,.32,gold);
     for(let j=0;j<9;j++){const x=(j/8-.5)*w;egg(x,-.044,.279,.158,.097,.13,j%2?fir:pine,6,3);
     if(j%2===1)berry(x,-.066,.409,.061,j%3?cherry:gold)}
    }
    if(cush===0&&style!==2){box(0,h+.094,.08,w+.27,.134,.207,trim);cap(-.03,h+.181,.13,w+.34,.143,.24)}
    if(cush>0)box(0,h+.034,.137,.147,.203,.128,trim);
   }
   light(0,h*.61,.20,0xffae42,w*.86,.186)
  })
 }
 function hearth(x,y,z,w){
   move(x,y,z,0,()=>{
     const a=arch(1.21,1.948,.38,12);
     flat(a,.099,0xffecc4,1,15+k);
     outline(a,.045,.264,dark,0,.20);outline(a,.144,.122,trim,0,.082);outline(a,.157,.061,cream,0,.089);
     box(0,.005,.128,1.56,.027,.394,0x84675c);
     box(0,1.958,.172,.178,.244,.147,cream);
     star(0,1.967,.248,.076,gold,brass);
     warm(0,1,.075,1.26,1.39,0xf49443,.085);
     const old=block;block=3;
     move(.605,0,0,0,()=>{
      flat(a,0,dark);flat(a,-.061,tint(accent,.852));
      strip(1,a.length,(u,v,i)=>[...a[i%a.length],-.061+v*.061,tint(accent,.743)]);
      for(let j=0;j<7;j++){
       const l=(j/7-.5)*1.198+.002,h=l+1.198/7-.006,round=x=>1.55+.365*sqrt(max(0,1-(x/.6)**2));
       flat([[l,.02],[h,.02],[h,round(h)],[l,round(l)]],.01,tint(accent,r(.86,1.18)))
      }
      box(0,.147,.016,1.18,.12,.038,brass);
      box(0,.14,-.074,1.16,.097,.023,brass);
      box(0,1.41,-.074,1.16,.057,.023,trim);
      box(0,.65,-.074,1.16,.046,.023,trim);
      for(let i=0;i<6;i++){
       const x=(i-2.5)*.177;
       box(x,.747,-.063,.012,1.27,.009,dark);
       if(i===0||i===5)for(let y of [.646,1.412])berry(x,y,-.089,.026,brass)
      }
      disk(.413,.787,-.089,.107,.027,brass,13);
      egg(.417,.795,-.123,.068,.067,.078,gold);
      star(0,1.063,-.074,.201,trim,gold);
      for(const y of [.31,1.17])box(-.435,y,.03,.313,.075,.044,gold);
      egg(.404,.795,.064,.068,.067,.078,gold);
      doorBadge();
      box(0,.739,.039,.372,.102,.047,brass);
      box(0,.754,.057,.396,.071,.039,gold);
      box(0,.75,.081,.316,.032,.012,dark);
     });
     block=old;
   }); 
 }
 function lamp(x,y,z){
  move(x,y,z,0,()=>{
    box(0,0,.083,.081,.38,.12,brass);box(0,.201,.164,.074,.061,.295,dark);
    const z0=.276;
    rod(0,-.066,z0,.143,.061,.143,dark,6);
    const b=block;block=2;rod(0,.062,z0,.117,.246,.117,0xffda75,6);block=b;
    for(let i=0;i<3;i++)rod(.119*cos(PI*i*.5),.06,z0+.116*sin(PI*i*.5),.014,.244,.014,dark,4);
    solid('p',0,.224,z0,.195,.137,.195,accent,6);cap(0,.252,z0,.26,.089,.26);
    light(0,.06,z0+.1,0xff9e31,.89,.56);warm(0,.07,z0,.887,.916)
  })
 }
 function chimney(x,y,z,w=.57,h=1.14){
  box(x,y+h*.49,z,w,h,w*.89,0x9f4641);
  for(let i=0;i<4;i++)box(x,y+h-.222*i,z,w+.033,.037,w*.93,0xbd7061);
  box(x,y+h-.031,z,w+.154,.157,w+.068,trim);
  box(x,y+h+.091,z,w+.21,.148,w+.159,snow);
  box(x,y+h+.16,z,w-.055,.023,w-.083,dark);
  for(const j of [-1,1])egg(x+j*(w*.5+.033),y+h+.12,z,.124,.117,w*.48,snow,6,3);
  chim.push(vec(x,y+h+.225,z))
 }
 function roof(w,d,h,rise,style=0,decor=true,twin=0){
   const z0=.475,depth=d+.814;
   const seedR=rnd()*11,curve=style===3?.381:style===1?.108:.237;
   const path=(u,v)=>h+rise*(1-u)-curve*sin(PI*u)+.179*pow(2*v-1,4)*u+.039*sin(seedR+u*3.1)*(1-v);
   // Kardaki koyu buz hattı aşağı taşar. Sınırları ayrı ayrı çizeriz.
   for(const sign of [-1,1]){
    const half=w*.5+((twin&&sign!==twin)?-.015:.391);
    const X=u=>sign*half*u;
    const kenar=(u,v)=>[X(u),path(u,v),z0-depth*v];
    // Kar üstte kalır. Taşıyıcı çıta yalnız saçağın altında görünür.
    strip(2,12,(u,v)=>[...kenar(u,v/3),roofCol],sign<0);
    for(const end of [0,1]){
     const z=z0-depth*end;
     strip(1,9,(u,v)=>[X(u),path(u,end)-.24+v*.24,z,roofCol],!!end!==(sign<0));
     if(!end){
       for(let i=0;i<8;i++){let j=i/8,q=(i+1)/8;
        bar([X(j),path(j,0)-.152,z+.022],[X(q),path(q,0)-.152,z+.022],.057,trim,0,.058);
       }
     }
    }
    strip(1,8,(u,v)=>[X(1),path(1,u)-.24+.24*v,z0-depth*u,dark],sign<0);
    strip(6,12,(u,v)=>[X(u),path(u,v)-.24,z0-depth*v,dark],sign>0);
    const nx=20,nz=11,vari=(u,v)=>sin(21*u+11*v+seedR)*.033+.019*cos(5*v+42*u+seedR);
    const rim=(u,v,n)=>[sign*((half+.075)*u+.033*sin(23*v+seedR)*u),path(u,v)+n+vari(u,v),z0+.078-depth*v-.173*v+.04*cos(39*u+seedR)*(1-v)];
    strip(nz,nx,(u,v)=>[...rim(u,v,.165+.087*sin(PI*u)),mixColor(ice,snow,.58+.25*sin(4*u+15*v)+.1*cos(4*v-8*u))],sign<0);
    for(let side of [0,1]){
     strip(2,nx,(u,f)=>{
      const v=rim(u,side,.165+.087*sin(PI*u));v[2]+=(1-2*side)*(.054*sin(f*PI)-.028*f);
      v[1]-=f*(.21+.096*sin(21*u+seedR)+.051*cos(29*u+seedR)+.069*sin(PI*u));
      return [...v,f===1?blueIce:f?snow:ice]
     },(sign<0)===!!side);
    }
    strip(2,nz,(v,f)=>{
     const p=rim(1,v,.165);p[0]+=sign*(.091*sin(f*PI)-.03*f);
     p[1]-=f*(.269+.084*sin(v*22+seedR));return [...p,f===1?blueIce:snow]
    },sign>0);
    for(let i=0;i<5;i++){
     const u=r(.29,.973),l=r(.141,.354);
     solid('p',X(u),path(u,0)-.06-l*.5,z0+.036,.051,l,.047,ice,5,0,PI);
    }
    for(let i=0;i<5;i++){
     let z=z0-(i+.4)*depth/5;
     box(X(1)-sign*.19,h-.32,z,.42,.18,.155,dark,sign*.31);
     box(X(1)-sign*.19,h-.24,z,.32,.076,.175,trim,sign*.31)
    }
    if(decor){
     const S=(u)=>[X(u),path(u,0)-.255,.485];for(let j=0;j<3;j++)cable(S(j/3),S((j+1)/3),4,.079,.052,j*2+Number(sign>0))
    }
   }
   egg(0,h+rise+.133,-d*.5,.261,.14,d*.5+.56,snow,12,5)
 }



 function gable(w,d,h,rise,sty,decor=true){
  cellar(w,d,h);
  const b=w*.5;
  // Oyunun tüm açılarında ön cephe görünür; arka süslerin karşılığı kapalıdır.
  {
   move(0,0,-.017,0,()=>{
     flat([[-b,h-.155],[b,h-.155],[b,h],[0,h+rise],[-b,h]],0,wall);
     for(const j of [-1,1])bar([0,h+rise-.359,.055],[j*(b-.1),h-.14,.055],.148,dark,0,.14);
     box(0,h-.211,.075,w+.097,.15,.173,dark);
     box(0,h-.304,.09,w+.105,.06,.125,trim);
     for(let j of [-1,1]){const x=b*.61*j;
       if(sty===0||sty===3)bar([x*.43,h-.184,.07],[x,h+rise*.334,.07],.105,dark)
     }
   })
  }
  roof(w,d,h,rise,sty,decor)
 }
 function tileRow(y,hw,h,count,c){
  for(let i=0;i<count;i++){
   let x=(2*i+1-count)*hw/count;
   if(abs(x)<.781)continue;
   box(x,y,.061,2*hw/count-.032,h,.151,tint(c,r(.76,1.22)),r(-.025,.025))
  }
 }
 function chimneySide(sign,w,d,h,rise){
  move(sign*w*.5,0,-d*.5,sign*PI*.5,()=>{
    cladding(d,h,k===0||k===3,true);
    for(let j of [-1,1]){
     pane(d*.225*j,.94,0,.834,1.137,(no+k)%2,true);
     box(j*d*.42,1.5,.031,.103,2.42,.09,dark);
     cap(d*.26*j,.047,.106,1.75,.522,.67);
    }
    box(0,h*.5,.062,.128,h,.149,dark);
    if(h>3.85)for(let j of [-1,1])pane(d*.219*j,2.868,0,.752,.753,1,true)
    box(0,h-.36,.025,d,.163,.123,dark)
  })
 }
 function roundWindow(x,y,z,d){
  move(x,y,z,0,()=>{
   rod(0,0,.054,d*.562,.131,d*.562,dark,20,0,PI*.5);
   rod(0,0,.122,d*.503,.101,d*.503,trim,20,0,PI*.5);
   const old=block;block=2;rod(0,0,.174,d*.443,.008,d*.443,0xffdc8a,20,0,PI*.5);block=old;
   for(let i=0;i<4;i++)box(0,0,.19,d*.913,.044,.046,dark,PI*i/4);
   star(0,0,.217,d*.185,gold,brass);light(0,0,.238,0xffb348,d*.79,.304);
   windows.push(vec(0,0,.219));warm(0,0,.13,d*.92,d*.92)
  })
 }
 function peak(x,y,z,w,h,n,col){
  move(x,y,z,0,()=>{
   lathe(0,0,0,[[0,w*.49,dark],[.156,w*.49,col],[h*.16,w*.321,col],[h*.4,w*.238,col],[h*.8,w*.095,col],[h,.013,trim]],col,n);
   for(let i=0;i<3;i++){
    let top=h*[.165,.431,.813][i],wa=w*[.464,.316,.204][i],wb=w*[.298,.226,.076][i];
    lathe(0,0,0,[[top-.081,wa,blueIce],[top,wa+.024,ice],[top+.08,wa*.88,snow],[top+h*.067,wb,snow]],snow,n)
   }
   egg(0,h+.019,0,.119,.145,.119,gold);star(0,h+.281,0,.252,gold,0xffe595)
  })
 }

 function cladding(w,h,wood,side=false){
  const span=.287,n=Math.ceil(h/span),div=side?8:21;
  const hline=(z,w0,yy,clr,dh)=>box(0,yy,z,w0,dh,.023,clr);
  const edge=(x,y)=>{
   const top=.27*clip((y-h+.71)*1.6),low=.19*clip((.77-y)*1.52);
   const sideD=.119*clip((abs(x)-w*.5+.59)*2.34);
   return .987-top-low-sideD+.018*cos(x*4+y*.6)
  }
  strip(n,div,(s,t)=>{
   let x=(s-.5)*w,y=t*h;
   return [x,y,.009,tint(wall,edge(x,y))]
  });
  if(wood){
    for(let j=2;j<n-1;j++){
      let v=j*span+.096,light=r(.87,1.067);
      if(v+span>h-.018)break;
      strip(1,div,(s,t)=>{
       const x=(s-.5)*w,y=v+span*t;
       return [x,y,.016+.019*t,tint(wall,light*edge(x,y)*(.832+.2*t))]
      });
      hline(.023,w-.07,v,tint(wall,.42),.021);
      for(let m=0;m<2;m++){
       const x=r(-.42,.42)*w,yy=v+.15+r(-.1,.076);
       const q=tint(wall,r(.59,.875));const d=r(.093,.301);
       flat([[x,yy],[x+d*.52,yy+.012],[x+d,yy+.006],[x+d*.17,yy-.007]],.039,q)
      }
    }
  }else{
   const brick=mixColor(wall,trim,.118);
   for(let sign of [-1,1])for(let j=2;j<n-1;j++){
     const ww=j%2?.239:.357;
     box(sign*(w*.5-ww*.5),j*span+.182,.043,ww,.249,.117,tint(brick,j%2?.752:1.16))
   }
   for(let j=0;j<(side?8:23);j++){
    let x=w*r(-.463,.463),y=r(.6,h-.54),wi=r(.086,.264),he=r(.058,.122);
    const c=tint(wall,r(.735,1.144));
    flat([[x-wi*.5,y-he*.5],[x+wi*.49,y-he*.5+.014],[x+wi*.5,y+he*.5],[x-wi*.466,y+he*.49]],.017,c);
   }
  }
 }
 function hip(w,d,h,rise,style=0,front=true){
  const a=w*.5+.448,b=d*.5+.456,sg=style===2?.55:style===4?.31:.136;
  move(0,h,-d*.5,0,()=>{
    const dents=r(.2,4);
    for(let j=0;j<4;j++){
     let flip=j%2,W=flip?b:a,D=flip?a:b,K=flip?0:sg,E=flip?sg:0;
     move(0,0,0,j*PI*.5,()=>{
      const section=(t)=>style===1?.41*(1-t)*(1-t)+.59*(1-t):style===4?1-Math.pow(t,.681):(1-t)*(1-.27*t);
      const P=(s,t,g)=>([(s*2-1)*W*(K+(1-K)*section(t)),t*rise+.202*Math.pow(2*s-1,4)*(1-t),D*(E+(1-E)*section(t))]);
      // Kar tabakası bütün çatı üstünü kaplar; yalnız saçak altını koru.
      strip(4,12,(s,t)=>[...P(s,t*.5),roofCol]);
      strip(8,14,(s,t)=>{
       const p=P(s,t);let e=.56+(1-t)*.69;
       p[0]*=1.032;p[1]+=.213+.041*sin(15*s+4*t)*sin(PI*s);p[2]*=1.032;
       return [...p,mixColor(ice,snow,.62+.21*sin(21*s+7*t+dents))]
      });
      strip(2,14,(s,t)=>{
       const p=P(s,0);p[0]*=1.032;p[2]*=1.032;p[1]+=.213+.041*sin(15*s)*sin(PI*s);
       p[1]-=t*(.345+.11*sin(29*s+dents*2+j)+.061*cos(21*s+4*j));
       p[2]+=.054*sin(t*PI);return [...p,t>.6?blueIce:t?ice:snow]
      },true);
      for(let i=0;i<9;i++){
       let u=i/9,f=(i+1)/9;
       let h1=P(u,0),h2=P(f,0);h1[1]-=.141;h2[1]-=.141;
       bar(h1,h2,.25,roofCol,0,.29);
       h1[2]+=.15;h2[2]+=.15;bar(h1,h2,.062,trim);
       if(j===0&&i%2===1){
        solid('p',h1[0],-.17,h1[2],.071,r(.22,.397),.067,ice,5,0,PI)
       }
      }
      if(j===0&&front){
       cable([-W+.032,-.162,D+.177],[0,-.351,D+.177],12,.162,.058);
       cable([0,-.351,D+.177],[W-.032,-.162,D+.177],12,.162,.058,5)
      }
     })
    }
    box(0,-.181,0,a*2,.187,b*2,dark);
    egg(0,rise+.153,0,a*sg+.14,.132,.222,snow,12,4)
  })
 }
 function cellar(w,d,h){
  box(0,h*.5,-d*.5,w,h,d,wall);cladding(w,h,k===0||k===3||!!special&&special==='feza');
  for(let i of [-1,1])for(let j of [-1,1])box(i*(w*.5-.041),h*.5,(j-1)*d*.5,.226,h,.21,dark);
  box(0,.207,-d*.5,w+.114,.413,d+.139,0x66515f);
  for(let j of [-1,1])box(j*w*.5,.439,-d*.5,.148,.114,d+.127,trim)
 }
 function dormer(x,y,z,width,col){
  move(x,y,z,0,()=>{
    const w=width,b=w*.5,h=.813,d=1.644;
    box(0,.257,-d*.5,w,1.113,d,col);
    flat([[-b,h], [b,h],[0,h+.823]],.006,col);
    for(const i of [-1,1])box(i*(b-.063),.262,0,.115,1.119,.131,trim);
    roundWindow(0,.52,.017,.83);
    box(0,-.026,.087,w+.163,.143,.235,dark);
    cap(0,.012,.267,w+.222,.146,.289);
    for(let i of [-1,1]){
     const u=[0,1.698,.176],v=[i*(b+.157),.714,.176];
     bar(u,v,.17,dark,0,.182);
      
     strip(2,8,(s,t)=>[mix(0,v[0],s),mix(1.72,v[1],s)+.18-.033*sin(8*s+4*t),.249-t*2,snow]);
     strip(1,8,(s,t)=>[mix(0,v[0],s),mix(1.72,v[1],s)+.184-.023*sin(16*s)-.195*t,.249,t?ice:snow]);
     for(let j=0;j<2;j++)bulbsOn(i*(b+.11)*(.43+j*.433),1.544-(.413+j*.407),.286,.053,bulbs[(j+1+(i>0?4:0))%6])
    }
  })
 }
 function staircase(w,d,h,rise,col=wall){
  const half=w*.5;
  const sizes=[1,.816,.624,.421,.207],n=sizes.length;
  move(0,h,0,0,()=>{
   const bh=rise/(n+.57);
   for(let j=0;j<n;j++){
    const l=sizes[j]*half,y=j*bh;
    box(0,y+bh*.5,.094,l*2,bh+.011,.376,tint(col,1-j*.025));
    for(let s of [-1,1]){
     const b=sizes[j+1]?sizes[j+1]*half:0;
     box(s*(l-.082),y+bh*.5,.316,.123,bh,.094,trim);
     box(s*(l+b)*.5,y+bh,.115,l-b+.159,.093,.559,dark);
     cap(s*(l+b)*.5,y+bh+.064,.133,l-b+.239,.176,.705);
     if(j<4)bulbsOn(s*(l-.079),y+bh*.432,.384,.069,bulbs[(j+Number(s>0)*3)%6])
    }
   }
   box(0,-.172,.104,w+.24,.325,.516,dark);
   box(0,-.142,.357,w+.243,.072,.056,trim);
   if(!special){
    const y=bh*n;
    box(0,y+.103,.099,.053,.289,.062,brass);
    star(0,y+.254,.189,.261,gold,cream)
   }
   for(let i of [-1,1]){
    cable([0,.123,.366],[i*(half-.092),-.203,.369],14,.354,.056,i<0?2:5)
   }
  })
 }
 function awning(x,y,z,w,main,second=cream,reach=.634){
  move(x,y,z,0,()=>{
   let n=7,s=w/n;
   for(let i=0;i<n;i++){
    const c=i%2?second:main,x=-w*.5+s*i;
    strip(4,1,(u,t)=>[x+s*u,-reach*t*.466-sin(PI*t)*.093,reach*t,tint(c,1-.206*t)]);
    strip(2,4,(u,t)=>[x+s*u,-reach*.466-t*(.115+.078*sin(PI*u)),reach*1.001,c],true);
   }
   box(0,-.315,.284,w-.094,.053,reach*.903,dark,0,.425);
   cap(.01,-.006,.14,w-.043,.149,.363);
   for(const i of [-1,1])bar([i*(w*.5-.059),-.632,0],[i*(w*.5-.059),-.324,.56],.044,brass,5)
  })
 }
 function swags(x,y,z,w){
  move(x,y,z,0,()=>{
   // Yeşil dala tutunan çilekler ve kurdele.
   let prev;
   const m=13;
   for(let j=0;j<m;j++){
    const t=j/(m-1),xx=w*(t-.5),yy=-.199*sin(PI*t),angle=.35*cos(PI*t);
    const pt=[xx,yy,.012];if(prev)bar(prev,pt,.158,0x07543c,5);prev=pt;
    for(let s of [-1,1])egg(xx,yy+.061*s,.025,.175,.085,.104,j%3===1?fir:pine,5,3,-angle+s*.4);
    if(j%2===0)egg(xx,yy-.074,.129,.071,.081,.07,j%3?cherry:gold,6,3);
    if(j%4===0)cap(xx+.052,yy+.157,0,.348,.086,.245)
   }
   bow(0,-.172,.129,.473)
  })
 }

 // İki komşu mahyanın ortak duvarı. Bir uç daha yüksek, kar orta oluğa toplanır.
 function twins(){
  cellar(w,d,h);
  for(const sign of [-1,1]){
   const side=sign*w*.25,ris=rise*(sign<0?1.087:.896);
   move(side,0,0,0,()=>{
    const b=w*.25;
    for(const s of [1,-1])move(0,0,s>0?-.024:-d+.024,s>0?0:PI,()=>{
     const outside=s*sign;
     flat([[-b,h-.134],[b,h-.134],[b,h+(outside>0?.344:.063)],[0,h+ris-.069],[-b,h+(outside<0?.344:.063)]],0,wall);
     box(0,h-.198,.082,b*2,.186,.179,dark);box(0,h-.159,.151,b*2,.037,.076,trim)
    });
    roof(w*.5,d,h,ris,1,true,sign);
    if(sign<0)roundWindow(0,h+.423,.083,.841);
    else pane(0,h+.059,.139,.727,.689,1,true,14)
   })
  }
  box(0,h+.087,-d*.5,.312,.394,d+.805,dark);
  cap(0,h+.294,.338,.51,.226,.561)
 }
 function bayGlass(x,y,w,h,cell){
  const width=w*.85;
  move(x,y,0,0,()=>{
   for(const sign of [-1,1]){
    // Cumbanın düz cam ile duvarı birleştiren iki yan yüzü.
    const dx=.253,dz=.385;
    const x0=width*.5;
    move(sign*(x0+dx*.5),0,.184,sign*Math.atan2(dz,dx),()=>{
     const win=arch(.414,h,0);
     flat(win,.019,0xffce87,2);
     box(0,h*.599,.024,.465,.044,.045,dark);
     for(let j of [-1,1])box(.229*j,h*.5,.028,.073,h+.078,.097,dark)
    });
    bar([sign*x0,.01,.406],[sign*x0,-.31,.019],.104,trim)
   }
   pane(0,0,.326,width,h,0,true,cell);
   for(let j of [0,1]){
    const q=width+.605;
    const yf=j?h+.107:-.124;
    box(0,yf,.27,q,.112,.59,dark);
    box(0,yf+.052,.289,q+.058,.055,.597,trim);
    cap(-.019,yf+.116,.38,q+.133,.135,.599)
   }
   box(0,h+.237,.253,width+.357,.182,.453,accent);
   cap(.032,h+.347,.209,width+.582,.144,.574);
   for(let i=-1;i<2;i++)star(i*width*.378,-.127,.579,.043,gold,cream);
   windows.push(vec(0,h*.483,.407));warm(0,h*.65,.372,w,h,0xffbc43,.135)
  })
 }
 function lighthouse(x,y,z){
  move(x,y,z,0,()=>{
   const col=0xc13646;
   lathe(0,0,0,[[0,.936,dark],[.063,.916,cream],[.164,.654,cream],[.625,.633,col],[.743,.866,col],[.876,.867,accent]],col,12);
   const old=block;block=2;rod(0,.539,0,.669,.693,.665,0xffeabb,12);block=old;
   for(let i=0;i<10;i++){
    const a=TAU*i/10;rod(.686*sin(a),.549,.68*cos(a),.047,.73,.046,dark,6)
   }
   lathe(0,0,0,[[.847,.898,dark],[.98,.936,accent],[1.344,.52,col],[1.543,.182,cream]],col,12);
   lathe(0,0,0,[[1.191,.698,ice],[1.27,.742,snow],[1.481,.423,snow],[1.608,.001,snow]],snow,12);
   for(const d of [-1,1])light(.704*d,.537,.273,0xffc644,.736,.618);
   light(0,.532,.77,0xffd859,1.21,.742);
   rod(0,1.729,0,.048,.693,.048,gold,7);
   flat([[.02,2.108],[.896,1.975],[.02,1.786]],.01,cherry)
  })
 }
 function doorBadge(){
  // Süs kapının parçasıdır, kapı aralandığında onunla döner.
  const t=special?0:[0,1,2,0,4, 3,0,1,0,3, 5,0,4,0,5, 0,2,1,0,2, 1,0,4,0,1][dest];
  if(t===0)wreath(0,1.303,.083,.692,14);
  if(t===1){
   disk(0,1.301,.031,.317,.063,dark);
   disk(0,1.301,.069,.279,.043,trim);star(0,1.302,.111,.237,cream,gold)
  }
  if(t===2){
   for(let s of [-1,1]){
    box(.137*s,1.267,.043,.179,.376,.049,trim,s*.169);
    box(.181*s,1.371,.087,.213,.074,.046,gold,s*.169);
    egg(.139*s,1.08,.062,.133,.089,.063,cherry)
   }
   bow(0,1.525,.127,.636)
  }
  if(t===3){
   mint(0,1.36,.079,.273,cherry);bow(0,1.107,.166,.438)
  }
  if(t===4){
   for(let i=0;i<4;i++)box(0,1.299,.036,.606,.049,.053,cream,i*PI/4);
   for(let i=0;i<8;i++){const q=TAU*i/8;egg(.275*sin(q),1.299+.275*cos(q),.059,.053,.057,.042,gold,6,3)}
   disk(0,1.299,.069,.091,.061,cream,10)
  }
  if(t===5)lifering(0,1.317,.093,.27)
 }
 function lifering(x,y,z,r){
  move(x,y,z,0,()=>{
   for(let i=0;i<4;i++)for(let j=0;j<2;j++){
    const base=i*PI/2+j*PI/4;
    strip(6,4,(s,t)=>{
     const a=base+s*PI/4,u=r*(1+.207*cos(t*TAU));
     return [u*sin(a),u*cos(a),.224*r*sin(t*TAU),j?0xe33a36:cream]
    })
   }
  })
 }

 if(landmark){
  // Kent simgeleri de evlerle aynı boyayı, yumuşak ışığı ve geometri birleştirmeyi kullanır.
  landmark({
    move,box,rod,egg,bar,flat,strip,solid,lathe,disk,star,outline,arch,polyLine,cap,ribbon,
    pane,light,warm,bulbsOn,cable,berry,mint,stripePole,wreath,bow,pin,peak,swags,lifering,
    lamp,roundWindow,goldBud,houseMark,hangingStar,rand:r,tint,mixColor,signPlate,
    lit(draw){const b=block;block=2;draw();block=b},
    colors:{gold,brass,cream,timber,pine,fir,cherry,snow,ice,blueIce,bulbs}
  });
  return finishKit()
 }
 // Benzer komşular arka arkaya gelmesin. Önce çatı, sonra cam önü ve içindeki küçük sahne.
 // Çatı numaraları: beşik, merdiven, kuleli, dağ, kırma, ikiz, çifte cumba.
 const specialStyles={feza:0,saat:4,firin:1,posta:1,oyuncak:2,muzik:4};
 const sty=specialStyles[special]??[
   0,4,3,1,5,    1,0,6,1,2,    2,1,5,4,3,    3,2,1,2,4,    5,2,6,4,3
 ][dest];
 const w=special==='feza'?6.53:special?6.86:[5.45,5.8,5.91,5.53,5.63,6.075,6.21][sty];
 const h=special==='feza'?3.83:special?3.71:[3.25,3.54,3.605,3.31,3.38,3.28,3.59][sty];
 const d=special?4.46:3.93+(no%3)*.23,rise=special==='feza'?2.468:[2.09,2.183,2.09,2.631,1.915,1.77,2.15][sty];
 if(sty===1||sty===4||sty===6){
  cellar(w,d,h);
  hip(w,d,h,sty===1?rise-.354:rise,sty,sty!==1);
  if(sty===1)staircase(w,d,h,rise);
  if(sty===4&&!special)dormer(0,h+.243,.183,1.69,wall);
  if(sty===6)for(let i of [-1,1])dormer(i*w*.237,h+.233,.163,1.406,wall)
 }else if(sty===5)twins();else gable(w,d,h,rise,sty);
 tileRow(.125,w*.5,.206,12,0x8a7480);tileRow(.317,w*.5,.163,13,0x76616a);
 const shop=special&&special!=='feza'||!special&&[5,7,9,11,16,19].includes(dest);
 const bay=!special&&[1,4,6,10,14,17,20,22,24].includes(dest);
 const frame=special==='feza'?0:special?2:[
  0,4,3,2,1, 2,1,5,2,2, 4,2,5,2,1, 3,2,4,2,5, 1,4,3,2,4
 ][dest];
 const scenes=special==='feza'?[0,2]:special==='firin'?[3,12]:special==='posta'?[4,13]:
 special==='saat'?[5,13]:special==='oyuncak'?[8,11]:special==='muzik'?[14,4]:[
   [2,9],[6,0],[5,7],[4,13],[13,2], [12,1],[6,3],[1,12],[3,12],[5,6], 
   [10,13],[2,10],[7,9],[5,13],[0,10], [5,9],[11,4],[8,13],[8,11],[4,2], 
   [14,0],[6,5],[2,14],[14,4],[0,4]
 ][dest];
 for(const sign of [-1,1]){
   const x=sign*(w/4+.28);
   box(sign*(w*.5+.023),h*.51,.026,.098,h-.07,.166,trim);
   box(sign*(w*.5-.32),.219,.116,.536,.44,.162,dark);
   chimneySide(sign,w,d,h,rise);
   const v0=shop?.773:.836,wh=shop?min(1.421,h-1.851):1.392+(h-3)*.311;
   const size=w*(shop?.252:frame===4?.228:.202);
   const idx=scenes[+(sign>0)];
   if(bay)bayGlass(x,v0,size,wh,idx);
   else pane(x,v0,0,size,wh,frame,false,idx);
   lamp(sign*.878,1.572,.082);
   cap(x+sign*.137,.061,.129,1.79,.336,.682);
   cap(sign*(w*.5-.171),.068,.11,1.26,.517,.66);
   if(sty===0||sty===2){
    box(sign*1.159,h*.48,.048,.128,h*.96,.127,dark);
    box(sign*1.155,h*.466,.109,.058,h*.93,.031,trim)
   }
   if(shop)awning(x,2.797,.028,w*.302,accent,k===2?0x98dbec:cream);
   if(special==='feza')pane(x,2.719,.024,.915,.512,0,true,sign>0?5:4)
 }
 hearth(0,0,0,w);
 if(special==='feza'||!special&&[2,15].includes(dest)){
  pane(0,h-.099,.13,1.031,1.316,1,false,special?14:dest===2?0:7)
 }else if((sty===0||sty===2)&&!special&&![6,10,16,21].includes(dest)){
  roundWindow(0,h+.318,.117,.959)
 }
 const cZ=-d*(sty===1?.354:.537),chimY=h+(sty===5?rise*.67:sty===1?.42:sty===4||sty===6?.64:rise*.405);
 chimney(-w*.277,chimY,cZ,.654,1.352);
 if(special==='feza'||sty===2){
   const offX=w*(special?.432:.463),rh=h+(special?.604:dest===10?.908:.387),offZ=-1.218;
   lathe(offX,0,offZ,[[0,.864,dark],[.31,.864,dark],[.442,.771,trim],[.46,.745,wall],[rh-.464,.777,wall],[rh-.39,.882,dark],[rh-.228,.898,trim],[rh-.151,.899,dark],[rh,.955,dark]],wall,10);
   for(let i=0;i<5;i++){
    move(offX,rh-1.67,offZ,(i-2)*TAU/10,()=>pane(0,0,.782,.347,.854,1,true,15));
    move(offX,1.17,offZ,(i-2)*TAU/10,()=>pane(0,0,.778,.293,.765,1,true,shuf(15)))
   }
   if(dest===10&&!special)lighthouse(offX,rh,offZ);
   else peak(offX,rh,offZ,special?2.247:2.033,special?2.074:1.785,10,accent)
 }
 if((!special||special==='feza')&&[0,2,3,5].includes(sty)){
  for(const i of [-1,1])cable([0,h-.141,.273],[i*(w*.5-.142),h-.145,.273],10,.29,.052,Number(i<0)*3)
 }
 if(special==='feza'){
  for(const sign of [-1,1]){
   swags(sign*1.658,2.647,.213,2.822);
   box(sign*1.062,3.134,.155,.089,.079,.053,gold);
   star(sign*1.377,4.04,.155,.128,cream,gold);
   star(sign*.912,4.794,.155,.114,cream,gold)
  }
  bow(0,2.438,.241,.827)
 }



 function pin(name,x,y,z,draw,fn){
  const old=block,oldM=rot;block=buffers.length;buffers.push(G());
  pins.push({i:block,name,place:vec(x,y,z),fn});
  rot=new T.Matrix4();draw();rot=oldM;block=old
 }
 function disk(x,y,z,r,t,c,n=16){rod(x,y,z,r,t,r,c,n,0,PI*.5)}
 function polyLine(path,z,width,c,n=7){
  for(let i=1;i<path.length;i++){
   const a=path[i-1],b=path[i];
   bar([a[0],a[1],z],[b[0],b[1],z],width,c,n)
  }
 }
 function stripePole(x,y,z,r,h,col,off=0){
  rod(x,y+h/2,z,r*.892,h,r*.892,cream,12);
  const count=roundLocal(h/(r*5.42));
  function roundLocal(v){return max(1,Math.round(v))}
  const turns=count*TAU;
  strip(14*count,6,(s,t)=>[x+sin(t*turns+s*2.62+off)*(r+.011),y+h*t,z+cos(t*turns+s*2.62+off)*(r+.011),col]);
  disk(x,y+h,z,r*1.1,r*1.19,cream,10);
  rod(x,y+.06,z,r*1.37,.12,r*1.37,brass,9);
  rod(x,y+h-.069,z,r*1.19,.093,r*1.19,gold,9)
 }
 function mint(x,y,z,r,c=cherry){
  disk(x,y,z,r,r*.38,cream,20);
  for(let i=0;i<7;i++){
   const a=TAU*i/7;
   strip(4,1,(s,f)=>{const ang=a+s*PI*.149+f*.92,rad=r*f*.968;return [x+sin(ang)*rad,y+cos(ang)*rad,z+r*.202,c]})
  }
 }
 function signPlate(x,y,z,w,h,bc){
  move(x,y,z,0,()=>{
   egg(0,0,0,w*.527,h*.533,.132,dark,20,6);egg(0,0,.039,w*.516,h*.507,.121,gold,20,6);
   egg(0,0,.082,w*.485,h*.471,.104,bc,20,5);
   for(let i=0;i<12;i++){const a=TAU*i/12;bulbsOn(w*.481*sin(a),h*.47*cos(a),.179,.037,0xffdc6f,.42)}
  })
 }
 function ribbon(x,y,z,w,c){
  move(x,y,z,0,()=>{
   for(const i of [-1,1]){
    flat([[0,.06],[i*w*.53,.16],[i*w*.5,0],[i*w*.56,-.148],[0,-.144]],.014,c);
    flat([[0,.059],[i*w*.53,.159],[i*w*.52,.116],[0,.022]],.033,gold);
    star(i*w*.39,0,.022,.089,cream,gold)
   }
   bow(0,0,.042,.532)
  })
 }
 function houseMark(x,y,z,rad){
  disk(x,y,z,rad,.054,dark);
  disk(x,y,z+.031,rad*.883,.052,gold);
  disk(x,y,z+.063,rad*.754,.043,accent);
  star(x,y,z+.096,rad*.63,cream,gold)
 }


 if(special==='firin'){
  for(let i of [-1,1]){
    stripePole(i*(w*.5-.011),.023,.199,.103,h-.313,0xdf2145,i);
    for(let j=0;j<2;j++)mint(i*(2.209-j*.569),h+.47+j*.474,.386,.229,j?0x189771:cherry);
    let path=[];const a=i>0?0:PI;
    for(let j=0;j<=5;j++)path.push([i*(.712+j*.425),h+.373+.157*cos(j*PI)]);
    polyLine(path,.411,.051,cream,6)
  }
  signPlate(0,h+.834,.326,2.71,1.393,0x862531);
  // Tabeladan başını çıkaran tarçınlı kurabiye.
  move(0,h+1.126,.614,0,()=>{
   const honey=0xe89549,side=0x99412b,fr=0xffefd2;
   for(let i of [-1,1]){
    bar([.32*i,.247,0],[i*.838,.625,0],.326,honey,10);
    egg(.838*i,.625,0,.164,.164,.161,honey,9,5);
    const p=Array.from({length:6},(_,j)=>[(.736-j*.031+.033*sin(PI*3*j/5))*i,.414+j*.046]);
    polyLine(p,.142,.049,fr);
    bar([i*.16,-.031,0],[i*.461,-.446,0],.341,honey,10);
    egg(.461*i,-.446,0,.171,.173,.166,honey,9,5);
    bar([i*.512,-.247,.12],[i*.298,-.429,.128],.052,fr,6);
    star(.984*i,-.183,.144,.184,gold,cream)
   }
   egg(0,.068,.038,.408,.511,.175,honey,13,7);
   disk(0,.889,.039,.572,.259,side,22);disk(0,.899,.134,.562,.152,honey,24);
   for(let i of [-1,1]){
    disk(i*.196,.96,.218,.056,.036,0x3b1526,12);
    disk(i*.185,.973,.24,.019,.019,cream,8);disk(i*.319,.834,.214,.077,.027,0xff5454,11)
   }
   polyLine(Array.from({length:8},(_,j)=>[.182*cos(j*PI/7),.811-.108*sin(j*PI/7)]),.229,.042,fr);
   polyLine(Array.from({length:13},(_,j)=>[-.404+j*.067,1.251+.081*cos(j*PI/2)+.057*sin(j*PI/12)]),.231,.046,fr,5);
   for(let j=0;j<2;j++)egg(0,.128-j*.193,.214,.079,.076,.063,j?cherry:0x139975,7,4);
   bow(0,.376,.217,.596)
  });
  mint(0,2.826,.247,.313);ribbon(0,2.537,.218,1.87,0x0d8968)
 }


 if(special==='saat'){
  const faceY=5.205,faceZ=.538,mast=6.86;
  // Süs henüz karanlıkken pirinç gösterge, ışıklar yanınca altın kadran.
  move(0,0,-1.147,0,()=>{
   lathe(0,0,0,[[3.44,1.557,dark],[4.011,1.573,accent],[4.166,1.675,brass],[4.281,1.676,gold],[4.302,1.631,wall],[6.357,1.612,wall],[6.454,1.709,gold],[6.517,1.863,dark],[6.738,1.813,trim],[mast,1.801,dark]],wall,8);
   for(let i=0;i<8;i++){
    move(0,0,0,(i+.5)*TAU/8,()=>{
     box(0,5.326,1.511,1.132,2.042,.123,0x224458);
     box(.587,5.368,1.613,.111,2.17,.151,trim);
     if(i>0&&i<7)pane(0,5.028,1.569,.626,.932,1,true,5);
     for(let j of [-1,1])bulbsOn(j*.249,6.596,1.76,.064,bulbs[(i+Number(j>0))%6])
    })
   }
   peak(0,mast,0,4.112,1.897,8,0x197b91);
   for(let i=0;i<8;i++){
    const a=(i+.5)*TAU/8;
    egg(1.77*sin(a),6.876,1.77*cos(a),.361,.123,.366,snow,7,4)
   }
  });
  move(0,faceY,faceZ,0,()=>{
   disk(0,0,.013,1.361,.274,0x43283c,32);
   disk(0,0,.105,1.275,.194,brass,32);
   disk(0,0,.197,1.194,.121,gold,32);
   disk(0,0,.222,1.114,.109,0x143954,36);
   const b=block;block=2;disk(0,0,.281,1.016,.026,0xffeaaf,36);block=b;
   for(let i=0;i<12;i++){
    const ang=TAU*i/12,y=cos(ang),x=sin(ang);
    box(.894*x,.894*y,.314,i%3?.058:.093,i%3?.127:.193,.047,0x302139,-ang);
    bulbsOn(x*1.165,y*1.165,.276,.041,0xffdd87,.613)
   }
   const hand=(len,thick,c)=>()=>{box(0,len*.5,0,thick,len,.04,c);box(0,len*.806,.015,thick*1.337,thick*1.336,.052,c,PI*.25);};
   const progress=p=>clip(p.saat??.35);
   pin('Yelkovan',0,0,.374,hand(.825,.078,0x291f32),(o,t,p)=>o.rotation.z=(1-progress(p))*PI/15);
   pin('Akrep',0,0,.423,hand(.539,.122,0x692437),(o,t,p)=>o.rotation.z=(1-progress(p))*PI/180);
   pin('Saniye',0,0,.476,()=>{box(0,.312,0,.037,1.146,.037,0xc01b36);disk(0,-.233,.014,.059,.027,0xc01b36,9)},(o,t,p)=>o.rotation.z=-(Math.floor(t)%60)*TAU/60);
   disk(0,0,.513,.10,.07,gold,12);disk(0,0,.563,.049,.031,0x88382f,9);
   light(.088,.129,.628,0xffc757,1.82,.171)
  });
  for(let i of [-1,1]){
   bar([i*.643,4.01,.675],[i*.792,3.224,.675],.029,brass,6);
   move(i*.792,3.024,.675,0,()=>{
    lathe(0,0,0,[[-.184,.226,brass],[-.145,.235,gold],[-.098,.173,gold],[.135,.111,gold],[.173,.047,trim]],gold,10);
    egg(0,-.192,0,.073,.082,.072,brass,6,3);bow(0,.182,0,.312)
   })
  }
  houseMark(0,2.575,.227,.259)
 }


 if(special==='posta'){
  const red=0xc81f37,navy=0x14385c;
  signPlate(0,h+.786,.329,3.033,1.44,navy);
  for(let i of [-1,1]){
   star(i*2.233,h+.793,.362,.285,cream,gold);
   for(let j=0;j<3;j++)box((2.875-j*.309)*i,h+.232,.362,.186,.079,.096,j%2?gold:cream,PI*.144*i);
   box(i*.617,3.466,.394,.092,.693,.161,brass)
  }
  // Altın kanatların arasındaki mühürlü mektup.
  pin('Mektup',0,h+1.129,.713,()=>{
   for(let i of [-1,1])for(let j=0;j<3;j++){
    const x=i*(1.171+j*.165),y=j*.235+.083;
    egg(x,y,.013,.651,.137,.119,j===0?brass:gold,10,5,i*(.195+j*.074));
    egg(x,y+.024,.081,.574,.081,.086,cream,9,4,i*(.195+j*.074));
   }
   box(0,0,0,1.821,1.239,.226,brass);
   box(0,0,.099,1.747,1.177,.104,cream);
   for(let i of [-1,1]){
    bar([0,.099,.167],[i*.853,-.56,.167],.045,0xe2a14a);
    for(let j=0;j<8;j++)box(i*.845,.473-.136*j,.187,.047,.112,.033,j%2?navy:red,i*.25)
   }
   flat([[-.843,.564],[0,-.163],[.843,.564]],.201,gold);
   flat([[-.842,.612],[0,-.071],[.843,.612]],.203,0xffecb1);
   disk(0,-.096,.232,.211,.057,red,15);star(0,-.095,.267,.153,0xffe986,gold)
  },(o,t,p,j)=>{o.rotation.z=.102+.068*sin(t*1.08)+j*.116*cos(t*4.23)});
  houseMark(0,2.538,.217,.277);
  move(3.547,.017,.61,-.23,()=>{
   rod(0,.697,0,.252,1.293,.253,red,12);
   for(const a of [0,.238,.911,1.297])rod(0,a+.031,0,.294,.072,.294,brass,12);
   rod(0,.087,0,.356,.186,.356,navy,12);
   egg(0,1.323,0,.336,.208,.336,red,12,5);cap(0,1.439,0,.682,.217,.669);
   box(0,1.088,.259,.389,.164,.062,brass);box(0,1.103,.296,.317,.082,.039,navy);
   box(0,.625,.262,.257,.189,.034,cream);
   bar([-.134,.73,.284],[0,.586,.284],.023,brass);bar([.134,.73,.284],[0,.586,.284],.023,brass)
  });
 }


 if(special==='oyuncak'){
  // Rüzgârgülü ve çatıdaki ayıcığın ahşap oyuncak rayı.
  const blue=0x15629b,tan=0xc47335,cocoa=0x692e29;
  for(let x of [-.706,.706])bar([x,4.965,.161],[x,5.399,1.196],.164,brass);
  box(-1.733,5.478,-1.567,.128,3.454,.127,dark);
  pin('Rüzgârgülü',-1.733,6.829,-1.485,()=>{
   const cs=[cherry,0x137ebc,gold,0x209875];
   for(let i=0;i<4;i++)move(0,0,0,0,()=>{
    flat([[0,0],[.343,.517],[0,.899],[-.21,.814]],.04,cs[i]);
    flat([[0,0],[0,.899],[-.21,.814]],.069,tint(cs[i],.66));
    flat([[0,.688],[.128,.757],[0,.899]],.082,cream)
   },i*PI*.5);
   disk(0,0,.128,.162,.153,gold,13);star(0,0,.224,.121,cream,gold)
  },(o,t,p,j)=>o.rotation.z=-t*1.266-.212*j);
  move(-.077,5.869,.417,0,()=>{
   for(let i of [-1,1]){
    egg(i*.697,.913,.033,.297,.286,.179,cocoa,10,6);
    egg(i*.697,.912,.13,.221,.221,.117,tan,10,5);
    egg(i*.697,.909,.222,.147,.145,.068,0xfb9a79,9,4)
   }
   egg(0,.389,.04,.896,.815,.756,tan,18,11);
   for(let i of [-1,1]){
    egg(i*.338,.534,.766,.081,.098,.074,0x321b28,8,5);
    egg(i*.321,.572,.821,.025,.029,.023,snow,7,4);
    egg(i*.493,.31,.681,.132,.076,.054,0xf5846a,9,4);
   }
   egg(0,.173,.803,.394,.292,.166,0xffcb89,12,6);
   egg(0,.266,.961,.161,.109,.069,cocoa,10,5);
   egg(-.038,.307,1.021,.055,.02,.014,0xf7cf92,6,3);
   box(0,.137,.969,.028,.168,.024,cocoa);
   for(let i of [-1,1])polyLine([[0,.052],[i*.086,.029],[i*.172,.056],[i*.213,.108]],.957,.027,cocoa,5);
   for(let i of [-1,1]){
    egg(i*.862,-.209,.972,.268,.279,.216,tan,11,6);
    egg(i*.862,-.238,1.158,.119,.126,.073,cocoa,9,4);
    for(let j=0;j<3;j++)egg(i*.862+.143*(j-1),-.103-.039*abs(j-1),1.156,.054,.052,.043,cocoa,6,4)
   }
  });
  for(let i=0;i<6;i++){
   const x=(i-2.5)*.471;
   for(let a of [0,.117]){const e=a?.377:.451;
   box(x,h+.318,.309+a,e,e,a?.029:.237,a?cream:[cherry,blue,gold,pine][i%4])}
   star(x,h+.318,.455,.132,[cherry,blue,gold,pine][i%4],brass)
  }
  box(-.063,5.432,.519,2.415,.253,1.635,dark);
  cap(-.011,5.566,1.23,2.549,.155,.586);
  ribbon(-.046,5.32,1.439,1.986,0xcc1d41);
  houseMark(0,2.532,.219,.297)
 }


 if(special==='muzik'){
  function note(x,y,z,w,c,tilt){
   move(x,y,z,0,()=>{
    egg(-.093*w,-.199*w,0,.218*w,.152*w,.077*w,c,10,5,.313);
    box(.08*w,.136*w,0,.069*w,.73*w,.096*w,c);
    flat([[.06*w,.511*w],[.381*w,.312*w],[.39*w,.176*w],[.061*w,.256*w]],.045,c)
   },tilt)
  }
  // Kıvrımlı pirinç huni ve plak tablası.
  move(.016,4.516,-.249,0,()=>{
   box(0,.11,0,3.678,1.606,2.474,0x913742);
   for(const j of [-.57,.836]){
     box(0,j,0,3.798,.186,2.557,dark);
     box(0,j+.034,.025,3.868,.074,2.597,gold)
   }
   rod(.228,1.052,0,1.131,.154,1.084,0x332036,27);
   rod(.228,1.162,0,.326,.102,.321,cherry,15);
   bar([-1.134,.775,.612],[-1.134,1.577,.612],.257,brass,11);
   bar([-1.134,1.579,.612],[-.644,1.974,.612],.253,gold,11);
   move(-.654,1.947,.636,-.136,()=>{
    const colors=[gold,0xe08432,0xffca5c,0xffdc8b];
    strip(9,22,(s,t,i,j)=>{
     const radius=(.159+.847*t*t*t)*(1+.038*cos(s*PI*22));
     return [radius*sin(TAU*s),1.762*t,radius*cos(TAU*s),tint(colors[(i%3)+Number(t>.76)],.877+.121*cos(s*PI*22))]
    });
    lathe(0,0,0,[[1.726,1.013,brass],[1.851,1.055,gold],[1.942,1.012,0xffda83],[1.914,.961,gold],[1.774,.85,0xde6c19],[1.53,.581,0x993620],[1.066,.257,0x65242f],[.869,0,dark]],gold,23)
   },-.864,.868);
   for(let i=0;i<16;i++){
    const x=(i-7.5)*.204;
    box(x,.027,1.29,.186,.945,.191,cream);
    if(i%7!==2&&i%7!==6&&i!==15)box(x+.101,.195,1.399,.119,.562,.159,0x201b30)
   }
  });
  note(-1.616,6.735,.121,.973,gold,-.131);note(-.44,7.928,.117,.731,0xff8eb3,-.236);
  note(-2.42,6.093,.131,.598,0x83dffe,.148);
  for(let j of [-1,1])star(j*2.657,h+.84,.354,.26,gold,cream);
  for(let j of [-1,1])note(j*.398,2.578,.206,.53,j>0?gold:0xff94a9,j>0?.155:-.32);
  houseMark(0,2.485,.196,.178)
 }


 // Çatılardaki ve vitrinlerdeki işaretler. Yaklaşırken sokağın mesleği görünür.
 function goldBud(x,y,z,r=.089){
   egg(x,y,z,r,r*.98,r*.93,gold,7,4);
   berry(x-r*.25,y+r*.238,z+r*.82,r*.266,cream)
 }
 function hangingStar(x,y,z,r,len){
  rod(x,y-len*.5,z,.012,len,.012,gold,5);goldBud(x,y-len+r*.8,z,.047);
  star(x,y-len,z,r,gold,cream);star(x,y-len,z+.052,r*.643,0xfff2b3);
  light(x,y-len,z+.072,0xffbe49,r*2.67,.37)
 }
 function railing(x,y,z,w,balusters,col=accent){
  move(x,y,z,0,()=>{
   for(let i=0;i<=balusters;i++){
     const xx=w*(i/balusters-.5);
     box(xx,.195,.371,.059,.39,.064,col);
     if(i===0||i===balusters){
      bar([xx,.425,.073],[xx,.425,.394],.082,dark);
      bar([xx,-.34,.006],[xx,-.041,.393],.129,timber);
      goldBud(xx,.49,.382,.079)
     }
   }
   box(0,0,.204,w+.172,.146,.523,dark);box(0,.036,.418,w+.189,.072,.125,trim);
   box(0,.393,.401,w+.141,.097,.125,dark);
   cap(-.016,.434,.419,w+.177,.119,.164)
  })
 }
 function glassStars(){
  for(let i of [-1,1]){
   hangingStar(1.159*i,h-.284,.202,.183,.414);
   hangingStar(1.611*i,h-.253,.208,.123,.286)
  }
 }
 function littlePines(y){
  for(let s of [-1,1]){
   let x=s*.394;
   box(x,y-.117,.184,.082,.193,.05,timber);
   for(let j=0;j<2;j++)flat([[x,y+.24-j*.181],[x-.164,y-.038-j*.181],[x+.164,y-.038-j*.181]],.216+j*.016,fir)
  }
  star(0,y,.219,.215,cream,gold)
 }
 function cocoa(){
  for(const i of [-1,1]){
   mint(i*1.681,h+.263,.192,.204,i<0?0xb82937:0xd83657)
  }
  move(-.101,h+.507,.236,0,()=>{
   let circle=[];for(let j=0;j<=10;j++){const a=j*PI/5;circle.push([.497+.253*sin(a),.041+.251*cos(a)])}
   polyLine(circle,.013,.137,cream,7);
   const mug=0xd63145;
   lathe(0,-.378,0,[[0,.212,dark],[.089,.361,mug],[.29,.48,mug],[.601,.509,mug],[.674,.483,mug],[.762,.492,cream]],mug,16);
   rod(0,.386,0,.458,.033,.458,timber,16);
   star(0,.013,.501,.201,cream,gold);
   egg(0,-.412,.004,.731,.091,.523,trim,15,4);
   for(let j=-1;j<2;j++){
    egg(j*.203,.405,.043,.114,.113,.147,snow,7,4);
    const points=[];for(let n=0;n<=6;n++)points.push([j*.181+.041*sin(n*1.32),.514+.05*n-.07*abs(j)]);
    polyLine(points,.023,.043,0xffdaa4,5)
   }
  })
 }
 function candyStore(){
   for(const s of [-1,1]){
    stripePole(s*(w*.5-.04),.023,.215,.083,h-.27,s>0?0x12af8c:cherry,s);
    for(let i=0;i<2;i++)mint(s*(1.481+i*.51),h+.536-i*.119,.399,.192,(i===0)===(s>0)?cherry:0x33ac8b)
   }
   move(0,h+.992,.558,0,()=>{
    polyLine([[-.36,-.835],[.16,.123]],0,.131,cream);
    mint(.158,.143,.074,.535,0xe02d50);
    bow(-.166,-.441,.151,.486)
   });
   ribbon(0,2.491,.157,1.507,pine)
 }
 function lifePreserver(){
  move(0,h+.429,.209,0,()=>{
   bar([-.513,-.274,.071],[.461,.468,.069],.05,brass,7);
   bar([.513,-.274,.071],[-.461,.468,.069],.05,brass,7);
   for(let i of [-1,1])egg(i*.594,.556,.079,.162,.071,.059,trim,6,3,i*.649);
   lifering(0,0,.137,.421)
  })
 }
 function boat(){
  move(0,h+.88,.474,0,()=>{
   bar([0,-.442,.139],[0,.59,.139],.057,dark);
   flat([[-.842,-.171],[-.074,-.144],[-.074,.521]],.169,cream);
   flat([[.054,-.132],[.683,-.154],[.054,.396]],.176,0xffc85e);
   flat([[-.015,.481],[.402,.598],[-.015,.741]],.201,cherry);
   flat([[-.879,-.221],[.868,-.221],[.524,-.545],[-.575,-.545]],.191,accent);
   box(0,-.209,.198,1.81,.064,.091,trim);
   for(let i=0;i<4;i++)disk((i-1.5)*.28,-.372,.205,.068,.047,cream,9);
   const ripples=Array.from({length:13},(_,n)=>[-1.43+.238*n,-.631+.059*sin(n*PI/1.5)]);
   polyLine(ripples,.227,.058,ice,5)
  });
  for(let i of [-1,1])star(i*1.369,h+.531,.452,.174,cream,gold)
 }
 function whale(){
  const skin=0x308baa;
  move(-.141,h+.762,.232,0,()=>{
   egg(0,0,0,.723,.437,.204,skin,15,9);
   egg(.573,.097,.036,.362,.198,.147,skin,9,5,.193);
   egg(-.043,-.204,.054,.608,.224,.132,cream,10,5);
   for(const q of [-1,1])egg(.829+.122*q,.317+.071*q,.099,.281,.139,.081,skin,9,4,.607+q*.694);
   egg(.113,-.212,.182,.258,.096,.094,tint(skin,.65),9,4,-.48);
   disk(-.378,.063,.205,.061,.081,dark,10);disk(-.403,.079,.246,.017,.014,snow,8);
   disk(-.293,-.055,.223,.067,.047,0xff9098,10);
   polyLine([[-.551,-.075],[-.505,-.123],[-.401,-.116]],.197,.023,timber);
   for(let i=-1;i<=1;i++)egg(-.159+i*.129,.571-.098*abs(i),0,.048,.127,.041,ice,7,4,-.562*i)
  });
 }

 function littleTrain(){
  move(0,h+.856,.491,0,()=>{
   box(0,-.459,0,3.161,.132,.397,dark);
   box(0,-.426,.093,3.193,.072,.289,trim);
   const red=0xe1373a;
   for(let j=0;j<3;j++){
    const x=-.993+j*.964;
    box(x,-.056,.057,.819,.383,.232,j===0?0x3a8885:j===1?red:0x17508b);
    for(let i of [-1,1]){
      disk(x+.219*i,-.244,.161,.163,.112,timber,11);
      disk(x+.219*i,-.244,.222,.117,.037,gold,11);
      disk(x+.219*i,-.244,.245,.044,.038,red,7)
    }
    if(j>0){
      box(x,.144,.062,.892,.109,.256,gold);
      for(let i of [-1,1])box(x+.194*i,.283,.073,.301,.271,.153,i===1?accent:pine);
      box(x,.413,.062,.831,.068,.219,cream);
      box(x,.251,.18,.068,.396,.043,0xffd656);bow(x,.453,.102,.387)
    }
   }
   box(-.786,.284,.064,.414,.425,.192,pine);
   box(-.793,.314,.118,.295,.277,.147,cream);
   box(-.781,.537,.023,.531,.09,.303,red);
   rod(-1.217,.272,.037,.102,.361,.118,red);
   rod(-1.217,.429,.032,.155,.074,.15,gold);
   egg(-1.43,-.087,.064,.059,.098,.111,0xffdd6d);
   for(let j=0;j<3;j++)egg(-1.217+.128*j,.609+.107*j,.051,.089+.039*j,.081+.027*j,.071,snow,8,3)
  })
 }
 function rocket(){
  move(0,h+.531,.368,0,()=>{
   const c=0xe74441;
   lathe(0,0,0,[[-.469,.239,brass],[-.347,.21,gold],[-.316,.267,cream],[.129,.302,cream],[.313,.264,cream],[.31,.268,c],[.591,.127,c],[.72,.007,c]],c,12);
   disk(0,.054,.265,.183,.08,brass);disk(0,.054,.315,.144,.049,0xabebfa);
   egg(.058,.103,.332,.034,.054,.044,snow,7,4,.346);
   for(let i of [-1,1])flat([[i*.216,-.253],[i*.468,-.461],[i*.364,-.113],[i*.222,.019]],.021,c);
   egg(0,-.543,0,.181,.194,.12,gold);
   for(let j=0;j<3;j++){
    const i=j===1?-1:1;
    star(i*(.825+.311*j),j===0?.275:j===1?-.217:-.278,.008,.151,gold,cream)
   }
  },-.371)
 }
 function bellPair(){
  for(const sign of [-1,1])move(sign*.263,h+.487,.282,0,()=>{
   egg(0,-.261,.007,.112,.129,.104,brass);
   lathe(0,0,0,[[-.195,.353,timber],[-.159,.381,gold],[-.113,.364,brass],[-.008,.274,gold],[.214,.233,0xffcc54],[.307,.161,gold],[.337,.061,brass]],gold,13)
  },sign*.375);
  bow(0,h+.826,.448,.991);
  for(const i of [-1,1])hangingStar(i*1.192,h+.633,.226,.17,.372)
 }
 function hangingLantern(x,y,z,drop,c){
  move(x,y,z,0,()=>{
   rod(0,-.5*drop,0,.013,drop,.013,brass,5);
   box(0,.031,-.094,.069,.071,.281,dark);
   let yp=-drop;
   rod(0,yp,0,.116,.092,.114,gold);
   rod(0,yp-.398,0,.119,.093,.116,gold);
   const old=block;block=2;egg(0,yp-.197,0,.196,.236,.179,c,8,5);block=old;
   for(let i of [-1,1])rod(0,yp-.197+i*.051,0,.195,.027,.185,0xffdf5a,8);
   light(0,yp-.197,.121,c,.67,.381);bar([0,yp-.402,0],[0,yp-.589,0],.046,c,5)
  })
 }
 function lastStar(){
  const y=h+.851;
  move(0,y,.169,0,()=>{
    disk(0,0,.017,.728,.081,dark,24);
    disk(0,0,.099,.643,.122,accent,24);
    star(0,0,.206,.746,gold,cream);star(0,0,.368,.372,0xffde8a);
    light(0,0,.427,0xffb849,1.053,.479);
    for(let i=0;i<10;i++){
     const a=i*PI/5;
     if(i%2)bulbsOn(.536*sin(a),.536*cos(a),.185,.053,0xffec92);
     bar([.801*sin(a),.801*cos(a),.183],[.897*sin(a),.897*cos(a),.184],.032,cream,5)
    }
  });
  for(let s of [-1,1]){
   bar([s*.759,2.762,.046],[s*.759,2.762,.693],.066,timber);
   bar([s*2.389,2.762,.046],[s*2.389,2.762,.693],.066,timber);
   swags(s*1.55,2.772,.673,1.689);
   stripePole(s*(w*.5-.018),.044,.208,.081,h-.289,accent)
  }
  bow(0,2.576,.264,.758)
 }
 if(!special)switch(dest){
  case 0: swags(0,2.504,.263,1.712);break;
  case 1: move(0,0,.012,0,()=>littlePines(2.474));break;
  case 2: railing(0,h-.071,.213,1.921,9);star(0,2.444,.166,.239,gold,cream);break;
  case 3: case 8: case 13: case 18: case 23: glassStars();break;
  case 4: houseMark(0,2.492,.229,.296);break;
  case 5: candyStore();break;
  case 6: cocoa();hangingStar(0,2.973,.237,.18,.377);break;
  case 7: for(let i of [-1,1])mint(i*.381,2.593,.208,.196,i<0?cherry:pine);break;
  case 9: mint(0,2.532,.209,.279,0xc63465);break;
  case 10: lifePreserver();break;
  case 11: boat();break;
  case 12: hangingStar(0,h-.133,.196,.252,.582);break;
  case 14: whale();break;
  case 15: railing(0,h-.074,.174,1.881,9);littlePines(2.394);break;
  case 16: rocket();break;
  case 17: littleTrain();break;
  case 19: ribbon(0,2.47,.119,1.376,0x1c6d7c);break;
  case 20: case 22: for(let i of [-1,1]){
   hangingLantern(.568*i,h-.15,.492,.18,i===1?0xf05ab0:0xff5a50)
  }break;
  case 21: bellPair();break;
  case 24: lastStar();break
 }


 function bake(B,id){
   const p=B.p,c=B.c;
   if(!p.length)return null;
   if(id===0)for(let i=0;i<p.length;i+=3){
    const x=p[i],y=p[i+1],z=p[i+2],ao=.596+.404*clip(y/.65);
    c[i]*=ao;c[i+1]*=ao;c[i+2]*=ao;
    if(z<-.846)continue;
    for(const L of lights){
     const q=(x-L[0])**2*L[3]+(y-L[1])**2*L[4]+(z-L[2])**2*2.2;if(q>1.6)continue;
     const f=1/(1+4*q)-.135;c[i]+=L[5]*f;c[i+1]+=L[6]*f;c[i+2]+=L[7]*f;
    }
   }
   const geo=new T.BufferGeometry(),xyz=new Float32Array(p),idx=new Uint16Array(B.i);
   const normal=id!==1&&id!==2?normalsFor(xyz,idx):null;
   const live=trimClosed(xyz,idx,B.closed),changed=live.length!==idx.length;
   let end=xyz.length;
   if(changed){
    // Yüzü kalmayan noktaları da bırak. Sırayı korumak renk geçişini
    // ve tekrarlanan oyunlarda birebir aynı konumları korur.
    const to=new Uint16Array(xyz.length/3);
    for(let j=0;j<live.length;j++)to[live[j]]=1;
    end=0;
    for(let i=0;i<to.length;i++){
     if(!to[i])continue;
     to[i]=end/3;
     const a=i*3;
     if(a!==end)for(let j=0;j<3;j++){
      xyz[end+j]=xyz[a+j];c[end+j]=c[a+j];
      if(normal)normal[end+j]=normal[a+j]
     }
     end+=3
    }
    for(let j=0;j<live.length;j++)live[j]=to[live[j]]
   }
   geo.setAttribute('position',new T.BufferAttribute(changed?xyz.slice(0,end):xyz,3));
   // Doğrusal RGB'yi gölge ayrıntısını koruyarak paketle. Üst sınırı yükseltmek ışığın beyaza kırpılmasını önler.
   const cols=new Uint16Array(end),scale=id===1||id===2?1:.5;
   for(let i=0;i<end;i++)cols[i]=Math.round(clip(c[i]*scale)*65535);
   geo.setAttribute('color',new T.BufferAttribute(cols,3,true));
   if(B.u.length)geo.setAttribute('uv',new T.Float32BufferAttribute(B.u,2));
   if(normal)geo.setAttribute('normal',new T.BufferAttribute(changed?normal.slice(0,end):normal,3,true));
   geo.setIndex(new T.BufferAttribute(changed?live.slice():live,1));
   geo.computeBoundingSphere();return geo
 }
 return finishKit()
 function finishKit(){
 const halo=new T.BufferGeometry(),pt=[],cl=[],cr=[],ind=[];
 for(let i=0;i<glows.length;i++){
  const [x,y,z,r,a,b,c]=glows[i],j=i*4;
  for(let k=0;k<4;k++){pt.push(x,y,z);cl.push(a,b,c);cr.push(k===0||k===3?-r:r,k<=1?-r:r,r)}
  ind.push(j,j+1,j+2,j+2,j+3,j)
 }
 halo.setAttribute('position',new T.Float32BufferAttribute(pt,3));halo.setAttribute('fener',new T.Float32BufferAttribute(cl,3));halo.setAttribute('kenar',new T.Float32BufferAttribute(cr,3));halo.setIndex(ind);halo.computeBoundingSphere();
 const geos=buffers.map(bake);
 // Hareketli kapı ve çarkların geride tuttuğu geçici üretim dizilerini bırak.
 buffers.length=glows.length=lights.length=0;
 return {geos,pins,windows,chim:chim[0],halo}
 }
}
const chalk=new T.MeshLambertMaterial({map:patina(),color:new T.Color(1.143,1.135,1.12).multiplyScalar(2),vertexColors:true,side:T.DoubleSide});
// Patina koordinatları tepe konumundan gelir. Aynı keten deseni tüm
// katı parçalarda korunur, köşe başına ikinci bir veri dizisi saklanmaz.
chalk.onBeforeCompile=shader=>{
 shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>','#ifdef USE_MAP\n vMapUv = vec2((position.x + position.z * .75) * .39, (position.y - position.z * .52) * .385);\n #endif')
};
function materialGlow(){return new T.ShaderMaterial({
 transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false,
 uniforms:{vakit:{value:0},sev:{value:0},yan:{value:1}},
 vertexShader:'attribute vec3 fener;attribute vec3 kenar;uniform float vakit;uniform float sev;uniform float yan;varying vec3 col;varying vec2 corner;void main(){vec4 q=modelViewMatrix*vec4(position,1.);corner=kenar.xy/kenar.z;q.xy+=kenar.xy;q.z+=.04;col=fener*yan*(.945+.055*sin(vakit*2.+position.x*5.)+sev*(.5+.43*cos(vakit*6.-position.x*3.)));gl_Position=projectionMatrix*q;}',
 fragmentShader:'varying vec3 col;varying vec2 corner;void main(){ float q=dot(corner,corner);if(q>1.)discard;gl_FragColor=vec4(col,exp(-5.2*q)*.61+exp(-21.*q)*.35);}'})}
function village(no=0,k=0,special='',landmark){
 if(special==='feza'){no=0;k=0}
 no=Math.abs(no|0);k=max(0,min(4,k|0));
 const key=no+'_'+k+'_'+special;
 if(!cache.has(key))cache.set(key,kit(no,k,special,landmark));
 const r=cache.get(key),root=new T.Group(),door=new T.Group(),kapi=new T.Object3D(),baca=new T.Object3D();
 // Yakın çekimde kapı, çocuğun şapkasıyla aynı hizada durmasın.
 const front=special==='feza'?-1:1;
 if(landmark)root.name=special;
 else{
  root.name='Ev • '+(special||k+' / '+no);root.add(kapi,baca,door);baca.position.copy(r.chim);kapi.position.set(0,0,.001);
  door.position.set(front*.605,.018,.174);door.scale.x=-front
 }
 const pencereler=r.windows.map(v=>{const p=new T.Object3D();p.position.copy(v);root.add(p);return p});
 const panel=new T.MeshBasicMaterial({map:atlas(),vertexColors:true,side:T.DoubleSide}),lamba=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),glow=materialGlow();
 const animations=[];
 r.refs=(r.refs||0)+1;let retired=false;
 // Gezi sırasında geride kalan evler salınır. Kapı yerleri, kumaş ve pencere
 // atlasları ortak, farklı kopyalar yalnız son örnek kaldırılınca bırakılır.
 function dispose(){
  if(retired)return;
  retired=true;
  panel.dispose();lamba.dispose();glow.dispose();
  if(--r.refs===0){
   for(const g of r.geos)if(g)g.dispose();
   r.halo.dispose();cache.delete(key)
  }
 }
 for(let i=0;i<r.geos.length;i++){
  if(!r.geos[i])continue;
  const o=new T.Mesh(r.geos[i],i===1?panel:i===2?lamba:chalk);
  o.name=['Yapı','Pencereler','Yılbaşı ışıkları','Kapı'][i];
  if(i<4){o.updateMatrix();o.matrixAutoUpdate=false}
  if(i>3){const p=r.pins.find(v=>v.i===i);if(p){o.position.copy(p.place);o.name=p.name;animations.push([o,p.fn])}}
  (i===3?door:root).add(o)
 }
 const lens=new T.Mesh(r.halo,glow);lens.name='Yumuşak ışık';lens.renderOrder=2;root.add(lens);
 let prev=0,bounce=0;
 function tick(t,p={}){
  const joy=clip(p.neseli??0),lit=clip(p.isik??1),q=glow.uniforms;
  bounce+=joy*min(.05,max(0,t-prev));prev=t;
  for(const [o,fn] of animations)fn(o,t,p,joy,lit,bounce);
  door.rotation.y=(front===1?2.138:-1.778)*ru(clip(p.ac??0));
  q.vakit.value=t;q.yan.value=.411+.589*lit;q.sev.value=joy;
  panel.color.setScalar(.458+.542*lit+.056*joy);
  lamba.color.setScalar(.612+.388*lit+(.275+.25*sin(5.6*t+no))*joy)
 }
 tick(0);return {root,kapi,baca,pencereler,tick,dispose}
}
W.NoelEv=(no,k,special)=>village(no,k,special);
W.NoelEv.simge=(i,name,draw)=>village(i,i,name,draw);
})(window);


