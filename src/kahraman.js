/* Feza, Noel Baba ve mahalledeki çocuklar.
   Sağ el yerel -X, bakış +Z, +Y yukarıda. Geometri tek seferde örülür.
   Rijit parçalar ayrı, bir parçanın keçe, süs ve dikişleri tek yüzey grubudur. */
(function(T){
'use strict';
const {sin,cos,abs,min,max,sqrt,exp,PI,pow}=Math, TAU=2*PI, V=T.Vector3;
const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x, mix=(a,b,x)=>a+(b-a)*x;
function smooth(a,b,x){let y=clamp((x-a)/(b-a));return y*y*(3-2*y)}
function cat(a,b,c,d,t){return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)))}
const down=new V(0,-1,0),pigment=new Map(),kayit=new Map();
const renk=c=>{if(typeof c==='object')return c;if(!pigment.has(c))pigment.set(c,new T.Color(c));return pigment.get(c)};
const ac=(c,r=.6)=>renk(c).clone().lerp(renk(0xfff3d8),r);
const koy=(c,r=.6)=>renk(c).clone().multiplyScalar(r);
// Tek bir 128² kumaş örneği, kazağın ilmeklerini yakından belli eder. Mipmap uzakta dokuyu yumuşatır.
function ornek(){
 let n=128,data=new Uint8Array(n*n*4),seed=37;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   let u=(x%16)/16,v=(y%16)/16,s=abs(u-.5)*2;
   seed=(Math.imul(seed,1664525)+1013904223)>>>0;
   let sıra=cos((v-.46*s)*TAU),ip=sin(2*u*TAU+.39*sin(v*TAU)),c=233+8*sıra+6*ip+6*sin(s*PI)+(seed/4294967296-.5)*15,
   p=4*(y*n+x);
   data[p]=data[p+1]=data[p+2]=min(255,c);data[p+3]=255
 }
 data[0]=data[1]=data[2]=255;
 const a=new T.DataTexture(data,n,n,T.RGBAFormat);
 a.wrapS=a.wrapT=T.RepeatWrapping;a.generateMipmaps=true;a.minFilter=T.LinearMipmapLinearFilter;a.magFilter=T.LinearFilter;a.needsUpdate=true;return a;
}
const mat=new T.MeshPhongMaterial({vertexColors:true,specular:0x151116,shininess:13,map:ornek()});
mat.name='Oyuncak • keçe';
const taze=(x,y,z)=>new V(x,y,z);
function node(parent,name,x=0,y=0,z=0){let o=new T.Group();o.name=name;o.position.set(x,y,z);if(parent)parent.add(o);return o}
// Rig, kumaşın hareket ettiği gövdeyi ve arada bir görünen küçük işaretleri
// ayrı tutar. Her parçanın yalnız bir ebeveyni var. Bağ matrisi birim olduğu
// için noktalar eklemlerinin kendi uzayında kalır, pozlar deforme olmaz.
function mesh(parent,geo,name){
 const ayri=name==='gövde'||name==='Kapalı göz'||name==='Uçan kalp';
 const o=ayri?new T.Mesh(geo,mat):new T.Bone();
 if(!ayri)o.geometry=geo;
 o.name=name;o.castShadow=true;o.receiveShadow=true;parent.add(o);return o
}
function iskeletiDik(ana,kalip){
 const bones=[];
 ana.traverse(o=>{if(o.isBone)bones.push(o)});
 if(!kalip.rig){
   const geos=bones.map(o=>o.geometry),total=geos.reduce((a,g)=>a+g.attributes.position.count,0);
   const geom=new T.BufferGeometry(),weights=new Uint8Array(total*4),ids=new Uint8Array(total*4);
   for(let key of ['position','normal','color','uv']){
     // Hareketin konumları 32 bit kalsın. Yeni aygıtlarda renk ve normal
     // gibi dar aralıklı sayılar 16 bit yer tutar. Eski Safari'de varsayılanı kullan.
     const Data=key!=='position'&&typeof Float16Array==='function'?Float16Array:Float32Array;
     const stride=geos[0].attributes[key].itemSize,buffer=new Data(total*stride);let x=0;
     for(let g of geos){
       let a=g.attributes[key].array;
       buffer.set(a,x);
       g.setAttribute(key,new T.BufferAttribute(buffer.subarray(x,x+a.length),stride));
       x+=a.length
     }
     geom.setAttribute(key,new T.BufferAttribute(buffer,stride))
   }
   const idx=new Uint16Array(geos.reduce((a,g)=>a+g.index.count,0));let off=0,ind=0;
   for(let j=0;j<geos.length;j++){
     const g=geos[j],n=g.attributes.position.count,source=g.index.array;
     for(let i=0;i<source.length;i++)idx[ind++]=off+source[i];
     for(let i=0;i<n;i++){const u=4*(off+i);ids[u]=j;weights[u]=255}
     off+=n
   }
   geom.setIndex(new T.BufferAttribute(idx,1));
   geom.setAttribute('skinIndex',new T.BufferAttribute(ids,4));
   geom.setAttribute('skinWeight',new T.BufferAttribute(weights,4,true));
   kalip.rig=geom
 }
 const model=new T.SkinnedMesh(kalip.rig,mat);
 model.name='Örgü';model.castShadow=true;model.receiveShadow=true;
 model.boundingSphere=new T.Sphere(new V(0,.677,0),1.126);
 model.bind(new T.Skeleton(bones,bones.map(()=>new T.Matrix4())),new T.Matrix4());
 ana.add(model)
}
// Sıra sıra dikilen halkalar aynı geometri ve aynı boya paletini kullanır.
class Bicim{
 constructor(uzak){this.p=[];this.c=[];this.f=[];this.lo=uzak;this.uv=[];this.yun=0}
 nokta(x,y,z,c,k){
   this.p.push(x,y,z);
   if(this.yun){this.uv.push((x+.67*z)*this.yun,(y-.18*z)*this.yun);k*=1.075}
   else this.uv.push(1/256,1/256);
   this.c.push(c.r*k,c.g*k,c.b*k)
 }
 dik(base,n,m){for(let j=0;j<m;j++,base+=n)for(let i=0;i<n;i++){
  let a=base+i,b=base+((i+1)%n);this.f.push(a,b,a+n,b,b+n,a+n)
 }}
 // Radius y boyunca serbestçe değişir. [y, en, derinlik, z, x].
 form(c,rows,n=16,boya){
  let a=this.p.length/3;c=renk(c);if(this.lo&&n<25)n=max(9,Math.round(n*.81));
  for(let j=0;j<rows.length;j++){
   const [y,rx,rz=rx,z=0,x=0]=rows[j],h=j/(rows.length-1);
   for(let i=0;i<n;i++){
    const w=i*TAU/n,px=x+rx*sin(w),pz=z+rz*cos(w);
    const boy=boya?boya(px,y,pz,w,h,c):c;
    this.nokta(px,y,pz,boy,.79+.21*h+.036*cos(w+.43))
   }
  }
  this.dik(a,n,rows.length-1);
 }
 tane(c,x,y,z,rx,ry=rx,rz=rx,n=10,m=6,r=0){
  const a=this.p.length/3; c=renk(c);if(this.lo){n=max(5,Math.round(n*.73));m=max(3,Math.round(m*.69))}
  let q=cos(r),u=sin(r);
  // Her kutupta tek köşe. İp inceliğindeki süsler için yeterli kesit kullan.
  const cap=this.hassas?1:max(rx,ry,rz);
  if(cap<.019){n=min(n,8);m=min(m,5)}
  else if(cap<.036){n=min(n,12);m=min(m,6)}
  else if(cap<=.058){n=min(n,14);m=min(m,7)}
  this.nokta(x+ry*u,y-ry*q,z,c,.72);
  for(let j=1;j<m;j++){
   let b=PI*(j/m-.5),rr=cos(b),yy=ry*sin(b);
   for(let i=0;i<n;i++){
    let th=TAU*i/n, xx=rx*rr*sin(th);
    this.nokta(x+xx*q-yy*u,y+xx*u+yy*q,z+rz*rr*cos(th),c,.86+.14*sin(b)+.055*rr*cos(th+.61))
   }
  }
  const top=this.p.length/3,ust=top-n;
  this.nokta(x-ry*u,y+ry*q,z,c,1);
  this.dik(a+1,n,m-2);
  for(let i=0;i<n;i++){
    let j=(i+1)%n;
    this.f.push(a,a+1+j,a+1+i,ust+i,ust+j,top)
  }
 }
 // Kürk: tek parça, yumuşak dalgalı halka (R>0) ya da top (R=0). Boncuk boncuk durmaz.
 kurk(c,x,y,z,R,Rz,r,ry,n=72,m=14,d=.13){
  const a=this.p.length/3;c=renk(c);const koyu=renk(0xcfd6e6);
  for(let j=0;j<=m;j++)for(let i=0;i<n;i++){
   const w=TAU*i/n,h=R?TAU*j/m:PI*(j/m-.5),k=R?3:1;
   const g=.55*sin(13*w+2.1*sin(k*h*2+w*2))*cos(k*h+1.3*sin(5*w))+.3*sin(23*w-k*3*h)+.25*sin(9*w+k*5*h),u=1+d*g*(R?1:cos(h)*.9+.1);
   const cx=R?cos(h):0,q=R?R+r*u*cx:r*u*cos(h),qz=R?Rz+r*u*cx:r*u*cos(h),yy=ry*u*sin(h);
   this.nokta(x+q*sin(w),y+yy,z+qz*cos(w),renk(c).clone().lerp(koyu,clamp(.32-.5*g)*.55),.9+.1*sin(h))
  }
  this.dik(a,n,m)
 }
 // Konik, bez kıvrımı veya bukle; kesit ilk noktanın normalinden eğri boyunca taşınır.
 buk(c,pp,r=.005,n=6,adim=2,ez=1){
  if(this.lo){n=max(4,Math.round(n*.74));adim=max(1,Math.round(adim*.68))}
  if(r<=.008){
   n=min(n,5);
   if(pp.length>=6||r<=.005)adim=min(adim,2)
  }
  const b=this.p.length/3,last=pp.length-1;let N=last*adim;
  let curve=[],p0,p1,p2,p3;
  c=renk(c);
  for(let j=0;j<=N;j++){
    let k=min(last-1,(j/adim)|0),t=j/adim-k;
    p0=pp[max(k-1,0)];p1=pp[k];p2=pp[k+1];p3=pp[min(last,k+2)];
    curve.push([cat(p0[0],p1[0],p2[0],p3[0],t),cat(p0[1],p1[1],p2[1],p3[1],t),cat(p0[2],p1[2],p2[2],p3[2],t),
     max(.00015,cat(p0[3]??r,p1[3]??r,p2[3]??r,p3[3]??r,t))])
  }
  // Eğriyi yalnızca kalınlık ve yüzeyin biçimi gerektiren noktalardan ör.
  // Boyut denetimi örgünün uç kısımlarını ve yüzün ince çizgilerini korur.
  if(N>2){
   const eps=this.lo?.0018:this.hassas?.0004:this.yun?.00156:r<.007?.00075:.00116;
   let n=0;
   for(let i=1;i<N;i++){
    const a=curve[n],b=curve[i],c=curve[i+1];
    let aa=0,bb=0,ab=0;
    for(let j=0;j<4;j++){
      let x=b[j]-a[j],z=c[j]-a[j];aa+=x*x;bb+=z*z;ab+=x*z
    }
    if(ab<=0||ab>=bb||aa*bb-ab*ab>eps*eps*bb)curve[++n]=b
   }
   curve[++n]=curve[N];N=n
  }
  let ns=taze(0,0,1),rt=new V(),dir=new V();
  for(let j=0;j<=N;j++){
   let f=curve[max(0,j-1)],p=curve[j],h=curve[min(N,j+1)];
   dir.set(h[0]-f[0],h[1]-f[1],h[2]-f[2]).normalize();
   if(abs(ns.dot(dir))>.999)ns.set(0,1,0);
   rt.crossVectors(dir,ns).normalize();ns.crossVectors(rt,dir).normalize();
   for(let i=0;i<n;i++){
    let th=TAU*i/n,w=p[3]*sin(th),e=ez*p[3]*cos(th);
    this.nokta(p[0]+ns.x*e+rt.x*w,p[1]+ns.y*e+rt.y*w,p[2]+ns.z*e+rt.z*w,c,.90+.082*cos(th-.33)+.025*sin(th))
   }
  }
  this.dik(b,n,N)
 }
 // Nakış, cep kapağı, yıldız ve toka gibi yumuşak kabartmalar.
 kabart(c,xy,x,y,z,s,rz=0,dir=0,deep=.002){
  let a=this.p.length/3,n=xy.length;c=renk(c);
  let Co=cos(rz)*s,Si=sin(rz)*s,U=cos(dir),W=sin(dir);
  this.nokta(x+W*deep,y,z+U*deep,c,1);
  for(let j=0;j<n;j++){
   let [xx,yy]=xy[j],u=xx*Co-yy*Si,v=yy*Co+xx*Si;
   this.nokta(x+u*U,y+v,z-u*W,c,.93+.064*yy);
   this.f.push(a,a+j+1,a+((j+1)%n)+1)
  }
 }
 bitir(){
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(this.p,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(this.c,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2));
  geo.setIndex(this.f);
  if(this.kivrim){
   let otur=new Float32Array(this.p);
   // Minderde montun arka kısmı oturakta kalır, ön etek dizlerde toplanır.
   for(let i=this.kivrim;i<otur.length;i+=3){
     let x=otur[i],y=otur[i+1],z=otur[i+2];
     let kat=max(smooth(-.083,.042,z),smooth(.051,.151,abs(x))*.91)*smooth(.518,.305,y);
     otur[i+1]+=.116*kat;
     otur[i+2]+=.013*kat
   }
   geo.morphAttributes.position=[new T.BufferAttribute(otur,3)];
   // Sağ ve sol etekler dizin öne çıkmasına ayrı cevap verir.
   for(let u of [-1,1]){
     const adim=new Float32Array(this.p);
     for(let i=this.kivrim;i<adim.length;i+=3){
      const x=adim[i],y=adim[i+1],z=adim[i+2],
       kat=smooth(-.009,.093,z)*smooth(.509,.306,y)*smooth(-.097,.073,u*x);
      adim[i]+=x*.058*kat;adim[i+1]+=.031*kat;adim[i+2]+=.109*kat
     }
     geo.morphAttributes.position.push(new T.BufferAttribute(adim,3))
   }
  }
  geo.computeVertexNormals();geo.computeBoundingSphere();return geo;
 }
}
const yildiz=Array.from({length:10},(_,i)=>{let th=TAU*i/10,l=i%2?.53:1;return [-sin(th)*l,cos(th)*l]});
const baklava=[[0,1],[-.74,0],[0,-1],[.74,0]];
function desen(g,sec,x,y,z,s,c,rz=0,dir=0){
 let shape=sec%2?baklava:yildiz;
 g.kabart(koy(c,.37),shape,x,y-.0025,z,s*1.10,rz,dir,.001);
 g.kabart(c,shape,x+sin(dir)*.002,y,z+cos(dir)*.002,s,rz,dir,.004);
}
const krem=0xfff3d6, kar=0xfff9ef, sari=0xffc43b,kirmizi=0xd61930,bronz=0xa24a1f, koyu=0x291629;
const deriler=[0xffba8e,0xed996c,0xb56240,0xffc7a3,0x955233,0xeaa172,0xffbb8d,0xca7655];
const saclar=[0x642e22,0x2b1720,0xad4730,0x5b2419,0x341719,0xc3752f,0x442126,0x26192a];
// Mont, fitil, yaka, örgü, arma, eldiven
const iplikler=[
 [0x007e72,0x084952,0xf7492d,0x05ad93,0xffd438,0xffae27],
 [0xdd285e,0x84264c,0xffd74c,0xc72259,0xffd94d,0x6a285a],
 [0xf69018,0x8e372a,0x0ba89c,0x25588e,0xffd043,0x0e948b],
 [0x2365c2,0x283870,0xfc453d,0x3192d9,0xffdf80,0xd73332],
 [0x6c3ab7,0x532951,0xf484be,0x8241ab,0xffbc50,0x51256c],
 [0x069a95,0x155574,0xffdc55,0xf35525,0xefffea,0xc74625],
 [0xf06036,0x892739,0x5adfba,0x008785,0xffe06a,0x3a4262],
 [0x1a9ab9,0x333675,0xfa4871,0x9c2271,0xffdc86,0xf33b57],
 [0x67952c,0x2d5b3c,0xff8249,0x225e55,0xffbf52,0x8d352a],
 [0x8a338a,0x421952,0xffae42,0xf58a33,0x95fbe9,0x572355],
 [0xb91f37,0x611f32,0x87dfcf,0xc82241,0xffecb2,0x1a5b66]
];
function kim(tip,id){
 const baba=tip==='baba',feza=tip==='feza',cocuk=!feza&&!baba;
 const [mont,fitil,atki,bere,arma,el]=baba?[0xd41627,0x87122a,kar,0xe21e29,0xffc831,kirmizi]:
 iplikler[feza?0:1+(id*7+Math.floor(id/10)*3)%10];
 return {tip,id,baba,cocuk,feza,mont,fitil,atki,bere:cocuk?bereRengi[id]??bere:bere,arma,el,deri:baba?0xffbd98:feza?0xffcda6:deriler[(id*3+(id/4|0))%8],
 sac:baba?kar:feza?0x65351f:saclar[(id+(id/4|0))%8],pala:baba?0xa1babd:feza?0x683324:0x43221d,
 varyant:cocuk?(id*3+Math.floor(id/5))%7:0,katsayi:baba?1.62:feza?1:(.886+.154*((id*13+5)%19)/18),
 cm:baba?.844:.93, omuz:baba?.18:.142, yaka:baba?.654:.671, kol:baba?.164:.145, onkol:baba?.187:.162}
}


function yuz(g,k){
 const {deri:c,baba:b,cocuk:l}=k, koyuYan=renk(c).clone().lerp(renk(0x811931),.38),al=renk(c).clone().lerp(renk(0xff3946),b?.65:.58),
 pembe=renk(c).clone().lerp(renk(0xff633e),.4);
 let q=b?1.035:1;
 const yanaklar=[
 [-.197,.001,.001,.019],[-.19,.054,.073,.027],[-.175,.108,.123,.029],[-.149,.151,.156,.024],
 [-.122,.179,.174,.018],[-.102,.195,.186,.012],[-.081,.206,.193,.009],[-.058,.213,.198,.005],
 [-.037,.216,.199,.002],[-.016,.217,.199,0],[.018,.218,.201,-.002],[.054,.219,.202,-.004],
 [.094,.216,.197,-.011],[.13,.203,.184,-.016],[.166,.179,.165,-.017],[.19,.129,.129,-.02],
 [.207,.067,.082,-.015],[.21,.001,.001,0]
 ];
 if(b)for(let p of yanaklar){p[1]*=q;if(p[0]<-.04){p[1]*=1.04;p[2]+=.005}}
 g.form(c,yanaklar,l?29:44,(x,y,z,w,h,col)=>{
  let v=col.clone();
  if(z>0){
   v.lerp(al,exp(-pow((abs(x)-.147)/.05,2)-pow((y+.066)/.045,2)));
   v.lerp(koyuYan,.36*exp(-pow((abs(x)-.09)/.056,2)-pow((y-.026)/.056,2)));
   v.lerp(pembe,.24*exp(-pow(x/.07,2)-pow((y+.115)/.05,2)));
  }
  return v.multiplyScalar(l?.79+.21*smooth(-.18,-.05,y)-.32*smooth(.078,.16,y):1.04+.06*smooth(-.18,-.03,y)-.2*smooth(.078,.16,y))
 });
 for(let u of [-1,1]){
  // Kulak kıvrımının iç yüzeyi yanağa göre biraz daha sıcak.
  g.tane(pembe,.21*q*u,-.044,-.006,.043,.057,.034,10,7,-u*.21);
  g.tane(koyuYan,.221*q*u,-.044,.018,.025,.032,.011,10,5);
  if(l&&k.id%3===2)for(let [x,y,s] of [[.144,-.065,.0048],[.131,-.076,.0035],[.158,-.078,.0039]]){
    let z=.198*sqrt(1-pow(x/.212,2))+.006;
    if(b)z+=.019;
    g.tane(koyuYan,x*u,y,z,s,s*.83,s,5,3)
  }
 }
 // Burun ucunda minik bir aydınlık.
 if(b){
  g.hassas=true;g.tane(0xe87862,0,-.052,.208,.060,.045,.046,22,14);
  g.tane(0xff9378,0,-.047,.221,.056,.042,.044,22,14);g.hassas=false;
  g.tane(0xffbf94,-.014,-.029,.258,.016,.006,.003,9,4,.045);
 }else {
  const uc=l?pembe:renk(c).clone().lerp(renk(0xff7a52),.2);
  g.tane(uc,0,-.051,l?.202:.199,l?.024:.027,l?.018:.021,.022,l?12:18,l?7:11);
  g.tane(ac(c,.49),-.004,-.045,.222,.007,.003,.002,7,4);
 }
}
function goz(g,k,s){
 g.hassas=true;
 const b=k.baba, a=b?.036:k.feza?.046:.042, y=b?.046:k.feza?.052:.048, l=k.cocuk;
 g.tane(0x783737,0,.001,-.003,a*1.07,y*1.07,.011,16,9,s*.059);
 g.tane(0xfffafa,0,-.001,-.0004,a*1.03,y,.013,16,9,s*.059);
 g.buk(0x391d25,[[-s*a*.97,.002,.001,.001],[-s*a*.65,y*.75,.003,.004],[0,y,.002,.006],[s*a*.79,y*.72,.002,.006],[s*a*1.13,y*.32,-.003,.001]],.004,5,l?1:2);
 if(!b&&k.cocuk&&k.id%2===1)for(let i=0;i<2;i++){
  g.buk(0x402433,[[s*a*(.86-.23*i),y*(.59+.22*i),0,.004],[s*a*(1.21-.21*i),y*(.98+.21*i),-.003,.0004]],.003,5,1)
 }
}
function bebek(g,k,s){
 g.hassas=true;
 let f=k.baba?.826:1;
 if(k.feza)f=1.1;
 const r=.032*f,y=.0395*f, iris=k.baba?0x3f86a6:k.feza?0x7a3d1c:[0x713122,0x2d7884,0x976532,0x6a5039][k.id%4];
 g.tane(0x261729,0,0,.006,r*1.06,y*1.038,.010,16,8);
 g.tane(iris,0,-.005*f,.0077,r*.94,y*.91,.011,16,8);
 g.tane(ac(iris,.15),0,-.022*f,.012,r*.66,y*.29,.0055,12,6);
 g.tane(0x231326,0,.004*f,.012,r*.77,y*.84,.011,16,8);
 g.tane(0xffffff,-.010*f,.018*f,.022,(k.cocuk?.0104:.0125)*f,(k.cocuk?.011:.0135)*f,.0044,12,8);
 g.tane(0xffeec7,.011*f,-.009*f,.0225,.0047*f,.0047*f,.003,7,4);
}
function kas(g,k,s){
 const b=k.baba;
 let m=b?1.37:k.feza?1.12:1;
 g.buk(b?0xcfae9c:k.sac,[[s*-.044*m,-.006,-.002,.001],[s*-.02*m,.013,0,b?.018:k.feza?.0105:.007],[s*.011*m,.015,0,b?.017:k.feza?.0095:.007],[s*.043*m,.001,0,.001]],.008,b?9:6,2);
 if(b)g.buk(kar,[[s*-.045*m,-.003,.004,.001],[s*-.021*m,.017,.003,.018],[s*.014*m,.019,.004,.017],[s*.046*m,.005,.004,.0005]],.013,10,3)
}
function agiz(g,k){
 // Koyu ağız eğrisinin üzerine ayrı renklerde gülüş, diş ve dil yayları.
 // Profil yüzdeki kavisle birlikte geriye çekilir.
 const w=k.baba?.058:.055;
 function serit(c,h,j,f,z){
  let n=k.cocuk?10:18,base=g.p.length/3;
  for(let i=0;i<=n;++i){
   let u=i*2/n-1,q=u*u,v=u*h,derin=z-.008*v*v;
   g.nokta(w*v,j(q,v),derin,renk(c),.98);
   g.nokta(w*v,f(q,v),derin,renk(c),1);
   if(i){
    let a=base+2*(i-1);g.f.push(a,a+2,a+1,a+2,a+3,a+1)
   }
  }
 }
 serit(0xae4338,1.05,q=>-.032+.049*q,q=>.006+.011*q,.0009);
 serit(0x521629,1,q=>-.027+.04*q,q=>.003+.01*q,.0024);
 serit(0xffb395,.56,q=>-.024+.012*q,q=>-.014+.002*q,.003);
 serit(0xfe696c,.56,q=>-.026+.014*q,q=>-.013+.001*q,.004);
 serit(0xfffcf0,.7,q=>-.004+.012*q,q=>.003+.005*q,.0032);
 for(let u of [-1,1])g.tane(0xb75547,w*u,.014,-.007,.0048,.005,.004,6,4);
}
function gozluk(g,k){
 const b=k.baba,altin=b?0xffc555:0x403661;
 for(let u of [-1,1]){
  const halka=[],gunes=[];
  for(let j=0;j<=26;j++){
    let t=j*TAU/26,x=.097+sin(t)*(b?.066:.058);
    halka.push([u*x,cos(t)*(b?.066:.056)-(b?.003:.0),.238-(x-.033)*.32]);
    if(j<6)gunes.push([u*x,cos(t)*(b?.066:.056)-(b?.003:.0)+.002,.241-(x-.033)*.32]);
  }
  g.buk(koy(altin,.43),halka,.0055,6,1);
  g.buk(altin,halka.map(([x,y,z])=>[x,y+.0015,z+.0025]),.0043,7,1);
  g.buk(kar,gunes,.0023,5,1);
  g.buk(koy(altin,.68),[[u*.16,-.011,.199],[u*.206,-.007,.107],[u*.24,-.007,.023],[u*.234,-.025,.003]],.005,6,2);
  g.tane(altin,u*.164,-.013,.198,.009,.008,.009,8,4)
 }
 g.buk(altin,[[-.036,.008,.239],[0,.016,.248],[.036,.008,.239]],.005,7,3)
}
function sac(g,k){
 const c=k.sac,s=k.baba?0xe2ded5:ac(c,.064);
 g.form(c,[[-.143,.076,.049,-.107],[-.123,.158,.107,-.089],[-.062,.213,.14,-.086],[.046,.234,.169,-.068],[.15,.219,.173,-.049],[.199,.171,.136,-.051],[.222,.001,.001,-.043]],24);
 const uzun=k.cocuk&&(k.id%5===1||k.id%5===4);
 for(let u of [-1,1]){
  g.buk(c,[[u*.187,.14,.011,.048],[u*.205,.084,-.007,.037],[u*.212,.031,.004,.028],[u*.221,-.018,.023,.014]],.035,9,2);
  g.buk(c,[[u*.188,.144,.03,.045],[u*.193,.084,.037,.047],[u*.205,.029,.033,.031],[u*.212,-.014,.049,.009]],.034,9,3);
  g.buk(c,[[u*.173,.142,.076,.041],[u*.192,.083,.093,.044],[u*.201,.019,.062,.033],[u*.201,-.045,.055,.001]],.034,10,3);
  g.buk(s,[[u*.176,.107,.134,.003],[u*.193,.065,.141,.008],[u*.201,.012,.108,.002]],.006,5,2);
  for(let i=0;i<3;i++){
   let a=i*.68+.09,xx=cos(a)*.194*u,zz=-sin(a)*.208;
   g.buk(c,[[xx,.051,zz,.036],[xx,-.046,zz,.053],[xx-u*.008,-.096,zz-.005,.031],[xx-u*.031,-.132,zz-.016,.001]],.044,8,2)
  }
  if(uzun){
    for(let j=0;j<4;j++){
     const x=u*(.227+.027*sin(j*5)),z=-.056+.035*cos(j*4);
     g.tane(j%2?c:s,x,-.09-.04*j,z,.05-.004*j,.061,.05-.004*j,9,6,u*(j%2?.61:-.61))
    }
    g.tane(k.arma,.231*u,-.229,-.066,.048,.019,.047);
    g.tane(c,.238*u,-.267,-.063,.04,.05,.036)
  }
 }
 if(k.baba)return;
 // Bağımsız perçemler tek parça plastik bir saç çizgisi yerine şapkanın altında dalgalanır.
 const ters=k.cocuk&&k.id%2?-1:1;
 let tutamlar=[
 [[-.034,.171,.138,.025],[-.099,.144,.158,.046],[-.151,.093,.142,.039],[-.196,.052,.115,.011],[-.207,.064,.119,.001]],
 [[.071,.169,.135,.024],[-.001,.143,.171,.055],[-.069,.107,.183,.037],[-.12,.081,.16,.012],[-.144,.096,.151,.001]],
 [[.105,.163,.158,.024],[.065,.133,.185,.04],[.014,.105,.198,.033],[-.034,.096,.203,.007],[-.046,.104,.201,.001]],
 [[.069,.182,.153,.023],[.129,.139,.16,.042],[.168,.106,.132,.038],[.194,.05,.114,.001]]
 ];
 if(k.feza)tutamlar.push(
  [[.02,.17,.17,.02],[-.035,.13,.196,.037],[-.075,.094,.197,.027],[-.098,.066,.188,.002]],
  [[.1,.17,.155,.022],[.108,.13,.183,.037],[.098,.093,.194,.026],[.076,.067,.198,.002]],
  [[-.12,.165,.13,.02],[-.15,.12,.147,.035],[-.17,.075,.137,.024],[-.178,.04,.125,.002]],
  [[.14,.165,.125,.02],[.165,.12,.135,.035],[.18,.075,.12,.024],[.184,.036,.105,.002]]);
 for(let j=0;j<tutamlar.length;j++){
  const pts=tutamlar[j].map(([x,y,z,r])=>[x*ters,y-(k.feza?.012:.006),z-(k.feza&&j<4?.004:.009)+(j>3?.008:0),r]);
  g.buk(k.feza?ac(c,.02+.045*(j%3)):j===2?ac(c,.024):c,pts,.038,k.feza?13:9,k.feza?5:3,.8);
  let h=pts.slice(0,4).map(([x,y,z,r],i)=>[x,y+.009,z+.742*r,i===1?.007:i===2?.004:.001]);
  g.buk(ac(c,k.feza?.17:.074),h,.005,6,k.feza?4:2);
 }
}


function sakal(g,k){
 // Kar pırıltısı, krem uçlar, gölgede mavi-gri bıyık ve kabartmalı kıvrımlar.
 g.form(0xe5e3dc,[[-.321,.001,.001,.216],[-.303,.091,.049,.211],[-.271,.167,.098,.192],
 [-.229,.214,.118,.151],[-.182,.226,.131,.113],[-.127,.224,.086,.085],[-.098,.194,.055,.045]],24);
 for(let u of [-1,1]){
  g.buk(kar,[[u*.206,.039,.075,.016],[u*.208,-.037,.084,.034],[u*.187,-.091,.142,.048],[u*.158,-.165,.2,.065],
  [u*.083,-.222,.23,.069],[u*.011,-.239,.232,.052]],.055,12,3,.93);
  for(let j=0;j<4;j++){
   let a=.211-j*.052,z=.074+.055*j,y=-.046-.033*j;
   let ps=[[u*a,y,z,.025],[u*(a+.007),y-.062,z+.059,.051],[u*(a+.011),y-.118,z+.067,.048],[u*(a-.027),y-.151,z+.053,.025],[u*(a-.064),y-.172,z+.05,.001]];
   g.buk(j%2?0xfff9ee:0xfbf2da,ps,.034,10,3,.83);
   g.buk(0xf0ece6,ps.slice(1).map(([x,y,z,r],i)=>[x+u*.02,y,z+r*.715,i===1?.005:.001]),.005,5,2);
  }
 }
 g.buk(kar,[[0,-.178,.208,.019],[0,-.202,.253,.049],[-.013,-.241,.269,.066],[.009,-.297,.258,.046],[.056,-.331,.242,.003]],.06,12,3,.91);
 for(let u of [-1,1])for(let j=0;j<4;j++){
  const x=u*(.045+.043*j),y0=-.14-.006*j,z0=.232-.016*j;
  g.buk(j%2?0xfbf6ee:kar,[[x,y0,z0,.012],[x+u*.012,y0-.055,z0+.03,.03],[x-u*.002,y0-.108,z0+.034,.026],[x-u*.03,y0-.148+.018*j,z0+.02,.002]],.03,10,4,.8)
 }
 g.buk(0xeee5df,[[-.019,-.211,.309,.002],[-.03,-.235,.33,.006],[-.018,-.275,.317,.005],[.014,-.312,.29,.001]],.006,6,2);
}
function biyik(g){
 for(let u of [-1,1]){
  const ps=[[u*.003,-.075,.225,.019],[u*.038,-.072,.236,.028],[u*.086,-.088,.234,.03],[u*.139,-.097,.216,.025],[u*.177,-.081,.192,.01],[u*.169,-.062,.199,.001]];
  g.buk(0xc9c6c2,ps.map(([x,y,z,r])=>[x,y-.008,z-.006,r]),.03,9,3);
  g.buk(kar,ps,.03,10,4);
  g.buk(0xece5dd,ps.map(([x,y,z,r],i)=>[x,y-.009,z+.93*r,i===2?.0035:.0001]),.003,6,2);
 }
}
// Çocuğun sevdiği oyuncak için beresine işlenmiş bir ipucu. Tüm motif ve
// sabit motifler başla aynı geometriyi paylaşır. Hareketli uçlar ayrıca eklenir.
const bereRengi=[0xba2855,0xdd263f,0xf35525,0x205a91,0xf99039,
 0x009c89,0x2168ad,0xc82241,0x9c2271,0xd865aa,
 0x91428d,0xc52254,0xfff2d8,0x183059,0x205891,
 0x85459b,0x128272,0x2f8cce,0xc8233b,0x963870,
 0x2c8fa8,0x8944aa,0xc62432,0x216154,0xd21d35];
function tonton(g,k){
 const i=k.id,c=k.bere,a=k.arma,ink=0x20203f,sut=0xfff3d1,yaldiz=0xffbc32;
 const p=(clr,x,y,z,u,v=u,w=u,d=0)=>g.tane(clr,x,y,z,u,v,w,10,6,d);
 const tel=(clr,yol,r=.008)=>g.buk(clr,yol,r,7,2);
 const cap=(clr)=>g.form(clr,[[.115,.258,.247,-.008],[.131,.263,.251,-.008],[.154,.262,.25,-.008],[.172,.257,.246,-.008]],22);
 function rozet(clr,kenar,r=.057){
   p(kenar,0,.159,.241,r,r,.016);p(clr,0,.159,.249,r*.84,r*.84,.017)
 }
 function pon(ren,x,y,z,r){
   p(ren,x,y,z,r);
   for(let j=0;j<5;j++){
    let u=j*2.4;
    p(j%2?ac(ren,.15):ren,x+.63*r*sin(u),y+(.32-.16*j)*r,z+.63*r*cos(u),r*.56)
   }
 }
 if(i===0||i===21){
   // Kahverengi iç dikişli ayıcık ile geniş, yuvarlak maymun kulakları.
   const maymun=i===21;
   for(let u of [-1,1]){
    let x=u*(maymun?.223:.162),y=maymun?.216:.303;
    p(koy(c,.63),x,y,-.009,.079,.08,.04,u*.21);
    p(c,x,y,.004,.077,.079,.038,u*.21);
    p(maymun?0xffb572:0xff9b96,x,y-.002,.032,.049,.051,.014,u*.21)
   }
   if(maymun)tel(0x734126,[[-.045,.32,-.057,.018],[-.001,.36,-.059,.02],[.001,.394,-.056,.015],[-.033,.414,-.052,.012],[-.069,.398,-.051,.003]]);
   p(0xffc071,0,.156,.241,.061,.043,.015);
   p(ink,0,.165,.255,.027,.016,.011);
   tel(ink,[[0,.158,.262],[0,.141,.262]],.005);
   for(let u of [-1,1])p(ink,u*.075,.173,.229,.011,.015,.011)
 }else if(i===1||i===4){
   // Yarış gözlüğü ve pilot gözlüğü.
   const bant=i===1?0xfbe8c6:0x492232;
   cap(bant);
   if(i===1){
    for(let u of [-1,1])for(let j=0;j<7;j++){
      let b=u*(.826+j*.146);
      g.kabart(ink,[[1,1],[-1,1],[-1,-1],[1,-1]],.265*sin(b),.13+(j%2)*.027,.253*cos(b)-.008,.016,0,b)
    }
   }
   tel(k.bere,[[0,.172,.26],[-.05,.178,.259],[-.152,.168,.189]],.024);
   tel(k.bere,[[0,.172,.26],[.05,.178,.259],[.152,.168,.189]],.024);
   for(let u of [-1,1]){
    const x=.084*u;
    p(koy(c,.44),x,.177,.237,.09,.061,.036,.138*u);
    p(i===1?ink:yaldiz,x,.18,.249,.084,.058,.036,.138*u);
    p(0x213c63,x,.181,.259,.07,.046,.037,.154*u);
    p(0x4abacf,x-.019,.193,.29,.035,.009,.006,.429);
    p(sut,x-.035,.193,.296,.012,.006,.006,.39)
   }
   if(i===4){
     p(0x73441f,0,.334,-.055,.024,.046,.021);
     p(0xe94828,0,.367,-.053,.032)
   }
 }else if(i===2){
   rozet(kar,ink,.069);
   const shape=Array.from({length:5},(_,n)=>[-sin(n*TAU/5),cos(n*TAU/5)]);
   g.kabart(ink,shape,0,.158,.27,.029);
   for(let u of [-1,1])for(let y of [-1,1])p(ink,u*.042,.158+.028*y,.261,.012,.013,.009)
 }else if(i===3){
   g.form(yaldiz,[[.252,.202,.194,-.034],[.265,.20,.19,-.036],[.306,.191,.186,-.043],[.314,.188,.185,-.044],[.314,.174,.17,-.044],[.26,.17,.17,-.035]],20);
   for(let n=0;n<7;n++){
    let q=TAU*n/7,x=sin(q)*.188,z=cos(q)*.183-.044;
    tel(yaldiz,[[x,.31,z,.04],[x*1.07,.363,z*1.06,.012]],.021);
    p(n%2?0x48e3df:0xff4962,x*1.07,.379,z*1.06,.026);
    g.kabart(n%2?0xa6346d:0x047c9d,baklava,1.039*x,.282,1.036*(z+.044)-.044,.021,0,q,.009)
   }
   desen(g,0,0,.15,.246,.04,a)
 }else if(i===5||i===15){
   const ejder=i===15;
   for(let u of [-1,1]){
    let x=.155*u,h=ejder?.222:.284;
    tel(sut,[[x,h,.012,.047],[u*.188,h+.034,.025,.038],[u*.207,h+.085,0,.02],[u*.196,h+.123,-.031,.002]]);
    if(ejder)tel(0xf0ad55,[[x,.135,-.07,.06],[u*.232,.168,-.07,.052],[u*.269,.206,-.071,.02],[u*.281,.243,-.081,.002]]);
   }
   if(!ejder){
     for(let q=0;q<3;q++){
       let z=.098-q*.138,h=[.293,.372,.278][q];
       tel(0xff8639,[[0,h-.031,z,.054],[0,h+.031,z-.016,.036],[0,h+.085,z-.044,.004]])
     }
   }else {
     for(let u of [-1,1])p(0xd077d3,u*.08,.222,.142,.032,.026,.025)
   }
   desen(g,0,0,.147,.244,.04,ejder?0xffc33d:0xff9436)
 }else if(i===6||i===12||i===22){
   const itfaiye=i===22,denizci=i===12;
   if(itfaiye){
    g.form(0xe92a2f,[[.115,.234,.224,-.006],[.147,.259,.256,-.01],[.172,.259,.251,-.012],[.216,.25,.247,-.016],[.273,.214,.212,-.025],[.329,.147,.145,-.036],[.36,.05,.054,-.044],[.369,.001,.001,-.043]],20);
    tel(0xf55433,[[0,.189,.235,.03],[0,.309,.15,.03],[0,.361,.009,.028],[0,.322,-.199,.03],[0,.194,-.249,.035]]);
    g.form(0xb82830,[[.097,.226,.22,-.01],[.112,.284,.282,-.013],[.125,.306,.315,-.014],[.14,.304,.31,-.014],[.149,.254,.245,-.014]],22);
    g.form(yaldiz,[[.147,.264,.256,-.01],[.158,.265,.256,-.01],[.167,.261,.251,-.01]],22)
   }else{
     g.form(denizci?kar:0x2677c4,[[.17,.217,.213,-.01],[.202,.253,.24,-.011],[.249,.269,.257,-.015],[.286,.249,.24,-.023],[.321,.177,.178,-.031],[.342,.001,.001,-.032]],22);
     cap(ink);p(ink,0,.117,.184,.218,.019,.139);p(denizci?kar:yaldiz,0,.125,.165,.221,.011,.146);
   }
   if(denizci){
    tel(yaldiz,[[0,.137,.268],[0,.215,.268]],.006);
    tel(yaldiz,[[-.038,.172,.266],[-.023,.146,.267],[0,.139,.27],[.023,.146,.267],[.038,.172,.266]],.007);
    p(yaldiz,0,.21,.263,.015,.015,.009)
   }else{
    if(itfaiye){
     p(yaldiz,0,.221,.248,.061,.063,.026);
     p(0xa32934,0,.222,.268,.047,.05,.018);
     desen(g,0,0,.222,.286,.037,sut)
    }else{
     rozet(ink,yaldiz,.052);
     desen(g,0,0,.165,.27,.036,sut)
    }
   }
 }else if(i===7){
   // Kapitone kulaklıkta piyano tuşları.
   for(let j=-4;j<=4;j++){
     const b=.139*j, x=.266*sin(b),z=.255*cos(b)-.01;
     g.kabart(kar,[[-1,2],[-1,-2],[1,-2],[1,2]],x,.153,z,.017,0,b,.002);
     if(j!==-2&&j!==1&&j<4)g.kabart(ink,[[-1,2],[-1,-2],[1,-2],[1,2]],.269*sin(b+.07),.171,.26*cos(b+.07)-.009,.01,0,b,.002)
   }
   p(ink,-.02,.219,.2,.03,.022,.014,.36);
   tel(ink,[[0,.221,.202],[0,.254,.164],[.044,.255,.159]],.009)
 }else if(i===8){
   p(0xffab45,0,.154,.248,.054,.041,.021);
   p(0xffe0ac,0,.151,.269,.084,.007,.007,.39);
   for(let u of [-1,1]){
    tel(k.atki,[[.114*u,.298,-.062,.018],[.167*u,.351,-.055,.014],[.165*u,.402,-.016,.01]]);
    pon(0xffce6d,.164*u,.405,-.022,.037)
   }
 }else if(i===9||i===10){
   for(let u of [-1,1]){
     if(i===10){
      tel(0xc58043,[[.147*u,.237,-.011,.068],[.168*u,.303,.008,.051],[.21*u,.392,.009,.004]]);
      p(0xffc071,.171*u,.312,.058,.027,.061,.013,-u*.418)
     }
     p(i===9?0xda2864:sut,.042*u,.163,.244,.045,.035,.021,u*.38)
   }
   p(yaldiz,0,.166,.264,.03);
   if(i===10)for(let j=0;j<5;j++)p(j%2?0xb56734:0xab6029,.014*sin(j),.304+.052*sin(PI*j/4),.089-.08*j,.047,.056,.052)
 }else if(i===11){
   cap(0x265874);
   tel(0x265874,[[0,.292,-.056,.024],[0,.413,-.05,.016]]);
   p(0xffb632,0,.43,-.05,.042);p(sut,-.016,.446,-.019,.013);
   for(let u of [-1,1]){
     p(ink,u*.066,.152,.245,.048,.037,.017);
     p(0x4edccd,u*.066,.155,.259,.035,.026,.011);
     p(0xfaf7da,u*.057,.162,.27,.012)
   }
 }else if(i===13){
   for(let u of [-1,1]){
     p(kar,u*.046,.176,.212,.073,.065,.032);
     p(ink,u*.052,.177,.241,.016,.017,.009);
     p(sut,u*.048,.183,.248,.006)
   }
   g.buk(0xffaf22,[[0,.151,.228,.037],[0,.143,.265,.039],[0,.126,.291,.013]],.028,10,2,.73);
   tel(ink,[[0,.254,-.009,.035],[.009,.297,-.01,.028],[.048,.314,-.006,.015],[.063,.299,-.004,.002]])
 }else if(i===14||i===16){
   const uc=i===14;
   if(uc){
     rozet(0xb92c3c,yaldiz,.059);
     for(let u of [-1,1])for(let j=0;j<2;j++)tel(j?kar:yaldiz,[[u*.024,.152+.014*j,.245,.013],[u*.074,.139+.018*j,.241,.013],[u*(.123+j*.026),.15+j*.03,.202-j*.016,.003]]);
     desen(g,0,0,.159,.27,.032,kar)
   }else {
     p(yaldiz,0,.15,.257,.024)
   }
 }else if(i===17){
   for(let j=0;j<6;j++){
     let a=(j-2.5)*.248;
     p(j%2?0xe52b37:0xffdad0,.24*sin(a),.177,.237*cos(a),.038,.05,.016)
   }
   tel(0xc12855,[[.117,.268,.064,.031],[.144,.344,.04,.047],[.212,.393,0,.032],[.226,.406,-.07,.004]]);
   tel(sut,[[.122,.28,.098,.006],[.145,.346,.086,.006],[.192,.39,.045,.006],[.226,.417,-.046,.003]]);
   p(yaldiz,0,.155,.254,.038);
   desen(g,0,0,.158,.29,.029,sut)
 }else if(i===18){
   for(let u of [-1,1]){
    tel(c,[[u*.151,.181,.008,.079],[u*.186,.26,.022,.059],[u*.207,.331,.042,.007]]);
    tel(0xffadb6,[[u*.161,.215,.079,.025],[u*.186,.26,.076,.021],[u*.201,.306,.061,.004]]);
    p(ink,.057*u,.165,.241,.011,.014,.01);
    for(let j=0;j<2;j++)tel(sut,[[u*.048,.14+.013*j,.242,.005],[u*.129,.124+.042*j,.219,.004]])
   }
   p(0xff8f9a,0,.145,.251,.023,.015,.013)
 }else if(i===19){
   cap(ink);
   for(let u of [-1,1])p(0xf0ac4a,u*.065,.155,.236,.046,.033,.017);
   rozet(0x266886,0xecad37,.062);
   p(0x18374d,0,.158,.267,.039,.038,.013);
   p(0x87ffff,-.017,.174,.279,.014,.012,.008);
   p(kar,.095,.182,.239,.013)
 }else if(i===20){
   // İki yandan kıvrılan su fıskiyesi.
   for(let u of [-1,1]){
    p(ink,.056*u,.163,.244,.012,.014,.009);
    p(0xe94d64,.069*u,.138,.238,.017,.01,.008)
   }
   tel(sut,[[-.027,.153,.251],[0,.137,.253],[.027,.153,.251]],.005)
 }else if(i===23){
   rozet(0x009493,yaldiz,.051);
   desen(g,1,0,.16,.265,.034,kar)
 }else if(i===24){
   // Son evin küçük Noel Baba yardımcısı.
   g.form(c,[[.118,.231,.219,-.009],[.162,.247,.234,-.011],[.211,.223,.211,-.01],[.269,.171,.159,-.036,.028],[.308,.119,.116,-.036,.066],[.358,.003,.003,-.029,.087]],22);
   for(let j=0;j<17;j++)p(j%2?kar:sut,.238*sin(j*TAU/17),.139,.23*cos(j*TAU/17)-.006,.061,.047,.048);
   desen(g,0,-.038,.149,.279,.039,0xffc23a)
 }else desen(g,k.varyant,0,.148,.24,.035,k.arma,.1)
}
// Sabit berelerin dışında en fazla iki küçük hareketli parça. Bütün
// dönme merkezleri tam dikişte, koşu ve sevinç kumaşın hareketine yansır.
function aksesuarlar(k){
 const id=k.id,parcalar=[];
 function kur(ad,x,y,z,ciz,anim){
   const g=new Bicim(true);g.yun=5.8;
   ciz(g);
   const geometri=g.bitir();geometri.translate(-x,-y,-z);
   parcalar.push({ad,x,y,z,geometri,anim})
 }
 if(id===4){
   kur('Pervane',0,.361,-.053,g=>{
     for(let u of [-1,1])g.tane(0x57ddd4,.088*u,.361+u*.017,-.053,.104,.023,.027,10,6,.182)
   },(o,t,sev,run,adim,sn)=>{o.rotation.y=5.1*t+TAU*smooth(.1,1.93,sn)})
 }else if(id===9){
   for(let u of [-1,1])kur('Tavşan kulağı',u*.086,.279,-.016,g=>{
     g.tane(0xfff3d1,.113*u,.379,-.018,.068,.144,.046,13,7,-u*.295);
     g.tane(0xff98a6,.115*u,.38,.014,.043,.118,.022,11,7,-u*.295)
   },(o,t,sev,run,adim,sn)=>{
     let sek=.14*run*adim+.125*sev*sin(10*t+.854*u);
     o.rotation.set(.12*sin(4.18*t+u*.28)-.34*run+sek,0,-u*(.05+.14*sev+sek))
   })
 }else if(id===16){
   kur('Çark',0,.15,.25,g=>{
     for(let j=0;j<4;j++){
       let b=j*PI/2+.46;
       g.tane(j%2?0xff7a34:0xfff3d1,.046*sin(b),.15+.046*cos(b),.248,.019,.052,.012,10,6,-b-.19)
     }
   },(o,t,sev,run,adim,sn)=>{o.rotation.z=-t*1.72-TAU*smooth(.22,2.07,sn)})
 }else if(id===20){
   kur('Su',0,.265,-.018,g=>{
     for(let u of [-1,1]){
       g.buk(0x76e7ef,[[u*.006,.265,-.018,.021],[u*.043,.353,-.004,.018],[u*.086,.365,.012,.016],[u*.114,.332,.03,.011]],.008,8,4);
       g.tane(0x83ffff,u*.115,.321,.031,.018,.024,.018)
     }
   },(o,t,sev,run,adim)=>{
     o.scale.y=1+.18*sev+.34*sev*sin(8.4*t)+.14*run*adim;
     o.rotation.z=.071*sin(4.3*t)-.108*run*adim
   })
 }else if(id===23){
   kur('Tavus tüyü',0,.257,-.05,g=>{
     for(let j=-1;j<=1;j++){
       let a=-j*.48;
       g.tane(j?0x079eb4:0x28c9a2,j*.097,.346-.013*abs(j),-.036,.058,.113,.031,10,6,a);
       g.tane(0xffbc32,j*.114,.393-.016*abs(j),-.007,.036,.044,.014,10,6,a);
       g.tane(0x1458a5,j*.114,.394-.018*abs(j),.002,.022,.03,.015,10,6,a);
       g.tane(0x88eef1,j*.114-.009,.408-.022*abs(j),.012,.009)
     }
   },(o,t,sev,run,adim)=>{
     o.rotation.x=-.238*run+.105*sev*sin(8.3*t);
     o.rotation.z=.139*run*adim+.156*sev*sin(5.071*t);
     o.scale.x=.89+.15*sev+.032*sin(3.9*t)
   })
 }else if(id===24){
   kur('Yardımcı ponponu',.112,.298,-.026,g=>{
     g.buk(k.bere,[[.081,.279,-.026,.092],[.144,.302,-.02,.08],[.231,.259,-.018,.05],[.268,.173,-.016,.02]],.008,10,4);
     g.tane(kar,.269,.14,-.016,.074);
     for(let i=0;i<7;i++)g.tane(krem,.27+.052*sin(i*2.41),.14+.048*cos(i*2.41),-.043,.029)
   },(o,t,sev,run,adim)=>{o.rotation.z=.085*sin(3.67*t)+.19*run*adim+.135*sev*(1+sin(9.8*t))})
 }
 return parcalar.length?parcalar:null
}
function sapka(g,k){
 g.yun=5.8;
 const {baba:b,feza:f,varyant:sec,bere:c,arma:a}=k,n=k.cocuk?22:32;
 const kulak=(sec===1||sec===6)&&k.id!==24;
 if(k.cocuk&&(k.id===22||k.id===24)){
   tonton(g,k);
   return
 }
 const ic=b?kar:c, kenar=b?kar:k.fitil;
 if(b){
  g.form(c,[[.112,.234,.227,-.016],[.155,.247,.239,-.021,-.003],[.201,.222,.213,-.029,-.023],
    [.241,.201,.19,-.043,-.054],[.274,.176,.16,-.068,-.083],[.298,.152,.143,-.079,-.106],
    [.321,.115,.108,-.087,-.129],[.336,.073,.071,-.092,-.141],[.342,.001,.001,-.096,-.154]],n);
 }else if(kulak){
  // Kar şapkası ve kulaklık
  g.form(c,[[.107,.23,.23,-.01],[.167,.234,.232,-.011],[.23,.19,.19,-.011],[.27,.115,.111,-.012],[.283,.001,.001,-.012]],n);
  for(let u of [-1,1]){
    g.buk(k.fitil,[[u*.21,.164,0],[u*.223,.064,.005],[u*.235,-.011,.013]],.019,7,4);
    g.tane(kenar,u*.231,-.035,.003,.066,.091,.09,12,7);
    g.tane(k.atki,u*.253,-.035,.003,.057,.074,.074,12,7);
    desen(g,0,u*.307,-.035,.003,.035,a,0,u*PI/2)
  }
 }else{
  let ht=sec===2&&k.id!==3?.08:0;
  g.form(c,[[.126,.223,.214,-.015],[.154,.239,.229,-.017],[.185,.234,.222,-.02],[.219,.221,.207,-.023],
   [.252,.194,.187,-.031],[.279,.171,.164,-.048],[.305+.18*ht,.132,.133,-.063],[.332+.49*ht,.074,.078,-.073],[.338+ht,.0002,.0002,-.081]],n);
  if(!k.cocuk||![6,12].includes(k.id)){
  g.form(k.fitil,[[.212,.225,.212,-.023],[.23,.215,.206,-.027],[.246,.202,.199,-.03],[.256,.194,.191,-.033]],n);
  for(let j=0;j<(f?29:18);j++){
    let w=j*TAU/(f?29:18),s=sin(w),d=cos(w);
    g.kabart(j%2?a:krem,baklava,s*.216,.234,-.027+d*.207,f?.013:.014,0,w,.005)
  }
  g.form(a,[[.203,.231,.215,-.022],[.209,.228,.213,-.023]],n);
  g.form(a,[[.257,.193,.191,-.035],[.263,.189,.187,-.038]],n);
  }
  if(f)for(let j=0;j<30;j++){
    let w=j*TAU/30,s=sin(w),d=cos(w);
    g.buk(ac(c,.09),[[.166*s,.274,-.047+.166*d,.001],[.14*s,.298,-.059+.144*d,.005],[.081*s,.328,-.073+.083*d,.001]],.003,5,2)
  }
 }
 g.form(koy(ic,.65),[[.102,.213,.205,-.004],[.106,.242,.235,-.008],[.13,.247,.239,-.009]],n);
 g.form(ic,[[.107,.241,.238,-.009],[.116,.251,.245,-.008],[.143,.257,.249,-.009],[.17,.251,.241,-.01],[.181,.232,.227,-.012]],n);
 if(!k.cocuk||![1,4,6,7,11,12,19].includes(k.id))for(let j=0;j<(b?21:f?42:21);j++){
  let w=j*TAU/(b?21:f?42:21);
  if(b){if(!j)g.kurk(0xfffdf8,0,.143,-.008,.232,.226,.04,.043,110,14,.14)}
  else g.buk(j%2?ac(c,.105):koy(c,.8),[[sin(w)*.247,.11,cos(w)*.243-.008,.002],[sin(w+.016)*.257,.145,cos(w+.016)*.25-.009,.006],[sin(w+.029)*.244,.177,cos(w+.029)*.237-.011,.002]],.006,6,2);
 }
 if(!b){
  if(f){
   // Keçe yıldız madalyonu. Katlı altın kenarları profilden de okunur.
   g.tane(0x073d49,0,.15,.236,.068,.057,.013,17,6);
   g.tane(0x0d5e57,0,.151,.241,.06,.05,.012,17,6);
   desen(g,0,0,.15,.256,.049,sari,.08);
   g.kabart(0xffe879,yildiz,0,.153,.259,.034,.08,0,.004);
   for(let u of [-1,1])desen(g,0,.253*u,.15,.037,.024,sari,0,u*1.385);
  }else tonton(g,k)
 }else{
  for(let i=0;i<2;i++)g.buk(i?0x1a8565:0x126b4e,[[.139,.147,.204,.012],[.146+i*.038,.175-i*.029,.211,.018],[.155+i*.056,.211-i*.07,.187,.0003]],.013,8,2);
  for(let i=0;i<3;i++)g.tane(i?0xe7323a:0xb50e2f,.15+.014*cos(i*2.09),.145+.013*sin(i*2.09),.219,.015,.015,.015,8,5)
 }
}
function ponpon(g,k){
 const b=k.baba,c=b?kar:k.arma,r=b?.063:.052;
 let p=taze(0,0,0);
 if(b){
  p.set(-.160,-.221,.012);
  g.buk(k.bere,[[.07,-.078,0,.1],[.003,-.026,0,.095],[-.087,-.035,.002,.073],[-.14,-.111,.009,.05],[-.16,-.223,.012,.012]],.07,14,4,.94)
 }
 if(!k.cocuk){g.kurk(b?0xfffdf8:c,p.x,p.y,p.z,0,0,r*1.18,r*1.18,40,20,.12);return}
 g.tane(c,p.x,p.y,p.z,r,r,r,14,10);
 let n=7,kk=k.cocuk?.4:.27;
 for(let j=0;j<n;j++){
   let y=((j+.5)/n-.5)*1.68,d=sqrt(1-y*y),w=j*2.4;
   g.tane(j%2?ac(c,.14):c,p.x+(k.cocuk?.74:.88)*r*d*cos(w),p.y+(k.cocuk?.74:1)*r*y,p.z+(k.cocuk?.74:.88)*r*d*sin(w),kk*r,1.1*kk*r,kk*r,k.cocuk?6:8,k.cocuk?4:6)
 }
 g.hassas=false
}


function govde(g,k){
 g.yun=6.9;
 const {baba:b,feza:f,mont:c,fitil:e}=k,n=k.cocuk?16:24;
 const desenli=k.varyant===2||k.varyant===4;
 if(b){
  g.form(c,[[.278,.003,.003],[.291,.188,.192,.018],[.311,.23,.221,.018],[.357,.247,.231,.02],
  [.412,.251,.235,.02],[.483,.246,.226,.017],[.559,.236,.205,.011],[.625,.222,.188,.005],[.669,.199,.157,0],[.697,.124,.114,0],[.71,.001,.001]],n);
  g.form(0xfaf2df,[[.282,.2,.189,.022],[.295,.235,.219,.022],[.321,.25,.232,.022],[.337,.249,.23,.021],[.344,.239,.229,.02]],n);
  g.kurk(0xfffdf8,0,.31,.022,.226,.209,.036,.036,96,12,.13);
  g.form(0x39202b,[[.414,.252,.236,.02],[.425,.259,.242,.02],[.475,.256,.239,.018],[.488,.251,.232,.017]],n);
  for(let h of [.419,.476])g.form(0x7f4431,[[h,.258,.242,.02],[h+.005,.258,.242,.02]],n);
  for(let u of [-1,1]){
   g.buk(sari,[[u*.06,.405,.265],[u*.06,.492,.265]],.011,7,1);
   g.buk(sari,[[-.062,.449+u*.043,.265],[.062,.449+u*.043,.265]],.011,7,1)
  }
  g.buk(sari,[[.012,.45,.271],[.066,.45,.271]],.008,6,1);
  for(let h of [.37,.534,.596]){
    let z=h>.53?(.594-h)*.36+.209:.25;
    g.tane(0x671e1f,0,h,z,.028,.027,.012);
    g.tane(sari,0,h+.002,z+.008,.023,.023,.012);
  }
  for(let u of [-1,1]){
   g.buk(koy(c,.62),[[u*.136,.39,.224],[u*.189,.366,.184],[u*.223,.359,.134]],.008,6,2)
  }
 }else{
  g.form(0x293455,[[.283,.003,.003],[.289,.098,.088],[.32,.135,.116],[.371,.152,.133],[.412,.145,.132],[.46,.016,.024]],n);
  g.kivrim=g.p.length;
  g.form(c,[[.3,.001,.001],[.304,.118,.103],[.316,.159,.139,.004],[.35,.176,.144,.008],[.401,.176,.143,.012],
   [.452,.169,.142,.012],[.512,.165,.137,.01],[.564,.164,.132,.008],[.63,.164,.122,.002],[.672,.144,.115,.001],[.7,.1,.089,0],[.719,.001,.001]],n);
  g.form(e,[[.302,.124,.128,.006],[.31,.16,.143,.006],[.328,.175,.149,.006],[.339,.176,.148,.006]],n);
  g.form(k.arma,[[.337,.176,.149,.007],[.344,.176,.15,.007]],n);
  g.form(e,[[.342,.176,.15,.007],[.351,.177,.147,.007]],n);
  if(f||desenli)for(let y of [.435,.532,.608]){
    let a=y>.53?.165:.175,bz=y>.57?.128:y>.53?.139:.145;
    g.form(koy(c,.78),[[y,a,bz,.01],[y+.012,a-.001,bz,.01]],n)
  }
  g.buk(e,[[0,.307,.141],[0,.383,.154],[0,.506,.151],[0,.65,.126]],.013,7,3,.6);
  g.buk(k.arma,[[0,.307,.149],[0,.383,.16],[0,.506,.157],[0,.65,.132]],.0035,5,3,.7);
  for(let i=0;i<3;i++){
   let y=.393+i*.077,z=.162-i*i*.0035;
   g.tane(e,0,y,z,.015,.014,.008,8,4);
   g.tane(sari,.001,y+.002,z+.004,.011,.011,.009,8,4)
  }
  for(let u of [-1,1]){
   let pts=[[u*.07,.423,.149,.001],[u*.094,.407,.139,.013],[u*.125,.386,.121,.013],[u*.14,.377,.099,.001]];
   g.buk(e,pts,.013,7,2);
   g.buk(ac(e,.33),pts.map(([x,y,z,r])=>[x,y+.003,z+.008,r*.4]),.004,5,2)
  }
  if(f||desenli){
   g.tane(e,.091,.562,.115,.037,.036,.015,14,6);
   desen(g,k.varyant,.093,.565,.131,.026,k.arma,.14,.48)
  }
  // Katlanmış kapüşon ve boyun oyuntusu.
  g.tane(e,0,.575,-.095,.145,.135,.092,15,8);
  g.buk(ac(c,.08),[[-.113,.635,-.132,.013],[-.078,.568,-.161,.027],[.007,.558,-.176,.027],[.085,.589,-.159,.025],[.118,.635,-.146,.01]],.018,9,3);
  if(f)desen(g,0,0,.506,-.178,.03,sari,0,PI)
 }
}
function atkilik(g,k){
 g.yun=5.65;
 const {baba:b,atki:c,feza:f}=k;
 const h=b?.694:.712,s=b?.015:0;
 if(b){
  g.tane(0xd09a6a,0,h,0,.114,.108,.109);
  g.tane(krem,0,h-.017,-.031,.211,.093,.162,15,7);
  return
 }
 g.tane(k.deri,0,.748,0,.084,.098,.079);
 g.form(koy(c,.76),[[h-.071,.123,.107],[h-.048,.171,.14],[h+.019,.164,.133]],20);
 g.form(c,[[.647,.141,.131],[.662,.173,.149],[.689,.174,.149],[.699,.15,.138],[.708,.163,.143],[.74,.159,.138],[.748,.144,.131]],24);
 g.form(krem,[[.677,.176,.151],[.685,.176,.151]],24);
 g.tane(c,-.142,.686,.072,.048,.045,.053,10,5);
 g.buk(c,[[-.137,.676,.074,.041],[-.119,.636,.13,.038],[-.096,.579,.141,.029],[-.08,.552,.17,.029]],.03,10,3,.48);
 g.buk(krem,[[-.084,.578,.154,.03],[-.08,.568,.166,.029]],.03,8,1,.47);
 for(let j=-1;j<=1;j++)g.buk(j?c:krem,[[-.08+.018*j,.557,.169,.007],[-.074+.018*j,.537,.177,.004]],.005,5,1)
}
function uc(g,k,ilk){
 g.yun=5.65;
 let c=k.atki;
 // Kızak rüzgârında dalgalanan kumaşın iki ayrı kemiği
 const s=ilk?.16:.145;
 g.buk(c,[[0,0,0,.039],[.002,-s*.5,-.006,.042],[0,-s,0,.044]],.035,11,3,.33);
 if(ilk)g.tane(c,0,-s,0,.044,.017,.015,9,4);
 else {
  for(let h of [.064,.103]){
    g.buk(krem,[[.001,-h,-.006,.043],[0,-h-.014,-.005,.043]],.04,10,1,.392)
  }
  for(let j=-2;j<=2;j++){
   g.buk(j%2?c:krem,[[.014*j,-s+.006,.001,.006],[.016*j,-s-.033+.004*j*j,.002,.004]],.007,5,1)
  }
 }
}
function kol(g,k){
 g.yun=6.9;
 let b=k.baba,c=k.mont,L=k.kol;
 g.form(c,b?
 [[-L-.055,.001],[-L-.045,.044],[-L-.019,.078],[-L+.045,.089],[-.045,.098],[.012,.095],[.057,.068],[.079,.001]]:
 [[-L-.05,.001],[-L-.04,.041],[-L,.057],[-.063,.064],[-.003,.065],[.039,.052],[.057,.024],[.059,.001]],13);
 if(!b){
  g.form(koy(c,.72),[[-.101,.062],[-.091,.062]],13);
  g.form(k.arma,[[-.066,.065],[-.059,.065]],13);
 }
}
function dirsek(g,k,s){
 g.yun=6.9;
 const b=k.baba,c=k.mont,p=k.onkol-.067, cuff=b?krem:k.fitil;
 g.form(c,b?[[-p-.022,.048],[-p-.01,.078],[-.026,.085],[.021,.078],[.059,.048],[.068,.002]]:
  [[-p-.019,.033],[-p,.056],[-.021,.061],[.024,.052],[.047,.032],[.056,.002]],13);
 let l=b?.089:.058;
 g.form(cuff,[[-p-.034,l*.72],[-p-.027,l],[-p,l*1.035],[-p+.015,l],[-p+.021,l*.86]],13);
 if(!b)g.form(k.arma,[[-p-.006,l*1.05],[-p+.005,l*1.05]],13);
 else g.kurk(0xfffdf8,0,-p-.006,0,.07,.07,.027,.034,40,10,.13);
}
function eldiven(g,k,s){
 g.yun=6.3;
 const b=k.baba,c=k.el,r=b?.064:.05;
 g.tane(c,0,0,0,r*.77,r*1.28,r,12,7);
 g.tane(koy(c,.88),-s*.023,.001,.041,r*.49,r*.81,r*.51,9,5,-s*.47);
 g.tane(c,-s*.03,-.003,.046,r*.44,r*.64,r*.42,9,6,-s*.4);
 if(k.feza||b)desen(g,1,r*.74*s,-.004,0,r*.38,krem,0,s*PI/2);
}
function ustBacak(g,k){
 let r=k.baba?.087:.069,c=k.baba?0x8c1830:0x293455;
 g.form(c,[[-.205,.003],[-.19,r*.69],[-.16,r*.916],[-.126,r*.93],[-.049,r],[.025,r],[.07,.004]],12)
}
function cizme(g,k,s){
 const b=k.baba,c=b?0x391924:k.varyant===1?0x76324d:0x753222;
 g.form(b?0x7a1523:0x253350,[[-.142,.045],[-.07,b?.061:.055],[.016,b?.066:.058],[.045,.042],[.056,.003]],11);
 g.form(c,[[-.171,.061],[-.146,.062],[-.099,.065],[-.057,.075],[-.041,.071]],12);
 g.form(b?koy(c,.5):k.fitil,[[-.082,.068],[-.065,.072]],12);
 g.form(krem,[[-.066,.073],[-.054,.08],[-.033,.078],[-.024,.068]],12);
 g.tane(sari,.069*s,-.088,.012,.009,.014,.016,6,4);
 g.form(c,[[-.153,.055],[-.132,.061],[-.117,.061],[-.103,.056]],12);
}
function taban(g,k){
 const b=k.baba,c=b?0x391924:k.varyant===1?0x76324d:0x753222,kenar=b?0x251420:0x302032;
 g.form(kenar,[[-.227,.001,.001,.036],[-.226,.066,.116,.036],[-.217,.074,.129,.036],[-.203,.075,.13,.036],[-.196,.067,.12,.036]],14);
 g.form(b?0x74402e:k.arma,[[-.204,.076,.131,.036],[-.197,.076,.131,.036]],14);
 g.form(c,[[-.2,.074,.128,.036],[-.181,.075,.125,.034],[-.158,.068,.111,.029],[-.136,.052,.081,.01],[-.119,.049,.055,-.002]],14);
 for(let i=0;i<2;i++){
  let z=.10+i*.022,h=-.134-i*.015;
  g.buk(b?0x884728:krem,[[-.04,h-.003,z-.023],[-.005,h,z],[.04,h-.003,z-.023]],.0045,5,2)
 }
}


// Tekrar kullanılır. Sadece duygulu bir anda görünen nakışlar.
let kapaliGeo,ucanGeo;
function kirpik(){
 if(kapaliGeo)return kapaliGeo;
 const g=new Bicim(false);
 g.buk(0x381626,[[-.043,-.004,.007,.002],[-.021,.006,.011,.005],[0,.01,.012,.006],[.023,.006,.011,.004], [.045,-.004,.006,.002]],.004,6,3);
 return kapaliGeo=g.bitir()
}
function ucKalp(){
 if(ucanGeo)return ucanGeo;
 const g=new Bicim(false), sekil=[];
 for(let i=0;i<32;i++){
   let t=i*TAU/32;
   sekil.push([-(sin(t)**3),(13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(4*t))/16])
 }
 for(let [z,c,k] of [[0,0x9a2a4c,.116],[.003,0xfffae8,.112],[.006,0xff355d,.104]])
   g.kabart(c,sekil,0,0,z,k,0,0,.005);
 g.tane(0xffddda,-.057,.045,.015,.023,.009,.004,11,5,.54);
 desen(g,0,.128,.076,.008,.038,0xffdb61,-.17);
 desen(g,1,-.085,-.094,.012,.024,kar,.1);
 return ucanGeo=g.bitir()
}
function hamur(k){
 const id=k.tip+(k.cocuk?k.id:'');
 if(kayit.has(id))return kayit.get(id);
 let l={};const ekle=(ad,f,...a)=>{let g=new Bicim(k.cocuk);f(g,k,...a);l[ad]=g.bitir()};
 ekle('gövde',govde);ekle('yaka',atkilik);
 ekle('baş',(g,k)=>{yuz(g,k);sac(g,k);sapka(g,k);if(k.baba||k.cocuk&&(k.id===11||k.id!==1&&k.id%7===1))gozluk(g,k)});
 if(k.baba||k.feza||k.id===14||k.id===16||k.id>24&&![1,4,6].includes(k.varyant))ekle('ponpon',ponpon);
 if(k.baba){ekle('sakal',sakal);ekle('bıyık',biyik)}else{ekle('atkı',uc,true);ekle('uç',uc,false)}
 ekle('gülüş',agiz);ekle('iris',bebek);ekle('pazu',kol);
 ekle('uyluk',ustBacak);ekle('önkol',dirsek);ekle('taban',taban);l.taban.translate(0,.145,0);
 for(let s of [-1,1]){
   ekle('kaş'+s,kas,s);ekle('göz'+s,goz,s);
   ekle('el'+s,eldiven,s);ekle('bot'+s,cizme,s);
 }
 if(k.cocuk)l.susler=aksesuarlar(k);
 kayit.set(id,l);return l
}
// Tek karede önce normal beden pozları, sonra ikili oyun kurulur. Bir önceki
// karenin dönüşünü taşımadığımız için kısa dokunuşlarda hareket atlamaz.
const ciftler=new WeakMap();
function cift(feza,baba,tur,sn){
 const son=tur==='beslik'?2.18:tur==='selam'?1.78:tur==='yildiz'?2.58:tur==='kahkaha'?2.26:0;
 if(!(sn>0&&sn<son))return 0;
 const f=ciftler.get(feza),b=ciftler.get(baba);
 if(!f||!b)return 0;
 let yuzey=null;
 if(tur==='beslik'){
   const yer=feza.root.parent;
   if(!yer||yer.isScene)return 0;
   yer.updateWorldMatrix(true,false);yuzey=yer.matrixWorld
 }
 f(tur,sn,son,yuzey);b(tur,sn,son,yuzey);
 return tur==='beslik'?smooth(.875,.943,sn)*(1-smooth(1.009,1.087,sn)):0
}
function noel(tip='cocuk',no=0){
 const k=kim(tip,Math.abs(no|0)%30),b=k.baba,c=k.cocuk;
 const l=hamur(k),root=node(null,tip+(c?' '+k.id:'')),s=k.katsayi;
 const ana=node(root,'Beden'), bel=node(ana,'Bel',0,.372,0),gov=node(bel,'Manto',0,-.372,0);
 ana.scale.setScalar(s);
 const koy=(par,name,x=0,y=0,z=0)=>{let m=mesh(par,l[name],name);m.position.set(x,y,z);return m};
 const elbise=koy(gov,'gövde');koy(gov,'yaka');
 const bas=node(gov,'Kafa',0,k.cm,b?.046:.017);
 koy(bas,'baş');
 const susler=l.susler&&l.susler.map(a=>{
   const o=mesh(bas,a.geometri,a.ad);o.position.set(a.x,a.y,a.z);
   return {o,anim:a.anim}
 });
 const ag=koy(bas,'gülüş',0,b?-.118:-.103,b?.216:.199);
 const pp=l.ponpon?koy(bas,'ponpon',b?-.148:0,b?.301:.349+(k.varyant===2?.084:0),b?-.085:-.075):null;
 let h1,h2,bi,sa;
 if(b){bi=koy(bas,'bıyık');sa=koy(bas,'sakal')}
 else{
   h1=koy(gov,'atkı',-.139,.674,-.047);h2=koy(h1,'uç',0,-.154,0)
 }
 const kalca=node(ana,'Kalça');
 const kalp=c?mesh(ana,ucKalp(),'Uçan kalp'):null;
 const avuc=new T.Quaternion(),adon=new T.Euler();
 const yan=[-1,1].map(u=>{
  const dir=node(bas,'Göz kapağı',u*(b?.096:.089),.001,b?.186:.182);
  dir.rotation.y=.414*u;
  koy(dir,'göz'+u);const iris=koy(dir,'iris'),kir=mesh(bas,kirpik(),'Kapalı göz');
  kir.position.copy(dir.position);kir.rotation.y=dir.rotation.y;kir.scale.setScalar(b?.867:1);
  const kas=koy(bas,'kaş'+u,u*(b?.099:.095),b?.062:.067,b?.177:.173);
  kas.rotation.y=u*.43;
  const kol=koy(gov,'pazu',u*k.omuz,k.yaka,.003),on=koy(gov,'önkol'),el=koy(gov,'el'+u);
  const bac=koy(kalca,'uyluk',u*(b?.112:.081),.372,0),bot=koy(bac,'bot'+u,0,-.145,0);
  const ayak=koy(bot,'taban',0,-.145,0),iz=node(ayak,'Taban merkezi',0,-.0815,.036);
  return {u,dir,iris,kir,kas,kol,on,el,bac,bot,ayak,iz}
 });
 iskeletiDik(ana,l);
 const kolY=new V(),yon=new V(),diz=new V(),uz=new V(),delta=new V(),altY=new V(),altQ=new T.Quaternion();
 // Kalçadan bileğe iki eklem. Basan ayakkabı zeminde sabit kalırken
 // salınan ayak bir sonraki basma noktasına yay çizerek gider.
 function adimHesap(y,ib,evre,ilerleme,mesafe,cevrim,tempo){
   const n=evre+ib,j=Math.floor(n),u=n-j,
    an=cevrim?(k.feza?.072:.12):.118,alt=smooth(an,1-an,u);
   let z;
   if(cevrim){
    const once=smooth(0,cevrim,j-ib),sonra=smooth(0,cevrim,j+1-ib);
    z=mesafe*(mix(once,sonra,alt)-ilerleme)
   }else z=(alt-u)*1.017*tempo;
   // Her iki yanda erişim sonuna yaklaşırken yatay hızı yumuşat.
   const kapsa=z>0?.036:.051;
   if(abs(z)>.137)z=(z<0?-1:1)*(.137+kapsa*Math.tanh((abs(z)-.137)/kapsa));
   const uste=smooth(.015,.264,u)*(1-smooth(.316,.601,u)),
    topuk=smooth(.587,.806,u)*(1-smooth(.838,.996,u)),
    kaldir=smooth(an,.223,u)*(1-smooth(.796,1-an,u)),
    dikey=tempo*kaldir*(.055+.016*sin(u*PI)),
    egim=(.447*uste-.156*topuk)*tempo;
   // Tabanın ön veya arka yuvarlağı eğimde karın altına girmesin.
   const ay=cos(egim)*.0818+(egim>0?.151:-.078)*sin(egim)+dikey;
   y.adimZ=z;y.topuk=ay;y.bilek=egim;y.esne=kaldir;
   return ay+sqrt(max(.000016,.2898*.2898-z*z))
 }
 function adimUygula(y,kalcaY,katsayi){
   const h=kalcaY-y.topuk,mes=sqrt(h*h+y.adimZ*y.adimZ),aci=Math.acos(clamp(mes/.29,0,1));
   const t= -Math.atan2(y.adimZ,h)-aci;
   y.bac.rotation.set(mix(y.bac.rotation.x,t,katsayi),mix(y.bac.rotation.y,0,katsayi),mix(y.bac.rotation.z,0,katsayi));
   y.bot.rotation.x=mix(y.bot.rotation.x,2*aci,katsayi);
   const bilek=y.bilek-t-2*aci;
   y.ayak.rotation.x=mix(-.061,mix(bilek,clamp(bilek,-.673,.458),y.esne),katsayi)
 }
 function kolKenari(y,u,kapandi){
  const destek=b&&u<0?kapandi:0;
  y.kol.position.set(k.omuz*u+.045*destek,k.yaka-.035*destek,.003+.102*destek);
 }
 function uzat(y,x,h,z,bx,by,bz){
  // İki kemikli kol. El açısı değişse de dirsek başlangıç noktasına ve bileğe bağlı.
  let {kol,on,el,u}=y, L=k.kol,R=k.onkol;
  yon.set(x*u,h,z);
  const r=clamp(yon.length(),abs(L-R)+.0001,L+R-.0001);
  yon.normalize();el.position.copy(kol.position).addScaledVector(yon,r);
  delta.set(u*bx,by,bz);kolY.copy(delta).addScaledVector(yon,-delta.dot(yon)).normalize();
  let along=(r*r+L*L-R*R)/(2*r);
  on.position.copy(kol.position).addScaledVector(yon,along).addScaledVector(kolY,sqrt(max(0,L*L-along*along)));
  kol.quaternion.setFromUnitVectors(down,uz.subVectors(on.position,kol.position).normalize());
  on.quaternion.setFromUnitVectors(down,uz.subVectors(el.position,on.position).normalize());
  el.quaternion.copy(on.quaternion)
 }
 const seed=c?(k.id*2.394+.81):b?2.13:0;
 const rit=c?(1+.055*sin(k.id)):b?.84:1;
 function tick(t,p={}){
  const ac=clamp(p.ac||0),acil=smooth(.16,.85,ac),kaldir=smooth(.0,.30,ac)*(1-smooth(.35,.84,ac)),goster=clamp(p.goster||0,-1,1);
  let sit=clamp(p.otur||0),el=clamp(p.elSalla||0),jump=clamp(p.sevin||0),
   run=clamp(p.kos||0)*(1-sit),talk=clamp(p.konus||0),at=(p.at==null?-1:p.at),
   hug=clamp((p.al||0)*(1-acil)),gx=clamp(p.bakX||0,-1,1),gy=clamp(p.bakY||0,-1,1),wind=clamp(p.ruzgar||0);
  const selamSol=clamp(p.solSalla||0),selamEl=max(el,selamSol),
   paylas=clamp(p.paylas||0),havadaki=clamp(p.atla||0),egim=clamp(p.cok||0)*(1-sit),
   ucma=havadaki*(1-sit)*(1-run),cikis=ucma*(1-egim);
  // Kızaktan inerken dizler yere ulaştıktan sonra da kısa süre yük alır.
  // Son koşunun ilk iki basışıyla birlikte ağırlık sessizce öne geçer.
  const inis=!c&&p.yolX>4&&p.atla!=null,
   kon=inis?(1-smooth(.014,.352,havadaki))*(1-smooth(.03,.233,sit))*(1-smooth(.002,.031,p.yol||0)):0;
  // Son sahne. Önce kollar açılır, iki arkadaş yaklaşır, avuçlar sarılır.
  const kucak=c?0:clamp(p.saril||0),acik=smooth(0,.414,kucak),yakin=smooth(.214,.963,kucak),
   sar=smooth(.106,1,kucak),baskı=smooth(.65,.899,kucak)*(1-smooth(.9,1,kucak)),
   dizBuku=b?1.304*sar+.053*baskı:0,
   yaklas=smooth(.13,.84,kucak),sicak=smooth(.835,1,kucak),salincak=sicak*sin(t*3.18),
   ayir=b?.091:-.071,uzaniX=ayir*paylas*cos(root.rotation.y)/s,uzaniZ=ayir*paylas*sin(root.rotation.y)/s;
  // Tepkilerin saati kutunun açıldığı karede başlar. Önce oyuncağa, sonra kızağa bakar.
  const sn=c&&p.sure!=null?p.sure:-1,tur=c?(p.tepki|0):0,istek=jump*(1-hug)*(1-sit),
   vurgu=istek*smooth(.16,.49,sn)*(1-smooth(2.063,2.60,sn)),hareket=tur>=1&&tur<=5?vurgu:0,
   bak=istek*smooth(.113,.478,sn)*(1-smooth(.657,1.035,sn)),
   alkis=tur===1?hareket:0,don=tur===2?hareket:0,tesek=tur===3?hareket:0,kanat=tur===4?hareket:0,opucuk=tur===5?hareket:0,
   ritim=cos((sn-.662)*TAU/.408),kapama=smooth(-.78,.885,ritim),acma=1-kapama,
   donus=tur===2&&istek>.2?smooth(.519,1.847,sn):0,donAci=TAU*donus,burgu=sin(donus*PI),
   egil=smooth(.678,1.024,sn)*(1-smooth(1.15,1.53,sn)),selam=tesek*egil,
   ucus=sin((sn-.22)*7.69),yatis=sin((sn-.22)*4.19),
   dudak=smooth(.421,.69,sn)*(1-smooth(.821,1.128,sn)),uc=opucuk*dudak,
   gok=smooth(.854,1.39,sn),kalpYol=clamp((sn-.856)/.993);
  // Kızakta paket sağ avuçta bekler. Çocuk kutuyu kavrarken önce uzanır,
  // ardından dizlerini kırarak ağırlığı karşılar ve kurdeleye bakar.
  // Oyuncak ikinci kez canlanınca gözler ona döner. Dönüşte, öpücükte
  // ve eğilmede ana jest bitene dek ağırlığı yumuşat.
  const tik=c&&(p.oyna>=0&&p.oyna<.83)?p.oyna:0,
   dikkat=tik>0?istek*smooth(.015,.236,tik)*(1-smooth(.403,.83,tik))*(1-burgu)*(1-selam)*(1-uc):0,
   ucuyor=dikkat>0&&(k.id===4||k.id===8||k.id===14||k.id===15||k.id===18||k.id===24),
   hopbak=dikkat*(.68+.32*cos((tik-.207)*11));
  const tut=k.feza&&sit?clamp(at>=0&&at<=.18?1:p.tut||0)*sit:0,
   hazir=c&&hug?smooth(-.996,-.607,sn)*(1-smooth(-.606,-.388,sn))*hug:0,
   kavra=c&&hug?smooth(-.578,-.405,sn)*(1-smooth(-.402,-.07,sn))*hug:0,
   merak=c&&hug?smooth(-.517,-.224,sn)*(1-smooth(-.12,.225,sn))*hug:0,
   hayret=c?max(hopbak*.724,smooth(-.096,.24,sn)*(1-smooth(.391,.741,sn))):k.feza?max(kaldir,clamp(p.sasir||0)):0,
   yay=kavra*.437+.533*egim+(b?.322:.414)*kon;
  gx=mix(gx,.052,merak);gy=mix(gy,-.607,merak);
  if(at>0){
    gx=mix(gx,.055,smooth(.16,.406,at)*(1-smooth(.691,.997,at)));
    gy=mix(gy,.982,smooth(.284,.551,at)*(1-smooth(.766,1,at)))
  }
  gx=mix(gx,.971,bak);gy=mix(gy,-.907,bak);
  gx=mix(gx,.088,tesek+opucuk);gy=mix(gy,.133,tesek+opucuk);
  gx-=.48*tesek+.44*opucuk*gok+.326*don*burgu;
  gy-=.19*selam+.382*uc+.198*don+.425*kanat;
  if(dikkat){
    gx=mix(gx,.991,dikkat);
    gy=mix(gy,ucuyor?-.605+.449*sin(PI*tik/.83):-.761+.143*sin(9*tik),dikkat)
  }
  if(kalp){
    const kt=opucuk*smooth(.855,1.032,sn)*(1-smooth(1.53,1.85,sn));
    kalp.visible=kt>.005;
    if(kalp.visible){
     kalp.position.set(-.083-.423*(1-(1-kalpYol)**3),.823+.39*kalpYol+.019*sin(kalpYol*PI),.315+.163*kalpYol);
     kalp.rotation.set(-.17,.361,.314*sin(6.17*kalpYol)-.174);
     kalp.scale.setScalar(kt*(.87+.162*sin(kalpYol*16)))
    }
  }
  // Uzanan eller bakışı çeker. Ardından iki arkadaş birbirine bakar.
  gy=mix(gy,b?-.732:-.234,paylas);
  gx=mix(gx,b?.84:-.832,paylas);
  gx=mix(gx,b?.416:-.371,sar);gy=mix(gy,b?-.415:.163,sar);
  const ilerleme=p.yol==null?-1:clamp(p.yol),koşu=run>.00001;
  const dx=p.yolX??(k.feza?-.54:.14),dz=p.yolZ??(k.feza?7.24:2.63),mesafe=koşu?Math.hypot(dx,dz)/s:0;
  const cevrim=koşu&&ilerleme>=0?clamp(Math.round(mesafe*.86+.98),4,9):0,
   oran=cevrim?.5-sin(Math.asin(1-2*ilerleme)/3):0,
   evre=cevrim?oran*cevrim:((b?10.7:13.36)*t+seed)/TAU,
   hiz=cevrim?4*oran*(1-oran):run,
   agirlik=koşu?smooth(.002,.134,hiz):0;
  const w=t*rit+seed,nefes=sin(w*3.1),oyna=sin(w*1.29+.31),devir=evre*TAU,
   adim=sin(devir),hop=max(0,sin(w*11-.4)),sevin=jump*hop,agiz=clamp(talk*(.29+.39*sin(17*t)+.27*sin(27*t)+.18*sin(31*t))),
   atis=at<0||at>1?0:smooth(0,.18,at)*(1-smooth(.62,1,at)),
   ger=smooth(.002,.241,at)*(1-smooth(.243,.457,at)),
   ver=smooth(.239,.464,at)*(1-smooth(.548,.928,at)),
   ileri=smooth(.36,.58,at)*(1-smooth(.56,.898,at)),
   gulus=clamp(max(.16+.08*oyna,selamEl*.8,jump,.947*cikis,atis*.7,hug*.58,acil,goster*.43,.944*sar));
  const gozk=(w+14)%(b?4.36:3.72),kirp=1-smooth(.008,.10,abs(gozk-.53));
  const act=run*(1-Math.cos(2*devir))*.5;
  const tans=smooth(1.43,1.74,sn)*(1-smooth(1.74,2.04,sn));
  const hopla=(1-sit)*jump*(1-hareket)*(.105*hop*hop-.018*max(0,-sin(w*11-.4)))+
   .019*alkis*acma+.026*don*burgu+.089*tesek*tans+.017*kanat*(.5+.5*ucus)-.009*selam+.013*opucuk*gok;
  let kalcaY=.372+.019*act,yonFarki=0;
  if(koşu){
    if(cevrim)yonFarki=clamp(Math.atan2(dx,dz)-root.rotation.y,-.89,.89)*smooth(.039,.493,hiz);
    kalcaY=min(.371-.041*hiz+.046*act,
      adimHesap(yan[0],0,evre,ilerleme,mesafe,cevrim,hiz),
      adimHesap(yan[1],.5,evre,ilerleme,mesafe,cevrim,hiz));
  }
  ana.position.y=s*(-.143*sit+hopla+mix(.019*act,kalcaY-.372,agirlik)+.145*(cos(dizBuku)-1));
  if(yay)ana.position.y+=.29*s*(cos(yay)-1);
  // Piruette yerdeki botun yeri değişmez. Gövde, dizler ve ayaklar beraber döner.
  ana.rotation.y=donAci;
  ana.position.x=s*don*(-.104*(1-cos(donAci))-.008*sin(donAci))-.032*s*kanat*yatis;
  ana.position.z=s*don*(.008*(1-cos(donAci))-.104*sin(donAci));
  // Elden ele verirken ağırlık ön bota geçer, tabanlar sabit kalır.
  ana.position.x+=s*uzaniX;
  ana.position.z+=s*uzaniZ;
  ana.position.y-=s*(uzaniX*uzaniX+uzaniZ*uzaniZ)/.58;
  kalca.position.z=-.069*sin(dizBuku);
  kalca.rotation.y=clamp(p.dizYon||0,-1.33,1.33)*sit+yonFarki;
  if(!b)elbise.morphTargetInfluences[0]=sit;
  bel.position.y=.372+.004*nefes-.008*run+.022*sevin*sit;
  bel.rotation.set(.038+.013*nefes+.165*run-.103*sit+.029*ger+.067*ileri-.06*jump+.11*kaldir-.08*acil,-.138*adim*run+.042*oyna+.072*gx-.38*ger+.129*ver,.017*oyna+.05*adim*run-.07*el+.045*sevin,'YXZ');
  bel.rotation.y+=.28*yonFarki+.138*dikkat;
  bel.rotation.x+=.174*kon+.23*egim-.113*cikis+(b?.273:.216)*paylas;
  bel.rotation.y+=(b?.252:-.279)*paylas;
  bel.rotation.z+=.088*selamSol+.047*cikis;
  bel.rotation.x+=.057*hazir-.117*kavra+.049*merak+selam*.351+.023*alkis*ritim+.122*kanat+.125*uc;
  bel.rotation.z+=.081*alkis*sin(sn*8.6)+.146*don*sin(donAci)-.177*kanat*yatis-.049*tesek+.076*opucuk;
  bel.rotation.y+=.136*kanat*ucus+.098*don*sin(donAci)-.081*opucuk;
  if(kucak){
    bel.rotation.x=mix(bel.rotation.x,b?.058:.114,sar);
    bel.rotation.z=mix(bel.rotation.z,b?-.034:.065,sar)+.014*salincak;
    bel.rotation.y=mix(bel.rotation.y,b?.016:.026,sar)
  }
  bas.position.y=k.cm+.003*sin(3*w+.22)+.005*agiz;
  bas.rotation.set(-.253*gy-.04*oyna-.065*jump+.041*agiz+.069*act+.058*sit+.188*kaldir-.156*acil,.45*gx+.072*sin(w*1.39)-bel.rotation.y*.45,-.035*oyna+.02*nefes-.039*el+.029*act+.045*jump*adim,'YXZ');
  bas.rotation.x+=-.076*kon-.14*egim+.059*cikis-.152*paylas-.083*hayret;
  bas.rotation.z+=.039*selamSol-.068*cikis+.073*hayret-.149*hopbak;
  bas.rotation.y+=.205*dikkat;
  bas.rotation.x+=.106*kavra-.059*hazir+.166*selam+.058*alkis*ritim-.158*kanat+.023*uc;
  bas.rotation.z+=.055*alkis*ritim-.123*tesek+.118*opucuk+.036*kanat*yatis;
  if(kucak){
    bas.rotation.y=mix(bas.rotation.y,b?-.096:1.097,sar);
    bas.rotation.x=mix(bas.rotation.x,b?.116:-.071,sar);
    bas.rotation.z=mix(bas.rotation.z,b?-.08:.213,sar)+.026*salincak;
    bas.position.y-=.0047*sicak*(1+cos(t*3.18));
    bas.position.x=(b?-.070:.008)*sar
  }else bas.position.x=0;
  if(pp){
   if(b)pp.rotation.set(-wind*.24+.079*oyna,.064*nefes-.08*el,.081*nefes-.084*jump*adim+.046*run*adim);
   else {pp.rotation.x=.143*oyna+.19*wind;pp.position.y=.349+(k.varyant===2?.084:0)+.005*nefes+.008*sin(devir-1.42)*run}
  }
  if(susler)for(let i=0;i<susler.length;i++){
    const a=susler[i];a.anim(a.o,t,jump,run,adim,sn)
  }
  let sourire=.558+.49*gulus+.722*agiz+.376*hayret;
  ag.scale.set((.963+.1*gulus-.16*agiz-.526*hayret)*(1-.61*uc),sourire*(1-.24*uc),1);
  ag.position.y=(b?-.118:-.102)-agiz*.005+.001*hayret;
  if(b){bi.position.y=.005*agiz+.004*gulus;sa.position.y=-.012-.013*agiz;sa.rotation.x=-.024*nefes+.057*wind;sa.scale.set(1-.054*sar,1-.115*sar,1-.046*sar)}
  if(h1){
   let q=clamp(.57*run+.61*cikis+wind+.71*burgu+.23*kanat);
   h1.rotation.set(.47+.84*q+.092*nefes+.14*q*sin(10*w),-.02*oyna,-.36-.11*oyna);
   h2.rotation.set(.04+.142*oyna+.33*q*sin(8.4*w-.52),.04+.24*sin(3*w),-.13+.12*sin(w*3.22));
  }
  let temas=1;
  for(let j=0;j<2;j++){
   const y=yan[j],u=y.u,side=u*adim,step=devir+(j?PI:0),pied=max(0,cos(step));
   // Dizler minderin kenarından sarkar, küçükler sevinince ayaklarını ileri geri sallar.
   const salin=sin((b?3.8:5.8)*w+u*1.24);
   y.bac.position.z=(b?.051:.050)*sit;
   y.bac.rotation.set(mix(-.101+.033*oyna*jump+run*(-.28-.69*side),-1.62-.041*salin,sit)-sevin*(1-sit)*.2,(.113+.019*sit)*u,u*(.059+.029*run+.055*jump));
   y.bot.rotation.x=mix(.17+run*(.24+.819*pied),(b?1.38:1.18)+salin*(b?.072:.176+.139*jump),sit);
   if(koşu)adimUygula(y,kalcaY,agirlik);else y.ayak.rotation.x=-.061*(1-sit)*(1-sar);
   if(!b)elbise.morphTargetInfluences[j+1]=agirlik*smooth(.316,1.123,-y.bac.rotation.x)*(1-sit);
   if(hareket){
    const leve=(u>0?don*burgu:0)+kanat*max(0,-u*yatis)+tesek*tans*(u>0?.68:.19);
    y.bac.rotation.x+=.164*leve;
    y.bot.rotation.x+=.516*leve;
    y.bac.rotation.z+=u*.244*leve;
   }
   if(cikis){
     const guc=b?.84*cikis:cikis;
     y.bac.rotation.x+=guc*(u<0?-.954:.212);
     y.bot.rotation.x+=guc*(u<0?.694:.863);
     y.ayak.rotation.x-=.224*guc;
     y.bac.rotation.z+=u*.137*guc;
     if(b&&inis&&u>0){
       // Arkada kalan çizmenin burnu bordayı sıyırmadan ileri gelir.
       y.bac.rotation.x-=.668*guc;y.bot.rotation.x+=.979*guc;y.ayak.rotation.x-=.496*guc
     }
     if(!b&&u<0)elbise.morphTargetInfluences[j+1]=max(elbise.morphTargetInfluences[j+1],guc)
   }
   if(yay){y.bac.rotation.x-=yay;y.bot.rotation.x+=2*yay;y.ayak.rotation.x-=yay}
   y.ayak.rotation.z=0;
   if(paylas){
     y.bac.rotation.z-=uzaniX/.29;y.ayak.rotation.z=uzaniX/.29;
     y.bac.rotation.x+=uzaniZ/.29;y.ayak.rotation.x-=uzaniZ/.29
   }
   if(yaklas>0&&yaklas<1){
     // Biri adım alırken öteki karda basılı kalır. Yaklaşma ve ayrılma aynalanır.
     const q=yaklas,
      a=b?(u>0?smooth(.019,.672,q):smooth(.36,.984,q)):
          (u<0?smooth(.001,.366,q):smooth(.204,.796,q)),
      aa=!b&&u<0?smooth(.634,1,q):0,
      destek=(b||u>0?a:.5*(a+aa))-q,
      yalpa=(b?.264:.406)*(sin(PI*a)+sin(PI*aa)),m=b?.336:-.701,n=b?-.058:.023,
      r=root.rotation.y,
      du=clamp((m*cos(r)-n*sin(r))*destek/(s*.29),-.299,.299),
      dv=clamp((m*sin(r)+n*cos(r))*destek/(s*.29),-.39,.39);
     y.bac.rotation.z+=du;y.ayak.rotation.z-=du;
     y.bac.rotation.x-=dv+yalpa;y.bot.rotation.x+=yalpa*2;y.ayak.rotation.x+=dv-yalpa
   }
   if(dizBuku){y.bac.rotation.x-=dizBuku;y.bot.rotation.x+=dizBuku-.061*sar}
   if(kon||(yaklas>0&&yaklas<1)){
     // Kışlık botun dış tabanındaki elipsin en alçak noktası kara değer.
     altQ.copy(y.bac.quaternion);
     let tabanY=.372+altY.set(0,-.145,0).applyQuaternion(altQ).y;
     altQ.multiply(y.bot.quaternion);tabanY+=altY.set(0,-.145,0).applyQuaternion(altQ).y;
     altQ.multiply(y.ayak.quaternion).invert();
     altY.set(0,1,0).applyQuaternion(altQ);
     tabanY+=-.081*altY.y+.036*altY.z-Math.hypot(.066*altY.x,.116*altY.z);
     temas=min(temas,tabanY+ana.position.y/s)
   }
   const repos=max(kirp*(1-hayret),.71*kavra,smooth(.702,.919,kucak),selam,uc,opucuk*(u<0?1:0)*smooth(1.11,1.259,sn)*(1-smooth(1.383,1.491,sn)));
   y.kir.visible=repos>=.538;
   if(y.kir.visible)y.dir.scale.setScalar(.000001);
   else y.dir.scale.set(1,max(.46,(1-.105*gulus+.199*hayret)*(1-.801*repos)),1);
   y.iris.position.set(gx*.006-u*.002,-.0027+gy*.005+.0017*nefes,.0028);
   y.kas.position.y=(b?.065:.061)+.008*hayret+.003*oyna+gulus*.008+talk*.006+u*.004*sin(w*2.21);
   y.kas.rotation.z=u*(gulus*.028-(b?.208:.065)+.038*oyna);
   let dist=k.kol+k.onkol, broad=b?.028:0;
   let x=.065+broad+.007*oyna,dy=-dist+.028+.003*nefes,z=.07+.007*nefes;
   let bx=.47,by=-.66,bz=-1;
   if(run){
    x=mix(x,.071+broad+.019*cos(step),run);z=mix(z,.089-side*.189,run);
    dy=mix(dy,-.18+.101*max(0,-side)-.064*max(0,side),run)
   }
   if(sit){
     x=mix(x,b?.039:.01,sit);z=mix(z,b?.273:.214,sit);
     dy=mix(dy,b?-.166:-.194,sit)
   }
   if(jump){
    let wgt=jump*(1-hug*.76)*(1-.944*tut);
    x=mix(x,.197+.037*sin(12*w+u*.6),wgt);dy=mix(dy,.16+.078*hop,wgt);z=mix(z,.081+.04*sin(10*w+u),wgt);
    bx=mix(bx,1,wgt);by=mix(by,-.29,wgt);bz=mix(bz,-.18,wgt)
   }
   // Alkışta bilekler buluşur. Teşekkürde sağ el kabanın üstüne yerleşir.
   if(hareket){
    let hx=x,hy=dy,hz=z;
    if(alkis){
     hx=-.106+.204*acma; hy=-.072+.119*acma+.027*sin(7.21*sn);hz=.24-.052*acma
    }else if(don){
     hx=.239-.031*u;hy=.079+.11*u+.049*cos(sn*10);hz=.11-.08*u
    }else if(tesek){
     let ac=smooth(1.29,1.713,sn);
     hx=mix(u<0?-.16:.079,.198,ac);
     hy=mix(u<0?-.087:-.226,.101+tans*.124,ac);
     hz=mix(u<0?.192:.112,.137,ac)
    }else if(kanat){
     hx=.283-.022*abs(ucus);hy=.009+.118*ucus-u*.021*yatis;hz=.062+.046*ucus
    }else if(opucuk){
     const v=smooth(1.047,1.426,sn);
     if(u<0){hx=.044-.167*dudak+v*(.108+.07*sin(sn*16));hy=.027+.112*dudak+.128*v;hz=.292-.05*dudak-.169*v}
     else {hx=.134;hy=-.133+.059*sin(6*sn);hz=.109}
    }
    x=mix(x,hx,hareket);dy=mix(dy,hy,hareket);z=mix(z,hz,hareket);
    bx=mix(bx,1,hareket);by=mix(by,kanat||don?-.45:-1,hareket);bz=mix(bz,-.242,hareket)
   }
   const salla=u<0?el:selamSol;
   if(salla){
    const ritim=b?10.79:13;
    x=mix(x,.176+.075*sin(ritim*w),salla);dy=mix(dy,.129+.036*cos(ritim*w),salla);z=mix(z,.145+.019*nefes,salla);
    bx=mix(bx,1,salla);by=mix(by,-.593,salla);bz=mix(bz,-.17,salla)
   }
   if(egim){
    x=mix(x,.143,egim);dy=mix(dy,-.16,egim);z=mix(z,-.124,egim)
   }
   if(cikis){
    x=mix(x,.188-.027*u,cikis);dy=mix(dy,.061+.085*u,cikis);z=mix(z,.092+.087*u,cikis);
    bx=mix(bx,.942,cikis);by=mix(by,-.467,cikis);bz=mix(bz,-.321,cikis)
   }
   if(kon){
     x=mix(x,.159+.035*u,kon);dy=mix(dy,-.165+.023*u,kon);z=mix(z,.086-.064*u,kon);
     bx=mix(bx,.963,kon);by=mix(by,-.538,kon);bz=mix(bz,-.434,kon)
   }
   if(hug){
     x=mix(x,(b?-.034:c?.045:-.024)-.026*kaldir+.031*hazir,hug);
     dy=mix(dy,(b?-.117:c?-.147:-.108)+.103*kaldir+.036*hazir-.041*kavra,hug);
     z=mix(z,(b?.327:c?.232:.267)+.029*kaldir+.047*hazir-.035*kavra,hug);
     bx=mix(bx,.84,hug);by=mix(by,-1,hug);bz=mix(bz,-.28,hug)
   }
   if(paylas){
     const uzan=paylas*hug;
     x=mix(x,b?-.111:-.082,uzan);dy=mix(dy,b?-.139:.026,uzan);z=mix(z,b?.334:.309,uzan);
     bx=mix(bx,.717,uzan);by=mix(by,-.83,uzan);bz=mix(bz,-.31,uzan)
   }
   if(acil){
    x=mix(x,.194,acil);dy=mix(dy,.104+.049*sin(ac*PI),acil);z=mix(z,.156,acil);
    bx=mix(bx,1,acil);by=mix(by,-.48,acil);bz=mix(bz,-.10,acil)
   }
   if(goster*u>0){
    let g=abs(goster);
    x=mix(x,.176,g);dy=mix(dy,.078+.013*nefes,g);z=mix(z,b?.29:.238,g);
    bx=mix(bx,.94,g);by=mix(by,-1,g);bz=mix(bz,-.48,g)
   }
   if(tut&&u<0){
    x=mix(x,.217+.011*nefes,tut);dy=mix(dy,-.143+.017*nefes,tut);z=mix(z,-.054+.012*oyna,tut);
    bx=mix(bx,.64,tut);by=mix(by,-.783,tut);bz=mix(bz,-.629,tut)
   }
   if(atis){
    if(u<0){
     // Avuç ve paket bel hizasından dışarı açılıp yukarı ivmelenir.
     // Yay önce dizden ileri açılır, paket ayrılınca bilek yukarı döner.
     const sal=smooth(.18,.432,at),guc=smooth(.423,.563,at)*(1-smooth(.563,.788,at)),
      asagi=smooth(.563,.77,at),a=-.229-.31*ger+2.027*sal,
      yukseklik=-.503-.181*ger-.273*sal+1.363*guc+.052*asagi,
      uzun=.271+.033*smooth(.11,.31,at),yatay=uzun*cos(yukseklik);
     x=mix(x,cos(a)*yatay,atis);dy=mix(dy,sin(yukseklik)*uzun,atis);
     z=mix(z,sin(a)*yatay,atis);
     bx=mix(bx,1,atis);by=mix(by,-.46,atis);bz=mix(bz,-.35,atis)
    }else{
     x=mix(x,.088-.088*ger+.113*ver,atis);dy=mix(dy,-.119+.061*ger,atis);z=mix(z,.175+.067*ger-.211*ver,atis)
    }
   }
   kolKenari(y,u,yakin);
   if(acik){
     let hx,hy,hz;
     if(b){
       hx=u>0?.225:-.223;
       hy=u>0?-.124:-.127;
       hz=u>0?.143:.245
     }else{
       hx=u>0?.045:-.077;
       hy=u>0?.019:-.098;
       hz=u>0?.246:.272
     }
     x=mix(x,mix(b?.276:.251,hx,yakin),acik);
     dy=mix(dy,mix(.041,hy,yakin),acik);
     z=mix(z,mix(.132,hz,yakin),acik);
     bx=mix(bx,b&&u<0?.619:1,acik);by=mix(by,b&&u<0?-.474:-.411,acik);bz=mix(bz,b?.66:.391,acik);
     if(b&&u>0){
       // Arkadaki kol doğrudan yüze doğru gitmez, atkının arkasından sarar.
       const yay=smooth(.215,.591,kucak)*(1-smooth(.625,.942,kucak));
       z-=.166*yay;dy-=.063*yay;
       bx=mix(bx,.392,acik);by=mix(by,-.727,acik);bz=mix(bz,-.889,acik)
     }
   }
   uzat(y,x,dy,z,bx,by,bz);
   if(u<0&&(tut||atis)){
     avuc.setFromEuler(adon.set(-1.764+.324*ger-.424*ver,.132,.241));
     y.el.quaternion.slerp(avuc,max(tut,atis)*.91)
   }
   if(alkis||u<0&&uc){
    avuc.setFromEuler(adon.set(alkis?-1.889:-2.349,0,0));
    y.el.quaternion.slerp(avuc,alkis*kapama+uc)
   }
  }
  if(kon||(yaklas>0&&yaklas<1)){
    ana.position.y-=s*clamp(temas,-.016,.057)*max(kon,smooth(.001,.079,yaklas)*(1-smooth(.925,.998,yaklas)))
  }
 }
 // Sağ dizgin Baba'nın elinde kalır. İki hareketli el yalnız beşlikte
 // ortak minder uzayında aynı temas noktasını arar.
 const dilek=new V(),dirsekYol=new V(),avuQ=new T.Quaternion(),kirQ=new T.Quaternion();
 function bilek(y,x,h,z,agirlik,uyari=false){
   if(agirlik<=0)return;
   const u=y.u;
   dilek.set(x*u,h,z);
   if(uyari)dilek.copy(uyari).sub(y.kol.position);
   const dip=altY.copy(y.el.position).sub(y.kol.position);
   dilek.lerp(dip,1-agirlik);
   dirsekYol.copy(y.on.position).sub(y.kol.position);
   dip.normalize();dirsekYol.addScaledVector(dip,-dirsekYol.dot(dip)).normalize();
   dirsekYol.lerp(dip.set(u*.961,-.768,-.327).normalize(),agirlik);
   uzat(y,dilek.x*u,dilek.y,dilek.z,dirsekYol.x*u,dirsekYol.y,dirsekYol.z)
 }
 function ikili(tur,q,son,minder){
   const bes=tur==='beslik',merhaba=tur==='selam',yildiz=tur==='yildiz',
     gul=tur==='kahkaha',gecikme=yildiz?(b?.323:0):gul?(b?0:.161):merhaba?(b?.154:0):bes?(b?0:.067):0,
     t=q-gecikme,basla=smooth(0,bes?.553:.439,t),cik=1-smooth(son-(bes?.642:.58),son,q),agirlik=basla*cik;
   if(!agirlik)return;
   const bulus=bes?smooth(.586,.943,q)*(1-smooth(1.009,1.478,q)):0,
     dokun=bes?smooth(.818,.987,q)*(1-smooth(1.029,1.164,q)):0,
     sal=bes?sin(PI*smooth(1.008,1.587,q)):0,
     sas=yildiz?smooth(.006,.381,t)*(1-smooth(.625,1.059,t)):0,
     don=yildiz?smooth(.831,1.438,t)*(1-smooth(1.716,2.261,t)):gul?1-smooth(.559,1.067,t):1,
     cevap=merhaba?sin(PI*smooth(.496,.976,t))+.734*sin(PI*smooth(.981,1.472,t)):0,
     kah=gul?smooth(.229,.603,t)*(.527-.473*cos(TAU*(t-.225)/.429)):0,
     surt=bes?sin(PI*smooth(.245,.738,t)):0;
   const yaw=b?(bes?.037:.707):(bes?-.357:merhaba?-.036:-.147),
     bedenY=yildiz?mix(.914,yaw,don):gul?mix(.579,yaw,don):yaw,
     basY=yildiz?mix(1.054,b?.983:-1.196,don):gul?mix(.556,b?.885:-1.126,don):b?.944:-1.169,
     e=merhaba&&b?0:agirlik;
   if(e){
     bel.rotation.y=mix(bel.rotation.y,bedenY-root.rotation.y,e);
     bel.rotation.x=mix(bel.rotation.x,(b?.092:-.063)+(b?.051:-.088)*bulus+.173*kah-.063*sal-.073*sas+.043*cevap,e);
     bel.rotation.z=mix(bel.rotation.z,(b?-.048:.071)*(don+.178*surt)+.063*kah+.046*sas,e);
     bel.position.y+=(b?.011:.018)*e*(sal+kah-.553*surt);
     // Feza bakışını çevirdiğinde minderdeki dış diz de dönüşü izler.
     if(!b){
       kalca.rotation.y-=don*(bes?.594:.348)*e;
       yan[0].bot.rotation.x+=e*(.149*bulus-.281*sal-.102*cevap);
       yan[1].bot.rotation.x-=e*(.192*kah+.113*sas);
       if(pp)pp.rotation.x+=e*(.151*sal+.071*kah)
     }
   }
   const bx=(yildiz?mix(-.473,b?.312:-.333,don):gul?mix(-.036,b?.262:-.28,don):b?.278:-.422)+.14*cevap+.107*kah-.088*sal;
   bas.rotation.y=mix(bas.rotation.y,basY-(merhaba&&b?root.rotation.y+bel.rotation.y:bedenY),agirlik);
   bas.rotation.x=mix(bas.rotation.x,bx-(merhaba&&b?0:(b?.092:-.063)),agirlik);
   bas.rotation.z=mix(bas.rotation.z,(b?-.097:.111)*don+(b?.117:-.134)*kah-.073*sas+.06*sal,agirlik);
   ag.scale.x=mix(ag.scale.x,1.112-.636*sas+.118*kah,agirlik);
   ag.scale.y=mix(ag.scale.y,1.144+.345*sas+.356*kah+.13*sal,agirlik);
   if(b){
     bi.position.y+=agirlik*(.003*kah+.002*sal);
     sa.rotation.x+=agirlik*(.065*kah+.055*sal+.042*cevap)
   }
   const cligne=agirlik*max(.639*dokun,.995*kah,.743*cevap);
   for(let j=0;j<2;j++){
     const y=yan[j],u=y.u;
     y.iris.position.x=mix(y.iris.position.x,(b?.003:-.0074)*don+.0034*(1-don)-u*.0016,agirlik);
     y.iris.position.y=mix(y.iris.position.y,(b?-.006:.0007)*don+.0021*(1-don),agirlik);
     y.kas.position.y+=agirlik*(.013*sas+.007*(1-kah));y.kas.rotation.z+=u*agirlik*(.082*sas+.094*kah);
     if(cligne>.571){y.kir.visible=true;y.dir.scale.setScalar(.000001)}
     else if(!y.kir.visible)y.dir.scale.y=mix(y.dir.scale.y,(.961+.209*sas)*(1-.821*cligne),agirlik)
   }
   if(bes){
     const y=yan[b?1:0],w=smooth(.153,.594,t)*(1-smooth(1.439,son,q));
     if(w){
       const fx=b?-.079:.037;
       const px=mix(b?-.232:.128,-.035+fx,bulus)+(b?-.03:.05)*sal;
       const py=mix(b?1.516:1.361,1.446,bulus)+.041*sin(PI*bulus)*(1-smooth(.97,1.043,q))+.099*sal;
       const pz=mix(b?.389:.53,.348,bulus)+.042*sal;
       altY.set(px-.34,py-1.013,pz-.302).applyMatrix4(minder);
       gov.worldToLocal(altY);
       bilek(y,0,0,0,w,altY);
       gov.getWorldQuaternion(kirQ).invert();
       avuQ.setFromRotationMatrix(minder).multiply(altQ.setFromEuler(adon.set(-.196*(1-bulus),PI,(b?-.271:.243)*(1-bulus),'YXZ')));
       y.el.quaternion.slerp(kirQ.multiply(avuQ),w);
     }
     if(!b)bilek(yan[1],.122+.093*sal,-.185+.128*sal,.115,w)
   }else if(yildiz){
     const montre=smooth(.106,.561,t)*(1-smooth(1.079,1.849,t));
     if(b)bilek(yan[1],.13,.104,.268,agirlik*.821*montre);
     else{
       bilek(yan[1],.141,.193,.192,montre*agirlik);
       bilek(yan[0],.062+.074*sas,-.133-.052*don,.192,agirlik)
     }
   }else if(merhaba){
     if(!b)bilek(yan[0],.031-.167*cevap,.048-.095*cevap,.188,agirlik)
   }else{
     if(b)bilek(yan[1],-.138,-.161+.022*kah,.309,agirlik);
     else{
       bilek(yan[0],.166+.047*kah,.012+.141*kah,.148,agirlik);
       bilek(yan[1],.179+.023*kah,.066+.139*kah,.137,agirlik)
     }
   }
 }
 tick(0);
 const kisi={root,sag:yan[0].el,sol:yan[1].el,bas,izler:yan.map(y=>y.iz),dizler:yan.map(y=>y.bot),oturak:s*.158,boy:(b?1.213:k.cm+((k.varyant===1||k.varyant===6)?.285:k.varyant===4?.35:k.varyant===2?.49:.41))*s,tick};
 if(!c)ciftler.set(kisi,ikili);
 return kisi
}
noel.cift=cift;
window.NoelKisi=noel;
})(THREE);


