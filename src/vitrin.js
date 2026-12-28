/* Oyuncak vitrini, kapanıştan sonra açılır. Aktif modeli ödünç alır. */
'use strict';
window.NoelVitrin=function(getToy,audio){
 const {T,V,PI,TU,s,seed,mix,pop,clamp,group,star,patch,ball,box,mesh,stick,light,bake,canvasTexture}=Kar;
 const {min,max,sin,cos,abs,exp}=Math;
 const $=id=>document.getElementById(id),a=$('oyun'),v=$('vitrin'),btn=$('hatira');
 const key='fezan.kis.kutu.1';
 let acik=false,kazandi=false,secili=0,gecen=-12,son=-12,adet=0,drag=null,yon=0,elapsed=0;
 let sc,cam,sergi,cember,platform,board,swivel,halo,susler,fx,taban,taraf=0,eskiA=0;
 const camlar=[],ampul=[];
 try{kazandi=localStorage.getItem(key)==='1'}catch{}
 const svg=(d,view='0 0 64 64')=>'<svg aria-hidden="true" viewBox="'+view+'" overflow="visible" fill="none" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>';
 const beyaz=d=>svg('<path stroke="#114575" stroke-width="14" d="'+d+'"/><path stroke="#fff9d9" stroke-width="11" d="'+d+'"/>');
 $('vitrinSol').innerHTML=beyaz('M41 10L19 32L41 54');
 $('vitrinSag').innerHTML=beyaz('M23 10L45 32L23 54');
 $('vitrinCik').innerHTML=beyaz('M10 10L54 54M54 10L10 54');
 btn.innerHTML=svg(
 '<defs><linearGradient id="kapit" x2="0" y2="1"><stop stop-color="#f87037"/><stop offset="1" stop-color="#b8183d"/></linearGradient><linearGradient id="bakir" x2="0" y2="1"><stop stop-color="#fffa8a"/><stop offset="1" stop-color="#ff9f24"/></linearGradient></defs>'+
 '<path fill="#d13629" stroke="#72293f" stroke-width="3" d="M12 55L9 25C10 16 15 13 26 13H75Q92 14 91 30L88 56Z"/>'+
 '<path fill="#8a3443" stroke="#ffd564" stroke-width="5" d="M16 50L13 27Q13 18 25 18H74Q87 17 87 30L84 54Z"/>'+
 '<g transform="rotate(-18 32 39)"><rect x="22" y="24" width="28" height="37" rx="6" fill="#37cebe" stroke="#075e7b" stroke-width="2"/><path fill="#fff7ca" d="M33 28L43 43H38L44 51H24L30 44H26Z"/></g>'+
 '<g fill="#cf752f" stroke="#7f3943" stroke-width="2.5"><circle cx="51" cy="24" r="10"/><circle cx="80" cy="25" r="10"/><circle cx="65" cy="37" r="20"/><path fill="#f9d092" d="M50 32Q53 18 65 19Q85 23 83 35Q67 26 50 32"/></g>'+
 '<ellipse cx="65" cy="44" rx="13" ry="10" fill="#ffe8b4"/><g fill="#4a2741"><circle cx="57" cy="36" r="3"/><circle cx="73" cy="36" r="3"/><ellipse cx="65" cy="42" rx="4.5" ry="3.1"/></g>'+
 '<path fill="url(#kapit)" stroke="#72233b" stroke-width="3" d="M8 52L12 83Q13 90 21 90H78Q87 90 88 81L92 52Z"/><path stroke="#fdb645" stroke-width="4" d="M19 87H80M22 57L24 84M78 57L76 84"/>'+
 '<rect x="4" y="49" width="92" height="11" rx="4" fill="url(#bakir)" stroke="#9c4030" stroke-width="2.5"/>'+
 '<path fill="url(#bakir)" stroke="#953830" stroke-width="2" d="M50 52L56 64L70 65L60 75L63 89L50 82L37 89L40 75L30 65L44 64Z"/>'+
 '<path fill="#fff6be" d="M9 11L12 20L20 23L12 25L9 34L6 25L-1 23L6 20ZM87 1L90 8L98 10L90 13L87 20L85 13L78 10L85 8Z"/>','0 0 100 100');
 const district=$('vitrinYerler'),steps=$('vitrinDiz');
 for(const [i,p] of Array.from($('rozetler').children).entries()){
   const n=document.createElement('button');n.className='yuvarlak';n.setAttribute('aria-label',NoelHarita.mahalle[i]);
   n.innerHTML=p.innerHTML;n.onclick=()=>git(5*i,i*5-secili||1);district.append(n);
   steps.append(document.createElement('span'))
 }
 function menu(sahne,bitti){
   if(bitti&&!kazandi){
     kazandi=true;try{localStorage.setItem(key,'1')}catch{}
   }
   btn.hidden=!(sahne==='title'&&kazandi||bitti)
 }
 function ac(){
   if(!kazandi||acik)return;
   if(!sc)hazirla();
   acik=true;v.hidden=false;a.classList.add('sergide');$('dur').inert=true;
   audio.arm();audio.hit('tap');
   git(secili,0);
 }
 function kapat(){
   if(!acik)return;
   acik=false;v.hidden=true;a.classList.remove('sergide');$('dur').inert=false;
   drag=null;swivel.clear();sergi?.birak();sergi=null;
   audio.hit('tap')
 }
 function git(i,d){
   if(!acik)return;
   const n=(15+i)%15; // üç sokağın on beş oyuncağı
   if(sergi&&secili===n){oyna();return}
   if(sergi){swivel.clear();sergi.birak();audio.hit('tap')}
   secili=n;sergi=NoelSergi(n,getToy(n));swivel.add(sergi.root);gecen=elapsed;son=-99;adet=0;yon=0;taraf=Math.sign(d);
   $('vitrinAd').textContent=sergi.ad;
   for(let j=0;j<5;j++){
     const simdi=j===Math.floor(secili/5);
     district.children[j].classList.toggle('secili',simdi);
     district.children[j].setAttribute('aria-pressed',String(simdi));
     steps.children[j].classList.toggle('secili',j===secili%5)
   }
 }
 function oyna(){
   if(!acik||elapsed-son<.32)return;
   son=elapsed;audio.hit('oyun',secili,++adet);
   for(let j=0;j<22;j++){
     const a=(j+Math.random())*TU/22,r=1.15+.2*cos(j*3.2);
     fx.dot(r*sin(a),.42+.59*(j%3),.68*r*cos(a),1.21*sin(a),1.63+Math.random(),.94*cos(a),.92+.34*Math.random(),.074+.068*Math.random(),j%3?[0xffd546,0xfff6be,0xffa02f,0xffe381][j%4]:0x92faff,j%5===0?3:1,2.31)
   }
 }
 // Kaydırmadan hemen sonraki ilk dokunuşta bazı tarayıcılar "click" üretmez.
 // Hedefin üstünde başlayan ve orada biten kalem/parmak hareketini bir kez say.
 let aday=null;const zaman=new WeakMap();
 function dokun(kok){
   kok.addEventListener('pointerdown',e=>{
     const btn=e.target.closest('button');if(!btn||!e.isPrimary||e.pointerType==='mouse')return;
     aday={btn,id:e.pointerId}
   });
   kok.addEventListener('pointercancel',()=>aday=null);
   kok.addEventListener('pointerup',e=>{
     if(!aday||aday.id!==e.pointerId)return;
     const {btn}=aday;aday=null;
     const k=btn.getBoundingClientRect();
     if(e.clientX<k.left-4||e.clientY<k.top-4||e.clientX>k.right+4||e.clientY>k.bottom+4)return;
     zaman.set(btn,performance.now());btn.click()
   });
   kok.addEventListener('click',e=>{
     const btn=e.target.closest('button');
     if(e.isTrusted&&e.detail>0&&btn&&performance.now()-(zaman.get(btn)??-1500)<720){
       e.preventDefault();e.stopImmediatePropagation()
     }
   },true)
 }
 dokun(v);dokun(btn);
 btn.onclick=ac;$('vitrinCik').onclick=kapat;
 $('vitrinSol').onclick=()=>git(secili-1,-1);$('vitrinSag').onclick=()=>git(secili+1,1);
 const canvas=$('vadi');
 canvas.addEventListener('pointerdown',e=>{
   if(!acik||!e.isPrimary)return;
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,t:elapsed,old:yon};canvas.setPointerCapture(e.pointerId)
 });
 canvas.addEventListener('pointermove',e=>{
   if(acik&&drag&&e.pointerId===drag.id)yon=drag.old+6.81*(e.clientX-drag.x)/innerWidth
 });
 canvas.addEventListener('pointerup',e=>{
   if(!acik||!drag||e.pointerId!==drag.id)return;
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   if(abs(dx)>min(94,innerWidth*.127)&&abs(dy)<abs(dx)*.8&&elapsed-drag.t<.49){
     let dir=dx<0?1:-1;git(secili+dir,dir)
   }else if(Math.hypot(dx,dy)<19)oyna();
   drag=null
 });
 canvas.addEventListener('pointercancel',()=>drag=null);
 function tus(key){
   if(key==='Escape'||key==='Backspace')kapat();
   else if(key==='ArrowRight')git(secili+1,1);
   else if(key==='ArrowLeft')git(secili-1,-1);
   else if(key===' '||key==='Enter')oyna();else return false;
   return true
 }
 function hazirla(){
   sc=new T.Scene();cam=new T.PerspectiveCamera(18,1,.19,70);
   const rg=seed(761128),alt=0x7e1337,red=0xcd1640,teal=0x007582,gold=0xfab34c,ice=0xd4fcff;
   const bg=canvasTexture(768,768,(ctx,w,h)=>{
     const v=ctx.createRadialGradient(w*.5,h*.535,0,w*.5,h*.53,h*.708);
     for(let [p,k] of [[0,'#f9e59a'],[.186,'#76cee7'],[.385,'#4472bc'],[.63,'#273f90'],[.82,'#26295f'],[1,'#110e3c']])v.addColorStop(p,k);
     ctx.fillStyle=v;ctx.fillRect(0,0,w,h);
     ctx.save();ctx.translate(w*.5,h*.535);
     const ray=ctx.createLinearGradient(0,0,0,-h*.66);
     ray.addColorStop(0,'#fffcdb40');ray.addColorStop(.8,'#c0eafb0a');ray.addColorStop(1,'#fff0');
     ctx.fillStyle=ray;
     for(let i=0;i<36;i++){
        ctx.rotate(Math.PI/18);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-13,-h*.56);ctx.lineTo(29,-h*.56);ctx.fill()
     }
     ctx.restore();
     for(let j=0;j<285;j++){
       let x=rg()*w,y=rg()*h,r=rg()**3*9+.47;
       ctx.fillStyle=['#f6d69a4f','#ffcca640','#a0f4fa40','#cba3ff24'][j%4];ctx.beginPath();ctx.arc(x,y,r,0,TU);ctx.fill()
     }
   });sc.background=bg;
   const hemi=new T.HemisphereLight(0xfff3ed,0xaf99db,1.52),
     top=new T.DirectionalLight(0xffe4c2,1.98),back=new T.DirectionalLight(0x9de7ff,1.76);
   top.position.set(-3.7,6,3.41);back.position.set(4,4,-6);sc.add(hemi,top,back);
   top.castShadow=true;top.shadow.mapSize.set(768,768);top.shadow.normalBias=.018;top.shadow.bias=-.00068;
   Object.assign(top.shadow.camera,{near:.72,far:14,left:-2.67,right:2.67,top:2.67,bottom:-2.67});top.shadow.camera.updateProjectionMatrix();
   cember=group(sc);platform=group(cember);swivel=group(sc);board=group(cember);
   const disk=(c,y,rt,rb,h,style='')=>mesh(platform,new T.CylinderGeometry(rt,rb,h,80),c,0,y,0,1,1,1,style);
   disk(alt,-.313,1.61,1.67,.122);
   disk(gold,-.30,1.644,1.735,.086,'foil');
   disk(red,-.178,1.643,1.637,.205);
   disk(0x840c2e,-.083,1.69,1.634,.047);
   disk(gold,-.057,1.73,1.676,.048,'foil');
   disk(0xffed9a,-.035,1.702,1.73,.023,'light');
   disk(ice,-.017,1.59,1.624,.052);
   disk(0xf4fbff,.009,1.55,1.59,.008);
   for(let i=0;i<60;i++){
     const q=i*TU/60,g=group(board,1.642*sin(q),-.178,1.642*cos(q));g.rotation.y=q;
     if(i%3===0){
       star(g,gold,0,0,.006,.092,'foil');
       star(g,0xfffeb9,0,0,.015,.067)
     }else ball(g,0xffeaab,0,0,.005,.019,.019,.014,'light')
   }
   bake(platform,{cast:false,receive:true});bake(board,{cast:false,receive:false});
   taban=patch(cember,0x404b9e,0,.017,0,2.69,1.82,.62);
   halo=light(sc,0xffdea4,0,1.02,-.93,4.1,.557);
   fx=NoelParilti(sc);
   susler=[];
   const renk=[0xffd54e,0xff5795,0x55ffee,0xffac3e,0xf282ff,0xafffff];
   for(let i=0;i<32;i++){
     const u=rg()*.52+.27,z=-1.91-rg()*2.3;
     const obj=star(sc,renk[i%6],(i%2?-1:1)*(2+rg()*3.52),-1.4+rg()*5.94,z,.04+.067*(i%4===0));
     susler.push({obj,y:obj.position.y,u,p:rg()*TU,r:obj.scale.x})
   }
   // Dizili çam dalları, parlak süsler ve kurdeleli iki köşe
   for(let d of [-1,1]){
     const ag=group(sc,d*4.016,-1.07,-.86);camlar.push(ag);
     const cicek=group(ag),teller=[];
     for(let i=0;i<5;i++){
       const z=-.08*i,h=1.51+i*.706,r=1.48-.203*i;
       const base=group(ag,0,h,z);
       for(let j=0;j<14;j++){
         const b=j*TU/14,l=group(base,.66*r*cos(b),0,.66*r*sin(b));l.rotation.y=-b;
         const leaf=ball(l,i%2?0x075657:0x066664,0,.21,0,.711*r,.30,.331*r);
         leaf.rotation.z=-.591;
         const cap=ball(l,0xa3ebff,.042,.42,0,.667*r,.184,.298*r);
         cap.rotation.z=-.584;
         if(j<8){
           const w=.668*r,rad=.66*r+w,ink=renk[(j+3*i+(d>0?1:0))%6];
           const y=.055-.327*r-.048*cos(j*4.73+.36*i),p=V(rad*cos(b),h+y+.123,z+rad*sin(b));
           if(j>0){
             const old=teller.at(-1);
             let mid=V().lerpVectors(old,p,.5);mid.y-=.093;mid.z+=.023;
             Kar.ribbon(ag,0xffc869,[old,mid,p],.014,'foil',6,5)
           }
           teller.push(p);
           stick(l,gold,w-.179,.206-.278*r,0,w,y+.123,0,.018);
           stick(l,gold,w,y+.123,0,w,y+.04,0,.012);
           Kar.cylinder(l,gold,w,y+.081,0,.032,.038,.045,8,'foil');
           ball(l,ink,w,y,0,.087,.087,.087,'light');
           ball(l,0xfffcde,w+.072*cos(b)*(d>0?-1:1),y+.035,.064*cos(b),.017,.018,.018,'light');
           if((i+j)%2===0||j===0||j===7){
              const p=V(rad*cos(b),h+y,z+rad*sin(b)+.079);
              cicek.userData[j+'_'+i]={p,ink}
           }
         }
       }
     }
     star(ag,gold,0,4.919,-.3,.302);
     bake(ag,{cast:false,receive:false});ag.rotation.z=d*.061;
     for(const {p,ink} of Object.values(cicek.userData)){let ob=light(ag,ink,p.x,p.y,p.z,.69,.59);ampul.push({ob,duz:rg()*TU})}
   }
 }
 function tick(delta){
   elapsed+=delta;const t=elapsed-gecen,q=elapsed-son,ya=s(0,.37,t),c=sin(PI*s(0,.61,q)),u=elapsed;
   if(!drag)yon*=exp(-3.95*delta);
   swivel.rotation.y=yon-.65*taraf*(1-ya);
   swivel.position.set(taraf*1.13*(1-ya)**2,.014+.069*sin(PI*ya),0);
   swivel.scale.setScalar((.44+ya*.56+.077*sin(PI*ya))*(1+.025*c));
   board.rotation.y=.128*sin(u*.55)+.6*ya*taraf;
   halo.material.opacity=.55+.26*c+.061*sin(u*3.67);taban.material.opacity=.49+.13*ya;
   sergi.tick(t,q<=3?q:-1);
   for(let {ob,duz} of ampul)ob.material.opacity=.43+.235*sin(u*2.84+duz)+c*.37;
   for(let {obj,y,u:r,p,r:h} of susler){
     obj.position.y=y+.109*sin(u*r+p);obj.rotation.z=.382*sin(u*1.29+p);
     obj.scale.setScalar(h*(1+.53*sin(u*3.03+p)))
   }
   fx.basla(delta);fx.tick(delta,innerHeight*min(1.5,devicePixelRatio))
 }
 function paint(r){
   const asp=innerWidth/innerHeight;
   if(eskiA!==asp){
     eskiA=asp;cam.aspect=asp;cam.fov=asp<.965?2*Math.atan(Math.tan(19.37*PI/360)*.965/asp)*180/PI:19.37;
     cam.position.set(0,1.157+16.4*sin(.1275),16.4*cos(.1275));cam.lookAt(0,1.157,0);cam.updateProjectionMatrix();
     for(let [i,g] of camlar.entries())g.position.x=(i===0?-1:1)*max(3.84,asp*2.194+1.147)
   }
   r.render(sc,cam)
 }
 return {menu,kapat,ac,tus,tick,paint,oyna,get aktif(){return secili},get acik(){return acik}}
};
