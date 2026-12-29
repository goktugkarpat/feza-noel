/* Süper uçuş: yıldız çubuğu yeterince dolunca sokakta bir kez kızak göğe süzülür.
   Geyiğin burnu parlar, arkada altın yıldız tozu ve iri kar taneleri kalır; dokunulan yerde havai fişek açar.
   Az yıldız toplayan çocukta da son düzlükte kendiliğinden olur. */
'use strict';
(window.NoelEk=window.NoelEk||[]).push(api=>{
 const {T,V,Kar,st,root,fx,audio,k}=api,{group,light,clamp,mix,s,TU,PI}=Kar,{sin,cos,min,max}=Math;
 const ESIK=.33,YER=42,SARJ=1.2,SURE=6.8,IN=1.7,TEPE=3.05;   // YER: bir sonraki özel eve kadar gereken boş yol
 let faz='',an=0,bitti=false,guc=0,dolu=0,nota=0,patAn=-9,patNo=0,dokundu=false,elNo=0,elVur=false,soyledi=false,inis=-1,hazir=0,elG=0;
 const a=V(),bar=document.getElementById('yildizlar'),svg=bar?.querySelector('svg');
 const css=document.createElement('style');
 css.textContent=`#yildizlar.super i{width:var(--sw)!important;transition:none;background:linear-gradient(#ffffff73,#fff0 55%),repeating-linear-gradient(115deg,#ffc93c 0 calc(1.5*var(--r)),#df2f49 calc(1.6*var(--r)) calc(2.5*var(--r)),#ffc93c calc(2.6*var(--r)) calc(4.1*var(--r)),#1f9d63 calc(4.2*var(--r)) calc(5.1*var(--r)),#ffc93c calc(5.2*var(--r)))}
#yildizlar.super div{border-color:#fffbe0;box-shadow:0 0 calc(var(--sg)*2.6*var(--r)) calc(var(--sg)*.7*var(--r)) #ffd95c}`;
 document.head.append(css);
 /* ---- burun ışığı ---- */
 const burun=[light(k.burun,0xff3b2a,.03,0,.05,1,0),light(k.burun,0xffd9a0,.03,0,.06,1,0)];
 for(const o of burun)o.visible=false;
 /* ---- yıldız tozu: kızağın geçtiği yerleri izleyen altın ışıltı ---- */
 const N=46,ARA=.3,xs=new Float32Array(N),ys=new Float32Array(N),geo=new T.BufferGeometry(),poz=new T.BufferAttribute(new Float32Array(N*6),3);
 poz.setUsage(T.DynamicDrawUsage);let dolan=0;
 {const uv=new Float32Array(N*4),ix=[];
  for(let i=0;i<N;i++){uv.set([i/(N-1),0,i/(N-1),1],i*4);if(i<N-1){const j=i*2;ix.push(j,j+2,j+1,j+1,j+2,j+3)}}
  geo.setAttribute('position',poz);geo.setAttribute('uv',new T.BufferAttribute(uv,2));geo.setIndex(ix)}
 const guN={value:0},zaman={value:0},kusak=new T.Mesh(geo,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{g:guN,t:zaman},
  vertexShader:'varying vec2 u;varying float x;void main(){u=uv;x=position.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 u;varying float x;uniform float g,t;
  float h(vec2 p){return fract(sin(dot(mod(p,311.),vec2(127.1,311.7)))*43758.5);}
  float toz(vec2 p,float r){vec2 c=floor(p),q=fract(p)-.5;float k=h(c);q-=.5*vec2(h(c+3.1)-.5,h(c+7.7)-.5);
   return step(.35,k)*(1.-smoothstep(r*.35,r,length(q)))*(.6+.4*sin(t*(1.5+2.*k)+k*40.));}
  void main(){float y=u.y*2.-1.,e=1.-y*y,son=pow(1.-u.x,.8)*smoothstep(0.,.05,u.x);
   float isik=exp(-3.2*y*y)*e*.85,z=(toz(vec2(x*2.5,u.y*3.4),.34)+.8*toz(vec2(x*4.6+9.,u.y*6.),.34))*e;
   vec3 c=mix(vec3(1.,.5,.05),vec3(1.,.93,.55),clamp(exp(-14.*y*y)*.3+z,0.,1.));
   gl_FragColor=vec4(c,min(1.,isik+z)*son*g);
   #include <colorspace_fragment>
  }`}));
 kusak.frustumCulled=false;kusak.visible=false;root.add(kusak);
 function iz(){
  zaman.value=api.time%600;
  const x=st.x-1.15,y=st.y+.72;
  if(!dolan){for(let i=0;i<N;i++){xs[i]=x-i*.002;ys[i]=y}dolan=1}
  if(x-xs[1]>ARA){xs.copyWithin(1,0,N-1);ys.copyWithin(1,0,N-1)}
  xs[0]=x;ys[0]=y;const p=poz.array;
  for(let i=0;i<N;i++){
   const q=i/(N-1),w=.66*(1-.3*q),yy=ys[i]+.1*sin(api.time*2.2-i*.24)*q,zz=api.z(xs[i])-.75,j=i*6;
   p[j]=p[j+3]=xs[i];p[j+1]=max(.04,yy-w);p[j+4]=max(.05,yy+w);p[j+2]=p[j+5]=zz
  }
  poz.needsUpdate=true
 }
 /* ---- iri, yumuşak kar taneleri: kızağın ardında süzülür, usulca erir ---- */
 const taneDoku=Kar.canvasTexture(128,128,c=>{
  const g=c.createRadialGradient(64,64,0,64,64,62);g.addColorStop(0,'#e8f7ff88');g.addColorStop(1,'#e8f7ff00');c.fillStyle=g;c.fillRect(0,0,128,128);
  c.translate(64,64);c.lineCap='round';
  for(let i=0;i<12;i++){c.strokeStyle=i<6?'#3f6fc4':'#fff';c.lineWidth=i<6?13:7;c.beginPath();c.moveTo(0,0);c.lineTo(0,-46);for(const [y,b] of [[-20,11],[-33,10]])for(const j of [-1,1]){c.moveTo(0,y);c.lineTo(j*b,y-b*.8)}c.stroke();c.rotate(PI/3)}
 });
 const taneler=Array.from({length:12},(_,i)=>{const o=new T.Sprite(new T.SpriteMaterial({map:taneDoku,transparent:true,depthWrite:false,opacity:0,fog:false}));o.visible=false;root.add(o);return {o,an:-1,y:0,b:[1.45,.95,1.2][i%3]}});
 let taneNo=0,taneAn=0;
 function tane(dt){
  taneAn-=dt;
  if(taneAn<=0&&guc>.6){taneAn=.33;const q=taneler[taneNo++%12];q.an=0;q.x=st.x-1.9;q.y=st.y+.75+[.75,-.6,.2,-.2][taneNo%4];q.o.position.z=api.z(q.x)-.6}
  for(const q of taneler){
   if(q.an<0)continue;q.an+=dt;const u=q.an/2.9;if(u>=1){q.an=-1;q.o.visible=false;continue}
   q.o.visible=true;q.o.position.x=q.x+.22*sin(q.an*1.6+q.b*9);q.o.position.y=q.y-.28*q.an;
   q.o.material.rotation=.35*q.an*(q.b>1?1:-1);q.o.material.opacity=.92*(1-s(.5,1,u));q.o.scale.setScalar(q.b*s(0,.16,u))
  }
 }
 /* ---- parmak ipucu: gökte bir yere dokunur, orada fişek açar ---- */
 const el=new T.Sprite(new T.SpriteMaterial({transparent:true,depthWrite:false,depthTest:false,opacity:0,fog:false,map:Kar.canvasTexture(180,240,c=>{
  c.scale(3,3);const p=new Path2D('M22 44V12Q22 5 28 5Q34 5 34 12V34Q50 33 52 44Q54 62 44 74H25Q15 62 9 52Q6 44 14 44Q18 44 22 50Z');
  c.fillStyle='#fff8e3';c.strokeStyle='#23305e';c.lineWidth=4;c.lineJoin='round';c.fill(p);c.stroke(p)})}));
 el.center.set(28/60,1-5/80);el.renderOrder=30;el.visible=false;root.add(el);
 const RENK=[[0xffda4d,0xfff6c9],[0xff4a5e,0xffe0b0],[0xf4fbff,0xffe9a8],[0x4fd98a,0xfff2b8]];
 function patlat(x,y,zz,r=1){
  const [c,c2]=RENK[patNo++%RENK.length],v=st.speed*.55;patAn=api.t;audio.hit('fire');
  for(let j=0;j<54;j++){const w=TU*j/54,g=(j%3?3.9:2.2)*r;fx.dot(x,y,zz,v+cos(w)*g,sin(w)*g+.45,0,.95+.4*Math.random(),(.25+.1*Math.random())*r,j%3?c:c2,1,.85)}
  for(let j=0;j<8;j++)fx.dot(x,y,zz,v,.1,0,.3+.04*j,.5*r,0xffffff,1,0)
 }
 function cubuk(w,g,b,don=0){
  if(!bar)return;
  bar.classList.toggle('super',w>=0);bar.style.setProperty('--sw',100*max(0,w)+'%');bar.style.setProperty('--sg',g.toFixed(3));
  bar.style.transform=b?`translateX(-50%) scale(${(1+b).toFixed(3)})`:'';if(svg)svg.style.transform=b||don?`scale(${(1+1.6*b).toFixed(3)}) rotate(${don.toFixed(1)}deg)`:''
 }
 function sondur(){
  faz='';guc=dolan=hazir=elG=taneAn=0;for(const q of taneler){q.an=-1;q.o.visible=false}st.korumali=false;kusak.visible=el.visible=false;el.material.opacity=0;guN.value=0;
  for(const o of burun){o.visible=false;o.material.opacity=0}
  cubuk(-1,0,0);api.birak('super')
 }
 // Son özel ev de geçildiyse çubuk az dolu olsa bile uçulur.
 const sonDuzluk=()=>api.st.x+api.ON>api.duraklar[7].x-6&&api.duraklar[7].tamam;
 function basla(){
  if(!api.kilitle('super'))return;
  bitti=true;faz='sarj';an=nota=elNo=0;elVur=false;inis=-1;dokundu=soyledi=false;dolu=api.oran
 }
 return {
  enter(){sondur();bitti=false;patAn=-9},
  exit(){sondur()},
  tick(time,dt){
   if(!faz){
    if(bitti)return;
    const tam=api.oran>=ESIK,kalan=api.son-st.x;
    if(kalan>36&&(tam||sonDuzluk())&&!st.yakin&&api.bosMu(YER)){basla();return}
    // Hazır ama yer uygun değil: çubuğun yıldızı usulca nefes alır.
    if(tam&&kalan>36){hazir=min(1,hazir+dt);cubuk(-1,0,.035*hazir*(1+sin(time*4)),6*hazir*sin(time*2))}
    else if(hazir){hazir=0;cubuk(-1,0,0)}
    return
   }
   an+=dt;
   if(faz==='sarj'){
    // Çubuk altın-kırmızı-yeşil şeker çizgileriyle sonuna kadar dolar, burun yanmaya başlar.
    const h=clamp(an/SARJ);guc=s(.2,1,h);
    while(nota<7&&h>nota/7)audio.hit('yildiz',nota++);
    cubuk(mix(dolu,1,s(0,.85,h)),h,.16*s(0,.7,h)+.03*sin(an*14)*h,14*sin(an*9)*h);
    if(h>=1){faz='uc';an=0;audio.hit('lift');a.set(st.x+.5,st.y+.9,api.z(st.x)+.5);fx.burst(a,30,1.1,1)}
   }else{
    // Sokak bitmeden yere inilmiş olsun.
    if(inis<0&&(an>SURE-IN||api.son-st.x<15))inis=an;
    const in_=inis<0?0:clamp((an-inis)/IN);
    st.yuksel=mix(TEPE*s(0,1.9,an)+.2*sin(an*1.5)*s(1.4,2.6,an),0,s(0,1,in_));
    st.fren=1;st.korumali=true;guc=1-s(.35,1,in_);
    if(!soyledi&&an>1.3){soyledi=true;api.soz(['zipla'],4)}
    const akis=clamp(an/(SURE-.5));
    cubuk(mix(1,api.oran,akis),(1-akis)*(.75+.25*sin(an*5)),.16*(1-s(0,1.2,an)));
    // Dokunulmazsa parmak iki kez gösterir.
    if(!dokundu&&elNo<2&&!st.yakin&&in_===0){
     const u=an-(1.9+elNo*1.7),bas=s(.35,.55,u)*(1-s(.6,.85,u));
     elG=s(0,.3,u)*(1-s(1.15,1.45,u));
     if(u>-.05){el.position.set(st.x+(elNo?6.6:8.2),st.y+(elNo?3.3:2.7)+.35*(1-bas),api.z(st.x)-1.2);el.scale.set(1.35*(1-.12*bas),1.8*(1-.12*bas),1)}
     if(u>=.55&&!elVur){elVur=true;patlat(el.position.x,el.position.y+.15,el.position.z,.85)}
     if(u>1.45){elNo++;elVur=false}
    }else elG=max(0,elG-dt*5);
    el.visible=elG>.01;el.material.opacity=elG;
    if(in_>=1&&st.y<.12){sondur();return}
   }
   const nab=1+.14*sin(an*6);
   burun[0].visible=burun[1].visible=guc>.01;
   burun[0].scale.setScalar((.5+1.5*guc)*nab);burun[0].material.opacity=.9*guc;
   burun[1].scale.setScalar((.2+.5*guc)*nab);burun[1].material.opacity=.9*guc;
   if(faz==='uc'){guN.value=s(.15,1.1,an)*guc;kusak.visible=guN.value>.01;iz();tane(dt)}
  },
  dokun(ex,ey,cam,ray){
   if(faz!=='uc'||inis>=0)return false;
   dokundu=true;if(api.t-patAn<.22)return false;
   // Dokunulan noktanın tam altı: kızağın hemen arkası; kara denk gelirse karın üstü.
   const o=ray.ray.origin,d=ray.ray.direction;let u=(api.z(st.x)-1.4-o.z)/d.z;
   if(o.y+d.y*u<.6)u=(.6-o.y)/d.y;
   patlat(o.x+d.x*u,o.y+d.y*u,o.z+d.z*u);return false   // parmak aynı anda kızağı da sürer
  },
  camera(at,eye){
   if(!faz)return;
   const w=s(0,2,faz==='uc'?an+SARJ:an)*(inis<0?1:1-s(0,IN,an-inis));// Kızak ortaya ve yukarı gelsin, arkasındaki yıldız tozu görünsün.
   at.x-=3.3*w;eye.x-=3.3*w;at.y-=.55*w;eye.y-=.55*w;eye.z+=1.2*w
  }
 }
});
