/* Fezan Noel • Kokina kıyısı. Kızak güzergâhına dik kesitler ve
   kardan yarı çıkan dallar. Yol boyunca sadece altı şerit bellekte. */
(function(W){
'use strict';
W.NoelCamlik=function(scene){
 const T=W.THREE,{son,district,z}=W.NoelHarita,{s}=W.Kar;
 const {sin,cos,abs,min,max,floor,atan2}=Math;
 const root=new T.Group();root.name='Kokina kıyısı';scene.add(root);
 const mal=new T.MeshLambertMaterial({vertexColors:true});
 // Yumuşak kar taneleri ve yüzeye basılmış parlak izler. Tek küçük
 // harita altı şeridin hepsinde aynı koordinat tamponunu kullanır.
 const BOY=12,ADIM=48;
 function kiragi(){
   const w=176,h=96,p=new Uint8Array(w*h*4),R=W.Kar.seed(1343);
   for(let j=0,k=0;j<h;j++)for(let i=0;i<w;i++,k+=4){
     const kar=1-s(7,31,j);
     const a=(220+R()*6-12*R()**14)*(1-kar)+255*kar;
     p[k]=p[k+1]=p[k+2]=a;p[k+3]=255
   }
   function nokta(x,y,b){
     let k=4*(y*w+(x+w)%w);p[k]=p[k+1]=p[k+2]=b
   }
   for(let i=0;i<218;i++){
     const x=floor(w*R()),y=21+floor((h-26)*R()),b=R()<.33?201:253;
     nokta(x,y,b);if(i%4===0)nokta(x+1,y,b);
     if(i%11===0){nokta(x-1,y,b);nokta(x,y+1,b);nokta(x,y-1,b)}
   }
   const d=new T.DataTexture(p,w,h);
   d.wrapS=T.RepeatWrapping;d.magFilter=T.LinearFilter;d.minFilter=T.LinearMipmapLinearFilter;
   d.generateMipmaps=true;d.needsUpdate=true;return d
 }
 const pudra=new T.MeshLambertMaterial({vertexColors:true,map:kiragi()});
 // Pistin yanından önce buz gölgesine, sonra iki ayrı yumuşak tepeye.
 // q, ana bel, ikinci bel, kırağı rengi. q yönü seyirciye doğrudur.
 const en=[
  [0,-.18,.00,0x829ad8],[.07,.11,.00,0x8fa8e5],[.16,.44,.00,0xb4d0fb],
  [.28,.72,.00,0xd6e9ff],[.41,.92,.00,0xf4f6ff],[.54,1,.00,0xfffcff],
  [.67,.949,.00,0xf2f7ff],[.79,.78,.00,0xe7f0ff],[.88,.55,.06,0xc5defd],
  [.964,.27,.28,0x9fbdee],[1.04,.18,.57,0xa4bff5],[1.20,.08,.89,0xcbdfff],
  [1.36,.00,1,0xdbeaff],[1.49,.00,.89,0xb0ccff],[1.65,.00,.57,0xa4bef6],
  [1.86,.00,.35,0xafcdfd],[2.36,.00,.18,0xaecafa],[3.3,.00,.1,0xb8d1fb],
  // Dikey ekranda karenin altı da kar olsun: sırt kameranın altına kadar sürer.
  [4.5,.00,.1,0xc3d9fd],[5.7,.00,.1,0xb9d1fb],[6.9,.00,.1,0xa9c4f6],[7.4,.00,-.1,0x8dabea]
 ];
 const palette=en.map(a=>new T.Color(a[3]).multiplyScalar(255+29*s(.89,1.804,a[0]))),N=en.length,row=6*(N-1);
 const uv=new T.BufferAttribute(new Float32Array((ADIM+3)*N*2),2);
 for(let i=-1,n=0;i<=ADIM+1;i++)for(let j=0;j<N;j++){
   // Dokunun üstü bitince çizgilenmesin: temiz kar bölümünde ileri geri gezer.
   let v=Math.max(.02,(en[j][0]-.636)/2.72);
   if(v>.98){const f=(v-.98)%1.12;v=.98-min(f,1.12-f)}
   uv.setXY(n++,i/ADIM,v)
 }
 const faces=new Uint16Array((ADIM+2)*row);
 for(let i=0,k=0;i<ADIM+2;i++)for(let j=0;j<N-1;j++){
   const a=i*N+j;
   faces[k++]=a;faces[k++]=a+1;faces[k++]=a+N;
   faces[k++]=a+N;faces[k++]=a+1;faces[k++]=a+N+1
 }
 const shared=new T.BufferAttribute(faces,1);
 // Kesitin iki yanında birer görünmez halka yer alır. Böylece şeritlerin
 // sınır normalleri komşu yüzlerle aynı ve pozisyon geçişi dikişsiz.
 function katman(){
   const g=new T.BufferGeometry(),n=(ADIM+3)*N*3;
   g.setAttribute('position',new T.BufferAttribute(new Float32Array(n),3).setUsage(T.DynamicDrawUsage));
   g.setAttribute('normal',new T.BufferAttribute(new Int16Array(n),3,true).setUsage(T.DynamicDrawUsage));
   g.setAttribute('color',new T.BufferAttribute(new Uint8Array(n),3,true).setUsage(T.DynamicDrawUsage));
   g.setAttribute('uv',uv);g.setIndex(shared);g.setDrawRange(row,ADIM*row);
   g.boundingSphere=new T.Sphere(new T.Vector3(),12);
   const m=new T.Mesh(g,pudra);m.name='Kar sırtı';root.add(m);return m
 }
 function kesit(x,r){
   const pay=s(5,11,min(abs(x),abs(x-son)));
   const e=x-W.NoelHarita.KAY[2],h=x-W.NoelHarita.KAY[1],gol=s(526,536,e)*(1-s(584,600,e));
   const acik=(1-.51*gol-.263*s(322,330,h)*(1-s(386,399,h)))*pay;
   const boy=.493+.13*sin(x*1.23)+.086*sin(x*2.17-.7)+.049*cos(x*3.9)+.056*sin(x*.59)+.023*cos(x*5.32);
   const kar=.444+.137*sin(x*1.71+2)+.058*cos(x*2.88)+.044*sin(x*.54)+.037*cos(x*3.671);
   r.q=z(x)+3.35+.11*cos(x*2.07)+.13*cos(x*.88)+.31*gol;
   r.en=1.849+.22*sin(x*.747)+.112*cos(x*1.738);
   r.y=.063*pay-.136*(1-pay);r.pay=pay;
   r.cephe=z(x)+6.486+.088*sin(x*.69)+.099*sin(x*1.98);
   r.sirt=.37+.17*sin(x*1.163)+.031*cos(x*3.68);
   r.kivrim=sin(x*2.296)+.43*cos(x*3.153);
   r.boy=boy*acik;r.kar=kar*acik;
   r.tepe=r.q+r.en*.54;r.enust=r.y+r.boy;
   return acik
 }

 // Her renk grubu sabit bir yontu. Her yaprak kıvrımlı ve kabarık.
 function dal(d){
   const f=new W.NoelKizak.Yontu(),kar=0xecf5ff;
   function cam(s,x,y,u,r,c,k){
     const p=(h,w,col)=>[s*x*h,-.049+(.049+y)*h+.07*sin(h*3),
       u*h,r*w*.55,r*w,col];
     const a=0x103e55,b=0x087065;
     f.sup([p(0,.52,a),p(.26,.42,c),p(.33,1.15,c),p(.56,.41,b),
       p(.57,.96,c),p(.77,.29,b),p(.79,.61,c),p(1,.008,0x7ed6aa)],b,5,[0,.34,.95]);
     if(k)f.ova(s*x*.59,.074+y*.61,u*.57+.015,x*.27,r*.33,r*.45,kar,7,3,s*(y+.04)/x,-s*u/x)
   }
   const sap=[0x148670,0x238565,0x0c8390,0x0a836a,0x288672][d];
   for(const i of [-1,1]){
     cam(i,i<0?.729:.684,i<0?.161:.187,-.045,.147,sap,true);
     cam(i,i<0?.341:.374,i<0?.264:.281,-.063,.109,0x269a71,false);
     cam(i,i<0?.37:.414,.072,.19,.09,0x05746a,false)
   }
   // Çamın üzerinde üçlü kırmızı yemiş ve küçük parlak yansımaları.
   function tane(x,y,z,r,c){
     f.ova(x,y,z,r,r,r,c,7,4);
     f.ova(x+r*.14,y+r*.51,z+r*.77,r*.27,r*.22,r*.14,0xffefba,5,3)
   }
   tane(-.072,.145,.11,.099,0xd90030);
   tane(.055,.219,.046,.092,0xe81e23);
   tane(.099,.077,.131,.084,0xbb0730);
   if(d===1){
     // Naneli şeker.
     f.ova(-.264,.149,.043,.115,.115,.05,0xf6f5db,10,4);
     for(let i=0;i<4;i++){
       const a=i*Math.PI*.5+.435,b=a+.714;
       const n=f.v(-.264,.149,.098,0xd72437);
       f.v(-.264+.11*cos(a),.149+.110*sin(a),.091,0xec1136);
       f.v(-.264+.11*cos(b),.149+.110*sin(b),.091,0xf62f3b);
       f.ind.push(n,n+1,n+2)
     }
   }else if(d===3||d===4){
     tane(-.241,.132,.146,.105,d===3?0xf9a513:0xc41e72);
     f.tel([[-.239,.171,.124],[-.225,.222,.119]],.031,0xffd462,6)
   }else{
     f.yildiz(-.239,.172,.143,.116,d===2?0x7bedff:0xffcb4f,1,d===2?6:5,.217)
   }
   f.ova(.19,.012,.195,.153,.065,.096,kar,7,3);
   f.ova(-.38,.022,.111,.065,.046,.059,kar,6,3);
   return f.bitir(new T.Group(),mal,'Kar çamı',false).geometry
 }
 const modeller=Array.from({length:5},(_,d)=>dal(d));

 // Şeritler simetrik komşu kesitlerle ışık alır. Gölge çizgisi
 // oluşmasını engellemek için iki sınırda da aynı farkı hesapla.
 function isik(g){
   const p=g.attributes.position.array,n=g.attributes.normal.array;
   const at=N*3,dx=2*BOY/ADIM;
   for(let m=at;m<p.length-at;m+=at){
     for(let i=0,j=m;i<N;i++,j+=3){
       const a=j-(i?3:0),b=j+(i===N-1?0:3);
       const y=p[b+1]-p[a+1],z=p[b+2]-p[a+2];
       const X=y*(p[j+at+2]-p[j-at+2])-z*(p[j+at+1]-p[j-at+1]),Y=z*dx,Z=-y*dx;
       const s=32767/Math.sqrt(X*X+Y*Y+Z*Z);
       n[j]=X*s;n[j+1]=Y*s;n[j+2]=Z*s
     }
   }
   g.attributes.normal.needsUpdate=true
 }
 const sec={},sol={},sag={};
 function doldur(o,k){
   const g=o.tepe.geometry,{position:a,color:c}=g.attributes;
   const X=k*BOY,x1=X+2.69+1.34*sin(k*2.53+1.682),x2=X+8.41+1.23*cos(k*4.326);
   for(let i=-1,n=0;i<=ADIM+1;i++){
     const x=X+i*BOY/ADIM;
     kesit(x,sec);
     const d=min(abs(x-x1),abs(x-x2));
     const dip=1-s(.08,.75,d);
     for(let j=0;j<N;j++,n++){
       const e=en[j],q=e[0],b=palette[j],f=1-.465*dip*(1-s(.08,.32,abs(q-.6)));
       let y=sec.y+sec.boy*e[1]+sec.kar*e[2],z=sec.q+sec.en*q;
       if(j>=9){
         const u=s(.945,1.982,q),v=s(1.01,2.35,q);
         y+=(j<N-1?(.057*sec.kivrim*u*(1-v)+(.267+sec.sirt*.143)*u+.431*v+s(2.6,4.5,q)*(.16+.07*sin(x*.8+q*1.7))):-.38)*sec.pay;
         z+=(sec.cephe+2.08*(q-1.65)-z)*s(.91,1.95,q)
       }
       a.setXYZ(n,x,y,z);
       c.array[3*n]=min(255,b.r*f);c.array[3*n+1]=min(255,b.g*f);c.array[3*n+2]=min(255,b.b*f)
     }
   }
   a.needsUpdate=c.needsUpdate=true;
   isik(g);g.boundingSphere.center.set(X+BOY*.5,.15,z(X+BOY*.5)+10.6);
   for(let i=0;i<2;i++){
     const m=o.dallar[i],x=i?x2:x1;
     const t=kesit(x,sec);m.visible=t>.38;if(!m.visible)continue;
     kesit(x-.38,sol);kesit(x+.38,sag);
     const aci=atan2(sag.enust-sol.enust,.76),yon=-atan2(sag.tepe-sol.tepe,.76);
     m.geometry=modeller[Math.round(district(x))];
     const b=(i?.738:.953)+.136*sin(x*2.31);
     m.scale.setScalar(b*(.42+.58*t));if(i)m.scale.x*=-1;
     m.rotation.set(0,yon,aci,'YZX');m.position.set(x,sec.enust-.045,sec.tepe+.083)
   }
   o.k=k
 }
 const park=Array.from({length:6},()=>({tepe:katman(),dallar:[0,1].map(()=>{
   const m=new T.Mesh(modeller[0],mal);m.name='Kokina';root.add(m);return m
 })}));
 let on;
 function tick(t,x,flight){
   const yer=floor(x/BOY);if(yer===on)return;on=yer;
   for(let k=yer-2;k<yer+4;k++){
     const o=park[(k%6+6)%6];if(o.k!==k)doldur(o,k)
   }
 }
 tick(0,0,0);
 return {tick}
};
})(window);

