import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
import {GLTFExporter} from 'three/examples/jsm/exporters/GLTFExporter.js'
import data from './maps.json'
const $=id=>document.getElementById(id),scene=new T.Scene,cam=new T.PerspectiveCamera(54,innerWidth/innerHeight,.035,250),renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}),canvas=renderer.domElement
document.body.prepend(canvas);renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setClearColor(0xe8e6df)
const orbit=new OrbitControls(cam,canvas),V=T.Vector3,pi=Math.PI
function group(parent,name,x=0,z=0,a=0){let g=new T.Group;parent.add(g);g.name=name;g.position.set(x,0,z);g.rotation.y=a*pi/2;return g}
const model=group(scene,'Home'),base=group(model,'Architecture'),items=group(model,'Furniture'),roof=group(model,'Ceiling'),high=group(model,'Upper walls'),loader=new T.TextureLoader(),cache={},shapes={},painted=[],pieces=[]
scene.add(new T.HemisphereLight(0xfffcf7,0xf3e6d9,2.12))
let sun=new T.DirectionalLight(0xfff8ea,1.56);sun.position.set(-6,14,7);scene.add(sun)
function material(k,u=1,v=1){
 if(k.isMaterial)return k
 let id=[k,u,v].join()
 if(cache[id])return cache[id]
 let opts={roughness:.78}
 if(data[k]){let m=loader.load(data[k],dirty);m.colorSpace=T.SRGBColorSpace;m.wrapS=m.wrapT=T.MirroredRepeatWrapping;m.repeat.set(u,v);m.anisotropy=4;opts.map=m}
 else opts.color=k
 return cache[id]=new T.MeshStandardMaterial(opts)
}
function mesh(g,geo,m,x,y,z){let o=new T.Mesh(geo,material(m));o.position.set(x,y,z);g.add(o);return o}
function b(g,x,y,z,w,h,d,m,r=0){let id=[w,h,d,r].join();return mesh(g,shapes[id]??=r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d),m,x,y,z)}
function cyl(g,x,y,z,r,h,m){return mesh(g,new T.CylinderGeometry(r,r,h,24),m,x,y,z)}
let pad=document.createElement('canvas');pad.width=pad.height=128;let ctx=pad.getContext('2d');ctx.filter='blur(10px)';ctx.fillRect(16,16,96,96)
let shade=new T.MeshBasicMaterial({map:new T.CanvasTexture(pad),transparent:true,opacity:.32,depthWrite:false})
function shadow(g,x,z,w,d){let o=mesh(g,new T.PlaneGeometry(w*1.45,d*1.45),shade,x,.013,z);o.rotation.x=-pi/2}
const wood='#593525',metal='#a6a6a0',dark='#242326',white='#fffaf0',H=9.5
function floor(x,z,w,d){
 b(base,x,-.18,z,w,.35,d,'#a59a8b')
 let o=mesh(base,new T.PlaneGeometry(w,d),material('tile',w/2,d/2),x,0,z);o.rotation.x=-pi/2
 b(roof,x,H,z,w,.1,d,white)
}
floor(-1,30,12,12);floor(10.5,30,11,12);floor(8,18,16,12);floor(-4,20,8,8);floor(4.5,6,23,12)
function wall(x,z,l,a=0,k='plaster',bottom=0){
 for(let [lo,hi,p] of [[0,1.28,base],[1.28,H,high]]){
 lo=Math.max(lo,bottom);if(lo>=hi)continue
 let g=group(p,'Wall',x,z,a),o=b(g,0,(lo+hi)/2,0,l,hi-lo,.26,material(k,k==='plaster'?1:l/2,k==='plaster'?1:(hi-lo)/2))
 if(k==='plaster')painted.push(o)
 if(!lo)shadow(g,0,0,l*.83,.77);if(!lo)b(g,0,.23,0,l,.46,.3,'#b6afa2')
 if(hi===H)b(g,0,H-.37,0,l,.74,.54,k)
 }}
function door(x,z,w,a=0,kind='open'){
 wall(x,z,w,a,'plaster',7.25)
 let g=group(high,'Doorway',x,z,a)
 for(let s of [-1,1])b(g,s*(w/2-.06),3.62,0,.14,7.24,.34,'oak')
 b(g,0,7.21,0,w,.15,.34,'oak')
 if(kind==='open')return
 b(g,0,3.57,0,w-.21,7.14,.16,'oak')
 for(let s of [-1,1]){let o=mesh(g,new T.PlaneGeometry(w-.22,7.12),kind,0,3.57,s*.085);o.rotation.y=s===1?0:pi}
}
wall(-6.675,0,.65);wall(4.45,0,16.2);wall(15.625,0,.75);wall(-7,6,12,1);wall(4,6,12,1);wall(16,18,36,1)
wall(-3.25,12,7.5);door(2,12,3);wall(4,12,1);door(6,12,3);wall(11.75,12,8.5)
door(0,14,2.8,1,'door');wall(0,12.3,.6,1);wall(0,15.7,.6,1)
wall(0,17.2,2.4,1,'marble');wall(0,19.2,1.6,1,'stone');wall(0,22,4,1,'stone',7.6)
wall(-4,16,8,0,'stone');wall(-8,20,8,1,'stone');wall(-4,23.86,8,0,'stone');wall(-7.5,24.06,1)
wall(-3.5,24.13,7);wall(.25,24,.5);wall(2.5,24,4,0,'plaster',7.6);wall(5.25,24,1.5);door(7.5,24,3);wall(12.5,24,7)
wall(-7,30,12,1);wall(5,30,12,1);wall(-4,36,6);door(.9,36,3.8,0,'entry');wall(9.4,36,13.2)
door(-5,0,2.7,0,'door');door(13.9,0,2.7,0,'door')
function curtain(x,z,w,a,k){
 let g=group(high,'Drapes',x,z,a)
 b(g,0,8.12,0,w+.42,.07,.07,metal)
 let geo=new T.PlaneGeometry(w,7.45,160,5),p=geo.attributes.position
 for(let i=0;i<p.count;i++)p.setZ(i,.088*Math.cos(p.getX(i)*16))
 geo.computeVertexNormals();let o=mesh(g,geo,material(k,w/4,1),0,4.27,0);o.material.side=T.DoubleSide
 for(let i=-w/2;i<w/2;i+=.39)cyl(g,i,8,0,.046,.25,metal)
}
curtain(-.1,.42,6,0,'rose');curtain(8.35,.42,7,0,'aqua');curtain(15.58,6,6,-1,'aqua');curtain(15.58,15.55,6,-1,'grey');curtain(10.6,35.6,6,2,'rose')
function windowGrid(x,z,w,a,y,h){
 let g=group(high,'Window',x,z,a);b(g,0,y,0,w,h,.08,'#aac3c5')
 for(let t=-w/2;t<=w/2;t+=w/5)b(g,t,y,0,.055,h,.15,metal)
 for(let t=-h/2;t<=h/2;t+=.42)b(g,0,t+y,0,w,.04,.16,metal)
}
windowGrid(-4,35.79,4,2,7.75,1.7);windowGrid(-4,23.69,4,2,5.45,4)
for(let [x,z,a] of [[-6.76,30,1],[4.76,30,1],[10,12.23,0],[15.75,17,1],[-1,.24,0],[15.74,6,1],[11,35.75,0]]){
 let g=group(high,'Wall light',x,z,a);b(g,0,8,0,4,.2,.17,new T.MeshBasicMaterial({color:0xfffdf6}),.05)
}
for(let [x,z] of [[-1,30],[8,18],[-1,6],[10,6],[10,30]]){
 cyl(roof,x,9,z,.05,.95,white);cyl(roof,x,8.53,z,.43,.27,white)
 for(let a of [0,1.333,2.666])b(group(roof,'Fan',x,z,a),1.24,8.54,0,1.95,.065,.37,white,.025)
}

function counter(x,z,w,d){
 b(base,x,1.36,z,w-.15,2.7,d-.15,'#707b7b');b(base,x,2.82,z,w,.24,d,'granite',.035)
 for(let i=-d/2+.85;i<d/2;i+=1.7)b(base,x+w/2-.06,1.45,z+i,.08,2.36,1.62,'#87908e',.025)
}
counter(-6.8,20,2.05,7.65);counter(-3.02,22.83,5.52,2)
let rack=group(base,'Dish rack',-6.98,17.56)
for(let h of [3.04,3.83,4.62])b(rack,0,h,0,1.16,.085,2.06,'#378c79',.035)
for(let i of [-1,1])for(let j of [-1,1])cyl(rack,i*.52,3.97,j*.96,.054,2.1,'#34826a')
for(let i=0;i<8;i++)cyl(rack,0,4.94,-.78+i*.213,.41,.075,i%3?metal:white).rotation.x=1.31
b(base,-6.8,2.96,19.82,1.62,.08,2.35,metal,.035);b(base,-6.8,3,19.82,1.43,.03,2.11,'#526364')
cyl(base,-7.64,3.48,19.82,.052,1.12,metal);b(base,-7.32,4,19.82,.72,.1,.1,metal)
b(base,-3.8,3,22.8,2.8,.13,1.57,dark,.06)
for(let x of [-4.45,-3.15])cyl(base,x,3.1,22.8,.43,.08,metal)
b(base,.95,1.48,17.45,1.55,2.72,2.5,white,.06);b(base,.95,2.91,17.45,1.62,.18,2.55,'granite')
for(let i=0;i<3;i++)b(base,1.75,.68+i*.87,17.45,.06,.82,2.35,'#f9f7ef',.025)

function piece(name,x,z,a,w,d){
 let g=group(items,name,x,z,a);g.userData={w,d};pieces.push(g);shadow(g,0,0,w,d);return g
}
function legs(g,w,d,h,r=.15){
 for(let s of [-1,1])for(let t of [-1,1])b(g,s*(w/2-.19),h/2,t*(d/2-.19),r,h,r,wood,.035)
}
function sofa(x,z,a=0,n=3){
 let w=n*1.89+.87,g=piece(n>1?'Sofa':'Armchair',x,z,a,w,2.75),m=n>1?'wine':'blue',frame=n>1?m:wood
 if(n>1){for(let j=-14;j<=14;j++)b(g,j*.216,.49,1.327,.215,.86,.085,'wine',.04)};legs(g,w,2.75,.51);b(g,0,.73,0,w,.8,2.68,frame,.13)
 b(g,0,1.95,-1.11,w,2.3,.48,frame,.2)
 for(let t of [-1,1])b(g,t*(w/2-.22),1.52,0,.45,1.15,2.68,frame,.19)
 for(let i=0;i<n;i++){
 let u=(i-(n-1)/2)*1.89
 b(g,u,1.3,.26,1.87,.47,2.07,m,.15)
 b(g,u,2.26,-.79,1.88,1.58,.41,m,.17).rotation.x=-.12
 if(i!==1){let o=b(g,u,1.98,-.27,1.18,1.04,.43,i?'rug':'linen',.2);o.rotation.set(-.25,0,.21)}
 }return g
}
function table(x,z,a=0,small=false){
 let w=small?3.8:6,d=small?1.95:3.25,h=small?1.48:2.58,g=piece(small?'Coffee table':'Dining table',x,z,a,w,d)
 legs(g,w,d,h,.23);b(g,0,h-.18,0,w-.31,.32,d-.31,'walnut',.05);b(g,0,h,0,w,.18,d,small?'rug':'oak',.08)
 if(small)b(g,0,h+.1,0,w-.5,.03,d-.45,material('rug',3,2))
 return g
}
function chair(x,z,a=0){
 let g=piece('Chair',x,z,a,1.6,1.63);legs(g,1.6,1.63,1.49)
 b(g,0,1.5,0,1.6,.2,1.63,'walnut',.07)
 for(let i of [-1,1])b(g,i*.67,2.49,-.72,.14,2.3,.15,'walnut',.05)
 cyl(g,0,3.8,-.72,.29,.14,'walnut').rotation.x=pi/2;b(g,0,3.47,-.72,1.53,.63,.17,'walnut',.08);b(g,0,2.64,-.72,.43,1.35,.13,wood,.06);return g
}
function cabinet(x,z,a=0,w=3,h=6.6,k='walnut',name='Wardrobe',d=1.8){
 let g=piece(name,x,z,a,w,d);b(g,0,h/2,0,w,h,d,k,.052)
 for(let s of [-1,1]){b(g,w*s/4,h/2,d/2,w/2-.045,h-.22,.09,k,.04);b(g,s*.14,h*.51,d/2+.07,.045,.68,.08,metal)}
 b(g,0,h-.08,0,w+.1,.15,d+.09,k,.035);return g
}
function bed(x,z,a=0,k='check'){
 let g=piece('Double bed',x,z,a,5.4,6.9)
 b(g,0,.65,0,5.4,1.16,6.9,wood,.09);b(g,0,1.76,-3.32,5.48,3.35,.22,'walnut',.1)
 b(g,0,1.47,0,5.3,.59,6.62,white,.21)
 for(let s of [-1,1])b(g,s*1.27,1.96,-2.47,2.25,.49,1.25,k==='navy'?'wine':'rug',.23)
 b(g,0,1.77,.88,5.42,.32,4.99,material(k,2,3),.15)
 b(g,0,1.98,2.35,5.46,.13,1.35,k==='linen'?'wine':'rug',.06)
 return g
}
function tv(x,z,a=0){
 let g=cabinet(x,z,a,4.8,1.85,'oak','TV console',1.34)
 b(g,0,3.47,0,4.32,2.49,.16,dark,.06);b(g,0,3.47,.084,4.17,2.34,.02,'#121921')
 for(let s of [-1,1])b(g,s*1.55,2.11,0,.11,.42,.43,dark);return g
}
function rug(x,z){let g=piece('Rug',x,z,0,7,5);b(g,0,.028,0,7,.045,5,'rug');b(g,0,.054,0,6.63,.018,4.63,material('linen',4,3));return g}
sofa(-3.16,25.68);sofa(-5.4,29.08,1,1);sofa(-5.4,32.1,1,1);table(-2.2,29.65,1,true);tv(4.03,30,-1);cabinet(-2.55,35.03,0+2,2.6,3.32,'oak','Entry cabinet',1.34)
table(10.16,18,1);for(let z of [16,18,20]){chair(7.89,z,1);chair(12.43,z,-1)}
cabinet(14.84,14.9,-1,5,5,'oak','Sideboard');cabinet(14.84,18.79,-1,2.41,5.73,'#a4aaa9','Fridge',1.95);cabinet(14.78,21.62,-1,2.58,6.56,'red','Fridge',2.05)
bed(-3.29,6.14,1,'navy');cabinet(2.77,3,-1,3.3,6.5,wood);cabinet(-3.6,10.88,2,5.35,7,'walnut')
bed(12.15,6.62,-1);cabinet(14.8,2.05,-1,3,6.79,'walnut');cabinet(14.8,10.46,-1,2.35,6.8,'#236860');cabinet(5.21,3,1,3,3.6,'oak','Chest')
bed(10.36,32.13,2,'linen');cabinet(6.23,31,1,4,6.5,'#375337');cabinet(14.83,27,-1,4.12,5.5,'oak','Chest')
const options={'Sofa':sofa,'Armchair':(x,z)=>sofa(x,z,0,1),'Dining table':table,'Coffee table':(x,z)=>table(x,z,0,true),'Chair':chair,'Wardrobe':cabinet,'Double bed':bed,'TV console':tv,'Rug':rug}
for(let key in options)$('add').add(new Option(key,key))

const views=[
 ['Whole home','',[-11,42,55],[4,0,18],[42,0,21,34,53,56,96,72,112,136,142]],
 ['Living room','12 × 12',[3.56,5.1,34.6],[-3,3,26.4],[21,34,0]],
 ['Dining area','16 × 12',[2.3,5.2,23.65],[11,3.2,17],[53,56,42]],
 ['Kitchen','8 × 8',[.66,5.16,21.12],[-6.64,3.52,20.42],[96]],
 ['Bedroom 1','11 × 12',[1.54,5.12,10.1],[-3.28,3.35,4.32],[112]],
 ['Bedroom 2','12 × 12',[5.9,5.12,11.5],[12,3.23,5.24],[136,142]],
 ['Bedroom 3','11 × 12',[7.68,5.15,24.22],[10.68,3.15,32.66],[72]]]
let mode=0,index=0,yaw=0,pitch=0,selected,drag,needs=true,history=[],look=false
function dirty(){needs=true}
const outline=new T.BoxHelper(items,0x26735e);outline.visible=false;scene.add(outline)
function cut(){high.visible=!$('cut').checked;roof.visible=!!mode&&high.visible;dirty()}
function resize(){
 let w=innerWidth,h=innerHeight;renderer.setSize(w,h);cam.aspect=w/h
 cam.fov=mode?(w<h?93:70):Math.max(48,Math.atan(26/(50*cam.aspect))*360/pi)
 cam.updateProjectionMatrix();dirty()
}
function face(){cam.rotation.set(pitch,yaw,0,'YXZ');dirty()}
function view(i){
 mode=i;index=0;select(null);const [label,size,pos,target]=views[i]
 Array.from($('rooms').children).forEach((o,j)=>o.classList.toggle('active',j===i))
 orbit.enabled=!i;cam.position.fromArray(pos);orbit.target.fromArray(target);cam.lookAt(orbit.target)
 let e=new T.Euler().setFromQuaternion(cam.quaternion,'YXZ');yaw=e.y;pitch=e.x
 $('cut').checked=!i;cut();resize();if(!i)orbit.update()
 $('help').textContent=i?'Drag to look around   ·   WASD or arrows to walk   ·   Scroll to move   ·   Esc for overview':'Drag to orbit   ·   Scroll to zoom   ·   Right-drag to pan'
 photo()
}
orbit.maxPolarAngle=pi*.49;orbit.addEventListener('change',dirty)
views.forEach(([n,s],i)=>{let o=document.createElement('button');o.innerHTML=n+'<span>'+s+'</span>';o.onclick=()=>view(i);$('rooms').append(o)})
function photo(){let f=views[mode][4][index];$('pic').src=data[f];$('caption').textContent='Source video  /  '+(f/2).toFixed(1)+' s'}
$('ref').onclick=()=>$('photo').hidden=!$('photo').hidden
$('close').onclick=()=>$('photo').hidden=true
$('next').onclick=()=>{index=(index+1)%views[mode][4].length;photo();$('photo').hidden=false}
function select(g){
 selected=g;outline.visible=!!g;$('edit').hidden=!g
 if(g){$('name').textContent=g.name+' · '+g.userData.w+' × '+g.userData.d+' ft';outline.setFromObject(g);$('color').value=g.userData.tint||'#b59677'}
 dirty()
}
function tint(g,k){
 g.userData.tint=k
 for(let o of g.children)if(o.material!==shade){o.original??=o.material;o.material=k?material(k):o.original}
 dirty()
}
function finish(k){for(let o of painted){o.original??=o.material;o.material=k?material(k):o.original}model.userData.paint=k;dirty()}
function snapshot(){return [model.userData.paint,pieces.map(g=>[g.visible,g.position.clone(),g.rotation.y,g.userData.tint])]}
const initial=snapshot()
function remember(){history.push(snapshot());if(history.length>60)history.shift()}
function reload([k,states]){
 select(null);finish(k);pieces.forEach((g,i)=>{let s=states[i];g.visible=!!s&&s[0];if(s){g.position.copy(s[1]);g.rotation.y=s[2];tint(g,s[3])}})
}
$('undo').onclick=()=>{if(history.length)reload(history.pop())}
$('reset').onclick=()=>{remember();reload(initial);items.visible=$('show').checked=true}
$('paint').onchange=e=>{remember();finish(e.target.value)}
$('original').onclick=()=>{remember();finish(null)}
$('color').onchange=e=>{if(selected){remember();tint(selected,e.target.value)}}
$('restore').onclick=()=>{remember();tint(selected,null)}
$('rotate').onclick=()=>{remember();selected.rotation.y+=pi/2;select(selected)}
$('remove').onclick=()=>{remember();selected.visible=false;select(null)}
$('add').onchange=e=>{let fn=options[e.target.value];if(!fn)return;remember();let [x,z]=[[4,18],[-1,32],[4,17],[-3,19],[.6,6],[7,7],[10,27]][mode];items.visible=$('show').checked=true;select(fn(x,z));e.target.value=''}
$('cut').onchange=cut;$('show').onchange=e=>{items.visible=e.target.checked;select(null)}
let ray=new T.Raycaster,plane=new T.Plane(new V(0,1,0),0)
function point(e){ray.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),cam);return ray.ray.intersectPlane(plane,new V)}
canvas.addEventListener('pointerdown',e=>{
 if(e.button!==0)return
 let p=point(e),hit=items.visible&&ray.intersectObjects(pieces.filter(g=>g.visible),true).find(o=>o.object.material!==shade)
 if(hit&&p&&(!mode||e.shiftKey||selected===hit.object.parent)){
  select(hit.object.parent);drag={p,x:e.clientX,y:e.clientY,pos:selected.position.clone()};orbit.enabled=false;canvas.setPointerCapture(e.pointerId);e.stopImmediatePropagation()
 }else if(mode){look=[e.clientX,e.clientY,hit?.object?.parent];canvas.setPointerCapture(e.pointerId)}else select(null)
},true)
canvas.onpointermove=e=>{
 if(drag&&selected){
 let p=point(e);if(!p||Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<4)return
 if(!drag.started){remember();drag.started=true}
 let pos=p.sub(drag.p).add(drag.pos);if(pos.x<-8||pos.x>16||pos.z<0||pos.z>36)return
 selected.position.set(Math.round(pos.x*10)/10,0,Math.round(pos.z*10)/10);outline.update();dirty()
 }else if(look){
 yaw-=e.movementX*.005;pitch=T.MathUtils.clamp(pitch-e.movementY*.005,-1.48,1.48);face()
 }}
canvas.onpointerup=canvas.onpointercancel=e=>{
 if(look&&Math.hypot(e.clientX-look[0],e.clientY-look[1])<5)select(look[2]||null)
 drag=null;look=false;orbit.enabled=!mode
}
function walk(x,z){cam.position.add(new V(x,0,z).applyAxisAngle(new V(0,1,0),yaw));dirty()}
canvas.addEventListener('wheel',e=>{if(mode)walk(0,Math.sign(e.deltaY)*.62)})
window.onkeydown=e=>{
 if(e.key==='Escape')view(0)
 let m={w:[0,-.45],s:[0,.45],a:[-.45,0],d:[.45,0],arrowup:[0,-.45],arrowdown:[0,.45],arrowleft:[-.45,0],arrowright:[.45,0]}[e.key.toLowerCase()]
 if(mode&&m){e.preventDefault();walk(...m)}
}
window.onresize=resize
$('export').onclick=async()=>{
 $('status').textContent='Preparing model…'
 try{
 let copy=model.clone();copy.scale.setScalar(.3048);copy.children.find(g=>g.name==='Upper walls').visible=true;copy.children.find(g=>g.name==='Ceiling').visible=false
 copy.updateMatrixWorld(true);let out=await new GLTFExporter().parseAsync(copy,{binary:true,onlyVisible:true})
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([out]));a.download='House.glb';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);$('status').textContent='GLB prepared in meters, with full walls and open top.'
 }catch(e){$('status').textContent=e.message;console.error(e)}
}
view(0)
renderer.setAnimationLoop(()=>{if(needs){renderer.render(scene,cam);needs=false}})


