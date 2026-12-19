import * as T from 'three';

// Typeset the same paragraphs used by the accessible reader and the A4 edition.
export function paperTexture(page,index,assets,onChange){
  const c=document.createElement('canvas');c.width=768;c.height=1032;
  const g=c.getContext('2d'),texture=new T.CanvasTexture(c);
  texture.colorSpace=T.SRGBColorSpace;texture.flipY=false;
  const W=c.width,H=c.height,margin=58,width=W-2*margin;
  const paper=g.createLinearGradient(0,0,W,H);
  paper.addColorStop(0,'#f2e3c2');paper.addColorStop(.3,'#fff3d8');paper.addColorStop(1,'#f3e5c7');
  g.fillStyle=paper;g.fillRect(0,0,W,H);
  g.fillStyle='#69563c';g.font='19px Georgia';g.fillText(index%2?'НОВОГОДНЯЯ СКАЗКА':'ХРАНИТЕЛЬ ТРОП',margin,61);
  g.fillStyle='#c8b79c';g.fillRect(margin,77,width,1);
  g.fillStyle='#473722';g.textAlign='center';g.font='19px Georgia';g.fillText(String(index+1),W/2,H-53);
  if(page.text){
    let font=36,lines=[],height=0;
    for(;font>=22;font--){
      g.font=font+'px Georgia';lines=[];
      for(const paragraph of page.text){
        let line='';
        for(const word of paragraph.split(/\s+/)){
          const next=line?line+' '+word:word;
          if(line&&g.measureText(next).width>width){lines.push(line);line=word}else line=next;
        }
        lines.push(line,'');
      }
      height=lines.length*font*1.27;
      if(height<H-190)break;
    }
    g.textAlign='left';let y=136;
    for(const line of lines){g.fillText(line,margin,y);y+=font*1.27}
  }else{
    const art=assets.art[page.art];g.font='italic 25px Georgia';g.fillText(art.name,W/2,H-105);
    const img=new Image();
    img.onload=()=>{
      const scale=Math.min(width/img.width,(H-277)/img.height);
      const w=img.width*scale,h=img.height*scale;
      g.drawImage(img,(W-w)/2,99+(H-277-h)/2,w,h);texture.needsUpdate=true;onChange();
    };
    img.onerror=()=>{g.font='24px Georgia';g.fillText(art.name,W/2,H/2);texture.needsUpdate=true;onChange()};
    img.src=art.url;
  }
  return texture;
}
