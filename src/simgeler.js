/* Dönen meydan oyuncakları. Merkezde yer, +Z'de seyirci. */
(function(W){
'use strict';
const T=W.THREE,{sin,cos,PI,pow,max,min,abs,floor}=Math,TAU=2*PI;
const names=['Kar değirmeni','Kakao şenliği','Kutup feneri','Ahşap atlıkarınca','Kuklalı yeni yıl saati'];

const kis=x=>max(0,min(1,x)),kavis=x=>x*x*(3-2*x),gec=(a,b,x)=>kavis(kis((x-a)/(b-a)));
const yerler=[
 [0,4.634,2.375],[-.134,3.969,1.63],[-.182,4.129,.999],[0,3.656,2.76],[0,4.676,1.667]
];
W.NoelSimge=function(i=0){
 i=max(0,min(4,i|0));
 const {root,tick:update,dispose:birak}=W.NoelEv.simge(i,names[i],A=>simge(i,A));
 // Yakın geçişte yelkenler ve yıldız tepesinden pay bırak.
 if(i===0)root.scale.setScalar(.943);
 if(i===1)root.scale.setScalar(1.077);
 if(i===2)root.scale.setScalar(.932);
 if(i===3)root.scale.z=.749;
 const odak=new T.Object3D();odak.name='Dokunma merkezi';odak.position.set(...yerler[i]);root.add(odak);
 if(i===1)for(const ad of ['Sol pati','Sağ pati'])root.getObjectByName('Fındık Usta').add(root.getObjectByName(ad));
 if(i===4)for(const s of [-1,1])root.getObjectByName('Oyuncak nöbetçi '+s).add(root.getObjectByName('Selam '+s));
 const rays=i===2?beacon(root):null;
 const parilti=hareket(i,root);
 const q={tur:0,vurus:0,son:99,sevinc:0,ibre:0,dalga:0,pati:0};
 const eski={vurus:0,son:99};
 let once=0,bas=0,hedef=0,faz=0,yuk=0,kol=0,kuyruk=99;
 function tick(t,p={}){
  const gecen=max(0,t-once),dt=min(.082,gecen);once=t;
  let no=p.vurus||0,a=p.son??99;
  // Çıkışta odak sıfırlansa bile son vuruşu oyuncak kadrajdayken söndür.
  if(a>=2&&q.son<1.58&&gecen<.15&&(no&&no===q.vurus||abs(p.yol)<25)){
    a=q.son+gecen;no=q.vurus
  }
  const yeni=no!==q.vurus||a<q.son-.001;
  if(no===0&&a>=2&&abs(p.yol??99)>30){q.ibre=q.tur=bas=hedef=0}
  if(yeni&&a<1.54){
    // Hızlı ikinci dokunuşta eski salınımın fazını ve o anki
    // yükselmeyi koru. İlk yıldızlar küçük bir kuyrukla söner.
    kuyruk=q.son;eski.vurus=q.vurus;
    faz=q.son<1.58?q.dalga+dt-a:0;
    yuk=q.sevinc;kol=q.pati;
    bas=q.ibre;
    hedef=(floor(bas/TAU+.26)+1)*TAU
  }
  q.saat=p.saat;q.isik=p.isik;q.yol=p.yol;q.u=p.u;
  q.son=a;q.vurus=no;q.dalga=faz+a;
  q.sevinc=(yuk+(1-yuk)*gec(0,.127,a))*(1-gec(.69,1.523,a));
  q.pati=(kol+(1-kol)*gec(0,.163,a))*(1-gec(.46,1.201,a));
  q.neseli=max(p.neseli||0,q.sevinc);
  // Dönüş açılarını zamana ekle, hız kesildiğinde oyuncak geri sıçramasın.
  q.tur+=q.sevinc*dt;
  q.ibre=bas+(hedef-bas)*gec(.033,1.067,a);
  update(t,q);
  if(rays)rays(t,q);
  eski.son=kuyruk+a;
  parilti.tick(t,q,kuyruk<1.51&&a<.166?eski:null)
 }
 tick(0);
 return {root,tick,odak,dispose(){birak();parilti.dispose();if(rays)rays.dispose()}}
};

function simge(id,A){
 const {
  move,box,rod,egg,bar,flat,strip,solid,lathe,disk,star,outline,arch,polyLine,cap,ribbon,
  pane,light,warm,bulbsOn,cable,berry,mint,stripePole,wreath,bow,pin,peak,swags,lifering,
  lamp,roundWindow,goldBud,houseMark,hangingStar,rand,tint,mixColor,signPlate,lit,
  colors:{gold,brass,cream,timber,pine,fir,cherry,snow,ice,blueIce,bulbs}
 }=A;
 const red=0xc32942,deep=0x482237,ink=0x1c3148,turq=0x187671,honey=0xffcd6e,tan=0xcd7442,brick=0xa14336;
 function circle(n,fn,offset=0){
  for(let i=0;i<n;i++){
   const a=(offset+i)*TAU/n;
   move(0,0,0,a,()=>fn(i,a))
  }
 }
 function ring(y,r,t,c,n=24){rod(0,y,0,r,t,r,c,n)}
 function saucer(y,r0,r1,h,c,n=20){lathe(0,y,0,[[0,r0],[h,r1]],c,n)}
 function beads(y,r,count,per=1,glow=.52){
  for(let j=0;j<count;j++){
   const a=TAU*j/count;
   bulbsOn(r*sin(a),y,r*cos(a),.064,per===0?0xffdc84:bulbs[(j*per+id)%6],glow)
  }
 }
 function footing(x=0,z=0,w=5,d=3.58){
   egg(x,.057,z,w*.5,.244,d*.5,blueIce,16,5);egg(x,.129,z,w*.486,.231,d*.478,snow,16,5);
   for(let j=0;j<6;j++){
    const a=j*TAU/6;
    cap(x+w*.388*sin(a),.139,z+d*.406*cos(a),w*rand(.23,.31),.36,.851)
   }
 }
 function tinyBox(x,y,z,r,col,a){
  move(x,y,z,a,()=>{
   box(0,0,0,r,r*.89,r,col);box(0,r*.386,0,r*1.088,r*.151,r*1.093,tint(col,1.193));
   box(0,0,0,r*.191,r*.936,r*1.104,gold);box(0,r*.461,0,r*1.088,.044,r*.171,gold);
   bow(0,r*.546,0,r*.763)
  })
 }
 function cypress(x,z,h){
  rod(x,h*.236,z,.127,h*.427,.127,timber,6);
  for(let j=0;j<3;j++){
   const y=h*(.205+j*.218),w=h*(.273-j*.044);
   lathe(x,y,z,[[0,w,pine],[.12*h,w*.74,fir],[h*.345,.015,pine]],pine,8);
   lathe(x,y,z,[[.041*h,w*.945,blueIce],[.087*h,w*.938,ice],[.134*h,w*.782,snow],[h*.372,.014,snow]],snow,9)
  }
 }
 function littleFace(y,z,r,col=0xf9b677){
  egg(0,y,z,r,r*.969,r*.901,col,11,6);
  for(const s of [-1,1]){
   egg(s*r*.347,y+.078*r,z+.853*r,r*.107,r*.146,r*.086,deep,7,4);
   egg(s*r*.509,y-r*.181,z+.76*r,r*.143,r*.082,r*.043,0xfa6f56,6,3)
  }
  polyLine([[-.173*r,y-.144*r],[0,y-.227*r],[.173*r,y-.144*r]],z+r*.907,r*.051,deep,5)
 }

 if(id===0){
  footing(0,-.17,5.21,3.813);
  cypress(-2.222,-.274,2.961);cypress(2.167,-.412,2.223);
  move(0,.043,-.188,0,()=>{
   const n=12;
   // Tuğla kaideye oturan konik kütük gövde.
   lathe(0,0,0,[[0,1.621,deep],[.318,1.643,timber],[.364,1.743,brass],[.632,1.687,brick],[.79,1.59,timber],[.844,1.557,tan],[2.265,1.455,brick],[2.318,1.479,deep],[2.799,1.441,red],[3.019,1.411,cream],[4.411,1.162,0xffc983],[4.739,1.145,red]],cream,n);
   circle(n,(j,a)=>{
    bar([0,.514,1.64],[0,2.276,1.465],.143,timber);
    bar([0,2.614,1.493],[0,4.641,1.197],.121,brick);
    if(j%2===1){
     move(0,0,0,-PI/n,()=>{
      if(j>1)pane(0,.934,1.497,.697,1.093,1,true,7);
      pane(0,3.096,1.332,.482,.839,1,true,14)
     })
    }
    bar([0,1.751,1.411],[0,2.451,1.816],.091,timber);
    rod(0,2.691,1.783,.053,.653,.053,deep,5);
    let edgeX=1.796*sin(TAU/n),edgeZ=1.796*cos(TAU/n);
    for(const yy of [2.767,3.018])bar([0,yy,1.796],[edgeX,yy,edgeZ],.061,yy===3.018?gold:timber,6);
    bar([0,3.085,1.796],[edgeX,3.084,edgeZ],.088,snow,6);
    goldBud(0,3.113,1.796);
    cable([0,2.427,1.843],[edgeX,2.453,edgeZ],4,.109,.053,j)
   });
   ring(2.356,1.916,.141,deep,12);ring(2.429,1.944,.083,brass,12);ring(2.482,1.927,.069,cream,12);
   ring(4.498,1.314,.292,timber,12);ring(4.444,1.391,.085,gold,12);
   ring(4.661,1.576,.166,red,12);beads(4.582,1.583,25);
   lathe(0,4.627,0,[[0,1.583,deep],[.169,1.619,turq],[.791,1.113,pine],[1.186,.722,turq],[1.523,.411,pine],[1.957,0,deep]],pine,16);
   lathe(0,4.627,0,[[.216,1.62,blueIce],[.296,1.711,ice],[.361,1.643,snow],[.542,1.417,snow],[.613,1.404,blueIce],[1.064,1.003,ice],[1.214,.972,snow],[1.46,.571,snow],[1.963,.061,snow]],snow,19);
   goldBud(0,6.626,0,.189);
   rod(0,6.968,0,.044,.681,.044,brass,7);
   flat([[0,6.895],[1.122,7.122],[0,7.337]],.009,cherry);star(.324,7.123,.034,.121,gold,cream);
   move(0,.211,1.734,0,()=>{
    box(0,.768,-.136,1.042,1.414,.266,deep);
    const f=arch(.982,1.882,.471);
    flat(f,0,turq);outline(f,.007,.143,timber,0,.181);outline(f,.084,.063,cream,0,.067);
    for(let j=-2;j<=2;j++)box(j*.193,.67,.014,.016,1.293,.024,pine);
    disk(0,1.4,.081,.275,.07,timber);
    lit(()=>disk(0,1.4,.12,.206,.081,0xffdd72));
    for(let j=0;j<2;j++)box(0,1.4,.167,.402,.043,.033,deep,j*PI/2);
    goldBud(.281,.516,.047,.067);bow(0,1.073,.127,.566);
    cap(0,.06,.193,1.708,.189,.641);
    for(const j of [-1,1])lamp(.725*j,1.023,-.358)
   });
   disk(0,4.592,1.473,.144,1.505,brass,13);
   pin('Yıldızlı yelkenler',0,4.591,2.199,()=>{
    for(let j=0;j<4;j++)move(0,0,0,0,()=>{
      const a=j%2?0x049781:0xe31a43,b=j%2?0x0e4b4d:0x891e38;
      // Işık geçiren kumaş, çıta ve perçinler.
      box(0,1.471,0,.149,2.88,.141,timber);
      box(0,1.622,.078,.057,2.567,.041,gold);
      flat([[-.413,.776],[.239,.776],[.482,2.899],[-.728,2.899]],.047,cream);
      flat([[-.434,.776],[-.162,.785],[-.324,2.893],[-.758,2.893]],.058,a);
      flat([[.119,.776],[.267,.776],[.489,2.898],[.204,2.898]],.057,a);
      bar([-.418,.764,.076],[-.743,2.914,.076],.076,b);
      bar([.243,.769,.076],[.466,2.916,.076],.07,b);
      for(let m=0;m<6;m++){
       const y=.746+m*.426,w=.733+m*.107,x=-.077-m*.012;
       box(x,y,.087,w,.054,.067,brass);
       goldBud(x-w*.474,y,.117,.048);
       goldBud(x+w*.474,y,.117,.048)
      }
      star(-.454,2.213,.103,.142,honey,cream);
      star(-.497,2.659,.103,.173,honey,cream);
      box(-.146,2.919,.035,1.269,.084,.217,timber)
    },j*PI*.5);
    disk(0,0,.104,.434,.212,deep,22);disk(0,0,.227,.378,.124,gold,22);
    disk(0,0,.288,.308,.098,red,22);star(0,0,.365,.269,honey,cream)
   },(o,t,p,j,lit,u)=>{o.rotation.z=-.552-.537*t-.918*u-3.951*(p.tur||0)})
  });
  for(let i of [-1,1]){
   tinyBox(i*1.799,.517,.827,.596,i>0?red:turq,.391*i);
   tinyBox(i*2.302,.416,.923,.451,i>0?turq:red,-.285*i)
  }
 }

 if(id===1){
   footing(0,0,6.129,3.418);
   const tea=0x009678;
   // Ahşap tezgâh ve arkada ışıklı şekerleme rafları.
   box(0,.669,0,4.742,1.124,1.947,deep);
   box(0,.827,-.091,4.851,.922,2.228,tea);
   box(0,.347,.023,4.973,.165,2.261,brass);
   box(0,1.304,.096,5.212,.217,2.606,timber);
   box(0,1.436,.076,5.27,.094,2.639,honey);
   cap(-1.454,1.429,1.343,2.016,.125,.305);
   cap(1.599,1.392,1.348,1.68,.122,.303);
   for(let i=-4;i<=4;i++){
    const x=i*.501;
    box(x,.834,1.061,.474,.702,.063,i%2?tea:tint(tea,.84));
    if(i%2)star(x,.777,1.115,.149,cream,gold)
   }
   box(0,2.404,-1.089,4.758,2.475,.16,deep);
   for(const sign of [-1,1]){
    pane(sign*1.379,1.783,-1.012,1.47,1.256,1,true,sign<0?3:12);
    box(sign*2.262,2.617,-1.064,.201,2.302,.242,timber);
    stripePole(sign*2.268,1.438,.815,.119,2.121,red,sign>0?1:2);
    for(let j=0;j<2;j++){
     box(sign*1.499,1.804+.631*j,-.722,1.327,.101,.457,brass);
     for(let m=0;m<3;m++){
      const x=sign*(1.121+m*.387),y=1.858+.631*j;
      rod(x,y+.162,-.709,.132,.325,.127,m===j?cherry:m%2?tea:tan,8);
      rod(x,y+.348,-.709,.151,.073,.149,gold,8);
      box(x,y+.155,-.582,.162,.109,.026,cream)
     }
    }
   }
   box(0,3.439,0,5.169,.224,2.359,deep);
   lit(()=>box(0,3.307,-.003,4.361,.062,.981,0xffe9a4));
   // Kavisli çadır gölgeliği ve sarkan ampuller.
   const n=13,w=5.936;
   for(let i=0;i<n;i++){
    const col=i%2?cream:red,xx=w*(i/n-.5),width=w/n;
    for(const s of [-1,1]){
     strip(6,1,(u,v)=>[xx+width*u,4.232-.901*v+.107*sin(v*PI),s*1.695*v,col],s<0);
     strip(2,6,(u,t)=>[xx+width*u,3.34-t*(.214+.133*sin(u*PI)),s*1.696,col],s>0)
    }
    bulbsOn(xx+width*.5,3.151,1.766,.058,i%2?0xffd45e:0xffefc7,.519)
   }
   for(let s of [-1,1]){
    move(s*w*.497,0,0,s*PI/2,()=>{
     strip(1,12,(u,v)=>[(2*u-1)*1.694,3.33+v*(.897*(1-abs(u*2-1))+.106*sin(PI*abs(u*2-1))),0,timber]);
     mint(0,3.659,.075,.255,s<0?red:pine)
    });
    hangingStar(s*2.564,3.19,1.688,.193,.448)
   }
   cable([-2.273,3.32,.914],[0,3.25,1.391],10,.243,.063,3);
   cable([0,3.25,1.391],[2.273,3.32,.914],10,.243,.063);
   for(let i=-4;i<=4;i++)cap(i*.642,4.241,0,.894,.296,.547);
   // Kakao kupası ve tüten çikolata.
   move(-.132,4.229,-.026,0,()=>{
    lathe(0,0,0,[[0,.41,deep],[.108,.546,red],[.337,.834,red],[.783,.941,red],[1.183,.943,red],[1.22,.993,cream],[1.332,.995,cream]],red,20);
    ring(1.318,.927,.051,0x51252f,24);
    strip(8,16,(s,t)=>{
     const a=(s-.5)*PI*1.217,r=.417+.094*cos(TAU*t);
     return [.875+r*cos(a),.706+r*sin(a),.094*sin(TAU*t),red]
    });
    star(0,.811,.97,.367,honey,cream);
    for(let i=0;i<6;i++)egg(.64*cos(i*PI/3),1.333,.64*sin(i*PI/3),.163,.157,.158,snow,7,4);
    for(let i of [-1,1]){
      bar([i*1.257,-.202,.161],[i*1.971,.617,.127],.089,cream,8);
      mint(i*1.843,.523,.127,.381,i<0?0x21ad8d:red)
    }
   });
   pin('Buhar',-.133,5.625,0,()=>{
    for(let j=-1;j<2;j++){
     const path=Array.from({length:8},(_,k)=>[j*.331+.062*sin(k*1.11),.087*k*(1-.23*abs(j))]);
     polyLine(path,0,.069,tint(0xffe3a6,1.215),6)
    }
   },(o,t,p,j)=>{o.scale.y=1+.112*sin(4*t)+j*.326;o.rotation.z=.129*sin(2.43*t)});
   // Fındık Usta. Eldivenli patiler gövdeye değil iki ayrı omuza bağlı.
   const cinnamon=0xd07732,muzzle=0xffd599;
   pin('Fındık Usta',0,1.441,.848,()=>{
    egg(0,.178,0,.41,.427,.297,cinnamon,12,6);
    egg(0,.113,.102,.352,.318,.239,tea,12,5);
    egg(0,.697,.044,.534,.469,.403,cinnamon,15,8);
    for(const s of [-1,1]){
      egg(s*.407,.976,.038,.183,.189,.097,cinnamon,11,5);
      egg(s*.409,.973,.111,.123,.114,.063,0xf6a26b,9,4);
      egg(s*.192,.733,.408,.067,.085,.048,0x2e1820,8,5);
      egg(s*.192+.014,.748,.454,.022,.023,.012,0xfff6df,6,3);
      egg(s*.29,.613,.365,.077,.046,.026,0xf06946,8,4)
    }
    egg(0,.587,.427,.201,.156,.09,muzzle,11,6);
    egg(0,.641,.508,.081,.056,.04,deep,9,4);
    polyLine([[-.074,.563],[0,.519],[.079,.563]],.518,.022,deep,6);
    bow(0,.315,.339,.573);
    for(const s of [-1,1])egg(s*.106,.109,.332,.033,.036,.023,honey,6,3);
    move(-.073,1.034,.045,.049,()=>{
      rod(0,.069,0,.292,.196,.237,cream,12);
      rod(0,.012,0,.311,.059,.248,red,12);
      egg(0,.24,0,.207,.168,.224,snow,9,5);
      for(const s of [-1,1])egg(s*.201,.171,0,.175,.146,.191,cream,9,5)
    },.112);
   },(o,t,p,j)=>{
     const h=p.sevinc||0,a=p.dalga??99;
     o.rotation.z=.075*sin(1.967*t)+h*.126*sin(10.131*a);
     o.position.y=1.436+.054*abs(sin(2.86*t))+h*.096*(.76+.24*sin(19*a));
     o.position.z=.857+.264*h*(.652+.348*sin(a*3.41));
     o.rotation.y=-.046+.102*sin(2.062*t+1.817*h);
     o.scale.x=1.08+.058*h;
     o.scale.y=1+.066*h*sin(17.36*a-.571)
   });
   for(const s of [-1,1])pin(s<0?'Sol pati':'Sağ pati',s*.291,.282,.092,()=>{
      bar([0,0,0],[.307*s,.024,0],.181,cinnamon,9);
      egg(.294*s,.031,.009,.089,.147,.131,cream,8,5);
      egg(.454*s,.036,.024,.166,.177,.132,red,10,5);
      egg(.415*s,.124,.063,.072,.123,.082,red,7,4,-.482*s);
      star(.46*s,.034,.161,.081,cream,honey)
   },(o,t,p)=>{
      const a=p.dalga??99;
      const atis=p.pati||0;
      o.rotation.z=s*(.066+.167*sin(t*3.334+s)+atis*(.814+.282*sin(12.92*a+s)));
   });
   for(let sign of [-1,1]){
    const x=sign*1.447;
    box(x,1.511,.679,1.126,.081,.578,brass);
    for(let j=0;j<3;j++){
      const u=x+(j-1)*.333;
      disk(u,1.688,.823,.146,.136,j===1?tan:0xc36730,10);
      for(let q=0;q<3;q++)disk(u+.077*sin(q*TAU/3),1.687+.07*cos(q*TAU/3),.897,.026,.023,j===1?deep:cream,6)
    }
    tinyBox(sign*2.618,.312,.588,.677,sign>0?red:tea,.227*sign)
   }
   signPlate(0,.802,1.131,1.727,.717,red);
   mint(0,.797,1.32,.264,tea);
   for(const s of [-1,1])star(.477*s,.796,1.316,.13,gold,cream)
 }

 if(id===2){
   footing(0,0,6.241,3.822);
   // Donmuş limandaki küçük fener istasyonu.
   move(-.745,0,-.376,0,()=>{
    lathe(0,0,0,[[.116,1.556,ink],[.388,1.502,ink],[.421,1.431,brass],[.552,1.372,brass],[.643,1.435,ink],[.762,1.413,ink]],ink,18);
    ring(.842,1.393,.157,gold,18);
    for(let j=0;j<6;j++){
      const c=j%2?cream:0xd72337,r=1.326-j*.099;
      saucer(.883+.637*j,r,r-.099,.637,c,22)
    }
    for(let j=0;j<3;j++){
     const y=1.202+j*1.274,a=j===0?-.089:j===1?-.513:.007;
     const r=1.324-j*.198;
     for(const s of [0,1,-1])move(0,y,0,a+s*1.45,()=>{
      disk(0,0,r-.031,.303,.163,ink,16);disk(0,0,r+.066,.244,.086,gold,16);
      lit(()=>disk(0,0,r+.106,.197,.08,0xffe393,16));
      light(0,0,r+.064,0xffb350,.673);
      for(let q=0;q<2;q++)box(0,0,r+.154,.053,.416,.064,ink,PI*q/2)
     })
    }
    lathe(0,4.671,0,[[0,.76,deep],[.189,1.125,ink],[.263,1.324,timber],[.383,1.398,ink]],ink,16);
    ring(5.065,1.395,.111,gold);ring(5.142,1.367,.093,snow);
    circle(16,()=>{
      rod(0,5.388,1.299,.024,.521,.024,ink,6);
      const a=TAU/16;
      bar([0,5.653,1.298],[1.298*sin(a),5.653,1.298*cos(a)],.04,ink,7);
      bar([0,5.633,1.298],[1.298*sin(a),5.633,1.298*cos(a)],.03,gold,5)
    });
    circle(10,()=>{
      bar([0,4.308,.736],[0,4.978,1.273],.089,ink);
      box(0,5.806,.806,.078,1.353,.087,ink)
    });
    ring(5.367,.829,.377,red,12);
    lit(()=>{
      ring(5.928,.784,.854,0xffeb8c,14);
      ring(5.891,.796,.362,0xfffcea,14)
    });
    ring(5.529,.936,.094,brass);ring(6.284,.921,.102,gold);
    beads(4.997,1.419,24);
    ring(6.394,1.123,.153,ink,16);
    lathe(0,6.467,0,[[0,1.238,red],[.247,1.013,red],[.573,.709,red],[.813,.212,red]],red,20);
    lathe(0,6.467,0,[[.346,.999,ice],[.432,1.012,snow],[.611,.737,snow],[.813,.431,snow],[.877,.038,snow]],snow,19);
    rod(0,7.524,0,.042,.537,.042,brass,6);
    goldBud(0,7.335,0,.138);
    star(0,7.773,.057,.294,gold,cream);
    light(0,7.775,.063,0xffda78,.734,.43);
    for(let j of [-1,1])light(j*.616,5.931,.736,0xffb957,2.376,.667);
    light(0,5.941,.889,0xffe7a1,1.616,.625)
   });
   for(let i=0;i<6;i++){
    const x=-2.849+.239*i;
    solid('o',x,rand(.28,.516),.482,rand(.318,.562),rand(.391,.833),.561,i%2?snow:blueIce,8,4,rand(-.21,.38))
   }
   // Oymalı kırmızı teknenin parmaklıkları, yelken ve can simidi.
   move(1.489,0,.409,-.137,()=>{
     for(let j=0;j<2;j++)egg(0,.291+j*.083,0,1.766-j*.21,.128,.891-j*.114,j?0x61bddd:ice,13,4);
     const dalga=(t,a,h,j)=>.421+.043*sin(t*1.68)+.063*j+h*(.226+.208*sin(7.801*a));
     const yalpa=(t,a,h,j)=>.055*sin(t*1.676)+.088*j*sin(t*8)+.196*h*sin(7.801*a+.667);
     // Teknenin omurgasını taşıyan köpük, bordayla aynı fazda yükselsin.
     pin('Beyaz köpüklü dalga',0,.26,0,()=>{
       egg(0,.312,0,1.325,.413,.652,0x2099ca,14,5);
       egg(.029,.466,0,1.238,.312,.561,0x56daea,13,4);
       for(let q=0;q<11;q++){
         const f=q*TAU/11,r=.144+.046*sin(3*f);
         egg(1.079*sin(f),.598+.021*cos(5*f),.44*cos(f),r*1.409,.107,r,0xe2fbff,7,3)
       }
     },(o,t,p,j)=>{
       const a=p.dalga??99,h=p.sevinc||0;
       o.scale.y=(dalga(t,a,h,j)-.26+.115)/.687;
       o.rotation.y=-.137;
       o.rotation.z=.627*yalpa(t,a,h,j)
     });
     pin('Yelkenli',0,.421,0,()=>{
      const profiles=[[.029,.74,.301,deep],[.207,.896,.402,red],[.571,1.037,.479,red],[.642,1.061,.509,cream],[.748,1.099,.534,ink]];
      const path=(s,t,i,j)=>{
       const [y,w,d,c]=profiles[j],f=s*TAU;
       return [w*sin(f)*1.333,y+.137*sin(f)**4,d*cos(f),c]
      };
      strip(4,20,path);
      egg(0,.761,0,1.437,.097,.526,ink,18,4);
      for(let q=0;q<3;q++){
       disk(-.879+q*.678,.489,.429,.108,.089,gold,11);
       disk(-.879+q*.678,.489,.477,.067,.025,ink,11)
      }
      box(-.139,1.976,0,.087,2.711,.087,timber);
      flat([[-.139,3.31],[.617,3.188],[-.139,3.06]],.03,cherry);
      strip(6,6,(s,t)=>[.037+s*(1-t)*1.253,1.279+1.716*t,.073+.209*sin(s*PI)*(1-t),cream]);
      strip(6,6,(s,t)=>[-.216-s*(1-t)*.863,1.218+1.641*t,.076+.127*sin(s*PI)*(1-t),0x16ada1],true);
      star(.401,1.787,.239,.213,red,cherry);
      bar([-.175,2.906,0],[1.23,.821,0],.021,brass,5);
      bar([-.141,2.917,0],[-1.12,.812,0],.021,brass,5);
      lifering(.918,.671,.461,.251);
      cap(-.608,.884,.221,.816,.132,.491);
      tinyBox(-.333,.941,.139,.309,cherry,0)
     },(o,t,p,j)=>{
      const a=p.dalga??99,h=p.sevinc||0;
      o.position.y=dalga(t,a,h,j);o.rotation.y=-.137;
      o.rotation.z=yalpa(t,a,h,j);
      o.rotation.x=.074*sin(1.091*t)
     })
   })
 }

 if(id===3){
   const rose=0xcc1752,velvet=0x0b416a;
   footing(0,0,5.981,5.086);
   // Kırmızı merdivenli döner tabla.
   ring(.269,2.641,.328,ink,32);
   ring(.377,2.754,.151,brass,32);
   ring(.516,2.653,.196,rose,32);
   ring(.657,2.741,.107,gold,32);
   ring(.724,2.569,.086,0xcb6547,32);
   beads(.511,2.694,33,0,.322);
   for(let j=0;j<2;j++){
    box(0,.212+j*.201,2.682-.29*j,1.794-j*.236,.228,.538,red);
    box(0,.314+j*.201,2.76-.29*j,1.782-j*.236,.067,.553,gold)
   }
   ring(2.19,.631,2.873,velvet,12);
   for(let j=0;j<5;j++)ring(.949+j*.627,[.874,.697,.673,.697,.878][j],.133,j%2?brass:gold,12);
   circle(8,(j)=>{
     lit(()=>box(0,2.183,.619,.221,1.899,.052,j%2?0xffe897:0xf5ad54));
     box(0,2.251,.692,.031,2.34,.04,brass);
     disk(0,2.279,.714,.201,.06,rose,10);
     star(0,2.279,.769,.146,honey,cream);
   });
   // Tavanın altında yanan fenerler ve karla çevrili nakışlı saçak.
   ring(3.711,2.532,.175,deep,24);
   ring(3.592,2.399,.081,brass,24);
   lit(()=>ring(3.613,2.485,.06,0xffdd76,24));
   ring(3.811,2.857,.183,velvet,24);
   ring(4.079,2.782,.371,rose,24);
   ring(4.336,2.829,.135,brass,24);
   ring(4.447,2.903,.141,gold,24);
   beads(3.695,2.681,36,0,.522);
   circle(12,(j)=>{
    const c=j%2?velvet:rose;
    const r=2.799;
    egg(0,4.086,r,.593,.319,.141,gold,10,4);
    egg(0,4.089,r+.064,.501,.242,.117,c,10,4);
    star(0,4.076,r+.187,.207,cream,gold);
    for(let s of [-1,1])goldBud(s*.301,4.096,r+.176,.056);
    egg(0,4.519,2.649,.781,.152,.401,snow,10,4)
   });
   for(let j=0;j<16;j++)strip(6,5,(s,t)=>{
    const a=TAU*(s+j)/16,r=.166+2.584*pow(t,.855);
    const y=6.243-1.738*(t+.139*sin(t*PI));
    return [sin(a)*r,y+.096*sin(s*PI)*t,cos(a)*r,j%2?cream:rose]
   });
   lathe(0,5.341,0,[[0,.986,blueIce],[.104,.998,ice],[.328,.754,snow],[.829,.311,snow],[.963,.036,snow]],snow,18);
   for(let j=0;j<6;j++){
    const a=TAU*j/6;
    const x=1.118*sin(a),z=1.118*cos(a);
    egg(x,5.208,z,.223,.223,.251,snow,7,4)
   }
   goldBud(0,6.268,0,.19);
   rod(0,6.64,0,.052,.697,.052,brass,7);
   star(0,6.923,.063,.486,cream,gold);
   star(0,6.916,.212,.26,0xffdf75);
   light(0,6.906,.26,0xffd660,1.031,.532);
   function wheel(t,u,p){return .448*t+.167+.667*u+2.479*(p.tur||0)}
   pin('Dönen direkler',0,0,0,()=>{
    circle(4,()=>{
      rod(0,2.163,1.826,.05,2.938,.05,brass,8);
      for(let y of [.857,3.414]){
       goldBud(0,y,1.824,.11);
       rod(0,y,1.824,.11,.082,.11,gold,8)
      }
    });
   },(o,t,p,j,l,u)=>o.rotation.y=wheel(t,u,p));
   for(let n=0;n<4;n++)pin('Tahta at '+(n+1),0,2.021,0,()=>{
     const j=n%2,m=floor(n*.5);
     const pony=[0xfff0d4,0xe09051,0xffdaa7,0xfff0d4][j+m*2],hair=j?0x72312a:0x873447;
     const blanket=[0x03866b,0xd21143,0x0064bf,0x971457][j+m*2];
     // Kavisli göğüs, kalkık ön bacak ve ahşap nallar.
     egg(-.037,-.169,0,.699,.335,.297,pony,11,6);
     egg(.383,.132,0,.235,.546,.222,pony,9,5,-.418);
     egg(.694,.506,0,.313,.227,.209,pony,10,6,-.181);
     egg(.926,.373,0,.171,.159,.17,mixColor(pony,0xef9661,.352),8,4,-.27);
     for(const s of [-1,1]){
      egg(.593,.718,s*.103,.064,.156,.069,pony,7,4,.083*s);
      egg(.712,.537,.193*s,.058,.066,.037,0x311621,7,4);
      egg(.728,.553,.222*s,.019,.019,.013,cream,5,3);
      egg(.594,.747,s*.144,.039,.079,.031,0xf08079,6,3,.083*s);
      egg(.62,.411,.207*s,.049,.037,.019,0xf47868,6,3);
      egg(1.017,.399,.113*s,.029,.023,.021,deep,6,3);
      bar([.841,.678,.142*s],[.924,.212,.132*s],.048,red);
      bar([.914,.363,.207*s],[.368,.004,.286*s],.027,brass,5);
      goldBud(.884,.35,.175*s,.041);
      // Diz ve bilek açısı her bacakta ayrı.
      for(let f of [-1,1]){
        const toe=f>0,far=s<0;
        const a=[f*.399-.028,-.257,s*.161],b=toe?[far?.601:.699,far?-.561:-.257,s*.167]:[far?-.574:-.797,far?-.589:-.395,s*.163];
        const c=toe?[far?.822:.627,far?-.724:-.532,s*.181]:[far?-.504:-.878,far?-.817:-.646,s*.181];
        bar(a,b,.179,pony,7);bar(b,c,.123,pony,7);
        egg(...b,.094,.096,.083,pony,6,3);
        egg(c[0]+f*.029,c[1]-.047,c[2],.109,.084,.096,hair,6,4,.186*f)
      }
      egg(-.059,-.207,.233*s,.349,.246,.069,gold,8,4);
      egg(-.059,-.202,.255*s,.317,.201,.062,blanket,8,4);
      star(-.046,-.216,.321*s,.135,cream,honey)
     }
     egg(-.064,.018,0,.382,.161,.342,blanket,9,4);
     egg(-.046,.145,0,.284,.079,.283,deep,9,4);
     for(let i=0;i<5;i++){
       egg(.459-.09*i,.596-.122*i,0,.139,.176,.223,hair,7,4,-.507);
       egg(-.591-.094*i,-.073-.094*sin(i*1.211),.01,.182,.095+.033*(i%2),.123,hair,6,4,.224)
     }
     bow(-.674,-.079,.119,.249)
   },(o,t,p,joy,l,u)=>{
     const a=wheel(t,u,p)+n*PI/2;
     const f=1.967*t+n*PI+1.274*u+4.619*(p.tur||0),h=p.sevinc||0;
     o.position.set(1.826*sin(a),2.037+(.178+.069*joy+.036*h)*sin(f),1.826*cos(a));
     o.rotation.set(0,a,.037*sin(f+.819)+.17*h*(.5+.5*sin(f+.743)),'YXZ')
   });
   // Uçlarından ince iplerle basamaklara tutturulan balonlar.
   for(let i of [-1,1]){
    const base=[i*2.451,.506,.531];
    pin(i<0?'Sol balonlar':'Sağ balonlar',...base,()=>move(-base[0],-base[1],-base[2],0,()=>{
    for(let j=0;j<3;j++){
     const x=i*(2.799+.239*sin(j*2.59)),y=2.113+.353*j,z=.731-.157*j,col=[red,turq,gold][i<0?j:2-j];
     bar(base,[x,y-.198,z],.019,cream,4);
     egg(x,y,z,.256,.318,.243,col,10,5,.109*i);
     egg(x-.084,y+.121,z+.202,.031,.066,.019,snow,6,3,-.331);
     solid('p',x,y-.296,z,.048,.073,.053,col,6);
    }
    }),(o,t,p)=>{
      const h=p.sevinc||0,a=p.dalga??99;
      o.rotation.z=i*(.031*sin(2.591*t+i)-h*(.192+.237*sin(7.044*a)));
      o.rotation.x=.058*sin(2.219*t)+.057*h*cos(6.238*a)
    });
    bow(...base,.581)
   }
 }

 if(id===4){
   const sky=0x162946,cranberry=0xb0183d;
   footing(0,0,6.419,3.889);
   // Yaldızlı tiyatro kaidesi ve kadife sahne.
   box(0,.383,0,5.971,.642,2.978,deep);
   box(0,.298,.069,6.048,.085,2.988,brass);
   for(const s of [-1,1])cap(s*2.411,.194,1.477,1.23,.252,.594);
   box(0,.569,0,6.023,.171,3.047,brass);
   box(0,.682,0,5.953,.073,3.028,gold);
   box(0,.794,0,5.651,.215,2.893,sky);
   box(0,.939,0,5.794,.081,3.095,gold);
   box(0,1.956,-.284,3.128,2.487,1.932,cranberry);
   box(0,1.968,.684,2.682,2.301,.119,sky);
   for(let j=-3;j<=3;j++)star(j*.318,j%2?2.441:2.287,.766,.082,0xffdb6e);
   lit(()=>box(0,2.613,.785,2.131,.126,.133,0xffe786));
   light(0,2.537,.975,0xffab4f,1.802,.379);
   for(const s of [-1,1]){
    for(let j=0;j<3;j++){
     egg(s*(1.334-.118*j),1.837,.917,.197,.984,.214,j%2?red:cranberry,8,5,-s*.033);
     egg(s*(.813-.236*j),2.663,.939,.537,.236,.293,j%2?cranberry:red,9,4,s*.171)
    }
    rod(1.342*s,1.907,1.256,.142,2.038,.141,timber,10);
    for(let y of [1.066,1.161,2.561,2.661])rod(1.342*s,y,1.256,.179,.093,.178,gold,11);
    bar([s*1.159,1.762,1.162],[s*1.374,1.868,1.02],.076,gold,8);
    const post=s*2.798;
    stripePole(post,.739,.354,.113,2.823,cranberry);
    goldBud(post,3.498,.353,.184);
    cap(post,3.563,.365,.533,.189,.488);
    const arc=Array.from({length:9},(_,j)=>[s*(1.273+j*.192),3.069+.346*sin(j*PI/8)]);
    polyLine(arc,.389,.134,timber,7);
    polyLine(arc,.465,.065,gold,7);
    for(let j=1;j<=7;j+=2)bulbsOn(arc[j][0],arc[j][1],.578,.049,0xffd75f);
    rod(s*2.01,3.114,.367,.067,.611,.067,brass);
    light(s*.599,1.928,1.046,0xffa33d,1.997,.254);
    bow(s*2.011,2.861,.614,.71);
    const x=2.082*s;
    box(x,1.026,.047,1.014,.289,1.453,timber);
    cap(x,1.192,.284,1.139,.258,1.464);
    tinyBox(x,.993,.997,.683,s<0?turq:cherry,s*.136);
    tinyBox(x+s*.534,1.213,.764,.388,s<0?cherry:turq,.242*s);
    pin('Sallanan çan',x,2.872,.382,()=>{
      lathe(0,0,0,[[-.813,.492,brass],[-.71,.441,honey],[-.577,.318,brass],[-.271,.275,gold],[-.196,.213,0xffd983],[-.142,.012,brass]],gold,13);
      rod(0,-.127,0,.047,.214,.041,brass,7);
      ring(-.816,.491,.109,gold,16);goldBud(0,-.932,0,.152)
    },(o,t,p,j)=>o.rotation.z=s*(.161+.088*j)*sin(3.101*t)+s*.537*(p.sevinc||0)*sin(10.44*(p.dalga??99)));
   }
   for(let i=0;i<19;i++){
    const x=(i-9)*.296;bulbsOn(x,.792,1.491,.064,i%3?0xffdf7f:0xff6866,.478)
   }
   // Tahta kuklalar yayların üzerinde selam verir.
   for(let s of [-1,1]){
    const coat=s===1?0x06a18f:cherry;
    pin('Oyuncak nöbetçi '+s,s*.506,.965,1.264,()=>{
      for(let i of [-1,1]){
       egg(i*.126,.117,.029,.13,.095,.148,deep);
       box(i*.123,.269,0,.157,.278,.231,cream);
       box(i*.123,.213,0,.173,.178,.237,ink)
      }
      lathe(0,0,0,[[.382,.303,brass],[.434,.302,coat],[.796,.232,coat],[.837,.171,gold]],coat,11);
      ring(.469,.295,.067,deep,11);
      for(let j=0;j<3;j++)goldBud(0,.549+j*.099,.269,.043);
      for(const z of [-1,1])bar([.211*z,.809,.141],[.093*z,.721,.24],.051,cream,5);
      for(let i of [-1,1]){
        if(i===s)continue;
        const a=[i*.224,.752,0],b=[i*.431,.536,0];
        bar(a,b,.133,coat,7);
        egg(...a,.094,.086,.103,gold,7,4);
        egg(...b,.107,.106,.112,cream,7,4)
      }
      littleFace(1.031,.043,.277,0xffc388);
      ring(1.266,.267,.244,sky,10);ring(1.177,.293,.076,brass,12);
      ring(1.39,.297,.088,coat,11);
      star(0,1.288,.281,.12,cream,gold);
      goldBud(0,1.478,0,.091)
    },(o,t,p,j)=>{
      const a=3.101*t+s*PI/2;
      const h=p.sevinc||0,r=a+(p.tur||0)*5.102;
      o.position.y=.983+(.076+.064*j+.055*h)*max(0,sin(r));
      o.rotation.z=.104*s*cos(r)+h*.144*s*sin(r+.413);
      o.rotation.x=.262*h*(.5+.5*sin(r));o.rotation.y=-s*.106+.173*sin(r)+.273*h*sin(r+.5)
    });
    pin('Selam '+s,s*.227,.761,0,()=>{
      bar([0,0,0],[s*.198,.153,.061],.142,coat,7);
      bar([s*.198,.153,.061],[s*.156,.327,.134],.123,coat,7);
      egg(0,0,0,.102,.093,.106,gold,8,4);
      egg(s*.196,.149,.062,.072,.073,.071,coat,7,4);
      egg(s*.157,.277,.113,.087,.073,.087,gold,7,4);
      egg(s*.145,.378,.166,.101,.116,.111,cream,8,4)
    },(o,t,p)=>{
      const h=p.sevinc||0;
      o.rotation.z=s*(-.923+.159*sin(t*2.722+s)+h*(1.272+.184*sin((p.dalga??0)*9.546)));
      o.rotation.x=h*.211
    })
   }
   box(0,2.934,.162,3.657,.321,2.917,brass);
   box(0,2.988,.188,3.898,.198,3.132,deep);
   cap(0,3.064,1.622,3.903,.192,.34);
   for(let j=-2;j<=2;j++)star(j*.578,2.961,1.764,.092,cream,gold);
   // Yuvarlak kadran kubbenin içinde. Yelkovan oyun ilerledikçe tam gece yarısına gelir.
   const y=4.676;
   disk(0,y,-.181,1.797,2.172,sky,44);
   for(let j=0;j<16;j++){
    const a=j*PI/8;
    bar([1.767*cos(a),y+1.767*sin(a),-.087],[1.928*cos(a),y+1.928*sin(a),-.089],.152,brass);
    goldBud(1.942*cos(a),y+1.942*sin(a),-.088,.083)
   }
   disk(0,y,.784,1.751,.424,brass,36);
   disk(0,y,.969,1.672,.194,cranberry,42);
   disk(0,y,1.064,1.404,.183,gold,44);
   disk(0,y,1.146,1.323,.124,ink,44);
   lit(()=>disk(0,y,1.208,1.191,.083,0xffebb3,44));
   for(let i=0;i<24;i++){
    const a=i*PI/12,x=sin(a),z=cos(a);
    if(i%2===0){
     box(x*1.038,y+z*1.038,1.277,.093,.262,.063,ink,-a);
     bulbsOn(x*1.534,y+z*1.534,1.122,.069,0xffdb73);
    }else{
     goldBud(1.078*x,y+1.078*z,1.251,.048);
     goldBud(1.533*x,y+1.533*z,1.098,.049)
    }
   }
   for(let j=0;j<2;j++)pin(j?'Yelkovan':'Akrep',0,y,1.364+j*.099,()=>{
     const c=j?deep:sky;
     box(0,j?.337:.229,0,j?.071:.129,j?1.093:.769,.061,c);
     box(0,j?.693:.522,.049,j?.134:.176,j?.17:.183,.051,c,PI/4)
   },(o,t,p)=>o.rotation.z=(1-min(1,max(0,p.saat??.41)))*(j?PI/15:PI/180)-(j?(p.ibre||0):0));
   disk(0,y,1.543,.138,.071,cranberry,12);
   star(0,y,1.605,.094,honey,cream);
   light(0,y,1.622,0xffcd71,1.72,.092);
   for(let s of [-1,1]){
    bar([s*1.117,5.988,.293],[0,6.714,.214],.139,brass);
    egg(s*.78,6.268,.403,.581,.141,.107,gold,8,4,s*.552)
   }
   ring(6.511,.616,.238,cranberry,13);
   peak(0,6.537,-.082,2.097,1.137,12,turq);
   star(0,7.974,.08,.136,0xffdf75);
   light(0,7.946,.101,0xffab37,.787)
 }

}

function beacon(root){
 const plane=new T.PlaneGeometry(7.92,2.106);
 const mat=new T.ShaderMaterial({
   transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,toneMapped:false,
   uniforms:{pwr:{value:1}},
   vertexShader:'varying vec2 v; void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'varying vec2 v;uniform float pwr;void main(){float q=abs(v.x),s=.14+.86*q;float a=max(0.,1.-abs(v.y)/s);gl_FragColor=vec4(1.,.755,.315,(1.-smoothstep(.22,1.,q))*a*a*pwr);}'
 });
 const shaft=new T.Mesh(plane,mat);shaft.position.set(-.745,5.925,-.376);
 shaft.name='Dönen fener ışığı';shaft.renderOrder=1;root.add(shaft);
 let prev=0,bounce=0;
 const fn=(t,p)=>{
   const joy=p.neseli||0;
   bounce+=joy*max(0,min(.05,t-prev));prev=t;
   shaft.rotation.y=t*.973+.541+bounce+3.452*p.tur;
   shaft.rotation.z=.145*p.sevinc*sin(6.633*p.dalga);
   shaft.scale.set(1+.214*p.sevinc,1+.402*p.sevinc,1);
   mat.uniforms.pwr.value=.653+.259*joy+.452*p.sevinc
 };
 fn.dispose=()=>{mat.dispose();plane.dispose()};return fn
}


// Bir dokunuşta tek ilave çizim: oyuncaklar gerçek 3B yerel eksenleriyle
// hareket eder, tepe noktaları yalnızca gösteri süresince güncellenir.
function hareket(id,root){
 const f=new W.NoelKizak.Yontu(),mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
 const parca=[];
 let a=0,b=0,r=0,c=1,x=0,y=0,z=0;
 function ekle(model,hareket){
   const ilk=f.xyz.length;
   model();parca.push({ilk,son:f.xyz.length,hareket})
 }
 function koy(X,Y,Z,boy=1,dal=0,yon=0,don=0){
   x=X;y=Y;z=Z;c=boy;a=dal;b=yon;r=don
 }
 const sarim=new T.Color(0xffd453).multiplyScalar(1.73),uc=new T.Color(0xfff3a9).multiplyScalar(2.07);
 const parlaklar=[sarim,new T.Color(0x63f9ff).multiplyScalar(1.68),new T.Color(0xff638a).multiplyScalar(1.79),uc];
 const yildiz=(r,renk=sarim,n=5)=>()=>{
   f.yildiz(0,0,0,r,renk,1,n);f.yildiz(0,0,.187*r,r*.624,uc,1,n)
 };
 const nokta=(r,renk=uc)=>()=>f.ova(0,0,0,r,r,r,renk,5,3);
 const ivme=(x,a=.13,b=.72)=>gec(0,a,x)*(1-gec(b,1,x));
 if(id===0){
   // Her yıldız tam yelken ucundan ayrılır, kar taneleriyle spiral çizer.
   const rotor=root.getObjectByName('Yıldızlı yelkenler');
   for(let j=0;j<4;j++){
     for(let k=0;k<6;k++){
       const model=k?nokta(.13-.014*k,k%2?uc:parlaklar[j]):yildiz(.333,parlaklar[j]);
       ekle(model,(p,t)=>{
         const u=(p.son-.019*k)/1.407,h=ivme(u,.096,.681);
         const a=rotor.rotation.z+j*PI/2+.124*k+.071;
         const r=2.969+(.222+.046*k)*h+.139*h*cos(12*u+j);
         koy(-sin(a)*r,4.634+cos(a)*r,2.257+.259*h,h,0,.205,a)
       })
     }
   }
   ekle(yildiz(.548),p=>{
     const u=p.son/1.079,h=ivme(u,.079,.421);
     koy(0,4.634,2.519+.421*h,h,0,.163,rotor.rotation.z)
   })
 }


 if(id===1){
   // Bakır tezgâhtan iki yana fırlayan nane diskleri ve bükülü şekerler.
   function seker(col){
     f.ova(0,0,0,.239,.168,.158,col,9,5);
     for(let e of [-1,1]){
       f.sup([[.164*e,0,0,.048,.063],[.248*e,0,0,.049,.053],[.416*e,0,0,.071,.168]],col,7);
       f.tel([[.213*e,-.061,0],[.213*e,.061,0]],.054,0xffcc66,6)
     }
     f.yildiz(0,0,.16,.112,uc)
   }
   function nane(col){
     f.ova(0,0,0,.272,.272,.106,0xfff4ce,14,6);
     for(let j=0;j<5;j++){
       let once;
       for(let i=0;i<5;i++){
         const h=i/4,r=.27*h,q=h*.744+j*TAU/5,z=.11*Math.sqrt(1-h*h)+.007;
         const a=f.v(r*cos(q),r*sin(q),z,col),s=q+.572;
         f.v(r*cos(s),r*sin(s),z,col);
         if(i)f.ind.push(once,a,a+1,once,a+1,once+1);
         once=a
       }
     }
   }
   for(const e of [-1,1])for(let j=0;j<3;j++){
     const col=[0xe80a4c,0x05d399,0x2688fa][(j+(e>0?1:0))%3];
     const m=()=>j===1?nane(col):seker(col);
     for(let k=0;k<3;k++)ekle(k?yildiz(k===1?.157:.092,uc,4):m,p=>{
       const u=kis((p.son-.083-.137*j-.046*k-.041*(e>0))/1.046);
       const y=4*u*(1-u),v=.261*sin(p.vurus*6.827+j*2.171);
       const dx=e*(.504+(3.093-j*.771+v)*u+1.118*y);
       const dy=2.173+y*(3.468-.614*j+v)-.293*u;
       koy(dx,dy,1.549+1.247*gec(0,.179,u)+.139*j,1.343*ivme(u,.101,.697),.196*sin(9*u),.173*cos(10*u),e*(u*8.239+j))
     })
   }
 }


 if(id===2){
   // Yelkenin iki tarafından yükselen küçük martı ailesi.
   const beyaz=new T.Color(0xfffce6).multiplyScalar(1.212),sis=0x79a2d7,komur=0x142748;
   function marti(){
     f.ova(0,-.031,-.088,.163,.156,.334,beyaz,8,5);
     f.ova(0,.119,.131,.196,.177,.179,beyaz,9,5);
     for(const e of [-1,1]){
       f.ova(e*.077,.141,.285,.03,.039,.021,komur,6,3);
       f.sup([[0,-.074,-.241,.074,.028],[.118*e,-.067,-.491,.061,.012]],beyaz,4,[1,0,0])
     }
     f.sup([[0,.076,.278,.08,.042],[0,.061,.439,.013,.011]],0xfa922e,6,[1,0,0])
   }
   function kanat(e){
     f.sup([[.08*e,0,-.054,.126,.054,beyaz],[.331*e,.108,-.059,.134,.051,beyaz],
       [.538*e,.166,-.143,.124,.048,sis],[.716*e,.112,-.222,.061,.028,komur],
       [.807*e,.042,-.278,.009,.004,komur]],sis,6)
   }
   for(let j=0;j<3;j++)for(const e of [0,-1,1]){
     ekle(e?()=>kanat(e):marti,p=>{
       const u=kis((p.son-.077-j*.122)/1.231),v=1-(1-u)**1.6;
       const s=j===1?1:-1;
       const dx=1.51+s*(j===0?5.171:j===1?1.891:3.378)*v;
       const dy=2.064+.426*j+v*(2.733+.434*j)+.666*sin(PI*u)+.07*sin(21.917*u);
       const vol=ivme(u,.166,.778)*(1.535-.177*j);
       const a=e*(.234+.767*sin(21*u+1.891*j));
       koy(dx,dy,1.27+1.128*v,vol,0,s*.516,e?a:0)
     })
   }
   for(const s of [-1,1])for(let i=0;i<5;i++){
     ekle(nokta(.118-.011*i,i%2?uc:parlaklar[1]),p=>{
       const u=kis((p.son-.124-.064*i)/.671);
       koy(1.52+s*(.746+u*(1.018+.096*i)),.612+(.766+.142*i)*4*u*(1-u)-u*.266,1.082+.21*u,ivme(u))
     })
   }
 }
 if(id===3){
   // Renkli atların yanında yukarı süzülen müzik notaları.
   for(const s of [-1,1])for(let j=0;j<3;j++){
     const renk=parlaklar[(j+(s>0?2:0))%4];
     const nota=()=>{
       f.ova(-.079,-.156,.014,.175,.123,.071,renk,8,4,.182);
       f.tel([[.065,-.151,0],[.065,.265,0],[.194,.197,0],[.237,.105,0]],.041,renk,7)
     };
     ekle(j===1?yildiz(.261,renk):nota,p=>{
       const u=kis((p.son-.164*j)/1.086);
       const q=s*(2.94+.541*sin(4.039*u+j*1.721)-.415*u);
       koy(q,2.711+u*3.604+.216*sin(6.41*u),1.84+.431*u,ivme(u,.161,.726)*(1.578-.117*j),0,.22,-s*.307*cos(6.59*u+j))
     })
   }
 }
 if(id===4){
   // Kadran çevresine sırayla yayılan altın ve pembe yıldızlar.
   for(let j=0;j<14;j++){
     const a=(j+.5)*TAU/14;
     for(let k=0;k<4;k++){
       const renk=parlaklar[(j+1)%4],m=k?nokta(.134-k*.018,renk):yildiz(j%2?.181:.286,renk);
       ekle(m,p=>{
         const u=kis((p.son-.017*(j%5)-.074*k)/1.115);
         const r=.224+(j%2?2.18:2.932)*(1-(1-u)**3.171);
         const b=a+u*.502+sin(p.vurus)*.195;
         koy(r*cos(b),4.68+sin(b)*r-.361*u*u,1.94+.171*u,ivme(u,.142,.557),0,0,3.521*u+j)
       })
     }
   }
 }


 const m=f.bitir(root,mat,'Bir dokunuşluk şenlik',false),g=m.geometry;
 m.frustumCulled=false;m.visible=false;
 const pos=g.attributes.position,norm=g.attributes.normal;
 f.xyz.length=f.rgb.length=f.ind.length=0;
 pos.setUsage(T.DynamicDrawUsage);norm.setUsage(T.DynamicDrawUsage);
 const P=pos.array,N=norm.array,ilkP=P.slice(),ilkN=N.slice();
 const e=new T.Euler(),matris=new T.Matrix4(),M=matris.elements;
 function tick(t,p,eski){
   m.visible=p.son<1.583;
   if(!m.visible)return;
   const kalan=eski&&p.son<.103;
   const gen=eski?(kalan?1-gec(0,.103,p.son):gec(.103,.166,p.son)):1;
   for(const bol of parca){
     bol.hareket(kalan?eski:p,t);c*=gen;
     if(c<.003){P.fill(0,bol.ilk,bol.son);continue}
     matris.makeRotationFromEuler(e.set(a,b,r,'YXZ'));
     for(let i=bol.ilk;i<bol.son;i+=3){
       const X=ilkP[i]*c,Y=ilkP[i+1]*c,Z=ilkP[i+2]*c;
       P[i]=x+M[0]*X+M[4]*Y+M[8]*Z;
       P[i+1]=y+M[1]*X+M[5]*Y+M[9]*Z;
       P[i+2]=z+M[2]*X+M[6]*Y+M[10]*Z;
       const A=ilkN[i],B=ilkN[i+1],C=ilkN[i+2];
       N[i]=M[0]*A+M[4]*B+M[8]*C;
       N[i+1]=M[1]*A+M[5]*B+M[9]*C;
       N[i+2]=M[2]*A+M[6]*B+M[10]*C
     }
   }
   pos.needsUpdate=norm.needsUpdate=true
 }
 return {tick,dispose(){mat.dispose();g.dispose()}}
}

})(window);

