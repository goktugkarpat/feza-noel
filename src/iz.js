/* Karın üzerindeki çöküntüler, kızak demirleri ve ayak tabanlarıyla aynı noktada.
   Tek dinamik geometri, tek çizim. Ayak yere değerken bir kere basılır. */
'use strict';
window.NoelIz=function(scene,k,f,b){
 const {T,V,canvasTexture,s}=Kar,{hypot,sin,cos,abs,atan2}=Math;
 const cap=512,geo=new T.BufferGeometry(),pos=new Float32Array(cap*12),color=new Float32Array(cap*16),uv=new Float32Array(cap*8),tri=[],born=new Float64Array(cap),alpha=new Float32Array(cap);
 const atlas=canvasTexture(384,128,(c,w,h)=>{
  let g=c.createLinearGradient(0,0,128,0);
  for(const [u,col] of [[0,'#619acc00'],[.125,'#f6ffff88'],[.225,'#f1ffffed'],[.29,'#6186c0'],[.47,'#93b5de'],[.52,'#6d9ad1'],[.725,'#6388bf'],[.746,'#e6ffffd4'],[.954,'#faffff40'],[1,'#4786cc00']])g.addColorStop(u,col);
  c.fillStyle=g;c.fillRect(0,0,128,128);
  function dep(y,shape){
   c.save();c.translate(0,y);c.fillStyle='#fcffffd8';shape();c.translate(1,-5);c.fillStyle='#82a2ce';shape();c.translate(1,-2.5);c.fillStyle='#5078b8';shape();c.scale(.84,.86);c.translate(0,5);c.fillStyle='#8ab2df';shape();c.restore()
  }
  c.translate(192,0);dep(44,()=>{c.beginPath();c.ellipse(0,0,34,34,0,0,Math.PI*2);c.fill()});dep(97,()=>{c.beginPath();c.ellipse(0,0,30,18,0,0,Math.PI*2);c.fill()});
  c.translate(128,0);for(let i of [-1,1]){c.save();c.translate(i*20,0);c.rotate(-.097*i);dep(61,()=>{c.beginPath();c.ellipse(0,0,18,42,-.04*i,0,Math.PI*2);c.fill()});c.restore()}
 });
 atlas.generateMipmaps=false;atlas.minFilter=T.LinearFilter;
 const put=(attr,arr,size)=>{const a=new T.BufferAttribute(arr,size);a.setUsage(T.DynamicDrawUsage);geo.setAttribute(attr,a);return a};
 const xy=put('position',pos,3),col=put('color',color,4),tex=put('uv',uv,2);
 for(let i=0;i<cap;i++){let n=i*4;tri.push(n,n+1,n+2,n,n+2,n+3)}
 geo.setIndex(tri);born.fill(-66);color.fill(1);
 const marks=new T.Mesh(geo,new T.MeshBasicMaterial({map:atlas,vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true}));
 marks.frustumCulled=false;marks.renderOrder=-5;scene.add(marks);
 const track=new Map(),p=V(),toward=V(),count=[0,0,0];let cursor=0,t=0,dirty=false,full=0;
 function write(kind,x,z,y,width,length,dir,opa){
   let j=cursor;born[j]=t;alpha[j]=opa;full=Math.min(cap,full+1);cursor=(j+1)%cap;count[kind]++;
   const cs=cos(dir),sn=sin(dir);
   for(let a=0;a<4;a++){
     const i=j*4+a,h=a>=2?1:0,r=(a===1||a===2)?1:0,dx=width*(r-.5),dz=length*(h-.5);
     pos[i*3]=x+dx*cs+dz*sn;pos[i*3+1]=y;pos[i*3+2]=z-dx*sn+dz*cs;
     uv[2*i]=(kind+.018+.964*r)/3;uv[2*i+1]=.03+.94*h;
   }
   dirty=true
 }
 function state(obj){
  if(!track.has(obj))track.set(obj,{x:0,z:0,on:false,start:false});
  return track.get(obj)
 }
 function runner(ref){
  const a=state(ref);ref.getWorldPosition(p);
  if(p.y>.09){a.on=false;return}
  const dx=p.x-a.x,dz=p.z-a.z,r=hypot(dx,dz);
  if(a.on&&r<.17)return;
  if(a.on&&r<.79)write(0,a.x+.5*dx,a.z+.5*dz,.009,.19,r+.012,atan2(dx,dz),.596);
  a.on=true;a.x=p.x;a.z=p.z
 }
 function foot(ref,kind,size){
   const a=state(ref);ref.getWorldPosition(p);
   if(p.y>(kind===2?.038:.042)){a.on=false;return}
   if(a.on||p.y>(kind===2?.016:.026))return;
   a.on=true;
   if(a.start&&hypot(p.x-a.x,p.z-a.z)<size*.54)return;
   a.x=p.x;a.z=p.z;a.start=true;ref.getWorldDirection(toward);
   const yaw=kind===2?k.root.rotation.y+1.571:atan2(toward.x,toward.z);
   write(kind,p.x,p.z,.014,size*1.16,size*(kind===2?1.41:1.37),yaw,kind===2?.77:.74)
 }
 function tick(time,phase,kid){
   t=time;dirty=false;
   if(phase==='title'){marks.visible=false;return}
   for(let p of k.izler)runner(p);
   if(k.toynaklar)for(let p of k.toynaklar)foot(p,2,.218);
   if(phase==='intro'||phase==='final'){
     for(let y of f.izler)foot(y,1,.224);
     for(let y of b.izler)foot(y,1,.327)
   }
   if(kid?.root.visible)for(let y of kid.izler)foot(y,1,.19);
   let show=false;
   for(let i=0;i<full;i++){
     const span=t-born[i],a=(1-s(3.9,7.1,span))*alpha[i];if(a>.01)show=true;
     for(let j=i*16+3;j<i*16+16;j+=4)color[j]=a;
   }
   if(dirty)xy.needsUpdate=tex.needsUpdate=true;
   marks.visible=show;geo.setDrawRange(0,full*6);if(show)col.needsUpdate=true;
 }
 function clear(){full=cursor=0;track.clear();count.fill(0);marks.visible=false}
 clear();return {tick,clear,count,marks}
};