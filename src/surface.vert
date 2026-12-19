precision highp float;
attribute vec2 uv;
attribute vec3 position,normal;
uniform mat4 view;
uniform mat4 lightView;
uniform float depthOnly;
uniform float lidAngle,lidBase,limitByLid;
uniform float kind, angle, base, span, topZ, thick, amount, corner, wilt, shadowPass, shadowTap, coverAmount;
varying vec2 tex;
varying vec3 normalV;
varying float heightV;
varying vec3 lightCoord;
const float H=1.34;
const float PI=3.14159265;
vec3 surface(vec2 q){
 float u=q.x,v=q.y;
 // Paper curves on a cylinder whose axis tilts towards the grabbed corner.
 if(kind<.5){
  float p=amount;
  float wave=sin(PI*p);
  float skew=corner*(.30*(1.-wave)+.11);
  vec2 axis=normalize(vec2(1.,skew));
  vec2 xy=vec2(u,(v-.5)*H);
  float along=dot(xy,axis),across=dot(xy,vec2(-axis.y,axis.x));
  float bend=1.66*wave+wilt*1.35;
  float start=mix(.89,.035,smoothstep(.0,.31,wave));
  float lengthC=max(0.,along-start);
  float a=lengthC*bend;
  float arc=lengthC*(abs(a)<.001?1.:sin(a)/a);
  float lift=lengthC*(abs(a)<.001?0.:(1.-cos(a))/a)*(1.-2.*smoothstep(.72,.99,p)*wilt);
  vec2 xy2=(along-lengthC+arc)*axis+across*vec2(-axis.y,axis.x);
  float ar=PI*p-.43*wave;
  // Pin the spine to the binding while allowing the free corner to lift first.
  float pin=smoothstep(.0,.14,u);
  xy2=mix(xy,xy2,pin);lift*=pin;
  float x=xy2.x*cos(ar)-lift*sin(ar);
  float z=xy2.x*sin(ar)+lift*cos(ar);
  z+=.018*sin(PI*u)*(.48+.52*abs(cos(ar)))+.005*sin(4.*u+3.*v)*u*(1.-wave);
  float irregular=.0019*sin(17.*v)+.0012*sin(39.*v+7.);
  float cornerTrim=.009*(1.-smoothstep(0.,.019,min(v,1.-v)));
  vec3 page=vec3(x*(span+irregular-cornerTrim),(xy2.y+H*.5)*.945+.035+.0019*sin(8.*u),base+z*.91);
  if(limitByLid>.5){
   vec2 axisL=vec2(cos(lidAngle),sin(lidAngle));
   vec2 nL=vec2(-axisL.y,axisL.x),rel=page.xz-vec2(0.,lidBase);
   if(dot(rel,axisL)>0.)page.xz-=nL*max(0.,dot(rel,nL)+.033);
  }
  return page;
 }
 // A half-round leather spine, hard boards, headbands and exposed layered edges.
 if(kind>5.5&&kind<6.5){float a=PI*.5+PI*u;return vec3(.034*cos(a),v*H,topZ*.5+.053*sin(a));}
 float n=0.,x=u*span,y=v*H;
 if(kind>1.5&&kind<2.5){x=span;n=-thick*u;}
 if(kind>2.5&&kind<3.5){y=H;n=-thick*v;}
 if(kind>3.5&&kind<4.5){y=0.;n=-thick*v;}
 if(kind>4.5&&kind<5.5){x=0.;n=-thick*u;}
 if(kind>6.5&&kind<7.5){n=-thick;}
 if(kind>7.5&&kind<8.5){
  float f=coverAmount;
  float pivot=.905;
  float local=u-pivot;
  x=(pivot+local*cos(.62*f))*span;
  n=.002-local*sin(.62*f)*.58;
  y+=local*f*.08;
 }
 if(kind>8.5&&kind<9.5)return vec3((u*2.-1.)*span,H*(v*1.14-.045),-.030);
 if(kind>9.5){
  y=v*H*.945+.035+.002*sin(8.*u);
  n=-thick-.013*sin(PI*u);
  if(kind>10.5)n=.012*sin(PI*u);
 }
 return vec3(x*cos(angle)-n*sin(angle),y,base+x*sin(angle)+n*cos(angle));
}
void main(){
 vec3 pos=surface(uv);
 vec3 du=surface(uv+vec2(.0008,0.))-pos;
 vec3 dv=surface(uv+vec2(0.,.0008))-pos;
 normalV=normalize(cross(du,dv)+vec3(0.,0.,.00000000001));
 if(kind>11.5){
  float joint=kind>14.5?coverAmount*1.35:0.;
  mat2 lever=mat2(cos(joint),sin(joint),-sin(joint),cos(joint));
  mat2 board=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
  vec2 pivot=vec2(.848,.046);
  vec2 profile=board*(pivot+lever*(position.xz-pivot));
  vec2 facing=board*lever*normal.xz;
  pos=vec3(profile.x,-position.y,base+profile.y);
  normalV=vec3(facing.x,-normal.y,facing.y);
 }
 tex=uv;heightV=pos.z;
 if(kind>12.5)tex=position.xy;
 if(shadowPass>.5){
   float dh=max(.0,pos.z-topZ);
   pos.xy+=dh*(vec2(.18,.15)+shadowTap*vec2(.023,-.016));
   pos.z=topZ+.009+.018*sin(PI*clamp(abs(pos.x),0.,1.));
 }
 vec4 shadowPoint=lightView*vec4(pos,1.);
 lightCoord=shadowPoint.xyz*.5+.5;
 gl_Position=depthOnly>.5?shadowPoint:view*vec4(pos,1.);
}
