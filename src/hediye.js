/* Kurdeleli paket, havadaki yıldız izi ve kar kıvılcımları */
'use strict';
window.NoelPaket=function(i){
 const {T,C,V,PI,TU,s,seed,group,mix,mesh,box,cylinder,ball,stick,gNub,gBall,light,star,bake,ribbon,patch}=Kar;
 const list=NoelPaket.renk;
 const [color,tape]=list[i%list.length],root=group(),base=group(root),cap=group(root),stamp=[0xffe675,0xffeba2,0xffffff][i%3];
 box(base,color,0,-.034,0,.61,.477,.56,.045);
 box(base,tape,0,-.032,0,.115,.481,.568,.009,'foil');
 box(base,tape,0,-.032,0,.617,.482,.097,.008,'foil');
 for(let j of [-1,1]){
   for(let k of [-1,1]){
    star(base,stamp,.174*j,-.045,.281*k,.067,'foil');
    for(let n of [-1,1])ball(base,stamp,.255*j,.114*n-.041,.281*k,.012,.012,.009,'light',gNub)
   }
   box(cap,tape,0,.211,j*.301,.114,.148,.022,.007,'foil')
 }
 box(cap,color,0,.214,0,.664,.144,.616,.029);
 box(cap,tape,0,.216,0,.117,.154,.622,.01,'foil');box(cap,tape,0,.216,0,.67,.155,.118,.009,'foil');
 for(let j of [-1,1]){
  for(let y=-1;y<=1;y++){
   let z=y*.024;
   ribbon(cap,tape,[[0,.316,z],[.087*j,.442,z],[.224*j,.457,z],[.246*j,.374,z],[.121*j,.336,z],[0,.328,z]],.017,'foil',14,6)
  }
  box(cap,tape,.113*j,.325,.078,.243,.036,.056,.012,'foil').rotation.y=-j*.59
 }
 ball(cap,tape,0,.347,0,.077,.064,.070,'foil');
 bake(base);bake(cap);
 const glow=light(root,0xffba20,0,.05,0,1.51,.29);
 return {root,base,cap,tick(t,open=0,cocuk=false){
   if(cocuk){cap.position.set(-1.081*open,.83*open,.11*open);cap.rotation.z=open*.728}
   else{cap.position.set(.21*open,.81*open,.07*open);cap.rotation.z=-open*.61}
   let b=1-s(.2,.95,open);
   base.scale.setScalar(1-s(.02,.74,open));cap.scale.setScalar(b);base.visible=open<.74;cap.visible=open<.95;
   glow.material.opacity=.21+.045*Math.sin(t*7)+.76*Math.sin(open*PI);glow.scale.setScalar(1.24+open*1.15)
 }}
};
NoelPaket.renk=[[0xd31139,0xffc724],[0x00a899,0xffdf59],[0x4664ec,0xff9a2e],[0xb82b9d,0x7df9ff],[0xf99a21,0xb6073a],[0x1b7dbc,0xf1eaff],[0x1a9765,0xff515c],[0xe22765,0x84feea]];
window.NoelParilti=function(scene){
 const {T,C,V,TU,PI,group,clamp,seed}=Kar;
 const count=740, R=seed(5432153), a=new Float32Array(3*count), colors=new Float32Array(count*3),sw=new Float32Array(count*4),g=new T.BufferGeometry(),all=[],cold=[0xffffff,0xa3f4ff,0xb2dcff],warm=[0xfffff4,0xffcb32,0xfff184,0xffede0],mix=[0xff4766,0x6ef8ff,0xffd633,0xfb73ac,0x6ffe9a,0xf3cf76],c=new T.Color();
 let head=0;const raw=(n,v,d)=>{const k=new T.BufferAttribute(v,d);k.setUsage(T.DynamicDrawUsage);g.setAttribute(n,k);return k};
 const p=raw('position',a,3),col=raw('sparkColor',colors,3),w=raw('spec',sw,4);
 const mat=new T.ShaderMaterial({depthWrite:false,transparent:true,uniforms:{px:{value:1300}},
 vertexShader:'attribute vec3 sparkColor;attribute vec4 spec;uniform float px;varying vec3 col;varying vec3 state;void main(){vec4 pos=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*pos;gl_PointSize=clamp(px*spec.x/max(1.,-pos.z),1.,128.);col=sparkColor;state=spec.yzw;}',
 fragmentShader:'varying vec3 col;varying vec3 state;void main(){vec2 p=gl_PointCoord-.5;float d=length(p);float sn=sin(state.z),cs=cos(state.z);p=abs(mat2(cs,sn,-sn,cs)*p);float a=1.-smoothstep(.05,.46,d);float x=state.y;if(x<.5){a=(1.-smoothstep(.30,.49,d))*.77;}else if(x<1.5){float f=pow(p.x,.55)+pow(p.y,.55);a+=1.-smoothstep(.60,.67,f);}else if(x<2.5){a=1.-smoothstep(.113,.18,max(p.x,p.y*.44));}else{a=(1.-smoothstep(.14,.44,d))*.29;}gl_FragColor=vec4(col,a*state.x);\n#include <colorspace_fragment>\n}'
 });
 let obj=new T.Points(g,mat);obj.frustumCulled=false;obj.renderOrder=17;scene.add(obj);
 for(let i=0;i<count;i++)all.push({p:V(),v:V(),t:0,size:0,life:0});
 function dot(x,y,z,vx,vy,vz,t,size,color,kind=1,gravity=1.7){
   const i=head++%count,e=all[i];e.p.set(x,y,z);e.v.set(vx,vy,vz);e.t=e.life=t;e.size=size;e.g=gravity;e.k=kind;e.turn=R()*TU;
   c.set(color).toArray(colors,i*3)
 }
 function burst(v,n=34,strength=1,kind=1){
   for(let j=0;j<n;j++){let u=TU*R(),q=(.27+R())*strength,h=kind===2?2.43:1.3,cs=kind===1?warm:kind===2?mix:cold;
    dot(v.x,v.y,v.z,Math.cos(u)*q*1.76,h*q+.42,Math.sin(u)*q*1.31,.71+R()*.99,(.06+R()*.15)*strength,cs[j%cs.length],kind,kind===2?3.76:2.83)
   }
 }
 function tick(dt,height){
  mat.uniforms.px.value=height*1.54;
  for(let j=0;j<count;j++){
   let e=all[j];if(e.t<=0)continue;
   e.t-=dt;if(e.t<=0){sw[4*j+1]=0;continue}
   e.v.y-=dt*e.g;e.p.addScaledVector(e.v,dt);
   let f=e.t/e.life;e.p.toArray(a,j*3);
   sw[4*j]=e.size*(.39+.61*Math.sin(f*2.51));sw[4*j+1]=clamp(f*2.44)*(e.k===1?.72+.28*Math.sin(19*e.t+e.turn):1);sw[4*j+2]=e.k;sw[4*j+3]=e.turn+3*e.t
  }
  p.needsUpdate=col.needsUpdate=w.needsUpdate=true;
 }
 let acc=.12;
 return {burst,dot,tick,adet:0,basla(dt){acc+=dt*60;this.adet=Math.min(3,Math.floor(acc));acc-=Math.floor(acc)},clear(){acc=.12;for(let e of all)e.t=0;sw.fill(0);w.needsUpdate=true}}
};
