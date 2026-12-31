/* Feza ve Noel Baba — tek dokunuşla hediye dağıtma yolculuğu */
'use strict';
(()=>{
const {T,C,V,PI,TU,s,seed,group,mix,pop,clamp,vel,light,star,patch,ball}=Kar,{abs,min,max,cos,sin,exp}=Math;
const {yer,z,yon,son,district,mahalle,ilk}=NoelHarita;
const $=id=>document.getElementById(id),params=new URLSearchParams(location.search),qa=params.has('deneme');
const play='<svg viewBox="0 0 32 32"><path d="M6 5Q6 0 11 3L29 14Q32 16 29 19L11 30Q6 33 6 27Z" fill="#fff8d6" /></svg>';
const icon=x=>'<svg viewBox="0 0 32 32" fill="#fff7df" stroke-linecap="round" stroke-linejoin="round">'+x+'</svg>';
const ses=off=>icon('<path d="M2 11H8L17 3V29L8 21H2Z"/><path d="'+(off?'M22 12L30 20M22 20L30 12':'M21 11Q26 16 21 21M26 6Q36 16 26 26')+'" fill="none" stroke="#fff4d0" stroke-width="3.4"/>');
$('baslogo').innerHTML=play;$('ses').innerHTML=ses(false);$('dur').innerHTML=icon('<rect x="5" y="3" width="8" height="26" rx="3"/><rect x="19" y="3" width="8" height="26" rx="3"/>');
$('at').innerHTML='<svg viewBox="0 0 132 132"><defs><linearGradient id="disc" x2="0" y2="1"><stop stop-color="#52f8e4"/><stop offset="1" stop-color="#049888"/></linearGradient><linearGradient id="box" x2="0" y2="1"><stop stop-color="var(--kap,#ff5151)"/><stop offset="1" stop-color="var(--pap,#c50843)"/></linearGradient></defs><circle cx="66" cy="69" r="61" fill="#7e3344"/><circle cx="66" cy="63" r="59" fill="url(#disc)" stroke="#ffc141" stroke-width="6"/><circle cx="66" cy="63" r="55" fill="none" stroke="#fff3bc" stroke-width="3"/><g stroke-linejoin="round" stroke="#902744" stroke-width="3" transform="rotate(-7 66 62)"><path d="M66 49Q28 45 40 27Q52 13 66 47Q82 14 94 27Q107 46 66 49" fill="none" stroke="#e17213" stroke-width="12"/><path d="M66 48Q28 43 40 25Q52 11 66 45Q82 12 94 25Q107 44 66 48" fill="none" stroke="var(--bag,#ffdd42)" stroke-width="8"/><rect x="32" y="49" rx="5" width="68" height="51" fill="url(#box)"/><rect x="27" y="43" rx="4" width="78" height="19" fill="var(--kap,#ff3e56)"/><path d="M57 43H75V99H57Z" fill="var(--bag,#ffdc4d)" stroke="#ffab27"/><path d="M37 52H51M39 71V87" stroke="#fffcdb95" fill="none" stroke-linecap="round"/><path d="M66 64L71 73L82 75L74 83L76 93L66 88L56 93L58 83L50 75L61 73Z" fill="#fff9b8" stroke="#e88c13"/></g></svg>';
const giftsvg=$('at').innerHTML;
const yolIkon=[
 '<g transform="rotate(-12 66 70)"><circle cx="66" cy="98" r="9" fill="#ffbe27"/><path d="M60 37V29Q66 22 72 29V37Q91 40 91 68Q91 80 100 88Q105 96 95 96H37Q27 96 32 88Q41 80 41 68Q41 40 60 37" fill="#ffbd2d"/><path d="M52 60Q54 48 64 46M41 87H85" fill="none" stroke="white" stroke-width="5"/><path d="M30 53Q22 60 27 70M104 53Q112 60 107 70" fill="none" stroke="#fffad9" stroke-width="5"/></g>',
 '<path d="M66 22Q71 22 77 45L105 51Q112 52 106 59L87 77L91 103Q90 112 80 106L65 96L44 106Q36 110 39 101L44 77L25 60Q19 53 29 51L54 46Q61 22 66 22Z" fill="#df9036" stroke="#fff7bf" stroke-width="6"/><circle cx="54" cy="63" r="3" fill="#54282c"/><circle cx="77" cy="63" r="3" fill="#54282c"/><path d="M55 77Q66 88 77 77" fill="none" stroke-width="4"/>',
 '<g stroke-width="6" fill="none" stroke="white">'+[0,60,120,180,240,300].map(x=>'<path transform="rotate('+x+' 66 64)" d="M66 64V23M54 31L66 41L78 31"/>').join("")+'</g><circle cx="66" cy="64" r="9" fill="#f5ffff" stroke="#4f94e4"/>',
 '<g transform="rotate(-9 66 62)"><path d="M66 22L79 48L109 52L88 74L93 103L66 90L40 103L44 74L23 52L53 48Z" fill="#ffd951" stroke="#fff8b3" stroke-width="5"/><circle cx="54" cy="61" r="3" fill="#533a49"/><circle cx="77" cy="61" r="3" fill="#533a49"/><path d="M56 73Q66 83 76 73" stroke-width="4" fill="none"/></g>'
].map(k=>giftsvg.split('<g stroke-linejoin=')[0]+'<g stroke="#94324a" stroke-width="3.7" stroke-linecap="round" stroke-linejoin="round">'+k+'</g></svg>');
let sonIkon='hediye';
function buton(n,ad){
 if(sonIkon!==n){$('at').innerHTML=n==='hediye'?giftsvg:yolIkon[n];sonIkon=n}
 if(n==='hediye'){
   const slot=phase==='final'?1:idx;
   const pal=NoelPaket.renk[slot%NoelPaket.renk.length],btn=$('at');
   if(+btn.dataset.tpl!==slot){btn.dataset.tpl=slot;const color=(k,c)=>'#'+new T.Color(k).lerp(new T.Color(0xffffff),c).getHexString();btn.style.setProperty('--pap',color(pal[0],.0));btn.style.setProperty('--kap',color(pal[0],.17));btn.style.setProperty('--bag',color(pal[1],.044))}
   btn.classList.add('kopya');btn.style.setProperty('--bekleme',slot===0||phase==='final'?'2.65s':'7.2s');
 }else $('at').classList.remove('kopya');
 if($('at').getAttribute("aria-label")!==ad)$('at').setAttribute('aria-label',ad);
 $('at').hidden=false
}
const hudHeart=(fill)=>'<svg class="'+(fill?'yandi':'')+'" viewBox="0 0 40 40"><path d="M20 36 C16 32 1 24 2 13 C3 1 16 2 20 11 C24 2 37 1 38 13 C39 24 24 33 20 36Z" fill="'+(fill?'#ff355c':'#193560')+'" stroke="'+(fill?'#ffd452':'#a9c5e3')+'" stroke-width="2.8"/><path d="M8 15Q9 8 14 11" fill="none" stroke="'+(fill?'#ffe6b4':'#7299bd')+'" stroke-width="3.1" stroke-linecap="round"/></svg>';
const audio=NoelSes(),defter=NoelDefter();
let scene=new T.Scene(),surus,iz,kurdele,meydan,alay,ugurla,vitrin,final,seyir,kapi,cam=new T.PerspectiveCamera(36,1,.1,161),rend,gece,kasaba,k,f,b,fx,pack,kid,toy;
let phase='title',clock=0,time=0,dt=0,x=-1.9,y=0,speed=0,flight=0,idx=0,startX=0,takeX=0,armed=false,thrown=false,won=0,lastHeart='',paused=false,muted=!audio.active;$('ses').innerHTML=ses(muted);$('ses').setAttribute('aria-label',muted?'Sesi aç':'Sesi kapat');
const kidPool=[],pkg=[],toys=[],el=V(),at=V(),eye=V(),q=V(),u=V(),v=V(),tar=V(),from=V(),face=V(),chase=V();
function rig(){
 const alpha=innerWidth/innerHeight;cam.aspect=alpha;cam.fov=alpha<1.26?2*Math.atan(Math.tan(18*PI/180)*1.26/alpha)*180/PI:36;
 cam.updateProjectionMatrix();rend.setPixelRatio(min(devicePixelRatio,1.5,Math.sqrt(3150000/(innerWidth*innerHeight))));rend.setSize(innerWidth,innerHeight,false)
}
let sonVurus=-4,besYildiz;
const orta=V();
function alkis(which,t){
 const temas=NoelKisi.cift(f,b,which,t);
 if(temas<.76||time-sonVurus<1.51)return;
 f.sag.getWorldPosition(orta);b.sol.getWorldPosition(q);orta.lerp(q,.5);
 besYildiz.position.copy(orta);k.root.worldToLocal(besYildiz.position);
 besYildiz.position.z+=.15;
 sonVurus=time;audio.hit('bes');
 for(let j=0;j<10;j++){
   let a=j*.628;
   fx.dot(orta.x,orta.y,orta.z+.05,speed*.9+cos(a)*1.6,sin(a)*1.72+.36,.1,.43,.124,j%2?0xffd349:0xffffd3,1,1.72)
 }
}
function init(){
 rend=new T.WebGLRenderer({canvas:$('vadi'),antialias:true,powerPreference:'high-performance',alpha:false,preserveDrawingBuffer:false});
 rend.localClippingEnabled=true;rend.shadowMap.enabled=true;rend.shadowMap.type=T.PCFShadowMap;rig();window.addEventListener('resize',rig);
 gece=NoelGece(scene,cam,rend);kasaba=NoelKasaba(scene);alay=NoelAlay(scene);fx=NoelParilti(scene);kurdele=NoelKurdele(scene);
 k=NoelKizak();
 besYildiz=group(k.root);besYildiz.visible=false;
 star(besYildiz,0xffa900,0,0,0,.177);star(besYildiz,0xfffdd1,0,0,.042,.145);
 light(besYildiz,0xffd627,0,0,.054,.92,.89);
 f=NoelKisi('feza',0);b=NoelKisi('baba',0);iz=NoelIz(scene,k,f,b);kapi=NoelKapi(scene,k,f,b,kasaba,fx);seyir=NoelSeyir(scene,kasaba,k,fx);meydan=NoelMeydan(scene,k,kasaba,fx,audio);vitrin=NoelVitrin(toyAt,audio);ugurla=NoelUgurla(scene,kidAt,fx);
 surus=NoelSurus({scene,k,f,b,kasaba,fx,audio,oyuncak:toyAt,cocuk:(i,ev)=>i<25?kidAt(i):kidYap(i,ev),
  // Sürerken ileride görünecekler birer birer hazırlanır: oyuncaklar, sokak sonundaki gezinti, en sonda ev.
  isler:d=>[0,1,2,3,4].flatMap(i=>[()=>toyAt(15+(5*d+i)%10),()=>toyAt(5*d+i)]).concat([()=>prepare(5*d+4)],Array.from({length:9},(_,i)=>()=>seyir.prepare(d,i+1)),[()=>seyir.yap(d)],d===2?Array.from({length:14},()=>()=>final.setup(true)):[])});final=NoelSon(scene,k,f,b,kasaba,fx,alkis);scene.add(k.root);k.feza.add(f.root);k.baba.add(b.root);
 k.root.position.set(x,y,z(x));k.root.rotation.y=yon(x);
}
function kidAt(i){return kidYap(i,kasaba.gifts[i])}
// Adı söylenen arkadaşlardan üçünün yüzü değişik: Yaz ve Mercan örgülü, Özgür kısa saçlı.
const YUZ={5:19,7:20,34:21};
function kidYap(i,h){
 if(!kidPool[i]){
   const kid=kidPool[i]=NoelKisi('cocuk',YUZ[i]??i);scene.add(kid.root);kid.root.visible=false;
   kid.shade=patch(scene,0x2a245b,h.x,.027,h.z+2.1,1.06,.64,.62);kid.shade.visible=false
 }
 return kidPool[i]
}
function toyAt(i){
 if(toys[i])return toys[i];
 const item=toys[i]=NoelOyuncak(i);scene.add(item.root);item.root.visible=false;
 item.shade=patch(scene,0x212555,0,.026,0,1.04,.61,.73);item.shade.visible=false;
 return item
}
function prepare(i){
 if(pkg[i])return;
 const p=NoelPaket(i);scene.add(p.root);p.root.visible=false;pkg[i]=p;const c=kidAt(i);
}
let hazirAdim=0;
function phaseTo(name){hazirAdim=0;kurdele.hide();phase=name;clock=0;hud()}
const basAn=4.096;
const startRate=(1-.118*PI)/5.46;
let startV=0,takeV=0;
function hud(){
 vitrin.menu(phase,phase==='final'&&final.son.bitis);
 $('afis').hidden=phase!=='title';$('dur').hidden=phase==='title';$('mola').hidden=!paused;
 $('yol').hidden=!['approach','drop'].includes(phase);
 const h=won-(idx-idx%5),ilkSokak=phase==='surus'||idx%5===4&&(phase==='approach'||phase==='drop');
 $('yildizlar').hidden=phase!=='surus';
 if(ilkSokak){
   $('yol').hidden=false;const kk=[...(surus.acik?surus.kalpler:Array(6).fill(true)),won>idx&&phase==='drop'],an='s'+kk.join();
   if(lastHeart!==an){lastHeart=an;$('evler').innerHTML=kk.map(hudHeart).join('')}
   if(phase==='surus')$('yildizdolu').style.width=100*surus.topla/surus.toplam+'%'
 }else if(lastHeart!==h){lastHeart=h;$('evler').innerHTML=Array.from({length:5},(_,j)=>hudHeart(j<h)).join('');if(h>0&&h<=5)$('evler').children[h-1].classList.add("sonKalp")}
 $('kartpostal').hidden=$('yeniden').hidden=phase!=='final'||!final.son.bitis;
 if(phase==="final"&&final.son.bekle)buton("hediye","Hediyeni aç");
 else if(phase==='surus'&&surus.st.yakin)buton('hediye','Hediye at');
 else if(phase==='approach'&&clock>=basAn&&!armed)buton('hediye','Hediye at');
 else if(phase==='square'&&meydan.hazir(clock))buton(3,meydan.etiket[meydan.d]);
 else if(phase==='festival'&&clock>=.64&&clock<seyir.duration-.84)buton(seyir.d,seyir.nicks[seyir.d]);
 else $('at').hidden=true;
}
let previous=null,oynaAn=-99,oynaSayi=0,oyuncakZamani=0,sakla=0,dokunAn=-99;
function leave(){
 if(!previous)return;
 const {child,plaything,h}=previous;child.root.visible=child.shade.visible=false;
 if(plaything)plaything.root.visible=plaything.shade.visible=false;
 h.ac=h.neseli=0;previous=null
}
function finishStop(){
 leave();
 if(pack)pack.root.visible=false;
 if(kid)previous={child:kid,plaything:toy,h:kasaba.gifts[idx],since:time,toyT:oyuncakZamani,tapAt:oynaSayi?oynaAn:null};
 kid=toy=pack=null
}
function bye(){
 if(!previous)return;
 const {child,plaything,h,since}=previous,t=time-since;
 if(t>6||x-h.x>12){leave();return}
 child.root.rotation.y=mix(-.05,.72,s(0,3,t));child.tick(time,{bakX:.6,elSalla:.94*s(0,.38,t),sevin:1-s(0,1,t),bakY:.83*(1-s(0,.36,t))});if(plaything)plaything.tick(t+previous.toyT,{sevinc:1,oyna:previous.tapAt===null?-1:time-previous.tapAt});
 h.ac=1-s(.4,2,t);h.neseli=1-s(2.8,4,t)
}
function clean(){
 surus.exit();sonucKapat();perde=-1;$('beyaz').classList.remove('kapan');
 if(vitrin.acik)vitrin.kapat();
 sonVurus=-4;
 ugurla.exit();final.exit();kapi.exit();seyir.exit();meydan.exit();k.root.rotation.set(0,0,0);textLine("");fx.clear();iz.clear();
 finishStop();leave();flight=y=0;speed=0;armed=thrown=false;
}
function approach(i){
 if(kid)finishStop();
 idx=i;const a=yer[i];startX=x;startV=speed;oynaAn=-99;oynaSayi=0;oyuncakZamani=0;sakla=0;takeX=0;armed=thrown=false;
 if(!pkg[i])prepare(i);pack=pkg[i];kid=kidPool[i];toy=null;
 kid.root.visible=kid.shade.visible=true;phaseTo('approach')
}
function passengers(p=null){
 const a=phase==='approach',d=phase==='drop',start=phase==='title';
 const ahead=d?s(0,.4,clock)*(1-s(.75,1.8,clock)):0;
 const ff=(start?.62:.885)+(.16*sin(time*.63))+.376*ahead,bb=1.08+.093*sin(.71*time);
 f.root.position.set(0,-f.oturak,0);b.root.position.set(0,-b.oturak,0);f.root.rotation.y=ff;b.root.rotation.y=bb;
 f.tick(time,{otur:1,dizYon:PI/2-ff,elSalla:p?.39+.24*sin(time*2.31):start?.5+.38*sin(time*1.67):d?s(2,2.85,clock):a&&idx>0&&idx%5!==0?1-s(0,.48,clock):0,konus:0,tut:a?s(2.14,2.75,clock):d?1-s(0,.132,clock):0,at:d&&clock<=.8?clock/.8:-1,ruzgar:speed*.15,bakX:start?-.6:a?.84:.62,sevin:p?p.boost:a&&armed?.82:d?.82*(1-s(0,.172,clock)):0});
 b.tick(time,{otur:1,dizYon:PI/2-bb,konus:0,solSalla:start?.52:0,ruzgar:speed*.15,bakX:-.48,goster:a?s(2.74,3.24,clock):d?1-s(.04,.54,clock):0});
 if(phase==='square'){alkis(meydan.d%2?"kahkaha":"yildiz",clock-2.14)}
 else if(p&&NoelKisi.cift){
   const d=seyir.d;
   if(clock<6.33)alkis(d===0||d===3?'yildiz':d===1?'kahkaha':'beslik',clock-2.82);
   else if(clock>10.24)alkis(d===3?'kahkaha':d===1?'yildiz':'selam',clock-11.44)
 }
 b.sag.getWorldPosition(el);k.root.worldToLocal(el);k.tick(time,{hiz:speed,uc:flight,neseli:p?p.boost:d?1:0,don:p?p.lean*10:0,el});
 if(speed>1&&flight<.6&&fx.adet){
  for(let o of k.izler){
    if(!o.getWorldPosition)continue;
    o.getWorldPosition(u);for(let j=0;j<fx.adet;j++)fx.dot(u.x,u.y+.052,u.z,-Math.random()*1.33,.53+Math.random()*.75,Math.random()*.76-.38,.24+Math.random()*.31,.062+Math.random()*.095,0xe9f9ff,0,2.89)
  }
 }
}
function catchPos(v){
 kid.sol.getWorldPosition(q);kid.sag.getWorldPosition(v);return v.add(q).multiplyScalar(.5).addScaledVector(tar.set(0,.036,.058),1)
}
function delivery(t){
 const a=phase==='approach',r=yer[idx],home=kasaba.gifts[idx];
 const arrived=a?s(2.2,basAn,t):1,ready=a?0:s(.59,1.36,t),open=a?0:s(2.03,2.61,t),happy=a?0:s(1.56,2.57,t);
 home.ac=a?s(1.41,2.31,t):1;home.neseli=happy;
 const childX=r.x+.14*arrived,cz=home.z+.18+2.63*arrived;
 kid.root.position.set(childX,.012+.137*(1-s(0,.19,arrived)),cz);kid.shade.position.set(childX,.027,cz);
 kid.root.rotation.y=-.09-.73*arrived+.77*happy;
 kid.root.visible=t>=2.12||!a;kid.shade.visible=kid.root.visible;
 kid.tick(time,{oyna:oynaSayi?time-oynaAn:-1,kos:a?sin(PI*arrived):0,yol:a?arrived:1,elSalla:arrived*(1-ready),sevin:happy,al:ready*(1-open),tepki:[5,1,0,3,4,0,1,1,4,2,2,1,4,2,4,0,1,2,5,3,0,1,4,2,5][idx],sure:a?-1:t-2.07,bakX:-.42+.86*happy,bakY:.31+.52*ready});
 const hand=f.sag;hand.getWorldPosition(v);
 pack.root.visible=(a&&t>2.21)||(!a&&t<2.63);
 pack.tick(time,open,true);
 if(a||t<.36){
  k.torba.getWorldPosition(q);let factor=a?s(2.22,2.88,t):1;
  pack.root.position.lerpVectors(q,v,factor);pack.root.position.y+=.16+.56*sin(PI*factor);
  pack.root.scale.setScalar(.592*factor*(armed?1+.07*sin(t*9):1));pack.root.rotation.set(0,.22,.08*sin(time*4));from.copy(pack.root.position)
 }else if(t<2.63){
  const h=clamp((t-.36)/1.17);
  catchPos(v);
  pack.root.position.lerpVectors(from,v,h);
  kurdele.tick(time,idx,t,from,v,pack.root,cam,fx);
  const twist=idx%5;
  pack.root.rotation.set(.15*sin(TU*h)*(twist%2?1:-1),.22+(twist===4?-1:1)*TU*s(0,.99,h)-.76*h,sin(PI*h)*(.43+.17*sin(twist+h*TU)));
  pack.root.scale.setScalar(mix(.607,.582,h)+.288*sin(PI*h));
  if(h<1){
   const pp=pack.root.position;for(let j=0;j<fx.adet;j++)fx.dot(pp.x+(Math.random()-.5)*.27,pp.y+(Math.random()-.5)*.3,pp.z,.24,.42*Math.random(),.15,.32+Math.random()*.27,.083+Math.random()*.102,Math.random()<.5?0xfff7d7:kurdele.soluk,1,1.29);
  }else if(!thrown){
   thrown=true;won=idx+1;fx.burst(v,31,1.16,1);hud()
  }
 }
 if(!a&&t>2.07){
   if(!toy){
    defter.yaz(idx+1,idx%5===4||idx%5===1);
    toy=toyAt(idx);toy.root.visible=toy.shade.visible=true;fx.burst(kid.root.position.clone().add(V(0,1.12,0)),38,1.07,2)
   }
   const r=s(2.07,2.68,t),pp=pop(r);toy.root.position.set(childX+.82*(1-(1-r)**4.72),.47+.55*sin(r*PI)-.437*r+.13*max(0,sin((t-2.68)*11))*s(2.68,2.76,t)*(1-s(2.82,3.18,t)),cz+.34);toy.root.rotation.y=.03+.29*sin(t*4)-1.16*(1-pp);
   toy.shade.position.set(toy.root.position.x,.028,toy.root.position.z);toy.shade.material.opacity=.86*s(2.3,2.76,t);toy.root.scale.setScalar(.97*pp);oyuncakZamani=t-2.07;
   toy.tick(oyuncakZamani,{sevinc:r,oyna:oynaSayi?time-oynaAn:-1})
 }
}
function textLine(line){
 const o=$('hikaye');if(o.textContent!==line)o.textContent=line;o.hidden=!line;
}
function shoot(){
 if(paused||vitrin.acik)return;
 if(phase==='final'){if(final.press(clock)){audio.hit('tap');hud()}return}
 if(phase==='intro'){kapi.dokun(clock);return}
 if(phase==='surus'){surus.at();return}
 if(phase==='drop'&&toy&&clock>2.39&&clock<4.43&&time-oynaAn>.864){
   oynaAn=time;oynaSayi++;audio.hit('oyun',idx,oynaSayi);
   toy.root.getWorldPosition(q);q.y+=.45;fx.burst(q,21,.58,1);
   if(oynaSayi===1)sakla=max(0,clock+.94-4.03);
   return;
 }
 if(phase==='square'){meydan.press(clock);return}
 if(phase==='festival'){const n=seyir.played;seyir.press(clock);if(seyir.played>n)audio.hit('bell',seyir.d,seyir.played);return}
 if(phase!=='approach'||armed||clock<2.34)return;
 armed=true;audio.hit('tap');hud();
 if(clock>=basAn){takeV=speed;takeX=x;phaseTo('drop')}else{f.sag.getWorldPosition(q);fx.burst(q,24,.69,1)}
}
function position(){
 const a=phase==='approach',r=yer[idx],t=clock,old=x;
 if(a){
  let stop=r.x-7.55;
  let k=clamp(t/5.46);let travel=k+.18*(k-.5)*sin(PI*k)-.014*sin(TU*k);
  const slope=startRate*(stop-startX);
  x=mix(startX,stop,travel)+(startV-slope)*t*max(0,1-t/1.04)**2;
  if(t>5.46)x+=.83*(1-exp(-(t-5.46)*slope/.83));
  if(armed&&t>=basAn){takeV=speed;takeX=x;phaseTo('drop')}
  if(t>=basAn&&!armed&&$('at').hidden)hud()
 }else if(phase==='drop'){
  const dist=r.x-5.89-takeX,go=clamp(t-4.03-sakla);
  x=takeX+dist*(1-exp(-t*.92))+(takeV-dist*.92)*t*max(0,1-t/.83)**2+.89*go**2.6+2.31*max(0,t-5.03-sakla); // sokak sonunda yıldızlar görünürken kızak süzülmeyi sürdürür
 }else if(phase==='title')x=-1.9;
 speed=a&&t===0?startV:dt>0?min(7,max(0,(x-old)/dt)):0;
 k.root.position.set(x,y,z(x));k.root.rotation.y=yon(x);
}
let first=true;
function camera(instant=false){
 let t=clock,a=phase==='approach',d=phase==='drop';
 at.set(x+1.95,y+1.75,z(x)-.72);eye.set(x+5.47,y+3.5,z(x)+10.9);
 if(phase==='title'){
   at.set(x+1.93,1.864,z(x));eye.set(x+1.31+.61*sin(time*.23),2.346+.17*sin(time*.41),z(x)+12.03)
 }
 if(phase==="intro")kapi.camera(t,at,eye);
 if(phase==="square")meydan.camera(t,at,eye);
 if(phase==='final')final.camera(t,at,eye);
 if(phase==='festival')seyir.camera(t,at,eye);
 if(phase==='surus')surus.camera(at,eye);
 if(a||d){
    const h=kasaba.gifts[idx],r=yer[idx],kk=a?s(1.1,3.54,t):1;
    const lead=a?(1-s(2.6,4.32,t))*.164:.042*(1-s(0,.71,t));
    const extra=max(0,r.x-x-7.82),wide=max(0,1.57-max(1.26,cam.aspect));
    const lookx=mix(x,r.x,.435+lead)-extra*(.061-.32*wide);
    at.lerp(q.set(lookx,1.65,mix(z(x),h.z,.32)),kk);
    eye.lerp(q.set(lookx+3.2,4.33+extra*.127,z(x)+12.04+lead*9.93+(.584+wide*.94)*extra),kk);
    if(d){
     const snap=s(.753,2.34,t)*(1-s(3.95+sakla,5.01+sakla,t));
     at.y+=.66*sin(PI*s(0,1.54,t));at.lerp(v.set(r.x+.39,.803,h.z+2.86),snap);
     eye.lerp(v.set(r.x+1.57,1.64,h.z+6.71),snap);
    }
 }
 const follow=first||instant?1:vel(10.7,dt);
 if(first)chase.copy(at);
 cam.position.lerp(eye,follow);chase.lerp(at,follow);cam.lookAt(chase);first=false
}
function surusBasla(d=0){
 finishStop();idx=won=5*d;surus.enter(d,x,max(speed,2.5));phaseTo('surus')
}
// Sokak sonu yıldızları oyun süresiyle ilerler (molada durur); perde ancak onlar görüldükten sonra iner.
let sonucT=-1,sonucN=0,yolBekle=-1;
function sonucKapat(){sonucT=yolBekle=-1;$('sonuc').hidden=true;$('parmak').hidden=true}
function sonucTick(){
 if(sonucT<0)return;
 const once=sonucT;sonucT+=dt;
 for(let i=0;i<sonucN;i++){const an=.25+i*.42;if(once<an&&sonucT>=an)audio.hit('sonuc',i)}
}
function sonucAc(n){
 $('sonuc').innerHTML=[0,1,2].map(i=>'<svg viewBox="0 0 40 40" class="'+(i<n?'dolu':'')+'" style="--g:'+(.25+i*.42)+'s"><path d="M20 3L25 14L37 15L28 23L31 35L20 29L9 35L12 23L3 15L15 14Z" stroke-linejoin="round"/></svg>').join('');
 $('sonuc').hidden=false;sonucT=0;sonucN=n
}
// Oyunda üç sokak var. Göl gezisinden sonra kar perdesi iner, kızak Feza'nın evine varır ve oyun biter.
const SOKAK=3;
let perde=-1;
// GEZINTI=true sokak aralarındaki çan/kurabiye/balina gezintilerini geri açar (oyun ~1 dk uzar).
const GEZINTI=false;let perdeSokak=-1;
function eveDon(sonraki=-1){
 if(perde>=0)return;
 perde=0;perdeSokak=sonraki;$('beyaz').classList.add('kapan');if(sonraki<0)audio.talk('eve')
}
function perdeTick(){
 sonucTick();
 if(yolBekle>=0&&(yolBekle-=dt)<0){yolBekle=-1;sokakBitti()}
 if(perde<0)return;
 const once=perde;perde+=dt;
 if(once<.75&&perde>=.75)sonucKapat();
 if(once<.75&&perde>=.75&&perdeSokak>=0){
   finishStop();leave();k.root.rotation.set(0,yon(x),0,'YXZ');y=flight=0;x=ilk[perdeSokak]-25.5;speed=2;first=true;surusBasla(perdeSokak);
   for(let i=0;i<9;i++)kasaba.tick(time,x+5,idx,.25,cam.aspect);
   $('beyaz').classList.remove('kapan')
 }else if(once<.75&&perde>=.75){
   finishStop();leave();surus.exit();seyir.exit();k.root.rotation.set(0,0,0);y=flight=0;won=25;idx=24;x=yer[24].x+3;first=true;lastStop();
   for(let i=0;i<9;i++)kasaba.tick(time,x,idx,.6,cam.aspect);
   $('beyaz').classList.remove('kapan')
 }
 if(perde>1.6)perde=-1
}
function lastStop(){finishStop();final.start(x);phaseTo("final")}
function surprise(){
 finishStop();meydan.enter(Math.floor(idx/5),x,speed);phaseTo("square")
}
function travel(){
 if(yolBekle>=0)return;
 if(surus.acik&&surus.topla){sonucAc(surus.puan);yolBekle=1.4;return}
 sokakBitti()
}
function sokakBitti(){
 if(!GEZINTI){const d=Math.floor(idx/5)+1;eveDon(d>=SOKAK?-1:d);return}
 finishStop();seyir.enter(Math.floor(idx/5),x);phaseTo('festival');
}
// Modelleri ilk göründükleri karede topluca kurmak yerine,
 // önceki evin yolunda iş başına ayrı bir aralık ayır.
function onHazirlik(){
 if(phase==='intro'){
   if(!pkg[0]&&clock>.89)prepare(0);
   return
 }
 const home=idx%5,d=Math.floor(idx/5);
 if(phase==='drop'){
   if(clock>.62&&home===2&&d!==4&&hazirAdim===0){hazirAdim=1;seyir.yap(d);return}
   if(clock>3.4&&hazirAdim<2){
     hazirAdim=2;if(idx<24)prepare(idx+1)
   }
   return
 }
 if(phase!=='approach')return;
 if(!toys[idx]&&clock>.64){toyAt(idx);return}
 if(home<1||home>3)return;
 if(d===4){
   if(home>=2&&clock>1.32+hazirAdim*.19&&hazirAdim<12){hazirAdim++;final.setup(true)}
   return
 }
 if(hazirAdim<3&&clock>1.36+hazirAdim*1.11){
   hazirAdim++;seyir.prepare(d,(home-1)*3+hazirAdim)
 }
}
function update(delta){
 if(vitrin.acik){vitrin.tick(delta);audio.tick(phase,clock,idx,0,0,phase==='final'?final.son.open:kapi.board,false);return}
 time+=delta;clock+=delta;dt=delta;perdeTick();fx.basla(delta);onHazirlik();
 if(phase==='drop'&&clock>=4.5+sakla&&perde<0){
   if(idx<24){if(idx%5===4)travel();else if(idx%5===1)surprise();else approach(idx+1)}else lastStop()
 }
 if(phase==='intro'){
   const p=kapi.tick(time,clock);x=p.x;y=p.y;flight=p.uc;speed=p.hiz;
   const n=clock>=1.68&&clock<Math.min(kapi.board+1,12.09)?clock<4.76?'Ho ho ho! Merhaba Feza!':clock<6.83?'Gel bakalım, kızağıma atla!':clock<10.4?'Bu gece çocukların hediyelerini birlikte dağıtacağız.':'Kızağı da sen süreceksin!':'';
   textLine(n);
   if(p.done){kapi.exit();surusBasla()}
 }else if(phase==='surus'){
   const p=surus.tick(time,dt);x=p.x;y=p.y;flight=p.flight;speed=p.speed;
   if(surus.degisti||$('at').hidden===p.yakin)hud();
   $('at').classList.toggle('hedefte',p.hedefte);
   $('parmak').hidden=!!surus.ogrendi||clock<.6;
   if(p.done){const n=5*surus.no+4;won=n;y=flight=0;k.root.rotation.set(0,yon(x),0,'YXZ');$('parmak').hidden=true;$('at').classList.remove('hedefte');defter.yaz(n,false);idx=n;approach(n)}
 }else if(phase==='final'){
   const p=final.tick(time,clock,dt);x=p.x;speed=p.hiz;bye();textLine(p.metin);
   if(p.bitis&&defter.kayit)defter.yaz(0);
   if($('at').hidden===p.bekle||$('yeniden').hidden===p.bitis)hud();
 }else if(phase==='square'){
   const p=meydan.tick(time,clock);x=p.x;y=flight=0;speed=p.speed;
   bye();passengers(p);
   if($('at').hidden===meydan.hazir(clock))hud();
   if(p.done){defter.yaz(idx+1,false);meydan.exit();approach(idx+1)}
 }else if(phase==='festival'){
   const p=seyir.tick(time,clock);x=p.x;y=p.y;flight=p.flight;speed=p.speed;
   bye();passengers(p);
   if($('at').hidden!==(clock<.64||clock>=seyir.duration-.84))hud();
   textLine(clock>.67&&clock<3.05?seyir.tips[seyir.d]:'');
   if(p.done){
     defter.yaz(idx+1,false);const d=(idx+1)/5;
     if(d>=SOKAK)eveDon();else{seyir.exit();k.root.rotation.set(0,yon(x),0,"YXZ");y=flight=0;surusBasla(d)}
   }
 }else{
   position();bye();passengers();
   if(phase==='approach'||phase==='drop')delivery(clock)
 }
 if(phase!=='surus'&&surus.acik)surus.artik(time,dt,x);
 audio.tick(phase,clock,idx,speed,flight,phase==='final'?final.son.open:kapi.board,armed);
 kasaba.tick(time,phase==='surus'?x+5:x,idx,phase==='surus'?.25:flight,cam.aspect);seyir.gorunum(time,x);alay.tick(time,x,clock,won);ugurla.tick(time,{x,t:clock,aktif:phase==='final'});camera();
 gece(time,at,district(x),flight,phase==='title'?1:0);
 const bur=time-sonVurus;
 besYildiz.visible=bur>=0&&bur<.392;
 if(besYildiz.visible){besYildiz.rotation.z=bur*4.7;besYildiz.scale.setScalar((1-s(.092,.39,bur))*(.43+.74*s(0,.082,bur)))}
 iz.tick(time,phase,kid);fx.tick(dt,rend.domElement.height)
}
function paint(){if(vitrin.acik)vitrin.paint(rend);else rend.render(scene,cam)}
let last=0;
function loop(t){
 if(!window.NQ?.manual&&!paused){
  let delta=last?min(.071,(t-last)/1e3):.016;
  update(delta);paint()
 }
 last=t;requestAnimationFrame(loop)
}
function title(){audio.stop();clean();idx=won=0;x=-1.9;first=true;defter.baslik();phaseTo('title')}
function basGiris(){
 audio.arm();audio.stop();audio.hit('tap');clean();first=true;x=-1.9;idx=0;won=0
}
function start(){
 basGiris();if(defter.kayit)defter.yaz(0);kapi.enter();phaseTo("intro")
}
function devamEt(){
 if(perde>=0)return;
 const kayit=defter.kayit;if(!kayit||kayit.n>5*SOKAK&&kayit.n<25){start();return}
 basGiris();won=kayit.n;idx=won-1;
 // Çocuğun sürprizini izledikten sonra başa dönen oyuncuyu ödülden mahrum bırakma.
 if(won===25||won===5*SOKAK&&!kayit.ara||kayit.ara&&won%5===0){
   x=yer[idx].x-5;
   if(won===25||!kayit.ara){won=25;idx=24;x=yer[24].x+3;lastStop()}else travel()
 }else{
   const d=Math.floor(won/5);if(won%5<4){x=d?ilk[d]-25.5:.5;speed=2;surusBasla(d)}else{x=yer[won].x-20;approach(won)}
 }
 update(.01);paint()
}
function pause(val,sor=false){
 if(vitrin.acik)vitrin.kapat();
 if(val===paused&&!sor)return;
 paused=val;
 defter.onay(val&&sor);
 if(val)defter.mola(phase,idx,won);
 for(let id of ['ust','afis','yeniden','at','hatira'])$(id).inert=val;
 audio.pause(paused);last=0;hud()
}
function kapat(){
 if(phase!=='title'&&defter.soru){defter.onay(false);return}
 pause(false)
}
$('yeniden').onclick=title;$('vadi').onclick=()=>{if(phase!=='surus')shoot()};
// Sürüşte bir parmak kızağı uçururken öbürü hediye atabilsin diye düğme basıldığı an çalışır.
let surenParmak=null,atBasti=-1e4;
const surer=e=>{if(phase==='surus'&&!paused&&e.pointerId===surenParmak)surus.dokun('sur',e.clientX,e.clientY,cam)},birak=e=>{if(e.pointerId===surenParmak){surenParmak=null;surus.dokun('birak')}};
$('vadi').addEventListener('pointerdown',e=>{if(phase!=='surus'||paused||surenParmak!==null)return;surenParmak=e.pointerId;try{$('vadi').setPointerCapture(e.pointerId)}catch{}surer(e)});
$('vadi').addEventListener('pointermove',surer);for(const n of ['pointerup','pointercancel','lostpointercapture'])$('vadi').addEventListener(n,birak);
$('at').addEventListener('pointerdown',()=>{if(phase==='surus'&&!paused){atBasti=performance.now();shoot()}});
$('basla').onclick=devamEt;$('at').onclick=()=>{if(performance.now()-atBasti<900||phase==='surus'&&atBasti>0)return;shoot()};$('dur').onclick=()=>pause(true);
$('devam').onclick=()=>pause(false);
$('ilk').onclick=()=>pause(true,true);
$('tekrar').onclick=()=>defter.onay(true);
$('hayir').onclick=kapat;
$('evet').onclick=()=>{pause(false);start()};
$('don').onclick=()=>{pause(false);title()};
$('ses').onclick=()=>{muted=!muted;audio.arm();audio.set(!muted);audio.hit('tap');$('ses').innerHTML=ses(muted);$('ses').setAttribute('aria-label',muted?'Sesi aç':'Sesi kapat')};
window.addEventListener("keydown",e=>{
 if(e.repeat)return;
 if(vitrin.acik){if(e.target.tagName==='BUTTON'&&e.target.matches(':focus-visible')&&(e.key==='Enter'||e.key===' '))return;if(vitrin.tus(e.key))e.preventDefault();return}
 if(phase==='surus'&&!paused&&(e.key==='ArrowUp'||e.key==='ArrowDown')){e.preventDefault();surus.tus(e.key==='ArrowUp'?2.7:0);return}
 if(e.key==="Escape"){if(paused)kapat();else if(phase!=="title")pause(true);return}
 if(e.code==='Space'||e.code==='Enter'){
   if(e.target.tagName==='BUTTON'&&e.target.matches(':focus-visible')&&!e.target.hidden&&e.target.getClientRects().length)return;
   e.preventDefault();if(paused)kapat();else if(phase==='title')devamEt();else if(phase==="final"&&final.son.bitis)title();else shoot()
 }
});
window.addEventListener('keyup',e=>{if(e.key==='ArrowUp')surus.tus(0)});
document.addEventListener("visibilitychange",()=>{if(document.hidden&&phase!=='title')pause(true)});
window.addEventListener("pagehide",()=>{if(phase!=="title")pause(true)});
function frame(){return new Promise(ok=>requestAnimationFrame(ok))}
async function launch(){
 let pr=document.querySelector('progress');pr.value=15;await frame();await frame();init();pr.value=71;
 await frame();title();update(.016);paint();pr.value=100;
 if(qa)window.NQ={surus,sur(d=0){clean();x=d?ilk[d]-25.5:.5;speed=2;first=true;surusBasla(d);update(.01);paint()},audio,defter,iz,vitrin,manual:false,update,paint,shoot,start,scene,cam,rend,kasaba,k,f,b,fx,get state(){return {phase,clock,time,x,y,idx,won,speed,flight,armed,paused,tri:rend.info.render.triangles,calls:rend.info.render.calls}},end(){clean();idx=24;x=yer[idx].x-5;won=25;first=true;lastStop();update(.01);paint()},sq(i){clean();idx=i*5+1;won=idx+1;x=yer[idx].x-5;speed=2.27;first=true;surprise();update(.01);paint()},cross(i){clean();x=yer[i*5+4].x-5;idx=i*5+4;won=idx+1;first=true;travel();update(.01);paint()},go(i){clean();won=i;first=true;x=yer[i].x-27;approach(i);update(.01);paint()},step(sec){for(let j=Math.round(sec*60);j>0;j--)update(1/60);paint();return this.state}};
 await frame();$('acilis').hidden=true;requestAnimationFrame(loop);audio.pre()
}
launch().catch(e=>{console.error(e);$('acilis').textContent='Kızak hazırlanamadı. Oyunu yeniden açalım.'})
})();
