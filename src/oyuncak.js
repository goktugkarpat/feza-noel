/* Noel atölyesi • kutuların içinden çıkan hareketli oyuncaklar.
   Her ayrı hareket bir menteşedir. Aynı oyuncaktan iki tane yapılırsa
   kalıbı paylaşır ama hareket saatleri ve konumları birbirinden bağımsızdır. */
(function(K){
'use strict';
const {T,V,TU:TAU,PI,group:G,box:B,ball:E,cylinder:C,stick:L,mesh:M,star:Y,bake,clamp,mix,s}=K;
const {cos,sin,abs,min,max,sqrt,pow}=Math;
const beyaz=0xfff6de,kar=0xffffff,inci=0xeceff9,sari=0xffc42e,bal=0xe98527,kirmizi=0xe02b38,
 lacivert=0x253050,murekkep=0x21152b,deniz=0x168cb6,su=0x64e1ec,yesil=0x0cb397,cam=0x186e62,
 kiraz=0xf9416c,pembe=0xff9895,mor=0x975ac8,lila=0xc88bfa,kahve=0x994624,ahsap=0xca7c39;
const boyalar=[kirmizi,sari,yesil,deniz,mor,kiraz];
const adlar=['Tarçın Ayıcık','Kırmızı Şimşek','Yıldızlı Top','Masal Şatosu','Pırpır','Üç Boynuz','Çuf Çuf','Minik Piyano','Uzay Kâşifi','Balerin Tavşan','Sallanan At','Düğme','Rüzgâr Yelkenlisi','Patenci Penguen','Gökyüzü Helikopteri','Mor Ejder','Yel Değirmeni','Atlıkarınca','Baloncu Kedi','Anı Makinesi','Fıskiye Balina','Davulcu Maymun','İtfaiye','Tavus Kuşu','Altın Kızak'];
const modeller=[],kalip=new Map();
// Dalga, süzülme ve alkış hareketinin en alçak anında bile oyuncak kaideye değsin.
const yukselti={2:.054,3:.031,4:.027,8:.031,14:.106,15:.06,18:.029,19:.041,20:.025,23:.005,24:.027};
const olcek={2:.883,4:.946,20:.992,24:.947};
const kucuk=(g,c,x,y,z,a,b=a,d=a)=>E(g,c,x,y,z,a,b,d,'',K.gNub);
const yumurta=(g,c,x,y,z,a,b=a,d=a)=>E(g,c,x,y,z,a,b,d,'',K.gEgg);
const yildiz=(g,c,x,y,z,r)=>Y(g,c,x,y,z,r,'');
const egri=(g,c,p,r=.01,n=10)=>K.ribbon(g,c,p,r,'',n,6);
function halka(g,c,x,y,z,r,p=.009,yon='z',n=22){
 const t=K.cached('Noel.Halka.'+r+'.'+p+'.'+n,()=>new T.TorusGeometry(r,p,6,n));
 let o=M(g,t,c,x,y,z);
 if(yon==='y')o.rotation.x=PI/2;else if(yon==='x')o.rotation.y=PI/2;return o
}
function disk(g,c,x,y,z,r,d=.014,yon='z',n=20){
 // Silindirin yüzeyini farklı eksenlere çevir.
 let t=K.cached('Noel.Disk.'+n,()=>new T.CylinderGeometry(1,1,1,n));
 let o=M(g,t,c,x,y,z,r,d,r);
 if(yon==='z')o.rotation.x=PI/2;else if(yon==='x')o.rotation.z=PI/2;return o
}
function goz(g,x,y,z,r){
 E(g,murekkep,x,y,z,r,r*1.17,r*.54);
 kucuk(g,kar,x-r*.22,y+r*.34,z+r*.484,r*.34,r*.346,r*.12);
 kucuk(g,0xffdfad,x+r*.28,y-r*.31,z+r*.51,r*.14,r*.12,r*.09)
}
function kalp(g,c,x,y,z,r){
 let t=K.cached('Noel.Kalp',()=>{
  const sh=new T.Shape();sh.moveTo(0,-.954);sh.bezierCurveTo(-.49,-.58,-1.05,-.257,-1,.31);
  sh.bezierCurveTo(-.945,.905,-.346,.953,0,.56);sh.bezierCurveTo(.346,.953,.945,.905,1,.31);
  sh.bezierCurveTo(1.05,-.257,.49,-.58,0,-.954);
  return new T.ExtrudeGeometry(sh,{depth:.109,bevelThickness:.058,bevelSize:.049,bevelEnabled:true,bevelSegments:1,curveSegments:6})
 });return M(g,t,c,x,y,z,r,r,r)
}
function kurdele(g,c,x,y,z,r){
 for(let d of [-1,1]){
  E(g,c,x+d*r*.65,y,z,r*.70,r*.66,r*.36).rotation.z=.24*d;
  kucuk(g,beyaz,x+d*r*.85,y+.21*r,z+.328*r,r*.105);
  kucuk(g,beyaz,x+d*r*.52,y-.24*r,z+.308*r,r*.081)
 }
 E(g,sari,x,y,z+r*.15,.43*r,.47*r,.34*r)
}
function yanak(g,x,y,z,r=.024){
 kucuk(g,pembe,x,y,z,r,r*.54,r*.3)
}
function gul(g,x,y,z,r){
 egri(g,murekkep,[[x-r,y,z],[x-r*.52,y-r*.41,z+.004],[x+r*.18,y-r*.49,z+.004],[x+r*.94,y+r*.08,z]],.1*r,9)
}
const isaret=(g,x,y,z,w,h,d,col=kirmizi)=>{
 B(g,col,x,y,z,w,h,d,.019);
 B(g,col,x,y+h*.42,z,w*1.058,h*.25,d*1.06,.011);
 B(g,sari,x,y,z,w*.157,h*1.086,d*1.09,.006);
 B(g,sari,x,y+h*.529,z,w*1.09,.011,d*.132,.004);
 for(let d of [-1,1])halka(g,sari,x+.092*d*w,y+h*.63,z,w*.114,w*.023,'z',12)
};
// Yuvarlak yüz ve ana gövdenin çözünürlüğü korunur. Santimlik parlak
// noktalar için aynı eksenlerde, daha az kutup halkalı bir kalıp yeter.
function ayarla(g,oran){
 const pul=K.cached('Noel.Pul',()=>new T.SphereGeometry(1,8,4));
 const dugme=K.cached('Noel.Dugme',()=>new T.SphereGeometry(1,12,6));
 g.traverse(o=>{
  if(o.isMesh&&(o.geometry===K.gBall||o.geometry===K.gNub)){
    const r=oran*max(o.scale.x,o.scale.y,o.scale.z);
    if(r<=.0195)o.geometry=pul;
    else if(r<=.037)o.geometry=K.gNub;
    else if(r<=.073&&o.geometry===K.gBall)o.geometry=dugme
  }
 });
 bake(g);
 // Renk ve normal verisi GPU'ya normalize 16 bit olarak gider. Konumlar
 // ile klonların hareket merkezleri tam hassasiyetlerini korur.
 for(const o of g.children){
  const geo=o.geometry;
  for(const n of ['color','normal']){
    const a=geo.attributes[n],signed=n==='normal',d=signed?new Int16Array(a.array.length):new Uint16Array(a.array.length),k=signed?32767:65535;
    for(let j=0;j<a.array.length;j++)d[j]=Math.round(clamp(a.array[j],signed?-1:0,1)*k);
    geo.setAttribute(n,new T.BufferAttribute(d,3,true))
  }
 }
}
function olustur(i){
 const hareket=[],ana=G(),alt=G(ana);
 function par(kok,x,y,z,ciz,adim){
  const eksen=G(kok,x,y,z);
  if(ciz){const ham=G(eksen);ciz(ham);ayarla(ham,i===17&&kok!==alt?.439:1)}
  if(adim){
    eksen.userData.sira=hareket.length;
    hareket.push(adim)
  }
  return eksen
 }
 const temel=modeller[i];
 temel(alt,par);
 // Modellerin farklı boyutları açılışta aynı ekran alanına oturur.
 let dis=new T.Box3().setFromObject(alt,true),en=dis.getSize(new T.Vector3()),mer=dis.getCenter(new T.Vector3()),k=(olcek[i]||.961)/max(en.x,en.y,en.z,.001);
 alt.position.set(-mer.x*k,-dis.min.y*k+(yukselti[i]||0),-mer.z*k);alt.scale.setScalar(k);
 return {ana,hareket}
}

// Üstteki hediye saatine dokunmadan oynayan ikinci katman. Her hareket
// 830 ms'de kendi doğal pozuna döner. Bir sonraki basış 864 ms sonra gelebilir.
const dokunus=.83;
function sasirt(i,l,u){
 const a=l[0],b=l[1],c=l[2],d=l[3],z=sin(PI*u),v=z*z,
  tam=s(0,.23,u)*(1-s(.636,1,u)),tur=s(.023,.932,u),basla=s(0,.12,u)*(1-s(.798,1,u)),
  dalga=sin(TAU*u),zip=s(0,.158,u)*(1-s(.158,.34,u));
 switch(i){
  case 0:{ // Ayıcık iki patisiyle selamlar, başını yana yatırır.
   const selam=2.205+.462*sin(5*PI*u);
   b.rotation.z=mix(b.rotation.z,-selam,tam);
   c.rotation.z=mix(c.rotation.z,selam,tam);
   d.rotation.z=mix(d.rotation.z,.291*dalga-.105,basla);
   d.rotation.x+=.224*zip-.11*tam;
   a.position.y+=.103*z*z*(.21+.79*sin(PI*2*u)**2);
   break
  }
  case 1:{ // Gazı ver, küçük ön kaldırma, amortisörlerin geri salınışı.
   a.position.x+=.135*dalga*v;
   a.rotation.y+=.377*v;
   a.rotation.z+=.222*v;
   a.position.y+=.073*v;
   b.rotation.z+=.036*sin(PI*6*u)*z;
   for(let j=2;j<=5;j++)l[j].rotation.z-=TAU*2*tur;
   break
  }
  case 2:{ // Önce yaylanır, ikinci kez daha alçaktan seker.
   const seke=sin(PI*s(.028,.58,u))**2+.58*sin(PI*s(.58,.998,u))**2;
   a.position.y+=.209*seke+.028*basla;
   a.rotation.z-=TAU*tur;
   a.scale.x*=1-.115*seke;a.scale.y*=1+.107*seke;
   b.position.x-=.078*seke;c.position.x+=.078*seke;
   b.rotation.z-=TAU*tur;c.rotation.z+=TAU*tur;
   b.scale.addScalar(.31*seke);c.scale.addScalar(.31*seke);
   break
  }
  case 3:{ // Kitabın kapaklarından açılan masal şatosu
   let kapat=s(0,.158,u)*(1-s(.158,.345,u)),kule=s(.104,.42,u)*(1-s(.54,1,u));
   for(let j=0;j<2;j++)l[j].rotation.z=mix(l[j].rotation.z,(j?1:-1)*(.129+.597*kapat+.076*sin(PI*6*u)),basla);
   c.scale.y=mix(c.scale.y,.813-.253*kapat+.412*kule,tam);
   c.rotation.y+=.56*dalga*z;
   break
  }
  case 4:{ // Küçük uçağın gövdesi kanadıyla birlikte tam tono yapar.
   a.position.y+=.247*basla;
   a.rotation.z+=.186*dalga*z;
   a.rotation.x+=TAU*s(.132,.752,u);
   a.position.y+=.126*sin(a.rotation.x)**2*basla;
   d.rotation.x+=TAU*2*tur;
   break
  }
  case 5:{ // Üç boynuzlu merakla yaklaşır, kuyruk ters yöne savrulur.
   a.position.y+=.074*v;
   a.position.z+=.105*v;
   a.rotation.y-=.629*dalga*z;
   c.rotation.x+=.347*sin(4*PI*u)*z;
   c.rotation.z-=.126*v;
   b.rotation.y=mix(b.rotation.y,.78*sin(6*PI*u),tam);
   break
  }
  case 6:{ // Çarklarla pistonlar birbirine bağlı, art arda üç buhar bulutu.
   a.rotation.y+=.283*v;
   a.position.x+=.095*dalga*z;
   const ivme=TAU*tur;
   for(let j=1;j<9;j++){
    if(j===4||j===8){
      const devir=l[j-1].rotation.z;
      l[j].position.x=.047*cos(devir);l[j].position.y=.131+.047*sin(devir)
    }else l[j].rotation.z-=ivme
   }
   for(let j=0;j<3;j++){
    let h=sin(PI*s(.129*j,.551+.129*j,u))**2;
    l[j+9].scale.addScalar(.615*h);
    l[j+9].position.y+=.097*h;
    l[j+9].position.x-=.075*h
   }
   break
  }
  case 7:{ // Soldan sağa yedi tuş boyunca renk dalgası, notalar yıldız gibi yükselir.
   a.rotation.y*=1-tam;
   for(let j=0;j<7;j++){
     const du=sin(PI*s(.106*j,.106*j+.245,u))**2;
     l[j+1].rotation.x=mix(l[j+1].rotation.x,-.046+.238*du,basla);
     l[j+1].position.y+=.016*(1-du)*basla
   }
   for(let j=0;j<3;j++){
     const not=sin(PI*s(.2*j,.2*j+.577,u))**2;
     l[j+8].position.y+=.124*not;l[j+8].rotation.z+=.67*dalga*not;
     l[j+8].scale.addScalar(.293*not)
   }
   const yol=min(6,max(0,(u-.1225)/.106)),isaret=l[11];
   isaret.position.set((yol-3)*.109,.395+.059*abs(sin(PI*yol)),.275);
   isaret.rotation.z=-.19*basla+dalga*.602;isaret.scale.setScalar(.001+basla*(.921+.144*cos(PI*yol*2)));
   break
  }
  case 8:{ // İtiş, motor alevi ve gezegenin geride kalışı.
   let itki=s(.116,.43,u)*(1-s(.628,1,u));
   a.position.y+=.197*itki;
   a.rotation.z=mix(a.rotation.z,.139*dalga,tam);
   b.scale.y=mix(b.scale.y,1.258+.14*sin(PI*u*13),itki);
   c.position.y-=.13*itki;c.rotation.z-=.699*itki;
   d.rotation.z-=TAU*tur;l[4].rotation.z+=TAU*tur;
   break
  }
  case 9:{ // Pabuç dönme tablasında sabit, kollar piruet öncesi açık.
   a.rotation.y+=TAU*tur;
   a.rotation.z*=1-tam;
   b.rotation.z=mix(b.rotation.z,-.648+.22*dalga,tam);
   c.rotation.z=mix(c.rotation.z,.789+.22*dalga,tam);
   break
  }
  case 10:{ // Ahşap atın kızakları aynı yayın üzerinde kalır.
   a.rotation.z=mix(a.rotation.z,-.337*sin(PI*3.25*u),tam);a.position.y+=.004*tam;
   a.rotation.y+=.378*v;
   break
  }
  case 11:{ // Robot iki elini sırayla havaya kaldırıp antenini sektirir.
   const yan=sin(PI*4*u);
   a.rotation.y+=.34*yan*z;
   b.rotation.z-=.244*yan*z;
   c.rotation.z=mix(c.rotation.z,.796*sin(9*PI*u),basla);
   d.rotation.z=mix(d.rotation.z,-.745+.519*yan,tam);
   l[4].rotation.z=mix(l[4].rotation.z,.745+.519*yan,tam);
   a.position.y+=.03*(1-cos(8*PI*u))*v;
   break
  }
  case 12:{ // İskele ve sancak. İki su damlası teknenin hareketini izler.
   a.rotation.z=mix(a.rotation.z,.291*dalga,tam);a.rotation.y+=.412*v;
   a.position.y+=.085*z;a.position.x-=.069*dalga*z;
   b.position.y+=.119*v*(1-dalga);c.position.y+=.119*v*(1+dalga);
   b.scale.addScalar(.346*v);c.scale.addScalar(.346*v);
   break
  }
  case 13:{ // Penguen patenine yüklenip döner, atkı arkadan savrulur.
   a.rotation.y+=TAU*tur;
   a.position.y+=.082*v;
   a.rotation.z+=.126*dalga*v;
   b.rotation.z=mix(b.rotation.z,-.217,tam);
   d.rotation.z=mix(d.rotation.z,.217,tam);
   c.rotation.x+=.5*v;l[4].rotation.x-=.33*v;
   l[5].rotation.z+=.531*dalga*basla;
   break
  }
  case 14:{ // Önce pal ve kuyruk rotoru hızlanır, sonra yükselip yana yatar.
   const sol=s(.084,.388,u)*(1-s(.653,.986,u));
   b.rotation.y+=TAU*2*tur;
   c.rotation.y+=TAU*2*tur;
   a.rotation.y-=.404*sol;
   a.rotation.z+=.267*sol*dalga;
   a.position.x+=.145*dalga*v;a.position.y+=.206*sol;
   break
  }
  case 15:{ // Mor ejder peş peşe üç kanat vuruşuyla havalanır.
   const vur=sin(6*PI*u),kanat=.175+.61*vur;
   a.position.y+=.187*basla+.036*vur*v;
   a.rotation.y+=.45*dalga*basla;
   b.rotation.z=mix(b.rotation.z,-kanat,tam);c.rotation.z=mix(c.rotation.z,kanat,tam);
   d.rotation.z+=.235*dalga*basla;d.rotation.x-=.264*v;
   break
  }
  case 16:{ // Yel değirmeninin kanadı gerginleşir, rüzgârla hızlanıp yavaşlar.
   a.rotation.z+=.163*zip-TAU*s(.068,.958,u);
   a.scale.setScalar(1+.059*v);
   break
  }
  case 17:{ // Atlıkarınca hızlanır, üç midilli sırayla şahlanır.
   a.rotation.y+=TAU*tur;
   for(let j=0;j<3;j++){
    let hop=sin(PI*s(.172*j,.172*j+.529,u))**2;
    l[j+1].position.y+=.063*hop;l[j+1].rotation.z+=.196*hop
   }
   break
  }
  case 18:{ // Kedinin sepeti sıcak hava balonunun peşinden biraz gecikerek uçar.
   const it=s(.055,.425,u)*(1-s(.633,1,u));
   a.position.y+=.171*it;a.position.x+=.123*dalga*v;
   a.rotation.z+=.256*dalga*z;a.rotation.y*=1-tam;
   b.rotation.z+=.315*sin(PI*3*u-.71)*z;
   b.position.y+=.026*sin(4*PI*u)*z;
     c.rotation.z+=1.663*tam+.471*basla*sin(6*PI*u);
   break
  }
  case 19:{ // Flaş, ardından makinenin içinden yaylanarak çıkan kart.
   const cek=s(0,.147,u)*(1-s(.367,.84,u)),kart=s(.167,.569,u)*(1-s(.827,1,u));
   a.rotation.y*=1-cek;a.rotation.z+=.123*zip;a.position.y+=.046*zip;
   b.position.y=mix(b.position.y,-.056+.378*kart+.045*sin(4*PI*u)*kart,basla);
   c.scale.setScalar(mix(c.scale.x,.004+1.606*zip,basla));
   c.rotation.z+=.994*zip;
   break
  }
  case 20:{ // Önce nefes alır, sonra su fıskiyesi iki kez yükselir.
   const fis=sin(PI*s(.062,.618,u))**2+.634*sin(PI*s(.528,.998,u))**2;
   a.position.y+=.08*fis;a.rotation.z*=1-basla;
   b.rotation.z=mix(b.rotation.z,-.906+1.47*fis,tam);
   c.rotation.z=mix(c.rotation.z,.906-1.47*fis,tam);
   d.rotation.z+=.591*sin(4*PI*u)*z;
   l[4].scale.y=mix(l[4].scale.y,.405+1.152*fis,basla);l[4].scale.x+=.191*fis;
   break
  }
  case 21:{ // İki baget sırayla iner. Son vuruşu başıyla işaretler.
   const rulo=sin(TAU*(3.6*u-.492*u*u));
   b.rotation.x+=.221*z*cos(PI*6*u);
   a.rotation.y+=.168*v*rulo;
   c.rotation.x=mix(c.rotation.x,-.468+.39*rulo,basla);
   d.rotation.x=mix(d.rotation.x,-.468-.39*rulo,basla);
   break
  }
  case 22:{ // İtfaiye merdiveni kalkar, çakar iki kısa ışık verir.
   a.rotation.y+=.216*v;a.position.x+=.075*z*dalga;
   for(let j=1;j<5;j++)l[j].rotation.z-=TAU*tur;
   l[5].rotation.z=mix(l[5].rotation.z,-1.076+.047*sin(TAU*3*u),tam);
   l[6].scale.setScalar(mix(l[6].scale.x,.137+1.053*sin(TAU*u)**2,basla));
   l[6].rotation.z+=TAU*tur;
   break
  }
  case 23:{ // Tavus kuşu tüylerini toplar, ortadan kenarlara doğru açar.
   const toplu=s(0,.169,u),son=s(.682,1,u);
   for(let j=-4;j<=4;j++){
    const faz=.27+.059*abs(j);
    const fan=toplu*(1-son),ac=s(faz-.06,faz+.161,u);
    const dal=.164+.243*ac+.026*sin(TAU*2*u-.536*j);
    l[j+6].rotation.z=mix(l[j+6].rotation.z,-j*dal,fan)
   }
   a.rotation.z+=.13*dalga*v;b.rotation.x+=.34*zip;a.position.y+=.009*basla;
   break
  }
  case 24:{ // Minik kızak havalanır. Çanlar sallanır, yıldızlar iz bırakır.
   a.position.y+=.204*tam;
   a.rotation.z+=.379*dalga*z;
   a.position.x+=.105*dalga*v;
   b.rotation.z+=.391*sin(8*PI*u)*z;c.rotation.z+=.391*sin(8*PI*u+.42)*z;
   for(let j=0;j<3;j++){
    let y=l[j+3],iz=sin(PI*s(.093*j,.69+.093*j,u))**2;
    y.scale.addScalar(.678*iz);y.position.x-=.133*iz;
    y.position.y+=.064*sin(.31+3*j)*iz
   }
   break
  }
 }
}
window.NoelOyuncak=function(no){
 const i=Number.isFinite(+no)?(Math.floor(+no)%25+25)%25:0;
 if(!kalip.has(i))kalip.set(i,olustur(i));
 const {ana,hareket}=kalip.get(i),root=ana.clone(),liste=[];
 root.name=adlar[i];root.traverse(o=>{if(o.userData.sira!==undefined)liste[o.userData.sira]=o});
 // Duruşu kalıbın üzerinde biriktirme. Her oyuncak kendi küçük hareket
 // katmanını tek defa ayırır, önceki ek hareketi ana animasyondan önce alır.
 let ilk=null,duzelt=false;
 function tick(t=0,p={}){
  const a=p.sevinc==null?1:clamp(p.sevinc);
  if(duzelt){
    for(let j=0;j<liste.length;j++){
      const o=liste[j],k=9*j;
      o.position.fromArray(ilk,k);o.rotation.set(ilk[k+3],ilk[k+4],ilk[k+5]);o.scale.fromArray(ilk,k+6)
    }
    duzelt=false
  }
  for(let j=0;j<hareket.length;j++)hareket[j](liste[j],t,a);
  if(p.oyna!=null&&p.oyna>=0&&p.oyna<dokunus){
    if(!ilk)ilk=new Float64Array(liste.length*9);
    for(let j=0;j<liste.length;j++){
      const o=liste[j],k=9*j;
      o.position.toArray(ilk,k);ilk[k+3]=o.rotation.x;ilk[k+4]=o.rotation.y;ilk[k+5]=o.rotation.z;o.scale.toArray(ilk,k+6)
    }
    duzelt=true;sasirt(i,liste,p.oyna/dokunus)
  }
 }
 // Sergi, teslimat anındaki dokunma eğrisinin tamamlanmayan bölümünü de saklar.
 function yerImi(){
   const once=ilk?.slice()??null,etkin=duzelt;
   return ()=>{ilk=once;duzelt=etkin}
 }
 tick(0);return {root,tick,ad:adlar[i],yerImi}
};
window.NoelOyuncak.adlar=adlar.slice();
// 0. Tarçın'ın kadife pati izleri, dikişli burnu ve puantiyeli papyonu.
modeller[0]=(r,par)=>{
 const c=0xcb7138,u=0xf2a356,w=0xffd89d;
 const bel=par(r,0,0,0,g=>{
  E(g,c,0,.293,0,.222,.247,.173);
  E(g,w,0,.273,.105,.163,.18,.089);
  kalp(g,kirmizi,.005,.298,.199,.048);
  for(let d of [-1,1]){
    const a=G(g,d*.167,.122,.111);a.rotation.z=.25*d;a.rotation.y=.22*d;
    E(a,c,0,.006,0,.129,.124,.154);
    E(a,w,0,.009,.115,.102,.108,.053);
    E(a,0xae542d,0,-.017,.16,.057,.045,.012);
    for(let j=-1;j<2;j++)kucuk(a,0xbe6137,j*.045,.065-.018*abs(j),.16-.009*abs(j),.019,.022,.009)
  }
  kurdele(g,0xc81e3d,0,.483,.202,.075)
 },(o,t,a)=>{o.rotation.y=.157*sin(3.61*t)*a});
 for(let d of [-1,1]){
  par(bel,d*.179,.403,0,g=>{
   E(g,c,0,-.093,.032,.079,.145,.086);
   E(g,u,0,-.197,.049,.091,.108,.094);
   E(g,w,0,-.212,.124,.057,.063,.025)
  },(o,t,a)=>{o.rotation.z=d*(d===-1?.45+a*(1.58+.366*sin(12*t)):.4+.21*a*sin(8*t));o.rotation.x=-.21})
 }
 par(bel,0,.68,.017,g=>{
  for(let d of [-1,1]){
    E(g,c,d*.205,.155,-.01,.118,.121,.072);
    E(g,0xa8502d,d*.21,.157,.041,.082,.091,.037);
    E(g,0xf49a76,d*.22,.163,.067,.055,.061,.021)
  }
  yumurta(g,u,0,0,.024,.279,.238,.211);
  for(let d of [-1,1]){
   goz(g,d*.115,.033,.218,.032);
   yanak(g,d*.156,-.031,.202,.047)
  }
  E(g,w,0,-.068,.209,.128,.095,.062);
  E(g,0x411e25,0,-.027,.268,.052,.036,.026);
  kucuk(g,0xffd694,-.016,-.016,.291,.013,.006,.003);
  L(g,kahve,0,-.057,.272,0,-.095,.272,.006);
  for(let d of [-1,1])egri(g,0x763021,[[0,-.093,.271],[d*.025,-.108,.267],[d*.061,-.083,.264]],.006,7);
  for(let j=0;j<4;j++){
    let u=(j-1.5)*.018;
    kucuk(g,c,u,.22,.047,.022,.039,.035).rotation.z=.34+j*.08
  }
 },(o,t,a)=>{o.rotation.z=-.13+.12*a*sin(t*4);o.rotation.x=.06*a*sin(t*6)})
};
// 1. Krem yarış şeritleri ve dönen krom jantlar.
function teker(par,ana,x,y,z,r,tip=0){
 const u=z<0?-1:1;
 par(ana,x,y,z,g=>{
   disk(g,0x262037,0,0,0,r,r*.675,'z',20);
   halka(g,0x332d43,0,0,r*u*.24,r*.82,r*.18);
   disk(g,beyaz,0,0,r*u*.355,r*.718,r*.09);
   disk(g,tip?sari:0x395374,0,0,r*u*.419,r*.565,r*.074);
   for(let j=0;j<5;j++){
    let a=TAU*j/5;
    L(g,tip?0xa34c1e:0xe3f1f6,0,0,r*u*.47,.491*r*sin(a),.491*r*cos(a),r*u*.47,.062*r)
   }
   disk(g,tip?lacivert:sari,0,0,r*u*.506,r*.246,r*.12)
 },(o,t,a)=>{o.rotation.z=-t*(2.78+a*6.7)})
}
modeller[1]=(r,par)=>{
 const c=0xe7232d;
 let ana=par(r,0,0,0,null,(o,t,a)=>{o.rotation.y=-.31+.21*sin(4.8*t)*a});
 par(ana,0,.138,0,g=>{
  B(g,0x880d32,0,.022,0,.89,.105,.395,.047);
  B(g,c,-.002,.105,0,.916,.216,.423,.103);
  E(g,c,-.062,.212,0,.293,.203,.204);
  E(g,0x273e68,-.049,.22,0,.277,.183,.218);
  B(g,c,-.071,.384,0,.336,.045,.263,.02);
  for(let d of [-1,1]){
   let u=d*.213;
   egri(g,c,[[-.07,.173,.218*d],[-.07,.229,.217*d],[-.07,.319,.19*d],[-.07,.382,.104*d]],.014,8);
   L(g,c,-.337,.17,u*.78,-.215,.378,.121*d,.023);
   egri(g,c,[[.207,.192,.141*d],[.174,.264,.147*d],[.129,.333,.121*d],[.046,.383,.114*d]],.017,9);
   egri(g,0x7fddfe,[[.025,.337,.162*d],[.069,.324,.16*d],[.118,.275,.156*d]],.009,6);
   egri(g,beyaz,[[.173,.232,d*.053],[.233,.216,d*.053],[.345,.212,d*.053],[.4,.203,d*.053],[.436,.174,d*.053]],.018,10);
   B(g,beyaz,-.066,.408,d*.057,.324,.009,.053,.004);
   disk(g,beyaz,-.012,.104,u,.077,.022);
   yildiz(g,c,-.012,.104,u+.018*d,.057).rotation.y=d<0?PI:0;
   B(g,beyaz,-.355,.09,u,.17,.026,.015,.005);
   disk(g,0xffea78,.444,.111,.134*d,.048,.031,'x');
   disk(g,kirmizi,-.449,.118,.137*d,.04,.035,'x');
   B(g,c,.143,.226,.23*d,.08,.04,.053,.018)
  }
  B(g,0x37263c,.463,.052,0,.018,.061,.18,.008);
  for(let j=-2;j<=2;j++)B(g,inci,.473,.049,j*.03,.008,.044,.008);
  B(g,0xd0dee7,.454,.005,0,.05,.045,.338,.018);
  for(let j of [-1,1])L(g,c,-.369,.148,.117*j,-.436,.265,.117*j,.023);
  B(g,c,-.425,.271,0,.092,.052,.444,.024)
 },(o,t,a)=>{o.position.y=.14+.006*a*sin(18*t);o.rotation.z=.05*a*sin(t*7.4)});
 for(let x of [-.29,.29])for(let z of [-.189,.189])teker(par,ana,x,.138,z,.138)
};


// 2. Futbol topunda on iki beşgen, yirmi altıgen ve yumuşak dönüşlü dikiş kanalları.
function futbol(g){
 const geo=new T.IcosahedronGeometry(1,0),p=geo.attributes.position;
 const vertices=[],faces=[],edges=[];
 for(let i=0;i<p.count;i++){
  let v=V().fromBufferAttribute(p,i),idx=vertices.findIndex(u=>u.distanceToSquared(v)<1e-6);
  if(idx<0){idx=vertices.length;vertices.push(v);edges.push(new Set())}
  if(i%3===0)faces.push([]);faces.at(-1).push(idx)
 }
 geo.dispose();
 let pos=[],nor=[],col=[],ind=[];
 function yuvarla(v,k,c){
  let a=v.clone().normalize();
  pos.push(a.x*k,a.y*k,a.z*k);nor.push(a.x,a.y,a.z);
  col.push(c.r,k*1.98*c.g,c.b);
  return pos.length/3-1
 }
 function panel(ps,boya){
   const c=new T.Color(boya),n=ps.length,orta=V();for(let x of ps)orta.add(x);orta.divideScalar(n);
   if(ps[0].clone().cross(ps[1]).dot(orta)<0)ps.reverse();
   let bas=yuvarla(orta,.506,c),son=[];
   for(let h=1;h<=3;h++){
    const aa=[];
    for(let j=0;j<n;j++){
     let e=ps[j],k=ps[(j+1)%n];
     for(let m=0;m<3;m++){
      let t=e.clone().lerp(k,m/3).lerp(orta,[0,.51,.103,.039][h]);
      aa.push(yuvarla(t,[0,.505,.503,.498][h],h===3?c.clone().multiplyScalar(.84):c))
     }
    }
    for(let j=0;j<aa.length;j++){
     let k=(j+1)%aa.length;
     if(h===1)ind.push(bas,aa[j],aa[k]);
     else ind.push(son[j],aa[j],aa[k],son[j],aa[k],son[k])
    }
    son=aa
   }
 }
 for(let f of faces){
  let q=[];
  for(let j=0;j<3;j++){
   let a=f[j],b=f[(j+1)%3];
   edges[a].add(b);edges[b].add(a);
   q.push(vertices[a].clone().lerp(vertices[b],1/3),vertices[b].clone().lerp(vertices[a],1/3))
  }
  panel(q,0xfffbeb)
 }
 for(let j=0;j<vertices.length;j++){
   let a=vertices[j],first=vertices[[...edges[j]][0]].clone().sub(a).normalize();
   let xx=a.clone().cross(first).normalize(),yy=a.clone().cross(xx).normalize();
   let ps=[...edges[j]].map(id=>vertices[id]);
   const phi=e=>Math.atan2(yy.dot(e),xx.dot(e));
   ps.sort((u,v)=>phi(u)-phi(v));panel(ps.map(e=>a.clone().lerp(e,1/3)),j===3||j===9?deniz:0x253058)
 }
 const m=new T.BufferGeometry();
 m.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 m.setAttribute('normal',new T.Float32BufferAttribute(nor,3));
 m.setAttribute('color',new T.Float32BufferAttribute(col,3));m.setIndex(ind);m.userData.temp=true;
 M(g,m,kar,0,0,0);
 M(g,new T.SphereGeometry(.496,40,24),0x526685,0,0,0).geometry.userData.temp=true
}
modeller[2]=(r,par)=>{
 let kok=par(r,0,.39,0,g=>{futbol(g)},(o,t,a)=>{
   const hop=abs(sin(5.89*t)),sık=pow(1-hop,2)*a;
   o.position.y=.389+.176*hop*a-.05*sık;
   o.scale.set(.77+.055*sık,.77-.104*sık,.77+.055*sık);
   o.rotation.set(-.4,t*3,-t*4.7)
 });kok.scale.setScalar(.77);
 for(let d of [-1,1])par(r,d*.432,.316,0,g=>{
   yildiz(g,sari,0,0,0,.056);yildiz(g,beyaz,-.066*d,-.096,.033,.029)
 },(o,t,a)=>{o.position.y=.33+.137*sin(t*5.89+d);o.rotation.z=t*d*2.48;o.scale.setScalar(.28+.72*abs(cos(5.89*t))*a)})
};
// 3. Sayfaları açıldığında şatoya dönüşen küçük masal kitabı.
function kule(g,x,h,z,r,c,camli=true){
 C(g,beyaz,x,h/2,z,r,r*1.06,h,14);
 C(g,0xffbb46,x,h-.023,z,r*1.16,r,.051,15);
 C(g,c,x,h+r*.99,z,.002,r*1.29,r*2.19,16);
 E(g,sari,x,h+r*2.07,z,r*.16);
 if(camli){
  B(g,lacivert,x,h*.65,z+r*.99,r*.59,h*.263,.023,.011);
  kucuk(g,lacivert,x,h*.776,z+r*.99,r*.296,r*.27,.011);
  B(g,sari,x,h*.69,z+r*1.176,.008,h*.214,.009)
 }
}
modeller[3]=(r,par)=>{
 for(let d of [-1,1]){
  par(r,0,.077,0,g=>{
   B(g,0x5f33a2,d*.238,0,0,.48,.068,.538,.023);
   B(g,sari,d*.234,.029,0,.466,.022,.495,.008);
   for(let j=0;j<4;j++)B(g,j%2?0xffefd1:0xd59148,d*(.23-.004*j),.043+.012*j,0,.457-.008*j,.013,.478,.006);
   for(let j=0;j<5;j++)B(g,0xcea650,d*.267,.089,.049+j*.03,.244-.017*j,.005,.006);
   for(let j of [-1,1])B(g,sari,d*.442,0,j*.249,.068,.077,.044,.013)
  },(o,t,a)=>{o.rotation.z=d*(.15+a*(.34+.34*sin(4.53*t))*.5);o.rotation.x=.17})
 }
 par(r,0,.081,0,g=>{
   B(g,mor,0,.014,0,.103,.118,.57,.044);
   B(g,sari,0,.007,.283,.076,.077,.018,.009);yildiz(g,mor,0,.007,.292,.029)
 });
 par(r,0,.15,-.014,g=>{
   for(let d of [-1,1]){
    kule(g,d*.176,.294,-.036,.069,d===1?kirmizi:0x227ccc);
    B(g,0xffdd93,d*.115,.141,.017,.101,.248,.106,.014)
   }
   kule(g,0,.461,-.076,.104,kiraz);
   B(g,0xffdfa7,0,.13,.061,.221,.233,.118,.019);
   B(g,0x1e437b,0,.071,.129,.098,.157,.013,.006);
   E(g,0x1e437b,0,.146,.128,.049,.051,.009);
   L(g,sari,0,.675,-.076,0,.808,-.076,.007);
   yildiz(g,sari,0,.803,-.076,.057);
   for(let j=0;j<4;j++)B(g,0xfff0c8,-.085+j*.057,.252,.09,.038,.061,.056,.01);
   for(let d of [-1,1]){yildiz(g,sari,.296*d,.43,.019,.042);yildiz(g,kar,.236*d,.592,.021,.026)}
 },(o,t,a)=>{o.scale.y=1-.235*a*(.5+.5*sin(4.53*t));o.rotation.y=.14*sin(4*t)})
};
// 4. İki katlı kanat, kırmızı pervane ve uçuş gözlüğü takan minik pilot.
modeller[4]=(r,par)=>{
 const u=par(r,0,.268,0,g=>{
   E(g,deniz,.002,0,0,.417,.108,.109);for(let d of [-1,1])yildiz(g,beyaz,-.178,.005,d*.102,.046).rotation.y=d<0?PI:0;
   E(g,0xffba26,.225,0,0,.179,.119,.122);
   E(g,0xbf2126,.352,0,0,.058,.122,.122);
   E(g,0x632629,-.151,.073,0,.12,.047,.074);
   B(g,sari,-.391,.075,0,.13,.211,.042,.019).rotation.z=.14;
   B(g,kirmizi,-.403,.133,0,.122,.046,.048,.014);
   B(g,kirmizi,-.34,.031,0,.16,.035,.412,.015);
   for(let h of [-.05,.279]){
    B(g,0xf7981a,.093,h,0,.232,.046,.962,.021);
    for(let d of [-1,1]){E(g,sari,.093,h,.446*d,.114,.023,.083);B(g,kirmizi,.093,h,.396*d,.23,.049,.043,.016)}
   }
   for(let d of [-1,1]){
    for(let x of [-.008,.174])L(g,0x89452b,x,-.057,d*.246,x+.002,.279,d*.283,.012);
    L(g,0xc55828,-.008,-.052,.247*d,.176,.279,.282*d,.006);
    L(g,0x63253a,.215,-.074,.041*d,.15,-.179,.136*d,.012);
    L(g,0x63253a,.037,-.052,.068*d,.15,-.179,.136*d,.012);

   }
   let p=G(g,-.176,.149,0);p.rotation.y=.317;p.scale.setScalar(1.21);
   E(p,kahve,0,0,0,.083,.079,.066);
   for(let d of [-1,1]){
    kucuk(p,kahve,d*.051,.051,0,.025);
    kucuk(p,0x23213e,d*.037,.017,.059,.033,.023,.019);
    kucuk(p,su,d*.034,.019,.071,.02,.013,.008)
   }
   E(p,beyaz,0,-.016,.065,.036,.023,.021);
   kucuk(p,murekkep,0,-.007,.085,.012)
 },(o,t,a)=>{
   o.rotation.set(.013+.217*a*sin(5*t),.643+.202*a*cos(3*t),.102+a*.091*sin(4.42*t),'YXZ');
   o.position.y=.311+.048*a*sin(5.4*t)
 });
 u.rotation.y=.548;
 for(let d of [-1,1])teker(par,u,.15,-.18,.133*d,.066,1);
 par(u,.414,0,0,g=>{
   disk(g,lacivert,0,0,0,.039,.08,'x');
   for(let j of [-1,1]){
    E(g,kirmizi,0,j*.106,0,.02,.118,.036);
    E(g,beyaz,0,j*.173,0,.021,.015,.029);
   }
   E(g,sari,.039,0,0,.041,.041,.041)
 },(o,t,a)=>o.rotation.x=t*(7+17*a));
};

// Kalıptan çıkan parçaların kenarlarını yumuşat ve merkezden iki yana kalınlık ver.
function plaka(g,c,noktalar,d=.02,kenar=.004){
 const sh=new T.Shape();
 sh.moveTo(...noktalar[0]);for(let j=1;j<noktalar.length;j++)sh.lineTo(...noktalar[j]);sh.closePath();
 const geo=new T.ExtrudeGeometry(sh,{depth:d,bevelThickness:kenar,bevelSize:kenar,bevelEnabled:kenar>0,bevelSegments:1});
 geo.translate(0,0,-d/2);geo.userData.temp=true;
 return M(g,geo,c)
}
// 5. Üç Boynuz. Kemerli tepe, çıkıntılı kaşlar ve kıpır kıpır bir kuyruk.
modeller[5]=(r,par)=>{
 const turkuaz=0x11b5a1,nane=0x8af6bc,derin=0x067767;
 const bel=par(r,0,.294,0,g=>{
   yumurta(g,turkuaz,0,.019,-.031,.239,.224,.316);
   E(g,nane,0,-.035,.104,.196,.171,.232);
   for(let d of [-1,1]){
     for(let j of [-1,1]){
       let x=d*.166,z=j*.164-.029;
       E(g,turkuaz,x,-.124,z,.106,.154,.1);
       E(g,derin,x,-.227,z,.109,.074,.12);
       for(let k=-1;k<=1;k++)kucuk(g,beyaz,x+k*.051,-.232,z+.101-abs(k)*.014,.026,.029,.021)
     }
     for(let j=0;j<3;j++)kucuk(g,nane,d*(.174+j*.024),.063+.024*(j%2),-.21+j*.087,.028,.031-.005*j,.032-.005*j)
   }
 },(o,t,a)=>o.rotation.y=.476+.245*sin(t*3.4)*a);
 bel.rotation.y=.45;
 par(bel,0,.04,-.269,g=>{
  L(g,turkuaz,0,0,.051,0,.055,-.189,.126,.065);
  L(g,turkuaz,0,.055,-.181,.021,.161,-.326,.067,.002);
  for(let j=0;j<3;j++)E(g,sari,0,.113+j*.021,-j*.083-.01,.031,.064,.041).rotation.x=.116
 },(o,t,a)=>o.rotation.y=a*.52*sin(6*t));
 par(bel,0,.19,.155,g=>{
  const fr=G(g,0,.056,-.044);fr.rotation.x=-.23;
  const ps=[];
  for(let j=0;j<=56;j++){
   let a=TAU*j/57,k=.971+.043*cos(9*a);
   ps.push([.308*k*sin(a),.275*k*cos(a)])
  }
  plaka(fr,derin,ps,.033,.006);
  for(let j=-2;j<=2;j++){
    let a=j*TAU/9,x=.243*sin(a),y=.215*cos(a);
    E(fr,0x81de82,x,y,.014,.044,.04,.02);
    kucuk(fr,sari,x,y,.039,.023,.026,.008)
  }
  yumurta(g,turkuaz,0,.004,.077,.25,.191,.19);
  for(let d of [-1,1]){
   let x=d*.119;
   L(g,beyaz,x,.11,.182,d*.164,.266,.268,.046,.002);
   goz(g,x,.049,.237,.035);
   yanak(g,.167*d,-.009,.222,.039)
  }
  E(g,nane,0,-.055,.228,.158,.098,.098);
  for(let d of [-1,1])kucuk(g,derin,.062*d,-.026,.317,.011,.013,.007);
  L(g,beyaz,0,.007,.271,0,.105,.312,.029,.002);
  gul(g,0,-.076,.32,.053)
 },(o,t,a)=>{o.rotation.set(-.046+.134*a*sin(6.25*t),-.343-.137*sin(t*3.4)*a,.085*cos(t*3)*a)})
};
// 6. Kazan etrafındaki pirinç bantlar, hareketli piston ve halkalar halinde buhar.
modeller[6]=(r,par)=>{
 const ana=par(r,0,0,0,g=>{
   B(g,0x97302e,0,.178,0,.973,.085,.373,.025);
   B(g,sari,-.006,.205,0,.954,.034,.369,.013);
   B(g,0xe53040,-.262,.37,0,.35,.314,.349,.028);
   B(g,lacivert,-.251,.528,0,.406,.057,.413,.027);
   B(g,deniz,-.258,.556,0,.398,.046,.412,.021);
   disk(g,yesil,.137,.343,0,.136,.515,'x');
   for(let x of [-.028,.19,.358])halka(g,sari,x,.343,0,.139,.014,'x',16);
   disk(g,lacivert,.402,.343,0,.141,.031,'x');
   disk(g,kirmizi,.417,.343,0,.12,.014,'x');
   disk(g,sari,.429,.352,0,.069,.019,'x');
   disk(g,beyaz,.441,.352,0,.054,.015,'x');
   C(g,lacivert,.296,.52,0,.062,.054,.184);
   C(g,kirmizi,.296,.601,0,.091,.065,.063);
   disk(g,sari,.296,.637,0,.092,.02,'y');
   disk(g,lacivert,.296,.648,0,.072,.013,'y');
   C(g,sari,.075,.479,0,.058,.058,.091);
   E(g,sari,.075,.52,0,.059,.041,.058);
   for(let d of [-1,1]){
    B(g,sari,-.26,.39,d*.181,.25,.197,.021,.01);
    B(g,lacivert,-.26,.389,d*.193,.217,.158,.017,.008);
    yildiz(g,beyaz,-.26,.394,.207*d,.062);
    L(g,0x7a3024,.482,.164,d*.107,.558,.055,d*.147,.019);
    B(g,kirmizi,.555,.049,0,.047,.038,.379,.014)
   }
 },(o,t,a)=>{o.rotation.y=-.36+.127*a*sin(4.28*t)});
 ana.rotation.y=-.36;
 for(let d of [-1,1]){
  for(let j=-1;j<2;j++)teker(par,ana,.316*j-.015,.131,.179*d,.131,1);
  par(ana,0,.131,d*.261,g=>{
    B(g,0xbf7238,-.015,0,0,.66,.031,.025,.012);
    for(let j=-1;j<2;j++)disk(g,beyaz,.316*j-.015,0,0,.026,.028)
  },(o,t,a)=>{let h=-t*(2.78+a*6.7);o.position.x=.047*cos(h);o.position.y=.131+.047*sin(h)})
 }
 for(let i=0;i<3;i++)par(ana,.302,.691+.069*i,0,g=>{
   kucuk(g,beyaz,0,0,0,.046,.043,.042);
   kucuk(g,inci,-.035,.014,0,.031)
 },(o,t,a)=>{
   const d=(t*(.36+.65*a)+i/3)%1;
   o.position.x=.298-.262*d*d;o.position.y=.636+.295*d;
   o.scale.setScalar(.085+sin(d*PI)**.51*(.76+d*.737))
 })
};
// 7. Kendi tuşlarına basan renkli piyano ve kapağın arkasından zıplayan notalar.
modeller[7]=(r,par)=>{
 const k=0xbc2042;
 let p=par(r,0,0,0,g=>{
   B(g,k,0,.301,-.135,.842,.531,.25,.044);
   B(g,kirmizi,0,.477,-.114,.877,.247,.264,.031);
   B(g,sari,0,.592,-.108,.91,.021,.288,.009);
   B(g,kirmizi,0,.623,-.107,.941,.048,.317,.02);
   B(g,0x731c43,0,.272,.112,.88,.088,.337,.035);
   B(g,sari,0,.254,.118,.899,.018,.339,.007);
   B(g,lacivert,0,.303,.113,.787,.028,.354,.011);
   for(let d of [-1,1]){
     B(g,kirmizi,d*.433,.356,.107,.084,.149,.377,.039);
     L(g,k,d*.383,.277,.222,d*.383,.016,.222,.045,.033);
     for(let z of [-.181,.222])disk(g,sari,d*.383,.021,z,.06,.038,'y');
     disk(g,beyaz,d*.316,.506,.021,.054,.017);
     yildiz(g,sari,d*.316,.506,.044,.039)
   }
   for(let j=-1;j<=1;j++)B(g,sari,j*.056,.051,.061,.039,.033,.162,.011);
   egri(g,sari,[[-.196,.529,.031],[-.128,.482,.031],[0,.495,.031],[.142,.548,.031],[.196,.539,.031]],.009);
   kalp(g,sari,0,.502,.052,.069);
  for(let j of [-3,-2,0,1,2])B(g,0x252038,j*.109+.0545,.386,.093,.05,.056,.156,.011)
 },(o,t,a)=>o.rotation.y=.18*sin(t*3.5)*a);
 for(let j=-3;j<=3;j++){
  const x=j*.109;
  par(p,x,.349,.026,g=>{
    B(g,beyaz,0,0,.126,.104,.057,.279,.016);
    const nota=[kirmizi,bal,sari,yesil,deniz,mor,kiraz][j+3];
    B(g,nota,0,.027,.223,.087,.013,.069,.006);
    B(g,nota,0,0,.265,.077,.023,.008,.003)
  },(o,t,a)=>o.rotation.x=-.036+.131*pow(max(0,sin(11*t-j*2.47)),3)*a);

 }
 for(let j=0;j<3;j++)par(p,(j-1)*.223,.712,0,g=>{
   const c=[su,sari,kiraz][j];
   E(g,c,-.029,.009,0,.045,.031,.025).rotation.z=.35;
   kucuk(g,beyaz,-.041,.018,.027,.011,.005,.004);
   L(g,c,0,.018,0,0,.123,0,.009);
   egri(g,c,[[0,.123,0],[.032,.095,0],[.048,.067,0]],.011,5)
 },(o,t,a)=>{o.rotation.z=.241*sin(3.5*t+j);o.position.y=.672+a*(.054+.051*cos(t*6+j*2.09));o.scale.setScalar(.87+.106*sin(6*t+j))})
 const iz=par(p,-.327,.395,.275,g=>{
   yildiz(g,bal,0,0,0,.049);yildiz(g,0xfffaac,0,.001,.017,.039)
 },o=>o.scale.setScalar(.001));
 iz.scale.setScalar(.001)
};
// 8. Kozmonot, yuvarlak lomboz ve Satürn'ün halkaları.
modeller[8]=(r,par)=>{
 const p=par(r,0,.528,0,g=>{
   yumurta(g,kar,0,0,0,.177,.316,.175);
   C(g,kirmizi,0,.258,0,.018,.143,.231,24);
   E(g,kirmizi,0,.37,0,.019);
   halka(g,sari,0,.158,0,.147,.013,'y');
   C(g,deniz,0,-.256,0,.147,.116,.074,20);
   disk(g,lacivert,0,-.299,0,.119,.035,'y');
   for(let d of [-1,1]){
     let h=G(g,0,0,0);h.rotation.y=d<0?PI:0;
     plaka(h,kirmizi,[[.127,-.026],[.225,-.089],[.254,-.178],[.25,-.323],[.206,-.261],[.101,-.211]],.046,.009);
     yildiz(g,sari,d*.196,-.167,.038,.037)
   }
   disk(g,sari,0,.004,.165,.117,.042);
   disk(g,0x1b4070,0,.006,.191,.097,.019);
   E(g,0x0a638b,0,.007,.194,.084,.083,.028);
   E(g,kar,-.039,.05,.217,.021,.008,.005).rotation.z=.56;
   for(let d of [-1,1]){
    E(g,beyaz,d*.035,.007,.222,.009,.014,.005);
    yanak(g,d*.056,-.017,.216,.013)
   }
   egri(g,kar,[[-.016,-.014,.225],[0,-.025,.226],[.016,-.014,.225]],.004,5);
   for(let j=-1;j<2;j++)kucuk(g,lacivert,j*.045,-.159,.153-.01*abs(j),.008)
 },(o,t,a)=>{o.position.y=.516+.04*a*sin(9*t);o.rotation.z=-.235-.219*sin(4*t)*a});
 par(p,0,-.285,0,g=>{
  L(g,0xff7325,0,0,0,0,-.221,0,.089,.002);
  L(g,sari,0,-.008,.026,0,-.164,.032,.077,.004);
  L(g,beyaz,0,-.006,.057,0,-.084,.06,.049,.004)
 },(o,t,a)=>{o.scale.y=.79+.127*sin(22*t)+.118*a*sin(35*t);o.rotation.z=.084*sin(t*11)});
 par(r,-.311,.666,-.022,g=>{
   E(g,lila,0,0,0,.077,.072,.076);
   halka(g,sari,0,0,0,.109,.013,'y')
 },(o,t,a)=>{o.rotation.z=.52;o.rotation.x=.16*sin(t*3);o.position.y=.666+a*.045*sin(5*t)});
 for(let d of [-1,1])par(r,.312*d,d<0?.32:.76,0,g=>{
   yildiz(g,sari,0,0,0,.057);yildiz(g,beyaz,.06,.083,.012,.022)
 },(o,t,a)=>{o.rotation.z=t*1.5*d;o.scale.setScalar(.78+.196*sin(t*7+d))})
};
function taban(g,c,x,y,z,r){
 disk(g,c,x,y,z,r,.108,'y',32);
 for(let d of [-1,1])halka(g,sari,x,y+d*.046,z,r,.012,'y',32);
 for(let j=0;j<9;j++){
   let a=TAU*j/9;
   E(g,0xfff4cc,x+r*sin(a),y,z+r*cos(a),.021,.021,.014).rotation.y=a
 }
}
// 9. Kadife tavşanın dönme tablası ve pile pile tütüsü.
modeller[9]=(r,par)=>{
 par(r,0,.064,0,g=>taban(g,0xb1479a,0,0,0,.254));
 const kok=par(r,0,.119,0,g=>{
   disk(g,lila,0,0,0,.201,.031,'y',24);
   L(g,beyaz,-.046,.238,0,-.033,.052,0,.042,.029);
   E(g,kiraz,-.033,.049,.015,.035,.05,.054);
   L(g,beyaz,.041,.233,0,.107,.134,.029,.041,.029);
   L(g,beyaz,.109,.135,.026,.039,.089,.013,.031,.022);
   E(g,kiraz,.05,.09,.014,.043,.034,.036).rotation.z=.63;
   E(g,pembe,0,.284,0,.101,.128,.088);
   for(let j=0;j<12;j++){
     let a=TAU*j/12;
     const h=G(g,0,.26,0);h.rotation.y=a;
     E(h,j%2?kiraz:0xff8fa8,0,-.033,.111,.052,.029,.085).rotation.x=.464;
     E(h,0xffeae4,0,-.062,.179,.014)
   }
   halka(g,sari,0,.278,0,.105,.01,'y');
   kalp(g,kiraz,0,.339,.084,.033);
   E(g,beyaz,0,.492,0,.151,.132,.125);
   for(let d of [-1,1]){
     let p=G(g,d*.064,.579,0);p.rotation.z=-d*.318;
     E(p,beyaz,0,.071,0,.045,.12,.039);
     E(p,pembe,0,.084,.024,.026,.093,.019);
     goz(g,d*.056,.502,.117,.016);
     yanak(g,d*.084,.479,.105,.023)
   }
   E(g,0x693034,0,.483,.127,.012,.008,.007);
   gul(g,0,.464,.126,.021);kurdele(g,kiraz,.08,.589,.066,.051)
 },(o,t,a)=>{o.rotation.y=2*PI*s(.6,.956,(t*.625)%1)+.23*a*sin(t*3);o.rotation.z=.04*a*sin(t*6)});
 for(let d of [-1,1])par(kok,.071*d,.356,0,g=>{
   E(g,beyaz,d*.071,.009,0,.104,.032,.031);
   E(g,beyaz,d*.148,.029,.005,.045,.036,.034);
   E(g,kiraz,0,0,0,.041)
 },(o,t,a)=>{o.rotation.z=d*(.205+d*.342+a*.189*sin(5*t+.6*d));o.rotation.y=-.194*d})
};



// 10. Ahşap at. Kızakların dönme merkezi, yay kesitlerinin geometrik merkezidir.
function midilli(g,boya,yele,semer){
 const ahir=0x553035,burun=0xffdbad;
 E(g,boya,-.03,.367,0,.273,.134,.126);
 E(g,boya,.166,.477,0,.129,.228,.099).rotation.z=-.403;
 E(g,boya,.26,.63,0,.148,.109,.108).rotation.z=-.33;
 E(g,burun,.373,.565,0,.109,.082,.087).rotation.z=-.438;
 E(g,semer,-.027,.426,0,.133,.088,.134);
 E(g,ahir,-.03,.487,0,.109,.046,.106);
 for(let d of [-1,1]){
   let h=G(g,.27,.637,.098*d);h.rotation.y=d<0?PI:0;
   goz(h,0,0,0,.019);
   kucuk(g,ahir,.415,.564,.072*d,.011,.012,.007);
   kucuk(g,boya,.213,.714,.063*d,.033,.073,.031).rotation.z=.114;
   kucuk(g,pembe,.221,.735,.085*d,.013,.036,.012);
   egri(g,semer,[[.175,.619,.082*d],[.246,.58,.103*d],[.313,.552,.099*d],[.366,.606,.081*d],[.377,.635,.005*d]],.011,8);
   for(let j of [-1,1]){
    let x=j*.16-.031,z=.083*d;
    L(g,boya,x,.348,z,x+.045*j,.134,z,.062,.042);
    kucuk(g,ahir,x+.046*j,.13,z,.055,.041,.047)
   }
   yildiz(g,sari,-.027,.417,d*.141,.051);
   L(g,semer,.257,.59,.086*d,.257,.59,.166*d,.015);
   kucuk(g,sari,.257,.59,.168*d,.019)
 }
 for(let i=0;i<6;i++)kucuk(g,yele,.184-.034*i,.694-.032*i-.003*i*i,0,.061-.003*i,.047,.065).rotation.z=.529;
 egri(g,yele,[[-.193,.431,0],[-.32,.409,0],[-.37,.259,0],[-.45,.243,0]],.043,11);
 kucuk(g,yele,-.421,.247,0,.071,.032,.043).rotation.z=.28
}
modeller[10]=(r,par)=>{
 let base=par(r,0,1.008,0,g=>{
   const h=G(g,0,-1.007,0);midilli(h,0xffe2af,0xb4532d,kirmizi);
   for(let d of [-1,1]){
    let z=d*.121;
    let pts=[];
    for(let i=-7;i<=7;i++)pts.push([.987*sin(.071*i),-.987*cos(.071*i),z]);
    egri(g,deniz,pts,.036,20);
    for(let j of [-1,1]){
      const x=.23*j-.02,y=-sqrt(.987*.987-x*x);
      L(g,ahsap,x,y,z,x,-.863,.077*d,.027);
      kucuk(g,sari,x,y,z+.031*d,.015);
      E(g,sari,j*.474,-.865,z,.042)
    }
   }
 },(o,t,a)=>{o.rotation.set(0,-.184,.21*a*sin(t*5.13),'YXZ')});
 base.rotation.y=-.184
};
// 11. Pirinç düğmeli kurmalı robotun döner anteni ve el sallayan mandalları.
modeller[11]=(r,par)=>{
 const metal=0x078799,ay=0x5ae0da;
 const bel=par(r,0,.347,0,g=>{
   B(g,metal,0,0,0,.344,.267,.218,.054);
   B(g,beyaz,0,.003,.115,.237,.171,.029,.014);
   B(g,lacivert,0,.011,.131,.199,.125,.016,.006);
   kalp(g,kiraz,-.041,.012,.145,.043);
   for(let i=0;i<3;i++)B(g,i===0?sari:ay,.051,.05-.038*i,.145,.077,.021,.012,.004);
   C(g,0x40627d,0,.149,0,.079,.079,.083);
   for(let d of [-1,1]){
     L(g,lacivert,.096*d,-.099,0,.096*d,-.256,0,.057);
     for(let j=0;j<3;j++)disk(g,sari,d*.096,-.162-.037*j,0,.063,.022,'y',14);
     B(g,metal,d*.105,-.281,.028,.164,.117,.212,.052);
     B(g,lacivert,d*.105,-.329,.031,.172,.035,.214,.013);
     B(g,ay,d*.105,-.277,.131,.112,.023,.017,.008)
   }
 },(o,t,a)=>{o.rotation.y=.285*a*sin(t*3.27)});
 const bas=par(bel,0,.312,0,g=>{
   B(g,ay,0,0,0,.458,.289,.264,.087);
   B(g,metal,0,.003,.1,.423,.259,.122,.059);
   B(g,0x133354,0,.007,.129,.386,.223,.089,.039);
   for(let d of [-1,1]){
     disk(g,sari,.22*d,0,0,.071,.053,'x');
     disk(g,kirmizi,.25*d,0,0,.047,.019,'x');
     E(g,0x7cfff1,d*.084,.027,.174,.027,.041,.012);
     kucuk(g,kar,d*.084-.009,.042,.184,.009);
     yanak(g,.117*d,-.026,.177,.016)
   }
   egri(g,0x88fff5,[[-.043,-.031,.179],[0,-.049,.179],[.043,-.031,.179]],.007,6);
   disk(g,metal,0,.152,0,.051,.025,'y')
 },(o,t,a)=>{o.rotation.z=.116*a*sin(t*4.7);o.rotation.x=.1*cos(t*4)*a});
 par(bas,0,.149,0,g=>{
  L(g,metal,0,0,0,0,.107,0,.012);
  E(g,kirmizi,0,.109,0,.047);kucuk(g,0xffb683,-.019,.124,.036,.011)
 },(o,t,a)=>o.rotation.z=.427*a*sin(t*6.48));
 for(let d of [-1,1])par(bel,d*.19,.058,0,g=>{
   E(g,sari,0,0,0,.056);
   for(let j=0;j<4;j++)disk(g,j%2?0x375978:inci,d*(.053+.038*j),0,0,.044,.038,'x',12);
   E(g,ay,d*.204,0,0,.053);
   for(let u of [-1,1]){
    L(g,metal,d*.214,0,0,d*.261,.046*u,0,.019);
    L(g,metal,d*.26,.046*u,0,d*.303,.033*u,0,.018);
    kucuk(g,metal,d*.302,.033*u,0,.018)
   }
 },(o,t,a)=>{o.rotation.z=d*(d<0?-.76+.29*a*sin(5*t):.58+.593*a*sin(8*t));o.rotation.y=-.187*d})
};
// 12. Rüzgâra dolmuş çift yelken. Her kumaş, basık bir yay boyunca üç boyutlu kesilir.
function yelken(g,d,n,boy,en,boya){
 const v=[],idx=[],col=[];
 for(let j=0;j<n;j++){
   const alt=j/n,ust=(j+1)/n;
   const start=v.length/3,c=new T.Color(boya(j));
   for(let a of [alt,ust]){
     for(let k=0;k<=8;k++){
       const t=k/8,h=sin(t*PI),y=a*boy-.038*h*(1-a);
       v.push(d*(.026+t*en*(1-a)),y,(1-a)*h*.133);
       col.push(c.r,c.g,c.b)
     }
   }
   for(let k=0;k<8;k++){
     let p=start+k;
     idx.push(p,p+1,p+9,p+1,p+10,p+9)
   }
 }
 let geom=new T.BufferGeometry();
 geom.setAttribute('position',new T.Float32BufferAttribute(v,3));
 geom.setAttribute('color',new T.Float32BufferAttribute(col,3));
 if(d<0)idx.reverse();
 geom.setIndex(idx);geom.computeVertexNormals();geom.userData.temp=true;
 M(g,geom,kar,0,0,0)
}
modeller[12]=(r,par)=>{
 par(r,0,.079,0,g=>{
  for(let j=0;j<7;j++){
   let x=(j-3)*.123,y=.025*sin(j*2.3);
   E(g,0x248bbe,x,y,0,.117,.081,.158);
   E(g,su,x,y+.018,.097,.106,.067,.083);
   kucuk(g,beyaz,x+.035,y+.067,.116,.063,.031,.052)
  }
 });
 const base=par(r,0,.201,0,g=>{
   plaka(g,0x174d87,[[-.439,.093],[-.368,-.054],[-.286,-.11],[.223,-.119],[.327,-.061],[.465,.093]],.211,.013);
   B(g,kirmizi,.013,.103,0,.93,.047,.253,.022);
   L(g,sari,-.378,-.016,.117,.374,-.016,.117,.011);
   for(let j=0;j<5;j++){
    let x=(j-2)*.134;
    disk(g,sari,x,.044,.123,.038,.014);
    disk(g,lacivert,x,.044,.135,.027,.011)
   }
   L(g,ahsap,.026,.068,0,.026,.804,0,.017,.009);
   E(g,sari,.026,.799,0,.027);
   const p=G(g,.026,.204,0);
   yelken(p,-1,6,.508,.394,i=>i%2?kar:kirmizi);
   yelken(p,1,6,.452,.324,i=>i%2?0xffc040:beyaz);
   for(let d of [-1,1]){let w=d<0?.394:.324;egri(g,ahsap,Array.from({length:9},(_,i)=>[.026+d*(.026+w*i/8),.2-.038*sin(i*PI/8),.132*sin(i*PI/8)]),.008,14)}
   let h=G(g,.026,.762,.009);plaka(h,kirmizi,[[0,0],[.163,-.041],[0,-.083]],.008,.002)
 },(o,t,a)=>{o.rotation.z=.102*a*sin(4.9*t);o.rotation.y=.201*sin(t*3.1);o.position.y=.21+.019*sin(t*4.1)*a});
 for(let d of [-1,1])par(r,d*.44,.161,.039,g=>{
  for(let j=0;j<3;j++)kucuk(g,j%2?kar:su,d*(.024*j),.095-.028*j,.009*j,.019-.003*j)
 },(o,t,a)=>{o.scale.setScalar(.672+.32*a*sin(6.6*t+d));o.position.y=.137+.053*cos(t*6.6+d)})
};
// 13. Buz patenleri, ponponlu kulaklıklar, soğukta havalanan atkı.
modeller[13]=(r,par)=>{
 const koyu=0x192d54;
 par(r,0,.029,0,g=>{
   E(g,su,0,0,0,.357,.031,.219);
   E(g,kar,0,.009,0,.328,.029,.183);
   for(let d of [-1,1])yildiz(g,0x379bce,d*.242,.038,.02,.038).rotation.x=-PI*.5
 });
 const p=par(r,0,.196,0,g=>{
   E(g,koyu,0,.159,0,.194,.242,.172);
   E(g,kar,0,.142,.059,.157,.207,.14);
   yumurta(g,koyu,0,.475,0,.224,.22,.192);
   for(let d of [-1,1]){
    E(g,kar,d*.068,.465,.124,.123,.139,.084);
    goz(g,d*.081,.481,.206,.023);
    yanak(g,.131*d,.446,.196,.024);
    E(g,kirmizi,d*.225,.492,-.017,.043,.092,.092);
    E(g,0xdd1542,d*.251,.497,-.017,.037,.066,.066);
    yildiz(g,sari,d*.286,.497,-.017,.037).rotation.y=.5*PI*d
   }
   egri(g,kirmizi,[[-.236,.465,-.021],[-.151,.678,-.008],[0,.709,0],[.151,.678,-.008],[.236,.465,-.021]],.018,18);
   E(g,bal,0,.434,.21,.045,.022,.048);
   E(g,sari,0,.446,.211,.047,.021,.047);
   halka(g,kirmizi,0,.308,.011,.171,.044,'y');
   kurdele(g,kirmizi,.105,.306,.176,.042)
 },(o,t,a)=>{o.rotation.y=.428*sin(t*2.8)*a;o.rotation.z=.161*a*cos(t*5.6)});
 for(let d of [-1,1]){
  par(p,d*.144,.261,0,g=>E(g,koyu,d*.086,-.058,0,.146,.06,.061).rotation.z=-d*.537,
      (o,t,a)=>{o.rotation.z=d*.772+.49*sin(t*5.6)*a});
  par(p,d*.077,.013,0,g=>{
    B(g,bal,0,-.024,.029,.128,.098,.167,.046);
    E(g,sari,0,-.031,.084,.067,.046,.071);
    for(let u of [-1,1])L(g,lacivert,0,-.041,.033+u*.062,0,-.129,.033+u*.062,.012);
    egri(g,0x6c839e,[[0,-.129,-.086],[0,-.129,0],[0,-.129,.126],[0,-.088,.172]],.013)
  },(o,t,a)=>{const k=max(0,cos(t*5.6)*d);o.rotation.set(k*.728*a,.654*d,.45*d*k*a);o.position.y=.011+.034*k*a})
 }
 par(p,-.097,.309,-.099,g=>{
  egri(g,kirmizi,[[0,0,0],[-.161,0,-.02],[-.217,.052,-.034],[-.261,.077,-.074]],.036);
  for(let j=-1;j<2;j++)L(g,sari,-.248,.082+.017*j,-.064,-.286,.098+.019*j,-.077,.007)
 },(o,t,a)=>o.rotation.z=.211*a*sin(8*t))
};
// 14. Kurtarma helikopteri. Ayrı hareket eden kuyruk ve ana rotor.
modeller[14]=(r,par)=>{
 let p=par(r,0,.326,0,g=>{
   yumurta(g,0xffb71f,.103,.045,0,.277,.201,.178);
   yumurta(g,0x1c5988,.214,.079,0,.204,.157,.189);
   // Bombeli camın oyuğuna göre, iki gözü ayrı düzleme oturt.
   const cam=G(g,.214,.079,0);cam.rotation.y=PI*.5;
   for(let d of [-1,1]){
     const gozluk=G(cam,.075*d,.013,.181);
     gozluk.rotation.y=d*.424;gozluk.rotation.x=-.078;
     E(gozluk,0x08334e,0,0,0,.048,.061,.015);
     E(gozluk,0xebfcfe,0,-.002,.009,.043,.053,.016);
     goz(gozluk,-.004*d,.002,.024,.031);
     const yan=G(cam,d*.111,-.038,.142);yan.rotation.y=d*.663;
     E(yan,0xff8e88,0,0,.008,.027,.012,.015)
   }
   egri(cam,murekkep,[[-.047,-.042,.19],[-.022,-.065,.188],[.004,-.071,.186],[.026,-.063,.187],[.047,-.042,.19]],.009,10);
   egri(cam,beyaz,[[-.043,-.044,.194],[-.022,-.061,.194],[.006,-.064,.192],[.028,-.056,.194],[.042,-.044,.194]],.006,10);
   E(cam,0xffcb44,0,-.026,.207,.024,.014,.015);
   kucuk(cam,beyaz,-.006,-.021,.219,.009,.005,.005);
   egri(cam,0x7beaff,[[-.091,.106,.113],[-.064,.116,.117],[-.031,.122,.119]],.009,9);
   B(g,0xda3837,.036,.225,0,.238,.073,.211,.035);
   C(g,lacivert,.039,.277,0,.025,.025,.079);
   L(g,0xf9a621,-.071,.039,0,-.524,.127,0,.093,.036);disk(g,lacivert,-.508,.152,.041,.018,.041);
   B(g,kirmizi,-.507,.144,0,.08,.193,.041,.017).rotation.z=.28;
   B(g,kirmizi,-.402,.109,0,.068,.022,.162,.01);
   for(let d of [-1,1]){
     egri(g,su,[[.247,.161,.157*d],[.289,.136,.166*d],[.33,.088,.158*d]],.011,8);
     egri(g,0xffa427,[[.17,-.06,.093*d],[.17,-.008,.162*d],[.17,.083,.189*d],[.17,.174,.151*d],[.17,.218,.042*d]],.012,10);
     disk(g,kirmizi,.019,.046,.169*d,.063,.021);
     yildiz(g,beyaz,.019,.046,.185*d,.046).rotation.y=d<0?PI:0;
     for(let x of [-.02,.224])L(g,lacivert,x,-.093,.086*d,x,-.199,.141*d,.012);
     egri(g,0x272341,[[-.137,-.196,d*.141],[.284,-.196,d*.141],[.337,-.174,d*.141]],.016,9);
     E(g,kar,.311,-.032,d*.092,.036,.032,.031)
   }
 },(o,t,a)=>{o.rotation.set(.14*sin(t*4),-.771+.194*sin(t*4.41)*a,.07*a*cos(t*6),'YXZ');o.position.y=.307+.067*a*sin(t*5.51)});
 p.rotation.y=-.397;
 for(let j=0;j<2;j++){
   const v=par(p,j?-.508:.039,j?.152:.309,j?.057:0,g=>{
     for(let u of [-1,1]){
      B(g,j?beyaz:0x2c3a53,u*.217,0,0,.436,.018,.056,.007);
      B(g,j?kirmizi:sari,u*.44,0,0,.049,.022,.056,.007)
     }
     // Ana rotoru çapraz iki çift pal taşır. Bir çift kameraya dik
     // gelince öbür çift seçilmeye devam eder.
     if(!j)for(let u of [-1,1]){
       B(g,0x2c3a53,0,0,u*.217,.056,.018,.436,.007);
       B(g,sari,0,0,u*.44,.056,.022,.049,.007)
     }
     E(g,j?lacivert:kirmizi,0,0,0,.05,.037,.048)
   },(o,t,a)=>o.rotation.y=t*(8+a*12+j*8));
   if(j){v.rotation.x=PI*.5;v.scale.setScalar(.237)}
 }
};



// 15. Altın boynuzlu ejderin kanat zarları küçük gövdesinin gerisinde kapanır.
modeller[15]=(r,par)=>{
 const koyu=0x6e378e,tuy=0xfb8fc3,acik=0xe8affc;
 const govde=par(r,0,.302,0,g=>{
   E(g,mor,0,-.031,0,.181,.221,.164);
   E(g,acik,0,-.049,.096,.138,.179,.083);
   for(let j=0;j<3;j++){
     let y=-.127+.055*j;
     egri(g,lila,[[-.089,y+.021,.142],[0,y,.171+.005*j],[.089,y+.021,.142]],.007,8)
   }
   for(let d of [-1,1]){
     E(g,mor,d*.132,-.163,.045,.079,.098,.118);
     E(g,koyu,d*.137,-.181,.124,.077,.073,.066);
     for(let j=0;j<3;j++)kucuk(g,beyaz,d*.137+(j-1)*.037,-.157,.178-.008*abs(j-1),.014,.021,.022);
     E(g,mor,d*.135,.012,.114,.053,.09,.051).rotation.z=d*.623;
     kucuk(g,lila,d*.097,-.031,.146,.041)
   }
   egri(g,mor,[[0,-.131,-.056],[.149,-.195,-.173],[.263,-.162,-.144],[.298,-.112,-.117]],.038);
   kalp(g,kiraz,.306,-.08,-.102,.044).rotation.z=-.304
 },(o,t,a)=>{o.rotation.y=-.106+.176*sin(3.6*t)*a;o.position.y=.296+.053*a*sin(6.68*t)});
 for(let d of [-1,1]){
   const h=par(govde,d*.101,.052,-.063,g=>{
     const bord=[[0,.004],[.042,.123],[.145,.241],[.252,.269],[.307,.251],[.26,.188],[.286,.134],[.374,.058],[.298,.068],[.242,.044],[.232,-.003],[.168,.019],[.112,-.031],[.099,-.071]];
     plaka(g,tuy,bord,.018,.004);
     egri(g,koyu,[[0,0,d*.009],[.077,.176,d*.011],[.213,.258,d*.013],[.317,.261,d*.009]],.021,11);
     for(let j of [[.37,.056],[.227,-.001],[.099,-.068]])egri(g,lila,[[.104,.206,d*.009],[j[0]*.75,.126,d*.017],[j[0],j[1],d*.014]],.01,6);
     L(g,sari,.295,.255,.007,.333,.302,.007,.016,.002)
   },(o,t,a)=>{o.rotation.set(.08,d*(.397+.322*sin(t*6.68)*a),d*(.064+.24*cos(6.68*t)*a),'YXZ')});
   if(d<0){const ham=h.children[0];ham.rotation.y=PI}
 }
 par(govde,0,.256,.041,g=>{
   yumurta(g,lila,0,.003,0,.199,.178,.169);
   E(g,acik,0,-.043,.12,.13,.085,.083);
   gul(g,0,-.076,.2,.051);
   for(let d of [-1,1]){
     E(g,lila,d*.173,.055,-.036,.05,.077,.045).rotation.z=-d*.826;
     E(g,tuy,d*.185,.062,-.012,.031,.046,.029).rotation.z=-d*.826;
     L(g,sari,d*.098,.125,-.017,d*.151,.233,-.059,.047,.002);
     goz(g,d*.078,.026,.158,.026);
     yanak(g,d*.128,-.017,.138,.029);
     kucuk(g,koyu,d*.035,-.025,.202,.008);
     kucuk(g,beyaz,d*.058,-.075,.185,.012,.017,.009)
   }
   for(let j=0;j<3;j++)kucuk(g,kiraz,0,.163-j*.005,-.016-j*.049,.024,.052-j*.007,.031).rotation.x=-.325
 },(o,t,a)=>{o.rotation.z=.136*a*sin(4.24*t);o.rotation.x=.093*a*cos(6.68*t)})
};
// 16. Taş değirmen, ahşap kafesli dört kanat ve çiçekli tepe.
function papatya(g,x,y,z,renk){
 for(let j=0;j<5;j++){
   const a=j*TAU/5;
   kucuk(g,renk,x+.024*sin(a),y+.024*cos(a),z,.017,.022,.011).rotation.z=-a
 }
 kucuk(g,sari,x,y,z+.009,.019)
}
modeller[16]=(r,par)=>{
 par(r,0,0,0,g=>{
  disk(g,cam,0,.034,0,.373,.066,'y',28);
  E(g,0x7edb79,0,.054,0,.399,.085,.335);
  C(g,beyaz,0,.323,0,.143,.242,.469,20);
  C(g,lacivert,0,.121,0,.246,.256,.059,20);
  C(g,kirmizi,0,.64,0,.031,.223,.222,20);
  C(g,0x9e2236,0,.54,0,.228,.228,.031,20);
  E(g,sari,0,.755,0,.032);
  B(g,0x714235,0,.187,.231,.153,.186,.037,.017);
  B(g,0x315c80,0,.183,.242,.118,.169,.032,.013);
  E(g,sari,.034,.181,.265,.01);
  for(let d of [-1,1]){
    const p=G(g,0,.313,0);p.rotation.y=d*.792;
    B(p,0xcf7042,0,0,.199,.095,.117,.029,.014);
    B(p,sari,0,0,.211,.07,.084,.016,.007);
    B(p,lacivert,0,0,.221,.009,.088,.006);
    B(p,lacivert,0,0,.221,.07,.009,.006);
    for(let j=0;j<3;j++){
      const x=d*(.171+.066*j),y=.157-(j===1?-.019:.021),z=.236-.054*j;
      L(g,cam,x,.048,z,x,y,z,.009);
      papatya(g,x,y,z,j%2?kiraz:kar)
    }
  }
  L(g,ahsap,0,.539,.095,0,.539,.281,.024)
 });
 par(r,0,.539,.289,g=>{
  for(let j=0;j<4;j++){
    let k=G(g);k.rotation.z=PI*.5*j;
    B(k,kahve,0,.208,0,.024,.411,.023,.009);
    B(k,0xf7bc67,.037,.256,0,.084,.286,.019,.007);
    B(k,kahve,.081,.252,.001,.015,.299,.022,.007);
    for(let i=0;i<5;i++)B(k,kahve,.042,.117+i*.069,.013,.093,.014,.008);
    B(k,kirmizi,.02,.397,.014,.125,.023,.016,.005)
  }
  disk(g,lacivert,0,0,0,.066,.054);disk(g,sari,0,0,.032,.052,.024);
  yildiz(g,kirmizi,0,0,.051,.038)
 },(o,t,a)=>o.rotation.z=-t*(.68+1.88*a)-.166)
};
// 17. Uçları püsküllü çadır altında üç farklı boyalı midilli.
function cati(g,n,r,h,renkler){
 for(let j=0;j<n;j++){
    let a=TAU*j/n,c=renkler[j%renkler.length];
    let geo=new T.CylinderGeometry(.014,r,h,4,1,true,a-PI/n,TAU/n);
    geo.userData.temp=true;
    M(g,geo,c,0,h*.5,0);
    let k=G(g,r*.933*sin(a),0,r*.933*cos(a));k.rotation.y=a;
    E(k,c,0,-.024,0,r*PI/n,.073,.056);
    kucuk(k,beyaz,0,-.055,.047,.012)
 }
}
modeller[17]=(r,par)=>{
 par(r,0,.06,0,g=>{
   taban(g,kirmizi,0,0,0,.399);
   disk(g,sari,0,.054,0,.361,.018,'y',32);
   C(g,0xffcf59,0,.388,0,.059,.059,.71);
   for(let j=0;j<4;j++)halka(g,0xcf7d22,0,.117+.164*j,0,.059,.012,'y',12)
 });
 const p=par(r,0,0,0,g=>{
   disk(g,0xffbd4d,0,.129,0,.369,.031,'y',32);
   disk(g,0x993243,0,.659,0,.429,.026,'y',32);
   let h=G(g,0,.714,0);cati(h,12,.448,.193,[kar,kirmizi]);
   halka(g,sari,0,.719,0,.439,.015,'y',32);
   L(g,ahsap,0,.899,0,0,1.02,0,.009);
   yildiz(g,sari,0,.964,0,.068);yildiz(g,sari,0,.964,0,.068).rotation.y=.5*PI;
   for(let j=0;j<3;j++){
     let a=TAU*j/3,x=.25*sin(a),z=.25*cos(a);
     L(g,sari,x,.121,z,x,.696,z,.01)
   }
 },(o,t,a)=>o.rotation.y=.153+t*(.48+1.56*a));
 for(let j=0;j<3;j++){
   const a=TAU*j/3;
   let cheval=par(p,.25*sin(a),.217,.25*cos(a),g=>{
    midilli(g,[beyaz,0xe8924f,0x8eeadc][j],[kiraz,kahve,deniz][j],[deniz,yesil,kirmizi][j])
   },(o,t,b)=>{o.rotation.y=a;o.position.y=.226+.061*sin(t*5+a)*b});
   cheval.rotation.y=a;cheval.scale.setScalar(.439)
 }
};
// 18. Küçük yolcunun sepeti balona dört ayrı halatla bağlanır.
modeller[18]=(r,par)=>{
 const h=par(r,0,.537,0,g=>{
  const alan=[[.097,-.169],[.117,-.143],[.162,-.094],[.215,-.013],[.25,.061],[.265,.129],[.271,.188],[.269,.238],[.251,.301],[.217,.353],[.169,.393],[.114,.418],[.056,.428],[.005,.43]];
  for(let j=0;j<10;j++){
    const geo=new T.LatheGeometry(alan.map(([r,y])=>new T.Vector2(r,y)),4,TAU*j/10,TAU/10);
    const at=geo.attributes.position;
    for(let k=0;k<at.count;k++){
      const w=1-.041*(1+cos(TAU*Math.floor(k/alan.length)/4))*.5;
      at.setXYZ(k,at.getX(k)*w,at.getY(k),at.getZ(k)*w)
    }
    geo.computeVertexNormals();geo.userData.temp=true;
    M(g,geo,[kiraz,sari,deniz,beyaz,yesil][j%5])
  }
  disk(g,sari,0,-.16,0,.121,.04,'y');
  E(g,sari,0,.429,0,.062,.021,.062);
  for(let i of [-1,1])for(let j of [-1,1])
   L(g,0x7f4634,.094*i,-.173,.079*j,.142*i,-.408,.069*j,.006);
   C(g,0xc77735,0,-.456,0,.179,.146,.141,16);
   for(let j=0;j<4;j++)halka(g,j===3?kahve:0xd69858,0,-.517+.042*j,0,.146+.011*j,.009,'y',18);
   kalp(g,kirmizi,0,-.451,.176,.046);
   E(g,beyaz,-.105,-.379,.161,.037,.031,.033);
   for(let j=-1;j<=1;j++)kucuk(g,0xffbf96,-.104+.016*j,-.384,.191,.003,.012,.004);
  },(o,t,a)=>{o.rotation.z=.122*sin(3.31*t)*a;o.rotation.y=.264*sin(4.47*t)*a;o.position.y=.552+.033*sin(t*5)*a});
  // Yavru sepetin arkasından başını çıkarır. Kabarık yanağı ve atkısı
  // ön kenarın üstünde, tutunan patisi sepetle aynı ritimde kalır.
  par(h,0,-.307,.11,g=>{
   const post=0xffa44e,iz=0xc6552e;
   E(g,0xdb3945,0,-.079,-.012,.119,.03,.068);
   E(g,0x0997a6,.026,-.089,.046,.074,.033,.034);
   E(g,post,0,.002,0,.133,.096,.085);
   for(let d of [-1,1]){
    L(g,post,.081*d,.045,0,.121*d,.121,.011,.045,.005);
    L(g,pembe,.093*d,.059,.026,.119*d,.101,.018,.023,.004);
    E(g,0xffce8b,.092*d,-.016,.016,.047,.041,.049);
    const face=G(g,.056*d,.012,.078);face.rotation.y=d*.25;
    goz(face,0,0,0,.022);
    E(g,beyaz,.024*d,-.022,.086,.039,.028,.015);
    E(g,0xff9b87,.088*d,-.013,.069,.021,.011,.008);
    for(let j=0;j<2;j++)L(g,kahve,.071*d,-.015-j*.014,.08,.145*d,-.003-j*.03,.086,.0026)
   }
   kucuk(g,0x4e2427,0,-.013,.097,.015,.011,.01);
   gul(g,0,-.036,.096,.023);
   for(let j=-1;j<=1;j++)kucuk(g,iz,.032*j,.073,.05,.009,.026,.014).rotation.x=-.519
  },(o,t,a)=>{o.position.y=-.303+.013*sin(t*5.46)*a;o.rotation.z=.116*cos(t*5.18)*a;o.rotation.y=.261+.111*sin(t*3.59)*a});
  par(h,.113,-.378,.173,g=>{
    L(g,0xffa44e,0,0,0,.014,-.021,.002,.025);
    E(g,beyaz,.017,-.026,.004,.035,.035,.029);
    E(g,pembe,.012,-.022,.032,.016,.013,.004);
    for(let j=-1;j<=1;j++)kucuk(g,0xff9581,.017+.013*j,-.044,.028,.005,.006,.003)
  },(o,t,a)=>o.rotation.z=-.383+.196*sin(6*t)*a)
};
// 19. Görüntü basan anı makinesi. Çerçeve gövdenin arkasından yukarı çıkar.
modeller[19]=(r,par)=>{
 const c=0x1598a3;
 let p=par(r,0,.262,0,g=>{
   B(g,c,0,0,0,.816,.493,.268,.084);
   B(g,beyaz,0,.147,0,.822,.218,.275,.071);
   B(g,lacivert,0,.26,-.019,.438,.071,.155,.031);
   B(g,0x6c3855,0,.284,-.018,.381,.031,.079,.012);
   B(g,0xe65159,-.275,.254,0,.126,.06,.114,.03);
   B(g,lacivert,-.264,.159,.138,.174,.102,.027,.013);
   B(g,su,-.264,.159,.151,.122,.066,.019,.008);
   B(g,kar,-.289,.173,.162,.044,.015,.008,.004);
   disk(g,kirmizi,.281,.16,.137,.051,.036);
   yildiz(g,beyaz,.282,.161,.16,.035);
   for(let j=0;j<4;j++)B(g,[kirmizi,sari,yesil,deniz][j],.215+.028*j,-.065,.136,.026,.265,.011,.005);
   disk(g,0x223759,-.042,-.023,.161,.211,.088,'z',32);
   halka(g,sari,-.042,-.023,.209,.174,.021,'z',28);
   disk(g,0x114064,-.042,-.023,.203,.158,.031,'z',26);
   disk(g,0x0b1b3d,-.042,-.023,.228,.127,.014,'z',24);
   disk(g,0x2bb5d6,-.044,-.018,.238,.094,.012,'z',24);
   yumurta(g,0x113656,-.044,-.019,.245,.077,.077,.016);
   E(g,kar,-.093,.044,.255,.035,.023,.011).rotation.z=.53;
   kucuk(g,su,.011,-.06,.261,.013)
 },(o,t,a)=>{o.rotation.set(.062,.234*sin(t*3.451)*a,-.089*cos(t*4)*a)});
 par(p,0,.28,-.019,g=>{
   B(g,beyaz,0,.144,0,.353,.313,.021,.01);
   B(g,su,0,.159,.019,.314,.244,.011,.005);
   disk(g,sari,.074,.216,.031,.043,.014);
   plaka(g,0x4282a0,[[-.155,.127],[-.109,.212],[-.018,.135],[.038,.181],[.155,.106],[.155,.04],[-.155,.04]],.011,.001).position.z=.031;
   E(g,yesil,-.068,.074,.041,.089,.034,.008);
   E(g,0x79ca59,.044,.066,.046,.111,.026,.009);
   kalp(g,kiraz,0,.147,.052,.054)
 },(o,t,a)=>{o.position.y=.26+.014*cos(t*4)-.307*a*(1-s(.066,.416,(t*.53)%1)+s(.815,.995,(t*.53)%1))});
 par(p,-.274,.184,.177,g=>yildiz(g,beyaz,0,0,0,.113), (o,t,a)=>{o.rotation.z=3*t;o.scale.setScalar(.001+a*pow(max(0,cos(t*3.33-.28)),14))})
};



// 20. Balina, iki kanatlı kuyruğu ve su fıskiyesi.
modeller[20]=(r,par)=>{
 const mavi=0x259eda,acik=0x9ce8fc;
 const b=par(r,0,.281,0,g=>{
  yumurta(g,mavi,.019,-.005,.003,.31,.245,.243);
  yumurta(g,0xe5fbff,.034,-.138,.058,.239,.136,.195);
  E(g,mavi,-.187,.018,-.038,.206,.143,.158);
  for(let d of [-1,1]){
    goz(g,.059+d*.115,.043,.224-d*.013,.032);
    yanak(g,.052+d*.161,.006,.21-d*.021,.034)
  }
  egri(g,lacivert,[[-.018,-.021,.243],[.03,-.051,.244],[.088,-.052,.242],[.152,-.013,.227]],.008);
  for(let j=0;j<4;j++){
    let u=(j-1.5)*.046;
    const v=y=>.057+.195*sqrt(1-(u/.239)**2-((y+.138)/.136)**2);
    egri(g,acik,[-.112,-.134,-.16,-.188,-.211,-.226].map(y=>[.034+u,y,v(y)]),.004,9)
  }
  E(g,0x137ea8,0,.227,0,.063,.027,.054)
 },(o,t,a)=>{o.rotation.z=.088*sin(5*t)*a;o.position.y=.286+.026*sin(t*4.133)*a});
 for(let d of [-1,1])par(b,.222*d,-.056,.075,g=>{
  E(g,mavi,d*.092,-.042,.012,.131,.052,.068).rotation.z=-d*.395
 },(o,t,a)=>o.rotation.z=d*(.05+.507*sin(7*t)*a));
 par(b,-.291,.035,-.106,g=>{
  egri(g,mavi,[[0,0,0],[-.103,.059,.01],[-.139,.137,.067]],.062);
  for(let d of [-1,1])E(g,mavi,-.142+.07*d,.163,.068,.109,.047,.056).rotation.z=.597*d
 },(o,t,a)=>o.rotation.z=-.268+.345*sin(t*5.134)*a);
 par(b,0,.243,0,g=>{
  for(let d of [-1,1])egri(g,su,[[0,0,0],[.022*d,.165,0],[.104*d,.222,0],[.17*d,.163,0]],.018);
  egri(g,0x45c5ff,[[0,0,-.01],[0,.144,-.016],[0,.287,-.025]],.024);
  kucuk(g,acik,0,.298,-.023,.029,.033,.027);
  for(let d of [-1,1]){
    E(g,su,d*.171,.15,0,.024,.037,.022).rotation.z=d*.197;
    kucuk(g,kar,d*.168,.158,.019,.007);
    kucuk(g,acik,d*.077,.111,.043,.017)
  }
 },(o,t,a)=>{o.scale.y=.63+.35*sin(t*5.134)*a;o.scale.x=.9+.094*a*sin(5.134*t)});
};
// 21. Çapraz dikişli trampet üzerinde iki çubuklu maymun.
modeller[21]=(r,par)=>{
 const post=0x974d34,tuy=0xffc580;
 let p=par(r,0,.224,0,g=>{
   E(g,post,0,.014,-.069,.171,.209,.156);
   E(g,kirmizi,0,.116,-.052,.168,.116,.135);
   kurdele(g,sari,0,.161,.106,.052);
   for(let d of [-1,1]){
     kucuk(g,post,d*.138,-.132,.032,.09,.105,.135);
     E(g,tuy,d*.148,-.146,.106,.082,.071,.058)
   }
   egri(g,post,[[.099,-.073,-.151],[.254,-.159,-.162],[.321,-.033,-.133],[.279,.024,-.104],[.242,-.005,-.102]],.021);
   const h=G(g,0,-.036,.213);h.rotation.x=.141;
   disk(h,kirmizi,0,0,0,.169,.192,'y');
   for(let j=0;j<14;j++){
    let a=j*TAU/14,u=(j+1)*TAU/14;
    L(h,sari,.167*sin(a),j%2?.085:-.085,.167*cos(a),.167*sin(u),j%2?-.085:.085,.167*cos(u),.008)
   }
   for(let d of [-1,1])disk(h,deniz,0,.098*d,0,.181,.029,'y');
   disk(h,beyaz,0,.111,0,.168,.011,'y')
 },(o,t,a)=>o.rotation.y=.219*sin(4.3*t)*a);
 par(p,0,.343,-.052,g=>{
   for(let d of [-1,1]){
    E(g,post,.183*d,.002,0,.087,.088,.042);
    E(g,pembe,d*.187,.003,.023,.062,.064,.025)
   }
   yumurta(g,post,0,.005,0,.197,.183,.161);
   for(let d of [-1,1]){
    E(g,tuy,.062*d,.023,.123,.091,.094,.038);
    goz(g,d*.062,.036,.161,.022);
    yanak(g,d*.102,.001,.154,.021)
   }
   E(g,tuy,0,-.05,.122,.124,.082,.06);
   kucuk(g,0x553033,0,-.01,.178,.019,.011,.009);
   gul(g,0,-.053,.183,.051);
   const k=G(g,-.049,.153,.01);k.rotation.z=.125;
   C(k,kirmizi,0,.056,0,.069,.082,.117);
   halka(k,sari,0,.015,0,.084,.009,'y',16);
   yildiz(k,sari,0,.069,.079,.03);
   E(k,sari,0,.124,0,.019)
 },(o,t,a)=>{o.rotation.z=.091*sin(t*7.3)*a;o.rotation.x=.106*a*sin(t*13.1)});
 for(let d of [-1,1]){
  let m=par(p,d*.144,.119,.005,g=>{
    L(g,post,0,0,0,d*.069,-.043,.117,.047,.043);
    E(g,tuy,d*.062,-.034,.122,.048,.047,.051);
    L(g,ahsap,.115*d,-.031,.056,-.085*d,-.035,.254,.009);
    E(g,sari,d*-.079,-.033,.251,.023)
  },(o,t,a)=>o.rotation.x=-.15-(.27+.24*a)*(1+sin(t*12.7+d*PI*.5))*.5);
  m.rotation.x=-.31
 }
};
// 22. İtfaiye aracının makarası, çıkıp inen merdiveni ve ikaz lambası.
modeller[22]=(r,par)=>{
 const c=0xe02b36,demir=0xd2e3f0;
 const ana=par(r,0,0,0,g=>{
   B(g,lacivert,0,.15,0,.922,.116,.32,.034);
   B(g,c,-.181,.292,0,.586,.254,.315,.026);
   B(g,c,.292,.337,0,.329,.357,.346,.046);
   B(g,0x22506d,.302,.423,0,.309,.143,.353,.032);
   B(g,c,.286,.498,0,.325,.045,.361,.022);
   B(g,beyaz,.283,.519,0,.344,.029,.37,.012);
   B(g,demir,.464,.19,0,.055,.048,.382,.014);
   B(g,lacivert,.457,.259,0,.023,.078,.168,.011);
   for(let j=-1;j<=1;j++)B(g,demir,.472,.259+j*.024,0,.009,.009,.148);
   for(let d of [-1,1]){
     let z=.166*d;
     B(g,c,.385,.43,.172*d,.021,.144,.025,.007);
     B(g,su,.341,.45,.179*d,.045,.012,.006).rotation.z=-.325;
     B(g,c,.447,.426,.131*d,.024,.151,.023,.008);
     disk(g,0xffdf75,.462,.29,d*.128,.034,.024,'x');
     B(g,beyaz,-.168,.208,z,.529,.041,.012);
     B(g,demir,-.325,.321,z,.224,.136,.022,.01);
     for(let j=0;j<4;j++)B(g,0x7d8d9f,-.325,.271+.031*j,.179*d,.211,.01,.008);
     disk(g,lacivert,-.08,.31,.169*d,.092,.029);
     for(let j=0;j<3;j++)halka(g,sari,-.08,.31,.183*d,.028+j*.021,.008,'z',16);
     disk(g,demir,-.08,.31,.199*d,.024,.012);
     yildiz(g,beyaz,.272,.282,.177*d,.058).rotation.y=d>0?0:PI
   }
   disk(g,lacivert,-.056,.435,0,.095,.052,'y');
   B(g,lacivert,.288,.552,0,.144,.04,.11,.015);
   E(g,su,.289,.569,0,.054,.045,.041)
 },(o,t,a)=>o.rotation.y=-.358+.142*sin(3.69*t)*a);
 ana.rotation.y=-.358;
 for(let d of [-1,1])for(let x of [-.312,.301])teker(par,ana,x,.111,d*.158,.112);
 par(ana,-.056,.47,0,g=>{
  for(let d of [-1,1])B(g,demir,-.212,0,d*.077,.569,.039,.029,.012);
  for(let j=0;j<8;j++)B(g,beyaz,.031-.071*j,0,0,.015,.023,.143,.006);
  disk(g,sari,0,0,0,.039,.213)
 },(o,t,a)=>o.rotation.z=-.032-(.48+.45*sin(4.31*t))*a);
 par(ana,.287,.609,0,g=>yildiz(g,su,0,0,0,.097),(o,t,a)=>{o.rotation.z=t*4;o.scale.setScalar(.035+.743*a*pow(max(0,sin(t*12)),2))})
};
// 23. Dokuz ayrı gözlü yelpaze, kanatlar ve üçlü tepelik.
modeller[23]=(r,par)=>{
 const govde=par(r,0,.056,0,g=>{
   E(g,0x0b6999,0,.158,0,.142,.149,.126);
   E(g,0x2473bb,0,.266,.013,.094,.16,.092);
   E(g,su,0,.153,.068,.085,.094,.067);
   for(let d of [-1,1]){
    E(g,0x0ba99c,d*.122,.162,.014,.049,.109,.061).rotation.z=.251*d;
    L(g,bal,d*.06,.062,0,d*.063,-.013,.012,.019);
    E(g,sari,d*.063,-.013,.012,.055,.031,.062)
   }
 },(o,t,a)=>o.rotation.z=.06*a*sin(4.14*t));
 par(govde,0,.398,.027,g=>{
  E(g,deniz,0,0,0,.123,.108,.109);
  for(let d of [-1,1]){
    E(g,beyaz,d*.051,.003,.087,.04,.043,.021);
    goz(g,d*.049,.006,.108,.017);
    yanak(g,d*.078,-.023,.089,.016)
  }
  E(g,bal,0,-.023,.111,.032,.016,.037);
  E(g,sari,0,-.015,.119,.033,.018,.039);
  for(let j=-1;j<2;j++){
   L(g,lacivert,0,.077,0,.043*j,.163-.011*abs(j),0,.006);
   E(g,j?yesil:sari,.044*j,.165-.011*abs(j),0,.018)
  }
 },(o,t,a)=>{o.rotation.z=.166*sin(t*4.4)*a;o.rotation.y=.291*cos(t*3.76)});
 for(let j=-4;j<=4;j++){
   const h=par(govde,0,.119,-.106-.016*abs(j),g=>{
    let y=.44-.014*abs(j);
    E(g,j%2?0x137b73:0x149e8d,0,y*.56,0,.088,.252,.023);
    L(g,0x80d572,0,.057,.022,0,y-.08,.021,.005);
    for(let d of [-1,1])for(let k=0;k<3;k++)
      L(g,0x44c38a,0,.147+.048*k,.023,d*.051,.218+.046*k,.021,.005);
    E(g,0x6ddc72,0,y-.036,.012,.071,.089,.021);
    E(g,sari,0,y-.019,.024,.054,.067,.022);
    E(g,0x085a9d,0,y-.01,.036,.043,.05,.014);
    kucuk(g,su,0,y+.001,.048,.023,.027,.009)
   },(o,t,a)=>o.rotation.z=-j*(.342-.115*a*(.5+.5*sin(4.27*t)))+.032*sin(t*9+j)*a);
   h.rotation.z=-j*.341
 }
};
// 24. Altın kızağın minik çanları ve hediye dolu arka selesi.
modeller[24]=(r,par)=>{
 const p=par(r,0,.042,0,g=>{
   const bordo=0xa61239;
   B(g,0xc35422,-.034,.183,0,.677,.07,.364,.031);
   B(g,kirmizi,-.336,.355,0,.069,.351,.386,.025).rotation.z=.309;
   B(g,bordo,-.013,.24,0,.619,.077,.331,.029);
   const yan=[[-.348,.174],[.312,.174],[.34,.273],[.38,.364],[.306,.392],[.227,.341],[.169,.306],[.062,.294],[-.108,.333],[-.319,.481],[-.421,.487],[-.411,.416]];
   for(let d of [-1,1]){
     let h=G(g,0,0,d*.176);
     plaka(h,kirmizi,yan,.033,.009);
     egri(h,sari,yan.slice(2).map(([x,y])=>[x,y,0]),.019,26);
     egri(h,sari,[[-.43,.037,0],[-.322,.013,0],[.231,.013,0],[.395,.041,0],[.469,.142,0],[.417,.196,0],[.382,.155,0]],.023,20);
     E(h,sari,.382,.155,0,.031);
     for(let u of [-1,1]){
       L(h,sari,u*.242,.022,0,u*.179,.18,0,.019);
       L(h,sari,u*.097,.022,0,u*.155,.184,0,.011)
     }
     L(h,sari,-.36,.177,0,.332,.177,0,.019);
     let z=d*.036;
     egri(h,beyaz,[[-.333,.398,z],[-.231,.319,z],[-.117,.245,z],[.125,.243,z],[.219,.26,z]],.008);
     for(let j of [-1,0,1])yildiz(h,sari,j*.187-.04,.263+(j===-1?.066:.004),z+d*.014,j===0?.061:.037).rotation.y=d>0?0:PI
   }
   isaret(g,-.207,.441,0,.178,.32,.203,yesil);
   isaret(g,-.013,.382,0,.196,.234,.204,kiraz);
   isaret(g,.172,.402,0,.138,.254,.149,deniz);
   isaret(g,-.044,.582,0,.152,.135,.152,kirmizi)
 },(o,t,a)=>{o.rotation.set(.058*sin(t*4),-.353+.198*a*cos(t*3.417),.102*sin(t*5.676)*a,'YXZ');o.position.y=.104+.062*a*sin(5.676*t)});
 p.rotation.y=-.353;
 for(let j of [-1,1])par(p,.31,.372,j*.18,g=>{
   L(g,ahsap,0,0,0,.038,-.076,0,.005);
   E(g,sari,.038,-.087,0,.038);
   halka(g,ahsap,.038,-.087,0,.036,.004,'y',12);
   kucuk(g,beyaz,.026,-.075,.033,.008)
 },(o,t,a)=>o.rotation.z=a*.428*sin(8.5*t+j*.256));
 for(let j=0;j<3;j++)par(p,-.432,.33+.107*j,0,g=>yildiz(g,j===1?sari:beyaz,0,0,0,.032),(o,t,a)=>{
   let u=(j/3+t*1.47)%1;
   o.position.x=-.356-.193*u;o.position.y=.299+.26*u+.053*sin(3*t+j);
   o.rotation.z=t*6+j;o.scale.setScalar(.079+a*sin(u*PI))
 })
};


})(Kar);
