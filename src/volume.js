import {animated,illustration} from './living.js';
import {theatre} from './theatre.js?v=alive1';
import { festiveBack } from './greeting.js';
import {paperTexture} from './paper.js?v=paper3';
import * as T from 'three';
import { GLTFLoader } from '../vendor/GLTFLoader.js';

const PI=Math.PI, clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
const mix=T.MathUtils.lerp;
const modelUrl=new URL('../model/winter-volume.glb',import.meta.url);

export async function makeRenderer(canvas,assets,mobile,pages){
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:mobile,powerPreference:'high-performance'});
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFSoftShadowMap;
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(24,1,.1,18);
  const loader=new T.TextureLoader();
  async function texture(path){
    const t=await loader.loadAsync(path);
    t.colorSpace=T.SRGBColorSpace;t.flipY=false;
    t.anisotropy=Math.min(mobile?2:8,renderer.capabilities.getMaxAnisotropy());return t;
  }
  const [book,engraving]=await Promise.all([
    new GLTFLoader().loadAsync(modelUrl.href),texture('./assets/miracle.webp')
  ]);
  let invalidate=()=>{},disposed=false;
  const prints=Array(pages.length),materials=new Map();
  const live=new Map();
  function animatePage(i,seconds){
    if(!animated.includes(i)||!prints[i])return;
    const texture=prints[i];
    if(!live.has(i)){
      const animation=illustration(texture.image,i);
      live.set(i,animation);
      texture.image=animation.canvas;texture.generateMipmaps=false;texture.minFilter=T.LinearFilter;
    }
    live.get(i).paint(seconds);texture.needsUpdate=true;
  }
  function loadPrint(i){
    if(prints[i]||disposed)return;
    const t=paperTexture(pages[i],i,assets,()=>{live.get(i)?.paint(performance.now()/1000);invalidate()});
    t.anisotropy=Math.min(mobile?2:8,renderer.capabilities.getMaxAnisotropy());
    prints[i]=t;
    const m=materials.get(i);
    if(m){if(m.side===T.BackSide){t.repeat.x=-1;t.offset.x=1}m.map=t;m.needsUpdate=true}
    invalidate();
  }
  loadPrint(0);loadPrint(1);  scene.add(book.scene);
  const find=name=>scene.getObjectByName(name);
  const lid=find('FrontJoint'),lever=find('LeverJoint'),blank=find('BoundLeaf');
  for(const name of ['StagMiniature','GildedInlays','FrontJoint_Stamping','FrontJoint_Cordovan'])find(name).visible=false;
  const rear=new T.Group();
  scene.add(rear);
  for(const part of [...book.scene.children]){
    if(part.name.startsWith('Binding_')&&part.name!=='Binding_Cordovan')rear.add(part);
  }
  const time={value:0};
  function cloth(map,parent,back){
    const material=new T.ShaderMaterial({
      uniforms:{art:{value:map},time},
      vertexShader:`
        varying vec2 coord;
        void main(){
          coord=vec2(uv.x,1.-uv.y);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
      fragmentShader:`
        uniform sampler2D art;
        uniform float time;
        varying vec2 coord;
        void main(){
          vec3 ink=texture2D(art,coord).rgb;
          float foil=smoothstep(.03,.34,ink.r-ink.b);
          float d=coord.x+.52*coord.y-mod(time*.39,2.52)+.45;
          float shine=exp(-38.*d*d)+.55*exp(-580.*d*d);
          vec3 color=ink+foil*shine*vec3(.86,.61,.29);
          gl_FragColor=vec4(color,1.);
          #include <colorspace_fragment>
        }`
    });
    const panel=new T.Mesh(new T.PlaneGeometry(1.002,1.34),material);
    panel.position.set(.495,-.67,back?-.0026:.0135);
    if(back)panel.rotation.y=Math.PI;
    parent.add(panel);
  }
  cloth(engraving,lid,false);
  const greeting=new T.CanvasTexture(festiveBack(engraving.image));
  greeting.flipY=false;greeting.colorSpace=T.SRGBColorSpace;
  cloth(greeting,rear,true);
  const grain=new Uint8Array(256*256*4);
  let seed=217;
  for(let i=0;i<grain.length;i+=4){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const x=(i/4)%256,y=Math.floor(i/1024);
    const vein=Math.sin(x*Math.PI/16+1.6*Math.sin(y*Math.PI/32))+
        Math.sin(y*Math.PI/8+.9*Math.cos(x*Math.PI/16));
    const value=156+(seed>>>26)+19*vein;
    grain.set([value,value,value,255],i);
  }
  const hide=new T.DataTexture(grain,256,256);
  hide.wrapS=hide.wrapT=T.RepeatWrapping;hide.repeat.set(2,3);
  hide.magFilter=T.LinearFilter;hide.minFilter=T.LinearMipmapLinearFilter;hide.generateMipmaps=true;hide.needsUpdate=true;
  book.scene.traverse(o=>{
    if(!o.isMesh)return;
    o.castShadow=true;o.receiveShadow=true;
    if(['Morocco','Cordovan'].includes(o.material.name)){o.material.map=hide;o.material.bumpMap=hide;o.material.bumpScale=.0022}
  });
  const lamp=new T.DirectionalLight(0xffe4bd,2.15);
  lamp.position.set(-1.6,.65,3);lamp.target.position.set(0,-.67,0);
  lamp.castShadow=true;lamp.shadow.mapSize.setScalar(mobile?512:2048);
  Object.assign(lamp.shadow.camera,{left:-1.6,right:1.6,top:1.6,bottom:-1.6,near:.1,far:7});
  lamp.shadow.normalBias=.0014;lamp.shadow.bias=-.00015;
  scene.add(lamp,lamp.target,new T.HemisphereLight(0xfff7e5,0xb7a58d,1.52));
  const fill=new T.DirectionalLight(0xdce9ff,.65);fill.position.set(1,-1,2);scene.add(fill);
  const seam=new T.PointLight(0xffbb4a,0,.98,1.4);
  seam.position.set(.84,-.64,.18);scene.add(seam);
  const ground=new T.Mesh(new T.PlaneGeometry(10,10),new T.ShadowMaterial({opacity:.32,depthWrite:false}));
  ground.position.z=-.004;ground.receiveShadow=true;scene.add(ground);
  const raise=theatre(scene,()=>invalidate()), blankPaper={value:0};
  const template=blank.geometry;blank.removeFromParent();
  // Contact shade in the fold, followed by a narrow reflected highlight.
  const tones=[];
  for(let i=0;i<template.attributes.position.count;i++){
    const u=template.attributes.position.getX(i)/.959;
    const tone=1-.52*Math.exp(-36*u)-.22*Math.exp(-11*u)+.09*Math.exp(-(((u-.145)/.075)**2));
    tones.push(tone,tone,tone);
  }
  template.setAttribute('color',new T.Float32BufferAttribute(tones,3));
  function face(g,i,back,parent){
    const mat=new T.MeshStandardMaterial({map:prints[i]||null,vertexColors:true,roughness:.92,side:back?T.BackSide:T.FrontSide});
    mat.onBeforeCompile=shader=>{
      shader.uniforms.blankPaper=blankPaper;
      shader.fragmentShader='uniform float blankPaper;\n'+shader.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb=mix(diffuseColor.rgb,vec3(.94,.84,.67),blankPaper);');
    };
    materials.set(i,mat);if(back&&prints[i]){prints[i].repeat.x=-1;prints[i].offset.x=1}
    const o=new T.Mesh(g,mat);o.receiveShadow=true;o.castShadow=true;parent.add(o);return o;
  }
  const pasted=face(template,0,true,lid);pasted.position.z=-.0138;
  // Stiff unnumbered flyleaf. Its reverse carries the first illustration.
  const fly=template.clone(),fp=fly.attributes.position;
  const ivory=new T.MeshStandardMaterial({color:0xf8e9ca,roughness:.93});
  const inside=ivory.clone();inside.side=T.BackSide;
  const recto=new T.Mesh(fly,ivory),verso=new T.Mesh(fly,pasted.material.clone());
  verso.material.map=prints[0];recto.castShadow=verso.receiveShadow=recto.receiveShadow=true;
  recto.frustumCulled=verso.frustumCulled=false;scene.add(recto,verso);
  function flyleaf(progress){
    const moving=progress>0&&progress<1;
    recto.visible=verso.visible=moving;
    if(!moving)return;
    const turn=PI*progress,curl=Math.sin(turn);
    for(let i=0;i<fp.count;i++){
      const x=template.attributes.position.getX(i),y=fp.getY(i);
      const angle=turn+.29*curl*(1-x+y*.18);
      const rise=.048+.082*(1-Math.exp(-11*x))+.078*x/.13*Math.exp(1-x/.13);
      fp.setXYZ(i,-0.0001+x*Math.cos(angle),y,mix(rise,.029,progress)+x*Math.sin(angle));
    }
    fp.needsUpdate=true;fly.computeVertexNormals();
  }
  const endpaper=template.clone(),ep=endpaper.attributes.position;
  for(let i=0;i<ep.count;i++)ep.setZ(i,.032);
  ep.needsUpdate=true;endpaper.computeVertexNormals();
  const lastPaper=face(endpaper,prints.length-1,false,rear);
  const spine=find('Binding_Cordovan'),keeper=find('Binding_Burnished');
  const rightBlock=find('Binding_Vellum'),leftBlock=rightBlock.clone();
  // Keep the silk bookmark between the rear board and its endpaper.
  const ribbon=rear.children.find(part=>part.name.startsWith('Binding_Woven'));
  if(ribbon)ribbon.position.z=-.0105;
  scene.add(leftBlock);
  function stack(block,side,amount){
    block.visible=amount>.001;
    block.scale.set(side*.994,.998,amount);
    block.position.set(0,-.00134,.028*(1-amount));
  }
  const leaves=[];
  for(let i=1;i<prints.length-1;i+=2){
    const g=template.clone();g.attributes.position.setUsage(T.DynamicDrawUsage);
    const front=face(g,i,false,scene),reverse=face(g,i+1,true,scene);
    front.frustumCulled=reverse.frustumCulled=false;
    reverse.castShadow=false;front.material.shadowSide=T.DoubleSide;
    leaves.push({g,front,reverse,last:[]});
  }
  const rest=template.attributes.position,cols=48,rows=16,profileX=new Float32Array(cols+1),profileZ=new Float32Array(cols+1);
  // Integrate unit tangents along each row: the paper keeps its length even in a tight curl.
  function bend(j,p,corner,peek,open,share){
    const leaf=leaves[j],params=[p,corner,peek,open,share];
    if(params.every((v,i)=>v===leaf.last[i]))return;
    leaf.last=params;
    const pos=leaf.g.attributes.position,curve=Math.sin(PI*p);
    const side=smooth(p);
    const root=mix(.040+(leaves.length-j)*.0019,.034+(j+1)*.0019,side);
    const fullness=mix(1-share,share,side);
    const top=.034+.077*fullness+mix(leaves.length-j,j+1,side)*.0034;
    const ridge=open*(.016+.061*fullness);
    for(let row=0;row<=rows;row++){
      const v=row/rows,skew=(.5-v)*corner;
      profileX[0]=0;profileZ[0]=0;
      for(let col=1;col<=cols;col++){
        const u=(col-.5)/cols;
        // Keep the tangent pointing above the stack even at the skewed corner.
        const arc=PI*p+curve*(.67*Math.cos(PI*u)+skew*.45*(.2+u))
          +(1-2*p)*peek*(.1+.75*Math.max(0,skew+.45))*u*u;
        profileX[col]=profileX[col-1]+Math.cos(arc)*.959/cols;
        profileZ[col]=profileZ[col-1]+Math.sin(arc)*.959/cols;
      }
      for(let c=0;c<=cols;c++){
        // The fold belongs to the pile below the moving point, not to the
        // length along the curled paper. Preserve it until the sheet lands.
        const u=Math.abs(profileX[c])/.959,s=1-Math.exp(-11*u),idx=row*(cols+1)+c;
        const d=u/.13;
        leaf.x[idx]=profileX[c];leaf.z[idx]=root+(top-root)*s+profileZ[c]+ridge*d*Math.exp(1-d);
      }
    }
    for(let i=0;i<rest.count;i++){
      const col=Math.round(rest.getX(i)/.959*cols),row=Math.round((rest.getY(i)+1.314)/1.288*rows);
      const idx=row*(cols+1)+col;pos.setXYZ(i,leaf.x[idx],rest.getY(i),leaf.z[idx]);
    }
    pos.needsUpdate=true;leaf.g.computeVertexNormals();
  }
  for(const l of leaves){l.x=new Float32Array((cols+1)*(rows+1));l.z=l.x.slice()}
  const target=new T.Vector3(),forward=new T.Vector3(),mirror=new T.Matrix4().makeScale(1,-1,1);
  const vp=new T.Matrix4();
  function render({cover,latch,camera:travel,turns,bends,corners,zoom,pan,pop=0,flyTurn=1,seconds=null,reading=-1,back=0},matrix){
    time.value=performance.now()/1000;
    rear.rotation.y=-PI*back;
    rear.position.z=.165*smooth(back);
    const stage=smooth(pop);
    raise(stage,seconds);
    if(seconds!=null&&reading>=0){animatePage(reading,seconds);animatePage(reading+1,seconds)}
    flyleaf(flyTurn);
    blankPaper.value=flyTurn===0?1:0;
    pasted.material=flyTurn>0&&flyTurn<1?inside:materials.get(0);
    const opened=(1-Math.cos(cover))*.5;
    lid.rotation.y=-cover;lid.position.z=mix(.144,.015,opened);
    lever.rotation.y=-1.52*latch*(1-smooth((cover-.62)/1.47));
    seam.intensity=.22*latch*(1-smooth((cover-.19)/.68));
    spine.scale.z=mix(1,.21,opened);
    keeper.scale.z=mix(1,.72,opened);
    const share=opened*turns.reduce((sum,t)=>sum+smooth(t),0)/leaves.length;
    stack(leftBlock,-1,turns[0]===1?share:0);
    stack(rightBlock,1,turns.at(-1)===0?1-share:0);
    // Only draw the top of each pile and the sheet in flight.
    // Paper buried in the binding cannot contribute colour or cast shadows.
    const shutBack=back>=1;
    pasted.visible=turns[0]<1&&!shutBack;
    lastPaper.visible=turns.at(-1)>0&&!shutBack;
    for(let j=0;j<leaves.length;j++){
      const p=turns[j],leaf=leaves[j];
      const show=!shutBack&&(p>0&&p<1 || p===0&&(!j||turns[j-1]>0) ||
        p===1&&(j===leaves.length-1||turns[j+1]<1));
      leaf.front.visible=leaf.reverse.visible=show;
      if(show)bend(j,p,corners[j],back>0?0:bends[j],opened*(1-smooth(back)),share);
    }
    // Keep an upright leaf in frame while travelling to an almost overhead reading position.
    const a=canvas.width/canvas.height;
    const closedHeight=Math.max(canvas.clientWidth>620?1.64:1.84,1.59/a),openHeight=Math.max(canvas.clientWidth>620?1.56:1.69,2.15/a);
    const nearHeight=Math.max(1.48,1.04/a);

    const framing=smooth(back);
    const h=mix(closedHeight,mix(mix(openHeight,nearHeight,zoom),closedHeight,framing),travel);
    target.set(mix(.48,mix((pan-.5)*.98*zoom,-.49,framing),travel),-.67,
        .052+.16*Math.sin(PI*travel)+.10*framing);
    target.z+=stage*.23;
    forward.set(mix(-.29,.012,travel),mix(-.78,-.19,travel)-stage*.93,1).normalize();
    camera.position.copy(target).addScaledVector(forward,(h+stage*.22)/(2*Math.tan(PI/15)));
    camera.aspect=a;camera.up.set(mix(-.22,.012,travel),1,0);camera.lookAt(target);
    camera.updateProjectionMatrix();camera.updateMatrixWorld();
    vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(mirror);
    matrix.set(vp.elements);
    renderer.render(scene,camera);
  }
  function sampleOpening(p){
    const angle=PI*smooth((p-.09)/.85),motion=smooth((p-.09)/.89);
    return {angle,latch:smooth(p/.14),camera:motion};
  }
  // Some drivers return a valid context and no errors while drawing transparent
  // frames. Check a small resting cover before removing the readable DOM edition.
  renderer.setSize(144,144,false);
  const idle=new Float32Array(leaves.length);
  const sample=document.createElement('canvas');sample.width=sample.height=16;
  const ctx=sample.getContext('2d',{willReadFrequently:true});
  function hasInk(){
    ctx.clearRect(0,0,16,16);ctx.drawImage(canvas,0,0,16,16);
    const data=ctx.getImageData(0,0,16,16).data;
    let opaque=0;
    for(let i=3;i<data.length;i+=4)if(data[i]>220)opaque++;
    return opaque>12;
  }
  function visibleCover(){
    render({cover:0,latch:0,camera:0,turns:idle,bends:idle,corners:idle,zoom:0,pan:0},new Float32Array(16));
    return hasInk();
  }
  if(!visibleCover()){
    renderer.shadowMap.enabled=false;
    if(!visibleCover()){renderer.dispose();throw Error('Драйвер вернул пустой кадр')}
  }
  let next=2;
  function prefetch(){
    if(disposed||next>=pages.length)return;
    loadPrint(next++);setTimeout(prefetch,80);
  }
  return {render,hasInk,sampleOpening,prepare(i){if(i>=0&&i<pages.length)loadPrint(i)},
    subscribe(fn){invalidate=fn;setTimeout(prefetch,150)},
    dispose(){disposed=true;renderer.dispose();for(const t of prints)t?.dispose()},
    resize:(w,h)=>renderer.setSize(w,h,false)};
}
