/* Feza'nın elinden çıkan paketin arkası. Aynı yol üstünde yumuşak üçgen
   şeritler ve mahallenin küçük bir hatırası. Hareket kare sayısına bağlı değil. */
'use strict';
window.NoelKurdele=function(scene){
 const {T,V,C,TU,PI,s,mix,clamp,group,star,ribbon,ball,box,gNub,bake}=Kar;
 const {sin,cos,min,max,abs,hypot}=Math;
 const pal=[[0xff9029,0xffdb36,0xfff6bb],[0xfd2154,0xffffff,0x23dfb8],[0x329bfd,0x6efbff,0xf4fbff],[0xf031b5,0xffec54,0x29e1ff],[0xff2867,0xff81ad,0xffedaa]];
 const p=group(scene),steps=32,parts=3,N=steps*2*parts,at=new Float32Array(N*3),col=new Float32Array(N*4),idx=[];
 const geo=new T.BufferGeometry(),pos=new T.BufferAttribute(at,3),cols=new T.BufferAttribute(col,4);
 pos.setUsage(T.DynamicDrawUsage);cols.setUsage(T.DynamicDrawUsage);geo.setAttribute('position',pos);geo.setAttribute('color',cols);
 function motif(n){
   const g=group();
   if(n===0){star(g,0xff8811,0,0,0,.191);star(g,0xffef67,0,0,.014,.156);star(g,0xffffed,0,0,.026,.097)}
   if(n===1){
    ball(g,0xfff5dd,0,0,0,.144,.144,.044,'light',gNub);
    for(let j=0;j<5;j++){
     const v=j*TU/5,pts=[];
     for(let k=0;k<=4;k++){const a=v+.181*k;pts.push([.03*k*cos(a),.03*k*sin(a),.041-k*.002])}
     ribbon(g,0xe52744,pts,.021,'light',6,5)
    }
   }
   if(n===2){
    for(let j=0;j<6;j++){
     const a=TU*j/6,xx=cos(a),yy=sin(a);
     box(g,0xd6ffff,.082*xx,.082*yy,0,.169,.029,.023,0,'light').rotation.z=a;
     for(let o of [-1,1])box(g,0x99ffff,.109*xx+o*.023*yy,.109*yy-o*.023*xx,0,.08,.021,.025,0,'light').rotation.z=a-o*.87;
     ball(g,0xffffee,.172*xx,.172*yy,0,.021,.021,.02,'light',gNub)
    }
    ball(g,0x45dfff,0,0,.01,.046,.046,.04,'light',gNub);
   }
   if(n===3){
    for(let j=0;j<4;j++){
      const a=TU*j/4,c=[0xf22cb8,0x2beeff,0xffef61,0xff6131][j];
      ball(g,c,cos(a)*.099,sin(a)*.099,0,.11,.058,.033,'light',gNub).rotation.z=a+.41
    }
    ball(g,0xffed78,0,0,.021,.061,.061,.042,'light',gNub)
   }
   if(n===4){
    const form=new T.Shape();form.moveTo(0,-.134);
    form.bezierCurveTo(-.342,.075,-.071,.211,0,.089);
    form.bezierCurveTo(.071,.211,.342,.075,0,-.134);
    const heart=new T.ShapeGeometry(form,10);
    for(const [z,c,q] of [[-.01,0xffde73,1.22],[0,0xff4163,1],[.008,0xff819d,.73]]){
      Kar.mesh(g,heart,c,0,0,z,q,q,1,'light')
    }
   }
   return bake(g,{cast:false,receive:false})
 }
 for(let j=0;j<parts;j++)for(let i=1;i<steps;i++){let q=(j*steps+i)*2;idx.push(q-2,q-1,q,q,q-1,q+1)}
 geo.setIndex(idx);
 const material=new T.MeshBasicMaterial({side:T.DoubleSide,transparent:true,vertexColors:true,depthWrite:false,toneMapped:false,fog:false});
 material.forceSinglePass=true;
 const rope=new T.Mesh(geo,material);p.add(rope);rope.frustumCulled=false;rope.renderOrder=8;
 const decor=pal.map((palette,i)=>{
   const root=group(p);root.visible=false;
   const proto=motif(i),spark=[];
   for(let n=0;n<8;n++){let j=proto.clone();root.add(j);spark.push(j)}
   return {colors:palette.map(C),root,spark}
 });
 const a=V(),b=V(),c=V(),from=V(),to=V(),front=V(),up=V(),right=V();
 let which=0,mark=-1;
 p.visible=false;p.name="Uçan kurdele";
 function path(h,out){
   const peak=[2.36,2.55,2.32,2.51,2.6][which],f=sin(PI*h),k=min(1,(to.x-from.x)*.11);
   const r=[0,.238,.257,.314,.215][which]*f*f,w=TU*h*(which===3?1.5:1)+.67*(mark%3);
   out.lerpVectors(from,to,h+.054*sin(TU*h));
   out.y+=(peak-.335*(1-k))*(max(0,f)**1.18)+r*sin(w);
   out.z+=.384*f+1.43*r*cos(w);
   return out
 }
 function tick(now,i,age,start,goal,paket,cam,fx){
   const h=(age-.36)/1.17;
   p.visible=h>=0&&h<1.44;if(!p.visible)return;
   const active=Math.floor(i/5);if(active!==which){decor[which].root.visible=false;which=active}
   mark=i;from.copy(start);to.copy(goal);
   const {root,spark,colors}=decor[which];root.visible=true;
   if(h<1){path(h,paket.position)}
   front.subVectors(cam.position,from).normalize();up.set(0,1,0);
   const tail=.366,bright=1-s(1,1.33,h);
   for(let row=0;row<steps;row++){
    const t=row/(steps-1),rib=h-t*tail,u=clamp(rib);
    path(u,c);path(min(1,u+.002),a);path(max(0,u-.002),b);
    right.subVectors(a,b).normalize();up.crossVectors(front,right).normalize();
    const wave=sin(rib*TU*2.1+now*2),width=(.079+.011*wave)*(.99-t*.61);
    for(let j=0;j<parts;j++){
      for(let l=0;l<2;l++){
        const v=(j*steps+row)*2+l,d=(j-1.5+l)*width;
        at[3*v]=c.x+d*up.x;at[3*v+1]=c.y+d*up.y;at[3*v+2]=c.z+d*up.z;
        const rgb=colors[j],boost=1.07+.3*(1-t);
        col[4*v]=rgb.r*boost;col[4*v+1]=rgb.g*boost;col[4*v+2]=rgb.b*boost;
        col[4*v+3]=1.086*s(0,.068,rib)*(1-s(.91,1.06,rib))*(1-s(0,1,t))*bright
      }
    }
   }
   pos.needsUpdate=cols.needsUpdate=true;
   for(let j=0;j<spark.length;j++){
    const o=spark[j],k=.139+j*.107,u=(h-k)/.33;
    o.visible=u>0&&u<1;
    if(!o.visible)continue;
    path(k,o.position);
    let side=j%2?1:-1;
    o.position.y+=.25*side*sin(u*PI*.87)+.22*u;
    o.position.z+=.06+.13*sin(j*2.9);
    o.rotation.set(0,.23*sin(h*7+j),side*(which===3?4.2:which===4?.39:2.1)*u);
    o.scale.setScalar((1.07+.225*(j%3))*(1-s(.47,1,u))*s(.045,.25,u));
   }
 }
 return {tick,get soluk(){return pal[which][1]},hide(){p.visible=false}}
};
