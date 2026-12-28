/* Dönüş yolunda beş mahallenin emaye fenerleri.
   Gökyüzü kadar serin bir kar, arkadan öne ilerleyen bir renk dalgası. */
(function(W){
'use strict';
const T=W.THREE,Y=W.NoelKizak.Yontu;
const {PI,sin,cos,min,max}=Math,TAU=PI*2;
const gold=0xfab037,pearl=0xfff2c3,honey=0xffd267,brass=0x9d441c,
 ruby=0xcc1639,rose=0xf43859,wine=0x781830,deep=0x182e51,green=0x0c6758,
 jade=0x25cf91,icicle=0x74eeff,snow=0xeefaff;
const palette=[
 [0xb8183b,0xf23d48,0xffac3d],
 [0x005849,0x008e79,0xffad92],
 [0x1464a9,0x2d9bd4,0x77edff],
 [0x4f337e,0x8851af,0xff929a],
 [0xab203c,0xe9325b,0xffce56]
];
const metal=new T.MeshPhongMaterial({shininess:38,specular:0x462a1f,vertexColors:true,side:T.DoubleSide});
const light=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
function coin(f,x,y,z,r,d,c,n=16){
 const a=f.xyz.length/3;
 for(const [rr,df] of [[.962,-1],[1,-.32],[1,.57],[.927,1]]){
  const offset=f.xyz.length/3;
  for(let j=0;j<n;j++){
   const q=TAU*j/n;f.v(x+cos(q)*rr*r,y+sin(q)*rr*r,z+df*d,c,.97+.06*sin(q))
  }
  if(offset>a)f.kopru(offset-n,offset,n)
 }
 const h=a+3*n;for(let j=1;j<n-1;j++)f.ind.push(a,a+j+1,a+j,h,h+j,h+j+1)
}
// Kavisler bir kolyeye oyulan beş kalbin ortak yuvarlak omuzlarını belirler.
function heart(){
 const pts=[];
 function curve(a,b,c,d,n){
  for(let i=0;i<n;i++){
   let u=i/n,h=1-u,blend=j=>a[j]*h*h*h+b[j]*3*h*h*u+c[j]*3*h*u*u+d[j]*u*u*u;
   pts.push([blend(0),blend(1)])
  }
 }
 curve([0,-1.209],[.114,-1.186],[1.291,-.535],[1.291,.354],10);
 curve([1.291,.354],[1.291,1.107],[.449,1.278],[.107,.792],9);
 curve([.107,.792],[.052,.733],[.042,.698],[0,.698],2);
 pts.push([0,.698]);
 for(let i=pts.length-2;i>0;i--)pts.push([-pts[i][0],pts[i][1]]);
 return pts
}
const contour=heart();
function enamel(f,lit,i,glow){
 const [base,face]=palette[i],n=contour.length;
 const path=[
  [.848,-.172,brass],[.968,-.153,brass],[1,-.091,brass],[1,.038,gold],[.98,.103,pearl],
  [.95,.127,gold],[.853,.128,gold],[.802,.099,brass],[.771,.091,base],[.706,.126,base],
  [.604,.143,face]
 ];
 for(let j=0;j<path.length;j++){
  const [s,z,c]=path[j],start=f.xyz.length/3;
  for(const [x,y] of contour)f.v(x*s,y*s,z,c,.966+.164*y);
  if(j)f.kopru(start-n,start,n)
 }
 const top=f.v(0,-.09,.168,face),bottom=f.v(0,0,-.177,brass);
 for(let k=0;k<n;k++){
  const next=(k+1)%n;f.ind.push(top,top-n+k,top-n+next,bottom,next,k)
 }
 for(let j=0;j<n;j+=2){
  const [a,b]=contour[j],x=a*.906,y=b*.906;
  lit.ova(x,y,.156,.052,.052,.037,j%4?honey:pearl,6,4);
  if(j%4===0)glow(x,y,.221,.299,j%8?honey:palette[i][2],.62)
 }
 for(const s of [-1,1])lit.yildiz(s*.824,.143,.177,.118,pearl,.493,4,.076*s);
}


function bell(f,h){
 f.ova(0,-.526,.225,.124,.129,.103,brass,8,5);
 h.ova(-.023,-.561,.31,.081,.068,.041,honey,7,4);
 f.sup([[0,-.439,.225,.128,.514,brass],[0,-.384,.225,.13,.548,gold],
   [0,-.336,.225,.128,.551,pearl],[0,-.281,.225,.122,.428,gold],
   [0,-.136,.225,.121,.36,gold],[0,.238,.225,.116,.309,honey],
   [0,.322,.225,.094,.21,gold],[0,.34,.225,.071,.047,gold]],gold,14);
 f.tel([[-.417,-.252,.267],[-.207,-.283,.346],[0,-.303,.36],[.201,-.283,.345],[.419,-.252,.274]],.034,brass,6);
 h.tel([[-.25,-.139,.321],[-.229,.074,.326],[-.173,.196,.329]],.035,pearl,5);
 for(let s of [-1,1]){
  f.ova(.181*s,.331,.295,.203,.112,.091,green,8,4,s*.28);
  f.ova(.201*s,.366,.328,.16,.075,.094,jade,7,4,s*.28);
  f.tel([[0,.319,.302],[.081*s,.202,.34],[.235*s,.143,.341],[.317*s,.062,.345]],.049,green,6)
 }
 f.ova(0,.319,.382,.088,.084,.061,ruby,8,5)
}
function biscuit(f,h){
 const y=-.041;
 f.yildiz(0,y,.203,.721,0x854117,.341);
 f.yildiz(0,y,.25,.665,0xf69b43,.309);
 f.yildiz(0,y,.289,.531,0xffe8c5,.252);
 f.yildiz(0,y,.337,.433,0xefa344,.211);
 for(let s of [-1,1]){
  f.ova(s*.133,.01,.393,.041,.064,.024,deep,8,5);
  f.ova(s*.241,-.053,.399,.067,.045,.024,rose,7,4);
  h.ova(.119*s,.031,.419,.014,.018,.014,snow,5,3)
 }
 f.tel([[-.095,-.088,.407],[-.058,-.13,.414],[0,-.148,.421],[.058,-.13,.414],[.095,-.088,.407]],.023,wine,5);
 for(let i=0;i<5;i++){
  let a=PI/2+i*TAU/5;
  h.ova(.466*cos(a),y+.466*sin(a),.348,.039,.039,.022,i%2?jade:rose,6,4)
 }
}
function penguin(f,h){
 f.ova(0,-.078,.26,.419,.499,.186,deep,12,7);
 for(let s of [-1,1]){
  f.ova(s*.141,.024,.419,.202,.182,.047,snow,9,5);
  f.ova(s*.148,.038,.459,.052,.069,.022,deep,7,4);
  h.ova(s*.157,.059,.481,.018,.022,.011,snow,6,3);
  f.ova(s*.242,-.056,.447,.061,.033,.019,rose,7,4);
  f.ova(s*.147,-.524,.253,.141,.071,.051,gold,8,4,.37*s);
  f.ova(s*.427,-.246,.202,.092,.221,.052,deep,9,5,.462*s)
 }
 f.ova(0,-.303,.377,.292,.238,.052,snow,10,5);
 f.ova(0,-.058,.458,.103,.057,.057,gold,7,4);
 f.ova(0,-.18,.443,.365,.067,.039,ruby,10,5);
 f.ova(.177,-.348,.429,.057,.154,.051,rose,7,4,.29);
 f.sup([[-.019,.283,.241,.107,.291],[-.048,.467,.239,.086,.24],[-.136,.589,.245,.067,.112],[-.257,.598,.217,.043,.057],[-.294,.546,.233,.047,.038]],ruby,10);
 f.ova(-.026,.277,.344,.388,.085,.133,0xffedd8,11,5,-.112);
 f.ova(-.311,.518,.294,.081,.081,.081,snow,8,4)
}
function train(f,h){
 f.kutu(-.041,-.223,.213,1.039,.128,.109,.003,brass);
 f.kutu(-.219,.054,.221,.436,.467,.103,.006,rose);
 f.kutu(-.219,.087,.278,.261,.247,.055,.004,deep);
 h.kutu(-.219,.087,.31,.191,.181,.016,.005,pearl);
 f.kutu(-.227,.344,.246,.587,.11,.082,.005,jade,.04);
 f.kutu(.214,-.017,.252,.479,.283,.117,.005,jade);
 f.kutu(.436,-.021,.261,.094,.326,.161,.007,honey);
 f.kutu(.243,.201,.231,.138,.234,.086,.006,deep);
 f.kutu(.243,.312,.263,.215,.085,.082,.006,gold);
 f.kutu(-.048,-.177,.293,1.014,.127,.079,.006,ruby);
 f.ova(.241,.112,.281,.102,.07,.073,gold,8,4);
 f.kutu(.201,-.017,.319,.044,.239,.048,.005,honey);
 f.kutu(.384,-.017,.319,.037,.239,.048,.005,green);
 f.ova(.061,.052,.285,.091,.117,.052,jade,8,5);
 f.tel([[-.432,.385,.256],[-.214,.4,.264],[.033,.373,.261]],.034,snow,5);
 for(let j=0;j<2;j++){
  const x=j?.252:-.232;
  coin(f,x,-.319,.284,.197,.058,deep,11);
  coin(f,x,-.319,.354,.156,.035,gold,11);
  h.yildiz(x,-.319,.389,.117,snow,.562,5,j*.513)
 }
 f.tel([[.287,-.272,.354],[.413,-.226,.348],[.51,-.288,.312],[.578,-.392,.297]],.035,gold,5);
 h.ova(.481,.021,.308,.068,.068,.048,pearl,7,4);
 f.ova(.326,.474,.227,.097,.069,.045,snow,7,4);
 f.ova(.489,.562,.208,.128,.097,.066,snow,7,4)
}
function midnight(f,h){
 const y=-.057;
 coin(f,0,y,.236,.56,.077,brass,22);
 coin(f,0,y,.319,.518,.043,gold,22);
 coin(h,0,y,.367,.452,.016,pearl,21);
 for(let i=0;i<12;i++){
  const a=TAU*i/12;
  f.kutu(.376*sin(a),y+.376*cos(a),.391,.038,i%3?.059:.092,.021,.004,deep,-a)
 }
 f.tel([[0,y,.409],[-.075,y+.236,.42]],.038,deep,6);
 f.tel([[0,y,.409],[.064,y+.307,.421]],.027,deep,6);
 f.ova(0,y,.464,.058,.058,.039,ruby,8,5);
 for(let s of [-1,1]){
  f.ova(s*.358,.384,.215,.217,.118,.077,green,9,5,-s*.566);
  f.ova(s*.358,.404,.258,.195,.068,.084,jade,9,5,-s*.566)
 }
}


// Kızak yolculuğun sonundaki sokağa döndüğünde beş sıra ampul tıpkı
// bir geçit töreni gibi karşılar. Her kalbin ayrı bir oyması bulunur.
function silkRoad(root,m){
 const {z,son:home}=W.NoelHarita;
 const f=new Y(),lit=new Y();
 const nodes=[];
 for(let i=0;i<5;i++){
  const x=home-34.81+5.783*i,y=4.795+.21*(1-i%2)+.236*(i===2),q=z(x)-3.094;
  const w=1+.091*(i===2);
  nodes.push({x,y,q,w})
 }
 for(let i=0;i<nodes.length;i++){
  const {x,y,q,w}=nodes[i],col=i%2?green:ruby;
  const g=new Y(),lamp=new Y(),o=new T.Group();o.position.set(x,y,q);nodes[i].o=o;
  o.rotation.y=.093+.068*sin(i*1.28);o.scale.setScalar(w);root.add(o);
  o.name=['Çamlı sokağın zili','Yıldız kurabiye','Kayan penguen','Tahta tren','Gece yarısı'][i];
  const localGlow=(dx,dy,dz,size,color,opacity)=>m.halo(x+(dx+.08*dz)*w,y+dy*w,q+dz*w,size*w,color,opacity);
  enamel(g,lamp,i,localGlow);[bell,biscuit,penguin,train,midnight][i](g,lamp);
  g.bitir(o,metal,o.name,false);
  lamp.bitir(o,light,'Altın çevre',false);
  localGlow(0,-.084,-.036,2.44,palette[i][2],.58);
  for(let s of [-1,1])localGlow(.872*s,.524,.269,.504,pearl,.44);
  // Pirinç ayak ve mine direği, kalbin ağırlığını taşır.
  f.ova(x,.019,q,.631,.216,.607,c=>c>0?snow:0xa4ccf2,9,4);
  f.ova(x+.316,.073,q+.053,.464,.214,.361,0xe1efff,8,4,-.151);
  f.ova(x-.328,.039,q+.044,.459,.182,.448,0xd8eaff,8,4,.164);
  f.sup([[x,-.071,q,.279,.279,deep],[x,.241,q,.271,.271,deep],
         [x,.278,q,.196,.196,gold],[x,.381,q,.138,.138,col],
         [x,1.128,q,.127,.127,col],[x,1.203,q,.101,.101,brass],
         [x,1.263,q,.107,.107,honey],[x,1.324,q,.098,.098,col],[x,y-1.474,q,.078,.078,col],
         [x,y-1.371,q,.155,.155,gold],[x,y-1.143,q,.155,.155,col],
         [x,y-.961,q,.242,.242,honey],[x,y-.934,q,.289,.289,brass]],col,8);
  for(let j=0;j<5;j++){
   const h=1.416+j*.376,rr=.093-.003*j;
   f.tel([[x-rr,h,q],[x-rr*.76,h+.061,q+rr*.731],[x,h+.135,q+rr],[x+rr*.76,h+.209,q+rr*.731],[x+rr,h+.27,q]],.028,j%2?pearl:honey,4)
  }
  for(let s of [-1,1]){
   f.tel([[x,y-1.447,q-.067],[x+s*.26,y-1.366,q-.073],[x+s*.415,y-1.187,q-.069],[x+s*.45,y-.904,q-.075],[x+s*.435,y-.758,q-.066]],.041,gold,5)
  }
  // Parlama direğin ucundaki yıldızları, sonra küçük kar ışıklarını uyandırır.
  m.pool(x,.026,q+.348,3.06,1.841,palette[i][2],.30);
  m.pool(x,.025,q+.617,1.472,.914,0xffbf46,.29);
  if(i>0){
    const prev=nodes[i-1],cord=[],other=[];
    for(let j=0;j<=16;j++){
     const u=j/16,lift=sin(PI*u),xx=prev.x+(x-prev.x)*u,yy=prev.y+(y-prev.y)*u,zz=prev.q+(q-prev.q)*u;
     const y0=yy+.163-.796*lift,z0=zz-.416-.26*lift,below=y0-.644*lift;
     cord.push([xx,y0,z0]);other.push([xx,below,z0]);
     if(j<3||j>13)continue;
     const color=[0xff6a48,honey,0x94e9ff,jade,0xff83a2,pearl][(j+2*i)%6];
     if(j%2===0){
       const l=j===8?.156:.106;
       lit.ova(xx,y0-l*.51,z0,l*.68,l,l*.68,color,5,3);
       m.halo(xx,y0-l*.51,z0+.063,l*3.83,color,.734)
     }else if(j>3&&j<13){
       const l=j===7?.16:.121;
       lit.yildiz(xx,below-.099,z0,l,pearl,.841,5,-.061+.139*sin(i+j));
       m.halo(xx,below-.1,z0+.07,l*2.61,honey,.55)
     }
    }
    f.tel(cord,.031,deep,5);
    f.tel(other,.019,brass,4)
  }
 }
 f.bitir(root,metal,'Kıvrık pirinç ayaklar ve ışık hatları',false);
 lit.bitir(root,light,'Şenlik ampulleri',false);
 // Ön sırada sadece kardan ışık kırıntıları. Kızağın ayakları ve ren geyikleri açıkta.
 for(let j=0;j<=40;j++){
   const u=j/40,x=home-36.04+u*26.866,zz=z(x)+2.533+.279*sin(u*TAU*2.46);
   const c=j%5?honey:palette[(j/5)%5][2];
   m.pool(x,.031,zz,j%5?.194:.395,j%5?.129:.242,c,j%5?.451:.541);
   m.halo(x,.065,zz,j%5?.189:.427,c,j%5?.551:.683)
 }
 return nodes
}


function bulbField(root){
 const pts=[],shape=[],color=[],idx=[];
 function add(x,y,z,a,b,c,o,type){
  const hue=new T.Color(c),k=pts.length/3;
  for(let i=0;i<4;i++){
   pts.push(x,y,z);
   shape.push(i===0||i===3?-a:a,i<2?-b:b,type,x*1.471+y*.953);
   color.push(hue.r,hue.g,hue.b,o)
  }
  idx.push(k,k+1,k+2,k,k+2,k+3)
 }
 const halo=(x,y,z,a,c,o)=>add(x,y,z,a,a,c,o,0);
 const pool=(x,y,z,a,b,c,o)=>add(x,y,z,a,b,c,o,1);
 function build(){
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));
  geo.setAttribute('k',new T.Float32BufferAttribute(shape,4));
  geo.setAttribute('t',new T.Float32BufferAttribute(color,4));geo.setIndex(idx);
  geo.computeBoundingSphere();geo.boundingSphere.radius+=3;
  const gl=new T.ShaderMaterial({
   transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
   forceSinglePass:true,uniforms:{p:{value:new T.Vector3()}},
   vertexShader:`
    uniform vec3 p;
    attribute vec4 k;
    attribute vec4 t;
    varying vec2 uv0;
    varying vec4 c;
    void main(){
     float h=k.z;
     float glow=pow(.5+.5*sin(k.w+p.x*3.85),3.);
     float x=p.y-position.x;
     float wave=1.-smoothstep(.4,4.8,abs(x+3.85));
     float r=.62+.19*glow+.43*wave;
     float lightOn=.22+.6*smoothstep(-9.,-4.,x)+.92*wave+.24*glow;
     vec4 q=modelViewMatrix*vec4(position+vec3(k.x*h,0.,k.y*h),1.);
     q.xy+=k.xy*r*(1.-h);
     gl_Position=projectionMatrix*q;
     uv0=sign(k.xy);c=vec4(t.rgb,t.a*lightOn*p.z);
    }`,
   fragmentShader:`
    varying vec2 uv0;
    varying vec4 c;
    void main(){
     float r2=dot(uv0,uv0);
     if(r2>1.)discard;
     float shine=exp(-6.8*r2)*.64+.42*exp(-43.*r2);
     gl_FragColor=vec4(c.rgb,c.a*shine);
    }`
  });
  const o=new T.Mesh(geo,gl);o.renderOrder=1;o.name='Kar üstünde ilerleyen ışık';root.add(o);
  return gl.uniforms.p.value
 }
 return {halo,pool,build}
}
W.NoelAlay=function(scene){
 const home=W.NoelHarita.son,root=new T.Group();root.name='Beş ışık caddesi';scene.add(root);root.visible=false;
 let glow,nodes;
 function make(){
  const field=bulbField(root);
  nodes=silkRoad(root,field);
  glow=field.build()
 }
 function tick(time,x,t,won){
  if(x<home-73){root.visible=false;return}
  if(!glow)make();
  root.visible=x>home-56&&!(won>=25&&t>11.71);
  if(!root.visible)return;
  glow.set(time,x,.841+min(1,max(0,won-24))*.222);
  // Altın yuvaya oturan kalpler kızağın rüzgârında sırayla yaylanır.
  for(let i=0;i<nodes.length;i++){
   const n=nodes[i],d=x-n.x+5.6;
   const r=max(0,min(1,d/11.29)),swing=sin(PI*r)*sin(3*PI*r)*.061;
   const a=-swing+.009*sin(2.466*time+2.24*i);
   n.o.position.x=n.x-a*n.w;n.o.rotation.z=a;
   n.o.rotation.y=.093+.068*sin(i*1.28)+swing*.733
  }
 }
 return {root,tick}
}
})(window);

