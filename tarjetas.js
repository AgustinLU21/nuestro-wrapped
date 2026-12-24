const designs=[
 ['El año','9-13','#82052d','#ffc7d8','#fff2dc'],
 ['El beso','rec5','#181738','#ff9184','#fff3df'],
 ['Nosotros','rec4','#ffcfda','#ac0036','#520c2a']
];
let chosen=0, cardVersion=0;
function cardPage(){
 return `<div class="souvenir"><div class="cardStack"><canvas width="1080" height="1920" role="img"></canvas></div><aside>
 <h2>Elegí tu <em>tarjeta.</em></h2>
 <div class="choices">${designs.map(([label],i)=>`<button data-design="${i}">${label}</button>`).join('')}</div>
 <div class="actions"><button class="send" disabled>Compartir</button><button class="save" disabled>Descargar</button></div>
 <p class="hint" role="status"></p></aside><dialog aria-labelledby="shareTitle"><h3 id="shareTitle">Compartí tu tarjeta</h3><p>Este navegador no pudo abrir el menú de apps con la foto. Descargala y elegila desde tu galería.</p><ul><li><b>Instagram</b> · Crear → Historia</li><li><b>WhatsApp</b> · Novedades → Mi estado</li></ul><button class="saveCopy">Descargar imagen</button><button class="dismiss">Cerrar</button></dialog></div>`;
}
function changeCard(dir){chosen=(chosen+dir+designs.length)%designs.length;setupCards(dir)}
async function setupCards(direction){
 const version=++cardVersion, k=chosen, root=document.querySelector('.souvenir');
 const [label,id,bg,accent,ink]=designs[k],canvas=root.querySelector('.cardStack canvas:not(.outgoing)'),ctx=canvas.getContext('2d');
 const old=Number(canvas.dataset.renderedCard);
 const dir=direction||Math.sign(k-old)||1;
 const dialog=root.querySelector('dialog');
 dialog.querySelector('.dismiss').onclick=()=>dialog.close();
 const save=root.querySelector('.save'),send=root.querySelector('.send'),hint=root.querySelector('.hint');
 root.querySelectorAll('.choices button[data-design]').forEach(btn=>{
  const i=Number(btn.dataset.design);
  btn.setAttribute('aria-pressed',String(k===i));
  btn.onclick=()=>{chosen=i;setupCards()};
 });
 save.disabled=send.disabled=true;
 hint.textContent='Preparando tu tarjeta…';
 canvas.setAttribute('aria-label',label+' · '+tiles[id]);
 const photo=new Image(); photo.src=photoURL(id);
 try{
 await Promise.all([photo.decode(),...['700 48px DM','88px Caveat','120px Fraunces'].map(f=>document.fonts.load(f).catch(()=>{}))]);
 if(version!==cardVersion||!root.isConnected)return;
 const animate=canvas.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
 root.querySelector('.outgoing')?.remove();
 canvas.getAnimations?.().forEach(a=>a.cancel());
 if(animate&&Number.isFinite(old)&&old!==k){
  const ghost=canvas.cloneNode(false);
  ghost.className='outgoing';ghost.setAttribute('aria-hidden','true');
  ghost.getContext('2d').drawImage(canvas,0,0);
  canvas.after(ghost);
  const exit=ghost.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateX('+(-dir*31)+'%) rotate('+(-dir*10)+'deg) scale(.87)'}],{duration:350,easing:'ease-in',fill:'forwards'});
  exit.onfinish=exit.oncancel=()=>ghost.remove();
 }
 canvas.dataset.renderedCard=k;
 function rect(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
 function line(t,y,font,color=ink,x=540,max=950){
  ctx.fillStyle=color;ctx.font=font;ctx.textAlign='center';ctx.fillText(t,x,y,max)
 }
 function star(x,y,r){
  ctx.fillStyle=accent;ctx.beginPath();ctx.moveTo(x,y-r);
  for(const [a,b] of [[r,0],[0,r],[-r,0],[0,-r]])ctx.quadraticCurveTo(x,y,x+a,y+b);
  ctx.fill()
 }
 function frame(x,y,w,h,angle){
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);
  rect(-w/2-15,-h/2-15,w+30,h+30,'#fff8ee');
  const scale=Math.max(w/photo.naturalWidth,h/photo.naturalHeight),sw=w/scale,sh=h/scale;
  ctx.drawImage(photo,(photo.naturalWidth-sw)/2,(photo.naturalHeight-sh)/2,sw,sh,-w/2,-h/2,w,h);
  ctx.restore()
 }
 rect(0,0,1080,1920,bg);
 ctx.strokeStyle=accent;ctx.lineWidth=16;
 for(let i=0;i<4;i++){
  ctx.beginPath();ctx.ellipse(k===1?1000:5,k===2?1200:650,230+i*42,740+i*34,.68,0,Math.PI*2);ctx.stroke()
 }
 line('N U E S T R O   W R A P P E D    /    2 0 2 6',164,'700 38px DM');
 if(k===0){
  line('224 días',418,'212px Fraunces');line('de novios',530,'112px Caveat',accent);
  frame(540,921,875,632,-.055);
  line('4.783 fotos',1450,'147px Fraunces');
  line('y todavía nos faltan muchísimas.',1570,'74px Caveat',accent);
 }else if(k===1){
  frame(540,800,726,1088,.042);
  line('Mi parte favorita',1490,'100px Fraunces');
  line('del 2026 fuiste vos.',1610,'107px Caveat',accent);
 }else{
  line('Nuestro plan',371,'118px Fraunces');
  line('favorito',539,'174px Fraunces',accent);
  frame(540,965,887,690,.058);
  line('es estar juntos.',1510,'128px Caveat');
  line('15   /   05   /   2026',1620,'700 42px DM',accent);
 }
 star(105,290,55);star(957,1295,82);star(100,1640,39);
 rect(84,1708,912,3,ink);line('Agustín  +  Rocío',1810,'700 54px DM');
 if(animate&&old!==k)canvas.animate([
  {opacity:0,transform:'translateX('+(dir*35)+'%) rotate('+(dir*9)+'deg) scale(.86)'},
  {opacity:1,transform:'translateX('+(-dir*1.8)+'%) rotate('+(-dir*1.6)+'deg) scale(1.01)',offset:.78},
  {opacity:1,transform:'none'}
 ],{duration:540,easing:'cubic-bezier(.22,.72,.24,1)'});
 const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.95));
 if(!blob)throw Error();
 if(version!==cardVersion)return;
 const name='Nuestro-Wrapped-2026-'+(k+1)+'.jpg';
 const file=new File([blob],name,{type:'image/jpeg'});
 let canShare=typeof navigator.share==='function';
 try{if(canShare&&navigator.canShare)canShare=navigator.canShare({files:[file]})}catch{canShare=false}
 function download(){
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
  hint.textContent='Buscá la imagen en Descargas para subirla a tu historia o estado.';
 }
 save.disabled=false;save.onclick=download;
 dialog.querySelector('.saveCopy').onclick=()=>{download();dialog.close()};
 function fallback(){
  if(typeof dialog.showModal==='function')dialog.showModal();
  else download();
 }
 send.disabled=false;
 send.onclick=async()=>{
  if(!canShare)return fallback();
  try{await navigator.share({files:[file]})}
  catch(err){if(err.name!=='AbortError')fallback()}
 };
 hint.textContent=canShare?'Para subirla a tu historia, elegí Instagram y después Historias si aparece. También podés descargarla.':'Guardá la tarjeta y subila desde tu galería. Tocá Compartir para ver cómo.';
 }catch(e){if(version===cardVersion)hint.textContent='No se pudo cargar la tarjeta. Tocá su nombre para reintentar.'}
}
