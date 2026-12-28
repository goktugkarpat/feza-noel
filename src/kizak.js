/* Fezan Noel • Yaldız ve Tarçın
   Dikiş çizgileri, kızak bordası, deri koşum ve ren geyikleri üç boyutlu.
   Her hareketli parça için tek yüzey. Konum metre, zaman saniye. */
(function () {
'use strict';
const T=THREE,V=T.Vector3,M=T.Matrix4;
const {sin,cos,sqrt,PI,min,max,abs,atan2,hypot,pow}=Math,TAU=2*PI;
const kisa=(n,l=0,h=1)=>min(h,max(l,n)),kar=(a,b,f)=>a+(b-a)*f;
const yum=(a,b,x)=>{x=kisa((x-a)/(b-a));return x*x*(3-2*x)};
const boyalar=new Map();
function renk(hex){
 if(typeof hex!=='number')return hex;
 if(!boyalar.has(hex))boyalar.set(hex,new T.Color(hex));
 return boyalar.get(hex)
}
const koy=(c,a)=>renk(c).clone().multiplyScalar(a);
const gec=(a,b,f)=>renk(a).clone().lerp(renk(b),f);
const altin=0xfab734,hare=0xffe78b,bakir=0xad4616,tarcin=0x692723,golge=0x421622,
  nar=0xe62641,vise=0xa80c34,bal=0xffbd4a,krem=0xffe6be,beyaz=0xfff8df,
  cam=0x017c64,yosun=0x114447,fistik=0x5bd783,yesil=0x0ab08b,koyu=0x271727;
const noktala=(par,x=0,y=0,z=0,ad='')=>{
 const g=new T.Group();g.name=ad;g.position.set(x,y,z);par.add(g);return g
};
const koseler=new Map();
function cember(n){
 if(!koseler.has(n))koseler.set(n,Array.from({length:n},(_,i)=>[cos(i*TAU/n),sin(i*TAU/n)]));
 return koseler.get(n)
}
function iz(p,s,kapali=false){
 return new T.CatmullRomCurve3(p.map(a=>new V(...a)),kapali).getPoints(s).map(q=>[q.x,q.y,q.z])
}
// Düzgün kavislerde üst üste düşen kesitleri at. En fazla 1,8 mm kiriş hatası.
function kavis(p){
 const k=[p[0]],hata=.0018**2;
 function sec(a,b){
  const on=p[a],son=p[b],dx=son[0]-on[0],dy=son[1]-on[1],dz=son[2]-on[2];
  const len=dx*dx+dy*dy+dz*dz||1;
  let bol=-1,m=hata;
  for(let i=a+1;i<b;i++){
   const x=p[i][0]-on[0],y=p[i][1]-on[1],z=p[i][2]-on[2];
   const f=kisa((x*dx+y*dy+z*dz)/len);
   const d=(x-f*dx)**2+(y-f*dy)**2+(z-f*dz)**2;
   if(d>m){bol=i;m=d}
  }
  if(bol<0)k.push(son);
  else{sec(a,bol);sec(bol,b)}
 }
 sec(0,p.length-1);return k
}
// Kapalı ve rijit parçaların altında kalan iç üçgenler. Bir yüzün
// tamamı TEK bir dışbükey hacmin içindeyse hiçbir açıdan görünmez.
// Tüm normal vektörler kesmeden önce hesaplandığı için kenar ışığı korunur.
function icYuzler(geo,renkler,hacimler){
 const xyz=geo.attributes.position.array,ix=geo.index.array,
   nor=geo.attributes.normal.array,say=xyz.length/3,eski=new Uint16Array(say),ic=new Uint32Array(say);
 const adim=144,blk=new Float32Array(6*Math.ceil(xyz.length/adim));
 // Yontu sırasını bozma. Birbirine yakın 48 noktanın ortak kutusu,
 // örneğin lokomotifin tüm vagonlarını tekrar tekrar gezmeyi önler.
 for(let i=0,b=0;i<xyz.length;i+=adim,b+=6){
  const j=min(xyz.length,i+adim);
  let x0=Infinity,y0=Infinity,z0=Infinity,x1=-Infinity,y1=-Infinity,z1=-Infinity;
  for(let h=i;h<j;h+=3){
   const x=xyz[h],y=xyz[h+1],z=xyz[h+2];
   x0=min(x0,x);y0=min(y0,y);z0=min(z0,z);
   x1=max(x1,x);y1=max(y1,y);z1=max(z1,z)
  }
  blk[b]=x0;blk[b+1]=y0;blk[b+2]=z0;blk[b+3]=x1;blk[b+4]=y1;blk[b+5]=z1
 }
 let etiket=1,toplam=ix.length;
 // Her hacim için ayrı bit. Her 32 hacimde bir iç yüzleri ayıkla.
 function ayikla(){
  let n=0;
  for(let i=0;i<toplam;i+=3){
   const a=ix[i],b=ix[i+1],c=ix[i+2];
   if(ic[a]&ic[b]&ic[c])continue;
   ix[n++]=a;ix[n++]=b;ix[n++]=c
  }
  toplam=n
 }
 for(const [x,y,z,rx,ry,rz,limit,a,b,c] of hacimler){
  const ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b),cc=cos(c),sc=sin(c);
  const kutu=limit===0,uzak=kutu?sqrt(rx*rx+ry*ry+rz*rz):max(rx,ry,rz);
  for(let j=0,b=0;j<xyz.length;j+=adim,b+=6){
   if(blk[b]>x+uzak||blk[b+3]<x-uzak||blk[b+1]>y+uzak||blk[b+4]<y-uzak||blk[b+2]>z+uzak||blk[b+5]<z-uzak)continue;
   const son=min(xyz.length,j+adim);
   for(let i=j;i<son;i+=3){
    const u=xyz[i]-x;
    if(abs(u)>uzak)continue;
    const v=xyz[i+1]-y,w=xyz[i+2]-z;
    if(abs(v)>uzak||abs(w)>uzak)continue;
    const xx=u*ca+v*sa,yy=v*ca-u*sa,zz=w*cb+xx*sb;
    const dx=(xx*cb-w*sb)/rx,dy=(yy*cc+zz*sc)/ry,dz=(zz*cc-yy*sc)/rz;
    if(kutu?abs(dx)<1&&abs(dy)<1&&abs(dz)<1:dx*dx+dy*dy+dz*dz<limit){
     ic[i/3]|=etiket
    }
   }
  }
  etiket<<=1;
  if(!etiket){ayikla();ic.fill(0);etiket=1}
 }
 if(etiket!==1)ayikla();
 if(toplam===ix.length)return;
 for(let i=0;i<toplam;i++)eski[ix[i]]=1;
 let j=0;
 for(let i=0;i<say;i++)if(eski[i]){
  eski[i]=j/3;
  for(let u=i*3;u<i*3+3;u++){
   xyz[j]=xyz[u];nor[j]=nor[u];renkler[j++]=renkler[u]
  }
 }
 geo.setIndex(new T.BufferAttribute(ix.slice(0,toplam),1));
 const idx=geo.index.array;
 for(let i=0;i<idx.length;i++)idx[i]=eski[idx[i]];
 geo.setAttribute('position',new T.BufferAttribute(xyz.slice(0,j),3));
 geo.setAttribute('normal',new T.BufferAttribute(nor.subarray(0,j),3));
 renkler.length=j
}

// Gruplanmış yontu. Kenar ve yüzey tonları tepe renkleriyle kalır.
class Yontu {
 constructor(kati=false){this.xyz=[];this.rgb=[];this.ind=[];this.ic=kati?[]:null}
 v(x,y,z,c,h=1){
  const t=renk(c);
  this.xyz.push(x,y,z);this.rgb.push(t.r*h,t.g*h,t.b*h);
  return this.xyz.length/3-1
 }
 kopru(a,b,n,acik=false){
  const nn=acik?n-1:n;
  for(let i=0;i<nn;i++){
   const j=(i+1)%n;
   this.ind.push(a+i,a+j,b+i,a+j,b+j,b+i)
  }
 }
 bitir(par,mat,ad,g=true){
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(this.xyz,3));
  geo.setIndex(this.ind);geo.computeVertexNormals();geo.computeBoundingSphere();
  if(this.ic?.length&&this.xyz.length<196605)icYuzler(geo,this.rgb,this.ic);
  // Konumlar tam hassasiyette kalır. Normal ve rengi ayrı ayrı 6 bayta sığdır.
  const nor=geo.attributes.normal.array,normaller=new Int16Array(nor.length);
  const ton=typeof Float16Array==='undefined'||!T.Float16BufferAttribute?new T.Float32BufferAttribute(this.rgb,3):new T.Float16BufferAttribute(this.rgb,3);
  for(let i=0;i<nor.length;i++){
   normaller[i]=Math.round(nor[i]*32767);
  }
  if(this.ic&&geo.attributes.position.count<=255)geo.setIndex(new T.Uint8BufferAttribute(geo.index.array,1));
  geo.setAttribute('normal',new T.BufferAttribute(normaller,3,true));
  geo.setAttribute('color',ton);
  const m=new T.Mesh(geo,mat);m.name=ad;m.castShadow=g;m.receiveShadow=g;par.add(m);return m
 }
 ova(x,y,z,rx,ry,rz,c,n=12,m=8,e=0,ey=0,ex=0){
  if(max(rx,ry,rz)<.054){n=min(n,7);m=min(m,4)}
  // Kesitlerin en dar kirişinden daha küçük bir elipsoit kullan.
  if(this.ic&&max(rx,ry,rz)>0.081&&min(rx,ry,rz)>.001)this.ic.push([x,y,z,rx,ry,rz,(cos(PI/n)*cos(PI/(2*m)))**2-.001,e,ey,ex]);
  const ce=cos(e),se=sin(e),cy=cos(ey),sy=sin(ey),cx=cos(ex),sx=sin(ex);
  let last=this.xyz.length/3;
  for(let j=0;j<=m;j++){
   const h=j*PI/m,t=-cos(h),d=sin(h),b=this.xyz.length/3,clr=typeof c==='function'?c(t):c;
   const uc=j===0||j===m;
   for(const [u,v] of cember(n)){
    const px=u*d*rx,py=t*ry*cx+v*d*rz*sx,pz=t*ry*sx-v*d*rz*cx;
    const qx=px*cy+pz*sy;
    this.v(x+qx*ce-py*se,y+qx*se+py*ce,z+pz*cy-px*sy,clr,.88+.12*t)
    if(uc)break;
   }
   if(j===1){
    for(let i=0;i<n;i++)this.ind.push(last,b+(i+1)%n,b+i)
   }else if(uc){
    for(let i=0;i<n;i++)this.ind.push(last+i,last+(i+1)%n,b)
   }else if(j)this.kopru(last,b,n);
   last=b
  }
 }
 // Paralel taşıma ile organik profil. Her kesit [x,y,z,en,yükseklik,renk].
 sup(seq,c,n=10,yon=[0,0,1],kapak=true){
  let u=new V(...yon),v=new V(),t=new V(),last=0,first=this.xyz.length/3;
  const m=seq.length;
  for(let i=0;i<m;i++){
   const r=seq[i],a=seq[i?i-1:0],b=seq[i+1<m?i+1:m-1];
   t.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize();
   if(abs(u.dot(t))>.998)u.set(0,1,0);
   if(abs(u.dot(t))>.998)u.set(1,0,0);
   u.addScaledVector(t,-u.dot(t)).normalize();v.crossVectors(t,u);
   const id=this.xyz.length/3,col=r[5]??c;
   for(const [q,l] of cember(n)){
    const A=q*r[3],B=l*(r[4]??r[3]);
    this.v(r[0]+A*u.x+B*v.x,r[1]+A*u.y+B*v.y,r[2]+A*u.z+B*v.z,col,.92+.08*(q*u.y+l*v.y))
   }
   if(i)this.kopru(last,id,n);last=id
  }
  if(kapak)for(let j=1;j<n-1;j++)this.ind.push(first,first+j+1,first+j,last,last+j,last+j+1)
 }
 tel(p,r,c,n=7,m=0){
  if(m)p=iz(p,m);
  if(typeof r==='number'&&p.length>9)p=kavis(p);
  this.sup(p.map((a,i)=>[a[0],a[1],a[2],typeof r==='function'?r(i/(p.length-1)):r]),c,n)
 }
 // Tahta ve minderlerde keskin küp kenarı yerine yuvarlatılmış profil.
 kutu(x,y,z,w,h,d,r,c,a=0,b=0,ex=0){
  const half=[w/2,h/2,d/2],rr=min(...half,r),e=half.map(v=>v-rr);
  const rot=new M().makeRotationFromEuler(new T.Euler(ex,b,a,'ZYX'));
  const az=r<=.0085;
  if(this.ic&&max(w,h,d)>0.087){let k=az?.0002:rr+.0002;
   if(min(...half)>k)this.ic.push([x,y,z,half[0]-k,half[1]-k,half[2]-k,0,a,b,ex])
  }
  let q=new V(),p=new V();
  for(let ax=0;ax<3;ax++)for(const s of [-1,1]){
   const u=(ax+1)%3,v=(ax+2)%3;
   let last=0;
   for(const j of (az?[-half[v],half[v]]:[-half[v],-e[v],e[v],half[v]])){
    const cur=this.xyz.length/3;
    for(const i of (az?[-half[u],half[u]]:[-half[u],-e[u],e[u],half[u]])){
     p.setComponent(ax,s*half[ax]);p.setComponent(u,s*i);p.setComponent(v,j);
     q.set(kisa(p.x,-e[0],e[0]),kisa(p.y,-e[1],e[1]),kisa(p.z,-e[2],e[2]));
     if(!az)p.sub(q).setLength(rr).add(q);p.applyMatrix4(rot);
     this.v(x+p.x,y+p.y,z+p.z,c,.93+.07*kisa(p.y/half[1],-1,1))
    }

    if(j!==-half[v])this.kopru(last,cur,az?2:4,true);
    last=cur
   }
  }
 }
 yildiz(x,y,z,r,c,s=1,be=5,a=0,oy=0){
  const cy=cos(oy),sy=sin(oy);
  const ek=(dx,dy,dz,col)=>this.v(x+dx*cy+dz*sy,y+dy,z-dx*sy+dz*cy,col);
  const mid=ek(0,0,.39*r*s,c),l=be*2;
  for(let i=0;i<l;i++){
   const u=a+PI/2+i*TAU/l,q=(i%2?.46:1)*r;
   ek(cos(u)*q,sin(u)*q,i%2?.1*r*s:0,i%2?c:koy(c,1.25))
  }
  for(let i=0;i<l;i++){
   const j=mid+1+i,k=mid+1+(i+1)%l;
   if(s>0)this.ind.push(mid,j,k);else this.ind.push(mid,k,j)
  }
 }
}

function cingir(F,x,y,z,r){
 F.ova(x,y,z,r,r,r,t=>t<-.4?bakir:t<.1?altin:hare,10,6);
 F.tel([[x-.74*r,y-.22*r,z+.66*r],[x,y-.25*r,z+.99*r],[x+.74*r,y-.22*r,z+.66*r]],.071*r,tarcin,5,5);
 F.ova(x,y-.44*r,z+.85*r,r*.17,r*.17,r*.1,tarcin,7,4)
}
function paket(F,x,y,z,w,h,d,c,kur,aci=0,desen=0){
 const u=cos(aci),v=sin(aci),q=kisa(w*.163,.042,.088),yb=y+h/2;
 F.kutu(x,yb,z,w,h,d,.025,c,0,aci);
 F.kutu(x,y+h*.888,z,w*1.061,h*.24,d*1.061,.015,koy(c,1.13),0,aci);
 F.kutu(x,yb+.004,z,q,h+.016,d*1.071,.005,kur,0,aci);
 F.kutu(x,yb+.006,z,w*1.071,h+.017,q,.005,kur,0,aci);
 const face=(a,b,k)=>[x+a*u+k*v,y+b,z-a*v+k*u];
 const dots=desen%2===0;
 for(const e of [-1,1]){
  const rot=aci+e*PI/2;
  for(const s of [-1,1]){
   for(let j=0;j<3;j++){
    const a=.265+.045*cos(j*3.14),H=h*(.18+j*.215);
    if(dots){
     F.yildiz(...face(e*a*w,H,s*(d*.5+.001)),min(h,w)*.091,krem,s,4,.12,aci);
     F.yildiz(...face(s*(w*.5+.001),H,e*a*d),min(h,d)*.091,krem,1,4,.12,aci+s*PI/2)
    }else{
     F.ova(...face(e*a*w,H,s*(d*.5+.001)),w*.058,h*.046,.004,krem,7,4,0,aci);
     F.ova(...face(e*(w*.5+.001),H,a*d*s),.004,h*.046,d*.071,krem,7,4,0,aci)
    }
   }
   F.ova(...face(e*.269*w,h*.887,s*(d*.531+.002)),w*.152,h*.029,.004,kur,7,4,0,aci);
   F.ova(...face(e*(w*.531+.002),h*.887,s*.28*d),.004,h*.029,d*.158,kur,7,4,0,aci)
  }
  // Kalın iki halkalı kurdele ve kâğıdın üzerine düşen şeritler.
  const m=w/.4;
  const pp=[[0,.036,0],[.092,.142,.024],[.173,.151,.018],[.188,.093,.016],[.132,.059,.015],[0,.037,.009]].map(p=>face(e*p[0]*m,h+p[1]*m,p[2]));
  F.sup(iz(pp,13).map(p=>[...p,.053*m,.016*m]),kur,7,[v,0,u]);
  F.sup(iz([face(0,h+.021,.017),face(.113*m*e,h+.036,.112),face(.134*m*e,h+.022,d*.524),face(.138*m*e,h-.077*m,d*.584)],7).map(p=>[...p,.027*m,.008*m]),kur,6,[u,0,-v])
 }
 F.ova(x,y+h+.049,z,.046,.042,.047,kur,8,5)
}

function chassis(mat){
 const R=new Yontu();
 for(const s of [-1,1]){
  const z=.612*s;
  const path=[[-1.97,.31],[-1.85,.17],[-1.56,.067],[-1.26,.047],[-.3,.045],[.72,.048],[1.03,.082],[1.28,.19],[1.50,.36],[1.66,.62],[1.664,.831],[1.543,.934],[1.424,.89],[1.41,.78],[1.473,.736],[1.53,.775]];
  const ra=iz(path.map(p=>[...p,z]),53);
  R.sup(ra.map(([x,y,z],i)=>[x,y,z,.071,.046*(i<42?1:kar(1,.52,(i-42)/11)),i<28?0xffba37:0xf49731]),altin,9);
  R.tel(ra.map(([x,y,z])=>[x,y,z+s*.066]),.015,bakir,6);
  R.ova(1.526,.768,z,.06,.055,.078,hare,10,6);
  for(const x of [-1.18,.67]){
   const curve=[[x-.24,.37,z],[x-.12,.29,z],[x-.04,.095,z],[x+.11,.15,z],[x+.16,.31,z],[x+.26,.38,z]];
   R.tel(curve,.05,altin,8,13);
   R.tel([[x,.105,z],[x+.04,.38,z]],.066,bakir);
   R.ova(x,.155,z+s*.064,.058,.061,.022,hare,8,5)
  }
  R.tel([[-.81,.367,z],[-.45,.275,z],[-.12,.22,z],[.18,.26,z],[.43,.367,z]],.033,bakir,7,12);
  R.yildiz(-.12,.208,z+s*.039,.091,altin,s)
 }
 for(const x of [-1.178,.67]){
  R.tel([[x,.17,-.6],[x,.17,.6]],.041,tarcin);
  R.tel([[x-.09,.37,-.61],[x-.09,.37,.61]],.046,altin)
 }
 return R
}
function vasita(mat){
 const G=new Yontu(true);
 G.kutu(-.16,.374,0,2.856,.136,1.34,.06,tarcin);
 G.kutu(.59,.471,0,1.216,.083,1.36,.033,0xa44128);
 for(let i=0;i<5;i++)G.kutu(.32+i*.161,.517,0,.151,.045,1.29,.022,i%2?0xcb6938:0xe88a46);
 G.kutu(-.324,.6,.031,1.33,.354,1.252,.071,vise);
 // İleri ayak boşluğu bırakılmış iki kadife minder.
 G.kutu(-.265,.798,.326,1.373,.228,.655,.073,yosun);
 G.kutu(.007,.905,.319,.874,.214,.673,.093,cam);
 G.kutu(-.595,.826,-.27,.605,.265,.777,.074,yosun);
 G.kutu(-.593,.982,-.27,.604,.226,.775,.097,cam);
 G.tel([[-.36,.934,.659],[.153,.934,.659],[.359,.934,.659],[.42,.934,.63],[.446,.934,.571],[.446,.934,.263],[.446,.934,.047]],.011,altin,6,18);
 G.tel([[-.831,.99,.12],[-.4,.99,.12],[-.318,.99,.096],[-.288,.99,-.021],[-.288,.99,-.542]],.011,altin,6,14);
 G.kutu(-.888,1.101,-.025,.203,.95,1.377,.092,vise,.21);
 G.kutu(-.806,1.17,-.095,.18,.815,1.11,.088,yosun,.21);
 G.tel([[-.975,1.512,-.64],[-.989,1.565,0],[-.975,1.512,.64]],.048,altin,9,8);
 for(const z of [-.40,-.15,.10,.35]){
  G.ova(-.735,1.289,z,.031,.043,.043,altin,8,5)
 }

 const ust=iz([[-1.628,1.274,0],[-1.46,1.205,0],[-1.21,1.217,0],[-.964,1.373,0],[-.804,1.333,0],[-.684,1.082,0],[-.432,.923,0],[-.046,.813,0],[.346,.795,0],[.642,.829,0],[.924,.983,0],[1.059,1.142,0],[1.198,1.168,0],[1.304,1.055,0]],44);
 const alt=iz([[-1.622,.608,0],[-1.45,.422,0],[-1.21,.39,0],[-.964,.379,0],[-.804,.376,0],[-.684,.371,0],[-.432,.369,0],[-.046,.363,0],[.346,.363,0],[.642,.371,0],[.924,.412,0],[1.041,.479,0],[1.146,.558,0],[1.29,.683,0]],44);
 for(const s of [-1,1]){
  const hull=(p)=>ust.map(([x,y,z],i)=>[kar(alt[i][0],x,p),kar(alt[i][1],y,p),s*(.648+.095*p+.032*sin(p*PI))]);
  const strand=(p,sx)=>hull(p).map(([x,y,z])=>[x,y,z+s*sx]);
  let last=[];
  for(const [p,tint] of [[0,tarcin],[.143,vise],[.239,0xb10734],[.475,nar],[.59,0xee3540],[.93,nar],[1,vise]]){
   const row=hull(p).map(v=>G.v(...v,tint));
   if(last.length)for(let i=1;i<row.length;i++){
    let A=last[i-1],B=last[i],C=row[i],D=row[i-1];
    if(s>0)G.ind.push(A,B,C,A,C,D);else G.ind.push(A,D,C,A,C,B)
   }
   last=row
  }
  G.tel(strand(.117,.009),.027,bakir);
  G.tel(strand(.157,.016),.015,altin,6);
  G.tel(strand(.861,.009),.014,hare);
  G.tel(hull(0),.049,altin,8);
  G.tel(hull(1),.061,altin,10);
  G.tel(strand(1,.05).map(([x,y,z])=>[x,y+.022,z]),.012,hare,6);
  G.tel([hull(0)[0],hull(1)[0]],.048,bakir,7);
  G.tel([hull(0)[44],hull(1)[44]],.053,altin,8);
  // Ahşaba gömülü eski altın sarmallar, ana kutup yıldızı ve iki ucu sarmaşık.
  const z=s*.746;
  const hat=(xy,t,c)=>G.tel(xy.map(([x,y])=>[x,y,z+s*.012]),t,c,7,xy.length*2);
  hat([[-.423,.691],[-.590,.706],[-.816,.644],[-1.025,.682],[-1.079,.813],[-.975,.939],[-.861,.925],[-.836,.848],[-.898,.825]],.025,altin);
  hat([[-.418,.591],[-.615,.556],[-.823,.586],[-1.045,.708],[-1.232,.691],[-1.348,.809],[-1.308,.916]],.017,altin);
  hat([[-.011,.63],[.153,.56],[.467,.565],[.642,.667],[.822,.796],[.931,.781],[.952,.683],[.883,.646],[.847,.678]],.024,altin);
  hat([[.479,.576],[.637,.562],[.839,.615]],.017,hare);
  G.ova(-.211,.628,z,.196,.188,.053,0x68213a,16,7);
  G.ova(-.211,.628,z+s*.039,.16,.16,.033,cam,14,7);
  const ring=[];for(let i=0;i<=23;i++)ring.push([-.211+.174*cos(i*TAU/23),.628+.174*sin(i*TAU/23),z+s*.048]);
  G.tel(ring,.019,altin,6);
  G.yildiz(-.211,.628,z+s*.073,.14,hare,s,5);
  for(const [x,y,r] of [[-.572,.764,.041],[-.735,.753,.034],[-1.241,1.028,.068],[.15,.639,.055],[.357,.634,.05],[.546,.644,.042],[1.096,.869,.06]])
   G.yildiz(x,y,z+s*.014,r,hare,s,4);
  for(const [x,y,r] of [[-.904,.827,.035],[-1.336,.918,.042],[.861,.667,.028],[-.521,.828,.022],[1.071,1.003,.036],[-1.488,1.107,.042]])
   G.ova(x,y,z+s*.012,r,r,r,koy(hare,1.29),8,4);
  // Arkalıklı köşe ve öndeki fener ayakları.
  G.ova(-.918,1.388,.743*s,.088,.086,.088,hare,10,7);
  G.ova(1.152,1.172,.733*s,.119,.099,.093,bakir,10,7);
  G.ova(1.152,1.19,.733*s,.082,.084,.089,hare,9,6);
  G.tel([[1.117,1.122,.68*s],[1.209,1.338,.693*s],[1.41,1.34,.693*s],[1.462,1.229,.693*s]],.026,altin,8,12);
  G.tel([[1.15,1.197,.693*s],[1.045,1.238,.7*s],[1.073,1.329,.7*s],[1.126,1.302,.7*s]],.018,hare,6,9);
 }
 // Çift dizgin Feza'nın yanından ilk halkaya girer. Arka dizgini
 // ön borda üzerindeki pirinç kılavuzdan ikinci halkaya geçir.
 const kose=[[1.121,1.246,.697],[1.154,1.229,.61],[1.199,1.198,.352],
  [1.208,1.18,0],[1.199,1.198,-.352],[1.154,1.229,-.61],[1.121,1.246,-.697]];
 G.tel(kose,.017,0x632932,6,14);
 G.tel(kose.map(([x,y,z])=>[x,y+.014,z]),.005,hare,5,14);
 for(const e of [-1,1]){
  const iz=[];
  for(let n=0;n<=13;n++){
   const a=n*TAU/13;
   iz.push([1.121,1.246+.052*cos(a),e*.697+.051*sin(a)])
  }
  G.tel(iz,.014,hare,6);
  G.tel([[1.208,1.145,e*.373],[1.198,1.193,e*.365]],.026,bakir,7);
  G.ova(1.198,1.197,e*.365,.034,.034,.033,hare,8,5)
 }
 // Ön kaplama ve fiyongun altında sarkan ladin örgüsü.
 G.kutu(1.208,.852,0,.143,.529,1.356,.067,nar,-.108);
 G.kutu(1.215,1.11,0,.134,.095,1.343,.04,altin,-.11);
 G.kutu(-1.574,.937,0,.121,.635,1.326,.058,vise,.106);
 G.kutu(-1.615,1.234,0,.144,.105,1.397,.045,altin);
 for(const x of [1.329,-1.692]){
  const face=x>0?1:-1;
  for(let j=0;j<=12;j++){
   const z=(j-6)*.107,y=(x>0?.878:1.004)+abs(.17*sin(z*2.63));
   G.ova(x,y,z,.082,.088,.13,j%2?0x0e8d5c:0x04554d,8,5,0,0,.36*(j%2?1:-1));
   if(j%3===0)G.ova(x+.084*face,y,z,.053,.054,.054,j%2?altin:nar,7,5)
  }
  const y=x>0?.899:1.058;
  for(const s of [-1,1])G.ova(x+.096*face,y+.029,s*.115,.064,.098,.15,nar,9,6,0,0,-s*.37);

  G.ova(x+.132*face,y,0,.066,.072,.071,vise,8,6);
  cingir(G,x+.095*face,y-.123,0,.078)
 }
 // Kızağın arkasında büzgülü kumaş torba ve hediye kulesi.
 G.sup([[-1.292,.73,0,.19,.19],[-1.315,.852,0,.56,.332],[-1.33,1.189,0,.676,.425],[-1.321,1.42,.011,.542,.332],[-1.288,1.525,.004,.49,.281],[-1.292,1.572,0,.539,.32]],vise,16);
 for(let i=0;i<16;i++){
  const a=TAU*i/16;
  G.ova(-1.292+.269*cos(a),1.535,.493*sin(a),.085,.089,.132,i%2?0xf04242:0xe22c41,8,5,0,-a)
 }
 for(const s of [-1,1]){
  G.tel([[-1.626,1.345,.13*s],[-1.49,1.315,.534*s],[-1.295,1.328,.61*s],[-1.023,1.376,.447*s]],.032,altin,6,10);
  G.yildiz(-1.273,1.258,.654*s,.096,altin,s)
 }
 paket(G,-1.448,1.391,-.399,.421,.55,.342,0x00996d,0xff5e59,-.16,1);
 paket(G,-1.415,1.451,.011,.458,.681,.424,0x7649d7,0xffac34,.144);
 paket(G,-1.329,1.392,.445,.422,.417,.339,0x0cadcf,0xffdf68,.38,1);
 paket(G,-1.098,1.424,.248,.266,.243,.263,0xdb1e5b,krem,.06);
 const sem=iz([[-1.572,1.36,.226],[-1.656,1.84,.284],[-1.761,1.943,.318],[-1.855,1.896,.326],[-1.869,1.774,.333]],24);
 G.sup(sem.map((p,i)=>[...p,.043,.043,i%4<2?beyaz:nar]),beyaz,8);
 return G
}
function beden(mat,fark){
 const A=new Yontu(true),b=fark?0x8d4630:0xc5682c,d=fark?0x673234:0x81312a,
  g=fark?0xc67847:0xf79b3f,bel=fark?0xffcc97:0xffd99c,s=fark?0xd61e3e:0x048773;
 // Geniş kalça, ince karın ve omuzdan yukarı yükselen boyun tek tek profillendi.
 A.sup([[-.801,.095,0,.032,.063,d],[-.748,.048,0,.175,.242,b],[-.61,.027,0,.29,.345,b],[-.437,.018,0,.343,.389,b],[-.221,-.011,0,.321,.364,b],[.011,-.022,0,.305,.346,b],[.183,.011,0,.339,.401,b],[.387,.028,0,.36,.431,b],[.526,.074,0,.309,.367,b],[.628,.119,0,.181,.243,g],[.652,.183,0,.022,.036,g]],b,17);
 A.ova(-.077,-.188,0,.542,.227,.289,bel,15,8,.031);
 A.sup([[.297,.041,0,.293,.363,b],[.375,.211,0,.327,.365,b],[.498,.385,0,.277,.279,b],[.58,.548,0,.231,.229,b],[.692,.698,0,.218,.207,g],[.761,.838,0,.171,.195,g]],b,14);
 A.sup([[.128,.194,0,.152,.158,d],[.164,.335,0,.156,.192,d],[.284,.534,0,.149,.132,d],[.436,.684,0,.112,.126,b],[.61,.779,0,.026,.056,b]],d,10);
 A.ova(.559,.098,0,.21,.436,.284,bel,13,9,-.252);
 for(const i of [-1,0,1]){
  const z=i*.139;
  A.sup([[.615,.235,z,.128,.131,krem],[.649,.107,z,.119,.132,krem],[.638,-.017,z,.116,.109,bel],[.671,-.194+abs(i)*.066,z,.024,.011,bel]],krem,8)
 }
 for(const e of [-1,1]){
  const z=e*.335;
  for(const [x,y,r,k] of [[-.596,.182,.04,.255],[-.451,.226,.058,.289],[-.313,.201,.03,.284],[-.51,.086,.036,.326],[-.39,.113,.041,.32],[-.273,.107,.021,.311]])
   A.ova(x,y,k*e,r,r*.81,r*.43,bel,7,4,.36,-.08,e*-.39);
  // Cilt altından çıkan kar saçakları omuzda kıvrılır.
  for(const [x,y,l] of [[.242,.369,.175],[.174,.293,.144],[.41,.49,.162]]){
   A.sup([[x+.169,y,z*.56,.044,.079],[x+.08,y+.033,z*.51,.069,.087],[x+.023,y+.083,z*.49,.038,.041],[x+.07-l,y+.112,z*.42,.002,.002]],d,7)
  }
  A.tel([[.119,-.37,e*.11],[.108,-.251,e*.29],[.087,-.021,e*.341],[.026,.198,e*.286],[.008,.311,e*.127]],.045,0x5d2622,8,12);
  A.tel([[.103,-.198,e*.31],[.076,-.007,e*.385],[.019,.198,e*.31]],.011,altin,6,5);
  A.tel([[.043,.056,z],[.243,.089,e*.361],[.463,.138,e*.36],[.621,.181,e*.268],[.747,.181,e*.02]],.042,0x53202a,8,11);
  A.tel([[.043,.056,z*1.115],[.243,.093,e*.403],[.463,.149,e*.395],[.621,.193,e*.305]],.009,0xffbd58,5,9);
  A.kutu(.088,.049,e*.382,.162,.16,.065,.025,altin,.176);
  A.kutu(.093,.049,e*.414,.11,.103,.037,.017,d,.176);
  A.ova(.09,.047,e*.447,.035,.035,.018,hare,8,4);
  A.yildiz(.326,.149,e*.414,.052,hare,e)
 }
 // Yün yaka ve ziller.
 A.sup([[.465,.292,0,.286,.308],[.481,.317,0,.322,.336],[.54,.43,0,.29,.314],[.549,.447,0,.269,.293]],s,15);
 for(const h of [.322,.417])A.sup([[.48+(h-.32)*.53,h,0,h<.38?.323:.301,h<.38?.344:.321],[.491+(h-.32)*.53,h+.022,0,h<.38?.323:.301,h<.38?.344:.321]],altin,15);
 for(const e of [-1,1]){
  A.ova(.612,.293,e*.313,.051,.048,.048,altin,8,5);
  const halka=[];for(let j=0;j<=12;j++)halka.push([.496+.045*cos(TAU*j/12),.347+.045*sin(TAU*j/12),.338*e]);
  A.tel(halka,.012,hare,6);A.ova(.496,.347,.304*e,.057,.057,.026,tarcin,8,5);
  cingir(A,.612,.215,e*.322,.069)
 }
 A.yildiz(.826,.255,0,.082,hare,1,5,.08,PI*.5);
 A.ova(.807,.183,0,.041,.047,.044,altin,7,5);
 cingir(A,.822,.11,0,.081);
 return A
}
function percem(A,x,y,z,n,h,c){
 A.sup([[x,y,z,.048,.048],[x-.043,y+.055,z,.072,.077],[x-.068,y+.113,z,.06,.057],[x-.042+n*.34,y+.163+h*.48,z,.033,.034],[x+n,y+.163+h,z,.003,.003]],c,8)
}
function boynuz(A,e,fark){
 const y0=fark?0.05:0;
 function dal(p){
  A.sup(p.map(([x,y,z,r,u])=>[x,y+y0*.4+y0*y,z*e,r*.8,r*.8,u?gec(0x6e3422,0xffce77,u):0x683125]),0x7c3b22,9,[0,0,1]);
  const [x,y,z,r]=p[p.length-1];
  A.ova(x,y+y0*.4+y0*y,z*e,r*.8,r*.95,r*.8,0xffdba0,10,7)
 }
 dal([[-.03,.271,.15,.078,0],[-.069,.403,.201,.071,.09],[-.097,.497,.235,.061,.19],[-.175,.601,.255,.063,.32],[-.272,.651,.298,.061,.48],[-.396,.681,.352,.054,.66],[-.504,.77,.409,.045,.81],[-.557,.891,.416,.033,1]]);
 dal([[-.126,.529,.234,.048,.19],[-.023,.579,.258,.048,.37],[.041,.689,.284,.039,.67],[.044,.763,.272,.028,1]]);
 dal([[-.272,.65,.291,.044,.46],[-.249,.752,.329,.04,.61],[-.277,.87,.379,.035,.84],[-.238,.969,.392,.029,1]]);
 if(fark)dal([[-.43,.716,.38,.037,.76],[-.574,.718,.457,.033,.83],[-.654,.784,.474,.022,1]]);
 A.ova(-.055,.383,e*.184,.083,.052,.087,altin,10,6,.25);
 if(!fark){
  A.tel([[-.456,.731,e*.402],[-.457,.565,e*.411]],.008,hare,5);
  A.yildiz(-.457,.547,e*.414,.07,hare,e,5,-.17)
 }
}
function kafa(mat,fark){
 const H=new Yontu(true),b=fark?0xa55b3e:0xca6725,d=fark?0x603134:0x8d3526,
   g=fark?0xca7950:0xfaa145,al=fark?0x743928:0x813421;
 // Tek parça bombeli alın ve yanak.
 H.sup([[-.292,.086,0,.052,.081,d],[-.252,.082,0,.191,.229,b],[-.147,.086,0,.302,.323,b],[-.023,.071,0,.362,.379,b],[.096,.048,0,.375,.398,g],[.223,.02,0,.351,.365,g],[.325,-.027,0,.282,.274,g],[.407,-.076,0,.168,.165,krem],[.433,-.082,0,.033,.024,krem]],b,20);
 H.ova(.159,-.127,0,.245,.189,.321,0xffd8a1,15,8,.33);
 H.ova(.381,-.162,0,.276,.181,.253,0xffdda5,18,12,.084);
 H.ova(.371,-.249,0,.204,.107,.198,krem,13,7,-.09);
 H.ova(.486,-.093,0,.205,.125,.235,krem,14,8,-.202);
 for(const e of [-1,1]){
  boynuz(H,e,fark);
  // Kaş ve yanak benekleri.
  H.tel([[.224,.251,.291*e],[.294,.29,.23*e],[.35,.288,.175*e],[.39,.256,.142*e]],u=>.009+.013*sin(u*PI),al,7,9);
  H.ova(.137,-.108,e*.331,.09,.056,.032,fark?0xee8272:0xff9a80,14,8,-.16,e*.094,e*-.45);
  for(const [x,y,z] of [[.102,-.089,.352],[.172,-.098,.354],[.137,-.114,.361]])H.ova(x,y,z*e,.011,.009,.01,krem,6,4);
  // Sonu gülümseyen kıvrık ağız.
  H.tel([[.321,-.188,e*.242],[.347,-.22,e*.241],[.405,-.241,e*.233],[.478,-.254,e*.214],[.537,-.252,e*.178],[.598,-.242,e*.121],[.623,-.232,e*.061],[.638,-.229,0]],u=>.008+.006*sin(PI*u),0x46202a,7,16);
  H.ova(.32,-.19,e*.244,.015,.016,.015,0x482021,7,4);
 }
 // Burun, parlayan uç ve sevimli kısa kahküller.
 const bur=fark?0x372334:0xf83240;
 H.ova(.614,-.053,0,.112,.099,.142,bur,19,12,-.17);
 H.ova(.664,.012,.055,.036,.024,.034,fark?0xb99aa2:0xffe0d2,12,8,-.23);
 for(const e of [-1,1])H.ova(.691,-.069,e*.096,.024,.013,.013,fark?0x1f1428:0xa00b29,8,4,0,-.843*e);
 // Ön alna gömülü, her yavruya özel krem sırt izi.
 const yal=fark?0xffc184:0xffebc5;
 if(!fark){
   H.sup([[.475,.035,0,.081,.009],[.482,.066,0,.066,.012],[.472,.116,0,.037,.012],[.454,.188,0,.029,.012],[.443,.222,0,.047,.011],[.404,.272,0,.078,.016],[.386,.302,0,.049,.012],[.368,.332,0,.012,.009]],yal,10)
 }else{
   for(const e of [-1,1]){
    H.ova(.392,.278,.085*e,.022,.044,.024,0xffd697,8,6,.604);
    H.ova(.365,.294,.129*e,.018,.018,.017,0xffcc81,8,5)
   }
   H.ova(.379,.309,0,.024,.049,.034,krem,9,7,.688)
 }
 percem(H,.014,.322,.004,.078,.036,b);
 percem(H,.072,.315,.082,.092,.068,g);
 percem(H,.098,.311,-.044,.129,.029,g);
 H.sup([[.018,.329,0,.107,.075,g],[.124,.371,0,.092,.052,g],[.207,.34,.016,.081,.049,g],[.268,.289,.024,.04,.027,g],[.274,.238,.026,.003,.003,d]],g,8);
 return H
}
function kulak(e,fark){
 const K=new Yontu(true),b=fark?0x884127:0xb9521c;
 K.sup([[.008,0,0,.048,.038,b],[-.085,.013,.112*e,.072,.09,b],[-.149,.073,.227*e,.088,.115,b],[-.21,.119,.293*e,.058,.085,0x823524],[-.273,.194,.343*e,.011,.009,0x6f2622]],b,9,[1,0,0]);
 K.sup([[.031,.01,.057*e,.027,.024],[-.006,.031,.16*e,.038,.064],[-.087,.079,.255*e,.044,.073],[-.131,.135,.302*e,.023,.045],[-.214,.162,.333*e,.011,.009]],0xffab83,8,[1,0,0]);
 return K
}
function goz(e,fark){
 const G=new Yontu(),n=30,iris=fark?0x2a9fc0:0xb0642a,kapak=fark?0xb0663f:0xe08a38,alt=fark?0x9a5236:0xcf7630;
 // Tek parça bombeli mercek. İrisi çevreleyen açık halka tepeden de kesintisiz görünür.
 const merkez=G.v(.015,.008,e*.083,0x241525);
 let son;
 for(const [x,y,z,r,h,c,deg] of [
   [.014,.002,.068,.062,.075,0x1d1220,0],[.014,.001,.055,.084,.1,0x201322,0],
   [.014,.001,.054,.0855,.1015,iris,1],[.011,-.002,.042,.099,.116,iris,1],
   [.011,-.002,.041,.1,.117,0x3a1f28,0],[.009,-.002,.035,.105,.122,0x3a1f28,0],
   [.009,-.002,.034,.1055,.1225,beyaz,0],[.004,-.003,.028,.111,.128,beyaz,0],
   [.004,-.003,.027,.112,.129,kapak,0],[.003,0,.02,.12,.138,kapak,0],
   [.002,0,.018,.122,.14,kapak,0],[-.004,.002,-.006,.13,.15,alt,0],[-.014,.002,-.05,.112,.125,alt,0]
 ]){
  const bas=G.xyz.length/3;
  for(let j=0;j<n;j++){
   const a=j*TAU/n*e;
   G.v(x+cos(a)*r,y+sin(a)*h,z*e,c,deg?1.151-.857*sin(a):1)
  }
  for(let j=0;j<n;j++){
   const k=(j+1)%n;
   if(son===undefined)G.ind.push(merkez,bas+j,bas+k);
   else G.ind.push(son+j,bas+j,bas+k,son+j,bas+k,son+k)
  }
  son=bas
 }
 G.ova(-.018,.05,.058*e,.034,.038,.016,koy(0xffffff,1.25),12,8);
 G.tel([.12,.24,.36,.5,.64,.76,.9].map(u=>[.004+cos(u*PI)*.113,-.002+sin(u*PI)*.131,.029*e]),u=>.004+.009*sin(u*PI),0x3a1c22,7,14);
 G.ova(.05,-.03,e*.062,.016,.016,.011,beyaz,9,6);
 for(let i=0;i<3;i++){const a=2.1+i*.33;G.tel([[.004+cos(a)*.112,sin(a)*.132,.026*e],[.004+cos(a)*.14,sin(a)*.158,.036*e],[-.004+cos(a)*.165,.012+sin(a)*.18,.034*e]],u=>.0085*(1-u)+.0015,0x3a1c22,6)}
 return G
}
function kuyruk(fark){
 const H=new Yontu(true);
 H.sup([[.023,0,0,.04,.05],[-.055,.044,0,.083,.071],[-.156,.107,0,.112,.101],[-.255,.156,0,.07,.064],[-.284,.207,0,.039,.041],[-.31,.231,0,.004,.003]],fark?0x71322a:0xab441e,10);
 H.ova(-.156,.059,0,.145,.051,.082,krem,10,6,-.551);
 return H
}
function bacak(mat,fark,arka){
 const c=fark?0xa65d3d:0xc65d27,g=fark?0x7a3832:0xa94722,b=fark?0x592726:0x572024;
 const A=new Yontu(true),L=new Yontu(true),H=new Yontu(true);
 if(!arka){
  A.sup([[0,.175,0,.042,.041,c],[-.025,.122,0,.121,.136,c],[-.051,.017,0,.132,.159,c],[-.074,-.115,0,.107,.115,c],[-.036,-.251,0,.082,.09,g],[-.003,-.382,0,.06,.067,g],[0,-.486,0,.061,.071,g]],c,10);
 }else{
  A.sup([[0,.219,0,.039,.061,c],[.033,.135,0,.119,.175,c],[.044,.016,0,.143,.197,c],[.078,-.112,0,.131,.163,c],[.072,-.195,0,.106,.114,c],[.009,-.349,0,.077,.082,g],[0,-.483,0,.062,.072,g]],c,10)
 }
 L.sup([[0,.045,0,.042,.038,g],[0,0,0,.079,.084,g],[.002,-.084,0,.063,.066,b],[.008,-.178,0,.051,.054,b],[.009,-.254,0,.047,.053,0x853e24],[.007,-.266,0,.059,.06,krem],[.003,-.318,0,.064,.067,krem],[0,-.421,0,.063,.064,0xd49455],[0,-.474,0,.077,.082,b]],g,9);
 H.sup([[.002,-.128,0,.092,.119,0x2b1521],[.009,-.115,0,.101,.124,0x451e27],[.012,-.071,0,.098,.118,0x573031],[-.004,-.003,0,.078,.086,0x582624],[-.012,.038,0,.034,.042,b]],b,10);
 H.ova(.099,-.081,.006,.035,.032,.071,0x653533,8,4);
 H.tel([[.115,-.064,.002],[.132,-.083,.002],[.129,-.119,.002]],.007,koyu,5);
 return {u:A.bitir(new T.Group(),mat,'Paça'),l:L.bitir(new T.Group(),mat,'Kar tozluğu'),a:H.bitir(new T.Group(),mat,'Toynak')}
}
function bag(g,p,q,h){
 const dx=q.x-p.x,dy=q.y-p.y,dz=q.z-p.z,s=hypot(dx,dy);
 g.position.copy(p);g.rotation.set(atan2(-dz,s),0,atan2(dx,-dy),'ZXY');g.scale.y=hypot(s,dz)/h
}
// Eklemlerin dönme matrisleri ortak toynak, alt ve üst bacak yüzeylerine aktarılır.
function eklemler(par,mat){
 const dag=new Map(),yer=new M(),toynaklar=[];
 function ekle(m,od,g){
  let q=dag.get(od);
  if(!q){q={geo:m.geometry,ad:m.name,takim:[]};dag.set(od,q)}
  // Çizimde kullanılan bilek matrisi aynı zamanda temas noktasını taşır.
  // Sıra Yaldız, Tarçın. Her geyikte önce ön, sonra arka çift (−Z, +Z).
  const taban=od==='a'?noktala(par,0,0,0,'Toynak tabanı'):null;
  if(taban){taban.matrixAutoUpdate=false;toynaklar.push(taban)}
  q.takim.push({m,g,taban})
 }
 function olustur(){
  for(const q of dag.values()){
   const ob=q.mesh=new T.InstancedMesh(q.geo,mat,q.takim.length);
   ob.castShadow=ob.receiveShadow=true;ob.name=q.ad;
   ob.boundingSphere=new T.Sphere(new V(3.91,.84,0),2.417);
   ob.instanceMatrix.setUsage(T.DynamicDrawUsage);par.add(ob)
  }
 }
 function aktar(){
  for(const q of dag.values()){
   for(let i=0;i<q.takim.length;i++){
    const {m,g,taban}=q.takim[i];m.updateMatrix();
    q.mesh.setMatrixAt(i,yer.multiplyMatrices(g.matrix,m.matrix));
    if(taban){
     taban.position.set(.002,-.128,0).applyMatrix4(yer);
     taban.matrix.setPosition(taban.position);taban.matrixWorldNeedsUpdate=true
    }
   }
   q.mesh.instanceMatrix.needsUpdate=true
  }
 }
 return {ekle,olustur,aktar,toynaklar}
}
function geyik(par,mat,fark,x,z,karalt,kemik){
 const g=noktala(par,x,0,z,fark?'Tarçın':'Yaldız'),gog=noktala(g,0,1,0,'Gövde');
 beden(mat,fark).bitir(gog,mat,'Kestane post ve yular');
 const bas=noktala(gog,.673,.68,0,'Baş');
 kafa(mat,fark).bitir(bas,mat,'Yüz ve boynuzlar');
 const ku= kuyruk(fark).bitir(gog,mat,'Kuyruk');
 ku.position.set(-.674,.136,0);
 const gozler=[],kirpikler=[],kulaklar=[];
 for(const e of [-1,1]){
  const pin=noktala(bas,-.109,.226,.208*e,'Kulak');
  kulak(e,fark).bitir(pin,mat,'İç kulak');kulaklar.push(pin);
  const go=noktala(bas,.322,.08,e*.252,'Göz');go.rotation.set(-e*.127,e*.709,0);
  const yuz=goz(e,fark).bitir(go,mat,'Göz ve parıltı',false);
  const p=yuz.geometry.attributes.position,y=new Float32Array(p.count);
  p.setUsage(T.DynamicDrawUsage);
  for(let j=0;j<p.count;j++)y[j]=p.getY(j);
  gozler.push({go,p,y,k:1});
  const kapak=new Yontu(true);
  kapak.tel([[-.104,-.022,.027*e],[-.063,.013,.029*e],[.002,.034,.035*e],[.061,.025,.028*e],[.098,-.011,.026*e]],r=>.004+.009*sin(PI*r),0x361727,7,11);
  const kirpik=kapak.bitir(bas,mat,'Gülümseyen göz',false);
  kirpik.position.copy(go.position);kirpik.rotation.copy(go.rotation);kirpikler.push(kirpik);
 }
 const burun=noktala(bas,.708,-.059,0,'Burun');
 const yular=noktala(gog,.496,.347,fark?-.342:.342,'Başlık');
 const kosum=noktala(gog,.089,.041,fark?-.446:.446,'Koşum');
 const ayak=[],ts=karalt(x,0,z,2.36,1.22,.45);
 for(const ark of [false,true]){
  const {u,l,a}=bacak(mat,fark,ark);
  for(const e of [-1,1]){
   const y=e>0?u.clone():u,t=e>0?l.clone():l,b=e>0?a.clone():a;
   kemik.ekle(y,'u'+fark+ark,g);kemik.ekle(t,'l'+fark,g);kemik.ekle(b,'a',g);const z0=e*(ark?.223:.235);
   ayak.push({y,t,b,P:new V(),Q:new V(),A:new V(),e,z:z0,temas:false,dx:0,dz:0,px:0,pz:0,
    x:ark?-.447:.369,a:ark?-.433:.43,h:ark?.012:-.011,ark,
    iz:karalt(x,0,z+z0,.53,.294,.76)})
  }
 }
 let f=fark?.16:.61,son=-1,ofset=fark?2.37:.26,sonX=par.position.x,onceki=0;
 let sonXG=0,sonZG=0,capraz=0,ilerledi=false,nes=0,nesIlk=0;
 function tick(t,p){
  const hiz=kisa(p.hiz||0,0,8),uc=kisa(p.uc||0),sevin=kisa(p.neseli||0),hop=kisa(p.hop||0),don=kisa(p.don||0,-1,1);
  const dt=son<0?0:t-son,ds=par.position.x-sonX;
  sonX=par.position.x;
  // Çan ve yıldız dokunuşunda gerdan, kulak ve boynuzlar yumuşakça başını kaldırır.
  // İki geçişli kritik sönüm. Zaman adımı değişse de tepki süresi aynı kalır.
  if(son<0||dt<0||dt>.24)nes=nesIlk=sevin;
  else if(dt>0){
   const u=dt*19,iz=Math.exp(-u);
   nes=sevin+(nes-sevin+(nesIlk-sevin)*u)*iz;
   nesIlk=sevin+(nesIlk-sevin)*iz
  }
  // Sahne değişirken hız, konumdan bir kare önce ya da sonra sıfırlanabilir.
  // Hız verisi değişse de son gerçek hareketin destek noktalarını bırakma.
  const ivme=dt>.00001&&dt<.12&&ds>=0&&ds<dt*8.04&&(ds>0||ilerledi||hiz<.009);
  const ham=ivme&&ds>0?kar(ds/dt,hiz,yum(.04,.39,uc)):hiz;
  ilerledi=ds>0;
  const degis=yum(.6,1.47,onceki);
  const v=ivme?onceki+kisa(ham-onceki,-(3.9+5.1*degis)*dt,(5.35+1.65*degis)*dt):ham;
  onceki=v;
  const uzun=1.48+.165*v;
  // Kalkışta kısa adımlardan tam adıma hızda kırılma olmadan geç.
  const iv=kisa(v/1.388),etkin=iv*(.72+iv*(1.56-1.28*iv));
  const hz=v>.0001?v/(uzun*etkin)+uc*.165:uc*.165;
  if(dt<0||dt>.26)f=(t*hz+(fark?.16:.61))%1;else f=(f+dt*hz)%1;
  son=t;
  const u=etkin,sur=yum(.8,3.87,v),trot=yum(1.5,4.9,v);
  const atis=sin(TAU*(f-.048)),boy=fark?1.029:1;
  const sal=sin(t*2.21+ofset),saka=sin(8.2*t+ofset)*nes;
  g.position.x=x-.074*don*(fark?-1:1)+.04*uc*sal;
  g.position.z=z+don*(fark?.132:.096);
  g.position.y=.2*hop+uc*(.074+.093*sin(2.4*t+ofset));
  // Virajda kızak içeri yatar. Toynakların destek düzlemi karda
  // yatay kalır, havalanırken bu düzlem kızağın eğimine yumuşakça katılır.
  const yere=1-yum(0,.221,uc),zem=par.matrixWorld.elements;
  if(zem[5]>.72)g.position.y-=yere*(g.position.x*zem[1]+g.position.z*zem[9])/zem[5];
  g.rotation.set(-yere*par.rotation.x,.041*don,-yere*par.rotation.z,'YXZ');
  g.updateWorldMatrix(false,false);
  const e0=g.matrixWorld.elements;
  const det=e0[0]*e0[10]-e0[8]*e0[2];
  const basar=ivme&&v>0&&abs(det)>.77&&uc<.12&&hop<.06;
  // Kavis dışındaki hayvan daha uzun bir yay çizer. Son gerçek dünya
  // adımının yönü, bir sonraki toynağın yana ne kadar açılacağını verir.
  if(basar){
   const du=e0[12]-sonXG,dv=e0[14]-sonZG;
   const yana=(dv*e0[0]-du*e0[2])/max(dt*1.34,du*e0[10]-dv*e0[8]);
   capraz=kar(capraz,kisa(yana,-.343,.343),1-Math.exp(-17*dt))
  }else capraz=0;
  sonXG=e0[12];sonZG=e0[14];
  gog.position.y=1.014+.038*(boy-1)+.014*sal*(1-u)+u*(.032+.052*atis+.027*sin(TAU*2*f+.49))+(.047+.039*saka)*nes;
  gog.rotation.z=.013*sal+.034*saka+u*(.016*sin(2*TAU*f)+.062*sin(TAU*f+.7))+.106*hop+.073*uc;
  gog.rotation.x=don*.1;
  const hal=t+ofset,yan=pow(max(0,sin(.69*hal+.32)),7)*(1-u*.53);
  bas.rotation.z=-.015+(.043+.036*(1-u))*sin(2.54*hal)+.108*nes+.059*saka+.039*u*sin(TAU*f-1.8)-.045*uc;
  bas.rotation.y=-.131-.031*sin(hal*2.31)-.42*yan-.253*nes+.075*don+.052*sin(f*TAU+.44)*u;
  bas.rotation.x=.049*sin(hal*1.71)+.09*yan;
  ku.rotation.z=.24*sin(t*(5.12+u*2.4)+ofset)+.13*saka;ku.rotation.y=.34*sin(6.62*t+ofset);
  const q=((hal+1)%(fark?3.24:4.17)),acik=1-.961*(1-yum(.011,.094,abs(q-.16)));
  for(let i=0;i<2;i++){
   // Göz açıklığı kirpik yayı boyunca daralır. Yalnızca göz kırparken işlenir.
   const o=gozler[i],kapali=acik<=.201;
   o.go.visible=!kapali;kirpikler[i].visible=kapali;
   if(!kapali&&acik!==o.k){
    const p=o.p,v=p.array,kat=1-acik;
    for(let j=0;j<p.count;j++){
     const x=v[3*j]-.004;
     v[3*j+1]=o.y[j]*acik*(1+kat*(.36-31*x*x))+kat*(.034-4.07*x*x)
    }
    p.needsUpdate=true;o.k=acik;
    o.go.scale.z=.29+.71*acik
   }
   const e=i?1:-1;
   kulaklar[i].rotation.z=.052*sin(hal*5.2+i)+.19*sin(TAU*f+i)*u+.37*pow(max(0,cos(5*hal+i)),21);
   kulaklar[i].rotation.x=e*(.19*u+.15*sal+.36*saka);
   kulaklar[i].rotation.y=e*(.03+.13*sin(TAU*f+i)*u)
  }
  const cg=cos(gog.rotation.z),sg=sin(gog.rotation.z);
  ts.position.x=g.position.x;ts.position.z=g.position.z;
  for(const L of ayak){
   const {P,Q,A,e,ark}=L;
   const beta=kar(.61,.315,sur);
   const phi=ark?(e>0?.082:.582):(e>0?.339:.839);
   // Dörtnalda ön ve arka toynaklar sırayla basar, aynı izde çakışmaz.
   const dg=ark?(e>0?.066:.291):(e>0?.302:.527);
   const ph=(f+kar(phi,dg,trot))%1,move=ph>=beta?1:0;
   const k=move?(ph-beta)/(1-beta):0,aire=sin(k*PI);
   const xb=move?kar(-beta*.5,beta*.5,k*k*(3-2*k))-(1-beta)*k*(1-k)*(1-2*k):beta*.5-ph;
   const swing=aire*aire;
   const dx=xb*uzun;
   const h=kar(0.207,ark?.41:.499,sur)*swing;
   P.set(L.x*cg-L.h*sg,gog.position.y+L.x*sg+L.h*cg,L.z);
   const drift=(ark?-1:1)*(.027*e+.032);
   A.set(L.a+kar(drift,dx,u)+uc*(ark?-.123:.121),
     .129+h*u+.253*hop+uc*(ark?.11:.233),L.z+sur*e*(ark?.051:-.03)+kisa(dx*capraz*u*(1-.89*swing),-.113,.113));
   // Kar üzerinde ayağın basış noktasını, hızlanma ve virajda da koru.
   // Ayağı kaldırınca düzeltmeyi salınımın ilk yarısına yay.
   const wx=e0[12]+A.x*e0[0]+A.y*e0[4]+A.z*e0[8];
   const wz=e0[14]+A.x*e0[2]+A.y*e0[6]+A.z*e0[10];
   // Salınımın ilk ve son bir milimetresinde taban hâlâ kara değiyor.
   const basiyor=h*u<.00079;
   if(!basar){L.dx=L.dz=0}
   else if(!move||(basiyor&&k<.5)){
    const ux=L.px-wx,uz=L.pz-wz;
    L.dx=L.temas?kisa((ux*e0[10]-uz*e0[8])/det,-.453,.453):0;
    L.dz=L.temas?kisa((uz*e0[0]-ux*e0[2])/det,-.079,.079):0
   }
   const dus=move?1-yum(0,.58,k):1;
   const sabit=dus*yum(.003,.32,v)*(1-yum(.03,.12,uc));
   A.x+=L.dx*sabit;A.z+=L.dz*sabit;
   L.temas=basar&&basiyor;
   const taban=e0[13]+A.x*e0[1]+A.y*e0[5]+A.z*e0[9];
   if(taban<.129&&e0[5]>.7)A.y+=(.129-taban)/e0[5];
   // Kısalan adımda arka toynağın ön topuğa çarpmasını önle.
   if(ark){
    const on=ayak[e>0?1:0].A;
    const yon=on.x-A.x;
    if(yon<.285&&abs(A.y-on.y)<.242){
     const bosluk=sqrt(max(0,.25*.25-(A.z-on.z)**2-(A.y-on.y)**2));
     A.x=min(A.x,on.x-bosluk)
    }
   }
   L.px=e0[12]+A.x*e0[0]+A.y*e0[4]+A.z*e0[8];
   L.pz=e0[14]+A.x*e0[2]+A.y*e0[6]+A.z*e0[10];
   const dX=A.x-P.x,dY=A.y-P.y,dist=hypot(dX,dY);
   const aci=.928*.928-dist*dist;
   const plie=(ark?-1:1)*(.047+sqrt(.5*(aci+sqrt(aci*aci+.000676)))*.364+.041*swing*u);
   Q.set(P.x+dX*.525-dY*plie/dist,P.y+dY*.525+dX*plie/dist,L.z+.526*(A.z-L.z));
   bag(L.y,P,Q,.478);bag(L.t,Q,A,.473);
   L.b.position.copy(A);L.b.rotation.z=u*aire*(-.302*sin(TAU*k)-.145)+uc*.23;
   const r=g.matrix.elements;
   L.iz.position.x=g.position.x+r[0]*A.x+r[8]*A.z;L.iz.position.z=g.position.z+r[2]*A.x+r[10]*A.z;
   L.iz.scale.x=.502+h*u*.42;L.iz.scale.y=.273+h*u*.29;
   L.iz.userData.ka=.67*(1-.83*swing*u)*(1-hop)
  }
 }
 return {tick,burun,yular,kosum,gog,g}
}
function fenerler(par,mat,ates,parla){
 const D=noktala(par,1.467,1.234,.692,'Fener');
 const E=noktala(par,1.467,1.234,-.692,'Fener');
 const takim=[D,E],isik=takim.map(o=>parla(o,.002,-.224,0,.87,0xffab33,.68));
 const F=new Yontu(true),L=new Yontu(true);
 F.tel([[0,0,0],[0,-.077,0]],.02,0x693027,6);
 F.sup([[0,-.036,0,.025],[0,-.06,0,.069],[0,-.128,0,.128],[0,-.15,0,.133]],altin,8);
 F.sup([[0,-.306,0,.118],[0,-.342,0,.125],[0,-.365,0,.083],[0,-.389,0,.023]],altin,8);
 F.ova(0,-.359,0,.044,.083,.045,bakir,8,5);
 L.sup([[0,-.137,0,.098],[0,-.169,0,.114],[0,-.292,0,.114],[0,-.313,0,.099]],0xffe887,8);
 for(let i=0;i<4;i++){
  const x=cos(PI*(.25+i*.5))*.113,z=sin(PI*(.25+i*.5))*.113;
  F.tel([[x,-.144,z],[x,-.316,z]],.012,0x794222,5)
 }
 const parca=(g,m,ad)=>{
  const geo=g.bitir(new T.Group(),m,ad,false).geometry;
  const l=new T.InstancedMesh(geo,m,2);
  l.name=ad;l.instanceMatrix.setUsage(T.DynamicDrawUsage);
  l.boundingSphere=new T.Sphere(new V(1.47,1,0),1.1);
  par.add(l);return l
 };
 const kafes=parca(F,mat,'Fener kafesi'),isiklar=parca(L,ates,'Işık');
 function tick(t,u){
  for(let i=0;i<2;i++){
   const h=takim[i];
   h.rotation.z=.125*u+.123*sin(t*7.4+.7*i)*u+.037*sin(t*3);
   h.updateMatrix();
   kafes.setMatrixAt(i,h.matrix);isiklar.setMatrixAt(i,h.matrix);
   isik[i].material.opacity=.68+.056*sin(8.44*t+i)+.06*sin(t*2.3)
  }
  kafes.instanceMatrix.needsUpdate=true;isiklar.instanceMatrix.needsUpdate=true
 }
 return {D,tick}
}
function doku(be,par=1){
 const w=48,p=new Uint8Array(w*w*4);
 for(let j=0;j<w;j++)for(let i=0;i<w;i++){
  const r=kisa(1-((j+.5)/24-1)**2-((i+.5)/24-1)**2);
  const h=be?pow(r,2.41):pow(1-sqrt(1-r),2.34);
  p.set([255,255,255,Math.round(h*255*par)],(i+j*w)*4)
 }
 const t=new T.DataTexture(p,w,w,T.RGBAFormat,T.UnsignedByteType);
 t.magFilter=T.LinearFilter;t.minFilter=T.LinearFilter;t.needsUpdate=true;return t
}
// Hareketli dizginler. Örgüler iki uçtaki gerçek çapa noktalarında kalır.
function dizginler(root,mat){
 // Altı halat tek dinamik geometriyi paylaşır. Kesitler eğrinin analitik
 // teğetine dik kalır, uç noktalar her karede tam olarak çapalara oturur.
 const W=new Yontu();
 let pos,nrm;
 function ek(r,c,renk2,n=18,k=6){
  const ilk=W.xyz.length/3;
  for(let i=0;i<=n;i++){
   for(let j=0;j<k;j++)W.v(0,0,0,j===0||j===3?renk2:c);
   if(i)W.kopru(ilk+(i-1)*k,ilk+i*k,k)
  }
  const q=cember(k);
  return (A,B,kayma,boy)=>{
   const x=B.x-A.x,y=B.y-A.y,z=B.z-A.z;
   const p=pos.array,b=nrm.array;
   let id=ilk*3;
   for(let i=0;i<=n;i++){
    const h=i/n,d=4*h*(1-h),e=1.234-.468*h,buk=4-8*h;
    const px=A.x+x*h,py=A.y+y*h-d*boy,pz=A.z+z*h+d*e*kayma;
    const dy=y-buk*boy,dz=z+(buk*e-.468*d)*kayma;
    const yatay=sqrt(x*x+dy*dy),len=sqrt(yatay*yatay+dz*dz)||1;
    const vx=yatay?dy/yatay:1,vy=yatay?-x/yatay:0;
    const ux=vy*dz/len,uy=-vx*dz/len,uz=yatay/len;
    for(let j=0;j<k;j++){
     const uc=q[j][0],vc=q[j][1];
     const nx=ux*uc+vx*vc,ny=uy*uc+vy*vc,nz=uz*uc;
     b[id]=nx;b[id+1]=ny;b[id+2]=nz;
     p[id]=px+nx*r;p[id+1]=py+ny*r;p[id+2]=pz+nz*r;
     id+=3
    }
   }
  }
 }
 function kur(){
  const geo=new T.BufferGeometry();
  pos=new T.BufferAttribute(new Float32Array(W.xyz.length),3).setUsage(T.DynamicDrawUsage);
  nrm=new T.BufferAttribute(new Float32Array(W.xyz.length),3).setUsage(T.DynamicDrawUsage);
  geo.setAttribute('position',pos);geo.setAttribute('normal',nrm);
  geo.setAttribute('color',new T.Float32BufferAttribute(W.rgb,3));geo.setIndex(W.ind);
  const ip=new T.Mesh(geo,mat);ip.name='Deri dizginler';ip.frustumCulled=false;
  root.add(ip);W.xyz.length=W.rgb.length=W.ind.length=0
 }
 function aktar(){pos.needsUpdate=true;nrm.needsUpdate=true}
 return {ek,kur,aktar}
}
window.NoelKizak=function NoelKizak(){
 const root=new T.Group();root.name='Kutup yıldızı';
 const sasi=noktala(root,0,0,0,'Kızak rayları'),g=noktala(root,0,0,0,'Yaylı gövde');
 const mat=new T.MeshPhongMaterial({vertexColors:true,shininess:23,specular:0x38302b,side:T.DoubleSide});
 const ates=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,toneMapped:false});
 const zemin=doku(true),parlak=doku(false);
 const lekeler=[];
 function karalt(x,y,z,w,d,k){
  const a={position:new V(x,y+.018,z),scale:new V(w,d,1),userData:{ka:k}};
  lekeler.push(a);return a
 }
 function golgeYap(){
  const b=new T.BufferGeometry(),n=lekeler.length,v=[],ix=[];
  for(let i=0;i<n;i++){
   v.push(0,0,1,0,0,1,1,1);
   const a=i*4;ix.push(a,a+1,a+2,a+1,a+3,a+2)
  }
  const pos=new T.BufferAttribute(new Float32Array(n*12),3).setUsage(T.DynamicDrawUsage),
        color=new T.BufferAttribute(new Float32Array(n*16).fill(1),4).setUsage(T.DynamicDrawUsage);
  b.setAttribute('position',pos);b.setAttribute('uv',new T.Float32BufferAttribute(v,2));b.setAttribute('color',color);b.setIndex(ix);
  b.boundingSphere=new T.Sphere(new V(1.89,0,0),5);
  const s=new T.Mesh(b,new T.MeshBasicMaterial({color:0x332557,map:zemin,vertexColors:true,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));
  s.name='Kar teması';root.add(s);
  return (kuvvet)=>{
   s.visible=kuvvet>.003;if(!s.visible)return;
   for(let i=0;i<n;i++){
    const a=lekeler[i],k=a.userData.ka*kuvvet,h=a.scale.x*.5,g=a.scale.y*.5,x=a.position.x,y=a.position.y,z=a.position.z;
    const j=i*4;
    pos.setXYZ(j,x-h,y,z+g);pos.setXYZ(j+1,x+h,y,z+g);
    pos.setXYZ(j+2,x-h,y,z-g);pos.setXYZ(j+3,x+h,y,z-g);
    for(let t=0;t<4;t++)color.setW(j+t,k)
   }
   pos.needsUpdate=true;color.needsUpdate=true
  }
 }
 function parla(g,x,y,z,r,c,a){
  const q=new T.Sprite(new T.SpriteMaterial({map:parlak,color:c,opacity:a,transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}));
  q.name='Bal ışığı';q.position.set(x,y,z);q.scale.setScalar(r);g.add(q);return q
 }
 karalt(-.12,0,0,4.55,2.62,.43);
 for(const side of [-1,1])karalt(-.16,0,.612*side,3.65,.337,.49);
 chassis(mat).bitir(sasi,mat,'Kavisli kayaklar');
 vasita(mat).bitir(g,mat,'Yıldızlı kar kızağı');
 const feza=noktala(g,.34,1.013,.302,'Feza'),baba=noktala(g,-.434,1.094,-.214,'Noel Baba'),
  torba=noktala(g,-1.415,2.16,.011,'Hediye çıkışı'),izler=[noktala(sasi,-1.456,.03,.612),noktala(sasi,-1.456,.03,-.612)];
 const F=fenerler(g,mat,ates,parla);
 const fenerYeri=noktala(F.D,0,-.223,0,'Fener merkezi');
 const kemik=eklemler(root,mat);
 const G=[geyik(root,mat,false,3.347,.764,karalt,kemik),geyik(root,mat,true,4.452,-.684,karalt,kemik)];
 kemik.olustur();
 const kumanda=noktala(g,1.218,1.113,-.023,'Dizginler');
 const burun=G[0].burun;
 const nos=parla(burun,.022,.009,.045,.495,0xff5034,.429);
 const kanca=[],bus=[],sirt=[],bagli=[],ipler=dizginler(root,mat),golge=golgeYap();
 for(const e of [1,-1]){
  kanca.push(noktala(g,1.196,.688,e*.668));
  bus.push(noktala(g,1.121,1.246,e*.697));
  sirt.push(ipler.ek(.032,0x532232,0xf1ac47));
  bagli.push([ipler.ek(.016,0x52221f,0xe59842,17,5),ipler.ek(.017,0x783021,0xf8b141,19,5)])
 }
 ipler.kur();
 const A=new V(),B=new V(),C=new V(),D=new V(),J=new V(),kilit=new V(),I=new M();
 function tick(t,p={}){
  root.updateWorldMatrix(true,false);
  const tut=p.el&&Number.isFinite(p.el.x);
  // Parmak bir önceki yay konumunda ölçüldü. Yayı hareket ettirmeden
  // önce eli koltuğa göre saklayıp dizgin uçlarına yeni pozu geri uygula.
  if(tut){
   J.copy(p.el);
   if(baba.children.length)J.applyMatrix4(I.copy(g.matrix).invert())
  }
  const u=kisa((p.hiz||0)/6),uc=kisa(p.uc||0),hop=kisa(p.hop||0),don=kisa(p.don||0,-1,1);
  g.position.y=.008+u*(.012*sin(t*12)+.005*sin(t*7.37))+.026*hop;
  g.rotation.z=u*(.007*sin(t*6.7)+.004*sin(t*12.2))+.034*hop;
  g.rotation.x=don*.026;g.updateMatrix();
  F.tick(t,u);
  G[0].tick(t,p);G[1].tick(t,p);
  kemik.aktar();
  nos.material.opacity=.45+.169*sin(5.167*t);
  if(!tut)J.copy(kumanda.position);
  if(!tut||baba.children.length)J.applyMatrix4(g.matrix);
  for(let i=0;i<2;i++){
   const gey=G[i];
   gey.gog.updateMatrix();I.multiplyMatrices(gey.g.matrix,gey.gog.matrix);
   A.copy(kanca[i].position).applyMatrix4(g.matrix);
   B.copy(gey.kosum.position).applyMatrix4(I);
   C.copy(bus[i].position).applyMatrix4(g.matrix);
   D.copy(gey.yular.position).applyMatrix4(I);
   const e=i?-1:1;
   sirt[i](A,B,e*.149,.047+.037*(1-u)+.024*sin(t*8));
   if(!i)kilit.copy(C);
   const yan=tut?(i?.396:.444):.03,sark=tut?(i?.273:.322):.062;
   bagli[i][0](J,tut?kilit:C,yan,sark+.017*sin(t*3.29));
   bagli[i][1](C,D,e*.357,.12+.036*sin(t*6.26+.72*i))
  }
  ipler.aktar();
  golge(max(0,1-1.64*uc-.612*hop))

 }
 tick(0);
 return {root,feza,baba,torba,fener:fenerYeri,burun,izler,toynaklar:kemik.toynaklar,tick}
};
Object.defineProperty(window.NoelKizak,'Yontu',{value:Yontu});
})();

