/* Kar küresinin içindeki dünyayı öne çıkaran küçük bir kutlama sahnesi.
   Gökyüzü perde gibi arkadan gelir, oyuncağın camı ve karı hep üç boyutlu kalır. */
'use strict';
window.NoelKutlama=function(parent){
 const {T,group,s,seed,TU,light,star,ball,bake,gNub}=Kar,{cos,sin,pow}=Math;
 const root=group(parent),R=seed(4477);
 const col=[0xffcf35,0xff5d75,0xffeb91,0x65ffed,0xff8f2f,0xffeba3,0xff85c2];
 const u={t:{value:0},alpha:{value:0},f:{value:0}};
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:u,
   vertexShader:`varying vec2 p;
   void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`
    varying vec2 p;uniform float t,alpha,f;
    void main(){
      float r=length(p);float a=atan(p.y,p.x);
      float fan=0.5+0.5*cos(a*15.+t*.42+.68*r);
      float q=0.5+0.5*sin(a*33.-t*.76-.3*r);
      float sun=pow(fan,2.7)*.36+pow(q,5.)*.17;
      float v=exp(-r*1.82);
      vec3 deep=mix(vec3(.009,.009,.077),vec3(.043,.027,.23),smoothstep(-.35,.85,p.y));
      vec3 blue=mix(deep,vec3(.017,.166,.443),v*(.67+sun));
      vec3 gold=vec3(1.,.47,.081)*(.45+sun+.19*f);
      vec3 c=mix(blue,gold,(1.-smoothstep(.21,.89,r))*(.50+sun));
      float rays=(.011+sun*.4)*smoothstep(.14,.41,r)*(1.-smoothstep(.4,1.52,r));
      c+=vec3(1.,.52,.254)*rays;
      gl_FragColor=vec4(c,alpha*(.98+.02*smoothstep(.1,.69,r)));
      #include <colorspace_fragment>
    }`});
 const dusk=new T.Mesh(new T.PlaneGeometry(22,18),m);
 dusk.position.z=-.48;dusk.renderOrder=-7;root.add(dusk);
 const wings=[];
 for(let j=0;j<3;j++){
   const w=group(root),dust=group(w);
   for(let i=0;i<124;i++){
     let a=R()*TU,rr=.495+R()**1.55*1.59,sz=.0014+.0044*R();
     const x=rr*cos(a),y=rr*sin(a),c=i%3?0xffefa5:0xffffff;
     if(i%8===0){star(dust,c,x,y,0,sz*2.92)}
     else{ball(dust,c,x,y,0,sz,sz,.0022,'light',gNub)}
   }
   bake(dust,{cast:false,receive:false});
   wings.push(w);
 }
 const sparks=Array.from({length:14},(_,i)=>{
   const g=group(root),c=col[i%7],sz=.021+R()*.029;
   star(g,c,0,0,0,sz);
   star(g,0xfffee2,0,.001,.008,sz*.615);
   bake(g,{cast:false,receive:false});
   if(i%3===0)light(g,c,0,0,-.01,sz*7,.66);
   return {g,r:.5+R()*.41,a:(i+R()*.28)*TU/14,k:R()}
 });
 root.visible=false;
 return {root,tick(t,mt,p,f){
  const a=s(1.36,3.62,mt)*(1-s(6.54,8.36,mt));
  root.visible=a>.0001;
  if(!root.visible)return;
  root.position.copy(p);
  u.t.value=t;u.alpha.value=a;u.f.value=f;
  for(let j=0;j<3;j++){
    let w=wings[j];
    w.position.z=-.36+.054*j;
    w.rotation.z=.12*cos(j+t*.65)+.085*t*(j===1?-1:1);
    w.scale.setScalar(.71+.165*j+.097*a+.014*f);
    w.visible=a>.32-.034*j
  }
  for(let i=0;i<sparks.length;i++){
    const {g,r,a:q,k}=sparks[i],v=q+t*.27+.23*f,l=r+.044*cos(t+k*8);
    g.position.set(l*cos(v),l*sin(v)*.84,-.11+.22*cos(v));
    g.rotation.z=t*(.36+k)*1.19;
    g.scale.setScalar(s(.2,.85,a)*(.84+.26*cos(t*4+k*6)+.15*f))
  }
 }}
};
