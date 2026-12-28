/* Ay Işığı Gölü. Su kıyısı, buz katları, kuzey ışıkları ve su üfleyen Lila.
   Göl kendi kameralarını veya ışıklarını açmaz. Işık ve gölge kasabadan gelir. */
(function(W){
'use strict';
const T=W.THREE,F=W.NoelKizak.Yontu;
const {PI,min,max,sin,cos,sqrt,abs,pow,floor}=Math,TAU=2*PI;
const clamp=x=>min(1,max(0,x)),lerp=(a,b,t)=>a+(b-a)*t;
const smooth=(a,b,t)=>{const x=clamp((t-a)/(b-a));return x*x*(3-x*2)};
const blue=0x367dbc,lagoon=0x178dbd,frost=0xacf2ff,snow=0xebf9ff,silver=0xacd4f8;
const honey=0xffba42,candy=0xe3304c,cream=0xfff6cc;
const paint=(a,b,t)=>new T.Color(a).lerp(new T.Color(b),t);
const toy=new T.MeshPhongMaterial({vertexColors:true,specular:0x333960,shininess:27,side:T.DoubleSide});
const shard=new T.MeshPhongMaterial({vertexColors:true,specular:0x365060,shininess:16,side:T.DoubleSide});
const silk=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});

function rng(value){return (l=0,h=1)=>lerp(l,h,((value=(Math.imul(value,1664525)+1013904223)>>>0)>>>6)/67108864)}
function group(par,x,y,z,name){const p=new T.Group();p.name=name;p.position.set(x,y,z);par.add(p);return p}
function shell(par,name,f,m=toy,shadow=false){
 const y=new F();f(y);return y.bitir(par,m,name,shadow)
}
function weave(f,rows,cols,fn,flip=false){
 const k=f.xyz.length/3;
 for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
  f.v(...fn(i/cols,j/rows,i,j));
  if(i&&j){
   const d=k+j*(cols+1)+i,c=d-1,b=c-cols,a=b-1;
   if(flip)f.ind.push(a,c,d,d,b,a);else f.ind.push(a,b,d,d,c,a)
  }
 }
}
let frostMap;
function mirror(){
 if(frostMap)return frostMap;
 const w=1280,h=384,canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
 const c=canvas.getContext('2d'),R=rng(86012);
 const hue=c.createLinearGradient(0,0,0,h);
 for(const [a,v] of [[0,'#9feaff'],[.065,'#41cade'],[.124,'#4195c7'],[.24,'#597fc6'],[.41,'#77aeeb'],[.58,'#589adc'],[.731,'#4a8dd4'],[.894,'#3db9db'],[.962,'#7ce9fe'],[1,'#dbfaff']])hue.addColorStop(a,v);
 c.fillStyle=hue;c.fillRect(0,0,w,h);
 function glide(x,y,rx,ry,a,hue){
  c.fillStyle=hue;c.beginPath();c.ellipse(x,y,rx,ry,a,0,TAU);c.fill()
 }
 // Buz içindeki incecik katmanlar. Aynı yerde tekrarlanmayan çizik ve parlamalar.
 for(let j=0;j<328;j++){
  const x=R(0,w),y=R(0,h);
  glide(x,y,R(6,154),R(1,19),-.102+sin(x*.014)*.036,j%4?'#a8f9fc11':'#3038800e')
 }
 for(let j=0;j<132;j++){
  const x=R(0,w),y=R(0,h),r=R(21,81);
  c.fillStyle=j%3?'#89ffe919':'#dee7ff23';
  c.beginPath();c.moveTo(x-r,y);c.lineTo(x+r,y-.78*r);c.lineTo(x+r*.69,y-.24*r);c.closePath();c.fill()
 }
 c.lineCap='round';
 for(let i=0;i<1398;i++){
  const x=R(0,w),y=R(0,h),w0=R(1,17);
  glide(x,y,w0,.33+R()*.87,-.1+R(-.048,.04),i%4?'#e9ffff42':'#254b8c23')
 }
 function slash(x,y,dx,dy,width,depth){
  const n=3+floor(R(1,3)),ax=dx/n,ay=dy/n;
  c.beginPath();c.moveTo(x,y);
  let qx=x,qy=y;
  for(let j=1;j<=n;j++){
   qx=x+j*ax+R(-6,6);qy=y+j*ay+R(-8,8);c.lineTo(qx,qy)
  }
  c.lineWidth=width*2.4;c.strokeStyle='#3875be5a';c.stroke();
  c.lineWidth=width;c.strokeStyle='#d1fdff96';c.stroke();
  if(depth)slash(qx,qy,dx*R(-.93,.47),dy*.564,.61*width,depth-1)
 }
 for(const side of [-1,1])for(let j=0;j<16;j++)slash(R(0,w),side===-1?h:0,R(-74,69),R(31,136)*side,R(.854,1.719),1);
 for(let i=0;i<14;i++){
  const x=R(-25,w),y=R(102,h-74);
  c.strokeStyle='#efffff85';c.lineWidth=1.05;
  for(let j=0;j<2;j++){
   c.beginPath();c.moveTo(x,y+j*3.6);c.quadraticCurveTo(x+R(36,63),y-12+j*5,x+145,y+28+j*4.86);c.stroke()
  }
 }
 // Küçük buz kabarcıkları.
 for(let j=0;j<217;j++){
  const x=R(0,w),y=R(8,h-8);
  for(let n=0;n<4;n++){
   const r=R(.422,2.213),u=x+n*4,v=y+R(-5,5);
   glide(u,v,r,r,.01,'#98fafd82');glide(u,v-.655*r,r*.68,r*.45,0,'#ffffffaf')
  }
 }
 // Kıyı, birden kesilen mavi bir şerit yerine giderek çözülen beyaz bir kabuktur.
 for(let j=0;j<2;j++){
  c.save();if(j){c.translate(w,0);c.scale(-1,1)}
  const coat=c.createLinearGradient(0,0,84,0);
  coat.addColorStop(0,'#dbebff');coat.addColorStop(.151,'#dbeafff2');
  coat.addColorStop(.382,'#b0ecffd7');coat.addColorStop(.662,'#87f8ff6b');coat.addColorStop(1,'#e0ffff00');
  c.fillStyle=coat;c.fillRect(0,0,84,h);
  for(let i=0;i<505;i++){
   const f=R(0,1),y=R(0,h),x=13+51*f*f+7*cos(y*.049)+2.122*sin(y*.187);
   glide(x,y,R(1.41,5.883),R(1.76,6.156),.24,i%4?'#f2ffff6a':'#93d8ff64')
  }
  c.restore()
 }
 const tex=frostMap=new T.CanvasTexture(canvas);
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
 return tex
}
function iceSheet(root,reach){
 const mat=new T.MeshPhongMaterial({
  map:mirror(),vertexColors:true,color:0xe5f3ff,specular:0x3c5e72,shininess:19,side:T.DoubleSide
 });
 const f=new F(),uv=[],norm=[];
 const surf=0.0051;
 // Yüzey düz kalır. Çok hafif yön değişimi veren normaller ayın parıltısını gezdirir.
 weave(f,13,84,(a,b,i,j)=>{
   const {x,back,front,axis,edge}=reach(a),z=axis+lerp(front,back,b);
   const roll=((2*b-1)**2-.883+.144*sin(26*b)+.177*sin(7*b))*(1-edge)*(a<.5?1:-1);
   uv.push(a,b);norm.push(.052*sin(x*1.36+z*.81),1,.077*cos(z*4+x*.715)+.041*sin(x*.777));
   const d=smooth(0,.032,min(a,1-a))*smooth(0,.041,min(b,1-b));
   return [x+roll,surf,z,paint(0xfcfcff,0xffffff,d),.93+.07*cos(i*.571+b*.834)]
 });
 const o=f.bitir(root,mat,'Lacivert cam buz',false);
 o.geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 o.geometry.setAttribute('normal',new T.Float32BufferAttribute(norm,3));o.receiveShadow=true;
 return surf
}

function archipelago(root,reach,river){
 const R=rng(1383),FROST=new F(),ice=new F(),twinkle=[];
 function facet(x,y,z,height,wide,tilt,j){
   const n=5,turn=R(.16,.59),points=[];
   for(let k=0;k<n;k++)points.push([cos(turn+TAU*k/n),sin(turn+TAU*k/n)]);
   const east=j%3===1,base=east?0x6956ad:0x2876b1;
   for(let i=0;i<n;i++){
    const color=i===3?0xa4eeff:i===1?(east?0x928fe9:0x309bd7):i===0?0x63dfeb:0x45b8da;
    weave(ice,3,1,(s,t,d,b)=>{
     const r=[.86,1,.827,0][b]*wide,p=points[(i+d)%n],v=[0,.31,.752+.047*p[0],1][b];
     return [x+r*p[0]+height*tilt*v,y+height*v,z+r*p[1],b===3?snow:b===0?base:b===2?paint(color,snow,.389):color]
    },true)
   }
   if(height>1.122){
    const u=x+height*tilt;
    twinkle.push([u,y+height,z,.145+height*.033]);
    FROST.yildiz(x+tilt*height*.581,y+height*.598,z+wide*.859,wide*.387,cream,.558,4,.0)
   }
 }
 function shelf(x,z,w,d,h,blueIce=false){
  const sides=7,points=[];
  for(let i=0;i<sides;i++){
   const a=i*TAU/sides,u=R(.863,1.123);points.push([u*cos(a),u*sin(a),R(.864,1.067)])
  }
  const stone=blueIce?0x474e92:0x2876aa,enamel=blueIce?0x837be1:0x1ebdd3;
  weave(ice,5,sides,(u,t,i,j)=>{
    const r=[.977,1,.939,.987,.89,0][j],v=[-.35,.135,.658,.768,.946,1.014][j];
    const c=[stone,enamel,0x67ecf6,0x8fd8ff,snow,snow][j],p=points[i%sides];
    return [x+w*r*p[0],j? h*v*p[2]:-.314,z+d*r*p[1],c]
  },true)
 }
 for(const side of [-1,1]){
  const front=side>0;
  // Camsı çekirdek, farklı kalınlıklarda iki mavi kat, üstte ince kırağı.
  weave(ice,5,84,(u,t,i,j)=>{
    const {x,front:q,back,axis,edge}=reach(u),p=front?q:back;
    const h=(front?.097:.167)*(.469+.236*sin(x*1.864)+.247*cos(.895*x));
    const offset=[.028,.053,.127,.252,.366,.541][j]*(front?1:1.568);
    const c=[0x438acc,0x3bcfe1,0x8bfcff,0xb6ecff,snow,0xd0e1ff][j];
    const v=[-.026,.061,.293,.762,1,-.052][j];
    return [x,.011+h*v,axis+p+side*(offset-.122),c]
  },side>0);
  if(!front)for(let i=0;i<20;i++){
    const a=(i+.5)/20,{x,axis,back}=reach(a);
    if(a<.069||a>.93||abs(x-river)<4.78)continue;
    const w=R(1.613,2.75),h=R(.236,.851);
    shelf(x,axis+back-1.097,w,R(.916,1.48),h,i%4===1);
    shelf(x-.418,axis+back-2.404,w*1.412,1.775,h+R(.349,.674),i%3===2)
  }
  if(front)for(let i=1;i<17;i++){
    const {x,axis,front:q,edge}=reach((i+.5)/18);
    shelf(x,axis+q+R(.736,1.233),R(.749,1.722),R(.622,1.013),R(.15,.383),i%3===0)
  }
 }
 // Yan şeritlerde penguenlere en az üç metre net açıklık kalır.
 for(const [a,h] of [[.127,1.324],[.216,2.156],[.345,1.429],[.591,2.036],[.794,1.218],[.91,1.736]]){
  const {x,axis,back}=reach(a),z=axis+back-.691;
  for(let j=-2;j<=2;j++){
    const height=h*R(.839,1.114)*(1-.243*abs(j));
    facet(x+.377*j,.127,z+R(-.267,.298),height,.335+height*.081,.165*j,j+2)
  }
  for(let j=0;j<5;j++)ice.ova(x-1.232+.599*j,.163,z+.516,.473,.244,R(.336,.497),j%3?snow:silver,6,4)
 }
 for(const a of [.13,.38,.613,.827]){
   const {x,axis,front:q}=reach(a);
   for(let j=-1;j<=1;j++)facet(x+.237*j,.063,axis+q+.654,R(.345,.851)*(1-.26*abs(j)),.208,.27*j,j+3)
 }
 // Arkadaki su kıyısında yuvarlanmış buz adacıkları.
 for(let j=0;j<17;j++){
  const {x,axis}=reach(R(.05,.95));
  const h=R(.263,.617),d=R(.644,1.73),z=axis-R(10.927,14.292);
  shelf(x,z,d,1.12,h,j%3===1);
  if(j%6===0)facet(x,h*.561,z,R(1.382,2.652),.426,R(-.23,.21),j)
 }
 ice.bitir(root,shard,'Kat kat buz ve kırağı',false).receiveShadow=true;
 FROST.bitir(root,silk,'Kristal göbekleri',false);
 return twinkle
}

function glitter(root,reach,twinkles){
 const R=rng(23486),pos=[],col=[],edges=[],idx=[];
 const a=new T.BufferGeometry();
 function add(x,y,z,size,c,boost=1){
  const k=pos.length/3,phase=R(0,TAU),cc=new T.Color(c);
  for(let j=0;j<4;j++){
   pos.push(x,y,z);edges.push(j===0||j===3?-size:size,j<2?-size:size,size,phase);col.push(cc.r*boost,cc.g*boost,cc.b*boost)
  }
  idx.push(k,k+1,k+2,k+2,k+3,k)
 }
 for(const [x,y,z,size] of twinkles)add(x,y,z,size*2.116,0x9fefff,1.433);
 for(let j=0;j<114;j++){
  const {x,axis,back,front}=reach(R(.025,.99)),q=lerp(back+.264,front-.249,R());
  add(x,R(.032,.097),axis+q,R(.071,.275),j%5?0xccffff:0xfab3fa)
 }
 a.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 a.setAttribute('tint',new T.Float32BufferAttribute(col,3));
 a.setAttribute('edge',new T.Float32BufferAttribute(edges,4));a.setIndex(idx);
 const m=new T.ShaderMaterial({
  blending:T.AdditiveBlending,depthWrite:false,transparent:true,toneMapped:false,
  uniforms:{p:{value:new T.Vector3()}},
  vertexShader:'uniform vec3 p;attribute vec4 edge;attribute vec3 tint;varying vec2 v;varying vec3 c;void main(){float x=position.x-p.y;float amp=pow(.5+.5*sin(p.x*2.46+edge.w),8.)*(.68+.41*p.z)+p.z*.37*max(0.,1.-abs(x-2.)*.17);vec4 m=modelViewMatrix*vec4(position,1.);m.xy+=edge.xy*(.47+.72*amp);v=edge.xy/edge.z;c=tint*amp;gl_Position=projectionMatrix*m;}',
  fragmentShader:'varying vec2 v;varying vec3 c;void main(){float r=dot(v,v);if(r>1.)discard;vec2 q=abs(v);float a=max(0.,1.-9.*min(q.x,q.y))*(1.-sqrt(r));gl_FragColor=vec4(c,.55*exp(-6.2*r)+a*a);}'
 });
 const o=new T.Mesh(a,m);o.renderOrder=1;o.name='Pırıl pırıl kırağı';root.add(o);
 return (t,x,h)=>m.uniforms.p.value.set(t,x,h)
}
// Karşı kıyıdaki kristaller, teknenin renkleri ve kızağın feneri su altına süzülür.
function gleam(root,reach,moving=false){
 const R=rng(4218),pos=[],col=[],alpha=[],idx=[];
 function patch(x,z,w,h,color,opacity){
  const c=new T.Color(color),n=pos.length/3;
  for(let i=0;i<5;i++){
   const f=i*PI*.5;
   pos.push(i?x+w*cos(f):x,.0092,i?z+h*sin(f):z);col.push(c.r,c.g,c.b);alpha.push(i?0:opacity);
   if(i)idx.push(n,n+i,n+i%4+1)
  }
 }
 if(moving){
  patch(-.04,.818,2.114,1.492,0xff4361,.136);
  patch(1.268,.719,.874,1.593,0xffaf39,.264);
  for(let i=0;i<14;i++)patch(1.236+R(-.185,.175),.46+1.542*i/13,R(.169,.584),R(.053,.157),0xffbd61,R(.116,.344))
 }else{
  for(let i=0;i<66;i++){
    const {x,axis,back}=reach((i+.5)/66),q=axis+back+R(.67,1.754);
    const inPort=i>27&&i<39;
    patch(x,q,R(.28,.83),R(.765,1.954),inPort?(i%3?0xff5c67:0x47ffed):0x83ffff,.24);
    for(let n=0;n<4;n++)patch(x+R(-.154,.253),q+R(.341,1.358),R(.114,.613),.083,inPort?0xffce73:0x9af8ff,.295)
  }
 }
 const geo=new T.BufferGeometry(),rgba=[];for(let i=0;i<alpha.length;i++)rgba.push(col[i*3],col[i*3+1],col[i*3+2],alpha[i]);
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(rgba,4));geo.setIndex(idx);
 const o=new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,forceSinglePass:true}));
 o.name=moving?'Fenerin izi':'İskele ışıkları';root.add(o);return o
}

function inlet(root,x,z){
 const pool=group(root,x,0,z,'Ay ışığı pınarı'),R=rng(98321);
 shell(pool,'Mavi su ve kırık kıyı',f=>{
  const levels=[[.001,.016,0x13437c],[.534,.018,0x115990],[.692,.024,0x137fc4],[.835,.027,0x1dadd3],[.917,.116,0x6addfc],[.926,.199,frost],[.979,.119,snow],[1,.036,blue],[1.05,-.075,silver]];
  weave(f,levels.length-1,39,(u,v,i,j)=>{
   const a=u*TAU,k=1+.032*cos(7*a)+.056*sin(4*a),[r,h,c]=levels[j];
   return [2.52*cos(a)*k*r,h+.047*r**3*sin(a*8),1.682*sin(a)*k*r,c]
  });
  for(let j=0;j<24;j++){
   const a=j*TAU/24,r=.962+.06*sin(4*a),w=R(.183,.419);
   f.ova(2.58*cos(a)*r,.138,1.729*sin(a)*r,w,.158,w*.737,j%5?snow:frost,7,4)
  }
 },shard);
 const foam=shell(pool,'Sıçrayan köpük',f=>{
  for(let i=0;i<28;i++) {
   const a=TAU*i/28;
   f.ova(1.345*cos(a),.136+.041*sin(5*a),1.09*sin(a),R(.128,.228),R(.063,.162),R(.114,.192),i%4?frost:snow,6,4)
  }
  for(let i=0;i<5;i++){
   const points=[];
   for(let j=0;j<=7;j++){const a=i*1.261+j*.091;points.push([1.819*cos(a),.076,1.238*sin(a)])}
   f.tel(points,.022,0x7ef8fa,4)
  }
 },silk);
 return {pool,foam}
}
function beluga(root,x,z){
 const {pool,foam}=inlet(root,x,z);
 const body=group(pool,-.184,.66,0,'Lila • mavi balina');
 const indigo=0x124b9b,skin=0x1590d9,milk=0xfff6da,pupil=0x231930,blush=0xff6792;
 const skinTone=t=>paint(0x21cbe1,0x316cc8,smooth(-.43,.98,t));
 const face=(u,y)=>.161+1.024*sqrt(max(0,1-(u/1.151)**2-((y+.267)/.674)**2));
 shell(body,'Çilli yüz ve örgü bere',f=>{
  f.ova(0,0,0,1.303,.99,1.11,skinTone,24,14);
  f.ova(0,-.267,.161,1.151,.674,1.024,t=>paint(0x9ddbeb,milk,smooth(-1,.315,t)),20,11);
  // Gülümseme ve minik yanaklar.
  const arc=[];
  for(let j=-8;j<=8;j++){
   const u=j*.056,y=-.261+.126*pow(j/8,2);
   arc.push([u,y,face(u,y)+.024])
  }
  f.tel(arc,t=>.017+.027*sin(PI*t),pupil,6);
  f.ova(0,-.304,face(0,-.30)+.009,.17,.082,.029,pupil,10,6);
  f.ova(0,-.333,face(0,-.33)+.029,.115,.044,.019,blush,10,4);
  for(const s of [-1,1]){
   f.ova(s*.739,-.088,.919,.138,.082,.04,blush,10,5,0,s*.51);
   for(let j=0;j<3;j++)f.ova(s*(.695+.048*j),-.069+.036*(j%2),.971-.025*j,.013,.014,.017,milk,6,4);
   for(let j=0;j<3;j++){
    const u=.892+j*.151,y=.374-.072*j;
    f.ova(s*u,y,.705-.135*j,.082,.072,.036,0x83f3fb,8,4,0,s*.91)
   }
  }
  f.ova(.317,.948,-.1,.185,.066,.136,0x143876,13,5);
  // Bere, yarım ay biçimiyle su deliğinin soluna oturur.
  f.sup([[-.568,.786,.033,.442,.444],[-.626,.969,.036,.432,.412],[-.716,1.139,.04,.41,.386],[-.797,1.252,.019,.376,.309],[-.942,1.326,0,.288,.232],[-1.078,1.275,.001,.188,.139],[-1.235,1.114,.005,.074,.075]],candy,14);
  for(let j=0;j<13;j++){
   const a=j*TAU/13;
   f.ova(-.561+.394*cos(a),.806+.174*cos(a),.024+.427*sin(a),.137,.143,.126,milk,8,5,.137)
  }
  f.ova(-1.246,1.118,.038,.187,.186,.189,milk,10,6);
  f.yildiz(-.748,1.082,.449,.122,honey,1.1,5,.259);
 },toy);
 const eyes=group(body,0,.128,0,'Kocaman gözler');
 shell(eyes,'Parlak gözler',f=>{
  for(let s of [-1,1]){
   f.ova(s*.526,0,.999,.185,.218,.077,indigo,12,7,0,s*.357);
   f.ova(s*.526,.014,1.018,.167,.206,.086,milk,12,7,0,s*.357);
   f.ova(s*.505,.016,1.052,.131,.171,.086,pupil,12,7,0,s*.357);
   f.ova(s*.494-.036,.084,1.137,.048,.058,.018,0xffffff,8,5);
   f.ova(s*.523+.021,-.028,1.136,.022,.025,.014,0xabfaff,6,4)
  }
 },toy);
 const fluke=group(body,.577,-.243,-.428,'Çatal kuyruk');
 shell(fluke,'Yelpaze',f=>{
   f.sup([[0,0,0,.552,.511],[.373,.036,0,.498,.451],[.704,.14,0,.333,.373],[.959,.309,0,.258,.292],[1.102,.566,0,.191,.219],[1.166,.833,.014,.133,.133]],skin,11);
   for(let s of [-1,1])f.sup([[1.142,.686,0,.131,.105],[1.156+s*.207,.829,.03,.165,.195],[1.163+s*.418,.952,.095,.119,.213],[1.188+s*.518,1.144,.123,.081,.124],[1.193+s*.578,1.291,.127,.024,.026]],s===1?0x217dda:0x18a8dd,9)
 },toy);
 const fins=[-1,1].map(s=>{
   const p=group(body,s*.961,-.261,.507,'El sallayan yüzgeç');
   shell(p,'Yüzgeç',f=>{
    f.sup([[0,0,0,.151,.211],[.18*s,.001,.164,.165,.236],[.455*s,.045,.352,.165,.246],[.647*s,.096,.421,.124,.187],[.75*s,.202,.413,.047,.087],[.78*s,.255,.407,.009,.008]],skinTone(.11),10);
    f.ova(s*.537,.035,.552,.081,.052,.022,0x8de8f1,7,4)
   });return p
 });
 const fountain=spray(body),splash=wake(pool);
 body.scale.setScalar(1.136);
 return function(t,c,joy,age,pulse){
  const look=clamp((c+8.221)/13.672),elev=smooth(-13.68,-9.08,c)*(1-smooth(4.87,9.87,c));
  const dive=.071*sin(3.378*t)+.082*cos(2.192*t);
  // Geyik boynuzlarının arasına gelmeden suyu yarıp yükselir.
  // Kalkışta avuçları açık, inişte küçük bir dalış ve yüzgeç selamı.
  const gecis=(c+4.315)/5.43;
  const yay=max(0,1-gecis*gecis),kalkis=yay*smooth(0,.302,yay);
  const dal=smooth(-11.35,-10.036,c)*(1-smooth(-10.036,-9.221,c));
  const inis=smooth(.79,1.864,c)*(1-smooth(1.864,3.218,c));
  const leap=.264*sin(PI*smooth(0,.76,age))+.114*pulse+1.674*kalkis-.214*dal-.238*inis;
  const rise=elev*(.921+leap+.09*joy);
  body.position.y=-2.211+3.244*elev+dive+leap;
  body.rotation.set(-.034-.072*sin(t*3.184),-.472+.764*look,-.06+.085*cos(t*2.932)+.066*joy-.194*kalkis*gecis);
  body.visible=elev>.128;
  foam.scale.setScalar(.736+.289*rise+.047*sin(4.581*t));foam.position.y=.037*sin(t*5.872);foam.rotation.y=.031*cos(t*4.082);
  splash(t,c,joy,age);
  if(!body.visible)return;
  const blink=(t+.88)%2.929;
  eyes.scale.y=1-.946*smooth(0,.061,blink)*(1-smooth(.081,.148,blink));
  fluke.rotation.z=.137+.262*sin(t*4.338)+.194*joy;
  fins[0].rotation.z=-.537-.431*sin(t*7.978)-.285*joy+.13*kalkis;fins[1].rotation.z=.121+.269*cos(t*6.461)+.212*kalkis;
  fountain(t,elev,joy,age,pulse)
 }
}

const dropGlass=new T.MeshPhongMaterial({specular:0xb4fafe,shininess:44,emissive:0x145481});
const streamGlass=new T.MeshPhongMaterial({specular:0xbcfaff,shininess:35,emissive:0x10758d,vertexColors:true,side:T.DoubleSide});
function spray(body){
 const sp=group(body,.317,.991,-.103,'Su püskürten Lila');
 function path(s,u,k=1){
  const h=s===1?1.059:.832;
  return [s*u*(.462+.682*u)*k,.828+h*3.6*u*(1-1.115*u),.172*sin(u*4.841+s*.431)-.026]
 }
 shell(sp,'Çifte su kemeri',f=>{
  f.sup([[0,-.021,0,.106,.111,lagoon],[0,.168,0,.082,.076,0x51ebff],[0,.548,.047,.101,.114,0x1aaae4],[0,.854,.052,.159,.171,0x7eeaff],[.013,1.086,.064,.159,.141,0x51ddff],[-.023,1.337,.097,.078,.096,snow],[.031,1.523,.094,.015,.017,snow]],frost,9);
  f.tel([[.04,.063,.085],[.023,.289,.105],[.048,.844,.179],[-.033,1.282,.198]],.024,snow,5,7);
  for(const s of [-1,1]){
   const a=[],b=[];
   for(let i=0;i<16;i++){
    const t=.813*i/15,r=.086+.023*sin(8.19*t)-.052*t;
    const [x,y,z]=path(s,t);
    a.push([x,y,z,r,r,t>.64?0x7defff:t>.2?0x45d8ec:0x68f4ff]);
    if(i<12)b.push([x+s*.029,y+.041,z+r*.834])
   }
   f.sup(a,0x21bbce,8);f.tel(b,.018,snow,5);
   f.ova(...path(s,.834),.071,.104,.092,frost,8,6,s*.35)
  }
 },streamGlass);
 const qty=24;
 const points=new T.InstancedMesh(new T.SphereGeometry(1,7,4),dropGlass,qty);
 sp.add(points);points.instanceMatrix.setUsage(T.DynamicDrawUsage);points.boundingSphere=new T.Sphere(new T.Vector3(0,.55,0),3.6);
 const pivot=new T.Object3D(),cols=[0xebffff,0x81e4fe,0x4ae5ff,0xa0fffd],dy=new T.Vector3(0,1,0),d=new T.Vector3();
 function pearl(i,x,y,z,w,h,a,b){
   pivot.position.set(x,y,z);pivot.quaternion.setFromUnitVectors(dy,d.set(a,b,0).normalize());pivot.scale.set(w,h,w);
   pivot.updateMatrix();points.setMatrixAt(i,pivot.matrix)
 }
 for(let i=0;i<qty;i++)points.setColorAt(i,new T.Color(cols[i%4]));
 return (t,live,joy,age,pulse)=>{
  const blast=(.669+.126*sin(t*3.211)+.44*joy+.342*pulse)*(1-.184*smooth(1.93,3.1,body.position.y));
  sp.visible=live>.672;
  if(!sp.visible)return;
  const sz=smooth(.672,.997,live),spread=.872+.134*joy+.057*sin(2.751*t);
  sp.scale.set(sz*spread,sz*blast,sz);sp.rotation.z=.033*sin(t*5.142);
  let i=0;
  for(const s of [-1,1]){
   for(let j=0;j<6;j++){
    const f=(j/6+.95*t+.031*j+.16*s+1)%1;
    const h=(s===1?1.033:.841)+.174*sin(j*2.567),r=(.043+.017*cos(j*7.188))*(1-.68*smooth(.79,1,f));
    const a=s*(.787+.588*f+.126*sin(j*1.742));
    pearl(i++,a*f,.833+h*4.82*f*(1-1.12*f),.183+.28*sin(j*2.81)*f,r,r*1.62,a,h*4.82*(1-2.24*f))
   }
   for(let j=0;j<6;j++){
    const f=(j/6+t*1.384+1+s*.077)%1,u=.842+.347*f;
    const [x,y,z]=path(s,u);
    const r=(.043+.023*cos(j*7.357))*(1-.74*f);
    pearl(i++,x+.134*sin(j*1.65)*f,y,z-.176*cos(j*1.675),r,r*1.447,1.54*s,-4.2)
   }
  }
  points.instanceMatrix.needsUpdate=true
 }
}
// Yüzeyden sıçrayan damlaların hızı, balinanın yükselişi ve suya inişine bağlı.
function wake(group){
 const count=16,gem=new T.InstancedMesh(new T.SphereGeometry(1,6,4),dropGlass,count);
 const pivot=new T.Object3D(),data=[],R=rng(77311);
 for(let j=0;j<count;j++){
   const a=TAU*j/count+R(-.119,.123);
   data.push([cos(a),sin(a),R(.531,1.183),R(.041,.084),R(.636,1.27)]);
   gem.setColorAt(j,new T.Color(j%4?0x75eaff:0xffffff))
 }
 group.add(gem);gem.name='Zıplayan balinanın damlaları';
 gem.instanceMatrix.setUsage(T.DynamicDrawUsage);
 gem.boundingSphere=new T.Sphere(new T.Vector3(0,.703,0),2.394);
 return function(t,offset,joy,age){
   const q=(v,w)=>1-smooth(0,w,abs(offset-v));
   const energy=min(1.54,1.16*q(-8.612,3.618)+.8*q(-4.386,3.18)+1.26*q(1.109,3.117)+.622*q(7,1.916)+.471*joy);
   gem.visible=energy>.031;if(!gem.visible)return;
   for(let j=0;j<count;j++){
     const [u,v,h,r,d]=data[j],f=(t*d+.129*j)%1;
     const width=r*energy*(1-.4*f),y=4*f*(1-f)*energy;
     pivot.position.set(u*(1.172+.973*f),.089+h*y,v*(.932+.487*f));
     pivot.scale.set(width,width*(1+abs(.5-f)*1.35),width);
     pivot.rotation.z=.846*u*(2*f-1);
     pivot.updateMatrix();gem.setMatrixAt(j,pivot.matrix)
   }
   gem.instanceMatrix.needsUpdate=true
 }
}


// Aynı sahne hem beş küçük adımda, hem doğrudan çağrıldığında hazırlanabilir.
// Ara durum bir tek iskeleye ait. Dünya nesneleri göl teslim edildikten sonra burada tutulmaz.
let calisma=null;
function ilerle(a,b){
 if(!calisma||calisma.a!==a||calisma.b!==b)calisma={a,b,plan:kur(a,b),sonuc:null};
 if(!calisma.sonuc){
  const adim=calisma.plan.next();if(adim.done)calisma.sonuc=adim.value
 }
 return !!calisma.sonuc
}
W.NoelGol=function(a,b){
 while(!ilerle(a,b)){}
 const sonuc=calisma.sonuc;calisma=null;return sonuc
};
W.NoelGol.hazirla=ilerle;
function* kur(startX,endX){
 const root=new T.Group();root.name='Ay Işığı Gölü';
 const way=W.NoelHarita.z,X=W.NoelHarita.yer[14].x,river=startX+38.5;
 const west=max(startX+8.49,X+4.77),east=min(endX-4.85,X+66.76);
 function reach(u){
  const x=lerp(west,east,u),axis=way(x),edge=smooth(0,.129,min(u,1-u));
  const rnd=.176*cos(x*1.32)+.051*sin(x*3.47);
  const front=lerp(1.55,3.388,edge)+rnd,back=lerp(-1.633,-7.625,edge)+rnd;
  return {x,back,front,axis,edge}
 }
 mirror();yield;
 iceSheet(root,reach);yield;
 const tips=archipelago(root,reach,river);yield;
 const tw=glitter(root,reach,tips);
 gleam(root,reach);const lamp=gleam(root,reach,true);
 yield;
 const whaleX=startX+51.164,whale=beluga(root,whaleX,way(whaleX)-5.842);
 function tick(time,p={}){
  const u=clamp(p.u||0),x=Number.isFinite(p.x)?p.x:lerp(startX,endX,u);
  const joy=clamp(p.neseli||0),age=p.son??99,pulse=sin(PI*smooth(0,.977,age));
  tw(time,x,joy);whale(time,x-whaleX,joy,age,pulse);
  lamp.visible=x>west&&x<east;
  if(lamp.visible){
   lamp.position.set(x,0,way(x)+.804*sin((u*16.932+.923)*1.77));
   lamp.material.opacity=smooth(west,west+4,x)*(1-smooth(east-4,east,x))*(.855+.153*sin(time*5)+.422*joy)
  }
 }
 tick(0,{x:startX});return {root,tick}
}
})(window);

