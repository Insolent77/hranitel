'use strict';
const assets={"desk": "./assets/desk.webp", "art": [{"url": "./assets/illustration-1.webp", "name": "Тимофей за монитором", "alt": "Тимофей видит светящееся обращение на экране в заснеженной дежурке."}, {"url": "./assets/illustration-2.webp", "name": "Путь через Тарный лабиринт", "alt": "Посылка едет по извилистой ленте между заснеженными коробами."}, {"url": "./assets/illustration-3.webp", "name": "Морозное окно", "alt": "Свет новогоднего праздника за морозным окном."}], "scene": "./assets/scene.webp", "cover": "./assets/cover.webp", "binding": "./assets/binding.webp", "paper": "./assets/paper.webp", "prints": ["./assets/folio-1.webp", "./assets/folio-2.webp", "./assets/folio-3.webp", "./assets/folio-4.webp", "./assets/folio-5.webp", "./assets/folio-6.webp", "./assets/folio-7.webp", "./assets/folio-8.webp", "./assets/folio-9.webp", "./assets/folio-10.webp"], "hardware": "./assets/hardware.webp", "board": "./assets/board.webp", "edge": "./assets/edge.webp", "liner": "./assets/liner.webp"}, pages=[{"art": 0}, {"first": true, "text": ["В одном царстве, в Логистическом государстве жил-бил добрый молодец Тимофей. И вот в один вечер, когда огни гирлянды отражались в мониторе его компьютера, а поиск новых обращений длился необычайно долго, Тимофею пришло странное обращение: «В пункте выдачи застряла посылка с новогодним чудом, без него Нового года не будет! Прошу СРОЧНО включиться в работу старшего специалиста!».", "Тимофей не был старшим специалистом, он был простым Хранителем Троп. Так в Логистическом царстве звали саппортов: они помогали находить дорогу заблудившимся посылкам, когда те сбивались от привычного маршрута. Обращение показалось ему необычайно важным, и он захотел лично помочь чуду добраться до получателя!"]}, {"text": ["Три дня и три ночи призывал Тимофей пункт выдачи к ответу, а в ответ тишина, да и только. На третью ночь приснилось ему Мудрое древо NDD. И молвило ему древо: Если хочешь получить ответ от пункта выдачи, есть у тебя три дороги. На телефон позвонишь – автоответчика услышишь, на почту напишешь – придёт за тобой братство Контроля Качества и запишет тебя в боттом-лист, к капитану сходишь – подскажет он путь тебе. Ну конечно, как же Тимофей мог забыть! Когда ни одна инструкция древа не помогает, есть верный проводник – капитан."]}, {"text": ["Пришёл Тимофей к капитану, а тот ему и отвечает «А проверял ли ты этот пункт выдачи на смену юридического лица? Может ты взывал ПВЗ по старым данным, а надо было по новым?». А ведь и вправду не проверил он этот пункт выдачи как следует. Собрался Тимофей со всеми силами, побежал проверять данные пункта выдачи и нашёл и новый телефон для связи, и почту."]}, {"text": ["Обрадованный своей находке, набрал он заветные цифры – на другом конце провода после нескольких гудков, услышал он заветное «Алло». Рассказал Тимофей, что на пункте выдачи хранится новогоднее чудо и что его нужно срочно передать курьеру на доставку. Пообещал ему голос на другом конце, что отправит чудо сегодня же."]}, {"art": 1}, {"text": ["И отправилось новогоднее чудо сквозь Тарный лабиринт, где коробов было — видимо-невидимо. Ленты там вились, как тёмные реки, посылки теснились на каждом повороте, а посылки оттуда выбирались наружу не быстрее, чем сани из глубокого сугроба. Но чудо упрямо пробиралось дальше — ведь впереди его ждал чей-то Новый год.", "А впереди лежали Западные палаты подмен. Ходили легенды, будто некоторые коробки выходили оттуда странно полегчавшими, а вместо заветного подарка у них внутри могла плескаться одинокая бутылка воды или шуршать кулёк гречки. Поэтому новогоднее чудо прижало к себе свой ярлык покрепче и поспешило проскочить дальше!"]}, {"text": ["Всё это время Тимофей не отрывался от волшебной карты троп, где путь посылки отмечали огоньки сканировок. И вот последний огонёк замер у самого пункта выдачи. Тимофей заглянул в Книгу прибытия и увидел: новогоднее чудо уже стоит у порога, а имени его там нет. Тогда Хранитель Троп передал весточку на пункт выдачи и указал на потерявшийся след. Сотрудники сверились, вписали её в Книгу прибытия — и невидимые ворота наконец открылись."]}, {"art": 2}, {"text": ["Вскоре чудо оказалось у получателя, стоило получателю прижать посылку к груди, как в мире проснулся дух Нового года: гирлянда засияла теплее, запахло мандаринами, кто-то позвонил тем, кого любит, и в сердце снова стало светло. Оказалось, новогоднее чудо не лежало в коробке — оно проехало весь этот путь, чтобы напомнить: праздник приходит туда, где ждут, любят и помогают друг другу. И без маленького упрямого пути Тимофея этот Новый год мог просто не успеть постучаться в дверь."]}];
const el=id=>document.getElementById(id);
const small=matchMedia('(max-width:620px)'), motion={matches:false};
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
 const size=scene.offsetWidth,w=physical.offsetWidth,h=physical.offsetHeight;
 const sx=(volume.offsetWidth-size)/2-physical.offsetLeft,sy=(volume.offsetHeight-size)/2;
 const corners=[[515,166],[1135,274],[877,1006],[113,811]].map(([x,y])=>[sx+x/1254*size,sy+y/1254*size]);
 const local=[[w*.5,h*.007],[w*.996,h*.007],[w*.996,h*.958],[w*.5,h*.958]];
 const m=[];
 local.forEach(([x,y],i)=>{const [u,v]=corners[i];m.push([x,y,1,0,0,0,-u*x,-u*y,u],[0,0,0,x,y,1,-v*x,-v*y,v])});
 for(let c=0;c<8;c++){let k=c;for(let r=c+1;r<8;r++)if(Math.abs(m[r][c])>Math.abs(m[k][c]))k=r;[m[c],m[k]]=[m[k],m[c]];const a=m[c][c];for(let j=c;j<=8;j++)m[c][j]/=a;for(let r=0;r<8;r++)if(r!==c){const a=m[r][c];for(let j=c;j<=8;j++)m[r][j]-=a*m[c][j]}}
 const [a,b,c,d,e,f,g,hp]=m.map(r=>r[8]);physical.style.setProperty('--rest','matrix3d('+[a,d,0,g,b,e,0,hp,-.23,-.76,1,-.00015,c,f,0,1].join(',')+')');
}
alignCover();window.addEventListener('resize',alignCover);
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
for(const [paragraph,pic,side] of [[1,0,'right'],[6,2,'left']]){
 const image=new Image();image.src=assets.art[pic].url;image.alt=assets.art[pic].name;
 image.className='story-picture picture-'+side;el('sheetcopy').children[paragraph].prepend(image);
}
const digits=i=>['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'][i]||String(i+1);
let illustrationId=0;
function illustration(pic,id){
 const glow='light-'+(++illustrationId), lights=id===0?[[810,754,70],[91,744,38]]:[[116,564,69],[1049,254,46],[836,287,30]];
 const gleam=lights.map(([x,y,r])=>'<circle class="lanternlight" cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#'+glow+')"/>').join('');
 return '<svg class="painting" viewBox="0 0 1122 1402" role="img" aria-label="'+esc(pic.alt)+'"><defs><radialGradient id="'+glow+'"><stop stop-color="#fff5c3" stop-opacity=".85"/><stop offset="1" stop-color="#ffb02c" stop-opacity="0"/></radialGradient></defs><image href="'+pic.url+'" width="1122" height="1402"/>'+gleam+'</svg>';
}
const step=()=>small.matches?1:2;
let index=0, state='closed', sheet=false, revision=0, activeLeaf=null;
function layoutPage(i){
 const p=pages[i];if(!p)return '<div class="inside" aria-hidden="true"><div class="endmark" style="margin:auto">✧</div></div>';
 const image=p.art===undefined?null:assets.art[p.art];
 const content=image?'<figure class="plate">'+illustration(image,p.art)+'<figcaption>'+esc(image.name)+'</figcaption></figure>':'<div class="reading'+(p.first?' first':'')+'">'+p.text.map(t=>'<p>'+esc(t)+'</p>').join('')+(i===pages.length-1?'<div class="endmark" aria-hidden="true">✧</div>':'')+'</div>';
 return '<div class="inside"><div class="pagehead">'+(i%2?'Новогодняя сказка':'Хранитель Троп')+'</div>'+content+'<div class="folio">'+digits(i)+'</div></div>'
}
function fit(node){const ink=node.querySelector('.reading');if(!ink)return;let size=parseFloat(getComputedStyle(ink).fontSize);const box=ink.parentElement;const bounds=getComputedStyle(box);const room=box.clientHeight-parseFloat(bounds.paddingTop)-parseFloat(bounds.paddingBottom)-box.querySelector('.folio').offsetHeight-box.querySelector('.pagehead').offsetHeight-12;while(ink.offsetHeight>room && size>12){size-=.25;ink.style.fontSize=size+'px'}}
function place(node,i){node.innerHTML=layoutPage(i);if(node.offsetWidth)fit(node)}
function draw(){const single=step()===1;el('left').setAttribute('aria-hidden',String(single));if(single){el('left').replaceChildren();place(el('right'),index)}else{place(el('left'),index);place(el('right'),index+1)}const end=Math.min(index+step(),pages.length);el('count').textContent=(!single&&end>index+1?(index+1)+'–'+end:String(index+1))+' / '+pages.length;el('prev').disabled=index===0;el('next').disabled=end===pages.length}
function sparks(n,soft=false){if(motion.matches)return;const rect=volume.getBoundingClientRect();for(let i=0;i<n;i++){const e=document.createElement('span');e.className='spark';e.setAttribute('aria-hidden','true');e.textContent=i%4?'✦':'❄';const x=rect.left+rect.width*(.27+Math.random()*.46),y=rect.top+rect.height*(.4+Math.random()*.38),dx=(Math.random()-.5)*(soft?150:420),dy=-(55+Math.random()*(soft?90:245));Object.assign(e.style,{left:x+'px',top:y+'px',fontSize:(7+Math.random()*12)+'px'});document.body.append(e);const a=e.animate([{opacity:0,transform:'scale(.3)'},{opacity:.95,offset:.22},{opacity:0,transform:'translate('+dx+'px,'+dy+'px) rotate(75deg) scale(.5)'}],{duration:900+Math.random()*700,delay:Math.random()*170,easing:'ease-out'});a.onfinish=()=>e.remove()}}
// Build the faces once. During a turn the compositor moves only narrow textured bands.
const turnTime=1680, introEnd=5480;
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
  place(face,number);face.remove();surfaceCache.set(key,face);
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
 revision++;clearTimeout(closingTimer);gesture=null;
 openingAnimations.forEach(a=>a.cancel());openingAnimations=[];
 intro.forEach(s=>s.remove());intro=[];if(activeLeaf)activeLeaf.remove();activeLeaf=null;
 physical.classList.remove('in-motion');
}
function setState(v){
 state=v;volume.className='volume '+v;spread.setAttribute('aria-hidden',String(v==='closed'||v==='closing'));
 coverButton.disabled=v!=='closed';el('start').hidden=v!=='closed';el('controls').hidden=v!=='opened';
}
function peek(on){if(state==='closed')volume.classList.toggle('peek',on)}
const hit=coverButton.parentElement;
hit.addEventListener('pointerenter',e=>peek(e.pointerType!=='touch'));
hit.addEventListener('pointerleave',()=>peek(false));
coverButton.addEventListener('focus',()=>peek(coverButton.matches(':focus-visible')));
coverButton.addEventListener('blur',()=>peek(false));
function later(stamp,ms,fn){setTimeout(()=>{if(revision===stamp)fn()},ms)}
function openBook(){
 if(state!=='closed')return;stopTurn();alignCover();
 const stamp=revision,from=getComputedStyle(board).transform;
 index=0;
 if(motion.matches){setState('opened');draw();el('next').focus({preventScroll:true});return}
 // The printed left page is the lining of the cover until it reaches the table.
 place(el('left'),6);place(el('right'),7);
 const cameraStart=getComputedStyle(physical).transform;
 setState('opening');
 const cameraEnd=getComputedStyle(physical).getPropertyValue('--reading-view').trim();
 const flight=physical.animate([{transform:cameraStart},{transform:cameraEnd}],{delay:400,duration:3900,fill:'both',easing:'cubic-bezier(.44,0,.22,1)'});
 const hinge={duration:2600,fill:'both',easing:'cubic-bezier(.42,0,.29,1)'};
 const angle=from==='none'?0:Math.atan2(new DOMMatrix(from).m31,new DOMMatrix(from).m11)*180/Math.PI;
 openingAnimations.push(flight,board.animate([{transform:'rotateY('+angle+'deg)'},{transform:'rotateY(-179.9deg)'}],hinge));
 openingAnimations.push(el('left').animate([{transform:'rotateY('+(180+angle)+'deg)'},{transform:'rotateY(0deg)'}],hinge));
 openingAnimations.push(shadow.animate([{opacity:.44,transform:'scaleX(.98)'},{opacity:.34,transform:'scaleX(.43)',offset:.43},{opacity:0,transform:'scaleX(.06)'}],hinge));
 later(stamp,1450,()=>sparks(12,true));
 // Three overlapping leaves land in order, ending on the opening illustration.
 for(let j=0;j<3;j++){
  later(stamp,2090+j*530,()=>{
   const face=6-j*2,verso=j===2&&step()===1?0:face-1;
   const leaf=makeSheet(-1,face,verso,8);
   intro.push(leaf);place(el('left'),face-2);
   leaf.play(1,.96).then(()=>{if(revision===stamp){place(el('right'),verso);leaf.remove()}}).catch(()=>{});
  });
 }
 later(stamp,introEnd,()=>{
  setState('opened');draw();
  openingAnimations.forEach(a=>a.cancel());openingAnimations=[];intro.forEach(s=>s.remove());intro=[];
  el('next').focus({preventScroll:true});
 });
}
function shut(){
 stopTurn();index=0;setState('closed');coverButton.focus({preventScroll:true});volume.classList.remove('peek');
}
function beginTurn(dir){
 const target=index+dir*step();if(sheet||state!=='opened'||activeLeaf||target<0||target>=pages.length)return null;
 if(motion.matches){index=target;draw();return null}
 const mobile=step()===1;
 const front=dir>0?(mobile?index:index+1):(mobile?target:index);
 const back=dir>0?target:(mobile?target:target+1);
 activeLeaf=makeSheet(dir,front,back);physical.classList.add('in-motion');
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
function turn(dir){finishTurn(beginTurn(dir),true)}
function visibleRect(){return (step()===1?el('right'):spread).getBoundingClientRect()}
spread.addEventListener('pointerdown',e=>{
 if(e.button!==0||state!=='opened'||activeLeaf)return;
 const r=visibleRect(),u=(e.clientX-r.left)/r.width;
 if(u>.22&&u<.78)return;
 const dir=u>.5?1:-1;if(index+dir*step()<0||index+dir*step()>=pages.length)return;
 gesture={x:e.clientX,y:e.clientY,dir,id:e.pointerId,progress:0,action:null};
 spread.setPointerCapture(e.pointerId);
});
spread.addEventListener('pointermove',e=>{
 if(!gesture||gesture.id!==e.pointerId)return;
 const dx=(gesture.x-e.clientX)*gesture.dir,dy=e.clientY-gesture.y;
 if(!gesture.action&&Math.abs(dy)>18&&Math.abs(dy)>Math.abs(dx)){gesture=null;return}
 if(!gesture.action&&dx>7&&!motion.matches)gesture.action=beginTurn(gesture.dir);
 if(gesture.action){gesture.progress=clamp(dx/(el('right').offsetWidth*.86));gesture.action.leaf.seek(gesture.progress)}
});
function release(e,cancel){
 if(!gesture||gesture.id!==e.pointerId)return;
 const g=gesture;gesture=null;if(spread.hasPointerCapture(e.pointerId))spread.releasePointerCapture(e.pointerId);
 if(g.action)finishTurn(g.action,!cancel&&g.progress>.19);else if(!cancel)turn(g.dir);
}
spread.addEventListener('pointerup',e=>release(e,false));spread.addEventListener('pointercancel',e=>release(e,true));


function switchMode(useSheet){if(sheet===useSheet)return;stopTurn();if(state==='opening')setState('opened');sheet=useSheet;el('bookmode').hidden=sheet;el('sheetmode').hidden=!sheet;el('modeBook').setAttribute('aria-pressed',String(!sheet));el('modeSheet').setAttribute('aria-pressed',String(sheet));if(!sheet){alignCover();if(state==='opened')draw()}window.scrollTo(0,0)}
el('coverButton').onclick=el('start').onclick=openBook;el('close').onclick=shut;el('prev').onclick=()=>turn(-1);el('next').onclick=()=>turn(1);el('modeBook').onclick=()=>switchMode(false);el('modeSheet').onclick=()=>switchMode(true);el('showArt').onchange=e=>el('sheetmode').classList.toggle('no-art',!e.target.checked);el('print').onclick=()=>window.print();
document.addEventListener('keydown',e=>{if(sheet||state!=='opened')return;if(['ArrowLeft','ArrowRight','Escape'].includes(e.key)){e.preventDefault();if(e.key==='Escape')shut();else turn(e.key==='ArrowRight'?1:-1)}});
let resizeTimer;window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{if(volume.dataset.engine==='webgl'||sheet||state==='closed')return;if(activeLeaf)stopTurn();index=Math.floor(index/step())*step();draw()},100)});



// The scene is expressed in page widths; the spine is x=0 and the table is z=0.
async function installBookScene(){
 const canvas=document.createElement('canvas');
 const {makeRenderer}=await import('./renderer.js');
 const engine=await makeRenderer(canvas,assets,small.matches);
 const {meshes,scalar,paint}=engine;
 const n=Math.floor((pages.length-1)/2),H=1.34;
 const turns=new Float32Array(n),bends=new Float32Array(n),corners=new Float32Array(n);
 let k=0,mode='closed',elapsedStart=0,cover=0,camera=0,hover=0,latch=0,aim=0,hoverSheet=-1,hoverSign=0;
 let drag=null,landing=null,autoStart=false,lastFrame=0,raf=0,near=false,ready=false,low=small.matches;
 let restView,readView,zoomLeft,zoomRight,zoom=0,pan=1,dragAim=0,dragSpeed=0,dragTime=0,focusPage=1,sceneFrames=[];
 const screenMat=new Float32Array(16);
 canvas.className='book-render';canvas.tabIndex=0;canvas.setAttribute('role','group');canvas.setAttribute('aria-label','Интерактивная книга. Открыть клавишей Enter, листать стрелками.');
 const narr=document.createElement('div');narr.className='sr';narr.setAttribute('aria-live','polite');volume.append(narr);
 const sound=document.createElement('button');sound.className='ghost sound-toggle';sound.setAttribute('aria-pressed','true');sound.textContent='Звук включён';
 const zoomButton=document.createElement('button');zoomButton.className='ghost zoom-button';zoomButton.textContent='Крупнее';
 el('controls').append(zoomButton);document.querySelector('.bar').insertBefore(sound,document.querySelector('.modes'));
 let reduced=false;
 const motionButton=document.createElement('button');motionButton.className='ghost motion-toggle';motionButton.textContent='Сократить движение';motionButton.setAttribute('aria-pressed','false');sound.before(motionButton);
 motionButton.onclick=()=>{reduced=!reduced;motionButton.setAttribute('aria-pressed',String(reduced));motionButton.textContent=reduced?'Включить полную анимацию':'Сократить движение';requestDraw()};
 let audible=true,audioCtx=null,noise=null;
 function prepareAudio(){if(!audible)return;try{if(!audioCtx){audioCtx=new (window.AudioContext||window.webkitAudioContext)();noise=audioCtx.createBuffer(1,audioCtx.sampleRate,audioCtx.sampleRate);const data=noise.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1}if(audioCtx.state==='suspended')audioCtx.resume().catch(()=>{})}catch{}}
 function rustle(binding=false){if(!audible||!audioCtx||audioCtx.state!=='running')return;
  const t=audioCtx.currentTime,d=binding?.86:.49,s=audioCtx.createBufferSource(),f=audioCtx.createBiquadFilter(),g=audioCtx.createGain();
  s.buffer=noise;s.loop=true;f.type='bandpass';f.Q.value=binding?.85:1.2;f.frequency.setValueAtTime(binding?320:1700,t);f.frequency.exponentialRampToValueAtTime(binding?650:3400,t+d*.44);f.frequency.exponentialRampToValueAtTime(binding?250:1250,t+d);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(binding?.072:.042,t+d*.37);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f).connect(g).connect(audioCtx.destination);s.start(t);s.stop(t+d);s.onended=()=>{s.disconnect();f.disconnect();g.disconnect()}
 }
 sound.onclick=()=>{audible=!audible;sound.textContent=audible?'Звук включён':'Звук выключен';sound.setAttribute('aria-pressed',String(audible));if(!audible&&audioCtx)audioCtx.suspend().catch(()=>{});else prepareAudio()};
 const diffuse=document.createElement('div');diffuse.className='winter-air';diffuse.setAttribute('aria-hidden','true');
 const fairyLights=document.createElement('div');fairyLights.className='folio-lights';fairyLights.setAttribute('aria-hidden','true');
 for(let i=0;i<4;i++)fairyLights.append(document.createElement('i'));volume.append(fairyLights);
 for(let i=0;i<16;i++){const dot=document.createElement('i');dot.style.cssText='left:'+((i*37)%99)+'%;animation-delay:-'+((i*13)%21)+'s;animation-duration:'+(15+i%7)+'s';diffuse.append(dot)}volume.prepend(diffuse);
 function damp(a,b,dt,t){return b+(a-b)*Math.exp(-dt/t)}
 const lerp=(a,b,t)=>a+(b-a)*t;
 function projectGround(points,zX,zY,zW){
  const source=[[0,0],[1,0],[1,H],[0,H]],m=[];
  for(let i=0;i<4;i++){const[x,y]=source[i],[u,v]=points[i];m.push([x,y,1,0,0,0,-u*x,-u*y,u],[0,0,0,x,y,1,-v*x,-v*y,v])}
  for(let c=0;c<8;c++){let k=c;for(let r=c+1;r<8;r++)if(Math.abs(m[r][c])>Math.abs(m[k][c]))k=r;[m[c],m[k]]=[m[k],m[c]];const q=m[c][c];for(let j=c;j<=8;j++)m[c][j]/=q;for(let r=0;r<8;r++)if(r!==c){const d=m[r][c];for(let j=c;j<=8;j++)m[r][j]-=d*m[c][j]}}
  const [a,b,c,d,e,f,g,h]=m.map(r=>r[8]);return new Float32Array([a,d,0,g,b,e,0,h,zX,zY,-.58,zW,c,f,0,1])
 }
 function sizeCanvas(){
  if(!volume.offsetWidth)return;
  const w=Math.min(document.documentElement.clientWidth,1500),h=volume.offsetHeight+132;
  canvas.style.width=w+'px';canvas.style.height=h+'px';canvas.style.left=((volume.offsetWidth-w)/2)+'px';canvas.style.top='-66px';
  const dpr=Math.min(devicePixelRatio||1,low?1.35:1.85);
  const width=Math.round(w*dpr),height=Math.round(h*dpr);
  if(canvas.width!==width||canvas.height!==height)engine.resize(width,height);
  const sceneSize=scene.offsetWidth,offX=(w-sceneSize)/2,offY=(h-sceneSize)/2;
  const ndc=(x,y)=>[x*2/w-1,1-y*2/h];
  const photo=[[515,166],[1135,274],[877,1006],[113,811]].map(([x,y])=>ndc(offX+x*sceneSize/1254,offY+y*sceneSize/1254));
  restView=projectGround(photo,-.36*sceneSize/w,1.16*sceneSize/h,-.10);
  // Place the top face, rather than the bottom board, on the four photographed corners.
  const closedZ=.102+n*.008;restView[12]-=restView[8]*closedZ;restView[13]-=restView[9]*closedZ;restView[15]-=restView[11]*closedZ;
  const unit=Math.min(w*.45,(h*.835)/H);
  function openView(scale,shift){const a=unit*scale;const pts=[[0,0],[1,0],[1,H],[0,H]].map(([x,y])=>ndc(w/2+(x-shift)*a+(y-H/2)*a*.027,h*.51+(y-H/2)*a*.98-x*a*.025));return projectGround(pts,-.04,.16*a*2/h,-.085)}
  const magnify=Math.min(1.95,(h*.86/H)/unit);
  readView=openView(1,0);zoomLeft=openView(magnify,-.51);zoomRight=openView(magnify,.51);
  requestDraw();
 }
 function updateUI(){
  index=k*2;setState(mode);volume.dataset.scene=mode;
  el('prev').disabled=k===0&&(!near||focusPage===0);
  el('next').disabled=k===n&&(!near||focusPage===1);
  const end=Math.min(index+2,pages.length);el('count').textContent=(index+1)+'–'+end+' / '+pages.length;
  narr.textContent=mode==='opened'?pages.slice(index,end).map(p=>p.text?p.text.join(' '):assets.art[p.art].name).join(' '):'';
  zoomButton.hidden=!small.matches;zoomButton.textContent=near?'Весь разворот':'Крупнее';
  canvas.setAttribute('aria-label',mode==='closed'?'Открыть книгу «Хранитель Троп»':'Книга «Хранитель Троп». Стрелки листают страницы. Escape закрывает книгу.');
 }
 function requestDraw(){if(ready&&!raf&&!sheet&&!document.hidden)raf=requestAnimationFrame(frame)}
 function pose(t){
  if(mode==='opening'||mode==='closing'){
   const opening=mode==='opening',p=clamp((t-elapsedStart)/(reduced?1:opening?3950:2450));
   if(opening){
    const shot=engine.sampleOpening(p);
    camera=shot.camera;cover=shot.angle+initialLift*(1-shot.angle/Math.PI);latch=Math.max(initialLatch,shot.latch);
    for(let i=0;i<n;i++){turns[i]=shot.paper[i]||0;corners[i]=-.3+i*.19;bends[i]=0}
   }else{
    camera=1-ease(p);cover=Math.PI*(1-ease(clamp((p-.04)/.92)));latch=1-ease(clamp((p-.54)/.45));
    for(let i=0;i<n;i++)turns[i]=i<closingK?1-ease(clamp((p-i*.022)/.86)):0;
   }
   if(p>=1){mode=opening?'opened':'closed';k=0;turns.fill(0);hover=0;aim=0;camera=opening?1:0;cover=opening?Math.PI:0;updateUI();if(opening)el('next').focus({preventScroll:true});else canvas.focus({preventScroll:true})}
  }
 }
 let initialLift=0,initialLatch=0,closingK=0;
 function openScene(){if(mode!=='closed')return;prepareAudio();initialLift=cover;initialLatch=latch;elapsedStart=performance.now();mode='opening';updateUI();if(audioCtx?.state==='suspended'&&audible)audioCtx.resume().then(()=>rustle(true)).catch(()=>{});else rustle(true);requestDraw()}
 function closeScene(){if(mode!=='opened'||landing||drag)return;prepareAudio();closingK=k;mode='closing';elapsedStart=performance.now();near=false;hoverSheet=-1;updateUI();rustle(true);requestDraw()}
 function startLanding(j,end,v=0){
  const from=turns[j],distance=end-from;
  const duration=reduced?1:Math.max(300,1680*Math.pow(Math.abs(distance),.70));
  // Monotone cubic Hermite release retains velocity towards the resting side.
  const tangent=Math.sign(distance)*Math.min(Math.max(0,Math.sign(distance)*v)*duration,Math.abs(distance)*2.65);
  landing={j,end,from,tangent,duration,start:performance.now()};el('count').textContent='Листаем…';rustle();requestDraw();
 }
 function turnScene(dir){if(mode!=='opened'||landing||drag)return;
  if(near&&((dir>0&&focusPage===0)||(dir<0&&focusPage===1))){focusPage=1-focusPage;updateUI();sizeCanvas();requestDraw();return}
  const j=dir>0?k:k-1;if(j<0||j>=n)return;prepareAudio();hoverSheet=-1;
  corners[j]=dir>0?.48:-.48;focusPage=dir>0?0:1;startLanding(j,dir>0?1:0);
 }
 function drawScene(t,depth=false){
  const easedZoom=ease(zoom);
  for(let a=0;a<16;a++)screenMat[a]=lerp(restView[a],lerp(readView[a],lerp(zoomLeft[a],zoomRight[a],pan),easedZoom),camera);
  screenMat[13]-=.12*Math.sin(Math.PI*camera);
  if(zoom<.01&&camera>0){
   // Keep the entire upright board and the pointed corners inside the camera frustum.
   for(const x of [Math.min(0,Math.cos(cover))-.02,1.015]){
    const z=.14+.93*Math.sin(cover),top=-.025,w=screenMat[3]*x+screenMat[7]*top+screenMat[11]*z+screenMat[15];
    screenMat[9]=Math.min(screenMat[9],(.947*w-screenMat[1]*x-screenMat[5]*top-screenMat[13])/z);
   }
  }
  engine.begin(screenMat,depth);
  scalar('clockTime',t*.001);scalar('coverAmount',latch);scalar('emission',mode==='closed'?hover:0);scalar('shadowPass',0);scalar('reverseSurface',0);
  const sum=turns.reduce((a,b)=>a+b,0),rTop=.045+(n-sum)*.007+.042*(1-camera),lTop=.016+sum*.006;
  // Only the two exposed resting faces may contribute ink or cast a shadow.
  let leftRest=-1,rightRest=n;
  for(let j=0;j<n;j++){if(turns[j]===1&&bends[j]<.002)leftRest=j;if(turns[j]===0&&bends[j]<.002)rightRest=Math.min(rightRest,j)}
  function rigid(a,z,width,thickness){scalar('angle',a);scalar('base',z);scalar('span',width);scalar('thick',thickness)}
  function edges(mat){for(let side=2;side<=5;side++)paint(meshes.flat,side,mat,mat===2?'edge':'paper')}
  rigid(0,0,1.13,0);if(!depth&&camera>.03)paint(meshes.flat,9,0,'paper');
  rigid(0,.015,1.008,.022);paint(meshes.flat,1,1,'board');edges(3);
  rigid(0,rTop,.977,rTop-.014);paint(meshes.flat,1,0,'liner');edges(2);
  if(cover>Math.PI*.98&&sum>.002){rigid(Math.PI,lTop-.003,.968,.002);paint(meshes.flat,1,0,'paper');rigid(0,lTop-.003,-.968,lTop-.024);edges(2)}
  scalar('topZ',lerp(.09,-.086,camera));paint(meshes.round,6,3,'paper');
  const hinge=lerp(.102+n*.008,.018,(1-Math.cos(cover))*.5);
  scalar('lidAngle',cover);scalar('lidBase',hinge);scalar('limitByLid',mode==='opened'?0:1);
  rigid(0,0,1,0);
  for(const name of ['EdgeKeeper','KeeperHead'])paint(meshes[name],14,0,'board');
  rigid(cover,hinge,1,.0148);paint(meshes.board,12,1,'board','paper');paint(meshes.flat,7,0,'paper','liner');
  paint(meshes.LeatherMount,13,0,'board');
  for(const name of ['HingePlate','HingePin','Stud0','Stud1'])paint(meshes[name],14,0,'board');
  paint(meshes.SwingBail,15,0,'board');
  if(leftRest<0){rigid(cover,hinge,.95,.016);paint(meshes.rest,10,0,'paper','p0')}
  function paper(j,shadow){
   const p=turns[j];scalar('amount',p);scalar('corner',corners[j]);scalar('wilt',bends[j]);scalar('base',lerp(.076+(n-j)*.008,.035+(j+1)*.008,p));scalar('span',.961);
   scalar('topZ',p<.5?rTop:lTop);scalar('shadowPass',shadow?1:0);
   const moving=(p>.0001&&p<.9999)||bends[j]>.002;
   paint(moving?(low?meshes.light:meshes.fine):meshes.rest,0,0,'p'+(2*j+1),'p'+(2*j+2));
  }
  if(rightRest===n){rigid(0,.065,.959,.001);paint(meshes.rest,11,0,'p'+(pages.length-1),'paper')}
  if(leftRest>=0)paper(leftRest,false);
  if(rightRest<n)paper(rightRest,false);
  scalar('shadowPass',0);
  for(let j=0;j<n;j++)if((turns[j]!==0&&turns[j]!==1)||bends[j]>=.002)paper(j,false);
  engine.finish();
 }
 function frame(t){
  raf=0;if(!ready||sheet||document.hidden)return;
  const dt=lastFrame?Math.min(.10,(t-lastFrame)/1000):.016;lastFrame=t;
  pose(t);let moving=mode==='opening'||mode==='closing';
  if(mode==='closed'){hover=damp(hover,aim,dt,.20);cover=hover*8.6*Math.PI/180;latch=damp(latch,aim,dt,.16);moving=Math.abs(hover-aim)>.0006;
   for(let j=0;j<n;j++){turns[j]=j<3?hover*(.025-j*.008):0;corners[j]=-.28+j*.2}}
  if(mode==='opened'){
   for(let i=0;i<n;i++){const goal=hoverSheet===i&&!landing&&!drag?.82:0;const b=damp(bends[i],goal,dt,.12);moving||=Math.abs(b-goal)>.002;bends[i]=b}
   if(drag&&drag.started){turns[drag.j]=damp(turns[drag.j],dragAim,dt,.042);moving=true}
   if(landing){const a=landing,x=clamp((t-a.start)/a.duration);
    const hermite=a.from+(a.end-a.from)*(3*x*x-2*x*x*x)+a.tangent*(x*x*x-2*x*x+x);
    turns[a.j]=clamp(hermite);moving=true;
    if(x===1){k=a.j+a.end;turns[a.j]=a.end;landing=null;updateUI();if(near)sizeCanvas()}
   }
  }
  zoom=damp(zoom,near?1:0,dt,.19);pan=damp(pan,focusPage,dt,.22);moving||=Math.abs(zoom-(near?1:0))>.001||Math.abs(pan-focusPage)>.001;
  drawScene(t,true);drawScene(t,false);
  const lit=mode==='opened'&&!moving&&!drag&&!landing&&(k===0||k===n)&&!reduced;
  fairyLights.classList.toggle('lit',lit);
  if(lit){
   const box=volume.getBoundingClientRect(),spots=k===0?[[.85,.30],[.79,.32],[.74,.34],[.51,.34]]:[[.66,.47],[.61,.48],[.54,.50],[.48,.49]];
   spots.forEach(([x,y],i)=>{const a=screenPoint(-x,y,.054);fairyLights.children[i].style.transform='translate('+(a.x-box.left)+'px,'+(a.y-box.top)+'px)'});
  }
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
  if(mode!=='opened'||landing||drag)return;
  const j=pt.x>0?k:k-1,abs=Math.abs(pt.x);
  const valid=j>=0&&j<n&&abs<1.04&&pt.y>-.025&&pt.y<1.025;
  hoverSheet=valid&&abs>.66&&(pt.y<.29||pt.y>.71)&&e.pointerType!=='touch'?j:-1;
  if(hoverSheet>=0)corners[j]=pt.y>.5?1:-1;canvas.style.cursor=valid?'grab':'default';requestDraw();
 }
 let coverPress=null;
 canvas.addEventListener('pointermove',e=>{
  if(coverPress?.id===e.pointerId&&Math.hypot(e.clientX-coverPress.x,e.clientY-coverPress.y)>10)coverPress=null;
  if(!drag){pointHover(e);return}if(e.pointerId!==drag.id)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y,j=drag.j;
  if(!drag.started&&Math.abs(dy)>18&&Math.abs(dy)>Math.abs(dx)*1.4){drag=null;return}
  if(Math.abs(dx)>4&&!drag.started){drag.started=true;el('count').textContent='Листаем…';canvas.setPointerCapture(e.pointerId);prepareAudio();canvas.style.cursor='grabbing'}
  if(drag.started){const now=performance.now(),next=clamp(drag.source-dx/drag.width);dragSpeed=damp(dragSpeed,(next-dragAim)/Math.max(1,now-dragTime),Math.min(.16,(now-dragTime)/1000),.038);dragTime=now;dragAim=next;corners[j]=clamp(hitPoint(e.clientX,e.clientY).y)*2-1;requestDraw()}
 });
 canvas.addEventListener('pointerdown',e=>{
  if(e.button!==0||!e.isPrimary||landing||drag)return;const pt=hitPoint(e.clientX,e.clientY);
  if(mode==='closed'){
   if(e.isPrimary&&pt.x>-.02&&pt.x<1.06&&pt.y>-.02&&pt.y<1.05){
    coverPress={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);
   }
   return;
  }
  if(mode!=='opened'||Math.abs(pt.x)>1.04||pt.y<-.02||pt.y>1.02)return;
  let j=pt.x>0?k:k-1;if(j<0||j>=n){if(near){focusPage=1-focusPage;updateUI();sizeCanvas()}return}
  const edge=screenPoint(.96,.65,.075),spine=screenPoint(0,.65,.075);
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,j,source:turns[j],started:false,width:Math.max(100,Math.abs(edge.x-spine.x)*1.33)};
  corners[j]=pt.y>.5?1:-1;dragAim=turns[j];dragTime=performance.now();dragSpeed=0;hoverSheet=-1;canvas.setPointerCapture(e.pointerId);
 });
 function release(e,cancel){
  if(coverPress?.id===e.pointerId){
   coverPress=null;
   if(!cancel&&mode==='closed'&&!sheet)openScene();
   return;
  }
  if(!drag||drag.id!==e.pointerId)return;const g=drag;drag=null;if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId);
  const force=dragSpeed*Math.exp(-(performance.now()-dragTime)/105),predicted=dragAim+force*150;
  const end=cancel?g.source:g.started?(predicted>.51?1:0):1-g.source;
  prepareAudio();canvas.style.cursor='grab';startLanding(g.j,end,force);
 }
 canvas.addEventListener('pointerup',e=>release(e,false));canvas.addEventListener('pointercancel',e=>release(e,true));
 canvas.addEventListener('lostpointercapture',e=>release(e,true));
 window.addEventListener('blur',()=>{coverPress=null;if(drag)release({pointerId:drag.id},true)});
 canvas.addEventListener('pointerleave',()=>{aim=0;hoverSheet=-1;volume.classList.remove('peek');requestDraw()});
 canvas.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&mode==='closed'){e.preventDefault();openScene()}});
 zoomButton.onclick=()=>{near=!near;focusPage=0;updateUI();sizeCanvas()};
 const initialState=state;
 stopTurn();
 const oldSwitch=switchMode;switchMode=function(v){
  if(v===sheet)return;
  if(mode==='opening'||mode==='closing'){const opened=mode==='opening';mode=opened?'opened':'closed';cover=opened?Math.PI:0;camera=opened?1:0;k=0;turns.fill(0)}
  if(landing){k=landing.j+landing.end;turns[landing.j]=landing.end;landing=null}
  if(drag){turns[drag.j]=drag.source;drag=null}
  oldSwitch(v);updateUI();if(!sheet){sizeCanvas();requestDraw()}
 };
 el('modeSheet').onclick=()=>switchMode(true);el('modeBook').onclick=()=>switchMode(false);
 turn=turnScene;shut=closeScene;openBook=openScene;el('next').onclick=()=>turn(1);el('prev').onclick=()=>turn(-1);el('close').onclick=shut;el('start').onclick=openBook;
 window.addEventListener('resize',()=>{if(!small.matches)near=false;sizeCanvas();updateUI()});document.addEventListener('visibilitychange',()=>{lastFrame=0;requestDraw()});
 volume.append(canvas);volume.dataset.engine='webgl';
 // setState updates the motion class on the volume; use a persistent ancestor for rendering.
 el('bookmode').classList.add('gpu-book');el('physical').setAttribute('aria-hidden','true');ready=true;
 if(initialState==='opening'){mode='opening';elapsedStart=performance.now()}else if(initialState==='opened'){mode='opened';cover=Math.PI;camera=1;k=Math.min(n,Math.floor(index/2));for(let j=0;j<k;j++)turns[j]=1}
 sizeCanvas();updateUI();requestDraw();
 window.bookPreview={get status(){return {mode,k,turns:[...turns],bends:[...bends],cover,camera,low,drag:!!drag,landing:!!landing}},screenPoint,requestDraw};
}
installBookScene().catch(e=>{console.warn('Используется резервная анимация книги.',e.message)});

