/* İkinci evden sonra mahallenin büyük oyuncağına uğruyoruz.
   Işığı kızıktan hareket eden parçaya taşır. Çocuk yalnızca seyrederse
   yolculuk kesintisiz sürer. */
'use strict';
window.NoelMeydan=function(scene,k,kasaba,fx,audio){
 const {T,V,TU,PI,group,mix,s,clamp,compact,light,gNub,ball,box,stick,star}=Kar;
 const {cos,sin,min,max}=Math;
 const {yer,yon,z}=NoelHarita,root=group(scene),pos=V(),a=V(),b=V(),pt=V();
 const parklar=kasaba.merkezler,etiket=['Değirmeni döndür','Şekerleri uçur','Martıları çağır','Atları zıplat','Saati çaldır'];
 const renk=[0xffc241,0xff529a,0x49e9ff,0xffb841,0xff6c37],ince=[0xffee98,0xffe5dc,0xc2ffff,0xffeebc,0xffe558];
 const turlar=[6.75,6.62,7.31,7.11,7.41],havuz=[];
 const state={x:0,y:0,hiz:0,flight:0,speed:0,boost:0,lean:0,done:false,tur:0};
 const kapi=group(root);
 const dust=Array.from({length:7},(_,i)=>{let g=group(root);star(g,0xffe060,0,0,0,i?.073:.214);if(i===0){star(g,0xfffcc4,0,0,.043,.146);light(g,0xffbd1c,0,0,-.075,1.81,.87)}g.visible=false;return g});
 let d=0,ev,tur=0,x0=0,xf=0,xi=0,startV=0,sure=7,click=-10,son=-9,tik=0,lastX=0,sayi=0,istek=false,auto=false;
 const source=V(),goal=V();
 function enter(i,x,speed){
   d=i;ev=parklar[d];xi=ev.x;
   x0=x;xf=xi-3.27;
   startV=min(2.9,max(1.12,speed));click=son=-10;tik=sayi=0;istek=auto=false;
   sure=turlar[d];tur=0;lastX=x;root.visible=true;ev.vurus=0;ev.son=99;
 }
 function exit(){root.visible=false;if(ev){ev.son=99;ev.vurus=0;ev.say=0}}
 function hazir(t){return t>1.86&&t<sure-1.05}
 function press(t){
   if(!hazir(t)||t-click<.934)return;
   tik++;click=t;istek=true;
   k.fener.getWorldPosition(source);fx.burst(source,9,.49);
   audio.hit('gonder',d,tik)
 }
 function oyna(t,time,x){
   const sonTik=t-click;
   let odak=ev.simge?.odak;
   if(odak)odak.getWorldPosition(goal);else goal.set(xi,3.28,ev.g.position.z+1.75);
   if(istek&&sonTik>=.54){
     istek=false;son=t;++sayi;
     fx.burst(goal,16,.93);audio.hit('meydan',d,sayi);
   }
   if(!tik&&!auto&&t>=3.66){
     auto=true;son=t;sayi++;audio.hit('meydan',d,0)
   }
   const a1=t-son;
   ev.vurus=sayi;ev.son=sayi?a1:99;ev.say=max(0,1.63-a1);
   for(let j=0;j<dust.length;j++){
     const m=dust[j],h=(sonTik-j*.026)/.54,show=h>=0&&h<=1;
     m.visible=show;if(!show)continue;
     let l=sin(PI*h),r=TU*h-.84;
     m.position.lerpVectors(source,goal,h);
     m.position.x+=.5*l;m.position.y+=l*(1.12+.15*cos(r));m.position.z+=l*.9;
     m.scale.setScalar((1-s(.81,1,h))*(j?1-j*.109:1.06));m.rotation.z=h*3.81;
     if(!j&&fx.adet)fx.dot(m.position.x,m.position.y,m.position.z,0,.12,.02,.486,.16,renk[d],1,.68)
   }
   return (1-s(.23,1.39,a1))*s(-.025,.11,a1)
 }
 // Continue with matching speed. Two gently eased sections leave a clear moment to point.
 function route(t){
   const mid=xi-6.27,dur=3.455;
   const h=clamp(t/dur),j=clamp((t-dur)/(sure-dur));
   const speed=.82;
   if(t<dur)return mix(x0,mid,h*h*(3-2*h))+dur*h*(1-h)*(startV*(1-h)-speed*h);
   return mix(mid,xf,j*j*(3-2*j))+(sure-dur)*j*(1-j)*(speed*(1-j)-1.76*j);
 }
 function tick(time,t){
   const x=route(t),speed=(route(t+.001)-route(t-.001))*500;
   const boost=oyna(t,time,x);
   const pp=clamp(t/sure);
   k.root.position.set(x,0,z(x));k.root.rotation.set(0,yon(x),0,'YXZ');
   Object.assign(state,{x,speed,hiz:speed,boost,lean:0,done:t>=sure,tur:d});
   return state
 }
 function camera(clock,at,eye){
   const x=state.x;
   const w=s(.375,2.91,clock)*(1-s(sure-1.89,sure-.09,clock));
   const hz=ev.g.position.z,
     px=mix(x,xi,.505)+.18+.203*sin((clock-3.1)*.78),
     h=[2.93,2.51,2.78,2.67,2.79][d],
     margin=max(0,1.47-innerWidth/innerHeight)*4.9+.27*max(0,xi-x-6.13);
   at.lerp(a.set(px,h,hz+3.81),w);
   eye.lerp(b.set(xi-.23+.67*sin(clock*.89),3.27+.16*cos(clock*.7),max(z(x)+11.52,hz+17.64)+margin),w);
 }
 return {enter,exit,press,hazir,tick,camera,etiket,get d(){return d},get sure(){return sure},get tik(){return tik}}
};
