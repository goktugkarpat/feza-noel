/* Kardan Ekspres • Taş kemerler, kar tepeleri ve Saatçi Meydanı.
   Yakındaki set dünya koordinatında, tepeler kasabanın ufuk hızıyla akar. */
(function(){
'use strict';
const T=THREE,{PI,cos,sin,abs,min,max,exp,round}=Math;
const ink=0x2d3064,gri=0x475885,kaya=0x5e6696,acik=0x8792bd,
      buz=0x9baee4,kar=0xcbd7ff,esinti=0x7489cb,krem=0xffdfab,
      bordo=0x88325b,nar=0xc54255,altin=0xe49954;
window.NoelViyaduk=function(){
 const root=new T.Group(),uzak=new T.Group(),set=new T.Group();
 const bas=NoelHarita.yer[19].x,ufuk=60/199.5,yer=NoelHarita.yer[17].x;
 root.name='Kardan Ekspres · Yıldızlı Taş Geçit';root.position.x=bas;root.add(set,uzak);
 const colors=new Map(),R=Kar.seed(427183),mix=(a,b,t)=>a+(b-a)*t;
 function renk(h){
   if(!colors.has(h))colors.set(h,new T.Color(h));
   return colors.get(h)
 }
 const ana=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
 const parilti=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false});
 // Perdeyi soldan sağa gölgelendir. Sabit renkli taşların gece aydınlığı yumuşak kalır.
 function palet(){
  const xyz=[],ton=[],ind=[];
  function nokta(x,y,z,k,a=1){
   const c=renk(k);
   xyz.push(x,y,z);
   ton.push(min(255,round(255*c.r*a)),min(255,round(255*c.g*a)),min(255,round(255*c.b*a)));
   return xyz.length/3-1
  }
  function dort(a,b,c,d){ind.push(a,b,c,a,c,d)}
  function yuz(A,B,C,D,c,b=1,a=b){dort(nokta(...A,c,b),nokta(...B,c,b),nokta(...C,c,a),nokta(...D,c,a))}
  function plaka(x,y,z,w,h,c,b=1,a=b){
   const u=w*.5,v=h*.5;
   yuz([x-u,y-v,z],[x+u,y-v,z],[x+u,y+v,z],[x-u,y+v,z],c,b,a)
  }
  function kutu(x,y,z,w,h,d,c,t=c,a=1){
   const u=w/2,v=h/2,r=z-d,l=x-u,k=x+u,alt=y-v,ust=y+v;
   plaka(x,y,z,w,h,c,.71*a,a);
   for(let i of [l,k])yuz([i,alt,r],[i,alt,z],[i,ust,z],[i,ust,r],c,.45*a,.62*a);
   yuz([l,ust,z],[k,ust,z],[k,ust,r],[l,ust,r],t,a*.92,a)
  }
  function elmas(x,y,z,w,h,c){
   const j=nokta(x,y-h,z,c,.69),k=nokta(x+w,y,z,c,.89),l=nokta(x,y+h,z,c),m=nokta(x-w,y,z,c,.87);
   dort(j,k,l,m)
  }
  function kemer(x,y,z,w,h,n,kal,c){
   let i=0;
   for(let j=0;j<=n;j++){
    const a=PI*j/n,q=cos(a),l=sin(a),u=x+q*w,v=y+l*h;
    const m=nokta(u,v,z,c,.76),b=nokta(u+kal*q,v+kal*l,z,c,1.06);
    if(j)dort(i,m,b,i+1);i=m
   }
  }
  function demet(par,mat,isim){
    if(!xyz.length)return;
    let g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
    g.setAttribute('color',new T.BufferAttribute(new Uint8Array(ton),3,true));
    g.setIndex(ind);g.computeBoundingSphere();
    const m=new T.Mesh(g,mat);m.name=isim;par.add(m);return m
  }
  return {nokta,dort,yuz,plaka,kutu,elmas,kemer,demet,ind}
 }
 function fiyonk(o,x,y,z,r){
  for(let k of [-1,1]){
   o.yuz([x,y,z],[x+k*.46*r,y-.21*r,z],[x+k*r,y-.39*r,z-.041],[x+k*.96*r,y+.58*r,z],nar,.73,1.19);
   o.yuz([x+k*.05*r,y,z],[x+k*.56*r,y-.89*r,z-.021],[x+k*.28*r,y-.86*r,z],[x+k*.09*r,y-.92*r,z],bordo);
  }
  o.elmas(x,y,z+.053,.32*r,.31*r,altin)
 }
 function fir(o,x,y,z,h,lit=false){
  // Salkımlar gerçek hacimli. Gölge şeridi altta kalırken kar tepede yayılır.
  const leaf=R()>.49?0x24557a:0x314878,top=R()>.53?kar:0xb3bedf;
  let last;
  const phase=R()*.4,en=h*(.244+.067*R()),n=6,ax=[],az=[],dal=[];
  for(let j=0;j<n;j++){
   const a=j*PI*2/n+phase,r=1+.067*sin(5*a);
   ax.push(cos(a)*r);az.push(sin(a)*r);dal.push(j%2?.038:-.034)
  }
  for(const [v,q,k,t] of [[.015,.422,ink,0],[.124,1,leaf,1],[.23,.84,leaf,.82],[.215,1.016,top,1],[.512,.417,top,.26],[.409,.811,leaf,.93],[.528,.639,leaf,.76],[.499,.813,top,.85],[.779,.264,top,.16],[.679,.535,leaf,.86],[.757,.415,leaf,.75],[.74,.536,top,.68],[1,.001,top,0]]){
   let id;
   for(let j=0;j<n;j++){
    const i=o.nokta(x+ax[j]*en*q,y+h*(v+t*dal[j]),z+az[j]*en*q,k,.849+.213*ax[j]+.057*az[j]);
    if(!j)id=i
   }
   if(last!==undefined)for(let j=0;j<n;j++){
    const l=(j+1)%n;
    o.dort(last+j,last+l,id+l,id+j)
   }
   last=id
  }
  if(lit)o.elmas(x,y+h+.028,z,.132,.18,0xffdd82)
 }
 function lamba(g,x,y,z,n=3){
  g.elmas(x,y,z,.111,.151,[0xffa05e,0xffa2b5,0x73fdfa,krem][n%4])
 }
 function kumul(o,x,z,y,w,h,r){
  let last;
  const n=8;
  for(let i=0;i<2;i++){
   let id;
   for(let j=0;j<n;j++){
    let a=j*2*PI/n,k=(i?.746:1)*(1+.059*cos(3*a)),u=cos(a),v=sin(a);
    const e=o.nokta(x+w*u*k,y+(i?.592*h:-.36*h),z+r*v*k,i?0xb7caf5:0x7a8fd0,.83+.126*u);
    if(!j)id=e
   }
   if(i)for(let j=0;j<n;j++)o.dort(last+j,last+(j+1)%n,id+(j+1)%n,id+j);
   last=id
  }
  const c=o.nokta(x-.091*w,y+h,z-.097*r,kar);
  for(let j=0;j<n;j++)o.ind.push(last+j,last+(j+1)%n,c)
 }
 function setler(){
  const o=palet(),g=palet();
  const mid=39.6,z=-7.804;
  // Ana hat altındaki ince kâgir set ve iki tünel ayağı.
  o.kutu(mid,.097,z,63.34,.966,2.42,gri,buz);
  o.kutu(mid,.421,z+.031,63.43,.105,2.49,acik,buz);
  o.plaka(mid,.381,z+.064,63.4,.048,ink);
  for(let j=-15;j<=15;j++){
   let x=mid+j*2.011;
   o.plaka(x,.208,z+.034,1.956,.253,j%2?kaya:0x536393,.62,1.08);
   if(j%2===0){
    o.kutu(x+.98,.196,z+.138,.326,.67,.327,ink,acik);
    o.kutu(x+.98,.514,z+.19,.447,.159,.398,buz,kar);
    o.elmas(x+.98,.29,z+.15,.121,.128,altin)
   }
  }
  for(let x of [9.4,69.83]){
   o.kutu(x,.108,-6.616,4.421,1.078,4.33,kaya,buz);
   o.kutu(x,.572,-6.56,4.51,.154,4.521,buz,kar);
   for(let u of [-1,1])o.kutu(x+1.834*u,.189,-6.43,.67,.88,.329,gri,buz)
  }
  // Eski uğrak köprüsü. Her gözde iç kemer, dış söve ve bir çift ışık.
  const n=8,uz=7.03,xc=39.67,za=-15.876,h=2.82,alt=.768,B=2.826,D=1.644;
  for(let j=0;j<n;j++){
   const x=xc+(j-(n-1)*.5)*uz;
   const c=j%2?0x655b8c:0x566090;
   let r;
   for(let t=0;t<=12;t++){
    const a=PI*t/12,xx=x+B*cos(a),yy=alt+1.38*sin(a),b=.57+.33*sin(a);
    const l=o.nokta(xx,yy,za,c,b);o.nokta(xx,h,za,c,1.06);
    o.nokta(xx,yy,za,ink,.8);o.nokta(xx,yy,za-D,ink,.641);
    if(t){o.dort(r,l,l+1,r+1);o.dort(r+2,l+2,l+3,r+3)}
    r=l
   }
   o.kemer(x,alt,za+.028,B,1.38,12,.17,acik);
   o.elmas(x,2.299,za+.043,.218,.232,kaya);
   o.elmas(x,2.314,za+.062,.144,.167,esinti);
   for(let k of [-1,1]){
    let xx=x+k*2.21;
    o.plaka(xx,2.139,za+.045,.516,.447,ink);
    g.plaka(xx,2.138,za+.07,.366,.324,(j+(k>0))%2?0xffcb85:0xffba81,.69,.848);
    o.plaka(xx,2.155,za+.091,.054,.43,gri)
   }
  }
  o.kutu(xc,h-.219,za+.056,n*uz+1.21,.242,D+.18,ink,kaya);
  o.kutu(xc,h-.047,za+.169,n*uz+1.43,.175,D+.31,esinti,kar);
  o.kutu(xc,h+.031,za+.198,n*uz+1.494,.097,D+.352,buz,kar);
  for(let j=0;j<=n;j++){
   const x=xc+(j-n/2)*uz,k=uz-2*B;
   o.kutu(x,1.09,za,k,3.084,D,kaya);
   o.kutu(x,1.074,za+.108,.802,3.142,D+.191,gri,kaya);
   o.kutu(x,.891,za+.128,1.129,.386,D+.241,acik,buz);
   o.kutu(x,2.755,za+.243,1.187,.571,D+.521,kaya);
   o.kutu(x,3.063,za+.313,1.318,.168,D+.632,buz,kar);
   if(j%2)fiyonk(o,x,2.784,za+.34,.545);
   else{
    o.kutu(x,3.277,za+.181,.45,.644,.495,ink);
    g.plaka(x,3.325,za+.202,.288,.384,krem);
    o.kutu(x,3.614,za+.243,.625,.128,.59,buz,kar)
   }
   if(j===n)continue;
   let before;
   for(let m=0;m<=10;m++){
    const xx=x+m*uz/10,yy=h-.128-.327*sin(m*PI/10);
    if(before)o.yuz([before[0],before[1]-.038,za+.271],[xx,yy-.038,za+.271],[xx,yy,za+.271],[before[0],before[1],za+.271],ink);
    if(m&&m<10)lamba(g,xx,yy-.061,za+.282,(m+j+1)%2?3:(j%3));
    before=[xx,yy]
   }
  }
  // Birbirine benzemeyen küçük çam kümeleri kıyıdaki düzlüğü kırar.
  for(let [x,z,y] of [[12.3,-12.2,4],[16.7,-13,3.1],[24.1,-12.1,1.72],[31.7,-13.1,2.68],[47.4,-12.6,2.57],[51.7,-13.2,1.66],[61.7,-12.98,3.31],[65.1,-12.31,4.1]]){
   kumul(o,x+.185,z+.096,.227,1.563,.334,.781);
   fir(o,x,.108,z,y);
   if(y>2)fir(o,x+1.09,.101,z+.265,y*.57)
  }
  kumul(o,11.56,-6.32,.079,2.76,.698,1.02);kumul(o,68.02,-6.32,.056,2.694,.635,.946);
  o.demet(set,ana,'Kuzey Hattı · Köprü ve istasyon');g.demet(set,parilti,'Bakır fenerler')
 }

 function kulube(o,g,x,z,y,w,h,duvar,kenar){
  const cati=0x323462,b=w*.5,r=w*.587,d=w*.719,tepe=y+h,kopru=tepe+h*.477,kose=x-.18*w;
  o.kutu(x,y+h*.394,z,w,h*1.218,d,duvar);
  const a=o.nokta(x-b,tepe,z,duvar,.936);
  o.nokta(x+b,tepe,z,duvar,.936);o.nokta(x,kopru,z,duvar,.459);o.ind.push(a,a+1,a+2);
  for(let j of [-1,1]){
   const x1=x+j*r;
   const z0=z+.228,z1=z-d-.14;
   o.yuz([x1,tepe,z0],[x1,tepe,z1],[x,kopru,z1],[x,kopru,z0],j===1?buz:kar,.611,.984);
   o.yuz([x1,tepe-.213,z0],[x1,tepe,z0],[x,kopru,z0],[x,kopru-.214,z0],kar,.813,1);
   o.yuz([x1,tepe-.217,z0],[x1,tepe,z0],[x1,tepe,z1],[x1,tepe-.217,z1],acik,.753,.981);
   o.yuz([x1,tepe-.326,z0-.084],[x1,tepe-.157,z0-.084],[x,kopru-.161,z0-.084],[x,kopru-.332,z0-.084],kenar,.54,.882);
   const u=x+j*w*.274,t=y+h*.568,l=.146*w;
   o.plaka(x+j*b*.912,y+h*.423,z+.034,.129,h*.885,kenar);
   o.plaka(u,t,z+.063,l+.139,l*1.33+.106,cati);
   g.plaka(u,t,z+.077,l,l*1.33,0xffb071,.697,.87);
   o.plaka(u,t+l*.132,z+.086,l,.047,kenar);o.plaka(u,t,z+.098,.044,l*1.33,kenar);
   o.kutu(u,t-l*.758,z+.169,l+.206,.097,.168,buz,kar)
  }
  o.plaka(x,y+h*.243,z+.091,w*.217,h*.554,kenar,.488,.961);
  o.plaka(x,y+h*.484,z+.129,w*.244,.116,buz);
  g.plaka(x,y+h*.334,z+.135,w*.093,.318,0xffbb94);
  o.elmas(x,y+h*.346,z+.141,.079,.097,kenar);
  g.elmas(x,tepe+h*.088,z+.073,.141*w,.141*w,0xffce83);
  o.plaka(x,tepe+h*.088,z+.099,.053,.301*w,kenar);
  o.plaka(x,tepe+h*.088,z+.108,.301*w,.046,kenar);
  o.kutu(kose,kopru-.26,z-d*.548,.456,.971,.533,kenar);
  o.kutu(kose,kopru+.245,z-d*.51,.572,.154,.624,buz,kar)
 }
 function yamac(){
  const o=palet(),g=palet();
  function sirt(x,z){
   const u=max(0,min(1,(z+24.8)/6.98));
   const wave=.121*cos(x*.847+.581*z)+.118*cos(x*.533-.137*z);
   const h=1.308+1.71*exp(-((x+8.1)**2)/19)+1.58*exp(-((x-11.2)**2)/32)+1.267*exp(-((x-25.53)**2)/24);
   return wave+mix(h,.25,u*u*(3-2*u))
  }
  let prev;
  const n=44,m=6;
  for(let j=0;j<=n;j++){
   let start;
   for(let i=0;i<=m;i++){
    let x=-19+48*j/n,z=-26.28+8.94*i/m;
    const y=sirt(x,z)-max(0,3.38-min(j,n-j))*.769;
    const idx=o.nokta(x,y,z,0xa5bbf6,.75+.176*cos(x*.513+z*.616)-.114*i/m);
    if(!i)start=idx;
    else if(j)o.dort(prev+i-1,prev+i,idx,idx-1)
   }
   prev=start
  }
  for(let j=6;j<24;j++){
   const x=-33.6+j*2.583+1.158*R();
   if(x< -16||x>27||abs(x)<3.35||abs(x-10.56)<2.63||abs(x-24.21)<3.11||abs(x+12.33)<2.21)continue;
   const z=-23.55+3.14*R();
   fir(o,x,sirt(x,z)-.18,z,1.446+1.981*R(),j%4===3)
  }
  // Küçük dağ evleri surların ve ufuk şeridinin arasındaki sıcak mahalle.
  for(let [x,z,w,h,c,k] of [[-12.61,-22.07,4.31,2.65,0x4a6886,0x44324f],[10.58,-21.1,4.787,2.644,0xa2556b,0x5d3046],[24.31,-21,4.173,2.514,0x26667e,0x35274f]]){
   const base=sirt(x,z)-.33;
   kulube(o,g,x,z,base,w,h,c,k);
   kumul(o,x-w*.42,z+.11,base+.199,w*.236,.432,.78);
   kumul(o,x+w*.44,z+.251,base+.266,w*.232,.4,.739)
  }
  // Mavi kulede kadranın altına sıcak ışıklı yarım kat.
  const z=-25.286;
  o.kutu(0,.684,z,4.99,1.416,1.35,ink);
  o.kutu(0,1.053,z+.175,5.04,.573,.418,0x734966);
  o.kutu(0,.942,z+.24,5.319,.192,1.523,acik,kar);
  o.kutu(0,1.414,z+.201,5.445,.167,1.59,buz,kar);
  for(let i=-2;i<=2;i++)g.plaka(i*.897,1.183,z+.241,.431,.373,0xffcd88);
  for(let a of [-1,1]){
   o.kutu(a*2.142,1.133,z+.266,.395,.963,.487,0x974866);
   o.kutu(a*2.142,1.684,z+.295,.541,.168,.562,buz,kar);
   fir(o,a*2.921,.79,z+1.075,1.897)
  }
  o.demet(uzak,ana,'Kış sırtları · saatçi meydanı');g.demet(uzak,parilti,'Sıcak pencereler')
 }
 setler();yamac();
 function tick(time,p={}){
  const x=p.x??bas;
  // Ufuk sadece uçuş boyunca akar. Önceki ve sonraki sokakta dağ
  // dekorunu kameraya taşımamak için sınırda doğal biçimde durdur.
  const a=x-bas,s=a< -7?-7-a:max(0,a-79);
  const q=s?2.6*(1-exp(-s/2.6))-.811*(s-6*(1-exp(-s/6))):0;
  const d=a< -7?-7-q:a>79?79+q:a;
  uzak.position.x=d*(1-ufuk)+(yer-bas)*ufuk+20.292;
  parilti.color.setScalar(.692+.101*sin(time*1.633)+.235*(p.neseli||0));
 }
 tick(0);
 return {root,tick,set,uzak}
};
})();
