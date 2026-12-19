import {illustration} from './living.js';
import * as T from 'three';

import {sky,cabin,boy,gift} from './cuts.js';
export function theatre(scene,notify){
 const group=new T.Group();scene.add(group);
 let live;
 const map=new T.TextureLoader().load('./assets/pop-up.png',tex=>{
   live=illustration(tex.image,-1);live.paint(0);tex.image=live.canvas;
   tex.generateMipmaps=false;tex.minFilter=T.LinearFilter;tex.needsUpdate=true;notify();
 });
 map.colorSpace=T.SRGBColorSpace;
 // Cut the long scenery at the spine so each wing has a physical hinge.
 function half(points,side){
   const outline=[];
   for(let i=0;i<points.length;i++){
     const [x,y]=points[i],[X,Y]=points[(i+1)%points.length];
     if((x-768)*side>=0)outline.push([x,y]);
     if((x-768)*(X-768)<0)outline.push([768,y+(Y-y)*(768-x)/(X-x)]);
   }
   return outline;
 }
 const cuts=[];
 function panel(points,foot,depth,delay,side,offset=0){
   const shape=new T.Shape(points.map(([x,y])=>new T.Vector2((x-768)/800,(foot-y)/800)));
   const geometry=new T.ShapeGeometry(shape),{position,uv}=geometry.attributes;
   for(let i=0;i<position.count;i++)uv.setXY(i,(position.getX(i)*800+768)/1536,1-(foot-position.getY(i)*800)/1024);
   const mesh=new T.Mesh(geometry,new T.MeshBasicMaterial({map,side:T.DoubleSide}));
   const hinge=new T.Group();hinge.position.set(0,depth,.16);
   mesh.castShadow=true;mesh.position.z=offset;hinge.add(mesh);group.add(hinge);
   cuts.push({hinge,mesh,delay,side});
 }
 for(const side of [-1,1]){
   panel(half(sky,side),770,-.80,0,side);
   panel(half(gift,side),770,-.80,0,side,.009);
 }
 panel(cabin,806,-1.01,.07,1);
 panel(boy,840,-.914,.1,-1);
 return (amount,seconds)=>{
   if(amount===1&&live&&seconds!=null){live.paint(seconds);map.needsUpdate=true}
   group.visible=amount>0&&!!map.image;
   for(const {hinge,mesh,delay,side} of cuts){
     const u=T.MathUtils.clamp((amount-delay)/(1-delay),0,1);
     // The front figures lie down first. Fold the two halves toward the
     // valley while lowering the feet behind the resting endpapers.
     hinge.rotation.x=(.92+delay*1.25)*u;
     mesh.rotation.y=-side*.35*Math.sin(Math.PI*u);
     hinge.position.z=-.048+(delay===.1?.119:.182)*u;
     hinge.visible=u>0;
   }
 };
}
