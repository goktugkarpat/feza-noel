/* Bacalı evler: ışıldayan baca hedefi. Feza düğmeye (ya da bacanın kendisine) basınca kızak
   nazikçe yükselir, paket bacaya süzülür, renkli dumanlar çıkar, evin ışıkları parlar ve
   hediye kapıdan çocuğa gelir. Basmazsa her zamanki gibi Noel Baba verir; kaçırmak yok. */
'use strict';
(window.NoelEk=window.NoelEk||[]).push(api=>{
 const {V,Kar,st,fx,audio,root}=api,{PI,s,mix,clamp,vel,group,light,bake}=Kar,{sin,cos,max,min,abs,exp}=Math;
 const YUKSEK=1.85,          // bulutların (1.95) hemen altı
  GOR=24,TUT=.42,UC=.95,DAL=.24,DUMAN=.75,GEL=.7;   // paketin durakları (sn): elde bekle, uç, bacaya dal, duman, kapıdan gel
 const RENK=[0xf0283f,0xffc93d,0x2fc76a,0xffffff,0xf0283f,0x2fc76a];
 const a=V(),q=V(),agiz=V(),iz=V();
 let d=null,uc=null,tut=false,goz=0,cik=0,soylendi=false,sonAn=-9,parla=null,parlaAn=-9,yut=null,yutAn=-9,nisan=null,dt=0,biten=null,elGor=false,okGuc=0;
 /* ---- hedef ---- */
 const hedef=group(root),halka=group(hedef),ok=group(hedef),halkaB=group(halka),halkaY=group(halka);
 hedef.visible=false;
 for(const [g,c] of [[halkaB,0xffd84a],[halkaY,0x43f08c]]){
  Kar.mesh(g,new Kar.T.TorusGeometry(1.12,.095,8,40),c,0,0,0,1,1,1,'light');bake(g,{cast:false,receive:false})
 }
 const isilti=light(hedef,0xffc23a,0,0,-.25,4.6,.6);
 {const g=group(ok);
  Kar.cylinder(g,0xffffff,0,.62,-.03,.21,.21,.62,14,'light');Kar.cylinder(g,0xffffff,0,.13,-.03,0,.6,.6,20,'light').rotation.x=PI;
  Kar.cylinder(g,0xf0284f,0,.64,.1,.14,.14,.52,14,'light');Kar.cylinder(g,0xf0284f,0,.17,.1,0,.45,.44,20,'light').rotation.x=PI;
  bake(g,{cast:false,receive:false})}
 // Uzaktaki sis hedefin rengini soldurmasın.
 const canli=new Kar.T.MeshBasicMaterial({vertexColors:true,fog:false,toneMapped:false});
 hedef.traverse(m=>{if(m.isMesh)m.material=canli});
 /* ---- parmak ipucu: oyunun kendi parmağının kopyası ---- */
 let el=null,asil=null;
 function parmak(ac){
  if(ac&&!asil)asil=document.getElementById('parmak');
  if(asil&&!asil.hidden)ac=false; // ilk derste oyunun kendi parmağı zaten görünüyor
  if(ac===elGor)return;elGor=ac;
  if(!el){const p=asil;if(!p)return;
   el=p.cloneNode(true);el.id='bacaParmak';el.setAttribute('aria-hidden','true');p.after(el);
   const c=document.createElement('style');
   c.textContent='#bacaParmak{position:absolute;pointer-events:none;left:24%;bottom:16%;width:calc(9*var(--r));filter:drop-shadow(0 4px 4px #0b1d4699);animation:parmak 2.4s ease-in-out infinite}#bacaParmak[hidden]{display:none}';
   document.head.append(c)}
  el.hidden=!ac
 }
 const evi=e=>e?.ev?.ev,bacaYeri=(e,v)=>evi(e).baca.getWorldPosition(v);
 function eller(e,v){
  const c=e.kisi;if(!c)return v.set(api.kx(e),1.1,api.kidZ(e)+.3);
  c.sol.getWorldPosition(q);c.sag.getWorldPosition(v);v.add(q).multiplyScalar(.5);v.y+=.04;v.z+=.06;return v
 }
 function duman(p,n,guc){
  for(let i=0;i<n;i++){const w=Math.random()*6.283,r=Math.random();
   fx.dot(p.x+.2*cos(w)*r,p.y+.1+.15*r,p.z+.15*sin(w),cos(w)*1.15*guc*r+.12,(.6+1*Math.random())*guc,.3*sin(w)*r,1+.9*Math.random(),.55+.55*Math.random(),RENK[~~(Math.random()*6)],0,-.12)}
 }
 function sifirla(){
  const r=evi(yut)?.root;if(r)r.scale.set(1,1,1);
  d=uc=parla=yut=biten=null;tut=false;goz=cik=0;sonAn=parlaAn=yutAn=-9;okGuc=0;hedef.visible=false;parmak(false);api.birak('baca')
 }
 function tick(time,adim){
  dt=adim;const t=api.t;
  d=api.duraklar.find(e=>e.rol==='baca'&&!e.tamam&&!e.tut&&evi(e)&&e.x-st.x<GOR&&e.x-st.x>-4)||null;
  const bekler=d&&!d.yolda,dx=d?d.x-st.x:99;
  // Yaklaşırken yavaşla; düğme görünürken neredeyse süzül, paket yoldayken de baca kadrajda kalsın.
  if(uc)st.fren=.45;else if(bekler)st.fren=dx<17.6?.24:mix(.5,1,s(17.6,22,dx));else if(t-sonAn<1.5)st.fren=.6;
  // Bir kez yükseldi mi kızak orada kalır: Feza parmağını kaldırıp düğmeye rahatça basar.
  if(bekler&&st.y>.95)tut=true;
  if(!d&&!uc||d&&d.yolda&&!uc&&t-d.at>.1)tut=false; // Noel Baba attıysa bırak
  // Hediye verildikten sonra da az ötedeki bulutun altından geçene kadar tutar.
  if(uc||d&&tut||biten&&biten.x-st.x>11.3)st.yuksel=YUKSEK;else biten=null;
  goz+=((bekler||uc||t-sonAn<.9?1:0)-goz)*vel(1.8,dt);
  cik+=((bekler?1:0)-cik)*vel(bekler?4:9,dt);
  const alcak=bekler&&!tut;parmak(!!(alcak&&dx<21));
  if(alcak&&dx<20&&!soylendi&&!audio.speaking){soylendi=true;api.soz(['uc'],2)}
  if(d)bacaYeri(d,agiz);
  hedef.visible=cik>.02;
  if(hedef.visible){
   const hazir=st.yakin&&bekler,n=.5+.5*sin(time*(hazir?6:3.2));
   hedef.position.copy(agiz);hedef.position.z+=1;hedef.rotation.y=clamp((st.x+6.8-agiz.x)*.03,-.5,.5);hedef.scale.setScalar(max(.01,1.3*cik));
   halka.position.set(0,0,-.05);halka.scale.setScalar(1+.09*n);halkaB.visible=!hazir;halkaY.visible=!!hazir;
   isilti.material.opacity=(.42+.22*n)*cik;
   // Alçaktayken tek ipucu parmak ("yüksel"); bacanın oku ancak yükselince gelir.
   okGuc+=((alcak?0:1)-okGuc)*vel(5,dt);ok.visible=okGuc>.03;ok.scale.setScalar(max(.01,okGuc));
   ok.position.y=.3+.34*abs(sin(time*2.6))
  }
 }
 /* ---- paketin yolu ---- */
 function paket(o,h,r){
  const e=o.durak;if(!e||e.rol!=='baca'||o.baba||!evi(e))return false;
  const t=api.t;
  if(!uc||uc.o!==o||uc.an!==o.an)uc={o,an:o.an,e,bekle:st.y>.95?0:TUT,duman:false,cikti:false,yuksekten:st.y>.95},api.kilitle('baca');
  let u=t-uc.an;const el_=api.f.sag;
  if(u<uc.bekle){  // alçaktaysa kızak yükselirken paket Feza'nın elinde
   el_.getWorldPosition(o.from);r.position.copy(o.from);r.position.y+=.25*s(0,.3,u);r.rotation.set(0,.2,.12*sin(u*18));r.scale.setScalar(.7);e.at=t;o.p.tick(api.time,0);return true
  }
  u-=uc.bekle;bacaYeri(e,iz);
  if(u<UC){
   const k=u/UC,v=k*(.75+.25*k);e.at=t;a.copy(iz);a.y+=.75;
   r.position.lerpVectors(o.from,a,v);r.position.y+=1.15*sin(PI*v);
   r.rotation.set(.5*sin(PI*v),.2+PI*2*v,-.35*sin(PI*v));r.scale.setScalar(mix(.7,.95,v)+.75*sin(PI*v));o.p.tick(api.time,0);
   for(let i=0;i<fx.adet;i++)fx.dot(r.position.x,r.position.y,r.position.z,-.1,.2,.1,.6,.18,RENK[i%6],1,.8);
   return true
  }
  u-=UC;
  if(u<DAL){const k=u/DAL;e.at=t;r.position.copy(iz);r.position.y+=.75-1.35*k*k;r.rotation.set(0,.2,0);r.scale.setScalar(.95-.35*k);return true}
  u-=DAL;
  if(!uc.duman){
   uc.duman=true;parla=yut=e;parlaAn=yutAn=t;duman(iz,uc.yuksekten?34:26,1.15);fx.burst(iz,18,.8,2);audio.hit('puf',1);audio.hit('lift')
  }
  if(u<DUMAN){r.visible=false;e.at=t;return true}
  u-=DUMAN;r.visible=true;
  if(!uc.cikti){uc.cikti=true;audio.hit('zip');evi(e).kapi.getWorldPosition(o.from);o.from.y+=.55;o.from.z+=.15;e.at=t}
  // Kapıdan çıkıp çocuğun yanından kavisle ellerine gelir.
  const k=min(1,u/GEL),v=s(0,1,k);eller(e,o.to);
  r.position.lerpVectors(o.from,o.to,v);r.position.x+=1.05*sin(PI*v);r.position.y+=.95*sin(PI*v);
  r.rotation.set(0,.2+(1-v)*3,.3*sin(PI*v));r.scale.setScalar(mix(.35,.8,s(0,.35,k))+.35*sin(PI*k));o.p.tick(api.time,0);
  for(let i=0;i<fx.adet;i++)fx.dot(r.position.x,r.position.y,r.position.z,.1,.3,.1,.45,.14,0xffe27a,1,1);
  if(k>=1){uc=null;biten=e;sonAn=t;tut=false;api.birak('baca');api.indir(o)}
  return true
 }
 function camera(at,eye){
  // Solda Feza, sağda baca: ikisi birden kadrajda; baca oku yıldız çubuğunun altında.
  at.y+=1.1*goz;eye.y+=.5*goz;eye.z+=2.6*goz;at.x-=2.1*goz;eye.x-=2.1*goz;
  const t=api.t;
  // Kapıdaki yeşil halka yerine bacadaki halka "şimdi bas" der.
  if(!nisan)nisan=root.children.find(g=>g.children.some(m=>m.geometry?.type==='RingGeometry'))||{};
  if(d&&!d.yolda&&cik>.1)nisan.visible=false;
  if(yut){
   const r=evi(yut)?.root,h=t-yutAn;
   if(r){const w=h<1.3?.055*exp(-3.2*h)*cos(15*h):0;r.scale.set(1+w*.5,1-w,1+w*.5)}
   if(!r||h>=1.3)yut=null
  }
  if(parla){
   const h=t-parlaAn,g=s(0,.15,h)*(1-s(2.2,3.2,h)),m=evi(parla);
   if(m&&g>0&&(parla.ev.neseli||0)<g)m.tick(api.time,{ac:parla.ev.ac||0,neseli:g,isik:1,saat:s(0,NoelHarita.son,st.x+5)});
   if(m&&h<1.5&&fx.adet){bacaYeri(parla,iz);duman(iz,fx.adet,.85*(1-.4*h))}
   if(!m||h>=3.2)parla=null
  }
 }
 function dokun(ex,ey,cam){
  if(!d||d.yolda||!st.yakin)return false;
  bacaYeri(d,a).project(cam);const x=(a.x+1)*innerWidth/2,y=(1-a.y)*innerHeight/2;
  if(Math.hypot(ex-x,ey-y)>max(90,innerHeight*.12))return false;
  api.at();return true
 }
 return {enter(no){sifirla();if(!no)soylendi=false},exit:sifirla,tick,paket,camera,dokun,at:()=>!!uc}
});
