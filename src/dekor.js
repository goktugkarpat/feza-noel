/* Kar camlarının yanında küçük bir kasaba. Birleştirilen şekiller her mahallede paylaşılır. */
'use strict';
window.NoelDekor=(()=>{
 const {T,C,V,PI,TU,s,seed,group,mix,mesh,box,cylinder,ball,stick,gNub,gBall,light,star,bake,ribbon,canvasTexture,patch}=Kar,{sin,cos,abs,max,min,pow}=Math;
 const bey=0xdfefff,gold=0xeb9c4a,mid=0x283356,ice=0xbde6ff,berry=0xd81a48;
 const bulbs=[0xffce41,0xff4062,0x20ffff,0xffc642,0xff6bec,0x51ff89,0xff8921];
 function fir(id,festival=0){
  const g=group(),R=seed(721+id*32),main=[0x08605d,0x095366,0x154377,0x04654f,0x088060][id%5],c1=C(main),dense=festival>0,k=dense?6:5;
  cylinder(g,0x654159,0,.16,0,.13,.179,1.08,9);
  ball(g,0x8da7dc,0,-.049,0,.975,.225,.91,"",gNub);
  let last;
  const decal=dense?[0xffcf32,0x53fffa,0xff4a70,0xff9c18,0xffddf5,0x51f397]:[];
  for(let j=0;j<k;j++){
   const p=j/(k-1),h=1.59-p*.41,y=.51+p*2.98,w=1.414-p*.91;
   const lobes=7-j%3,ang0=R()*TU,steps=(dense?6:4)*lobes;
   const snow=dense?(.57+.18*R()):.83+R()*.15;
   const co=R()*.19,top=.033*R();
   const rows=[
    [0,0,c1.clone().multiplyScalar(.36)],[.021,.73,c1.clone().multiplyScalar(.53)],[.069,1,c1.clone().multiplyScalar(.83)],
    [.132,.941,c1.clone().multiplyScalar(1.03)],[.33,.681,c1.clone().multiplyScalar(.67)],
    [.44,.481,c1.clone().multiplyScalar(.9)],[.99,.026,c1.clone().multiplyScalar(.72)],
    [.132,.723*snow,C(0x677ec0)],[.105,snow*.944,C(0x6e91cb)],[.142,snow*1.025,C(0x9ec7f1)],
    [.201,snow*1.031,C(0xe9fcff)],[.26,snow*.92,C(0xe4f5fc)],[.36,.603*min(snow+.12,1),C(0xdeeeff)],
    [.61,.369,C(0xcfddf8)],[.84,.216,C(0xe7f8ff)],[.946,.137,C(0xe0f0ff)],[.974,.001,C(0xe5f6ff)]
   ];
   const pos=[],col=[],idx=[];let rr=0;
   for(let [y0,r,tint] of rows){
    for(let k=0;k<steps;k++){
      const a=TU*k/steps,u=(.5+.5*cos(lobes*a+ang0)),sway=.061*sin(3*a+j*1.17)+.087*cos(a*2.0+j*.91);
      const radius=w*r*(.94+.093*u+sway*.4);
      const offset=s(.03,.57,r);
      const rad=rr<7?.148:.122;
      const sy=y+h*y0+(sway*.72-rad*u+.029*cos(2*a+ang0))*offset;
      pos.push(radius*sin(a)+top*y0+.077*p,sy,radius*cos(a)+.15*co);
      const ct=.82+.17*u+.083*sway+.04*p;
      col.push(tint.r*ct,tint.g*ct,tint.b*ct);
      if(rr!==0&&rr!==7){let v=(rr-1)*steps+k,z=(rr-1)*steps+(k+1)%steps;idx.push(v,z,v+steps,v+steps,z,z+steps)}
    }
    rr++;
   }
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.setIndex(idx);geo.computeVertexNormals();geo.userData.temp=true;mesh(g,geo,0xffffff);
   if(dense){
    const count=13-~~(p*8),pts=[];
    for(let i=0;i<=count;i++){
      let a=TU*i/count+ang0*.6,rad=w*(.985+.045*sin(4*a)),h1=y+.057-.081*sin(3*a+ang0)+.043*sin(5*a+ang0);
      let x=rad*sin(a),z=rad*cos(a);
      pts.push([x,h1,z]);
      if(i===count)continue;
      let c=decal[(j*4+i)%decal.length];
      ball(g,c,x,h1,z,.064,.074,.064,'light',gNub);
      if(i%2===0){
       const c=[0xc50d35,0xffbd21,0x00bca4,0xc4378a][(i+j*3)%4];
       stick(g,gold,x,h1-.09,z,x,h1,z,.013);
       cylinder(g,gold,x,h1-.086,z,.034,.046,.043,7,'foil');
       ball(g,c,x,h1-.191,z,.107,.125,.107,'foil');
       ball(g,0xfffbda,x-.025,h1-.123,z+.078,.023,.028,.019,'light',gNub);
      }
    }
    ribbon(g,0x996d30,pts,.015,'',count*2,4)
   }
  }
  if(dense){
    star(g,0xff8c25,.07,4.842,0,.412,'foil');star(g,0xfff198,.07,4.842,.063,.326);
    cylinder(g,0xffb83a,.065,4.61,0,.065,.065,.256,7,'foil')
  }
  for(let j=0;j<4;j++){let a=j*TU/4;ball(g,bey,.35*cos(a),.07,.35*sin(a),.52,.19+R()*.16,.49,'',gNub)}
  return bake(g)
 }
 function lamp(){
   const g=group();
   for(let [y,rt,rb,h,c] of [[.21,.168,.245,.42,mid],[.42,.184,.198,.09,gold],[.58,.081,.15,.31,mid],[1.44,.06,.079,1.72,mid],[2.13,.102,.089,.08,gold],[2.24,.177,.071,.18,mid],[2.36,.284,.14,.115,gold],[2.66,.257,.198,.52,0xffdf79],[2.97,.318,.324,.097,mid],[3.16,.075,.381,.33,mid],[3.24,.065,.355,.285,bey]]){
     cylinder(g,c,0,y,0,rt,rb,h,8,c===0xffdf79?'light':'')
   }
   for(let i=0;i<4;i++){let a=i*PI/2+PI/4,x=cos(a),z=sin(a);stick(g,mid,x*.193,2.39,z*.193,x*.269,2.97,z*.269,.026)}
   ball(g,gold,0,3.43,0,.085,.117,.085,'foil');
   for(let side of [-1,1]){
     ball(g,0xc10033,side*.158,2.041,.093,.187,.129,.073).rotation.z=side*.36;
     box(g,0xc71040,side*.123,1.88,.098,.13,.32,.057).rotation.z=side*.38;
   }
   ball(g,0xffc640,0,2.028,.163,.092);return bake(g)
 }
 function snowman(){
  let g=group();
  ball(g,bey,0,.465,0,.55,.497,.495);
  ball(g,0xf6fbff,0,1.13,0,.397,.38,.397);
  cylinder(g,0x202345,0,1.408,0,.47,.479,.07);
  cylinder(g,0x243155,0,1.611,0,.311,.29,.416);
  cylinder(g,0xe3344e,0,1.51,0,.31,.31,.093);ball(g,bey,0,1.812,.009,.323,.087,.3);
  cylinder(g,0xd9253c,0,.911,0,.347,.396,.155);
  box(g,0xe32142,-.15,.702,.416,.175,.448,.098,.04).rotation.z=-.27;
  for(let i=0;i<2;i++)box(g,0xffbe2b,-.18+.014*i,.544+.055*i,.474,.191,.025,.032).rotation.z=-.27;
  for(let d of [-1,1]){
   ball(g,0x25314d,.128*d,1.186,.373,.052,.065,.045);ball(g,0xff9986,.236*d,1.079,.319,.078,.044,.033);
   stick(g,0x5a3a41,.36*d,.624,0,.844*d,1.02,0,.035);stick(g,0x5a3a41,.697*d,.9,0,.714*d,1.061,0,.028)
  }
  for(let i=0;i<5;i++)ball(g,mid,.064*(i-2),1.004+.01*(i-2)**2,.37,.022,.019,.031,'',gNub);
  for(let i=0;i<2;i++)ball(g,mid,.058,.654-i*.219,.476,.046,.048,.04);
  stick(g,0xef6f13,0,1.118,.372,.032,1.129,.683,.062,.006);
  return bake(g)
 }
 function fence(){
  let g=group();
  for(let i=0;i<9;i++){
   let x=(i-4)*.312,h=i%4===0?.86:.69;
   box(g,i%4===0?0x95444a:0x884247,x,h/2,0,.209,h,.166);
   ball(g,bey,x,h,.008,.147,.11,.152,'',gNub)
  }
  box(g,0x763845,0,.32,-.11,2.64,.167,.115);
  for(let j=-1;j<=1;j+=2){
   let pts=[];
   for(let i=-3;i<=3;i++){
    let x=j*.62+i*.21,y=.495+.26*(i/3)**2;
    pts.push([x,y,.146]);ball(g,bulbs[(i+4)%7],x,y,.21,.039,.052,.042,'light',gNub)
   }
   ribbon(g,0x164b4b,pts,.073,'',11,6)
  }
  return bake(g)
 }
 function drifts(id){
   let R=seed(id+432),g=group();
   for(let i=0;i<9;i++)ball(g,i%2?0xc1dafa:0xe1efff,R()*2.94-1.47,-.08,R()*.51-.26,.285+R()*.818,.218+R()*.456,.581+R()*.269,'',gNub);
   return bake(g,{cast:false})
 }
 function road(scene,zOf,end){
  const tile=canvasTexture(1024,768,(c,w,h)=>{
   let R=seed(1203918),f=c.createLinearGradient(0,0,0,h);
   for(let [p,q] of [[0,'#bdd1fd'],[.19,'#c2d8fc'],[.245,'#def0ff'],[.289,'#91afe3'],[.325,'#bfd7ff'],[.44,'#d7ebff'],[.56,'#d7ebff'],[.675,'#c0d7ff'],[.711,'#90aee2'],[.755,'#ddf0ff'],[.81,'#c1d7fc'],[1,'#bdd1fd']])f.addColorStop(p,q);
   c.fillStyle=f;c.fillRect(0,0,w,h);
   function dot(x,y,r,ry,a,c1){c.fillStyle=c1;c.beginPath();c.ellipse(x,y,r,ry,a,0,TU);c.fill()}
   for(let i=0;i<14800;i++){
    const x=R()*w,y=R()*h,r=R();
    dot(x,y,.35+r**11*13,.23+R()**8*2.4,R()*.5-.25,i%3?'#7ea1d52d':'#ffffff91')
   }
   for(let sign of [-1,1]){
    for(let j=0;j<210;j++){
     let x=R()*w,y=h*.5+sign*(h*.198+R()**2*44)+11*sin(x*.0184),r=1+R()**3*19;
     dot(x,y,r*1.35,r*.54,0,'#628cca52');dot(x,y-3,r*1.57,r*.59,0,'#f6ffffae')
    }
    for(let n=0;n<4;n++){
     c.beginPath();for(let i=0;i<=128;i++)c.lineTo(i*8,h*.5+sign*(h*.147+sin(TU*i/128)*5+9*n)+.44*R());
     c.strokeStyle=n===1?'#ffffff65':'#7197cc31';c.lineWidth=(n===0?4:2);c.stroke()
    }
    for(let i=0;i<75;i++){let x=R()*w,y=h*.5+sign*(155+R()**2*32);dot(x,y,4+R()*15,.8+R()*2,0,'#faffff98')}
   }
   for(let i=0;i<94;i++){
    let x=R()*w,y=R()*h;c.strokeStyle='#ffffff99';c.lineWidth=.94;c.beginPath();c.moveTo(x-4,y);c.lineTo(x+4,y);c.moveTo(x,y-6);c.lineTo(x,y+6);c.stroke()
   }
  });
  tile.wrapS=T.RepeatWrapping;tile.anisotropy=4;
  const m=new T.MeshLambertMaterial({map:tile,vertexColors:true});
  const geo=new T.BufferGeometry(),pos=[],col=[],uv=[],idx=[];
  const strip=[[-100,-1.74,0],[-31,.79,.028],[-17,.4,.074],[-8,.02,.11],[-5.5,0,.15],[-3.95,0,.211],[-3.45,.086,.237],[-3.06,.125,.251],[-2.87,.043,.276],[-2.69,0,.295],[-2.15,0,.324],[0,0,.5],[2.15,0,.676],[2.69,0,.705],[2.87,.042,.724],[3.12,.145,.749],[3.45,.094,.763],[4.25,.015,.81],[6.7,.05,.89],[11,.53,.97],[20,0,1],[50,-1,1]];
  const N=strip.length;
  for(let i=-110;i<=end+165;i++){
   const z=zOf(i);
   for(let j=0;j<N;j++){
    const [q,h,v]=strip[j],far=abs(q)>6,k=abs(q)>=2.69&&abs(q)<=3.95?1:0;
    let y=h+(far?.34*sin(i*.48+j)*sin(i*.154+j):0)+k*h*.396*sin(i*1.64+j*.1);
    const e=i-NoelHarita.KAY[2];if(e>528&&e<599&&q>=-8&&q<=4.25)y*=1-Kar.s(528,536,e)*(1-Kar.s(586,599,e));
    pos.push(i,y,z+q+.119*k*sin(i*1.04+q));uv.push(i/17,v);
    let co=C(far?0x8799e5:0xffffff);col.push(co.r,co.g,co.b);
    if(i>-110&&j){let n=pos.length/3-1;idx.push(n-1-N,n-N,n-1,n-1,n-N,n)}
   }
  }
  geo.setIndex(idx);geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.computeVertexNormals();
  let floor=new T.Mesh(geo,m);floor.receiveShadow=true;scene.add(floor);
  // Şeritleri aynı birleştirilmiş arabellekte tutarız. Yalnız görüntü ve gölge
  // kamerasının erişebildiği bölüm GPU'ya gider.
  const count=(N-1)*6;let lastStart=-1;
  return x=>{
    let start=Math.max(0,Math.floor(x/12)*12+110-90);
    if(start!==lastStart){lastStart=start;geo.setDrawRange(start*count,Math.min(idx.length-start*count,202*count))}
  }
 }
 return {fir,lamp,fence,snowman,drifts,road,bulbs}
})();
