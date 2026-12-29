/* Buzlu İskele'nin büyük anı: yolun yanındaki donmuş gölet çatırdar, balina başını uzatır.
   Dokununca kızağın altına yüzer ve onu su sütunuyla yumuşakça kaldırır; bir daha dokununca hoplatır;
   üçüncüde kızağı indirip ışıklı çam çelenginden kemerin altından atlar, kuyruğuyla el sallayıp dalar.
   Hiç dokunulmazsa her adım kendiliğinden gelir. */
'use strict';
(window.NoelEk=window.NoelEk||[]).push(api=>{
 const {T,V,PI,TU,s,mix,clamp,group,mesh,ball,star,bake,light,seed,vel}=Kar,{sin,cos,abs,min,max,sqrt,atan2}=Math,{st,z,fx,audio}=api,Yontu=NoelKizak.Yontu;
 const AD='balina',KUTU=.92;
 let X6=0,DUR=0,MER=0,BX=0,AX=0;               // ev, kızağın durduğu yer, gölet merkezi, kızak ortası, balinanın ilk çıktığı yer
 let faz='uyku',e=0,bitti=false,dokundu=false,taze=false,hop=-9,o1=0,o2=0,kam=0,cx=0,cy=2.4,cu=19,gk=0,gkSon=0,sonY=-9,catSay=0,kurulu=false;
 let kok,gol,su,buz,catlak,parca,balina,sutun,yastik,celenk,ampul,yildizlar,halkalar,ipucu;
 const gizli=[],m4=new T.Matrix4(),q4=new T.Quaternion(),e3=new T.Euler(),p3=V(),b3=V(),bh=V();
 const phong=new T.MeshPhongMaterial({vertexColors:true,specular:0x4a5a80,shininess:30,side:T.DoubleSide});
 /* ---- gölet: buz, açılan su, kenardaki buz parçaları ---- */
 const A=[1.2,-5,6.6,2.6],B=[-1.3,-.9,4.5,3.15],Q0=-3.7;                  // elipsler: merkez x (MER'e göre), q, yarıçaplar
 const kesis=(E,a)=>{                                                    // gölet merkezinden a yönünde elipsin kenarına uzaklık
  const c=cos(a),n=sin(a),dx=-E[0],dq=Q0-E[1],aa=(c/E[2])**2+(n/E[3])**2,bb=dx*c/E[2]**2+dq*n/E[3]**2,cc=(dx/E[2])**2+(dq/E[3])**2-1;
  return (-bb+sqrt(max(0,bb*bb-aa*cc)))/aa
 };
 const duzey=q=>mix(.055,.215,s(-2.35,-2.95,q)),NA=64,NR=9,rA=[],rB=[];
 for(let i=0;i<NA;i++){const a=TU*i/NA,w=1+.035*sin(5*a+1)+.025*sin(9*a);rA.push(kesis(A,a)*w);rB.push(kesis(B,a)*w)}
 const kenar=i=>rA[i]+max(0,rB[i]-rA[i])*o2;
 function kutup(mat){
  const g=new T.BufferGeometry(),n=NA*NR+1,idx=[];
  g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('color',new T.BufferAttribute(new Float32Array(n*3),3));
  const nor=new Float32Array(n*3);for(let i=0;i<n;i++)nor[i*3+1]=1;g.setAttribute('normal',new T.BufferAttribute(nor,3));
  for(let i=0;i<NA;i++){const j=(i+1)%NA;idx.push(0,1+j,1+i);for(let r=0;r<NR-1;r++){const a=1+r*NA+i,b=1+r*NA+j;idx.push(a,b,a+NA,b,b+NA,a+NA)}}
  g.setIndex(idx);const o=new T.Mesh(g,mat);o.frustumCulled=false;o.receiveShadow=true;gol.add(o);return o
 }
 function yay(o,yari,renk,dy){
  const p=o.geometry.attributes.position,c=o.geometry.attributes.color;
  const yaz=(k,x,q,u,a)=>{p.setXYZ(k,x,duzey(q)+dy,z(x)+q);renk(u,a,x,q);c.setXYZ(k,ton.r,ton.g,ton.b)};
  yaz(0,MER,Q0,0,0);
  for(let i=0;i<NA;i++){const a=TU*i/NA,R=yari(i);for(let r=0;r<NR;r++){const u=((r+1)/NR)**.8;yaz(1+r*NA+i,MER+cos(a)*R*u,Q0+sin(a)*R*u,u,a)}}
  p.needsUpdate=c.needsUpdate=true
 }
 const ton=new T.Color(),derin=new T.Color(0x0d5aa6),orta=new T.Color(0x1f8fd0),kiyi=new T.Color(0x8ff0ff),buzA=new T.Color(0x9fd4f5),buzB=new T.Color(0xe4f7ff);
 const suRenk=(u,a,x,q)=>{const w=.5+.5*sin(u*17-api.time*3.4+.8*sin(a*3));ton.copy(derin).lerp(orta,.25+.5*w*u).lerp(kiyi,s(.8,1,u)*.85)};
 const buzRenk=(u,a,x,q)=>ton.copy(buzA).lerp(buzB,clamp(.35+.3*sin(x*1.7+q*2.1)+.3*sin(x*.6-q*1.3)+.4*s(.75,1,u)));
 function golKur(){
  gol=group(kok);
  buz=kutup(new T.MeshPhongMaterial({vertexColors:true,specular:0xaed8ff,shininess:60}));yay(buz,i=>rA[i],buzRenk,0);
  su=kutup(new T.MeshPhongMaterial({vertexColors:true,specular:0x9fe6ff,shininess:70,emissive:0x0a3a66,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));
  // Kıyıdaki kar tümsekleri; yola açılan yerde boşluk kalır.
  const g=group(gol),R=seed(4411);
  for(let i=0;i<NA;i++){
   if(rB[i]>rA[i]-.3)continue;const a=TU*i/NA,r=rA[i]+.12,x=MER+cos(a)*r,q=Q0+sin(a)*r;
   ball(g,i%3?0xe6f3ff:0xcfe2fb,x,.12,z(x)+q,.5+.3*R(),.2+.16*R(),.42+.2*R())
  }
  // Sazlar ve iki küçük lamba direği yerine buz sarkıtlı kütükler: göleti uzaktan belli eder.
  for(const [dx,q] of [[-5.6,-6.9],[7.9,-6.6],[2.6,-7.75]])for(let j=0;j<4;j++){const x=MER+dx+(j-1.5)*.24,h=.8+.5*R();Kar.stick(g,0x6f7f6a,x,.1,z(x)+q,x+.12*(j-1.5),h,z(x)+q,.035,.022);ball(g,0x8a4b32,x+.12*(j-1.5),h,z(x)+q,.07,.2,.07);ball(g,0xf4fbff,x+.12*(j-1.5),h+.18,z(x)+q,.085,.06,.085)}
  bake(g,{cast:false,receive:true});
  // Çatlaklar: merkezden dallanan ince şeritler, uzaklığa göre sıralı; çizim sınırı büyüdükçe ilerler.
  const seg=[],yol=(x,q,a,n,w)=>{for(let j=0;j<n;j++){const L=.55+.35*R(),a2=a+(R()-.5)*1.1,x2=x+cos(a2)*L*1.25,q2=q+sin(a2)*L*.62;
    if(((x2-A[0])/A[2])**2+((q2-A[1])/A[3])**2>.93)return;seg.push([x,q,x2,q2,w*(1-j/n*.6)]);if(R()<.34&&w>.05)yol(x2,q2,a+(R()<.5?-1:1)*.9,3,w*.6);x=x2;q=q2}};
  const ox=AX-MER;for(let i=0;i<9;i++)yol(ox,-4.6,TU*i/9+.2,9,.1);
  seg.sort((a,b)=>Math.hypot(a[0]-ox,(a[1]+4.6)*2)-Math.hypot(b[0]-ox,(b[1]+4.6)*2));
  const v=[],ix=[];for(const [x,q,x2,q2,w] of seg){const L=Math.hypot(x2-x,q2-q),nx=-(q2-q)/L*w,nq=(x2-x)/L*w,k=v.length/3;for(const [X,Q] of [[x+nx,q+nq],[x-nx,q-nq],[x2+nx*.8,q2+nq*.8],[x2-nx*.8,q2-nq*.8]])v.push(MER+X,duzey(Q)+.014,z(MER+X)+Q);ix.push(k,k+1,k+2,k+1,k+3,k+2)}
  const cg=new T.BufferGeometry();cg.setAttribute('position',new T.Float32BufferAttribute(v,3));cg.setIndex(ix);
  catlak=new T.Mesh(cg,new T.MeshBasicMaterial({color:0x1b6fb5,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));gol.add(catlak);
  // Kırılan buz parçaları kenarda yüzer.
  const pg=new T.CylinderGeometry(.82,1,.34,6);parca=new T.InstancedMesh(pg,new T.MeshPhongMaterial({color:0xffffff,specular:0x9fd8ff,shininess:50,flatShading:true}),NA);
  for(let i=0;i<NA;i++)parca.setColorAt(i,ton.set([0xffffff,0xd9f3ff,0xbfe6fb][i%3]));
  parca.frustumCulled=false;parca.receiveShadow=true;gol.add(parca)
 }
 function golTick(){
  const acik=o1>.002;su.visible=parca.visible=acik;if(!acik)return;
  yay(su,i=>kenar(i)*o1,suRenk,.012);
  for(let i=0;i<NA;i++){
   const a=TU*i/NA,h=(i*7%11)/11,R=kenar(i)*o1*(.985-.05*h),x=MER+cos(a)*R,q=Q0+sin(a)*R,b=(.2+.2*h)*s(0,.25,o1),t=api.time;
   // Yolun üstündeki parçalar kapanırken eriyip kaybolur.
   const on=rB[i]>rA[i]?mix(1,s(0,.25,o2),s(-2.9,-2.2,q)):1;
   e3.set(.16*sin(t*2+i),i*1.9,.16*cos(t*1.7+i*2));m4.compose(p3.set(x,duzey(q)+.05+.035*sin(t*2.3+i),z(x)+q),q4.setFromEuler(e3),b3.set(b*1.5,b*.9,b).multiplyScalar(max(.001,on)));parca.setMatrixAt(i,m4)
  }
  parca.instanceMatrix.needsUpdate=true
 }
 /* ---- balina: tek parça, kemikli gövde. Boyu +x'e bakar. ---- */
 const KESIT=[[3.32,.02,.02,.0],[3.24,.5,.62,.0],[3.02,.92,1.14,.0],[2.6,1.28,1.55,.01],[1.9,1.55,1.83,.03],[1,1.64,1.9,.04],[0,1.54,1.76,.05],[-1,1.24,1.4,.1],[-2,.86,.95,.17],[-3,.52,.55,.24],[-3.7,.33,.33,.28],[-4.35,.2,.24,.3]];
 function kesit(x){
  let i=0;while(i<KESIT.length-2&&x<KESIT[i+1][0])i++;
  const a=KESIT[i],b=KESIT[i+1],p=KESIT[max(0,i-1)],n=KESIT[min(KESIT.length-1,i+2)],h=clamp((a[0]-x)/(a[0]-b[0])),r=[];
  for(let k=1;k<4;k++){const m0=i?(b[k]-p[k])/(p[0]-b[0])*(a[0]-b[0]):(b[k]-a[k])*2.2,m1=(n[k]-a[k])/(a[0]-n[0]||1)*(a[0]-b[0]),h2=h*h,h3=h2*h;r.push((2*h3-3*h2+1)*a[k]+(h3-2*h2+h)*m0+(3*h2-2*h3)*b[k]+(h3-h2)*m1)}
  return r
 }
 // Yüzün üstünde nokta: al yandan açı, y yükseklik.
 function yuz(al,y,d=0){let a=0,b=3.6;for(let i=0;i<22;i++){const r=(a+b)/2,x=r*cos(al);if(x>=3.32){b=r;continue}const [ry,rz,c]=kesit(x);((y-c)/ry)**2+(r*sin(al)/rz)**2<1?a=r:b=r}return [(a+d)*cos(al),y,(a+d)*sin(al)]}
 const EKLEM=[['bas',.5],['k1',-.6],['k2',-1.8],['k3',-3],['k4',-3.9]],ORTA=[1.5,0,-1.2,-2.4,-3.5,-4.3];
 function balinaKur(){
  const g=group(kok),NX=52,NC=44,pos=[],col=[],si=[],sw=[],ix=[],ust=new T.Color(0x1f8fdc),sirt=new T.Color(0x1668bd),karin=new T.Color(0xfff4da),oluk=new T.Color(0xe6d3bd),c=new T.Color();
  for(let i=0;i<=NX;i++){
   const u=i/NX,x=mix(3.32,-4.35,u<.2?u*u*2.5+u*.5:u),[ry,rz,cc]=kesit(x);
   for(let j=0;j<NC;j++){
    const a=TU*j/NC,y=sin(a),zz=cos(a);pos.push(x,cc+ry*y,rz*zz);
    const cizgi=mix(-.2,-1.12,s(.6,-3,x)),k=s(cizgi+.07,cizgi-.07,y);
    c.copy(ust).lerp(sirt,s(.1,1,y));if(k>0){const ol=x<2.3&&x>-1.4&&j%4===0?.75:0;c.lerp(ton.copy(karin).lerp(oluk,ol),k)}
    col.push(c.r,c.g,c.b);
    // Komşu iki kemik arasında yumuşak pay: gövde kırılmadan kıvrılır.
    let b=0;while(b<4&&x<ORTA[b+1])b++;const h=s(ORTA[b],ORTA[b+1],x);const KEM=[1,0,2,3,4,5];si.push(KEM[b],KEM[b+1],0,0);sw.push(1-h,h,0,0);
    if(i){const p=(i-1)*NC,q=i*NC,j2=(j+1)%NC;ix.push(p+j,p+j2,q+j,p+j2,q+j2,q+j)}
   }
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(si,4));geo.setAttribute('skinWeight',new T.Float32BufferAttribute(sw,4));geo.setIndex(ix);geo.computeVertexNormals();
  const o=new T.SkinnedMesh(geo,phong),K={},kemik=new T.Bone();kemik.name='kok';const liste=[kemik];
  let on=kemik,onX=0;for(const [ad,x] of EKLEM){const b=new T.Bone();b.name=ad;if(ad==='bas'){b.position.x=x;kemik.add(b)}else{b.position.x=x-onX;on.add(b);on=b;onX=x}K[ad]=b;liste.push(b)}
  o.add(kemik);o.castShadow=true;o.receiveShadow=false;o.frustumCulled=false;g.add(o);g.updateMatrixWorld(true);o.bind(new T.Skeleton(liste));
  /* yüz: baş kemiğine bağlı */
  const bas=group(K.bas,-.5,0,0),f=new Yontu(),gul=[],gx=(al,y,r1,r2,d,renk,n=12,m=7)=>{const [x,yy,zz]=yuz(al,y,d);f.ova(x,yy,zz,r1,r2,.06,renk,n,m,0,PI/2-al)};
  for(let i=-9;i<=9;i++){const u=i/9;gul.push(yuz(u*.66,-.42+.52*u*u,.0))}
  f.tel(gul,t=>.03+.05*sin(PI*t),0x1c2450,7);
  for(const j of [-1,1]){
   gx(j*.8,.02,.22,.13,.0,0xff86a6);
   for(let i=0;i<3;i++){const p=yuz(j*(.95+.13*i),.62-.1*(i%2),-.01);f.ova(...p,.07,.05,.07,0x86e4ff,7,4)}
  }
  // Küçük Noel şapkası, su deliğinin yanında.
  f.sup([[1.75,1.28,-.72,.52,.5],[1.72,1.62,-.8,.46,.44],[1.62,1.98,-.9,.34,.33],[1.42,2.26,-1,.24,.23],[1.14,2.36,-1.08,.15,.15],[.92,2.24,-1.12,.07,.07]],0xe3304c,14);
  for(let i=0;i<13;i++){const a=TU*i/13;f.ova(1.76+.52*cos(a),1.34-.06*cos(a)+.12*sin(a),-.7+.5*sin(a),.17,.16,.17,0xfff8ee,8,5)}
  f.ova(.86,2.16,-1.13,.2,.2,.2,0xffffff,9,6);
  f.ova(1.45,1.66,0,.3,.05,.2,0x12408a,12,5);                                // su deliği
  f.bitir(bas,phong,'yüz',false);
  const gozler=[-1,1].map(j=>{
   const [x,y,zz]=yuz(j*.47,.52,-.05),p=group(bas,x,y,zz);p.rotation.y=PI/2-j*.62;const h=new Yontu();
   h.ova(0,0,0,.31,.37,.1,0x124b9b,16,9);h.ova(0,.01,.035,.275,.335,.1,0xffffff,16,9);h.ova(-.02*j,0,.075,.2,.255,.09,0x1c1838,16,9);h.ova(-.02*j-.06,.1,.155,.075,.09,.03,0xffffff,9,6);h.ova(-.02*j+.07,-.09,.155,.035,.04,.02,0xaef0ff,7,4);
   h.bitir(p,phong,'göz',false);return p});
  /* yüzgeçler ve çatal kuyruk */
  const yassi=(nok,renk,kal)=>{const sh=new T.Shape();sh.moveTo(...nok[0]);for(let i=1;i<nok.length;i+=3)sh.bezierCurveTo(...nok[i],...nok[i+1],...nok[i+2]);const q=new T.ExtrudeGeometry(sh,{depth:kal,bevelEnabled:true,bevelThickness:.09,bevelSize:.09,bevelSegments:3,curveSegments:10});q.translate(0,0,-kal/2);q.rotateX(PI/2);q.userData.temp=true;return q};
  const yuzgec=[-1,1].map(j=>{const p=group(kemik,.75,-.62,j*1.5),g2=group(p);mesh(g2,yassi([[.45,0],[.55,.6],[.3,1.5],[-.45,2],[-.75,2.05],[-.72,1.6],[-.6,1.2],[-.5,.7],[-.5,.3],[-.4,0]],0,.1),0x1b7ccd);if(j<0)g2.rotation.x=PI;bake(g2,{cast:true,receive:false});return p});
  const ku=group(K.k4,-.25,.3,0);mesh(ku,yassi([[.3,0],[.1,.35],[-.1,1.2],[-.95,2.05],[-1.1,2.1],[-1.15,1.95],[-1.1,1.75],[-1.05,1.1],[-.95,.45],[-.55,0],[-.95,-.45],[-1.05,-1.1],[-1.1,-1.75],[-1.15,-1.95],[-1.1,-2.1],[-.95,-2.05],[-.1,-1.2],[.1,-.35],[.3,0]],0,.12),0x1b7ccd);bake(ku,{cast:true,receive:false});
  g.scale.setScalar(KUTU);g.rotation.order='YZX';
  balina={g,K,bas,gozler,yuzgec,o,x:0,y:-5,q:-5,yaw:-PI/2,egim:.8,b:[0,0,0,0,0],yan:0,sis:0}
 }
 /* ---- su sütunu ve kızağın altındaki köpük yastık ---- */
 function sutunKur(){
  const tx=Kar.canvasTexture(128,256,(c,w,h)=>{const R=seed(88);c.fillStyle='#8fe6ff';c.fillRect(0,0,w,h);for(let i=0;i<120;i++){const x=R()*w,y=R()*h,l=30+R()*110;c.fillStyle=i%3?'rgba(255,255,255,.5)':'rgba(30,140,215,.42)';for(const d of [-h,0,h]){c.beginPath();c.ellipse(x,y+d,1.5+R()*3,l/2,0,0,TU);c.fill()}}});
  tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(3,1);
  const pr=[[.5,0],[.42,.12],[.44,.4],[.62,.66],[1.15,.86],[2,.97],[2.5,1]].map(([r,y])=>new T.Vector2(r,y));
  sutun=mesh(kok,new T.LatheGeometry(new T.SplineCurve(pr).getPoints(18),24),new T.MeshLambertMaterial({map:tx,transparent:true,opacity:.86,side:T.DoubleSide,emissive:0x2f7fae,depthWrite:false}));sutun.castShadow=sutun.receiveShadow=false;sutun.renderOrder=3;sutun.frustumCulled=false;
  yastik=new T.InstancedMesh(new T.SphereGeometry(1,10,7),new T.MeshLambertMaterial({color:0xffffff,emissive:0x5a9cc4}),34);for(let i=0;i<34;i++)yastik.setColorAt(i,ton.set(i%3?0xffffff:0xb5efff));yastik.frustumCulled=false;kok.add(yastik);
  // Suya giriş çıkışta yayılan köpük halkaları
  halkalar=Array.from({length:4},()=>{const m=mesh(kok,new T.RingGeometry(.8,1,40),new T.MeshBasicMaterial({color:0xeafcff,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide}));m.rotation.x=-PI/2;m.castShadow=m.receiveShadow=false;m.renderOrder=2;m.visible=false;return {m,t:9,g:1}});
 }
 /* ---- çelenk kemeri: çam dalları, kokina, kar; üstünde sıcak ışıklar ve altın yıldızlar ---- */
 const DAL=84,AMPUL=34,KR=6.35;let dalIx=0;
 function celenkKur(){
  const siz=new Map(),sissiz=m=>{if(!siz.has(m)){const c=m.clone();c.fog=false;siz.set(m,c)}return siz.get(m)};celenk=group(kok);const g=group(celenk),R=seed(2412),yesil=[0x0f7a50,0x1a9562,0x0b6148];
  // Her boğumda aynı sayıda parça var; çizim aralığı kaydırılınca kemer uçtan uca uzar.
  for(let i=0;i<DAL;i++){
   const a=PI*(1-(i+.5)/DAL),x=KR*cos(a),y=KR*sin(a),tx=sin(a),ty=-cos(a);
   ball(g,yesil[i%3],x,y,0,.27,.27,.27,'',Kar.gNub);
   for(let j=0;j<5;j++){const w=TU*j/5+i*1.1,r=.42+.16*R(),n=cos(w)*r,d=sin(w)*r;Kar.stick(g,yesil[(i+j)%3],x,y,0,x+cos(a)*n+tx*.27,y+sin(a)*n+ty*.27,d,.13,.015)}
   const k=i%4===1;ball(g,k?0xe2233f:0xf4fbff,x+cos(a)*.16,y+sin(a)*.16+(k?-.1:.1),k?.38:.1,k?.17:.21,k?.17:.1,k?.17:.2,'',Kar.gNub)
  }
  bake(g,{cast:false,receive:false});celenk.dal=g.children[0];celenk.dal.frustumCulled=false;celenk.dal.material=sissiz(celenk.dal.material);dalIx=celenk.dal.geometry.index.count/DAL;
  ampul=new T.InstancedMesh(new T.SphereGeometry(1,9,7),new T.MeshBasicMaterial({color:0xffffff,fog:false}),AMPUL);for(let i=0;i<AMPUL;i++)ampul.setColorAt(i,ton.set(i%3?0xffd98a:0xfff3cf));ampul.frustumCulled=false;celenk.add(ampul);
  // Dokuz altın yıldız; en büyüğü tepede.
  yildizlar=Array.from({length:9},(_,i)=>{const u=(i+.5)/9,a=PI*(1-u),b=i===4?.85:i%2?.42:.52,o=group(celenk,KR*cos(a),KR*sin(a),.42),y=group(o);star(y,0xff9d12,0,0,-.05,b*1.16,'foil');star(y,0xffdc55,0,0,.05,b);bake(y,{cast:false,receive:false});for(const m of y.children)m.material=sissiz(m.material);const h=light(o,0xffa93a,0,0,-.1,b*6.5,.7);return {o,y,h,u}});
 }
 function celenkTick(){
  // gk: çizilen uç (0..1). Sonunda baştan sona doğru toplanır; aniden kaybolmaz.
  const son=faz==='atla'?0:s(1.7,3,gkSon),t=api.time;celenk.visible=son<.999;if(!celenk.visible){if(faz!=='atla')gk=0;return}
  const q=gkSon,yan=faz==='atla'?0:.07*Math.exp(-3.2*q)*sin(11*q);                 // kemer tamamlanınca bir kez yaylanır
  celenk.position.set(X6-11.7,.05,z(X6-11.7)-8.2);celenk.scale.set(1-yan*.5,1+yan,1);
  const b0=Math.floor(DAL*son),b1=Math.floor(DAL*gk);celenk.dal.geometry.setDrawRange(b0*dalIx,max(0,b1-b0)*dalIx);
  const boy=u=>Kar.pop(clamp((gk*1.18-u)/.16))*(1-s(u-.02,u+.05,son*1.08));
  for(let i=0;i<AMPUL;i++){const u=(i+.5)/AMPUL,a=PI*(1-u),r=KR+(i%2?.2:-.2),k=max(.001,boy(u)*.15*(1+.28*sin(t*4.2+i*2.3)));m4.compose(p3.set(r*cos(a),r*sin(a),.36),q4.identity(),b3.set(k,k*1.15,k));ampul.setMatrixAt(i,m4)}
  ampul.instanceMatrix.needsUpdate=true;
  for(const [i,v] of yildizlar.entries()){const k=boy(v.u);v.o.visible=k>.01;v.o.scale.setScalar(max(.01,k));v.y.rotation.z=.12*sin(t*2+i);v.h.material.opacity=.62+.2*sin(t*3.6+i*1.9)}
 }
 function sutunTick(dt){
  const h=st.y,var_=(faz==='bin'||faz==='in')&&h>.005;sutun.visible=yastik.visible=var_;if(!var_)return;
  balina.o.updateWorldMatrix(true,true);bh.set(1.45-.5,1.55,0);balina.K.bas.localToWorld(bh);
  const y0=max(.05,min(bh.y,h-.35)),t=api.time,x=BX+st.x-DUR,zz=z(BX),g=s(.1,1.1,h);
  sutun.position.set(x,y0-.08,zz);sutun.scale.set((1.05+.45*g)*(1+.04*sin(t*9)),h-y0+.1,.8+.12*g);sutun.material.map.offset.y=-t*1.7%1;
  for(let i=0;i<34;i++){
   const a=i*2.4,r=sqrt((i+.5)/34),b=(.3+.2*((i*5%7)/7))*(.35+.65*g)*max(.01,s(0,.12,h))*(1+.16*sin(t*6+i*1.7));
   m4.compose(p3.set(x+cos(a)*r*3.7,max(.1,h-.24-.22*r*r)+.09*g*sin(t*5+i),zz+.15+sin(a)*r*1.35),q4.identity(),b3.set(b,b*.62,b));yastik.setMatrixAt(i,m4)
  }
  yastik.instanceMatrix.needsUpdate=true;
  // Kenarlardan süzülen damlalar
  for(let j=0;j<fx.adet*2;j++){const a=TU*Math.random();fx.dot(x+cos(a)*3.4,h-.25,zz+.2+sin(a)*1.4,cos(a)*1.1,.4+Math.random(),sin(a)*.6,.7+.4*Math.random(),.12+.12*Math.random(),j%2?0xaeefff:0xffffff,0,5.5)}
 }
 function sicrat(x,q,guc=1,n=46){
  const zz=z(x)+q;for(let j=0;j<n;j++){const a=TU*Math.random(),r=.6+Math.random()*1.1,v=(1.2+2*Math.random())*guc;fx.dot(x+cos(a)*r,.3,zz+sin(a)*r*.6,cos(a)*v,(2.6+3.6*Math.random())*guc,sin(a)*v*.55,.8+.55*Math.random(),(.14+.17*Math.random())*guc,j%3?0xd9f8ff:0xffffff,0,6.2)}
  const h=halkalar.reduce((a,b)=>a.t>b.t?a:b);h.t=0;h.g=guc;h.m.position.set(x,duzey(q)+.05,zz)
 }
 function halkaTick(dt){for(const h of halkalar){h.t+=dt;const u=h.t/1.3;h.m.visible=u<1;if(u<1){const r=(1+2.7*(1-(1-u)**2))*h.g;h.m.scale.set(r,r*.55,1);h.m.material.opacity=.75*(1-u)**1.4}}}
 /* ---- dokun ipucu: bekleme uzarsa balinanın yanında inip kalkan parmak ---- */
 function ipucuKur(){
  const c=document.createElement('style');c.textContent='#balinaParmak{position:absolute;pointer-events:none;left:67%;top:60%;width:calc(9 * var(--r));filter:drop-shadow(0 4px 4px #0b1d4699);opacity:0;transition:opacity .3s;animation:balinaParmak 1s ease-in-out infinite}#balinaParmak.gor{opacity:1}@keyframes balinaParmak{0%,100%{transform:translateY(14%) scale(1.06)}45%{transform:none}}';document.head.appendChild(c);
  ipucu=document.createElement('div');ipucu.id='balinaParmak';ipucu.setAttribute('aria-hidden','true');ipucu.innerHTML=document.querySelector('#parmak')?.innerHTML||'';document.getElementById('oyun').appendChild(ipucu);
  // Basılı tutulan parmağın her kıpırtısı değil, yalnız yeni bir basış sayılır.
  addEventListener('pointerdown',()=>{taze=true},true)
 }
 function yer(){
  const d=api.duraklar.find(q=>q.rol==='buyuk');X6=d.x;DUR=X6-16;MER=X6-13;BX=DUR+1.7;AX=X6-9;return d
 }
 function kur(){
  if(kurulu)return;kurulu=true;kok=group(api.root);golKur();balinaKur();sutunKur();celenkKur();ipucuKur()
 }
 // Gölet olan yerde ön sıradaki çamları ve çitleri yer altına al; çıkışta geri koy.
 function yerAc(){if(gizli.length)return;for(const c of api.kasaba.zemin.children){const x=c.position.x-X6,q=c.position.z-z(c.position.x);if(c.isGroup&&x>-19.3&&x<-5.1&&q<-2.9&&q>-8.2){gizli.push(c);c.position.y-=60}}}
 function yerKapat(){for(const c of gizli)c.position.y+=60;gizli.length=0}
 function sifir(){
  faz='uyku';e=0;bitti=dokundu=taze=false;hop=-9;o1=o2=kam=gk=gkSon=0;sonY=-9;catSay=0;cx=0;
  if(!kurulu)return;balina.g.visible=sutun.visible=yastik.visible=su.visible=parca.visible=celenk.visible=catlak.visible=false;buz.visible=true;for(const h of halkalar){h.t=9;h.m.visible=false}ipucu.classList.remove('gor')
 }
 const gec=f=>{faz=f;e=0;dokundu=false};
 const aktif=()=>faz!=='uyku'&&!bitti;
 function bas(){if(faz==='cik'&&e>1.45||faz==='bin'&&e>1.1)dokundu=true}
 /* ---- balinanın duruşu ---- */
 function poz(w){                                                        // hedefe yumuşakça yaklaş
  const b=balina,k=w.k;b.x+=(w.x-b.x)*k;b.y+=(w.y-b.y)*k;b.q+=(w.q-b.q)*k;b.yaw+=(w.yaw-b.yaw)*k;b.egim+=(w.egim-b.egim)*k;b.yan+=((w.yan||0)-b.yan)*k;for(let i=0;i<5;i++)b.b[i]+=(w.b[i]-b.b[i])*k
 }
 function balinaCiz(t){
  const b=balina,g=b.g;g.position.set(b.x,b.y,z(b.x)+b.q);g.rotation.set(b.yan,b.yaw,b.egim,'YZX');
  EKLEM.forEach(([ad],i)=>{b.K[ad].rotation.z=b.b[i]});
  const sis=1+.07*b.sis;b.K.bas.scale.set(1+.02*b.sis,sis,sis);
  const kirp=(t+.5)%2.7,gul=b.gul||0;for(const p of b.gozler)p.scale.y=max(.08,1-.93*s(0,.06,kirp)*(1-s(.09,.17,kirp)))*(1-.3*gul)
 }
 const HEP=[0,0,0,0,0];
 function yolda(u){const v=clamp(u,-.2,1.2);return atan2(31.6*(1-2*v)*1.02,11.6)}     // atlayış yolunun eğimi
 function tick(time,dt){
  if(api.no!==2||!kurulu)return;
  kok.visible=abs(st.x-MER)<52;if(!kok.visible&&!aktif())return;
  if(faz==='uyku'){
   if(!bitti&&st.x>DUR-6.6){
    // Önceki büyük olay sürüyorsa kızak yavaşlayıp sırasını bekler; gölet geçilip gidilmez.
    if(api.kilitle(AD)){gec('cik');cx=st.x+5.9;balina.x=AX;balina.y=-4.6;balina.q=-5.1;balina.yaw=-PI/2;balina.egim=1.05;balina.b=[-.5,0,0,0,0];balina.yan=0;balina.sis=0;catlak.geometry.setDrawRange(0,0);catlak.visible=true}
    else st.fren=clamp((DUR-st.x)/4,.05,1)
   }
   golTick();return
  }
  e+=dt;const b=balina;
  if(!bitti&&faz!=='son'&&faz!=='el'){st.fren=clamp((DUR-st.x)/3.1,0,1);st.yuksel=0}
  const kv=vel(2.2,dt);let hx=DUR+4.1,hy=2.35,hu=18.6,kh=1;
  if(faz==='cik'){
   /* çatlak → buz açılır → balina süzülerek yükselir, yüzgeç sallar */
   catlak.geometry.setDrawRange(0,Math.floor(catlak.geometry.index.count/6*s(.1,1,e))*6);
   for(const [i,a] of [.12,.42,.72].entries())if(catSay===i&&e>a){catSay++;audio.hit('bes');fx.burst(p3.set(AX+(i-1)*1.1,.35,z(AX)-4.8),9,.6,0)}
   if(catSay===3&&e>1){catSay=4;audio.hit('land');sicrat(AX,-4.8,.85,40)}
   o1=Kar.pop(clamp((e-.95)/.75))*(e>.95?1:0);catlak.visible=e<1.45;
   const r=s(.95,1.7,e),sal=sin(time*2.1);
   poz({k:vel(r?10:20,dt),x:AX,y:mix(-4.6,1.35,r)+.1*sal,q:-5.1,yaw:-PI/2-.28+.1*sin(time*1.3),egim:1.0+.04*sal,yan:.05*sin(time*1.7),b:[-.86+.07*sin(time*2.1-.6),.1,.12,.1,.05]});
   b.gul=s(1.9,2.3,e)*.5;b.sis=s(0,.25,dokundu?1:0);
   ipucu.classList.toggle('gor',e>1.85&&!dokundu);
   if(e>2.2&&dokundu||e>2.6){ipucu.classList.remove('gor');gec('dal');audio.hit('tap')}
  }else if(faz==='dal'){
   /* nefes alır, yarım saniyede süzülerek dalar; buz ancak kızak kalkarken açılır */
   b.sis=1-s(.15,.5,e);b.gul=0;
   const in_=s(.12,.72,e);
   if(e<.76)poz({k:vel(26,dt),x:AX-.6*in_,y:1.4+.25*sin(PI*clamp(e/.24))-6.2*in_,q:-5.1,yaw:-PI/2-.28-.12*in_,egim:1.02-.45*in_,b:[-.84+.34*in_,.1,.11,.08*(1-in_),0]});
   else{b.x=BX;b.q=-1.45;b.yaw=-PI/2;b.egim=.2;b.yan=0;b.y=-3;b.b=[-.05,-.05,-.1,-.1,-.1]}
   if(sonY<0&&e>.36){sonY=0;sicrat(AX,-4.6,.7,26);audio.hit('land')}
   o2=0;
   if(e>.45&&fx.adet){const a=TU*Math.random();fx.dot(BX+3*cos(a),.1,z(BX)+1.6*sin(a),0,2+Math.random(),0,.6,.16,0xd9f8ff,0,5)}
   hx=DUR+3;if(e>.8){gec('bin');audio.hit('oyun',20);audio.hit('lift');api.soz(['zipla'],2)}
  }else if(faz==='bin'){
   /* kızak su sütununun üstünde; dokununca hop */
   if(dokundu&&hop<0){hop=0;dokundu=false;audio.hit('oyun',20);for(let i=0;i<3;i++)fx.burst(p3.set(BX+(i-1)*1.8,st.y-.2,z(BX)+.5),14,1,0)}
   if(hop>=0)hop+=dt;
   const zip=hop>=0?-.75*s(0,.16,hop)*(1-s(.16,.34,hop))+.5*s(.2,.45,hop)*(1-s(.7,1.3,hop)):0;
   st.yuksel=clamp(3.12*s(0,1.0,e)+.13*sin(time*2.4)*s(1,1.5,e)+zip,0,3.5);
   o2=max(o2,s(.02,1.15,st.y));                                            // delik kızağın yüksekliğiyle büyür: kimse suyun üstünde durmaz
   poz({k:vel(9,dt),x:BX+st.x-DUR,y:min(.05,st.y-2.75)+.05*sin(time*2.4),q:-1.45,yaw:-PI/2+.1*sin(time*1.2),egim:.3+.03*sin(time*2.4),b:[-.08+.05*sin(time*2.4),-.08,-.2+.08*sin(time*3.1),-.36+.14*sin(time*3.1-.6),-.42+.24*sin(time*3.1-1.2)]});
   b.gul=.25+.75*(hop>=0?1-s(.6,1.2,hop):0);b.sis=.35+.3*sin(time*9)*.3;
   hx=DUR+2.5;hy=2.95;hu=18.4;
   if(e>1.5&&(dokundu&&hop>.75||e>1.95&&(hop<0||hop>1.1)))gec('in')
  }else if(faz==='in'){
   /* su yavaşça iner, buz kapanır */
   st.yuksel=3.12*(1-s(.1,1.1,e));b.gul=0;
   poz({k:vel(10,dt),x:BX+st.x-DUR,y:min(.05,st.y-2.75)-2.8*s(.05,.6,e),q:-1.45,yaw:-PI/2,egim:.15,b:[0,0,-.1,-.2,-.2]});
   o2=min(o2,clamp((st.y-.3)/2.6)**.6);hx=X6-12;hy=2.9;hu=20;
   if(e>1.12){gec('atla');sonY=-1}
  }else if(faz==='atla'){
   /* göletin bir ucundan öbür ucuna, gövdesi yol boyunca kıvrılarak */
   const S=1.72,u=e/S;o2=min(o2,clamp((st.y-.3)/2.6)**.6);st.yuksel=0;
   b.x=mix(X6-17.4,X6-5.9,u);b.y=-3.3+8.1*4*u*(1-u);b.q=-5.1;b.yaw=-.2;b.yan=.22;b.egim=yolda(u);b.gul=.8*sin(PI*clamp(u));b.sis=0;
   const L=[.05,.1,.17,.24];let on=b.egim;b.b[0]=yolda(u+.07)-b.egim;for(let i=0;i<4;i++){const a=yolda(u-L[i]);b.b[i+1]=a-on;on=a}
   if(sonY<0&&u>.1){sonY=0;sicrat(X6-15.9,-4.9,1.15,60);audio.hit('zip',1)}
   if(sonY===0&&u>.84){sonY=1;sicrat(X6-7.3,-4.9,1.3,80);audio.hit('land');audio.hit('oyun',20)}
   if(u>.12&&u<.85)for(let j=0;j<fx.adet*2;j++)fx.dot(b.x-1.5+3*Math.random(),b.y-1+.8*Math.random(),z(b.x)-5+Math.random(),-.6,.3,.2,.7,.12+.12*Math.random(),j%2?0xaeefff:0xffffff,0,5);
   gk=s(.14,.86,u);gkSon=0;hx=X6-11.7;hy=3;hu=20.4;
   if(u>=1.02){gec('el');sonY=-1;audio.hit('meydan',4,0)}
  }else if(faz==='el'){
   /* kuyruğuyla el sallar, sonra dalar; kızak bu sırada yola koyulur */
   const u=s(0,.5,e)*(1-s(1.7,2.3,e)),w=e*7.5;
   b.x=X6-8.6;b.q=-5.2;b.yaw=-PI/2;b.egim=-PI/2;b.yan=0;b.y=mix(-6.6,-1.35,u);b.gul=0;
   b.b=[0,.02,.06*sin(w),.1,.12+.12*sin(w*.9)];b.sal=.75*sin(w)*s(.2,.6,e);
   if(sonY<0&&e>.12){sonY=0;sicrat(b.x,-5,.55,18)}
   if(sonY===0&&e>2){sonY=1;sicrat(b.x,-5,.6,20)}
   st.fren=s(.1,.9,e);if(e<.45)st.yuksel=0;hx=st.x+5.9;hy=2.6;hu=19;kh=1-s(.3,1.6,e);
   if(e>.45&&!bitti){bitti=true;api.duraklar.find(q=>q.rol==='buyuk').tamam=true;api.birak(AD)}
   if(e>2.45)gec('son')
  }else{kh=0;b.g.visible=false}
  if(faz!=='el')b.sal=0;
  if(faz!=='son'){
   b.g.visible=b.y>-6.5&&!(faz==='cik'&&e<.85);balinaCiz(time);
   b.K.k1.rotation.y=.1*b.sal;b.K.k2.rotation.y=.2*b.sal;b.K.k3.rotation.y=.26*b.sal;b.K.k4.rotation.y=.3*b.sal;
   // Yüzgeçler: selam, denge, atlarken geriye süzülme
   const el=faz==='cik'?s(1.6,2.1,e):faz==='bin'?.5:0,at=faz==='atla'?1:0;
   b.yuzgec[1].rotation.set(mix(.45,-.75-.5*sin(time*7.5),el)+at*.25*sin(time*6),-.25*at,0);b.yuzgec[0].rotation.set(-mix(.45,-.2+.25*sin(time*5),el)-at*.25*sin(time*6),.25*at,0)
  }
  if(gk>0){if(faz!=='atla')gkSon+=dt;celenkTick()}
  golTick();sutunTick(dt);halkaTick(dt);
  if(!cx)cx=hx;cx+=(hx-cx)*kv;cy+=(hy-cy)*kv;cu+=(hu-cu)*kv;kam=kh<1?min(kam,kh):kam+(1-kam)*vel(1.7,dt)
 }
 function camera(at,eye){
  if(api.no!==2||kam<.002)return;const w=kam*kam*(3-2*kam),zz=z(cx)-1.6;
  at.lerp(p3.set(cx,cy,zz),w);eye.lerp(b3.set(cx+.9,cy+2.5,zz+cu),w)
 }
 return {
  enter(d){if(d!==2){sifir();if(kok)kok.visible=false;return}yer();kur();sifir();yerAc()},
  exit(){sifir();yerKapat();if(kok)kok.visible=false},
  tick,camera,
  at(){if(!aktif())return false;bas();return true},
  dokun(){if(!aktif())return false;if(taze){taze=false;bas()}return true},
  get faz(){return faz},get e(){return e}
 }
});
