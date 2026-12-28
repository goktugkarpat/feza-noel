/* Kardan Ekspres'in çamlı geçidi. Rayın merkezi x=0'daki kemer eşiğinden -X'e girer.
   İkinci geçit Y ekseninde 180 derece çevrilir. İki geçit aynı çizim verisini kullanır. */
(function(W){
'use strict';
const {PI,sin,cos,min,pow,abs}=Math;
W.NoelTunel=function(){
 const {root}=W.NoelEv.simge(3,'Kardan Ekspres • Çamlı Geçit',pass);
 return {root}
};
function pass(A){
 const {move,box,bar,strip,flat,egg,rod,star,disk,arch,light,cable,bulbsOn,rand,
         bow,lamp,lit,mixColor,tint,colors:{gold,cream,pine,fir,snow,ice,blueIce}}=A;
 const brick=0x8f213a,punch=0xb92740,dark=0x182743,iron=0x23365d,
       green=0x116953,cedar=0x673044,ash=0x536592;
 const palette=[0x5575a0,0x667899,0x576a99,0x65699a,0x426291,0x466c91];
 const choose=()=>palette[Math.floor(rand(0,6))];
 const radius=1.565,shoulder=2.303,extent=2.306,length=4.08;
 function vault(){
  // Sönümlenen fenerler ve gerçek derinlikli kemer içi.
  flat(arch(radius*2,shoulder+radius,radius,28),-length+.01,0x0b0d26);
  strip(4,1,(u,v)=>[3.286*(u-.5),.006,-length*v,mixColor(0xa0b9ea,0x110e28,min(1,v*1.456))]);
  for(let i of [-1,1]){
   box(i*1.854,shoulder*.5,-length*.5,.547,shoulder,length,dark);
   for(let j=1;j<=3;j++){
    box(i*1.57,shoulder*.5,-j*.901,.057,shoulder,.129,tint(ash,.5-.126*j));
    
    move(i*1.556,1.583,-j*.916,i<0?PI*.5:-PI*.5,()=>{
      box(0,0,0,.176,.376,.039,cedar);
      lit(()=>box(0,0,.021,.099,.246,.021,tint(0xffad4e,1-.193*j)));
      light(0,0,.047,0xff8a46,.612,.46-.091*j)
    })
   }
  }
  strip(6,30,(s,t)=>{
   const a=PI*s;return [radius*cos(a),shoulder+radius*sin(a),-length*t,mixColor(iron,0x0c0a1b,min(1,t*1.595))]
  },true);
  for(let j=1;j<=3;j++){
   strip(1,28,(s,t)=>{const a=PI*s;return [(radius-.019)*cos(a),shoulder+(radius-.019)*sin(a),-j*.901+.129*(t-.5),tint(ash,.44-.112*j)]},true)
  }
 }
 // Kesintisiz ek yerleri için bitişik taşların pahları aynı hizaya oturur.
 function cutStone(x,y,z,w,h,d,c){
  const e=min(.049,h*.085,w*.085);
  const corners=[[-1,-1],[1,-1],[1,1],[-1,1]];
  const edge=(i,t)=>[x+corners[i%4][0]*(w*.5-e*t),y+corners[i%4][1]*(h*.5-e*t),z+d*.5-e*(1-t),c];
  if(d>.18)strip(1,4,(_,t,i)=>[...edge(i,0).slice(0,2),z-d*.5+(d-e)*t,tint(c,.655)]);
  strip(1,4,(_,t,i)=>edge(i,t));
  strip(1,1,(u,v)=>[x+(w-2*e)*(u-.5),y+(h-2*e)*(v-.5),z+d*.5,c])
 }
 function portal(){
  box(0,4.152,-.183,4.582,.541,.352,ash);
  const path=arch(2*radius,shoulder+radius,radius,24).slice(2);
  for(let i of [-1,1]){
   const arc=path.slice(i===1?0:12,i===1?13:25);
   flat([...arc,...(i===1?[[extent,shoulder+radius],[extent,shoulder]]:[[-extent,shoulder],[-extent,shoulder+radius]])],-.029,iron);
   const x=i*1.93;
   box(x,shoulder*.5,-.132,.731,shoulder,.351,iron);
   for(let j=0;j<5;j++)cutStone(x,(j+.5)*.456,.068,.678,.451,.312,j%2?0xdeb17b:0xf2d2a5);
   for(let y of [.16,shoulder-.027]){
    cutStone(i*1.960,y,.076,.869,.293,.525,brick);
    box(i*1.962,y+.072,.09,.884,.079,.543,gold)
   }
   lamp(i*1.93,1.486,.225);
   for(let j=0;j<3;j++)egg(i*(2.298+.11*j),-.155,.245+rand(-.149,.274),rand(.431,.658),rand(.501,.821),rand(.511,.666),j===1?ice:snow,7,4)
  }
  const n=15;
  for(let i=0;i<n;i++){
   const key=i===7,stone=key?0xffbd49:i%2?0xeabd82:0xffdaaa;
   const left=PI*(i+.016)/n,right=PI*(i+.984)/n;
   const shape=(s,t,e=0)=>{
    const a=left+.017*e+s*(right-left-.034*e),r=radius+.041*e+(.546-.081*e+(key?.145:0))*t;
    return [cos(a)*r,shoulder+sin(a)*r]
   };
   const front=key?.372:.254;
   strip(1,3,(s,t)=>[...shape(s,t,1),front,stone]);
   for(let j=0;j<4;j++){
    const p=s=>j===0?[s,0]:j===1?[1,s]:j===2?[1-s,1]:[0,1-s];
    strip(1,3,(s,t)=>[...shape(...p(s),0),-.085+t*(front+.042),tint(stone,.603)]);
    strip(1,3,(s,t)=>[...shape(...p(s),t),front-.043*(1-t),stone])
   }
   if(!key){
    const [x,y]=shape(.5,.519);
    disk(x,y,front+.029,.106,.063,i%2?brick:green,10);
    bulbsOn(x,y,front+.093,.064,i%2?0xff6876:0x9bffcf,.412)
   }
  }
  disk(0,4.147,.373,.268,.154,brick,16);
  star(0,4.147,.473,.222,0xffe19a,gold);
  light(0,4.147,.528,0xffbd48,1.094,.301);
  for(let j=0;j<2;j++)for(let i of [-1,1])cutStone(i*2.025,3.482+.525*j,-.018,.521,.51,.158,choose())
 }

 function wheel(){
  // Oyuncak lokomotifin tekeriyle aynı renklerde yıldızlı nişan.
  for(const s of [-1,1]){
   for(let i=0;i<3;i++){
    const h=.172-.018*i,w=1.287-.172*i,y=.136-.208*i;
    const outline=[[s*.397,y-h],[s*w,y-h*.156],[s*(w+.187),y+h],[s*.407,y+h*.145]];
    flat(outline,.123,0xe4882d);
    flat(outline.map(([x,v])=>[x*.963,v+.038]),.135,cream)
   }
  }
  disk(0,0,.159,.716,.134,cedar,22);
  disk(0,0,.24,.658,.085,gold,22);
  disk(0,0,.296,.592,.063,green,22);
  for(let i=0;i<12;i++){
   const a=PI*i/6;
   bar([.123*cos(a),.123*sin(a),.336],[.603*cos(a),.603*sin(a),.336],.079,0xffad36);
   if(!(i%2))bulbsOn(.616*cos(a),.616*sin(a),.341,.052,0xffdc86,.362)
  }
  disk(0,0,.36,.389,.118,brick,18);star(0,0,.437,.359,cream,gold);
  light(0,0,.485,0xffad68,1.187,.217);
  bow(0,-.574,.329,.834)
 }
 function masonry(){
  box(0,2.101,-.096,length,4.23,.235,iron);
  for(let i=0;i<8;i++){
   let a=-length*.5+.009;
   while(a<length*.5-.056){
    let d=(i%2&&a<-2?.577:1.012)*rand(.816,1.192);
    if(length*.5-a<d+.455)d=length*.5-a;
    cutStone(a+.5*d,.261+i*.515,-.033,d-.01,.509,.175,choose());a+=d
   }
  }
  for(const s of [-1,1]){
   const x=1.844*s;
   box(x,2.118,.013,.379,4.282,.231,cedar);
   for(let i=0;i<8;i++)cutStone(x,.256+.515*i,.107,.448,.509,.243,i%2?0x8d8baa:0x8a9ac0);
   cutStone(x,.319,.101,.637,.66,.547,iron);
   for(const y of [.652,3.99]){
    cutStone(x,y,.099,.626,.22,.477,green);
    box(x,y+.045,.106,.671,.074,.488,0xffbc65)
   }
   lamp(x,2.314,.242);
   cable([s*1.841,3.934,.256],[0,4.108,.265],10,.322,.058,s<0?1:3)
  }
  move(0,2.492,.079,0,wheel);
  for(let i=0;i<7;i++){
   const x=i*.663-2;
   const h=rand(.313,.669)+.536*pow(abs(x/2),2);
   egg(x,-.274,.346,.753,h*.781+.186,.66,snow,7,4)
  }
 }
 function eaves(d){
  box(0,4.15,0,d,.24,.273,cedar);
  box(0,4.242,.066,d+.013,.226,.306,punch);
  for(const y of [4.097,4.375])box(0,y,.075,d+.03,.067,.317,gold);
  const n=Math.floor(d/.344);
  for(let i=0;i<n;i++){
   const x=d*((i+.5)/n-.5);
   box(x,4.247,.216,.11,.11,.022,i%2?cream:0xffc141,PI*.25)
  }
  box(0,4.504,-.154,d,.231,.743,ice);
  function edge(u,v,i,j){
    const r=.048*cos(u*21)+.061*sin(u*41+.71)+.04*sin(u*67+1.1),roll=sin(PI*u);
    const y=[4.406,4.382,4.51,4.672,4.627][j]+r*[.8,1,.45,.21,.12][j]+roll*.079;
    const z=[.096,.313,.359,.257,-.243][j]+r;
    return [d*(u-.5)*(1+.034*sin(PI*v))*(1-.054*r),y,z,[blueIce,ice,snow,snow,snow][j]]
  }
  strip(4,27,edge);
  for(let side=0;side<=1;side++)strip(4,1,(u,v,i,j)=>{
   const [x,y,z]=edge(side,v,side,j);return [x,y,u?z:-.255,snow]
  },side===1)
 }
 function cypress(x,y,z,h){
  const green=rand(.621,1);
  rod(x,y+.13*h,z,h*.043,.293*h,h*.043,cedar,6);
  for(let j=0;j<3;j++){
   const a=y+h*(.128+j*.205),w=h*(.269-j*.046),len=h*(.479-j*.009);
   strip(5,8,(u,v,i,k)=>{
    const strand=i%2,theta=PI*(2*u+j*.173)+x;
    const rad=[.742,1.025,.771,.953,.753,.01][k]*w*(1-.055*strand);
    const up=[0,.078,.289,.239,.419,1.029][k]*len+(k<5?.074*h*strand:0);
    return [x+rad*sin(theta),a+up,z+rad*cos(theta),[dark,tint(pine,green),fir,ice,snow,snow][k]]
   })
  }
 }
 function summit(){
  // Arka sırtı ve ağız çevresini aynı çizgiye oturtan enine kar kesitleri.
  // Orta açıklık kemer boyunca kesintisiz, ön duvardan renkli taşlar görünüyor.
  box(0,4.209,-length*.5,4.523,.652,length,ash);
  box(0,1.764,-length-.119,4.668,5.396,.21,iron);
  const ridge=[
   [.174,4.543,4.557,4.532,4.515,4.503,2.379],
   [.003,4.788,4.755,4.641,4.563,4.522,2.456],
   [-.69,4.913,4.882,4.783,4.654,4.511,2.491],
   [-1.641,5.332,5.157,4.889,4.726,4.411,2.474],
   [-2.311,5.457,5.331,5.043,4.755,4.416,2.514],
   [-3.167,5.495,5.399,5.221,4.812,4.213,2.555],
   [-3.741,5.393,5.295,5.165,4.846,4.442,2.576],
   [-4.091,5.227,5.195,5.039,4.893,4.292,2.633],
   [-4.571,5.036,4.961,4.613,4.227,3.96,2.613],
   [-5.077,4.393,4.182,3.861,3.463,3.311,2.537],
   [-5.629,3.332,3.241,3.036,2.627,2.448,2.446],
   [-6.294,2.275,2.183,1.974,1.642,1.436,2.409],
   [-6.713,1.031,.901,.757,.486,.368,2.344],
   [-6.968,-.951,-.951,-.951,-.951,-.951,2.246]
  ];
  // Yan duvarların ayakları ray yatağı kadar aşağıya iniyor.
  for(const s of [-1,1]){
   box(s*1.993,-.527,-1.907,.948,1.076,4.322,iron);
   box(s*1.993,-.181,-1.907,1.054,.278,4.446,ash);
   strip(ridge.length-1,4,(u,v,i,j)=>{
    const f=ridge[j],x=f[6]*s*[0,.49,.807,.939,1][i],shade=[snow,snow,0xe7f3ff,ice,blueIce][i];
    return [x,f[i+1],f[0],shade]
   },s<0);
   const edge=[
    [-.187,2.281,.199,2.794],[-.762,2.281,.285,2.989],[-1.311,2.281,.472,3.127],
    [-1.819,2.281,.793,3.352],[-2.317,2.281,1.006,3.567],[-2.781,2.281,1.236,3.773],
    [-3.021,2.281,1.686,3.988],[-3.438,2.281,2.226,4.253],[-3.667,2.281,3.121,4.416],
    [-3.873,2.281,3.934,4.576],...ridge.slice(7).map((f,j)=>[f[0],f[6],f[5],4.646-[0,0,.069,.133,.367,.729,1.278][j]])
   ];
   const eachX=[0,.15,.331,.492,.661,.84,1],eachY=[1,.982,.81,.67,.488,.252,0];
   strip(edge.length-1,6,(u,v,i,j)=>{
    const [d,x,h,w]=edge[j],t=eachX[i],rise=.071*sin(j*.877+i*.774+s);
    return [s*(x+(w-x)*t),-.977+(h+.977)*eachY[i]+(i===0?0:rise),d,[snow,snow,snow,0xe8f2ff,ice,blueIce,ash][i]]
   },s<0);
   // Rüzgâr altındaki kar avuçları, kökleri görünür tek tek çamlar.
   for(let j=0;j<5;j++)egg(s*(3.343+j*.215),.006,-2.72-j*.652,.513,.688+rand(.01,.296),.643,j===2?ice:snow,7,4);
   cypress(s*1.286,4.988,s===1?-3.221:-3.829,s===1?1.731:1.927);
   for(const [j,i,h] of [[12,2,1.847],[7,3,1.546]]){
    const [d,x,a,w]=edge[j],rise=.071*sin(j*.877+i*.774+s);
    const base=-.977+(a+.977)*eachY[i]+rise;
    cypress(s*(x+(w-x)*eachX[i]),base-.07,d,h)
   }
  }
  cypress(.052,5.053,-1.923,2.614);
  for(let j=0;j<4;j++)move(.049,7.773,-1.926,j*.5*PI,()=>star(0,0,.025,.253,cream,gold));
  light(.048,7.743,-1.934,0xffd05c,.779,.35)
 }
 move(0,0,0,PI*.5,()=>{
  vault();portal();
  for(let i of [-1,1]){
   move(extent*i,0,-.5*length,PI*.5*i,()=>{
    masonry();eaves(length+.289)
   })
  }
  move(0,0,-.066,0,()=>eaves(extent*2+.399));
  summit()
 })
}
})(window);
