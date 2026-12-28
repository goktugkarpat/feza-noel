/* Beş kalbin yanında. Hediyesini almış çocukları dönüş yolunda kısa bir
   süreliğine ödünç alırız. Harici saat, kopya karakter veya sahne ışığı yok. */
(function(W,K){
'use strict';
const {V,PI,s,clamp,group,star,box,stick,light,bake}=K,{sin,cos,max}=Math;

// Küçük çocuklara uzaktan gösterilebilecek, yazısız bir kış kartı.
function kart(g,renk){
 const a=0xffeeb9;
 box(g,renk,0,0,0,.477,.307,.036,.019,'light');
 box(g,a,0,0,.021,.449,.272,.014,.012,'light');
 box(g,0x3062ae,0,.014,.03,.427,.221,.012,.009,'light');
 box(g,0xfff9e0,0,-.076,.038,.434,.052,.011,.007,'light');
 box(g,0xffb33c,.054,-.019,.046,.108,.084,.018,.007,'light');
 for(let r of [-1,1])box(g,0xd01843,.054+.041*r,.046,.051,.129,.029,.021,.006,'light').rotation.z=-.596*r;
 box(g,0x923449,.074,-.036,.057,.035,.057,.019,.004,'light');
 box(g,0xfffbe1,.022,-.006,.058,.031,.034,.01,.005,'light');
 for(let j=0;j<3;j++){
   const z=.047+j*.003,dx=.059-.011*j,dy=.001+.032*j;
   for(let r of [-1,1])stick(g,0x0cc58b,-.12,dy,z,-.12+r*dx,dy-.047,z,.014,.018,'light')
 }
 star(g,0xffe157,-.12,.079,.07,.036);
 star(g,0xffeda8,.153,.072,.066,.023);
 bake(g,{cast:false,receive:false})
}
function asa(g,renk){
 const yuk=.214;
 stick(g,0xffda71,0,-.038,0,0,yuk,0,.015,.015,'light');
 for(let j=0;j<4;j++)stick(g,renk,0,.041+j*.032,0,0,.06+j*.032,0,.016,.016,'light');
 star(g,renk,0,yuk,0,.149);
 star(g,0xffda42,0,yuk,.026,.119);
 star(g,0xfff8af,0,yuk,.05,.079);
 bake(g,{cast:false,receive:false});
 return light(g,0xffdf6f,0,yuk,.064,.566,.58)
}
// Her çocuğun evdeki son pozu, göz kırpması, montu ve gölgesiyle saklanır.
// Tekrar oyna veya yeni deneme bu sahnenin ortasında kesilse de geri verilir.
function sakla(k){
 const cocuk=k.root,yer=k.shade,parca=[];
 cocuk.traverse(o=>parca.push(o));parca.push(yer);
 const veri=new Float64Array(parca.length*12),palto=cocuk.getObjectByName('gövde'),
  hedef=palto?.morphTargetInfluences,eski=hedef?.slice(),koyu=yer.material.opacity;
 for(let j=0;j<parca.length;j++){
   const o=parca[j],p=j*12;
   o.position.toArray(veri,p);o.quaternion.toArray(veri,p+3);
   o.scale.toArray(veri,p+7);veri[p+10]=o.visible?1:0;veri[p+11]=o.castShadow?1:0;o.castShadow=false
 }
 return function(){
   for(let j=0;j<parca.length;j++){
     const o=parca[j],p=j*12;
     o.position.fromArray(veri,p);o.quaternion.fromArray(veri,p+3);
     o.scale.fromArray(veri,p+7);o.visible=!!veri[p+10];o.castShadow=!!veri[p+11]
   }
   if(hedef)for(let j=0;j<hedef.length;j++)hedef[j]=eski[j];
   yer.material.opacity=koyu
 }
}
W.NoelUgurla=function(scene,kidAt,fx){
 const {son:ev,z}=W.NoelHarita,ana=group(scene),v=V(),w=V();
 ana.name='Kardan teşekkür';ana.visible=false;
 // Direklerin basıldığı noktalar NoelAlay ile aynı. Dizilim 1, 2, 1, 1, 2.
 const iz=[
   [0,0,-1.016,.664,0,0xff3a54],
   [1,6,-1.121,.692,1,0xff5f9a],
   [1,9,.912,.4,0,0x227ece],
   [2,14,.912,.58,0,0xf22c47],
   [3,15,1.112,.53,1,0x099589],
   [4,20,-.867,.011,0,0xff3049],
   [4,23,1.298,-.244,1,0xe82a51]
 ].map(([yol,id,dx,dz,resim,renk],j)=>{
   const x=ev-34.81+5.783*yol,yer=group(ana),on=id===0||id===14||id===20;
   yer.name=resim?'Kış kartı':'Yıldız çubuğu';yer.visible=false;
   return {yol,id,xx:x+dx,on,zz:on?z(x)+1.494:z(x)-2.172+dz,yan:dx<0?-1:1,yer,resim,renk,
     nesne:null,koru:null,yanis:-1,faz:j*1.214,oyun:{}}
 });
 let is=0,dar=true,genis=false;
 function birak(a){
   if(a.koru){a.koru();a.koru=null;a.nesne=null}
   a.yer.visible=false;a.yanis=-1
 }
 function exit(){
   if(!ana.visible)return;
   for(let a of iz)birak(a);
   ana.visible=false
 }
 function tick(time,p){
   if(!p.aktif||p.t>11.84){exit();return}
   const {x,t}=p;
   if(!ana.visible){
     dar=innerWidth<1.47*innerHeight;
     genis=innerWidth>1.84*innerHeight
   }
   ana.visible=true;
   // Girişte ilk çocuk akışa girene kadar kalıpları birer birer hazırla.
   if(is<iz.length&&t>.096*is){
     const h=iz[is++];
     if(h.resim)kart(h.yer,h.renk);else h.parlak=asa(h.yer,h.renk)
   }
   let count=0;
   for(let a of iz){
     const d=x-a.xx;
     // Geniş ekranda daha çok sokak görünür. Kenarlarında
     // aniden belirip kaybolmasınlar diye her mahalleden bir çocuk seç.
     const once=dar?7.575:!genis?9.734:a.id===20?9.065:10.334,
       sonra=dar?9.735:!genis?12.63:a.on?13.938:17.39;
     if(d< -once||d>sonra||(!dar&&(a.id===9||a.id===23))||count>=4){birak(a);continue}
     count++;
     if(!a.koru){
       a.nesne=kidAt(a.id);a.koru=sakla(a.nesne);
       a.nesne.root.visible=a.nesne.shade.visible=a.yer.visible=true
     }
     const {nesne:k,oyun:o,yan:u,yer:g,xx,zz}=a,an=t+a.faz,
       alkis=s(-8.46,-5.82,d)*(1-s(7.4,9.24,d)),
       sevin=s(-7.42,-5.16,d)*(1-s(5.886,8.06,d)),
       bak=Math.atan2(.562*d+.434,max(1.715,z(x)-zz)),
       ziplama=sevin*(.615+.235*cos(5.591*an));
     k.root.position.set(xx,.028,zz);k.root.rotation.y=.657*bak;
     if(a.on)k.root.rotation.y=-PI-.766*bak;
     k.shade.position.set(xx,.027,zz);k.shade.material.opacity=.539-.184*ziplama;
     o.bakX=clamp(.612*bak,-.863,.863);if(a.on)o.bakX*=-1;
     o.bakY=.512+.322*sevin;o.sevin=ziplama;
     if(a.resim)o.al=.98;
     else{o.elSalla=u<0?.229+.675*alkis:0;o.solSalla=u>0?.234+.657*alkis:0}
     k.tick(time,o);
     if(a.resim){
       k.sol.getWorldPosition(v);k.sag.getWorldPosition(w);v.lerp(w,.5);
       g.position.set(v.x,v.y+.034,v.z+.035);
       g.rotation.set(-.104,.406*bak,.076*sin(6.93*an),'YXZ')
     }else{
       (u<0?k.sag:k.sol).getWorldPosition(v);v.z+=.047;
       g.position.copy(v);g.rotation.set(0,.217*bak,u*(a.on?1:-1)*(.388+.198*sin(an*8.5)),'YXZ');
       const b=.616+.317*alkis+.085*sin(an*9.764);g.scale.setScalar(b);
       if(a.parlak){
         a.parlak.material.opacity=.454+.287*alkis;
         if(fx&&sevin>.82&&t-a.yanis>.335){
           a.yanis=t;a.parlak.getWorldPosition(w);
           fx.dot(w.x,w.y,w.z,.207*u,.471,.095,.306,.067,0xffe17a,0,.814)
         }
       }
     }
   }
 }
 return {tick,exit}
}
})(window,Kar);
