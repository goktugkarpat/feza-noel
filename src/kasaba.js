/* Kent biriminde ilerliyorken sağa doğru artan yol koordinatları. */
'use strict';
window.NoelHarita=(()=>{
 const {mix,s}=Kar,{sin,cos}=Math;
 const mahalle=['Çamlı Sokak','Kurabiye Pazarı','Buzlu İskele','Oyuncak Tepesi','Işık Meydanı'];
 // İlk üç sokak sürüş için onar kapıya uzadı. KAY[d]: d. sokaktan sonraki aralığın ilk haritaya göre ötelenmesi.
 // Aralık sahneleri (çan, kurabiye, göl) yolun ilk kıvrımına göre çizildi; o kıvrımlar aynen korunur.
 const UZUN=3,ARA=127.5,KAY=[0,1,2,3,4].map(d=>ARA*Math.min(d+1,UZUN)),
  ilk=[0,1,2,3,4].map(d=>25.5+199.5*d+(d?KAY[d-1]:0)),z0=x=>1.42*sin(x*.041)+1.21*sin(x*.107)+.62*sin(x*.18),
  z=x=>{let v=z0(x);for(let d=0;d<UZUN;d++){const k=s(ilk[d]+70.5,ilk[d]+179.5,x);if(k<=0)break;v=mix(v,z0(x-KAY[d]),k)}return v},yon=x=>-Math.atan((z(x+4)-z(x))/4);
 const yer=[],oz=['posta','firin','saat','oyuncak','muzik'];
 for(let i=0;i<25;i++){
  const d=Math.floor(i/5),j=i%5,x=ilk[d]+(d<UZUN?2*j+1:j)*25.5;
  yer.push({i,d,j,x,z:z(x),ozel:j===3?oz[d]:undefined,ad:mahalle[d]})
 }
 const son=yer[24].x+43;
 // Uzun sokakların onar kapısı: aralarda beşer yeni ev (no 25 ve sonrası).
 const duraklar=Array.from({length:UZUN},(_,d)=>Array.from({length:10},(_,i)=>({d,x:ilk[d]+i*25.5,no:i%2?5*d+(i-1)/2:25+5*d+i/2})));
 // Uzak kasabalar arasında hep 60 birim: sokağın uzunluğu ufku açmasın.
 const orta=ilk.map((v,d)=>(v+yer[5*d+4].x)/2),ufuk=x=>{let i=0;while(i<3&&x>orta[i+1])i++;return 60*(i+(x-orta[i])/(orta[i+1]-orta[i]))};
 function district(x){let d=0;for(let i=4;i<24;i+=5)d+=s(yer[i].x+14,ilk[(i+1)/5]-22,x);return d}
 return {yer,z,yon,mahalle,son,district,duraklar,KAY,ilk,ufuk}
})();
window.NoelKasaba=function(scene){
 const {T,C,V,TU,PI,s,seed,group,mix,mesh,box,cylinder,ball,stick,gNub,gBall,light,star,bake,ribbon,canvasTexture,patch}=Kar,{sin,cos,abs,max,min,pow}=Math;
 const {yer,z,yon,mahalle,son,district}=NoelHarita,D=NoelDekor;
 const gifts=[],ara=[],evler=[],evArsiv=new Map(),cisim=[],kamlar=[],R=seed(556010),zemin=group(scene);
 const roadAt=D.road(zemin,z,son);
 const bank=[D.fir(0),D.fir(1),D.fir(2),D.fir(3),D.fir(4,1),D.lamp(),D.snowman(),D.fence(),D.drifts(1),D.drifts(2)];
 function on(x,ob,far=24){cisim.push({x,ob,far});return ob}
 function kopya(n,x,y,q,boy=1,rot=0,far=24){
    let g=bank[n].clone();zemin.add(g);g.position.set(x,y,z(x)+q);g.scale.setScalar(boy);g.rotation.y=rot;
    if(q<-11||q>4)for(let k of g.children){k.castShadow=false;k.receiveShadow=false}
    if(n===5){light(g,0xffb336,0,2.66,.12,2.33,.68);patch(g,0xff9513,0,.028,.29,4.83,3,.5,'glow')}
    if(n===4){light(g,0xffae26,0,4.901,.14,2.09,.8)}
    return on(x,g,far)
 }
 function oy(x,n,d,oz){
  const floor=z(x),q=oz==='feza'?-5.95:-6.45-.55*sin(x),a=oz==='feza'?.055:-.08-.057*sin(x*.7);
  let g=group(zemin,x,0,floor+q);g.rotation.y=a;
  let front=group(g);
  patch(front,0x343373,0,.015,.14,9,4,.52);
  const pas=patch(front,0xffb447,0,.025,1.17,5.85,3.66,.39,'glow');
  for(let j=-1;j<=1;j+=2)patch(front,0xff983c,j*1.97,.024,.25,3,2.1,.19,'glow');
  // Ön çamın konumunu yolun kıvrımına göre değil, kapıya göre sabitle.
  const right=oz?5.91:5.45;
  kopya(4,x+right,0,q+1.17+floor-z(x+right),.83+R()*.32,.02);
  kopya(5,x-3.17,0,-3.29,.91);
  kopya(8+n%2,x-4.52,0,-3.93,1.07);
  kopya(7,x-4.68,0,-4.49);
  if(n%3===0||n===-1)kopya(6,x+2.86,0,-3.86,.88,-.34);
  else kopya(7,x+3.7,0,-4.48,.89);
  kopya(9,x+5.49,0,-4.17);
  let rec={g,x,z:floor+q,a,n,d,oz,ac:0,neseli:0,pas,ready:false,front,ev:null};
  evler.push(rec);
  if(n>=0&&n<25)gifts[n]=rec;else if(n>=25)ara[n-25]=rec;
  return rec
 }
 function create(h){
   if(h.ev)return;
   const ev=h.ev=NoelEv(Math.max(0,h.n),h.d,h.oz);h.g.add(ev.root);
   ev.tick(0,{ac:0,isik:1,neseli:0,saat:0});h.ready=true
 }
 const house=oy(0,-1,0,'feza');
 for(let v of yer)oy(v.x,v.i,v.d,v.ozel);
 for(let v of NoelHarita.duraklar.flat())if(v.no>=25)oy(v.x,v.no,v.d);
 const home=oy(son,-2,4,'feza');
 const merkezler=[],simgeler=[];
 for(let i=0;i<5;i++){
  const xx=yer[5*i+1].x+12.6,g=group(zemin,xx,0,z(xx)-7.16);
  let a={x:xx,i,g,simge:null,say:0};
  merkezler.push(a);
  patch(g,0x132450,0,.021,0,10,6.8,.72);
  patch(g,[0xffb135,0xfa6059,0x37cef9,0xeca128,0xffba5e][i],0,.022,1.4,9.88,7,.46,"glow")
 }
 function landmark(t,x,deltaSec,pay){
   for(let a of merkezler){
     a.g.visible=abs(x-a.x)<38+pay;
     if(abs(x-a.x)<63&&!a.simge&&window.NoelSimge){
       a.simge=NoelSimge(a.i);a.g.add(a.simge.root)
     }
     if(!a.simge||!a.g.visible)continue;
     a.say=max(0,a.say-deltaSec);
     const h=1-s(5,12,abs(a.x-x-2.1));
     a.simge.tick(t,{saat:min(1,x/son),neseli:max(s(0,1.1,a.say),h*.73),vurus:a.vurus||0,son:a.son??99,yol:x-a.x,u:Kar.clamp((x-a.x+15)*.05)})
   }
 }
 const all=evler.slice().sort((a,b)=>a.x-b.x);
 for(let i=0;i<all.length-1;i++){
   let from=all[i],to=all[i+1],gap=to.x-from.x;
   for(let j=from.x+7.8;j<to.x-5.58;j+=2.86+R()*1.6){
    if(gap>73&&j-from.x>9&&to.x-j>14||merkezler.some(o=>abs(o.x-j)<4.48))continue;
    let r=.47+R()*.86;
    kopya(R()<.22?4:~~(R()*4),j,0,-4.3-R()*2.35,r,(R()-.5)*.7);
    if(R()<.55)kopya(8,j+.72,0,-3.38,1.11);
   }
   for(let j=from.x+8.65;j<to.x-7;j+=10.42){
    if(gap>73&&j-from.x>9&&to.x-j>14)continue;
    let n=i+~~j;
    if(n%3)kopya(7,j+.3,0,-3.6,.91);
    kopya(5,j-1.41,0,-3.35,.83+R()*.24);
    if(n%3===2)kopya(6,j-2.25,0,-3.66,.68,.41);
   }
 }
 // Çamların kar tutmuş etekleri çatılara değmesin. Sadece çakıştığı yerde
 // ağaç sırasını geriye al. Tohumdaki sıra ve evlerin konumları korunur.
 function arkaCam(g){
   const p=g.position,r=1.88*g.scale.x,geride=p.z;
   for(const h of evler)if(abs(h.x-p.x)<(h.oz?4.34:3.91)+r){
     const derinlik=h.oz==='muzik'?7.51:h.oz?6.29:5.74;
     p.z=min(p.z,h.z-derinlik-r)
   }
   for(const a of merkezler)if(abs(a.x-p.x)<3.41+r)p.z=min(p.z,a.g.position.z-2.32-r);
   if(p.z<geride&&p.z<z(p.x)-11)for(const k of g.children){k.castShadow=false;k.receiveShadow=false}
 }
 for(let j=-55;j<son+64;j+=2.8+R()*1.7){
   const gap=yer.find(e=>e.j===4&&e.i!==24&&j-e.x>3.6&&j-e.x<90);
   if(gap&&gap.d>=2||gap&&R()<.66)continue;
   let b=.74+R()*.85;arkaCam(kopya(~~(R()*4),j,-.082,-12-R()*5,b,R()*1.4,43));
   if(!gap&&R()<.62)arkaCam(kopya(~~(R()*4),j+1.7,-.07,-9-R()*3.1,.86+R()*1.11,R()*2,34))
 }
 const front=NoelCamlik(scene);
 for(let j=-12;j<=-4;j+=3.35)kopya(j===-12?4:2,j,0,-4.44,1.13);
 // Uzak kasaba, evlerin üçte biri hızla kayar.
 const city=[];
 for(let i=-1;i<=5;i++){
   const mod=NoelSiluet(Math.min(4,Math.max(i,0)));scene.add(mod.root);city.push({mod,i})
 }
 let once=0;
 function tick(t,x,active=-1,flight=0,oran=1.43){
   // Geniş kadrajda özellikle yaklaşım ve dönüşte iki kenar da daha uzun görünür.
   // iPad yatay ve dikey kadrajında mevcut görünürlük bütçesini koru.
   const pay=max(0,min(25,(oran-1.51)*13)),uzakPay=pay*2.14;
   front.tick(t,x,flight);roadAt(x);landmark(t,x,min(.09,t-once),pay);once=t;
   let d=district(x);let built=0;
   for(let pair of city){
     const {mod,i}=pair,u=60*i-NoelHarita.ufuk(x);
     mod.root.visible=abs(u)<108;
     if(!mod.root.visible)continue;
     mod.root.position.set(x+u,-1.4,-25);
     mod.tick(t,{saat:min(1,x/son)})
   }
   for(let j=0;j<cisim.length;j++){
     const o=cisim[j],dx=o.x-x;
     o.ob.visible=dx<o.far+flight*16+pay&&dx>-(o.far*.92+flight*12+(o.far>=34?uzakPay:pay));
   }
   for(let h of evler){
    h.g.visible=abs(x-h.x)<32+flight*19+pay;
    if(h.ev?.dispose&&h.n>=0&&abs(x-h.x)>98&&h.n!==active){
      h.g.remove(h.ev.root);h.ev.dispose();h.ev=null;h.ready=false
    }
    if(!h.ev&&abs(x-h.x)<72+flight*20&&built===0){create(h);built++}
    if(!h.g.visible||!h.ev)continue;
    let ac=h.ac||0,neseli=h.neseli||0;
    h.ev.tick(t,{ac,neseli,isik:.94,saat:s(0,son,x)});
    h.pas.material.opacity=.39+ac*.44;
   }
 }
 create(house);create(gifts[0]);
 return {house,home,merkezler,gifts,ara,evler,tick,kopya,zemin,bank,create}
};
