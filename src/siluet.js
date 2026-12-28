/* Beş sokağın uzak cepheleri. Komşu kar sırtları x=±30'da birleşir. */
(function(W){
'use strict';
const {PI,sin,cos,pow,abs,max,min,exp}=Math,TAU=PI*2;
const names=['Çam Vadisi','Lokum Tepesi','Kandil Limanı','Oyuncak Demiryolu','Yıldız Sarayı'];
W.NoelSiluet=function(i){
 i=min(4,max(0,i|0));
 const {root,tick:update}=W.NoelEv.simge(i,names[i],A=>town(i,A));
 // Pencereler uzakta da seçilen minik ışıklar olarak kalır.
 const bulbs=root.getObjectByName('Yılbaşı ışıkları')?.material;
 if(bulbs)bulbs.fog=false;
 function tick(t,p={}){
  update(t,p);
  if(bulbs)bulbs.color.setScalar(.729+.071*sin(t*1.725+i*.428)+.063*(p.neseli||0))
 }
 tick(0);
 return {root,tick}
};
function town(i,A){
 const {move,strip,bar,flat,box,rod,egg,star,light,lit,rand,tint,mixColor,lathe,solid,pin}=A;
 const pine=0x19375c,spruce=0x18496a,ink=0x182749,timber=0x693047,juniper=0x228080,berry=0xac2854;
 const tops=[0xaac7f4,0xd6caf7,0x95c8ed,0xb7c8fc,0xe2d0f6],bottoms=[0x405a9a,0x835889,0x285587,0x65498e,0x695897];
 const snow=tops[i],stone=bottoms[i],ivory=0xffefc8,silver=0xeafaff,ice=0x779bd2,amber=0xffca72,gold=0xdb9244;
 const colors=[
  [0x294068,0x245878,0x80505f,0x9a3748,0x3c3454],
  [0xd45474,0x875078,0xb34572,0x37798a,0xa25a45],
  [0x396c8c,0x286784,0x345685,0x88334b,0x3f3360],
  [0x893248,0x365482,0x7863a1,0xb26a46,0x187377],
  [0x812657,0x483469,0x375083,0x245a77,0x826681]
 ][i];
 const choose=l=>l[Math.floor(rand(0,l.length))];
 const cols=[0xff9d50,0xffdc86,0xffdc86,0xffdd8b,0xffac53,0xffefba];
 const hills=[
  [[-19,6.2,3.2],[1,10,3.94],[18,6,2.41]],
  [[-12,11,2.2],[3,7,2.74],[18,6,2.63]],
  [[-21,6,2.38],[16,9,2.21]],
  [[-19,5,2.9],[-6,6,2.67],[14,8,3.85]],
  [[-18,7,1.62],[0,14,4.97],[19,7,1.56]]
 ][i];
 function base(x,z){
  const depth=-z/15;
  let y=0;
  for(const [u,w,h] of hills)y+=h*exp(-((x-u)**2)/(w*w));
  const edge=min(1,(30-abs(x))/5);
  const roll=.196*sin(.641*x-z*.409)+.132*cos(x*.317+z*.558);
  let land=.331+depth*1.863+edge*(roll+y*(.289+depth*.871));
  if(i===2&&x>-14&&x<8&&depth<.616)land-=min(1,(x+14)/3,(8-x)/4)*(.618-depth)*2.73;
  return land
 }
 function terrain(){
   strip(6,48,(s,t)=>{
    const x=s*60-30,z=-15*t,f=base(x,z),high=.17+.23*t+.071*cos(x*.641+t*16);
    return [x,f,z,mixColor(snow,stone,high)]
   });
   for(const z of [-15,0])strip(2,48,(s,t)=>{
    const x=s*60-30,h=base(x,z);
    return [x,t===1?h:t?h-.71:-3.439,z,t===1?snow:stone]
   },z<0)
 }
 function bulb(x,y,z,w,h,c,layer=true){
   // Bir yüzey, iki üçgen. Gölgede kalmış yüzleri de sıcak tutar.
   const quad=()=>strip(1,1,(u,v)=>[x+(u-.5)*w,y+(v-.5)*h,z,c]);
   if(layer)lit(quad);else quad()
 }
 function lamp(x,y,z,c=amber){
   bar([x,y-1.449,z],[x,y,z],.056,ink);
   bulb(x,y,z,.233,.376,c);box(x,y+.211,z,.289,.082,.153,ink);
   light(x,y,z+.141,c,.611,.144)
 }
 function tree(x,z,h,lighted=false){
  const y=base(x,z)-.18,shade=rand(.57,1);
  move(x,y,z,rand(-.08,.087),()=>{
   rod(0,h*.241,0,h*.042,h*.419,h*.042,ink,5);
   for(let j=0;j<3;j++){
    const v=h*(.123+.246*j),w=h*(.284-.051*j),len=h*(.486-.027*j);
    lathe(0,v,0,[[0,w,tint(pine,shade)],[len*.357,w*.76,spruce],[len*.991,.001,spruce]],spruce,6);
    lathe(0,v+len*.237,0,[[0,w*.876,ice],[len*.132,w*.836,snow],[len*.804,.002,snow]],snow,6)
   }
   if(lighted){
    star(0,h*1.148,.13,h*.091,amber);light(0,h*1.148,.153,amber,h*.246,.179);
    for(let j=0;j<8;j++){
     const v=h*(.273+j*.087),w=h*(.195-.014*j),a=j*2.149;
     bulb(.573*w*cos(a),v,1.062*w,h*.031,h*.041,j%3?amber:0xff8584)
    }
   }
  })
 }
 function forest(xs){
   for(const x of xs)tree(x,rand(-5.32,-2.49),rand(2.423,5.75),rand(0,1)>.722)
 }
 function row(xs,z,height,style=0,spread=1){
   for(const x of xs)house(x,z+rand(-spread,spread),rand(2.264,3.717),rand(height*.757,height*1.12),style)
 }
 terrain();


 function house(x,z,w,h,style=0,y=base(x,z),wall=choose(colors)){
   const d=w*rand(.741,.976),rise=w*rand(.415,.671),pitch=rand(-.258,.241),roof=choose([ink,spruce,timber]);
   const reach=d*.5,half=w*.5,step=1.271;
   move(x,y,z,style===3?0:pitch,()=>{
     box(0,h*.5-1.367,0,w,h+2.734,d,wall);
     const front=reach+.071;
     box(0,h-.119,0,w+.227,.244,d+.236,roof);
     if(style===1){
      for(let j=0;j<4;j++){
       const bw=w*(1.021-.213*j);
       box(0,h+(j+.5)*rise*.21,0,bw,rise*.21,d,wall);
       box(0,h+(j+1)*rise*.21,0,bw+.106,.116,d+.176,snow)
      }
      for(let k=-2;k<=2;k++)bulb(k*w*.138,h-.103,reach+.142,.094,.13,k%2?amber:silver);
      star(0,h+.344,reach+.094,.238,amber)
     }else if(style===2){
      box(0,h,0,w+.341,.13,d+.413,snow);
      for(let j=-1;j<=1;j++){
       const p=w*j*.395;
       box(p,h+.192,reach-.162,w*.211,.389,.382,wall);
       box(p,h+.424,reach-.153,w*.233,.131,.449,snow)
      }
     }else{
      const side=rand(.004,.119);
      for(let j of [-1,1]){
       move(0,0,0,j>0?0:PI,()=>{
         flat([[-half,h-.064],[half,h-.064],[0,h+rise]],reach,wall);
         if(j===1){
          bulb(0,h+rise*.281,reach+.057,.299,.417,choose(cols));
          if(i===4||i===1)star(0,h+rise*.543,reach+.076,.128,amber)
         }
       });
       const edge=half+.264+side;
       strip(1,3,(u,v)=>[j*edge*u,h+rise*(1-u)-.144*sin(PI*u)+.173,(reach+.242)*(1-2*v),u===1?ice:snow]);
       strip(1,3,(u,t)=>[j*edge*u,h+rise*(1-u)-.144*sin(PI*u)-.118+.291*t,reach+.242,t?snow:roof]);
       const b=j*edge;
       box(b,h+.031,0,.136,.259,d+.473,ice)
      }
      if(rand(0,1)>.274){
       const place=w*rand(-.372,-.223),v=h+.739*rise;
       box(place,v,.031,.393,rise*.722,.423,wall);
       box(place,v+.349*rise,.031,.523,.152,.587,snow)
      }
     }
     const count=w>2.78?3:2,rows=max(1,Math.floor((h+.294)/step));
     for(let j=0;j<rows;j++){
      const offset=h-.828-j*step;
      if(rows>1&&j===1)box(0,offset+.553,reach+.023,w+.116,.111,.189,style===1?ivory:roof);
      for(let q=0;q<count;q++){
       if(rand(0,1)<.159||(style===3&&j>=1&&j<=3))continue;
       const xx=w*((q+.5)/count-.5)*.893,b=style===1?.41:.343;
       bulb(xx,offset,reach+.043,b,j%2?.657:.571,choose(cols));
       if(j===0&&z>-9.9)light(xx,offset,front+.082,amber,.783,.158);
       if(z>-7.2&&j===0){
        bulb(xx,offset+.068,reach+.074,b+.004,.055,ink,false);
        bulb(xx,offset+.354,reach+.071,b+.129,.057,ice,false)
       }
       if(style===1)bulb(xx,offset-.338,reach+.092,b+.098,.09,snow,false)
      }
      for(const s of [-1,1])move(0,0,0,s*PI*.5,()=>{
       for(let q of [-1,1])if(rand(0,1)>.39)bulb(q*d*.218,offset,half+.026,.333,.56,choose(cols))
      })
     }
     if(style===3){
       const r=.272*w,cy=h-2.765;
       rod(0,cy,front,r+.147,.205,r+.147,ink,16,0,PI/2);
       rod(0,cy,front+.13,r,.162,r,gold,16,0,PI/2);
       lit(()=>rod(0,cy,front+.248,r-.153,.121,r-.153,ivory,16,0,PI/2));
       for(let j=0;j<12;j++)box((r-.321)*cos(j*PI/6),cy+(r-.321)*sin(j*PI/6),front+.33,.163,.067,.05,ink,j*PI/6);
       bar([0,cy,front+.371],[-.118,cy+.784,front+.36],.108,ink);
       bar([0,cy,front+.36],[.019,cy+.49,front+.373],.136,ink);
       light(0,cy,front+.421,amber,r*1.62,.163);
     }
     if(style===1&&z>-6){
       // Tabanı genişleyen frambuaz ve vanilya çizgili tente.
       for(let k=0;k<9;k++){
        const c=k%2===0?wall:snow,x=w*(-.409+.818*k/9),size=w*.819/9;
        strip(1,1,(s,t)=>[x+size*s,1.141-.271*t,front+.497*t,c]);
        strip(1,3,(s,t)=>[x+size*s,.871-t*(.172+.091*sin(s*PI)),front+.498,c])
       }
       for(let s of [-1,1]){
        box(.372*s*w,.197,front+.311,.09,1.452,.09,timber);
        lamp(.332*s*w,1.941,front+.628)
       }
     }
     if((i===0||style===3)&&z>-9.246){
       for(let s of [-1,1]){
        bar([.084*s,h-.149,front],[s*w*.351,h+.457*rise,front],.101,timber);
        bar([w*.231*s,h-.676,front],[s*w*.467,h-.187,front],.084,timber)
       }
       box(0,h-.189,front,w,.106,.092,ice)
     }
     if(i===0||style===1||style===3){
       for(let j of [-1,1])box(j*(half-.066),.476*h,reach+.018,.135,h,.136,style===1?0xf6ad89:timber)
     }
   })
 }
 function spire(x,y,z,r,h,wall,alt=0){
   const c=alt===1?spruce:alt===2?berry:ink;
   move(x,y,z,0,()=>{
    const eaves=h-r*1.891,n=8;
    lathe(0,0,0,[[-1.288,r,wall],[eaves-.542,r,wall],[eaves-.449,r*1.203,c],[eaves-.227,r*1.206,gold],[eaves-.112,r*1.33,c]],wall,n);
    const profile=alt===2?
     [[-.164,r*1.296,c],[.231*r,r*1.311,ice],[.301*r,r*1.34,snow],[.52*r,r*1.173,snow],[1.314*r,.463*r,c],[1.819*r,.071*r,gold]]:
     [[-.163,r*1.323,c],[.19*r,r*1.133,c],[.215*r,r*1.214,ice],[.326*r,r*1.174,snow],[.491*r,r*.813,snow],[1.209*r,r*.398,c],[1.268*r,r*.531,ice],[1.362*r,r*.457,snow],[1.883*r,.013,gold]];
    lathe(0,eaves,0,profile,c,n);
    for(let j=0;j<n;j++){
      move(0,0,0,TAU*(j+.5)/n,()=>{
       bulb(0,eaves-.63-.368*r,.944*r,r*.284,.713*r,choose(cols));
       if(eaves>2.93&&j%2===0)bulb(0,eaves-1.002-1.236*r,.943*r,.347*r,.636*r,choose(cols));
       if(j<2||j>5)bulb(0,eaves-.327,r*1.14,.144,.144,0xffda82)
      })
    }
    if(alt>0){
     rod(0,h+.204,0,.042,.624,.042,gold,5);
     if(alt===2){
      star(0,h+.627,.097,.327,amber);
      light(0,h+.608,.128,amber,1.143,.184)
     }else flat([[.021,h+.086],[1.267*r,h+.389],[.014,h+.551]],.014,berry)
    }
   })
 }
 function bridge(x0,x1,y,z,n,style=0){
   const span=(x1-x0)/n,depth=1.277,w=span*.783,high=w*.435;
   const wall=style===1?0x6c3156:0x394775;
   for(let j=0;j<n;j++){
    const x=x0+span*(j+.5),y0=y-.645-high;
    move(x,y0,z,0,()=>{
     for(const s of [-1,1]){
      strip(1,10,(u,t)=>[w*(u-.5),t?high+.41:high*sin(PI*u)**.614,s*depth*.5,wall]);
      strip(1,10,(u,t)=>[w*(u-.5),high*sin(PI*u)**.614+t*.146,s*(depth*.5+.016),ice])
     }
     strip(1,10,(u,v)=>[w*(u-.5),high*sin(PI*u)**.614,(v-.5)*depth,ink]);
     box(-span*.5,0,0,span-w,2*(high+.47)+.031,depth,wall);
     box(-span*.5,-1.56,0,span-w,3.36,depth,wall);
     box(-span*.5,-.279,0,span-w+.238,.448,depth+.178,timber);
     box(-span*.5,-.281,0,span-w+.166,.151,depth+.262,stone)
    })
   }
   const width=x1-x0+.364;
   box(x1,y*.47,z,span-w,y+.471,depth,wall);
   box((x0+x1)*.5,y-.137,z,width,.428,depth+.183,ink);
   box((x0+x1)*.5,y+.067,z,width,.195,depth+.334,snow);
   for(let j=0;j<=n;j++){
    const x=x0+span*j;
    lamp(x,y+.794,z+.686);
    if(j<n){
     let last;
     for(let q=0;q<=8;q++){
      const a=q/8,point=[x+span*a,y-.765-.296*sin(PI*a),z+.794];
      if(last)bar(last,point,.031,timber);
      last=point;
      if(q%2)bulb(point[0],point[1]-.057,point[2]+.043,.128,.183,q===3&&!style?0xff6b78:amber)
     }
    }
   }
 }


 if(i===0){
   // Vadide köprü, ahşap kütüphane ve çamlar arasındaki bayrak kulesi.
   row([-27,-22,-17,-9,-3,4,13,18,26],-12,3.917);
   row([-21,-13,-6,2,9,16,23],-6.933,3.548);
   house(-1.194,-8.692,4.128,4.367,0,4.209,0x644674);
   spire(4.236,3.351,-8.816,1.328,9.385,0x8c4558,1);
   spire(-17.191,2.984,-8.641,1.053,6.223,0x325881,0);
   bridge(-15,-3,4.243,-2.122,3);
   house(-15.979,-2.826,3.017,4.769,0,1.676,0x683150);
   house(-2.142,-2.843,3.276,5.263,0,1.768,0x3d4572);
   forest([-27,-25,-23,-19,-16,-5,.51,6,8,11,13,18,20,24,27]);
   tree(2.929,-2.152,6.382,true);
   tree(17.273,-5.521,6.461,true);
 }else if(i===1){
   // Şekerci meydanı, kademeli çatılar ve dönen şeker çarkı.
   row([-26,-20,-15,-9,-4,2,8,13,18,23,27],-12,3.954,1);
   row([-24,-19,-13,-7,-1,6,11,19,24],-7.735,4.432);
   for(let j=-4;j<=4;j++)house(j*5.433+1.129,-2.975,3.485+rand(.173,.637),2.568+1.137*(j%2===0),j===3||j===-1?0:1);
   forest([-27,-17,-11,7,16,26]);
   spire(-11.878,3.479,-8.716,1.191,7.734,0xb5635d,2);
   spire(12.079,3.264,-8.515,1.043,6.557,0xa25c86,1);
   for(let j of [-1,1]){
    const x=j*7.431;
    bar([x,3.067,-5.203],[j*8.176,8.305,-5.561],.129,amber);
    move(j*8.175,8.288,-5.561,0,()=>lollipop(j>0?berry:juniper,1.172))
   }
   box(-1.317,5.019,-6.089,.512,8.881,.512,timber);
   pin('Naneli şeker',-1.317,9.112,-5.723,()=>lollipop(berry,2.101),(o,t)=>o.rotation.z=t*.208);
   light(-1.317,9.112,-5.299,amber,2.951,.098)
 }else if(i===2){
   // Rıhtımı aydınlatan fenerler, kırmızı bacalı vapur ve iskele.
   row([-27,-23,-19,-14,-8,.01,7,12,16,21,26],-12,3.724);
   row([-23,-16,12,18,24],-7.832,4.194,1);
   forest([-27,-21,-16,19,21,25]);
   spire(-17.192,2.082,-5.339,1.116,7.032,0x944b65,0);
   bridge(4.047,18.794,3.876,-2.467,4,1);
   for(const s of [-1,1]){
    const x=s>0?15.343:-12.106;
    move(x,0,-5.821,0,()=>{
     box(0,1.414,0,3.16,2.779,2.948,ink);
     for(let k=0;k<5;k++){
      const r=1.37-k*.096;
      lathe(0,2.684+k*1.229,0,[[0,r],[1.229,r-.096]],k%2?ivory:berry,10)
     }
     rod(0,8.812,0,1.42,.276,1.42,ink,10);
     lit(()=>rod(0,9.427,0,.867,1.035,.867,amber,9));
     solid('p',0,10.591,0,1.534,1.308,1.534,berry,10);
     rod(0,9.993,0,1.342,.151,1.342,snow,10);
     bar([0,10.982,0],[0,11.981,0],.077,gold);
     flat([[0,11.39],[1.419,11.72],[0,11.956]],0,berry);
     light(0,9.427,.969,amber,2.629,.348)
    })
   }
   // Işıltılı koy. Dış çizgide karla örtülü kayalar.
   strip(1,10,(u,t)=>[-15.613+21.622*u,.857-.057*t,-9.041*t,t?0x1e5377:0x479bb4]);
   for(let j=0;j<32;j++){
    const x=rand(-13.221,4.539),z=rand(-4.617,-.174);
    box(x,.888,z,rand(.218,1.714),.029,.068,snow)
   }
   for(let q=0;q<13;q++)egg(-15.27+q*1.809,.684,-.793,1.318,.321,.769,ice,7,3);
   strip(2,22,(s,t)=>[-16.069+s*23.968,-1.922+2.643*t,-.076,t===1?ice:t?stone:ink]);
   move(-3.354,-.384,-5.867,0,()=>{
    flat([[-6.287,2.957],[6.632,2.963],[5.167,1.171],[-4.838,1.027]],1.43,pine);
    box(0,2.821,0,12.213,.186,3,berry);
    box(0,3.401,0,10.423,1.165,2.787,ice);
    box(0,4.043,0,10.851,.174,2.914,pine);
    box(0,4.471,0,7.406,.817,2.136,snow);
    box(0,4.877,0,7.827,.19,2.334,berry);
    for(let j=-6;j<=6;j++){
     bulb(j*.786,3.44,1.411,.594,.519,amber);
     if(abs(j)<5)bulb(j*.769,4.481,1.081,.454,.427,ivory)
    }
    for(let s of [-1,1]){
      const x=s*1.587;
      rod(x,5.743,0,.591,1.79,.591,timber,7,.123);
      rod(x-.117,6.673,0,.659,.471,.659,ink,7,.123);
      rod(x-.132,6.312,0,.691,.121,.691,amber,7,.123);
      box(s*4.546,5.416,0,.113,4.521,.097,timber);
      let last;
      for(let j=0;j<=10;j++){
       const a=j/10,u=s*4.523*(1-a),v=7.476-.352*sin(PI*a*.591);
       if(last)bar(last,[u,v,.016],.039,ink);
       last=[u,v,.016];
       if(j&&j<10)bulb(u,v-.111,.081,.163,.212,j%2?amber:ivory)
      }
    }
   });
   pin('Baca',-1.811,6.833,-5.827,()=>{
     for(let j=0;j<5;j++)egg(-.944*j,.022+j*.532,0,.727+.144*j,.451+.094*j,.611,ice,7,4)
   },(o,t)=>{o.rotation.z=-.06+.076*sin(t*1.17);o.scale.y=1+.045*cos(t)})
 }else if(i===3){
   // Yükseltilmiş oyuncak tren hattı ve karlı kayın ağaçları.
   row([-26,-21,-16,-11,-5,1,6,12,17,23,27],-12.387,4.13);
   row([-22,-15,-7,2,11,17,22],-7.65,3.799,2);
   bridge(-18.372,18.372,4.491,-2.316,7);
   for(let s of [-1,1])move(s*20.292,0,-2.716,0,()=>{
    house(0,0,4.671,6.837,3,.482,s===1?juniper:timber)
   });
   forest([-27,-24,-17,-12,13,16,24,27]);
   spire(12.891,4.137,-8.753,1.244,8.018,0xa26359,1);
   spire(-24.683,3.118,-7.247,1.163,6.493,0x984963,2);
   pin('Oyuncak tren',0,4.787,-2.171,()=>{
    for(let j=0;j<4;j++){
     const x=(1.5-j)*2.114,col=[timber,berry,juniper,gold][j];
     box(x,.741,0,1.997,1.002,.778,col);
     box(x,1.248,0,2.129,.142,.933,snow);
     for(let s of [-1,1]){
      box(x+s*.452,.82,.411,.592,.506,.051,ivory);
      rod(x+s*.602,.206,.399,.269,.166,.269,ink,7,0,PI*.5);
      rod(x+s*.602,.206,.512,.109,.118,.109,amber,7,0,PI*.5)
     }
    }
    box(4.929,.57,0,1.691,.682,.771,timber);
    rod(5.146,1.066,0,.199,.461,.199,ink,6);
    rod(5.146,1.377,0,.326,.216,.326,ink,6);
    for(let n=0;n<5;n++)egg(5.169-n*.653,1.77+n*.219,0,.388+n*.072,.271+n*.032,.321,silver,6,3)
   },(o,t)=>{o.position.x=12.062*sin(.166*t);o.position.y=4.786+.031*cos(7.16*t)})
 }else{
   // Sarayın yıldızlı soğan kubbeleri.
   row([-27,-20,-11,-4,5,12,20,26],-12.39,3.475,2);
   row([-23,-14,-7,0,9,16,24],-7.486,4.157,1);
   house(0,-10.679,8.162,4.829,2,4.73,0x834672);
   for(let j of [-1,1]){
    spire(j*4.253,4.836,-8.118,1.516,7.442,0x7169a5,2);
    spire(j*10.527,2.726,-6.13,1.183,7.846,0x493864,1);
    spire(j*16.341,1.749,-4.726,1.283,6.41,0x66354e,0);
    house(7.103*j,-4.787,5.824,3.731,2,1.991,0x846795);
    for(let k=0;k<19;k++){
     const t=k/19,x=j*(3.746+t*12.543);
     bulb(x,8.837-2.724*sin(PI*t)-t*1.701,-3.016,.132,.204,k%3?amber:0xff7997)
    }
   }
   spire(0,4.928,-8.478,1.972,8.352,0x825896,2);
   box(0,4.129,-4.382,6.316,8.242,3.137,0x6a356d);
   lathe(0,8.157,-4.338,[[0,3.472,ink],[.329,3.498,gold],[.376,3.297,ice],[.548,3.271,snow],[1.518,.751,berry],[1.74,.135,gold]],snow,16);
   // Açık saray kemeri, altın gül penceresi ve ajurlu balkon.
   for(let j=0;j<3;j++){
    const r=1.519-.209*j;
    strip(1,16,(u,t)=>[r*(2*u-1),1.28+t*(2.259+r*pow(sin(PI*u),.616)),-2.792+j*.09,[gold,timber,ink][j]])
   }
   for(let j=0;j<5;j++)bulb((j-2)*.372,2.985,-2.516,.244,2.019,choose(cols));
   box(0,5.128,-2.663,5.217,.264,.442,gold);
   for(let j=0;j<16;j++){
    const x=(j-7.5)*.309;
    bar([x,5.142,-2.471],[x,5.579,-2.461],.073,gold)
   }
   box(0,5.607,-2.46,5.322,.111,.189,silver);
   rod(0,6.879,-2.719,1.198,.278,1.198,ink,18,0,PI/2);
   rod(0,6.879,-2.542,.976,.204,.976,gold,18,0,PI/2);
   lit(()=>rod(0,6.879,-2.459,.791,.221,.791,amber,18,0,PI/2));
   for(let j=0;j<5;j++)box(0,6.879,-2.348,.083,1.598,.037,timber,j*PI/5);
   for(let j of [-1,1]){
    bulb(j*1.823,6.867,-2.742,.416,1.227,amber);
    bulb(j*1.931,3.244,-2.763,.264,1.193,amber)
   }
   for(let j of [-1,1])spire(j*2.858,1.297,-2.97,.947,7.156,0x505287,2);
   star(0,6.907,-2.284,.402,ivory);light(0,6.891,-2.036,amber,1.795,.262);
   forest([-27,-25,-21,-17,-14,-8,8,13,19,22,26]);
   for(let j of [-1,1])tree(j*5.118,-2.361,5.264,true)
 }
 function lollipop(c,r){
  rod(0,0,0,r,.243,r,ivory,16,0,PI/2);
  for(let j=0;j<6;j++)strip(5,1,(s,t)=>{
   const a=(j+s*.562)*PI/3+t*1.034;
   return [sin(a)*r*t,cos(a)*r*t,.126,c]
  })
 }

}
})(window);

