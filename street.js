import * as T from './three.js'
export async function build(canvas){
const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'})
const scene=new T.Scene(),cam=new T.PerspectiveCamera(63,1,.045,190),ref=cam.clone(),rt=new T.WebGLRenderTarget(640,400)
const loader=new T.TextureLoader()
let [shops,row,sky,cinema,rooms]=await Promise.all(['shops','row','sky','cinema','rooms'].map(async n=>{let t=await loader.loadAsync(n+'.webp');t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}))
scene.background=new T.Color(0x7992b7);scene.fog=new T.FogExp2(0x8198b6,.018)
scene.add(new T.HemisphereLight(0xffede3,0x80716d,1.68))
let sun=new T.DirectionalLight(0xffdeb9,1.4);sun.position.set(-10,12,5);scene.add(sun)
let seed=731
function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
const pi=Math.PI,H=pi/2,V=(x,y,z)=>new T.Vector3(x,y,z)
const cube=new T.BoxGeometry(),plane=new T.PlaneGeometry(),ball=new T.SphereGeometry(1,12,9),cylinder=new T.CylinderGeometry(1,1,1,16)
const materials=new Map(),basic=(color,map=null)=>new T.MeshBasicMaterial({color,map,side:T.DoubleSide})
function mat(c){if(c.isMaterial)return c;if(!materials.has(c))materials.set(c,new T.MeshLambertMaterial({color:c}));return materials.get(c)}
function group(x,y,z,parent=scene){let a=new T.Group();parent.add(a);a.position.set(x,y,z);return a}
function mesh(g,c,x,y,z,w,h,d,parent=scene){let a=new T.Mesh(g,mat(c));a.position.set(x,y,z);a.scale.set(w,h,d);parent.add(a);return a}
const box=(...a)=>mesh(cube,...a),sphere=(...a)=>mesh(ball,...a)
function panel(m,x,y,z,w,h,ry=0,parent=scene){let o=mesh(plane,m,x,y,z,w,h,1,parent);o.rotation.y=ry;return o}
function cyl(c,x,y,z,r,h,p=scene){return mesh(cylinder,c,x,y,z,r,h,r,p)}
function rod(c,a,b,r,p=scene){const mid=a.clone().lerp(b,.5),o=cyl(c,...mid.toArray(),r,a.distanceTo(b),p);o.quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize());return o}
function art(w,h,paint){let e=document.createElement('canvas');e.width=w;e.height=h;paint(e.getContext('2d'),w,h);let t=new T.CanvasTexture(e);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
function crop(tex,x,y,w,h){const t=tex.clone();t.repeat.set(w,h);t.offset.set(x,1-y-h);return t}
function haze(color){return art(128,128,c=>{let g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,color);g.addColorStop(.36,color+'42');g.addColorStop(1,color+'00');c.fillStyle=g;c.fillRect(0,0,128,128)})}
const gold=haze('#ffb453'),dark=haze('#000000')
function glow(x,y,z,size,p=scene,col=0xffffff){let o=new T.Sprite(new T.SpriteMaterial({map:gold,color:col,transparent:true,opacity:.62,blending:T.AdditiveBlending,depthWrite:false}));o.position.set(x,y,z);o.scale.set(size,size,1);p.add(o)}
function shadow(x,z,w,h,p=scene){let o=panel(new T.MeshBasicMaterial({map:dark,transparent:true,depthWrite:false}),x,.012,z,w,h,0,p);o.rotation.x=-H}
const boards=art(512,512,c=>{
 c.fillStyle='#674333';c.fillRect(0,0,512,512)
 for(let j=0;j<5700;j++){c.fillStyle=j%2?'#ffb86a18':'#16090127';c.fillRect(rand()*512,rand()*512,rand()*88,rand()*2)}
 for(let j=0;j<9;j++){c.fillStyle='#270e06';c.fillRect(0,j*64,512,2)}
})
const timber=new T.MeshLambertMaterial({map:boards})
const metal=0x202128,wood=0x784529,light=basic(0xffe0a0)
const far=panel(basic(0xffffff,sky),6,34,-86,165,78);far.material.fog=false
const sky2=panel(basic(0xffffff,sky),-66,33,-23,177,87,H);sky2.material.fog=false
const back=panel(basic(0xffffff,sky),-2,32,38,150,78,pi);back.material.fog=false
for(let i=0;i<4;i++){
 let z=6-i*22
 panel(basic(0xb1bdd8,row),-14,5.2,z,22,10.6,H)
 for(let j=0;j<6;j++){
 let zz=z-9.16+j*3.665
 box(0x393c43,-13.63,3.65,zz,.75,.14,3.7)
 box(0x383435,-13.84,7.06,zz,.38,.14,3.7)
 box([0x275552,0x8e4033,0x475c66][j%3],-13.44,2.8,zz,1.15,.105,3.25).rotation.z=-.22
 glow(-13.5,2.15,zz,2)
 }
}
for(let j=-2;j<5;j++){
 let z=-10*j
 panel(basic(0xc4cad9,crop(row,((j+3)%5)/6,0,1/6,1)),2.14,5.22,z,5,10.45,-H)
 box(0x31343b,1.84,3.67,z,.62,.16,5)
}
const foliage=art(512,512,c=>{
 for(let k=0;k<55;k++){
 let a=rand()*pi*2,d=Math.sqrt(rand())*183,x=256+Math.sin(a)*d,y=256+Math.cos(a)*d
 c.strokeStyle='#242327';c.lineWidth=3;c.beginPath();c.moveTo(256,256);c.lineTo(x,y);c.stroke()
 for(let j=0;j<80;j++){c.fillStyle=['#14272a','#213935','#2a483a','#466440','#0b2423','#395744'][Math.floor(rand()*6)];c.beginPath();c.ellipse(x+rand()*105-52,y+rand()*90-45,4+rand()*5,10+rand()*8,rand()*pi,0,pi*2);c.fill()}
 }
})
const leaves=new T.MeshBasicMaterial({map:foliage,alphaTest:.49,side:T.DoubleSide})
const bark=art(256,512,c=>{c.fillStyle='#342c2a';c.fillRect(0,0,256,512);for(let i=0;i<9000;i++){c.fillStyle=['#0d192780','#81715955','#0f161b77'][i%3];c.fillRect(rand()*256,rand()*512,rand()*7,rand()*55)}})
function tree(x,z,size){
 let t=group(x,0,z);t.scale.setScalar(size)
 mesh(new T.CylinderGeometry(.17,.29,5.9,13),new T.MeshLambertMaterial({map:bark}),0,2.93,0,1,1,1,t).rotation.z=.04
 for(let j=0;j<7;j++){
 let a=j*.9,xx=Math.cos(a)*1.85,zz=Math.sin(a)*1.9,yy=5.35+rand()*2.4
 rod(0x29262a,V(-.15,2.9+rand()*1.8,0),V(xx,yy,zz),.073,t)
 panel(leaves,xx,yy,zz,3.6,3.2,a,t).rotation.x=-.6-rand()
 panel(leaves,xx,yy+.6,zz,3.3,2.8,a+H,t)
 }
 shadow(0,0,2.2,2.5,t)
}
for(let i=0;i<10;i++){if(i<6)tree(-1.62,-4.6-i*6.5,.91+rand()*.17);tree(-11.85,-i*6,.83)}
for(let j=0;j<5;j++){
 let points=[]
 for(let i=0;i<=45;i++)points.push(V(-2.1-j*.19,5.2+j*.23-.85*Math.abs(Math.sin(i*pi/15)),7-1.35*i))
 scene.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points),80,.014,4,false),mat(metal)))
}
for(let i=0;i<5;i++){
 let z=-10-i*10; if(i===4)continue
 cyl(metal,-1.93,2.7,z,.055,5.4)
 rod(metal,V(-1.93,4.3,z),V(-3.3,4.65,z),.04)
 sphere(light,-3.3,4.58,z,.29,.055,.12);glow(-3.3,4.54,z,1.45)
}
const soil=art(512,512,c=>{
 c.fillStyle='#75605a';c.fillRect(0,0,512,512)
 for(let j=0;j<8;j++)for(let i=0;i<8;i++){let v=Math.floor(rand()*20);c.fillStyle='rgb('+(102+v)+','+(83+v)+','+(81+v)+')';c.fillRect(i*64,j*64,63,63);c.strokeStyle='#302d38';c.strokeRect(i*64,j*64,64,64);c.fillStyle='#b7a7a0';c.fillRect(i*64+2,j*64+1,60,1)}
 for(let i=0;i<72000;i++){c.fillStyle=i%2?'#180b1928':'#fff6ea24';c.fillRect(rand()*512,rand()*512,rand()*4,rand()*2)}
})
soil.wrapS=soil.wrapT=T.RepeatWrapping
const floorMat=new T.ShaderMaterial({uniforms:{tiles:{value:soil},mirror:{value:rt.texture},resolution:{value:new T.Vector2()}},vertexShader:`
varying vec3 pos;
void main(){vec4 w=modelMatrix*vec4(position,1.0);pos=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`
uniform sampler2D tiles,mirror;uniform vec2 resolution;varying vec3 pos;
float noise(vec2 p){return fract(sin(dot(p,vec2(31.1,43.7)))*4375.53);}
void main(){
vec2 p=pos.xz,uv=gl_FragCoord.xy/resolution;uv.y=1.-uv.y;
vec3 tile=texture2D(tiles,p/3.2).rgb;
float n=noise(floor(p*145.)),r=noise(floor(p*vec2(18.,54.)));
float wet=smoothstep(-.55,.85,sin(p.x*4.+sin(p.y*4.))+cos(p.y*2.+p.x*3.)+.65*n);
uv+=vec2(.011,.021)*(r-.5)+.009*(n-.5);
vec3 lit=texture2D(mirror,uv).rgb;
vec3 base=tile*vec3(.63,.78,.98);
if(p.x< -2.1){base=vec3(.026,.033,.046)*(.7+n*.45);if(abs(p.x+7.)<.05&&fract(p.y*.25)<.52)base+=.32;}
if(abs(p.x+.42)<.16)base=vec3(.13,.126,.11)*(.65+.35*step(.45,fract(p.x*14.)));
float spill=exp(-.82*abs(p.x-2.))*exp(-abs(mod(p.y,10.)-5.)*.72);
base+=vec3(.55,.22,.048)*spill;
float fres=pow(1.-abs(normalize(cameraPosition-pos).y),2.);
vec3 col=mix(base,lit*(.86+n*.32),(.1+.35*wet+.28*fres))+.012*n;
col=mix(col,vec3(.2,.28,.37),smoothstep(12.,53.,length(cameraPosition-pos)));
gl_FragColor=vec4(col,1.);
#include <colorspace_fragment>
}`})
const ground=panel(floorMat,0,0,-25,52,115)
ground.position.set(0,0,-25);ground.scale.set(52,115,1);ground.rotation.x=-H
for(let i=0;i<76;i++)box(0x797579,-2.065,.035,10-i*.9,.14,.08,.888)
function plant(x,z,f=1){
 let p=group(x,0,z);p.scale.setScalar(f)
 mesh(new T.CylinderGeometry(.22,.14,.37,12),0x965a40,0,.19,0,1,1,1,p);cyl(0xab7351,0,.39,0,.24,.064,p)
 for(let j=0;j<14;j++){let a=j*2.4,r=.18+rand()*.2,y=.5+rand()*.62;let q=sphere([0x194d31,0x456d35,0x285438][j%3],Math.cos(a)*r,y,Math.sin(a)*r,.1,.29,.035,p);q.rotation.order='YXZ';q.rotation.y=H-a;q.rotation.x=.6+rand()}
 shadow(0,0,.92,1,p)
}
const seats=(x,z,p=scene)=>{let a=group(x,0,z,p);box(0xb82e1c,0,.398,0,.37,.065,.35,a);for(let i of [-1,1])for(let j of [-1,1])rod(0xab2718,V(i*.165,0,j*.15),V(i*.139,.39,j*.13),.031,a);shadow(0,0,.76,.73,a)}
const stripes=art(512,128,c=>{for(let i=0;i<16;i++){c.fillStyle=i%2?'#e4c99a':'#335b55';c.fillRect(i*32,0,32,128)}for(let i=0;i<6000;i++){c.fillStyle='#130e0e25';c.fillRect(rand()*512,rand()*128,2,2)}})
// Local +Z faces the visitor. The page and the light spill share a desk anchor.
const letters=[]
function deskLetter(i,p){
 const w=.46,h=.61
 const anchor=group(0,.944,-2.91,p)
 anchor.rotation.y=-.06
 const sheetMap=new T.CanvasTexture(letterArt(i))
 sheetMap.colorSpace=T.SRGBColorSpace;sheetMap.anisotropy=8
 const under=panel(basic(0xd6af72),-.008,-.004,.004,w,h,0,anchor)
 under.rotation.order='YXZ';under.rotation.y=.055;under.rotation.x=-H
 const sheet=panel(basic(0xffffff,sheetMap),0,0,0,w,h,0,anchor)
 sheet.rotation.x=-H
 const spill=new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{strength:{value:1}},
  vertexShader:`varying vec2 v;
  void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 v;uniform float strength;
  void main(){
   vec2 d=abs(v-.5)*vec2(1.,1.15)-vec2(.23,.305);
   float edge=length(max(d,vec2(0.)));
   vec3 beam=vec3(1.,.52,.115)*(.77*exp(-edge*18.)+.23*exp(-edge*9.))+vec3(1.,.85,.55)*exp(-edge*120.);
   gl_FragColor=vec4(beam,strength);
  }`
 })
 panel(spill,0,-.006,0,1,1.15,0,anchor).rotation.x=-H
 letters.push({sheet,spill})
}
const hit=$('#letter'),corners=[[-.5,.5],[.5,.5],[.5,-.5],[-.5,-.5]]
function illuminate(index,time,ready){
 const item=letters[index]
 if(!item)return
 const hot=hit.matches(':hover,:focus-visible')
 item.spill.uniforms.strength.value=hot?1.28:time===0?.78:.7+.29*Math.sin(time*3.3)
 if(!ready)return
 // Keep the native button on the projected page, including during drag and resize.
 const quad=corners.map(([x,y])=>V(x,y,0).applyMatrix4(item.sheet.matrixWorld).project(cam))
 if(quad.some(q=>q.z>1||q.z<0)){hit.hidden=true;return}
 const xs=quad.map(q=>(1+q.x)*innerWidth/2),ys=quad.map(q=>(1-q.y)*innerHeight/2)
 const x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y
 hit.hidden=false
 Object.assign(hit.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px',clipPath:'polygon('+xs.map((v,i)=>(v-x)+'px '+(ys[i]-y)+'px').join(',')+')'})
}
function shop(i){
const decor=crop(rooms,(i%2)*.5,Math.floor(i/2)*.5,.5,.5)
const z=-5-i*10,p=group(2.12,0,z);p.rotation.y=-H
const tile=(x,y,w,h)=>basic(0xffffff,crop(shops,(i%2+x)/2,(Math.floor(i/2)+y)/2,w/2,h/2))
panel(tile(0,0,1,.5),0,4.36,0,5.02,3.15,0,p)
for(let s of [-1,1]){
 panel(tile(s<0?0:.75,.5,.25,.48),s*1.875,1.4,0,1.26,2.8,0,p)
 box(0x214345,s*1.24,1.4,.04,.14,2.8,.2,p)
 box(0x5c3a2d,s*2.46,1.46,-2.35,.1,2.99,4.8,p)
 panel(basic(0xc3ad98,decor),s*2.39,1.45,-2.4,4.7,2.8,-s*H,p)
}
box(timber,0,.04,-2.35,5,.08,4.7,p);box(timber,0,2.88,-2.37,5,.16,4.8,p)
panel(basic(0xffffff,decor),0,1.44,-4.65,4.99,2.88,0,p)
box(timber,0,.46,-3.18,4.25,.83,.74,p);box(timber,0,.89,-2.99,4.42,.09,1.31,p)
deskLetter(i,p)
for(let j=-1;j<=1;j++){
 let x=j*1.35
 cyl(metal,x,2.63,-2,.012,.56,p);mesh(new T.CylinderGeometry(.055,.24,.19,16),0x38312e,x,2.32,-2,1,1,1,p)
 sphere(light,x,2.21,-2,.11,.055,.11,p);glow(x,2.16,-2,.86,p)
}
const cloth=i===0?basic(0xe3c698,stripes):basic([0,0x1d5346,0x913729,0x214259][i])
panel(cloth,0,2.97,.9,4.94,1.91,0,p).rotation.x=-H+.22
box(cloth,0,2.68,1.82,4.96,.19,.055,p)
for(let j=-2;j<=2;j++)rod(metal,V(j,3.13,.01),V(j,2.73,1.83),.022,p)
const disc=art(256,256,c=>{c.fillStyle='#ffe0a2';c.fillRect(0,0,256,256);c.strokeStyle='#4b2a19';c.lineWidth=6;c.beginPath();c.arc(128,128,119,0,pi*2);c.stroke();c.save();c.translate(56,56);c.scale(6,6);c.lineWidth=1.35;c.lineJoin='round';c.stroke(new Path2D(paths[icons[i+1]]));c.restore()})
let sign=group(-1.99,2.22,1.24,p);sign.rotation.y=H
cyl(metal,0,.32,0,.018,.35,sign);cyl(0x3c3022,0,0,0,.37,.09,sign).rotation.x=H
mesh(new T.CircleGeometry(.345,48),basic(0xffffff,disc),0,0,.05,1,1,1,sign)
glow(0,0,.1,1.23,sign)
plant(1.55,z+2.11,1.07);plant(1.56,z-2.12,.85)
if(i===0){
 for(let j=0;j<3;j++)rod(wood,V(.62+.4*Math.sin(2*pi*j/3),.08,-.64+.4*Math.cos(2*pi*j/3)),V(.62,1.24,-.64),.032,p)
 box(timber,.62,1.44,-.64,.57,.43,.38,p);cyl(0xb69152,.62,1.45,-.42,.155,.16,p).rotation.x=H;cyl(0x111c29,.62,1.45,-.32,.12,.11,p).rotation.x=H
 for(let k=0;k<7;k++)cyl(k===6?0xb49852:0x25201a,.62,1.45,-.371+k*.011,.127,.006,p).rotation.x=H
 sphere(0x1b2737,.62,1.45,-.251,.106,.106,.05,p)
 sphere(light,.65,1.49,-.205,.018,.018,.01,p)
 for(let j=0;j<3;j++){
 let xx=[-1.06,-.61,.68][j]
 box(0x151920,xx,1.058,-3,.34,.225,.17,p);box(0xa18c6d,xx,1.16,-3,.344,.036,.18,p)
 cyl(0x22212b,xx,1.04,-2.86,.094,.18,p).rotation.x=H
 cyl(0x958264,xx,1.04,-2.773,.095,.018,p).rotation.x=H
 cyl(0x152432,xx,1.04,-2.751,.079,.036,p).rotation.x=H
 sphere(basic(0x9cc4cf),xx+.026,1.07,-2.728,.014,.009,.004,p)
 cyl(0x987444,xx+.11,1.19,-3,.028,.032,p)
 box(0x332f2b,xx-.06,1.19,-3,.1,.056,.126,p)
 }
 }else if(i===1){
 for(let k=0;k<5;k++){let xx=[-1.23,-.8,-.46,.51,.95][k];cyl(0xb0a592,xx,.97,-3,.14,.026,p);cyl(0xe6cdab,xx,1.06,-3,.085,.18,p);cyl(0x402621,xx,1.149,-3,.077,.011,p)}

 for(let j of [-1,1]){seats(.92,z+j*.9);seats(1.59,z+j*1.31)}
 cyl(0x97988b,1.27,.34,z,.04,.7);cyl(0x928878,1.27,.69,z,.37,.045);cyl(0xf4e0bb,1.22,.79,z,.066,.16)
}else if(i===2){
 box(0x49464b,.88,1.12,-3,.94,.4,.6,p);box(0xfbe7c2,.88,1.41,-3.1,.54,.5,.025,p).rotation.x=-.22
 for(let j=0;j<12;j++)box(0xffe4be,-.86,.96+j*.028,-3,.68,.025,.45,p).rotation.y=rand()*.16
}else{
 box(0xe8d5a4,.79,1.17,-3,.5,.46,.4,p);box(0xe8d5a4,.79,1.59,-3,.68,.34,.43,p);box(0x152433,.79,1.59,-2.77,.56,.26,.04,p)
 for(let j of [-1,1])sphere(basic(0x33fbff),.79+j*.135,1.58,-2.74,.04,.066,.02,p)
}
}
for(let i=0;i<4;i++)shop(i)
function bike(x,z,color,rider){
 const p=group(x,.01,z)
 for(let a of [-.53,.53]){
 mesh(new T.TorusGeometry(.216,.056,8,24),0x14181d,0,.27,a,1,1,1,p).rotation.y=H
 cyl(0x77777b,0,.27,a,.16,.111,p).rotation.z=H
 }
 sphere(color,0,.525,.31,.27,.244,.5,p)
 sphere(0x2b2525,0,.772,.24,.251,.093,.49,p)
 box(color,0,.35,-.14,.35,.11,.61,p);sphere(color,0,.626,-.42,.243,.41,.132,p).rotation.x=-.21
 rod(metal,V(-.39,1.05,-.41),V(.39,1.05,-.41),.033,p)
 for(let s of [-1,1]){rod(metal,V(s*.24,1,-.4),V(s*.36,1.26,-.4),.014,p);sphere(0x9ea6a9,s*.36,1.26,-.4,.092,.09,.028,p)}
 sphere(basic(0xff4a31),0,.59,.786,.13,.06,.033,p);glow(0,.59,.82,.65,p,0xff4930)
 if(rider){
 sphere(0x213146,0,1.075,.11,.234,.377,.2,p).rotation.x=-.17
 sphere(0x524537,0,1.46,.04,.142,.18,.145,p);sphere(color,0,1.55,.04,.18,.14,.18,p)
 for(let s of [-1,1]){rod(0x213146,V(s*.16,1.27,.1),V(s*.34,1.04,-.41),.069,p);rod(metal,V(s*.17,.85,.15),V(s*.17,.57,-.22),.102,p)}
 }
 shadow(0,0,.94,2,p);return p
}
bike(-1.33,-1.45,0x578983,false).rotation.y=-.32
for(let i=0;i<4;i++)bike(-1.26,-7.4-i*10,[0x903e31,0x265470][i%2],false)
const bikes=Array.from({length:5},(_,i)=>bike(-4-i%3*1.1,0,[0x973e31,0x284865,0xe5d8bf][i%3],true))
let screen=panel(basic(0xffffff,cinema),0,3.75,-50,14.8,7.8);screen.material.fog=false
for(let i=-3;i<=3;i++)seats(i*1.05,-46.5)
for(let j=0;j<14;j++){let x=j*.88-5.6,y=3.05+.033*x*x;sphere(light,x,y,-45.8,.065,.098,.065);glow(x,y,-45.8,.68);rod(metal,V(x,y+.08,-45.8),V(x+.88,3.13+.033*(x+.88)**2,-45.8),.012)}
// Batch static primitives into shared geometry draws.
const batches=new Map()
scene.updateMatrixWorld(true)
scene.traverse(o=>{
 if(!o.isMesh||o.material.transparent||o===ground||!o.material.isMeshLambertMaterial)return
 let a=o;while(a.parent&&a.parent!==scene)a=a.parent
 if(bikes.includes(a))return
 const k=o.geometry.uuid+o.material.uuid
 if(!batches.has(k))batches.set(k,[])
 batches.get(k).push(o)
})
for(let list of batches.values())if(list.length>=3){let m=new T.InstancedMesh(list[0].geometry,list[0].material,list.length);list.forEach((o,i)=>{m.setMatrixAt(i,o.matrixWorld);o.removeFromParent()});scene.add(m)}
function resize(){
 let w=innerWidth,h=innerHeight
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.4,Math.sqrt(2250000/w/h)))
 renderer.setSize(w,h,false);renderer.getDrawingBufferSize(floorMat.uniforms.resolution.value)
 cam.aspect=w/h;cam.fov=w<h?78:62;cam.updateProjectionMatrix()
 rt.setSize(Math.ceil(w*.51),Math.ceil(h*.51))
}
resize();addEventListener('resize',resize)
let lastMirror=-1
return (x,y,z,yaw,pitch,time,index,ready)=>{
 cam.position.set(x,y,z);cam.rotation.set(pitch,-yaw,0,'YXZ')
 for(let i=0;i<bikes.length;i++)bikes[i].position.z=14-((time*(3.8+i*.21)+i*16+21)%80)
 if(time-lastMirror>.049||lastMirror<0||time===0){
 ref.copy(cam);ref.position.y=-y;ref.rotation.set(-pitch,-yaw,0,'YXZ')
 ground.visible=false;renderer.setRenderTarget(rt);renderer.render(scene,ref);renderer.setRenderTarget(null);ground.visible=true;lastMirror=time
 }
 cam.updateMatrixWorld()
 illuminate(index,time,ready)
 renderer.render(scene,cam)
}
}
