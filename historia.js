'use strict';
const $=q=>document.querySelector(q);
const icon=(id,cl='')=>`<svg class="${cl}" aria-hidden="true"><use href="#${id}"/></svg>`;
const pair=n=>String(n).padStart(2,'0');
const body=document.body, stage=$('#stage'), progress=$('#progress'), motion=matchMedia('(prefers-reduced-motion: reduce)');
const front=stage.innerHTML;
const sky=[
 [11,19,14,15],[26,25,24,-16],[82,15,17,-7],[92,62,16,12],[21,73,20,-13],[72,77,18,16],[35,90,10,4],[68,32,14,14],[10,86,10,12],[62,14,8,0],[32,57,10,1],[80,52,7,0],[4,43,9,-10],[51,94,9,-10],[94,35,9,0],[61,61,7,5],[24,47,12,-3],[13,59,16,-24,1],[77,32,21,19,1],[69,91,14,16,1],[33,16,12,-9,1]
];
for(let a=1;a<=55;a++){
 const x=(a*37.227)%100,y=(a*53.883)%100;
 if((x<34||x>66)&&y>7)sky.push([x,y,1.3+(a%3),0,2]);
}
$('#sky').innerHTML=sky.map(([x,y,w,r,t],i)=>{
 const st=`left:${x}%;top:${y}%;width:${w}px;--r:${r}deg;animation-delay:-${(i*.71)%4}s;animation-duration:${2+(i%5)*.48}s`;
 return t===2?`<i class="speck" style="${st};height:${w}px"></i>`:`<svg class="${t?'tiny':'star'}" style="${st}"><use href="#${t?'heart':'spark'}"/></svg>`;
}).join('');
progress.innerHTML='<i></i>'.repeat(16);
const tiles={rec0:'Los dos en 1592',rec1:'Nuestra cena en 1592',rec2:'Una obra del museo',rec3:'Frente al ventanal del museo',rec4:'Juntos en nuestra visita al museo',rec5:'Un beso en la pista',
 '1-1':'Nosotros dos en la cocina','2-2':'Una de nuestras primeras fotos juntos','2-3':'Abrazados, en una de las primeras salidas','3-1':'El beso frente al espejo el día que nos pusimos de novios','3-2':'Nuestra primera selfie de novios',
 '4-1':'Rocío en nuestra cena en Ancestral','4-3':'Los dos en Ancestral','5-1':'Película en la pared y un bol de pochoclos','6-1':'Nuestra foto de Halloween en el espejo','6-2':'Nuestros disfraces de Halloween','7-1':'La parada del paseo en moto','7-3':'Las últimas luces sobre el dique','8-1':'Mirando una serie en la cama','8-4':'Los dos en el gimnasio','8-5':'Nuestra granja en Stardew Valley',
 '9-1':'Una noche al aire libre','9-2':'El reflejo de los dos en un espejo redondo','9-4':'Un beso de Rocío en el cachete','9-6':'Rocío acompañándome en la recuperación','9-7':'Los dos con un filtro de labios','9-8':'La selfie desde abajo','9-10':'Una salida bajo luces azules','9-11':'Una foto de los dos riéndonos','9-12':'Probándonos cascos de vikingos','9-13':'Una sonrisa de los dos en una salida','9-14':'Una tarde de abrazos','10-1':'Rocío frente al espejo','10-2':'Rocío haciendo una mueca para la cámara','10-3':'Una mirada de Rocío','10-4':'Rocío sonriendo a la luz de la ventana',
};
const photoURL=id=>''+id+(id==='8-5'||id.startsWith('rec')?'.jpg':'.webp');
const img=(id,cl='')=>`<img class="${cl}" alt="${tiles[id]||''}" src="${photoURL(id)}" draggable="false" decoding="async">`;
function pol(id,caption='',style='',deco='tape'){
 return `<figure class="print ${style}">${img(id)}${caption?`<figcaption>${caption}</figcaption>`:''}${deco?icon(deco,'sticker'):''}</figure>`;
}
const showPic=(id,cap='',style='')=>`<div class="photoSpace">${pol(id,cap,style)}${icon('draw','scribble')}${icon('spark','shimmer')}</div>`;
const sparkTitle=(str)=>`<div class="over">${icon('spark')}${str}${icon('spark')}</div>`;
const drawings={
 user:'<circle cx="13" cy="11" r="6"/><path d="M2 30c0-14 22-14 22 0M27 10v10m-5-5h10"/>',
 heart:'<path d="M17 30 5 18C-5 6 11-1 17 9 23-1 39 6 29 18Z" fill="currentColor"/>',
 mail:'<rect x="2" y="6" width="30" height="23" rx="5"/><path d="M3 9 17 20 31 9"/>',
 play:'<path d="M7 11Q17 13 27 11C32 11 35 29 29 29L23 24H11L5 29C-1 29 2 11 7 11Z"/><path d="M7 18h7m-3.5-3.5v7M23 19h.3M27 16h.3"/>',
 tv:'<rect x="2" y="6" width="30" height="21" rx="4"/><path d="M13 12v10l9-5Zm-4 19h16"/>',
 food:'<path d="M3 14C4 0 30 0 31 14ZM2 18h10l6 5 5-5h9M4 23c0 10 26 10 26 0M11 10h.5M17 8h.5M23 10h.5"/>',
 popcorn:'<path d="M6 13H28L25 31H9ZM13 14l1 15M21 14l-1 15M7 13C2 9 6 4 11 6 11 1 20 0 21 6 28 2 32 9 27 13"/>',
 cake:'<path d="M3 17h28v12H3zM3 20q4 7 7 1 4 7 7 0 4 7 7 0 4 7 7-1M9 16v-4m16 4v-4M17 13c-17-8-4-15 0-8 4-7 17 0 0 8Z"/>',
 gym:'<path d="M3 13v8m4-12v16m4-11v6m0-3h12m0-3v6m4-11v16m4-12v8M3 17h4m20 0h4"/>',
 trophy:'<path d="M8 4h18c0 20-18 20-18 0ZM8 7H2q0 10 10 10M26 7h6q0 10-10 10M17 19v7m-9 4q9-8 18 0Z"/>'
};
const ill=k=>`<svg viewBox="0 0 34 34" class="lineArt" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.35" aria-hidden="true">${drawings[k]}</svg>`;
const moments=[
 ['9-1','En el parque','Nos quedábamos hablando hasta tarde.'],
 ['rec0','Nuestro restaurante, 1592','El primer restaurante al que fuimos juntos.','rec1'],
 ['4-1','Una cena en Ancestral','Después, al parque y a tomar un helado.','4-3'],
 ['5-1','Nuestro cine casero','Peli en la pared, pochoclos y vos.'],
 ['6-2','Halloween','Vos de Gatúbela y yo de Batman.','6-1'],
 ['rec4','Visita al museo','Estuvimos 15 minutos porque ya nos cerraban.','rec3','rec2'],
 ['7-3','En moto hasta el dique','Y ese atardecer que vimos juntos.','7-1']
];
const collection=['9-2','9-4','9-6','9-7','9-8','9-10','9-11','9-12','9-14','rec5','9-13'];
const reasons=[
 ['10-2','Amo tu carisma, tu humor y lo espontánea que sos.'],
 ['10-3','Amo tu risa, tus ojos y cómo me mirás. Tus besos y tus abrazos.'],
 ['10-1','Admiro tu dedicación, tus talentos y tu forma de ser.'],
 ['10-4','Con vos me siento feliz y capaz de hacer cualquier cosa.']
];
const statistics=[[314,'días desde aquella noche'],[313,'días desde nuestro primer mensaje'],[224,'días de novios'],[4783,'fotos'],[5,'idas al cine'],[19,'salidas a comer']];
const activities=[['play','Stardew Valley y nuestra granja'],['gym','Ir al gym'],['tv','Attack on Titan, Shameless y Game of Thrones'],['food','Hamburguesas'],['popcorn','Ir al cine'],['cake','Las cosas ricas que me preparás']];
const settings=[
 ['wine start','Abrir mi regalo'],['blush','Nuestro Wrapped 2026'],['night','La noche que cambió todo'],['paper','Un follow, un like y un mensaje'],['blush','Nuestra primera cita'],['night','Nuestro primer te amo'],['paper','El día que nos elegimos'],['cherry','Nuestro año en números'],['blush','Premio a la iniciativa romántica'],['wine','Nuestros mejores momentos'],['paper','Nuestro plan favorito'],['paper','Un poquito de nosotros'],['blush','Todo lo que amo de vos'],['night letter','Una carta para mi amor'],['wine end','Feliz Navidad, mi amor'],['wine cards','Tarjetas para compartir']
];
const initialLetter=["Amor, este año ya casi termina y hoy, 24, te escribo para decirte que va a terminar de la mejor forma gracias a vos. Gracias a que esa noche fuimos y nos vimos.","Me acuerdo de verte llegar casi tropezando con esos zapatos blancos que te sacaste porque te molestaban. Estabas tan hermosa con ese pelo lleno de rulos; no podía dejar de verte bailar. La verdad es que enamorabas.","No puedo creer que vos también me veías y no coincidíamos, excepto una vez… y con esa sola vez supe que te gustaba. Aunque esa noche no pasó nada, fue suficiente para que no salieras de mi cabeza.","Te agradezco por haberme seguido esa noche; capaz, si no lo hacías, hoy no te estaría escribiendo esto y nos hubiéramos perdido todos estos momentos que vivimos. Este resumen te lo regalo con la intención de que, en unos años, capaz con hijos, lo veamos y recordemos este año en el que nos conocimos y nos enamoramos.","Por todo esto, te quería agradecer por cada risa que me regalaste, cada charla que tuvimos, cada «te amo» que me dijiste y por elegirme. Sé que sabés que te amo, pero no sabés cuánto: que hasta en mis silencios te estoy amando, que te llevo en mis sueños, en mis días y en mis planes, y que, por más que te lo diga, te amo mucho más de lo que sabés.","Y si algún día volvemos a ver este resumen, después de muchos años y con miles de recuerdos más, quiero que sepas que, desde nuestro primer año juntos, ya soñaba con compartir toda una vida con vos.","Qué suerte haber ido esa noche. Qué suerte haberte encontrado. Y qué suerte poder llamarte hoy el amor de mi vida.","Feliz Navidad, mi amor. Por nuestro primer año y por todos los que nos quedan juntos.\nTe amo, Rocío."];
let letter=initialLetter;
function readLetter(raw){
 const blocks=raw.trim().split(/\r?\n\s*\r?\n/).filter(Boolean);
 if(blocks.length===0)return initialLetter;
 if(blocks.length>=3)return blocks;
 const sentences=raw.trim().split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚ¿¡])/);
 if(sentences.length<3)return blocks;
 let n=sentences.length;
 return [0,1,2].map(i=>sentences.slice(Math.round(i*n/3),Math.round((i+1)*n/3)).join(' '));
}
fetch('carta.txt',{cache:'no-cache'}).then(r=>r.ok?r.text():null).then(s=>{if(s?.trim()&&!s.trim().startsWith('<'))letter=readLetter(s)}).catch(()=>{});
let step=0,slide=0,timer,opening=false,paused=false,returnFocus=false;
const presents=`<svg aria-hidden="true" viewBox="0 0 215 66" class="presents" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-9 30 30)"><path d="M4 11h16q8 0 11 6 4-6 10-6h17v40H41q-7 0-10 5-3-5-11-5H4zM31 17v38M11 20h13v13H11zM11 40h12M38 22h12M38 29h13M38 36h10"/></g><g transform="translate(78 3)"><path d="M30 56l1-28Q6 15 18 6L31 16 42 5Q55 19 31 28ZM30 54Q11 55 7 34q18 4 23 20ZM31 49q4-17 22-21-2 18-22 21Z"/></g><g transform="rotate(8 182 33)"><rect x="157" y="15" width="51" height="37" rx="3"/><path d="M158 18l24 19 25-19M158 50l17-17m15 0 17 17"/></g></svg>`;
function page(){
 switch(step){
 case 1:return `<div class="cover duo"><div class="copy"><h2>Nuestro<br><em>Wrapped</em></h2><div class="year">2026</div><p>Agustín <i>+</i> Rocío</p></div>${showPic('1-1','Un año que cambió todo.')}</div>`;
 case 2:return `<div class="lights"></div><div class="duo feb"><div class="copy">${sparkTitle('La noche que cambió todo')}<h2><strong>14</strong> de <em>febrero</em></h2><p>Lo que parecía una salida más con amigos terminó siendo una de las noches más importantes de mi año.</p><p class="written">Y todo porque estabas vos.</p></div>${showPic('2-2','Nuestras primeras fotos')}</div>`;
 case 3:return `<div class="follow">${sparkTitle('15 de febrero de 2026')}<h2>Un <em>follow,</em> un like<br>y un mensaje.</h2><div class="alerts">${[['user','Me seguiste.'],['heart','Te di like a una destacada.'],['mail','Y el 15 de febrero me hablaste vos.']].map(([k,t],i)=>`<div style="--i:${i}">${ill(k)}<span>${t}</span></div>`).join('')}</div><p class="written">Así empezó todo. ${icon('draw')}</p></div>`;
 case 4:return `<div class="duo date"><div class="copy">${sparkTitle('18 de febrero de 2026')}<h2>Nuestra <em>primera cita.</em></h2><p>Una salida al parque, horas hablando de todo un poco y una despedida que terminó con nuestro primer beso.</p><div class="bubbles"><q>¿Darías un beso en la primera cita?</q><q>Sí</q><q>¿Y qué esperás?</q></div></div><div class="memory">${showPic('2-3')}<p class="written">Esa noche me fui re feliz, sonriendo solo como un boludo.</p></div></div>`;
 case 5:return `<div class="lights"></div><div class="love">${sparkTitle('11 de marzo de 2026')}<p>Entre palabras lindas y miradas en el asiento de atrás de un auto, llegó ese momento en el que ya no hacía falta guardarnos lo que sentíamos.</p><p>Y por primera vez nos dijimos</p><h2><span>te</span> <em>amo.</em></h2>${icon('draw','loveHeart')}</div>`;
 case 6:return `<div class="duo may"><div class="copy">${sparkTitle('15 de mayo de 2026')}<h2>El día que <br><em>nos elegimos.</em></h2><p>Te preparé un álbum de figuritas, flores y un cuadro. Vos me sorprendiste con una carta y esa remera que tanto me gustaba.</p><p class="written">Ese día nos pusimos de novios.</p></div><div class="pair">${pol('3-1','','first')}${pol('3-2','15.05.26','second','heart')}${presents}</div></div>`;
 case 7:return `<div class="numbers"><div class="copy">${sparkTitle('Al 25 de diciembre')}<h2>Nuestro año <br><em>en números.</em></h2></div><div class="totals">${statistics.map(([n,t])=>`<div><b>${counter(n)}</b><span>${t}</span></div>`).join('')}</div><p class="week"><b>Unas ${counter(48)} horas juntos por semana.</b><br>Nos vimos unas 6 veces por semana, cerca de 8 horas cada vez.</p></div>`;
 case 8:return `<div class="prize">${ill('trophy')}<h2>Premio a la<br><em>iniciativa romántica</em></h2><div class="score"><div>Rocío<strong>3</strong><p>El primer mensaje, el primer beso y el primer «te amo».</p></div>${icon('heart')}<div>Agustín<strong>1</strong><p>La propuesta de noviazgo.</p></div></div><p class="written">Igual ganamos los dos, wuachin. ${icon('draw')}</p></div>`;
 case 9:case 11:case 12:return `<div class="gallery g${step}"><div class="gTitle">${step===9?'<h2>Nuestros mejores <em>momentos.</em></h2>':step===11?sparkTitle('Un poquito de nosotros')+'<h2>'+counter(4783)+' fotos <em>y todavía nos faltan muchísimas.</em></h2>':'<h2>Todo lo que <em>amo de vos.</em></h2>'}</div><div class="slides"></div></div>`;
 case 10:return `<div class="duo plans"><div class="copy"><h2>Nuestro plan favorito<br><em>es estar juntos.</em></h2><ul>${activities.map(([i,t])=>`<li>${ill(i)}${t}</li>`).join('')}</ul></div><div class="collage">${pol('8-1','','','tape')}${pol('8-4','','','heart')}${pol('8-5','','','tape')}</div></div>`;
 case 13:return `<div class="note">${sparkTitle('Una carta para mi amor')}<div class="pageText"></div><div class="flourish">${icon('heart')}</div></div>`;
 case 15:return cardPage();
 case 14:return `<div class="duo last"><div class="copy">${sparkTitle('25 de diciembre de 2026')}<p>Mi parte favorita del 2026 fuiste vos.</p><h2>Feliz Navidad,<br><em>mi amor.</em></h2><p class="written">Te amo. ${icon('draw')}</p></div>${showPic('9-13','Agustín + Rocío')}</div>`;
 }}
const format=n=>n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const audioBtn=$('#audio'),songs=[$('#roses'),$('#fine')];
let muted=false,blocked=false,current=-1;
const fades=new Map();
function volume(track,target,duration){
 cancelAnimationFrame(fades.get(track));
 const from=track.volume,t0=performance.now();
 const run=t=>{
  let p=Math.min(1,Math.max(0,(t-t0)/duration));
  try{track.volume=from+(target-from)*p}catch{}
  if(p<1)fades.set(track,requestAnimationFrame(run));
  else if(!target){track.pause();fades.delete(track)}
 };
 fades.set(track,requestAnimationFrame(run));
}
function audioUI(){
 const label=blocked?'Reintentar audio':muted?'Activar música':'Silenciar música';
 audioBtn.title=label;audioBtn.setAttribute('aria-label',label);
 audioBtn.innerHTML=icon(muted||blocked?'mute':'sound');
}
function soundtrack(){
 const slot=step===0?-1:step>=13?1:0;
 if(slot===-1){
  for(const song of songs){cancelAnimationFrame(fades.get(song));song.pause();song.currentTime=0}
  current=-1;blocked=false;audioUI();return;
 }
 const song=songs[slot],other=songs[1-slot];
 const level=slot===1?.38:step===5?.32:step===12?.34:.55;
 if(slot!==current||song.paused){
  if(!other.paused)volume(other,0,slot===1?2200:1150);
  const switched=slot!==current;
  current=slot;
  if(slot===1&&switched&&song.readyState)song.currentTime=0;
  if(!muted){
   song.muted=false;
   try{song.volume=0}catch{}
   song.play().then(()=>{
    if(slot!==current){song.pause();return}
    blocked=false;audioUI();
   }).catch(()=>{if(!muted&&slot===current){blocked=true;audioUI()}});
   volume(song,level,slot===1?2400:1450);
  }
 }else volume(song,level,850);
}
audioBtn.onclick=()=>{
 muted=blocked?false:!muted;blocked=false;
 songs.forEach(t=>{t.muted=muted;if(muted)t.pause()});
 if(!muted&&step)soundtrack();
 audioUI();
};
const nowPlaying=$('#nowPlaying');
function playingLabel(){
 const t=songs[current];
 nowPlaying.textContent=t&&!muted&&!t.paused&&t.readyState>=2?(current?'stings — HENDRA':'Coming Up Roses'):'';
}
for(const t of songs){
 t.addEventListener('playing',playingLabel);t.addEventListener('pause',playingLabel);
 t.addEventListener('waiting',()=>{if(songs[current]===t)nowPlaying.textContent=''});
}
// Un mismo número ocupa el ancho de su valor final durante toda la animación.
function counter(n){
 const final=format(n);
 return `<span class="numberSlot" data-end="${n}" data-size="${final}" role="img" aria-label="${final}"><span class="value" aria-hidden="true">${motion.matches?final:'0'}</span></span>`;
}
let ticking=0;
function countNumbers(){
 cancelAnimationFrame(ticking);
 const list=Array.from(stage.querySelectorAll('[data-end]'),(el,i)=>({
  target:+el.dataset.end,slot:el.querySelector('.value'),start:1360+i*100,done:false
 }));
 if(!list.length)return;
 if(motion.matches){for(const item of list)item.slot.textContent=format(item.target);return}
 let zero;
 function tick(now){
  if(!list[0].slot.isConnected)return;
  zero??=now;
  for(const item of list){
   if(item.done)continue;
   const fraction=Math.min(1,Math.max(0,(now-zero-item.start)/2550));
   if(!fraction)continue;
   const t=fraction*fraction*(3-2*fraction);
   const n=fraction===1?item.target:Math.min(item.target-1,Math.round(item.target*t));
   const value=format(n);
   if(item.slot.textContent!==value)item.slot.textContent=value;
   if(fraction===1){
    item.done=true;
    play(item.slot,[{transform:'scale(1)'},{transform:'scale(1.13)',offset:.35},{transform:'scale(.98)',offset:.76},{transform:'none'}],390,0,'ease-out');
   }
  }
  if(list.some(item=>!item.done))ticking=requestAnimationFrame(tick);
 }
 ticking=requestAnimationFrame(tick);
}

// Las dos mitades del cambio de escena se encuentran con la pantalla cubierta.
const easeOut='cubic-bezier(.18,.8,.18,1)';
const spring='cubic-bezier(.24,1.36,.37,1)';
const available=typeof Element.prototype.animate==='function';
const animations=new Set();
function play(el,frames,ms,delay=0,easing=easeOut,fill='backwards'){
 if(!el||!available||motion.matches)return null;
 const a=el.animate(frames,{duration:ms,delay,easing,fill});
 animations.add(a);
 const release=()=>animations.delete(a);
 a.finished.then(release,release);
 return a;
}
function stopMotion(){
 for(const a of animations){try{a.finish()}catch{a.cancel()}}
 animations.clear();
 countNumbers();
}
const transitionTypes=['heart','heart','ribbon','up','ribbon','heart','up','up','ribbon','ribbon','up','ribbon','up','heart','heart','ribbon'];
function curtain(type,dir){
 const layer=document.createElement('div');
 layer.className='turn '+type;
 layer.setAttribute('aria-hidden','true');
 const paint=step===13?'#520e29':step===14?'#850029':step===7?'#d62646':step%2?'#990128':'#f9b7c8';
 layer.style.setProperty('--sheet',paint);
 layer.style.setProperty('--stamp',paint==='#f9b7c8'?'#8b0425':'#fff2de');
 const vertical=type==='up',heart=type==='heart';
 const symbol=step===7?'<svg viewBox="0 0 32 32" stroke="currentColor" fill="none" stroke-width="5.5" stroke-linecap="round"><path d="M6 26V20M16 26V13M26 26V6"/></svg>':step===8?ill('trophy'):step===13?ill('mail'):icon('heart');
 const stamp=`<div class="sealMark">${icon('spark')}${symbol}${icon('spark')}</div>`;
 if(heart){
  layer.innerHTML=`<div class="tide"><svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
   <defs><path id="loveCut" d="M50 94C41 84 3 60 3 31C3 7 31-3 50 20C69-3 97 7 97 31C97 60 59 84 50 94Z"/></defs>
   <use href="#loveCut" fill="#f7bac8"/><use href="#loveCut" transform="translate(5 5) scale(.9)" fill="#e33953"/><use href="#loveCut" transform="translate(10 10) scale(.8)" fill="var(--sheet)"/>
   </svg></div>${stamp}`;
 }else{
  layer.innerHTML='<div class="band"></div>'+stamp;
 }
 body.append(layer);
 const sheet=layer.firstElementChild,mark=layer.lastElementChild;
 const side=vertical?'Y':'X';
 const tilt=vertical?'skewY(-6deg)':'skewX(-10deg)';
 const position=f=>heart?`scale(${f})`:`translate${side}(${f*dir*106}%) ${tilt}`;
 const full=position(heart?3.15:0);
 const ms=heart?375:300;
 async function cover(){
  const frames=heart?[{transform:position(0)},{transform:position(.34),offset:.47},{transform:full}]:[{transform:position(1)},{transform:full}];
  play(mark,[{opacity:0,transform:'scale(.3) rotate(-24deg)'},{opacity:1,transform:'scale(1.05) rotate(5deg)'}],ms*.65,ms*.35,spring,'both');
  const a=play(sheet,frames,ms,0,heart?'cubic-bezier(.4,.05,.7,1)':'cubic-bezier(.6,0,.35,1)','both');
  if(a)await a.finished;
 }
 async function uncover(){
  const frames=heart?[{transform:full},{transform:position(.27),offset:.59},{transform:position(0)}]:[{transform:full},{transform:position(-1)}];
  play(mark,[{opacity:1,transform:'scale(1.05) rotate(5deg)'},{opacity:0,transform:'scale(.45) rotate(19deg)'}],210,0,'ease-in','forwards');
  const a=play(sheet,frames,ms+50,0,heart?'cubic-bezier(.19,.42,.37,1)':'cubic-bezier(.55,0,.3,1)','both');
  if(a)await a.finished;
 }
 return {cover,uncover,layer,vertical,heart};
}
async function transition(from,to){
 const dir=(to>from||from===15&&to===0)?1:-1;
 const type=transitionTypes[to===0?0:Math.max(from,to)];
 const intro=from===0,scene=stage.firstElementChild;
 let mask;
 try{
  if(intro){
   body.classList.add('unbox');
   await new Promise(resolve=>setTimeout(resolve,360));
  }
  if(motion.matches){paint();return}
  mask=curtain(type,dir);
  const dx=mask.vertical||mask.heart?0:-dir*23,dy=mask.vertical?-dir*26:0;
  const exit=`translate3d(${dx}vw,${dy}vh,0) scale(${mask.heart?.77:.91}) rotate(${-dir*3}deg)`;
  if(!intro)play(scene,[{transform:'none',opacity:1},{transform:exit,opacity:0}],370,0,'cubic-bezier(.45,0,.88,.65)','both');
  await mask.cover();
  document.documentElement.classList.add('swapping');
  paint();
  const enter=`translate3d(${-dx*.7}vw,${-dy*.7}vh,0) scale(${mask.heart?1.12:.96}) rotate(${dir*1.5}deg)`;
  play(stage.firstElementChild,[{transform:enter,opacity:.42},{transform:'none',opacity:1}],610);
  await mask.uncover();
 }catch{
  if(stage.firstElementChild===scene)paint();
 }finally{
  mask?.layer.remove();
  document.documentElement.classList.remove('swapping');
  opening=false;
 }
}
// Conserva los saltos, espacios y énfasis tipográficos de cada escena.
function words(node,delay=0,mode='words'){
 if(!node||motion.matches||!available)return;
 const walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
 const nodes=[];
 while(walker.nextNode()){
  const text=walker.currentNode;
  if(text.data.trim()&&!text.parentElement.closest('svg,.numberSlot,.signature,.piece,.sr'))nodes.push(text);
 }
 const pieces=[];
 for(const leaf of nodes){
  const fragment=document.createDocumentFragment();
  for(const word of leaf.data.split(/(\s+)/)){
   if(!word.trim()){fragment.append(word);continue}
   const bit=document.createElement('span');
   bit.className='piece';
   bit.textContent=word;
   fragment.append(bit);pieces.push(bit);
  }
  leaf.replaceWith(fragment);
 }
 const title=mode==='title',letterMode=mode==='letter';
 const wait=title?106:letterMode?48:40;
 const gap=Math.min(wait,(letterMode?2300:930)/Math.max(1,pieces.length-1));
 pieces.forEach((bit,i)=>{
  const frames=title?
   [{opacity:0,transform:'translateY(.85em) rotate(6deg) scale(.85)'},{opacity:1,transform:'translateY(-.048em) rotate(-1deg) scale(1.025)',offset:.68},{opacity:1,transform:'none'}]:
   [{opacity:0,transform:letterMode?'translateY(.23em)':'translateY(.55em)'},{opacity:1,transform:'none'}];
  play(bit,frames,title?610:letterMode?650:400,delay+gap*i,title?'cubic-bezier(.2,.63,.31,1)':easeOut);
 });
}
function writeOn(node,delay=500){
 if(!node)return;
 play(node,[{clipPath:'inset(-20% 105% -25% -10%)'},{clipPath:'inset(-20% -10% -25% -10%)'}],940,delay,'cubic-bezier(.45,.08,.27,1)');
}
function pop(el,delay=150){
 play(el,[{transform:'translateY(.25em) scale(.45) rotate(-8deg)',opacity:0},{transform:'none',opacity:1}],540,delay,spring);
}
function letterEntry(node,first){
 if(!available||motion.matches)return;
 const delay=first?460:110;
 words(node,delay,'letter');
 writeOn(node.querySelector('.signature'),delay+2000);
}
function motionText(){
 if(!available||motion.matches)return;
 const scene=stage.firstElementChild;
 const get=s=>scene.querySelector(s);
 const all=s=>[...scene.querySelectorAll(s)];
 const lead=opening?200:0;
 play(get('.over'),[{opacity:0,transform:'translateY(-1em) scale(.93)'},{opacity:1,transform:'none'}],530,lead);
 if(step===0){
  words(get('.welcome p'),320);
  pop(get('.doodle'),540);
  return;
 }
 if(step===1){
  words(get('h2'),lead,'title');
  const year=get('.year');
  year.setAttribute('aria-label',year.textContent);
  year.innerHTML=Array.from(year.textContent).map(c=>`<span class="piece" aria-hidden="true">${c}</span>`).join('');
  [...year.children].forEach((el,i)=>play(el,[{opacity:0,transform:'translateY(.68em) rotate(-14deg) scale(.5)'},{opacity:1,transform:'none'}],560,lead+320+135*i,spring));
  words(get('.copy p'),lead+930,'title');
  writeOn(get('figcaption'),lead+840);
  return;
 }
 if(step===5){
  words(get('.love p'),lead+180);
  words(get('.love p+p'),lead+1260);
  return;
 }
 if(step===14){
  words(get('.last .copy p'),lead+250);
  words(get('h2'),lead+920,'title');
  writeOn(get('.last .written'),lead+1750);
  writeOn(get('figcaption'),lead+800);
  return;
 }
 words(get('h2'),lead+90,'title');
 if([2,4,6].includes(step)){
  words(get('.copy p'),lead+590);
  writeOn(get('figcaption'),lead+880);
  writeOn(get('.written'),lead+(step===4?3450:1700));
 }
 if(step===11)pop(get('.gTitle .numberSlot'),lead+30);
 if(step===3)writeOn(get('.written'),lead+2720);
 if(step===7){
  all('.totals>div').forEach((el,i)=>play(el,[{opacity:0,transform:'translateY(25px) scale(.88)'},{opacity:1,transform:'none'}],455,lead+170+i*65,spring));
  words(get('.week'),lead+915);
  pop(get('.week .numberSlot'),lead+950);
  play(get('small'),[{opacity:0},{opacity:.86}],500,lead+1950);
 }
 if(step===8){
  pop(get('.lineArt'),lead+60);
  all('.score p').forEach((el,i)=>words(el,lead+850+i*270));
  writeOn(get('.written'),lead+1840);
 }
 if(step===10){
  all('li').forEach((el,i)=>{
   play(el,[{opacity:0,transform:'translateX(-32px)'},{opacity:1,transform:'none'}],460,lead+450+i*158);
   pop(el.querySelector('svg'),lead+490+i*158);
  });
 }
}
// La foto que sale y la que entra comparten el marco solo durante el cambio.
function slideEntry(holder,previous){
 if(!available||motion.matches)return;
 const view=holder.querySelector('.oneSlide');
 const delay=previous?80:445;
 words(view.querySelector('h3'),delay,'title');
 words(view.querySelector('.memText p'),delay+270);
 words(view.querySelector('blockquote'),delay+210);
 if(!previous)return;
 const dir=slide>Number(previous.dataset.slide)?1:-1;
 previous.classList.add('leaving');
 previous.inert=true;
 previous.setAttribute('aria-hidden','true');
 holder.append(previous);
 const out=play(previous,[{opacity:1,transform:'none'},{opacity:0,transform:`translateX(${-dir*28}%) rotate(${-dir*6}deg) scale(.88)`}],360,0,'ease-in','forwards');
 out.finished.then(()=>previous.remove(),()=>previous.remove());
 play(view,[{opacity:0,transform:`translateX(${dir*30}%) rotate(${dir*5}deg) scale(.94)`},{opacity:1,transform:'none'}],500,95);
}
function celebrate(){
 if(motion.matches)return;
 const host=$('.background');
 for(let i=0;i<42;i++){
  const c=document.createElement('i');
  c.className='confetti';
  c.style.cssText=`left:${Math.random()*100}%;background:${['#d41a41','#fff3cd','#a21237','#ed5873'][i%4]};animation-delay:${Math.random()*.9}s;--drift:${Math.random()*180-90}px`;
  c.onanimationend=()=>c.remove();host.append(c);
 }
}
const prev=$('#prev'),next=$('#next'),tracker=$('#tracker');
const galleries={9:moments,11:collection,12:reasons};
const durations={9:4800,11:2300,12:5500};
const count=()=>galleries[step]?.length??(step===13?letter.length:1);
function schedule(){
 clearTimeout(timer);
 if(!paused&&galleries[step]&&!document.hidden&&slide<count()-1){
  const panel=$('.oneSlide');if(!panel)return;
  const begin=()=>{
   if(!panel.isConnected||paused||document.hidden||panel.classList.contains('leaving'))return;
   clearTimeout(timer);
   timer=setTimeout(()=>{slide++;renderSlide()},durations[step]);
  };
  const pending=[...panel.querySelectorAll('img')].filter(pic=>!pic.complete);
  if(!pending.length)begin();
  else Promise.allSettled(pending.map(pic=>pic.decode())).then(begin);
 }
}
function indicators(){
 if(!galleries[step]&&step!==13){tracker.innerHTML='';return}
 let middle='';
 if(step===13){
  middle=letter.map((s,i)=>`<button data-idx="${i}" aria-current="${i===slide}" aria-label="Leer parte ${i+1}"></button>`).join('');
 }else{
  const final=slide===count()-1;
  middle=`<span class="meter"><button id="player" aria-label="${final?'Repetir montaje':paused?'Reproducir montaje':'Pausar montaje'}"><svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" stroke="currentColor" stroke-width="1.6" opacity=".55" fill="none"/>${final?'<path d="M10 15a6 6 0 1 1 1 5m-1-9v4h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>':paused?'<path d="M12 9.5v13L23 16Z"/>':'<rect x="11" y="10" width="3.5" height="12" rx="1"/><rect x="17.5" y="10" width="3.5" height="12" rx="1"/>'}</svg></button>${pair(slide+1)} / ${pair(count())}</span>`;
 }
 const refocus=tracker.contains(document.activeElement);
 tracker.innerHTML=middle;
 if(refocus)(tracker.querySelector('[aria-current=true]')??tracker.querySelector('button'))?.focus({preventScroll:true});
}
function renderSlide(){
 if(step===13){
  const content=$('.pageText'),p=document.createElement('p');
  prev.setAttribute('aria-label',slide?'Parte anterior':'Pantalla anterior');
  const [txt,sign]=letter[slide].split(/\s+—\s+(?=[^—\n]{1,50}$)/);
  p.textContent=txt;
  if(sign){const s=document.createElement('span');s.className='signature';s.textContent='— '+sign;p.append(s)}
  const first=!content.hasChildNodes();
  content.replaceChildren(p);$('.scene').scrollTop=0;letterEntry(p,first);
  next.textContent=slide===count()-1?'Ver el final':'Seguir leyendo';
  $('#status').textContent='Carta, parte '+(slide+1)+' de '+count();
 }
 if(galleries[step]){
  const holder=$('.slides'),previous=holder.querySelector('.oneSlide');let inside='';
  if(step===9){
   const [id,title,line,other,third]=moments[slide];
   if(third) inside=`<div class="memPhoto museum">${pol(id,'','main','tape')}${pol(other,'','window')}${pol(third,'','art')}</div><div class="memText"><h3>${title}</h3><p>${line}</p></div>`;
   else inside=`<div class="memPhoto ${other?'double':''}">${other?pol(other,'','extra',''):''}${pol(id,'','main','tape')}${icon('draw','scribble')}</div><div class="memText"><h3>${title}</h3><p>${line}</p></div>`;
  }else if(step===11){
   const last=slide===count()-1;
   inside=`<div class="album ${last?'full':''}">${last?img(collection[slide]):pol(collection[slide],'','','tape')+icon('draw','scribble')}</div>`;
  }else{
   const [id,txt]=reasons[slide];
   inside=`<div class="portrait">${pol(id,'','','heart')}</div><blockquote>${txt}</blockquote>`;
  }
  holder.innerHTML=`<div data-slide="${slide}" class="oneSlide s${slide%2}">${inside}</div><div class="dots">${galleries[step].map((o,i)=>`<button data-idx="${i}" aria-label="Mostrar recuerdo ${i+1}" aria-current="${i===slide}"></button>`).join('')}</div>`;
  slideEntry(holder,previous);schedule();
 }
 indicators();
}
function selectSlide(n,manual=true){
 slide=Math.max(0,Math.min(n,count()-1));
 if(manual)paused=true;
 renderSlide();
}
function mediaControl(e){
 if(opening)return false;
 const key=e.target.closest('button[data-idx]');
 if(key){selectSlide(+key.dataset.idx);return true}
 if(e.target.closest('#player')){
  if(slide===count()-1){paused=false;selectSlide(0,false)}
  else {paused=!paused;indicators();schedule()}
  return true;
 }
 return false;
}
tracker.onclick=e=>{if(!opening)mediaControl(e)};
const warm=[['1-1'],['2-2'],['2-3'],[],[],['3-1','3-2'],[],[],['9-1','4-1','4-3','rec0','rec1','rec2','rec3','rec4'],['5-1','6-2','6-1','7-3','7-1','8-1','8-4','8-5'],collection.slice(0,3),collection.slice(3).concat(['10-2','10-3']),['10-1','10-4','9-14'],['9-13'],[]];
const loaded=new Set();
function loadNext(){
 const n=step;
 setTimeout(()=>{
  if(n!==step)return;
  (warm[n]||[]).forEach(id=>{
   if(!loaded.has(id)){const pic=new Image();pic.fetchPriority='low';pic.src=photoURL(id);loaded.add(id)}
  });
  if(n===12&&!muted&&songs[1].readyState===0){songs[1].preload='auto'}
 },380);
}
function paint(){
 clearTimeout(timer);paused=motion.matches;
 const [theme,title]=settings[step];
 playingLabel();
 body.className=theme;
 document.querySelector('meta[name=theme-color]').content=getComputedStyle(body).getPropertyValue('--b').trim();
 progress.querySelectorAll('i').forEach((bar,i)=>bar.classList.toggle('on',i<=step));
 $('#position').innerHTML=pair(step+1)+'<span> / 16</span>';
 progress.setAttribute('aria-label',`Pantalla ${step+1} de 16`);
 $('footer').hidden=step===0;
 $('#status').textContent=title+'. Pantalla '+(step+1)+' de 16.';
 next.innerHTML=step===14?'Ver tarjetas':step===15?icon('again')+'Volver a vivirlo':step===12?'Leer la carta':'Siguiente';
 prev.setAttribute('aria-label',step===13&&slide?'Parte anterior':'Pantalla anterior');
 if(!step)stage.innerHTML=front;
 else stage.innerHTML=`<section class="scene step${step}" aria-label="${title}"><div class="center">${page()}</div></section>`;
 if(step===13)$('.backPhoto').style.backgroundImage='url(9-14.webp)';
 else $('.backPhoto').style.backgroundImage='';
 countNumbers();
 document.querySelectorAll('.confetti').forEach(c=>c.remove());
 if(step===8)celebrate();
 renderSlide();if(step===15)setupCards();else motionText();loadNext();
 if(returnFocus){(step?next:$('#open')).focus({preventScroll:true});returnFocus=false}
}
function go(n,part=0){
 if(opening||n<0||n>15)return;
 returnFocus=document.activeElement.matches('button:not(#audio)')&&document.activeElement.matches(':focus-visible');
 const from=step;
 clearTimeout(timer);cancelAnimationFrame(ticking);
 step=n;slide=part;soundtrack();
 if(motion.matches||!available){paint();return}
 opening=true;
 transition(from,n);
}
function advance(){
 if(opening)return;
 if(step===13&&slide<count()-1){selectSlide(slide+1);return}
 go((step+1)%16);
}
function back(){
 if(opening||!step)return;
 if(step===13&&slide){selectSlide(slide-1);return}
 go(step-1,step===14?letter.length-1:0);
}
prev.onclick=back;next.onclick=advance;
let startPoint=null,lastSwipe=-Infinity;
stage.addEventListener('touchstart',e=>{
 startPoint=e.touches.length===1?e.touches[0]:null;
},{passive:true});
stage.addEventListener('touchend',e=>{
 if(document.querySelector(".souvenir dialog[open]"))return;
 if(!startPoint||opening||!step)return;
 let dx=e.changedTouches[0].pageX-startPoint.pageX,dy=e.changedTouches[0].pageY-startPoint.pageY;
 startPoint=null;
 if(Math.abs(dx)<50||Math.abs(dy)>Math.abs(dx)*.66)return;
 lastSwipe=performance.now();
 if(step===15){changeCard(dx<0?1:-1);return}
 if(galleries[step]&&((dx<0&&slide<count()-1)||(dx>0&&slide>0)))selectSlide(slide+(dx<0?1:-1));
 else if(dx>0)back();else if(step<15)advance();
},{passive:true});
stage.addEventListener('click',e=>{
 if(opening||performance.now()-lastSwipe<320||getSelection()?.toString())return;
 if(step===0){if(e.target.closest('.gift,#open'))advance();return}
 if(step>=14||mediaControl(e))return;
 if(galleries[step]&&e.target.closest('.slides')){
  const rect=$('.slides').getBoundingClientRect();
  let dir=e.clientX<rect.x+rect.width*.36?-1:1;
  selectSlide((slide+dir+count())%count());return;
 }
 if(e.clientX<innerWidth*.17)back();else advance();
});
document.addEventListener('keydown',e=>{
 if(document.querySelector(".souvenir dialog[open]"))return;
 if(e.repeat||e.altKey||e.metaKey||e.ctrlKey||opening)return;
 if(step===15&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();changeCard(e.key==='ArrowLeft'?-1:1);return}
 if(e.key==='ArrowLeft'){e.preventDefault();back()}
 else if(e.key==='ArrowRight'||(['Enter',' '].includes(e.key)&&!e.target.closest('button'))){e.preventDefault();advance()}
 else if(e.key.toLowerCase()==='m')audioBtn.click();
});
document.addEventListener('visibilitychange',schedule);
motion.addEventListener?.('change',()=>{paused=motion.matches;if(motion.matches)stopMotion();schedule();indicators()});
audioUI();paint();
