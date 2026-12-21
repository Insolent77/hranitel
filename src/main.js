import {sky,cabin,boy} from './cuts.js';
import { festiveBack } from './greeting.js';
import { paintPage } from './edition.js?v=honey';
import { createAmbience } from './ambience.js';
'use strict';
const assets={"desk": "./assets/desk.webp", "art": [{"url": "./assets/illustration-1.webp", "name": "Тимофей за монитором", "alt": "Тимофей видит светящееся обращение на экране в заснеженной дежурке."}, {"url": "./assets/illustration-2.webp", "name": "Путь через Тарный лабиринт", "alt": "Посылка едет по извилистой ленте между заснеженными коробами."}, {"url": "./assets/illustration-3.webp", "name": "Морозное окно", "alt": "Свет новогоднего праздника за морозным окном."}], "scene": "./assets/scene.webp", "cover": "./assets/cover.webp", "binding": "./assets/binding.webp", "paper": "./assets/paper.webp", "prints": ["./assets/folio-1.webp", "./assets/folio-2.webp", "./assets/folio-3.webp", "./assets/folio-4.webp", "./assets/folio-5.webp", "./assets/folio-6.webp", "./assets/folio-7.webp", "./assets/folio-8.webp", "./assets/folio-9.webp", "./assets/folio-10.webp"], "hardware": "./assets/hardware.webp", "board": "./assets/board.webp", "edge": "./assets/edge.webp", "liner": "./assets/liner.webp"}, story=[
  "В некотором царстве, в Логистическом государстве жил да был добрый молодец Тимофей. Однажды вечером огни гирлянды отражались в его мониторе, а новых обращений всё не было и не было. И вдруг пришло одно, да такое, каких Тимофей прежде не видывал: «В пункте выдачи застряла посылка с новогодним чудом, без него Нового года не будет! Прошу СРОЧНО включиться в работу старшего специалиста!».",
  "Тимофей не был старшим специалистом, он был простым Хранителем Троп. Так в Логистическом царстве звали саппортов: они помогали находить дорогу заблудившимся посылкам, когда те сбивались от привычного маршрута. Не смог Тимофей пройти мимо: как же оставить кого-то без Нового года? И взялся он проводить чудо до самого получателя.",
  "Три дня и три ночи призывал Тимофей пункт выдачи к ответу, а в ответ тишина, да и только. На третью ночь приснилось ему Мудрое древо NDD. И молвило ему древо: Если хочешь получить ответ от пункта выдачи, есть у тебя три дороги. На телефон позвонишь – автоответчика услышишь, на почту напишешь – придёт за тобой братство Контроля Качества и запишет тебя в боттом-лист, к капитану сходишь – подскажет он путь тебе. Ну конечно, как же Тимофей мог забыть! Когда ни одна инструкция древа не помогает, есть верный проводник – капитан.",
  "Пришёл Тимофей к капитану, а тот ему и отвечает «А проверял ли ты этот пункт выдачи на смену юридического лица? Может ты взывал ПВЗ по старым данным, а надо было по новым?». А ведь и вправду не проверил он этот пункт выдачи как следует. Собрался Тимофей со всеми силами, побежал проверять данные пункта выдачи и нашёл и новый телефон для связи, и почту.",
  "Обрадованный своей находке, набрал он заветные цифры – на другом конце провода после нескольких гудков, услышал он заветное «Алло». Рассказал Тимофей, что на пункте выдачи хранится новогоднее чудо и что его нужно срочно передать курьеру на доставку. Пообещал ему голос на другом конце, что отправит чудо сегодня же.",
  "И отправилось новогоднее чудо сквозь Тарный лабиринт, где коробов было — видимо-невидимо. Ленты там вились, как тёмные реки, посылки теснились на каждом повороте, а посылки оттуда выбирались наружу не быстрее, чем сани из глубокого сугроба. Но чудо упрямо пробиралось дальше — ведь впереди его ждал чей-то Новый год.",
  "А впереди лежали Западные палаты подмен. Ходили легенды, будто некоторые коробки выходили оттуда странно полегчавшими, а вместо заветного подарка у них внутри могла плескаться одинокая бутылка воды или шуршать кулёк гречки. Поэтому новогоднее чудо прижало к себе свой ярлык покрепче и поспешило проскочить дальше!",
  "Всё это время Тимофей не отрывался от волшебной карты троп, где путь посылки отмечали огоньки сканировок. И вот последний огонёк замер у самого пункта выдачи, где её ждал получатель. Тимофей заглянул в Книгу прибытия и увидел: новогоднее чудо уже стоит у порога, а имени его там нет. Тогда Хранитель Троп передал весточку на пункт выдачи и указал на потерявшийся след. Сотрудники сверились, вписали её в Книгу прибытия — и невидимые ворота наконец открылись.",
  "Вскоре чудо оказалось у получателя, стоило получателю прижать посылку к груди, как в мире проснулся дух Нового года: гирлянда засияла теплее, запахло мандаринами, кто-то позвонил тем, кого любит, и в сердце снова стало светло. Оказалось, новогоднее чудо проехало весь этот путь, чтобы напомнить: праздник приходит туда, где ждут, любят и помогают друг другу. И без простого Хранителя Троп Тимофея этот Новый год мог просто не успеть постучаться в дверь."
];
const [beginning,keeper,tree,captain,call,labyrinth,palace,map,finale]=story;

const arrival=map.indexOf('Тогда Хранитель');
const pages=[
  {alt:'Тимофей с лупой у заснеженного окна.'},
  {text:[beginning]},
  {text:[keeper,tree,captain]},
  {alt:'Тимофей перед Мудрым древом и тремя дорогами.'},
  {text:[call,labyrinth]},
  {alt:'Золотая посылка на ленте Тарного лабиринта.'},
  {alt:'Западные палаты подмен. Эльф у весов и коробок.'},
  {text:[palace,map.slice(0,arrival).trim()]},
  {text:[map.slice(arrival),finale]},
  {alt:'Девочка обнимает посылку у круглого морозного окна.'}
];
const el=id=>document.getElementById(id);
const small=matchMedia('(max-width:620px)');
const root=document.documentElement;
for(const name of ['desk','cover','binding','scene'])assets[name]=new URL(assets[name],document.baseURI).href;
root.style.setProperty('--desk','url('+assets.desk+')');
root.style.setProperty('--cover','url('+assets.cover+')');
root.style.setProperty('--binding','url('+assets.binding+')');
root.style.setProperty('--ref','url('+assets.scene+')');
const volume=el('volume'), spread=volume.querySelector('.spread');
const physical=el('physical');
const scene=document.createElement('div');scene.className='tableau';scene.setAttribute('aria-hidden','true');
scene.innerHTML='<i class="surround"></i><i class="still"></i><i class="seamlight"></i><i class="photo-lid"></i><i class="clasp-shade"></i><i class="brass"></i>';
volume.prepend(scene);
function alignCover(){
 if(!volume.offsetWidth)return;
 const w=physical.offsetWidth,h=physical.offsetHeight;
 if(!w||!h)return;
 // Match the resting Blender camera in CSS, including perspective division.
 const width=document.documentElement.clientWidth,height=volume.offsetHeight+132;
 const unit=v=>{const d=Math.hypot(...v);return v.map(n=>n/d)};
 const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const dot=(a,b)=>a.reduce((v,n,i)=>v+n*b[i],0);
 const view=unit([-.29,-.78,1]),right=unit(cross([-.22,1,0],view)),up=cross(view,right);
 const lens=1/(2*Math.tan(Math.PI/15)),distance=Math.max(small.matches?1.84:1.64,1.59*height/width)*lens;
 const corners=[[-.01,.005],[1,.005],[1,-1.345],[-.01,-1.345]].map(([x,y])=>{
  const delta=[x-.48,y+.67,.157-.052],scale=height*lens/(distance-dot(delta,view));
  return [volume.offsetWidth/2+scale*dot(delta,right)-physical.offsetLeft,volume.offsetHeight/2-scale*dot(delta,up)-physical.offsetTop];
 }); const local=[[w*.5,h*.007],[w*.996,h*.007],[w*.996,h*.958],[w*.5,h*.958]];
 const m=[];
 local.forEach(([x,y],i)=>{const [u,v]=corners[i];m.push([x,y,1,0,0,0,-u*x,-u*y,u],[0,0,0,x,y,1,-v*x,-v*y,v])});
 for(let c=0;c<8;c++){let k=c;for(let r=c+1;r<8;r++)if(Math.abs(m[r][c])>Math.abs(m[k][c]))k=r;[m[c],m[k]]=[m[k],m[c]];const a=m[c][c];for(let j=c;j<=8;j++)m[c][j]/=a;for(let r=0;r<8;r++)if(r!==c){const a=m[r][c];for(let j=c;j<=8;j++)m[r][j]-=a*m[c][j]}}
 const [a,b,c,d,e,f,g,hp]=m.map(r=>r[8]);physical.style.setProperty('--rest','matrix3d('+[a,d,0,g,b,e,0,hp,-.23,-.76,1,-.00015,c,f,0,1].join(',')+')');
}
alignCover();window.addEventListener('resize',alignCover);
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const copy=el('sheetcopy');copy.replaceChildren();
// Keep the full story selectable. The illustrated initial contains its real letter.
const paragraphs=[...story.slice(0,3),story[3]+' '+story[4],...story.slice(5)];
for(const [i,text] of paragraphs.entries()){
 const paragraph=document.createElement('p');
 if(i===0){
   const initial=document.createElement('span');
   initial.className='detail initial';initial.textContent=text[0];
   paragraph.append(initial,text.slice(1));
 }else{
   if(i===4||i===7){
     const picture=document.createElement('span');
     picture.className='detail '+(i===4?'conveyor':'window');
     picture.setAttribute('role','img');
     picture.setAttribute('aria-label',assets.art[i===4?1:2].alt);
     paragraph.append(picture);
   }
   paragraph.append(text);
 }
 copy.append(paragraph);
}
const step=()=>small.matches?1:2;
let index=0, state='closed', sheet=false, revision=0, activeLeaf=null;
const printed=new Map();
function place(node,i){
 const page=pages[i];
 if(!page){node.replaceChildren();return}
 if(!printed.has(i)){
  const canvas=document.createElement('canvas');
  const refresh=()=>{
   const url=canvas.toDataURL('image/webp',.94);
   printed.set(i,url);
   for(const img of physical.querySelectorAll('img[data-folio="'+i+'"]'))img.src=url;
   surfaceCache.clear();
  };
  paintPage(canvas,page,i,assets,refresh);
  refresh();
 }
 const img=new Image();img.className='edition';img.dataset.folio=i;
 img.alt=page.text?page.text.join(' '):page.alt;
 img.src=printed.get(i);node.replaceChildren(img);
}
function shadeFold(page){
 const share=Math.floor(page/2)/(pages.length/2-1);
 el('left').style.setProperty('--fold',.52+.48*share);
 el('right').style.setProperty('--fold',1-.48*share);
}
function draw(){shadeFold(index);const single=step()===1;el('left').setAttribute('aria-hidden',String(single));if(single){el('left').replaceChildren();place(el('right'),index)}else{place(el('left'),index);place(el('right'),index+1)}const end=Math.min(index+step(),pages.length);el('count').textContent=(!single&&end>index+1?(index+1)+'–'+end:String(index+1))+' / '+pages.length;el('prev').disabled=false;if(prologue)el('count').textContent='Пролог';el('next').disabled=printedBack;if(printedBack)el('count').textContent='Конец'}
function sparks(n,soft=false){const rect=volume.getBoundingClientRect();for(let i=0;i<n;i++){const e=document.createElement('span');e.className='spark';e.setAttribute('aria-hidden','true');e.textContent=i%4?'✦':'❄';const x=rect.left+rect.width*(.27+Math.random()*.46),y=rect.top+rect.height*(.4+Math.random()*.38),dx=(Math.random()-.5)*(soft?150:420),dy=-(55+Math.random()*(soft?90:245));Object.assign(e.style,{left:x+'px',top:y+'px',fontSize:(7+Math.random()*12)+'px'});document.body.append(e);const a=e.animate([{opacity:0,transform:'scale(.3)'},{opacity:.95,offset:.22},{opacity:0,transform:'translate('+dx+'px,'+dy+'px) rotate(75deg) scale(.5)'}],{duration:900+Math.random()*700,delay:Math.random()*170,easing:'ease-out'});a.onfinish=()=>e.remove()}}
 const sound=document.createElement('button');sound.className='ghost sound-toggle';sound.setAttribute('aria-pressed','true');sound.textContent='Звук включён';
 const ambience=createAmbience();
 function syncSound(){ambience(audioCtx,audible&&voice.paused&&!sheet&&!document.hidden&&(state==='opening'||state==='opened'))}
 document.addEventListener('visibilitychange',syncSound);
 let audible=true,audioCtx=null,noise=null;
 function prepareAudio(){if(!audible)return;try{if(!audioCtx){audioCtx=new (window.AudioContext||window.webkitAudioContext)();noise=audioCtx.createBuffer(1,audioCtx.sampleRate,audioCtx.sampleRate);const data=noise.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1}if(audioCtx.state==='suspended')audioCtx.resume().catch(()=>{})}catch{}}
 function rustle(binding=false){if(!audible||!audioCtx||audioCtx.state!=='running')return;
  if(!binding){
   const ctx=audioCtx,now=ctx.currentTime,rate=.93+Math.random()*.14;
   // Fingertip friction, flexing paper, then the soft impact on the stack.
   function grain(offset,duration,hz,level,q){
    const src=ctx.createBufferSource(),bp=ctx.createBiquadFilter(),amp=ctx.createGain(),t=now+offset*rate;
    src.buffer=noise;src.loop=true;bp.type='bandpass';bp.Q.value=q;
    bp.frequency.setValueAtTime(hz/rate,t);bp.frequency.exponentialRampToValueAtTime(hz*.63,t+duration);
    amp.gain.setValueAtTime(.00001,t);amp.gain.linearRampToValueAtTime(level,t+duration*.13);
    amp.gain.exponentialRampToValueAtTime(.00001,t+duration);
    src.connect(bp).connect(amp).connect(ctx.destination);src.start(t,Math.random());src.stop(t+duration);
   }
   grain(0,.15,4700,.032,.8);grain(.09,.47,1150,.072,.75);
   for(let i=0;i<14;i++)grain(.13+i*.027,.06+Math.random()*.09,2100+Math.random()*3500,.012+Math.random()*.023,1);
   grain(.45,.24,690,.085,1.3);grain(.57,.18,330,.13,.8);grain(.59,.19,2200,.035,.7);return;
  }
  const t=audioCtx.currentTime,d=binding?.86:.49,s=audioCtx.createBufferSource(),f=audioCtx.createBiquadFilter(),g=audioCtx.createGain();
  s.buffer=noise;s.loop=true;f.type='bandpass';f.Q.value=binding?.85:1.2;f.frequency.setValueAtTime(binding?320:1700,t);f.frequency.exponentialRampToValueAtTime(binding?650:3400,t+d*.44);f.frequency.exponentialRampToValueAtTime(binding?250:1250,t+d);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(binding?.072:.042,t+d*.37);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f).connect(g).connect(audioCtx.destination);s.start(t);s.stop(t+d);s.onended=()=>{s.disconnect();f.disconnect();g.disconnect()}
 }
 sound.onclick=()=>{audible=!audible;sound.textContent=audible?'Звук включён':'Звук выключен';sound.setAttribute('aria-pressed',String(audible));if(audible)prepareAudio();syncSound()};
document.querySelector('.bar').insertBefore(sound,document.querySelector('.modes'));
document.querySelector('video.snow-globe').autoplay=false;
const voice=el('voice'),listen=el('listen');
const voicePlay=el('voicePlay'),voiceSeek=el('voiceSeek'),voiceTitle=el('voiceTitle');
const player=document.querySelector('.narration');
let pendingSeek=null,loadingTrack=false,bookSession=false;
function openPrintedStory(){
 stopTurn();interacted=true;volume.dataset.engine='dom';
 printedBack=false;index=0;showStage(false);setState('opened');alignCover();draw();
}
let openStory=openPrintedStory;
function clockText(seconds){
 return Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0');
}
function showPosition(){
 const duration=voice.duration;
 if(!Number.isFinite(duration)||duration<=0)return;
 voiceSeek.disabled=false;
 voiceSeek.max=duration;
 const position=pendingSeek??voice.currentTime;
 voiceSeek.value=position;
 voiceSeek.style.setProperty('--played',(100*position/duration)+'%');
 el('voiceTime').textContent=clockText(position);
 el('voiceLength').textContent=clockText(duration);
 voiceSeek.setAttribute('aria-valuetext',clockText(position)+' из '+clockText(duration));
}
function voiceUI(){
 if(voice.ended)bookSession=false;
 const label=voice.paused?'Слушать сказку':'Приостановить сказку';
 voicePlay.title=label;voicePlay.setAttribute('aria-label',label);
 voicePlay.classList.toggle('playing',!voice.paused);
 voiceTitle.textContent=voice.ended?'Слушать снова':voice.paused?(voice.currentTime?'Продолжить':'Слушать сказку'):'Новогоднее чудо';
 if(loadingTrack)voiceTitle.textContent='Загрузка…';
 listen.setAttribute('aria-pressed',String(!voice.paused));listen.title=label;listen.setAttribute('aria-label',label);
 listen.querySelector('span').textContent=voice.paused?'▶':'Ⅱ';
 showPosition();
}
listen.onclick=voicePlay.onclick=()=>{
 if(!voice.paused){voice.pause();return}
 if(!sheet){
   if(!bookSession||state!=='opened'||prologue||printedBack||el('next').disabled)openStory();
   bookSession=true;
 }
 if(voice.error)voice.load();
 voice.play().catch(error=>{
   if(error.name!=='AbortError')voiceTitle.textContent='Ошибка. Повторить';
 });
};
el('voiceStop').onclick=()=>{bookSession=false;pendingSeek=null;voice.pause();voice.currentTime=0;voiceUI()};
voiceSeek.oninput=async()=>{
 const target=Number(voiceSeek.value);
 if(!loadingTrack&&voice.seekable.length&&voice.seekable.end(voice.seekable.length-1)>=target){
   voice.currentTime=target;showPosition();return;
 }
 // Some static servers do not serve byte ranges. Fetch once, only on seek.
 pendingSeek=target;showPosition();
 if(loadingTrack)return;
 loadingTrack=true;voiceUI();
 try{
   const response=await fetch(voice.src,{cache:'no-store'});
   if(!response.ok)throw Error('audio');
   const file=await response.blob();
   if(pendingSeek===null)return;
   const resume=!voice.paused,sourceSheet=sheet;
   voice.src=URL.createObjectURL(file);
   await new Promise((resolve,reject)=>{
     function done(e){
       voice.removeEventListener('loadedmetadata',done);
       voice.removeEventListener('error',done);
       if(e.type==='error')reject();else resolve();
     }
     voice.addEventListener('loadedmetadata',done);
     voice.addEventListener('error',done);
   });
   if(pendingSeek===null)return;
   voice.currentTime=pendingSeek;
   if(resume&&sheet===sourceSheet)voice.play().catch(()=>{});
 }catch{
   voiceTitle.textContent='Не удалось загрузить';
 }finally{
   pendingSeek=null;loadingTrack=false;
   if(voiceTitle.textContent==='Загрузка…')voiceUI();
 }
};
voice.onloadedmetadata=voice.ondurationchange=voice.ontimeupdate=showPosition;
voice.onplay=voice.onpause=voice.onended=()=>{voiceUI();syncSound()};
voice.onseeked=voiceUI;
voiceUI();
const clothImage=new Image();
clothImage.onload=()=>{
 const back=festiveBack(clothImage);
 root.style.setProperty('--greeting','url('+back.toDataURL('image/webp',.94)+')');
};
clothImage.src='./assets/miracle.webp';
let printedBack=false,prologue=false,stageTimer=0;
function printedStage(backwards){
  if(stageTimer||activeLeaf)return;
  rustle(true);volume.classList.add('fold-stage');
  const stamp=revision;
  stageTimer=setTimeout(()=>{
    stageTimer=0;
    if(stamp!==revision)return;
    showStage(false);
    const leaf=makeSheet(backwards?-1:1,backwards?0:-1,backwards?-1:0);
    activeLeaf=leaf;
    el('left').replaceChildren();
    leaf.play().then(()=>{
      if(stamp!==revision)return;
      leaf.remove();activeLeaf=null;
      volume.classList.remove('fold-stage');showStage(backwards);draw();
    }).catch(()=>{});
  },backwards?0:680);
}
const stageCard=document.createElement('div');stageCard.className='stage-card';stageCard.alt='Тимофей, Мудрое древо и новогодняя посылка';stageCard.setAttribute('role','img');stageCard.setAttribute('aria-label',stageCard.alt);
for(const [i,points] of [sky,cabin,boy].entries()){
 const piece=new Image();piece.src='./assets/pop-up.png';piece.alt='';
 piece.style.clipPath='polygon('+points.map(([x,y])=>x/15.36+'% '+y/10.24+'%').join(',')+')';
 piece.style.setProperty('--level',i);stageCard.append(piece);
}
volume.append(stageCard);
function showStage(value){
 prologue=value;volume.dataset.prologue=String(value);
 if(value)el('count').textContent='Пролог';
}
function setPrintedBack(value){
 printedBack=value;
 volume.classList.toggle('rear-view',value);
 if(value){
  el('count').textContent='Конец';
  el('next').disabled=true;
 }else draw();
}
const skip=document.createElement('button');skip.className='ghost';skip.textContent='Пропустить вступление';skip.hidden=true;el('start').after(skip);
let skipIntro=()=>finishCover(true);skip.onclick=()=>skipIntro();
let interacted=false;
// Build the faces once. During a turn the compositor moves only narrow textured bands.
const turnTime=860, introEnd=1980;
const clamp=t=>Math.max(0,Math.min(1,t));
const ease=t=>t*t*t*(t*(6*t-15)+10);
const coverButton=el('coverButton');
coverButton.innerHTML='<span class="board"><span class="board-front"><span class="lever-bed"></span><span class="lever"></span></span><span class="board-edge"></span><span class="board-foot"></span></span>';
const board=coverButton.querySelector('.board');
const shadow=document.createElement('div');shadow.className='opening-shadow';physical.append(shadow);
const surfaceCache=new Map();
const measure=document.createElement('div');measure.className='measure-leaf';measure.setAttribute('aria-hidden','true');physical.append(measure);
let cacheSize='',intro=[],openingAnimations=[],closingTimer=0,gesture=null;
function pageFace(number,side){
 const w=physical.offsetWidth/2,h=physical.offsetHeight,key=number+side,geometry=[w,h,step()].join('/');
 if(geometry!==cacheSize){surfaceCache.clear();cacheSize=geometry}
 if(!surfaceCache.has(key)){
  const face=document.createElement('div');face.className='paper-print '+side;
  face.style.width=w+'px';face.style.height=h+'px';measure.append(face);
  if(number<0)face.style.background="#f7e5bf";else place(face,number);face.remove();surfaceCache.set(key,face);
 }
 return surfaceCache.get(key);
}
function faceWindow(number,side,fraction,width){
 const crop=document.createElement('div');crop.className='band-face';
 const face=pageFace(number,side).cloneNode(true);
 // Each strip sees the same typeset page through a different window.
 face.style.left=(-fraction*width)+'px';crop.append(face);return crop;
}
function makeSheet(direction,frontPage,backPage,bandCount=12){
 const w=physical.offsetWidth/2,h=physical.offsetHeight;
 const width=w*.862,depth=width/bandCount;
 const host=document.createElement('div');host.className='moving-sheet';host.setAttribute('aria-hidden','true');
 const tracks=[],samples=48;
 for(let j=0;j<bandCount;j++){
  const band=document.createElement('div');band.className='paper-band';
  band.style.width=(depth+.72)+'px';band.style.height=(h*.852)+'px';band.style.top=(h*.048)+'px';
  const pivot=direction>0?'left':'right';band.style.transformOrigin=pivot+' center';
  band.style[direction>0?'left':'right']='50%';
  const startFraction=direction>0?j*depth/w:1-(j+1)*depth/w;
  const endFraction=direction>0?1-(j+1)*depth/w:j*depth/w;
  const front=faceWindow(frontPage,direction>0?'right':'left',startFraction,w);
  const back=faceWindow(backPage,direction>0?'left':'right',endFraction,w);
  back.classList.add('reverse-face');band.append(front,back);
  for(const window of [front,back])window.firstChild.style.top=(-h*.048)+'px';
  const shade=document.createElement('i');shade.className='paper-shading';front.append(shade);back.append(shade.cloneNode());
  host.append(band);tracks.push({band,front,back,positions:[],light:[]});
 }
 for(let frame=0;frame<=samples;frame++){
  const t=frame/samples,phase=ease(t),lift=Math.sin(Math.PI*phase);
  let x=0,z=0;
  for(let j=0;j<bandCount;j++){
   const u=(j+.5)/bandCount,theta=Math.PI*phase+1.65*lift*(u-.48);
   const roll=direction*lift*(u-.5)*3.2;
   const shiftY=-lift*(4*u*u+1.6*u);
   tracks[j].positions.push({offset:t,transform:'translate3d('+(direction*x).toFixed(3)+'px,'+shiftY.toFixed(3)+'px,'+(z+.6).toFixed(3)+'px) rotateY('+(-direction*theta*180/Math.PI).toFixed(3)+'deg) skewY('+roll.toFixed(3)+'deg)'});
   tracks[j].light.push({offset:t,opacity:Math.min(.33,lift*(.10+.18*Math.sin(theta)**2+.04*u))});
   x+=depth*Math.cos(theta);z+=depth*Math.sin(theta);
  }
 }
 const animations=[];physical.append(host);
 for(const track of tracks){
  const opts={duration:turnTime,fill:'both',easing:'linear'};
  for(const [element,frames] of [[track.band,track.positions],[track.front.lastChild,track.light],[track.back.lastChild,track.light]]){
   const a=element.animate(frames,opts);a.pause();a.currentTime=0;animations.push(a);
  }
 }
 const master=animations[0];
 function seek(value){const time=clamp(value)*turnTime;for(const a of animations)a.currentTime=time}
 function play(to=1,speed=1){const rate=(to===1?1:-1)*speed;const start=document.timeline.currentTime;
  const from=master.currentTime||0;
  for(const a of animations){a.playbackRate=rate;a.play();if(start!=null)a.startTime=start-from/rate}
  return master.finished;
 }
 function remove(){animations.forEach(a=>a.cancel());host.remove()}
 return {host,master,seek,play,remove};
}
function stopTurn(){
 clearTimeout(stageTimer);stageTimer=0;volume.classList.remove("fold-stage");
 revision++;clearTimeout(closingTimer);gesture=null;
 openingAnimations.forEach(a=>a.cancel());openingAnimations=[];
 intro.forEach(s=>s.remove());intro=[];if(activeLeaf)activeLeaf.remove();activeLeaf=null;
 physical.classList.remove('in-motion');
}
function setState(v){
 if(v==='closing'&&!sheet)voice.pause();
 skip.hidden=v!=='opening';state=v;syncSound();volume.className='volume '+v;spread.setAttribute('aria-hidden',String(v==='closed'||v==='closing'));
 coverButton.disabled=v!=='closed';el('start').hidden=v!=='closed';el('controls').hidden=v!=='opened';
}
function peek(on){if(state==='closed')volume.classList.toggle('peek',on)}
const hit=coverButton.parentElement;
hit.addEventListener('pointerenter',e=>peek(e.pointerType!=='touch'));
hit.addEventListener('pointerleave',()=>peek(false));
coverButton.addEventListener('focus',()=>peek(coverButton.matches(':focus-visible')));
coverButton.addEventListener('blur',()=>peek(false));
function later(stamp,ms,fn){setTimeout(()=>{if(revision===stamp)fn()},ms)}
function finishCover(open){
 stopTurn();index=0;showStage(open);setState(open?'opened':'closed');draw();
 (open?el('next'):el('start')).focus({preventScroll:true});
}
function travelCover(open){
 stopTurn();interacted=true;volume.dataset.engine='dom';el('bookmode').classList.add('bound-fallback');alignCover();prepareAudio();rustle(true);

 const stamp=revision,from=getComputedStyle(physical).transform;
 const rotation=getComputedStyle(board).transform;const angle=open&&rotation!=='none'?Math.atan2(new DOMMatrix(rotation).m31,new DOMMatrix(rotation).m11)*180/Math.PI:open?0:-179.9;
 const begin=()=>{if(revision!==stamp)return;
  index=0;showStage(open);draw();
  const duration=open?introEnd:1450;
  const opts={duration,fill:'both',easing:'cubic-bezier(.42,0,.24,1)'};
  const destination=open?getComputedStyle(physical).getPropertyValue('--reading-view').trim():getComputedStyle(physical).getPropertyValue('--rest').trim();
  const end=open?-179.9:0;
  openingAnimations.push(physical.animate([{transform:from},{transform:destination}],opts),
   board.animate([{transform:'rotateY('+angle+'deg)'},{transform:'rotateY('+end+'deg)'}],opts),
   el('left').animate([{transform:'rotateY('+(180+angle)+'deg)'},{transform:'rotateY('+(180+end)+'deg)'}],opts));
  later(stamp,duration,()=>finishCover(open));
 };
 setState(open?'opening':'closing');
 if(!open&&index){const leaf=makeSheet(-1,index,0,8);intro.push(leaf);leaf.play(1,2.4).catch(()=>{});later(stamp,365,()=>{leaf.remove();begin()})}
 else begin();
}
function openBook(){if(state==='closed')travelCover(true)}
function shut(){clearTimeout(stageTimer);stageTimer=0;showStage(false);if(printedBack)setPrintedBack(false);if(state==='opened')travelCover(false)}
function beginTurn(dir){
 const target=index+dir*step();if(stageTimer||prologue||printedBack||sheet||state!=='opened'||activeLeaf||target<0||target>=pages.length)return null;

 const mobile=step()===1;
 const front=dir>0?(mobile?index:index+1):(mobile?target:index);
 const back=dir>0?target:(mobile?target:target+1);
 shadeFold(target);prepareAudio();rustle();activeLeaf=makeSheet(dir,front,back);physical.classList.add('in-motion');
 if(dir>0)place(el('right'),mobile?target:target+1);
 else if(!mobile)place(el('left'),target);
 return {leaf:activeLeaf,target,dir};
}
function finishTurn(action,complete){
 if(!action)return;const stamp=revision;
 action.leaf.play(complete?1:0).then(()=>{
  if(stamp!==revision||activeLeaf!==action.leaf)return;
  if(complete)index=action.target;
  draw();activeLeaf.remove();activeLeaf=null;physical.classList.remove('in-motion');
 }).catch(()=>{});
}
function turn(dir){
 if(state!=='opened'||activeLeaf||sheet)return;
 if(stageTimer)return;
 if(prologue&&dir<0){shut();return}
 if(prologue||dir<0&&index===0){printedStage(!prologue);return}
 if(printedBack||dir>0&&index+step()>=pages.length){
  rustle(true);setPrintedBack(dir>0);return;
 }
 finishTurn(beginTurn(dir),true);
}
function visibleRect(){return (step()===1?el('right'):spread).getBoundingClientRect()}
spread.addEventListener('pointerdown',e=>{
 if(e.button!==0||state!=='opened'||activeLeaf)return;
 const r=visibleRect(),u=(e.clientX-r.left)/r.width;
 if(!e.isPrimary)return;
 const dir=u>.5?1:-1;
 gesture={x:e.clientX,y:e.clientY,dir,tap:u<.13||u>.87,swiped:false,id:e.pointerId,progress:0,action:null};
 spread.setPointerCapture(e.pointerId);
});
spread.addEventListener('pointermove',e=>{
 if(!gesture||gesture.id!==e.pointerId)return;
 const delta=gesture.x-e.clientX,dy=e.clientY-gesture.y;if(!gesture.action&&Math.abs(delta)>12&&Math.abs(delta)>Math.abs(dy)*1.5){gesture.dir=Math.sign(delta);gesture.swiped=true}const dx=delta*gesture.dir;
 if(!gesture.action&&Math.abs(dy)>18&&Math.abs(dy)>Math.abs(dx)){gesture=null;return}
 if(!gesture.action&&gesture.swiped)gesture.action=beginTurn(gesture.dir);
 if(gesture.action){gesture.progress=clamp(dx/(el('right').offsetWidth*.86));gesture.action.leaf.seek(gesture.progress)}
});
function release(e,cancel){
 if(!gesture||gesture.id!==e.pointerId)return;
 const g=gesture;gesture=null;if(spread.hasPointerCapture(e.pointerId))spread.releasePointerCapture(e.pointerId);
 if(g.action)finishTurn(g.action,!cancel&&g.progress>.19);else if(!cancel&&(g.swiped?Math.abs(e.clientX-g.x)>40:g.tap&&Math.hypot(e.clientX-g.x,e.clientY-g.y)<10))turn(g.dir);
}
spread.addEventListener('lostpointercapture',e=>release(e,true));spread.addEventListener('pointerup',e=>release(e,false));spread.addEventListener('pointercancel',e=>release(e,true));


function switchMode(useSheet){if(sheet===useSheet)return;stopTurn();if(state==='opening')setState('opened');if(state==='closing'){index=0;setState('closed')}sheet=useSheet;sound.hidden=sheet;
 voice.pause();
 if(sheet)voice.after(player);else sound.before(player);
 syncSound();const globe=document.querySelector('video.snow-globe');if(sheet)globe.play().catch(()=>{});else globe.pause();el('bookmode').hidden=sheet;el('sheetmode').hidden=!sheet;el('modeBook').setAttribute('aria-pressed',String(!sheet));el('modeSheet').setAttribute('aria-pressed',String(sheet));if(!sheet){alignCover();if(state==='opened')draw()}window.scrollTo(0,0)}
el('coverButton').onclick=el('start').onclick=openBook;el('close').onclick=shut;el('prev').onclick=()=>turn(-1);el('next').onclick=()=>turn(1);el('modeBook').onclick=()=>switchMode(false);el('modeSheet').onclick=()=>switchMode(true);
el('fullBook').onclick=()=>{
  switchMode(false);
  el(state==='closed'?'start':'next').focus({preventScroll:true});
};
switchMode(true);
document.addEventListener('keydown',e=>{if(sheet||state!=='opened'||e.target===voiceSeek)return;if(['ArrowLeft','ArrowRight','Escape'].includes(e.key)){e.preventDefault();if(e.key==='Escape')shut();else turn(e.key==='ArrowRight'?1:-1)}});
let resizeTimer,previousStep=step(),portraitPage=null;window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{if(volume.dataset.engine==='webgl'||sheet||state==='closed')return;if(activeLeaf)stopTurn();const stride=step();if(stride!==previousStep){if(stride===2){portraitPage=index;index-=index%2}else if(portraitPage!==null&&Math.floor(portraitPage/2)===Math.floor(index/2)){index=portraitPage}previousStep=stride}draw()},100)});



// The scene is expressed in page widths; the spine is x=0 and the table is z=0.
async function installBookScene(){
 const canvas=document.createElement('canvas');
 const {makeRenderer}=await import('./volume.js?v=honey');
 const engine=await makeRenderer(canvas,assets,small.matches,pages);
 if(interacted||canvas.getContext('webgl2')?.isContextLost()){engine.dispose();return}

 const n=Math.floor((pages.length-1)/2),H=1.34;
 const turns=new Float32Array(n),bends=new Float32Array(n),corners=new Float32Array(n);
 let pop=0,popStart=null,flyTurn=0,returning=false;
 let k=0,mode='closed',elapsedStart=0,cover=0,camera=0,hover=0,latch=0,aim=0,hoverSheet=-1;
 let drag=null,landing=null,lastFrame=0,raf=0,near=small.matches,ready=false,low=small.matches;
 let zoom=Number(near),pan=0,dragAim=0,dragSpeed=0,dragTime=0,focusPage=0,focusFrom=null,sceneFrames=[];
 const screenMat=new Float32Array(16);
 canvas.className='book-render';canvas.tabIndex=0;canvas.setAttribute('role','group');canvas.setAttribute('aria-label','Интерактивная книга. Открыть клавишей Enter, листать стрелками.');
 const narr=document.createElement('div');narr.className='sr';narr.setAttribute('aria-live','polite');volume.append(narr);
 const zoomButton=document.createElement('button');zoomButton.className='ghost zoom-button';zoomButton.textContent='Крупнее';
 el('controls').append(zoomButton);
 function damp(a,b,dt,t){return b+(a-b)*Math.exp(-dt/t)}
 const lerp=(a,b,t)=>a+(b-a)*t;
 function sizeCanvas(){
  if(!volume.offsetWidth)return;
  const bleed=matchMedia('(orientation:landscape) and (max-height:520px)').matches?6:66;
  const w=document.documentElement.clientWidth,h=volume.offsetHeight+2*bleed;
  canvas.style.width=w+'px';canvas.style.height=h+'px';canvas.style.left=((volume.offsetWidth-w)/2)+'px';canvas.style.top=-bleed+'px';
  const dpr=Math.min(devicePixelRatio||1,low?1.1:1.85);
  const width=Math.round(w*dpr),height=Math.round(h*dpr);
  if(canvas.width!==width||canvas.height!==height)engine.resize(width,height);
  requestDraw();
 }
 function updateUI(){
  index=k*2;engine.prepare(index);engine.prepare(index+1);setState(mode);volume.dataset.scene=mode;
  el('prev').disabled=false;
  el('next').disabled=rearTarget;
  const end=Math.min(index+2,pages.length);el('count').textContent=(near?String(index+(focusFrom??focusPage)+1):(index+1)+'–'+end)+' / '+pages.length;
  narr.textContent=mode==='opened'?pages.slice(index,end).map(p=>p.text?p.text.join(' '):p.alt).join(' '):'';
  zoomButton.hidden=!(small.matches||matchMedia('(pointer:coarse)').matches||near);zoomButton.textContent=near?'Весь разворот':'Крупнее';
  if(prologue){zoomButton.hidden=true;el('count').textContent='Пролог';narr.textContent=stageCard.alt}
  if(rearTarget){
   zoomButton.hidden=true;
   el('count').textContent='Конец';
   narr.textContent='С Новым годом!';
  }
  canvas.setAttribute('aria-label',mode==='closed'?'Открыть книгу «Новогоднее чудо»':'Книга «Новогоднее чудо». Стрелки листают страницы. Escape закрывает книгу.');
 }
 function requestDraw(){if(ready&&!raf&&!sheet&&!document.hidden)raf=requestAnimationFrame(frame)}
 function pose(t){
  if(mode==='opening'||mode==='closing'){
   const opening=mode==='opening',p=clamp((t-elapsedStart)/(opening?2100:1800));
   if(opening){
    const shot=engine.sampleOpening(p);
    pop=ease(clamp((p-.56)/.44));camera=shot.camera;cover=shot.angle+initialLift*(1-shot.angle/Math.PI);latch=Math.max(initialLatch,shot.latch);
    for(let i=0;i<n;i++){turns[i]=0;corners[i]=-.3+i*.19;bends[i]=0}
   }else{
    pop=Math.min(pop,1-ease(clamp(p/.35)));camera=1-ease(p);cover=Math.PI*(1-ease(clamp((p-(closingK?.29:.04))/(closingK?.68:.92))));latch=1-ease(clamp((p-.54)/.45));
    for(let i=0;i<n;i++)turns[i]=i<closingK?1-ease(clamp((p-(closingK-1-i)*.016)/.24)):0;
   }
   if(p>=1){mode=opening?'opened':'closed';k=0;turns.fill(0);hover=0;aim=0;camera=opening?1:0;cover=opening?Math.PI:0;updateUI();if(opening)el('next').focus({preventScroll:true});else canvas.focus({preventScroll:true})}
  }
 }
 let rearTarget=false,rearProgress=0,rearStart=0,closeAfterBack=false;
 function flipBack(value){
   rearStart=performance.now();
   rearTarget=value;hoverSheet=-1;
   rustle(true);updateUI();requestDraw();
 }
 let initialLift=0,initialLatch=0,closingK=0;
 function openScene(){if(mode!=='closed')return;showStage(true);popStart=null;flyTurn=0;near=false;focusFrom=null;focusPage=0;pan=0;zoom=Number(near);prepareAudio();initialLift=cover;initialLatch=latch;elapsedStart=performance.now();mode='opening';updateUI();if(audioCtx?.state==='suspended'&&audible)audioCtx.resume().then(()=>rustle(true)).catch(()=>{});else rustle(true);requestDraw()}
 function closeScene(){
  if(mode!=='opened'||landing||drag)return;
  if(rearTarget){closeAfterBack=true;if(rearProgress===1)flipBack(false);return}
  if(rearProgress>0)return;
  if(popStart!==null)return;showStage(false);prepareAudio();closingK=k;mode='closing';elapsedStart=performance.now();near=false;focusFrom=null;hoverSheet=-1;updateUI();rustle(true);requestDraw()}
 function startLanding(j,end,v=0){
  hoverSheet=-1;
  const from=turns[j],distance=end-from;
  const duration=Math.max(160,860*Math.pow(Math.abs(distance),.70));
  // Monotone cubic Hermite release retains velocity towards the resting side.
  const tangent=Math.sign(distance)*Math.min(Math.max(0,Math.sign(distance)*v)*duration,Math.abs(distance)*2.65);
  landing={j,end,from,tangent,duration,start:performance.now()};el('count').textContent='Листаем…';rustle();requestDraw();
 }
 function turnScene(dir){if(mode!=='opened'||landing||drag||focusFrom!==null)return;
  if(rearProgress!==Number(rearTarget))return;
  if(popStart!==null)return;
  if(prologue&&dir<0){closeScene();return}
  if(prologue||dir<0&&k===0&&(!near||focusPage===0)){
    returning=!prologue;near=false;hoverSheet=-1;popStart=performance.now();
    el('count').textContent='Листаем…';rustle(true);requestDraw();return
  }
  if(rearTarget){if(dir<0)flipBack(false);return}
  if(dir>0&&k===n&&(!near||focusPage===1)){flipBack(true);return}
  if(near&&((dir>0&&focusPage===0)||(dir<0&&focusPage===1))){focusFrom=focusPage;focusPage=1-focusPage;updateUI();sizeCanvas();requestDraw();return}
  const j=dir>0?k:k-1;if(j<0||j>=n)return;prepareAudio();hoverSheet=-1;
  corners[j]=dir>0?.48:-.48;startLanding(j,dir>0?1:0);
 }
 function frame(t){
  raf=0;if(!ready||sheet||document.hidden)return;
  const dt=lastFrame?Math.min(.10,(t-lastFrame)/1000):.016;lastFrame=t;
  pose(t);let moving=mode==='opening'||mode==='closing';
  if(mode==='closed'){hover=damp(hover,aim,dt,.20);cover=hover*8.6*Math.PI/180;latch=damp(latch,aim,dt,.16);moving=Math.abs(hover-aim)>.0006;
   for(let j=0;j<n;j++){turns[j]=j<3?hover*(.025-j*.008):0;corners[j]=-.28+j*.2}}
  if(mode==='opened'){
   for(let i=0;i<n;i++){const goal=hoverSheet===i&&!landing&&!drag?.82:0;const b=damp(bends[i],goal,dt,.12);moving||=Math.abs(b-goal)>.002;bends[i]=b}
   if(drag&&drag.started&&drag.j!=null){turns[drag.j]=damp(turns[drag.j],dragAim,dt,.042);moving=true}
   if(landing){const a=landing,x=clamp((t-a.start)/a.duration);
    const hermite=a.from+(a.end-a.from)*(3*x*x-2*x*x*x)+a.tangent*(x*x*x-2*x*x+x);
    turns[a.j]=clamp(hermite);moving=true;
    if(x===1){if(k!==a.j+a.end)focusPage=a.end?0:1;k=a.j+a.end;turns[a.j]=a.end;landing=null;updateUI();if(near)sizeCanvas()}
   }
  }
  if(popStart!==null){
   const phase=clamp((t-popStart)/1590),q=returning?1-phase:phase;
   pop=1-ease(clamp(q/.48));flyTurn=ease(clamp((q-.48)/.52));moving=true;
   if(phase===1){popStart=null;showStage(returning);near=!returning&&small.matches;updateUI()}
  }
  zoom=damp(zoom,near?1:0,dt,.16);pan=damp(pan,focusPage,dt,.15);moving||=Math.abs(zoom-(near?1:0))>.001||Math.abs(pan-focusPage)>.001;
  if(focusFrom!==null&&Math.abs(pan-focusPage)<.015){focusFrom=null;updateUI()}
  if(rearProgress!==Number(rearTarget)){
    const progress=ease(clamp((t-rearStart)/1200));
    rearProgress=rearTarget?progress:1-progress;
    moving=true;
    if(rearProgress===1&&rearTarget&&closeAfterBack)flipBack(false);else if(!rearProgress&&!rearTarget&&closeAfterBack){closeAfterBack=false;closeScene()}
  }
  engine.render({cover,latch,camera,turns,bends,corners,zoom,pan,pop,flyTurn,back:rearProgress},screenMat);
  if(!moving&&(mode==='closed'||rearTarget))requestDraw();
  if(moving){sceneFrames.push(dt);if(sceneFrames.length===38){const avg=sceneFrames.reduce((a,b)=>a+b)/38;if(avg>.026&&!low){low=true;sizeCanvas()}sceneFrames=[]}requestDraw()}
 }
 function screenPoint(x,y,z){const m=screenMat,w=m[3]*x+m[7]*y+m[11]*z+m[15],r=canvas.getBoundingClientRect();
 return {x:r.left+r.width*((m[0]*x+m[4]*y+m[8]*z+m[12])/w+1)*.5,y:r.top+r.height*(1-(m[1]*x+m[5]*y+m[9]*z+m[13])/w)*.5}}
 function hitPoint(x,y){
  const at=mode==='closed'?.102+n*.008:.075;
  // Invert the projected paper plane for input, including the angled photograph.
  const r=canvas.getBoundingClientRect(),nx=2*(x-r.left)/r.width-1,ny=1-2*(y-r.top)/r.height,m=screenMat;
  const a=m[0]-nx*m[3],b=m[4]-nx*m[7],c=nx*(m[15]+m[11]*at)-m[12]-m[8]*at,d=m[1]-ny*m[3],e=m[5]-ny*m[7],f=ny*(m[15]+m[11]*at)-m[13]-m[9]*at,det=a*e-b*d;
  return {x:(c*e-b*f)/det,y:(a*f-c*d)/det/H}
 }
 function pointHover(e){
  const pt=hitPoint(e.clientX,e.clientY);
  if(mode==='closed'){aim=pt.x>=-.02&&pt.x<=1.05&&pt.y>=-.02&&pt.y<=1.05&&e.pointerType!=='touch'?1:0;volume.classList.toggle('peek',!!aim);canvas.style.cursor=aim?'pointer':'default';requestDraw();return}
  if(mode!=='opened'||popStart!==null||landing||drag||prologue||rearTarget||rearProgress>0)return;
  const j=pt.x>0?k:k-1,abs=Math.abs(pt.x);
  const valid=j>=0&&j<n&&abs<1.04&&pt.y>-.025&&pt.y<1.025;
  hoverSheet=valid&&abs>.66&&(pt.y<.29||pt.y>.71)&&e.pointerType!=='touch'?j:-1;
  if(hoverSheet>=0)corners[j]=pt.y>.5?1:-1;canvas.style.cursor=valid?'grab':'default';requestDraw();
 }
 let coverPress=null;
 canvas.addEventListener('pointerdown',e=>{
  if(e.button!==0||!e.isPrimary||drag||landing||focusFrom!==null||rearProgress!==Number(rearTarget))return;
  const pt=hitPoint(e.clientX,e.clientY);
  if(popStart!==null)return;
  if(!prologue&&(pt.y<-.02||pt.y>1.02||Math.abs(pt.x)>1.04))return;
  if(mode==='closed'){if(pt.x>=0)coverPress={id:e.pointerId,x:e.clientX,y:e.clientY};return}
  if(mode!=='opened')return;
  const edge=screenPoint(.96,.65,.075),spine=screenPoint(0,.65,.075);
  const u=near?(focusPage?pt.x:pt.x+1):(pt.x+1)/2;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,j:null,started:false,tap:prologue?(u<.13?-1:1):rearTarget?-1:u<.13?-1:u>.87?1:0,
   width:Math.max(100,Math.abs(edge.x-spine.x)*1.25)};
  canvas.setPointerCapture(e.pointerId);
 });
 canvas.addEventListener('pointermove',e=>{
  if(coverPress&&Math.hypot(e.clientX-coverPress.x,e.clientY-coverPress.y)>9)coverPress=null;
  if(!drag){pointHover(e);return}if(e.pointerId!==drag.id)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.started){
   if(Math.abs(dy)>9&&Math.abs(dy)>=Math.abs(dx)){drag=null;return}
   if(Math.abs(dx)<12||Math.abs(dx)<1.5*Math.abs(dy))return;
   const dir=dx<0?1:-1;drag.dir=dir;drag.started=true;drag.distance=0;
   if(prologue||rearTarget||dir===1&&k===n||dir===-1&&k===0){drag.distance=-dir*dx;return}
   if(near&&((dir===1&&focusPage===0)||(dir===-1&&focusPage===1)))return;
   const j=dir>0?k:k-1;if(j<0||j>=n){drag=null;return}
   drag.j=j;drag.source=turns[j];dragAim=drag.source;dragTime=performance.now();dragSpeed=0;
   hoverSheet=-1;el('count').textContent='Листаем…';
  }
  drag.distance=-drag.dir*dx;
  if(drag.j==null)return;
  dragAim=clamp(drag.source-dx/drag.width);corners[drag.j]=2*clamp(hitPoint(e.clientX,e.clientY).y)-1;requestDraw();
 });
 function release(e,cancel){
  if(coverPress?.id===e.pointerId){coverPress=null;if(!cancel&&mode==='closed'&&!sheet)openScene();return}
  if(!drag||drag.id!==e.pointerId)return;const g=drag;drag=null;
  if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId);
  if(!g.started){if(!cancel&&g.tap)turnScene(g.tap);return}
  const commit=!cancel&&g.distance>Math.max(32,g.width*.20);
  if(g.j==null){if(commit)turnScene(g.dir);return}
  startLanding(g.j,commit?1-g.source:g.source);
 }
 canvas.addEventListener('pointerup',e=>release(e,false));canvas.addEventListener('pointercancel',e=>release(e,true));
 canvas.addEventListener('lostpointercapture',e=>release(e,true));
 window.addEventListener('blur',()=>{coverPress=null;if(drag)release({pointerId:drag.id},true)});
 canvas.addEventListener('pointerleave',()=>{aim=0;hoverSheet=-1;volume.classList.remove('peek');requestDraw()});
 canvas.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&mode==='closed'){e.preventDefault();openScene()}});
 zoomButton.onclick=()=>{if(landing||drag)return;near=!near;updateUI();sizeCanvas()};
 const prior={openBook,shut,turn,switchMode,skipIntro};
 // Narration begins with the boy and the magnifier, bypassing both opening animations.
 openStory=()=>{
   drag=landing=focusFrom=coverPress=popStart=null;
   rearTarget=closeAfterBack=returning=false;
   rearProgress=pop=hover=aim=k=pan=focusPage=0;
   hoverSheet=-1;turns.fill(0);bends.fill(0);
   cover=Math.PI;flyTurn=camera=latch=1;
   near=small.matches;zoom=Number(near);mode='opened';
   showStage(false);updateUI();sizeCanvas();
 };
 skipIntro=()=>{if(mode==='opening'){elapsedStart=-1e9;pose(performance.now());requestDraw()}};
 function usePrintedEdition(){
  if(!ready)return;
  ready=false;openStory=openPrintedStory;cancelAnimationFrame(raf);engine.dispose();
  const page=k*2+(near?focusPage:0);canvas.remove();narr.remove();zoomButton.remove();
  openBook=prior.openBook;shut=prior.shut;turn=prior.turn;switchMode=prior.switchMode;skipIntro=prior.skipIntro;
  el('bookmode').classList.replace('gpu-book','bound-fallback');volume.dataset.engine='dom';physical.removeAttribute('aria-hidden');
  index=step()===1?page:page-page%2;setState(mode==='closed'?'closed':'opened');draw();
  el('start').onclick=openBook;el('modeSheet').onclick=()=>switchMode(true);el('modeBook').onclick=()=>switchMode(false);el('close').onclick=shut;
  if(rearTarget)setPrintedBack(true);
  delete window.bookPreview;
 }
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();usePrintedEdition()});
 const initialState=state;
 stopTurn();
 const oldSwitch=switchMode;switchMode=function(v){
  if(v===sheet)return;
  if(mode==='opening'||mode==='closing'){const opened=mode==='opening';mode=opened?'opened':'closed';cover=opened?Math.PI:0;camera=opened?1:0;pop=opened?1:0;showStage(opened);k=0;turns.fill(0)}
  if(focusFrom!==null){focusPage=pan=focusFrom;focusFrom=null}
  if(landing){turns[landing.j]=landing.j<k?1:0;landing=null}
  if(drag){if(drag.j!=null)turns[drag.j]=drag.source;drag=null}
  if(popStart!==null){popStart=null;pop=prologue?1:0;flyTurn=1-pop;near=!prologue&&small.matches}
  rearProgress=Number(rearTarget);closeAfterBack=false;oldSwitch(v);updateUI();if(!sheet){sizeCanvas();requestDraw()}
 };
 el('modeSheet').onclick=()=>switchMode(true);el('modeBook').onclick=()=>switchMode(false);
 turn=turnScene;shut=closeScene;openBook=openScene;el('next').onclick=()=>turn(1);el('prev').onclick=()=>turn(-1);el('close').onclick=shut;el('start').onclick=openBook;
 window.addEventListener('resize',()=>{if(ready){sizeCanvas();if(!landing&&!drag)updateUI()}});document.addEventListener('visibilitychange',()=>{lastFrame=0;requestDraw()});
 volume.append(canvas);volume.dataset.engine='webgl';
 // setState updates the motion class on the volume; use a persistent ancestor for rendering.
 el('bookmode').classList.replace('bound-fallback','gpu-book');el('physical').setAttribute('aria-hidden','true');ready=true;
 if(initialState==='opening'){mode='opening';elapsedStart=performance.now()}else if(initialState==='opened'){mode='opened';cover=Math.PI;camera=1;k=Math.min(n,Math.floor(index/2));for(let j=0;j<k;j++)turns[j]=1}
 engine.subscribe(requestDraw);sizeCanvas();updateUI();requestDraw();
 requestAnimationFrame(()=>{if(ready&&small.matches&&!sheet&&!engine.hasInk())usePrintedEdition()});
 window.bookPreview={get status(){return {mode,k,rearProgress,turns:[...turns],bends:[...bends],cover,camera,low,drag:!!drag,landing:!!landing}},screenPoint,requestDraw};
}
installBookScene().catch(e=>{volume.dataset.engine='dom';el('bookmode').classList.add('bound-fallback');console.warn('Используется резервная анимация книги.',e.message)});
