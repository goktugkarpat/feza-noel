/* Eve dönüş ve son paket. Beklerken saat ilerler, kutu yalnızca Feza'nın
   dokunuşuyla açılır. Kürenin içinde aynı ev ve kardan adam bulunur. */
'use strict';
window.NoelSon=function(scene,k,f,b,kasaba,fx,alkis){
 const {T,C,V,PI,TU,s,vel,pop,mix,clamp,seed,group,star,bake,light,patch,ball,stick}=Kar,{sin,cos,min,max,exp,abs}=Math;
 const {son:ev,z,yon}=NoelHarita,cz=z(ev),yol=ev-6.38;
 const r=seed(162418),a=V(),w=V(),v=V(),q=V(),a1=V(),b1=V(),u=V(),fPos=V(),bPos=V(),gPos=V(),hedef=V(),p1=V(),p2=V(),ne=V(),el=V(),hat=V();
 const son={x:0,hiz:0,metin:'',bekle:false,kutla:false,iceride:false,open:-1,bitis:false};
 let data=null,started=0,opened=0,last=0,sparkle=0,swirl=0,shot=0,gb=false,place=0,sons=0;
 let root=group(scene),standing=false,kapak=false;
 root.visible=false;
 const bStar=[0xffda4d,0xff8863,0x67e3fa,0xff77a6,0x59ff99,0xffe587,0xddaaff];
 let hazir=null;
 function setup(tek=false){
   if(data)return;
   if(!hazir)hazir=parcala();
   do{
     if(hazir.next().done){hazir=null;return}
   }while(!tek)
 }
 function* parcala(){
   const h=kasaba.home;kasaba.create(h);yield;
   const pack=NoelPaket(1);yield;
   const globe=yield* NoelKure.yap();yield;
   root.add(pack.root,globe.root);
   const shadow=patch(root,0x301749,0,.024,0,1.39,.93,.79),sf=patch(root,0x283150,0,.024,0,1.32,.73,.79),sg=patch(root,0x3b1749,0,.025,0,1.26,.7,.56);
   const halo=light(root,0xffbd56,0,0,0,2.8,.71),pool=patch(root,0xffac34,ev,.02,cz+.5,6.94,5.9,.42,'glow');
   yield;
   data={pack,globe,shadow,sf,sg,h,halo,pool,kutla:NoelKutlama(root)}
 }
 function start(x,t=0){
   setup();started=x;standing=kapak=gb=false;last=opened=-15;shot=0;place=0;sparkle=swirl=0;sons=0;
   root.visible=true;data.kutla.root.visible=false;data.globe.root.visible=data.pack.root.visible=data.halo.visible=data.shadow.visible=data.sf.visible=data.sg.visible=false;
   data.h.ac=0;data.h.neseli=0;son.bitis=false;son.bekle=son.kutla=false;son.open=-1;
 }
 function exit(){
   if(data){data.h.neseli=data.h.ac=0}
   root.visible=false;standing=false;
   k.feza.add(f.root);k.baba.add(b.root);k.root.rotation.set(0,0,0);
   f.root.position.set(0,-f.oturak,0);b.root.position.set(0,-b.oturak,0)
 }
 function fire(n,m=0){
   const late=son.open>12;
   let x=ev+(m?m*(late?2.94+r()*.89:3.54+r()*1.252):r()*7-3.54),y=late?2.37+r()*.29:4.23+r()*.315,zz=cz-(late?1.01:2.82)-r()*.445;
   const k=late?.411:.697;
   const col=bStar[n%7],col2=bStar[(n+2)%7];
   for(let i=0;i<86;i++){
    let w=TU*i/86,wave=.61+r()*.58,st=i%6===0;
    const heart=n%3===1||n===2;
    const dx=heart?2.7*sin(w)**3:cos(w)*2.3*wave,dy=heart?.175*(13*cos(w)-5*cos(2*w)-2*cos(3*w)-cos(4*w)):sin(w)*2.32*wave;
    fx.dot(x,y,zz,dx*k,dy*k+.68*k,(r()-.5)*.39,1.33+.52*r(),((st?.34:.194)+r()*.069)*k,st?0xffefa5:i%2?col:col2,1,.91*k)
   }
 }
 function press(t){
   if(son.bekle&&opened<0){
     opened=t;son.bekle=false;last=t;
     return true;
   }
   if(opened<0||t-last<.28)return false;
   last=t;sparkle=1;sons++;const p=data.globe.root.position;fx.burst(p,30,.74,1);
   if(t-opened>7.7)fire(sons+2,sons%2?1:-1);return true
 }
 function hands(man,vec){
    man.sol.getWorldPosition(ne);man.sag.getWorldPosition(vec);return vec.lerp(ne,.5)
 }
 function tick(time,t,dt){
   const {pack,globe,shadow,sf,sg,h,halo,pool}=data;
   const done=opened>=0,mt=done?t-opened:0,ride=s(0,8.52,t),fly=sin(PI*s(.53,7.51,t)),zoom=s(2.52,5.28,mt)*(1-s(8.32,10.71,mt)),show=done?s(.52,1.37,mt):0;
   const hug=s(11.62,13.16,mt)*(1-s(15.68,17.86,mt)),both=s(.13,.84,hug);
   const x=son.x=mix(started,yol,ride),ys=1.23*fly,spd=son.hiz=6.55*sin(PI*ride),zz=z(x)-1.37*s(4.42,8.52,t);
   son.open=done?mt:-1;son.bekle=(!done&&t>=17.16);
   son.kutla=done&&mt>=1.2;son.bitis=done&&mt>=18.54;
   son.metin=t>11.85&&t<14.85?'Bütün hediyeleri dağıttık Feza!':t>=14.85&&t<17.24?'Bu son hediye de senin!':done&&mt>10.6&&mt<14.78?'Mutlu yıllar, Feza!':'';
   h.neseli=s(5.75,9,t);pool.material.opacity=.27+.41*show;
   k.root.position.set(x,ys,zz);k.root.rotation.set(0,yon(x),.088*sin(TU*s(.07,8.21,t)),'YXZ');
   if(!standing&&t>=8.49){standing=true;scene.add(f.root,b.root)}
   if(!standing){
     const ff=.956+.084*sin(t*1.23),bb=.994+.111*sin(t);
     f.root.position.set(0,-f.oturak,0);b.root.position.set(0,-b.oturak,0);f.root.rotation.y=ff;b.root.rotation.y=bb;
     f.tick(time,{otur:1,dizYon:PI/2-ff,elSalla:.74*(1-s(7.67,8.43,t)),ruzgar:spd*.15,sevin:.4*fly,bakX:.4-.76*s(7.64,8.49,t),bakY:.54*s(7.64,8.49,t)});b.tick(time,{otur:1,dizYon:PI/2-bb,bakX:-.62+1.21*s(7.64,8.49,t),bakY:-.74*s(7.64,8.49,t),ruzgar:spd*.15,goster:.72*fly});
     alkis("beslik",t-4.9);
     b.sag.getWorldPosition(el);k.root.worldToLocal(el);k.tick(time,{hiz:spd,uc:fly,el});
     if(spd>1)for(let key of k.izler){
       key.getWorldPosition(u);for(let j=0;j<fx.adet;j++)fx.dot(u.x,u.y+.052,u.z,-1,.8,.17,.51,.147,fly>.3?0xffdc71:0xf9ffff,fly>.3?1:0,2.89)
     }
     return son
   }
   k.tick(time,{neseli:show*.74});k.feza.getWorldPosition(fPos);k.baba.getWorldPosition(bPos);
   const ff=.956+.084*sin(t*1.23),bb=.994+.111*sin(t);
   const jump=s(8.49,9.57,t),bigJump=s(9.02,10.12,t),jog=s(9.47,12.37,t),jogB=s(10.02,12.87,t),pass=s(15.24,16.93,t);
   const landing=sin(PI*jump),landingB=sin(PI*bigJump);
   const tOpen=s(.11,.86,mt),lettingGo=s(.28,.82,mt),rejoice=s(.91,1.56,mt)*(1-s(2.18,3.92,mt))+.82*s(8.78,9.99,mt)*(1-s(10.48,11.62,mt));
   const x1=mix(.914,.213,both),x2=mix(-.675,-.339,both),end=son.bitis;
   const z1=mix(1.35,1.373,both),z2=mix(1.178,1.12,both);
   f.root.position.set(mix(fPos.x,ev-5.08,jump)+(x1+5.08)*jog,mix(fPos.y-f.oturak,.012,jump)+.478*landing,mix(fPos.z,cz+2.12,jump)+(z1-2.12)*jog);
   b.root.position.set(mix(bPos.x,ev-6.76,bigJump)+(x2+6.76)*jogB,mix(bPos.y-b.oturak,.005,bigJump)+.653*landingB,mix(bPos.z,cz+2.18,bigJump)+(z2-2.18)*jogB);
   f.root.rotation.y=mix(mix(ff+yon(x),.183,jump)+1.41*s(9.21,10.04,t)-2.36*s(11.36,12.68,t)+.55*show,-1.226,both);
   b.root.rotation.y=mix(mix(bb+yon(x),.081,bigJump)+1.39*s(9.61,10.35,t)-.736*s(12.12,13.37,t)-.37*show,.098,both);
   const ucar=s(1.34,3.03,mt),iner=s(10.21,11.89,mt),geri=s(16.65,18.88,mt);
   const paylas=s(14.86,15.95,t)*(1-s(16.28,17.03,t)),hold=s(15.15,15.94,t)*(1-lettingGo),take=s(13.1,14.55,t)*(1-s(16.04,16.79,t));
   f.tick(time,{atla:landing,paylas,otur:1-s(8.64,9.31,t),dizYon:PI/2-ff,kos:sin(PI*jog),yol:jog,yolX:5.994,yolZ:-.77,elSalla:.49*s(11.4,12.35,t)*(1-s(12.65,13.3,t))+.84*s(17.08,18.75,mt),bakX:-.36-.31*pass+.09*show-.15*ucar+1.69*iner-1.09*geri,bakY:.54-.61*pass+.86*show+.19*ucar-1.57*iner+.78*geri,al:hold,ac:tOpen*(1-s(.82,1.72,mt)),sevin:rejoice+.24*landing,ruzgar:.36*landing,saril:hug});
   b.tick(time,{atla:landingB,paylas,otur:1-s(9.23,9.8,t),dizYon:PI/2-bb,kos:sin(PI*jogB),yol:jogB,yolX:6.085,yolZ:-1.002,bakX:.59-.38*show+.11*ucar+.59*iner-.78*geri,bakY:-.74+.65*show+.79*ucar-1.48*iner+.79*geri,konus:s(11.91,12.25,t)*(1-s(16.31,16.91,t))+.9*s(10.67,11.23,mt)*(1-s(11.94,12.7,mt)),al:take,elSalla:.74*s(17.36,18.68,mt),saril:hug});
   shadow.visible=t>9.65;sf.visible=t>9.03;shadow.position.copy(b.root.position);sf.position.copy(f.root.position);shadow.position.y=sf.position.y=.026;
   shadow.material.opacity=.72*bigJump;sf.material.opacity=.73*jump;
   hands(f,b1);hands(b,a1);k.torba.getWorldPosition(u);
   const materialize=s(12.88,14.65,t);
   pack.root.visible=t>=12.88&&tOpen<.956;
   pack.root.position.lerpVectors(u,a1,materialize);pack.root.position.y+=1.92*sin(PI*materialize)+.028;pack.root.position.lerp(b1,pass);pack.root.position.y+=.135*sin(PI*pass)+.096*pass;pack.root.position.z+=.085;pack.root.position.y-=pass*.108;pack.root.position.x+=materialize*(.068-.227*pass);
   pack.root.scale.setScalar((.744-.118*pass+.013*sin(t*4.55))*s(12.88,13.31,t));
   pack.root.rotation.set(.069*sin(time*2),-.26+.37*sin(time*1.88)+TU*materialize,0);
   pack.tick(time,tOpen);globe.root.visible=mt>.27;
   if(!kapak&&mt>.38){fx.burst(pack.root.position,38,.81,1);kapak=true}
   if(!gb&&mt>1.06){gb=true;fx.burst(gPos,55,1.25,2)}
   const toSky=s(1.34,3.03,mt),down=s(10.21,11.89,mt),turn=s(6.11,9.64,mt),flip=sin(PI*toSky);
   sparkle=max(0,sparkle-dt*.77);swirl+=done?dt*(.052+sparkle*6.65):0;
   gPos.set(ev+.099,1.42+.085*sin(t*2.5),cz+1.925);
   gPos.lerp(q.set(ev+.119,2.104+.04*sin(t*1.92),cz+2.53),toSky);
   gPos.lerp(q.set(ev+1.603,.488+.012*sin(t*3.4),cz+1.95),down);
   gPos.lerp(pack.root.position,1-show);gPos.y+=.19*sin(PI*show)+.56*flip;
   globe.root.position.copy(gPos);globe.root.rotation.y=-.116+.086*sin(time*.88)+TU*turn;
   globe.root.rotation.z=.071*cos(t*2.16)+.27*sparkle*sin(swirl*2);
   globe.root.scale.setScalar((.302+.094*zoom+.045*down+sparkle*.035)*pop(s(.27,1.125,mt)));
   globe.tick(mt,{mag:sparkle,spin:swirl});
   data.kutla.tick(time,mt,gPos,sparkle);
   halo.visible=mt>.32;halo.position.copy(gPos);halo.position.z-=.59;halo.material.opacity=.37+.24*sin(time*1.8)+sparkle*.31;
   sg.visible=down>0;sg.position.set(gPos.x,.025,gPos.z);sg.material.opacity=down*.61;
   if(mt>7.45&&mt>place&&shot<5){
     fire(shot,shot%2?1:-1);shot++;place=mt+.49+r()*.19
   }
   return son
 }
 function camera(t,at,eye){
   const mt=son.open,x=son.x,u=s(5.62,8.48,t),focus=s(8.93,10.53,t),together=s(10.32,13.23,t);
   at.set(x+1.95,1.75+1.34*sin(PI*s(.53,7.51,t)),z(x)-.72);eye.set(x+5.47,3.62+sin(PI*s(.63,7.3,t)),z(x)+11.27);
   at.lerp(q.set(ev-4.112,1.52,cz+.43),u);eye.lerp(q.set(ev+.77,3.37,cz+11.92),u);
   if(standing){
     let cx=(f.root.position.x+b.root.position.x)*.5;
     at.lerp(q.set(cx+.49,1.043,cz+1.64),focus);eye.lerp(q.set(cx+2.881,2.53,cz+9.11),focus)
   }
   at.lerp(q.set(ev+.092,1.107,cz+1.52),together);eye.lerp(q.set(ev+.68,1.607,cz+6.44),together);
   let take=s(15.16,16.98,t)*(1-s(.22,1.65,mt)),zoom=s(2.17,4.33,mt)*(1-s(6.42,8.92,mt)),breathe=s(.54,2.34,mt)*(1-s(8.5,10.61,mt)),feast=s(7.4,9.82,mt)*(1-s(10.28,11.99,mt));
   at.lerp(q.set(ev+.2,.962,cz+1.54),take);eye.lerp(q.set(ev+.44,1.256,cz+5.47),take);
   at.y+=.65*breathe;eye.y+=.34*breathe;
   if(zoom>0){
     at.lerp(q.copy(gPos).add(v.set(0,-.089,0)),zoom);
     eye.lerp(q.copy(gPos).add(v.set(.127*cos(mt),.174,1.945)),zoom)
   }
   at.lerp(q.set(ev,2.41,cz+1.24),feast);eye.lerp(q.set(ev+1.14,1.21,cz+9.31),feast);
   const embrace=s(10.58,12.77,mt)*(1-s(16.42,18.95,mt));
   at.lerp(q.set(ev+.228,.949,cz+1.19),embrace);eye.lerp(q.set(ev+.13,1.593,cz+5.76),embrace);
   const end=s(16.58,19.21,mt);
   at.lerp(q.set(ev+.11,1.189,cz+1.169),end);eye.lerp(q.set(ev+.218+.291*sin(mt*.41),1.814,cz+8.41),end)
 }
 return {start,exit,setup,press,tick,camera,son}
};
