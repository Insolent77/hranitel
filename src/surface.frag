precision highp float;
uniform sampler2D faceA,faceB;
uniform sampler2D depthMap;
uniform float depthOnly;
uniform float kind,style,shadowPass,coverAmount,clockTime,reverseSurface,shadowStrength,emission;
varying vec2 tex;
varying vec3 normalV;
varying float heightV;
varying vec3 lightCoord;
float shadowAt(vec2 offset){
 vec2 packedDepth=texture2D(depthMap,lightCoord.xy+offset).rg;
 return smoothstep(.0012,.0033,lightCoord.z-packedDepth.x-packedDepth.y/255.);
}
void main(){
 if(depthOnly>.5){
  if(kind>7.5&&kind<8.5&&texture2D(faceA,tex).a<.2)discard;
  float z=gl_FragCoord.z;gl_FragColor=vec4(floor(z*255.)/255.,fract(z*255.),0.,1.);return;
 }
 if(kind>8.5&&kind<9.5){
  vec2 d=abs(tex-.5)-vec2(.433,.438);
  float blur=length(max(d,0.));
  gl_FragColor=vec4(.085,.04,.019,.32*(1.-smoothstep(.0,.062,blur)));return;
 }
 if(shadowPass>.5){gl_FragColor=vec4(.17,.089,.033,shadowStrength);return;}
 bool front=gl_FrontFacing;
 if(reverseSurface>.5)front=!front;
 vec2 coords=front?tex:vec2(1.-tex.x,tex.y);
 vec4 ink=front?texture2D(faceA,coords):texture2D(faceB,coords);
 if(kind>11.5)ink=texture2D(faceA,vec2(tex.x,1.-tex.y));
 if(kind>6.5&&kind<7.5&&!front)ink=texture2D(faceB,tex);
 if(kind>7.5&&kind<8.5){ink=texture2D(faceA,tex);if(ink.a<.1)discard;}
 if(style>1.5&&style<2.5){
  float h=(kind>2.5&&kind<4.5)?tex.y:tex.x;
  float along=(kind>2.5&&kind<4.5)?tex.x:tex.y;
  float grain=sin(127.*h+1.4*sin(along*19.)+.65*sin(49.*along));
  ink=vec4(texture2D(faceA,vec2(along,h)).rgb*(.95+.045*grain),1.);
 }else if(style>2.5&&style<3.5){
  float band=step(.966,cos(29.8*tex.y-2.));
  ink=vec4(mix(vec3(.25,.105,.055),vec3(.63,.44,.215),band*.72),1.);
 }
 vec3 n=normalize(normalV);
 if(n.z<0.)n=-n;
 vec3 light=normalize(vec3(-.44,-.52,1.));
 float lambert=dot(n,light);
 float shade=.74+.32*max(0.,lambert);
 float sheen=pow(max(0.,dot(n,normalize(light+vec3(0.,0.,1.)))),15.);
 vec3 rgb=ink.rgb*shade+vec3(1.,.80,.49)*sheen*(style<.5?.012:.036);
 float occ=0.;
 for(int i=0;i<16;i++){
  float m=float(i)+.5,a=m*2.399963;
  occ+=shadowAt(vec2(cos(a),sin(a))*sqrt(m/16.)*.0074);
 }
 rgb*=1.-occ*.024;
 if(kind<.5){
   float gutter=exp(-19.*tex.x);
   rgb*=1.-.145*gutter;
   rgb+=vec3(.08,.048,.009)*emission*pow(tex.x,2.);
 }
 if(kind>7.5)rgb+=vec3(.07,.05,.024)*coverAmount*sheen;
 if(style>.5&&style<1.5&&front){float glint=pow(max(0.,1.-abs(tex.x+.4*tex.y-.75-.38*sin(clockTime*.43))*3.),3.);rgb+=.022*glint*vec3(1.,.77,.38);}
 gl_FragColor=vec4(rgb,ink.a);
}
