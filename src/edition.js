const W=768,H=1032;
const scenes=[0,null,1,null,2];

function winterBorder(g,index){
  g.save();
  if(index%2===0){g.translate(W,0);g.scale(-1,1)}
  const wash=g.createLinearGradient(0,H-200,0,H);
  wash.addColorStop(0,'#527b7300');wash.addColorStop(1,'#476b685e');
  g.fillStyle=wash;g.fillRect(0,H-200,W,200);
  for(let i=0;i<42;i++){
    const x=(i*167)%W,h=26+Math.sin(i*37)*15+90*Math.pow(x/W,5);
    g.fillStyle=i%3?'#466b6354':'#254a468a';
    for(let j=0;j<4;j++){
      const y=H-h+j*h*.19,r=h*(.12+j*.045);
      g.beginPath();g.moveTo(x,y);g.lineTo(x-r,y+h*.45);g.lineTo(x+r,y+h*.45);g.fill();
    }
  }
  g.restore();
}

function typeset(g,page,index){
  const width=W-132;
  let lines,font=36,height;
  for(;font>=20;font--){
    g.font=font+'px Georgia, serif';lines=[];
    for(const text of page.text){
      let line='';
      for(const word of text.split(/\s+/)){
        const candidate=line?line+' '+word:word;
        if(line&&g.measureText(candidate).width>width){lines.push(line);line=word}
        else line=candidate;
      }
      lines.push(line,'');
    }
    height=(lines.length-page.text.length*.58)*font*1.29;
    if(height<805)break;
  }
  let y=112+Math.max(0,785-height)*.32;
  g.fillStyle='#37291e';g.textAlign='left';
  for(const line of lines){
    if(line)g.fillText(line,66,y);
    y+=font*1.29*(line?1:.42);
  }
  g.font='20px Georgia';g.textAlign='center';g.fillStyle='#674727';
  g.fillText('·   '+(index+1)+'   ·',W/2,H-73);
}

export function paintPage(canvas,page,index,assets,changed){
  canvas.width=W;canvas.height=H;
  const g=canvas.getContext('2d');
  const right=index%2===1,scene=scenes[Math.floor(index/2)];
  const tint=g.createLinearGradient(0,0,W,H);
  tint.addColorStop(0,'#f1e4c9');tint.addColorStop(.52,'#fff7e6');tint.addColorStop(1,'#f0dfc0');
  g.fillStyle=tint;g.fillRect(0,0,W,H);
  winterBorder(g,index);
  if(page.text)typeset(g,page,index);
  if(scene===null)return;
  const img=new Image();
  img.onload=()=>{
    const full=page.art!==undefined;
    const scale=Math.min(W/img.width,H/img.height);
    const w=img.width*scale,h=img.height*scale;
    g.save();
    // Carry the edge of the painting across the fold into a narrow watercolour wash.
    const fade=g.createLinearGradient(0,0,W,0);
    const side=right?0:1;
    if(full){
      g.drawImage(img,(W-w)/2,(H-h)/2,w,h);
      fade.addColorStop(side,'#f7ecd5a0');fade.addColorStop(right?.14:.86,'#f7ecd500');
      g.fillStyle=fade;g.fillRect(0,0,W,H);
    }else{
      const strip=document.createElement('canvas');strip.width=W;strip.height=H;
      const brush=strip.getContext('2d');
      brush.translate(right?W:W*2,0);brush.scale(-1,1);
      brush.drawImage(img,right?0:W,(H-h)/2,w,h);
      brush.setTransform(1,0,0,1,0,0);brush.globalCompositeOperation='destination-in';
      fade.addColorStop(side,'#0006');fade.addColorStop(right?.086:.914,'#0000');
      brush.fillStyle=fade;brush.fillRect(0,0,W,H);g.drawImage(strip,0,0);
    }
    g.restore();changed();
  };
  img.onerror=()=>{if(page.art!==undefined){g.font='28px Georgia';g.fillText(assets.art[scene].name,60,H/2);changed()}};
  img.src=assets.art[scene].url;
}
