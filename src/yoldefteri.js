/* Harita gerektirmeden o anki sokağın ve paketin hatırlanması.
   Yalnız bu cihazda, bu oyunun sayısı. Başkasının kaydına dokunmaz. */
'use strict';
window.NoelDefter=function(){
 const key='fezan.kis.yol.1', $=x=>document.getElementById(x);
 let bilgi=null,sor=false;
 function al(){
   try{
     const r=JSON.parse(localStorage.getItem(key));
     if(r&&Number.isInteger(r.n)&&r.n>=1&&r.n<=25){
       bilgi={n:r.n,ara:!!r.ara&&(r.n%5===0||r.n%5===2)}
     }
   }catch{}
 }
 al();
 function yaz(n,ara=false){
   if(n&&n===bilgi?.n&&ara===bilgi.ara)return;
   bilgi=n?{n,ara}:null;
   try{
    if(n)localStorage.setItem(key,JSON.stringify(bilgi));
    else localStorage.removeItem(key)
   }catch{}
 }
 function baslik(){
   const btn=$('basla');
   $('ilk').hidden=!bilgi;
   $('basmetin').textContent=bilgi?'Devam et':'Başla';
   btn.setAttribute('aria-label',bilgi?'Kaldığın yerden devam et':'Oyuna başla')
 }
 const ciz=(icerik)=>'<svg viewBox="0 0 56 56" aria-hidden="true" fill="#fff9d3" stroke-linejoin="round" stroke-linecap="round">'+icerik+'</svg>';
 const path=(d,c,w=3)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none"/>';
 const tekrar=ciz(path('M11 20A19 19 0 1 1 10 34M9 7L8 23L23 24','#fffbd9',6));
 $('ilk').innerHTML=tekrar;
 const yerles=(ad,svg)=>{$(ad).querySelector('.simge').innerHTML=svg};
 for(const id of ['tekrar','evet'])yerles(id,tekrar);
 yerles('don',ciz('<path d="M9 27L28 9L47 27V48Q47 51 44 51H34V35H23V51H12Q9 51 9 48Z"/>'+path('M4 27L28 5L52 27','#ffda68',6)));
 yerles('devam',ciz('<path d="M9 10Q9 1 18 6L50 24Q57 28 50 33L17 51Q9 55 9 46Z"/>'));
 yerles('hayir',ciz(path('M12 12L44 44M12 44L44 12','#fff9da',8)));
 const puppets=[
   '<path fill="#df3960" d="M8 43H48L38 32H45L36 23H41L28 5L15 23H20L11 32H18Z" stroke="#67efd0" stroke-width="3"/><path d="M24 50V43H32V50" fill="#ffd461"/><path d="M28 1L31 7L38 8L33 13L34 20L28 17L22 20L23 13L18 8L25 7Z" fill="#ffe268"/>'+path('M18 29Q28 35 39 27','#ffedbd',2.5)+'<circle cx="27" cy="25" r="2.7" fill="#fff"/><circle cx="21" cy="37" r="2.5" fill="#ffd649"/><circle cx="33" cy="36" r="2.4" fill="#fbf4f1"/>',
   '<g transform="rotate(28 28 29)"><circle cx="28" cy="22" r="18" fill="#fa4b5f" stroke="#fff0b2" stroke-width="3"/>'+path('M28 42V51','#ffecaf',6)+Array.from({length:5},(_,i)=>'<path d="M28 22Q19 16 28 5Q32 6 36 8Q22 11 28 22" transform="rotate('+(i*72)+' 28 22)" />').join('')+'</g>',
   '<path d="M5 35H50L44 45Q28 52 13 45Z" fill="#f93c61"/><path d="M25 4L8 32H25Z"/><path d="M29 6V32H46Z" fill="#ffce42"/>'+path('M8 50Q16 55 24 50Q32 55 40 50Q44 53 49 50','#5beefb',3),
   '<path fill="#ff3e60" d="M6 13H28V37H6Z"/><path fill="#ffc23a" d="M27 26H47V39H27ZM34 24V12H44V24Z"/><path d="M9 16H23V28H9ZM31 10H47V14H31Z"/>'+path('M6 12H30M4 38H50','#92efee',5)+'<circle cx="16" cy="43" r="8" fill="#243063" stroke="#ffe354" stroke-width="3"/><circle cx="39" cy="44" r="6" fill="#243063" stroke="#ffe354" stroke-width="3"/>',
   '<path fill="#ff2d58" stroke="#ffde65" stroke-width="3.2" d="M28 50C-12 24 11-4 28 16C45-4 68 24 28 50Z"/><path d="M28 18L31 24L38 25L33 30L34 37L28 34L22 37L23 30L18 25L25 24Z"/>'
 ];
 const holder=$('rozetler');
 holder.innerHTML=puppets.map(x=>'<span>'+ciz(x)+'</span>').join('');
 function onay(aktif){
   sor=aktif;
   $('emin').hidden=!aktif;
   $('neredeyiz').hidden=$('devam').hidden=$('molaAlt').hidden=aktif;
   $('molaAd').textContent=aktif?'Baştan oyna':'Mola';
   $('molaKart').classList.toggle('onay',aktif)
 }
 function mola(phase,idx,won){
   const d=phase==='final'?4:Math.floor(idx/5);
   $('sokak').textContent=phase==='final'?'Feza’nın evi':phase==='intro'?'Yılbaşı Yolculuğu':NoelHarita.mahalle[d];
   for(let i=0;i<5;i++){
     holder.children[i].className=i===d?'burda':i<d?'gecti':'sirada';
     holder.children[i].classList.toggle('tam',won>=(i+1)*5)
   }
 }
 return {get kayit(){return bilgi},get soru(){return sor},yaz,baslik,mola,onay}
};
