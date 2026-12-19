export function festiveBack(image){
  const card=document.createElement('canvas');
  card.width=1073;card.height=1466;
  const g=card.getContext('2d');
  g.drawImage(image,0,0,card.width,card.height);
  // Reuse a plain swatch of the cover cloth inside the original gilded border.
  const cloth=document.createElement('canvas');
  cloth.width=160;cloth.height=192;
  cloth.getContext('2d').drawImage(image,92,471,160,192,0,0,160,192);
  g.fillStyle=g.createPattern(cloth,'repeat');
  g.fillRect(221,211,631,982);
  const gold=g.createLinearGradient(0,535,0,895);
  ['#d19749','#fff1ad','#bc7933','#faca74'].forEach((color,i)=>gold.addColorStop(i/3,color));
  g.fillStyle=gold;g.textAlign='center';
  g.font='78px Georgia, serif';g.fillText('❄',536,496);
  g.font='114px Georgia, serif';
  g.fillText('С Новым',536,707);g.fillText('годом!',536,843);
  g.font='54px Georgia, serif';g.fillText('·    ✦    ·',536,1010);
  return card;
}
