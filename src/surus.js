/* Kızağı üç sokakta da Feza sürüyor. Parmak kızağı yükseltip alçaltır; yıldızlar
   toplanır, kardan adamların üstünden ve bulutların altından geçilir, kapıdaki
   çocuklara hediye atılır. Iskalayan için ceza yok: son anda Noel Baba yetişir. */
'use strict';
window.NoelSurus=function({scene,k,f,b,kasaba,fx,audio,cocuk,oyuncak,isler}){
 const {T,V,PI,TU,s,mix,clamp,group,mesh,ball,star,light,patch,bake,box,vel}=Kar,{sin,cos,abs,min,max}=Math;
 const {z,yon,duraklar}=NoelHarita,root=group(scene);root.visible=false;
 const ON=11,UCUS=.5,YAKIN=-1,ERKEN=6,KULE=2.15,BOY=1.42,TAVAN=3.5;   // ON: paketin kızağın önüne düştüğü yer
 const st={x:0,y:0,speed:0,flight:0,boost:0,lean:0,tilt:0,done:false};
 const a=V(),q=V(),el=V();
 let basili=false,no=0,tum=null,kilit=null,sira=null,son=0,esya=null,toplam=1,ucAn=-99,hedef=0,parmak=false,vy=0,t=0,time=0,hizli=0,sersem=0,bolt=-9,atAn=-9,seri=0,seriAn=-9,ogrendi=0,acik=false,topla=0,konustu=false,isN=0,isAn=0,zip=-9,canAn=-9,ilgi=0,fisek=-9,fisekN=0,kuyruk=[],anons=null;
 /* ---- yoldaki şeyler ---- */
 const kalip={
  yildiz(){const g=group();star(g,0xff9d12,0,0,0,.37,'foil');star(g,0xffe14d,0,0,.06,.31);bake(g,{cast:false,receive:false});light(g,0xffc53a,0,0,-.1,1.5,.42);return g},
  adam(){const g=kasaba.bank[6].clone();g.scale.setScalar(.94);const o=group();o.add(g);patch(o,0x2d3a78,0,.03,0,1.9,1.2,.55);return o},
  bulut(){
   const g=group();
   for(const [x,y,r] of [[-.86,-.06,.5],[-.3,.2,.68],[.42,.13,.62],[.95,-.08,.44],[.05,-.2,.62]])ball(g,0xf3f9ff,x,y,0,r,r*.84,r*.72);
   for(const j of [-1,1]){ball(g,0x33406f,.24*j+.05,.06,.66,.055,.082,.04);ball(g,0xffa3b4,.45*j+.05,-.09,.6,.1,.06,.04)}
   Kar.ribbon(g,0x33406f,[[-.07,-.08,.68],[.05,-.15,.7],[.17,-.08,.68]],.024,'',8,5);
   bake(g,{cast:true,receive:false});light(g,0x9fd8ff,0,0,-.5,3.6,.3);return g},
  zil(){
   const g=group();Kar.cylinder(g,0xffb517,0,0,0,.16,.36,.54,16,'foil');ball(g,0xffcf61,0,.23,0,.17,.12,.17,'foil');Kar.cylinder(g,0xffeb78,0,-.27,0,.37,.4,.08,16,'foil');ball(g,0xff9f25,0,-.33,0,.12,.12,.12,'foil');
   for(const j of [-1,1])ball(g,0xe42e57,.17*j,.37,.02,.18,.1,.07).rotation.z=.28*j;ball(g,0xff491d,0,.36,.05,.08,.08,.07);
   bake(g,{cast:false,receive:false});light(g,0xffc53a,0,0,-.1,1.7,.5);return g},
  kurabiye(){
   const g=group();star(g,0xbc5430,0,0,0,.45);star(g,0xffb755,0,0,.03,.42);star(g,0xfffae9,0,0,.075,.36);star(g,0xe09041,0,0,.1,.3);
   for(const j of [-1,1]){ball(g,0x432038,j*.1,.056,.17,.03,.037,.025);ball(g,0xed4652,j*.16,-.015,.15,.045,.025,.021)}
   Kar.ribbon(g,0x682335,[[-.08,-.03,.18],[0,-.085,.18],[.08,-.03,.18]],.015,'',8,5);bake(g,{cast:false,receive:false});light(g,0xff9a4a,0,0,-.1,1.4,.36);return g},
  tane(){
   const g=group();
   for(let i=0;i<6;i++){const u=TU*i/6,x=cos(u),y=sin(u);Kar.stick(g,0x88ffff,0,0,0,x*.43,y*.43,0,.04,.03,'light');for(const j of [-1,1])Kar.stick(g,0xcefaff,x*.24,y*.24,0,x*.35+j*y*.14,y*.35-j*x*.14,0,.03,.034,'light')}
   ball(g,0xffffff,0,0,0,.12,.12,.12,'light');bake(g,{cast:false,receive:false});light(g,0x7fe8ff,0,0,-.1,1.7,.5);return g},
  // Pembe jöle: üstünden geçen kızağı hop diye havaya atar.
  jole(){
   const g=group();ball(g,0xfff1da,0,.05,0,1.5,.12,1.1);ball(g,0xff5f97,0,.36,0,1.12,.5,.86);ball(g,0xff8fb8,0,.68,0,.8,.34,.62);ball(g,0xfff6ef,0,.98,0,.42,.16,.36);ball(g,0xe2233f,0,1.17,0,.15,.15,.15);
   for(const j of [-1,1]){ball(g,0x572344,.26*j,.58,.72,.06,.085,.04);ball(g,0xffb9cc,.48*j,.44,.74,.1,.055,.03)}
   Kar.ribbon(g,0x572344,[[-.12,.44,.8],[0,.36,.83],[.12,.44,.8]],.026,'',8,5);
   bake(g,{cast:true,receive:false});const o=group();o.add(g);patch(o,0xff8bb0,0,.03,0,3.4,2.2,.5,'glow');return o},
  // Buz deliği: içinden su fışkırır, kızağı göğe kaldırır.
  delik(){
   const o=group();patch(o,0x0c4f8e,0,.035,0,2.3,1.5,.95);patch(o,0x7fe8ff,0,.045,0,3.6,2.3,.6,'glow');
   const g=group(o);for(let i=0;i<11;i++){const u=i*TU/11;ball(g,i%2?0xe9fbff:0xa9e4ff,1.08*cos(u),.07,.7*sin(u),.26,.15,.2)}
   bake(g,{cast:false,receive:true});return o},
  // Kapının önündeki süslü seyir kulesi.
  kule(){
   const g=group(),H=KULE;
   for(const a of [-1,1])for(const c of [-1,1]){Kar.cylinder(g,0x8c3f2b,.82*a,H/2-.05,.5*c,.075,.09,H,8);for(let i=0;i<4;i++)Kar.cylinder(g,0xfff3df,.82*a,.3+i*.5,.5*c,.096,.096,.15,8)}
   box(g,0x9b4a2e,0,H-.07,0,2,.14,1.36,.04);box(g,0xf4fbff,0,H+.01,-.02,1.96,.05,1.3,.02);
   box(g,0xd42a45,0,H-.17,.7,2.05,.16,.05,.02);
   for(const a of [-1,1])Kar.stick(g,0x8c3f2b,.82*a,H,-.5,.82*a,H+.72,-.5,.05,.05);
   Kar.stick(g,0x8c3f2b,-.82,H+.55,-.5,.82,H+.55,-.5,.045,.045);
   for(let i=0;i<5;i++)Kar.stick(g,0xb3623c,.98,.25+i*.42,-.28,.98,.25+i*.42,.28,.035,.035);
   for(const c of [-.28,.28])Kar.stick(g,0x8c3f2b,.98,0,c,.98,H,c,.04,.04);
   for(let i=0;i<9;i++){const u=i/8;ball(g,i%3?0x127a55:0xe42e4c,mix(-.95,.95,u),H-.2-.16*sin(PI*u),.75,i%3?.13:.085,i%3?.09:.085,.08)}
   star(g,0xffd23f,0,H-.42,.79,.17);
   bake(g,{cast:true,receive:true});const o=group();o.add(g);patch(o,0x2d3a78,0,.03,0,2.6,1.7,.55);
   for(let i=0;i<4;i++)light(o,[0xffc53a,0xff5b6f,0x5bffb0,0x63d8ff][i],-.72+i*.48,H-.3,.84,.5,.75);return o},
  halka(){
   const g=group(),n=16;
   for(let i=0;i<n;i++){const o=mesh(g,Kar.cached('halka',()=>new T.TorusGeometry(1.75,.13,8,5,TU/n)),i%2?0xfff4dc:0xe2233f);o.rotation.z=i*TU/n}
   for(let i=0;i<5;i++){const u=PI/2+i*TU/5;star(g,0xffd23f,1.75*cos(u),1.75*sin(u),.16,.24)}
   bake(g,{cast:false,receive:false});g.rotation.y=.95;const o=group();o.add(g);light(o,0xffc04a,0,0,0,5,.3);return o}
 };
 const kok={},yollar=[];let ekle=null;
 const SIRADAN=['yildiz','kurabiye','tane'],topla_=new Set(['yildiz','kurabiye','tane','zil']);let cesit='yildiz';
 function koy(tur,x,y,ek){ekle.push(Object.assign({tur,x,y,g:null,al:-1},ek))}
 function yay(x,n,ara,fn){for(let i=0;i<n;i++)koy(cesit,x+i*ara,1.35+fn(n>1?i/(n-1):0))}
 /* Çan yolu: her çan bir nota. Aralıklar vuruş süresine göre; toplayınca şarkı çıkar.
    Jingle Bells ve We Wish You a Merry Christmas, telifi dolmuş geleneksel ezgiler. */
 const E=659.3,F=698.5,G=784,A=880,B=987.8,C5=523.3,D=587.3,G4=392,EZGI=[
  [[E,1],[E,1],[E,2],[E,1],[E,1],[E,2],[E,1],[G,1],[C5,1.5],[D,.75],[E,2]],
  [[F,1],[F,1],[F,1.5],[F,.75],[F,1],[E,1],[E,1],[E,.75],[G,1],[G,1],[F,1],[D,1],[C5,2]],
  [[G4,1],[C5,1],[C5,.75],[D,.75],[C5,.75],[493.9,.75],[440,1],[440,1],[440,1],[D,1],[D,.75],[E,.75],[D,.75],[C5,.75],[493.9,1],[G4,2]]];
 function canYolu(d,x,ust=1){
  let p=x;const uz=[1.78,1.62,1.5][d],n=EZGI[d].length;
  EZGI[d].forEach(([f,v],i)=>{koy('zil',p,1.35+ust*(1.15+.85*sin(PI*1.5*i/(n-1))),{nota:f,sira:i});p+=v*uz})
 }
 const kemer=(p,n=5)=>yay(p-3.2,n,1.6,u=>1.25+1.35*sin(PI*u)),adam=p=>{koy('adam',p,0);kemer(p)},bulut=p=>{koy('bulut',p,4.65);yay(p-2.4,4,1.6,()=>0)},
  hop=(tur,p)=>{koy(tur,p,0);yay(p+3.2,6,1.5,u=>1.7+1.5*sin(PI*(.18+.75*u)))};
 // Halkalar boşluğun ortasında durur (x+5,5…12): evin, fenerin ve süslü ağacın önünü kesmesin.
 // x: iki evin arasındaki boşluğun başı. Zorluk evden eve ve sokaktan sokağa artar.
 const DIZ=[[
   x=>yay(x+2,8,1.7,u=>2.7*s(.1,.95,u)),
   x=>adam(x+8),
   x=>{yay(x+2,4,1.7,u=>2.1*u);koy('halka',x+11,3.3)},
   x=>{adam(x+3.5);adam(x+12.5)},
   x=>canYolu(0,x-1),
   x=>{yay(x+1,3,1.5,u=>2.6-u);bulut(x+9.5)},
   x=>{adam(x+3);bulut(x+12.5)},
   x=>{yay(x+1,9,1.55,u=>1.35-1.35*cos(TU*u));koy('halka',x+7.2,3.6)},
   x=>{adam(x+2);bulut(x+9.5);yay(x+14,2,1.4,()=>2.4)}
  ],[
   x=>yay(x+1,9,1.6,u=>1.2+1.2*sin(TU*u)),
   x=>hop('jole',x+4),
   x=>{adam(x+3);yay(x+9,5,1.6,u=>2.3*u)},
   x=>{hop('jole',x+2);koy('halka',x+8.4,3.9)},
   x=>canYolu(1,x-2),
   x=>{bulut(x+4);adam(x+12.5)},
   x=>{adam(x+1.5);hop('jole',x+7.5)},
   x=>{yay(x,10,1.6,u=>1.35-1.35*cos(TU*1.5*u))},
   x=>{adam(x+2);koy('halka',x+5.5,3.3);yay(x+11.5,4,1.5,u=>2.4-1.2*u)}
  ],[
   x=>hop('delik',x+3),
   x=>{yay(x,5,1.6,u=>2.4*u);bulut(x+13)},
   x=>{adam(x+2);hop('delik',x+8)},
   x=>{adam(x+2);adam(x+8);adam(x+14)},
   x=>canYolu(2,x-3),
   x=>{bulut(x+3);hop('delik',x+8.5)},
   x=>{hop('delik',x+2);koy('halka',x+14.5,3.4)},
   x=>{adam(x+1);bulut(x+7.5);adam(x+14)},
   x=>{yay(x,5,1.5,u=>2.5*u);koy('halka',x+9,3.4);yay(x+11.5,4,1.5,u=>2.6-2*u)}
  ]];
 // Kapıdakilerin nerede beklediği: y yerde, k kulede, b buzda kayıyor.
 const YER=['yyyyyyyyy','yykykykyk','ybybkbybk'];
 // Her sokakta evlerin rolü: '' olağan, baca: bacadan atılır, bos: kimse beklemez, buyuk: büyük an.
 const ROL=['','','bos','baca','bos','','buyuk','baca',''];
 duraklar.forEach((dd,d)=>{
  ekle=[];cesit=SIRADAN[d];const kapi=dd.slice(0,-1);
  kapi.forEach((q,i)=>{q.rol=ROL[i];const teslim=q.rol!=='bos'&&q.rol!=='buyuk';q.yer=q.rol==='baca'?'y':YER[d][i];q.kule=q.yer==='k'?KULE:0;q.hx=0;if(q.kule&&teslim)koy('kule',q.x,0);
   if(q.rol!=='buyuk')DIZ[d][i](i?kapi[i-1].x+5.5:q.x-18)});
  yollar.push({tum:kapi,sira:kapi.filter(q=>q.rol!=='bos'&&q.rol!=='buyuk'),son:kapi[8].x+5.6,esya:ekle,toplam:ekle.filter(e=>topla_.has(e.tur)).length})
 });
 function sec(d){no=d;({tum,sira,son,esya,toplam}=yollar[d])}
 sec(0);
 function kur(e){
  const m=kok[e.tur]||(kok[e.tur]=kalip[e.tur]());
  e.g=m.clone();root.add(e.g)
 }
 /* ---- nişan ışığı ve paketler ---- */
 const nisan=group(root),nis=patch(nisan,0x4dff9a,0,.04,0,4.4,2.6,.95,'glow'),halo=mesh(nisan,new T.RingGeometry(.86,1.1,32),new T.MeshBasicMaterial({color:0x00b85c,transparent:true,opacity:.85,depthWrite:false}),0,.05,0);
 halo.rotation.x=-PI/2;halo.castShadow=halo.receiveShadow=false;
 const paket=Array.from({length:3},(_,i)=>{const p=NoelPaket(i*2);root.add(p.root);p.root.visible=false;return {p,an:-9,durak:null}});
 let paketNo=0,bekle=.4;
 const cizgi=V();
 function kidZ(d){return d.ev.z+(d.kule?2.5:d.yer==='b'?3.1:2.81)}
 const kx=d=>d.x+(d.hx||0),oyNo=d=>d.no<25?d.no:15+(d.no-25)%10; // ara evlere de oyuncak: öbür sokakların oyuncakları
 function siradaki(){return sira.find(d=>!d.tamam&&!d.yolda&&!d.tut&&(st.x+ON<kx(d)+YAKIN||t-d.gor<2.8))}
 // Düğme bir kez çıktı mı en az 2,8 sn kalır; çocuk kayıp uzaklaşsa da kaybolmaz.
 const cikti=d=>d&&(d.gor<1e8||st.x+ON>kx(d)-ERKEN&&(d.gor=t,true));
 function firlat(baba,d,x){
  const o=paket[paketNo++%paket.length],kaynak=baba?b.sag:f.sag;
  kaynak.getWorldPosition(a);o.from=(o.from||V()).copy(a);o.an=t;o.durak=d;o.baba=baba;if(d){d.dur=true;d.at=t}
  o.to=(o.to||V()).set(d?kx(d):x,d?d.kule+1.1:.32,d?kidZ(d)+.3:z(x)-3.2);o.p.root.visible=true;
  if(d)d.yolda=true;
  audio.hit('gonder')
 }
 function at(){
  if(ek.some(m=>m.at?.()))return;
  if(t-atAn<bekle)return;
  // Düğme görünüyorsa atış hiç boşa gitmez; paket çocuğun ellerine kadar uçar.
  const x=st.x+ON,d=siradaki(),var_=cikti(d);
  atAn=t;bekle=var_?.4:.95;audio.hit('tap');
  firlat(false,var_?d:null,x)
 }
 function indi(o){
  o.p.root.visible=false;const d=o.durak;o.an=-9;
  if(!d){a.copy(o.to);a.y=.2;fx.burst(a,26,.8,0);audio.hit('puf');return}
  d.yolda=false;d.tamam=true;d.an=t;d.baba=o.baba;
  d.isabet=!o.baba;d.tam=!o.baba;
  a.copy(o.to);fx.burst(a,d.tam?44:22,d.tam?1.25:.8,d.tam?2:1);
  audio.hit(d.tam?'isabet':'yakala');if(d.tam)bolt=t;if(ARKADAS[d.no])arkSoz={ad:ARKADAS[d.no]+'_2',an:t};else if(d.tam){soz(['isabet1','isabet2','isabet3','isabet4'],9)}else if(d.baba)soz(['yetis1','yetis2'],9);
  degisti=true
 }
 /* ---- çocuklar ---- */
 // Feza'nın arkadaşları: kapı numarası → sözlerin adı (ses/baba.js; _1 yaklaşırken, _2 hediyesini alınca).
 // Görünüşleri src/oyun.js içindeki YUZ ile eşleşir: örgülü ve kirpikliler kız.
 const ARKADAS={0:'efe',2:'deniz',29:'zeynep',5:'yaz',7:'ozgur',34:'mercan',10:'gun',39:'ruya'};
 let degisti=false,anlat={},arkSoz=null;
 // Noel Baba ara sıra konuşur; sözler üst üste binmez, aynı söz art arda gelmez.
 let sozAn=-99;const sozNo={};
 function soz(liste,ara){
  if(audio.speaking||t-sozAn<ara||t-canAn<1.6)return; // çanlar şarkı söylerken susar
  const k=liste[0],n=sozNo[k]=((sozNo[k]??-1)+1)%liste.length;sozAn=t;audio.talk(liste[n])
 }
 function cocuklar(sx){
  for(const d of sira){
   if(d.yer==='b'&&!d.dur){const w=(time+d.no)*1.15;d.hx=2.1*sin(w);d.hv=cos(w)}
   const gor=d.x-sx<24&&d.x-sx>-17;
   if(!gor){if(d.kisi){d.kisi.root.visible=d.kisi.shade.visible=false;if(d.oy)d.oy.root.visible=d.oy.shade.visible=false}continue}
   const c=d.kisi||(d.kisi=cocuk(d.no,d.ev)),o=d.tamam?t-d.an:-1,x=kx(d),ky=d.kule,cz=kidZ(d);
   c.root.visible=c.shade.visible=true;c.root.scale.setScalar(BOY);c.root.position.set(x,ky+.012+(d.tamam?.62*abs(sin(PI*clamp((o-.75)/1.1)*2)):0),cz);c.shade.position.set(x,ky+.04,cz);
   const yon0=clamp((sx+2-x)*.09,-.8,.8),kay=d.yer==='b'?1-s(0,.25,d.dur?max(0,t-(d.durAn??(d.durAn=t))):0):0;c.root.rotation.y=mix(yon0,1.15*(d.hv||0),kay);c.root.rotation.z=-.13*(d.hv||0)*kay;
   if(kay&&fx.adet&&abs(d.hv)>.4)fx.dot(x-.3*d.hv,.06,cz+.1,-1.2*d.hv,.5+.5*Math.random(),.2,.4,.1,0xe9fbff,0,2);
   // Paket havadayken kollar uzanır, tutar, kapağı açar; oyuncak kutudan çıkar.
   const uzan=d.yolda?s(.05,.35,t-d.at):d.tamam?1:0,sev=d.tamam?s(.6,1,o):0,ac=d.tamam?s(.25,.6,o):0;
   c.tick(time,{elSalla:d.tamam?.9*s(2.9,3.5,o):(.55+.4*sin(time*2+d.x))*(1-uzan),kos:0,yol:1,al:uzan*(1-s(.7,.95,o)),sevin:sev*(1-.6*s(3.1,3.9,o)),bakX:clamp((sx-x)*.12,-.8,.8),bakY:.3,tepki:d.no%6,sure:d.tamam?o-.7:-1,oyna:-1});
   d.ev.ac=1-.7*s(6,16,sx-d.x);d.ev.neseli=sev;
   const h=d.hediye;
   if(d.tamam&&o<1.1){
    if(!h){const p=NoelPaket(d.no);root.add(p.root);d.hediye=p}
    const p=d.hediye;p.root.visible=true;c.sol.getWorldPosition(q);c.sag.getWorldPosition(a);a.add(q).multiplyScalar(.5);
    p.root.position.set(a.x,a.y+.04,a.z+.06);p.root.scale.setScalar(.8*(1-s(.85,1.1,o)));p.root.rotation.set(0,.2,0);p.tick(time,ac,true);
    if(!d.patla&&o>.42){d.patla=true;fx.burst(a,30,1,2);audio.hit('open')}
   }else if(h)h.root.visible=false;
   if(d.tamam&&o>.45){
    const e=d.oy||(d.oy=oyuncak(oyNo(d))),r=s(.45,.9,o);
    e.root.visible=e.shade.visible=true;e.root.position.set(x+(ky?.62:1.45)*r,ky+.03+1.25*(1-r)+.6*sin(PI*r),cz+(ky?.3:.4));e.root.scale.setScalar(max(.01,(ky?.95:1.35)*r));e.root.rotation.y=.2*sin(time*2);
    e.shade.position.set(x+(ky?.62:1.45),ky+.045,cz+(ky?.3:.4));e.shade.material.opacity=.7*r;e.tick(o-.45,{sevinc:r,oyna:o-.8})
   }
  }
 }
 function yolda(sx,sy,hiz){
  for(const e of esya){
   const dx=e.x-sx,gor=dx<26&&dx>-14&&(e.al<0||t-e.al<.6||e.tur==='kule'||e.tur==='jole'||e.tur==='delik');
   if(!gor){if(e.g)e.g.visible=false;continue}
   if(!e.g)kur(e);
   const g=e.g,zz=z(e.x);g.visible=true;
   if(topla_.has(e.tur)){
    if(e.al<0){
     g.position.set(e.x,e.y+.08*sin(time*3+e.x),zz+.5);g.rotation.y=.5*sin(time*2.4+e.x);g.scale.setScalar(1);
     if(dx<5.7&&dx>1.2&&abs(e.y-sy-1.35)<(e.nota?1.25:.9)){
      e.al=t;topla++;degisti=true;seri=t-seriAn<1?seri+1:0;seriAn=t;if(e.nota){audio.hit('nota',e.nota);canAn=t}else audio.hit('yildiz',min(seri,11));
      fx.burst(a.set(e.x,e.y,zz+.5),7,.5,1)
     }
    }else{
     const h=(t-e.al)/.42;if(h>=1){g.visible=false;continue}
     k.feza.getWorldPosition(q);g.position.lerpVectors(a.set(e.x,e.y,zz+.5),q,h*h);g.position.y+=1.1*sin(PI*h);g.scale.setScalar(1-.65*h);g.rotation.y=h*7
    }
   }else if(e.tur==='adam'){
    g.position.set(e.x,0,zz);g.rotation.y=-.25;
    if(e.al<0){g.scale.setScalar(1+.025*sin(time*4));if(sy<1.02&&dx<5.7&&dx>.2)carp(e,1)}
    else{g.visible=false}
   }else if(e.tur==='bulut'){
    const u=e.al<0?1:max(0,1-(t-e.al)/.25);
    g.position.set(e.x,e.y+.12*sin(time*1.7+e.x),zz+.2);g.scale.setScalar(max(.01,u*1.12));g.rotation.z=.05*sin(time*1.3);
    if(e.al<0&&sy>1.95&&dx<5.4&&dx>0)carp(e,e.y)
   }else if(e.tur==='kule'){
    g.position.set(e.x,0,sira.find(d=>d.x===e.x).ev.z+2.5)
   }else if(e.tur==='jole'||e.tur==='delik'){
    const h=e.al<0?9:t-e.al,su=e.tur==='delik';g.position.set(e.x,0,zz);
    if(!su){const w=h<1.4?.42*Math.exp(-3*h)*cos(17*h):.05*sin(time*4+e.x);g.scale.set(1+w*.6,1-w,1+w*.6)}
    else if(fx.adet&&dx<17&&dx>-9){const g2=h<1.1?2.6:1;for(let j=0;j<fx.adet*(h<1.1?5:2);j++)fx.dot(e.x+(Math.random()-.5)*.5,.15,zz+(Math.random()-.5)*.4,(Math.random()-.5)*1.1,(3.2+2.4*Math.random())*g2**.5,(Math.random()-.5)*.7,.8+.4*Math.random(),.13+.13*Math.random(),j%3?0xaeefff:0xffffff,0,4.6)}
    if(e.al<0&&dx<2.2&&dx>-.8&&sy<1.6){e.al=t;zip=t;vy=8.6;audio.hit('zip',su?1:0);soz(['zipla'],20);for(let i=0;i<3;i++)fx.burst(a.set(e.x+(i-1)*.5,.5+.3*i,zz),24,1.2,su?0:2)}
   }else{
    g.position.set(e.x,e.y,zz);g.rotation.z=time*.35;const u=e.al<0?1:1+.9*(t-e.al);g.scale.setScalar(u);
    if(e.al>=0&&t-e.al>.5){g.visible=false;continue}
    if(e.al<0&&dx<4&&dx>-1&&sy>1.05&&sy<3.7){e.al=t;hizli=1.7;audio.hit('lift');soz(['hizli1'],8);fx.burst(a.set(e.x,e.y,zz),50,1.4,2)}
   }
  }
 }
 function carp(e,y){
  e.al=t;audio.hit('puf',1);if(!st.korumali){sersem=1;soz(['kar1'],14)}
  for(let i=0;i<3;i++)fx.burst(a.set(e.x+(i-1)*.4,y+.3*i,z(e.x)+.4),26,1.15,0)
 }
 /* ---- akış ---- */
 function enter(d,x,speed,y=0){
  if(acik)exit();sec(d);kuyruk=isler(d);zip=canAn=fisek=-9;ilgi=0;anons=d?['','sokak2','sokak3'][d]:null;anlat={};arkSoz=null;
  root.visible=acik=true;kilit=null;basili=false;Object.assign(st,{x,y,speed,done:false,fren:1,yuksel:null});
  hedef=vy=t=hizli=sersem=seri=topla=isN=isAn=0;parmak=false;bolt=atAn=seriAn=-9;konustu=d>0;degisti=true;sozAn=ucAn=-99;
  for(const e of esya){e.al=-1;if(e.g)e.g.visible=false}
  for(const d of duraklar[no]){d.tamam=d.yolda=d.isabet=d.tam=d.baba=d.patla=d.dur=d.tut=d.tanit=false;d.durAn=undefined;d.gor=1e9;d.kosX=d.hx=d.hv=0;d.ev=d.no<25?kasaba.gifts[d.no]:kasaba.ara[d.no-25]}
  for(const o of paket){o.an=-9;o.p.root.visible=false}
  for(const m of ek)m.enter?.(d);
 }
 function exit(){
  if(acik)for(const m of ek)m.exit?.();kilit=null;
  for(const e of esya)if(e.g)e.g.visible=false;
  root.visible=acik=false;parmak=false;
  for(const d of sira){if(d.kisi){d.kisi.root.scale.setScalar(1);d.kisi.root.rotation.z=0;d.kisi.root.visible=d.kisi.shade.visible=false}if(d.oy)d.oy.root.visible=d.oy.shade.visible=false;if(d.ev)d.ev.ac=d.ev.neseli=0;if(d.hediye)d.hediye.root.visible=false}
 }
 function tick(tm,dt){
  time=tm;t+=dt;hizli=max(0,hizli-dt);sersem=max(0,sersem-dt*1.3);
  const bas=sira[0].x-25.5,u=clamp((st.x-bas)/(son-bas)),dd=siradaki(),yv=dd&&st.x+ON>kx(dd)-ERKEN-1.6;
  // Paket uçarken ve çocuk açarken kızak hızını korur, yalnız kamera yumuşakça çocuğa yaklaşır.
  const acan=sira.some(d=>d.yolda||d.tamam&&t-d.an<1.5);ilgi+=((yv||acan?1:0)-ilgi)*vel(1.5,dt);
  st.fren=1;st.yuksel=null;st.korumali=false;for(const m of ek)m.tick?.(time,dt);
  if(st.fren===1&&!yv&&!acan&&st.yuksel==null&&api.bosMu(24))st.fren=1.25; // boş yolda biraz canlan
  // Hediye düğmesi görünürken kızak biraz yavaşlar; bakıp basmaya zaman kalır.
  const istenen=(mix(5.2,5.7,u)+.12*no+3*s(0,.4,hizli))*(1-.42*sersem)*(yv||acan?.86:1)*(1-.3*s(son-6,son,st.x))*st.fren;
  st.speed+=(istenen-st.speed)*vel(st.fren<.9?4:1.5,dt);st.x+=st.speed*dt;
  // Parmak yayı çeker; bırakınca kızak yumuşakça kara iner.
  const zp=t-zip<1.15,yk=st.yuksel!=null&&!(st.korumali&&parmak),h=yk?st.yuksel:zp?max(parmak?hedef:0,2.95):parmak?hedef:0,ivme=yk||zp?13:parmak?34:9;
  vy+=((h-st.y)*ivme-vy*(yk?6:zp?4.6:parmak?9.5:6.4))*dt;st.y=clamp(st.y+vy*dt,0,TAVAN);
  if(st.y<=0&&vy<0){if(vy<-1.2){audio.hit('land');fx.burst(a.set(st.x,.1,z(st.x)+.4),16,.6,0)}vy=0}
  if(st.y>1.1&&!ogrendi)ogrendi=t;
  if(anons&&t>.5&&!audio.speaking){audio.talk(anons);sozAn=t;anons=null}
  if(!no&&!ogrendi&&!kilit&&t>1&&t-ucAn>14&&!audio.speaking&&!sira.some(q=>ARKADAS[q.no]&&!q.tanit&&q.x-st.x<42&&q.x-st.x>12)){ucAn=t;sozAn=t;audio.talk('uc')}
  st.flight=clamp(st.y*.6);
  st.tilt+=(clamp(vy*.055,-.2,.2)-st.tilt)*vel(9,dt);
  st.boost=max(1-s(.5,1.6,t-bolt),s(0,.3,hizli)*.8);
  k.root.position.set(st.x,st.y,z(st.x));k.root.rotation.set(.12*sersem*sin(t*21),yon(st.x),st.tilt+.05*sersem*sin(t*17),'YXZ');
  yolcular();yolda(st.x,st.y,st.speed);
  if(!anlat.can&&esya.some(e=>e.nota&&!e.sira&&e.x-st.x<17&&e.x-st.x>9)&&!audio.speaking){anlat.can=true;sozAn=t;audio.talk('can')}
  if(st.y>.15||hizli)for(let j=0;j<fx.adet*(hizli?3:1);j++)fx.dot(st.x-1.4-Math.random()*.6,st.y+.3+.3*Math.random(),z(st.x)+(Math.random()-.5)*1.2,-.6,.5*Math.random(),.1,.8+.4*Math.random(),.1+.12*Math.random(),hizli?[0xff4567,0xffc745,0xfff6e0,0x4fd98a][~~(Math.random()*4)]:0xffe489,1,.9);
  const d=siradaki(),nx=st.x+ON;
  // Çocuk geride kalmadan son şans Noel Baba'nın.
  for(const c of sira)if(!c.tamam&&!c.yolda&&!c.tut&&c.gor<1e8&&t-c.gor>=2.75&&nx>kx(c)+YAKIN-.15)firlat(true,c,kx(c));
  const yakin=cikti(d);nisan.visible=!!yakin;
  if(yakin){
   // Halka yalnız atış anında görünür ve hep yeşildir: "şimdi bas".
   nisan.position.set(kx(d),d.kule?d.kule+.06:0,kidZ(d)+.3);nisan.scale.setScalar((d.kule?.72:1)*(1.3+.1*sin(time*12)));st.hedefte=true;
   if(!konustu&&!audio.speaking){konustu=true;sozAn=t;audio.talk('dokun')}
   const an=ARKADAS[d.no]?'':d.kule?'balkon':d.yer==='b'?'kayan':'';if(an&&!anlat[an]&&!audio.speaking){anlat[an]=true;sozAn=t;audio.talk(an)}
  }else st.hedefte=false;
  st.yakin=!!yakin;
  // Arkadaşlar adlarıyla: söz sırasını bekler, geciken söz hiç söylenmez.
  if(arkSoz&&t-arkSoz.an>3)arkSoz=null;
  if(!audio.speaking&&t-canAn>=1.6){
   const c=arkSoz?null:sira.find(q=>ARKADAS[q.no]&&!q.tanit&&!q.tamam&&!q.yolda&&q.x-st.x<27&&q.x-st.x>12);
   if(arkSoz){sozAn=t;audio.talk(arkSoz.ad);arkSoz=null}
   else if(c){c.tanit=true;sozAn=t;audio.talk(ARKADAS[c.no]+'_1')}
  }
  for(const o of paket){
   if(o.an<0)continue;const h=(t-o.an)/UCUS;
   if(ek.some(m=>m.paket?.(o,h,o.p.root)))continue;
   if(h>=1){indi(o);continue}
   const r=o.p.root,q2=o.durak?.kisi;if(q2){q2.sol.getWorldPosition(q);q2.sag.getWorldPosition(a);o.to.copy(a.add(q).multiplyScalar(.5));o.to.y+=.04;o.to.z+=.06}
   r.position.lerpVectors(o.from,o.to,h);r.position.y+=(1.5+.25*st.y)*sin(PI*h);{const d2=(1-h)*(1-h);r.rotation.set(d2*5,.2+d2*4,d2*2)}r.scale.setScalar(.6+.2*h+.3*sin(PI*h));o.p.tick(time,0);
   if(fx.adet)fx.dot(r.position.x,r.position.y,r.position.z,.2,.3,.1,.45,.14,0xffe27a,1,1)
  }
  cocuklar(st.x);
  // Ağır modelleri kareye yaymak için sırayla hazırla.
  if(t-isAn>.5&&isN<kuyruk.length){isAn=t;kuyruk[isN++]()}
  // Yılbaşı göğü: arada kayan yıldız, sokağın sonuna doğru havai fişek.
  if(fx.adet&&t%7.3<.85){const h=(t%7.3)/.85,m=~~(t/7.3)%3,gx=st.x+16-15*h+3*m,gy=11.5+m-3.4*h;for(let j=0;j<4*fx.adet;j++)fx.dot(gx+.25*j,gy+.057*j,z(st.x)-11,2.2,.5,0,.75+.3*Math.random(),.2-.02*j,j?0xfff3b0:0xffffff,1,.6)}
  if(st.x>son-15&&t-fisek>.75){fisek=t;fisekN++;const gx=st.x+3+9*Math.random(),gy=6.6+2.2*Math.random(),c=[0xffda4d,0xff6d8a,0x67e3fa,0x59ff99,0xddaaff][fisekN%5];audio.hit('fire');
   for(let j=0;j<64;j++){const w=TU*j/64,g=j%2?3.1:2;fx.dot(gx,gy,z(st.x)-9,cos(w)*g,sin(w)*g+.5,0,1.1+.5*Math.random(),.2+.08*Math.random(),j%6?c:0xffffff,1,.9)}}
  st.done=st.x>=son&&sira.every(d=>d.tamam);
  return st
 }
 function yolcular(){
  const ff=.885+.16*sin(time*.63),bb=1.08+.093*sin(.71*time),g=t-atAn;
  f.root.position.set(0,-f.oturak,0);b.root.position.set(0,-b.oturak,0);f.root.rotation.y=ff;b.root.rotation.y=bb;
  f.tick(time,{otur:1,dizYon:PI/2-ff,elSalla:.2*(st.flight),at:g<.8?g/.8:-1,ruzgar:min(1,st.speed*.15),bakX:.75,bakY:clamp(vy*.12,-.4,.5),sevin:st.boost,sasir:sersem*.8});
  b.tick(time,{otur:1,dizYon:PI/2-bb,ruzgar:min(1,st.speed*.15),bakX:-.4,sevin:st.boost*.6,goster:st.yakin?.8:0});
  b.sag.getWorldPosition(el);k.root.worldToLocal(el);k.tick(time,{hiz:st.speed,uc:st.flight,neseli:st.boost,don:0,el});
  if(st.y<.1)for(const o of k.izler){o.getWorldPosition(a);for(let j=0;j<fx.adet;j++)fx.dot(a.x,a.y+.05,a.z,-Math.random()*1.3,.5+Math.random()*.8,Math.random()*.7-.35,.3+Math.random()*.3,.07+Math.random()*.1,0xe9f9ff,0,2.9)}
 }
 /* Son eve gelindiğinde ve oradan ayrılırken geride kalan çocuklar el sallar. */
 function artik(tm,dt,sx){if(!acik)return;time=tm;t+=dt;nisan.visible=false;cocuklar(sx);yolda(sx,99,0);if(sx>son+24)exit()}
 const ray=new T.Raycaster(),nd=new T.Vector2();
 function dokun(tur,ex,ey,cam){
  if(tur==='birak'){parmak=basili=false;return}
  const ilkBasis=!basili;basili=true;
  nd.set(ex/innerWidth*2-1,1-ey/innerHeight*2);ray.setFromCamera(nd,cam);
  if(ilkBasis&&ek.some(m=>m.dokun?.(ex,ey,cam,ray)))return;
  const o=ray.ray.origin,d=ray.ray.direction,u=(z(st.x)-o.z)/d.z;
  hedef=clamp(o.y+d.y*u-1.1,0,TAVAN);parmak=true
 }
 function camera(at,eye){
  const uz=s(0,2.4,t)*(1-s(son-6,son,st.x)),dar=max(0,1.26-innerWidth/innerHeight);
  const y=st.y*.34;
  at.set(st.x+1.95,y+1.75,z(st.x)-.72);eye.set(st.x+5.47,y+3.5,z(st.x)+10.9);
  at.lerp(a.set(st.x+5.9,y+2.6,z(st.x+3)-1.2),uz);eye.lerp(q.set(st.x+6.8,y+5.1,z(st.x+3)+18.4),uz);
  // Çocuğa yaklaşırken Feza hep karede kalır; dar (dikey) ekranda hiç kayma ve yaklaşma yok.
  const g=ilgi*uz*s(1.15,1.42,innerWidth/innerHeight);at.x+=.5*g;at.y-=.25*g;eye.x+=.5*g;eye.y-=.45*g;eye.z-=.9*g;
  for(const m of ek)m.camera?.(at,eye)
 }
 /* ---- eklentiler (src/super, baca, kardan, kurabiyeev, balina). Sözleşme: src/EKLER.md ---- */
 const api={T,V,Kar,scene,root,k,f,b,fx,audio,kasaba,st,z,yon,soz,at,kx,kidZ,oyNo,oyuncak,
  get t(){return t},get time(){return time},get no(){return no},get duraklar(){return tum},get sira(){return sira},get oran(){return topla/toplam},get son(){return son},
  // Aynı anda tek büyük olay.
  kilitle(ad){if(kilit&&kilit!==ad)return false;kilit=ad;return true},birak(ad){if(kilit===ad)kilit=null},get kilit(){return kilit},
  // Yakında (uzaklik birim içinde) dilek, baca ya da büyük an yoksa true.
  bosMu(uzaklik=30){const nx=st.x+ON;return !kilit&&!tum.some(d=>d.rol&&d.rol!=='bos'&&!d.tamam&&d.x-nx>-6&&d.x-nx<uzaklik)},
  firlat(d,baba=false){firlat(baba,d,kx(d))},indir:indi,ON};
 const ek=(window.NoelEk||[]).map(fn=>fn(api));
 return {enter,exit,tick,at,artik,dokun,camera,api,ek,tus(y){hedef=clamp(y,0,TAVAN);parmak=y>0},
  get acik(){return acik},get son(){return son},get st(){return st},get ogrendi(){return ogrendi||no>0},get topla(){return topla},get toplam(){return toplam},get sira(){return sira},get esya(){return esya},get no(){return no},
  get kalpler(){return sira.map(d=>d.isabet)},
  get degisti(){const o=degisti;degisti=false;return o},
  get puan(){const p=.5*topla/toplam+.5*sira.reduce((n,d)=>n+(d.tam?1:d.isabet?.7:0),0)/sira.length;return p>=.8?3:p>=.5?2:1}}
};
