/* Feza ve Noel Baba — paylaşılan oyuncak atölyesi. Y yukarı, yol +X'e. */
'use strict';
window.Kar=(()=>{
 const T=THREE,{PI,sin,cos,pow,max,min,abs,sqrt,round,exp}=Math,TU=2*PI,C=x=>new T.Color(x),V=(x,y,z)=>new T.Vector3(x,y,z);
 const clamp=(x,a=0,b=1)=>min(b,max(x,a)), mix=(a,b,k)=>a+(b-a)*k, s=(a,b,x)=>{const k=clamp((x-a)/(b-a));return k*k*(3-2*k)}, vel=(k,dt)=>1-exp(-dt*k), pop=k=>1-pow(1-k,3)*cos(k*5.1);
 function seed(n){return ()=>{n=Math.imul(n,1664525)+1013904223|0;return (n>>>0)/4294967296}}
 function group(parent,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);if(parent)parent.add(g);return g}
 const bGeo=new T.BoxGeometry(),gBall=new T.SphereGeometry(1,12,9),gEgg=new T.SphereGeometry(1,18,13),gNub=new T.SphereGeometry(1,8,6),gLathe=new T.CylinderGeometry(1,1,1,12),gLow=new T.CylinderGeometry(1,1,1,7),gCone=new T.ConeGeometry(1,1,12);
 const cache=new Map(),mat=new Map();
 function material(color,style=''){
   if(color?.isMaterial)return color;
   const idx=color+':'+style;if(mat.has(idx))return mat.get(idx);
   const prop={color};let m;
   if(style==='light')m=new T.MeshBasicMaterial(prop);
   else if(style==='foil')m=new T.MeshPhongMaterial({...prop,specular:0xffd595,shininess:42});
   else m=new T.MeshLambertMaterial(prop);
   mat.set(idx,m);return m
 }
 function mesh(g,geo,color,x=0,y=0,z=0,sx=1,sy=sx,sz=sx,style=''){
   let o=new T.Mesh(geo,material(color,style));if(g)g.add(o);o.position.set(x,y,z);o.scale.set(sx,sy,sz);
   o.castShadow=style!=='light';o.receiveShadow=style!=='light';return o;
 }
 function cached(key,create){if(!cache.has(key))cache.set(key,create());return cache.get(key)}
 function rounded(a,b,d,r=.065,k=2){
  r=min(a*.495,b*.495,d*.495,r);
  const g=new T.BoxGeometry(a,b,d,k*2+1,k*2+1,k*2+1);
  const v=V(),p=V(),n=V(),h=V(a*.5,b*.5,d*.5),q=h.clone().addScalar(-r),m=q.clone().negate();
  let at=g.attributes;
  for(let i=0;i<at.position.count;i++){
   v.fromBufferAttribute(at.position,i);
   for(let key of ['x','y','z']){const u=abs(v[key]/h[key]);v[key]=Math.sign(v[key])*(q[key]+r*(u*(2*k+1)-1)/(2*k))}
   p.copy(v).clamp(m,q);n.copy(v).sub(p).normalize();p.addScaledVector(n,r);
   at.position.setXYZ(i,p.x,p.y,p.z);at.normal.setXYZ(i,n.x,n.y,n.z)
  }
  return g
 }
 function box(g,c,x,y,z,a,b,d,r=0,style=''){return r?mesh(g,cached(['r',a,b,d,r].join('|'),()=>rounded(a,b,d,r,1)),c,x,y,z,1,1,1,style):mesh(g,bGeo,c,x,y,z,a,b,d,style)}
 const ball=(g,c,x,y,z,a,b=a,d=a,style='',geo=gBall)=>mesh(g,geo,c,x,y,z,a,b,d,style);
 function cylinder(g,c,x,y,z,rt,rb,h,k=12,style=''){let geo=rt===rb?k===7?gLow:gLathe:rt===0?gCone:cached(['c',(rt/rb).toFixed(3),k].join('|'),()=>new T.CylinderGeometry(rt/rb,1,1,k));return mesh(g,geo,c,x,y,z,rb,h,rb,style)}
 const up=V(0,1,0),dv=V();
 function stick(g,c,x1,y1,z1,x2,y2,z2,r,r2=r,style=''){
   let len=dv.set(x2-x1,y2-y1,z2-z1).length();
   let o=cylinder(g,c,(x1+x2)/2,(y1+y2)/2,(z1+z2)/2,r2,r,len,7,style);
   o.quaternion.setFromUnitVectors(up,dv.normalize());return o
 }
 function ribbon(g,c,points,r=.027,style='',steps=16,k=6){const path=new T.CatmullRomCurve3(points.map(p=>p.isVector3?p:V(...p)));let geo=new T.TubeGeometry(path,steps,r,k,false);geo.userData.temp=true;return mesh(g,geo,c,0,0,0,1,1,1,style)}
 function star(g,c,x,y,z,size,style='light'){
  const geo=cached('star',()=>{const sh=new T.Shape();for(let i=0;i<10;i++){let a=PI*.5+i*PI/5,r=i%2?.505:1;sh[i?'lineTo':'moveTo'](cos(a)*r,sin(a)*r)}sh.closePath();let geo=new T.ExtrudeGeometry(sh,{depth:.11,bevelEnabled:true,bevelThickness:.068,bevelSize:.052,bevelSegments:2});geo.translate(0,0,-.055);return geo});
  return mesh(g,geo,c,x,y,z,size,size,size,style)
 }
 const lambert=new T.MeshLambertMaterial({vertexColors:true}),basic=new T.MeshBasicMaterial({vertexColors:true}),foil=new T.MeshPhongMaterial({vertexColors:true,specular:0xffebaf,shininess:37});
 // Statik oyuncak parçalarını renk ve normalleriyle tek indexed mesh olarak birleştir.
 function bake(g,{cast=true,receive=true}={}){
  let geoM=new Map(),tmp=new Set(),v=V(),col=C(),n=V(),t=new T.Matrix4(),nm=new T.Matrix3(),inv=new T.Matrix4();
  g.updateWorldMatrix(true,true);inv.copy(g.matrixWorld).invert();
  g.traverse(m=>{
   if(!m.isMesh||m.userData.skip)return;
   let mat=m.material,geo=m.geometry,attr=geo.attributes,idx=geo.index?.array,kind=mat.isMeshBasicMaterial?basic:mat.isMeshPhongMaterial?foil:lambert;
   if(!geoM.has(kind))geoM.set(kind,{p:[],i:[],n:[],c:[]});
   let w=geoM.get(kind),base=w.p.length/3;
   t.multiplyMatrices(inv,m.matrixWorld);nm.getNormalMatrix(t);
   for(let j=0;j<attr.position.count;j++){
    v.fromBufferAttribute(attr.position,j).applyMatrix4(t);n.fromBufferAttribute(attr.normal,j).applyNormalMatrix(nm);
    w.p.push(v.x,v.y,v.z);w.n.push(n.x,n.y,n.z);
    col.copy(mat.color);
    if(attr.color){col.r*=attr.color.getX(j);col.g*=attr.color.getY(j);col.b*=attr.color.getZ(j)}
    w.c.push(col.r,col.g,col.b)
   }
   if(idx)for(let j=0;j<idx.length;j++)w.i.push(base+idx[j]);else for(let j=0;j<attr.position.count;j++)w.i.push(base+j);
   if(geo.userData.temp)tmp.add(geo)
  });
  g.clear();tmp.forEach(t=>t.dispose());
  geoM.forEach(({p,i,n,c},m)=>{
    let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('normal',new T.Float32BufferAttribute(n,3));geo.setAttribute('color',new T.Float32BufferAttribute(c,3));geo.setIndex(i);
    let o=new T.Mesh(geo,m);o.castShadow=cast&&m!==basic;o.receiveShadow=receive&&m!==basic;g.add(o);
  });return g;
 }
 function canvasTexture(w,h,fn){let can=document.createElement('canvas');can.width=w;can.height=h;fn(can.getContext('2d'),w,h);let tx=new T.CanvasTexture(can);tx.colorSpace=T.SRGBColorSpace;return tx}
 function haloMap(type='glow'){
   return cached('a'+type,()=>canvasTexture(128,128,(x,w,h)=>{
    let grad=x.createRadialGradient(64,64,0,64,64,64);const stops=type==='glow'?[[0,1],[.07,.84],[.2,.53],[.48,.16],[.78,.04],[1,0]]:type==='shade'?[[0,.95],[.4,.8],[.8,.23],[1,0]]:[[0,1],[.74,.9],[1,0]];
    for(let [p,l] of stops)grad.addColorStop(p,'rgba(255,255,255,'+l+')');x.fillStyle=grad;x.fillRect(0,0,128,128);
   }))
 }
 function light(g,c,x,y,z,r,alpha=.4){let m=new T.SpriteMaterial({map:haloMap(),transparent:true,depthWrite:false,color:c,opacity:alpha,blending:T.AdditiveBlending,fog:false});let sp=new T.Sprite(m);sp.position.set(x,y,z);sp.scale.set(r,r,1);g.add(sp);return sp}
 const plane=new T.PlaneGeometry(1,1);
 function patch(g,c,x,y,z,w,d,opacity=.38,mode='shade'){
   let m=new T.MeshBasicMaterial({map:haloMap(mode==='shade'?'shade':'glow'),transparent:true,opacity,depthWrite:false,color:c,blending:mode==='shade'?T.NormalBlending:T.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
   let o=mesh(g,plane,m,x,y,z,w,d,1);o.rotation.x=-PI*.5;o.castShadow=false;o.receiveShadow=false;return o;
 }
 return {T,PI,TU,V,C,clamp,mix,s,vel,pop,seed,group,gBall,gNub,gEgg,material,mesh,cached,rounded,box,ball,cylinder,stick,ribbon,star,bake,canvasTexture,haloMap,light,patch,plane};
})();
