/* Fezan Noel • Kar izleri
   Minik kızılgerdan, atkılı tavşan ve mahalle arkadaşları.
   Taban y=0. +Z burun. Saniye ve metre, mutlak zaman. */
(function(){
'use strict';
const T=THREE,V=T.Vector3,F=window.NoelKizak.Yontu;
const {PI,sin,cos,min,max,pow,sqrt,hypot,atan2,abs}=Math,TAU=PI*2;
const adlar=['Pamuk','Kıvılcım','Pof','Nar','Duman','Sarman'];
const bey=0xfff8ea,kar=0xe2f4ff,goge=0x9caedd,koyu=0x291c33,
 ciko=0x531f23,yesil=0x04ac94,pembe=0xff8a82,seker=0xff4168,nar=0xe1194a,
 sari=0xffad23,altin=0xffcf3d,bal=0xffef94,kirmizi=0xd62236,kori=0xb9481c;
const k=(a,l=0,h=1)=>max(l,min(h,a)),mix=(a,b,t)=>a+(b-a)*t;
const yum=(l,h,v)=>{v=k((v-l)/(h-l));return v*v*(3-2*v)};
const mat=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,specular:0x201d25,shininess:19});
const depo=new Map();
const pin=(par,x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);par.add(g);return g};

const kip=new T.PlaneGeometry(1,1);
let kararti=null;
function iz(){
 if(kararti)return kararti;
 const N=32,px=new Uint8Array(N*N*4);
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){
  const t=k(1-((i-15.5)/16)**2-((j-15.5)/16)**2);
  px.set([255,255,255,Math.round(t*t*236)],4*(i+j*N))
 }
 kararti=new T.DataTexture(px,N,N,T.RGBAFormat,T.UnsignedByteType);
 kararti.magFilter=kararti.minFilter=T.LinearFilter;kararti.needsUpdate=true;return kararti
}

function atk(f,x,y,z,r,c,s,kurt){
 function halka(h,rr,w,col){
  const ring=[];
  for(let i=0;i<=20;i++){
   const a=TAU*i/20;
   ring.push([x+rr*cos(a),y+h+.011*cos(a),z+rr*.906*sin(a)])
  }
  f.tel(ring,w,col,7)
 }
 halka(0,r,.055,c);
 halka(.032,r+.046,.009,s);
 halka(-.037,r+.042,.008,s);
 const e=kurt?-1:1,br=x+r*(kurt?.776:.741)*e;
 f.ova(br,y-.014,z+r*.756,.059,.063,.058,c,8,5);
 if(!kurt){
  const zig=(h,v)=>[br+h*e,y-v,z+r*.826+v*.263,.049,.019];
  f.sup([zig(0,0),zig(.012,.085),zig(.065,.182),zig(.051,.219)],c,7,[1,0,0]);
  f.tel([[br+.002*e,y-.17,z+r*.826+.061],[br+.10*e,y-.173,z+r*.826+.063]],.012,s,5);
  for(let j=0;j<3;j++)f.tel([[br+.04*e,j*.003+y-.21,z+r*.826+.061],[br+(.011+.046*j)*e,y-.251,z+r*.826+.079]],.009,s,5)
 }
}
function mavi(f,x,y,z,w){
 f.ova(x,y,z,w,w*.94,w*.74,altin,9,5);
 f.ova(x-w*.23,y+w*.32,z+w*.6,w*.29,w*.216,w*.08,bal,6,4);
 f.tel([[x-w*.62,y-w*.17,z+w*.511],[x,y-w*.204,z+w*.732],[x+w*.62,y-w*.17,z+w*.551]],.004,ciko,5,4);
 f.ova(x,y-w*.35,z+w*.69,w*.18,w*.21,w*.077,koyu,6,4)
}
function yuzey(f,cx,cy,cz,rx,ry,rz,c,mer,points,gecis=3){
 // Deseni kürkün eğrisine sar. Yüz üzerindeki enlem ve boylamlar radyan.
 const knots=points;points=[];
 for(let j=0;j<knots.length;j++){
  const a=knots[j],b=knots[(j+1)%knots.length],n=Math.ceil(hypot(a[0]-b[0],a[1]-b[1])/.258);
  for(let h=0;h<n;h++)points.push([mix(a[0],b[0],h/n),mix(a[1],b[1],h/n)])
 }
 const nn=points.length;
 const put=(a,b)=>{
  const k=1.021;
  return f.v(cx+k*rx*sin(a)*cos(b),cy+k*ry*sin(b),cz+k*rz*cos(a)*cos(b),c)
 };
 let last=put(...mer);
 for(let j=1;j<=gecis;j++){
  const t=j/gecis,st=f.xyz.length/3;
  for(const p of points)put(mix(mer[0],p[0],t),mix(mer[1],p[1],t));
  for(let i=0;i<nn;i++){
   const q=(i+1)%nn;
   if(j===1)f.ind.push(last,st+i,st+q);
   else f.ind.push(last+i,st+i,st+q,last+i,st+q,last+q)
  }
  last=st
 }
}
function goz(f,x,y,z,e,i,rx,ry,c){
 const a=e*(i===2?.383:i===3?.579:.407),d=cos(a),s=sin(a);
 const v=(px,py,pz,c,b=1)=>f.v(x+px*d+pz*s,y+py,z-px*s+pz*d,c,b);
 const merkez=v(-e*.004,.005,.034,0x1b1324);
 const n=19;
 // Cilalı göz merceği. İrisi gözün içinde tut, alttan bal rengi ışık ver.
 let last;
 for(const [w,h,y0,z0,col,b] of [
  [.52,.597,.007,.031,0x1b1324,0],[.656,.697,.006,.027,0x201526,0],
  [.684,.716,.006,.026,c,1],[.877,.88,.004,.017,c,1],
  [.884,.89,.004,.016,bey,0],[.94,.929,0,.014,bey,0],
  [.95,.943,0,.013,0x351933,0],[1,1,0,.004,0x331430,0],[.975,.968,0,-.025,0x351933,0]
 ]){
  const cur=f.xyz.length/3;
  for(let j=0;j<n;j++){
   const q=TAU*j/n,hg=sin(q);
   v(w*rx*cos(q)-e*y0*.55,h*ry*hg+y0,z0,col,b?1.35-.881*hg:1)
  }
  if(last!==undefined){
   for(let j=0;j<n;j++){
    const q=(j+1)%n;
    f.ind.push(last+j,cur+j,cur+q,last+j,cur+q,last+q)
   }
  }else for(let j=0;j<n;j++)f.ind.push(merkez,cur+j,cur+(j+1)%n);
  last=cur
 }
 const o=(px,py,pz,r)=>f.ova(x+px*d+pz*s,y+py,z-px*s+pz*d,r,r,.006,bey,8,5,0,a);
 o(-rx*.219,ry*.327,.033,rx*.28);
 o(rx*.293,-ry*.266,.032,rx*.116)
}
function cehre(f,i,x,y,z,r){
 const x1=i===2||i===3;
 if(x1){
  const h=r*.54;
  f.sup([[0,y+.008,z-.024,r*.714,h*.729,kori],[0,y-.003,z+.019,r,h,sari],[0,y-.017,z+r*1.45,r*.715,h*.696,altin],[0,y-.04,z+r*1.91,.007,.005,sari]],altin,9,[1,0,0]);
  f.ova(0,y-h*.991,z+r*.767,r*.863,h*.413,r*1.085,0xf48425,9,5,.0,0,-.244);
  f.tel([[-r*.815,y-.017,z+.022],[0,y-.04,z+r*1.851],[r*.815,y-.017,z+.022]],.004,ciko,5,6);
  return
 }
 const es=i===1||i===4;
 if(!es)for(const e of [-1,1])f.ova(e*r*.611,y-.011,z,r*.92,r*.851,r*.876,bey,10,6);
 else f.ova(0,y-.024,z,r*1.824,r*1.102,r*1.559,bey,12,7);
 const nose=z+r*(es?1.374:.87);
 const color=i===0||i===5?0xfe7f78:0x2f1830;
 f.ova(0,y+r*.267,nose,r*.737,r*.491,r*.539,color,10,6);
 f.ova(-r*.17,y+r*.503,nose+r*.426,r*.247,r*.151,r*.082,es?0x9f8c9d:0xffd3cd,7,4);
 f.tel([[0,y+r*.094,nose+r*.332],[0,y-r*.342,nose+r*.085]],.005,0x5a2830,5);
 for(const e of [-1,1]){
  f.tel([[0,y-r*.301,nose+.005],[e*r*.531,y-r*.587,nose-.003],[e*r*.889,y-r*.475,nose-.009],[e*r*1.131,y-r*.23,nose-.012]],.0059,0x4b2334,5,7)
 }
 if(i===4){
  f.ova(0,y-.059,nose-.013,.059,.044,.033,0x4f1c29,9,6);
  f.ova(.006,y-.083,nose+.007,.037,.046,.019,pembe,8,5,.15);
  f.tel([[.006,y-.077,nose+.026],[.011,y-.108,nose+.023]],.0027,0xda5362,5)
 }
 if(i===5||i===0){
  for(const e of [-1,1]){
   const n=i===5?3:2;
   for(let j=0;j<n;j++){
    const start=i===5?.127:.08;
    f.tel([[start*e,y+.015-j*.013,z-.022],[(start+.091)*e,y+.018-j*.023,z-.008],[(start+.151)*e,y+.026-j*.04,z+.004]],u=>.0043-.0022*u,i===5?0x8a4c38:goge,4,4)
   }
  }
 }
}
function kulak(f,e,i){
 const til=i===1,h=i===4,b=i===0;
 if(b){
  f.sup([[0,0,0,.037,.043],[.009*e,.093,0,.064,.052],[.011*e,.203,-.003,.072,.049],[.014*e,.287,-.016,.048,.04],[.014*e,.324,-.034,.03,.026],[.013*e,.339,-.039,.006,.009]],kar,10,[1,0,0]);
  f.sup([[.001*e,.069,.052,.013,.007],[.006*e,.132,.054,.043,.008],[.011*e,.22,.046,.046,.009],[.01*e,.283,.023,.026,.008],[.011*e,.308,.006,.007,.004]],0xffaab2,8,[1,0,0]);
  return
 }
 const d=h?0x283756:til?0x65291f:0xd45b29,r=h?0x41517a:til?0xf2671f:0xfb8f38;
 f.sup([[-.018*e,-.014,0,.112,.065,r],[0,.038,0,.13,.08,r],[.03*e,.103,-.006,.092,.063,r],[.061*e,.178,-.011,.051,.039,d],[.071*e,.218,-.019,.017,.018,d],[.075*e,.225,-.021,.004,.007,d]],r,9,[1,0,0]);
 f.sup([[0,.014,.059,.069,.018],[.013*e,.048,.071,.085,.021],[.043*e,.126,.046,.045,.019],[.066*e,.182,.025,.009,.009]],h?0xffb8ac:0xffb584,8,[1,0,0]);
 f.ova(.009*e,.056,.088,.037,.046,.014,krem,8,5,-e*.386)
}


const krem=bey;
function yuz(f,i,kay){
 const at=i===0,til=i===1,pen=i===2,q=i===3,h=i===4,cat=i===5;
 const c=kay.post,r=kay.boyuz,l=kay.yan,u=kay.alin;
 
 const boya=(renk,m,no,p=3)=>yuzey(f,0,0,0,r,l,u,renk,m,no,p);
 f.ova(0,0,0,r,l,u,t=>t<-.45&&!q?kay.karin:c,24,16);
 if(til||h||cat){
  for(const e of [-1,1]){
   const U=h?bey:0xffe9bd;
   f.sup([[e*r*.493,-.061,.086,.09,.104],[e*r*.751,-.059,.084,.132,.117],[e*r*.984,-.067,.045,.066,.067],[e*r*1.168,-.035,.012,.004,.003]],U,9,[0,0,1]);
   f.sup([[e*r*.631,-.092,.043,.082,.082],[e*r*.893,-.112,.032,.065,.064],[e*r*1.045,-.116,.008,.008,.005]],U,8,[0,0,1])
  }
  const mapa=h?[
    [0,-.996],[.48,-.861],[1.08,-.651],[1.25,-.172],[1.004,.019],[.869,.363],[.592,.521],[.396,.478],[.289,.365],[.14,.316],[0,.743],[-.14,.316],[-.289,.365],[-.396,.478],[-.592,.521],[-.869,.363],[-1.004,.019],[-1.25,-.172],[-1.08,-.651],[-.48,-.861]
  ]:[
    [0,-.998],[.641,-.726],[1.041,-.388],[1.289,-.016],[1.044,.048],[.74,-.095],[.516,-.194],[.266,-.209],[0,cat?.516:.103],[-.266,-.209],[-.516,-.194],[-.74,-.095],[-1.044,.048],[-1.289,-.016],[-1.041,-.388],[-.641,-.726]
  ];
  boya(h?bey:0xffe1ae,[0,-.313],mapa,5);

  if(cat){
   for(const e of [-1,1]){
    for(let n=0;n<3;n++){
     const Y=.27-n*.189;
     boya(0xa64026,[e*1.092,Y],[[.794*e,Y-.021],[1.52*e,Y-.095],[1.619*e,Y+.048],[1.137*e,Y+.061]],3)
    }
   }
   for(const a of [-.479,0,.479]){
    const y=a?.344:.472;
    boya(0xb74526,[a,.717],[[a,y],[a+.124,.704],[a+.17,1.289],[a-.17,1.289],[a-.124,.704]],3)
   }
  }else if(til){
   boya(0xfca143,[0,.471],[[0,.162],[.129,.471],[.067,.735],[.003,.864],[-.067,.735],[-.129,.471]],3);
   f.sup([[0,.204,.03,.054,.073],[-.011,.237,.044,.043,.061],[-.075,.268,.067,.008,.007]],0xf57222,7,[1,0,0])
  }
 }else if(pen){
  const lft=[[0,.37],[.238,.63],[.49,.751],[.699,.647],[.944,.498],[1.111,.17],[1.108,-.144],[1.023,-.481],[.664,-.937],[.344,-1.043],[0,-1.098]];
  boya(bey,[0,-.133],lft.concat(lft.slice(1,-1).reverse().map(q=>[-q[0],q[1]])).reverse(),5);
  // Raylı kulaklık ve yumuşak kulak yastıkları.
  const yay=[];for(let j=0;j<=16;j++){
   const a=PI*j/16;yay.push([cos(a)*(r+.025),sin(a)*(l+.044),-.031])
  }
  f.tel(yay,.022,nar,7);
  for(const e of [-1,1]){
   f.ova((r+.015)*e,.014,-.017,.07,.126,.104,kirmizi,12,8);
   f.ova((r+.066)*e,.014,-.017,.038,.092,.079,seker,9,6);
   f.yildiz((r+.108)*e,.014,-.017,.06,bey,1,5,.19,e*PI/2)
  }
 }else if(q){
   boya(0xff5627,[0,-.376],[[0,-1.423],[1.13,-.684],[1.133,-.128],[.782,.176],[.433,.22],[0,.096],[-.433,.22],[-.782,.176],[-1.133,-.128],[-1.13,-.684]],5);
   f.sup([[0,.127,.002,.189,.178],[0,.187,0,.172,.16],[.011,.239,-.009,.109,.111],[.047,.286,-.035,.067,.058],[.084,.309,-.061,.014,.009]],yesil,12,[1,0,0]);
   const bas=[];for(let j=0;j<=18;j++)bas.push([.183*cos(TAU*j/18),.139,.165*sin(TAU*j/18)]);
   f.tel(bas,.028,krem,7);
   f.ova(.097,.305,-.061,.06,.061,.061,bey,9,6);
   f.yildiz(.036,.207,.151,.041,altin,1,5,-.089)
 }else if(at){
  // Pamuğun alnında iki minik kıvrım.
  f.sup([[-.009,.137,.113,.047,.046],[0,.18,.134,.056,.044],[-.015,.238,.109,.032,.026],[-.066,.262,.094,.006,.004]],bey,9,[1,0,0]);
  f.ova(.058,.211,.1,.045,.075,.046,bey,8,5,-.858)
 }
 const eyeY=kay.ey;
 for(const e of [-1,1]){
  const x=kay.ex*e;
  const coat=q?0xffbc6b:(at||h||pen)?0xff939b:0xff9957;
  const px=x+e*.043,py=eyeY-.076,pz=u*sqrt(max(.017,1-pow(px/r,2)-pow(py/l,2)));
  f.ova(px,py,pz+.005,.043,.023,.012,coat,8,5,-e*.165,e*.737);
  if(!q){
   const eyeB=y=>u*sqrt(max(0,1-pow(x/r,2)-pow(y/l,2)));
   const c=at?0xb68582:til?0x6e3024:h?0x6a5d69:pen?0x5d334d:0x78301d;
   const a=eyeY+.095;
   f.tel([[x-.029*e,a-.004,eyeB(a)+.019],[x,a+.009,eyeB(a)+.009],[x+.028*e,a-.007,eyeB(a)-.003]],t=>.004+.005*sin(t*PI),c,6,6)
  }
 }
 cehre(f,i,0,kay.ny,kay.nz,kay.nr)
}
function torso(f,i,K){
 const t=i===2||i===3,b=i===0,h=i===4;
 const c=K.post;
 if(b||t){
  const r=i===0?.195:i===2?.292:.244,y=i===0?.241:i===2?.328:.264,z=i===0?.181:i===2?.262:.288;
  f.ova(0,.017,0,r,y,z,c,16,11);
  f.ova(0,i===3?.043:-.027,z*.54,r*.829,y*.847,z*.538,K.karin,15,9);
  if(i===3)f.ova(0,.116,.153,.179,.152,.146,0xff5627,15,10);
  else if(b)atk(f,0,.093,.042,.184,nar,bey,false);
  else atk(f,0,.154,.032,.237,0x069977,bal,false)
 }else{
  f.sup([[0,.022,-.341,.032,.028,c],[0,.01,-.291,.148,.15,c],[0,0,-.21,.186,.177,c],[0,0,-.087,.18,.172,c],[0,.023,.071,.192,.201,c],[0,.065,.172,.216,.235,c],[0,.087,.222,.194,.187,K.karin],[0,.083,.281,.104,.138,K.karin],[0,.067,.318,.025,.048,K.karin]],c,13,[1,0,0]);
  f.ova(0,-.038,.127,.168,.157,.187,K.karin,13,8,0,0,.301);
  f.ova(0,-.082,-.062,.14,.113,.162,K.karin,11,7);
  if(i===5){
   for(let n=0;n<3;n++){
    const z=-.226+n*.103;
    f.tel([[-.166,.079,z],[-.128,.131,z],[0,.181,z],[.132,.136,z],[.166,.087,z]],.024,0xa03926,7,8)
   }
   f.tel([[-.188,.082,.21],[-.107,.057,.31],[0,.043,.33],[.107,.057,.31],[.188,.082,.21]],.013,0x126566,5,8);
   for(const s of [-1,1]){
    f.ova(s*.063,.015,.324,.064,.049,.027,yesil,8,5,-.14*s,.22*s);
    f.ova(s*.077,.016,.338,.05,.045,.023,0x008980,8,5,-.354*s,.246*s)
   }
   mavi(f,0,.007,.358,.038)
  }else{
   atk(f,0,.071,.17,.189,h?0xb80e46:0x008068,h?0xffd454:bey,true);
   if(h){
    mavi(f,0,-.032,.337,.041);
    for(const e of [-1,1])f.yildiz(.071*e,.036,.343,.017,bey,1,4)
   }else{
    f.yildiz(0,-.012,.352,.048,altin,1,5)
   }
  }
 }
}

function kuyruk(f,i,K){
 if(i===0){f.ova(0,.005,-.028,.081,.079,.066,kar,9,7);return}
 if(i===1){
  f.sup([[0,.002,0,.041,.052],[-.04,.036,-.126,.091,.094],[-.086,.093,-.217,.119,.129],[-.117,.17,-.296,.143,.166],[-.143,.253,-.341,.139,.149],[-.145,.328,-.336,.122,.128,krem],[-.126,.418,-.319,.074,.076,bey],[-.083,.481,-.308,.009,.008,bey]],0xf05e1a,11,[1,0,0])
 }else if(i===4){
  f.sup([[0,.006,0,.051,.051],[-.04,.046,-.101,.088,.081],[-.082,.144,-.141,.097,.09],[-.109,.231,-.091,.093,.09],[-.102,.302,-.006,.082,.087,krem],[-.074,.332,.079,.076,.067,kar],[-.035,.301,.128,.061,.05,kar],[.018,.212,.112,.011,.009,krem]],0x435479,10,[1,0,0])
 }else if(i===5){
  const path=[[-.01,.011,.02],[-.055,.12,-.133],[-.111,.29,-.149],[-.083,.435,-.193],[-.041,.572,-.175],[-.091,.662,-.168],[-.165,.648,-.147]];
  const pts=new T.CatmullRomCurve3(path.map(a=>new V(...a))).getPoints(19);
  f.sup(pts.map((v,j)=>[v.x,v.y,v.z,.042,.041,j>15?krem:j%5<2?0x9f321b:0xf87724]),K.post,8,[1,0,0]);
  f.ova(-.165,.648,-.147,.044,.042,.043,krem,8,5)
 }else if(i===3){
  for(const s of [-1,0,1])f.ova(.051*s,.073,-.11,.059,.035,.128,s?0x57323b:0x7e3c24,9,5,0,-.23*s,.479)
 }
}


const yumusak=[
 {post:kar,karin:bey,boyuz:.241,yan:.221,alin:.208,ex:.099,ey:.024,ny:-.041,nz:.211,nr:.047,ana:.297,hy:.299,hz:.048,ol:.717,iris:0x663347},
 {post:0xff791e,karin:0xffe3ba,boyuz:.265,yan:.225,alin:.234,ex:.123,ey:.021,ny:-.037,nz:.243,nr:.062,ana:.334,hy:.247,hz:.234,ol:.708,iris:0x05796a},
 {post:0x192952,karin:bey,boyuz:.276,yan:.244,alin:.241,ex:.113,ey:.016,ny:-.025,nz:.23,nr:.084,ana:.379,hy:.256,hz:.038,ol:.775,iris:0x714130},
 {post:0x8d3e24,karin:0xffdf9d,boyuz:.234,yan:.216,alin:.203,ex:.126,ey:.062,ny:.029,nz:.202,nr:.051,ana:.334,hy:.197,hz:.091,ol:.549,iris:0x331727},
 {post:0x314469,karin:kar,boyuz:.286,yan:.251,alin:.25,ex:.122,ey:.011,ny:-.032,nz:.241,nr:.075,ana:.354,hy:.236,hz:.229,ol:.756,iris:0x138fee},
 {post:0xff943f,karin:krem,boyuz:.277,yan:.237,alin:.241,ex:.119,ey:.027,ny:-.059,nz:.238,nr:.058,ana:.314,hy:.24,hz:.226,ol:.649,iris:0x08a587}
];
function yuru(f,i,K){
 const h=i===4;
 f.sup([[0,.055,0,.037,.035],[0,.018,0,.082,.091],[0,-.081,0,.087,.085],[0,-.142,0,.072,.068],[0,-.197,.009,.057,.062,i===1?0x7d3728:h?krem:K.post],[0,-.267,.004,.056,.052,i===1?0x552028:h?krem:0xf69438],[0,-.304,.002,.052,.048,i===1?0x512439:kar]],K.post,9,[1,0,0])
}
function taban(f,i,K){
 const c=i===1?0x472634:K.karin;
 f.ova(0,0,.009,.071,.049,.089,c,9,5);
 for(let j=-1;j<=1;j++)f.ova(j*.041,-.003,.071,.03,.028,.033,c,7,4);
 for(const j of [-1,1])f.tel([[j*.026,.017,.098],[j*.022,.024,.075]],.003,i===1?0x6f3d28:0xb8865e,4)
}
function kanat(f,i,e,K){
 if(i===0){
  f.sup([[0,.025,0,.039,.034],[0,0,.003,.065,.058],[0,-.091,.042,.051,.057],[-.014*e,-.166,.069,.053,.053],[-.034*e,-.211,.085,.041,.036],[-.044*e,-.226,.101,.006,.021]],kar,8,[1,0,0]);
  f.ova(-.032*e,-.178,.119,.028,.029,.013,0xffbbbf,8,5)
 }else if(i===2){
  f.sup([[0,.026,0,.058,.061],[.027*e,-.018,.003,.113,.066],[.064*e,-.126,.012,.117,.064],[.079*e,-.218,.013,.094,.048],[.06*e,-.332,.026,.029,.027],[.044*e,-.352,.029,.009,.004]],0x1b315b,9,[0,0,1]);
  f.ova(.069*e,-.191,.097,.029,.12,.022,0x35567a,8,5,.07*e)
 }else{
  f.ova(.002*e,-.098,-.044,.066,.127,.184,0x763a2a,10,6,0,.046,.256);
  for(let j=0;j<4;j++){
   const z=.033-j*.092;
   f.ova(.023*e,-.179-j*.019,z,.039,.091,.126,j%2?0x643340:0x57323b,8,6,e*.026,.043,.46)
  }
  f.tel([[.065*e,-.133,.078],[.074*e,-.148,-.051],[.069*e,-.151,-.147],[.051*e,-.159,-.237]],.016,krem,6,7)
 }
}
function perde(f,i,e,K){
 if(i===0){
   f.ova(0,-.003,.048,.091,.069,.151,bey,10,6,0,e*.172);
   for(const q of [-1,0,1])f.ova(.012*e+q*.041,.009,.165-.016*abs(q),.034,.041,.037,bey,7,4)
 }else if(i===2){
   f.ova(.013*e,0,.061,.124,.062,.151,0xff9813,10,6,0,e*.147);
   for(let v=-1;v<=1;v++)f.ova(e*.025+v*.071,0,.154-.022*abs(v),.05,.042,.088,sari,8,4,0,.245*v)
 }else{
   f.tel([[0,.025,.011],[.004,-.009,.028]],.016,0x8e421b,7);
   for(let v=-1;v<=1;v++)f.tel([[.005,-.009,.024],[.048*v,-.011,.114-.032*abs(v)]],.012,0x713c28,6)
 }
}
window.NoelPati=function NoelPati(i=0){
 i=(i%6+6)%6|0;
 const K=yumusak[i],B=i===0,Q=i===3,P=i===2,D=i===1||i===4||i===5;
 const root=new T.Group();root.name=adlar[i];
 const mek=pin(root,0,0,0);mek.scale.setScalar(K.ol);
 const govde=pin(mek,0,K.ana,0),bas=pin(govde,0,K.hy,K.hz),bak=pin(bas,0,K.ey,0);
 const hayal=new T.Mesh(kip,new T.MeshBasicMaterial({map:iz(),color:0x372a63,transparent:true,opacity:.49,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));
 hayal.rotation.x=-PI*.5;hayal.position.y=.012;mek.add(hayal);
 function yap(name,fn){
  const key=i+'/'+name;
  if(!depo.has(key)){
   const g=new F(true);fn(g);
   const proto=g.bitir(new T.Group(),mat,name);depo.set(key,proto.geometry)
  }
  return depo.get(key)
 }
 function yuzeyEkle(p,name,fn,x=0,y=0,z=0,s=true){
  const o=new T.Mesh(yap(name,fn),mat);o.position.set(x,y,z);o.castShadow=o.receiveShadow=s;
  o.name=name;p.add(o);return o
 }
 yuzeyEkle(govde,'Kürk',f=>torso(f,i,K));
 yuzeyEkle(bas,'Yüz',f=>yuz(f,i,K));
 yuzeyEkle(bak,'Gözler',f=>{
  for(const e of [-1,1]){
   const X=K.ex,Y=K.ey,Z=K.alin*sqrt(1-(X/K.boyuz)**2-(Y/K.yan)**2);
   goz(f,e*X,0,Z+.004,e,i,Q?.049:B?.057:.06,Q?.06:B?.074:.077,e===1&&i===4?0xce6a26:K.iris)
  }
 },0,0,0,false);
 const kuyrukY=P?null:yuzeyEkle(govde,'Kuyruk',f=>kuyruk(f,i,K),0,B?.014:.034,B?-.176:Q?-.219:-.298);
 const E=[],Faz=[],A=[];
 for(const e of [-1,1]){
  if(B||D){
   const ear=pin(bas,(B?.093:.133)*e,B?.143:.147,-.026);
   yuzeyEkle(ear,'Kulak '+e,f=>kulak(f,e,i));E.push(ear)
  }
  if(!D){
   const x=B?.131:P?.236:.174;
   const u=yuzeyEkle(govde,'Kanat '+e,f=>kanat(f,i,e,K),x*e,B?.061:P?.138:.111,B?.128:P?.02:.011);
   const a=yuzeyEkle(mek,'Ayak '+e,f=>perde(f,i,e,K),e*(B?.106:P?.137:.093),Q?.024:.061,.011);
   A.push(u);Faz.push(a)
  }
 }
 let L,H;
 if(!D){
  const rr=B?.079:P?.053:.016,renk=B?kar:P?0xe8861b:0x8e421b;
  L=new T.InstancedMesh(yap("Eklem",g=>g.sup([[0,0,0,rr],[0,-.24,0,rr*1.15],[0,-.79,0,rr*.949],[0,-1.044,0,rr*.615]],renk,8,[1,0,0])),mat,2);
  L.boundingSphere=new T.Sphere(new V(0,.312,0),.872);L.instanceMatrix.setUsage(T.DynamicDrawUsage);mek.add(L);
 }else{
  L=new T.InstancedMesh(yap('Bacak',f=>yuru(f,i,K)),mat,4);
  H=new T.InstancedMesh(yap('Pati',f=>taban(f,i,K)),mat,4);
  for(const m of [L,H]){
    m.castShadow=m.receiveShadow=true;m.boundingSphere=new T.Sphere(new V(0,.425,0),1.33);
    m.instanceMatrix.setUsage(T.DynamicDrawUsage);mek.add(m)
  }
 }
 const piv=new T.Object3D();
 let f=i*.261%1,son=-1,se=0;
 // Yıldızların varmaları ayrı zamanlarda olur. Art arda iki dokunuşta
 // önceki sıçrayışın inişi kesilmez. Grup tek bir saat kullanır.
 let sonKutlama=-99,onceki=-99,beklenti=0;
 function kutla(){
  if(son<0||son-sonKutlama<.272)return;
  onceki=sonKutlama;sonKutlama=son
 }
 function tick(t,p={}){
  const v=k((p.hiz||0)/max(.1,abs(root.scale.z)),0,7),uc=Q?k(p.uc||0):0,istek=k(p.neseli||0),h=t+i*1.789;
  const dt=son<0?0:t-son;
  if(dt<0||dt>1.1)sonKutlama=onceki=-99;
  if(son<0||dt<0||dt>.37)se=beklenti=istek;
  else if(dt>0){
   const u=24*dt,eski=Math.exp(-u);
   se=istek+(se-istek+(beklenti-istek)*u)*eski;
   beklenti=istek+(beklenti-istek)*eski
  }
  // Diz bükme, havalanma ve yeniden tutunma. Pamuk daha yükseğe
  // sıçrar, penguen göğsünü öne atar, kızılgerdan kanat açarak süzülür.
  let yuksel=0,egil=0,selam=0,inme=0,dalga=0;
  if(t-sonKutlama<.884){
   for(let j=0;j<2;j++){
    const r=t-(j?onceki:sonKutlama);
    if(r<0||r>.884)continue;
    const q=k((r-.083)/(B?.573:Q?.646:.528));
    const yay=sin(PI*q);
    yuksel+=(1-yuksel)*yay*yay;
    egil+=(1-egil)*sin(PI*k(r/.166))**2;
    selam+=(1-selam)*yum(.038,.194,r)*(1-yum(.451,.768,r));
    inme+=(1-inme)*sin(PI*k((r-(B?.58:.536))/.211))**2;
    dalga+=sin((r-.11)*(P?21.1:17.5))*yum(.101,.25,r)*(1-yum(.455,.791,r))
   }
  }
  const speed=k(v/1.045),w=P?.88+.092*v:Q?1.12+.145*v:1.25+.213*v,cc=speed>.0001?v/(speed*w*K.ol):0;
  f=dt<0||dt>.261?(cc*t+i*.261)%1:(f+dt*cc)%1;son=t;
  const ad=f*TAU,kon=sin(ad),eg=sin(h*2.19),a=sin(h*7.21),bakis=sin(h*.87)+.32*sin(3.76*h);
  const gozT=(h+2.6)%(3.33+.069*i);
  bak.scale.y=1-.946*(1-yum(.016,.089,abs(gozT-.145)));
  const hop=se*pow(max(0,sin(h*9.45)),2)*(1-.86*selam);
  const rahat=1-speed;
  let bX=.019*eg,cy=K.ana+.01*eg*rahat,hav=0;
  const sekme=Q?.115:.144,kalk=k((f-sekme)/(1-sekme)),ucus=sin(PI*kalk)**1.73;
  // Basılı adımda dünya hızıyla ters git. Uçuşta tabanı kısa yayla ileri taşı.
  const ziplamaAdimi=w*speed*(f<sekme?sekme/2-f:mix(-sekme/2,sekme/2,kalk*kalk*(3-2*kalk))-(1-sekme)*kalk*(1-kalk)*(1-2*kalk));
  let roll=(.036+.031*se)*sin(h*1.6);
  if(D){
   cy+=speed*(.026+.045*sin(ad-.051));bX+=speed*.129*cos(ad-.28);
  }else if(B){
   hav=speed*ucus*.253;cy+=hav;
   bX+=.08*speed+speed*.215*sin(ad-.32);
  }else if(P){
   roll+=speed*.214*sin(ad);
   cy+=speed*.041*(Math.hypot(.202,sin(ad))-.161);bX+=speed*.123;
  }else{
   hav=speed*(1-uc)*.184*ucus;cy+=hav+.047*uc*sin(13.81*h);
   bX+=.19*speed*(1-uc)+uc*.228
  }
  const jub=(.181*hop*(1-uc)+(B?.635:P?.486:Q?.589:i===1?.499:i===4?.442:.438)*yuksel);
  // Yalnız havadayken küçük oyuncunun gözlerine bak. Dönüş merkezi
  // bütün eklemlerle ortak olduğundan pati geride kalmaz.
  const donus=yuksel*(P?.94:Q?1.087:B?.799:.864);
  mek.rotation.y=-donus;
  const basinc=(.046*egil+.032*inme)*(1-.58*yuksel);
  cy-=basinc;
  bX+=(.109*egil+(Q?.173:.106)*inme)*(1-.58*yuksel)-(B?.164:P?.141:Q?.413:i===1?.249:.172)*yuksel;
  roll+=(P?.215:Q?.239:i===5?-.184:.086)*yuksel+(P?.131:.073)*dalga;
  govde.position.y=cy+jub;govde.rotation.set(bX+.033*se*a,0,roll);
  bas.rotation.set(-.041*eg-.156*se-.57*bX+.041*speed*kon-.14*selam+.093*dalga,
    .253*rahat*bakis+.064*speed*a-(P?.303:B?.326:.469)*selam,
    -roll*.526+.099*se*a-.078*selam-.088*dalga);
  if(kuyrukY){
   kuyrukY.rotation.y=.177+.28*sin(2.33*h)+.48*se*sin(12.2*h)+speed*.207*kon;
   kuyrukY.rotation.z=-.318+.176*cos(3.6*h)+.238*se*a;
   kuyrukY.rotation.x=.065*eg+speed*.227*sin(ad+.63)+(i===1?.461:Q?.397:.218)*selam;
   kuyrukY.rotation.y+=(i===4?.653:.36)*dalga
  }
  if(E.length){
   for(let j=0;j<2;j++){
    const e=j?1:-1,saut=pow(max(0,cos((j?3.634:4.771)*h)),18);
    E[j].rotation.z=-e*((B?.187:.107)+.097*se+.065*speed*kon+.239*saut+.036*eg);
    E[j].rotation.x=(B?-.251:-.112)-speed*(B?.536:.18)+speed*.142*sin(ad+.76*j)+saut*.22+(B?.569:.203)*selam+.193*dalga;
    E[j].rotation.z-=e*(B?.216:.149)*yuksel
   }
  }
  if(D){
   const r=yum(.6,3.3,v),beta=mix(.594,.274,r);
   for(let m=0;m<4;m++){
    const e=m%2?1:-1,ark=m>1;
    const phase=(f+mix(ark?e>0?.58:.08:e>0?.29:.79,ark?e>0?.293:.42:e>0?.764:.937,r))%1;
    const u=k((phase-beta)/(1-beta)),lift=sin(PI*u)**2;
    const dz=(phase<beta?beta*.5-phase:mix(-beta*.5,beta*.5,u*u*(3-2*u))-(1-beta)*u*(1-u)*(1-2*u))*w*speed;
    const x=(ark?.118:.142)*e,Z=(ark?-.185:.15);
    const hi=(cy-K.ana)-Z*bX+x*roll;
    const bij=i===1?(ark?.093:.169):i===5?(m===0?.221:.085):m===1?.207:.083;
    const salute=(m===1?1:0)*se*rahat*.103*(1+.412*a);
    const y0=.051+lift*speed*(ark?.123:.186)+salute;
    const y=min(K.ana+hi-.049,mix(y0,.051+bij+.027*e*dalga,yuksel));
    const step=mix(dz+(ark?-.028:.019)+salute,ark?-.105:.17+.044*dalga,yuksel);
    const len=K.ana+hi-y;
    piv.position.set(x,cy+jub-Z*bX+x*roll,Z);
    const stretch=hypot(len,step)/.291,bulk=k(1/sqrt(stretch),.82,1.113);
    piv.rotation.set(-atan2(step,len),0,0);piv.scale.set(bulk,stretch,bulk);piv.updateMatrix();L.setMatrixAt(m,piv.matrix);
    piv.position.set(x,y+jub,Z+step);piv.rotation.set(-.378*lift*speed,0,.073*salute);
    piv.scale.set(1,1,1);piv.updateMatrix();H.setMatrixAt(m,piv.matrix)
   }
   L.instanceMatrix.needsUpdate=true;H.instanceMatrix.needsUpdate=true
  }else{
   for(let j=0;j<2;j++){
    const e=j?1:-1;
    const tt=(f+(j?.5:0))%1,move=k((tt-.511)/.489);
    const waddle=sin(PI*move)**2;
    const step=P?speed*(tt<.511?.2555-tt:mix(-.2555,.2555,move*move*(3-2*move))-.489*move*(1-move)*(1-2*move))*w:0;
    if(B){
     A[j].rotation.set(-.234+.432*speed*cos(ad)+se*(-.929+.213*a),0,e*(.047+.149*kipir(h+j)+se*(.885+.438*a)));
    }else if(P){
     A[j].rotation.set(-.177+.188*speed*kon*e,0,e*(.127+.284*speed+se*(1.163+.646*a)))
    }else{
     A[j].rotation.set(.321-.41*uc,0,e*(.169+se*(.633+.45*a)*(1-uc)+uc*(1.611+.745*sin(26.63*h))))
    }
    if(B||P){
     const aci=B?1.78+.366*dalga:1.989+.491*dalga;
     A[j].rotation.z=mix(A[j].rotation.z,e*aci,selam)
    }else A[j].rotation.z=mix(A[j].rotation.z,e*(2.091+.279*dalga),yuksel);
    Faz[j].position.y=(Q?.025:B?.071:.063)+jub+(P?.104*waddle*speed:hav)+uc*.104;
    Faz[j].position.z=(B?.013:.021)+step+(P?0:ziplamaAdimi*(1-uc))-.131*uc+(P?.112:B?.193:-.055)*yuksel;
    Faz[j].rotation.x=-.182*hop-(P?.144*waddle*speed:B?.196*ucus*speed:0)+.81*uc-(P?.519:B?.472:.197)*yuksel;
    const x=Faz[j].position.x,y=cy+jub-(B?.119:P?.146:.172),z=(B?-.024:0)-bX*.119;
    const dy=y-Faz[j].position.y,dz=Faz[j].position.z-z+(Q?.017:.010);
    piv.position.set(x,y,z);piv.rotation.set(-atan2(dz,dy),0,0);piv.scale.set(1,hypot(dy,dz),1);
    piv.updateMatrix();L.setMatrixAt(j,piv.matrix)
   }
   L.instanceMatrix.needsUpdate=true
  }
  hayal.material.opacity=.506*(p.golge===undefined?1:k(p.golge))*(1-.76*hop)*(1-.796*yuksel)*(1-uc)*(1-1.52*hav);
  hayal.visible=hayal.material.opacity>.012;
  hayal.scale.set(.87+.134*hop,D?1.296:B?.827:.771,1)
 }
 tick(0);
 return {root,tick,kutla,bas,boy:(K.ana+K.hy+(B?.482:Q?.364:P?.29:.369))*K.ol}
};
// Aynı tepenin tavşanları, aynı gölün penguenleri ve kızılgerdanlar
// aynı kalıbı paylaşır. Her kulak ve her kanat bağımsız hareket etmeyi
// sürdürür, aynı kalıptan çıkan parçalar yalnız bir kez çizilir.
window.NoelPati.birlikte=function(par,liste){
 if(liste.length<2)return;
 const sinif=new Map(),ciz=[],ters=new T.Matrix4(),m=new T.Matrix4(),n=new T.Matrix4();
 for(const p of liste)p.root.traverse(o=>{
  if(!o.isMesh||o.material!==mat)return;
  let g=sinif.get(o.geometry);
  if(!g){g=[];sinif.set(o.geometry,g)}
  g.push(o)
 });
 const top=new T.Sphere();
 for(const [geo,grup] of sinif){
  if(grup.length<2)continue;
  let sayi=0;
  for(const o of grup)sayi+=o.isInstancedMesh?o.count:1;
  const q=new T.InstancedMesh(geo,mat,sayi);
  q.name=grup[0].name;q.castShadow=grup[0].castShadow;q.receiveShadow=grup[0].receiveShadow;
  q.instanceMatrix.setUsage(T.DynamicDrawUsage);
  q.boundingSphere=top;
  for(const o of grup)o.visible=false;
  par.add(q);ciz.push({q,grup})
 }
 if(!ciz.length)return;
 let son=true;
 function aktar(birlikte=true){
  // Giriş ve çıkışta kadrajın kenarındaki yolcuyu tek başına ele.
  if(birlikte!==son){
   for(const {q,grup} of ciz){
    q.visible=birlikte;
    for(const o of grup)o.visible=!birlikte
   }
   son=birlikte
  }
  if(!birlikte)return;
  ters.copy(par.matrixWorld).invert();
  top.center.copy(liste[0].root.position);top.radius=0;
  for(const p of liste){
   const r=p.root;
   r.updateMatrixWorld(true);
   top.radius=max(top.radius,r.position.distanceTo(top.center)+r.scale.x*1.72)
  }
  for(const {q,grup} of ciz){
   let i=0;
   for(const o of grup){
    m.multiplyMatrices(ters,o.matrixWorld);
    if(o.isInstancedMesh)for(let j=0;j<o.count;j++){
     o.getMatrixAt(j,n);q.setMatrixAt(i++,n.premultiply(m))
    }else q.setMatrixAt(i++,m)
   }
   q.instanceMatrix.needsUpdate=true
  }
 }
 aktar();return aktar
};
function kipir(t){return pow(max(0,sin(3.772*t)),9)}
})();

