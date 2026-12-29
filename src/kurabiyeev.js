/* Kurabiye Pazarı'nın büyük anı: dev kurabiye ev. Kızak durur; her dokunuş evi süsler
   (şekerli çatı, ışıklar, kapı), kurabiye ailesi çıkıp dans eder ve el sallar.
   Dokunulmazsa kendiliğinden süslenir. O duraktaki asıl ev bu sokakta gizlenir. */
'use strict';
(window.NoelEk=window.NoelEk||[]).push(api=>{
 const {T,V,Kar,root,fx,audio,st,z}=api,{PI,TU,s,mix,clamp,group,mesh,ball,box,star,stick,cylinder,ribbon,bake,light,patch,vel}=Kar,{sin,cos,abs,min,max,exp,pow,sqrt}=Math;
 const AD='kurabiyeev',KEK=0xd98242,KOYU=0x8a4527,KREMA=0xfff8ee,SEKER=[0xff3f6c,0x35c9f0,0xffdf4a,0x5fd45b,0xb573f2,0xff8b2e];
 const ON=1.95,SY=6.7,SZ=-.7,EGIM=-.735;              // ön duvar, çatı sırtı, çatı eğimi
 const OTO=[2.3,1.5,1.5],DANS=2.6,ARA=1;               // dokunulmazsa beklenen süreler, dans, iki süs arası en az
 const MELODI=[[659.3,1],[659.3,1],[659.3,2],[659.3,1],[659.3,1],[659.3,2],[659.3,1],[784,1],[523.3,1.5],[587.3,.5],[659.3,2]],VURUS=.21;
 const a=V(),hedefAt=V(),hedefEye=V();
 let H=null,D=null,durum='',asama=0,an=[0,0,0,0],c=0,son=0,istek=0,dur=0,w=0,yakin=0,nota=0,notaAn=0,hopla=-9,basis=0,gorulen=0,is=0,isAn=0,ust=0;
 let ic,serbet,sekerler=[],ampul=[],yildiz,hale=[],camlar=[],kafalar=[],kapi,oda,isik,aile=[],parmak;
 addEventListener('pointerdown',()=>basis++,true);
 /* ---- kalıplar ---- */
 // Yüz yüz boyama: şeker çizgileri keskin çıksın.
 function boya(geo,fn){
  const g=geo.index?geo.toNonIndexed():geo,p=g.attributes.position,col=[],k=new T.Color();
  for(let i=0;i<p.count;i+=3){k.set(fn((p.getX(i)+p.getX(i+1)+p.getX(i+2))/3,(p.getY(i)+p.getY(i+1)+p.getY(i+2))/3,i/3));for(let j=0;j<3;j++)col.push(k.r,k.g,k.b)}
  g.setAttribute('color',new T.Float32BufferAttribute(col,3));if(g!==geo)geo.dispose();g.userData.temp=true;return g
 }
 function nane(renk,r=.58){
  const g=group(),geo=new T.SphereGeometry(1,48,9);geo.rotateX(PI/2);
  mesh(g,boya(geo,(x,y)=>{const q=Math.hypot(x,y),u=Math.atan2(y,x)+q*1.5;return q<.16||((u/TU*6)%1+1)%1<.5?KREMA:renk}),0xffffff,0,0,.1,r,r,r*.42,'foil');
  return bake(g)
 }
 function jole(renk,r=.42){const g=group();ball(g,renk,0,0,.1,r,r,r*.95,'foil',Kar.gEgg);ball(g,0xffffff,-r*.34,r*.36,r*.78,r*.17,r*.12,r*.1,'foil');return bake(g)}
 function lolipop(r1,r2){
  const g=group(),geo=new T.SphereGeometry(1,64,12);geo.rotateX(PI/2);
  cylinder(g,KREMA,0,.55,0,.075,.075,1.5,10,'foil');
  mesh(g,boya(geo,(x,y)=>{const q=Math.hypot(x,y),u=Math.atan2(y,x)/TU+q*.55;return [r1,KREMA,r2,KREMA][~~(((u*2)%1+1)%1*3.999)]}),0xffffff,0,1.75,0,.74,.74,.26,'foil');
  for(const j of [-1,1])ball(g,r1,.2*j,.98,.12,.2,.13,.09,'foil').rotation.z=.4*j;ball(g,r2,0,.98,.17,.09,.09,.08,'foil');
  return bake(g)
 }
 function baston(yon){
  const g=group(),yol=new T.CatmullRomCurve3([[0,0],[0,1],[0,2],[0,2.75],[.1,3.2],[.42,3.45],[.78,3.32],[.92,2.95]].map(([x,y])=>V(x*yon,y,0))),n=56,k=10;
  mesh(g,boya(new T.TubeGeometry(yol,n,.21,k,false),(x,y,i)=>((~~(i/(2*k))/7+~~(i%(2*k)/2)/k)%1)<.5?0xf02c4e:KREMA),0xffffff,0,0,0,1,1,1,'foil');
  ball(g,KREMA,.92*yon,2.95,0,.21,.21,.21,'foil');ball(g,KREMA,0,.02,0,.42,.2,.4,'foil');return bake(g)
 }
 // Çatıdan akan kalın krema. Yerel -y çatı boyunca aşağı, +z çatıdan dışarı.
 function kremaGeo(){
  const nx=96,nv=16,p=[],id=[];
  for(let i=0;i<=nx;i++)for(let j=0;j<=nv;j++){
   const x=-4.22+8.44*i/nx,v=j/nv,L=3.75+.95*pow(.5+.5*cos(x*TU/1.4),1.4)+.16*sin(x*2.3),e=sqrt(max(0,1-pow(abs(x)/4.22,12)));
   p.push(x,.12-v*L,.08+.36*sqrt(max(0,1-pow(v,7)))*e)
  }
  for(let i=0;i<nx;i++)for(let j=0;j<nv;j++){const q=i*(nv+1)+j,r=q+nv+1;id.push(q,q+1,r,r,q+1,r+1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(id);g.computeVertexNormals();g.userData.temp=true;return g
 }
 function kemer(w,h,d,b=.05){
  const q=new T.Shape(),r=w/2;q.moveTo(-r,0);q.lineTo(r,0);q.lineTo(r,h-r);q.absarc(0,h-r,r,0,PI,false);q.closePath();
  const g=new T.ExtrudeGeometry(q,{depth:d,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:2,curveSegments:14});g.userData.temp=true;return g
 }
 const kemerYol=(x,y,w,h,zz)=>{const r=w/2,o=[[x-r,y,zz],[x-r,y+(h-r)*.5,zz]];for(let i=0;i<=8;i++){const u=PI-PI*i/8;o.push([x+r*cos(u),y+h-r+r*sin(u),zz])}o.push([x+r,y+(h-r)*.5,zz],[x+r,y,zz]);return o};
 /* ---- kurabiye ailesi ---- */
 // tur: 0 baba, 1 anne, 2 oğlan, 3 kız
 function kisi(tur){
  const o=group(),g=group(o),R=[0xe8364f,0xff6fa5,0xe8364f,0x9b62ea][tur];
  ball(g,KEK,0,.74,0,.37,.42,.25,'',Kar.gEgg);ball(g,KEK,0,1.33,0,.43,.4,.31,'',Kar.gEgg);
  for(const j of [-1,1]){
   ball(g,0x40202a,.15*j,1.38,.285,.058,.082,.04);ball(g,0xffffff,.15*j+.018,1.41,.32,.02,.025,.014,'light');
   ball(g,0xff8f8f,.27*j,1.24,.235,.082,.055,.04)
  }
  ribbon(g,0x6e2532,[[-.12,1.225,.285],[-.05,1.175,.3],[.05,1.175,.3],[.12,1.225,.285]],.024,'',10,6);
  for(let i=0;i<(tur===1?1:2);i++)ball(g,SEKER[(tur+i*2)%6],0,.86-.2*i,.245,.062,.062,.05);
  if(tur===0){ // papyon, silindir şapka, krema bıyık
   for(const j of [-1,1]){ball(g,R,.13*j,1.0,.22,.13,.09,.07).rotation.z=.3*j;ball(g,KREMA,.075*j,1.265,.31,.085,.04,.035).rotation.z=-.35*j}
   ball(g,0xffcb35,0,1.0,.27,.055);cylinder(g,0x3a2438,0,1.68,0,.4,.4,.06,18);cylinder(g,0x3a2438,0,1.87,0,.27,.25,.38,18);cylinder(g,R,0,1.75,0,.265,.265,.1,18)
  }else if(tur===1){ // krema etek ve kurdele
   cylinder(g,R,0,.55,0,.28,.47,.34,18);for(let i=0;i<14;i++)ball(g,KREMA,.46*sin(TU*i/14),.39,.46*cos(TU*i/14),.095,.07,.095,'',Kar.gNub);
   for(const j of [-1,1])ball(g,R,.17*j,1.75,.1,.18,.13,.08).rotation.z=.35*j;ball(g,0xffd84b,0,1.74,.16,.075);
   for(let i=0;i<7;i++)ball(g,KREMA,-.3+.1*i,1.58+.09*cos((i-3)*.45),.2,.065,.055,.06)
  }else if(tur===2){ // Noel şapkası
   cylinder(g,R,0,1.83,0,.02,.33,.46,16);ball(g,KREMA,0,2.07,0,.1);for(let i=0;i<12;i++)ball(g,KREMA,.33*sin(TU*i/12),1.62,.3*cos(TU*i/12),.1,.075,.1,'',Kar.gNub)
  }else{ // iki topuz ve atkı
   for(const j of [-1,1]){ball(g,KEK,.33*j,1.68,0,.16);ball(g,R,.29*j,1.6,.08,.12,.07,.12)}
   for(let i=0;i<14;i++)ball(g,R,.29*sin(TU*i/14),1.0,.2*cos(TU*i/14),.1,.08,.09,'',Kar.gNub)
  }
  bake(g);
  const uzuv=(x,y,l,r)=>{const e=group(o,x,y,0);ball(e,KEK,0,-l*.45,0,r,l*.62,r*.95,'',Kar.gEgg);for(let i=0;i<9;i++)ball(e,KREMA,r*.93*sin(TU*i/9),-l*.72,r*.9*cos(TU*i/9),.042,.034,.042,'',Kar.gNub);bake(e);return e};
  const k={o,g,kol:[uzuv(-.31,.98,.46,.135),uzuv(.31,.98,.46,.135)],bacak:[uzuv(-.17,.42,.42,.155),uzuv(.17,.42,.42,.155)],golge:patch(H,0x2a245b,0,.03,0,1.1,.7,.6),
   boy:[1.2,1.14,.9,.88][tur],x:[.74,-.74,1.9,-1.95][tur],z:[3.25,3.25,3.5,3.5][tur],gec:[.28,.5,.72,.94][tur],faz:tur*PI/2};
  H.add(o);o.visible=k.golge.visible=false;return k
 }
 /* ---- kurulum: kareye yayılan küçük işler ---- */
 const isler=[()=>{
  H=group(root);H.visible=false;ic=group(H);const g=group(ic);
  patch(H,0x343373,0,.018,.3,11,6,.5);
  box(g,KEK,0,1.8,-.35,7.2,3.6,4.6,.24);
  const uc=new T.Shape();uc.moveTo(2.45,3.12);uc.lineTo(SZ,SY-.1);uc.lineTo(-3.8,3.12);uc.closePath();
  const cati=new T.ExtrudeGeometry(uc,{depth:7.9,bevelEnabled:true,bevelSize:.16,bevelThickness:.16,bevelSegments:3});cati.rotateY(-PI/2);cati.translate(3.95,0,0);cati.userData.temp=true;mesh(g,cati,KOYU);
  const e=group(g,0,SY,SZ);e.rotation.x=EGIM;
  for(let r=0;r<4;r++)for(let i=0;i<8+r%2;i++)ball(e,r%2?0xa35a31:0x96502c,-3.5+i-.5*(r%2),-.75-1.1*r,.1,.56,.62,.13);
  // Süssüz hâlinde de kurabiye ev olduğu belli olsun: ince krema çizgiler.
  for(const j of [-1,1]){ribbon(g,KREMA,[[3.45*j,.3,ON],[3.45*j,1.6,ON],[3.45*j,2.95,ON]],.085,'',8,7);ribbon(g,KREMA,kemerYol(2.12*j,1.15,1.62,1.7,ON+.03),.085,'',34,7);box(g,KREMA,2.12*j,1.1,ON+.12,1.95,.2,.36,.09)}
  ribbon(g,KREMA,kemerYol(0,.05,2.02,2.78,ON+.04),.12,'',40,8);
  for(let i=0;i<13;i++)ball(g,i%2?0xeaf4ff:0xf8fcff,-3.9+.65*i,.04,ON+.12,.5,.23,.42);
  for(const j of [-1,1])mesh(g,kemer(1.5,1.6,.02,0),0x5b3550,2.12*j,1.18,ON+.01);
  bake(g);
  // Kapının ardındaki sıcak oda, kapı ve basamak
  oda=group(ic);mesh(oda,kemer(1.86,2.7,.01,0),0xffb648,0,.06,ON+.005,1,1,1,'light');mesh(oda,kemer(1.2,2,.01,0),0xffe59a,0,.06,ON+.02,1,1,1,'light');bake(oda);oda.visible=false;
  const kalp=Kar.cached('kalp',()=>{const h=new T.Shape();h.moveTo(0,-.9);h.bezierCurveTo(-1.5,.1,-.9,1.1,0,.45);h.bezierCurveTo(.9,1.1,1.5,.1,0,-.9);return new T.ExtrudeGeometry(h,{depth:.3,bevelEnabled:true,bevelSize:.1,bevelThickness:.1,bevelSegments:2})});
  kapi=[-1,1].map(j=>{
   const k=group(ic,.93*j,.06,ON+.05),q=group(k,-.93*j,0,0),u=new T.Shape();u.moveTo(.03*j,0);u.lineTo(.88*j,0);u.lineTo(.88*j,1.72);u.absarc(0,1.72,.88,j>0?0:PI,PI/2,j<0);u.lineTo(.03*j,0);
   const g=new T.ExtrudeGeometry(u,{depth:.13,bevelEnabled:true,bevelSize:.03,bevelThickness:.05,bevelSegments:2,curveSegments:14});g.userData.temp=true;mesh(q,g,0x7a3b26);
   for(const y of [.5,1.2])box(q,0x9a5230,.45*j,y,.19,.6,.56,.09,.04);
   mesh(q,kalp,0xf0385c,.42*j,1.9,.17,.2,.2,.2);ball(q,0xffcb35,.17*j,.86,.25,.085,.085,.085);
   bake(k);return k})
 },()=>{
  // 1. süs: krema, şekerler, lolipoplar, bastonlar
  serbet=group(ic,0,SY,SZ);serbet.rotation.x=EGIM;const k=group(serbet);mesh(k,kremaGeo(),KREMA);bake(k);
  const yer=group(ic,0,SY,SZ);yer.rotation.x=EGIM;
  const na=[nane(0xf02c4e),nane(0x22b573),nane(0x2ba6ee)],jo=SEKER.map(r=>jole(r)),koy=(m,p,x,y,zz,eksen,b=1)=>{const o=m.clone();o.visible=false;p.add(o);o.position.set(x,y,zz);sekerler.push({o,x,y,z:zz,eksen,b,gec:.3+.05*sekerler.length,indi:false})};
  for(let i=0;i<5;i++)koy(i%2?jo[i]:na[(i/2)%3],yer,-3.1+1.55*i,-1.05,.42,'z',i%2?1.15:1);
  for(let i=0;i<6;i++)koy(i%2?na[(i>>1)%3]:jo[(i+2)%6],yer,-3.4+1.36*i,-2.45,.44,'z',i%2?.95:1.15);
  const lo=[lolipop(0xff4f8b,0xffc928),lolipop(0x2ba6ee,0x5fd45b)];
  koy(lo[0],ic,-2.75,SY-.2,SZ,'b',.84);koy(lo[1],ic,2.75,SY-.2,SZ,'b',.84);   // 'b': çatıdan büyüyerek çıkar, yıldız çubuğuna değmez
  const b=[baston(1),baston(-1)];koy(b[0],ic,-4.02,0,ON+.42,'y');koy(b[1],ic,4.02,0,ON+.42,'y')
 },()=>{
  // 2. süs: ampuller soldan sağa yanar, pencereler ısınır, tepede yıldız parlar
  const R=[0xff4d6d,0xffd23f,0x4de8ff,0x74f07a,0xff8df0],N=33,parca=11;
  for(let q=0;q<parca;q++){const g=group(ic);g.position.set(-4+8*(q+.5)/parca,3.02,2.72);
   for(let i=0;i<3;i++){const n=q*3+i,x=-4+8*(n+.5)/N,y=2.96-.27*abs(sin(x*PI/2));ball(g,0x2d6a4a,x-g.position.x,y-3.02+.13,0,.07,.07,.07);ball(g,R[n%5],x-g.position.x,y-3.02,0,.125,.165,.125,'light')}
   bake(g,{cast:false,receive:false});ampul.push(g)}
  for(let q=0;q<4;q++){const g=group(ic);const pts=kemerYol(0,.05,2.36,2.98,ON+.16);for(let i=q;i<pts.length;i+=4){const [x,y,zz]=pts[i];ball(g,R[(i+2)%5],x,max(.35,y),zz,.115,.115,.1,'light')}bake(g,{cast:false,receive:false});ampul.push(g)}
  for(const j of [-1,1]){
   const g=group(ic,2.12*j,1.18,ON+.03);mesh(g,kemer(1.48,1.58,.01,0),0xffa93c,0,0,0,1,1,1,'light');mesh(g,kemer(1.05,1.2,.01,0),0xffe08a,0,.1,.015,1,1,1,'light');bake(g,{cast:false,receive:false});camlar.push(g);
   const f=group(ic,2.12*j,1.2,ON+.12);ball(f,KEK,0,.36,0,.42,.4,.13,'',Kar.gEgg);for(const h of [-1,1]){ball(f,0x40202a,.14*h,.42,.125,.05,.07,.03);ball(f,0xff8f8f,.26*h,.29,.09,.07,.045,.03);ball(f,KEK,.42*h,.12,.03,.13,.12,.1)}
   ribbon(f,0x6e2532,[[-.1,.27,.125],[0,.22,.135],[.1,.27,.125]],.022,'',8,5);bake(f,{cast:false});kafalar.push(f);
   box(g,KREMA,0,.75,.03,.07,1.5,.05);box(g,KREMA,0,.8,.03,1.44,.07,.05);hale.push(light(ic,0xffa53a,2.12*j,1.9,ON+.5,4,.5))
  }
  yildiz=group(ic,0,SY+.95,SZ+.2);const g=group(yildiz);star(g,0xff9d12,0,0,0,.95,'foil');star(g,0xffe45c,0,0,.1,.76);bake(g,{cast:false,receive:false});light(yildiz,0xffc53a,0,0,.35,4.4,.75)
 },()=>{aile=[kisi(0),kisi(1)]},()=>{
  aile.push(kisi(2),kisi(3));isik=light(H,0xffb040,0,1.4,ON+.5,5.5,0);
  const m=new T.SpriteMaterial({map:Kar.canvasTexture(192,256,x=>{x.scale(3.2,3.2);const p=new Path2D('M22 44V12Q22 5 28 5Q34 5 34 12V34Q50 33 52 44Q54 62 44 74H25Q15 62 9 52Q6 44 14 44Q18 44 22 50Z');x.lineJoin='round';x.lineWidth=5;x.strokeStyle='#23305e';x.stroke(p);x.fillStyle='#fff8e3';x.fill(p)}),transparent:true,depthTest:false,depthWrite:false,fog:false});
  parmak=new T.Sprite(m);parmak.center.set(.47,.94);parmak.renderOrder=20;H.add(parmak);sifirla()
 }];
 const hazir=()=>is>=isler.length;
 function sifirla(){
  durum='';asama=0;c=son=istek=ust=w=yakin=nota=0;an=[0,0,0,0];hopla=-9;
  if(!hazir())return;
  H.visible=oda.visible=serbet.visible=yildiz.visible=parmak.visible=false;kapi[0].rotation.y=kapi[1].rotation.y=0;isik.material.opacity=0;ic.scale.set(1,1,1);
  for(const q of sekerler)q.o.visible=q.indi=false;
  for(const l of [ampul,camlar,kafalar,hale])for(const o of l)o.visible=false;
  for(const k of aile)k.o.visible=k.golge.visible=k.cikti=false
 }
 // Evin önüne denk gelen lamba, kardan adam ve çiti bu sokak boyunca yer altına al; çıkışta geri koy.
 const alinan=[];
 function yerAc(){if(alinan.length)return;for(const o of api.kasaba.zemin.children){const x=o.position.x-D.x,q=o.position.z-z(o.position.x);if(o.isGroup&&abs(x)<5.2&&q<-2.9&&q>-4.9){alinan.push(o);o.position.y-=60}}}
 function yerKapat(){for(const o of alinan)o.position.y+=60;alinan.length=0}
 function gizle(v){if(D?.ev?.ev)D.ev.ev.root.visible=!v}
 /* ---- akış ---- */
 function ilerle(){
  asama++;an[asama]=son=c;istek=0;H.getWorldPosition(a);
  if(asama===1){audio.hit('zip');a.y=5.2;a.z+=2.6;fx.burst(a,40,1.5,2)}
  else if(asama===2){audio.hit('lift');a.y=3.2;a.z+=3;fx.burst(a,34,1.4,1)}
  else{audio.hit('open');a.y=1.5;a.z+=2.7;fx.burst(a,40,1.3,2);nota=0;notaAn=c+.55}
 }
 function bas(){
  if(durum!=='oyna')return false;
  if(asama<3){if(c-son>=ARA)ilerle();else istek=1}
  else if(c-hopla>.6){hopla=c;audio.hit('pet',2)}
  return true
 }
 const yay=(e,g=.3,h=17,k=5.5)=>e<0?0:g*exp(-k*e)*cos(h*e),ac=(e,sn=.4)=>e<=0?0:1+(e<sn?s(0,sn,e)-1:0)+(e>sn?yay(e-sn,.0):0)+.16*sin(PI*clamp(e/sn))*s(.4*sn,sn,e);
 function ciz(time){
  const e1=asama>0?c-an[1]:-1,e2=asama>1?c-an[2]:-1,e3=asama>2?c-an[3]:-1,e=asama?c-an[asama]:9;
  // Her süste ev jöle gibi yaylanır.
  const q=-yay(e,.085,15,4.2);ic.scale.set(1-q*.6,1+q,1-q*.6);
  serbet.visible=e1>0;if(e1>0)serbet.scale.set(1,max(.01,ac(e1,.5)),1);
  for(const k of sekerler){
   const u=(e1-k.gec)/.36;k.o.visible=u>0;if(u<=0)continue;
   const y=4.2*max(0,1-u*u),m=u<1?-.12:yay((u-1)*.36,.42,19,6),b=k.b*s(0,k.eksen==='b'?1:.35,u);
   k.o.position.set(k.x,k.y+(k.eksen==='y'?y:0),k.z+(k.eksen==='z'?y:0));
   if(k.eksen!=='z')k.o.scale.set(b*(1+m*.5),b*(1-m),b*(1+m*.5));else k.o.scale.set(b*(1+m*.5),b*(1+m*.5),b*(1-m));
   if(u>=1&&!k.indi){k.indi=true;const i=sekerler.indexOf(k);if(i%2===0)audio.hit('yildiz',min(9,i>>1))}
  }
  ampul.forEach((g,i)=>{const u=e2-(i<11?.045*i:.3+.09*(i-11));g.visible=u>0;if(u>0)g.scale.setScalar(max(.01,ac(u,.28)*(i<11?1+.13*sin(time*5+i*1.9):1+.025*sin(time*5+i*1.6))))});
  camlar.forEach((g,i)=>{const u=e2-.25-.15*i;g.visible=u>0;if(u>0)g.scale.set(1,max(.01,s(0,.22,u)),1);
   const h=hale[i];h.visible=u>0;h.material.opacity=.42*s(0,.4,u)*(1+.1*sin(time*3+i));
   const f=kafalar[i],v=s(.35,.7,u)*(1-s(.1,.35,e3));f.visible=v>.02;f.scale.set(1,max(.01,v*(1+.12*sin(PI*s(.35,.7,u)))),1);f.rotation.z=.09*sin(time*4+i*2)});
  yildiz.visible=e2>.45;if(e2>.45){const u=e2-.45,b=max(.01,ac(u,.4));yildiz.scale.setScalar(b*(1+.05*sin(time*4)));yildiz.rotation.z=yay(u,.5,9,3)+.04*sin(time*2)}
  // Kapı yaylanarak açılır.
  oda.visible=e3>=0;kapi[1].rotation.y=e3<0?0:2.15*s(0,.38,e3)-yay(e3-.38,.28,13,4.5);kapi[0].rotation.y=-kapi[1].rotation.y;isik.material.opacity=.5*s(0,.4,e3);
  const dans=e3<0?0:s(1.3,1.6,e3)*(1-s(DANS-.35,DANS+.15,e3)),veda=e3<0?0:s(DANS-.35,DANS+.15,e3),zipla=c-hopla;
  for(const k of aile){
   const u=clamp((e3-k.gec)/.85),cik=e3>k.gec;k.o.visible=k.golge.visible=cik;if(!cik)continue;
   if(!k.cikti){k.cikti=true;audio.hit('pet',aile.indexOf(k))}
   // Önce eşikten düz çıkar, sonra yerine açılır; kimse kapıya ya da birbirine girmez.
   const x=k.x*s(.3,1,u),zz=mix(ON+.12,k.z,s(0,.7,u)),t=(c-an[3])*PI/(VURUS*2),v=t,sag=sin(v),yur=u<1?1:0;
   const hop=(yur?.3*abs(sin(PI*3*u)):0)+dans*.26*abs(sag)+veda*.07*abs(sin(time*6+k.faz))+(zipla<.55?.55*sin(PI*zipla/.55):0);
   k.o.position.set(x,.02+hop,zz);k.golge.position.set(x,.035,zz);k.golge.scale.set(1.1*k.boy*(1-.3*hop),.7*k.boy*(1-.3*hop),1);
   const ez=dans*.08*cos(2*v),b=k.boy*s(0,.18,u);k.o.scale.set(b*(1+ez*.5),b*(1-ez),b*(1+ez*.5));
   k.o.rotation.y=yur*.7*Math.sign(k.x)*sin(PI*u)+dans*.32*sin(v*.5+k.faz)-veda*clamp((D.x+x-st.x-2)*.09,-.7,.7);
   k.o.rotation.z=dans*.13*sag;
   const kos=yur*sin(PI*6*u);
   // Kollar: dansta sırayla havaya, vedada dıştaki el sallar.
   for(const j of [0,1]){
    const y=j?1:-1,ust=dans*(1.75+.75*sag*y)+veda*((k.x>0)===(j===1)?2.45+.38*sin(time*9+k.faz):.35)+(1-dans)*(1-veda)*.6+(zipla<.55?.8*sin(PI*zipla/.55):0);
    k.kol[j].rotation.set(kos*.7*y,0,y*min(2.8,ust));
    k.bacak[j].rotation.set(-kos*.7*y-dans*.55*max(0,sag*y),0,y*(.1+dans*.3*max(0,sag*y)))
   }
  }
  // Dokunma ipucu: sıradaki süsün üstünde usulca tıklayan parmak.
  const bek=durum==='oyna'&&asama<3?s(.75,1.05,c-son):0;parmak.visible=bek>0;
  if(bek){const u=.5+.5*sin(time*5),p=[[0,4.9,2.4],[-2.1,2.1,2.9],[.1,1.5,2.9]][asama];parmak.position.set(p[0]+.12*u,p[1]-.28*u,p[2]);parmak.scale.set(1.62*bek*(1-.07*u),2.16*bek*(1-.07*u),1)}
 }
 return {
  enter(d){
   gizle(false);yerKapat();sifirla();gorulen=basis;isAn=0;D=d===1?api.duraklar.find(q=>q.rol==='buyuk'):null;
   if(D)yerAc();
   if(D&&hazir()){H.position.set(D.x,0,D.ev.z);H.rotation.y=D.ev.a}
  },
  exit(){gizle(false);yerKapat();if(D?.ev)D.ev.ac=0;if(durum==='oyna')api.birak(AD);sifirla();D=null},
  tick(time,dt){
   if(!D)return;gizle(true);
   if(!hazir()){isAn+=dt;const uzak=D.x-st.x;if(isAn>.7||uzak<60){isAn=0;isler[is++]();if(hazir()){H.position.set(D.x,0,D.ev.z);H.rotation.y=D.ev.a}}return}
   const dx=D.x-st.x;H.visible=dx<44&&dx>-32;
   if(!H.visible)return;
   // Başka bir olay sürüyorsa bitmesini bekler, durulacak yer biraz ileri kayar.
   if(!durum&&dx<15.5&&dx>4&&api.kilitle(AD)){durum='oyna';dur=max(D.x-9.3,st.x+3.5);c=son=0;gorulen=basis}
   if(durum)c+=dt;
   if(durum==='oyna'){
    st.fren=min(st.fren,clamp((dur-st.x)/4.6,.004,1));st.yuksel=0;
    if(asama<3){if(istek&&c-son>=ARA||c-son>=OTO[asama])ilerle()}
    else{
     while(nota<MELODI.length&&c>=notaAn){audio.hit('nota',MELODI[nota][0]);notaAn+=MELODI[nota++][1]*VURUS}
     if(c-an[3]>DANS+.55){durum='bitti';api.birak(AD)}
    }
    D.ev.ac=asama>2?s(0,.5,c-an[3]):0
   }
   const v=vel(1.9,dt);w+=((durum==='oyna'?1:0)-w)*v;yakin+=((durum==='oyna'&&asama>2?1:0)-yakin)*v;
   ust+=((durum==='bitti'&&dx>-9?1:0)-ust)*vel(2.4,dt);   // ev geçilene kadar kadraj biraz yukarıda: çatı yıldız çubuğuna girmesin
   ciz(time)
  },
  at:bas,
  dokun(){if(durum!=='oyna')return false;if(basis!==gorulen){gorulen=basis;bas()}return true},
  camera(at,eye){
   if(D&&ust>.002){at.y+=1.25*ust;eye.y+=.7*ust;eye.z+=3*ust}
   if(w<.002||!D)return;const k=s(0,1,w),zz=z(D.x-4),dar=.65*(1-s(1.25,1.5,innerWidth/innerHeight));
   hedefAt.set(D.x-3.4-dar+.2*yakin,4.35-.15*yakin,zz-1.4);hedefEye.set(D.x-2.8-dar+.2*yakin,5.3-.4*yakin,zz+19.8-.9*yakin);
   at.lerp(hedefAt,k);eye.lerp(hedefEye,k)
  }
 }
});
