/* Fezan Noel – Çanlı Köprü, Şekerci Usta, Buz Yelkenlisi ve Kardan Ekspres.
   Dört küçük açık hava kukla sahnesi. +Z seyirci, +X yol yönü, 1 birim = 1 metre. */
(function(){
'use strict';
const T=THREE,F=window.NoelKizak.Yontu,V=T.Vector3;
const {sin,cos,sqrt,PI,min,max,abs,pow,atan2,hypot}=Math,TAU=2*PI;
const k=(v,l=0,h=1)=>min(h,max(l,v)),mix=(a,b,v)=>a+(b-a)*v;
const yum=(a,b,v)=>{v=k((v-a)/(b-a));return v*v*(3-v*2)};
const lac=0x24385d,gece=0x18203e,koyu=0x421d3e,visne=0x910d37,nar=0xdf2243,gel=0xff4e51,pembe=0xff9798,
  bal=0xffc547,sari=0xffe98d,limon=0xfffbc7,incir=0xf29437,tarcin=0xa44331,balta=0x692437,ceviz=0x6d393c,
  krem=0xffedd8,bey=0xfff9eb,kar=0xe6f6ff,buz=0xa7c6f2,beyaz=0xffffff,
  yosun=0x105551,cim=0x13735d,cam=0x0c9c72,nane=0x54d298,deniz=0x03798c,yesil=0x23c9bc,aci=0x66ede2;
const lamba=[0xffefab,0xff6070,0x70ffcf,0xffc534,0x9ce6ff];
const parlak=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,specular:0x2c2426,shininess:27});
const yaldiz=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,specular:0xb67939,shininess:19});
const ince=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,specular:0x121424,shininess:13});
const ip=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
function yer(par,x=0,y=0,z=0,ad=''){
 const o=new T.Group();o.position.set(x,y,z);o.name=ad;par.add(o);return o
}
function ciz(par,ad,fn,mat=parlak,golge=true){
 const f=new F(true);fn(f);return f.bitir(par,mat,ad,golge)
}
function halka(f,x,y,z,w,h,r,c,duz=true,n=18){
 const q=[];
 for(let j=0;j<=n;j++){
  const a=j/n*TAU;
  q.push([x+w*cos(a),duz?y+h*sin(a):y,duz?z:z+h*sin(a)])
 }
 f.tel(q,r,c,6)
}
function halkaY(f,x,z,prof,n=20,bas=1){
 // Düşey döndürme. Profildeki çıkıntı, dudak ve iç duvar aynı örgüde.
 let last;
 for(const [y,r,c] of prof){
  const now=f.xyz.length/3;
  for(let j=0;j<n;j++){
   const a=j*TAU/n;
   f.v(x+sin(a)*r,y,z+cos(a)*r*bas,c,.971+.029*cos(a))
  }
  if(last!==undefined)f.kopru(last,now,n);
  last=now
 }
}
function levha(f,pts,z,d,c,yuz=c,arka=c){
 const v=pts.map(([x,y])=>new T.Vector2(x,y)),a=f.xyz.length/3,n=pts.length;
 for(let h=0;h<2;h++)for(const [x,y] of pts)f.v(x,y,z+(h?.5:-.5)*d,h?yuz:arka);
 for(const [u,q,w] of T.ShapeUtils.triangulateShape(v,[]))f.ind.push(a+u,a+w,a+q,a+u+n,a+q+n,a+w+n);
 const b=f.xyz.length/3;
 for(let h=0;h<2;h++)for(const [x,y] of pts)f.v(x,y,z+(h?.5:-.5)*d,c);
 f.kopru(b,b+n,n)
}
function kalp(f,x,y,z,w,c){
 const pp=[];
 for(let i=0;i<24;i++){
  const a=-TAU*i/24;
  pp.push([x+w*sin(a)**3,y+w*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a)+2)/16])
 }
 levha(f,pp,z,.19*w,c)
}
function rozet(f,x,y,z,r,c){
 f.yildiz(x,y,z,r,c,1,5);
 f.yildiz(x,y,z,r,c,-.7,5)
}
function kurdele(f,x,y,z,w,c,d){
 const q=(a,b,u,r,p,t)=>[x+a*w,y+b*w,z+u*w,r*w,p*w,t];
 for(const e of [-1,1]){
  f.sup([q(0,-.004,0,.078,.09,d),q(.243*e,-.261,-.031,.15,.046,c),q(.312*e,-.552,-.041,.124,.048,c),q(.46*e,-.736,.041,.157,.039,d)],c,7,[1,0,0]);
  f.sup([q(.047*e,.019,.004,.088,.104,d),q(.351*e,.081,.011,.206,.174,c),q(.609*e,.114,.019,.291,.164,c),q(.701*e,.089,.011,.213,.139,c),q(.736*e,.073,-.014,.114,.083,d),q(.737*e,.066,-.024,.008,.024,d)],c,11,[0,1,0]);
  f.ova(x+e*.458*w,y+.069*w,z+.182*w,.178*w,.041*w,.016*w,d,8,4,.111*e)
 }
 f.ova(x,y,z+.13*w,.201*w,.216*w,.186*w,c,10,7);
 f.ova(x-.044*w,y+.181*w,z+.21*w,.099*w,.041*w,.067*w,c===cam?nane:gel,7,4,-.166)
}
function sise(f,x,y,z,r,c){
 f.ova(x,y,z,r,r*1.038,r,c,9,6);
 f.ova(x-r*.302,y+r*.411,z+r*.848,r*.196,r*.301,r*.078,krem,6,4,.433)
}
function dal(f,x,y,z,r,e){
 for(let j=0;j<4;j++){
  const a=(.274+.402*j),u=cos(a)*r*e,v=sin(a)*r;
  f.sup([[x,y,z,.038*r,.06*r],[x+u*.435,y+v*.435,z+.042*r,.184*r,.137*r],[x+u*.772,y+v*.772,z+.036*r,.16*r,.094*r],[x+u,y+v,z,.016*r,.018*r]],j%2?cim:cam,7,[0,0,1])
 }
}
function kokina(f,x,y,z,r){
 for(const e of [-1,1])dal(f,x,y,z,r,e);
 for(const e of [-1,1])sise(f,x+.147*e*r,y+.078*r,z+.074*r,.137*r,nar);
 sise(f,x,y+.244*r,z+.126*r,.148*r,gel)
}
function cikolata(f,x,y,z,h,r){
 // Şeker çubuğunda kopmayan sarmal boya.
 for(let j=0;j<=26;j++){
  const a=f.xyz.length/3;
  for(let i=0;i<12;i++){
   const t=(i+j*.972)*TAU/12;
   const sec=i%6;
   f.v(x+r*sin(t),y+h*j/26,z+r*cos(t),sec<3?bey:sec===3?gel:nar,.931+.069*cos(t))
  }
  if(j)f.kopru(a-12,a,12)
 }
}
function yilbasi(f,x,y,z,r,ek){
 f.kutu(x,y+.144*r,z,.153*r,.286*r,.145*r,.035*r,ceviz);
 for(let m=0;m<3;m++){
  const b=[.093,.325,.543][m]*r+y,wa=r*(.36-.067*m),c=[yosun,cim,cam][m],top=.473*r;
  halkaY(f,x,z,[[b,0,c],[b+.016*r,wa*.914,c],[b+.045*r,wa,c],[b+.121*r,wa*.827,c],[b+top,.01*r,c]],11);
  halkaY(f,x,z,[[b+.129*r,wa*.783,buz],[b+.159*r,wa*.83,kar],[b+.236*r,wa*.609,kar],[b+top+.009*r,.003*r,bey]],11);
  for(let i=0;i<4;i++){
   const a=-1.229+i*.826;
   f.ova(x+sin(a)*wa*.713,b+.179*r+.033*r*sin(i*2.51),z+cos(a)*wa*.708,.084*r,.061*r,.051*r,kar,7,4,0,a);
   if(ek)ek(x+sin(a)*wa*.934,b+.103*r,z+cos(a)*wa*.934,.031*r,(m*3+i)%5)
  }
 }
 rozet(f,x,y+1.041*r,z,.093*r,bal)
}
function benek(f,x,y,z,r){
 f.sup([[x,y,z,.176*r,.172*r],[x,y+.149*r,z,.193*r,.184*r],[x-.034*r,y+.434*r,z,.109*r,.138*r],[x-.038*r,y+.494*r,z,.074*r,.109*r]],krem,9,[1,0,0]);
 const h=y+.379*r;
 halkaY(f,x-.043*r,z,[[h,.101*r,krem],[h+.027*r,.354*r,krem],[h+.069*r,.379*r,nar],[h+.257*r,.299*r,gel],[h+.356*r,.136*r,gel],[h+.377*r,0,gel]],11);
 for(let i=0;i<4;i++){
  const a=-1.16+i*.84;
  f.ova(x-.043*r+sin(a)*.33*r,h+.154*r+sin(i*2.73)*.049*r,z+cos(a)*.34*r,.052*r,.032*r,.032*r,bey,6,4,0,a)
 }
}
function sarkit(f,ek,x1,y1,x2,y2,z,g,n,offset=0){
 const yol=[];
 for(let j=0;j<=n;j++){
  const u=j/n,x=mix(x1,x2,u),y=mix(y1,y2,u)-g*4*u*(1-u);
  const zz=typeof z==='function'?z(x):z;
  yol.push([x,y,zz]);
  if(j&&j<n){
   f.kutu(x,y-.057,zz,.048,.103,.048,.005,lac);
   ek(x,y-.124,zz,.071,(j+offset)%5)
  }
 }
 f.tel(yol,.018,yosun,5)
}
let leke;
function parilti(){
 if(leke)return leke;
 const boy=32,d=new Uint8Array(boy*boy*4);
 for(let i=0;i<boy;i++)for(let j=0;j<boy;j++){
  const r=hypot(i-15.5,j-15.5)/15.5;
  d.set([255,255,255,Math.round(242*k(1-r)**2.85)],4*(i+j*boy))
 }
 leke=new T.DataTexture(d,boy,boy,T.RGBAFormat);
 leke.minFilter=leke.magFilter=T.LinearFilter;leke.needsUpdate=true;
 return leke
}
function isiklar(par){
 const g=new F(),p=new F(),q=new F();
 const ek=(x,y,z,r,j=0)=>{
  const c=lamba[j];
  (j%2===0?g:p).ova(x,y,z,r,r*1.125,r,c,7,5);
  const i=q.xyz.length/3,w=r*4.82;
  for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]])q.v(x+u*w,y+v*w,z+r*.685,c);
  q.ind.push(i,i+1,i+2,i,i+2,i+3)
 };
 function son(){
  const m1=ip.clone(),m2=ip.clone();
  g.bitir(par,m1,'Sarı ve yeşil ampuller',false);
  p.bitir(par,m2,'Kızıl ve nar çiçeği ampuller',false);
  const m=new T.MeshBasicMaterial({vertexColors:true,map:parilti(),transparent:true,depthWrite:false,blending:T.AdditiveBlending});
  const o=q.bitir(par,m,'Işıltı',false),uv=[];
  for(let i=0;i<q.xyz.length;i+=12)uv.push(0,0,1,0,1,1,0,1);
  o.geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  return (t,a)=>{
   const z=sin(t*3.34+.618*a),w=.91+.66*a;
   m1.color.setScalar(w+z*.291);
   m2.color.setScalar(w-z*.291);
   m.opacity=.478+.103*z+.398*a
  }
 }
 return {ek,son}
}
function sevin(par,x,y,z,r){
 const f=new F();rozet(f,0,0,0,1,bal);
 const m=f.bitir(new T.Group(),ip,'',false);
 const count=17,o=new T.InstancedMesh(m.geometry,ip,count);
 o.name='Dönen yıldız konfetileri';
 o.instanceMatrix.setUsage(T.DynamicDrawUsage);o.boundingSphere=new T.Sphere(new V(x,y,z),r*2.43);par.add(o);
 const piv=new T.Object3D(),cl=new T.Color();
 for(let j=0;j<count;j++)o.setColorAt(j,cl.setHex([sari,limon,kar][j%3]));
 return (t,a)=>{
  o.visible=a>.012;if(!o.visible)return;
  for(let j=0;j<count;j++){
   const q=j*2.399+.683*t,d=(t*.772+j*.618)%1,h=sin(d*PI);
   piv.position.set(x+(1.085+d*.712)*r*cos(q),y+sin(q)*r*.728+.839*d*r,z+.167*cos(q*4));
   piv.rotation.set(0,.6*sin(q),q+1.17*t);
   piv.scale.setScalar((.077+.048*(j%3))*h*a);
   piv.updateMatrix();o.setMatrixAt(j,piv.matrix)
  }
  o.instanceMatrix.needsUpdate=true
 }
}

// Üst üste dokunuşlarda ilk selam, ikincisiyle kesilmeden tamamlanır.
const ve=(a,b)=>a+b*(1-a);
const vur=r=>r<1.58?sin(10.27*r)*Math.exp(-2.439*r)*(1-yum(1.1,1.58,r)):0;
function dalga(t,sure,zirve=.35){
 if(t<=0||t>=sure)return 0;
 return yum(0,sure*zirve,t)*(1-yum(sure*zirve,sure,t))
}
function canSahnesi(root,ek){
 const ziller=[];
 ciz(root,'Çanlı Köprü',f=>{
  for(const e of [-1,1]){
   const x=2.46*e;
   f.kutu(x,.316,0,.996,.663,1.187,.104,lac);
   f.kutu(x,.66,0,.914,.122,1.042,.037,bal);
   f.kutu(x,2.911,0,.631,4.691,.715,.065,visne);
   f.kutu(x,2.807,.357,.483,3.926,.123,.041,nar);
   f.kutu(x,2.849,.434,.296,3.678,.051,.023,ceviz);
   for(const q of [-1,1])f.kutu(x+q*.211,2.864,.455,.048,3.789,.052,.019,bal);
   cikolata(f,x,1.169,.449,2.967,.143);
   for(const y of [.809,1.124,4.215,4.611]){
    f.kutu(x,y,.029,.824,.171,.918,.031,y===4.215||y===1.124?bal:cam);
    f.kutu(x,y+.077,.046,.831,.043,.925,.021,krem)
   }
   f.ova(x,.173,.554,.713,.198,.641,kar,11,6);
   f.tel([[x,3.829,.119],[2.11*e,4.256,.113],[1.522*e,4.602,.112],[.791*e,4.711,.109]],.125,tarcin,8,11);
   f.tel([[x,3.829,.243],[2.11*e,4.256,.241],[1.522*e,4.602,.241],[.791*e,4.711,.239]],.031,bal,6,11);
   kokina(f,x,4.377,.579,.502);
   yilbasi(f,e*2.548,.141,.751,e>0?1.643:1.919,ek);
   benek(f,e*1.878,.068,1.072,.882);
   benek(f,e*2.196,.037,1.158,.639);
   f.ova(2.112*e,.029,1.169,.602,.085,.35,kar,9,5)
  }
  f.kutu(0,4.819,.116,5.75,.332,.894,.074,ceviz);
  f.kutu(0,4.885,.502,5.89,.218,.374,.039,nar);
  f.kutu(0,4.767,.645,5.94,.063,.133,.027,bal);
  levha(f,[[-2.99,4.961],[2.99,4.961],[.047,6.373],[-.047,6.373]],0,1.441,lac,deniz);
  for(const e of [-1,1]){
   const a=-e*.455;
   f.kutu(e*1.565,5.762,0,3.671,.277,1.941,.061,visne,a);
   f.kutu(e*1.577,5.628,.97,3.739,.132,.122,.038,tarcin,a);
   f.kutu(e*1.594,5.701,1.016,3.706,.064,.104,.031,bal,a);
   f.kutu(e*1.556,5.944,0,3.845,.232,2.047,.114,kar,a);
   for(let j=0;j<8;j++){
    const x=(.145+j*.404)*e,y=6.684-.492*abs(x);
    f.ova(x,y-.137+.051*sin(j*3.56),.991,.331,.13+.044*cos(j*2.703),.17,kar,8,5,a);
    ek(x,y-.391,1.066,.074,(j+1)%5)
   }
  }
  for(let j=-3;j<=3;j++)f.kutu(.482*j,5.442-.138*abs(j),.742,.054,.766-.21*abs(j),.057,.026,0x199698);
  f.ova(0,6.492,-.007,.504,.277,1.062,kar,11,7);
  f.ova(0,5.591,.857,.674,.671,.193,visne,22,8);
  f.ova(0,5.591,1.011,.606,.61,.123,bal,20,8);
  f.ova(0,5.591,1.059,.515,.516,.149,krem,24,11);
  for(let n=0;n<12;n++){
   const a=n*PI/6;
   f.ova(.425*sin(a),5.591+.426*cos(a),1.164,.018,n%3?.033:.057,.026,ceviz,7,4,-a)
  }
  f.tel([[0,6.273,.814],[0,6.98,.814]],.049,bal,8);
  rozet(f,0,6.98,.818,.523,bal);
  rozet(f,0,6.984,.999,.219,sari);
  // Müzik kutusunun gövdesinde iki karlı cam pencere.
  for(const e of [-1,1]){
   f.yildiz(e*1.012,5.348,.81,.191,sari,1,5,.162*e);
   f.yildiz(e*1.391,5.181,.802,.089,bal,1,4,.228);
   f.ova(e*1.754,5.134,.794,.069,.069,.043,nane,7,5)
  }
 });
 for(const e of [-1,1]){
  const kol=yer(root,e*1.016,4.796,.756,'Çan');
  const maden=yaldiz.clone();maden.emissive.setHex(0xffa32e);
  ciz(kol,'Altın döküm',f=>{
   halka(f,0,-.146,0,.123,.194,.051,incir);
   halkaY(f,0,0,[
    [-.41,.093,tarcin],[-.61,.307,tarcin],[-1.199,.379,tarcin],[-1.677,.694,balta],
    [-1.737,.742,tarcin],[-1.737,.827,bal],[-1.698,.861,sari],[-1.621,.854,bal],
    [-1.572,.781,incir],[-1.527,.759,bal],[-1.424,.689,sari],
    [-1.391,.667,incir],[-1.346,.651,tarcin],[-1.304,.62,bal],[-1.235,.583,bal],
    [-.866,.51,incir],[-.756,.509,bal],[-.673,.491,sari],[-.556,.404,bal],
    [-.472,.317,incir],[-.404,.211,tarcin],[-.341,.213,bal],[-.311,.169,sari],[-.311,.017,bal]
   ],24);
   for(let j=-2;j<=2;j++){
    const a=j*.618,w=j===0?.223:.082;
    f.yildiz(.568*sin(a),-1.032,.572*cos(a),w,tarcin,1,j?4:5,0,a);
    f.yildiz(.595*sin(a),-1.03,.604*cos(a),w*.813,j?limon:visne,1,j?4:5,0,a)
   }
   for(let j=-4;j<=4;j++){
    const a=j*.373;
    f.ova(.63*sin(a),-1.318,.63*cos(a),.028,.028,.027,nar,6,4)
   }
  },maden);
  ciz(kol,'Kadife fiyonk',f=>{
   kurdele(f,0,-.383,.481,.713,nar,visne);
   f.ova(0,-.38,.713,.101,.128,.077,bal,9,6);
   kalp(f,0,-.363,.788,.06,visne)
  });
  const tok=yer(kol,0,-.715,0);
  ciz(tok,'Çan tokmağı',f=>{
   f.tel([[0,0,0],[0,-1.045,0]],.046,tarcin,7);
   f.ova(0,-1.092,0,.187,.195,.187,t=>t<-.51?incir:t<0?bal:sari,13,8)
  },yaldiz);
  const tin=yer(root,e*1.969,3.574,1.706,'Çınlama');
  ciz(tin,'Çanın altın sesi',f=>{
   for(const j of [-1,0,1]){
    const c=cos(.794*j)*e,v=sin(.794*j);
    f.tel([[c*.21,v*.21,0],[c*.342,v*.342,0],[c*.524,v*.524,0]],z=>.026+.023*sin(PI*z),j?sari:limon,6);
    f.ova(c*.524,v*.524,0,.027,.026,.026,sari,6,4)
   }
  },ip,false);
  ziller.push({kol,tok,e,tin,maden})
 }
 const akrep=yer(root,0,5.591,1.223),yelkovan=yer(root,0,5.591,1.272);
 ciz(akrep,'Akrep',f=>{f.kutu(0,.125,0,.071,.351,.057,.031,deniz);f.ova(0,.254,0,.062,.066,.042,deniz,7,5)});
 ciz(yelkovan,'Yelkovan',f=>{f.kutu(0,.175,0,.051,.452,.039,.019,nar);f.ova(0,0,.02,.082,.082,.046,bal,9,5)});
 return(t,a,u,p,rit)=>{
  akrep.rotation.z=.933-.314*u;yelkovan.rotation.z=-.237-t*.118-u*1.809;
  for(const {kol,tok,e,tin,maden} of ziller){
   const q=t*4.438+e*.368,r=rit[e<0?0:1];
   const sinyal=dalga(r,.47,.265),ses=vur(r)+vur(rit[e<0?2:3]);
   kol.rotation.z=.037*e+(.139+.015*a)*(1-.76*sinyal)*sin(q)+e*.352*ses;
   kol.rotation.x=-.133+.056*sin(t*3.626+.733*e)-.087*sinyal;
   tok.rotation.z=(.249+.064*a)*sin(q-1.899)-.332*ses*e;
   maden.emissiveIntensity=.654*sinyal;
   tin.visible=sinyal>.004;tin.scale.setScalar(1.166*sqrt(sinyal));
   tin.position.x=e*(1.931+.139*sinyal)
  }

 }
}

const cik=0x743430,kek=0xa84d25,tar=0xcd6b2a,hamur=0xe48a3e,seker=0xffb565,cilek=0xf3587c;
function dolgu(f,x,y,z,w,h,r,c,ar=20){
 // Önü hafif kabarık, kenarı kızarmış kurabiye.
 let last;
 for(const [t,s,u] of [[-.99,.009,kek],[-.985,.871,kek],[-.793,.957,kek],[-.462,1,kek],[.314,1,kek],[.584,.972,tar],[.813,.911,hamur],[.921,.799,c],[.984,.593,c],[1,.006,c]]){
  const now=f.xyz.length/3;
  for(let j=0;j<ar;j++){
   const a=j*TAU/ar;
   f.v(x+w*s*cos(a),y+h*s*sin(a),z+r*t,u,.98+.124*sin(a))
  }
  if(last!==undefined)f.kopru(last,now,ar);
  last=now
 }
}
function bonbon(f,x,y,z,r,c){
 f.ova(x,y,z,r,r,.797*r,c,11,6);
 f.ova(x-r*.31,y+r*.316,z+r*.682,.234*r,.279*r,.075*r,krem,7,4,-.628)
}
function boncuk(f,e,x,y,z,w){
 const c=0x362137;
 f.ova(x,y,z,w,w*1.17,.322*w,c,13,8);
 f.ova(x+.036*e*w,y-.043*w,z+.161*w,.882*w,.989*w,.288*w,0x241526,11,7);
 f.ova(x-.216*w,y+.357*w,z+.406*w,.301*w,.296*w,.097*w,bey,8,6);
 f.ova(x+.373*w,y-.261*w,z+.391*w,.137*w,.128*w,.074*w,bey,6,4)
}
function lolipop(f,x,y,z,w,acs=0){
 const g=sin(acs),h=cos(acs);
 f.tel([[x-.71*g*w,y-.71*h*w,z],[x-2.312*g*w,y-2.312*h*w,z]],.102*w,krem,7);
 f.ova(x,y,z,w,w,.345*w,krem,18,9);
 const pp=[];
 for(let j=0;j<=69;j++){
  const t=TAU*j/29+.215,r=.097+j*.012;
  pp.push([x+r*w*cos(t),y+r*w*sin(t),z+w*.338*sqrt(max(.01,1-r*r))])
 }
 f.tel(pp,w*.106,nar,7)
}
function pasta(f,x,y,z,r,h,renk,krema,ek){
 const yy=y+h;
 halkaY(f,x,z,[
 [y,.813*r,cik],[y+.041,r,cik],[y+h*.139,r,renk],[y+h*.388,r,renk],[y+h*.41,r*1.009,krema],[y+h*.526,r*1.009,krema],
 [y+h*.548,r,renk],[yy-.137,r,renk],[yy-.109,r,krema],[yy-.041,r*1.018,krema],[yy,r*.974,krema],[yy,.001,krema]
 ],27);
 const n=90;
 let last;
 for(let u=0;u<4;u++){
  const now=f.xyz.length/3;
  for(let j=0;j<n;j++){
   const a=j*TAU/n,rho=(1.012+.024*sin(u/3*PI))*r;
   const m=.125+.061*cos(a*11)+.056*sin(a*17)+.023*sin(3*a);
   f.v(x+sin(a)*rho,yy-.055-(u/3)*m,z+cos(a)*rho,krema,.899+.097*cos(u*.79))
  }
  if(last!==undefined)f.kopru(now,last,n);
  last=now
 }
 const N=r>1?24:r>.69?18:13;
 for(let j=0;j<N;j++){
  const a=j*TAU/N,u=sin(a),v=cos(a);
  const boy=r>1?.11:.083;
  f.ova(x+u*r*.948,yy+.027,z+v*r*.948,boy,.067,boy,krema,8,5,0,a);
  if(v<-.43)continue;
  if(j%2===0){
   f.yildiz(x+u*r*1.014,y+h*.302,z+v*r*1.014,.116,bal,1,5,0,a)
  }else ek(x+u*r*.939,yy+.131,z+v*r*.939,boy*.791,(j+4)%5)
 }
}
function ustaSahnesi(root,ek){
 const ocak=1.079;
 ciz(root,'Üç katlı pasta',f=>{
  f.ova(ocak,.078,0,1.797,.167,1.374,kar,21,8);
  halkaY(f,ocak,0,[[.113,.788,yosun],[.177,1.135,cam],[.231,1.376,yesil],[.299,1.415,sari],[.357,1.416,bal],[.359,.017,yesil]],32);
  pasta(f,ocak,.358,0,1.249,.763,0x7e3835,krem,ek);
  pasta(f,ocak,1.121,0,.952,.662,cilek,0xfff1d9,ek);
  pasta(f,ocak,1.783,0,.651,.554,0xd68839,0xffc4da,ek);
  lolipop(f,ocak+.398,2.966,-.152,.453,.265);
  lolipop(f,ocak-.341,2.791,.147,.332,-.351);
  for(let j=0;j<4;j++){
   const a=-1.354+.817*j;
   const x=ocak+.497*sin(a),z=.396*cos(a);
   bonbon(f,x,2.431,z,.136,j%2===0?nar:gel);
   f.tel([[x,2.498,z],[x+.06,2.577,z-.028],[x+.027,2.643,z-.085]],.017,cim,5,6)
  }
  kalp(f,ocak,1.394,1.003,.227,visne);
  kalp(f,ocak,1.396,1.053,.157,krem);
  for(const e of [-1,1]){
   f.ova(ocak+e*1.064,.141,.764,.51,.182,.536,kar,9,6);
   for(let j=0;j<2;j++){
    const tx=ocak+e*(1.136+j*.177),ty=.176+j*.154,tz=.858-j*.27;
    dolgu(f,tx,ty,tz,.207,.217,.071,hamur,12);
    f.yildiz(tx,ty,tz+.081,.131,bey,1,5,.345+j)
   }
  }
 });
 const baba=yer(root,-1.335,0,.289,'Şekerci Usta'),g=yer(baba,0,1.013,0),kafa=yer(g,0,1.562,0,'Şef');
 const ks=[-1,1];
 for(const e of ks)ciz(baba,'Kıtır ayaklar '+e,f=>{
  const x=e*.389;
  f.sup([[x,.026,0,.284,.213],[x,.065,0,.328,.266],[x,.267,0,.319,.259],[x*.846,.547,0,.303,.233],[x*.684,.856,0,.294,.227],[x*.365,1.114,0,.2,.196]],kek,13,[1,0,0]);
  dolgu(f,x,.362,.024,.286,.446,.235,tar);
  const iz=[];
  for(let j=0;j<=13;j++){
   const u=(j/13-.5)*.493;
   iz.push([x+u,.311+.041*sin(29*u),.266-.121*(u/.246)**2])
  }
  f.tel(iz,.036,krem,7);
  f.ova(x,.094,-.151,.407,.114,.34,kar,9,5);
  f.ova(x,.114,.186,.283,.124,.131,tar,9,6)
 });
 ciz(g,'Fırın ustasının önlüğü',f=>{
  dolgu(f,0,.143,-.021,.749,.74,.336,hamur,22);
  dolgu(f,0,.488,.004,.655,.565,.306,hamur,20);
  f.tel([[-.596,.199,.224],[-.463,-.124,.278],[0,-.251,.32],[.436,-.126,.278],[.596,.199,.224]],.046,bey,7,16);
  for(let j=0;j<3;j++)bonbon(f,0,.439-j*.261,.33,.104,[nar,yesil,nar][j]);
  kurdele(f,0,.796,.362,.596,cam,yosun);
  bonbon(f,0,.778,.556,.084,bal)
 });
 const arms=[];
 for(const e of ks){
  const a=yer(g,.512*e,.559,-.087,'Sallanan kol');
  ciz(a,'Şekerli el',f=>{
   const p=[[0,0,0,.241,.177,kek],[e*.249,0,0,.292,.209,kek],[e*.596,.013,.009,.239,.204,tar],[e*.831,.061,.061,.303,.216,hamur],[e*.986,.111,.044,.239,.191,tar],[e*1.146,.131,.019,.162,.136,kek],[e*1.199,.149,0,.019,.004,kek]];
   f.sup(p,kek,14,[0,1,0]);
   f.ova(.829*e,.273,.007,.147,.174,.137,tar,11,8,-.617*e);
   const icing=[];
   for(let j=0;j<=13;j++){
    const v=(j/13-.5)*.413;
    icing.push([e*(.537+.039*sin(v*38)),v+.026,.214-.101*(v/.216)**2])
   }
   f.tel(icing,.037,bey,7);
   f.yildiz(e*.896,.076,.275,.139,krem,1,5,.17*e)
  });
  arms.push({a,e})
 }
 ciz(kafa,'Zencefilli yüz',f=>{
  dolgu(f,0,0,0,.839,.812,.315,hamur,29);
  const ice=[];
  for(let j=0;j<=38;j++){
   const a=j*TAU/38;
   ice.push([.717*cos(a),.675*sin(a),.287])
  }
  f.tel(ice,.029,krem,6);
  for(const e of ks){
   f.ova(.449*e,-.113,.302,.134,.092,.024,0xf56d57,12,6);
   for(let j=0;j<3;j++)f.ova((.395+.062*j)*e,-.112+.018*sin(3.42*j+1),.327,.013,.014,.008,bey,6,4);
   f.tel([[.174*e,.301,.321],[.284*e,.348,.326],[.367*e,.309,.318]],.03,cik,7,8)
  }
  f.ova(0,-.288,.314,.299,.179,.039,cik,16,7);
  f.ova(0,-.367,.346,.148,.061,.021,pembe,11,6);
  f.tel([[-.376,-.167,.337],[-.22,-.209,.361],[0,-.217,.364],[.226,-.194,.36],[.369,-.143,.331]],.037,bey,8,14);
  f.ova(0,-.131,.312,.239,.057,.022,hamur,11,6);
  bonbon(f,0,-.049,.337,.094,nar);
 });
 const regards=yer(kafa,0,.095,.327);
 ciz(regards,'Vişne gözler',f=>{
  for(const e of ks)boncuk(f,e,e*.296,0,0,.107)
 },parlak,false);
 const bere=yer(kafa,0,.525,-.045);
 ciz(bere,'Krem şanti şapkası',f=>{
  f.kutu(0,.191,0,1.319,.387,.75,.125,krem);
  f.kutu(0,.074,.011,1.349,.187,.774,.069,cam);
  f.kutu(0,.015,.031,1.352,.036,.773,.016,bal);
  for(let j=-2;j<=2;j++){
   const r=.36-.046*abs(j);
   f.ova(j*.261,.509-.043*abs(j),0,r,.339-.053*abs(j),.387,krem,12,7);
   f.ova(j*.244,.427-.035*abs(j),.171,r*.902,.266-.039*abs(j),.239,bey,11,7)
  }
  f.ova(0,.657,.046,.443,.342,.389,bey,14,7);
  kokina(f,.357,.084,.46,.267);
  rozet(f,-.028,.084,.447,.144,bal)
 });
 return (t,a,u,p,rit)=>{
  const q=sin(t*4.422),b=sin(t*6.242);
  g.rotation.z=.042*q+a*.068*b;
  g.position.y=1.013+.031*q+a*.079*pow(max(0,b),2);
  g.rotation.y=.422*(u-.5);
  kafa.rotation.z=-.128*q+.079-.111*a*b;
  kafa.rotation.y=.648*(u-.5);
  // Şapkaya hafif bir sıçrama, ardından ikinci bir küçük sekme.
  const sol=dalga(rit[0],.629,.446),sag=dalga(rit[1],.629,.446);
  const zipla=ve(sol,sag),sekme=ve(dalga(rit[0]-.593,.19),dalga(rit[1]-.593,.19));
  bere.rotation.z=.092+.036*cos(t*4.422)+.358*(sol-sag);
  bere.position.y=.525+.73*zipla+.131*sekme;
  bere.scale.y=1+.06*zipla-.081*sekme;
  kafa.rotation.x=-.106*zipla;
  regards.scale.y=.051+.949*yum(.019,.092,abs((t+.341)%3.43-.244));
  for(const {a:o,e} of arms){
   o.rotation.z=e===-1?-.748-(.292+.109*a)*b:.082+.211*q+a*.653;
   o.rotation.y=-e*(.081+.149*cos(t*3.784));
   o.rotation.x=.233*b+.107*e
  }
 }
}

function kutuHediye(f,x,y,z,w,h,d,c,b,m=0){
 f.kutu(x,y+h*.449,z,w,h*.893,d,.039,c);
 f.kutu(x,y+h*.861,z,w*1.055,h*.202,d*1.048,.027,c);
 f.kutu(x,y+h*.488,z,w*.154,h*1.001,d*1.092,.013,b);
 f.kutu(x,y+h*.488,z,w*1.082,h*1.001,d*.159,.014,b);
 for(const e of [-1,1]){
  f.ova(x+e*.144*w,y+h+.064,z,.192*w,.085,.106*w,b,9,6,e*.386);
  if(m===1)f.yildiz(x+.284*w*e,y+.488*h,z+.508*d,w*.11,b,1,5,.154*e);
  if(m===2)kalp(f,x+.271*w*e,y+.498*h,z+.518*d,w*.107,b)
 }
 f.ova(x,y+h+.054,z,w*.093,.092,w*.112,b,8,6)
}
function tekne(f,ek){
 // Omurga, ahşap kaplama, borda kuşakları, kesintisiz bir pruva.
 const kesit=[
  [-3.726,.761,1.696,.36],[-3.52,.537,1.611,.713],[-3.297,.381,1.443,.826],
  [-2.716,.246,1.346,.887],[-1.744,.226,1.319,.916],[0,.226,1.312,.937],
  [1.588,.231,1.337,.909],[2.651,.321,1.359,.747],[3.216,.524,1.51,.532],
  [3.586,.862,1.723,.316],[3.846,1.217,1.946,.133],[4.025,1.776,2.191,.043]
 ];
 const boya=[
  [0,.167,gece],[.093,.53,lac],[.192,.711,deniz],[.268,.795,deniz],[.278,.811,incir],[.324,.858,sari],
  [.331,.826,ceviz],[.411,.898,tarcin],[.487,.911,tarcin],[.493,.897,ceviz],[.516,.917,tarcin],
  [.635,.944,0xc16333],[.641,.919,ceviz],[.656,.944,tarcin],[.799,.988,tarcin],
  [.806,1,visne],[.86,1,nar],[.867,1.017,incir],[.889,1.011,bal],[.9,1,ceviz],[.978,.994,balta],[1,1.021,tarcin]
 ];
 let last;
 for(const [x,taban,ust,span] of kesit){
  const st=f.xyz.length/3;
  for(const [h,w,c] of boya)f.v(x,mix(taban,ust,h),span*w,c);
  for(let j=boya.length-1;j>=0;j--){
   const [h,w,c]=boya[j];
   f.v(x,mix(taban,ust,h),-span*w,c)
  }
  if(last!==undefined)f.kopru(last,st,boya.length*2);
  last=st
 }
 for(const [x,b,h,w] of [kesit[0],kesit[kesit.length-1]]){
  f.kutu(x,(b+h)/2,0,.073,h-b,w*1.61,.031,tarcin)
 }
 for(const e of [-1,1]){
  const xz=kesit.map(([x,b,y,r])=>[x,y+.017,r*e]);
  f.tel(xz,.092,ceviz,8);
  f.tel(xz.map(([x,y,z])=>[x,y+.07,z]),.046,bal,7);
  // Patenlerin iki ucunda karın üstünden kalkan pirinç kıvrımlar.
  const v=e*.596;
  f.tel([[-3.418,.623,v],[-3.391,.374,v],[-3.067,.156,v],[-2.787,.095,v],[-1.598,.081,v],[0,.083,v],[1.776,.083,v],[2.659,.111,v],[3.252,.384,v],[3.489,.799,v],[3.37,.957,v],[3.231,.926,v]],.068,bal,8,24);
  for(let j=0;j<4;j++){
   const x=-2.674+j*1.668;
   f.kutu(x,.346,v,.157,.521,.123,.038,deniz,j%2?.203:-.193)
  }
 }
 f.kutu(-.054,1.31,0,5.695,.113,1.698,.053,0xe69a51);
 for(let m=-2;m<=2;m++)f.kutu(0,1.372,m*.293,5.604,.019,.269,.006,m%2?incir:0xe89c5a);
 for(let j=0;j<6;j++){
  const x=-2.36+j*.846;
  const w=.887-.105*pow(abs(x)/2.5,3),y=.891+.051*abs(x);
  f.ova(x,y,w,.225,.235,.155,ceviz,15,7);
  f.ova(x,y,w+.041,.199,.204,.136,bal,15,7);
  f.ova(x,y,w+.083,.15,.151,.144,limon,13,7);
  f.kutu(x,y,w+.229,.026,.264,.022,.01,incir);
  f.kutu(x,y,w+.229,.261,.025,.022,.01,incir);
  if(j<5)f.yildiz(x+.42,.943,w+.048,.094,bal,1,4,.179)
 }
 f.tel([[3.733,1.441,0],[3.979,1.91,0],[4.071,2.254,0],[3.944,2.477,0],[3.729,2.441,0],[3.68,2.271,0],[3.81,2.226,0]],.083,bal,9,16);
 f.ova(3.797,2.207,0,.147,.152,.131,nar,9,6);
 rozet(f,3.84,2.443,.193,.217,sari);
 f.tel([[-3.494,1.442,.031],[-3.713,2.023,.031]],.062,ceviz,7);
 f.ova(-3.716,2.06,.028,.091,.092,.091,bal,9,5);
 // Güverteye asılı can simidi ve çapa.
 halka(f,-3.131,1.184,.898,.292,.292,.087,krem,true,28);
 for(let j=0;j<4;j++){
  const a=j*PI/2;
  const ek=[];for(let i=-2;i<=2;i++)ek.push([-3.131+.292*sin(a+i*.147),1.184+.292*cos(a+i*.147),.898]);f.tel(ek,.102,nar,10)
 }
 const ax=2.686;
 f.tel([[ax,1.369,.708],[ax,1.366,.972]],.038,bal,6);
 halka(f,ax,1.303,.914,.091,.089,.036,bal);
 f.tel([[ax,1.244,.901],[ax,.663,.857]],.05,sari,7);
 f.tel([[ax-.211,1.1,.906],[ax+.217,1.1,.906]],.045,sari,7);
 f.tel([[ax-.283,.912,.891],[ax-.192,.747,.884],[ax,.685,.871],[ax+.19,.759,.865],[ax+.282,.921,.85]],.053,bal,8,11);
 for(let j=0;j<8;j++){
  const x=-2.673+j*.749,y=1.626+.04*x*x;
  f.kutu(x,(1.341+y)/2,-.751,.082,y-1.354,.082,.038,ceviz);
  f.ova(x,y,-.751,.079,.077,.077,bal,8,5)
 }
 f.tel([[-3.492,1.786,-.294],[-2.641,1.914,-.751],[0,1.637,-.777],[2.565,1.912,-.748],[3.772,2.167,-.194]],.038,bal,6,17);
 const ustKorkuluk=x=>1.079-.174*pow(abs(x)/2.993,3)-.206*pow(k((x-2.39)/.747),1.26);
 sarkit(f,ek,-2.868,1.734,-.661,1.733,ustKorkuluk,.11,8,0);
 sarkit(f,ek,-.65,1.733,1.157,1.731,ustKorkuluk,.11,7,2);
 sarkit(f,ek,1.154,1.736,3.132,1.826,ustKorkuluk,.118,8,1);
 for(const x of [-2.863,-.659,1.154,3.132]){
  const z=ustKorkuluk(x);
  f.kutu(x,x>3?1.644:1.513,z,.072,x>3?.386:.469,.075,.027,ceviz);
  f.kutu(x,x>3?1.501:1.365,z-.128,.073,.079,.29,.029,ceviz);
  f.ova(x,x>3?1.84:1.746,z,.058,.055,.058,bal,7,4)
 }
 f.kutu(-1.842,1.539,.426,.112,.421,.093,.033,ceviz);
 f.tel([[-1.842,1.743,.383],[-1.842,1.743,.572]],.064,tarcin,7);
 kutuHediye(f,-1.021,1.376,-.088,.715,.547,.736,cam,bal,1);
 kutuHediye(f,-.236,1.376,.349,.506,.392,.476,0x8570d9,krem,0);
 kutuHediye(f,.507,1.376,.139,.797,.512,.657,nar,sari,2);
 kutuHediye(f,1.202,1.376,.073,.513,.431,.526,yesil,visne,0);
 // Ana direk ve arma
 f.kutu(-.472,2.919,-.125,.161,3.357,.164,.059,ceviz);
 f.kutu(-.472,2.917,-.046,.062,3.288,.087,.035,tarcin);
 for(const y of [1.53,1.791,4.121,4.399])f.kutu(-.472,y,-.122,.214,.108,.213,.042,bal);
 f.ova(-.472,4.607,-.126,.144,.141,.144,bal,11,7);
 f.tel([[-1.945,4.073,-.056],[.861,4.073,-.056]],.058,tar,8);
 f.tel([[-1.837,4.076,-.085],[-.472,4.427,-.247],[.633,4.081,-.121]],.028,tarcin,6);
 f.tel([[-2.022,2.098,-.016],[1.06,2.098,-.016]],.055,bal,7);
 f.tel([[.285,2.099,.12],[2.231,2.099,.12]],.052,tarcin,7);
 sarkit(f,ek,-3.716,2.06,-.472,4.526,x=>mix(.028,-.125,(x+3.716)/3.244),.235,11,0);
 sarkit(f,ek,-.472,4.534,3.762,2.244,x=>mix(-.125,0,(x+.472)/4.234),.245,13,1);
 f.tel([[-3.71,2.063,.05],[-3.941,2.866,.038]],.041,ceviz,7);
 levha(f,[[-3.976,2.779],[-4.48,2.532],[-3.836,2.313]],.048,.041,nar);
 rozet(f,-4.063,2.537,.066,.102,sari)
}
function yelken(f,jib){
 // Kumaş kavisleri yatay ve dikey gerilir, etekler direkler arasında kalır.
 const count=jib?6:9,N=10;
 const yuz=(u,v)=>{
  const w=jib?mix(1.879,.051,v):mix(2.891,2.514,v);
  const x=jib?mix(.32,.34,v)+w*u:-.066+w*(u-.5);
  const y=1.971*v+.061*sin(PI*u)*(1-v);
  const z=.135+sin(PI*v)*(.122+.328*sin(PI*u))+.059*(jib?.633:1)*sin(u*count*PI);
  return [x,y,z]
 };
 for(let i=0;i<count;i++){
  const c=jib?[aci,yesil][i%2]:i%2?krem:nar;
  let last;
  for(let j=0;j<=N;j++){
   const now=f.xyz.length/3;
   for(let m=0;m<=3;m++){
    const p=(i+m/3)/count,v=j/N;
    f.v(...yuz(p,v),c,.977+.151*sin(PI*m/3))
   }
   if(last!==undefined)f.kopru(last,now,4,true);
   last=now
  }
 }
 for(const u of [0,1])f.tel(Array.from({length:11},(_,j)=>yuz(u,j/10)),.028,bal,6);
 if(!jib){
  f.ova(-.068,.983,.526,.576,.577,.14,visne,22,10);
  f.ova(-.069,.983,.548,.542,.543,.149,bal,22,10);
  f.ova(-.068,.983,.602,.478,.471,.149,deniz,22,10);
  f.yildiz(-.068,.982,.765,.409,sari,1,5,.21);
  for(let j=0;j<6;j++){
   const u=j/5;
   f.tel([yuz(u,1),[-.066+(u-.5)*2.516,2.064,.064],[-.066+(u-.5)*2.516,1.999,-.111]],.031,krem,6,5)
  }
 }
}
function yelkenSahnesi(root,ek){
 ciz(root,'Pirinç patenli ceviz tekne',f=>tekne(f,ek));
 const ana=yer(root,-.472,2.116,-.051,'Rüzgâr dolu yelken'),on=yer(root,.025,2.1,.126,'Flok');
 ciz(ana,'Keten',f=>yelken(f,false),ince,true);
 ciz(on,'İpek',f=>yelken(f,true),ince,true);
 const flama=yer(root,-.471,4.563,-.026,'Yıldızlı flama');
 ciz(flama,'İkiz kuyruk',f=>{
  levha(f,[[0,-.009],[-.374,.012],[-1,.017],[-.726,-.184],[-.918,-.413],[-.521,-.341],[0,-.372]],0,.031,nar);
  f.yildiz(-.343,-.168,.032,.171,limon,1,5,.129)
 });
 const dum=yer(root,-1.842,1.743,.563,'Kaptan dümeni');
 ciz(dum,'Dümen',f=>{
  halka(f,0,0,0,.269,.269,.044,tar,true,21);
  for(let j=0;j<6;j++){
   const a=TAU*j/6;
   f.tel([[0,0,0],[cos(a)*.348,sin(a)*.348,0]],.023,ceviz,7);
   f.ova(cos(a)*.358,sin(a)*.358,0,.049,.049,.049,bal,8,5)
  }
  f.ova(0,0,.01,.091,.093,.066,bal,9,6)
 });
 const tayfa=[];
 for(let j=0;j<2;j++){
  const o=window.NoelPati(2);
  root.add(o.root);
  o.root.scale.setScalar(j?1.685:1.592);
  o.root.position.set(j?2.668:-2.427,1.379,j?.04:.097);
  o.root.rotation.y=j?.329:.53;
  tayfa.push(o)
 }
 const aktar=NoelPati.birlikte?.(root,tayfa);
 return(t,a,u,h,rit)=>{
  const p=sin(3.196*t),q=cos(4.999*t);
  ana.scale.z=1+.117*p+.071*q+.127*a;
  on.scale.z=.901+.167*q+.114*a;
  flama.rotation.y=.149+.302*sin(8.649*t);
  flama.rotation.z=.049*cos(4.87*t);
  dum.rotation.z=.241*p+.373*a*q;
  for(let j=0;j<2;j++){
   const o=tayfa[j];
   o.root.rotation.y=(u-.5)*1.241+(j?.029:.331);
   // Kaptan ve gözcü kısacık bir arayla eğilip seyirciyi selamlar.
   const selam=ve(dalga(rit[j],.498,.42),dalga(rit[1-j]-.195,.498,.42));
   const alkis=ve(ve(dalga(rit[j]-.333,.448),dalga(rit[1-j]-.528,.448)),dalga(rit[3-j]-.528,.448));
   o.root.rotation.x=.404*selam-.115*alkis;
   o.root.rotation.z=(j?1:-1)*(.145*selam-.182*alkis);
   o.root.position.y=1.379+.257*alkis;
   o.tick(t+j*2.677,{neseli:k((j?.486:.36)+a*.24+.57*alkis-.642*selam),golge:0});
   o.bas.rotation.x+=.157*selam
  }
  aktar?.(u>.34&&u<.583);
 }
}


const inci=0xcadceb,demir=0x465273,ates=0xffbc47;
function cark(f){
 // Bir çember, bir tekerlek göbeği ve damgalı yıldız 18 tekerlekte paylaşılır.
 const profil=[
  [-.216,.001,gece],[-.211,.942,lac],[-.147,1,lac],[.099,1,lac],
  [.177,.92,inci],[.179,.891,inci],[.166,.842,koyu],[.159,.746,nar],
  [.121,.698,visne],[.076,.63,gece],[.073,.009,gece]
 ];
 let l;
 const n=16;
 for(const [z,r,c] of profil){
  const j=f.xyz.length/3;
  for(let a=0;a<n;a++)f.v(cos(a*TAU/n)*r,sin(a*TAU/n)*r,z,c);
  if(l!==undefined)f.kopru(l,j,n);
  l=j
 }
 for(let j=0;j<8;j++){
  const a=PI*j/4;
  f.kutu(.454*cos(a),.454*sin(a),.133,.576,.136,.105,.008,nar,a)
 }
 f.ova(0,0,.168,.316,.316,.113,bal,8,5);
 f.ova(0,0,.241,.207,.207,.138,ceviz,8,4);
 f.yildiz(0,0,.381,.184,sari,1,5);
 f.ova(.461,0,.217,.137,.143,.101,bal,7,4)
}
function vagon(f,x,c,d,ek,n){
 const en=2.986,h=.812;
 f.kutu(x,h-.063,0,en+.131,.251,1.304,.073,gece);
 f.kutu(x,h+.036,0,en,.18,1.556,.06,d);
 f.kutu(x,h+.096,0,en+.02,.066,1.569,.032,bal);
 f.kutu(x,h+.396,0,en-.167,.611,1.371,.074,c);
 f.kutu(x,h+.689,0,en,.127,1.475,.036,d);
 for(const e of [-1,1]){
  f.kutu(x,h+.426,.694*e,2.662,.339,.041,.017,d);
  f.kutu(x,h+.426,.721*e,2.588,.279,.043,.021,c);
  for(const u of [-1.355,-.519,.519,1.355]){
   f.kutu(x+u,h+.425,.722*e,.089,.543,.054,.014,d);
   if(e===1)for(const y of [.241,.597])f.ova(x+u,h+y,.759,.039,.046,.025,sari,6,4)
  }
  for(const z of [-.921,.921]){
   f.kutu(x+z,h-.219,0,.283,.26,1.269,.037,gece);
   if(e===1)f.yildiz(x+z,h+.456,.748,.144,bal,1,5,.156*z)
  }
 }
 if(n===2)kalp(f,x,h+.416,.762,.159,krem);
 else f.yildiz(x,h+.431,.768,.172,sari,1,n===1?6:5);
 f.kutu(x+1.558,.633,0,.271,.141,.633,.033,demir);
 if(n<2){
  for(const u of [-1,1])f.kutu(x+1.405*u,h+.866,.641,.057,.307,.058,.025,bal);
  sarkit(f,ek,x-1.405,h+1.041,x+1.405,h+1.041,.713,.171,11,n)
 }
}
function yuk(f,ek){
 vagon(f,1.469,deniz,yesil,ek,0);
 kutuHediye(f,.562,1.571,.013,.889,.83,.963,cam,sari,1);
 kutuHediye(f,1.528,1.571,-.121,.809,.648,.839,nar,krem,2);
 kutuHediye(f,2.327,1.571,.012,.731,.587,.927,0x8c4cc4,0xffadb5,1);
 kutuHediye(f,1.443,2.219,-.141,.473,.472,.431,bal,nar);
 vagon(f,-2.022,0x9f3979,0xe670a1,ek,1);
 yilbasi(f,-2.186,1.564,-.034,1.646,ek);
 kutuHediye(f,-2.939,1.562,.127,.49,.443,.649,0xb9224b,sari,1);
 kutuHediye(f,-1.321,1.562,.108,.757,.609,.733,yesil,krem,0);
 f.ova(-2.065,1.551,.039,1.276,.171,.653,kar,13,7);
 vagon(f,-5.524,nar,visne,ek,2);
 // Sıcak ışıklı, ahşap yolcu vagonu.
 f.kutu(-5.524,1.997,0,2.799,1.058,1.327,.086,cim);
 for(const e of [-1,1]){
  const z=e*.654;
  for(let j=-1;j<=1;j++){
   const x=-5.524+.856*j;
   f.kutu(x,2.027,z,.767,.768,.121,.057,ceviz);
   f.kutu(x,2.027,z*1.073,.659,.686,.111,.051,bal);
   f.kutu(x,2.034,z*1.112,.566,.581,.091,.043,limon);
   f.kutu(x,2.034,z*1.195,.044,.606,.049,.015,tarcin);
   f.kutu(x,2.177,z*1.194,.653,.046,.048,.01,tarcin);
   f.kutu(x,1.701,z*1.22,.689,.059,.124,.027,kar);
   if(e>0)ek(x-.139,1.937,z*1.193,.136,0)
  }
  f.kutu(-5.524+e*1.376,2.035,0,.106,.934,1.406,.049,ceviz)
 }
 f.kutu(-5.524,2.569,0,3.139,.179,1.742,.073,visne);
 f.kutu(-5.524,2.724,0,3.144,.196,1.821,.094,kar);
 f.kutu(-5.524,2.843,0,1.723,.293,.831,.063,cam);
 f.kutu(-5.524,3.022,0,1.866,.126,.963,.056,kar);
 sarkit(f,ek,-6.94,2.671,-4.121,2.671,.879,.113,12,1);
 for(let j=0;j<6;j++)f.ova(-6.878+.529*j,2.686+.011*sin(j),.869,.294,.073+.021*sin(j*2.471),.088,kar,7,4);
 f.kutu(-7.079,.778,0,.152,.242,1.329,.044,nar)
}
function makine(f,ek){
 const x=5.231;
 // Alt takım ve karşılıklı tamponlar
 f.kutu(x,.759,0,4.172,.309,1.102,.078,gece);
 f.kutu(x,1.013,0,4.173,.282,1.57,.063,visne);
 f.kutu(x,1.151,0,4.193,.078,1.613,.036,bal);
 f.kutu(3.146,.668,0,.361,.201,.547,.026,demir);
 for(const e of [-1,1]){
  f.kutu(7.323,.733,e*.482,.229,.309,.256,.058,lac);
  f.kutu(7.443,.741,e*.482,.077,.501,.449,.037,nar);
  f.kutu(7.217,.469,e*.72,.188,.471,.132,.011,nar,.462)
 }
 for(let j=-3;j<=3;j++)f.kutu(7.364,.472,j*.191,.097,.652,.093,.039,bal,.462);
 f.kutu(7.513,.182,0,.138,.139,1.551,.054,nar);
 // Parlak kırmızı buhar kazanı.
 const bo=(a,h,r,c,cy=1.686)=>f.sup([[a-h*.5,cy,0,r*.972],[a-h*.396,cy,0,r],[a+h*.396,cy,0,r],[a+h*.5,cy,0,r*.971]],c,18,[0,1,0]);
 bo(5.811,2.317,.633,nar);
 bo(6.881,.511,.644,visne);
 for(const x of [4.896,5.726,6.554,6.973])bo(x,.081,.661,bal);
 bo(7.131,.188,.589,demir);
 bo(7.167,.192,.533,lac);
 f.ova(7.291,1.699,0,.123,.394,.394,bal,14,8);
 f.ova(7.339,1.699,0,.112,.31,.317,krem,12,8);
 f.yildiz(7.462,1.693,0,.23,nar,1,5,0,PI/2);
 for(const s of [-1,1]){
  f.tel([[4.598,1.469,.649*s],[4.759,1.508,.72*s],[6.772,1.508,.72*s],[6.944,1.487,.55*s]],.044,bal,7,9);
  for(const a of [5.021,6.346])f.tel([[a,1.506,.718*s],[a,1.504,.573*s]],.036,bal,6);
  for(const x of [5.311,6.151])f.yildiz(x,1.833,.633*s,.224,sari,1,5,0,s<0?PI:0)
 }
 // Baca ağzı ve borular
 halkaY(f,6.548,0,[
 [2.211,.313,lac],[2.294,.321,bal],[2.347,.241,incir],[2.41,.197,lac],[2.711,.197,lac],[2.801,.362,lac],
 [2.852,.407,visne],[2.936,.419,nar],[2.984,.421,sari],[3.009,.309,bal],[2.953,.307,gece],[2.941,.003,gece]
 ],17);
 bo(6.912,.344,.207,bal,2.397);bo(7.071,.14,.184,krem,2.397);
 ek(7.175,2.399,.021,.147,0);
 halkaY(f,5.375,0,[[2.151,.328,ceviz],[2.277,.316,bal],[2.331,.264,sari],[2.536,.254,incir],[2.674,.085,bal],[2.681,.001,sari]],14);
 f.tel([[5.396,2.43,0],[5.748,2.429,0],[5.853,2.341,0],[5.86,2.199,0]],.046,ceviz,7,7);
 // Sürücü kulübesi ve karlı çatı.
 f.kutu(3.987,1.46,0,1.564,.667,1.501,.064,nar);
 f.kutu(3.987,1.774,0,1.622,.117,1.598,.048,bal);
 for(const e of [-1,1]){
  f.kutu(3.987+e*.709,2.076,0,.18,1.147,1.471,.048,nar);
  f.kutu(3.987+e*.712,2.225,.738,.192,.876,.072,.031,visne);
  f.kutu(3.987+e*.714,2.221,.784,.053,.766,.029,.013,bal);
  f.kutu(4.796,2.258,e*.304,.104,.591,.469,.041,ceviz);
  f.kutu(4.855,2.258,e*.304,.039,.468,.368,.018,sari);
  f.kutu(3.987,1.477,e*.77,.773,.286,.059,.028,visne);
  f.yildiz(3.987,1.485,e*.803,.179,bal,1,5,0,e<0?PI:0)
 }
 f.kutu(3.987,2.221,-.73,1.382,.865,.104,.043,deniz);
 f.kutu(3.98,2.721,0,1.936,.213,1.619,.089,lac);
 f.kutu(3.98,2.858,0,1.957,.19,1.738,.088,kar);
 f.ova(3.962,2.846,0,.882,.167,.591,kar,13,7);
 for(let j=0;j<8;j++)ek(3.142+j*.236,2.649,.816,.061,j%5);
 for(let j=-1;j<=1;j++){
  f.kutu(4.47+j*.841,.806,0,.181,.22,1.119,.028,demir)
 }
}
function sofor(root){
 const b=yer(root,3.933,1.826,.483,'Kutupyıldızı');
 ciz(b,'Ayıcık',f=>{
  f.ova(0,.061,0,.309,.277,.198,deniz,13,8);
  f.ova(0,.142,.09,.308,.081,.153,nar,12,5);
  f.ova(-.138,.106,.201,.064,.126,.044,nar,8,6,-.391);
  f.ova(0,.421,0,.344,.315,.263,bey,15,10);
  for(const s of [-1,1]){
   f.ova(.266*s,.608,.022,.111,.111,.104,bey,9,6);
   f.ova(.275*s,.621,.092,.07,.071,.039,pembe,8,5);
   f.ova(.122*s,.497,.251,.062,.018,.011,inci,7,5,-s*.19);
   f.ova(.19*s,.383,.203,.049,.036,.022,pembe,7,4)
  }
  f.ova(0,.317,.247,.125,.104,.082,krem,9,6);
  f.ova(0,.352,.324,.057,.044,.024,koyu,8,5);
  f.tel([[-.049,.301,.326],[0,.283,.33],[.049,.301,.326]],.01,koyu,5,6);
  f.ova(0,.682,.061,.244,.094,.26,lac,11,6);
  f.ova(0,.655,.218,.233,.032,.134,deniz,9,5);
  f.yildiz(0,.705,.327,.067,sari,1,5)
 });
 const goz=yer(b,0,.437,.239);
 ciz(goz,'Makinistin gözleri',f=>{
  for(const s of [-1,1]){
   f.ova(.122*s,0,.01,.041,.056,.034,gece,7,5);
   f.ova(.122*s-.01,.027,.038,.013,.017,.013,bey,6,4)
  }
 },ince,false);
 const el=yer(b,.196,.1,.191);
 ciz(el,'Selam',f=>{
  f.tel([[0,0,0],[.181,.044,.173],[.294,.149,.209]],.069,deniz,8,7);
  f.ova(.303,.16,.195,.103,.115,.096,bey,9,7)
 });
 return(t,a,rit)=>{
  const cal=ve(dalga(rit[0],.535,.317),dalga(rit[1],.535,.317));
  b.rotation.z=.082*sin(t*2.131)-.083*cal;
  goz.scale.y=.126+.874*yum(.013,.088,abs((t+.163)%3.292-.316));
  el.rotation.z=mix(.081+(.246+.247*a)*sin(t*8.79),1.781,cal);
  b.position.y=1.826+.031*cal
 }
}
function trenSahnesi(root,ek){
 ciz(root,'Kardan Ekspres',f=>{
  makine(f,ek);yuk(f,ek);
  for(const x of [3.043,-.281,-3.778]){
   f.kutu(x,.648,0,.869,.144,.409,.041,demir)
  }
 });
 const selam=sofor(root),teker=[];
 const aks=(x,r)=>{for(const e of [-1,1])teker.push({x,r,e})};
 for(const x of [3.921,5.131,6.341])aks(x,.531);
 for(const x of [1.469,-2.022,-5.524])for(const e of [-1,1])aks(x+e*.927,.392);
 const proto=ciz(new T.Group(),'Teker',cark);
 const dis=new T.InstancedMesh(proto.geometry,parlak,teker.length);
 dis.castShadow=dis.receiveShadow=true;dis.name='Tornalı yıldız jantlar';root.add(dis);
 dis.boundingSphere=new T.Sphere(new V(),8.321);dis.instanceMatrix.setUsage(T.DynamicDrawUsage);
 const biyel=yer(root,0,0,0,'Hareket kolu');
 ciz(biyel,'Krank',f=>{
  for(const e of [-1,1]){
   f.kutu(5.131,0,e*.805,2.471,.103,.071,.032,bal);
   for(const x of [3.921,5.131,6.341])f.ova(x,0,e*.832,.087,.091,.045,inci,8,5)
  }
 });
 const duman=ciz(new T.Group(),'Puf',f=>{
  f.ova(0,0,0,.799,.778,.847,kar,9,5);
  f.ova(-.421,.119,.17,.591,.621,.565,kar,8,5);
  f.ova(.277,.353,.181,.604,.522,.709,bey,8,5)
 },ince,false);
 const n=7,bulut=new T.InstancedMesh(duman.geometry,ince,n);
 bulut.instanceMatrix.setUsage(T.DynamicDrawUsage);bulut.boundingSphere=new T.Sphere(new V(4.342,3.899,0),3.599);
 root.add(bulut);
 const puf=ciz(new T.Group(),'Kalp buharı',f=>{
  kalp(f,0,0,0,1,0xfff4d6);
  kalp(f,0,0,.076,.832,0xf63365);
  f.ova(-.398,.422,.169,.184,.089,.038,0xffc4ba,8,5,.349);
  f.yildiz(.928,.791,.166,.236,limon,1,4,.168);
  f.yildiz(-.932,-.249,.162,.16,sari,1,4,.118)
 },ip,false);
 const kalpler=new T.InstancedMesh(puf.geometry,ip,4);
 kalpler.name='Sevgi düdüğü';kalpler.instanceMatrix.setUsage(T.DynamicDrawUsage);
 kalpler.boundingSphere=new T.Sphere(new V(5.1,4.25,.42),2.9);root.add(kalpler);
 const piv=new T.Object3D();
 return(t,a,u,p,rit)=>{
  const yol=Number.isFinite(p.yol)?p.yol:u*58.5,theta=-yol/.531;
  selam(t,a,rit);
  let can=0;
  for(let i=0;i<rit.length;i++){
   const h=(rit[i]-.092)/.912;
   if(h<=0||h>=1)continue;
   const r=sin(PI*h),m=.522*(1-(1-h)**4)*(1-yum(.675,1,h));
   piv.position.set(6.548-2.37*h*h,3.016+2.194*h+.318*r,.334+.435*r);
   piv.rotation.set(0,-.192+.12*sin(t+.312),.16*sin(6.42*h)*(i&1?1:-1));
   piv.scale.setScalar(m);
   piv.updateMatrix();kalpler.setMatrixAt(can++,piv.matrix)
  }
  kalpler.count=can;kalpler.visible=can>0;
  if(can)kalpler.instanceMatrix.needsUpdate=true;
  for(let i=0;i<teker.length;i++){
   const {x,r,e}=teker[i];
   piv.position.set(x,r,e*.625);piv.rotation.set(0,e<0?PI:0,e<0?PI+yol/r:-yol/r);
   piv.scale.setScalar(r);piv.updateMatrix();dis.setMatrixAt(i,piv.matrix)
  }
  dis.instanceMatrix.needsUpdate=true;
  biyel.position.set(.461*.531*cos(theta),.531+.461*.531*sin(theta),0);
  for(let j=0;j<n;j++){
   const v=(t*.634+j/n)%1,g=.039+sin(PI*v)**.692*(.269+.089*a);
   piv.position.set(6.544-3.947*pow(v,1.369),2.987+1.66*sqrt(v),sin(v*PI*3)*.133);
   piv.rotation.set(0,4*v,-3.78*v);
   piv.scale.setScalar(g);piv.updateMatrix();bulut.setMatrixAt(j,piv.matrix)
  }
  bulut.instanceMatrix.needsUpdate=true
 }
}

window.NoelGecit=function NoelGecit(n=0){
 const root=new T.Group();
 const a=[
  ['Çanlı Köprü',canSahnesi,0,3.389,1.699,2.27],
  ['Şekerci Usta',ustaSahnesi,0,1.89,1.639,1.96],
  ['Buz Yelkenlisi',yelkenSahnesi,0,1.985,1.547,2.446],
  ['Kardan Ekspres',trenSahnesi,3,1.773,1.234,2.872]
 ][n];
 root.name=a[0];
 const {ek,son}=isiklar(root);
 const hareket=a[1](root,ek),kutla=sevin(root,...a.slice(2)),parla=son();
 let sayac=-1,eski=-99,se=0,hedef=0;
 const rit=[99,99,99,99];
 function tick(t,p={}){
  const ilk=k(p.neseli||0),u=k(p.u||0),dt=t-eski;
  if(dt<0||dt>.31)se=hedef=ilk;
  else if(dt>0){
   const r=27*dt,e=Math.exp(-r);
   se=ilk+(se-ilk+r*(hedef-ilk))*e;
   hedef=ilk+(hedef-ilk)*e
  }
  const say=p.vurus|0,sonra=Number.isFinite(p.son)?max(0,p.son):99;
  if(!say||say<sayac||dt<0)rit.fill(99);
  else for(let j=0;j<4;j++)rit[j]+=dt;
  if(say>0){
   const slot=(say-1)&1;
   if(say>sayac)rit[slot+2]=rit[slot];
   rit[slot]=sonra
  }
  sayac=say;eski=t;
  hareket(t,se,u,p,rit);parla(t,se);kutla(t,se)
 }
 tick(0);
 return {root,tick}
}
})();

