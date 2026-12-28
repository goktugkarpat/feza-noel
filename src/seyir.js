/* Beş mahallenin arasında birer küçük olay. Bir zil, kurabiye, 
   kar yıldızı ve oyuncak tren; parmak her bastığında karın üstünde bir iz bırakır. */
'use strict';
window.NoelSeyir=function(scene,kasaba,k,fx){
 const {T,V,C,PI,TU,s,seed,group,mix,mesh,box,cylinder,stick,ball,gNub,light,patch,star,bake,ribbon,clamp}=Kar,{sin,cos,min,max,abs,pow,exp}=Math;
 const {z,yer,yon,ilk}=NoelHarita,root=group(scene),a=V(),b=V(),c=V(),q=V(),dir=V();
 const bahce=[],forms=[],pals=[],spark=[],models=[],duration=17.88;
 const tint=[0xffbc22,0xff678a,0x67ebff,0xffb127],tips=['Çanları çalalım!','Kurabiye yağmuru!','Buzda kayalım!','Haydi, uçalım!'],nicks=['Çanları çal','Kurabiyeyi zıplat','Kar yıldızı yap','Trenin düdüğünü çal'];
 let water=null,d=0,t0=-3,moment=0,songs=0,step=0,startX=0,endX=0,last=-1,enabled=false;
 const friends=[[0,0,0],[1,5,4],[2,2,2],[3,3,3]];
 const rng=seed(7389);
 const val={x:0,y:0,z:0,yaw:0,tilt:0,lean:0,speed:0,boost:0,done:false,flight:0};
 function magic(n){
   const m=group(),g=group(m);
   if(n===0){
    cylinder(g,0xffb517,0,0,0,.146,.31,.47,16,'foil');
    ball(g,0xffcf61,0,.197,0,.151,.109,.151,'foil');
    cylinder(g,0xf48224,0,-.153,0,.29,.309,.068,16);
    cylinder(g,0xffeb78,0,-.235,0,.322,.353,.064,16,'foil');
    ball(g,0xff9f25,0,-.277,0,.107,.11,.101,'foil');
    for(let j of [-1,1])ball(g,0xe42e57,.155*j,.322,0,.168,.086,.065).rotation.z=.28*j;
    ball(g,0xff491d,0,.31,.03,.078,.072,.07)
   }else if(n===1){
    star(g,0xbc5430,0,0,0,.43,'');star(g,0xffb755,0,0,.02,.405,'');
    star(g,0xfffae9,0,0,.065,.354,'');star(g,0xe09041,0,0,.085,.294,'');
    for(let j of [-1,1]){
     ball(g,0x432038,j*.096,.056,.14,.027,.034,.025);ball(g,0xed4652,j*.155,-.012,.118,.042,.023,.021)
    }
    ribbon(g,0x682335,[[-.074,-.029,.146],[.006,-.077,.146],[.068,-.028,.146]],.014,'',8,5)
   }else if(n===2){
    for(let i=0;i<6;i++){
     const u=TU*i/6,x=cos(u),y=sin(u);
     stick(g,0x88ffff,0,0,0,x*.41,y*.41,0,.035,.027,'light');
     for(let j of [-1,1])stick(g,0xcefaff,x*.236,y*.236,0,x*.34+j*y*.134,y*.34-j*x*.134,0,.026,.031,'light');
     ball(g,0xffffff,x*.41,y*.41,0,.046,.046,.046,'light',gNub)
    }
    ball(g,0xffffff,0,0,0,.11,.11,.11,'light',gNub);
   }else{
    star(g,0xff861b,0,0,0,.41,'foil');star(g,0xffde49,0,0,.048,.355,'light');
    for(let j of [-1,1]){ball(g,0x613043,j*.108,.051,.134,.025,.048,.026);ball(g,0xff636e,j*.157,-.022,.128,.037,.023,.02)}
    ribbon(g,0x632e1d,[[-.066,-.029,.133],[0,-.079,.134],[.064,-.029,.133]],.013,'',7,5)
   }
   bake(g,{cast:false,receive:false});light(m,tint[n],0,0,-.1,1.85,.47);return m
 }
 // İlk görünümden önce, her adımda tek bir oyuncak hazırlanır.
 const done=new Uint8Array(4);
 const raylar=group(root),gol=group(root);
 let bridge;
 // Tren tünelin ağzından girdikten sonra karlı tepenin öbür ucundan çıkmaz.
 // İki kesit yalnız katarın kendi malzemelerine bağlı.
 function lokomotif(model){
   const map=new Map(),walls=[new T.Plane(V(1,0,0),-yer[19].x-9.25),new T.Plane(V(-1,0,0),yer[19].x+70.22)];
   function kapla(mat){
     if(map.has(mat))return map.get(mat);
     const m=mat.clone();
     m.clippingPlanes=walls;m.clipShadows=true;map.set(mat,m);return m
   }
   model.root.traverse(o=>{if(o.material)o.material=Array.isArray(o.material)?o.material.map(kapla):kapla(o.material)})
 }
 function build(n,phase){
   const form=forms[n]||(forms[n]=group(root));
   form.visible=false;
   if(phase===1){
     const proto=magic(n);
     pals[n]=[];spark[n]=Array.from({length:12},()=>{
       const g=proto.clone();form.add(g);g.visible=false;
       return {g,born:-9,span:2.6+.4*rng(),r:rng(),from:V()}
     });
   }
   if(phase>=2&&phase<=4){
     const j=phase-2,p=NoelPati(friends[n][j]);
     form.add(p.root);p.root.scale.setScalar((1.31+.22*(j===0)-j*.076)*(n===3?1.19:1));pals[n][j]=p;
     if(j===2&&NoelPati.birlikte)form.userData.aktar=NoelPati.birlikte(form,pals[n]);
   }
   if(phase===5){const m=models[n]=NoelGecit(n);if(n===3)lokomotif(m);form.add(m.root)}
   if(n===3&&phase===6){
     const rails=group(raylar,yer[19].x+39.6,.642,-9);
     box(rails,0x7384c3,0,-.893,0,63.4,1.72,2.35);
     box(rails,0xbcd5ff,0,-.106,0,63.6,.251,2.82,.087);
     for(let z of [-.625,.625]){
       box(rails,0x46282c,0,.033,z,63.8,.056,.128);
       box(rails,0xffad40,0,.058,z,63.8,.02,.105,0,'foil')
     }
     for(let i=-31.6;i<31.7;i+=.82)box(rails,0x823c26,i,.016,0,.206,.065,1.88);
     bake(rails,{cast:false,receive:true});
   }
   if(n===3&&window.NoelTunel&&(phase===7||phase===8)){
     const node=NoelTunel().root;raylar.add(node);
     node.position.set(yer[19].x+(phase===7?11.4:67.8),.702,-9);node.rotation.y=phase===7?0:PI
   }
   if(n===2&&(phase===1||phase>=6&&phase<=8))NoelGol.hazirla(yer[14].x-5,ilk[3]-25.5);
   if(n===2&&phase===9){
     water=NoelGol(yer[14].x-5,ilk[3]-25.5);gol.add(water.root)
   }
   if(n===3&&phase===9&&window.NoelViyaduk){
     bridge=NoelViyaduk();raylar.add(bridge.root)
   }
 }
 function prepare(n,stage=9){
   if(n<0||n>3)return;
   while(done[n]<stage){build(n,done[n]+1);done[n]++}
 }
 function yap(n){
   if(n>=2||!window.NoelBahce||bahce[n])return;
   const m=bahce[n]=NoelBahce(n,yer[n*5+4].x-5,ilk[n+1]-25.5);
   root.add(m.root);m.root.visible=false
 }
 function gorunum(time,x){
   const ax=x-yer[19].x,wx=x-yer[14].x;
   raylar.visible=ax>-44&&ax<119;gol.visible=wx>-32&&wx<113;
   if(raylar.visible&&bridge)bridge.tick(time,{x,u:clamp((ax+5)/77),neseli:enabled&&d===3?val.boost:0});
   if(gol.visible&&water&&!(enabled&&d===2))water.tick(time,{x,u:clamp((wx+5)/77),son:99,neseli:0});
   if(!window.NoelBahce)return;
   for(let i=0;i<2;i++){
     const start=yer[i*5+4].x-5,end=ilk[i+1]-25.5;
     const inView=x>=start-24&&x<=end+22;
     if(inView)yap(i)
     if(!bahce[i])continue;
     bahce[i].root.visible=inView;
     if(inView){
       const m=enabled&&d===i,elapsed=m&&songs?moment-t0:99;
       bahce[i].tick(time,{x,neseli:m?val.boost:0,vurus:m?songs:0,son:elapsed,u:clamp((x-start)/(end-start))});
     }
   }
 }
 const ziplaAn=new Float64Array(6).fill(-6);
 function enter(num,x){
   ziplaAn.fill(-6);
   enabled=true;d=num;startX=x;endX=ilk[d+1]-25.5;
   t0=-4;moment=0;step=0;songs=0;last=-1;
   prepare(d);forms[d].visible=true;
   
   for(let e of spark[d]){e.born=-9;e.g.visible=false}
   val.done=false
 }
 function exit(){
   if(forms[d])forms[d].visible=false;
   enabled=false
 }
 function newArc(){
   const src=spark[d];k.fener.getWorldPosition(a);
   for(let j=0;j<3;j++){
     const e=src[step++%src.length];e.g.visible=true;e.born=moment+.087*j;e.from.copy(a);e.index=j;e.vurdu=false;
     e.ulas=moment>1.34&&moment<(d===3?12.58:d===0?12.17:13.87);e.span=e.ulas?1.066+.11*j:1.83+.185*j;
   }
   fx.burst(a,18,.59,1)
 }
 function isikTac(pal,xx,yy,zz,j){
   // Hayvanla beraber ilerleyen, bir an parlayan renkli ay.
   pal.kutla?.();
   let hiz=val.speed*.944;
   for(let n=0;n<14;n++){
     const phi=TU*n/14,q=cos(phi),w=sin(phi),h=sin(3*phi+j);
     fx.dot(xx+.21*q,yy+.04*w,zz+.18*w,hiz+q*1.54,.8+.72*h,1.15*w,.425+.071*h,
            n%2?.134:.094,n%3?tint[d]:0xfffabc,n%4?1:3,.92);
   }
 }
 function press(t){
   if(!enabled||t<.32||t>duration-.73||t-t0<.39)return;
   ziplaAn[songs%6]=t;songs++;t0=t;newArc()
 }
 function tick(time,t){
   moment=t;const h=clamp(t/duration),u=clamp((h-.053*(1-exp(-h/.053)))/.947);
   const x=mix(startX,endX,u),a0=s(.31,2.65,t)*(1-s(duration-2,duration,t)),dur=t-t0,joy=max(0,1-s(.38,2.31,dur));
   // Her dokunuş önceki sıçramanın inişini tamamlar. Ek hız, yükseklikten bağımsız.
   let boost=0,bak=0;
   for(let j=0;j<ziplaAn.length;j++){
     const dt=t-ziplaAn[j];if(dt>=2.32||dt<0)continue;
     boost+=(1-boost)*sin(PI*s(0,1.65,dt));bak+=(1-bak)*(1-s(.38,2.31,dt))*s(0,.16,dt);
   }
   boost*=1-s(duration-1.38,duration-.075,t);
   const fly=d===3?s(1.46,6.2,t)*(1-s(13.4,17.8,t)):0,slalom=d===2?a0:0;
   const yy=fly*(5.2+1.96*s(4.82,9.84,t)*(1-s(14.41,16.35,t))+.62*sin(1.26*t))+boost*(d===3?1.14:d===1?.24:.09);
   const zz=z(x)+slalom*.84*sin(1.77*t);Object.assign(val,{x,y:yy,z:zz,yaw:yon(x)-.095*slalom*cos(1.77*t),tilt:fly*.08*cos(1.26*t)+.16*(s(1.5,3.5,t)-s(4.05,6.2,t))*+(d===3)-.147*(s(13.5,14.9,t)-s(15.2,17.7,t))*+(d===3),lean:slalom*.044*sin(1.77*t),speed:4.62*(1-exp(-t/.81)),boost:joy,flight:min(1,yy*.68),done:t>=duration});
   k.root.position.set(x,yy,zz);k.root.rotation.set(val.lean,val.yaw,val.tilt,'YXZ');
   for(let j=0;j<pals[d].length;j++){
     const pal=pals[d][j],wave=sin(t*1.94-.95*j),rec=d===2?1.1:1;
     const off=j*(d===1?1.143:.99)+(d===1?.3:0);
     const smooth=q=>.5*(q+Math.hypot(q,1.41)),dist=x-startX,rest=endX-x,run=s(3.5,8,dist)*s(15,19,rest),burn=d===3?s(13,17.83,t):0;
     let wx=x+7.69-off+(d===3?.42:.24)*wave*run+smooth(6.1-dist)-(d===3?0:smooth(17-rest)),wz=z(wx)+(d===0?-1.53:1.62)+.266*sin(1.55*t+j*.85)*run+.144*j,wy=.024;
     if(d===1){const tase=s(1.22,3.94,t)*(1-s(8.18,12.33,t));wx-=(.81+.11*j)*tase;wz-=(.43-.12*j)*tase;if(j===1)wy+=.19*run*max(0,sin(t*4.33))**3}
     if(d===2){wx-=.34;wz+=.56*wave*run;wy+=max(0,sin(t*4-j*2))*.11*run}
     if(d===3){wx+=(.47+.121*j)*run+6.91*burn;wz=z(wx)-1.56;wy=yy+2.154+.437*j+.363*wave+7.44*burn}
     const secs=t-(pal.last??t),pace=secs>.001&&secs<.2?min(6,Math.hypot(wx-pal.root.position.x,wz-pal.root.position.z)/secs):0;
     pal.last=t;pal.root.visible=true;pal.root.position.set(wx,wy,wz);
     pal.root.rotation.y=.416+.875*run-.116*wave-.28*bak;pal.tick(time+j*.27,{hiz:pace,uc:d===3?1:0,neseli:max(1-run,joy),golge:d===3?0:1});
   }

   forms[d].userData.aktar?.(t>2.15&&t<15.85);
   if(d===2&&water)water.tick(time,{x,neseli:joy,vurus:songs,son:songs?dur:99,u});
   if(models[d]){
    const fTrain=(x-startX)/(endX-startX),distTrain=49.1*fTrain*(.62+.38*fTrain)-4.1*s(1.1,6.8,t)*(1-s(7.52,11.81,t))+14.31*s(12.75,17.56,t),m=models[d],xm=d===3?yer[19].x+15+distTrain:startX+38.5;
    m.root.position.set(xm,d===3?.719:.075,d===3?-9:z(xm)-7.2);m.tick(time,{u,neseli:joy,vurus:songs,son:songs?dur:99,yol:distTrain})
   }
   if(t>1.24&&t<duration-1.71&&last<0&&songs===0){last=t;newArc()}
   for(let e of spark[d]){
     const age=t-e.born,r=age/e.span;let g=e.g;g.visible=r>=0&&r<1;
     if(!g.visible)continue;
     const tr=sin(PI*r),j=e.index;
     g.position.set(x+1.24+tr*(.63+j*.68)+(4.75+.71*j)*r,mix(yy+1.67,yy+1.18+.81*j,r)+tr*(1.87+.33*j+e.r*.41),mix(zz+.58,zz-1.65,r)+tr*(.51-j*.27));
     if(e.ulas){
       const pal=pals[d][2-j],p=pal.root.position;
       c.set(p.x,p.y+pal.boy*pal.root.scale.y*.848,p.z);
       g.position.lerp(c,s(.44,1,r));
       if(!e.vurdu&&r>.914){e.vurdu=true;isikTac(pal,c.x,c.y,c.z,j)}
     }
     g.rotation.set(.2*tr,.26*cos(time*3+j),tr*(d===2?3.3:.39)*sin(3*r+j));
     g.scale.setScalar(.04+.965*s(0,.246,r)*(1-s(e.ulas?.835:.78,1,r)));
     for(let ii=0;ii<fx.adet;ii++)if(r<.94&&rng()>.42)fx.dot(g.position.x,g.position.y,g.position.z,-.55,rng()*.6,.13,.68,.116,tint[d],1,.82);
   }
   if(fly>.04)for(let j=0;j<3*fx.adet;j++){
     let col=[0xff4567,0xffc745,0x93ffcc,0x93deff][~~(4*rng())];
     fx.dot(x-1.3-.7*rng(),yy+.31+.24*rng(),zz+(rng()-.5)*1.23,-.58,.66*rng(),.14,.99+.45*rng(),.11+.118*rng(),col,1,1.03)
   }
   return val
 }
 function camera(t,at,eye){
   const {x,y,z:zz}=val;
   let w=s(0,2.4,t)*(1-s(duration-2.8,duration,t)),scenic=sin(PI*s(3,13.73,t)),side=sin(t*.47+d);
   const k=val.flight;
   at.set(x+1.95,y+1.75,zz-.72);eye.set(x+5.47,y+3.5,zz+10.9);
   at.lerp(a.set(x+3.48+side*.33,y+1.65+.82*scenic-.55*k,zz-1.42),w);
   eye.lerp(b.set(x+3.1+2.7*side,3.34+1.95*(d===2?scenic:0)+y+1.83*k,zz+12.54+3.23*scenic),w);
   const ek=d===2?4.44*s(1.3,4.6,t)*(1-s(6.38,12.61,t)):d===3?3.18*(s(.6,3.3,t)*(1-s(5.9,9,t))+s(12.2,15,t)*(1-s(15.6,17.88,t))):2.73*s(3+d,7+d,t)*(1-s(9+2*d,13+2*d,t));eye.x+=ek;eye.z-=.104*ek;
   if(d===3){
     const p=s(4.87,9.67,t)*(1-s(14.54,16.65,t));
     eye.y-=2.53*p;at.y-=.68*p;eye.z+=2.55*p;
     at.x+=1.02*s(3.5,6,t)*(1-s(6.65,8.58,t))-.77*s(8.6,11.3,t)*(1-s(13.7,16.12,t))
   }
   if(d===1||d===2){at.x+=.54*w;eye.z+=w*(d===1?1.6:.97);at.y-=w*.15}
 }
 return {yap,gorunum,prepare,enter,exit,press,tick,camera,tips,nicks,duration,get d(){return d},get played(){return songs}}
};
