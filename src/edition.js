// Positions are measured on one half of a 1536 × 1024 spread.
// Each row follows the edge of the painted snow, branches or lanterns.
const fields=[
  {top:110,bottom:378,edges:y=>[y<157?182:y<280?85:121,680]},
  {top:48,bottom:976,edges:y=>[42,y<530?531:492]},
  {top:35,bottom:474,edges:y=>[40,y<355?630:590]},
  {top:48,bottom:492,edges:y=>[y<310?100:122,720]},
  {top:130,bottom:821,edges:y=>[y<211?196:y<326?116:y<468?82:54,596]}
];
const width=768,height=1024;
const images=new Map();
function source(number){
  if(!images.has(number)){
    const img=new Image();
    img.src='./assets/spread-'+(number+1)+'.webp';
    images.set(number,img);
  }
  return images.get(number);
}

function arrange(ctx,paragraphs,number){
  const field=fields[number],initial=number===0;
  for(let size=32;size>=12;size-=.5){
    const leading=size*1.31;
    const rows=[];
    let y=field.top+size;
    const capFont='bold '+size*3.85+'px Georgia, serif';
    ctx.font=capFont;
    const capWidth=ctx.measureText('В').width+size*.3;
    const font=size+'px Georgia, serif';
    ctx.font=font;
    for(const paragraph of paragraphs){
      const words=paragraph.split(/\s+/);
      if(initial)words.shift();
      let i=0;
      while(i<words.length){
        const [left,right]=field.edges(y-size);
        const x=initial&&rows.length<3?field.edges(field.top)[0]+capWidth:left+(!initial&&i===0?size*1.35:0);
        let line=words[i++];
        while(i<words.length&&ctx.measureText(line+' '+words[i]).width<=right-x){
          line+=' '+words[i++];
        }
        rows.push({line,x,y});
        y+=leading;
      }
      y+=size*.82;
    }
    if(rows.at(-1).y+size*.26<=field.bottom)return {rows,font,capFont};
  }
}

function typeset(ctx,page,number){
  const {rows,font,capFont}=arrange(ctx,page.text.flatMap(p=>p.split(/ (?=На третью ночь|Ну конечно|Оказалось, новогоднее)/)),number);
  if(number===0){
    ctx.font=capFont;ctx.fillStyle='#a51e23';
    ctx.fillText('В',fields[0].edges(fields[0].top)[0],rows[2].y);
  }
  ctx.font=font;ctx.fillStyle='#30251f';
  for(const row of rows)ctx.fillText(row.line,row.x,row.y);
}

// Match the unprinted paper on spread 3 before setting type. Leave ink,
// snow, branches and other saturated details outside the paper mask.
const paperTones=new Map([
  [0,[242,234,222]],
  [1,[245,242,236]],
  [4,[244,236,228]]
]);
function warmPaper(ctx,number){
  const tone=paperTones.get(number);
  if(!tone)return;
  const field=fields[number],bottom=Math.min(height,field.bottom+90);
  const pixels=ctx.getImageData(0,0,width,bottom),data=pixels.data;
  const fade=x=>Math.min(1,Math.max(0,x));
  for(let y=0;y<bottom;y++){
    const [left,right]=field.edges(y);
    const vertical=fade((bottom-y)/90)*fade((y-field.top+110)/90);
    for(let x=0;x<width;x++){
      const i=(y*width+x)*4,r=data[i],g=data[i+1],b=data[i+2];
      const mask=vertical*fade((x-left+130)/110)*fade((right+76-x)/76)
        *fade((b-155)/53)*fade((r-b+3)/8)*fade((48-r+b)/24);
      data[i]=r+(252-tone[0])*mask;
      data[i+1]=g+(231-tone[1])*mask;
      data[i+2]=b+(198-tone[2])*mask;
    }
  }
  ctx.putImageData(pixels,0,0);
}

export function paintPage(canvas,page,index,assets,changed){
  const number=Math.floor(index/2);
  const image=source(number);
  canvas.width=width;canvas.height=height;
  const ctx=canvas.getContext('2d');
  function paint(){
    if(image.naturalWidth){
      const half=image.naturalWidth/2;
      ctx.drawImage(image,(index%2)*half,0,half,image.naturalHeight,0,0,width,height);
      if(page.text)warmPaper(ctx,number);
    }else{
      ctx.fillStyle='#f9efd9';ctx.fillRect(0,0,width,height);
    }
    if(page.text)typeset(ctx,page,number);
  }
  paint();
  if(!image.complete)image.addEventListener('load',()=>{paint();changed()},{once:true});
}
