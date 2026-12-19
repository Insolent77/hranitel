import * as T from 'three';
import { paintPage } from './edition.js?v=paper3';

export function paperTexture(page,index,assets,onChange){
  const canvas=document.createElement('canvas');
  const texture=new T.CanvasTexture(canvas);
  texture.colorSpace=T.SRGBColorSpace;
  texture.flipY=false;
  paintPage(canvas,page,index,assets,()=>{texture.needsUpdate=true;onChange()});
  return texture;
}
