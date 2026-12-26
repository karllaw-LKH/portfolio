// A tiny gallery archivist. Coordinates face +Z, in the same units as the gallery.
// 0 torso and head, 1/2 legs, 3/4 arms, 5 loose end of scarf.
function visitor(dot) {
  const ramp = {
    hair:  '141421 1c202b 252e39 3a4950 687069',
    tuft:  '171927 222433 313746 4b5961 808675',
    ink:   '111320 141624 1b1a25 251d2a 372631',
    skin:  '994e45 c67a59 e9a573 fbc38d ffe2af',
    cheek: 'a6483d c8614b e98460 f79e74 ffc481',
    wool:  '806046 b28d60 e1bd85 f5dda8 fff2c8',
    ivory: 'a47f56 caad76 f4dda2 fff0c8 fffff0',
    sea:   '102732 194048 216161 389084 77b49a',
    blue:  '12202c 1d2b37 26444d 36606a 588183',
    leaf:  '273026 3b4730 59643c 7f8950 aaba72',
    moss:  '34402c 4d5c3c 737c49 99a964 bfcb80',
    red:   '67222c aa3028 e44a2d ff733d ffa656',
    sun:   '923623 c76123 f1932b ffc353 fff091',
    hide:  '271a21 3d2723 653822 955237 c28350',
    boots: '151722 26232a 402d2c 674136 8d6244',
    brass: '674024 9e612b d99a43 ffcd64 fff9bb'
  };
  for (const key in ramp) ramp[key] = ramp[key].split(' ').map(c => '#' + c);
  const parts = Array.from({length: 6}, () => new Map());
  const solid = new Set();
  const index = (x,y,z) => x + z*64 + y*4096;
  let part = 0;
  function put(x,y,z,m) {
    const i = index(x,y,z);
    parts[part].set(i,[x,y,z,m]);
    solid.add(i);
  }
  function layer(y,cx,cz,w,d,m,k=2) {
    for (let x=Math.ceil(cx-w); x<=cx+w; x++)
      for (let z=Math.ceil(cz-d); z<=cz+d; z++)
        if (Math.abs((x-cx)/w)**k + Math.abs((z-cz)/d)**k <= 1)
          put(x,y,z,m);
  }
  for (const side of [-1,1]) {
    part = side < 0 ? 1 : 2;
    const x = side*3;
    // Rounded walking boots, rolled cuffs, and narrow trouser legs.
    for (let y=0;y<=17;y++) {
      if (y<3) layer(y,x,1,2.1,3.5,y===0?'ink':'boots',3);
      else if (y<6) layer(y,x,0,2.1,2.35,y===5?'hide':'boots',3);
      else layer(y,x,0,y<12?1.78:2.15,y<12?1.9:2.5,y===6?'wool':'blue');
    }
    put(x,3,2,'hide'); put(x,4,2,'brass');
    part += 2;
    // Hands and sleeve hems sit just forward of the hip.
    for (let y=18;y<=33;y++) {
      const cx = side*(y>31?6:7);
      if (y<22) layer(y,cx,1.4,y===18?1.2:1.65,1.8,'skin');
      else layer(y,cx,y<26?.8:0,y===33?1.36:2.08,y===33?1.6:2.55,
                 y===22?'sea':y===23||y===32?'ivory':'wool',2.5);
    }
    put(9*side,29,0,'sun'); put(9*side,28,0,'red');
  }
  part=0;
  for (let y=13;y<=32;y++) {
    const lower = y<18;
    const w = lower?6.1:(y<23?5.8:5.25);
    layer(y,0,0,w,lower?4.1:3.65,y<15?'blue':lower?'sea':'wool',2.7);
    if (!lower) {
      const slit = y<20?2:y<23?1:0;
      for (let x=-slit;x<=slit;x++) put(x,y,3,'sea');
      if (y===22||y===25||y===28) put(1,y,4,'brass');
      for (const side of [-1,1]) {
        if (y>=25) put(side*4,y,3,y===26?'brass':'hide');
        if (y===21) put(side*4,y,3,'ivory');
      }
    }
  }
  // Cream gallery pass, brass clip and short teal stripe.
  for(let y=24;y<28;y++)for(let x=-4;x<=-3;x++)put(x,y,4,y===26?'sea':'ivory');
  put(-3,28,4,'brass');
  // Backpack with a buckled flap and a narrow outer pocket.
  for (let y=19;y<=31;y++) {
    layer(y,0,-5, y===31?3.6:4.6,2.55, y<21?'hide':y>=27?'moss':'leaf',3.4);
    if (y>=21 && y<=25) layer(y,0,-7,3.2,1.3,y===25?'moss':'leaf',4);
    if (y>=26 && y<=30) for (const x of [-2,2]) put(x,y,-8,y===27?'brass':'hide');
  }
  for (const x of [-1,0,1]) put(x,23,-8,'wool');
  put(0,23,-8,'sun');
  for(let y=32;y<=35;y++)layer(y,0,0,3.8,3.25,'skin');
  for(let y=32;y<=34;y++) {
    layer(y,0,0,y===33?6.2:5.7,y===33?5.2:4.9,'red');
    for(let x=-3;x<=3;x++)if(y===34)put(x,y,4,'sun');
  }
  layer(33,5,-3,2.2,2.1,'sun');
  part=5;
  for(let y=23;y<=33;y++){
    const f=(33-y)/10;
    layer(y,5+2.8*f,-4.4-2.6*f,1.72,1.05,y===24?'sun':'red',3);
  }
  part=0;
  // Bob with a swept fringe shaped separately on every column.
  const fringe=[42,41,42,43,44,43,42,43,43,42,41];
  for(let y=35;y<50;y++) {
    const row=y-35;
    const w=[3.6,5.4,6.4,6.8,7.1,7.1,7.3,7.4,7.3,7.25,7,6.6,5.9,4.9,3.25][row];
    const d=[4.6,5.5,6,6.2,6.42,6.45,6.48,6.8,7.1,7.1,6.8,6.5,5.9,4.9,3][row];
    for(let x=-7;x<=7;x++)for(let z=-7;z<=7;z++){
      if(Math.abs(x/w)**2.45+Math.abs(z/d)**2.45>1)continue;
      const face=z>0 && Math.abs(x)<=5 && y<fringe[x+5] && (Math.abs(x)<5 || y<39);
      const shine=y===46 && z>0 && x<1 || y===45 && x<0 && z<0;
      put(x,y,z,face?'skin':shine?'tuft':'hair');
    }
  }
  for(const s of [-1,1]){
    layer(38,s*6,1,1.2,1.5,'cheek');
    for(let y=39;y<=40;y++)put(s*3,y,6,'ink');
    put(s*4,38,5,'cheek');put(s*3,38,6,'cheek');
    put(s*6,37,3,'hair');
    put(s*5,36,3,'hair');
  }
  put(0,37,6,'cheek');
  // Two little enamel pins.
  for (let j=0;j<3;j++) {
    put(-6,42+j,4,'sun');put(-7,42+j,3,'red');
  }
  // Quantised light from the upper left. Local occupancy gives softer curved
  // highlights while retaining the crisp steps of the silhouette.
  const axial=[1,-1,64,-64,4096,-4096], samples=[];
  for (let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-2;z<=2;z++){
    const r=x*x+y*y+z*z;
    if (r && r<=5) samples.push([index(x,y,z),x/r,y/r,z/r]);
  }
  parts.forEach((map,id)=>{
    for(const [i,[x,y,z,m]] of map){
      if(axial.every(n=>map.has(i+n)))continue;
      let a=0,b=0,c=0;
      for(const [delta,u,v,w] of samples)if(map.has(i+delta)){a-=u;b-=v;c-=w}
      let light=(-.48*a+.79*b+.39*c)/(Math.hypot(a,b,c)||1);
      if(solid.has(i+index(-1,2,1)) || solid.has(i+index(-2,4,2))) light-=.28;
      // Cyan gallery bounce keeps the rucksack and hair legible from behind.
      if(z<0)light+=Math.min(1,-z/5)*(.4+(m==='brass'||m==='moss'?.16:0));
      const shade=light<-.65?0:light<-.12?1:light<.33?2:light<.78?3:4;
      dot(.024*x,.015+.024*y,.024*z,.017,ramp[m][shade],id);
    }
  });
}
;
function makeStage(canvas){
const gl=canvas.getContext('webgl2',{antialias:false,alpha:false,depth:true})
if(!gl)throw Error('請啟用 WebGL 2')
function link(v,f){
 const p=gl.createProgram()
 for(let [type,body] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){
  let s=gl.createShader(type);gl.shaderSource(s,'#version 300 es\nprecision highp float;precision highp int;\n'+body)
  gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
  gl.attachShader(p,s)
 }
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p))
 return p
}
let point=link(`
layout(location=0) in vec3 pos;
layout(location=1) in vec2 info;
layout(location=2) in vec4 color;
uniform mat3 view;
uniform vec3 center,actor;
uniform vec2 size;
uniform float cut,scale,clock,gait,heading,walking;
uniform int pass,reflected,hidden;
uniform vec3 rotor,plane;
uniform vec4 movie[2];
uniform vec2 movieY[2];
uniform vec4 cell;
uniform sampler2D atlas;
flat out int surface;
out vec4 shade;
out float width,occl;
vec2 turn(vec2 v,float a){return mat2(cos(a),-sin(a),sin(a),cos(a))*v;}
void main(){
 vec3 p=pos/3000.;
 int tag=int(info.y),layer=tag&15;
 float sigma=info.x/3000.;
 vec3 col=color.rgb;
 vec3 back=vec3(view[0].z,view[1].z,view[2].z);
 surface=0;
 if(pass==0){
  if(layer==12)surface=4;
  if(layer==13||layer==14){
   surface=layer-8;
   layer=layer==13?2:1;
  }
  if(layer==3)p.xz=turn(p.xz-rotor.xy,rotor.z)+rotor.xy;
  if(layer==10||layer==11){
   p.x+=.073*sin(clock*1.06)+.016*sin(clock*4.62);
   if(layer==11)p.z+=.046*sin(clock*1.89)+.012*cos(clock*3.8);
  }
  if(layer>=4&&layer<=6){
   if(reflected!=0||(layer==4&&back.z<=.03)){
    gl_Position=vec4(3.,3.,3.,1.);gl_PointSize=1.;return;
   }
   surface=layer-3;
  }
  if((layer==7||layer==8)&&cell.z>0.){
   int j=layer-7;
   vec4 m=movie[j];
   vec2 uv=vec2(dot(p.xz-m.xy,m.zw),-(p.y-movieY[j].x)/movieY[j].y)+.5;
   vec2 texel=cell.xy+vec2(0.,float(j)*cell.w)+.5+clamp(uv,0.,1.)*(cell.zw-1.);
   col=textureLod(atlas,texel/vec2(textureSize(atlas,0)),0.).rgb*1.06;
  }
  if((reflected==0&&p.y>.08&&dot(p.xz-center.xz,normalize(back.xz))>cut)||(layer==1&&back.z<-.055)||(layer==2&&back.x<-.055)){
   gl_Position=vec4(3.,3.,3.,1.);gl_PointSize=1.;return;
  }
  if(p.y<.075&&p.y>=-.01){
   if(rotor.x<30.){
    vec2 ground=p.xz-rotor.xy;
    vec2 streak=turn(ground+vec2(.88,.53),-rotor.z);
    float shaft=length((ground+vec2(.98,.57))*vec2(.51,.87));
    float cage=1.-smoothstep(.33,.48,min(abs(streak.x),abs(streak.y)));
    col*=1.-(.19+cage*.24)*(1.-smoothstep(.59,1.08,shaft));
    col+=.061*vec3(.36,.71,1.)*pow(max(0.,cos(atan(ground.x,ground.y)-rotor.z)),12.)*(1.-smoothstep(1.3,2.32,length(ground)));
   }
   vec2 v=p.xz-actor.xz;
   float sh=length((v+vec2(.18,.096))*vec2(1.3,2.2));
   if(hidden==0)col*=1.-.47*(1.-smoothstep(.31,.67,sh))-.25*(1.-smoothstep(.09,.32,length(v)));
  }
 }else if(pass==1){
  float stepAngle=.58*sin(gait)*walking;
  if(layer==1||layer==2)p.yz=turn(p.yz-vec2(.39,0),layer==1?stepAngle:-stepAngle)+vec2(.39,0);
  if(layer==3||layer==4)p.yz=turn(p.yz-vec2(.81,0),layer==4?stepAngle*.72:-stepAngle*.72)+vec2(.81,0);
  if(layer==5)p.x+=.05*sin(clock*4.+p.y*8.)*clamp((.84-p.y)*4.,0.,1.);
  p.xz=turn(p.xz,heading);
  p.y+=.01*sin(clock*2.)+.04*abs(sin(gait))*walking;
  p+=actor;
 }else{
  float t=clock+float(gl_VertexID)*12.7;
  p+=vec3(.115*sin(t*.8),.22*sin(.59*t),.145*cos(t*.8));
  sigma*=(.65+.35*sin(t*1.9))*min(1.,48./scale);
  col*=min(1.,65./scale);
 }
 if(reflected!=0){
  float side=dot(plane.xy,p.xz)-plane.z;
  if(side<-.004){
   gl_Position=vec4(3.,3.,3.,1.);gl_PointSize=1.;return;
  }
  p.xz-=2.*side*plane.xy;
 }
 vec3 q=view*(p-center);
 gl_Position=vec4(q.xy*scale*2./size,-q.z/22.,1.);
 gl_PointSize=max(1.,ceil(4.8*sigma*scale+1.));
 width=gl_PointSize/sqrt(pow(sigma*scale,2.)+.103);
 vec3 delta=view*(p-actor-vec3(0,.62,0));
 occl=hidden==0&&reflected==0&&pass==0&&delta.z>.32?1.-smoothstep(.32,.69,length(delta.xy*vec2(1.23,.74))):0.;
 shade=vec4(col,tag>=16?1.:0.);
}`,`
in vec4 shade;
in float width,occl;
flat in int surface;
uniform sampler2D reflections[3],poster,foreword;
uniform vec4 page[2];
uniform vec2 pageSlope;
out vec4 frag;
void main(){
 vec2 uv=(gl_PointCoord-.5)*width;
 float g=exp(-.5*dot(uv,uv));
 float alpha=1.-exp(-5.*g);
 float d=mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y)*2.,4.)*.25;
 if(alpha<.37+.19*d||occl>.19+d)discard;
 if(surface==4){
  // Grey areas transmit more of the gallery than the densely frosted gold.
  float density=.50+.34*smoothstep(.20,.86,shade.g);
  frag=vec4(shade.rgb*(.96+.06*alpha),density);
 }else if(surface>=5){
  int j=surface-5;
  vec4 p=page[j];
  vec2 xy=gl_FragCoord.xy-p.xy;
  float x=xy.x/p.z;
  vec2 st=vec2(x,(pageSlope[j]*x-xy.y)/p.w)+.5;
  if(any(lessThan(st,vec2(0.)))||any(greaterThan(st,vec2(1.))))discard;
  vec3 ink=surface==5?texture(poster,st).rgb:texture(foreword,st).rgb;
  frag=vec4(ink*1.085,1.);
 }else if(surface>0){
  ivec2 xy=ivec2(gl_FragCoord.xy);
  vec4 m=surface==1?texelFetch(reflections[0],xy,0):surface==2?texelFetch(reflections[1],xy,0):texelFetch(reflections[2],xy,0);
  vec3 tint=surface==1?vec3(.77,.85,.91):vec3(.84,.89,.97);
  frag=vec4(m.rgb*tint+vec3(.019,.036,.047),m.a*.77);
 }else frag=vec4(shade.rgb*(.966+.045*alpha),shade.a);
}`)
let screen=link(`
out vec2 uv;void main(){uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(uv*2.-1.,0.,1.);}
`,`
in vec2 uv;
uniform vec2 px;
uniform sampler2D tex;
out vec4 outCol;
vec3 light(vec2 xy){
 vec4 c=texture(tex,uv+xy*px);return max(c.rgb-vec3(.29),vec3(0.))*c.a;
}
void main(){
 vec4 c=texture(tex,uv);
 vec3 g=vec3(0);
 for(int i=0;i<8;i++){
  float a=float(i)*.785398;
  vec2 d=vec2(cos(a),sin(a));
  g+=light(d*2.)*.023+light(d*5.)*.016+light(d*10.)*.011;
 }
 vec3 col=c.rgb;
 float l=dot(col,vec3(.28,.6,.12));
 col=mix(vec3(l),col,1.12);
 col*=.82+.18*smoothstep(.028,.61,l);
 float b=mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y)*3.,2.);
 vec3 stepColor=floor(col*28.+.34+.32*b)/28.;
 col=mix(col,stepColor,.74);
 col+=g*(1.-c.a*.81);
 col=max(vec3(.021,.038,.047),col);
 outCol=vec4(col,1.);
}`)
const loc=(p,u)=>gl.getUniformLocation(p,u)
function texture(){
 const tex=gl.createTexture()
gl.bindTexture(gl.TEXTURE_2D,tex)
for(let m of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,m,gl.NEAREST)
for(let m of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,m,gl.CLAMP_TO_EDGE)
return tex
}
const depth=gl.createRenderbuffer()
gl.bindRenderbuffer(gl.RENDERBUFFER,depth)
const views=Array.from({length:4},()=>{
 const fbo=gl.createFramebuffer(),tex=texture()
 gl.bindFramebuffer(gl.FRAMEBUFFER,fbo)
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0)
 gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,depth)
 return {fbo,tex}
})
const blank=texture(),film=texture(),img=new Image()
for(const tex of [blank,film]){
 gl.bindTexture(gl.TEXTURE_2D,tex)
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([12,23,33,0]))
}
let W,H,loaded=false
img.onload=()=>{
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,film)
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
 loaded=true
}
img.onerror=()=>{loaded=true}
gl.useProgram(point)
gl.uniform1iv(loc(point,'reflections[0]'),[1,2,3])
const bind=(unit,tex)=>{gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,tex)}
function upload(bytes){
 let buffer=gl.createBuffer(),vao=gl.createVertexArray()
 gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,buffer)
 gl.bufferData(gl.ARRAY_BUFFER,bytes,gl.STATIC_DRAW)
 for(let [i,n,type,offset] of [[0,3,gl.SHORT,0],[1,2,gl.UNSIGNED_BYTE,6],[2,4,gl.UNSIGNED_BYTE,8]]){
  gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,type,i===2,12,offset)
 }
 gl.bindVertexArray(null)
 return {vao,n:bytes.length/12,buffer}
}
function assemble(build){
 const bytes=[]
 build((x,y,z,s,c,k=0)=>{
  let r=typeof c==='string'?parseInt(c.slice(1),16):c
  for(let a of [x,y,z]){let q=Math.round(3000*a);bytes.push(q&255,q>>8&255)}
  bytes.push(Math.min(255,Math.round(3000*s)),k,r>>16,r>>8&255,r&255,255)
 })
 return upload(new Uint8Array(bytes))
}
// Both PNGs also appear in the full-size reader. Mipmaps keep printed type
// stable as the orthographic camera orbits the physical splat panels.
const inks=['poster','foreword'].map((name,j)=>{
 const sheet=document.getElementById(name),tex=texture()
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([14,28,36,255]))
 gl.uniform1i(loc(point,name),4+j)
 function prepare(){
  bind(4+j,tex)
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,sheet)
  gl.generateMipmap(gl.TEXTURE_2D)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
 }
 if(sheet.complete&&sheet.naturalWidth)prepare()
 else sheet.addEventListener('load',prepare,{once:true})
 return tex
})
// The virtual exhibits in the second visit are separate point buffers.
// Never mutate the exhibition photographs or base room geometry.
let replicas=[]
function setEchoes(specs){
 for(const {vao,buffer} of replicas){
  gl.deleteVertexArray(vao);gl.deleteBuffer(buffer)
 }
 replicas=specs.map(({where,sheet,ink,hide})=>{
  const [room,x,y,z,yaw,w]=where
  const {width:W,height:H}=sheet
  const image=sheet.getContext('2d').getImageData(0,0,W,H).data
  const step=w/W,ux=step*Math.cos(yaw),uz=-step*Math.sin(yaw)
  const mesh=assemble(dot=>{
   for(let j=-3;j<H+3;j++)for(let i=-3;i<W+3;i++){
    let idx=(j*W+i)*4
    const edge=Math.min(i,j,W-1-i,H-1-j)
    const color=edge<0?(edge===-2?ink:0x06121c):image[idx]*65536+image[idx+1]*256+image[idx+2]
    dot(x+(i+.5-W/2)*ux,y+(H/2-j-.5)*step,z+(i+.5-W/2)*uz,step*.65,color,16)
   }
  })
  return {...mesh,room,hide}
 })
}
function drawEchoes(room,cam){
 for(const e of replicas)if(room===rooms[e.room]&&(!e.hide||!cam.omit?.includes(e.hide))){
  gl.bindVertexArray(e.vao)
  gl.drawArrays(gl.POINTS,0,e.n)
 }
}

const player=assemble(visitor)
let custom=null
const sparks=assemble(dot=>{
 for(let i=0;i<63;i++){
  let n=Math.sin(i*13678)*7654,n1=Math.sin(i*764)*9823,n2=Math.cos(i*36)*935
  dot(7*(n-Math.floor(n)-.5),3.85*(n2-Math.floor(n2))+.16,6*(n1-Math.floor(n1)-.5),.006+(i%6)*.0011,i%4?0xf4ce85:0x9affe4,16)
 }
})
function useArt(pixels,w,h){
 if(custom){gl.deleteBuffer(custom.buffer);gl.deleteVertexArray(custom.vao);custom=null}
 if(!pixels)return
 custom=assemble(dot=>{
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   let i=(x+y*w)*4
   if(pixels[i+3]>94)dot((x-w*.5+.5)*1.22/h,(h-y-.5)*1.22/h,0,.71/h,(pixels[i]<<16)+(pixels[i+1]<<8)+pixels[i+2])
  }
 })
}
function render(room,p,cam,t){
 if(room.movies&&!p.hide&&!img.src)img.src=FOOTAGE.src
 if(!room.gpu){
  const bytes=room.raw
  room.gpu=upload(bytes);room.raw=null
  // Bound successive groups for view and mirror culling. Include every pose of moving parts.
  const xyz=new Int16Array(bytes.buffer)
  const count=room.gpu.n,stop=room.firstEntry||count
  room.tiles=[]
  for(let start=0;start<count;){
   let end=Math.min(start+1024,start<stop?stop:count),group=''
   if(room.cuts)for(let [offset,name] of room.cuts){
    if(offset>start){end=Math.min(end,offset);break}
    group=name
   }
   let left=16,right=-16,back=16,front=-16,bottom=16,top=-16
   for(let j=start;j<end;j++){
    let x=xyz[j*6]/3000,y=xyz[j*6+1]/3000,z=xyz[j*6+2]/3000
    if((bytes[j*12+7]&15)===3){
     left=Math.min(left,room.rotor[0]-.98);right=Math.max(right,room.rotor[0]+.98)
     back=Math.min(back,room.rotor[1]-.98);front=Math.max(front,room.rotor[1]+.98)
    }
    left=Math.min(left,x);right=Math.max(right,x);back=Math.min(back,z);front=Math.max(front,z)
    bottom=Math.min(bottom,y);top=Math.max(top,y)
   }
   room.tiles.push([start,end,(left+right)*.5,(bottom+top)*.5,(front+back)*.5,
    .5*Math.hypot(right-left,front-back,top-bottom)+.19,group])
   start=end
  }
 }
 if(W!==canvas.width||H!==canvas.height){
  W=canvas.width;H=canvas.height
  gl.viewport(0,0,W,H)
  for(let {tex} of views){
   bind(0,tex)
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,W,H,0,gl.RGBA,gl.UNSIGNED_BYTE,null)
  }
  gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,W,H)
 }
 gl.enable(gl.DEPTH_TEST);gl.useProgram(point)
 const {cos,sin}=Math,c=cos(cam.a),s=sin(cam.a),u=cos(cam.b),v=sin(cam.b)
 gl.uniformMatrix3fv(loc(point,'view'),false,[c,-s*v,s*u,0,u,v,-s,-c*v,c*u])
 gl.uniform2f(loc(point,'size'),W,H);gl.uniform3fv(loc(point,'center'),cam.center)
 gl.uniform3f(loc(point,'actor'),p.x,.025,p.z)
 gl.uniform1i(loc(point,'hidden'),Number(p.hide))
 for(const [key,value] of Object.entries({clock:t,cut:cam.cut,scale:cam.scale,heading:custom?cam.a:p.dir,gait:p.gait,walking:p.walk}))gl.uniform1f(loc(point,key),value)
 gl.uniform3f(loc(point,'rotor'),room.rotor?.[0]??100,room.rotor?.[1]??100,cam.spin)
 bind(0,film)
 const f=FOOTAGE,n=Math.floor(cam.film*f.fps)%f.frames
 gl.uniform4f(loc(point,'cell'),n%f.columns*f.w,Math.floor(n/f.columns)*2*f.h,loaded?f.w:0,f.h)
 if(room.movies)room.movies.forEach((m,i)=>{
  gl.uniform4fv(loc(point,'movie['+i+']'),m.slice(0,4))
  gl.uniform2fv(loc(point,'movieY['+i+']'),m.slice(4))
 })
 let K=cam.scale
 const sx=(x,z)=>W*.5+K*(c*(x-cam.center[0])-s*(z-cam.center[2]))
 const sy=(x,y,z)=>H*.5+K*(u*(y-cam.center[1])-v*(s*(x-cam.center[0])+c*(z-cam.center[2])))
 inks.forEach((tex,j)=>bind(4+j,tex))
 if(room.prints){
  const slopes=room.prints.map(([x,z,y,w,h,tx,tz],j)=>{
   gl.uniform4f(loc(point,'page['+j+']'),sx(x,z),sy(x,y,z),K*w*(c*tx-s*tz),K*u*h)
   return -K*w*v*(s*tx+c*tz)
  })
  gl.uniform2fv(loc(point,'pageSlope'),slopes)
 }
 function draw(index,nx=0,nz=0,d=0,x0=0,y0=0,x1=W,y1=H){
  gl.bindFramebuffer(gl.FRAMEBUFFER,views[index].fbo)
  if(index){gl.enable(gl.SCISSOR_TEST);gl.scissor(x0,y0,x1-x0,y1-y0)}
  gl.clearColor(...(index?[.064,.085,.115,0]:[.024,.038,.049,0]))
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
  gl.uniform3f(loc(point,'plane'),nx,nz,d)
  gl.uniform1i(loc(point,'reflected'),index)
  gl.uniform1i(loc(point,'pass'),0)
  gl.bindVertexArray(room.gpu.vao)
  let first=-1,last=0,pane=-1,paneEnd=0
  const flush=()=>{if(first>=0)gl.drawArrays(gl.POINTS,first,last-first);first=-1}
  for(let [start,end,x,y,z,r,group] of room.tiles){
   if(!index&&cam.omit.includes(group)){flush();continue}
   if(start>=room.firstEntry&&(!cam.entry||index))break
   let side=x*nx+z*nz-d
   if(side< -r){flush();continue}
   x-=2*nx*side;z-=2*nz*side
   let X=sx(x,z),Y=sy(x,y,z)
   if(X+r*K<x0||X-r*K>x1||Y+r*K<y0||Y-r*K>y1){flush();continue}
   if(group==='glass'){
    flush();if(pane<0)pane=start
    paneEnd=end;continue
   }
   if(first<0)first=start
   last=end
  }
  flush()
  drawEchoes(room,cam)
  if(!p.hide){
   let obj=custom||player
   gl.uniform1i(loc(point,'pass'),1);gl.bindVertexArray(obj.vao);gl.drawArrays(gl.POINTS,0,obj.n)
  }
  if(!index){
   gl.uniform1i(loc(point,'pass'),2);gl.bindVertexArray(sparks.vao);gl.drawArrays(gl.POINTS,0,sparks.n)
  }
  if(pane>=0){
   // Depth prepass: only the nearest splat of the glass blends over the
   // visitor and exhibits. Neighbouring Gaussians mustn't stack to opacity.
   gl.uniform1i(loc(point,'pass'),0);gl.bindVertexArray(room.gpu.vao)
   gl.colorMask(false,false,false,false)
   gl.drawArrays(gl.POINTS,pane,paneEnd-pane)
   gl.colorMask(true,true,true,true)
   gl.depthFunc(gl.EQUAL);gl.enable(gl.BLEND)
   gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ZERO)
   gl.drawArrays(gl.POINTS,pane,paneEnd-pane)
   gl.disable(gl.BLEND);gl.depthFunc(gl.LESS)
  }
  gl.disable(gl.SCISSOR_TEST)
 }
 for(let i=1;i<4;i++)bind(i,blank)
 let rendered=[]
 if(room.planes)room.planes.forEach(([nx,nz,d,surfaces],id)=>{
  if(s*nx+c*nz<.02)return
  for(let [x,z,y,w,h] of surfaces){
   let ex=K*(Math.abs(c*nz+s*nx)*w/2+.091)+2,ey=K*(Math.abs(s*nz-c*nx)*v*w/2+u*h/2+.091)+2
   let X=sx(x,z),Y=sy(x,y,z)
   const l=Math.max(0,Math.floor(X-ex)),r=Math.min(W,Math.ceil(X+ex))
   const b=Math.max(0,Math.floor(Y-ey)),a=Math.min(H,Math.ceil(Y+ey))
   if(l>=r||a<=b)continue
   draw(id+1,nx,nz,d,l,b,r,a)
   rendered.push(id+1)
  }
 })
 for(let i of rendered)bind(i,views[i].tex)
 draw(0)
 gl.bindVertexArray(null);gl.disable(gl.DEPTH_TEST);bind(0,views[0].tex);gl.bindFramebuffer(gl.FRAMEBUFFER,null)
 gl.useProgram(screen);gl.uniform2f(loc(screen,'px'),1/W,1/H);gl.drawArrays(gl.TRIANGLES,0,3)
}
return {render,useArt,setEchoes,get filmReady(){return loaded||!img.src}}
}
;
const FOOTAGE={"frames":363,"fps":10,"columns":20,"w":160,"h":90,"src":"film.webp"}
;
const media={"5":"art/5.webp","6":"art/6.webp","8":"art/8.webp","9":"art/9.webp","10":"art/10.webp","11":"art/11.webp","12":"art/12.webp","13":"art/13.webp","14":"art/14.webp","15":"art/15.webp","16":"art/16.webp","17":"art/17.webp","18":"art/18.webp","19":"art/19.webp","20":"art/20.webp","21":"art/21.webp","22":"art/22.webp","23":"art/23.webp","24":"art/24.webp","25":"art/25.webp","26":"art/26.webp","27":"art/27.webp","28":"art/28.webp","29":"art/29.webp","30":"art/30.webp","31":"art/31.webp","32":"art/32.webp","33":"art/33.webp","34":"art/34.webp","35":"art/35.webp","36":"art/36.webp","37":"art/37.webp","38":"art/38.webp","39":"art/39.webp","41":"art/41.webp","42":"art/42.webp","outside":"art/outside.webp","inside":"art/inside.webp","stone":"art/stone.webp","tv":"art/tv.webp","deer":"art/deer.webp","thread":"art/thread.webp","mountains":"art/mountains.webp","patch":"art/patch.webp"}
;
'use strict'
// The printed pages and the first stop retain the approved text of the playtest.
const sourcePages={
 work:{badge:'作品介紹',title:'歸檔',credit:'楊蓓雅  Beiya Yang',material:'紙本、紙剪、民族紋樣、圖片　／　一套五件',body:[
 '深圳老城的水泥窗花逐漸消失，貴州的老住宅也留存無多。兩地的孩子卻有相似的童年記憶。午後的光穿過窗花，陽臺種滿了花，玩伴在樓下花園嬉戲。',
 '楊蓓雅把水泥窗花視為城市的指紋。她借用檔案夾和日曆的形式來收藏一座城市，因為「最日常的東西，消失時最無人察覺」。']},
 artist:{badge:'藝術家介紹',title:'楊蓓雅',credit:'Beiya Yang',material:'深圳　／　公共藝術、社區營造',body:[
 '楊蓓雅在美國維珍尼亞州和紐約完成本科及碩士學業。她關注公共藝術與社區營造，也從心理學的角度探索人與人之間的親密關係。',
 '她曾參與香港 deTour 2025 設計節及深港城市建築雙城雙年展，並在深圳坪山社區推動藝術教育。作品入選米蘭設計周，並獲 2026 深圳環球設計大賽「鯤鵬獎」優秀獎。']},
 poster:{badge:'展覽海報',title:'辨認・重塑',credit:'',material:'',body:[
 '羅嘉豪是策展人及跨媒介藝術家，分別於香港浸會大學及中央美術學院取得學士及碩士學位。',
 '他策劃本屆遵義海龍屯國際影像文化周青年影像單元，亦曾擔任「澳門國際藝術雙年展 2023」執行策展人。']},
 foreword:{badge:'展覽前言',title:'前言',credit:'Curatorial Statement',material:'策展人　羅嘉豪',body:[
 '「如果人工智能生成的歷史數據比現實留下的真實記錄更多，我們如何判斷什麼是真實的過去？又如何在被算法重塑的記憶中重新確認自身的真實身份？」']}
}

function profile(title,credit,material,portrait,...body){
 return {badge:'藝術家介紹',title,credit,material,portrait,body}
}
const artists={
 beiya:{...sourcePages.artist,portrait:26},
 ray:profile('羅銳','RAY LC','香港　／　人機互動、沉浸式媒體',6,
 '羅銳是香港城市大學創意媒體學院助理教授，也是敘事空間工作室的創辦人。他先後修讀電機工程、電腦科學及數學，並取得神經科學博士及藝術碩士學位。',
 '他以大型機械人、沉浸式媒體和思辨敘事探索人的創造力。當人與人工智能或機器共同創作時，限制如何帶來新的表達方式？'),
 liu:profile('劉博文','Liu Bowen','瀋陽、香港　／　生成式藝術、裝置',19,
 '劉博文生於瀋陽，現居香港。他在中央美術學院取得學士及碩士學位，現為香港城市大學創意媒體學院研究員。',
 '他的創作橫跨生成式藝術、裝置與視覺實驗。作品曾於香港大館、香港藝術中心及景德鎮陶溪川美術館等地展出。'),
 hera:profile('楊美靜','Hera Leong Mei Cheng','澳門　／　藝術創作、獨立策展',21,
 '楊美靜生於澳門，在臺灣藝術大學取得書畫藝術碩士學位。早年她以篆刻和東方媒材為主，後來將創作延伸至攝影、裝置和錄像。',
 '她以鄉情為線索，探問人在異鄉的處境。曾在臺灣舉辦《異域》及《異域・疏離・失序》個展，並在澳門展出《另一程溫度》。'),
 gan:profile('甘世騰','Gan Shiteng','信陽、北京　／　版畫',34,
 '甘世騰於 2001 年生於河南信陽，現居北京。2016 年考入中央美術學院附中，2020 年入讀中央美術學院，2024 年起於版畫系攻讀碩士。',
 '他擅長把熟悉的物件放進超現實的空間，透過版畫描繪內心世界。2024 年，作品《囈語夢中花》獲飛碧納獎。'),
 xing:profile('邢鈺欣','Xing Yuxin','鄭州、北京　／　版畫、混合媒介',39,
 '邢鈺欣來自河南鄭州，現居北京。2020 年考入中央美術學院，2024 年獲本科畢業生優秀作品獎三等獎，同年考入版畫系碩士課程。',
 '她曾參與北京 798 悅・美術館的「跨越」展覽，2025 年參與香港黃永玉國際青年版畫藝術家扶持計畫及中德藝術家作品聯展。'),
 hetero:profile('異質同構','Hetero Collective','羅嘉豪、陳治　／　生物藝術、裝置',41,
 '羅嘉豪是策展人及跨媒介藝術家。陳治生於河南鄭州，現居武漢，任教於湖北美術學院。兩人以「異質同構」的名義共同創作。',
 '他們把目光投向日常難以察覺的微生物、細胞與分子結構，在裝置中將這些微小的存在轉化為能看見、聽見和觸碰的經驗。')
}
function work(view,artist,images,title,credit,material,...body){
 return {badge:artist?'作品介紹':'展場紀錄',view,artist,images,title,credit,material,body}
}
const works={
 thermal:work(11,'liu',[20,'tv'],'熱像檔案','劉博文','人工智慧生成影像　／　懸掛電視',
 '熱成像讓肉眼看不見的溫度變化顯現出來，也為人的活動留下痕跡。劉博文把這種影像視為人類活動的生物見證。',
 '他透過人工智慧生成熱感影像，以不斷變化的色彩，呈現不同主體之間的關係和變動。'),
 pillar:work(11,null,['stone','tv'],'水泥石柱','潘瑞','投影序廳　／　現場照片',
 '石柱上方的直幅燈箱裡，密密麻麻的樓層向遠處延伸。往下看，一盞小燈照亮粗糙的凹槽，映出紅色紋理和一小片綠。',
 '站在柱旁，可以同時看見暖光、頭頂的熱像和長廊深處的藍色街景。'),
 archive:{...sourcePages.work,view:1,artist:'beiya',images:[27,28,29,30,31,32,33]},
 resin:work(10,'hetero',[42],'生死為鄰 #2','異質同構','羅嘉豪、陳治　／　裝置',
 '骨瓷的潔白和輕巧，部分來自製作時加入的動物骨炭。異質同構從這種材料出發，將曾經的生命與新生命放在同一件作品裡。',
 '酵母由白轉紅的痕跡被封存在透明樹脂中。靠近半透的表面，可以看見生命曾經生長的地方，也看見死亡和新生如何彼此為鄰。'),
 spring:work(2,'gan',[37],'含春入故簷','甘世騰','2026　／　絲網版畫　／　52 × 38 cm',
 '一隻喜鵲銜着春天的綠枝，飛向北京古城紅牆下的廊簷。牠要在老牆裡一棵百年大樹上，築起一個新巢。',
 '畫面下方的紅牆承載了長久的歷史。象徵吉祥與希望的喜鵲，把新一季的春天帶進這片古老的風景。'),
 flight:work(2,'gan',[36],'羽化的飛行軌跡','甘世騰','2026　／　絲網版畫　／　55 × 46 cm',
 '飛行、駐足和白骨，在這幅版畫中同時出現。甘世騰把它們看作同一次蛻變留下的不同形態。',
 '羽毛與血肉逐漸消耗，前景的骨架像一具空的模子，保留着生命曾經如何羽化的線索。'),
 sea:work(2,'gan',[35],'非場所棲居','甘世騰','2026　／　絲網版畫　／　49 × 38 cm',
 '拉開簾幕，門框孤立在海面上，沒有牆壁，雲也離開了天空。室內與戶外的界線在這裡消失了。',
 '海浪起伏，紙鶴停在礁石上。石頭的重量與摺紙的輕盈彼此牽引，畫家在現實的重負中，為自己的理想留下一處可以棲居的地方。'),
 dreams:work(2,'gan',[38],'語夢中花','甘世騰','系列作品　／　絲網印刷',
 '甘世騰嘗試為情緒畫出形狀。每一幅畫都像潛意識的一個切面，可以單獨細看，也和其他畫面彼此呼應。',
 '當內心的衝動與平日認識的自己出現落差，藝術家試着透過這組圖像，辨認那些平常很難察覺的感受。'),
 iron:work(3,'hera',['outside','inside',22,24],'空間之間','楊美靜','弧形鏽鐵皮通道　／　綜合材料裝置',
 '澳門老城區的舊樓陸續清拆，依附在建築上的個人記憶與城市歷史也逐漸流失。楊美靜重新組合被遺下的建築材料，讓生活的痕跡回到眼前。',
 '沿着鏽鐵皮走，黑白街景在不同高度亮起。轉進兩片弧形鐵皮之間，內壁中央的小螢幕裡，陽臺、窗框與管線擠在一起。'),
 atlas:work(4,'ray',[13,15],'過去即未來','RAY LC','懸吊裝置　／　內圈影像',
 '走到燈箱下方，抬頭看內圈的香港街景。建築立面、道路和電車留在影像裡，還有哪些關於這些街道的記憶，在畫面之外？',
 '《過去即未來》把香港文化遺產的官方紀錄與私人記憶並置。家人在何處相聚、街坊如何慶祝節日，都是檔案很難留住的地方故事。'),
 past:work(5,'ray',[16,8,14,9,10,11,12,13,15],'過去即未來','RAY LC、王思睿、李雅寧','香港文化遺產　／　檔案、影像與互動裝置',
 '照片可以留下老建築的模樣，卻很難記下誰曾在那裡過節、一家人如何相聚。時間愈久，這些與地方相連的情感也愈容易消失。',
 '作品把香港文化遺產的官方檔案、照片與影像，和人們的習俗、家庭故事及記憶並置。我們對一個地方不斷變化的想像，也值得記錄。'),
 space:work(6,'hera',[24,23,22,25],'空間之間','楊美靜','2024　／　綜合材料裝置　／　尺寸可變',
 '隨着澳門老城區清拆和重建，一座建築消失時，曾經住在裡面的人還能從哪裡找回共同的記憶？',
 '楊美靜把廢棄的建築材料和城市裡被遺下的物件重新組合。信箱、信件、生鏽鐵片與顯示器，讓散落的生活痕跡再次連在一起。'),
 time:work(7,'ray',[17,18],'Time after time','羅銳 RAY LC、姚蘭 Mia','影像與聲音　／　香港',
 '在香港，同一座樓裡的升降、轉折和縫隙，都能改變人感受城市的方式。兩段影像取材自同一組記錄空間升降的畫面。',
 '創作者以兩種不同的時間節奏重新剪輯，配上在城市隱秘角落錄得的聲音。看着相同的地方，你的身體會感受到怎樣不同的速度和距離？'),
 paper:work(8,'xing',['mountains','thread','deer','patch'],'一紙昨日夢','邢鈺欣','2024　／　混合媒介　／　60 × 90 cm　／　影片截圖',
 '童年記憶裡的碎片，在這裡變成棉布、刺繡、剪紙、珠子和破鏡。邢鈺欣把兒時喜愛的小東西，一針一線縫進記得的場景。',
 '反覆拼貼和縫補，讓她有機會重新認識童年的自己。那些未能圓滿的片段，也在這場昨日的夢裡得到補償。')
}
const stopsByView=[null,'archive','spring','iron','atlas','past','space','time','paper','iron','resin','thermal']
const series={2:['spring','flight','sea','dreams'],11:['thermal','pillar']}
;
// The photographs and the scanned exhibition prints stay in their original language.
if(EN){
 function fill(record,badge,title,credit,material,...body){
  Object.assign(record,{badge,title,credit,material,body})
 }
 function artist(id,title,material,...body){
  fill(artists[id],'Artist',title,'',material,...body)
 }
 function entry(id,title,credit,material,...body){
  fill(works[id],id==='pillar'?'On site':'Artwork',title,credit,material,...body)
 }
 fill(sourcePages.poster,'Exhibition poster','Recognition & Reconstruction','','',
  'Karl Law is a curator and interdisciplinary artist. He earned his bachelor’s degree at Hong Kong Baptist University and his master’s at the Central Academy of Fine Arts.',
  'He curated the young artists’ programme at this edition of Zunyi Hailongtun International Imaging Culture Week. He was also Executive Curator of the 2023 Macao International Art Biennale.')
 fill(sourcePages.foreword,'Introduction','Curatorial statement','','Curated by Karl Law',
  'If the historical data generated by AI comes to outnumber surviving records, how will we know what really happened? How will we recognise ourselves in memories that algorithms have reshaped?')
 artist('beiya','Beiya Yang','Shenzhen / Public art and community building',
  'Beiya Yang studied in Virginia and New York, earning bachelor’s and master’s degrees. Her practice brings public art and community building into conversation with the psychology of intimacy.',
  'She took part in deTour 2025 in Hong Kong and the Bi-City Biennale of Urbanism/Architecture, and has led arts education projects in Pingshan, Shenzhen. Her work was selected for Milan Design Week and received an Excellence Award at the 2026 Shenzhen Global Design Award.')
 artist('ray','RAY LC','Hong Kong / Human–computer interaction and immersive media',
  'RAY LC is an assistant professor at the School of Creative Media, City University of Hong Kong, and founder of Studio for Narrative Spaces. He studied electrical engineering, computer science and mathematics before earning a PhD in neuroscience and an MFA.',
  'Through large robots, immersive media and speculative narratives, he asks how constraints can open up new forms of expression when people and machines make work together.')
 artist('liu','Liu Bowen','Shenyang and Hong Kong / Generative art and installation',
  'Born in Shenyang, Liu Bowen lives in Hong Kong. He holds bachelor’s and master’s degrees from the Central Academy of Fine Arts and is a researcher at the School of Creative Media, City University of Hong Kong.',
  'His work spans generative art, installation and visual experiments. It has been shown at Tai Kwun and the Hong Kong Arts Centre in Hong Kong, and at the Taoxichuan Art Museum in Jingdezhen.')
 artist('hera','Hera Leong Mei Cheng','Macao / Artist and independent curator',
  'Born in Macao, Hera earned a master’s degree in calligraphy and painting at the National Taiwan University of Arts. She began with seal carving and traditional East Asian materials before moving into photography, installation and video.',
  'Her work follows the experience of homesickness and living abroad. Her solo exhibitions include Foreign Land and Foreign Land, Alienation, Disorder in Taiwan and Another Temperature in Macao.')
 artist('gan','Gan Shiteng','Xinyang and Beijing / Printmaking',
  'Born in Xinyang, Henan, in 2001, Gan Shiteng lives in Beijing. He entered the high school affiliated with the Central Academy of Fine Arts in 2016, began his undergraduate studies there in 2020 and joined its graduate printmaking programme in 2024.',
  'His prints place familiar objects in surreal settings to explore inner life. His work Flowers in a Dream won the Feibina award in 2024.')
 artist('xing','Xing Yuxin','Zhengzhou and Beijing / Printmaking and mixed media',
  'Originally from Zhengzhou, Henan, Xing Yuxin lives in Beijing. She entered the Central Academy of Fine Arts in 2020. In 2024 she won third prize for outstanding undergraduate work and began a master’s in printmaking.',
  'She took part in the Crossing exhibition at Beijing’s 798 Enjoy Art Museum, the 2025 Hong Kong Huang Yongyu International Young Printmakers Programme and a joint exhibition of Chinese and German artists.')
 artist('hetero','Hetero Collective','Karl Law and Chen Zhi / Bioart and installation',
  'Karl Law is a curator and interdisciplinary artist. Chen Zhi was born in Zhengzhou, Henan, and teaches at the Hubei Institute of Fine Arts in Wuhan. They collaborate as Hetero Collective.',
  'Their installations make the minute structures of microbes, cells and molecules perceptible through sight, sound and touch.')
 entry('thermal','Thermal Image Archive','Liu Bowen','AI-generated imagery / Suspended television',
  'Thermal imaging reveals changes in temperature that the naked eye misses. Liu Bowen sees these traces as biological records of human activity.',
  'He uses AI to generate thermal images. As their colours shift, so do the relationships between the figures in the frame.')
 entry('pillar','Concrete Pillar','Pan Rui','Projection foyer / Installation photograph',
  'In the lightbox at the top, rows of floors recede into the distance. Below, a small lamp picks out red veins and a patch of green in a rough recess.',
  'From beside the pillar you can see its warm light, the thermal images overhead and the blue streets at the far end of the corridor.')
 entry('archive','Filing Away','Beiya Yang','Paper, cut paper, traditional patterns and photographs / Set of five',
  'Decorative concrete window grilles are disappearing from old Shenzhen. In Guizhou, few old homes remain. Children in both places remember afternoon light passing through the patterns, flowers on balconies and friends playing in the garden below.',
  'Yang calls these grilles the fingerprints of a city. She borrows the forms of folders and calendars to preserve what slips away unnoticed in everyday life.')
 entry('resin','Life and Death, Side by Side #2','Hetero Collective','Karl Law and Chen Zhi / Installation',
  'Bone china owes some of its whiteness and lightness to animal bone ash. Hetero Collective brings traces of a past life together with a new one in the same work.',
  'Clear resin preserves the traces of yeast turning from white to red. Look closely at the translucent surface to see where life once grew.')
 entry('spring','Spring Beneath Old Eaves','Gan Shiteng','2026 / Screenprint / 52 × 38 cm',
  'A magpie carries a green sprig towards the eaves above a red wall in old Beijing. It is building a nest in a century-old tree beneath the wall.',
  'The weathered red wall has witnessed generations. The magpie, a sign of good fortune, brings the promise of a new season.')
 entry('flight','Traces of Flight','Gan Shiteng','2026 / Screenprint / 55 × 46 cm',
  'Flight, stillness and bare bones occupy the same print. Gan sees them as different stages of a single transformation.',
  'As feathers and flesh wear away, the skeleton in the foreground becomes an empty mould. It holds a trace of how a life once took wing.')
 entry('sea','Dwelling in a Non-place','Gan Shiteng','2026 / Screenprint / 49 × 38 cm',
  'The curtains part. A doorframe stands at sea without walls. Clouds have left the sky. The line between inside and outside disappears.',
  'A paper crane rests on a reef as the waves rise and fall. Between the weight of stone and the lightness of folded paper, the artist finds room for an ideal.')
 entry('dreams','Flowers in a Dream','Gan Shiteng','Screenprint series',
  'Gan gives emotions a visible form. Each print offers a glimpse of the subconscious, echoing other images in the series.',
  'When a sudden impulse conflicts with the person we think we are, what feelings come to the surface?')
 entry('iron','Between Spaces','Hera Leong Mei Cheng','Curved passage of rusted metal / Mixed-media installation',
  'As old buildings in Macao come down, personal memories and city history disappear with them. Hera reassembles discarded building materials to bring traces of daily life back into view.',
  'Follow the curved metal walls. Black-and-white street scenes light up at different heights. Inside, a small screen is crowded with balconies, windows and pipes.')
 entry('atlas','The Past Is the Future','RAY LC','Suspended installation / Images on the inner ring',
  'Stand under the lightboxes and look up at Hong Kong. You can see façades, streets and trams. What memories of these places lie beyond the frame?',
  'The work brings official records of Hong Kong’s cultural heritage together with private memories of family gatherings and neighbourhood celebrations.')
 entry('past','The Past Is the Future','RAY LC, Wang Sirui and Li Yaning','Hong Kong cultural heritage / Archives, images and interactive installation',
  'Photographs preserve old buildings. They rarely tell us who celebrated a holiday there or how a family gathered. As years pass, these feelings become harder to record.',
  'The work places archives, photographs and moving images alongside customs, family stories and the ways we continue to imagine a place.')
 entry('space','Between Spaces','Hera Leong Mei Cheng','2024 / Mixed-media installation / Dimensions variable',
  'As old Macao undergoes demolition and reconstruction, where can people find their shared memories of a building that has vanished?',
  'Hera reassembles discarded building materials and objects left behind. Letterboxes, letters, rusted metal and monitors reconnect scattered traces of daily life.')
 entry('time','Time after time','RAY LC and Mia Yao','Moving image and sound / Hong Kong',
  'A lift, a turn or a gap can alter our sense of time inside a single building in Hong Kong. Both films draw on the same footage of moving between levels.',
  'The artists cut the footage to two rhythms and added sounds recorded in hidden corners of the city. How do the different speeds change your sense of distance?')
 entry('paper','Yesterday’s Paper Dream','Xing Yuxin','2024 / Mixed media / 60 × 90 cm / Video still',
  'Cotton, embroidery, cut paper, beads and broken mirrors become fragments of childhood. Xing stitches small objects she once loved into remembered scenes.',
  'Each patch offers a chance to meet her younger self again. A dream of yesterday gives unfinished moments a different ending.')
}

;
'use strict'
const $=id=>document.getElementById(id),canvas=$('world'),stage=initStage(canvas),menu=$('menu')
const {sin,cos,atan2,hypot,abs,max,min,exp,PI}=Math
const chapters=[L('01　投影序廳',"01 Projection foyer"),L('02　入口長廊',"02 Entrance corridor"),L('03　中央展廳',"03 Main gallery")]
const names=[L('投影序廳',"Projection foyer"),L('入口長廊',"Entrance corridor"),L('旋轉影像塔',"Rotating image tower"),L('鏽鐵皮通道',"Rusted metal passage"),L('懸吊地圖內圈',"Inner ring of the map"),L('繪圖機與手稿',"Plotter and drawings"),L('三角鐵架',"Triangular frame"),L('城市與鏡面',"City and mirrors"),L('拼貼映像',"Collage")]
// x, look height, z, azimuth, pitch, vertical field, foreground cutaway
const views=[
 [0,2.13,-.03,.644,.318,8.04,16],
 [0,1.7,7.01,.023,.245,5.76,3.5],
 [.12,2.16,1.05,.57,.359,6.46,4.6],
 [-2.83,1.28,-1.19,.259,.36,4.83,6.2],
 [4.27,1.66,-1.48,.165,.316,4.37,6.8],
 [2.06,1.32,-3.77,.294,.428,3.91,6.55],
 [-.484,1.36,-3.91,.218,.264,3.91,6.15],
 [-5.88,1.53,.795,Math.PI/2-.593,.12,3.82,6.4],
 [-5.85,1.51,2.81,1.91,.27,3.99,9.2],
 [-4.17,1.26,-1.26,1.62,.212,3.23,1.45],
 [-2.69,1.53,3.09,.268,.179,4.17,1.85],
 [2.08,2.11,-.81,.57,.16,5.19,4.2]
]
// Additional viewpoints are part of the same nine stops.
const details={4:[1,4.88,-.43],9:[1,-3.17,-.73],10:[1,-1.29,3.92],11:[0,1.16,.28]}
const omit={3:['tower','brace','glass'],4:['tower'],5:['map','tower'],6:['steel','tower','map'],7:['steel','tower','map','brace','glass'],8:['tower','map','brace','glass'],9:['tower','map']}
const player={dir:.62,x:0,z:0,walk:0,gait:0,hide:false},cam={a:.66,b:.51,zoom:1,center:[0,1.94,0]},keys=new Set(),found=new Set()
let motor=true,focus=null,room,chapter,time=0,drag=null,facing=.62,near,exit,timer,goal=1,track=false
cam.spin=0;cam.film=0
const clamp=(n,l,h)=>max(l,min(h,n))
function resize(){canvas.height=clamp(Math.round(innerHeight*.78),390,790);canvas.width=Math.round(innerWidth/innerHeight*canvas.height)}
addEventListener('resize',resize);resize()
function reset(){
 focus=null;cam.a=.612;cam.b=.486;cam.zoom=goal=1;track=false;cam.center=[0,1.91,0];$('follow').innerHTML=L('<kbd>V</kbd> 跟隨',"<kbd>V</kbd> Follow")
}
function updateChapter(){
 const title=chapters[chapter===0?0:player.z>4.35?1:2]
 if($('scene').textContent!==title)$('scene').textContent=title
}
function enter(i,spot){
 resetVisits()
 chapter=i;room=rooms[i]
 let [x,z]=spot?spot.slice(1):room.spawn
 Object.assign(player,{x,z,dir:.62,walk:0});facing=.62
 $('motor').hidden=i===0
 $('readPoster').hidden=$('readForeword').hidden=i!==0
 updateChapter()
 menu.hidden=true;keys.clear();drag=null;reset();$('msg').textContent=''
}
function go(i,id=stopsByView[i]){
 for(let k=0;k<rooms.length;k++){
  let s=details[i]?.[0]===k?details[i]:rooms[k].spots.find(v=>v[0]===i)
  if(s){
   enter(k,s)
   const [x,y,z,a,b,h,cut]=views[i]
   cam.center=[x,y,z];cam.a=a;cam.b=b
   focus={center:cam.center,h,cut,i}
   facing=player.dir=atan2(x-player.x,z-player.z)
   if(i===7)cam.film=0
   showTip()
   if(id)openTalk(id,i)
   return
  }
 }
}
function say(text){clearTimeout(timer);$('msg').textContent=text;timer=setTimeout(()=>$('msg').textContent='',3200)}
function progress(){}
function map(){
 keys.clear();drag=null;menu.hidden=!menu.hidden
 $('list').replaceChildren()
 names.forEach((name,i)=>{
  let row=document.createElement('button')
  row.innerHTML='<kbd>0'+(i+1)+'</kbd> '+name+(found.has(i)?'<b>◆</b>':'')
  row.onclick=()=>go(i);$('list').append(row)
 })
}
function interact(){
 if(exit){if(exit[0]===1)go(1);else go(0);return}
 if(near)openTalk(near.id,near.i)
 else if(chapter===0)$('ledger').click()
}
function showTip(){
 const target=nearbyStops()[0]
 near=target.d<=.1?target:null
 exit=room.links.find(([,x,z])=>hypot(x-player.x,z-player.z)<1.16)
 let msg=exit?L('前往',"Go to")+(exit[0]?L('入口長廊',"Entrance corridor"):L('投影序廳',"Projection foyer")):near?L('查看　',"View ")+(works[near.id]||sourcePages[near.id]).title:chapter===0?L('打開任務冊',"Open journal"):''
 if($('tip').dataset.text!==msg){$('tip').dataset.text=msg;$('tip').innerHTML=msg?'<kbd>E</kbd> '+msg:''}
}
function follow(t=!track){focus=null;track=t;goal=track?1.9:1;$('follow').innerHTML='<kbd>V</kbd> '+(track?L('全景',"Overview"):L('跟隨',"Follow"))}
function angle(dx,dy){cam.a-=dx;cam.b=clamp(cam.b+dy,.065,1.26)}
function zoom(q){if(focus){focus.h=clamp(focus.h/q,1.44,14);return}goal=clamp(goal*q,.77,4.25);track=goal>1.07;$('follow').innerHTML='<kbd>V</kbd> '+(track?L('全景',"Overview"):L('跟隨',"Follow"))}
function free(x,z){
 const extension=room.extension&&z>room.d/2-.29&&abs(x)<room.extension[1]-.28&&z<room.extension[3]-.19
 if(!extension&&(abs(x)>room.w/2-.28||abs(z)>room.d/2-.29))return false
 if(room.rotor&&hypot(x-room.rotor[0],z-room.rotor[1])<1.56)return false
 for(let [a,b,w,d,ang] of room.rects){
  let u=x-a,v=z-b
  if(abs(u*cos(ang)-v*sin(ang))<w+.18&&abs(u*sin(ang)+v*cos(ang))<d+.18)return false
 }
 return true
}
function walk(dt){
 const key=k=>Number(keys.has(k))
 angle((key('ArrowLeft')-key('ArrowRight'))*dt*1.9,(key('ArrowUp')-key('ArrowDown'))*dt*1.3)
 let h=key("KeyD")-key("KeyA")+stick.x,v=key("KeyS")-key("KeyW")+stick.y
 let x=h*cos(cam.a)+v*sin(cam.a),z=v*cos(cam.a)-h*sin(cam.a),p=player
 let speed=dt*((keys.has('ShiftLeft')||keys.has('ShiftRight'))?3.4:1.96)/max(hypot(h,v),1)
 let ox=p.x,oz=p.z
 for(let i=0;i<4;i++){
  if(free(p.x+speed*x/4,p.z))p.x+=speed*x/4
  if(free(p.x,p.z+speed*z/4))p.z+=speed*z/4
 }
 let dist=hypot(ox-p.x,oz-p.z)
 if(dist>.00001){
  facing=atan2(x,z)
  if(focus){cam.zoom=clamp(10/focus.h,1.7,3.5);follow(true)}
 }
 p.walk+=((dist>.00001?1:0)-p.walk)*(1-exp(-dt*19));p.gait+=dist*7.1
 p.dir+=atan2(sin(facing-p.dir),cos(facing-p.dir))*(1-exp(-dt*18))
}
const reader=$('reader')
$('readPoster').onclick=()=>readPrint(0)
$('readForeword').onclick=()=>readPrint(1)
$('inside').onclick=()=>go(9)
$('panel').onclick=()=>go(10)
$('column').onclick=()=>go(11)
// Invert the orthographic projection of each printed face for direct clicks.
function hitPrint(e){
 if(!room.prints)return -1
 const [cx,cy,cz]=cam.center,c=cos(cam.a),s=sin(cam.a),u=cos(cam.b),v=sin(cam.b)
 const px=(e.clientX/innerWidth-.5)*canvas.width/cam.scale
 const py=(.5-e.clientY/innerHeight)*canvas.height/cam.scale
 return room.prints.findIndex(([x,z,y,w,h,tx,tz])=>{
  let axis=c*tx-s*tz
  if(axis<.02)return false
  const dx=x-cx,dz=z-cz,q=(px-c*dx+s*dz)/axis
  const r=(py+v*(s*(dx+q*tx)+c*(dz+q*tz)))/u-y+cy
  return abs(q)<w/2&&abs(r)<h/2
 })
}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,e.clientX,e.clientY]}
canvas.onpointerup=e=>{
 if(drag&&e.button===0&&hypot(e.clientX-drag[2],e.clientY-drag[3])<4){
  const j=hitPrint(e);if(j>=0)readPrint(j)
 }
 drag=null
}
canvas.onpointermove=e=>{if(drag){angle((e.clientX-drag[0])*.008,(e.clientY-drag[1])*.006);drag[0]=e.clientX;drag[1]=e.clientY}else canvas.style.cursor=hitPrint(e)>=0?'pointer':'grab'}
canvas.onlostpointercapture=()=>drag=null
canvas.onwheel=e=>{e.preventDefault();zoom(exp(-e.deltaY*.0014))}
canvas.ondblclick=()=>follow()
function toggleMotor(){
 motor=!motor
 $('motor').innerHTML='<kbd>T</kbd> '+(motor?L('暫停高塔',"Pause tower"):L('啟動高塔',"Spin tower"))
}
$('motor').onclick=toggleMotor
$('open').onclick=$('close').onclick=map;$('tip').onclick=interact;$('follow').onclick=()=>follow()
$('hide').onclick=()=>$('ui').hidden=true
$('choose').onclick=()=>$('upload').click()
$('original').onclick=()=>{stage.useArt(null);menu.hidden=true;player.hide=false}
$('upload').onchange=async e=>{
 const file=e.target.files[0];if(!file)return
 menu.hidden=false;map()
 try{
  if(file.type!=='image/png'||file.size>16777216)throw Error()
  const im=await createImageBitmap(file)
  let c=document.createElement('canvas'),k=min(1,150/max(im.width,im.height))
  c.height=max(1,Math.round(k*im.height));c.width=max(1,Math.round(k*im.width))
  let g=c.getContext('2d');g.drawImage(im,0,0,c.width,c.height);im.close()
  stage.useArt(g.getImageData(0,0,c.width,c.height).data,c.width,c.height)
  player.hide=false;follow(true);say(L('已換入 PNG　／　按 O 恢復立體角色',"Avatar loaded. Press O to reset."))
 }catch{say(L('請選擇 16 MB 以內的 PNG',"Choose a PNG under 16 MB."))}
 e.target.value=''
}
addEventListener('keydown',e=>{
 if(window.trial?.busy()||e.ctrlKey||e.metaKey||e.altKey||e.repeat)return
 const k=e.code
 if(k==='KeyB'||k==='KeyN')return readPrint(k==='KeyB'?0:1)
 if(reader.open)return
 if(k==='Digit0')return go(9)
 if(k==='KeyJ')return go(10)
 if(k==='KeyK')return go(11)
 if(k==='KeyM'||k==='Escape'&&!menu.hidden)return map()
 if(/^Digit[1-9]$/.test(k))return go(+k[5]-1)
 if(k==='KeyP')return $('choose').click()
 if(k==='KeyO')return $('original').click()
 if(!menu.hidden)return
 keys.add(k)
 if(k==='KeyT')toggleMotor()
 if(k==='KeyC')player.hide=!player.hide
 if(k==='KeyE')interact()
 if(k==='KeyR')reset()
 if(k==='KeyH')$('ui').hidden=!$('ui').hidden
 if(k==='KeyV'||k==='KeyZ')follow()
 if(k==='KeyF')document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>say(L('按 F11 全螢幕',"Press F11 for full screen")))
})
addEventListener('keyup',e=>keys.delete(e.code))
addEventListener('blur',()=>{drag=null;keys.clear()})
function frame(ms){
 const t=ms*.001,elapsed=time?clamp(t-time,0,.45):0,dt=min(elapsed,.076);time=t
 if(window.trial?.tick(t)){$('start').hidden=true;requestAnimationFrame(frame);return}
 if(reader.open){drawBehind(t);$('start').hidden=true;requestAnimationFrame(frame);return}
 if(menu.hidden){
  walk(dt);showTip();checkVisits()
  if(motor)cam.spin=(cam.spin+elapsed*2*PI/(room.rotor?.[2]||32))%(2*PI)
  cam.film=(cam.film+elapsed)%(FOOTAGE.frames/FOOTAGE.fps)
  const crossing=chapter===1?clamp((player.z-3.65)/1.53,0,1)*clamp(3.35-abs(player.x),0,1):0
  cam.entry=chapter===1&&focus?.i!==10&&((player.z>3.47&&abs(player.x)<3.4)||(!focus&&cos(cam.a)<-.7))
  updateChapter()
  const s=abs(sin(cam.a)),c=abs(cos(cam.a)),k=1-exp(-dt*9)
  cam.zoom+=(goal-cam.zoom)*k
  const blend=clamp((cam.zoom-1)*1.23,0,1)
  const target=focus?focus.center:[player.x*blend,(1.94-.3*crossing)*(1-blend)+1.16*blend,player.z*blend+6.97*crossing*(1-blend)]
  cam.center=cam.center.map((a,i)=>a+(target[i]-a)*k)
  const w=room.w*(1-crossing)+5.54*crossing,d=room.d*(1-crossing)+5.65*crossing
  cam.scale=focus?min(canvas.width/(focus.h*1.27),canvas.height/focus.h):
   cam.zoom*min(canvas.width/(w*c+d*s+1.08),canvas.height/((w*s+d*c)*sin(cam.b)+4.85*cos(cam.b)+1.29))
  cam.cut=focus?focus.cut:50
  cam.omit=focus?(omit[focus.i]||[]):[]
  stage.render(room,player,cam,t)
  $('start').hidden=true
 }
 requestAnimationFrame(frame)
}
function startGame(){go(0);progress();window.gallery={player,cam,enter,go,free,found,rooms,stage};requestAnimationFrame(frame)}
;
'use strict'
document.body.dataset.layout='a'
const icons={
 work:['1111111111111','1000000000001','1000000011001','1000000011001','1001100000001','1011110011001','1111111111101','1111111111111','1000000000001','1111111111111'],
 artist:['000011110000','000111111000','000111111000','000111111000','000011110000','000000000000','001111111100','011111111110','111111111111','111111111111'],
 poster:['1111111111','1000000001','1011111101','1000000001','1011010101','1000000001','1011110001','1011111101','1000000001','1111111111'],
 foreword:['1111100011111','1000010100001','1011010101101','1000010100001','1011010101101','1000010100001','1000010100001','1111011101111','0000111110000'],
 close:['110000011','111000111','011101110','001111100','000111000','001111100','011101110','111000111','110000011'],
 prev:['000011','000111','001110','011100','111000','011100','001110','000111','000011'],
 next:['110000','111000','011100','001110','000111','001110','011100','111000','110000'],
 plus:['001111100000','011000110000','110010011000','100010001000','101111101000','100010001000','110010011000','011000111000','001111111100','000000001110','000000000111','000000000011'],
 corner:['0001000','0011100','0110110','1100011','0110110','0011100','0001000']
}
function pixel(name){
 const rows=icons[name];let d=''
 rows.forEach((r,y)=>[...r].forEach((p,x)=>{if(p==='1')d+='M'+x+' '+y+'h1v1h-1z'}))
 return '<svg aria-hidden="true" class="stamp" viewBox="0 0 '+rows[0].length+' '+rows.length+'" shape-rendering="crispEdges"><path fill="currentColor" d="'+d+'"/></svg>'
}
function heading(title){
 const el=$('guideTitle')
 el.setAttribute('aria-label',title)
 if(EN||/^[A-Za-z]/.test(title)){el.textContent=title;return}
 const c=document.createElement('canvas');c.width=title.length*27+2;c.height=30
 const ctx=c.getContext('2d')
 ctx.font='24px "Microsoft JhengHei",sans-serif';ctx.fillStyle=getComputedStyle(el).color
 for(let n=0;n<title.length;n++)ctx.fillText(title[n],1+n*27,24)
 let data=ctx.getImageData(0,0,c.width,c.height)
 for(let i=3;i<data.data.length;i+=4)data.data[i]=data.data[i]>148?255:data.data[i]<84?0:data.data[i]
 ctx.putImageData(data,0,0);c.className='glyph';c.setAttribute('aria-hidden','true')
 el.replaceChildren(c)
}
for(let el of document.querySelectorAll('.pin'))el.innerHTML=pixel('corner')
for(let el of document.querySelectorAll('.magnify'))el.innerHTML=pixel('plus')
for(let id of ['prev','previousBig'])$(id).innerHTML=pixel('prev')
for(let id of ['next','nextBig'])$(id).innerHTML=pixel('next')
$('dismiss').innerHTML=pixel('close')


let page='',photoIndex=0,photoKind='',fresh=true,currentId='',record,viewIndex=0
const no=n=>String(n).padStart(2,'0')
const entered=new Set()
let lastStop=null
const bluePanels=[[-1.64,8.52,.22],[-1.27,6.91,.09],[-1.11,5.13,.15],[1.27,5.34,-.195],[1.51,7.84,-.16]]
const steelEdges=rooms[1].rects.filter(([x,z])=>x>-4.91&&x<-1.05&&z>-2.97&&z<-.05)
function resetVisits(){
 if(reader.open)closeTalk()
 entered.clear();lastStop=null
}
function distanceTo(x,z,a=0,half=0,depth=0){
 const dx=player.x-x,dz=player.z-z
 return hypot(max(0,abs(dx*cos(a)-dz*sin(a))-half),max(0,abs(dx*sin(a)+dz*cos(a))-depth))
}
// Return signed distances from the footprints, with a second entry path at
// each game's original observation point. Negative means inside the zone.
function nearbyStops(){
 const result=[]
 function add(i,d,id=stopsByView[i]){
  const spot=room.spots.find(v=>v[0]===i)
  if(spot&&i!==4)d=min(d,distanceTo(spot[1],spot[2])-.66)
  result.push({id,i,d})
 }
 if(chapter===0){
  room.prints.forEach(([x,z,y,w,h,c,s],j)=>add(-1,distanceTo(x,z,atan2(-s,c),w*.46)-1.04,j?'foreword':'poster'))
  add(11,distanceTo(2.18,-.81,.23,.375,.31)-1.09)
 }else{
  add(1,player.z<4.34?4:min(...bluePanels.map(([x,z,a])=>distanceTo(x,z,a,.706)))-1.035)
  add(10,min(distanceTo(-2.66,3.09,.19,1.04)-.89,distanceTo(details[10][1],details[10][2])-.64))
  add(2,distanceTo(.12,.935)-2.08)
  add(3,min(...steelEdges.map(([x,z,w,d,a])=>distanceTo(x,z,a,w,d)))-.675)
  add(9,distanceTo(-3.17,-.73)-.59)
  add(4,distanceTo(4.88,-.43)-1.02)
  add(5,distanceTo(2.034,-3.99,0,.96)-1.33)
  add(6,distanceTo(-.706,-3.96,0,.67)-1.1)
  add(7,distanceTo(-5.808,.803,.981,1.1,.575)-.815)
  add(8,min(distanceTo(-6.32,3.1,PI/2,.66),distanceTo(-6.32,-1.92,PI/2,.55))-1.15)
 }
 return result.sort((a,b)=>a.d-b.d)
}
function checkVisits(){
 const stops=nearbyStops()
 for(const id of entered)if(!stops.some(p=>p.id===id&&p.d<.36))entered.delete(id)
 if(lastStop&&distanceTo(...lastStop)>=.34)lastStop=null
 if(lastStop||exit||reader.open||!menu.hidden||stops[0].d>0)return
 const {id,i}=stops[0]
 if(!entered.has(id))openTalk(i===11&&player.x>1.42?'pillar':id,i)
}
function readPrint(j){openTalk(j?'foreword':'poster',-1)}
function openTalk(id,i){
 if(reader.open)closeTalk()
 keys.clear();drag=null;player.walk=0;menu.hidden=true
 clearTimeout(timer);$('msg').textContent=''
 // Ignore the same work until the player leaves. At a shared boundary,
 // require actual movement before bringing up the neighbouring work.
 lastStop=[player.x,player.z]
 entered.add(stopsByView[i]||id)
 viewIndex=i
 $('place').textContent=chapters[i===-1||i===11?0:i===1?1:2]
 document.body.classList.add('presenting')
 reader.showModal()
 selectRecord(id)

}
function selectRecord(id){
 currentId=id;record=works[id]||sourcePages[id]
 photoIndex=id==='iron'&&viewIndex===9?1:id==='paper'&&player.z<0?2:0
 showPage(works[id]?'work':id)
}
function showPage(k){
 const data=k==='artist'?artists[record.artist]:record
 page=k;fresh=true;reader.dataset.page=k
 $('badge').innerHTML=pixel(k)
 $('caption').textContent=data.badge
 const group=series[viewIndex]
 $('setNav').hidden=viewIndex!==2||k==='artist'
 if(viewIndex===2)$('setCount').textContent=L('版畫 ',"Print ")+(group.indexOf(currentId)+1)+' / '+group.length
 $('paired').hidden=viewIndex!==11||k==='artist'
 for(const el of $('paired').children)el.setAttribute('aria-pressed',String(el.dataset.art===currentId))
 $('pageNo').textContent=record.artist?(k==='artist'?'02 / 02':'01 / 02'):''
 heading(data.title)
 $('credit').textContent=data.credit
 $('materials').textContent=data.material
 $('profile').hidden=k!=='poster'
 if(k==='poster')$('headshot').src=media[5]
 $('words').replaceChildren(...data.body.map(t=>{let p=document.createElement('p');p.textContent=t;return p}))
 $('galleryControl').hidden=k!=='work'||record.images.length<2
 $('mainAct').innerHTML=currentId==='pillar'?L('看懸掛電視',"View TV")+pixel('next'):k==='artist'?pixel('prev')+L('返回作品',"Back to work"):record.artist?L('了解藝術家',"Artist bio")+pixel('next'):L('放大原圖',"Enlarge")+pixel('plus')
 showImage()
 $('copy').scrollTop=0;$('article').scrollTop=0
 $('mainAct').focus({preventScroll:true})
 window.trial?.sync()
}
function closeTalk(){
 if(!reader.open)return
 closePicture()
 page='';reader.close();document.body.classList.remove('presenting')
 keys.clear();drag=null;fresh=true
 if(document.activeElement instanceof HTMLButtonElement)document.activeElement.blur()
 window.trial?.sync()
}
function showImage(){
 const artist=page==='artist'?artists[record.artist]:null
 $('enlarge').classList.toggle('bio',artist?.portrait===21)
 $('hero').style.opacity=0
 $('hero').onload=()=>{$('hero').style.opacity=1}
 $('hero').onerror=()=>{$('hero').style.opacity=1}
 $('hero').src=artist?media[artist.portrait]:page==='work'?media[record.images[photoIndex]]:$(page).src
 if($('hero').complete)$('hero').style.opacity=1
 $('hero').alt=artist?L('藝術家　',"Artist ")+artist.title:page==='work'?record.title+'　'+(photoIndex+1):record.badge+L('原圖',"Original")
 $('count').textContent=page==='work'?no(photoIndex+1)+' / '+no(record.images.length):''
 if(photoKind==='work')openPicture('work')
}
function stepPhoto(n){
 if(page!=='work'||record.images.length<2)return
 photoIndex=(photoIndex+record.images.length+n)%record.images.length;showImage()
}
function stepRecord(n){
 const group=series[viewIndex]
 if(!group||page!=='work')return
 selectRecord(group[(group.indexOf(currentId)+group.length+n)%group.length])
}
for(let [id,n] of [['prevSet',-1],['nextSet',1]]){
 $(id).innerHTML=pixel(n<0?'prev':'next')
 $(id).onclick=()=>stepRecord(n)
}
$('prev').onclick=$('previousBig').onclick=()=>stepPhoto(-1)
$('next').onclick=$('nextBig').onclick=()=>stepPhoto(1)
function openPicture(k){
 photoKind=k
 const img=k==='curator'?$('headshot'):$('hero')
 $('pictureName').textContent=img.alt
 $('large').src=img.src;$('large').alt=img.alt
 $('bigNo').textContent=$('count').textContent
 for(let id of ['previousBig','bigNo','nextBig'])$(id).hidden=k!=='work'||record.images.length<2
 $('photoView').hidden=false
 $('boxShadow').inert=true
 fitLarge(false);$('viewport').focus()
}
function fitLarge(full,e){
 const v=$('viewport'),im=$('large')
 const r=im.getBoundingClientRect(),x=e?(e.clientX-r.left)/r.width:.5,y=e?(e.clientY-r.top)/r.height:0
 v.classList.toggle('actual',full)
 $('fit').textContent=full?L('全圖',"Fit"):L('原寸',"Actual size")
 v.scrollTo(full?im.clientWidth*x-v.clientWidth/2:0,full?im.clientHeight*y-v.clientHeight/2:0)
}
function closePicture(){
 if(!photoKind)return
 photoKind='';$('photoView').hidden=true
 $('boxShadow').inert=false
 $('mainAct').focus({preventScroll:true})
}
for(const el of $('paired').children)el.onclick=()=>selectRecord(el.dataset.art)
$('mainAct').onclick=()=>currentId==='pillar'?selectRecord('thermal'):page==='work'&&record.artist?showPage('artist'):page==='artist'?showPage('work'):openPicture(page)
$('enlarge').onclick=()=>openPicture(page)
$('curator').onclick=()=>openPicture('curator')
$('fit').onclick=()=>fitLarge(!$('viewport').classList.contains('actual'))
$('large').onclick=e=>fitLarge(!$('viewport').classList.contains('actual'),e)
$('backImage').onclick=closePicture
$('dismiss').onclick=$('leave').onclick=closeTalk
reader.oncancel=e=>{e.preventDefault();photoKind?closePicture():closeTalk()}
reader.onclick=e=>{if(e.target===reader||e.target===$('cover'))closeTalk()}
addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey)return
 const k=e.code

 if(window.trial?.busy()||!reader.open||k==='KeyQ'||k==='Space')return
 if(!e.repeat&&!photoKind&&/^(Digit[0-9]|Key[BJKNM])$/.test(k)){closeTalk();return}
 e.stopImmediatePropagation()
 if(k==='Tab')return
 if(['ArrowDown','ArrowUp','PageDown','PageUp'].includes(k)){
  e.preventDefault()
  const el=photoKind?$('viewport'):$('copy').scrollHeight>$('copy').clientHeight?$('copy'):$('article')
  el.scrollTop+=(k.endsWith('Down')?1:-1)*(k.startsWith('Page')?.8*el.clientHeight:42);return
 }
 if(e.repeat){e.preventDefault();return}
 if(k==='Escape'){e.preventDefault();photoKind?closePicture():closeTalk();return}
 if(page==='work'&&(k==='ArrowRight'||k==='ArrowLeft')){
  if(photoKind&&$('viewport').classList.contains('actual'))return
  e.preventDefault()
  const n=k==='ArrowRight'?1:-1
  if(!photoKind&&record.images.length===1)stepRecord(n)
  else stepPhoto(n)
  return
 }
 if(photoKind)return
 if(k==='KeyE'){e.preventDefault();$('mainAct').click()}
 if(k==='BracketLeft'||k==='BracketRight'){e.preventDefault();stepRecord(k==='BracketLeft'?-1:1)}
},true)
addEventListener('resize',()=>{fresh=true})
for(let id of ['poster','foreword'])$(id).addEventListener('load',()=>{fresh=true})
function drawBehind(t){
 if(!fresh&&(stage.filmReady||chapter===0))return
 fresh=false
 const h=$('boxShadow').getBoundingClientRect().top
 let [x,y,z,a,b,field,cut]=viewIndex===-1?
   (currentId==='poster'?[-3.32,1.84,.12,1.093,.299,3.98,16]:[-1.82,1.84,-2.32,.386,.299,3.98,16]):
   viewIndex===1?[0,1.14,clamp(player.z-.74,5.51,7.62),.067,.262,2.97,2.8]:views[viewIndex]
 if(viewIndex===4){x=4.88;y=1.51;z=-.43;a=.18;b=.51;field=3.82}
 if(viewIndex===8&&player.z<-.8){x=-5.86;z=-1.92;a=1.33}
 const k=max(12,min(innerWidth/max(5.5,field*1.14),(h-35)/field))
 const dy=(innerHeight-h-36)*.5/k
 const view={...cam,a,b,entry:viewIndex===1,omit:omit[viewIndex]||[],cut,center:[x,y-dy/cos(b),z],scale:k*canvas.height/innerHeight}
 const remotePrint=viewIndex===-1&&chapter!==0
 stage.render(remotePrint?rooms[0]:room,remotePrint?{...player,hide:true}:player,view,t)
}
for(const [id,data] of Object.entries(works)){
 if(!data.artist||id==='iron'||id==='atlas')continue
 const btn=document.createElement('button'),by=document.createElement('small')
 btn.textContent=data.title;by.textContent=artists[data.artist].title
 btn.append(by);btn.onclick=()=>go(data.view,id)
 $('catalog').append(btn)
}
startGame()
;
// Keep the two movement axes separate from the viewing gesture.
const touchMode=()=>matchMedia('(any-pointer:coarse)').matches||navigator.maxTouchPoints>0
const stick={id:null,x:0,y:0}
const pad=$('joystick')
function releaseStick(){
 stick.id=null
 stick.x=stick.y=0
 pad.firstChild.style.transform=''
}
function steer(e){
 if(e.pointerId!==stick.id)return
 const r=pad.getBoundingClientRect()
 const x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2
 const limit=r.width*.32,k=Math.max(limit,Math.hypot(x,y))
 stick.x=x/k;stick.y=y/k
 pad.firstChild.style.transform='translate('+stick.x*limit+'px,'+stick.y*limit+'px)'
}
pad.onpointerdown=e=>{
 pad.setPointerCapture(e.pointerId)
 stick.id=e.pointerId
 steer(e)
}
pad.onpointermove=steer
pad.onlostpointercapture=pad.onpointercancel=pad.onpointerup=releaseStick
window.addEventListener('blur',releaseStick)
new MutationObserver(()=>{if(reader.open||$('mission').open||!menu.hidden)releaseStick()})
 .observe(document.body,{subtree:true,attributes:true,attributeFilter:['open','hidden']})
const fingers=new Map()
let span=0,wasPinch=false
const distance=()=>{const [a,b]=Array.from(fingers.values());return hypot(a.x-b.x,a.y-b.y)}
const singleDown=canvas.onpointerdown,singleUp=canvas.onpointerup,singleMove=canvas.onpointermove
canvas.onpointerdown=e=>{
 if(e.pointerType!=='touch')return singleDown(e)
 fingers.set(e.pointerId,{x:e.clientX,y:e.clientY})
 canvas.setPointerCapture(e.pointerId)
 if(fingers.size===1){wasPinch=false;singleDown(e)}
 else{wasPinch=true;drag=null;span=distance()}
}
canvas.onpointermove=e=>{
 if(!fingers.has(e.pointerId))return singleMove(e)
 fingers.set(e.pointerId,{x:e.clientX,y:e.clientY})
 if(fingers.size>=2){
  let d=distance()
  if(span>5&&d>5)zoom(d/span)
  span=d
 }else if(!wasPinch)singleMove(e)
}
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
 if(!wasPinch&&e.type==='pointerup')singleUp(e)
 fingers.delete(e.pointerId)
 if(!fingers.size)wasPinch=false
 drag=null
}
if(touchMode())document.body.classList.add('touch')
if(fallback){
 const notice=document.createElement('p')
 notice.textContent=L('目前使用圖像導覽模式，可從任務冊完成遊戲。','Guided view is active. Play every stop from the journal.')
 notice.id='notice'
 document.body.append(notice)
}

;
// A WebGL-free ending using the same harbour and the eight restored pixel works.
function cityAlbum(root,find,canvas){
 const scenes=['thermal','archive','resin','spring','iron','past','time','paper']
 const overview=L('海港全景','Harbour')
 const image=new Image(),ctx=canvas.getContext('2d')
 canvas.width=1280
 canvas.height=800
 root.classList.add('ct-album')
 find('hints').textContent=L('圖像導覽　·　按箭頭查看八段記憶','Guided view · Use the arrows to revisit all eight memories')
 canvas.setAttribute('aria-label',L('記憶之城圖集','City of Memory album'))
 let index=0
 function paint(){
  const id=scenes[index-1]
  const name=id?works[id].title:overview
  find('focus').textContent=name
  ctx.fillStyle='#061325'
  ctx.fillRect(0,0,1280,800)
  ctx.imageSmoothingEnabled=!id
  if(id)ctx.drawImage(stamp(id),64,0,1152,720)
  else if(image.naturalWidth)ctx.drawImage(image,0,0,1280,720)
  else scenes.forEach((item,i)=>ctx.drawImage(stamp(item),116+264*(i%4),174+180*Math.floor(i/4),256,160))
  ctx.textBaseline='middle'
  ctx.font='bold 26px Arial,sans-serif'
  ctx.fillStyle='#ffdfa2'
  ctx.fillText(L('辨認・重塑　／　記憶之城','Recognition & Reconstruction  /  City of Memory'),46,760,640)
  ctx.fillStyle='#94ebd6'
  ctx.textAlign='right'
  ctx.fillText(name,1234,760,500)
  ctx.textAlign='left'
 }
 function select(n){index=(n+9)%9;paint()}
 find('prev').onclick=()=>select(index-1)
 find('next').onclick=()=>select(index+1)
 find('focus').onclick=()=>select(0)
 find('snap').onclick=()=>{
  const a=document.createElement('a')
  a.download=L('記憶之城','City-of-Memory')+'-'+index+'.png'
  a.href=canvas.toDataURL()
  a.click()
  find('msg').textContent=L('紀念照已製作　◆　PNG','Photo ready  ◆  PNG')
 }
 image.onload=paint
 image.src='harbour.webp'
 paint()
 return ()=>{image.onload=null;root.remove()}
}

;
// Eight separate playable memory scenes, drawn on a 160 × 100 pixel grid.
// These are game illustrations. The photographs in the catalogue stay intact.
function stamp(id,altered=false){
  const W=160,H=100,c=document.createElement('canvas')
  c.width=W;c.height=H
  const ctx=c.getContext('2d'),img=ctx.createImageData(W,H),buf=new Uint32Array(W*H)
  const {round:R,ceil:C,abs,sin,cos,PI,sqrt,max,min,floor:F}=Math
  function rnd(x,y=0){
    let v=Math.imul(x,15485863)^Math.imul(y,32452843)
    v=Math.imul(v^(v>>>16),0x7feb352d)
    v=Math.imul(v^(v>>>15),0x846ca68b)
    return ((v^(v>>>16))>>>0)/4294967296
  }
  const clamp=t=>max(0,min(1,t))
  function mix(a,b,t){
    t=clamp(t)
    return R((a>>16)*(1-t)+(b>>16)*t)<<16|R((a>>8&255)*(1-t)+(b>>8&255)*t)<<8|R((a&255)*(1-t)+(b&255)*t)
  }
  function px(x,y,col){
    x=R(x);y=R(y)
    if(x>=0&&x<W&&y>=0&&y<H)buf[y*W+x]=col
  }
  function box(x,y,w,h,col){
    x=R(x);y=R(y)
    const left=max(0,x),right=min(W,x+R(w))
    if(right<=left)return
    for(let k=max(0,y);k<min(H,y+R(h));k++)buf.fill(col,k*W+left,k*W+right)
  }
  function gradient(x,y,w,h,top,bottom){
    for(let i=0;i<h;i++)box(x,y+i,w,1,mix(top,bottom,(i+((i&1)-.5)*1.5)/h))
  }
  function line(x,y,u,v,col,thick=1){
    const steps=max(1,C(abs(u-x)),C(abs(v-y)))
    for(let k=0;k<=steps;k++)box(x+(u-x)*k/steps,y+(v-y)*k/steps,thick,thick,col)
  }
  function stroke(col,pts,t=1){
    for(let j=2;j<pts.length;j+=2)line(pts[j-2],pts[j-1],pts[j],pts[j+1],col,t)
  }
  function poly(col,pts){
    let lo=H,hi=-1
    for(let i=1;i<pts.length;i+=2){lo=min(lo,pts[i]);hi=max(hi,pts[i])}
    for(let y=max(0,C(lo));y<min(H,hi);y++){
      const edges=[]
      for(let j=0,k=pts.length-2;j<pts.length;k=j,j+=2){
        const u=pts[k+1],v=pts[j+1]
        if((u>y)!==(v>y))edges.push(C(pts[k]+(pts[j]-pts[k])*(y-u)/(v-u)))
      }
      edges.sort((a,b)=>a-b)
      for(let i=0;i<edges.length;i+=2)box(edges[i],y,edges[i+1]-edges[i],1,col)
    }
  }
  function oval(x,y,a,b,col){
    for(let j=-b;j<=b;j++){
      const r=F(a*sqrt(1-(j/(b+.2))**2))
      box(x-r,y+j,r*2+1,1,col)
    }
  }
  function star(x,y,col,r=2){
    line(x-r,y,x+r,y,col);line(x,y-r,x,y+r,col)
  }
  function glow(x,y,rx,ry,col,power){
    for(let j=max(0,F(y-ry));j<=min(H-1,y+ry);j++)
    for(let i=max(0,F(x-rx));i<=min(W-1,x+rx);i++){
      const f=1-((i-x)/rx)**2-((j-y)/ry)**2
      if(f>0)buf[j*W+i]=mix(buf[j*W+i],col,power*f*f)
    }
  }
  function dust(n,col,seed){
    for(let i=1;i<=n;i++)px(rnd(i,seed)*W,rnd(i,seed+2)*H,col)
  }

  // False-colour thermal field. Flower colours are sampled from a radial
  // ladder with lobed contours and a warm, stippled centre.
  if(id==='thermal'){
    gradient(0,0,W,H,0x030928,0x1643bd)
    glow(60,47,84,59,0x009089,.4)
    dust(90,0x286dc4,24)
    for(let i=0;i<26;i++){
      const x=i*7-12,d=F(23*rnd(i,3)-9),h=R(14+52*rnd(i,6))
      const v=[0x032eab,0x036592,0x068672,0x00bb77,0x75de40][i%5]
      stroke(v,[x,104,x+d,104-h/2,x+d-5,104-h],2)
      poly(v,[x+d,106-h/2,x+d-15,103-h/2,x+d-27,87-h/2,x+d-10,90-h/2])
      line(x+d-23,90-h/2,x+d,104-h/2,mix(v,0xf8f633,.34))
    }
    function bloom(x,y,r,seed){
      const colors=[0xfd6c21,0xffda22,0xfff557,0xaaf025,0x19c844,0x008f7f,0x016ec5,0x1641c5,0x112985,0x16808a,0x76da4f]
      if(seed!==1)glow(x,y,r*2,r*2,0x089675,.24)
      for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){
        const th=Math.atan2(j,i)
        const f=sqrt(i*i+j*j*1.37)/r/(.88+.077*sin(7*th+seed)+.045*sin(14*th))
        if(f>1)continue
        const d=clamp(f+.016*sin(th*58)+.092*(rnd(x+i,j)-.5))
        const a=d*9.95,n=F(a)
        let color=mix(colors[n],colors[n+1],a-n)
        if(d<.28&&rnd(j,i+seed)>.72)color=0xff612a
        px(x+i,y+j,color)
      }
    }
    for(const [x,y,r,i] of [[5,34,15,8],[39,22,17,8],[80,11,14,3],[157,24,19,0],[77,47,27,7],[124,78,22,6],[8,78,23,2],[40,64,33,3]])bloom(x,y,r,i)
    glow(121,35,38,38,0x089675,.24)
    if(!altered)bloom(121,35,19,1)
    else{
      for(const s of [-1,1]){
        const wing=(col,a)=>poly(col,a.map((v,i)=>i%2?v:121+s*v))
        wing(0xff443f,[0,35,12,21,19,20,19,29,11,38,15,40,12,49,5,48,0,41])
        wing(0xff9317,[2,35,14,23,18,22,15,30,6,36,14,41,9,46,3,42])
        wing(0xffed33,[2,36,15,25,12,31,4,38,10,42,8,45])
        line(121,33,121+5*s,26,0xffda22)
      }
      oval(121,38,2,7,0x741433);line(121,33,121,41,0xffef60)
    }
    star(21,10,0x83eec6);star(147,57,0xf6e946)
  }

  if(id==='archive'){
    gradient(0,0,W,H,0x3353ac,0x9bc4ed)
    for(let i=0;i<20;i++){
      const x=i*9
      box(x,0,1,100,0x5776bb)
      for(let y=5;y<100;y+=9)box(x+1,y,6,1,0x9dc0ee)
    }
    for(let x of [9,70,140]){
      box(x,0,6,100,0x2c4285);box(x+3,0,3,100,0x5878c4);box(x+6,0,1,100,0xcee6fe)
    }
    for(let y of [4,80]){
      box(0,y,160,6,0x243572);box(0,y,160,2,0xb9dafa);box(0,y+7,160,2,0x4a67ab)
    }
    for(const x of [18,81]){
      box(x,18,46,48,0x334b9a);box(x+1,19,44,46,0x92bcec)
      gradient(x+3,21,40,42,0x142876,0x487acf)
      for(let n=0;n<5;n++)box(x+4+n*8,22,3,39,0x5c87db)
    }
    function lattice(x,y){
      for(let i=0;i<2;i++)for(let j=0;j<2;j++){
        let a=x+i*18,b=y+18*j
        stroke(0xbfe9ff,[a+9,b,a+18,b+9,a+9,b+18,a,b+9,a+9,b])
        for(const u of [3,15])for(const v of [3,15]){
          oval(a+u,b+v,3,3,0x9dc7eb);oval(a+u,b+v,2,2,0x325bba)
        }
        oval(a+9,b+9,5,5,0xb5eaff);oval(a+9,b+9,3,3,0x4982d6);px(a+9,b+9,0xffffff)
      }
    }
    lattice(86,24)
    if(!altered)lattice(23,24)
    else{
      oval(41,42,18,18,0x1c2a72);oval(41,42,16,16,0x91cff3);oval(41,42,14,14,0xdff8ff)
      for(let n=0;n<12;n++)box(40+12*sin(n*PI/6),41+12*cos(n*PI/6),2,2,0x243487)
      stroke(0x1b3274,[34,37,41,42,47,33],2)
      line(41,42,41,52,0x557cb5)
    }
    box(116,12,33,25,0x233773);gradient(117,13,31,21,0xedf8ff,0x93c0eb)
    oval(129,23,10,10,0x5172af);oval(129,23,8,8,0x233b8d)
    for(let i=0;i<10;i++)line(129,23,129+8*sin(i*PI/5),23+8*cos(i*PI/5),0x91c4e9)
    oval(129,23,2,2,0xe9f1fa)
    for(let y=19;y<30;y+=2)box(141,y,5,1,0x516bb2)
    stroke(0x203270,[144,36,144,42,151,48,158,48],2)
    for(let x of [87,101,119,135]){
      poly(0x233d89,[x-6,63,x+7,63,x+4,73,x-4,73])
      box(x-6,63,13,2,0x88cfee)
      for(let i=0;i<29;i++){
        const h=R(rnd(i,x)*16),a=x+R(rnd(x,i)*18-9)
        line(x,63,a,62-h,0x2d4693)
        oval(a,62-h,2,1,[0x243378,0x4a7dd4,0x7cd2fa,0xd3f9ff][i%4])
      }
    }
    for(let x=0;x<W;x+=7)box(x,74,2,26,0x304387)
    box(0,73,160,2,0x243d80);box(0,72,160,1,0xe1f5ff)
    for(let i=0;i<84;i++)oval(F(rnd(i,5)*20)-6,63+F(rnd(i,17)*36),3,2,[0x273782,0x4562bd,0x7fbef0][i%3])
    line(0,13,97,0,0x273477)
    glow(82,39,76,65,0x75dbff,.18)
  }

  if(id==='resin'){
    gradient(0,0,W,H,0x0d1221,0x735346)
    glow(83,48,119,69,0xffc97f,.61)
    oval(48,53,22,47,0x594032);oval(39,53,20,46,0x2a2427)
    for(let y=0;y<100;y++)for(let x=0;x<150;x++)
      if(rnd(x,y)>.94)px(x,y,mix(buf[y*W+x],0xffcd7d,.3))
    gradient(0,88,160,12,0x745041,0x211d26)
    for(let i=0;i<56;i++){
      let x=58+rnd(i,91)*76,y=89+rnd(i,31)*10
      line(x,y,x+4,y,mix(0x533f31,0xf2995c,.6*rnd(i,12)))
    }
    for(let x of [52,131]){
      line(x,18,x-6,0,0x0e1418)
      line(x,18,x+12,0,0x1b1722);box(x-1,14,3,4,0xb87a4d)
    }
    glow(35,55,35,53,0xc58457,.4)
    const dark=0x121320
    box(6,17,131,4,dark);box(6,81,131,4,dark)
    box(6,17,5,68,dark);box(6,17,1,67,0x956b4c)
    if(altered){
      for(let y of [38,59]){
        box(10,y,42,5,dark);box(10,y,41,1,0x644839)
      }
    }else{
      line(11,21,47,77,dark,4);line(11,77,47,21,dark,4)
      line(14,21,50,77,0x725038);line(11,77,47,21,0x735337)
    }
    box(51,16,86,70,0x251b1d);box(52,16,83,68,0xc99869)
    for(let y=19;y<=81;y++)for(let x=55;x<=131;x++){
      const u=(x-91)/39,v=(y-47)/34,n=rnd(x,y),m=rnd(F(x/3),F(y/3))
      const f=51+4*sin(x/13)+2*sin(x/5)-u*4+n*2
      const fall=clamp(.34*u*u+.45*v*v+.18*m+.2*n-.13)
      let shade=mix(0xffefab,0xe99432,fall*1.39)
      shade=mix(shade,0x422421,clamp(fall-.4)*1.8)
      if(y>=f)shade=mix(0x3b2320,0xb88d51,(.5+.3*sin(x/13))*.8+.12*n+.21*m)
      if(abs(y-f)<1.1)shade=0xffc850
      if(y>74+(m-.5)*6)shade=mix(0x643216,0xffecaf,n)
      if(n<.038)shade=mix(shade,0x411a1d,.46)
      px(x,y,shade)
    }
    glow(113,61,18,17,0xffe5bc,.64)
    box(51,16,85,1,0xffe4a1);box(134,17,1,66,0xffdb9b);box(53,82,81,1,0xffecbd)
    for(let x of [56,130])for(let y of [20,80])box(x,y,2,2,dark)
    for(let i=0;i<10;i++)oval(98+R(27*sin(i*1.4)),66+R(8*cos(i*4)),1,i%2,0x502a1e)
    glow(87,37,45,31,0xfff3ac,.35)
    star(72,33,0xffffde,2);star(126,78,0xffefb1);star(53,16,0xffffcc)
    line(137,84,158,96,0x33242a,3)
  }

  if(id==='spring'){
    gradient(0,0,W,H,0x5e9ece,0xffe9c9)
    glow(53,34,73,65,0xfff6d3,.7)
    for(let i=0;i<60;i++){
      const x=F(rnd(i,36)*175),y=34+F(10*cos(x/14)+rnd(i,69)*24)
      oval(x,y,4+i%10,i%5,0xfbead9)
    }
    for(let i=0;i<16;i++)oval(i*13,74,19,3+R(10*rnd(i,72)),0x769ba0)
    for(let i=0;i<31;i++)oval(6*i-4,78,9,4+R(8*rnd(i,2)),0x426c78)
    const ink=0x4d3543
    poly(ink,[134,83,129,66,131,55,124,46,122,32,128,46,140,59,137,65,144,84])
    stroke(ink,[132,54,145,36,144,24,149,17],3)
    stroke(ink,[127,47,113,44,102,35,95,34],2)
    stroke(ink,[139,48,150,44,159,34],2)
    stroke(ink,[132,72,118,59,111,59,102,54],2)
    stroke(ink,[122,39,117,26,106,19])
    for(let a of [[96,34,92,27],[105,37,103,26,97,24],[112,43,100,44],[115,24,115,13],[123,34,126,18,123,10],[126,23,136,13],[144,27,137,21],[148,23,156,19],[151,43,151,34,158,26],[111,59,106,62,96,59],[117,57,116,51]])stroke(ink,a)
    for(let [x,y] of [[113,16],[96,26],[114,45],[94,59],[128,18],[151,21],[155,37],[143,32]]){
      for(let i=0;i<13;i++)oval(x+R(rnd(i,x)*13-6),y+R(rnd(i,y)*7-3),i%3,1,[0xef8c77,0xf7b29a,0xffe7ac,0xfff4dc][i%4])
    }
    for(let i=0;i<47;i++)px(rnd(i,38)*W,10+rnd(i,48)*57,0xfff6d8)
    if(!altered){
      const night=0x152438
      poly(0x365473,[56,34,60,24,71,19,79,18,74,23,70,31,64,35])
      poly(night,[39,43,48,38,53,33,62,33,71,29,67,36,56,41,49,39])
      poly(night,[58,34,62,24,68,19,83,15,78,21,76,26,70,31,69,35])
      poly(0x355f8a,[64,29,68,22,79,18,72,26,68,28])
      poly(0xf8f7e9,[56,39,63,35,71,35,66,39,59,41])
      poly(night,[64,37,71,33,88,42,82,41,86,45])
      line(69,36,85,43,0x3c6189)
      poly(0xd8eef8,[57,34,61,32,65,33,62,36,59,36])
      oval(50,35,4,3,night);px(49,34,0xffecae)
      line(47,37,40,38,night);line(44,38,47,47,0x467642)
      oval(47,43,2,1,0x79af53);oval(44,46,2,1,0x6e9b43)
    }else{
      poly(0x445875,[39,41,86,17,77,47,63,43,59,51,55,42])
      poly(0xfffef0,[41,40,84,19,76,45,62,41,58,48,56,40])
      poly(0x8fb2d2,[53,41,83,20,60,41,58,48])
      poly(0x6383a9,[58,49,60,40,65,42])
    }
    gradient(0,82,160,18,0x9c3422,0xe97043)
    for(let i=0;i<200;i++)box(R(rnd(i,4)*160),84+R(rnd(i,15)*16),1+i%5,1,[0xcf5833,0x9b3024,0xf48c4b][i%3])
    box(0,77,160,6,0x202e3e);box(0,82,160,1,0xffd590)
    for(let x=-1;x<160;x+=6){
      oval(x,76,3,2,0x1a3044);oval(x,76,2,2,0x427177);line(x-2,75,x+1,74,0xbdc097);px(x,77,0x122136)
    }
    for(let x of [0,8,148,157])box(x,84,3,16,0x862c24)
  }

  if(id==='iron'){
    gradient(0,0,160,100,0x0e1422,0x2c2634)
    glow(80,49,90,63,0xffac6f,.63)
    for(let x=0;x<160;x++){
      const u=(x-80)/78,rib=sin((x+5)*.44)
      const top=R(6+u*u*27+rib),base=R(88+u*u*12)
      for(let y=top;y<base;y++){
        let t=.61+.18*rib+.16*sin(x*.88)+.22*cos(y*.04)-.55*u*u+.32*(rnd(x,y)-.5)
        const stain=rnd(F(x/4),F(y/12))
        if(stain>.69)t-=rnd(x,y)*.4
        let shade=mix(0x25192a,0xc65732,t)
        if(rib>.86||t>1)shade=mix(shade,0xffb875,.96*t-.2)
        if(y===top)shade=0xf4b487
        if(y===top+1)shade=0x61373a
        if(y>65)shade=mix(shade,0x141320,(y-65)/31)
        px(x,y,shade)
      }
    }
    for(let x of [17,38,117,138]){
      const l=x===17||x===138?25:14
      gradient(x,l,6,99-l,0x877574,0x171b29)
      box(x,l,1,99-l,0xd09069);box(x+4,l,3,99-l,0x261725)
      for(let y=l;y<100;y+=20){
        box(x-2,y,9,4,0x433748);box(x-2,y,8,1,0xb0a496)
        px(x,y+2,0xf5d4a5)
      }
    }
    glow(80,52,48,42,0x6fbeeb,.4)
    box(52,33,56,41,0x161725);box(53,34,54,38,0x303341);box(54,35,52,36,0x0e1022)
    line(53,34,105,34,0xb3a69e)
    gradient(57,37,46,32,0x476386,0xdaeeff)
    if(!altered){
      poly(0x718ba1,[57,37,69,37,76,59,85,59,91,37,103,37,103,69,57,69])
      poly(0xd1eafa,[76,59,84,59,95,69,66,69])
      for(let side of [-1,1])for(let k=0;k<4;k++){
        const x=side<0?57+k*5:98-k*5,h=22-k*4,y=60-h
        box(x,y,5,h+3,0x21324b);box(x,y,1,h+3,0xbbdcef)
        for(let j=y+1;j<62;j+=5){
          box(x+2,j,2,3,0xeeffff);box(x+1,j+3,4,1,0x7694b5)
        }
      }
      stroke(0x16253c,[64,62,64,44,71,44,71,46]);line(80,64,80,67,0x354866)
    }else{
      gradient(57,37,46,32,0x192a48,0x9acada)
      oval(85,47,7,7,0xe3fdff)
      poly(0x465775,[57,62,68,44,79,56,83,53,90,59,97,49,103,54,103,69,57,69])
      poly(0xccedff,[64,51,68,45,75,53,69,50,68,52,66,49])
      poly(0x1e334d,[57,54,65,60,73,56,82,64,89,58,92,59,103,52,103,69,57,69])
    }
    for(let y=38;y<69;y+=3)for(let x=57;x<103;x++)px(x,y,mix(buf[y*W+x],0xc5e9ff,.21))
    box(100,70,3,1,0xf67441);line(61,74,61,88,0x120f19)
    glow(80,81,37,20,0x6584ac,.25)
  }

  if(id==='past'){
    gradient(0,0,160,100,0x7383ab,0xffdfa7)
    for(let n=0;n<16;n++){
      const x=n*11-3,y=R(rnd(n,1)*30),a=[0x404760,0x656679,0x8f7878][n%3]
      box(x,y,11,76-y,a)
      for(let u=1;u<10;u+=5)for(let j=y+3;j<72;j+=7)box(x+u,j,3,5,rnd(u+x,j)>.76?0xfce7a5:0x303c58)
    }
    for(let side of [-1,1]){
      for(let n=0;n<4;n++){
        const x=side<0?n*13:146-n*13,y=n*11-7
        box(x,y,14,78-y,n%2?0x694153:0x483145)
        for(let j=y;j<68;j+=11){
          box(x+1,j+1,11,8,0x162742)
          box(x+2,j+2,4,5,rnd(x,j)>.6?0xfdb86c:0x448093)
          box(x+7,j+2,4,5,0x4d6a82)
          box(x,j+8,14,2,0xbe7950)
        }
      }
    }
    box(0,74,160,26,0x21263a)
    for(let n=0;n<109;n++){
      const x=R(rnd(n,1)*160),y=R(rnd(n,3)*25+74)
      box(x,y,2+n%6,1,[0x434561,0x68425a,0x95544a][n%3])
    }
    for(let i of [-1,1]){
      line(80+i*12,76,80+i*28,99,0x0b1627,3)
      line(80+i*12,76,80+i*28,99,0xc78761)
    }
    for(let [x,y,height,col] of [[14,16,37,0xf75f44],[29,35,22,0x65d5cd],[132,27,31,0xfdbb42],[147,11,32,0xc94a53]]){
      box(x-1,y-1,10,height+2,0x202036);box(x,y,8,height,col)
      for(let j=y+3;j<y+height-4;j+=6){
        box(x+2,j,4,3,0xffe4a5);px(x+4,j,0x814141)
      }
      glow(x,y+height/2,14,25,col,.34)
    }
    line(0,3,151,19,0x1c1a30);line(30,21,157,1,0x222338)
    line(68,11,82,21,0x202338,2)
    glow(76,17,45,42,0xffd792,.48)
    const dark=0x362535
    box(51,55,51,25,dark);box(54,61,45,21,0x191b2a)
    box(53,55,47,22,0xe46a26);box(53,67,47,3,0xffb741)
    box(53,73,47,2,0xb73927)
    for(let x of [56,69,82,93]){
      box(x,55,x===93?5:10,10,dark);box(x+1,55,x===93?3:8,7,0x476d78)
    }
    for(let x of [60,92]){
      glow(x,70,16,13,0xfd9423,.8);oval(x,70,3,3,0x60372a)
      oval(x,70,2,2,0xffefb2);star(x,70,0xfffed5,3)
    }
    if(!altered){
      box(51,27,51,28,dark);box(53,28,47,27,0xed7534)
      box(53,29,47,2,0xffc261);box(53,45,47,5,0xffdc97)
      box(49,26,54,3,dark);box(52,25,48,1,0xfed285)
      for(let x=55;x<98;x+=9){
        box(x,32,8,11,dark);box(x+1,33,6,8,0x22485e)
        line(x+1,38,x+5,33,0x66929b)
      }
      box(66,44,20,7,dark)
      for(let x of [68,72,76,80])box(x,46,3,3,0xffdf97)
      line(80,21,73,25,dark,2)
    }else{
      line(80,21,54,51,dark,2);line(63,41,79,52,dark,2)
    }
    box(49,52,54,3,dark);box(52,51,48,1,0xffedba)
    box(68,77,17,2,0xccb289)
    glow(76,88,26,9,0xf58532,.44)
  }

  if(id==='time'){
    gradient(0,0,W,H,0x27617c,0xa4f5e8)
    for(let i=0;i<15;i++){
      const x=i*11-4,y=F(rnd(i,13)*42)+14
      box(x,y,13,100-y,0x54949f)
      for(let j=0;j<3;j++)box(x+4*j,y,1,100-y,0x88c6c5)
    }
    function facade(x,y,w,h,slope,tint){
      for(let i=0;i<w;i++){
        const start=y+R(i*slope)
        const shade=mix(0x12263f,tint,(i%7)/16+.4*sin(i/15)+.26)
        for(let j=0;j<h;j++){
          const reflection=clamp(.32*sin(j/9+i/15)+.47*rnd(F(i/7),F(j/6))+.08)
          let color=mix(shade,tint,reflection)
          if(j%6===5)color=0x152f45
          if(i%7===1)color=0x55999c
          if(i%7===0)color=0x102338
          px(x+i,start+j,color)
        }
      }
    }
    facade(0,-26,41,140,.88,0x77d7cb)
    facade(41,9,17,113,-.5,0x2b7b89)
    facade(52,45,17,60,.3,0x449096)
    facade(88,-1,47,115,-.37,0x78e2d1)
    facade(135,-18,26,134,.48,0x3fa9bc)
    line(40,8,40,99,0x92f2d7);line(88,0,88,99,0xcaffff)
    line(132,0,132,99,0x103549,2)
    for(let n=0;n<8;n++)line(0,6+12*n,40,31+12*n,0x469699)
    glow(75,33,41,58,0xb6fff5,.63)
    box(91,22,40,44,0x0f2132)
    gradient(92,23,38,42,0x1c4662,0x508a98)
    if(!altered){
      for(let [x,y,w] of [[92,37,14],[104,46,9],[112,28,11],[123,41,7]]){
        box(x,y,w,65-y,0x173248)
        for(let j=x+1;j<x+w-1;j+=3){
          box(j,y,2,65-y,0x358094)
          for(let k=y+3;k<64;k+=6)if(rnd(j,k)>.5)box(j,k,2,2,0xa2e3cf)
        }
        box(x,y,w,1,0x9dd5cd)
      }
      line(116,23,116,29,0x11273b)
    }else{
      gradient(92,23,38,42,0x061633,0x264873)
      for(let n=0;n<39;n++)px(94+F(rnd(n,57)*34),25+F(rnd(n,71)*37),0xa2ebee)
      glow(112,40,18,17,0x62ccff,.43)
      oval(110,40,9,9,0xf8f7cd);oval(114,37,8,8,0x123058)
      star(121,32,0xc4feff);star(100,55,0x7debfc)
    }
    for(let x=0;x<160;x++){
      let y=R(70+x*.06)
      box(x,y,1,11,0x142e44)
      box(x,y+2,1,5,x%6?0x66b6c4:0x284c5e)
      if(x%23<5)box(x,y+8,1,1,0xffd290)
      px(x,y,0xb2eee8)
    }
    box(44,81,6,19,0x152740);box(98,85,6,15,0x13253a)
    for(let n=0;n<8;n++){
      const x=F(rnd(n,82)*150)
      star(x,R(70+x*.06),0xffdfa9,1);glow(x,70+x*.06,6,6,0xffcf9b,.36)
    }
  }

  if(id==='paper'){
    gradient(0,0,W,H,0xf5d7ba,0xfff4df)
    const ink=0x573943
    const confetti=[0x578fa4,0xab675a,0xd3a877,0x718986,0xd6b688]
    for(let i=0;i<220;i++){
      let x=R(rnd(i,10)*W),y=R(rnd(i,7)*H)
      oval(x,y,F(3*rnd(i,38)),2, mix(0xffefcc,confetti[i%5],.31))
    }
    for(let i=-1;i<20;i++){
      oval(i*11,3,7,5,0x516a6d)
      oval(i*11,1,6,5,0x87a8a3)
      line(i*11-5,0,i*11,5,0xe6ddbb)
    }
    for(let i=0;i<24;i++)oval(i*7,94+R(sin(i)*4),12,11,confetti[i%5])
    for(let [x,y] of [[10,65],[137,56],[47,19],[15,28],[149,31],[45,77],[121,75]]){
      line(x,y,x+3,90,0x868157)
      for(let j=0;j<7;j++)oval(x+R(cos(j*.9)*4),y+R(sin(j*.9)*4),2,2,confetti[(x+y)%5])
      oval(x,y,3,3,0xffd891);px(x,y,ink)
    }
    // Folded paper crane.
    poly(0x436882,[17,56,37,60,50,45,47,58,53,53,58,54,54,55,49,65,35,66])
    poly(0x66acc6,[33,60,26,44,45,56,49,64])
    poly(0xfffcde,[34,60,27,45,43,58,48,48,45,64])
    poly(0xac6056,[30,48,43,60,44,64])
    stroke(ink,[80,47,71,37,68,24,58,13],2)
    stroke(ink,[71,36,60,29,54,20],2)
    stroke(ink,[78,41,80,27,76,18],2)
    stroke(ink,[82,42,94,32,95,22,104,13,121,15],2)
    stroke(ink,[92,32,88,19,92,12],2)
    stroke(ink,[64,18,65,11]);stroke(ink,[60,29,52,28])
    for(let [x,y] of [[60,29],[78,19],[95,26],[50,27],[63,15]]){
      box(x,y,1,8,ink);box(x-2,y+8,6,6,0x987451);box(x-1,y+9,4,4,0xffdf99)
    }
    line(116,15,116,24,ink)
    if(altered){
      poly(0x8f3440,[116,20,129,30,116,43,104,30])
      poly(0xf56e5d,[116,22,127,30,116,41,106,30])
      poly(0xffdc92,[116,21,116,41,106,30])
      line(107,30,127,30,ink)
      stroke(ink,[116,42,119,46,116,51])
      box(114,48,6,2,0xb34853)
    }else{
      box(103,24,28,19,0x784955);box(104,25,26,17,0xfff5de)
      stroke(0x916159,[104,41,117,31,129,41])
      poly(0xedb795,[103,25,130,25,117,36])
      stroke(ink,[103,25,117,36,130,25])
      oval(117,35,2,2,0xab4745)
    }
    // Velvet deer silhouette, dotted hide and ivory eye.
    for(let x of [67,73,94,100])line(x,74,x+(x<90?-3:4),95,ink,2)
    poly(ink,[62,71,72,63,73,53,66,48,74,47,79,40,85,41,92,46,99,48,96,52,86,52,85,60,90,64,101,66,108,60,104,73,102,79,92,79,76,76,64,81])
    poly(0x7d5650,[78,53,84,48,94,50,86,52,82,63,100,68,95,73,71,71])
    for(let i=0;i<18;i++)px(70+rnd(i,20)*29,68+rnd(i,39)*6,0xfde4a8)
    px(85,46,0xfff5be);px(96,48,0x282232)
    for(let i=0;i<80;i++)oval(R(rnd(i,61)*160),94+F(rnd(i,49)*9),3,2,confetti[i%5])
  }

  for(let i=0;i<buf.length;i++){
    const v=buf[i],j=i*4,x=i%W,y=F(i/W)
    const grain=(rnd(x,y)-.5)*9
    const edge=1-.07*((x-80)/80)**4-.07*((y-50)/50)**4
    img.data[j]=(v>>16)*edge+grain
    img.data[j+1]=(v>>8&255)*edge+grain
    img.data[j+2]=(v&255)*edge+grain
    img.data[j+3]=255
  }
  ctx.putImageData(img,0,0)
  return c
}

;
// The individual benches own only their own subtree. No global input handlers.
function mountRepair(host,id,done){
 'use strict'
 const root = document.createElement('div')
 root.id='rpScope'
 host.replaceChildren(root)
 let disposed=false, solved=false, timers=[]
 const el=(parent,tag,cls,text)=>{
  const n=document.createElement(tag)
  n.className='rp-'+cls
  if(text!=null)n.textContent=text
  parent.append(n)
  return n
 }
 function btn(parent,cls,text,action,title){
  const b=el(parent,'button',cls,text)
  b.type='button'
  if(title){b.setAttribute('aria-label',title);b.title=title}
  b.onclick=e=>{if(!solved&&!disposed)action(b,e)}
  return b
 }
 function photo(parent,k,alt=''){
  const img=el(parent,'img','art')
  img.alt=alt
  img.draggable=false
  img.src=media[k]
  return img
 }
 // Viewport expressed as a fraction of an original photograph, without losing
 // the original aspect ratio. Reuse a single source string per photo.
 function crop(parent,k,x,y,w,h){
  const viewport=el(parent,'span','crop')
  const img=photo(viewport,k)
  Object.assign(img.style,{width:100/w+'%',left:-100*x/w+'%',top:-100*y/h+'%'})
  function ratio(){viewport.style.aspectRatio=(img.naturalWidth*w)/(img.naturalHeight*h)}
  if(img.naturalWidth)ratio()
  else img.onload=ratio
  return viewport
 }
 function timer(fn,ms){
  const handle=setInterval(()=>{if(!disposed&&!solved)fn()},ms)
  timers.push(handle)
 }
 function clear(){for(const h of timers)clearInterval(h);timers=[]}
 function win(){
  if(disposed||solved)return
  solved=true
  clear()
  done()
 }
 const top=el(root,'div','lead')
 const instruction=el(top,'div','instructions')
 const count=el(top,'div','count')
 const stage=el(root,'div','stage')
 const bar=el(root,'div','bar')
 const info=el(bar,'div','feedback')
 info.setAttribute('role','status')
 let getHint
 btn(bar,'tool',L('提示',"Hint"),()=>message(getHint(),true))
 btn(bar,'tool',L('重來',"Reset"),reset)
 function prompt(title,goal,hints){
  el(instruction,'strong','title',title)
  el(instruction,'span','objective',goal)
  getHint=typeof hints==='function'?hints:()=>hints
 }
 function meter(n,max,word=''){
  count.textContent=(word?word+'  ':'')+n+' / '+max
  count.setAttribute('aria-label',EN?n+' of '+max+' complete':word+L('，共 ',"of ")+max+L(' 項，已完成 '," complete ")+n+L(' 項'," "))
 }
 function message(s,amber=false){
  info.classList.toggle('rp-amber',amber)
  info.textContent=s
 }
 function reset(){
  clear()
  stage.replaceChildren()
  stage.className='rp-stage rp-'+id
  instruction.replaceChildren()
  message('')
  host.scrollTop=0
  games[id]()
 }
 const games={
  thermal(){
   const hits=new Set(),warm=[3,6,12]
   prompt(L('餘溫',"Residual Heat"),L('切換熱感視覺，點出花叢裡的三個人影。',"Switch on heat vision and find three figures among the flowers."),()=>{
    const p=warm.find(n=>!hits.has(n))
    return L('從上數第 ',"Row ")+(1+Math.floor(p/5))+L(' 排，從左數第 '," from the top, column ")+(1+p%5)+L(' 格。'," from the left.")
   })
   let active=false
   const screen=el(stage,'div','scan')
   photo(screen,20,L('劉博文作品中的花叢',"Flowers in Liu Bowen’s work"))
   const grid=el(screen,'div','zones')
   for(let i=0;i<15;i++){
    const person=warm.includes(i)
    const cell=btn(grid,'zone','',b=>{
     if(!active){message(L('先按「開啟熱感」查看溫度。',"Turn on heat vision first."),true);return}
     if(!person){message(L('這格只有花。找找有頭和雙腿的輪廓。',"Only flowers here. Look for a head and two legs."),true);return}
     if(hits.has(i))return
     b.classList.add('rp-marked')
     hits.add(i)
     meter(hits.size,3)
     message(L('記下了一個人的體溫。',"One heat signature recorded."))
     if(hits.size===3)win()
    },L('掃描第 ',"Scan row ")+(Math.floor(i/5)+1)+L(' 排第 '," column ")+(i%5+1)+L(' 格'," "))
    if(person){
     const sprite=el(cell,'span','trace')
     sprite.style.animationDelay=-(i%4)*.39+'s'
    }
   }
   const control=btn(stage,'switch',L('開啟熱感',"Heat vision"),b=>{
    active=!active
    screen.classList.toggle('rp-heat',active)
    b.textContent=active?L('返回灰階',"Greyscale"):L('開啟熱感',"Heat vision")
    b.setAttribute('aria-pressed',String(active))
    message(active?L('尋找橙紅色的像素人影。',"Look for orange figures."):L('灰階畫面裡，熱量隱去了。',"Heat is hidden in greyscale."))
   })
   control.setAttribute('aria-pressed','false')
   meter(0,3)
   message(L('灰階裡看不見溫度。',"Greyscale hides heat."))
  },
  archive(){
   let round=0
   // Air-conditioner grilles, a blue window lattice, and an open balcony.
   const samples=[
    [31,.03,.05,.30,.38,L('找有兩台冷氣機並排的陽臺。',"Look for two air conditioners side by side.")],
    [33,.19,.23,.30,.41,L('找出擺滿花盆的那個陽臺。',"Find the balcony filled with potted plants.")],
    [30,.26,.20,.28,.36,L('留意兩幢樓中間的縫隙。',"Look between the two buildings.")]
   ]
   prompt(L('城市的指紋',"City Fingerprints"),L('把每張局部底片歸回原來的街景。點選相符的照片。',"Match each detail to its street photograph."),()=>samples[round][5])
   const pane=el(stage,'div','negative')
   const choices=el(stage,'div','files')
   function advance(){
    pane.replaceChildren()
    el(pane,'div','label',L('局部底片  0',"Detail  0")+(round+1))
    crop(pane,...samples[round].slice(0,5))
    meter(round,3)
   }
   advance()
   ;[30,31,33].forEach((k,i)=>{
    const b=btn(choices,'street','',button=>{
     if(samples[round][0]!==k){message(L('窗格和陽臺對不上，再比一比。',"The windows and balconies don’t match. Try again."),true);return}
     button.disabled=true
     button.lastChild.textContent=L('已歸檔',"Filed")
     round++
     if(round===3){win();return}
     advance()
     message(L('找到原來的街道了。看看下一張。',"A match. Try the next detail."))
    })
    photo(b,k)
    el(b,'span','label',L('街景  0',"Street  0")+(i+1))
   })
   message(L('留意窗花、花盆和冷氣機的位置。',"Compare the grilles, plants and air conditioners."))
  },
  resin(){
   prompt(L('透光的痕跡',"Traces of Light"),L('點斜鏡轉向，讓同一道光穿過三枚白色印記，將它們染紅。',"Turn the mirrors so one beam passes through all three white marks."),L('從左下的光源沿光線走。第一道光要往上，再依次往右、往下和往右。',"From the lower left, direct the beam up, right, down, then right."))
   const board=el(stage,'div','lens')
   photo(board,42)
   const mirrors=[[1,3,true],[1,0,true],[4,0,true],[4,2,false]]
   const targets=[[1,2],[3,0],[6,2]]
   const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
   svg.setAttribute('viewBox','0 0 700 400')
   svg.setAttribute('aria-hidden','true')
   board.append(svg)
   const place=(item,x,y)=>Object.assign(item.style,{left:(x+.5)*100/7+'%',top:(y+.5)*25+'%'})
   place(el(board,'span','source','▶'),0,3)
   for(const t of targets){
    t[2]=el(board,'span','dot')
    place(t[2],t[0],t[1])
   }
   let turns=0
   mirrors.forEach((m,i)=>{
    m[3]=btn(board,'mirror','',()=>{
     m[2]=!m[2]
     turns++
     cast()
    },L('轉動第 ',"Turn mirror ")+(i+1)+L(' 面鏡'," "))
    place(m[3],m[0],m[1])
   })
   function cast(){
    let x=0,y=3,dx=1,dy=0,n=0,points='50,350',hits=0
    for(const m of mirrors){
     m[3].classList.toggle('rp-reverse',m[2])
     m[3].classList.remove('rp-lit')
    }
    for(const t of targets)t[2].classList.remove('rp-lit')
    while(n++<50){
     x+=dx;y+=dy
     points+=' '+(100*x+50)+','+(100*y+50)
     if(x<0||y<0||x>=7||y>=4)break
     const t=targets.find(a=>a[0]===x&&a[1]===y)
     if(t&&!t[2].classList.contains('rp-lit')){hits++;t[2].classList.add('rp-lit')}
     const m=mirrors.find(a=>a[0]===x&&a[1]===y)
     if(m){
      m[3].classList.add('rp-lit')
      const s=m[2]?1:-1
      ;[dx,dy]=[dy*s,dx*s]
     }
    }
    svg.innerHTML='<polyline fill="none" stroke="#ff7c35" opacity=".38" stroke-width="18" points="'+points+'"/><polyline fill="none" stroke="#ffe08a" stroke-width="5" points="'+points+'"/>'
    meter(hits,3)
    message(turns?(EN?'Marks lit · '+hits+' / 3. Turn a mirror in the beam.':L('已照亮 ',"Lit ")+hits+L(' 枚印記。轉動光線經過的斜鏡。'," marks. Turn a mirror in the beam.")):L('光從左下角出發。亮邊標示光線經過的鏡。',"Light starts at the lower left. Look for mirrors with bright edges."))
    if(hits===3)win()
   }
   cast()
  },
  spring(){
   const art=[
    [35,L('紙鶴',"Paper crane"),.57,.80,.14,.14,L('紅色簾幕之間，礁石上坐着一隻紙鶴。',"Look on the rock between the red curtains.")],
    [37,L('喜鵲',"Magpie"),.33,.24,.23,.14,L('細看右邊藍天裡銜着綠枝的黑白身影。',"Find the black and white bird in the blue sky on the right.")],
    [36,L('骨架',"Skeleton"),.55,.63,.16,.23,L('中間畫面下方有一副站立着的鳥骨。',"Look near the bottom of the middle print.")]
   ]
   const found=new Set()
   const sequence=[1,2,0]
   prompt(L('飛行留下了甚麼',"Traces of Flight"),L('依照下方線索，在三幅版畫上點出指定的物件。',"Follow the clues below to find an object in each print."),()=>art[sequence[found.size]][6])
   const prints=el(stage,'div','prints')
   function clue(){
    meter(found.size,3)
    message(L('尋找  ',"Find  ")+[L('銜來春天的喜鵲',"the magpie carrying a sprig of spring"),L('羽化後留下的骨架',"the skeleton left behind"),L('停在海上的紙鶴',"the paper crane at sea")][found.size])
   }
   for(const i of [0,2,1]){
    const [k,name,x,y,rx,ry]=art[i]
    const frame=el(prints,'div','print')
    photo(frame,k)
    const hit=(ok)=>{
     if(ok&&sequence[found.size]===i){
      found.add(i)
      frame.classList.add('rp-collected')
      const pin=el(frame,'span','pin',name)
      Object.assign(pin.style,{top:100*y+'%',left:100*x+'%'})
      if(found.size===3)win()
      else clue()
     }else{
      message(L('找找「',"Look for “")+art[sequence[found.size]][1]+L('」在哪裡。點提示可看線索。',"”. Try Hint for a clue."),true)
     }
    }
    // A coarse keyboard/touch grid and exact pointer coordinates are both
    // accepted. Targets crossing cell boundaries remain easy to select.
    const grid=el(frame,'div','sectors')
    for(let p=0;p<9;p++)btn(grid,'sector','',(_,e)=>{
     const rect=frame.getBoundingClientRect()
     const u=e.detail?(e.clientX-rect.left)/rect.width:(p%3+.5)/3
     const v=e.detail?(e.clientY-rect.top)/rect.height:(Math.floor(p/3)+.5)/3
     hit(Math.abs(x-u)<=Math.max(rx,e.detail?0:.17)&&Math.abs(y-v)<=Math.max(ry,e.detail?0:.17))
    },L('版畫 ',"Print ")+([0,2,1].indexOf(i)+1)+L(' 的第 '," row ")+(Math.floor(p/3)+1)+L(' 排第 '," column ")+(p%3+1)+L(' 格'," "))
   }
   clue()
  },
  iron(){
   prompt(L('沒有門牌的信',"Unaddressed Letters"),L('沿小徑點選相鄰的亮格，拾回三封信，送到右下角的出口。',"Move to adjacent lit tiles. Collect three letters and reach the exit at the bottom right."),L('從左下角往上走，在上排中央沿小徑來回一次，再往右上。',"Go up the left edge. From the top centre, go down and back up before turning right."))
   const board=el(stage,'div','lane')
   photo(board,'outside')
   const floor=el(board,'div','path')
   const envelopes=new Set([0,4,12])
   const cells=new Map()
   let pos=10
   const adjacent=n=>Math.abs(n%5-pos%5)+Math.abs(Math.floor(n/5)-Math.floor(pos/5))===1
   function draw(){
    for(const [n,b] of cells){
     const parcel=envelopes.has(n)
     const current=pos===n
     b.disabled=!adjacent(n)
     b.classList.toggle('rp-mail',parcel)
     b.classList.toggle('rp-here',current)
     b.classList.toggle('rp-exit',n===14)
     b.setAttribute('aria-label',L('第 ',"Row ")+(Math.floor(n/5)+1)+L(' 排第 '," column ")+(n%5+1)+L(' 格'," ")+(current?L(' 你的位置'," You"):parcel?L(' 信件'," Letter"):n===14?L(' 出口'," Exit"):''))
     b.textContent=current?'◆':n===14?L('出口',"Exit"):''
     if(parcel)el(b,'span','letter')
    }
    meter(3-envelopes.size,3)
   }
   for(let n=0;n<15;n++){
    if(n===6||n===8){el(floor,'div','wall');continue}
    const cell=btn(floor,'step','',()=>{
     if(!adjacent(n))return
     if(n===14&&envelopes.size){
      message(EN?'Letters still in the old city · '+envelopes.size:L('還有 ',"Remaining ")+envelopes.size+L(' 封信遺落在舊城裡。'," letters in the old city."),true);return
     }
     pos=n
     if(envelopes.delete(n))message(L('拾回一封信。',"One letter found."))
     if(!envelopes.size)message(L('三封信都在了，往右下角走。',"All three found. Head to the bottom right."))
     draw()
     if(n===14)win()
    })
    cell.dataset.cell=n
    cells.set(n,cell)
   }
   draw()
   message(L('◆ 是你的位置。找出藏在老街的信。',"◆ marks your position. Look for letters in the old streets."))
  },
  past(){
   prompt(L('兩座香港',"Two Hong Kongs"),L('上排翻一幅手稿，下排翻一張影像，配對相近的城市風景。',"Pair a sketch from the top row with a similar scene below."),L('對照渡輪和港口、市場和商店、密集的樓房和城市。',"Pair ferry with pier, market with shops, and buildings with towers."))
   // Pair by theme, not by presumed geographic identity.
   const cards=[
    [0,L('渡輪',"Ferry"),16,.337,.333,.105,.103],
    [1,L('街市',"Market"),16,.576,.378,.102,.102],
    [2,L('樓群',"Buildings"),16,.828,.673,.119,.115],
    [2,L('高樓',"Towers"),13,.252,.244,.196,.198],
    [0,L('碼頭',"Pier"),13,.539,.244,.196,.198],
    [1,L('商舖',"Shops"),13,.016,.495,.196,.198]
   ]
   let open=[],pairs=0
   const grid=el(stage,'div','deck')
   function flip(card,visible){
    card.classList.toggle('rp-flip',visible)
    card.setAttribute('aria-pressed',String(visible))
    card.setAttribute('aria-label',visible?card.dataset.label:card.firstChild.textContent)
   }
   for(const [index,[match,label,...area]] of cards.entries()){
    const row=index<3?0:1
    const b=btn(grid,'card','',card=>{
     if(open.length===2){open.forEach(c=>flip(c,false));open=[]}
     if(open[0]===card){flip(card,false);open=[];return}
     if(open.length&&+open[0].dataset.row===row){
      flip(open[0],false);open=[]
     }
     flip(card,true)
     open.push(card)
     if(open.length===1){message(row?L('翻一幅手稿來比對。',"Turn over a sketch."):L('翻一張影像來比對。',"Turn over a photo."));return}
     if(open[0].dataset.pair!==open[1].dataset.pair){
      message(L('這兩幅描繪不同的風景。點一張牌再試。',"Different scenes. Pick a card to try again."),true);return
     }
     for(const c of open)c.disabled=true
     open=[]
     meter(++pairs,3)
     message(L('兩個時空裡，可以認出相似的地方。',"A familiar place across two moments in time."))
     if(pairs===3)win()
    })
    b.dataset.pair=match
    b.dataset.row=row
    b.dataset.label=label
    el(b,'span','back',(row?L('影像',"Photo"):L('手稿',"Sketch"))+'   0'+(index%3+1))
    const face=el(b,'span','face')
    crop(face,...area)
    el(face,'span','caption',label)
    flip(b,false)
   }
   meter(0,3)
   message(L('記住翻過的畫面。',"Remember the cards you turn over."))
  },
  time(){
   prompt(L('同一刻的城市',"A City in Sync"),L('分別暫停兩段影像，點箭頭微調至同一格。',"Pause each film, then use the arrows to match their frame numbers."),L('兩條時間軸都暫停後，可拉動滑桿或點左右箭頭，讓格數相同。',"Pause both films. Drag either slider until the frame numbers match."))
   const f=FOOTAGE
   const source=new Image()
   source.src=f.src
   const pair=el(stage,'div','pair')
   const tracks=[]
   const length=48
   const still=matchMedia('(prefers-reduced-motion: reduce)').matches
   count.textContent='01 × 02'
   function check(){
    if(tracks.some(t=>t.live)){message(L('影像可以分開暫停，也可以拖動時間軸。',"Pause each film separately or drag the sliders."));return}
    const d=Math.abs(tracks[0].i-tracks[1].i)
    if(!d){win();return}
    message(EN?'Frame gap · '+d+'. Adjust either timeline.':L('相差 ',"Gap ")+d+L(' 格。調整其中一條時間軸。'," frames. Adjust either timeline."),true)
   }
   for(let i=0;i<2;i++){
    const panel=el(pair,'div','reel')
    const tag=el(panel,'div','reelTag')
    el(tag,'span','speed',i?L('乙  × 0.5',"B  × 0.5"):L('甲  × 1',"A  × 1"))
    const clock=el(tag,'span','frame')
    const canvas=el(panel,'canvas','film')
    canvas.width=f.w;canvas.height=f.h
    const ctx=canvas.getContext('2d')
    const seek=el(panel,'input','seek')
    seek.type='range';seek.min=0;seek.max=length-1
    seek.setAttribute('aria-label',(i?L('乙',"B"):L('甲',"A"))+L(' 時間軸'," timeline"))
    const t={i:i?26:0,live:!still}
    tracks.push(t)
    const controls=el(panel,'div','transport')
    const nudge=delta=>{t.live=false;t.i=(length+t.i+delta)%length;paint();check()}
    btn(controls,'jog','◀',()=>nudge(-1),L('上一格',"Previous frame"))
    const pause=btn(controls,'pause',L('暫停',"Pause"),()=>{t.live=!t.live;paint();check()})
    btn(controls,'jog','▶',()=>nudge(1),L('下一格',"Next frame"))
    seek.oninput=()=>{if(disposed||solved)return;t.i=+seek.value;nudge(0)}
    function paint(){
     const frame=t.i+80
     if(source.naturalWidth)ctx.drawImage(source,frame%f.columns*f.w,Math.floor(frame/f.columns)*2*f.h,f.w,f.h,0,0,f.w,f.h)
     clock.textContent=String(t.i+1).padStart(2,'0')+' / '+length
     seek.value=t.i
     pause.textContent=t.live?L('暫停',"Pause"):L('播放',"Play")
    }
    source.addEventListener('load',paint,{once:true})
    timer(()=>{if(t.live){t.i=(t.i+1)%length;paint()}},(i?2000:1000)/f.fps)
    paint()
   }
   check()
  },
  paper(){
   let selected=null,moves=0
   const tiles=[2,4,5,1,3,0]
   prompt(L('縫合昨天',"Stitching Yesterday"),L('點選兩片互換位置，把六張碎片縫回同一幅童年拼貼。',"Swap two pieces at a time to restore the childhood collage."),()=>{
    const bad=tiles.findIndex((v,i)=>v!==i)
    return L('先交換第 ',"Swap pieces ")+(bad+1)+L(' 和第 '," and ")+(tiles.indexOf(bad)+1)+L(' 片。由左至右，先數上排。'," first. Count from the top left.")
   })
   const art=el(stage,'div','textile')
   const grid=el(art,'div','quilt')
   const original=photo(art,'deer',L('原來的拼貼',"Original collage"))
   original.hidden=true
   btn(stage,'switch',L('查看原圖',"Show original"),b=>{
    original.hidden=!original.hidden
    grid.hidden=!original.hidden
    b.textContent=original.hidden?L('查看原圖',"Show original"):L('返回拼貼',"Back to collage")
   })
   function draw(){
    const right=tiles.filter((v,i)=>v===i).length
    meter(right,tiles.length)
    Array.from(grid.children).forEach((b,i)=>{
     const v=tiles[i]
     b.replaceChildren()
     b.setAttribute('aria-pressed',String(i===selected))
     crop(b,'deer',(v%3)/3,Math.floor(v/3)/2,1/3,1/2)
     el(b,'span','patchNo',i+1)
    })
    if(right===tiles.length)win()
    else message(selected!==null?L('點另一片互換，或再點一次取消。',"Choose another piece to swap, or select again to cancel."):L('已縫合 ',"In place ")+right+L(' 片　／　交換 ',"  / Swaps ")+moves+L(' 次'," "))
   }
   tiles.forEach((v,i)=>btn(grid,'patch','',()=>{
    if(selected===null)selected=i
    else{
     if(selected!==i){
      ;[tiles[selected],tiles[i]]=[tiles[i],tiles[selected]]
      moves++
     }
     selected=null
    }
    draw()
   },L('碎片 ',"Piece ")+(i+1)))
   draw()
  }
 }
 reset()
 return ()=>{disposed=true;clear();root.remove()}
}

;
/* The last eight stations become a freely navigable harbour. Scenery is
   generated locally, with the exhibition photos sampled onto the towers. */
function mountCity(host){
 const root=document.createElement('div')
 root.className='ct-root'
 root.innerHTML=EN?`
   <canvas class="ct-view" tabindex="0" aria-label="City of Memory. Drag to turn, scroll to zoom or use WASD to move."></canvas>
   <div class="ct-info"><div class="ct-kicker">08 / 08 ◆ All restored</div><b>City of Memory</b><div class="ct-line"></div></div>
   <div class="ct-bar">
     <div class="ct-tour">
       <button aria-label="Previous view" class="ct-prev">◀</button>
       <button class="ct-focus" title="Return to panorama">Harbour</button>
       <button aria-label="Next view" class="ct-next">▶</button>
     </div>
     <div class="ct-hints"><span>WASD to move · Drag to turn · Scroll to zoom</span><span>Drag to turn · Pinch to zoom · Arrows to tour</span></div>
     <button class="ct-snap"><svg width="20" height="16" viewBox="0 0 20 16" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path fill-rule="evenodd" d="M2 3h4V1h8v2h4v2h2v9h-2v2H2v-2H0V5h2zM6 7v5h2v2h4v-2h2V7h-2V5H8v2zM9 8h2v3H9zM16 5h2v2h-2z"/></svg>Save photo</button>
   </div><div class="ct-msg" role="status"></div>`:`
   <canvas class="ct-view" tabindex="0" aria-label="記憶之城，可拖曳轉向、滾輪縮放及 WASD 移動"></canvas>
   <div class="ct-info"><div class="ct-kicker">08 / 08　◆　修復完成</div><b>記憶之城</b><div class="ct-line"></div></div>
   <div class="ct-bar">
     <div class="ct-tour">
       <button aria-label="上一個觀景點" class="ct-prev">◀</button>
       <button class="ct-focus" title="回到全景">海港全景</button>
       <button aria-label="下一個觀景點" class="ct-next">▶</button>
     </div>
     <div class="ct-hints"><span>WASD 移動　／　拖曳轉向　／　滾輪縮放</span><span>拖曳轉向　·　雙指縮放　·　按箭頭遊覽</span></div>
     <button class="ct-snap"><svg width="20" height="16" viewBox="0 0 20 16" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path fill-rule="evenodd" d="M2 3h4V1h8v2h4v2h2v9h-2v2H2v-2H0V5h2zM6 7v5h2v2h4v-2h2V7h-2V5H8v2zM9 8h2v3H9zM16 5h2v2h-2z"/></svg>下載紀念照</button>
   </div><div class="ct-msg" role="status"></div>`
 host.prepend(root)
 const find=s=>root.querySelector('.ct-'+s),canvas=find('view'),notice=find('msg')
 const gl=canvas.getContext('webgl2',{antialias:false,alpha:false,preserveDrawingBuffer:true})
 if(!gl)return cityAlbum(root,find,canvas)
 const {sin,cos,PI,max,min,round,floor,hypot}=Math,tau=PI*2
 const clamp=(x,l,h)=>min(h,max(l,x))
 let seed=21120617
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const choose=a=>a[floor(rand()*a.length)]
 const tint=(hex,k=1)=>[hex>>16,(hex>>8)&255,hex&255].map(c=>min(255,c*k))
 const palette=[0x94eaea,0xff7961,0x79bcff,0xffc750,0xf79fc0,0xe4dc90,0x81e9c2,0xffac6a]
 for(const col of palette){const n=document.createElement('span');n.style.background='#'+col.toString(16);find('line').append(n)}
 let live=true,frame,timer
 const events=new AbortController(),on=(target,what,fn,opts={})=>target.addEventListener(what,fn,{...opts,signal:events.signal})
 const assets=[],programs=[]
 function program(vert,frag){
  const obj=gl.createProgram()
  for(const [type,src] of [[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,frag]]){
   const s=gl.createShader(type)
   gl.shaderSource(s,'#version 300 es\nprecision highp float;precision highp int;\n'+src)
   gl.compileShader(s)
   if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
   gl.attachShader(obj,s);gl.deleteShader(s)
  }
  gl.linkProgram(obj);if(!gl.getProgramParameter(obj,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(obj))
  programs.push(obj)
  const u={}
  for(let i=0;i<gl.getProgramParameter(obj,gl.ACTIVE_UNIFORMS);i++){
   const key=gl.getActiveUniform(obj,i).name
   u[key]=gl.getUniformLocation(obj,key)
  }
  return {obj,u}
 }
 const full=`
 out vec2 uv;
 void main(){
  uv=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);
  gl_Position=vec4(uv*2.-1.,0.,1.);
 }`
 const uniforms=`
 uniform mat3 camera;
 uniform vec3 eye;
 uniform vec2 resolution;
 uniform float focal,t;`
 const world=program(uniforms+`
 layout(location=0) in vec3 xyz;
 layout(location=1) in vec3 rgb;
 layout(location=2) in float width;
 layout(location=3) in float motion;
 uniform float mirror;
 out vec3 color;
 out float bright;
 void main(){
  vec3 p=xyz;
  vec3 col=rgb/255.;
  if(motion==1.)p.x+=mod(19.+t*2.3,52.)-26.;
  if(motion==2.){
   float a=t*.24;
   p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz;
  }
  if(motion==3.)p.y+=.25*sin(t*.83+p.x*2.);
  if(motion==4.){
   p.y=.4+mod(t*.28+p.y,16.);
   p.x+=sin(t*.5+p.y)*.6;
   col*=.74+.26*cos(p.y*2.2+t);
  }
  if(motion==5.)col*=.79+.21*sin(t*3.+p.x+p.z);
  p.y*=mirror;
  vec3 v=(p-eye)*camera;
  float z=v.z;
  gl_Position=vec4(v.xy*2.*focal/resolution,z*1.001-.32,z);
  gl_PointSize=clamp(focal*width/max(z,.3),1.,90.);
  bright=smoothstep(.5,1.,max(max(col.r,col.g),col.b));
  float fog=1.-exp(-.022*max(0.,z-21.)-.012*max(length(xyz.xz)-20.,0.));
  color=mix(col,vec3(.19,.205,.36),min(.96,fog)*(.99-.12*bright));
 }`,`
 in vec3 color;
 in float bright;
 uniform int mode;
 out vec4 rgba;
 void main(){
  float a=1.;
  if(mode!=0){
   vec2 p=gl_PointCoord*2.-1.;
   float rr=dot(p,p);
   if(mode==1){
    if(rr>1.06)discard;
    a=1.-.22*rr;
   }else a=exp(-rr*4.6);
  }
  rgba=vec4(color*a,1.);
 }`)
 const atmosphere=program(full,uniforms+`
 in vec2 uv;
 uniform sampler2D reflection;
 out vec4 rgba;
 float hash(vec2 q){
   vec3 p=fract(vec3(q.xyx)*vec3(.1031,.1030,.0973));
   p+=dot(p,p.yzx+33.33);
   return fract((p.x+p.y)*p.z);
 }
 void main(){
   vec3 ray=normalize(camera*vec3((uv-.5)*resolution/focal,1.));
   vec3 col;
   float noise=hash(floor(gl_FragCoord.xy));
   float y=ray.y;
   if(y>0.){
     float sky=floor(19.*clamp(y*3.9,0.,1.))/19.;
     col=mix(vec3(.49,.34,.48),vec3(.037,.063,.174),sqrt(sky));
     vec2 st=vec2(atan(ray.x,ray.z),ray.y)*500.;
     float spark=hash(floor(st));
     col+=step(.9983,spark)*(.55+.45*sin(spark*84000.+t*1.4))*vec3(.75,.94,1.);
     float moon=length(ray-normalize(vec3(.172,.091,-1.)));
     col+=vec3(.73,.44,.24)*(.26*exp(-9.*moon)+.37*exp(-250.*moon*moon));
     if(moon<.042)col=mix(vec3(1.,.72,.45),vec3(1.,1.,.88),smoothstep(.047,.133,y));
     float cloud=hash(floor(st*vec2(.033,.31)+t*.035));
     col+=vec3(.115,.075,.105)*step(.8,cloud)*(1.-smoothstep(.01,.14,y));
   }else{
     vec2 sea=eye.xz-ray.xz*eye.y/min(y,-.0005);
     vec2 q=floor(sea*vec2(1.3,9.)+vec2(sin(t*1.2),t*.6));
     float wave=hash(q);
     float swell=sin(sea.y*6.3+t+wave*3.);
     float rip=hash(floor(gl_FragCoord.xy*vec2(.05,.5))+floor(t*4.))-.5;
     vec2 w=uv+vec2((wave-.5)*.015+.006*swell,.008*rip+.007*swell);
     vec3 refl=texture(reflection,w).rgb;
     col=mix(vec3(.015,.064,.118),vec3(.14,.20,.31),exp(y*5.2));
     col+=refl*vec3(.51,.61,.67)*(.43+.57*wave);
     col+=vec3(.12,.21,.29)*step(.956,wave)*(.65+.35*swell);
   }
   rgba=vec4(col+.016*(noise-.5),1.);
 }`)
 const post=program(full,`
 in vec2 uv;
 uniform sampler2D frame;
 uniform vec2 resolution;
 out vec4 rgba;
 void main(){
   vec3 col=texture(frame,uv).rgb;
   vec3 halo=vec3(0.);
   for(int i=0;i<8;i++){
    float a=float(i)*.785398;
    vec2 d=vec2(cos(a),sin(a))/resolution;
    halo+=max(texture(frame,uv+2.*d).rgb-.44,0.);
    halo+=max(texture(frame,uv+6.*d).rgb-.48,0.)*.62;
   }
   col+=halo*.063;
   col*=1.05-.44*dot(uv-.5,uv-.5);
   rgba=vec4(col,1.);
 }`)
 const faces=[],dust=[],glow=[]
 function put(list,x,y,z,col,size=0,group=0){list.push(x,y,z,col[0],col[1],col[2],size,group)}
 function pt(x,y,z,size,hex,k=1,m=0){put(dust,x,y,z,tint(hex,k),size,m)}
 function light(x,y,z,size,hex,k=.5,m=0){put(glow,x,y,z,tint(hex,k),size,m)}
 function quad(a,b,c,d,col,m=0){
   for(const p of [a,b,c,a,c,d])put(faces,p[0],p[1],p[2],col,0,m)
 }
 function box(x,y,z,w,h,d,hex,m=0,k=1){
  const l=x-w/2,r=x+w/2,b=y-h/2,t=y+h/2,f=z+d/2,s=z-d/2
  const A=[l,b,f],B=[r,b,f],C=[r,t,f],D=[l,t,f],E=[l,b,s],F=[r,b,s],G=[r,t,s],H=[l,t,s]
  quad(A,B,C,D,tint(hex,k),m);quad(E,F,G,H,tint(hex,k*.72),m)
  quad(E,A,D,H,tint(hex,k*.84),m);quad(B,F,G,C,tint(hex,k*.56),m)
  quad(D,C,G,H,tint(hex,k*1.21),m)
  if(b>.04)quad(A,B,F,E,tint(hex,k*.31),m)
 }
 function line(a,b,c,sz=.065,m=0,gap=.75){
  const [x,y,z]=a,[dx,dy,dz]=[b[0]-x,b[1]-y,b[2]-z]
  const n=Math.ceil(hypot(dx,dy,dz)/(sz*gap))
  for(let i=0;i<=n;i++)pt(x+dx*i/n,y+dy*i/n,z+dz*i/n,sz,c,1,m)
 }
 function arc(x,y,z,r,c,start=0,len=tau,m=0,slope=0){
   const n=Math.ceil(r*len*18)
   for(let i=0;i<n;i++){
     const a=start+len*i/n
     pt(x+r*cos(a),y+slope*sin(a),z+r*sin(a),.09,c,.9,m)
   }
 }
 function lamp(x,y,z,hex=0xffbd6a,sz=.15,m=0){
  pt(x,y,z,sz,hex,1,m);light(x,y,z,sz*11,hex,.44,m)
 }
 // The outer district recedes in layers so even the far silhouettes have parallax.
 const shades=[0x23334e,0x1b3050,0x1b4458,0x242f48,0x283357,0x212440,0x314455]
 const lights=[0xffcd81,0x92ebe9,0xa3c4ff,0xffb388,0xff9488]
 function building(x,z,w,h,d,far=false){
  const shade=choose(shades),colour=choose(lights),spacing=far?.69:.54,top=h+.12
  box(x,h/2,z,w,h,d,shade)
  box(x,top-.1,z,w+.12,.18,d+.12,0x344a69)
  if(rand()<.72)box(x-.15,h+.26,z,w*.53,.58,d*.67,0x223650)
  if(rand()<.4){
   box(x,h+.93,z,.075,1.78,.075,0x3c5071)
   lamp(x,h+1.8,z,0xff8064,.1)
  }
  for(let face=0;face<4;face++){
   if(far&&((face===0&&z>0)||(face===1&&x>0)||(face===2&&z<0)||(face===3&&x<0)))continue
   const a=face*PI*.5,u=cos(a),v=sin(a),num=floor((face%2?d:w)/spacing),offset=(face%2?w:d)*.5+.025
   for(let j=0;j<num;j++)for(let y=.76;y<h-.16;y+=spacing){
    if(rand()<.46)continue
    const slot=spacing*(j-(num-1)*.5),dx=x+u*slot+v*offset,dz=z-v*slot+u*offset
    const val=rand(),col=val<.18?choose(lights):colour
    if(far)pt(dx,y,dz,.26,col,.22+.43*val)
    else {
      const w=.27,b=.11,loc=(p,q)=>[dx+u*p,y+q,dz-v*p]
      quad(loc(-w*.5,-b),loc(w*.5,-b),loc(w*.5,b),loc(-w*.5,b),tint(col,.18+.82*val))
    }
   }
  }
 }
 for(let i=0;i<64;i++){
  const a=i*tau/64,r=35+rand()*15
  building(sin(a)*r,cos(a)*r,2.45+rand()*2,4+rand()*11,2.4+rand()*2,true)
 }
 for(let i=0;i<35;i++){
  const a=i*tau/35,r=24+rand()*5
  if(cos(a)>.26)continue
  building(sin(a)*r,cos(a)*r,2.4+rand()*1.6,5.5+rand()*8,2.1+rand()*2,true)
 }
 function deck(x,z,w,d){
  box(x,.285,z,w,.57,d,0x253749)
  box(x,.32,z,w+.04,.065,d+.04,0x87c2b4)
  box(x,.585,z,w+.16,.14,d+.16,0x405871)
  for(let i=0;i<w*d*9;i++){
   const X=x+(rand()-.5)*w,Z=z+(rand()-.5)*d
   pt(X,.666,Z,.074,choose([0x597887,0x314663,0x344a5e]),rand()*.4+.8)
  }
  for(let i=0;i<w-1;i+=1.2)lamp(x-w*.5+.45+i,.44,z+d*.5+.08,0xffb96c,.094)
 }
 function tree(x,z,s,coral){
  box(x,.65+s*.45,z,.125,s,.125,0x322938)
  const color=coral?[0xff7e82,0xe99591,0x843963,0xd85078]:[0x2e8085,0x3aa290,0x75cea5,0x115668]
  for(let b=0;b<4;b++){
   const a=b*2,dx=sin(a)*.34*s,dz=cos(a)*.34*s,y=.64+(b===0?1.36:.81+rand()*.32)*s
   line([x,.66+s*.56,z],[x+dx,y,z+dz],0x3e2d43,.089)
   for(let i=0;i<125;i++){
    const p=rand()*tau,v=rand()*2-1,r=.5*s*Math.sqrt(1-v*v)
    pt(x+dx+r*sin(p),y+v*.31*s,z+dz+r*cos(p),.14,choose(color),.67+.25*v+rand()*.18)
   }
  }
 }
 // A lit pier, trees and glints on the paving around every projection.
 const panels=[
  // Title, source, centre X, Z, roof height, screen width, aspect, yaw
  [L('歸檔',"Filing Away"),27,-8.68,3.5,8.05,5.22,1.5,.18],
  [L('熱像檔案',"Thermal Image Archive"),20,-15.64,-1.8,10.7,5.46,1.78,.44],
  [L('空間之間',"Between Spaces"),'inside',-10.6,-10.4,13.28,3.37,.666,.28],
  [L('含春入故簷',"Spring Beneath Old Eaves"),37,-4.54,-6.36,10.94,3.04,.56,.28],
  [L('過去即未來',"The Past Is the Future"),15,4.94,-6.86,9.4,4.76,1.5,-.08],
  ['Time after time',17,11.2,-10.9,13.05,5.2,1.55,-.27],
  [L('一紙昨日夢',"Yesterday’s Paper Dream"),'deer',8.3,3.8,7.46,4.84,1.333,-.18],
  [L('生死為鄰 #2',"Life and Death, Side by Side #2"),42,15.67,-1.45,10.6,5.48,1.5,-.44]
 ]
 const placards=[]
 for(const [i,[name,key,x,z,h,w,aspect,yaw]] of panels.entries()){
   const color=palette[i],d=3.38,H=w/aspect,y=h-H*.5-.21
   deck(x,z,w+1.14,d+2.24)
   building(x,z,w-.39,h,d)
   const U=cos(yaw),V=sin(yaw)
   const X=x+.35*V,Z=z+d*.5+.2+.42*Math.abs(w*V),surface=(u,v,n=0)=>[X+U*u+V*n,y+v,Z-V*u+U*n]
   placards.push({key,w,H,surface,yaw,name,X,y,Z})
   for(let j=0;j<2;j++){
     let l=w*.5+.13-j*.11,t=H*.5+.13-j*.11
     quad(surface(-l,-t,j*.01),surface(l,-t,j*.01),surface(l,t,j*.01),surface(-l,t,j*.01),tint(j?0x162438:color,j?1:.78))
   }
   for(const s of [-1,1]){
     line(surface(-w*.5,H*.5*s,.02),surface(w*.5,H*.5*s,.02),color,.073)
     box(x+s*(w*.5-.25),h*.5,z+d*.5+.046,.088,h,.092,0x527389)
     box(x+s*(w*.5-.25),h+.17,z,.15,.34,d+.12,color)
     for(let j=0;j<4;j++)lamp(...surface(s*(w*.5+.086),H*.5-j*.17,.06),color,.065)
     tree(x+s*(w*.5-.32),z+d*.5+.72,.76+rand()*.42,i%2===0)
   }
   for(let j=0;j<w-.85;j+=.64)box(x-w*.5+.54+j,1.43,z+d*.5+.085,.44,1.38,.1,color,0,.55+rand()*.4)
   box(x,2.18,z+d*.5+.16,w-.18,.17,.42,0x172943)
   box(x,2.09,z+d*.5+.36,w-.28,.04,.08,color)
   light(X,y,Z+.33,w*1.9,color,.14)
 }
 // The archive lighthouse is transparent between its ribs. Four crown
 // rings revolve above the chequered roof like the rotating exhibition tower.
 deck(0,0,7.45,7.66)
 for(let i=0;i<4;i++){
  const w=6.78-i*.68,y=1.09+i*.63
  box(0,y,0,w,.72,w,0x1b3448)
  box(0,y+.3,0,w+.15,.12,w+.15,i%2?0x86d8cc:0xf1b66f)
  for(let j=0;j<12;j++)box((j-5.5)*w/12,y,0,.084,.54,w+.08,0x314d62)
 }
 box(0,6.44,0,2.18,8.46,2.18,0x0e273c)
 for(let j=0;j<4;j++){
  const a=j*PI/2,u=cos(a),v=sin(a)
  function towerPoint(x,y,z){return [x*u+z*v,y,z*u-x*v]}
  for(const s of [-1,1]){
   box(...towerPoint(1.51*s,6.7,1.51),.21,7.8,.21,0x416775)
   line(towerPoint(1.52*s,2.96,1.65),towerPoint(1.52*s,10.63,1.65),0x87f9dc,.086)
   for(let i=0;i<14;i++){
    let x=s*(1.25+.05*rand()),y=3.26+i*.51
    line(towerPoint(x,y-.18,1.38),towerPoint(x,y+.18,1.38),i%2?0x75f1e2:0xffad76,.126)
   }
   for(let k=0;k<4;k++){
    const x=1.55*s
    line(towerPoint(x,3.3+k*1.84,1.4),towerPoint(x,5.1+k*1.84,-1.4),0x416c79,.09)
   }
  }
 }
 for(let i=0;i<5;i++){
  const w=4.82-.76*i,y=10.56+i*.47
  box(0,y,0,w,.29,w,0x375674)
  box(0,y-.14,0,w+.1,.073,w+.1,i%2?0x7de9dc:0xffcb7a)
  for(const s of [-1,1])lamp(s*w*.5,y,w*.5,0xffcd75,.16)
 }
 box(0,13.28,0,.32,2.25,.32,0x74e8d2)
 for(let j=0;j<3;j++)for(let i=0;i<8;i++){
  arc(0,9.8+j*1.09,0,3.65-j*.38,j%2?0xffd37f:0x8ce3d8,i*PI/4,.58,2,(j-1)*.56)
 }
 for(let i=0;i<3;i++){
  const a=i*tau/3
  lamp(3.65*cos(a),9.8-.56*sin(a),3.65*sin(a),0xffc874,.19,2)
 }
 lamp(0,14.5,0,0xffeb9c,.39,5)
 arc(0,14.5,0,.82,0xffcf87,0,tau,2,.33)
 for(const s of [-1,1]){
  tree(2.82*s,2.76,1.34,true)
  tree(2.85*s,-2.77,1.27,false)
  deck(s*5.08,1.7,2.9,1.28)
  deck(s*12.2,.69,5.04,1.24)
  for(let j=0;j<3;j++){
   const x=s*(17.4+j*3),z=4.12+rand()*2.25
   deck(x,z,3.68,4.8)
   building(x,z,3,2.54+rand()*4.5,2.1)
   tree(x-.6,z+1.7,1.14,true)
  }
 }
 // Cut the four large characters into a point grid rather than a HUD label.
 const type=document.createElement('canvas')
 type.width=40;type.height=160
 const pen=type.getContext('2d')
 pen.fillStyle='white';pen.font='bold 34px "Microsoft JhengHei", sans-serif'
 pen.textBaseline='middle';pen.textAlign='center'
 ;[...String.fromCodePoint(0x8fa8,0x8a8d,0x91cd,0x5851)].forEach((ch,i)=>pen.fillText(ch,20,20+40*i))
 const alpha=pen.getImageData(0,0,40,160).data
 for(let j=0;j<4;j++){
   const a=j*PI*.5,dx=cos(a),dz=sin(a)
   for(let i=0;i<160*40;i++)if(alpha[4*i+3]>110){
    const u=(i%40-20)*.041
    pt(dx*u+dz*1.14,10.1-floor(i/40)*.041,dx*1.14-dz*u,.054,i<3200?0xffd98c:0x91eed7)
   }
 }
 // The double-decker runs along a separate, elevated viaduct.
 const railZ=9.34
 box(0,1.25,railZ,56,.36,1.28,0x2c4360)
 for(let s of [-1,1]){
  box(0,1.24,railZ+s*.655,56,.055,.02,0xc78968)
  box(0,1.49,railZ+s*.35,56,.08,.069,0x588093)
 }
 for(let j=-6;j<=6;j++){
  const x=j*4.45
  box(x,.59,railZ,.49,1.21,.86,0x253d55)
  box(x,1.71,railZ-.57,.065,3.96,.065,0x466078)
  box(x,3.68,railZ-.29,.07,.054,.77,0x6c8190)
  lamp(x,1.29,railZ+.69,0xffb262,.093)
 }
 line([-26.68,3.68,railZ],[26.68,3.68,railZ],0x52728a,.043)
 function tram(x,y,z,w,h,d,c){box(x,1.62+y,railZ+z,w,h,d,c,1)}
 tram(0,.88,0,3.25,1.72,.86,0xcd4938)
 tram(0,1.77,0,3.35,.13,.96,0xffbb75)
 tram(0,.86,0,3.32,.16,.91,0xffdf92)
 tram(0,.14,0,3.36,.14,.89,0x132534)
 tram(0,1.917,0,.08,.26,.08,0x84a2ac)
 for(let j=0;j<8;j++)for(let i=0;i<2;i++)tram((j-3.5)*.396,.55+.76*i,0,.298,.408,.899,choose([0xffc975,0xffe597,0xffae68]))
 for(let j=0;j<2;j++)tram(0,.55+j*.76,0,3.28,.428,.59,0xffcc84)
 for(let s of [-1,1])lamp(1.67,1.912,railZ+.27*s,0xffe093,.15,1)
 light(0,2.82,railZ+.72,4.77,0xffb160,.27,1)
 // Suspended lanterns, and floating pinpricks from the point cloud.
 for(let j=0;j<43;j++){
   const x=rand()*46-23,y=1.8+rand()*14.9,z=-16+rand()*19
   if(Math.abs(x)<4.1)continue
   box(x,y,z,.19,.267,.19,0xff9d53,3)
   box(x,y+.155,z,.209,.047,.209,0xffda77,3)
   box(x,y-.21,z,.033,.135,.033,0xcc5847,3)
   light(x,y,z+.12,1.76,0xff813a,.55,3)
 }
 for(let j=0;j<2200;j++)pt(rand()*52-26,rand()*17,rand()*30-16,.018+.028*rand(),choose([0x75a8c4,0x91e3e4,0xffcc81]),.52+rand()*.48,4)
 const layers=[]
 function layer(list,mode,primitive=gl.POINTS){
   const vao=gl.createVertexArray(),buf=gl.createBuffer()
   gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,buf)
   gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(list),gl.STATIC_DRAW)
   for(const [i,n,off] of [[0,3,0],[1,3,12],[2,1,24],[3,1,28]]){
    gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,32,off)
   }
   gl.bindVertexArray(null)
   const shape={vao,buf,mode,primitive,n:list.length/8}
   layers.push(shape)
   list.length=0
   return shape
 }
 layer(faces,0,gl.TRIANGLES)
 layer(dust,1)
 const auras=layer(glow,2)
 async function install({key,w,H,surface}){
   const im=new Image()
   im.src=media[key]
   await im.decode()
   if(!live)return
   const tex=document.createElement('canvas')
   const scale=min(w/im.naturalWidth,H/im.naturalHeight)
   const W=im.naturalWidth*scale,h=im.naturalHeight*scale
   tex.width=round(W*21);tex.height=round(h*21)
   const g=tex.getContext('2d',{willReadFrequently:true})
   g.drawImage(im,0,0,tex.width,tex.height)
   const pixels=g.getImageData(0,0,tex.width,tex.height).data,tmp=[]
   for(let j=0;j<tex.height;j++)for(let i=0;i<tex.width;i++){
    const offset=4*(j*tex.width+i),c=[pixels[offset],pixels[offset+1],pixels[offset+2]]
    const [x,y,z]=surface((i+.5-tex.width/2)/21,(tex.height/2-j-.5)/21,.041)
    put(tmp,x,y,z,c,.078)
   }
   layer(tmp,1)
 }
 for(const panel of placards)install(panel).catch(()=>{if(live)notice.textContent=L('部分影像未能顯示',"Some images could not load")})
 function target(){
  const fb=gl.createFramebuffer(),col=gl.createTexture(),depth=gl.createRenderbuffer()
  gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.bindTexture(gl.TEXTURE_2D,col)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
  for(const mode of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,mode,gl.CLAMP_TO_EDGE)
  gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,col,0)
  gl.bindRenderbuffer(gl.RENDERBUFFER,depth)
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,depth)
  let out={fb,col,depth,resize(w,h){
    gl.bindTexture(gl.TEXTURE_2D,col)
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null)
    gl.bindRenderbuffer(gl.RENDERBUFFER,depth);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,w,h)
  }}
  assets.push(out);return out
 }
 const refl=target(),scene=target()
 function size(){
  const scale=min(.78,1360/max(1,root.clientWidth),800/max(1,root.clientHeight))
  canvas.width=max(1,round(root.clientWidth*scale));canvas.height=max(1,round(root.clientHeight*scale))
  for(const o of assets)o.resize(canvas.width,canvas.height)
 }
 on(window,'resize',size);size()
 const home={a:.16,b:.246,x:0,y:5.55,z:0,d:32.7}
 const cam={...home},goal={...home},keys=new Set(),touch=new Map()
 let index=0,automatic=!matchMedia('(prefers-reduced-motion: reduce)').matches,t=0
 function tour(which){
  index=(which+9)%9
  automatic=!index&&!matchMedia('(prefers-reduced-motion: reduce)').matches
  const p=placards[index-1]
  if(p){
   Object.assign(goal,{x:p.X,y:p.y,z:p.Z,a:p.yaw,b:.09,d:max(7.1,p.H*1.67,p.w*1.72)})
   find('focus').textContent=p.name
  }else{
   Object.assign(goal,home);find('focus').textContent=L('海港全景',"Harbour")
  }
  goal.a+=tau*round((cam.a-goal.a)/tau)
 }
 on(find('prev'),'click',()=>tour(index-1));on(find('next'),'click',()=>tour(index+1))
 on(find('focus'),'click',()=>tour(0))
 function manual(){
   automatic=false
   find('focus').textContent=L('返回全景',"Panorama")
 }
 function pan(x,z){
  const s=sin(goal.a),c=cos(goal.a)
  goal.x=clamp(goal.x+c*x+s*z,-19,19)
  goal.z=clamp(goal.z-s*x+c*z,-13,13)
 }
 function advance(dt){
  const axis=(a,b)=>Number(keys.has(a))-Number(keys.has(b))
  if(automatic)goal.a=.16+.21*sin(.097*t)
  const f=dt*goal.d*.37
  pan(axis('KeyD','KeyA')*f,axis('KeyS','KeyW')*f)
  goal.a+=dt*axis('ArrowLeft','ArrowRight')
  goal.b=clamp(goal.b+.86*dt*axis('ArrowUp','ArrowDown'),.035,1.25)
  goal.d=clamp(goal.d,5.8,56)
  const s=1-Math.exp(-dt*6.9)
  for(const k in cam)cam[k]+=(goal[k]-cam[k])*s
 }
 function key(e){
  if(e.altKey||e.ctrlKey||e.metaKey)return
  if(!/^(Key[WASD]|Arrow(Left|Up|Down|Right))$/.test(e.code))return
  e.preventDefault();e.stopPropagation()
  if(e.type==='keydown'){keys.add(e.code);manual()}else keys.delete(e.code)
 }
 on(window,'keydown',key,{capture:true});on(window,'keyup',key,{capture:true})
 on(window,'blur',()=>{keys.clear();touch.clear()})
 on(canvas,'wheel',e=>{e.preventDefault();manual();goal.d=clamp(goal.d*Math.exp(e.deltaY*.00125),5.8,56)},{passive:false})
 on(canvas,'pointerdown',e=>{
  manual();canvas.setPointerCapture(e.pointerId);touch.set(e.pointerId,[e.clientX,e.clientY])
 })
 on(canvas,'pointermove',e=>{
  const old=touch.get(e.pointerId)
  if(!old)return
  const other=[...touch.values()].find(p=>p!==old)
  const x=e.clientX,y=e.clientY,dx=x-old[0],dy=y-old[1]
  if(other){
   const ratio=hypot(other[0]-old[0],other[1]-old[1])/max(1,hypot(other[0]-x,other[1]-y))
   goal.d=clamp(goal.d*ratio,5.8,56)
   pan(-dx*.008,-dy*.008)
  }else{
   goal.a-=dx*.006;goal.b=clamp(goal.b+dy*.006,.035,1.25)
  }
  touch.set(e.pointerId,[x,y])
 })
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])on(canvas,ev,e=>touch.delete(e.pointerId))
 function draw(){
  const sa=sin(cam.a),ca=cos(cam.a),sb=sin(cam.b),cb=cos(cam.b)
  const eye=[cam.x+cam.d*sa*cb,cam.y+cam.d*sb,cam.z+cam.d*ca*cb]
  const basis=[ca,0,-sa, -sa*sb,cb,-ca*sb, -sa*cb,-sb,-ca*cb]
  const W=canvas.width,H=canvas.height,F=H*min(1.09,max(.59,W/H*1.13))
  gl.viewport(0,0,W,H)
  function uniforms(p){
   const u=p.u;gl.useProgram(p.obj)
   gl.uniform2f(u.resolution,W,H);gl.uniformMatrix3fv(u.camera,false,basis)
   gl.uniform3fv(u.eye,eye);gl.uniform1f(u.t,t);gl.uniform1f(u.focal,F)
  }
  function display(layer){
   gl.bindVertexArray(layer.vao)
   gl.uniform1i(world.u.mode,layer.mode)
   gl.drawArrays(layer.primitive,0,layer.n)
  }
  function geometry(mirror){
   uniforms(world);gl.uniform1f(world.u.mirror,mirror)
   gl.enable(gl.DEPTH_TEST)
   for(const l of layers)if(l!==auras)display(l)
   gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE)
   gl.depthMask(false);display(auras);gl.depthMask(true)
   gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST)
   gl.bindVertexArray(null)
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER,refl.fb)
  gl.clearColor(.016,.045,.091,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
  geometry(-1)
  gl.bindFramebuffer(gl.FRAMEBUFFER,scene.fb)
  gl.clear(gl.DEPTH_BUFFER_BIT)
  uniforms(atmosphere);gl.bindTexture(gl.TEXTURE_2D,refl.col)
  gl.drawArrays(gl.TRIANGLES,0,3)
  geometry(1)
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.useProgram(post.obj)
  gl.uniform2f(post.u.resolution,W,H)
  gl.bindTexture(gl.TEXTURE_2D,scene.col)
  gl.drawArrays(gl.TRIANGLES,0,3)
 }
 let prev=performance.now()
 function tick(now){
  if(!live)return
  if(now-prev>26){
    const dt=min(.09,(now-prev)*.001);prev=now;t+=dt
    advance(dt);draw()
  }
  frame=requestAnimationFrame(tick)
 }
 draw();frame=requestAnimationFrame(tick)
 on(find('snap'),'click',()=>{
   draw()
   const card=document.createElement('canvas'),scale=max(1,Math.ceil(1152/max(canvas.width,canvas.height)))
   card.width=canvas.width*scale
   const W=card.width,H=canvas.height*scale,unit=max(1,round(W/620)),band=max(unit*54,68)
   card.height=H+band
   const c=card.getContext('2d');c.imageSmoothingEnabled=false
   c.drawImage(canvas,0,0,W,H)
   c.fillStyle='#0b192b';c.fillRect(0,H,W,band)
   c.fillStyle='#ffdea0';c.font='bold '+max(17,16*unit)+'px "Microsoft JhengHei",sans-serif';c.textBaseline='middle'
   c.fillText(L('辨認・重塑　／　記憶之城',"Recognition & Reconstruction  /  City of Memory"),unit*13,H+band*.51,W-165*unit)
   c.textAlign='right';c.fillStyle='#94ebd6';c.font='bold '+max(12,10*unit)+'px Consolas,monospace'
   c.fillText('ZUNYI  ◆  08 / 08',W-unit*14,H+band*.53)
   for(const [i,col] of palette.entries()){
     c.fillStyle='#'+col.toString(16);c.fillRect(floor(i*W/8),H,Math.ceil(W/8),unit*2)
   }
   card.toBlob(blob=>{
     if(!blob)return
     const url=URL.createObjectURL(blob),a=document.createElement('a')
     a.href=url;a.download=EN?'City-of-Memory-'+Date.now()+'.png':L('記憶之城-',"City of Memory-")+Date.now()+'.png';a.click()
     setTimeout(()=>URL.revokeObjectURL(url),6000)
     notice.textContent=L('紀念照已製作　◆　PNG',"Photo ready  ◆  PNG")
     clearTimeout(timer);timer=setTimeout(()=>notice.textContent='',2200)
   })
 })
 return ()=>{
   live=false;cancelAnimationFrame(frame);events.abort();clearTimeout(timer)
   for(const l of layers){gl.deleteVertexArray(l.vao);gl.deleteBuffer(l.buf)}
   for(const o of assets){gl.deleteFramebuffer(o.fb);gl.deleteRenderbuffer(o.depth);gl.deleteTexture(o.col)}
   for(const program of programs)gl.deleteProgram(program)
   gl.getExtension('WEBGL_lose_context')?.loseContext()
   root.remove()
 }
}

;
'use strict';
(()=>{
 const title=L('城市記憶修復師',"City Memory Restorer")
 const mode='ARCHIVE'
 const sourceKey='zunyi-repairs-v1'
 const modal=$('mission')
 const award=()=>L('進入記憶之城',"Enter the City of Memory")
 const ids=['thermal','archive','resin','spring','iron','past','time','paper']
 const shortcut={thermal:'K',archive:'2',resin:'J',spring:'3',iron:'4',past:'5',time:'8',paper:'9'}
 const lookup=id=>({atlas:'past',space:'iron',sea:'spring',flight:'spring',dreams:'spring'}[id]||id)
 const nodes={
 thermal:[L('熱感花田',"Thermal flowers"),L('身體',"Body"),L('熱像檔案',"Thermal Image Archive"),11,[0,2.09,2.41,-.27,.23,1.37],
  L('劉博文用人工智慧生成了熱感影像。',"Liu Bowen used AI to create thermal images."),L('我摸過那些花，手心一直暖到天黑。',"I touched the flowers. My hands stayed warm until dark."),[99,16,44,38],L('右上的黃心花變成了橙紅色蝴蝶。',"An orange butterfly has replaced the yellow-centred flower at the top right."),[L('右上花叢',"Flowers at the top right"),L('左下大花',"Large flower at the bottom left"),L('下方綠葉',"Leaves at the bottom")]],
 archive:[L('窗花',"Window grille"),L('居住',"Home"),L('歸檔',"Filing Away"),1,[1,-.12,2.97,6.99,.08,1.65],
  L('楊蓓雅以水泥窗花串起兩地的童年記憶。',"Beiya Yang connects childhoods in two places through concrete window grilles."),L('家裡的窗花在地上投出一座小小的迷宮。',"Our window cast a tiny maze on the floor."),[22,23,38,38],L('左邊的花紋窗格被換成了圓鐘。',"A round clock has replaced the patterned pane on the left."),[L('左側窗格',"Window on the left"),L('右邊冷氣機',"Air conditioner on the right"),L('露臺盆栽',"Balcony plants")]],
 resin:[L('琥珀光',"Amber light"),L('生命',"Life"),L('生死為鄰 #2',"Life and Death, Side by Side #2"),10,[1,-2.78,3.12,3.16,.19,1.43],
  L('異質同構將生命的痕跡封存在透明樹脂中。',"Hetero Collective sealed traces of life in clear resin."),L('街口那塊發光的琥珀，藏着一顆還會跳動的心。',"A heart still beat in the glowing amber on our street."),[10,20,42,62],L('左邊的交叉支架被換成了平行橫桿。',"The crossed supports on the left are now parallel bars."),[L('左側支架',"Supports on the left"),L('頂部吊索',"Suspension wires"),L('琥珀色面板',"Amber panel")]],
 spring:[L('喜鵲',"Magpie"),L('潛意識',"Subconscious"),L('含春入故簷',"Spring Beneath Old Eaves"),2,[1,.1,4.02,1.7,.52,1.56],
  L('甘世騰在紅牆上方畫了一隻銜枝的喜鵲。',"Gan Shiteng pictured a magpie carrying a twig above a red wall."),L('牠年年飛回紅牆，從未認錯我的窗口。',"Every year it flew back to the red wall and found my window."),[38,14,52,40],L('空中的喜鵲變成了白色紙飛機。',"The magpie in the sky is now a white paper plane."),[L('空中的物件',"Shape in the sky"),L('右邊花樹',"Flowering tree on the right"),L('下方紅牆',"Red wall below")]],
 iron:[L('鐵皮街景',"Street on steel"),L('空間',"Space"),L('空間之間',"Between Spaces"),3,[1,-2.83,3.03,-.72,.22,1.74],
  L('楊美靜把老城留下的材料重新組合。',"Hera rearranged materials left behind in the old city."),L('外婆在舊樓拆掉以前，把信藏在鏽鐵皮後面。',"Before the building came down, Grandma hid letters behind rusted metal."),[57,37,46,32],L('螢幕上的黑白街景變成了月下山巒。',"Moonlit mountains have replaced the black-and-white street scene."),[L('螢幕內容',"Image on the screen"),L('鐵皮鏽跡',"Rust on the metal"),L('螢幕黑框',"Black frame")]],
 past:[L('電車',"Tram"),L('歷史',"History"),L('過去即未來',"The Past Is the Future"),4,[1,4.88,3.36,-.48,.18,1.69],
  L('《過去即未來》把香港文化遺產檔案與個人記憶並置。',"The Past Is the Future sets Hong Kong heritage records alongside personal memories."),L('末班電車的司機總會為我多等一分鐘。',"The driver of the last tram always waited an extra minute for me."),[48,21,56,34],L('橙色電車失去了上層，成了單層車。',"The orange tram has lost its upper deck."),[L('電車上層',"Upper deck"),L('車頭燈',"Headlights"),L('路軌',"Tracks")]],
 time:[L('倒影',"Reflection"),L('時間',"Time"),'Time after time',7,[1,-5.56,3.21,.79,1.05,1.52],
  L('羅銳與姚蘭把同一組城市影像剪成兩種時間節奏。',"RAY LC and Mia Yao edited the same city footage to two different rhythms."),L('玻璃幕牆裡的我，比街上的我早到家一天。',"My reflection in the glass got home a day before I did."),[92,23,38,42],L('右側幕牆裡的高樓變成了彎月與星空。',"A crescent moon and stars have replaced the reflected towers on the right."),[L('右側倒影',"Reflection on the right"),L('左側大樓',"Building on the left"),L('下方天橋',"Footbridge below")]],
 paper:[L('鹿角的信',"Letter in the antlers"),L('童年',"Childhood"),L('一紙昨日夢',"Yesterday’s Paper Dream"),8,[1,-6.04,3.24,3.10,1.58,1.52],
  L('邢鈺欣用拼貼與縫補重組童年片段。',"Xing Yuxin stitches fragments of childhood back together in a collage."),L('小時候，我把寄給未來的信掛在鹿角上。',"As a child, I hung a letter to my future self from a deer’s antlers."),[100,18,34,35],L('鹿角右上方的信封變成了菱形風箏。',"The envelope above the antlers on the right has become a diamond-shaped kite."),[L('右上掛飾',"Object at the top right"),L('鹿角',"Antlers"),L('左邊紙鶴',"Paper crane on the left")]]
 }
 const number=n=>String(n).padStart(2,'0')
 const freshState=()=>({solved:[]})
 function restore(){
  try{
   const s=JSON.parse(localStorage.getItem(sourceKey))
   if(Array.isArray(s?.solved))return {solved:[...new Set(s.solved.filter(id=>ids.includes(id)))]}
  }catch{}
  return freshState()
 }
 let st=restore(),kind='',dispose=null,back=null,live=false,saved=true,refresh=true
 const stepCount=()=>st.solved.length
 const complete=()=>stepCount()===ids.length
 const pending=()=>ids.filter(id=>!st.solved.includes(id))
 const progressLabel=()=>complete()?L('任務完成',"Complete"):L('修復 ',"Restored ")+stepCount()+' / 8'
 function save(){
  try{localStorage.setItem(sourceKey,JSON.stringify(st));saved=true}catch{saved=false}
  sync()
 }
 const btn=(cmd,label,style='',code='')=>'<button type="button" class="qb '+style+'" data-do="'+cmd+'" '+code+'>'+label+'</button>'
 const picture=(id,alt=false)=>'<span class="stamp-image" data-img="'+id+'" data-change="'+(+alt)+'"></span>'
 const logBtn=()=>btn('book',L('任務冊',"Journal"),'minor')
 const toNext=(txt=L('下一站',"Next stop"))=>btn('next',txt+'　▸','primary')
 function addPictures(el){
  for(const b of el.querySelectorAll('.stamp-image[data-img]')){
   const c=stamp(b.dataset.img,b.dataset.change==='1')
   c.setAttribute('aria-hidden','true')
   b.replaceChildren(c)
  }
 }
 const escape=()=>btn('close','×','closePick',L('aria-label="返回" title="返回 Esc"',"aria-label=\"Back\" title=\"Back Esc\""))
 const label=id=>nodes[id][0]
 const looking=()=>reader.open&&page==='work'&&!photoKind&&ids.includes(lookup(currentId))
 function sync(){
  const id=lookup(currentId),active=looking()
  $('playTask').hidden=!active
  if(active){
   $('playTask').textContent=st.solved.includes(id)?L('重玩這一關',"Play again"):L('開始修復',"Start repair")
   $('playTask').title=L('空白鍵',"Space")
  }
  $('readLog').hidden=false
  const next=pending()[0]
  const text=complete()?award():L('下一站 · ',"Next stop · ")+label(next)
  $('questBar').innerHTML=L('<button data-do="book" id="ledger"><kbd>Q</kbd> 任務冊 <b>',"<button data-do=\"book\" id=\"ledger\"><kbd>Q</kbd> Journal <b>")+progressLabel()+'</b></button><button data-do="next" id="jump">'+text+'　▸</button>'
 }
 function echoes(){
  let a=[]
  st.solved.forEach((id,j)=>{
    const angle=2*Math.PI*j/8
    a.push({where:[1,.12+1.3*Math.sin(angle),3.83+.22*Math.cos(angle*2),.94+1.3*Math.cos(angle),angle,.82],ink:0x94efda,hide:'tower',sheet:stamp(id)})
   })
  stage.setEchoes(a)
  fresh=true
 }
 function clearLayer(){
  modal.removeAttribute('aria-label')
  if(dispose)dispose()
  dispose=null
  modal.className=''
  modal.oncancel=e=>{e.preventDefault();if(back)back()}
  modal.replaceChildren()
  keys.clear();drag=null
 }
 function hideLayer(){
  clearLayer();kind='';back=null;modal.close()
  fresh=true;sync()
 }
 function panel(type,tag,heading,html,leave=hideLayer){
  clearLayer()
  kind=type;back=leave
  modal.className='screen-'+type
  modal.innerHTML='<section class="window"><div class="labTop"><div><div class="overline">'+tag+'</div><h2 id="qTitle">'+heading+'</h2></div>'+(leave?escape():'')+'</div>'+html+'</section>'
  addPictures(modal)
  if(!modal.open)modal.showModal()
  modal.scrollTop=0
  modal.querySelector('.window').scrollTop=0
  const focus=modal.querySelector('.primary:not([disabled])')||modal.querySelector('button')
  if(focus)focus.focus({preventScroll:true})
 }
 function intro(){
  if(reader.open)closeTalk()
  clearLayer()
  kind='home';back=null;modal.className='screen-home';refresh=true
  const resume=stepCount()>0
  const deck=['time','thermal','paper']
  modal.innerHTML='<div class="coverText"><div class="brand"><em>'+mode+L('</em><span>辨認・重塑　／　遵義</span></div>',"</em><span>Recognition & Reconstruction  /  Zunyi</span></div>")+
   '<div class="coverStory"><div class="signal">'+L('修復任務　／　08 枚碎片',"Restoration  /  08 fragments")+'</div><h1 id="qTitle">'+title+'</h1>'+
   '<p>'+L('城市的記憶散落在展場裡。<br>解開八件作品的謎題，讓影像塔重新亮起。',"Memories of the city lie scattered through the gallery.<br>Solve eight puzzles to light up the image tower.")+'</p>'+
   '<div class="coverCards">'+deck.map(id=>picture(id)).join('')+'</div>'+
   '<div class="labFoot">'+btn('play',resume?L('繼續遊戲　▸',"Continue ▸"):L('開始遊戲　▸',"Play ▸"),'primary')+(resume?btn('reset',L('重新開始',"Start over"),'minor'):btn('how',L('玩法說明',"How to play"),'minor'))+'</div></div>'+
   '<div class="homeFoot">'+archiveLinks()+'</div></div>'
  addPictures(modal)
  if(!modal.open)modal.showModal()
  modal.scrollTop=0
  modal.querySelector('.primary').focus({preventScroll:true})
 }
 let nextDraw=0
 function tick(t){
  if(kind==='home'){
   if(!refresh&&t<nextDraw)return true
   nextDraw=t+.05;refresh=false
   const a=.58+Math.sin(t*.11)*.09,b=.34
   const zOff=innerWidth>760?.191:0,dy=innerWidth>760?.03:.25
   const k=Math.min(canvas.width/(innerWidth>760?18.1:15.2),canvas.height/(innerWidth>760?10.6:14.2))
   stage.render(rooms[1],{...player,hide:true},{...cam,a,b,center:[-Math.cos(a)*zOff*canvas.width/k,1.86-dy*canvas.height/k,Math.sin(a)*zOff*canvas.width/k],scale:k,cut:50,entry:false,omit:[],spin:t*.13,film:t%34},t)
   return true
  }
  if(kind==='city'||kind==='repair')return true
  if(modal.open&&!reader.open&&!refresh)return true
  refresh=false
  return false
 }
 function how(home){
  panel('instructions',L('遊戲說明　／　',"How to play / ")+mode,title,'<div class="rules">'+   L('<p><b>01　走到作品前</b>選「開始修復」，跟着各關的提示操作。隨時可離開，完成的關卡都會保留。</p><p><b>02　收集八枚碎片</b>每解開一個謎題，中央影像塔就會多出一幅像素畫。</p><p><b>03　進入城市</b>收齊後從任務冊進入記憶之城，自由探索並拍攝紀念照。</p>',"<p><b>01   Visit a work</b>Choose Start repair and follow the clues. You can leave at any time. Completed repairs are saved.</p><p><b>02   Collect eight fragments</b>Each puzzle you solve adds a pixel scene to the image tower in the main gallery.</p><p><b>03   Explore the city</b>Once you have all eight, open the journal to enter the City of Memory. Explore the harbour and take a photo.</p>")+
   '</div><p class="quiet">'+(touchMode()?L('點按「下一站」直接前往作品，或用搖桿行走、拖曳轉向、雙指縮放。<br>本機保存進度。',"Tap Next stop to visit a work, or move with the joystick, drag to turn and pinch to zoom.<br>Progress is saved on this device."):L('WASD 行走　／　拖曳轉向　／　Q 任務冊　／　Esc 返回<br>點選「下一站」可直接前往作品。進度儲存在這部裝置。',"WASD to walk · Drag to turn · Q for journal · Esc to return<br>Next stop takes you straight to a work. Progress is saved on this device."))+'</p><div class="labFoot">'+btn(home?'play':'book',home?L('開始遊戲　▸',"Play ▸"):L('返回任務冊',"Back to journal"),'primary')+'</div>',home?intro:book)
 }
 function launch(){
  const resume=stepCount()>0
  hideLayer();live=true;go(0);echoes()
  if(resume||fallback)book()
  else say(touchMode()?L('點按「下一站」開始，或用左下搖桿行走',"Tap Next stop or use the joystick to walk"):L('WASD 走近作品，或點右上角「下一站」',"Walk with WASD or choose Next stop"))
 }
 function jump(id,task=true){
  hideLayer()
  go(nodes[id][3])
  if(task&&reader.open&&!modal.open)openTask(id)
 }
 function next(){
  if(complete())return finish()
  const id=pending()[0]
  jump(id,false)
 }
 function openTask(id){if(ids.includes(id))playRepair(id)}
 function book(){
  const heading=title
  const desc=complete()?L('八幅像素畫已掛上中央影像塔。進入記憶之城探索，或選一件作品重玩。',"All eight scenes are on the image tower. Enter the City of Memory or replay a puzzle."):L('選一個展點前往修復。已修復的碎片會出現在中央影像塔上。',"Choose a work to visit. Each fragment you restore appears on the image tower.")
  const cards=ids.map(id=>{
   const finished=st.solved.includes(id)
   const tag=finished?L('◆ 已修復',"◆ Restored"):L('開始修復',"Start repair")
   return '<button class="exCard '+(finished?'done':'')+'" data-do="goto-'+id+'"><span class="cardArt">'+picture(id)+'<kbd>'+shortcut[id]+'</kbd></span><strong>'+nodes[id][2]+'</strong><span>'+tag+'</span></button>'
  }).join('')
  const main=complete()?btn('finish',award()+'　▸','primary'):toNext()
  panel('book',mode+'　／　'+progressLabel(),heading,'<p class="brief">'+desc+'</p><div class="cards">'+cards+'</div><div class="labFoot">'+main+btn('how',L('玩法說明',"How to play"),'minor')+btn('home',L('主畫面',"Main menu"),'minor')+'</div><div class="bookLinks">'+archiveLinks()+'</div>'+(!saved?L('<p>瀏覽器未開放本機儲存，離開此頁後進度將清除。</p>',"<p>Local storage is off. Progress will be lost when you leave.</p>"):''))
 }
 function playRepair(id){
  const n=nodes[id]
  panel('repair',L('修復任務　',"Repair ")+number(ids.indexOf(id)+1)+' / 08　　'+n[2],(EN?'Memory / '+n[1]:n[1]+L('的記憶'," memory")),'<div class="repair"></div>')
  const clean=mountRepair(modal.querySelector('.repair'),id,()=>{
   if(kind!=='repair')return
   if(!st.solved.includes(id))st.solved.push(id)

   save();echoes()
   panel('prize',L('碎片已歸檔　／　',"Fragment archived / ")+stepCount()+' · 8',complete()?L('八段記憶已接通',"Eight memories reunited"):(EN?n[1]+' · Memory restored':n[1]+L('的記憶已修復'," · Memory restored")),'<div class="artPair">'+picture(id)+'<div><h3>'+n[2]+'</h3><p>'+n[5]+'</p><p class="quiet">'+(complete()?L('影像塔已亮起，你可以進入由八段記憶組成的城市。',"The tower is lit. Your eight memories have become a city. Step inside."):(EN?'“'+n[0]+'” is now on the image tower.':'「'+n[0]+L('」已掛上中央影像塔。',"” is now on the image tower.")))+'</p><div class="labFoot">'+(complete()?btn('finish',award()+'　▸','primary'):toNext())+logBtn()+'</div></div></div><div class="labFoot">'+btn('close',L('返回作品',"Back to work"),'minor')+btn('tower',L('前往影像塔',"Visit the tower"),'minor')+'</div>')
  })
  dispose=typeof clean==='function'?clean:null
 }
 function city(){
  clearLayer();kind='city';back=book
  modal.className='screen-city'
  modal.innerHTML=L('<div class="city-scene"></div><button id="cityExit" data-do="book">任務冊　×</button>',"<div class=\"city-scene\"></div><button id=\"cityExit\" data-do=\"book\">Journal ×</button>")
  modal.setAttribute('aria-label',L('記憶之城',"City of Memory"))
  if(!modal.open)modal.showModal()
  dispose=mountCity(modal.querySelector('.city-scene'))
 }
 function finish(){if(complete())city();else book()}
 function requestReset(){
  const prev=kind
  panel('reset',L('重玩遊戲',"Replay"),L('開始新的旅程？',"Start again?"),L('<p>這會清除目前的遊戲進度。</p><div class="labFoot">',"<p>This will erase your progress in both languages.</p><div class=\"labFoot\">")+btn('restart',L('確定重新開始',"Start again"),'minor')+btn('cancelReset',L('保留進度',"Keep progress"),'primary')+'</div>',prev==='home'?intro:book)
 }
 function action(command){
  const [verb,id,sub]=command.split('-')
  const actions={
   play:launch,home:intro,book,next,close:()=>back?.(),how:()=>how(kind==='home'),
   goto:()=>jump(id,false),finish,
   tower:()=>{hideLayer();go(2,null);entered.add('spring');say(L('拖曳畫面，查看影像塔上的記憶碎片',"Drag to see the fragments on the image tower"))},
   reset:requestReset,cancelReset:()=>back?.(),restart:()=>{st=freshState();save();found.clear();progress();launch()}
  }
  actions[verb]?.()
 }
 function commands(e){
  const button=e.target.closest('button[data-do]')
  if(button&&!button.disabled)action(button.dataset.do)
 }
 modal.addEventListener('click',commands)
 $('questBar').addEventListener('click',commands)
 $('readLog').onclick=book
 $('playTask').onclick=()=>openTask(lookup(currentId))
 addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.repeat||kind==='city')return
  if(modal.open){
   if(kind==='book'){
    const target=ids.find(id=>e.code===('KJ'.includes(shortcut[id])?'Key':'Digit')+shortcut[id])
    if(target){e.preventDefault();e.stopImmediatePropagation();jump(target,false);return}
   }
   if(e.code==='KeyQ'&&live&&kind!=='home'){e.preventDefault();kind==='book'?hideLayer():book()}
   return
  }
  if(e.code==='KeyQ'&&!photoKind){
   e.preventDefault();e.stopImmediatePropagation();menu.hidden=true;book()
  }else if(e.code==='Space'&&looking()&&(!document.activeElement.matches('button')||document.activeElement===$('mainAct'))){
   e.preventDefault();e.stopImmediatePropagation();openTask(lookup(currentId))
  }
 },true)
 addEventListener('resize',()=>{refresh=true})
 window.trial={tick,sync,busy:()=>modal.open}
 $('readLog').innerHTML=L('任務冊',"Journal")
 sync();intro()
})()