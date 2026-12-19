import * as THREE from 'three';
import { GLTFLoader } from '../vendor/GLTFLoader.js';

export async function makeRenderer(canvas, assets, mobile) {
  const renderer = new THREE.WebGLRenderer({canvas, alpha:true, antialias:true, premultipliedAlpha:false});
  const shader = async name => {
    const r = await fetch('./src/' + name);
    if (!r.ok) throw Error(name + ' ' + r.status);
    return r.text();
  };
  const [vertex, fragment, rig] = await Promise.all([
    shader('surface.vert'), shader('surface.frag'), new GLTFLoader().loadAsync('./model/opening.glb')
  ]);
  const loader = new THREE.TextureLoader();
  const textures = {};
  const entries = ['board','paper','edge','liner'].map(k => [k,assets[k]]);
  assets.prints.forEach((url,i)=>entries.push(['p'+i,url]));
  await Promise.all(entries.map(async ([key,url])=>{
    const t=await loader.loadAsync(url);
    t.flipY=false;
    t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
    textures[key]=t;
  }));
  const mixer=new THREE.AnimationMixer(rig.scene);
  for(const clip of rig.animations) {
    const action=mixer.clipAction(clip);
    action.setLoop(THREE.LoopOnce,1);action.clampWhenFinished=true;action.play();
  }
  const node=name=>rig.scene.getObjectByName(name);
  const board=node('LeatherBoard').geometry;
  const duration=Math.max(...rig.animations.map(c=>c.duration));
  const angle=o=>2*Math.atan2(-o.quaternion.y,o.quaternion.w);
  const hinge=node('CoverHinge'), latch=node('BrassLatch'), travel=node('CameraTravel');
  const flyleaves=[0,1,2].map(j=>node('Flyleaf'+j));
  function sampleOpening(p){
    for(const clip of rig.animations)mixer.clipAction(clip).paused=false;
    mixer.setTime(p*duration);
    return {angle:angle(hinge), latch:angle(latch)/(Math.PI/6), camera:travel.position.x,
      paper:flyleaves.map(o=>angle(o)/Math.PI)};
  }
  const target=new THREE.WebGLRenderTarget(mobile?512:1024,mobile?512:1024,{
    minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:true});
  const camera=new THREE.Camera(),scene=new THREE.Scene(),slots=[];
  const uniforms={};
  for(const k of ['kind','angle','base','span','topZ','thick','amount','corner','wilt','shadowPass','shadowTap','style','coverAmount','clockTime','reverseSurface','shadowStrength','emission','lidAngle','lidBase','limitByLid','depthOnly'])uniforms[k]=0;
  uniforms.lightView=new THREE.Matrix4().fromArray([.64,0,0,0,0,-.96,0,0,.24,-.20,-.77,0,-.08,.72,.10,1]);
  uniforms.view=new THREE.Matrix4();
  const vertexShader=vertex.replaceAll('attribute ','in ').replaceAll('varying ','out ');
  const fragmentShader=fragment.replaceAll('varying ','in ').replaceAll('texture2D(','texture(').replace('void main(){','out vec4 fragColor;\nvoid main(){').replaceAll('gl_FragColor','fragColor');
  function grid(x,y){
    const g=new THREE.PlaneGeometry(1,1,x,y),uv=g.attributes.uv;
    for(let i=0;i<uv.count;i++)uv.setY(i,1-uv.getY(i));
    return g;
  }
  const meshes={flat:grid(1,1),round:grid(24,2),rest:grid(18,9),light:grid(52,30),fine:grid(100,60),board};
  for (const name of ['LeatherMount','HingePlate','HingePin','SwingBail','EdgeKeeper','KeeperHead','Stud0','Stud1']) {
    meshes[name] = node(name).geometry;
  }
  let cursor=0,shadow=false;
  function begin(matrix,depth){
    cursor=0;shadow=depth;uniforms.view.fromArray(matrix);uniforms.depthOnly=Number(depth);
    renderer.setRenderTarget(depth?target:null);
    renderer.setClearColor(depth?0xffffff:0,depth?1:0);
  }
  function paint(geometry,kind,style,a,b=a){
    let m=slots[cursor];
    if(!m){
      const mat=new THREE.RawShaderMaterial({vertexShader,fragmentShader,glslVersion:THREE.GLSL3,side:THREE.DoubleSide,transparent:true});
      mat.forceSinglePass=true;
      m=new THREE.Mesh(geometry,mat);m.frustumCulled=false;m.renderOrder=cursor;
      slots.push(m);scene.add(m);
    }
    cursor++;m.visible=true;m.geometry=geometry;
    const u=m.material.uniforms;
    function set(k,value){if(!u[k])u[k]={value};else u[k].value=value}
    for(const k in uniforms)set(k,uniforms[k]);
    set('kind',kind);set('style',style);set('faceA',textures[a]||textures.paper);set('faceB',textures[b]||textures.paper);
    set('depthMap',shadow?textures.paper:target.texture);
    m.material.blending=shadow?THREE.NoBlending:THREE.NormalBlending;
  }
  function finish(){for(let i=cursor;i<slots.length;i++)slots[i].visible=false;renderer.render(scene,camera)}
  return {meshes,paint,sampleOpening,begin,finish,scalar:(k,v)=>uniforms[k]=v,
    resize:(w,h)=>renderer.setSize(w,h,false)};
}
