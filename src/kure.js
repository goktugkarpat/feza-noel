/* Feza'nın kar küresi. Camdaki yansımalar, ışıltı, süzülen küçük kızak ve kar
   ayrı hareket eder. Basit yarı saydam cam mobilde ikinci render gerektirmez. */
'use strict';
// Bu minyatür oynanışta birden fazla kareye bölünür.
window.NoelKure=function(){
 const is=NoelKure.yap();let adim;
 do{adim=is.next()}while(!adim.done);
 return adim.value
};
window.NoelKure.yap=function*(){
 const {T,C,V,TU,PI,s,clamp,mix,seed,group,mesh,box,stick,star,ribbon,ball,bake,cylinder,gNub,gEgg,patch,light,canvasTexture}=Kar;
 const {abs,min,max,cos,sin,pow,sqrt}=Math,R=seed(12547);
 const root=group(),foot=group(root),inside=group(root),kit=group(inside);
 const gold=0xf0a424,milk=0xfff2c7,sky=0x92d5ff,punch=0xcf0d39,teal=0x037472,leaf=0x065a51,umber=0x83383e,ink=0x282344;
 const big=(g,c,x,y,z,r,w=r,d=r,style='')=>ball(g,c,x,y,z,r,w,d,style,gNub);
 // Tornada biçim verilmiş kızıl maun, emaye ve kabartma yıldızlar.
 let rings=[[-1.227,.704,.711,.044,umber],[-1.193,.767,.738,.043,gold],[-1.142,.753,.782,.071,punch],[-1.088,.703,.761,.044,gold],[-1.018,.683,.68,.145,teal],[-.927,.788,.686,.065,gold],[-.859,.827,.81,.094,0xb90d3b],[-.795,.851,.836,.047,gold],[-.755,.826,.857,.042,0xffd25a],[-.717,.768,.815,.046,0x963740],[-.678,.735,.783,.056,gold]];
 for(let [y,t,b,h,c] of rings)cylinder(foot,c,0,y,0,t,b,h,56,[gold,0xffd25a].includes(c)?'foil':'');
 for(let j=0;j<30;j++){
   let a=j/30*TU;
   if(j>3&&j<27){
    const d=group(foot,.686*sin(a),-1.011,.686*cos(a));d.rotation.y=a;
    if(j%2)star(d,0xffdf74,0,0,0,.054,'foil');
    else box(d,milk,0,0,0,.047,.047,.023,.009).rotation.z=PI/4
   }
   big(foot,0xffdf75,.82*sin(a),-.855,.82*cos(a),.024,.024,.024,'foil');
 }
 box(foot,gold,0,-1.013,.691,.725,.237,.092,.049,'foil');
 box(foot,punch,0,-1.013,.74,.678,.201,.026,.031);
 for(let j of [-1,1])star(foot,0xffed89,.28*j,-1.013,.756,.05,'foil');
 bake(foot,{cast:true,receive:false});yield;
 const isim=canvasTexture(360,128,(ctx,w,h)=>{
    ctx.font='900 94px Baloo, Verdana, sans-serif';ctx.fillStyle='#fff2bd';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText("FEZA",w/2,h*.525,w*.918)
 });
 const yaz=new T.Mesh(new T.PlaneGeometry(.467,.191),new T.MeshBasicMaterial({map:isim,transparent:true,alphaTest:.12,depthWrite:false}));yaz.position.set(0,-1.011,.757);yaz.renderOrder=2;root.add(yaz);
 // Bir eve, bir ağaca ve bir kardan adama sığan kasaba.
 cylinder(kit,0x8bd8fe,0,-.558,0,.81,.727,.224,44);
 cylinder(kit,0xdffbff,0,-.511,0,.805,.793,.08,44);
 for(let i=0;i<26;i++){
  let a=i/26*TU;big(kit,i%2?0xc1dafa:0xf0fbff,.75*sin(a),-.474,.75*cos(a),.115,.09+.066*R(),.116)
 }
 big(kit,0xf4ffff,0,-.442,0,.867,.122,.861);
 let h=group(kit,.307,-.36,-.093);h.rotation.y=-.23;
 box(h,0xc62d3c,0,.204,0,.548,.422,.455,.025);
 for(let d of [-1,1]){
  box(h,0x5a3755,d*.148,.542,0,.466,.084,.567,.02).rotation.z=-.785*d;
  box(h,0xf0fbff,d*.151,.584,0,.484,.062,.592,.024).rotation.z=-.785*d;
  box(h,0x83e6cd,.189*d,.211,.236,.153,.172,.035,.007);
  box(h,0xffcb4c,.189*d,.211,.258,.117,.142,.014,0,'light');
  box(h,umber,.189*d,.211,.272,.014,.156,.012);
  box(h,umber,.189*d,.211,.272,.135,.013,.011);
  box(h,0xfffded,.189*d,.118,.257,.182,.033,.053,.013);
  for(let i=0;i<4;i++)big(h,[0xff5779,0xfcef99,0x65fff0,0xffef66][i],d*(.051+i*.079),.67-i*.079,.29,.021,.021,.021,'light');
 }
 box(h,0xb22837,0,.441,0,.385,.385,.449).rotation.z=PI/4;
 box(h,0x068b7a,0,.149,.247,.127,.293,.031,.021);
 big(h,0xffbf52,.033,.136,.267,.016,.014,.014);
 big(h,0xffde65,0,.505,.24,.079,.079,.017,'light');star(h,0xfffaff,0,.51,.262,.057);
 box(h,umber,.204,.659,-.1,.106,.266,.126,.004);
 box(h,0xf2ffff,.204,.79,-.1,.142,.06,.142,.02);
 yield;
 const tx=-.338,tz=-.11;
 cylinder(kit,0x65312e,tx,-.26,tz,.043,.056,.21);
 for(let j=0;j<4;j++){
   let y=-.092+j*.182,r=.373-j*.065;
   cylinder(kit,j%2?leaf:teal,tx,y,tz,.029,r,.442,21);
   cylinder(kit,0xfbffff,tx,y+.096,tz,.007,.764*r,.32,20);
   for(let i=0;i<13-2*j;i++){
     let a=i*TU/(13-j*2)+j*.73,c=[0xffd442,0xff445c,0xfbb4e4,0x47ffde,0xffffb3][(i+j)%5];
     big(kit,c,tx+sin(a)*r*.928,y-.158-.035*sin(3*a+j),tz+cos(a)*r*.928,.035,.04,.035,'light')
   }
 }
 star(kit,gold,tx,.687,tz,.135,'foil');star(kit,milk,tx,.689,tz+.024,.108);
 function miniMan(g,x,y,z){
  const m=group(g,x,y,z);
  big(m,0xf0fdff,0,.107,0,.143,.143,.134);big(m,0xffffff,0,.289,0,.108,.104,.103);
  for(let j of [-1,1]){
   big(m,ink,.042*j,.309,.096,.012,.015,.01);
   stick(m,umber,.099*j,.149,0,.213*j,.236,.025,.012)
  }
  cylinder(m,punch,0,.21,0,.103,.119,.049,16);
  cylinder(m,ink,0,.378,0,.131,.132,.019,16);cylinder(m,ink,0,.417,0,.085,.079,.1,16);
  cylinder(m,punch,0,.4,0,.086,.084,.035,16);stick(m,0xff7415,0,.278,.085,-.031,.279,.187,.027,.004);
  for(let y of [.084,.142])big(m,ink,0,y,.133,.014)
 }
 miniMan(kit,.095,-.367,.446);
 for(let j=0;j<3;j++){
  const p=group(kit,-.375+j*.148,-.36,.373+.056*(j%2));p.rotation.y=.6*j;
  box(p,[punch,teal,gold][j],0,.071,0,.144,.14,.141,.014);
  box(p,milk,0,.074,0,.026,.147,.149);
  box(p,milk,0,.074,0,.15,.147,.024)
 }
 bake(kit,{cast:false,receive:false});yield;
 const candle=light(inside,0xffdf69,tx,.68,tz,.69,.84),windows=light(inside,0xffb747,.291,.05,.242,.55,.28);
 const train=group(inside),ride=group(train);
 // Miniature sleigh, pair of runners and a red-nosed deer.
 box(ride,0xeb2046,-.092,.014,0,.178,.079,.091,.02);
 ball(ride,0xb61936,-.156,.073,-.004,.058,.068,.06);
 for(let j of [-1,1]){
  ribbon(ride,0xffbd34,[[-.199,-.044,.045*j],[-.066,-.054,.045*j],[.021,-.042,.045*j],[.035,-.021,.045*j]],.009,'foil',8,5);
  stick(ride,0xd78c2e,-.017,.037,.031*j,.135,.028,.025*j,.006)
 }
 big(ride,0xe93436,-.071,.082,0,.048,.061,.044);big(ride,0xffc498,-.062,.137,0,.045,.047,.048);
 big(ride,0xfffbf3,-.043,.12,.021,.04,.046,.034);
 cylinder(ride,punch,-.064,.194,0,0,.055,.072,10);big(ride,0xffffff,-.072,.229,0,.014);
 big(ride,0xb15c28,.141,.048,0,.077,.039,.041);
 big(ride,0xf1ae64,.208,.099,0,.044,.052,.046);
 big(ride,0xff182f,.253,.098,0,.019,.017,.018,'light');
 for(let j of [-1,1]){
  big(ride,0x331921,.227,.115,.038*j,.009,.011,.007);
  stick(ride,0x815125,.207,.14,.025*j,.18,.199,.046*j,.008);
  stick(ride,0x805523,.18,.164,.037*j,.213,.18,.06*j,.006);
  for(let n of [-1,1])stick(ride,0x9f4d22,.14+.042*n,.039,.026*j,.14+.083*n,-.012,.036*j,.013,.008)
 }
 bake(ride,{cast:false,receive:false});yield;light(ride,0xffba5a,.258,.109,0,.177,.6);
 const snow=group(inside),base=group(snow);
 for(let j=0;j<146;j++){
  let p=R()*TU,r=.17+.665*sqrt(R()),v=-.394+R()*(.385+sqrt(max(0,.877**2-r*r)));
  big(base,j%6?0xffffff:0xffdb45,r*cos(p),v,r*sin(p),j%6?.009+.01*R():.018,.012,.012,'light')
 }
 bake(base,{cast:false,receive:false});yield;
 const glass=new T.Mesh(new T.SphereGeometry(1,56,36),new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:{},
  vertexShader:'varying vec3 N;varying vec3 view;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);N=normalMatrix*normal;view=-mv.xyz;gl_Position=projectionMatrix*mv;}',
  fragmentShader:'varying vec3 N;varying vec3 view;void main(){vec3 n=normalize(N);float v=max(0.,dot(n, normalize(view)));float rim=pow(1.-v,3.4);vec2 p=n.xy;float w=length(p);vec2 q=vec2(p.x*.85+p.y*.53,p.x*.53-p.y*.85);float gl=1.-smoothstep(.84,1.,length(vec2((q.x+.27)*4.7,(q.y+.765)*14.)));gl+=.86*(1.-smoothstep(.68,1.,length((q+vec2(.54,.59))*23.)));gl+=.54*(1.-smoothstep(.035,.072,abs(w-.89)))*smoothstep(.25,.64,p.x)*smoothstep(-.38,.32,p.y);gl+=.36*(1.-smoothstep(.01,.06,abs(w-.929)))*smoothstep(.25,.69,-p.x)*smoothstep(-.7,.18,-p.y);float blu=.086+.46*rim;gl_FragColor=vec4(mix(vec3(.174,.66,1.),vec3(1.),min(1.,.36*rim+gl)),min(.97,blu+gl*.88));\n#include <colorspace_fragment>\n}'
 }));
 glass.renderOrder=5;root.add(glass);
 const flare=light(root,0xb0fcff,-.69,.589,.41,.45,.77);
 const ice=light(root,0x6ce1ff,0,.19,-.72,3.13,.71);
 let swirl=0;
 return {root,tick(t,p={}){
   let mag=p.mag||0,spin=p.spin||0;swirl=spin;
   const tur=(t-4.88)*1.42+.039;train.position.set(.509*sin(tur),.54+.068*cos(tur*2),.407*cos(tur));
   train.rotation.y=tur;ride.rotation.z=.14*cos(t*3.15);
   candle.material.opacity=.74+.12*sin(t*5)+.14*mag;windows.material.opacity=.4+.16*sin(t*2);
   snow.rotation.set(.061*sin(t*1.31),t*.56+swirl,.075*sin(t*1.77+swirl));snow.position.y=.047*sin(t*1.64+swirl);
   inside.rotation.y=.16*sin(t)+.46*swirl;
   flare.material.opacity=.44+.35*sin(t*2)+.2*mag;ice.material.opacity=.61+.15*sin(t*3)+.31*mag
 }}
};
