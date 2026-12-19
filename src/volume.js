import * as T from 'three';
import { GLTFLoader } from '../vendor/GLTFLoader.js';

const PI=Math.PI, clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
const mix=T.MathUtils.lerp;
const modelUrl=new URL('../model/winter-volume.glb',import.meta.url);

export async function makeRenderer(canvas,assets,mobile){
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFSoftShadowMap;
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(24,1,.1,18);
  const loader=new T.TextureLoader();
  async function texture(path){
    const t=await loader.loadAsync(path);
    t.colorSpace=T.SRGBColorSpace;t.flipY=false;
    t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t;
  }
  const [book,engraving,...prints]=await Promise.all([
    new GLTFLoader().loadAsync(modelUrl.href),texture(assets.cover),...assets.prints.map(texture)
  ]);
  scene.add(book.scene);
  const find=name=>book.scene.getObjectByName(name);
  const lid=find('FrontJoint'),lever=find('LeverJoint'),blank=find('BoundLeaf');
  find('StagMiniature').material=new T.MeshStandardMaterial({map:engraving,roughness:.72});
  find('GildedInlays').material=find('StagMiniature').material;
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
  lamp.castShadow=true;lamp.shadow.mapSize.setScalar(mobile?1024:2048);
  Object.assign(lamp.shadow.camera,{left:-1.6,right:1.6,top:1.6,bottom:-1.6,near:.1,far:7});
  lamp.shadow.normalBias=.0014;lamp.shadow.bias=-.00015;
  scene.add(lamp,lamp.target,new T.HemisphereLight(0xfff7e5,0xb7a58d,1.52));
  const fill=new T.DirectionalLight(0xdce9ff,.65);fill.position.set(1,-1,2);scene.add(fill);
  const seam=new T.PointLight(0xffbb4a,0,.98,1.4);
  seam.position.set(.84,-.64,.18);scene.add(seam);
  const ground=new T.Mesh(new T.PlaneGeometry(10,10),new T.ShadowMaterial({opacity:.32,depthWrite:false}));
  ground.position.z=-.004;ground.receiveShadow=true;scene.add(ground);
  const template=blank.geometry;blank.removeFromParent();
  function face(g,i,back,parent){
    const mat=new T.MeshStandardMaterial({map:prints[i],roughness:.92,side:back?T.BackSide:T.FrontSide});
    if(back){const t=prints[i].clone();t.repeat.x=-1;t.offset.x=1;mat.map=t}
    const o=new T.Mesh(g,mat);o.receiveShadow=true;o.castShadow=true;parent.add(o);return o;
  }
  const pasted=face(template,0,true,lid);pasted.position.z=-.0138;
  const endpaper=template.clone(),ep=endpaper.attributes.position;
  for(let i=0;i<ep.count;i++)ep.setZ(i,.038+.072*(1-Math.exp(-11*ep.getX(i))));
  ep.needsUpdate=true;endpaper.computeVertexNormals();
  face(endpaper,prints.length-1,false,scene);
  const spine=find('Binding_Cordovan'),keeper=find('Binding_Burnished');
  const leaves=[];
  for(let i=1;i<prints.length-1;i+=2){
    const g=template.clone();g.attributes.position.setUsage(T.DynamicDrawUsage);
    const front=face(g,i,false,scene),reverse=face(g,i+1,true,scene);
    front.frustumCulled=reverse.frustumCulled=false;
    reverse.castShadow=false;front.material.shadowSide=T.DoubleSide;
    leaves.push({g,last:[]});
  }
  const rest=template.attributes.position,cols=48,rows=16,profileX=new Float32Array(cols+1),profileZ=new Float32Array(cols+1);
  // Integrate unit tangents along each row: the paper keeps its length even in a tight curl.
  function bend(j,p,corner,peek,open){
    const leaf=leaves[j],params=[p,corner,peek,open];
    if(params.every((v,i)=>v===leaf.last[i]))return;
    leaf.last=params;
    const pos=leaf.g.attributes.position,curve=Math.sin(PI*p);
    const root=mix(.040+(leaves.length-j)*.0019,.034+(j+1)*.0019,p);
    for(let row=0;row<=rows;row++){
      const v=row/rows,skew=(.5-v)*corner;
      profileX[0]=0;profileZ[0]=0;
      for(let col=1;col<=cols;col++){
        const u=(col-.5)/cols;
        const arc=PI*p+curve*(.97*Math.cos(PI*u)+skew*.65*(.2+u))
          +(1-2*p)*peek*(.1+.75*Math.max(0,skew+.45))*u*u;
        profileX[col]=profileX[col-1]+Math.cos(arc)*.959/cols;
        profileZ[col]=profileZ[col-1]+Math.sin(arc)*.959/cols;
      }
      const top=mix(.111+(leaves.length-j)*.0034,.032+(j+1)*.0034,p);
      for(let c=0;c<=cols;c++){
        const u=c/cols,s=1-Math.exp(-11*u),idx=row*(cols+1)+c;
        leaf.x[idx]=profileX[c];leaf.z[idx]=root+(top-root)*s+profileZ[c]+.006*open*Math.sin(PI*u);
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
  function render({cover,latch,camera:travel,turns,bends,corners,zoom,pan},matrix){
    const opened=(1-Math.cos(cover))*.5;
    lid.rotation.y=-cover;lid.position.z=mix(.144,.015,opened);
    lever.rotation.y=-1.52*latch*(1-smooth((cover-.62)/1.47));
    seam.intensity=.22*latch*(1-smooth((cover-.19)/.68));
    spine.scale.z=mix(1,.21,opened);
    keeper.scale.z=mix(1,.72,opened);
    for(let j=0;j<leaves.length;j++)bend(j,turns[j],corners[j],bends[j],opened);
    // Keep an upright leaf in frame while travelling to an almost overhead reading position.
    const a=canvas.width/canvas.height;
    const closedHeight=Math.max(1.84,1.59/a),openHeight=Math.max(1.69,2.28/a);
    const nearHeight=Math.max(1.48,1.04/a);
    const lifted=turns.reduce((height,p)=>Math.max(height,Math.sin(PI*p)**2),0);
    const h=mix(closedHeight,mix(openHeight,nearHeight,zoom),travel)+.13*lifted*travel;
    target.set(mix(.48,(pan-.5)*.98*zoom,travel),-.67+.035*lifted,
        .052+.16*Math.sin(PI*travel)+.14*lifted*travel);
    forward.set(mix(-.29,.012,travel),mix(-.78,-.19,travel),1).normalize();
    camera.position.copy(target).addScaledVector(forward,h/(2*Math.tan(PI/15)));
    camera.aspect=a;camera.up.set(mix(-.22,.012,travel),1,0);camera.lookAt(target);
    camera.updateProjectionMatrix();camera.updateMatrixWorld();
    vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(mirror);
    matrix.set(vp.elements);
    renderer.render(scene,camera);
  }
  function sampleOpening(p){
    const angle=PI*smooth((p-.09)/.85),motion=smooth((p-.09)/.89);
    const paper=leaves.map((_,j)=>{
      const t=clamp((p-.23-.033*j)/.64);
      return (.54-.071*j)*Math.pow(Math.sin(PI*t),2);
    });
    return {angle,latch:smooth(p/.14),camera:motion,paper};
  }
  return {render,sampleOpening,resize:(w,h)=>renderer.setSize(w,h,false)};
}
