/* Çan bahçesi ve şeker panayırı. Çan kulesi ile Şekerci Usta için
   yolun ortası açık kalır. Bütün dekorlar kızağın arkasındaki kıyıda. */
(function(W){
'use strict';
const T=W.THREE,F=W.NoelKizak.Yontu;
const {sin,cos,PI,abs,min,max,sqrt}=Math,TU=2*PI;
const sat=x=>min(1,max(0,x)),mix=(a,b,t)=>a+(b-a)*t;
const s=(a,b,t)=>{const u=sat((t-a)/(b-a));return u*u*(3-2*u)};
const lac=0x30204c,nar=0xea1e43,visne=0x960c3f,gel=0xff6171,inci=0xfff0ed,
  ceviz=0x733332,cik=0x451c34,kakao=0x8e3a2c,tar=0xcb6231,zence=0xed923f,
  kar=0xe3f5ff,buz=0xaacbf0,bey=0xfffcfa,krem=0xffedbf,gun=0xffbd32,ay=0xffe99a,
  amber=0xe67517,cam=0x058b79,deniz=0x055872,nane=0x23d9bb;
const renkler=[0xffee91,0xff5479,0x65ffde,0xffcb48,0xeeb0ff];
const kil=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:21,specular:0x3a3448});
const parlak=new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true});
const palet=new Map();
function renk(c){if(!palet.has(c))palet.set(c,new T.Color(c));return palet.get(c)}
const doku=(()=>{
 const n=32,m=new Uint8Array(n*n*4);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const a=(x-15.5)/15.5,b=(y-15.5)/15.5,f=sat(1-sqrt(a*a+b*b));
  m.set([255,255,255,Math.round(255*f*f)],(y*n+x)*4)
 }
 const t=new T.DataTexture(m,n,n,T.RGBAFormat);t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return t
})();
const pus=new T.MeshBasicMaterial({map:doku,transparent:true,depthWrite:false,blending:T.AdditiveBlending});
const iz=new T.MeshBasicMaterial({map:doku,color:0x292257,transparent:true,opacity:.78,depthWrite:false});
const perde=new T.PlaneGeometry(1,1);
function yont(fn){const f=new F();fn(f);return f.bitir(new T.Group(),kil,'',false).geometry}
function cember(f,x,y,z,r,b,c,n=16){
 const a=[];
 for(let j=0;j<=n;j++){const t=j*TU/n;a.push([x+r*cos(t),y+r*sin(t),z])}
 f.tel(a,b,c,5)
}
function sikke(f,x,y,z,r,b,c,n=16){
 f.sup([[x,y,z-b*.55,r*.935],[x,y,z-b*.35,r],[x,y,z+b*.369,r],[x,y,z+b*.5,r*.952]],c,n,[1,0,0])
}
function burgu(f,x,y,z,h,r,c,d,n=12){
 const m=8;
 for(let j=0;j<=n;j++){
  const a=f.xyz.length/3;
  for(let i=0;i<m;i++){
   const t=(i+j)*TU/m;
   f.v(x+sin(t)*r,y+h*j/n,z+cos(t)*r,(i%4)<2?c:d,.948+.052*cos(t))
  }
  if(j)f.kopru(a-m,a,m)
 }
}
function fiyonk(f,x,y,z,h,a=nar,b=gel){
 for(let e of [-1,1]){
  const v=(i,j,k=0)=>[x+h*e*i,y+h*j,z+h*k];
  f.sup([[...v(.082,.049),.1*h,.108*h],[...v(.29,.116),.196*h,.12*h],[...v(.466,.174),.219*h,.175*h],[...v(.573,.202),.145*h,.108*h],[...v(.566,.098),.029*h,.07*h]],a,7,[0,1,0]);
  f.sup([[...v(.03,-.04),.06*h,.026*h],[...v(.14,-.15),.102*h,.037*h],[...v(.23,-.3,.052),.138*h,.021*h],[...v(.36,-.456),.128*h,.025*h]],a,5,[1,0,0]);
  f.ova(...v(.299,.129,.138),.145*h,.044*h,.05*h,b,7,4,.34*e)
 }
 f.ova(x,y,z+h*.069,.18*h,.169*h,.168*h,a,8,5);
 f.ova(x-h*.066,y+h*.099,z+h*.185,.046*h,.027*h,.039*h,b,5,3)
}
function can(f){
 f.tel([[0,.042,0],[0,-.388,0]],.028,gun,6);
 f.sup([[0,-.205,0,.058],[0,-.278,0,.173],[0,-.424,0,.227],[0,-.671,0,.273],[0,-.727,0,.36],[0,-.81,0,.377],[0,-.851,0,.347,undefined,amber],[0,-.857,0,.213,undefined,ceviz]],gun,12,[1,0,0]);
 f.sup([[0,-.639,0,.284],[0,-.7,0,.33]],ay,12,[1,0,0]);
 f.ova(0,-.869,0,.128,.144,.134,amber,8,5);
 f.ova(-.118,-.482,.209,.044,.113,.031,ay,6,4,-.179);
 fiyonk(f,0,-.197,.077,.698)
}
function yildiz(f){
 f.yildiz(0,0,0,1,gun);f.yildiz(0,0,.148,.714,ay)
}
function igne(f,pembe){
 const ton=pembe?[0xa0145d,0xd1125c,0xf22f65,0xff5779]:[0x044657,0x016365,0x00975e,0x16b57c];
 f.sup([[0,-.036,0,.185],[0,.566,0,.136]],ceviz,7,[1,0,0]);
 for(let j=0;j<4;j++){
  const y=.398+.89*j,r=1.333-j*.208,h=1.755-.083*j;
  let a=-1;
  for(const [v,b,l,c] of [[-.02,.054,0,ton[0]],[.05,.91,.08,ton[0]],[.09,1,.082,ton[j]],[.337,.701,.084,ton[j]],[.341,.74,.092,buz],[.382,.756,.091,kar],[.441,.657,.052,bey],[.78,.263,0,kar],[1,.059,0,bey]]){
   const d=f.xyz.length/3;
   for(let i=0;i<18;i++){
    const t=i*TU/18,damla=.5+.5*cos(t*6+j*.6),q=b*r*(.969+.053*damla);
    f.v(q*sin(t),y+h*(v-l*damla),q*cos(t),c,.894+.122*damla)
   }
   if(a!==-1)f.kopru(a,d,18);a=d
  }
  if(j<3){
   const hat=[];
   for(let i=0;i<13;i++){
    const t=(i-6)*.233,bas=.247+.067*cos(i*PI/3),rr=r*(.952-.062*cos(i*PI/3));
    hat.push([rr*sin(t),y+bas,rr*cos(t)])
   }
   f.tel(hat,.019,gun,4)
  }
 }
 f.ova(-.076,.074,.122,1.045,.248,.862,kar,10,4);
 f.ova(.733,.067,.166,.477,.179,.624,bey,7,4)
}
function susYolu(f){
 for(const e of [-1,1]){
  const x=e*2.912;
  f.ova(x,.153,0,.601,.217,.608,kar,10,5);
  f.sup([[x,.06,0,.327],[x,.352,0,.392],[x,.496,0,.312],[x,.69,0,.271],[x,.782,0,.192]],deniz,9,[1,0,0]);
  burgu(f,x,.72,0,2.987,.126,krem,nar,13);
  f.sup([[x,3.54,0,.174],[x,3.671,0,.252],[x,3.756,0,.251],[x,3.79,0,.216]],gun,9,[1,0,0]);
  f.yildiz(x,.477,.388,.152,gun);
  fiyonk(f,x,3.687,.171,.811,cam,nane)
 }
 const ark=[],ust=[];
 for(let i=0;i<=22;i++){
  const t=PI*i/22;
  ark.push([2.912*cos(t),3.74+1.576*sin(t),0]);
  ust.push([3.077*cos(t),3.74+1.721*sin(t),0])
 }
 f.tel(ark,.089,gun,7);f.tel(ust,.062,kar,6);
 for(let e of [-1,1]){
  const yol=[];for(let i=0;i<=12;i++){const a=i/12;yol.push([e*2.912*a,5.317-1.576*a-.817*sin(a*PI),.043])}
  f.tel(yol,.029,cam,5)
 }
 f.yildiz(0,5.521,.057,.418,gun);f.yildiz(0,5.552,.181,.214,ay)
}


// Glazürlü kurabiye. Köşelerin yumuşak olması için her yıldız ucunda
// iki küçük yay bulunur, kreması yüzeyden biraz yükselir.
function kalip(f,z,r,h,c){
 const p=[],k=10;
 for(let i=0;i<k;i++){
  const t=PI/2+TU*i/k,b=r*(i%2?.558:1);
  p.push([b*cos(t),b*sin(t)])
 }
 let a=-1,n=k*3;
 for(let [v,d] of [[-.512,.893],[-.312,1],[.312,1],[.5,.929]]){
  const b=f.xyz.length/3;
  for(let i=0;i<k;i++){
   const X=p[(i+k-1)%k],Y=p[i],Z=p[(i+1)%k];
   for(let m=0;m<=2;m++){
    const t=m/2,r0=.294*(1-t)**2,r1=.294*t*t,r2=1-r0-r1;
    f.v(d*(r0*X[0]+r2*Y[0]+r1*Z[0]),d*(r0*X[1]+r2*Y[1]+r1*Z[1]),z+h*v,c,v>0?1:.852)
   }
  }
  if(a!==-1)f.kopru(a,b,n);a=b;
  if(abs(v)>.397){
   const mid=f.v(0,0,z+h*v,c);
   for(let j=0;j<n;j++)if(v<0)f.ind.push(mid,b+(j+1)%n,b+j);else f.ind.push(mid,b+j,b+(j+1)%n)
  }
 }
}
function biskuvi(f){
 kalip(f,0,1,.228,tar);kalip(f,.088,.901,.168,bey);kalip(f,.155,.744,.094,gun);
 for(let e of [-1,1]){
  f.ova(.148*e,.038,.205,.049,.082,.028,lac,7,5);
  f.ova(.139*e,.067,.233,.018,.021,.012,bey,6,4);
  f.ova(.274*e,-.039,.212,.062,.034,.021,gel,6,4,e*.268)
 }
 f.tel([[-.103,-.078,.216],[0,-.142,.218],[.103,-.078,.216]],.023,cik,6,6)
}
function bar(f){
 for(let j=0;j<6;j++){
  const x=(j-2.5)*.519,y=.756+.13*sin(j*1.39+.63),b=j%2?kakao:tar;
  f.kutu(x,y*.493,0,.462,y,.272,.039,b);
  f.kutu(x,y*.548,.145,.343,y*.639,.095,.004,j%2?0x7e3229:0x96401d);
  if(j%2)f.yildiz(x,y*.541,.194,.122,gun,.58,5,-.149);
  else f.ova(x,y*.542,.194,.07,.07,.035,tar,6,4);
  f.ova(x,y+.028,.027,.294,.116,.231,krem,6,4);
  f.ova(x+.072,y-.067,.146,.058,.074+.14*(j%2),.063,inci,6,4);
  f.ova(x-.104,y+.095,.129,.062,.09,.081,[nar,gun,nane][j%3],5,3)
 }
 f.kutu(0,.138,.227,3.14,.166,.101,.006,ceviz);
 f.tel([[-1.571,.191,.273],[1.571,.191,.273]],.028,gun,6)
}
function kamis(f,c){
 f.ova(0,.079,0,.352,.124,.356,bey,8,4);
 burgu(f,0,.018,0,3.147,.118,bey,c,18);
 f.sup([[0,.091,0,.196],[0,.227,0,.203],[0,.38,0,.132]],gun,9,[1,0,0]);
 fiyonk(f,0,2.524,.112,.754,c,c===cam?nane:gel)
}
function tatli(f,c){
 const hat=[];
 for(let i=0;i<18;i++){
  const u=i/17,t=PI*u;
  hat.push([.53-.53*cos(t),1.712+.538*sin(t),0,.131,.131,i%5<2?bey:c])
 }
 burgu(f,0,.027,0,1.729,.131,bey,c,11);
 f.sup(hat,c,9,[0,0,1]);f.ova(1.06,1.712,0,.133,.122,.129,c,8,5);
 f.ova(.084,.077,0,.429,.155,.362,kar,8,4);
 fiyonk(f,.071,1.287,.156,.747,cam,nane)
}
function dolapTabani(f){
 f.kutu(0,.256,0,5.728,.618,1.645,.149,ceviz);
 f.kutu(0,.412,0,5.8,.324,1.681,.112,tar);
 f.ova(0,.57,0,2.944,.226,.884,krem,20,5);
 for(let i=0;i<13;i++)f.ova((i-6)*.438,.504,.798,.265,.122+.065*(i%3===1),.102,krem,7,4);
 for(let e of [-1,1]){
  f.sup([[e*2.196,.523,-.321,.219],[e*.19,3.98,-.321,.167]],cik,7,[0,0,1]);
  f.tel([[e*2.221,.56,-.178],[e*.19,3.98,-.165]],.047,gun,5);
  f.ova(e*2.632,.185,.586,.61,.306,.568,kar,11,5);
  for(let j=0;j<3;j++)f.ova(e*(1.731+.321*j),.713,.336,.193,.212,.186,[nar,cam,gun][j],7,5)
 }
}
function cark(f){
 cember(f,0,0,0,2.458,.128,tar,48);
 cember(f,0,0,.076,2.539,.052,krem,48);
 cember(f,0,0,.053,2.296,.049,gun,48);
 cember(f,0,0,-.015,1.173,.085,nar,32);
 for(let j=0;j<8;j++){
  const t=j*TU/8,x=cos(t),y=sin(t);
  f.tel([[x*.376,y*.376,0],[x*2.488,y*2.488,0]],.083,j%2?gun:amber,7);
  const arc=[];
  for(let i=0;i<9;i++){
   const u=i/8,v=t+PI*(u-.5)/4,r=1.164+sin(PI*u)*.798;
   arc.push([r*cos(v),r*sin(v),.071])
  }
  f.tel(arc,.061,j%2?cam:gel,5);
  f.ova(x*2.456,y*2.456,.071,.154,.154,.155,gel,7,5)
 }
 sikke(f,0,0,.093,.783,.287,nar);
 cember(f,0,0,.241,.698,.062,bey,20)
}
function sepet(f,c){
 f.tel([[0,.062,0],[-.365,-.386,0],[-.319,-.562,0]],.037,gun,5);
 f.tel([[0,.062,0],[.365,-.386,0],[.319,-.562,0]],.037,gun,5);
 f.ova(0,0,.032,.112,.116,.11,gun,7,4);
 f.sup([[0,-.777,0,.209],[0,-.669,0,.342],[0,-.529,0,.376],[0,-.436,0,.409],[0,-.396,0,.406,undefined,krem]],c,10,[1,0,0]);
 f.yildiz(0,-.579,.36,.139,krem);
 // İki kulaklı lokumlar
 for(let e of [-1,1])f.ova(e*.142,-.213,.041,.091,.101,.075,krem,7,5);
 f.ova(0,-.377,.092,.229,.188,.166,inci,10,6);
 for(let e of [-1,1])f.ova(e*.075,-.342,.249,.021,.033,.017,cik,6,4)
}

function bonbon(f){
 sikke(f,0,0,0,.992,.249,inci,32);cember(f,0,0,.026,.934,.074,gel,32);
 // Dönen nane şekerinin 6 kıvrık dilimi.
 for(let j=0;j<6;j++){
  const p=f.xyz.length/3;
  for(let n=0;n<12;n++)for(let side=0;side<2;side++){
   const a=TU*j/6+n*.121+.532*side,r=n*.082;
   f.v(cos(a)*r,sin(a)*r,.129+.053*(1-r*r),j%2?0xe51d4b:0xff8596)
   if(n&&side){const i=p+2*n;f.ind.push(i-2,i,i+1,i-2,i+1,i-1)}
  }
 }
 f.ova(.042,.033,.189,.111,.084,.065,gun,8,5);
 f.ova(-.57,.446,.236,.165,.058,.028,bey,7,4,.811)
}
// Aynı türdeki oyuncaklar, kaç tane olursa olsun, tek çizim çağrısıdır.
// Yalnızca kameraya yaklaşan kümeler örnek dizisine girer.
W.NoelBahce=function NoelBahce(d,startX,endX){
 const root=new T.Group();root.name=d?'Lokum Panayırı':'Çan Bahçesi';
 const way=W.NoelHarita.z,banks=[],aktif=[];
 function seri(ad,n,fn,mat=kil,renkli=false){
  const m=new T.InstancedMesh(typeof fn==='function'?yont(fn):fn,mat,n);
  m.name=ad;m.count=0;m.frustumCulled=false;m.castShadow=false;m.receiveShadow=false;
  m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.visible=false;
  if(renkli){m.setColorAt(0,renk(bey));m.instanceColor.setUsage(T.DynamicDrawUsage)}
  root.add(m);banks.push(m);
  return(x,y,z,r=1,aci=0,yon=0,h=r,v=r,c,parlaklik=1)=>{
   const j=m.count;if(j>=n)return;
   // Ölçek ve iki dönme ekseni doğrudan örnek dizisine yazılır. YXZ.
   const vM=m.instanceMatrix.array,i=j*16;
   const b=aci?sin(aci):0,a=aci?cos(aci):1,d=yon?sin(yon):0,k=yon?cos(yon):1;
   vM[i]=k*a*r;vM[i+1]=b*r;vM[i+2]=-d*a*r;
   vM[i+4]=-k*b*h;vM[i+5]=a*h;vM[i+6]=d*b*h;
   vM[i+8]=d*v;vM[i+9]=0;vM[i+10]=k*v;
   vM[i+12]=x;vM[i+13]=y;vM[i+14]=z;
   if(renkli){
    const vC=m.instanceColor.array,q=renk(c),u=j*3;
    vC[u]=q.r*parlaklik;vC[u+1]=q.g*parlaklik;vC[u+2]=q.b*parlaklik
   }
   m.count++
  }
 }
 const isik=seri('Şenlik fenerleri',416,f=>f.ova(0,0,0,1,1,1,bey,5,3),parlak,true);
 const hale=seri('Işık halesi',482,perde,pus,true);
 const taban=new T.PlaneGeometry(1,1).rotateX(-PI/2);
 const golge=seri('Kar gölgesi',57,taban,iz);
 function kor(x,y,z,r,c,a){
  isik(x,y,z,r,0,0,r,r,c,.36+.94*a);
  if(a>.05)hale(x,y,z+.059,9.8*r,0,0,9.8*r,1,c,min(.901,a*.487))
 }
 function parca(x,r,tick){aktif.push({x,r,tick})}
 let t=0,xx=0,yogun=0,adet=0,teker=0,son=-1;
 const izler=[{x:0,t:-100},{x:0,t:-100},{x:0,t:-100}];
 function izDus(x){
  let m=0;
  for(const ip of izler){
   const a=t-ip.t-.029*abs(ip.x-x);
   if(a>0&&a<1.37)m=max(m,s(0,.237,a)*(1-s(.273,1.366,a)))
  }
  return m
 }
 function camlik(){
  const dal=[seri('Zümrüt köknar',14,f=>igne(f,false)),seri('Şeker pembesi çam',9,f=>igne(f,true))];
  const doruk=seri('Çam yıldızları',26,yildiz,parlak);
  const kemer=seri('İpek kurdeleli ışık kemeri',5,susYolu);
  const zil=seri('Yol çanları',17,can);
  function agac(x0,z0,h,b,eg=0){
   const x=startX+x0,z=way(x)-z0;
   const r=h/4.54,ex=x+.117,ey=h*.997;
   parca(x,1.45*r,()=>{
    const a=izDus(x),sira=s(-11,-2,xx-x),q=.246+.376*sira+.436*a;
    dal[b](x,0,z,r,0,eg);
    golge(x,.021,z,5*r,0,0,3*r);
    const rr=(.312+.067*sira+.146*a)*r,glow=rr*(5.13+.57*a);
    doruk(x,ey,z,rr,.061*sin(2.14*t+x0)+a*.366,eg);
    hale(ex,ey,z+.117,glow,0,0,glow,1,b?0xffc65b:0xffde6b,q*.732);
    for(let j=0;j<3;j++){
     const y=.398+.89*j,R=1.333-j*.208;
     for(let k=0;k<=6;k++){
      const m=k-3,ang=m*.466+eg,v=cos(2*PI*k/3),radius=R*(.969-.062*v)*r;
      const on=.237*sin(t*2.13+x0+k*1.26+j*2);
      kor(x+radius*sin(ang),r*(y+.246+.067*v),z+radius*cos(ang),
         (.059+.017*a)*r,renkler[(k+2*j+b*3)%5],.082+.141*sira+on*.28+.509*s(-10+j*2.71,-6+j*2.71,xx-x)+a*.822)
     }
    }
   })
  }
  // Sık çam kümelerinin arasında merkezdeki çan kulesine açıklık bırak.
  for(const p of [[15.67,9.92,6.26,0,.226],[18.24,8.316,4.33,1,-.261],[22.63,11.07,3.75,0,.213],[27.51,9.579,6.47,1,.05],[30.13,8.039,5.08,0,-.23],
       [46.42,10.32,5.862,0,.165],[49.01,8.073,4.161,1,-.065],[57.837,9.67,6.684,0,.076],[59.728,8.193,3.236,1,-.21],[62.152,10.12,5.169,0,.173],[68.944,9.849,5.38,1,.16],[71.14,8.257,3.723,0,-.157]])agac(...p);
  function tak(x0,z0,v){
   const x=startX+x0,z=way(x)-z0;
   parca(x,3.42*v,()=>{
    const a=izDus(x),enerji=.384+.321*s(-12,.3,xx-x)+a*.523;
    kemer(x,.011,z,v);
    for(let j=0;j<=20;j++){
     const aci=PI*j/20;
     kor(x+2.904*cos(aci)*v,.011+(3.74+1.576*sin(aci))*v,z+.085*v,
      v*(.079+.013*a),j%2?0xffe5a0:0x6cffdf,enerji+.16*sin(3.21*t-j*.77))
    }
    for(const e of [-1,1]){
     golge(x+e*2.93*v,.024,z,2.7*v,0,0,1.66*v);
     for(let k=1;k<7;k++){
      const m=k/7,xx=x+e*2.912*v*m,y=.011+v*(5.317-1.576*m-.817*sin(m*PI));
      kor(xx,y,z+.092*v,v*.069,renkler[(k+2)%5],enerji+.19*cos(3.61*t+e*k))
     }
    }
    for(let j=-1;j<=1;j++){
     const xq=x+j*1.374*v,aa=izDus(xq),m=abs(j);
     const rot=(.112+.51*aa)*sin(t*7.74-j*.538+x0*.1),sc=(m?.876:1.439)*v;
     zil(xq,.011+v*(5.313-m*1.552),z+.048*v,sc,rot);
     const r=sc*(1.42+1.58*aa);
     hale(xq+sin(rot)*sc*.647,.011+v*(5.313-m*1.552)-sc*.673,z-.016*v,r,0,0,r,1,gun,.201+.481*aa)
    }
   })
  }
  tak(22.77,6.858,1.042);tak(53.196,6.566,1.015);tak(65.38,8.13,.785)
 }

 function panayir(){
  const kanat=seri('Kremalı çikolata çitleri',27,bar);
  const seker=seri('Kıvrık şeker kamışları',11,f=>tatli(f,nar));
  const sopa=[seri('Ahududu kamış',9,f=>kamis(f,nar)),seri('Limon kamış',8,f=>kamis(f,cam))];
  const kurabiye=seri('Yıldızlı kurabiye',12,biskuvi);
  const yuvarlak=seri('Çilekli çark',7,bonbon);
  const podyum=seri('Lokum tezgâhı',1,dolapTabani);
  const tekerlek=seri('Dönme dolap',1,cark);
  const kova=[seri('Vişneli lokum',4,f=>sepet(f,nar)),seri('Naneli lokum',4,f=>sepet(f,cam))];
  for(const bas of [16.11,26.73,47.21,66.045]){
   const n=bas<20?3:2;
   for(let j=0;j<n;j++){
    const x=startX+bas+3.07*j,z=way(x)-4.926,aci=-Math.atan((way(x+.6)-way(x-.6))/1.2);
    parca(x,1.77,()=>{
     kanat(x,.01,z,1.017,0,aci);
     golge(x,.023,z,4.991,0,aci,1.981);
     const v=izDus(x);
     // Her lokmanın kremasına bir renk. Yükseklikler çitteki dilimlerle eş.
     for(let h=0;h<6;h++){
      const wy=.867+.13*sin(h*1.39+.63),dx=(h-2.5)*.519-.103;
      kor(x+dx*cos(aci)+.165*sin(aci),wy,z-dx*sin(aci)+.165,.066,
        renkler[(h+1+j)%5],.542+.24*sin(t*3.1+.647*h+x)+v*.773)
     }
    })
   }
  }
  for(const [xr,h,z0,e] of [[14.967,1.23,6.718,1],[19.82,1.753,8.32,-1],[30.142,1.26,6.33,1],[45.73,1.66,8.68,-1],[50.03,1.326,6.84,1],[63.977,1.44,7.588,1],[71.073,1.706,7.963,-1]]){
   const x=startX+xr,z=way(x)-z0;
   parca(x,h*1.34,()=>{
    seker(x,.037,z,h,0,e<0?PI-.354:-.167);
    golge(x,.026,z,2.439*h,0,0,1.552*h)
   })
  }
  function cubuk(x0,h,z0,i,yildizli){
   const x=startX+x0,z=way(x)-z0;
   parca(x,h*1.238,()=>{
    const b=izDus(x),sekis=.717*b,boy=h*(1+.077*b);
    const dx=.11*sin(t*1.804+x0)+.157*b*sin(4.2*t+x0);
    sopa[i](x,.015,z,h,-dx*.098*yildizli,.063,boy,h);
    golge(x,.023,z,2.351*h,0,0,1.427*h);
    const scale=(yildizli?.933:.836)*boy*(1+.097*b);
    const py=boy*(yildizli?3.307:3.218)+sekis*.246;
    if(yildizli)kurabiye(x+dx*.328,py,z,scale,dx+.391*b*sin(8.216*t),-.115);
    else yuvarlak(x,py,z,scale,(.726*t+.217*x0+teker*.453)*(i?1:-1),-.063);
    const r=scale*(3.166+.481*b);
    hale(x,py,z-.086,r,0,0,r,1,yildizli?0xffb343:0xff6698,.461+.312*b)
   })
  }
  for(let a of [[17.26,1.283,8.51,1,1],[22.28,1.682,9.516,0,0],[25.009,1.089,7.662,1,1],[27.799,1.318,8.649,0,1],
     [48.747,1.371,8.003,1,0],[52.806,.968,7.827,0,1],[65.258,.798,6.44,1,1],[68.07,1.306,8.04,0,0]])cubuk(...a);
  const x=startX+58.97,z=way(x)-7.789,h=3.98,r=.922;
  parca(x,3.621,()=>{
   // Dolap hızlanırken sepetler döner eksene bağlanır, kendi ağırlıklarıyla dik kalır.
   const a=.313*t+.782*teker,b=izDus(x);
   podyum(x,.013,z);
   golge(x,.023,z,9,0,0,4.88);
   tekerlek(x,h,z,r,a);kurabiye(x,h,z+.303,.765*r,.173*sin(2.62*t)+b*.296);
   for(let j=0;j<8;j++){
    const q=j*TU/8+a;
    kova[j%2](x+2.456*r*cos(q),h+2.456*r*sin(q),z+.278,r,.112*sin(2*t+j)-.212*b*sin(4.038*t+j))
   }
   for(let j=0;j<32;j++){
    const q=j*TU/32+a;
    kor(x+2.462*r*cos(q),h+2.462*r*sin(q),z+.139,.074,renkler[j%5],.546+.268*sin(3.229*t+j*.65)+b*.654)
   }
   for(let j=0;j<12;j++){
    const q=j*TU/12-a;
    kor(x+.674*r*cos(q),h+.674*r*sin(q),z+.286,.05,j%2?0xffecb2:0x5ceeec,.825+b*.23)
   }
  })
 }
 if(d===0)camlik();else panayir();
 function tick(time,p={}){
  const geri=xx;
  xx=Number.isFinite(p.x)?p.x:mix(startX,endX,sat(p.u||0));
  t=time;yogun=sat(p.neseli||0);
  const say=p.vurus===undefined?adet:p.vurus|0,dt=son<0?0:min(.12,max(0,t-son));son=t;
  // Sokağa geçerken sayaç sıfırlansa da gerideki şeker çarkı sıçramaz.
  if(xx<geri-4||(say<adet&&xx<endX-2)){
   for(const i of izler)i.t=-100;
   teker=0;adet=0
  }
  if(say&&say!==adet){
   const i=izler[(say-1)%3],dif=p.son||0;
   i.t=t-dif;i.x=xx+3.641-4.42*dif
  }
  adet=say;
  teker+=dt*yogun;
  for(const m of banks)m.count=0;
  for(const a of aktif)if(abs(a.x-xx-3.37)<19.46+a.r)a.tick();
  for(const m of banks){
   m.visible=m.count>0;if(!m.visible)continue;
   m.instanceMatrix.needsUpdate=true;
   if(m.instanceColor)m.instanceColor.needsUpdate=true
  }
 }
 tick(0);
 return {root,tick}
};
})(window);

