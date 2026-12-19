import * as T from 'three';

import {sky,cabin,boy,gift} from './cuts.js';
export function theatre(scene,notify){
 const group=new T.Group();scene.add(group);
 const map=new T.TextureLoader().load('./assets/pop-up.png',notify);
 map.colorSpace=T.SRGBColorSpace;
 const cuts=[];
 function panel(points,foot,depth,delay){
   const shape=new T.Shape(points.map(([x,y])=>new T.Vector2((x-768)/800,(foot-y)/800)));
   const geometry=new T.ShapeGeometry(shape),{position,uv}=geometry.attributes;
   for(let i=0;i<position.count;i++)uv.setXY(i,(position.getX(i)*800+768)/1536,1-(foot-position.getY(i)*800)/1024);
   const mesh=new T.Mesh(geometry,new T.MeshBasicMaterial({map,side:T.DoubleSide}));
   mesh.position.set(0,depth,.16);mesh.castShadow=true;group.add(mesh);
   cuts.push({mesh,delay});
 }
 panel(sky,770,-.80,0);
 panel(cabin,806,-1.01,.07);
 panel(boy,840,-.914,.1);
 panel(gift,770,-.80,0);
 const parcel=cuts.pop().mesh;
 cuts[0].mesh.add(parcel);parcel.position.set(0,0,.013);
 return amount=>{
   group.visible=amount>0&&!!map.image;
   for(const {mesh,delay} of cuts){
     const u=T.MathUtils.clamp((amount-delay)/(1-delay),0,1);
     mesh.rotation.x=(.92+delay*1.25)*u;
     mesh.position.z=.036+(mesh===cuts[2].mesh?.036:.098)*u;
     mesh.scale.y=Math.max(.001,u);
     mesh.visible=u>0;
   }
 };
}
