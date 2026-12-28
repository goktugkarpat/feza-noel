/* Evin önünde tanışma. Binme anı sabit bir resim değil, çocuğun ayakları
   her karede hareket eden kızağın koltuğuna göre yerleştiriliyor. */
'use strict';
window.NoelKapi=function(scene,k,f,b,kasaba,fx){
 const {V,PI,TU,group,light,patch,star,s,mix,clamp}=Kar,{sin,cos,max,min,abs}=Math;
 const {z,yon}=NoelHarita,d=kasaba.house,r=V(),w=V(),v=V(),q=V(),el=V();
 const shadow=patch(scene,0x292953,0,.028,0,1.11,.635,.68),startPos=-1.7;
 shadow.visible=false;
 const hand=group(scene),st=star(hand,0xffdf31,0,0,0,.149,'foil');
 light(hand,0xffd630,0,0,0,.94,.68);hand.visible=false;
 const pose={x:-1.7,y:0,hiz:0,uc:0,done:false};
 let board=11.53,jump=false,land=false;
 function enter(){
   board=11.53;jump=land=false;d.ac=d.neseli=0;
   scene.add(f.root);k.baba.add(b.root);
   f.root.visible=b.root.visible=true;shadow.visible=true;hand.visible=false;
 }
 function exit(){
   d.ac=d.neseli=0;shadow.visible=hand.visible=false;
   k.feza.add(f.root);k.baba.add(b.root);f.root.visible=b.root.visible=true;
   f.root.position.set(0,-f.oturak,0);b.root.position.set(0,-b.oturak,0)
 }
 function dokun(t){
   if(t>=5.55&&t<board)board=Math.min(board,t+.16);
 }
 function tick(time,t){
   let toHouse=s(1.37,5.25,t),ground=s(2.76,4.96,t),walk=s(.45,3.09,t),lid=s(.04,.63,t)*(1-s(1.54,2.71,t)),nod=s(3.16,4.83,t),turn=s(2.54,3.88,t);
   const sit=s(board+.37,board+1.51,t),after=s(board+1.46,board+2.9,t),arc=sin(PI*s(board+.04,board+1.45,t)),crouch=sin(PI*s(board-.16,board+.33,t)),hop=s(board,board+1.45,t),hi=s(2.54,3.77,t)*(1-s(board-.12,board+.56,t));
   const x=mix(-16.9,startPos,toHouse),y=2.34*(1-ground)+.36*sin(PI*ground),speed=5.6*sin(PI*toHouse);
   pose.x=x;pose.y=y;pose.hiz=speed;pose.uc=1-ground;pose.done=t>=board+3.29;
   d.ac=lid;d.neseli=s(0,1,t);
   k.root.position.set(x,y,z(x));k.root.rotation.set(0,yon(x),-.132*sin(PI*ground),'YXZ');
   const bb=1.06-.009*after+.13*sin(.72*time),ff=.816+.09*sin(.63*time);
   b.root.position.set(0,-b.oturak,0);b.root.rotation.y=bb;
   b.tick(time,{otur:1,dizYon:PI/2-bb,solSalla:s(2.86,3.68,t)*(1-s(5.02,5.85,t)),konus:s(1.62,1.89,t)*(1-s(Math.min(board+.98,11.87),Math.min(board+1.27,12.14),t)),ruzgar:speed*.15,bakX:-.45+.38*hop,bakY:-.84+.87*hop+.39*arc,goster:s(6.5,7.61,t)*(1-s(8,8.68,t))});
   b.sag.getWorldPosition(el);k.root.worldToLocal(el);
   k.tick(time,{hiz:speed,uc:1-ground,hop:.12*sin(PI*s(4.33,4.89,t)),neseli:nod,el});
   if(speed>.55){
     for(let trail of k.izler){
       trail.getWorldPosition(v);for(let j=0;j<fx.adet;j++)fx.dot(v.x,v.y+.04,v.z,-1,.42+Math.random()*.84,.15,.55,.114,ground>.87?0xeaf8ff:0xffdc5b,ground>.87?0:1,2.93)
     }
   }
   if(!land&&t>=4.57){land=true;fx.burst(V(x-.53,.075,z(x)+.03),18,.65,0)}
   k.feza.getWorldPosition(w);
   const x1=-.54*walk-.17*turn,zz=mix(d.z+.14,1.43,walk);
   f.root.visible=t>=.21;shadow.visible=f.root.visible&&hop<.73;
   f.root.position.set(mix(x1,w.x,hop),mix(.183*(1-s(0,.24,walk))+.008,w.y-f.oturak,hop)+1.023*arc,mix(zz,w.z,hop));
   shadow.position.set(f.root.position.x,.026,f.root.position.z);shadow.material.opacity=.71-.52*arc;
   f.root.rotation.y=mix(-.48*turn-.033*walk,ff+yon(x),s(board+.36,board+1.45,t));
   f.tick(time,{atla:arc,cok:crouch,sasir:s(1.57,1.98,t)*(1-s(2.42,2.94,t)),otur:sit,dizYon:PI/2-ff,kos:sin(PI*walk),yol:walk,elSalla:hi*.82,sevin:.66*arc+.37*sin(after*PI),bakX:-.34*s(1.56,2.15,t)-.46*turn+.91*hop,bakY:.71*s(1.58,2.36,t)+.26*nod-.61*hop});
   hand.position.set(w.x+.34,w.y+.26+sin(time*4.46)*.063,w.z+.51);hand.rotation.y=.52*sin(time*3);
   NoelKisi.cift?.(f,b,"selam",t-board-1.41);
   const cue=s(5.48,5.9,t)*(1-s(board,board+.24,t));hand.visible=cue>.01;hand.scale.setScalar(cue*(1+.16*sin(time*5)));
   if(!jump&&t>board+.63){jump=true;fx.burst(w,24,.67,1)}
   return pose
 }
 function camera(t,at,eye){
   const lookout=sin(PI*s(2.55,4.91,t)),walk=s(.32,3.24,t),ride=s(1.97,3.6,t),greet=s(4.57,5.79,t)*(1-s(board-.03,board+1.86,t)),out=s(board+.96,board+3.25,t);
   at.set(.04,mix(.94,.86,walk),mix(-5.42,.21,walk));
   eye.set(mix(.75,1.58,walk),mix(1.51,1.71,walk),mix(-1.27,6.07,walk));
   at.lerp(q.set(-.147-1.82*lookout,1.014+1.01*lookout,-.1),ride);eye.lerp(q.set(2.75-1.42*lookout,2.12+1.07*lookout,9.72+1.43*lookout),ride);
   at.lerp(q.set(-1.591,1.08,.41),greet);eye.lerp(q.set(-1.64,2.19,6.66),greet);
   at.lerp(q.set(startPos+1.95,1.75,z(startPos)-.72),out);eye.lerp(q.set(startPos+5.47,3.5,z(startPos)+10.9),out)
 }
 return {enter,exit,tick,camera,dokun,get board(){return board}}
};
