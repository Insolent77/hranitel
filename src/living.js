// Coordinates refer to the original panoramas, before splitting at the gutter.
const {sin,cos,PI}=Math, tau=2*PI;
const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
const beat=(t,d)=>.5-.5*cos(t*tau/d);
const path=points=>new Path2D('M'+points.map(a=>a.join(' ')).join('L')+'Z');
export const animated=[0,1,3,4,5,6,7,9];

export function illustration(source,folio){
 const pop=folio===-1,w=pop?1536:768,h=1024,offset=!pop&&folio%2?768:0;
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
 const ctx=canvas.getContext('2d',{alpha:false}),parts=new Map();
 const sy=folio===3?1024/887:1,sx=folio===3?1536/1774:1;
 // Cache soft-edged joints. Rotations use the shoulder, wrist or neck as pivot.
 function joint(x,y,rx,ry,px,py,angle,dx=0,dy=0,scale=1){
   const key=[x,y,rx,ry].join('/');
   if(!parts.has(key)){
    const patch=document.createElement('canvas');patch.width=2*rx;patch.height=2*ry;
    const c=patch.getContext('2d');c.drawImage(source,(x-rx)*sx-offset,(y-ry)*sy,rx*2*sx,ry*2*sy,0,0,rx*2,ry*2);
    c.globalCompositeOperation='destination-in';c.scale(rx,ry);
    const mask=c.createRadialGradient(1,1,0,1,1,1);
    mask.addColorStop(0,'black');mask.addColorStop(.71,'black');mask.addColorStop(1,'transparent');
    c.fillStyle=mask;c.fillRect(0,0,2,2);parts.set(key,patch);
   }
   ctx.save();ctx.translate(px+dx,py+dy);ctx.rotate(angle);ctx.scale(scale,scale);
   ctx.drawImage(parts.get(key),x-rx-px,y-ry-py);ctx.restore();
 }
 function glow(x,y,r,a){
   const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#fff9c1');g.addColorStop(.35,'#ffc549');g.addColorStop(1,'#ff760000');
   ctx.save();ctx.globalCompositeOperation='screen';ctx.globalAlpha=a;ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);ctx.restore();
 }
 function star(x,y,r){
   ctx.save();ctx.translate(x,y);ctx.scale(r,r);ctx.fillStyle='#ffefb0';ctx.fill(path([[0,-1],[.21,-.2],[.86,0],[.18,.2],[0,1],[-.18,.2],[-.86,0],[-.21,-.2]]));ctx.restore();
 }
 function snowfall(t,x,y,width,height){
   for(let i=0;i<42;i++){
     const v=(t*(.26+.015*(i%7))+i*.618)%1;
     ctx.globalAlpha=sin(PI*v)*.87;ctx.fillStyle='#fff9ed';ctx.beginPath();
     ctx.arc(x+(i*137%width)+12*sin(t+i),y+height*v*v,1+i%4*.7,0,tau);ctx.fill();
   }
   ctx.globalAlpha=1;
 }
 function monitor(t,x,y,k){
   const v=(t/3)%1;
   glow(x,y,k*45,.25+.5*beat(t,2.4));
   for(let i=0;i<8;i++){
     const q=(v+i*.019)%1;
     star(x+k*(4+75*q),y-k*(42*q+6*sin(8*q)),k*(5-i*.45)*sin(q*PI));
   }
 }
 function roller(t,x,y,r){
   ctx.save();ctx.translate(x,y);ctx.scale(.88,1);ctx.rotate(-t*1.35);
   ctx.beginPath();ctx.arc(0,0,r,0,tau);ctx.clip();
   ctx.drawImage(source,x-offset-r,y-r,2*r,2*r,-r,-r,2*r,2*r);
   ctx.restore();
 }
 function embrace(t,small){
   const hold=smooth((beat(t,5.6)-.08)*1.45);
   const lean=hold*.055+.012*sin(t*2);
   if(small){
     joint(1311,572,98,97,1319,627,-lean,-3*hold,3*hold);
     joint(1305,589,21,15,1305,589,-lean,-5*hold,2*hold,1+.12*hold);
     joint(1302,667,114,82,1300,696,.036*hold,4*hold,-10*hold);
     ctx.drawImage(source,1243,525,13,204,1243,525,13,204);
     glow(1157,589,68,.25+.17*sin(4*t));
   }else{
     joint(1205,503,161,142,1219,575,-lean,-4*hold,7*hold);
     joint(1202,467,30,18,1202,467,-lean,-10*hold,7*hold,1+.12*hold);
     joint(1157,645,204,141,1201,657,.042*hold,8*hold,-17*hold,1+.019*hold);
     ctx.drawImage(source,350,330,28,410,1118,330,28,410);
     glow(905,551,106,.24+.11*sin(t*4)+.06*cos(7*t));
     glow(1159,608-17*hold,65,.18*hold);
   }
 }
 function tree(t,small){
   const nod=beat(t,4.7),tilt=.031*sin(1.34*t);
   if(small){
     joint(350,265,121,110,352,315,tilt,0,nod*6);
     joint(359,310,45,24,359,310,tilt,0,nod*6,1+.12*nod);
     snowfall(t,167,134,258,285);
   }else{
     joint(1186,189,238,188,1192,309,tilt,4*nod,10*nod);
     joint(1490,650,115,192,1572,535,.15*nod);
     glow(1489-24*nod,700-14*nod,126,.38+.22*nod+.09*sin(t*5));
     snowfall(t,884,185,468,381);
   }
 }
 // The glowing trinket travels with the wrist, then falls behind the box lip.
 function elf(t,small){
   const q=(t/4.7)%1,lift=smooth(q/.25)-smooth((q-.56)/.24);
   const reach=smooth((q-.23)/.33)-smooth((q-.67)/.33);
   const drop=smooth((q-.54)/.15);
   if(small){
     joint(1096,294,69,67,1100,336,.075*reach,0,4*lift);
     joint(1046,322,63,65,1088,333,.24*lift,7*reach,-4*lift);
   }else{
     joint(406,397,181,165,455,491,.055*reach,0,6*lift);
     joint(407,599,129,130,495,538,.16*lift-.13*reach,18*reach,-7*lift);
     joint(231,515,98,115,174,443,-.13*lift,0,-6*lift);
     glow(117,209,94,.22+.1*sin(t*4));
   }
   const flight=smooth((q-.30)/.26);
   const x=small?1033-109*flight:363+228*flight;
   const y=small?348-38*lift+108*drop-38*sin(flight*PI):651-75*lift+92*drop-58*sin(flight*PI);
   const alpha=smooth(q/.12)*(1-smooth((q-.6)/.08)),r=small?8:16;
   glow(x,y,4*r,.7*alpha);star(x,y,r*alpha);
   if(q>.54&&q<.77)glow(small?924:600,small?411:662,small?43:84,.55*sin((q-.54)/.23*PI));
 }
 // Interpolate a train of parcels along a painted track, with perspective and contact shadows.
 function belt(t,rail,boxes,count,period){
   const key=rail[0].join();
   if(!parts.has(key)){
     const sprites=boxes.map(points=>{
       const xs=points.map(a=>a[0]),ys=points.map(a=>a[1]);
       const x=Math.min(...xs),y=Math.min(...ys),b=document.createElement('canvas');
       b.width=Math.max(...xs)-x;b.height=Math.max(...ys)-y;
       const c=b.getContext('2d');c.translate(-x,-y);c.clip(path(points));c.drawImage(source,offset,0);
       return b;
     });parts.set(key,sprites);
   }
   const sprites=parts.get(key);
   function point(q){
    const f=q*(rail.length-1),i=Math.min(rail.length-2,Math.floor(f));
    return rail[i].map((v,n)=>v+(rail[i+1][n]-v)*(f-i));
   }
   ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
   for(let i=1;i<rail.length;i++){
    const [x,y,size]=rail[i];ctx.lineWidth=size*.91;ctx.strokeStyle='#263142';
    ctx.beginPath();ctx.moveTo(rail[i-1][0],rail[i-1][1]);ctx.lineTo(x,y);ctx.stroke();
   }
   // Fine snow and copper flecks between the rollers.
   for(let i=0;i<260;i++){
     const q=(i*.618+t/period)%1;
     const [x,y,size]=point(q),d=sin(i*714)*size*.38;
     ctx.fillStyle=i%4?'#8593a33b':'#d7c7a361';
     ctx.fillRect(x+.31*d,y+d,1+i%3,1+i%2);
   }
   for(let i=0;i<count*4;i++){
     const [x,y,size]=point(((i+t*count*4/period)%(count*4))/(count*4));
     ctx.strokeStyle='#8193a666';ctx.lineWidth=1.6;ctx.beginPath();
     ctx.moveTo(x-size*.17,y-size*.41);ctx.lineTo(x+size*.17,y+size*.41);ctx.stroke();
   }
   const queue=Array.from({length:count},(_,i)=>({q:(t/period+i/count)%1,i})).sort((a,b)=>a.q-b.q);
   for(const {q,i} of queue){
     const [x,y,size]=point(q),sprite=sprites[i%sprites.length],height=size*sprite.height/sprite.width;
     ctx.globalAlpha=smooth(q*16)*smooth((1-q)*16);
     ctx.fillStyle='#0c1523ad';ctx.beginPath();ctx.ellipse(x,y,size*.58,size*.24,-.2,0,tau);ctx.fill();
     ctx.drawImage(sprite,x-size/2,y-height*.70,size,height);
   }
   ctx.restore();
 }
 function paint(t){
   ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(source,0,0,w,h);
   ctx.setTransform(sx,0,0,sy,-offset,0);
   switch(folio){
    case -1:
     tree(t,true);elf(t,true);embrace(t,true);monitor(t,410,621,.94);
     belt(t,[[763,201,34],[685,207,36],[607,222,39],[534,240,41],[482,262,42]],
      [[[542,249],[572,243],[605,249],[605,286],[570,292],[542,283]]],4,13);
     glow(805,347,89,.3+.11*sin(4*t));glow(764,472,123,.12+.12*sin(2*t));break;
    case 0:{
     const a=sin(.96*t),z=beat(t,5.8);
     joint(321,409,226,223,248,730,.046*a,2*a,3*sin(t),1+.035*z);
     joint(273,645,119,259,248,730,.046*a,2*a,-5*z);
     glow(234+16*a,314-9*z,48,.23+.17*z);break;
    }
    case 1:monitor(t,1264,649,1.8);break;
    case 3:tree(t,false);break;
    case 4:
     roller(t,414,967,30);
     joint(470,780,278,186,435,806,.007*sin(2*t),-12*sin(.85*t),3*sin(.85*t));
     glow(273,636,96,.31+.11*cos(3*t));glow(468,726,123,.22*beat(t,3));break;
    case 5:
     belt(t,[[1453,361,65],[1412,407,74],[1348,446,83],[1273,490,93],[1216,539,100],[1172,596,105],[1093,651,126],[984,706,135],[839,735,136]],
      [[[773,698],[814,686],[814,678],[841,684],[871,676],[867,686],[906,696],[905,754],[848,786],[774,761]],
       [[911,675],[943,664],[944,651],[971,660],[992,649],[993,658],[1036,666],[1036,726],[978,754],[910,735]]],7,19);
     glow(1341,122,65,.27+.1*sin(3*t));break;
    case 6:
     elf(t,false);
     roller(t,238,881,28);
     joint(512,829,128,81,512,836,.006*sin(t),-10*sin(.77*t),2*sin(.77*t));
     break;
    case 7:
     roller(t,1178,962,33);
     roller(t,1426,867,22);
     joint(937,803,92,81,940,808,.008*sin(t),-9*sin(.77*t),3*sin(.77*t));
     joint(1193,755,286,191,1193,760,.009*sin(t),-15*sin(.77*t),3*sin(.77*t));
     glow(1185,702,108,.25*beat(t,3));break;
    case 9:embrace(t,false);snowfall(t,850,98,524,195);break;
   }
 }
 return {canvas,paint};
}
