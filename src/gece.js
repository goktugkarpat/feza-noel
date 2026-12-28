/* Göğün sulu boya kuşakları, uzak dağlar ve adımların üstüne düşen kar. */
'use strict';
window.NoelGece=function(scene,cam,rend){
 const {T,C,V,PI,TU,s,seed,mix,clamp,canvasTexture,group,light,haloMap}=Kar, {sin,cos,pow,abs}=Math, R=seed(134521);
 const sky=group(scene);
 function panorama(ctx,W,H){
  ctx.scale(W/3600,H/1360);
  const X=3600,Y=1360,rad=(x,y,r,a,b)=>{let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,a);g.addColorStop(1,b);ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)};
  const f=ctx.createLinearGradient(0,120,0,1085);
  [[0,'#07112f'],[.32,'#11245b'],[.54,'#273d87'],[.69,'#5559a7'],[.82,'#c07aba'],[.94,'#f1acbc'],[1,'#a5c5ee']].forEach(([x,c])=>f.addColorStop(x,c));
  ctx.fillStyle=f;ctx.fillRect(0,0,X,Y);
  for(let i=0;i<76;i++)rad(R()*X,R()*990,65+237*R(),'rgba(67,108,224,.10)','rgba(56,72,178,0)');
  for(let i=0;i<3;i++){
   for(let x=0;x<X;x+=2){
    let a=x*.004+1.16*i,h=475+sin(a*1.82)*58+sin(a*1.26)*90+19*sin(a*3)+60*i;
    let r=148+149*(.5+.5*cos(a*1.6))+22*R(),c=i===0?'65,255,216':i===1?'88,246,246':'224,138,255',g=ctx.createLinearGradient(0,h-r,0,h+56);
    let v=(.08+.28*pow(.5+.5*sin(a*1.66+1.41),2))*(.72+.2*R()+.08*sin(x*.31));
    g.addColorStop(0,'rgba('+c+',0)');g.addColorStop(.76,'rgba('+c+','+v+')');g.addColorStop(.86,'rgba('+c+','+(v*.63)+')');g.addColorStop(1,'rgba('+c+',0)');
    ctx.beginPath();ctx.moveTo(x,h+56);ctx.lineTo(x+52,h-r);ctx.lineTo(x+54.2,h-r);ctx.lineTo(x+2.2,h+56);ctx.fillStyle=g;ctx.fill()
   }
  }
  for(let i=0;i<3200;i++){
   let x=R()*X,y=R()*984,r=.24+R()**5*1.97;
   ctx.fillStyle='rgba(245,253,255,'+(.34+R()*.66)+')';ctx.beginPath();ctx.arc(x,y,r,0,TU);ctx.fill();
   if(i%30===0){rad(x,y,18,'#bbdbff99','#cbe9ff00');ctx.beginPath();for(let j=0;j<8;j++){const a=j*PI/4,k=j%2?1.37:j%4?9:6;ctx.lineTo(x+k*cos(a),y+k*sin(a))}ctx.closePath();ctx.fillStyle='#fff5d9';ctx.fill()}
  }
  const mx=1024,my=638;
  rad(mx,my,391,'rgba(255,211,130,.39)','rgba(255,228,149,0)');rad(mx,my,193,'rgba(255,239,193,.67)','rgba(255,245,159,0)');
  ctx.fillStyle='#fff4c5';ctx.beginPath();ctx.arc(mx,my,66,0,TU);ctx.fill();ctx.save();ctx.clip();
  rad(mx+26,my-25,103,'#fffef3','#fff9d4');for(let j=0;j<17;j++){ctx.beginPath();ctx.arc(mx-59+R()*109,my-47+R()*108,R()*9+3,0,TU);ctx.fillStyle='rgba(255,224,158,.23)';ctx.fill()}ctx.restore();
  for(let i=0;i<35;i++){
   let x=R()*X,y=700+R()*240;ctx.fillStyle='rgba(240,212,250,.095)';
   for(let j=0;j<5;j++){ctx.beginPath();ctx.ellipse(x+j*55,y-j*7+sin(j)*17,55+R()*71,5+R()*7,0,0,TU);ctx.fill()}
  }
  function poly(p,col){ctx.beginPath();p.forEach(([x,y])=>ctx.lineTo(x,y));ctx.closePath();ctx.fillStyle=col;ctx.fill()}
  for(let l=0;l<3;l++){
   let y0=1052+85*l;
   let mcols=['#555299','#454c8b','#314578'],scols=['#d0bde8','#a5aae1','#8ba2db'];
   for(let x=-130;x<3900;x+=110+R()*180){
    let h=(90+R()**2*121)*(1-.18*l),w=h*(.71+.58*R()),y=y0-h,d=R()*.41;
    poly([[x-w*1.12,y0],[x-w*.65,y+h*.45],[x-w*.44,y+h*.39],[x-w*.21,y+h*.18],[x,y],[x+w*.15,y+h*.08],[x+w*.34,y+h*.27],[x+w*.42,y+h*.29],[x+w*1.19,y0],[x+w*1.19,1360],[x-w*1.12,1360]],mcols[l]);
    poly([[x,y],[x+w*.15,y+h*.08],[x+w*.34,y+h*.27],[x+w*.42,y+h*.29],[x+w*1.19,y0],[x+w*.33,y0],[x+w*.16,y+h*.45],[x+w*.2,y+h*.39]],['#4a4c8e','#394379','#293767'][l]);
    poly([[x-w*.49,y+h*.397],[x-w*.44,y+h*.39],[x-w*.21,y+h*.18],[x,y],[x+w*.15,y+h*.08],[x+w*.34,y+h*.27],[x+w*.42,y+h*.29],[x+w*.57,y+h*.432],[x+w*.31,y+h*.333],[x+w*.26,y+h*.355],[x+w*.17,y+h*.25],[x+w*.13,y+h*(.4+d*.23)],[x-w*.067,y+h*.2],[x-w*.234,y+h*.478],[x-w*.26,y+h*.317]],scols[l]);
   }
  }
 }
 const tex=canvasTexture(3600,1360,panorama);tex.wrapS=T.MirroredRepeatWrapping;
 const u={image:{value:tex},time:{value:0},tone:{value:C(0xcdf9fc)},aurora:{value:.54},dawn:{value:0}};
 const mat=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,depthTest:false,uniforms:u,
 vertexShader:'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform sampler2D image;uniform float time,aurora,dawn;uniform vec3 tone;varying vec3 dir;void main(){vec3 v=normalize(dir);float a=atan(v.x,-v.z);float el=asin(v.y);vec2 uv=vec2(.5+a*.33333,.389+el*.955);vec3 c=texture2D(image,uv).rgb;float h=el-.175-.14*sin(4.*a+time*.16)-.13*sin(6.*a+time*.13);c+=tone*(1.-smoothstep(.012,.146,abs(h)))*(.108+.065*sin(time*.17+6.*a))*(.8+.2*sin(a*75.+time*.25))*aurora;c+=vec3(.31,.076,.033)*dawn*(1.-smoothstep(.02,.62,abs(el)));gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}'
 });
 const dome=new T.Mesh(new T.SphereGeometry(97,72,44),mat);dome.renderOrder=-100;dome.frustumCulled=false;sky.add(dome);
 const hemi=new T.HemisphereLight(0xd5e4ff,0xb29ce9,1.425),main=new T.DirectionalLight(0xffe4bd,2.18),rim=new T.DirectionalLight(0x96ccff,1.51);
 rim.position.set(-4,4,-5);scene.add(hemi,main,main.target,rim);
 main.castShadow=true;main.shadow.mapSize.set(1536,1536);
 const d=11.5;Object.assign(main.shadow.camera,{left:-d,right:d,top:d,bottom:-d,near:.4,far:49});main.shadow.camera.updateProjectionMatrix();main.shadow.bias=-.00038;main.shadow.normalBias=.022;main.shadow.radius=2;
 scene.fog=new T.FogExp2(0x7384c1,.027);
 const flakes=6430,attr=new Float32Array(flakes*3),sizes=new Float32Array(flakes);
 for(let i=0;i<flakes;i++){attr[i*3]=R();attr[i*3+1]=R();attr[i*3+2]=R();sizes[i]=R()}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(attr,3));geo.setAttribute('sz',new T.BufferAttribute(sizes,1));
 const snow=new T.Points(geo,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{tick:u.time,scale:{value:1},wind:{value:1},amt:{value:.83}},
  vertexShader:'attribute float sz;uniform float tick,scale,wind,amt;varying float alp;void main(){float f=tick*(.42+.7*sz);vec3 a=position*vec3(24.,14.,26.)+vec3(.75*sin(f*1.44+sz*44.)-tick*wind*.49,-f*1.56,.86*cos(f*.93+sz*21.));vec3 d=vec3(24.,14.,26.);vec3 p=mod(a-cameraPosition+d*vec3(.5,.38,.85),d)-d*vec3(.5,.38,.85);vec4 c=viewMatrix*vec4(cameraPosition+p,1.);float z=max(1.,-c.z);gl_Position=projectionMatrix*c;gl_PointSize=clamp((1.86+sz*sz*4.)*scale*10.6/z,1.,22.*scale);alp=amt*(.48+.5*sz)*smoothstep(1.18,3.17,z)*(1.-smoothstep(13.,22.,z))*(1.-smoothstep(9.,12.,abs(p.x)))*(.8+.2*cos(f*2.));}',
  fragmentShader:'varying float alp;void main(){float a=1.-smoothstep(.19,.5,length(gl_PointCoord-.5));gl_FragColor=vec4(.94,.98,1.,alp*a);}'
 }));snow.frustumCulled=false;snow.renderOrder=20;scene.add(snow);
 /* Lapa lapa kar: pamuk gibi yumuşak, iri taneler. Yavaşça salınıp döner; kameraya çok yakın olanlar solar ki yolu kapatmasın. */
 const pamuk=(()=>{
  const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),q=seed(90210);
  for(let i=0;i<34;i++){
   const w=q()*TU,d=30*Math.sqrt(q()),x=64+d*cos(w),y=64+d*sin(w)*.86,m=11+15*q()*(1-d/48),h=g.createRadialGradient(x,y,0,x,y,m);
   h.addColorStop(0,'rgba(255,255,255,.62)');h.addColorStop(.55,'rgba(255,255,255,.3)');h.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=h;g.fillRect(0,0,128,128)
  }
  const n=1700,yer=new Float32Array(n*3),boy=new Float32Array(n);for(let i=0;i<n;i++){yer[i*3]=q();yer[i*3+1]=q();yer[i*3+2]=q();boy[i]=q()}
  const o=new T.BufferGeometry();o.setAttribute('position',new T.BufferAttribute(yer,3));o.setAttribute('sz',new T.BufferAttribute(boy,1));
  const m=new T.Points(o,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{tick:u.time,scale:{value:800},wind:{value:0},map:{value:new T.CanvasTexture(c)}},
   vertexShader:'attribute float sz;uniform float tick,scale,wind;varying float alp,don;void main(){float k=fract(sz*7.31);vec3 d=vec3(46.,24.,32.),c=cameraPosition+vec3(0.,0.,-15.);vec3 a=position*d+vec3(.7*sin(tick*(.5+.4*k)+sz*40.)-wind,-tick*(.95+.55*sz),.5*cos(tick*(.4+.3*k)+sz*23.));a=mod(a-c+d*.5,d)-d*.5+c;vec4 v=viewMatrix*vec4(a,1.);gl_Position=projectionMatrix*v;float z=max(.1,-v.z);gl_PointSize=min(scale*(.21+.25*k*k)*projectionMatrix[1][1]*.5/z,scale*.055);alp=smoothstep(3.,7.,z)*(1.-smoothstep(24.,31.,z))*.92;don=sz*50.+tick*(k-.5)*.9;}',
   fragmentShader:'uniform sampler2D map;varying float alp,don;void main(){vec2 p=gl_PointCoord-.5;float s=sin(don),c=cos(don);float a=texture2D(map,vec2(c*p.x-s*p.y,s*p.x+c*p.y)*.96+.5).a;if(a<.02)discard;gl_FragColor=vec4(mix(vec3(.84,.9,1.),vec3(1.),smoothstep(.3,.95,a)),a*alp);}'
  }));m.name='Lapa lapa kar';m.frustumCulled=false;m.renderOrder=21;scene.add(m);return m.material.uniforms
 })();let esinti=0,onceki=0;
 const colors=[0x7386bf,0x997eb8,0x6996c4,0x7f81c0,0xb079a8].map(C),black=C(0x5468bc);
 return function(t,focus,m,flight=0,home=0){
  sky.position.copy(cam.position);u.time.value=t;
  const i=Math.floor(clamp(m,0,4)),k=s(0,1,m-i);scene.fog.color.copy(colors[i]).lerp(colors[Math.min(4,i+1)],k).lerp(black,flight*.44);
  scene.fog.density=.0245-.008*flight;
  u.aurora.value=.35+flight*.76+.3*home;u.dawn.value=s(3,4,m)*.6;
  main.position.set(focus.x+9,focus.y+15.75,focus.z+9);main.target.position.set(focus.x,focus.y,focus.z);
  let us=snow.material.uniforms;us.scale.value=rend.domElement.height/835;us.amt.value=.9-.17*flight;us.wind.value=1+flight*1.2;{const h=Math.min(.1,Math.max(0,u.time.value-onceki));onceki=u.time.value;esinti+=h*(.35+.5*flight);pamuk.wind.value=esinti;pamuk.scale.value=rend.domElement.height}
 }
};
