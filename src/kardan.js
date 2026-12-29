/* Çamlı Sokak'ın büyük anı: yolda dost canlısı kocaman bir kardan adam durur. Feza dokundukça
   kartopu atar: şapka hoplar, atkı savrulur, havuç burun titrer; üçüncüde kardan adam dans eder,
   kenara zıplayıp şapkasıyla selam verir ve kızak yoluna gider. Dokunulmazsa kendiliğinden oynar. */
'use strict';
(window.NoelEk=window.NoelEk||[]).push(api=>{
 const {T,V,Kar,st,fx,audio,f,b,z}=api,{group,mesh,ball,cylinder,box,stick,ribbon,bake,patch,s,mix,clamp,vel,PI,TU}=Kar,{sin,cos,abs,min,max,exp}=Math;
 const ONDE=8.6,BOY=.9,DON=-.55,AL=.22,UC=.4,GUL=.8,VURUS=.17,DANS=13*VURUS,KAC=1.15,EGIL=1.75,YANX=5.5,YANZ=-6.2;   // YAN: kenarda durduğu yer, evin sağındaki açıklık
 const gizli=[];
 const a=V(),q=V(),elK=V(),qa=new T.Quaternion(),qb=new T.Quaternion(),TEPE=V(0,1.13,-.02),AVUC=V(.86,.16,.06);
 // Dansın çanları: Jingle Bells (vuruş, nota)
 const EZGI=[[0,659.3],[1,659.3],[2,659.3],[4,659.3],[5,659.3],[6,659.3],[8,659.3],[9,784],[10,523.3],[11,587.3],[12,659.3]];
 let m=null,ev=null,faz=-1,T0=0,TT=0,X=0,Z=0,kam=0,vurus=0,elle=false,ist=false,atis=-9,otoAn=0,son=-9,nota=0,adim_=0,zip=0,selamBitti=false,merhaba=false,kirp=2,dugme=null,fTick=null,bTick=null,kilitli=false;
 /* ---- yaylar: her eklem hedefine esneyerek gider ---- */
 const yaylar=[],yayla=(k,c)=>{const y={x:0,v:0,h:0,k,c};yaylar.push(y);return y};
 const ez=yayla(170,9),yat=yayla(75,6.5),bel=yayla(70,8),basX=yayla(85,8),basZ=yayla(60,5.5),basY=yayla(60,9),atki=yayla(48,3.6),atki2=yayla(34,3),burunX=yayla(230,6),burunY=yayla(200,6),sapA=yayla(85,6),gul=yayla(90,14),sas=yayla(110,14),yon=yayla(40,9),
  kol=[-1,1].map(()=>({k:yayla(85,11),e:yayla(70,9),o:yayla(80,12),i:yayla(80,12)}));
 let sapY=0,sapV=0;
 function parca(ana,fn,x=0,y=0,zz=0){const g=group();fn(g);bake(g);const o=group(ana,x,y,zz);o.add(g);return o}
 function kur(){
  const root=group(api.root),golge=patch(root,0x2d3a78,0,.03,0,4.3,3,.6),ic=group(root),R=Kar.seed(77);
  const alt=parca(ic,g=>{
   ball(g,0xeaf4ff,0,1.02,0,1.3,1.1,1.22,'',Kar.gEgg);
   for(let i=0;i<11;i++){const u=i*TU/11;ball(g,i%2?0xd3e6ff:0xf4faff,1.08*cos(u),.1,1*sin(u),.36+.1*R(),.2+.08*R(),.32)}
   for(const y of [.95,1.42])ball(g,0x2b3558,0,y,1.22*Math.sqrt(1-((y-1.02)/1.1)**2)-.01,.105,.105,.07)
  });
  const govde=group(ic,0,1.72,0),orta=parca(govde,g=>{
   ball(g,0xf4faff,0,.5,0,.94,.84,.88,'',Kar.gEgg);
   for(const y of [.33,.76])ball(g,0x2b3558,0,y,.88*Math.sqrt(1-((y-.5)/.84)**2)-.01,.092,.092,.06)
  });
  // Atkı: boyun halkası ve iki parçalı uçları
  const boyun=group(govde,0,1.2,0),halka=parca(govde,g=>{
   const t=mesh(g,Kar.cached('kardanAtki',()=>new T.TorusGeometry(.62,.19,10,24)),0xe2233f,0,1.12,0);t.rotation.x=PI/2;
   for(let i=0;i<8;i++){const u=(i+.5)*TU/8;const o=mesh(g,Kar.cached('kardanSerit',()=>new T.TorusGeometry(.197,.03,6,14)),0xffd45c,.62*cos(u),1.12,.62*sin(u));o.rotation.y=-u}
   ball(g,0xc81a36,-.34,1.03,.63,.2,.18,.15)
  });
  const uc=[[-.44,.5],[-.24,.62]].map(([x,boy],i)=>{
   const u1=parca(govde,g=>{box(g,i?0xc81a36:0xe2233f,0,-boy/2,0,.31,boy+.08,.12,.05)},x,.98,.7+.05*i),u2=parca(u1,g=>{
    box(g,i?0xc81a36:0xe2233f,0,-.2,0,.31,.46,.12,.05);box(g,0xffd45c,0,-.23,0,.33,.09,.135,.03);
    for(let j=0;j<4;j++)stick(g,0xffd45c,-.11+j*.073,-.4,0,-.12+j*.08,-.58,0,.028,.02)},0,-boy,0);return [u1,u2]});
  const eller=[-1,1].map(j=>{
   const omuz=group(govde,.82*j,.72,.12),dir=0x7a4a3c;
   omuz.add(bake((()=>{const g=group();stick(g,dir,-.12*j,0,0,.76*j,0,0,.085,.07);ball(g,dir,.76*j,0,0,.08);return g})()));
   const dirsek=parca(omuz,g=>{
    stick(g,dir,0,0,0,.6*j,0,0,.07,.058);cylinder(g,0xfff4dc,.6*j,0,0,.15,.15,.16,12).rotation.z=PI/2;
    ball(g,0x12996a,.83*j,0,0,.23,.21,.18);ball(g,0x12996a,.7*j,.19,.05,.09,.14,.09).rotation.z=-.5*j},.76*j,0,0);
   return {omuz,dirsek}});
  const kafa=parca(boyun,g=>{
   ball(g,0xfafdff,0,.62,0,.78,.72,.74,'',Kar.gEgg);
   for(const j of [-1,1])ball(g,0xffa0a8,.42*j,.45,.56,.15,.1,.07)
  });
  const goz=[-1,1].map(j=>parca(kafa,g=>{ball(g,0x222c4d,0,0,0,.105,.145,.07);ball(g,0xffffff,-.03,.055,.06,.036,.042,.02,'light');ball(g,0xffffff,.035,-.05,.06,.018,.02,.014,'light')},.25*j,.76,.66));
  const mutlu=[-1,1].map(j=>parca(kafa,g=>ribbon(g,0x222c4d,[[-.14,-.05,-.03],[-.07,.05,.02],[0,.085,.035],[.07,.05,.02],[.14,-.05,-.03]],.036,'',14,7),.25*j,.76,.69));
  const kas=[-1,1].map(j=>parca(kafa,g=>stick(g,0x4b3340,-.12,-.012*j,0,.12,.012*j,0,.034,.034),.26*j,1,.61));
  const burun=parca(kafa,g=>{const o=cylinder(g,0xff8420,0,0,.33,.012,.115,.7,10);o.rotation.x=PI/2;for(let i=0;i<3;i++)ball(g,0xdf6410,0,.07-.02*i,.14+.15*i,.05-.01*i,.014,.02)},0,.6,.68);
  const gulus=parca(kafa,g=>{for(let i=0;i<7;i++){const u=(i-3)/3;ball(g,0x2b3558,.27*u,.36+.09*u*u,.7-.07*u*u,.042)}}),
   agiz=parca(kafa,g=>{ball(g,0x5b1d35,0,0,0,.21,.17,.07);ball(g,0xff7d8c,0,-.08,.035,.13,.07,.045)},0,.36,.68);
  const sapka=parca(ic,g=>{
   cylinder(g,0x28345f,0,.03,0,.86,.88,.09,22);cylinder(g,0x32407a,0,.46,0,.6,.53,.8,22);cylinder(g,0xe2233f,0,.17,0,.56,.555,.2,22);
   ball(g,0xffffff,0,.87,0,.6,.13,.6);for(let i=0;i<5;i++){const u=i*1.3+.4;ball(g,0xffffff,.72*cos(u),.09,.72*sin(u),.2,.07,.16)}
   for(const j of [-1,1])ball(g,0x12996a,.33+.13*j,.24,.47-.1*j,.16,.075,.06).rotation.z=.4*j;ball(g,0xffcf3a,.33,.2,.53,.075)
  });
  const top=parca(api.root,g=>{ball(g,0xffffff,0,0,0,.3);for(let i=0;i<9;i++){const u=i*2.4,y=1-2*(i+.5)/9,r=Math.sqrt(1-y*y);ball(g,i%2?0xdfeeff:0xffffff,.2*r*cos(u),.2*y,.2*r*sin(u),.14)}});
  top.visible=false;
  m={root,golge,ic,alt,govde,orta,halka,uc,eller,boyun,kafa,goz,mutlu,kas,burun,gulus,agiz,sapka,top}
 }
 /* ---- kartopu düğmesi: hediye düğmesinin durduğu yerde; ekranın her yerine dokunmak da olur ---- */
 function dugmeKur(){
  const y=document.createElement('style');y.textContent=`#kardanTop{position:absolute;right:max(4vw,env(safe-area-inset-right));bottom:var(--db);width:clamp(128px,calc(15 * var(--r)),210px);aspect-ratio:1;padding:0;border:0;border-radius:50%;background:none;filter:drop-shadow(0 6px 6px #20265e77);transform:scale(0);opacity:0;pointer-events:none;transition:transform .34s cubic-bezier(.2,1.6,.5,1),opacity .2s;touch-action:none;-webkit-tap-highlight-color:transparent}
#kardanTop.acik{transform:scale(1);opacity:1;pointer-events:auto}#kardanTop.az{transform:scale(.8);opacity:.62}
#kardanTop svg{display:block;width:100%;height:100%;overflow:visible}#kardanTop.acik:not(.az) .kt{animation:kardanTop .95s ease-in-out infinite;transform-origin:60px 62px}
@keyframes kardanTop{0%,100%{transform:translateY(3px) scale(1.04,.95)}50%{transform:translateY(-7px) scale(1)}}
main.kardanAcik #parmak{display:none}`;document.head.appendChild(y);
  dugme=document.createElement('button');dugme.id='kardanTop';dugme.setAttribute('aria-label','Kartopu at');dugme.tabIndex=-1;
  dugme.innerHTML='<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="56" fill="#2f7fe0" stroke="#fff" stroke-width="6"/><path d="M14 74A48 48 0 0 0 106 74A56 56 0 0 1 14 74" fill="#1d5fb8"/><g class="kt"><circle cx="60" cy="60" r="35" fill="#fff"/><path d="M27 70A35 35 0 0 0 94 68Q82 82 62 82Q40 83 27 70" fill="#bfdcff"/><path d="M42 46Q48 36 60 35" fill="none" stroke="#e2f0ff" stroke-width="6" stroke-linecap="round"/><g fill="#d5e8ff"><circle cx="72" cy="50" r="4"/><circle cx="52" cy="62" r="3.4"/><circle cx="76" cy="66" r="3"/></g></g></svg>';
  dugme.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();dokunus()});
  document.getElementById('at').after(dugme)
 }
 const dugmeAc=(acik,az)=>{dugme.classList.toggle('acik',acik);dugme.classList.toggle('az',az);dugme.parentNode.classList.toggle('kardanAcik',kilitli)};
 /* Feza topu gerçekten koluyla atsın, ikisi de kardan adama bakıp gülsün: poz bu anda biraz değiştirilir. */
 function pozAl(){
  if(fTick)return;fTick=f.tick;bTick=b.tick;
  f.tick=(t,p)=>{const g=api.t-atis;p.at=g>=0&&g<.8?g/.8:-1;p.bakX=.85;p.bakY=.35;p.sevin=max(p.sevin||0,.75*gul.x,faz===3?.9:0);p.elSalla=max(p.elSalla||0,faz===5||faz===6?.8:0);return fTick.call(f,t,p)};
  b.tick=(t,p)=>{p.bakX=.5;p.bakY=.3;p.sevin=max(p.sevin||0,.6*gul.x,faz===3?.7:0);return bTick.call(b,t,p)}
 }
 function pozBirak(){if(!fTick)return;f.tick=fTick;b.tick=bTick;fTick=bTick=null}
 function gec(n){faz=n;T0=api.t;TT=0}
 function kopar(){if(kilitli)api.birak('kardan');kilitli=false}
 // Kardan adamın çekileceği açıklıktaki çam, çit ve lambayı yer altına al; çıkışta geri koy.
 function yerAc(){if(gizli.length)return;for(const c of api.kasaba.zemin.children){const x=c.position.x-X,q=c.position.z-z(c.position.x);if(c.isGroup&&x>3.4&&x<8.7&&q<-2.9&&q>-7.6){gizli.push(c);c.position.y-=60}}}
 function yerKapat(){for(const c of gizli)c.position.y+=60;gizli.length=0}
 function enter(d){
  temizle();if(d!==0)return;
  ev=api.duraklar.find(o=>o.rol==='buyuk');if(!ev)return;
  if(!m)kur();if(!dugme)dugmeKur();
  X=ev.x;Z=z(X);faz=0;yerAc()
 }
 function temizle(){
  pozBirak();kopar();yerKapat();faz=-1;yan=kam=vurus=sapY=sapV=nota=adim_=zip=0;elle=ist=selamBitti=merhaba=false;atis=son=-9;kirp=2;ev=null;
  for(const y of yaylar)y.x=y.v=y.h=0;yon.x=yon.h=DON;for(const o of kol){o.k.x=o.k.h=-.45;o.e.x=o.e.h=.25}
  if(m)m.root.visible=m.top.visible=false;if(dugme)dugmeAc(false,false)
 }
 /* ---- oyun ---- */
 const mesgul=()=>kilitli;
 function dokunus(){if(!mesgul())return false;if(faz<3&&api.t-atis>.45&&vurus<3)ist=elle=true;return true}
 function firlat(){ist=false;atis=api.t;audio.hit('gonder')}
 function yerel(o,x,y,zz){return o.localToWorld(a.set(x,y,zz))}
 function hedefYer(){return vurus===0?yerel(m.sapka,-.2,.35,.3):vurus===1?yerel(m.govde,-.3,.75,.8):yerel(m.kafa,0,.62,.8)}
 function carpti(){
  const n=vurus++;son=api.t;q.copy(hedefYerN(n));fx.burst(q,34,1.25,0);fx.burst(q,14,.7,0);audio.hit('puf',n===1?0:1);
  yat.v-=1.5;ez.v+=1.6;
  if(n===0){sapV=6.4;sapA.v+=5;sas.h=1;basX.v-=3.4;audio.hit('zip',0);api.soz(['kar1'],0)}
  else if(n===1){atki.v+=15;atki2.v+=9;bel.v-=4.2;ez.v+=1.6;basZ.v+=3.4;audio.hit('oyun',2)}
  else{burunX.v+=17;burunY.v-=21;basX.v-=5;basZ.v-=3;audio.hit('oyun',11)}
 }
 function hedefYerN(n){const v=vurus;vurus=n;const p=hedefYer();vurus=v;return p}
 function kolHedef(i,k,e,o=0,ic=0){const y=kol[i];y.k.h=k;y.e.h=e;y.o.h=o;y.i.h=ic}
 function kon(v){ez.v+=v;for(let j=0;j<9;j++){const u=j*TU/9;fx.dot(m.root.position.x+1.1*cos(u),.12,m.root.position.z+1*sin(u),1.5*cos(u),.9+.5*Math.random(),1.1*sin(u),.5,.26,0xf2faff,0,2.6)}}
 function tick(time,dt){
  if(faz<0)return;
  const t=api.t,uzak=X-st.x;if(uzak>34||uzak<-22){if(uzak<0&&faz<9){dugmeAc(false,false);pozBirak();kopar();faz=9}m.root.visible=false;return}
  if(faz===9)return;
  m.root.visible=true;const dur=uzak-ONDE;TT=t-T0;let hx=0,hz=0,hy=0,ses=0;
  /* ---- akış ---- */
  if(faz===0){
   if(!merhaba&&uzak<21){merhaba=true;ez.v+=2.4}
   if(dur<9.5&&api.kilitle('kardan')){kilitli=true;pozAl();gec(1)}
   else if(dur<2.2)gec(4)                        // başka bir olay sürüyorsa yolu boşaltır, kızak hiç beklemez
  }
  if(faz>0&&kilitli){st.fren=min(st.fren,clamp(dur/3.2));st.yuksel=0}
  if(faz===1&&dur<1.6){gec(2);otoAn=t+1;ez.v+=1.8}
  if(faz===2){
   const g=t-atis;
   if(vurus<3&&g>UC+AL+.62&&(ist||t>otoAn))firlat();
   else if(g>=AL+UC&&son<atis){carpti();otoAn=t+(elle?2.1:.65)}
   if(vurus===3&&t-son>GUL)gec(3)
  }
  if(faz===3){
   while(nota<EZGI.length&&TT>=EZGI[nota][0]*VURUS)audio.hit('nota',EZGI[nota++][1]);
   const n=Math.floor(TT/(2*VURUS));if(n>adim_){adim_=n;kon(1.7)}
   if(TT>DANS){gec(4);adim_=0}
  }
  if(faz===4&&TT>KAC){gec(5);kon(2.6);audio.hit('land')}
  if(faz===5&&TT>.5)kopar();          // selamı görülsün, sonra kızak yola koyulur
  if(faz===5&&TT>EGIL)gec(6);
  if(faz===6&&fTick&&uzak<0)pozBirak();
  /* ---- pozlar ---- */
  const once=faz>=4,w=faz===3?s(0,.2,TT)*(1-s(DANS-.2,DANS,TT)):0,v=TT/(4*VURUS)*TU;
  gul.h=faz===2&&(vurus===3||vurus&&t-son<.95&&t-son>.35)?1:faz===3?.75:faz===4?.6:faz===6?.5:0;
  sas.h=faz===2&&vurus<3&&t-son<.4||faz===2&&t-atis<AL+UC&&son<atis?.8:0;
  bel.h=yat.h=basX.h=basZ.h=0;basY.h=0;yon.h=faz<4?DON:faz===4?DON*.8:faz===5?-.3:clamp(-uzak*.09-.1,-.75,.75);
  const sl=.35*sin(time*7);
  if(faz<=1){kolHedef(0,.75+sl,.55+sl*.7,.1);kolHedef(1,-.35,.3,.2);basZ.h=.09*sin(time*3.5);if(faz&&uzak<15)basY.h=-.15}
  else if(faz===2){
   if(vurus===3){const c=sin(time*21);kolHedef(0,-.72,-.1,.95,1.15);kolHedef(1,-.72,-.1,.95,1.15);bel.h=-.12+.05*c;basX.h=-.2+.07*c;ses=.045*abs(c)}
   else if(t-son<.8&&vurus===1){kolHedef(0,1.1,.5,.2);kolHedef(1,1.1,.5,.2);basX.h=-.28}
   else if(t-son<.9&&vurus===2){const c=sin(time*19);kolHedef(0,.1,.1,.2);kolHedef(1,-.7,-.1,.95,1.15);basX.h=-.12+.05*c;ses=.035*abs(c)}
   else{const c=.16*sin(time*5);kolHedef(0,.32+c,.5+c,.35);kolHedef(1,.32+c,.5+c,.35);yat.h=.05*sin(time*2.5)}
  }else if(faz===3){
   const u=sin(v);hx=.34*u*w;hy=.36*abs(sin(v))*w;yat.h=-.2*u*w;bel.h=.05;basZ.h=.26*u*w;basX.h=-.08;yon.h=DON+.4+.32*sin(v/2)*w;
   kolHedef(0,.45-.75*u*w,.55-.5*u*w,.25);kolHedef(1,.45+.75*u*w,.55+.5*u*w,.25);atki.h=.5*u*w
  }else if(faz===4){kolHedef(0,.8,.4,.1);kolHedef(1,.8,.4,.1);yat.h=.08}
  else if(faz===5){
   // Şapkayı çıkar, öne eğil, doğrul, şapkayı geri tak
   const cik=TT<.42,geri=TT>EGIL-.5;
   if(cik||geri)kolHedef(1,1.32,.5,.12);else kolHedef(1,-.05,.1,.45);
   kolHedef(0,-.72,-.1,.95,1.15);const e=s(.36,.62,TT)*(1-s(1.02,1.3,TT));bel.h=.5*e;basX.h=.2*e
  }else{kolHedef(1,-.4,.3,.2);kolHedef(0,.8+sl,.6+sl*.7,.1);basZ.h=.1*sin(time*3.5)}
  if(faz!==3)atki.h=.05*sin(time*2.2);atki2.h=atki.x*1.25;
  const n=dt>.034?2:1;for(let i=0;i<n;i++){
   for(const y of yaylar){y.v+=((y.h-y.x)*y.k-y.v*y.c)*dt/n;y.x+=y.v*dt/n}
   if(sapY>0||sapV>0){sapV-=13.5*dt/n;sapY+=sapV*dt/n;if(sapY<=0){sapY=0;ez.v+=1.7;basX.v+=1.6;sapA.v+=2.4;if(sapV<-2.5){sapV*=-.3;audio.hit('tap')}else sapV=0}}
  }
  // Kenara iki yaylı zıplayış
  let kx=once?1:0;
  if(faz===4){const u=clamp(TT/KAC)*2,i=min(1,Math.floor(u)),p=u-i;kx=(i+s(0,1,p))/2;hy=1.15*4*p*(1-p);if(i&&!zip){zip=1;kon(2.2);audio.hit('land')}}
  hx+=YANX*kx;hz=(z(X+YANX)-Z+YANZ)*kx;
  const r=m.root;r.position.set(X+hx,0,Z+hz);r.scale.setScalar(BOY);r.rotation.y=yon.x;m.golge.scale.set(4.3-.9*min(1,hy),3-.7*min(1,hy),1);m.golge.material.opacity=.6-.25*min(1,hy);
  /* ---- eklemler ---- */
  const nefes=.012*sin(time*2.6),e=clamp(ez.x,-.25,.25)+nefes-.1*min(1,hy)*(hy>0?1:0);
  m.ic.position.y=hy+ses;m.ic.rotation.z=yat.x*.5;
  m.alt.scale.set(1+.55*e,1-e,1+.55*e);m.govde.position.set(-yat.x*.5,1.72*(1-e),0);m.govde.rotation.set(bel.x,0,yat.x*.7);m.orta.scale.set(1+.4*e,1-.7*e,1+.4*e);
  m.halka.rotation.y=.35*atki.x;m.boyun.position.y=1.2-.5*e;m.boyun.rotation.set(basX.x,basY.x,basZ.x);
  m.uc.forEach(([u1,u2],i)=>{const c=clamp(atki.x*(1-.22*i),-1.9,1.9);u1.rotation.set(-.1-bel.x*.6-.22*abs(c),0,-c);u2.rotation.z=clamp(atki.x-atki2.x,-.9,.9)*.9;u2.rotation.x=.08});
  m.eller.forEach((o,i)=>{const j=i*2-1,y=kol[i];o.omuz.rotation.set(0,-j*y.o.x,j*y.k.x);o.dirsek.rotation.set(0,-j*y.i.x,j*y.e.x)});
  // Yüz
  if(time>kirp+.16)kirp=time+1.8+2*Math.random();
  const g=clamp(gul.x),kp=time>kirp?.12:1,sa=clamp(sas.x);
  const acik=max(.01,clamp(2.6-g*5)),kapali=max(.01,clamp(g*5-1.6));m.goz.forEach(o=>o.scale.set(acik*(1+.18*sa),acik*kp*(1+.25*sa),acik));m.mutlu.forEach(o=>o.scale.setScalar(kapali));
  m.kas.forEach((o,i)=>{o.position.y=1+.12*sa+.05*g;o.rotation.z=(i?-1:1)*.2*sa});
  const ac=clamp(max(g,.75*sa));m.agiz.scale.set(max(.01,ac*(1-.35*sa)),max(.01,ac*(1+.12*sin(time*21)*g)),max(.01,ac));m.gulus.scale.set(max(.01,1-1.4*ac),max(.01,1-1.4*ac),max(.01,1-1.1*ac));
  m.burun.rotation.set(clamp(burunX.x,-.9,.9),clamp(burunY.x,-.9,.9),0);
  // Şapka: başın üstünde, havada ya da selam verirken eldivende
  r.updateWorldMatrix(true,true);const tut=faz===5?s(.3,.44,TT)*(1-s(EGIL-.32,EGIL-.1,TT)):0;
  a.copy(TEPE);m.ic.worldToLocal(m.kafa.localToWorld(a));m.ic.getWorldQuaternion(qa).invert();m.kafa.getWorldQuaternion(qb).premultiply(qa);
  if(tut){m.ic.worldToLocal(m.eller[1].dirsek.localToWorld(q.copy(AVUC)));a.lerp(q,tut);a.y+=.75*sin(PI*tut);m.eller[1].dirsek.getWorldQuaternion(m.sapka.quaternion).premultiply(qa);qb.slerp(m.sapka.quaternion,tut*.75)}
  m.sapka.position.copy(a);m.sapka.position.y+=sapY;m.sapka.quaternion.copy(qb);m.sapka.rotateZ(clamp(sapA.x,-.6,.6)*(1-tut));m.sapka.rotateY(sapY*1.4);
  /* ---- kartopu ---- */
  const h=t-atis;m.top.visible=h>=0&&h<AL+UC&&son<atis;
  if(m.top.visible){
   f.sag.getWorldPosition(elK);
   if(h<AL){m.top.position.copy(elK);m.top.position.y+=.12;m.top.scale.setScalar(max(.01,s(0,AL*.8,h)));q.copy(m.top.position);(m.bas||(m.bas=V())).copy(q)}
   else{const u=(h-AL)/UC,p=m.top.position;m.root.updateWorldMatrix(true,true);p.lerpVectors(m.bas,hedefYer(),u);p.y+=1.5*sin(PI*u);m.top.rotation.set(u*4,u*3,0);m.top.scale.setScalar(1+.15*sin(PI*u));
    if(fx.adet)for(let j=0;j<2;j++)fx.dot(p.x-.1,p.y,p.z,-.4,.2,(Math.random()-.5)*.4,.4,.17,0xe9f8ff,0,1.2)}
  }
  dugmeAc((faz===2||faz===1&&dur<4)&&vurus<3,ist||t-atis<UC+AL+.62)
 }
 /* ---- kamera: Feza ile kardan adam aynı karede ---- */
 let kamAn=0,yan=0;
 function camera(at,eye){
  if(faz<0)return;const dt=clamp(api.t-kamAn,0,.1);kamAn=api.t;kam+=((kilitli?1:0)-kam)*vel(faz<5?1.9:1.3,dt);yan+=((faz>=4?1:0)-yan)*vel(2.2,dt);if(kam<.002)return;
  const oran=innerWidth/innerHeight,uz=clamp(10.2/(oran*.65),14.2,23)+4*yan,zz=z(st.x+4);
  a.set(st.x+4.7+2.6*yan,2.05+.2*(uz-14.2),zz-.4);q.set(st.x+5.5+2.6*yan,3.7+.16*(uz-14.2),zz+uz);at.lerp(a,kam);eye.lerp(q,kam)
 }
 return {enter,exit:temizle,tick,camera,at:dokunus,dokun:dokunus}
});
