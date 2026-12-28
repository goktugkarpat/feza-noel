/* Anı rafı. Tek bir oyuncağı tanıdığı hareketleriyle geçici olarak sergiler.
   Rota ile aynı kalıp, aynı menteşeler, aynı hareket saati kullanılır. */
(function(W,K){
'use strict';
const {group,s,PI}=K,{sin}=Math;
// Oturma açısı, ölçek, merkez sapması (X,Z), taban payı, gezinme açısı.
// En geniş hareketler açılan kitap, uçağın tonosu ve yükselen su sütunu.
const ayar=[
  [.027,2.44,-.021,0,0,.152],   // Tarçın
  [-.128,2.795,-.056,0,0,.152],  // Arabacık
  [.097,2.671,0,0,.014,.152],    // Top
  [-.066,2.094,0,.014,.003,.137],
  [-1.212,2.84,-.019,.031,0,.11],   // Pırpır
  [-.034,2.785,-.015,.012,0,.152],
  [-.14,2.629,0,.004,0,.152],
  [.095,2.257,0,0,0,.126],
  [.083,2.339,.013,-.003,0,.132],
  [.075,2.625,0,0,0,.15],
  [-.181,2.965,0,0,0,.104],
  [.07,2.77,.006,0,0,.152],
  [-.149,2.402,.004,0,0,.144],
  [.05,2.415,-.015,0,0,.152],
  [-.024,3.128,.047,-.035,-.004,.134],
  [.01,2.552,0,-.057,0,.135],
  [.142,2.512,.028,.019,0,.136],
  [-.073,2.614,0,0,0,.152],
  [.083,2.411,0,0,.002,.142],
  [.05,2.267,-.009,-.025,0,.146],
  [-.316,2.699,.007,.013,0,.124],
  [.056,2.68,-.002,-.012,0,.152],
  [-.122,2.837,.013,.007,0,.15],
  [.03,3.278,0,-.016,0,.105],
  [-.031,2.496,-.065,0,.001,.131]
];
// Zıpladıkları anda bir adım geriye, hareket tamamlanırken yine öne.
// Uçağın ters dönen kanadına bütün açıları boyunca yer kalsın.
const alan={2:.127,4:.304,8:.081,14:.081,15:.067,18:.091,20:.109,24:.049};
// Müdahale edilen yerel pozların yanı sıra üst grubun sırası da geri gelir.
function odunc(oyuncak){
 const o=oyuncak.root,eski=o.parent,yer=eski?eski.children.indexOf(o):-1,
  saat=oyuncak.yerImi?.(),parcalar=[];
 o.traverse(n=>parcalar.push([n,n.position.clone(),n.quaternion.clone(),n.rotation.clone(),n.scale.clone(),n.visible]));
 return ()=>{
   o.removeFromParent();
   for(const [n,p,q,r,b,v] of parcalar){
     n.position.copy(p);n.rotation.copy(r);n.scale.copy(b);n.visible=v;
     if(!n.quaternion.equals(q))n.quaternion.copy(q)
   }
   if(saat)saat();
   if(eski){
     eski.add(o);
     if(yer>=0&&yer<eski.children.length-1)eski.children.splice(yer,0,eski.children.pop())
   }
   o.updateWorldMatrix(true,true)
 }
}
W.NoelSergi=function(i,oyuncak){
 const no=(Math.floor(+i||0)%25+25)%25,[aci,boy,x,z,dy,sal]=ayar[no],
  ad=oyuncak.ad||oyuncak.root.name,root=group(),sehpa=group(root),don=group(sehpa),
  model=oyuncak.root,iade=odunc(oyuncak),durum={sevinc:.863,oyna:-1};
 root.name='Hatıra • '+ad;
 don.add(model);model.position.set(0,0,0);model.rotation.set(0,0,0);
 model.scale.setScalar(1);model.visible=true;
 let varMi=true,bas=-9,son=-9,girdi=-9,sirada=false;
 // Peş peşe dokunuşlar sesi ve parıltıyı hemen verir. Bir dönüşü
 // kesmeyiz. Yalnız son 300 ms içinde, en çok bir tekrarı öne alırız.
 function an(t,yas){
   if(yas<0||!Number.isFinite(yas)){
     bas=son=girdi=-9;sirada=false;return -1
   }
   const dt=t-son,yeni=t-yas;
   if(sirada&&t>=bas+.83){bas+=.83;sirada=false}
   if(dt<0||dt>.18||girdi<0||Math.abs(yas-girdi-dt)>.032){
     if(dt>=0&&dt<=.18&&yas<girdi-.149&&yeni>=bas&&yeni<bas+.83){
       if(yeni-bas>.53)sirada=true
     }else{bas=yeni;sirada=false}
   }
   son=t;girdi=yas;
   const u=t-bas;return u>=0&&u<.83?u:-1
 }
 function tick(t=0,oynaYas=-1){
  if(!varMi)return;
  const yas=an(t,oynaYas),
   u=yas<0?0:yas/.83,guclu=sin(PI*u)**2,
   derinlik=(alan[no]||0)*s(0,.169,u)*(1-s(.797,1,u)),
   k=boy*(1-derinlik);
  don.rotation.y=aci+sal*sin(t*1.321)+.083*guclu;
  sehpa.position.set(-x*k,dy*k,-z*k);sehpa.scale.setScalar(k);
  durum.oyna=yas;oyuncak.tick(t,durum);
  // Sallanan atın kavisli kızağının üzerinde yuvarlanmasına izin ver.
  if(no===10){
   const alt=model.children[0],eksen=alt.children[0];
   model.position.x=-.687*alt.scale.x*sin(eksen.rotation.z)
  }
 }
 function birak(){if(varMi){varMi=false;iade();root.removeFromParent();root.visible=false}}
 tick();
 return {root,tick,birak,ad}
}
})(window,Kar);
