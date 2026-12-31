/* Özgün müzik, efekt ve Türkçe Noel Baba. file: ile açılınca da çalışır.
   Uzun parçalar bölüm yaklaşırken alınır. Eski sokağın PCM kaydı tutulmaz. */
'use strict';
window.NoelSes=function(){
 const {s,clamp,seed,TU}=Kar,{min,max,exp,sin,PI,abs}=Math,r=seed(553422);
 const besteler=['cam','kakao','buz','tren','ucus','hediye'],banka=window.NoelSesBank||(window.NoelSesBank={});
 const kod=new Map(),url=new Map(),kayit=new Map(),caliyor=new Set(),deneme=location.search.includes("deneme"),iz=[];
 let ac,master,fon,anlat,efekt,pulse,kompresor,rush,izgara,gidiyor=null,sonSes=null,istek='',next='',epoch=0,faz='',once=0,nel=0,atla=false,hidden=false,kilit=false,canlar=0,geziSoz='',konusma=0;
 let aktif=true;try{aktif=localStorage.getItem('fezan.kis.ses')!=='kapali'}catch{}
 const sessiz=/[?&]sessiz/.test(location.search);if(sessiz)aktif=false;
 function log(str){if(deneme){if(iz.length>256)iz.shift();iz.push([+(ac?.currentTime||0).toFixed(2),str])}}
 function line(src,now,to,target=.068){if(!ac||!src)return;src.cancelScheduledValues(now);src.setTargetAtTime(to,now,target)}
 function gain(parent,value=1){let o=ac.createGain();o.gain.value=value;o.connect(parent);return o}
 function arm(){
  if(!ac){
   try{
    const ctor=window.AudioContext||window.webkitAudioContext;if(!ctor)return;
    ac=new ctor({latencyHint:'interactive'});
    kompresor=ac.createDynamicsCompressor();kompresor.threshold.value=-6;kompresor.ratio.value=5;kompresor.knee.value=7;kompresor.attack.value=.0046;kompresor.release.value=.18;
    kompresor.connect(ac.destination);
    master=gain(kompresor,aktif?1:0);fon=gain(master,.77);anlat=gain(master,.93);efekt=gain(master,.76);
    pulse=ac.createBuffer(1,Math.ceil(ac.sampleRate*1.07),ac.sampleRate);const arr=pulse.getChannelData(0);
    for(let i=0;i<arr.length;i++)arr[i]=r()*2-1;
    let primer=ac.createBufferSource();primer.buffer=ac.createBuffer(1,128,ac.sampleRate);primer.connect(master);primer.start();
    for(let [pack,syllables] of [['baba',['merhaba','gel','dagit','sira','uc','dokun','isabet1','isabet2','isabet3','isabet4','can','sokak2','balkon','zipla','sokak3','kayan','gezi1','gezi2','gezi3','eve','yetis1','yetis2','kar1','hizli1','bitti','senin','yil',...['efe','deniz','zeynep','yaz','ozgur','mercan','gun','ruya'].flatMap(a=>[a+'_1',a+'_2'])]],['seslik',['duduk','minti','perde','su']],['ufak',['kos','kagit','savrul','tut','kapak','pop']]]){
     script(pack).then(()=>syllables.forEach(n=>void decode(n).catch(no))).catch(no)
    }
    log('ses hazır')
   }catch(e){no(e);return}
  }
  if(!hidden&&ac.state!=='running')ac.resume().catch(no)
 }
 function no(e){if(deneme)console.warn('ses',e?.message||String(e))}
 function script(n){
   if(url.has(n))return url.get(n);
   if(banka[n])return Promise.resolve();
   let x=new Promise((ok,bad)=>{
    const el=document.createElement('script');el.src="ses/"+n+".js";el.async=true;
    el.onload=()=>{el.remove();ok()};el.onerror=()=>{url.delete(n);el.remove();bad(new Error(n+' yüklenemedi'))};
    document.head.appendChild(el)
   });url.set(n,x);return x
 }
 function decode(name){
   if(kayit.has(name))return Promise.resolve(kayit.get(name));
   if(kod.has(name))return kod.get(name);
   const work=(async()=>{
      if(!banka[name])await script(name);
      if(!ac)return null;
      if(!banka[name])throw Error(name+' kaydı bulunamadı');
      const raw=atob(banka[name].b),arr=new Uint8Array(raw.length);
      for(let j=0;j<arr.length;j++)arr[j]=raw.charCodeAt(j);
      const buffer=await new Promise((ok,bad)=>ac.decodeAudioData(arr.buffer,ok,bad));
      kayit.set(name,buffer);log('açık '+name);return buffer
   })().finally(()=>kod.delete(name));
   kod.set(name,work);return work
 }
 function source(name,bus,vol,when=0,rate=1,loop=false,fade=.006,offset=0,len=0){
   if(!ac||!kayit.has(name))return;
   let src=ac.createBufferSource(),node=gain(bus,0),start=ac.currentTime+when;
   src.buffer=kayit.get(name);src.playbackRate.value=rate;src.loop=loop;src.connect(node);
   node.gain.setValueAtTime(0,start);node.gain.linearRampToValueAtTime(vol,start+fade);
   if(loop){src.loopStart=.105;src.loopEnd=src.buffer.duration-.186}
   if(len>0){const end=start+len/rate;node.gain.setValueAtTime(vol,start+len/rate*.55);node.gain.linearRampToValueAtTime(0,end);src.start(start,offset,len)}else src.start(start,offset);
   const ch={src,node,name,end:start+(src.buffer.duration-offset)/rate,stop(tail=.1){
     if(ch.halt)return;
     ch.halt=true;const now=ac.currentTime;
     if(!tail)src.stop(now);
     else{
       const val=node.gain.value;
       node.gain.cancelScheduledValues(now);node.gain.setValueAtTime(val,now);node.gain.linearRampToValueAtTime(0,now+tail);
       src.stop(now+tail+.03)
     }
   }};
   caliyor.add(ch);src.onended=()=>{caliyor.delete(ch);node.disconnect();src.disconnect();if(ch===gidiyor)gidiyor=null};
   log('çal '+name);return ch
 }
 function sound(name,vol=.8,rate=1,delay=0){if(!ac||!aktif||hidden)return;source(name,efekt,vol,delay,rate)}
 function talk(name){
   if(!ac||!aktif||hidden||!kayit.has(name))return false;
   if(sonSes)sonSes.stop(.067);
   sonSes=source(name,anlat,1,.023);konusma=sonSes.end-.14;
   line(fon.gain,ac.currentTime,.31,.035);line(efekt.gain,ac.currentTime,.46,.035);
   return true
 }
 function release(){
   for(let n of [...besteler,'yildiz'])if(n!==istek&&n!==next&&n!==gidiyor?.name)kayit.delete(n)
 }
 function early(n){
   if(!ac||!n||n===next)return;
   next=n;decode(n).then(release).catch(no)
 }
 async function play(n,volume=.93,fade=1.08,forced=false){
   if(!ac||!n||n===istek&&!forced)return;
   istek=n;if(n===next)next='';let id=++epoch;
   try{
    const rec=await decode(n);
    if(!rec||istek!==n||id!==epoch)return;
    if(gidiyor)gidiyor.stop(fade);
    gidiyor=source(n,fon,volume,.015,1,false,fade);release()
   }catch(e){no(e)}
 }
 function ring(fr,dur=.45,str=.082,at=0,ratio=1.014,metal=.25){
   if(!ac||!aktif||hidden)return;
   const t=ac.currentTime+at;
   for(let i=0;i<3;i++){
     let o=ac.createOscillator(),g=gain(efekt,0),k=i===0?1:i===1?2.038:3.96;
     let part=dur*[1,.68,.31][i],a=str*(i===0?1:i===1?metal:.095);
     o.frequency.setValueAtTime(fr*k*ratio,t);o.frequency.exponentialRampToValueAtTime(max(33,fr*k),t+.061);
     g.gain.setValueAtTime(.00001,t);g.gain.exponentialRampToValueAtTime(a,t+.006);
     g.gain.exponentialRampToValueAtTime(.00001,t+part);
     o.connect(g);o.onended=()=>{o.disconnect();g.disconnect()};o.start(t);o.stop(t+part+.02)
   }
 }
 function sweep(high,low,len=.28,vol=.1,delay=0,q=.6){
   if(!ac||!aktif||hidden)return;
   const t=ac.currentTime+delay,f=ac.createBiquadFilter(),g=gain(efekt,0),src=ac.createBufferSource();
   f.type="bandpass";f.Q.value=q;f.frequency.setValueAtTime(high,t);f.frequency.exponentialRampToValueAtTime(low,t+len*.88);
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+len*.24);g.gain.exponentialRampToValueAtTime(.0001,t+len);
   src.buffer=pulse;src.connect(f);f.connect(g);src.onended=()=>{src.disconnect();g.disconnect();f.disconnect()};
   src.start(t,r()*.103);src.stop(t+len)
 }
 function glint(n=5,p=.066,offset=0){
   if(!ac||!aktif||hidden)return;
   for(let j=0;j<n;j++)ring(1196+(j%4)*172+r()*52,.28+r()*.53,p*(.55+r()*.43),offset+.069*j+r()*.04,1.064)
 }
 // Küçük mekanik oyuncaklar. Zamanlar modeldeki yay, flaş ve tekerle eşlenir.
 function voice(a,b,len,mag,ofs=0,kind="sine",attack=.023){
    const src=ac.createOscillator(),out=gain(efekt,0),now=ac.currentTime+ofs;
    src.type=kind;
    src.frequency.setValueAtTime(a,now);src.frequency.exponentialRampToValueAtTime(b,now+len*.86);
    out.gain.setValueAtTime(.00001,now);out.gain.linearRampToValueAtTime(mag,now+attack);
    out.gain.setTargetAtTime(.00001,now+.64*len,.08*len);out.gain.linearRampToValueAtTime(.00001,now+len);
    src.connect(out);src.onended=()=>{src.disconnect();out.disconnect()};src.start(now);src.stop(now+len+.014)
 }
 let sonOyuncak=-1,sonOyunAn=-55;
 function sesVer(i,touch){
    let t=ac.currentTime;
    if(!touch&&sonOyuncak===i&&t-sonOyunAn<.83)return;
    sonOyuncak=i;sonOyunAn=t;
    if(!touch){
      ring(712+i%4*51,.65,.082,0,1.042,.39);
      if(i===19)sound('perde',.39,1.02);
      if(i===6)sound('duduk',.42,.87);
      if(i===5||i===15)voice(274,129,.295,.051,.09,'triangle');
      if(i===12||i===20)sound('su',.295,1.33);
      return
    }
    const honk=(a,b,start=0)=>{voice(a,b,.14,.105,start,'triangle');voice(a*2,b*2,.12,.039,start+.009);sweep(839,2194,.188,.067,start)};
    const wind=(n,base,pace)=>{for(let j=0;j<n;j++){const a=base*(1+j*.097);sweep(a,a*.35,.14,.132,.044+j*pace,1.52);ring(a*.26,.12,.042,.047+j*pace,1.19,.23)}};
    const skip=(f,z,at)=>{voice(f,z,.155,.146,at);voice(f*2,z*1.95,.134,.043,at)};
    switch(i){
      case 0:honk(464,879,.033);honk(670,457,.284);break;
      case 1:voice(116,324,.392,.083,.018,'triangle');voice(324,117,.25,.073,.376,'triangle');sweep(1214,341,.39,.132,.219);sweep(721,1667,.23,.15,.101);break;
      case 2:skip(461,158,.135);skip(559,190,.485);break;
      case 3:sound('kagit',.42,2.1);glint(5,.058,.125);break;
      case 4:wind(7,682,.088);voice(168,333,.276,.069,.022,'triangle');voice(333,130,.37,.067,.269,'triangle');break;
      case 5:voice(452,228,.164,.078,.01,'triangle');voice(142,288,.382,.114,.119,'triangle');voice(166,345,.31,.048,.176);sweep(928,458,.29,.137,.153);break;
      case 6:for(let j=0;j<3;j++)sweep(2930,309,.182,.222,.045+j*.19);sound('minti',.79,.814,.008);break;
      case 7:for(let j=0;j<7;j++){
        const f=493.88*Math.pow(2,[0,1,3,5,6,8,10][j]/12),at=.088*j+.044;
        ring(f,.73,.084,at,1.001,.29);ring(f*.5,.81,.08,at,1.002,.33);sweep(812,246,.063,.093,at)
      }break;
      case 8:voice(141,1046,.56,.079,0,'triangle',.053);sweep(116,3858,.747,.238,0,1.04);glint(2,.061,.538);break;
      case 9:ring(880,1.02,.092,0,1.018,.37);glint(4,.058,.23);break;
      case 10:for(let j of [0,.144,.361,.493]){ring(158,.19,.149,j,1.52,.28);ring(397,.113,.083,j+.027,1.171,.35);sweep(1600,319,.109,.089,j)}break;
      case 11:voice(588,739,.107,.088,.045,'triangle');voice(737,526,.141,.09,.181,'triangle');ring(1380,.409,.059,.338);break;
      case 12:sound('su',.65,1.18);voice(258,269,.384,.067,.094,'triangle');break;
      case 13:sweep(1830,5720,.24,.215,.039,2);sweep(4443,1184,.25,.186,.29,2);honk(634,372,.458);break;
      case 14:wind(9,832,.076);sweep(180,894,.615,.125);break;
      case 15:for(let j of [.01,.21,.423]){sweep(1402,210,.21,.231,j,1.44);voice(183,95,.17,.08,j)}break;
      case 16:sweep(378,2057,.54,.211);wind(4,1200,.112);break;
      case 17:ring(614,.81,.123,.056,1.028,.53);ring(929,.787,.09,.309,1.02,.68);break;
      case 18:voice(471,810,.226,.081,.024,'triangle');voice(815,386,.31,.079,.243,'triangle');sweep(780,3164,.23,.061,.139);break;
      case 19:sound('perde',.85,1.1,.022);sweep(826,3501,.243,.123,.156,2);source('kagit',efekt,.56,.179,1.68,false,.028,.78,.665);break;
      case 20:sound('su',.86,1.2,.013);skip(337,1049,.135);skip(397,1210,.36);break;
      case 21:for(let j=0;j<6;j++){const u=.052+.117*j+.004*j*j;ring(j%2?188:228,.201,j===5?.235:.154,u,1.592,.25);sweep(1268,454,.082,.112,u)}break;
      case 22:honk(569,585,.075);honk(439,453,.306);ring(1452,.32,.046,.128);break;
      case 23:honk(763,997,.092);sweep(607,4741,.36,.16,.16);glint(5,.04,.32);break;
      case 24:source('kos',efekt,.537,.006,1.5,false,.022,.117,1.2);ring(773,.73,.086,.09);glint(5,.042,.326);break;
    }
 }
 function hit(type,i=0,v=1){
   if(!ac||!aktif||hidden)return;
   log(type+' '+i);
   if(type==='gonder'){
    sweep(447,2176,.383,.135);glint(3,.04,0);
   }else if(type==='meydan'){
    const p=v?.95:.47;
    if(i===0){sweep(1712,312,.75,.17*p);for(let j=0;j<4;j++)ring(740+j*142,.45,.07*p,.13*j,1.021)}
    if(i===1){for(let j=0;j<4;j++){voice(496+j*51,1291-j*55,.136,.111*p,j*.126);ring(1493,.32,.022*p,.14*j)}}
    if(i===2){sweep(355,1277,.79,.11*p);for(let j=0;j<3;j++){voice(978,1687-j*75,.162,.043*p,j*.233);voice(1680-j*75,771,.26,.043*p,.126+j*.233)}}
    if(i===3){for(let j=0;j<4;j++){voice(75,31,.102,.085*p,j*.17,'triangle');sweep(1900,680,.075,.12*p,j*.17)}glint(5,.045*p,.16)}
    if(i===4){ring(593,1.36,.117*p,.02,1.026,.52);ring(886,1.56,.103*p,.279,1.014,.59);glint(4,.055*p,.37)}
   }else if(type==='yildiz'){const f=[523,587,659,784,880,1047,1175,1319,1568,1760,2093,2349][i];ring(f,.42,.085,0,1.004,.3);ring(f*2,.22,.03,.03,1.01)}
   else if(type==='nota'){
     // Çan yolu: müzik geri çekilir, ezgiyi çanlar çalar.
     ring(i*2,1.5,.17,0,1.002,.5);ring(i,1.1,.09,0,1.001,.3);ring(i*4,.5,.03,.01,1.004,.4);
     if(!canlar)line(fon.gain,ac.currentTime,.12,.12);canlar=ac.currentTime+1.7
   }
   else if(type==='zip'){voice(190,820,.42,.2,0,'triangle');voice(380,1500,.36,.07,.03);sweep(i?900:300,i?5200:2400,.7,i?.3:.12);glint(6,.05,.2)}
   else if(type==='puf'){sweep(1900,240,.42,i?.3:.2);sweep(700,160,.3,.16,.03);if(i)voice(320,140,.3,.07,.05,'triangle')}
   else if(type==='isabet'){sound('pop',.6,1.1);[659,784,988,1319].forEach((f,j)=>ring(f,.7,.085,.075*j,1.004,.32));glint(4,.045,.25)}
   else if(type==='yakala'){sound('tut',.6,1.1);ring(659,.5,.08);ring(880,.5,.07,.1)}
   else if(type==='sonuc'){ring([659,831,1047][i],1.1,.13,0,1.01,.4);glint(3,.05,.08)}
   else if(type==='bes'){sweep(2922,525,.084,.46);sweep(1484,316,.096,.25,.014);ring(225,.13,.072,.015,1.88);ring(1382,.49,.083,.067,1.168,.16)}
   else if(type==='bell'){
    if(i===0){ring(v%2?887:664,1.67,.16,0,1.022,.67);ring(v%2?896:671,1.33,.061,.024,1.02,.49);source('kos',efekt,.31,.012,1.56,false,.013,.053,.48)}
    if(i===1){ring(382,.46,.17,0,1.59);ring(658,.28,.113,.129,1.7);glint(2,.049,.28)}
    if(i===2){sweep(443,4607,.71,.18);ring(1127,.99,.087);glint(5,.064)}
    if(i===3){source('duduk',efekt,.52,0,.79,false,.025,.103,.269);sweep(200,889,.747,.191);for(let hz of [503,654]){ring(hz,.292,.077,.071,.846,.32);ring(hz*1.1,.457,.088,.269,.861,.41)}glint(2,.031,.56)}
   }else if(type==='tap'){ring(657,.3,.093,.005,1.466);ring(976,.37,.069,.046,1.16)}
   else if(type==='lift'){sweep(250,2265,.693,.156);glint(5,.067,.129)}
   else if(type==='land'){sweep(4710,286,.42,.24);ring(133,.311,.14,.065,1.44);glint(2,.03,.12)}
   else if(type==='open'){sound('kapak',.69,.981+.087*r());sound('pop',.68,1.04+.13*r(),.241);glint(4,.057,.136)}
   else if(type==='fire'){sweep(3430,178,.61,.161);glint(6,.041,.223)}
   else if(type==='pet'){ring([812,734,639,900,520,726][i%6],.59,.097,.017,1.84);glint(2,.05,.119)}
   else if(type==='oyun'){sesVer(i,true)}
   else if(type==='toy'){sesVer(i,false)}
 }
 // Final: kutlamada çanlar Jingle Bells nakaratını baştan sona çalar.
 function sarki(){
  if(!ac||!aktif||hidden)return;
  const n='E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 F1 F1 F1.5 F.5 F1 E1 E1 E1 G1 G1 F1 D1 c4',f={C:523.3,D:587.3,E:659.3,F:698.5,G:784,c:1046.5},v=.29;let p=.1;
  for(const x of n.split(' ')){const h=f[x[0]],u=+x.slice(1);ring(h*2,1.3,.12,p,1.002,.45);ring(h,1.1,.1,p,1.001,.3);if(u>=1)sweep(5200,3900,.09,.05,p,2);p+=u*v}
  for(const [i,b] of [0,1,2,3,4,5,6,7].entries())ring([261.6,261.6,261.6,261.6,349.2,261.6,392,261.6][i],1,.07,.1+b*4*v,1.001,.2);
  line(fon.gain,ac.currentTime,.1,.15);canlar=ac.currentTime+p
 }
 function change(name,i){
   faz=name;once=-.1;nel=0;atla=false;
   if(!ac)return;
   if(name==='title'){stop();faz='title';return}
   if(name==='intro'){
     play('yildiz',.857,.5,true);early('cam')
   }
   if(name==='surus'){const d=Math.floor(i/5);play(besteler[d]);early(besteler[d+1]);glint(4,.049)}
   if(name==='approach'){
    let ix=Math.floor(i/5);play(besteler[ix]);
    if(i%5>=3)early(besteler[ix+1]);
    if(i%5===0&&i>0)glint(4,.049);
   }
   if(name==='square')play(besteler[Math.floor(i/5)]);
   if(name==='festival'){play(besteler[(i+1)/5]);hit('lift');geziSoz=['gezi1','gezi2','gezi3'][(i+1)/5-1]}
   if(name==='final'){play('hediye',.866,1.54);hit('lift')}
 }
 function tick(name,t,idx,speed,fly,motion,armed){
   if(!ac||name==='title'||hidden)return;
   if(name!==faz)change(name,idx);
   let now=ac.currentTime;
   const beat=tm=>once<tm&&t>=tm;
   let speak=now<konusma;
   if(!speak&&konusma!==0){line(fon.gain,now,.786,.18);line(efekt.gain,now,.76,.166);konusma=0}
   if(!rush&&kayit.has('kos'))rush=source('kos',efekt,0,0,1,true);
   if(rush&&Math.abs(now-(rush.update||0))>.056){
     rush.update=now;line(rush.node.gain,now,min(1,speed/3.4)*(.48-fly*.243),.124);
     line(rush.src.playbackRate,now,.77+min(.39,speed*.057),.18)
   }
   if(istek&&gidiyor&&gidiyor.end-now<1.96&&istek===gidiyor.name&&name!=='final')play(istek,.88,1.55,true);
   if(canlar&&now>canlar){canlar=0;if(!speak)line(fon.gain,now,.786,.4)}
   if(name==='festival'&&geziSoz&&beat(1.3)){talk(geziSoz);geziSoz=''}
   if(name==='intro'){
    if(beat(.35))hit('tap');
    if(beat(1.42))hit('lift');
    if(beat(1.59))talk('merhaba');
    if(beat(4.36))hit('land');
    if(beat(4.788))talk('gel');
    if(beat(6.874)&&motion>6.9)talk('dagit');
    if(beat(10.43)&&motion>9.21)talk('sira');
    if(beat(motion+.17))hit('lift');
    if(beat(motion+1.438))hit('land')
   }
   if(name==='approach'){
    if(beat(2.11))sound('kagit',.492,1.56);
    if(beat(2.78))ring(1321,.48,.055);
    if(!armed&&idx===0&&beat(5.55))talk('dokun')
   }
   if(name==='drop'){
    if(beat(.24)){sound('savrul',.55);sweep(314,2207,.49,.09);glint(6,.047,.1)}
    if(beat(1.46)){sound('tut',.66,1.18);ring(423,.45,.085,.029,1.57)}
    if(beat(1.884))hit('open');
    if(beat(2.86))hit('toy',idx);
   }
   if(name==='final'){
    if(beat(7.53))hit('land');
    if(beat(9.49)||beat(10.14))sweep(2862,345,.42,.11);
    if(beat(11.96))talk('bitti');
    if(beat(13.13))hit('lift');
    if(beat(14.83))talk('senin');
    if(motion>0){
     if(!atla){hit('open');atla=true}
     if(nel<1.33&&motion>=1.33)glint(11,.05);
     if(nel<10.66&&motion>=10.66)talk('yil');
     if(nel<12.6&&motion>=12.6)sarki();
     if(nel<6.3&&motion>6.3||nel<9.62&&motion>9.62)hit('fire');
     nel=motion
    }
   }
   once=t
 }
 function pause(on){
   hidden=on;
   if(!ac)return;
   if(on){if(ac.state==='running')ac.suspend().catch(no)}
   else arm()
 }
 function stop(){
   ++epoch;sonSes=rush=gidiyor=null;istek=next='';konusma=0;once=0;faz='';atla=false;
   if(ac){
    for(let ch of caliyor)ch.stop(.132);
    line(fon.gain,ac.currentTime,.786,.04);line(efekt.gain,ac.currentTime,.76,.05)
   }
   release()
 }
 function set(val){
   aktif=val&&!sessiz;if(!sessiz)try{localStorage.setItem('fezan.kis.ses',val?'acik':'kapali')}catch{}
   if(ac)line(master.gain,ac.currentTime,aktif?1:0,.017)
 }
 function pre(){
   for(let g of ['baba','ufak','seslik','yildiz'])script(g).catch(no)
 }
 return {arm,pre,set,pause,stop,tick,hit,talk,get active(){return aktif},get speaking(){return ac&&aktif&&ac.currentTime<konusma},get qa(){return deneme?{ac,kompresor,iz,master,kayit}:null}}
};
