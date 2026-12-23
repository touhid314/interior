import book from './book.json'
import {Reflector} from 'three/examples/jsm/objects/Reflector.js'
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
import {GLTFExporter} from 'three/examples/jsm/exporters/GLTFExporter.js'
import data from './roomMaps.json'
const $=id=>document.getElementById(id),scene=new T.Scene,cam=new T.PerspectiveCamera(54,innerWidth/innerHeight,.035,250),renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}),canvas=renderer.domElement
document.body.prepend(canvas);renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setClearColor(0xe8e6df)
const orbit=new OrbitControls(cam,canvas),V=T.Vector3,pi=Math.PI
function group(parent,name,x=0,z=0,a=0){let g=new T.Group;parent.add(g);g.name=name;g.position.set(x,0,z);g.rotation.y=a*pi/2;return g}
const model=group(scene,'Home'),base=group(model,'Architecture'),items=group(model,'Furniture'),roof=group(model,'Ceiling'),high=group(model,'Upper walls'),loader=new T.TextureLoader(),cache={},shapes={},painted=[],pieces=[]
scene.add(new T.HemisphereLight(0xfffcf7,0xf3e6d9,1.82))
let sun=new T.DirectionalLight(0xfff8ea,1.47);sun.position.set(-6,14,7);scene.add(sun)
function material(k,u=1,v=1){
 if(k.isMaterial)return k
 let id=[k,u,v].join()
 if(cache[id])return cache[id]
 let opts={roughness:.78}
 if(data[k]){let m=loader.load(data[k],dirty);m.colorSpace=T.SRGBColorSpace;m.wrapS=m.wrapT=T.MirroredRepeatWrapping;m.repeat.set(u,v);m.anisotropy=4;opts.map=m}
 else opts.color=k
 let result=new T.MeshStandardMaterial(opts);illuminate(result);return cache[id]=result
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

function wall(x,z,l,a=0,k='plaster',bottom=0){
 for(let [lo,hi,p] of [[0,1.28,base],[1.28,H,high]]){
 lo=Math.max(lo,bottom);if(lo>=hi)continue
 let g=group(p,'Wall',x,z,a),o=b(g,0,(lo+hi)/2,0,l,hi-lo,.4,material(k,k==='plaster'?1:l/2,k==='plaster'?1:(hi-lo)/2))
 if(k==='plaster')painted.push(o)
 if(!lo)shadow(g,0,0,l*.83,.77);if(!lo)b(g,0,.23,0,l,.46,.435,'#b6afa2')
 if(hi===H){let cap=b(g,0,H-.37,0,l,.74,.54,k);if(k==='plaster')painted.push(cap)}
 }}
function door(x,z,w,a=0,kind='open'){
 wall(x,z,w,a,'plaster',7.25)
 let g=group(high,'Doorway',x,z,a)
 for(let s of [-1,1])b(g,s*(w/2-.06),3.62,0,.14,7.24,.44,'oak')
 b(g,0,7.21,0,w,.15,.34,'oak')
 if(kind==='open')return
 b(g,0,3.57,0,w-.21,7.14,.16,'oak')
 for(let s of [-1,1]){let o=mesh(g,new T.PlaneGeometry(w-.22,7.12),kind,0,3.57,s*.085);o.rotation.y=s===1?0:pi}
}
// Feet. The camera faces +Z for the plan, so the left edge is +X.
const X=17.97,split=5.57,K=.4,A=18.97,B=23.37,C=27.77,D=38.67,R=-1.3,L=R-13-5/12-.4
function slab(x1,x2,z1,z2,name){
 let start=base.children.length
 floor((x1+x2)/2,(z1+z2)/2,x2-x1,z2-z1)
 base.children[start].name=name+' slab'
 base.children[start+1].name=name+' finish'
}
slab(-8,split,0,12.4,'Main bedroom');slab(split,X,0,13.4,'Bedroom 2')
slab(-8,K,12.4,A,'Kitchen');slab(K,split,12.4,13.4,'Passage')
slab(K,X,13.4,C,'Dining');slab(R,K,A,B,'Recess')
slab(-8,K,B,C,'Common bath');slab(-8,split,C,D,'Living');slab(split,X,C,D,'Bedroom 3')
slab(-8,-.6,-4.9,0,'Main bath');slab(10.57,X,-4.9,0,'Bath 2')
slab(-.6,split,-4.9,0,'Main veranda');slab(split,10.57,-4.9,0,'Veranda 2')
function h(x1,x2,z,k){wall((x1+x2)/2,z,x2-x1,0,k)}
function v(x,z1,z2,k){wall(x,(z1+z2)/2,z2-z1,1,k)}
// Window returns and sliding tracks. Room side faces -X.
const openings=[["Bedroom 3", 17.97, 33.1, -1, 6, 2.75, 7.5, "Plan \u00b7 36 s", [13.85, 5.9, 33]], ["Dining \u00b7 showcase", 17.97, 16.5, -1, 4, 2.75, 7.5, "Plan \u00b7 26 s", [12.95, 5.27, 15.44]], ["Bedroom 2", 17.97, 5.9, -1, 6, 2.75, 7.5, "Plan \u00b7 71 s", [13, 5.6, 6]], ["Kitchen \u00b7 shaft", -5.58, 18.97, 2, 3.5, 3.87, 7.55, "Plan \u00b7 49 s", [-4.1, 5.4, 15.23]], ["Shared bath \u00b7 shaft", -5.11, 23.37, 0, 2, 5.84, 7.5, "Plan only", [-3.52, 5.35, 26.57]], ["Main bath", -4.15, -4.9, 0, 3, 5.84, 7.5, "Plan only", [-3.14, 5.22, -1.19]], ["Bedroom 2 bath", 14.54, -4.9, 0, 3, 5.84, 7.5, "Plan only", [13.19, 5.2, -1.19]], ["Living \u00b7 high grille", -3.49, 38.67, 2, 5, 7.04, 8.64, "4 s", [-3.7, 5.92, 34.91]]]
function opening([name,x,z,a,w,sill,top]){
 let bath=name.includes('bath'),finish=name.includes('Kitchen')?'stone':name.includes('Shared')?'marble':'plaster'
 let g=group(high,name+' window',x,z,a)
 g.userData={widthFt:w,sillFt:sill,headFt:top,source:'Approximate'}
 wall(x,z,w,a,finish,top)
 b(g,0,(1.28+sill)/2,0,w,sill-1.28,.4,finish)
 let low=group(base,'Window base',x,z,a)
 b(low,0,.64,0,w,1.28,.4,finish)
 b(low,0,.23,0,w,.46,.436,'#b6afa2')
 b(g,0,sill,0,w+.055,.093,.576,'marble',.012)
 let height=top-sill,mid=(sill+top)/2,al='#8d9696'
 for(let i of [-1,1])b(g,i*(w/2-.055),mid,-.083,.11,height,.194,al,.013)
 for(let y of [sill+.098,top-.085])b(g,0,y,-.066,w,.11,.26,al,.012)
 for(let i of [-1,1]){
 let xx=i*w/4
 for(let j of [-1,1])b(g,xx+j*(w/4-.084),mid,-.059+i*.05,.077,height-.2,.079,al)
 b(g,xx,mid,-.06+i*.05,w/2-.16,height-.34,.017,new T.MeshStandardMaterial({color:'#c9e3f3',transparent:true,opacity:bath?.72:.16,roughness:bath?.7:.12,depthWrite:false}))
 b(g,i*.148,mid,.048,.063,.29,.063,dark,.014)
 }
 for(let y=sill+.33;y<top-.1;y+=.45)b(g,0,y,.135,w,.041,.044,'#6d7371')
 for(let u=-w/2+.12;u<w/2;u+=(w-.24)/4)b(g,u,mid,.14,.039,height,.052,'#737978')
}
openings.forEach(opening)
function wallRun(a,b,f,vertical=false){
 for(let [,x,z,,w] of openings.filter(f).sort((l,r)=>l[vertical?2:1]-r[vertical?2:1])){
 let center=vertical?z:x
 if(vertical)v(x,a,center-w/2)
 else h(a,center-w/2,z,z===18.97?'stone':z===23.37?'marble':'plaster')
 a=center+w/2
 }
 let [,x,z]=openings.find(f)
 if(vertical)v(x,a,b)
 else h(a,b,z,z===18.97?'stone':z===23.37?'marble':'plaster')
}
wallRun(-4.9,D,o=>o[1]===X,true)

v(-8,-4.9,A);v(-8,B,D);v(split,-4.9,13.4);v(split,C,D)
wallRun(-8,2.1,o=>o[2]===D);door(3.8,D,3.4,0,'entry');h(5.5,X,D)
h(-8,K,C);h(split,5.99,C);door(7.52,C,3.06);h(9.05,X,C)
h(-8,1.96,12.4);door(3.51,12.4,3.1);h(5.06,split,12.4)
h(split,6,13.4);door(7.55,13.4,3.1);h(9.1,X,13.4)
// Painted dining face and open plaster returns. Kitchen-side finishes are separate tile courses.
v(K,12.4,15.98);wall(K,17.33,2.7,1,'plaster',7.25);v(K,18.68,A+.2)
v(K,B,23.74);door(K,25.03,2.58,1);v(K,26.32,C)
wallRun(-8,K-.2,o=>o[2]===A);wallRun(-8,K,o=>o[2]===B);v(R,A,B,'plaster')
h(-8,-3.37,0);door(-2.17,0,2.4);h(-.97,.14,0);door(2.55,0,4.82);h(4.96,6,0)
door(8,0,4);h(10,10.94,0);door(12.14,0,2.4);h(13.34,X,0)
v(-.6,-4.9,0);v(10.57,-4.9,0);wallRun(-8,-.6,o=>o[2]===-4.9&&o[1]<0);wallRun(10.57,X,o=>o[2]===-4.9&&o[1]>0)
for(let [x,w] of [[2.485,6.17],[8.07,5]]){
 let g=group(base,'Veranda railing',x,-4.9)
 b(g,0,.31,0,w,.62,.32,'#b2ab9c')
 for(let j=-w/2+.24;j<w/2;j+=.35)cyl(g,j,2,0,.027,2.8,dark)
 b(g,0,3.4,0,w,.11,.15,wood,.045)
}
const shaft=group(base,'Shared open void 13 ft 5 in by 4 ft')
for(let z of [A,B]){
 b(shaft,(R+L)/2,-4.85,z,R-L,9,.4,'#636f70')
 b(shaft,(-8+L)/2,.64,z,-8-L,1.28,.4,'#b4afa4')
 b(high,(-8+L)/2,5.39,z,-8-L,8.22,.4,'#dcd7cb')
}
for(let x of [R,L])b(shaft,x,-4.85,(A+B)/2,.4,9,B-A,'#536160')
for(let x of [-14,-12,-10,-8,-6,-4,-2])b(shaft,x,-6.8,A+.27,.05,5,.04,'#49585e')
 b(shaft,L,.64,(A+B)/2,.4,1.28,B-A,'#b4afa4')
b(high,L,5.39,(A+B)/2,.4,8.22,B-A,'#dcd7cb')
function inVoid(x,z){return x<R&&z>A&&z<B}
function bath(name,x,z,w,d,flip){
 const g=group(base,name,x,z);g.scale.x=flip?-1:1
 const porcelain='#fffdf5',steel='#687679'
 b(g,w/2,.025,-d/2,w,.045,d,material('stone',w/2,d/2))
 for(let j=1;j<w;j+=2)b(g,j,.05,-d/2,.012,.006,d,metal)
 for(let j=1;j<d;j+=2)b(g,w/2,.05,-j,w,.006,.012,metal)
 // Shower, WC and vanity are indicative.
 b(g,1.29,.085,-d/2,2.54,.07,d,'#a4b9ba')
 cyl(g,1.3,.13,-d+.6,.13,.018,steel)
 let fittings=group(high,'Shower',x,z);fittings.scale.x=g.scale.x; cyl(fittings,.12,4.93,-d/2,.04,4.4,steel)
 b(fittings,.64,7.1,-d/2,1.12,.078,.078,steel)
 cyl(fittings,1.17,7,-d/2,.35,.1,steel)
 cyl(g,.13,3.3,-d/2,.15,.2,metal).rotation.z=pi/2
 let glass=new T.MeshStandardMaterial({color:0x96c8cb,transparent:true,opacity:.23,depthWrite:false})
 b(fittings,2.64,3.45,-d+.95,.06,6.8,1.9,glass)
 for(let t of [-d,-d+1.9])cyl(fittings,2.64,3.45,t,.028,6.8,steel)
 let t=3.95
 shadow(g,t,-d+1.18,1.6,2.38)
 b(g,t,1.72,-d+.4,1.45,2.67,.69,porcelain,.12)
 cyl(g,t,3.07,-d+.4,.1,.02,steel)
 let bowl=lathe(g,t,0,-d+1.39,[[.389,.054],[.396,.15],[.342,.59],[.414,.794],[.599,.957],[.682,1.17],[.705,1.386],[.675,1.46],[.53,1.46],[.48,1.346],[.468,1.2],[.344,1.054],[.151,1.01],[0,1.009]],porcelain)
 bowl.scale.z=1.403
 cyl(g,t,1.083,-d+1.39,.347,.029,'#b1c2bc').scale.z=1.39
 let ring=mesh(g,new T.TorusGeometry(.62,.109,12,40),porcelain,t,1.51,-d+1.39);ring.rotation.x=pi/2;ring.scale.y=1.39
 let u=w-(w===8?1.97:1.12)
 b(g,u,1.45,-d+.76,2.05,2.2,1.47,'oak',.045)
 b(g,u,2.61,-d+.79,2.14,.15,1.54,porcelain,.06)
 let basin=lathe(g,u,2.67,-d+.85,[[.353,0],[.586,.061],[.624,.17],[.626,.233],[.612,.25],[.563,.249],[.54,.19],[.417,.098],[.157,.061],[0,.058]],porcelain)
 basin.scale.x=1.378
 cyl(g,u,3.02,-d+.16,.046,.83,steel);b(g,u,3.42,-d+.36,.09,.09,.45,steel)
 let mirror=group(high,'Mirror',x+(flip?-u:u),z-d+.06)
 b(mirror,0,5.16,0,2.04,2.94,.095,steel,.045);b(mirror,0,5.16,.054,1.93,2.82,.03,'#b5cccf')
}
bath('Main ensuite',-7.8,-.2,7,4.5,false);bath('Bedroom 2 ensuite',17.77,-.2,7,4.5,true);bath('Shared bathroom',-7.8,27.57,8,4,false)


function curtain(x,z,w,a,k){
 let g=group(high,'Drapes',x,z,a)
 b(g,0,8.12,0,w+.42,.07,.07,metal)
 if(x>17||z<1){
 g.name=z<1?'Veranda drape':'Curtain rail'
 for(let i of [-1,1]){
 let geo=new T.PlaneGeometry(w/2,7.60,100,19),p=geo.attributes.position
 for(let j=0;j<p.count;j++){
 let u=p.getX(j),v=(3.8-p.getY(j))/7.6,phase=u*17+v*.55*Math.sin(4*u)
 p.setXYZ(j,u+.014*Math.sin(v*6+u*4),p.getY(j)+.023*Math.sin(phase),.077*Math.cos(phase)+.018*Math.sin(phase*2))
 }
 geo.computeVertexNormals()
 let o=mesh(g,geo,material(k,1,1),i*w*.25,4.27,0);o.material.side=T.DoubleSide;o.name='Window curtain';o.userData.side=i;o.userData.span=w;o.userData.passage=z<1
 }
 for(let j=-w/2+.094;j<=w/2;j+=.37){
 mesh(g,new T.TorusGeometry(.092,.018,7,18),metal,j,8.081,0).rotation.y=pi/2
 }
 for(let side of [-1,1]){cyl(g,side*(w/2+.16),8.12,0,.069,.122,metal).rotation.z=pi/2
 rod(g,[side*(w/2+.105),8.12,-.239],[side*(w/2+.105),8.12,0],.03,metal)}
 return
 }
 let geo=new T.PlaneGeometry(w,7.45,160,5),p=geo.attributes.position
 for(let i=0;i<p.count;i++)p.setZ(i,.088*Math.cos(p.getX(i)*16))
 geo.computeVertexNormals();let o=mesh(g,geo,material(k,w/4,1),0,4.27,0);o.material.side=T.DoubleSide
 for(let i=-w/2;i<w/2;i+=.39)cyl(g,i,8,0,.046,.25,metal)
}
curtain(2.55,.43,5.13,0,'rose');curtain(8,.43,4.3,0,'aqua');curtain(17.54,5.9,6.28,-1,'aqua');curtain(17.61,16.5,4.6,-1,'grey');curtain(17.54,33.1,6.28,-1,'rose')

for(let [x,z,a] of [[-7.73,33,1],[5.3,33,1],[12,13.67,0],[17.7,19,1],[2,.27,0],[17.7,6,1],[17.7,33,1]]){
 let g=group(high,'Wall light',x,z,x>17||x===5.3?-1:a)
 b(g,0,8,-.018,4.04,.203,.108,'#eae6d9',.021)
 for(let j of [-1,1])b(g,j*1.955,8,.049,.102,.185,.121,white,.026)
 b(g,0,8,.072,3.811,.139,.109,new T.MeshBasicMaterial({color:0xfffdf6}),.049)
}
for(let [x,z] of [[-1,33],[9,20],[-1,6],[11,6],[11,33]]){
 cyl(roof,x,9,z,.05,.95,white);cyl(roof,x,8.53,z,.43,.27,white)
 cyl(roof,x,9.264,z,.176,.28,white)
 cyl(roof,x,8.382,z,.341,.077,'#dcd3bb')
 cyl(roof,x,8.591,z,.445,.033,'#a0957c')
 for(let a of [0,1.333,2.666]){
 let hub=group(roof,'Fan',x,z,a)
 b(hub,.541,8.538,0,.412,.067,.17,metal,.032)
 b(hub,1.482,8.54,0,1.658,.061,.362,white,.029).rotation.x=.116
 }
}

const kitchen=group(base,'Kitchen fittings'),chrome='#aeb4b5',black='#262323',green='#258267',crimson='#b22921'
function kitchenTiles(x,z,a,w){
 for(let [y,h,k] of [[.9,1.78,'lower'],[2.53,1.48,'lower'],[3.57,.6,'border'],[6.6,5.46,'upper']]){
 if(z===18.74&&y>4){
 for(let [u,t] of [[-7.77,-7.33],[-3.83,.17]])b(high,(u+t)/2,y,z,t-u,h,.042,material(k,(t-u)/2,4))
 b(high,-5.58,8.44,z,3.5,1.78,.042,material(k,1.75,1.4));continue
 }
 let g=group(y<1?base:high,'Tile course',x,z,a)
 b(g,0,y,0,w,h,.042,material(k,w/2,Math.max(1,h/1.38)))
 if(y>4)for(let j=4.95;j<9;j+=1.19)b(g,0,j,.025,w,.01,.012,'#9da5a4')
 }
}
kitchenTiles(-7.77,15.68,1,6.14);kitchenTiles(-3.8,12.63,0,7.94)
kitchenTiles(-3.8,18.74,2,7.94);kitchenTiles(.17,14.28,-1,3.35);kitchenTiles(.17,18.727,-1,.088)
b(high,-3.8,8.74,13.32,8,.55,1.46,white)
b(high,-7.23,8.74,16.39,1.12,.55,4.72,white)
b(high,-.42,8.74,16.39,1.2,.55,4.72,white)
b(high,-3.8,8.74,18.38,5.65,.55,.73,white)
b(high,-3.75,9.3,16.1,3.4,.1,.52,new T.MeshBasicMaterial({color:0xfffef8}))
// Stone shelf with a recessed basin, open underside and drain.
let stoneEdge=material('edge',2,1)
for(let [z,d] of [[13.48,1.68],[16.96,.8]]){
 b(kitchen,-6.78,2.82,z,1.94,.25,d,stoneEdge)
 b(kitchen,-6.78,2.96,z,1.94,.04,d,black)
}
for(let x of [-7.63,-5.93])b(kitchen,x,2.83,15.44,.24,.27,2.24,stoneEdge)
for(let x of [-7.53,-6.05])b(kitchen,x,2.68,15.44,.04,.62,2.25,chrome)
for(let z of [14.33,16.55])b(kitchen,-6.79,2.68,z,1.5,.62,.04,chrome)
b(kitchen,-6.79,2.36,15.44,1.52,.06,2.25,metal)
cyl(kitchen,-6.79,2.4,15.44,.112,.035,black)

for(let z of [12.8,16.85])b(kitchen,-6.82,1.38,z,1.81,2.7,.13,'lower')
b(kitchen,-7.43,.23,15.5,.58,.44,5.6,'lower')
let rack=group(kitchen,'Green dish rack',-6.93,13.49)
for(let i=0;i<4;i++){
 let y=3.12+i*.62
 b(rack,0,y,0,1.32,.09,1.54,green)
 b(rack,.62,y+.08,0,.06,.14,1.54,green)
 for(let j of [-1,1]){let o=cyl(rack,.02,y+.23,j*.34,.325,.24,i===3&&j===1?'#c87832':i===1?white:chrome);o.rotation.x=j*.35}
}
for(let i of [-1,1])for(let j of [-1,1])cyl(rack,i*.62,4.06,j*.74,.037,2.19,green)
for(let j=0;j<3;j++)cyl(rack,-.35,5.38,-.43+j*.43,.43,.085,metal).rotation.z=1.36
b(kitchen,-6.77,2.82,17.82,1.98,.27,1.84,black)
cyl(kitchen,-6.75,3.36,17.76,.53,.81,crimson);cyl(kitchen,-6.75,3.78,17.76,.56,.1,black);cyl(kitchen,-6.75,3.9,17.76,.1,.15,black)
b(kitchen,-4.02,2.46,17.76,3.52,.2,1.95,'edge')
b(kitchen,-4.02,2.58,17.76,3.52,.05,1.95,black)
b(kitchen,-2.36,1.21,17.76,.2,2.42,1.95,'edge')
b(kitchen,-4.02,2.78,17.78,3.05,.4,1.56,'#737a7e',.12)
for(let x of [-4.8,-3.24]){
 cyl(kitchen,x,3.01,17.8,.53,.07,black);cyl(kitchen,x,3.07,17.8,.32,.06,'#977857')
 cyl(kitchen,x,2.79,16.98,.107,.16,black).rotation.x=pi/2
 for(let a of [0,1])b(group(kitchen,'Pan support',x,17.8,a),0,3.13,0,1.09,.07,.06,black)
}
let cart=group(kitchen,'Pantry trolley',-.68,18.05)
for(let y of [.29,1.57,2.85]){
 b(cart,0,y,0,1.66,.14,1.22,black,.054)
 if(y<2)for(let i=0;i<3;i++){
 let x=(i-1)*.45;cyl(cart,x,y+.45,0,.18,.76,i===0?'#a37337':'#bfa664');cyl(cart,x,y+.88,0,.15,.11,crimson)}
}
for(let i of [-1,1])for(let j of [-1,1])cyl(cart,i*.74,1.55,j*.54,.05,2.72,'#cfb48b')
for(let [y,h,k] of [[3.26,.65,white],[4.03,.89,'#677879'],[4.96,.98,'#e0c79f']])cyl(cart,0,y,0,.53,h,k)
for(let y of [.48,1.67,2.86,4.05]){
 b(kitchen,-1.85,y,18.09,.74,.085,1.12,crimson)
 cyl(kitchen,-1.85,y+.36,18.11,.23,.61,'#c09a68')
}
for(let x of [-2.17,-1.53])for(let z of [17.58,18.59])cyl(kitchen,x,2.1,z,.03,4.2,crimson)
let side=pieceKitchen()
function pieceKitchen(){
 let g=group(kitchen,'Covered worktable',-1.62,13.61)
 for(let x of [-1.25,1.25])for(let z of [-.71,.71])b(g,x,1.28,z,.09,2.56,.09,black)
 b(g,0,2.6,0,3.09,.15,1.89,'cloth',.06)
 b(g,0,2.1,.93,3.08,.94,.045,'cloth')
 b(g,-1.52,1.99,0,.05,1.22,1.88,'cloth')
 cyl(g,0,2.71,0,.58,.045,'#aa945b')
 for(let x of [.64,1.06])cyl(g,x,2.94,.28,.17,.5,white)
 return g
}
b(kitchen,-4.93,.55,16.03,1,.13,.8,crimson,.06)
for(let x of [-5.31,-4.55])b(kitchen,x,.28,16.03,.1,.56,.73,crimson)


// Wash station in the dining recess. Local +Z faces into the room.
const vanity=group(base,'Dining washbasin',-1.1,21.17,1),niche=group(high,'Basin mirror and tiled wall',-1.1,21.17,1)
const enamel=new T.MeshStandardMaterial({color:0xfafafa,roughness:.22}),pewter='#85868b'
const gold=new T.MeshStandardMaterial({color:0xc5a464,roughness:.22,metalness:.8})
const polished=new T.MeshStandardMaterial({color:0xe6ebed,roughness:.18,metalness:.7})
const glow=new T.MeshBasicMaterial({color:0xf7fbff})
let randomState=27
function noise(){randomState=16807*randomState%2147483647;return randomState/2147483647}
const glaze=surface(2048,320,(p,w,h)=>{
 p.fillStyle='#f6f3ee';p.fillRect(0,0,w,h)
 for(let i=0;i<1400;i++){
 let x=noise()*w,y=noise()*h,angle=noise()*pi
 p.strokeStyle=['#292524','#544f47','#918882','#b5aaa1','#393933'][i%5];p.lineWidth=noise()*2.25+.7
 p.beginPath();p.moveTo(x,y)
 let n=3+noise()*11
 for(let j=0;j<n;j++){angle+=(noise()-.5)*1.3;x+=Math.cos(angle)*7;y+=Math.sin(angle)*6;p.lineTo(x,y)}
 p.stroke()
 }
})
const paintedBowl=new T.MeshStandardMaterial({map:glaze,roughness:.14})
const basinTile=material('marble')
const grout='#deddda'
for(let j=0;j<10;j++){
 let h=Math.min(1,9.45-j),g=j<2?vanity:niche
 for(let i of [-1,1]){
 let m=material('basinPorcelain',1,h)
 m.color.setRGB(.95,1.047,1.14);m.roughness=.39;m.bumpMap=m.map;m.bumpScale=.001
 b(g,i,j+h/2,.047,1.993,h-.008,.026,m,.003)
 }
 b(g,0,j,.049,4,.008,.014,grout)
 b(g,0,j+h/2,.048,.008,h,.018,grout)
 for(let i of [-1,1])b(g,1.993*i,j+h/2,.77,.014,h,1.53,'#edece7')
}
shadow(vanity,0,.84,3,1.57)
for(let x of [-1.33,1.33])for(let z of [.23,1.44])b(vanity,x,.255,z,.145,.5,.15,pewter,.018)
b(vanity,0,1.45,.817,2.92,1.94,1.46,pewter,.025)
b(vanity,0,.51,.86,2.96,.095,1.55,pewter,.012)
b(vanity,0,2.5,.86,2.98,.36,1.56,pewter,.02)
b(vanity,0,2.712,.88,3.1,.074,1.65,basinTile,.025)
function handle(x,y){
 let pin=cyl(vanity,x,y,1.687,.057,.083,polished);pin.rotation.x=pi/2
 mesh(vanity,new T.IcosahedronGeometry(.053,1),polished,x,y,1.739)
}
for(let s of [-1,1]){
 b(vanity,s*.985,1.43,1.6,.951,1.73,.103,enamel,.018)
 for(let y of [1.025,1.45,1.875])mesh(vanity,new T.TorusGeometry(.325,.016,10,80),enamel,s*.985,y,1.654)
 handle(s*.623,1.876)
}
for(let y of [.987,1.878]){b(vanity,0,y,1.6,.945,.838,.103,enamel,.015);handle(0,y)}
function vessel(points,m){
 let geo=new T.LatheGeometry(points.map(([x,y])=>new T.Vector2(x,y)),144)
 let o=mesh(vanity,geo,m,0,2.76,.975);o.scale.z=.58;m.side=T.DoubleSide
}
vessel([[.76,0],[.87,.012],[.96,.067]],gold)
vessel([[.96,.067],[1.01,.105],[1.058,.19],[1.076,.28],[1.071,.37],[1.052,.445],[1.025,.51],[.998,.545]],paintedBowl)
vessel([[.998,.545],[.99,.566],[.98,.575],[.946,.575]],gold)
vessel([[.946,.575],[.928,.567],[.925,.532],[.901,.436],[.85,.325],[.727,.22],[.592,.179],[.32,.151],[.08,.144],[0,.144]],enamel)
cyl(vanity,0,2.915,.975,.105,.025,polished)
cyl(vanity,0,2.786,.25,.095,.074,polished)
cyl(vanity,0,3.206,.25,.06,.87,polished)
cyl(vanity,0,3.636,.25,.078,.101,polished)
b(vanity,.059,3.74,.25,.21,.026,.076,polished,.012)
cyl(vanity,0,3.697,.25,.026,.083,polished)
mesh(vanity,new T.TubeGeometry(new T.CatmullRomCurve3([new V(0,3.514,.25),new V(0,3.52,.42),new V(0,3.513,.638),new V(0,3.45,.69)]),24,.039,18,false),polished,0,0,0)
function capsule(r){
 let s=new T.Shape();s.moveTo(r,-.45);s.lineTo(r,.45);s.absarc(0,.45,r,0,pi,false);s.lineTo(-r,-.45);s.absarc(0,-.45,r,pi,2*pi,false);return s
}
function bezel(outer,inner,depth,m){
 let s=capsule(outer);s.holes.push(capsule(inner))
 mesh(niche,new T.ShapeGeometry(s,64),m,0,5.38,depth)
}
mesh(niche,new T.ExtrudeGeometry(capsule(.79),{depth:.095,curveSegments:50,bevelThickness:.008,bevelSize:.01,bevelSegments:3}),polished,0,5.38,.076)
bezel(.716,.596,.187,glow)
mesh(niche,new T.ShapeGeometry(capsule(.597),64),new T.MeshStandardMaterial({color:0xbccad1,metalness:.7,roughness:.09}),0,5.38,.188)
const liveMirror=new Reflector(new T.ShapeGeometry(capsule(.596),64),{textureWidth:768,textureHeight:768,multisample:0,color:0xbcbcbc,clipBias:.0004})
scene.add(liveMirror);liveMirror.rotation.y=pi/2;liveMirror.position.set(-.905,5.38,21.17)
b(niche,0,4.5,.202,.071,.063,.014,new T.MeshBasicMaterial({color:0x2985ed}),.006)
b(niche,0,7.51,.17,2.12,.282,.215,'#d6d5d2',.026)
b(niche,0,7.51,.24,1.82,.208,.11,glow,.037)
b(niche,1.974,4.58,.84,.041,.4,.237,enamel,.013)
b(niche,1.922,4.61,.84,.081,.123,.094,white,.015)
mesh(niche,new T.TubeGeometry(new T.CatmullRomCurve3([new V(.7,4.55,.125),new V(1.32,3.95,.16),new V(1.89,4.25,.33),new V(1.93,4.61,.84)]),48,.009,8,false),white,0,0,0)


// Visible faceplates and fittings. Plate module layouts are estimates.
const fittings=group(high,'Wall fittings'),faceWhite=new T.MeshStandardMaterial({color:0xf7f6f2,roughness:.46})
function cable(g,m,r,...coords){
 return mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(coords.map(v=>new V(...v))),38,r,8,false),m,0,0,0)
}
function plate(name,x,y,z,a,modules){
 let g=group(fittings,name,x,z,a),w=.177*modules.length+.092;g.position.y=y
 b(g,0,0,.014,w,.31,.036,'#bfbeb6',.012)
 b(g,0,0,.04,w-.013,.301,.046,faceWhite,.019)
 for(let i=0;i<modules.length;i++){
 let u=(i-(modules.length-1)/2)*.177,t=modules[i]
 b(g,u,0,.065,.168,.229,.014,'#cccac6',.006)
 b(g,u,0,.077,.152,.216,.019,faceWhite,.009)
 if(t==='s'||t==='r'){
 let key=b(g,u,0,.093,.126,.173,.024,faceWhite,.01);key.rotation.x=.11
 if(t==='r')b(g,u,.049,.115,.082,.054,.01,'#91222a',.004)
 }
 if(t==='o'||t==='p'){
 for(let [v,h] of [[0,.055],[-.045,-.031],[.045,-.031]])cyl(g,u+v,h,.091,.014,.012,dark).rotation.x=pi/2
 if(t==='p')b(g,u,0,.153,.138,.134,.128,black,.019)
 }
 if(t==='d'){cyl(g,u,0,.115,.072,.06,faceWhite).rotation.x=pi/2;b(g,u,.044,.149,.009,.031,.009,metal)}
 }
 return g
}
let box=group(fittings,'Entrance distribution panel',.54,38.446,2)
b(box,0,6.25,.018,1.55,1.28,.067,'#a4a6a0',.021);b(box,0,6.25,.064,1.48,1.2,.043,'#cacbc6',.017)
b(box,.656,6.32,.123,.075,.27,.07,dark,.012);b(box,-.4,5.91,.094,.136,.156,.018,'#245c4e')
plate('Entry switches and control',.54,4.32,38.446,2,'ssdsos')
let wire=group(fittings,'Entry charging lead',.54,38.446,2)
cable(wire,white,.011,[.26,4.33,.122],[.26,3.72,.143],[.27,3.4,.38],[.78,3.375,.82],[.55,3.375,1.04])
b(wire,.26,4.32,.138,.14,.14,.12,white,.02)
let port=group(fittings,'Low round opening beside TV',5.36,36.29,-1)
for(let [r,m,z] of [[.084,metal,.016],[.062,'#352f27',.031]])cyl(port,0,1.03,z,r,.023,m).rotation.x=pi/2
plate('Dining switch bank',10.92,4.28,27.562,2,'sddss')
plate('Low plugged socket',11,1.06,27.562,2,'ps')
cable(fittings,black,.012,[11.09,1.06,27.35],[11.13,.48,27.33],[11.2,.044,27.28],[11.97,.044,27.15],[13,.044,27.27],[15.35,.05,27.19],[15.94,1.96,27.22])
plate('High dining wall plate',9.57,7.7,13.615,0,'o')
b(fittings,9.26,7.7,13.65,.238,.44,.13,'#8995a3',.02)
plate('Shared bathroom switch',.616,4.19,26.93,1,'s')
plate('Kitchen cooker socket',-7.55,4.42,18.71,2,'p')
cable(fittings,black,.018,[-7.55,4.42,18.493],[-7,4.25,18.44],[-6.98,3.05,18.52],[-6.53,3.01,18.26],[-6.27,3.2,17.77])
plate('Main ensuite switch bank',-4.01,4.1,.214,0,'rrss')
plate('Main bedroom controls',.98,4.25,12.192,2,'dsss')
plate('Bedroom 2 bank',9.96,4.28,13.19,2,'dsss')
plate('Bedroom 2 bath switch',14.17,4.1,.215,0,'sr')
plate('Bedroom 2 high socket',17.755,7.4,10.08,-1,'o')
plate('Bedroom 2 marked switch',17.755,4.14,9.85,-1,'r')
plate('Bedroom 3 controls',5.784,4.32,29.63,1,'ssds')
// Add actual depth to the entry hardware and ceiling rails.
let entry=group(fittings,'Entry locks and lever',3.8,38.58,2)
for(let y of [2.57,3.23,3.83,4.2]){cyl(entry,1.216,y,.042,.083,.072,polished).rotation.x=pi/2;b(entry,1.216,y,.085,.014,.047,.013,dark)}
rod(entry,[1.216,3.23,.06],[1.216,3.23,.23],.046,polished)
rod(entry,[1.216,3.23,.23],[.76,3.23,.23],.042,polished)
for(let y of [1.47,4.61,6.7])b(entry,1.29,y,.051,.588,.048,.047,polished,.014)
cyl(entry,0,4.95,.021,.041,.068,bronzeFinish()).rotation.x=pi/2
function bronzeFinish(){return gold}
for(let [x,z,w] of [[3.51,12.71,3.7],[7.55,13.71,3.75],[7.52,27.45,3.75],[2.98,27.57,4.64]]){
 rod(fittings,[x-w/2,7.66,z],[x+w/2,7.66,z],.031,polished)
 for(let i of [-1,1])mesh(fittings,new T.SphereGeometry(.074,12,8),polished,x+i*w/2,7.66,z)
}
b(fittings,.617,8.23,25.05,.068,1.12,2.32,'oak')
b(fittings,.664,8.23,25.05,.043,.95,2.17,'#c49955')
for(let [x,z,a] of [[11.64,27.51,0],[-7.72,6.23,1],[5.85,30.54,1]])b(fittings,x,8,z,a?.16:3.98,.2,a?3.98:.16,glow,.045)
for(let [x,z] of [[2.48,25.57],[5.27,25.57]]){
 cyl(roof,x,9.419,z,.188,.09,metal);cyl(roof,x,9.36,z,.13,.03,glow)
}
// Sink service details and flexible drain.
let water=group(base,'Kitchen sink plumbing')
cyl(water,-7.68,3.72,15.46,.099,.15,polished).rotation.z=pi/2
rod(water,[-7.59,3.72,15.46],[-7.59,3.72,15.73],.051,polished)
cable(water,polished,.035,[-7.6,3.72,15.46],[-7.57,4.26,15.46],[-7.45,4.42,15.46],[-7.04,4.45,15.46],[-6.96,4.28,15.46])
cyl(water,-6.96,4.248,15.46,.051,.093,polished)
for(let j=-2;j<=2;j++)b(water,-7.503,2.836,15.44+j*.065,.013,.102,.025,dark,.008)
cyl(water,-6.79,2.09,15.44,.108,.54,dark)
cyl(water,-6.79,2.246,15.44,.142,.087,metal)
cable(water,'#373637',.069,[-6.79,1.96,15.44],[-6.8,1.76,15.38],[-7.06,1.55,15.24],[-7.25,.49,15.19])
cyl(water,-7.25,.487,15.19,.091,.392,white)
rod(water,[-7.69,2.06,14.53],[-7.35,2.06,14.53],.048,polished)
cyl(water,-7.35,1.968,14.53,.055,.24,polished)
rod(water,[-7.48,2.132,14.44],[-7.48,2.132,14.62],.027,polished)
// Dining vanity wall point and waste.
b(niche,1.941,4.62,.84,.068,.092,.097,white,.011)
for(let t of [-1,1])cyl(niche,1.959,4.47,.84+.046*t,.012,.024,metal).rotation.z=pi/2
cyl(vanity,0,2.93,.975,.057,.012,dark)
for(let i=0;i<8;i++)cyl(vanity,.08*Math.cos(i*pi/4),2.93,.975+.08*Math.sin(i*pi/4),.009,.009,dark)


function piece(name,x,z,a,w,d){
 let g=group(items,name,x,z,a);g.userData={w,d};pieces.push(g);shadow(g,0,0,w,d);return g
}
function legs(g,w,d,h,r=.15){
 for(let s of [-1,1])for(let t of [-1,1])b(g,s*(w/2-.19),h/2,t*(d/2-.19),r,h,r,wood,.035)
}
// Cloth sewn from two curved panels. The outer vertices form the piping.
const weaveMap=surface(256,256,(p,w,h)=>{
 const im=p.createImageData(w,h)
 let n=1969
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 n=n*16807%2147483647
 let v=85+48*n/2147483647+((x%4<2)!=(y%4<2)?42:0)
 im.data.set([v,v,v,255],(y*w+x)*4)
 }p.putImageData(im,0,0)
})
weaveMap.colorSpace=T.NoColorSpace;weaveMap.repeat.set(3,3)
function cloth(k,u=1,v=1){
 let m=material(k,u,v)
 m.roughness=.94;m.bumpMap=weaveMap;m.bumpScale=.008;m.side=T.DoubleSide
 return m
}
function drape(g,nu,nv,k,fn){
 let geo=new T.PlaneGeometry(1,1,nu,nv),p=geo.attributes.position,uv=geo.attributes.uv
 for(let i=0;i<p.count;i++)p.setXYZ(i,...fn(uv.getX(i),1-uv.getY(i)))
 geo.computeVertexNormals()
 return mesh(g,geo,k,0,0,0)
}
function cushion(g,x,y,z,w,h,r,k,rx,rz,edge){
 const place=o=>{o.position.set(x,y,z);o.rotation.set(rx,0,rz)}
 function shape(u,v,side){
 let a=2*u-1,b=1-2*v,full=Math.max(0,(1-a*a)*(1-b*b))
 let pinch=.027*Math.cos(23*a+3*b)*Math.sin(19*b-2*a)*Math.pow(Math.max(Math.abs(a),Math.abs(b)),4)
 return [a*w*.5*(.968+.035*b*b),b*h*.5*(.969+.032*a*a),side*r*Math.pow(full,.43)+pinch+.027*Math.sin(5*a+2*b)]
 }
 for(let side of [1,-1])place(drape(g,20,17,cloth(k),(u,v)=>shape(side===1?u:1-u,v,side)))
 let pts=[]
 for(let j=0;j<4;j++)for(let i=0;i<12;i++){
 let a=i/12;pts.push(new V(...shape(j===0?a:j===1?1:j===2?1-a:0,j===0?0:j===1?a:j===2?1:1-a,0)))
 }
 place(mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts,true),64,.012,6,true),edge,0,0,0))
}
function skirt(g,w,d,h,fall,k,freq){
 for(let i of [1,-1])for(let side of [true,false]){
 let length=side?d:w,n=Math.round(freq*length)
 drape(g,n*9,7,cloth(k,side?2:4,1),(u,v)=>{
 let a=2*pi*n*u+.3*v*Math.sin(17*u),x=length*(u-.5),y=h-v*(fall+.027*Math.sin(27*u)+.019*Math.sin(2*a))
 let z=(side?w:d)/2+.012+v*.018+(.015+.032*v)*Math.cos(a)
 return side?[i*z,y,x]:[x,y,i*z]
 })
 }
}
function quilt(g,k){
 let main=k==='navy',third=k==='linen'
 let base=main?'#e9bfb9':third?'#efbe98':'#e3d7c3'
 b(g,0,1.47,0,5.3,.59,6.49,cloth(base),.21)
 for(let s of [-1,1])cushion(g,s*1.26,2.08,-2.47,2.31,1.28,.33,main?'#e5a5a0':third?'#f3c7c4':'#644253',-.91,s*.047,base)
 if(!third)cushion(g,-1.19,2.42,-1.91,1.29,.97,.285,main?'wine':'navy',-.31,.137,base)
 const ripples=(a,v)=>.044*Math.cos(13*a+4*v)+.031*Math.sin(21*a+7*v)+.022*Math.cos(31*v+6*a)+.022*Math.cos(17*a-23*v)
 function coords(u,v){
 let a=(u-.5)*2,bend=Math.max(0,Math.abs(a)-.84)/.16,drop=Math.max(0,v-.947)/.053
 let x=2.69*Math.sin(a*1.62)+.035*Math.sin(19*v)*bend
 let z=-1.7+5.01*v+.097*Math.cos(5*a+1)*Math.exp(-6*v)
 let y=1.985+ripples(a,v)-(.36+.05*Math.sin(17*v))*bend**1.65-.148*drop*drop+.05*Math.exp(-Math.pow((v-.06)*22,2))
 return [x,y,z]
 }
 drape(g,60,40,cloth(main?'duvet':third?'creamPrint':'plaid',main?2:third?3:1,main?3:third?3:1),coords)
 // The blanket is folded back over the quilt.
 let top=main?'duvet':third?'crimsonCloth':'#ebe3ce'
 function fold(u,v){
 let a=2*u-1,s=third?.07+.82*u:main?.055+.91*u:.474+.512*u
 let t=third?.025+.28*v+.08*u:main?.13+.41*v+.125*Math.sin(u*4):.025+.956*v
 let [x,y,z]=coords(s,t)
 return [x,y+.135+.038*Math.cos(8*a+7*v)+.029*Math.sin(13*v+4*a)+.05*Math.exp(-v*7),z]
 }
 drape(g,55,32,cloth(top,main?2:1,1),fold)
 for(let axis of [0,1])for(let edge of [0,1]){
 drape(g,48,6,cloth(top),(u,v)=>{
 let [x,y,z]=axis?fold(edge,u):fold(u,edge)
 let push=(edge?1:-1)*.036*Math.sin(pi*v)
 return [x+(axis?push:0),y-.152*v,z+(axis?0:push)]
 })
 }
 if(third){
 for(let s of [-1,1]){let o=mesh(g,new T.SphereGeometry(.19,18,10),'oak',2.58*s,1.96,3.32);o.scale.set(.7,1,.7)}
 }
}
function carvedTop(g,x,y,z,w,h,m){
 let path=new T.Shape()
 path.moveTo(-w/2,0)
 for(let i=0;i<=90;i++){
 let u=i/90,a=u*pi
 path.lineTo(w*(u-.5),(.255+.55*Math.sin(a)**1.6+.118*Math.cos(6*a+pi)+.042*Math.cos(18*a+pi))*h)
 }
 path.lineTo(w/2,0);path.closePath()
 mesh(g,new T.ExtrudeGeometry(path,{depth:.106,bevelThickness:.017,bevelSize:.014,bevelSegments:2}),m,x,y,z)
}
function sofa(x,z,a=0,n=3){
 let w=n*1.89+.87,g=piece(n>1?'Sofa':'Armchair',x,z,a,w,2.75),m=n>1?'wine':'tapestry',frame=n>1?'wine':'walnut'
 legs(g,w,2.75,.51)
 b(g,0,.79,0,w-.06,.74,2.62,frame,.126)
 b(g,0,1.95,-1.11,w-.08,2.28,.42,frame,.17)
 carvedTop(g,0,2.955,-1.22,w-.25,n>1?.65:.68,frame)
 if(n>1)skirt(g,w-.068,2.69,1.123,.929,'wine',3.9)
 for(let s of [-1,1]){
 let x=s*(w/2-.219)
 if(n>1){
 b(g,x,1.507,0,.43,1.13,2.68,cloth('wine'),.18)
 b(g,x,2.014,0,.49,.32,2.49,cloth('wine'),.15)
 }else{
 lathe(g,x,.02,1.132,[[.102,0],[.122,.12],[.07,.6],[.115,.78],[.08,1.47],[.135,1.8],[.12,2.05]],frame)
 b(g,x,2.115,0,.337,.19,2.69,frame,.087)
 for(let j=-2;j<=2;j++)b(g,x,1.48,j*.34,.069,1.18,.084,wood,.03)
 for(let i=0;i<4;i++)mesh(g,new T.TorusGeometry(.103,.026,6,18),wood,s*(.22+.205*i),3.235-.05*i,-1.084)
 }}
 for(let i=0;i<n;i++){
 let u=(i-(n-1)/2)*1.89
 b(g,u,1.29,.24,1.87,.455,2.086,cloth(m),.145)
 b(g,u,2.31,-.8,1.88,1.515,.448,cloth(m),.177).rotation.x=-.136
 if(i!==1)cushion(g,n===1?u:i?.48:-1.86,2.067,-.255,1.087,1.084,.26,n===1?'leafPrint':i?'goldPrint':'#926664',-.24,i?-.175:.21,wood)
 }
 if(n>1){
 // Two straps and a side pocket on the red bag visible at the right end of the sofa.
 b(g,1.91,1.978,.034,1.383,.915,.727,'#a92b22',.153)
 b(g,1.91,1.922,.36,1.19,.514,.113,'#bb352d',.05)
 b(g,1.91,2.14,.426,1.158,.043,.03,dark,.014)
 for(let z of [-.309,.397])for(let side of [-1,1]){
 b(g,1.91+side*.338,2.18,z,.104,.451,.042,dark,.018)
 }
 for(let z of [-.29,.386])cable(g,dark,.047,[1.572,2.37,z],[1.666,2.588,z],[1.91,2.64,z],[2.15,2.588,z],[2.248,2.37,z])
 }
 return g
}


function table(x,z,a=0,small=false){
 let w=small?3.8:6,d=small?1.95:3.25,h=small?1.48:2.58,g=piece(small?'Coffee table':'Dining table',x,z,a,w,d)
 legs(g,w,d,h,.23);b(g,0,h-.18,0,w-.31,.32,d-.31,'walnut',.05);b(g,0,h,0,w,.18,d,small?'rug':'oak',.08)
 if(!small){
 material('diningTop',2,2).roughness=.15
 for(let i of [-1,1]){
 b(g,0,h-.214,i*1.489,5.57,.08,.103,'oak',.015)
 for(let j of [-1,1])b(g,j*2.69,h-.41,i*1.406,.524,.385,.156,'walnut',.046).rotation.z=j*.4
 }
 
 b(g,0,h+.104,0,w-.05,.032,d-.045,material('diningTop',2,2),.015)
 for(let i of [-1,1])for(let j of [-1,1])lathe(g,i*2.81,0,j*1.432,[[.16,0],[.143,.14],[.18,.25],[.12,.43],[.13,1.2],[.21,1.6],[.174,1.75],[.256,2.11],[.23,2.49]],'walnut')
 }
 if(small){
 skirt(g,w,d,h+.04,.66,'wicker',3)
 for(let [u,v,k,y] of [[.37,.37,'#e7d9bd',.105],[.5,.5,'#b4a783',.115],[.64,.64,'rug',.125]])b(g,0,h+y,0,w-u,.015,d-v,k)
 b(g,-.5,h+.161,.18,.799,.084,.204,'#232226',.031)
 for(let i=0;i<6;i++)for(let j of [-1,1])b(g,-.756+i*.103,h+.211,.18+j*.043,.048,.011,.048,i===0&&j===1?'#a33933':'#bdbbb6',.004)
 }
 return g
}
function chair(x,z,a=0){
 let g=piece('Chair',x,z,a,1.6,1.63);legs(g,1.6,1.63,1.49)
 b(g,0,1.5,0,1.6,.2,1.63,'walnut',.07)
 for(let i of [-1,1])b(g,i*.67,2.49,-.72,.14,2.3,.15,'walnut',.05)
 carvedTop(g,0,3.122,-.821,1.43,1.128,'walnut')
 let p=new T.Shape()
 p.moveTo(-.128,1.49);p.quadraticCurveTo(-.178,2.5,-.303,2.85);p.quadraticCurveTo(-.43,3.42,0,3.57)
 p.quadraticCurveTo(.43,3.42,.303,2.85);p.quadraticCurveTo(.178,2.5,.128,1.49);p.closePath()
 mesh(g,new T.ExtrudeGeometry(p,{depth:.095,bevelSize:.026,bevelThickness:.028,bevelSegments:3}),'walnut',0,0,-.773)
 for(let s of [1,-1]){
 cable(g,'walnut',.066,[s*.671,3.46,-.692],[s*.52,3.61,-.692],[s*.272,3.348,-.692],[s*.138,3.18,-.692])
 for(let j of [0,1,2])mesh(g,new T.TorusGeometry(.082,.027,7,18),wood,s*(.14+.15*j),3.727-.117*j,-.705)
 rod(g,[-.647,1.03,s*.619],[.647,1.03,s*.619],.055,'walnut')
 }
 return g
}
function cabinet(x,z,a=0,w=3,h=6.6,k='walnut',name='Wardrobe',d=1.8){
 let g=piece(name,x,z,a,w,d);b(g,0,h/2,0,w,h,d,k,.052)
 for(let s of [-1,1]){b(g,w*s/4,h/2,d/2,w/2-.045,h-.22,.09,k,.04);b(g,s*.14,h*.51,d/2+.07,.045,.68,.08,metal)}
 if(name==='Wardrobe'&&k==='walnut'){
 for(let i of [-1,1])for(let j of [-1,1])b(g,i*w/4,h*(j>0?.73:.26),d/2+.068,w*.408,h*.408,.056,'walnut',.024)
 b(g,0,h-.265,0,w+.064,.107,d+.11,wood,.032)
 }
 b(g,0,h-.08,0,w+.1,.15,d+.09,k,.035);return g
}
function bed(x,z,a=0,k='check'){
 let g=piece('Double bed',x,z,a,5.4,6.9)
 b(g,0,.65,0,5.4,1.16,6.9,wood,.09);b(g,0,1.76,-3.32,5.48,3.35,.22,'walnut',.1)
 if(k==='navy'){
 let ebony='#311d1c'
 g.children.at(-1).material=material(ebony)
 for(let t of [-1,1]){
 b(g,1.28*t,2.64,-3.197,2.44,1.279,.048,'#412824',.022)
 b(g,1.28*t,2.64,-3.165,2.31,1.15,.041,ebony,.018)
 for(let n=0;n<3;n++){
 let x=t*(1.04+.33*n)
 cable(g,'#533631',.026,[x-t*.35,2.24,-3.125],[x,2.52,-3.125],[x+t*.2,2.95,-3.125],[x+t*.42,3.095,-3.125])
 }}
 }
 if(k==='check'){
 g.children.at(-1).visible=false
 for(let y of [1.92,3.18])b(g,0,y,-3.32,5.31,.204,.18,wood,.035)
 for(let i=-6;i<=6;i++)b(g,i*.389,2.53,-3.32,.104,1.26,.135,wood,.02)
 for(let y of [1.37,1.88])b(g,0,y,3.32,5.34,.149,.16,wood,.023)
 }
 if(k==='linen')mesh(g,new T.SphereGeometry(1,40,20),'oak',0,2.86,-3.32).scale.set(2.45,.96,.103)
 
 quilt(g,k)
 return g
}
function tv(x,z,a=0){
 let g=piece('TV and covered table',x,z,a,4.55,1.85)
 for(let i of [-1,1])for(let j of [-1,1])rod(g,[i*1.84,0,j*.73],[i*1.65,1.84,j*.65],.047,dark)
 b(g,0,1.86,0,4.55,.13,1.85,'rug',.054)
 skirt(g,4.54,1.84,1.91,.805,'tvLace',3)
 material('#121921').roughness=.096
 for(let i=-11;i<=11;i++)b(g,i*.195,1.103,.953,.19,.084,.051,'rug',.022)
 b(g,0,3.47,0,4.32,2.49,.16,dark,.06);b(g,0,3.47,.084,4.17,2.34,.02,'#121921')
 for(let s of [-1,1])b(g,s*1.55,2.11,0,.11,.42,.43,dark);return g
}
sofa(-3.74,29.42);sofa(-6.34,32.49,1,1);sofa(-6.34,35.45,1,1);table(-3,33.17,1,true);tv(4.18,33,-1);cabinet(.48,37.64,2,2.6,3.32,'oak','Entry cabinet',1.34)
function rod(g,a,z,r,m){
 let start=new V(...a),end=new V(...z),v=end.clone().sub(start),p=start.lerp(end,.5)
 let o=cyl(g,p.x,p.y,p.z,r,v.length(),m);o.quaternion.setFromUnitVectors(new V(0,1,0),v.normalize());return o
}
function lathe(g,x,y,z,pts,m){return mesh(g,new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),32),m,x,y,z)}
function panel(g,x,y,z,w,h,m){return mesh(g,new T.PlaneGeometry(w,h),m,x,y,z)}
function fridge(x,z,red){
 let w=red?2.25:2,d=red?2.34:2.18,h=red?6.5:5.5,cut=red?3.35:2.86,f=d/2
 let g=piece(red?'Red floral refrigerator':'Silver refrigerator',x,z,-1,w,d)
 let front=red?new T.MeshStandardMaterial({map:material('floral').map,roughness:.21}):new T.MeshStandardMaterial({color:'#c4cbd0',roughness:.31,metalness:.32})
 b(g,0,.16,0,w-.12,.3,d-.11,red?dark:wood,.038)
 b(g,0,(h+.27)/2,-.089,w,h-.27,d-.178,red?'#4a2527':'#9da2a4',.048)
 b(g,0,(h+.32)/2,f-.132,w-.02,h-.34,.11,dark,.028)
 for(let [a,t] of [[.35,cut-.037],[cut+.037,h-.037]]){
 b(g,0,(a+t)/2,f-.081,w-.044,t-a,.16,red?'#7e1a22':front,.039)
 if(red)panel(g,0,(a+t)/2,f+.002,w-.09,t-a-.047,front)
 }
 if(!red){
 b(g,0,cut,f+.01,w-.23,.242,.053,'#24292a',.023)
 for(let i of [-1,1])b(g,0,cut+i*.124,f+.04,w-.26,.032,.063,polished,.014)
 cyl(g,.59,h-.31,f+.013,.059,.02,gold).rotateX(pi/2).scale.x=2.45
 }else for(let j=-7;j<=7;j++)b(g,j*.106,.175,f-.05,.045,.095,.04,'#121418')
 return g
}
function displayCabinet(){
 let g=piece('Glazed crockery cabinet',16.70,16.75,-1,5.5,1.56)
 b(g,0,2.26,-.7,5.45,4.24,.12,wood)
 for(let x of [-2.65,.72,2.65])b(g,x,2.27,0,.13,4.36,1.48,'walnut',.025)
 for(let y of [.24,1.44,2.89,4.32])b(g,0,y,0,5.5,.135,1.56,'walnut',.03)
 for(let i of [0,1,2])for(let j=0;j<4;j++){
 let y=[.32,1.53,2.98][i],x=-2.17+j*.765
 lathe(g,x,y,0,[[.16,0],[.24,.08],[.315,.18],[.32,.23],[.29,.23],[.14,.04]],i===1?'#486165':enamel)
 if((i+j)%3===0){
 lathe(g,x,y+.196,0,[[.079,0],[.245,.028],[.244,.387],[.108,.47],[.091,.68],[.071,.68],[.064,.55]],i===2?enamel:'#193c51')
 }else{
 cyl(g,x,y+.406,0,.175,.35,enamel)
 mesh(g,new T.TorusGeometry(.105,.023,7,19),enamel,x+.169,y+.42,0)
 cyl(g,x,y+.583,0,.141,.009,'#bbb4a7')
 }
 }
 for(let j of [-2.56,-.98,.63])b(g,j,2.295,.742,.059,4.01,.076,wood,.009)
 for(let j of [.33,2.244,4.17])b(g,-.96,j,.744,3.298,.053,.071,'oak',.009)
 for(let j of [-1.06,-.894])b(g,j,2.33,.804,.046,.41,.056,gold,.011)
 for(let x of [-1.79,-.17])b(g,x,2.31,.714,1.59,3.79,.024,new T.MeshStandardMaterial({color:0xbad1cb,transparent:true,opacity:.18,depthWrite:false}))
 b(g,1.674,2.24,.02,1.78,4.06,1.42,'walnut')
 panel(g,1.674,1.77,.744,1.54,2.57,'inlay')
 for(let y of [3.43,3.96]){b(g,1.674,y,.749,1.69,.46,.054,'oak',.024);cyl(g,1.67,y,.8,.066,.09,gold).rotation.x=pi/2}
 b(g,.24,5.29,-.42,3.76,1.78,.16,wood,.02);panel(g,.24,5.29,-.33,3.57,1.59,'landscape')
}
function shelf(x,z,a,name,w,h,d){
 let g=piece(name,x,z,a,w,d)
 if(name==='Open bookcase'){
 b(g,.49,h*.8,d/2-.04,w*.494,h*.376,.065,new T.MeshStandardMaterial({color:'#777b78',transparent:true,opacity:.64,roughness:.15}))
 for(let i=0;i<3;i++)b(g,-.23,1.29+.115*i,.019,1.28-.12*i,.113,.89,['#5c675a','#e6dfc3','#3b463f'][i],.016)
 }
 b(g,0,h/2,-d/2+.04,w,h,.08,wood)
 for(let i of [-1,1])b(g,i*(w/2-.046),h/2,0,.092,h,d,wood)
 for(let j=0;j<=5;j++)b(g,0,.05+j*(h-.1)/5,0,w,.1,d,wood)
 return g
}
function standFan(x,z,a,col){
 let g=piece('Pedestal fan',x,z,a,1.66,1.38)
 cyl(g,0,.086,0,.66,.14,col);cyl(g,0,1.8,0,.058,3.5,metal)
 cyl(g,0,3.56,-.18,.29,.44,col).rotation.x=pi/2
 for(let j=1;j<=6;j++)mesh(g,new T.TorusGeometry(j*.13,.009,6,40),metal,0,3.56,.225)
 for(let j=0;j<18;j++)rod(g,[0,3.56,.23],[.78*Math.cos(j*pi/9),3.56+.78*Math.sin(j*pi/9),.22],.008,metal)
 for(let j=0;j<3;j++){let t=j*2*pi/3;mesh(g,new T.SphereGeometry(.4,16,12),col,.34*Math.cos(t),3.56+.34*Math.sin(t),.12).scale.set(1,.42,.14);g.children.at(-1).rotation.z=t+.28}
 cyl(g,0,3.56,.24,.14,.12,col).rotation.x=pi/2
}
function detailsOnBed(g,kind){
 for(let s of [-1,1]){
 for(let t of [-1,1]){
 let h=t<0?3.27:1.96
 b(g,s*2.6,h/2,t*3.32,.19,h,.18,kind,.035)
 mesh(g,new T.SphereGeometry(.127,16,12),kind,s*2.6,h,t*3.32)
 }
 for(let z of [-2.2,0,2.2]){
 b(g,s*2.707,.66,z,.045,.834,2.054,kind,.02)
 b(g,s*2.76,.89,z,.07,.049,.55,gold,.022)
 }}
}
function dressing(x,z,a){
 let g=piece('Drawer chest',x,z,a,2.47,1.48)
 b(g,0,1.81,0,2.47,3.6,1.4,'walnut',.074)
 for(let j=0;j<5;j++){b(g,0,.43+j*.687,.712,2.28,.65,.07,'oak',.03);b(g,0,.615+j*.687,.759,.9,.075,.067,wood,.032)}
}
function rackStand(x,z){
 let g=piece('Coat rack',x,z,0,1.24,1.24)
 cyl(g,0,.1,0,.61,.16,dark);cyl(g,0,2.74,0,.055,5.45,metal)
 for(let i=0;i<6;i++){
 let a=i*pi/3,y=4.75+i%2*.31
 rod(g,[0,y,0],[.55*Math.sin(a),y+.27,.55*Math.cos(a)],.027,metal)
 mesh(g,new T.SphereGeometry(.065,12,8),wood,.55*Math.sin(a),y+.27,.55*Math.cos(a))
 }}
function seats(){
 table(11.58,20.5,1)
 for(let z of [19.16,21.84]){chair(9.02,z,1);chair(14.14,z,-1)}
 chair(11.58,16.53);chair(11.58,24.47,2)
 displayCabinet()
 fridge(16.56,20.83,false);fridge(16.51,23.51,true)
 let g=piece('Appliance chair',15.99,26.47,2,1.83,1.71);legs(g,1.83,1.71,1.62)
 b(g,0,1.57,0,1.83,.17,1.71,wood)
 for(let t of [-1,1])b(g,t*.75,2.55,-.76,.14,2.17,.14,wood)
 b(g,0,3.56,-.76,1.6,.21,.14,wood)
 b(g,0,2.22,.04,1.78,1.1,1.41,'#1d2022',.08)
 b(g,-.16,2.22,.754,1.27,.87,.03,'#303b3f')
 b(g,.476,2.22,.808,.069,.81,.088,metal,.02)
 cyl(g,0,3.09,0,.46,.64,'#292929');cyl(g,0,3.44,0,.48,.058,metal)
 let foot=piece('Low stool',11.96,26.55,2,1.78,1.18);legs(foot,1.78,1.18,.98);b(foot,0,1,0,1.78,.145,1.18,'crimsonCloth',.06)
 standFan(15.08,14.52,-1,'#ada797')
 let clock=group(high,'Dining wall clock',17.695,20.81,-1)
 b(clock,0,6.36,0,.89,1.54,.14,'#e9e3cf',.068)
 b(clock,0,5.96,.072,.71,.56,.045,'#5b493b',.022)
 mesh(clock,new T.TorusGeometry(.401,.027,8,48),gold,0,6.62,.138)
 rod(clock,[0,6.185,.127],[0,5.94,.127],.025,gold)
 cyl(clock,0,6.62,.09,.418,.096,enamel).rotation.x=pi/2
 cyl(clock,0,5.96,.112,.188,.08,gold).rotation.x=pi/2
 for(let i=0;i<12;i++)b(clock,.351*Math.sin(i*pi/6),6.62+.351*Math.cos(i*pi/6),.142,.016,.058,.014,wood).rotation.z=-i*pi/6
 for(let a of [.4,-1.4])rod(clock,[0,6.62,.154],[.28*Math.sin(a),6.62+.28*Math.cos(a),.154],.014,dark)
}
seats()
detailsOnBed(bed(-4.26,6.14,1,'navy'),'#311d1c')
shelf(-6.46,1.016,0,'Open bookcase',2.25,5.62,1.39)
cabinet(-4.56,11.17,2,5.74,7.21,'walnut')
cabinet(4.31,7.366,-1,3.66,7.08,'walnut')
dressing(3.62,4.13,-1);chair(1.76,4.15,-1).name='Spare chair'
standFan(4.35,1.868,-1,'#65a7c0')
detailsOnBed(bed(13.99,6.62,-1),wood)
cabinet(16.76,2.05,-1,3,6.79,'walnut');cabinet(16.68,11.46,-1,2.35,6.8,'#236860')
dressing(13.73,12.35,2);cabinet(6.8,5.2,1,3,3.6,'oak','Low storage')
let bench=piece('Bedside bench',9.72,10.98,2,3.42,1.53);legs(bench,3.42,1.53,1.14);b(bench,0,1.21,0,3.42,.23,1.53,'walnut',.066)
detailsOnBed(bed(13.96,33.2,-1,'linen'),'oak')
cabinet(6.88,34,1,4,6.5,'#375337');cabinet(8.453,37.36,2,3.7,5.5,'oak','Chest')
rackStand(12.018,37.514)
let slim=shelf(8.95,33.72,1,'Slatted storage unit',1.62,4.78,1.11)
for(let j=0;j<17;j++)b(slim,0,.195+j*.272,.566,1.58,.254,.048,dark,.02)
let tub=piece('Lidded hamper',9.374,35.54,0,1.41,1.41)
cyl(tub,0,1.22,0,.676,2.38,'#cbb891');cyl(tub,0,2.45,0,.703,.16,'#ddceac')
let stand=piece('Clothes stand',7.16,30.61,1,2.53,1.08)
for(let x of [-1.13,1.13]){b(stand,x,2.17,0,.1,4.32,.1,wood);b(stand,x,.07,0,.12,.14,1.08,wood)}
rod(stand,[-1.2,4.31,0],[1.2,4.31,0],.067,wood)


// Joinery and fittings visible in the original walk.
function kitchenFinish(){
 const g=group(base,'Kitchen hardware')
 // Rolled sink flange, basket strainer and the mixer control.
 for(let x of [-7.54,-6.04])b(g,x,2.985,15.44,.078,.034,2.29,polished,.015)
 for(let z of [14.32,16.56])b(g,-6.79,2.985,z,1.55,.034,.073,polished,.015)
 cyl(g,-6.79,2.426,15.44,.118,.019,polished)
 for(let i=0;i<10;i++)cyl(g,-6.79+.078*Math.cos(i*pi/5),2.437,15.44+.078*Math.sin(i*pi/5),.013,.007,black)
 rod(g,[-7.59,3.72,15.71],[-7.5,3.72,15.71],.034,polished)
 for(let x of [-4.8,-3.24]){
 for(let j=0;j<3;j++)mesh(g,new T.TorusGeometry(.176+.061*j,.016,6,30),black,x,3.103,17.8).rotation.x=pi/2
 for(let t=0;t<4;t++){
 let a=t*pi/2
 b(g,x+Math.cos(a)*.436,3.151,17.8+.436*Math.sin(a),.288,.108,.042,black,.015).rotation.y=-a
 }
 b(g,x,2.79,16.883,.14,.048,.036,wood,.014).rotation.z=.57
 }
 for(let s of [-1,1])b(g,-6.75+s*.56,3.55,17.76,.219,.103,.269,dark,.042)
 b(g,-6.75,3.36,17.23,.39,.24,.054,'#161414',.025)
 b(g,-6.75,3.32,17.196,.099,.064,.051,'#dad7bf',.017)
 for(let y of [3.12,3.74,4.36,4.98]){
 for(let j=0;j<12;j++)b(g,-6.316,y+.18,12.8+j*.123,.042,.203,.026,green)
 b(g,-6.319,y+.282,13.49,.065,.061,1.54,green,.017)
 }
 for(let t of [-1,1])for(let i=0;i<3;i++)b(g,-.68+t*.77,1.02+i*1.25,18.06,.039,.113,1.18,black,.008)
 b(g,-.225,4.32,17.64,.275,.28,.22,'#484744',.04)
 rod(g,[-.21,4.3,17.59],[-.21,4.3,17.34],.042,white)
 cyl(g,-.21,4.22,17.34,.045,.18,white)
 cyl(g,-1.91,1.01,13.57,.61,1.87,'#245e54')
 cyl(g,-1.91,1.95,13.57,.646,.08,'#286e65')
 for(let i=0;i<2;i++)b(g,-4.93,.26,16.03+.345*(i?1:-1),.91,.38,.076,crimson,.027)
 // Loose cookware on the rack and the lid next to the sink.
 let lid=group(g,'Pan lid',-6.27,16.84)
 cyl(lid,0,3.02,0,.37,.062,polished);cyl(lid,0,3.105,0,.068,.105,black)
 lathe(g,-7.41,2.994,16.899,[[.115,0],[.146,.12],[.112,.41],[.076,.46],[.067,.58]],'#80a939')
 cyl(g,-7.41,3.6,16.899,.079,.078,crimson)
}
kitchenFinish()
function tapSet(name,x,z,w,d,flip){
 const g=group(base,name,x,z)
 g.scale.x=flip?-1:1
 let u=w-(w===8?1.97:1.12)
 // Basin, shower and WC hardware shown provisionally.
 cyl(g,u,2.741,-d+.85,.072,.026,polished)
 cyl(g,u,3.43,-d+.55,.056,.095,polished)
 b(g,u,3.55,-d+.3,.094,.036,.28,polished,.017)
 
 for(let i of [1.11,1.91]){
 b(g,u,i,-d+1.494,1.99,.747,.065,'oak',.023)
 b(g,u,i+.175,-d+1.555,.718,.035,.058,polished,.013)
 }
 for(let i of [-1,1])b(g,u+i*.733,.204,-d+1.264,.107,.34,.107,metal,.01)
 for(let j=0;j<6;j++)b(g,1.3,.147,-d+.53+j*.029,.165,.008,.012,'#22282b')
 cyl(g,3.95,3.068,-d+.4,.154,.023,polished)
 cyl(g,3.95,3.091,-d+.4,.105,.025,chrome)
 b(g,3.95,3.018,-d+.4,1.5,.087,.74,enamel,.038)
 for(let t of [-1,1])b(g,3.95+.43*t,1.49,-d+.773,.138,.076,.18,metal,.021)
 let top=group(high,name+' shower rail',x,z)
 top.scale.x=g.scale.x
 b(top,2.64,6.849,-d+.95,.075,.062,1.94,polished)
 for(let y of [.47,5.95])b(top,2.64,y,-d+.075,.153,.116,.152,polished,.015)
 b(top,2.64,.112,-d+.958,.109,.12,1.92,metal)
 for(let a=0;a<12;a++)for(let r of [.166,.276])cyl(top,1.17+r*Math.cos(a*pi/6),6.945,-d/2+r*Math.sin(a*pi/6),.017,.022,'#545657')
 b(top,.244,3.3,-d/2,.167,.218,.084,polished,.028)
 rod(top,[.24,3.32,-d/2],[.36,3.36,-d/2+.28],.034,polished)
 b(top,.21,5.25,-d/2,.31,.124,.169,metal,.012)
 // Slender trim around the glass, wall corner and mirror.
 b(top,u,6.786,-d+.121,1.685,.09,.158,glow,.038)
 const mirror=new Reflector(new T.PlaneGeometry(1.925,2.809),{textureWidth:554,textureHeight:554,multisample:0,color:0xbcbcbc,clipBias:.0004})
 scene.add(mirror);mirror.visible=false;mirror.position.set(x+(flip?-u:u),5.16,z-d+.144)
 mirrors.push({mirror,lo:Math.min(x,x+g.scale.x*w)-.17,hi:Math.max(x,x+g.scale.x*w)+.17,z0:z-d,z1:z+.36})
}

const mirrors=[]
tapSet('Main bath',-7.8,-.2,7,4.5,false)
tapSet('Bedroom 2 bath',17.77,-.2,7,4.5,true)
tapSet('Shared bath',-7.8,27.57,8,4,false)
for(let [x,w] of [[2.55,4.82],[8,4]]){
 let g=group(base,'Veranda sill and track',x,0)
 b(g,0,.036,0,w-.245,.066,.437,'marble',.013)
 for(let i of [-1,0,1])b(g,0,.083,i*.116,w-.255,.042,.035,'#808281',.009)
 for(let i of [-1,1]){
 let shadePanel=group(high,'Stacked sliding panel',x+i*(w*.5-.41),0)
 for(let j of [-1,1]){
 b(shadePanel,.225*j,3.56,.011*i,.055,7.02,.087,metal)
 b(shadePanel,0,3.56+j*3.47,0,.482,.077,.091,metal)
 }
 b(shadePanel,0,3.58,0,.416,6.82,.017,new T.MeshStandardMaterial({color:0xc2dae2,transparent:true,opacity:.18,depthWrite:false}))
 b(shadePanel,-i*.22,3.37,.083,.068,.62,.083,dark,.027)
 }
 for(let z of [-4.33,-.63])for(let i of [-1,1])b(g,x===8?i*2.264+.069:i*2.835-.063,.32,z,.052,.616,.39,metal)
}
for(let [x,w] of [[2.485,6.17],[8.07,5]]){
 let g=group(base,'Veranda rail joinery',x,-4.86)
 for(let i of [-1,0,1])b(g,i*(w/2-.249),1.98,0,.104,2.83,.099,dark,.032)
 b(g,0,.642,0,w,.098,.37,'marble',.014)
 b(g,0,3.294,0,w,.07,.091,dark)
}
plate('Main bedroom high plate',.01,8.21,.214,0,'o')
plate('Bedroom 3 high plate',17.751,8.45,33.1,-1,'o')


// Open timber leaves follow the bedroom entries and bathroom openings.
const leaves=[]
function leafDoor(label,x,z,w,q,bath=false){
 const g=group(high,label,x,z,q)
 leaves.push(g)
 b(g,w/2,3.576,0,w,7.037,.119,bath?'oak':'walnut',.021)
 for(let sign of [-1,1]){
 let y=3.24
 if(!bath)for(let j=0;j<13;j++){
 b(g,w*.535,.386+j*.525,sign*.062,w-.34,.013,.01,wood)
 }
 for(let j of [.49,3.28,6.45])cyl(g,.032,j,sign*.062,.033,.316,polished)
 cyl(g,w-.244,y,sign*.075,.107,.053,polished).rotation.x=pi/2
 b(g,w-.244,y-.174,sign*.078,.123,.382,.038,polished,.016)
 cyl(g,w-.244,y-.254,sign*.11,.033,.037,dark).rotation.x=pi/2
 b(g,w-.243,y,sign*.153,.089,.095,.152,polished,.042)
 b(g,w-.412,y,sign*.22,.408,.068,.083,polished,.033)
 }
 b(g,w,3.21,0,.016,.33,.086,metal)
}
leafDoor('Main bedroom open door',4.874,12.245,2.804,1)
leafDoor('Bedroom 2 open door',6.192,13.239,2.789,1)
leafDoor('Bedroom 3 open door',6.167,27.91,2.734,-1)
leafDoor('Main bath door',-1.137,-.091,2.075,1,true)
leafDoor('Bedroom 2 bath door',11.108,-.091,2.075,1,true)
leafDoor('Shared bath door',.282,26.137,2.241,2,true)


const options={'Sofa':sofa,'Armchair':(x,z)=>sofa(x,z,0,1),'Dining table':table,'Coffee table':(x,z)=>table(x,z,0,true),'Chair':chair,'Wardrobe':cabinet,'Double bed':bed,'TV console':tv}
for(let key in options)$('add').add(new Option(key,key))

const views=[
 ['Whole home','',[4,56,-11],[3,0,17],[42,0,21,34,53,56,96,72,112,136,142]],
 ['Living room','13′2″ × 10′6″',[4,5.1,37.4],[-3,3,30],[18,13,21,33,0]],
 ['Dining','17′2″ × 14′',[5.74,5.2,26.04],[13.58,3.51,19.76],[52,53,56,42]],
 ['Kitchen','8′ × 6′2″',[-.16,5.08,16.63],[-6.64,3.28,15.45],[94,99,103,107,96]],
 ['Main bedroom','13′2″ × 12′',[2.42,5.12,10.52],[-2.28,3.35,4.32],[111,117,120,112]],
 ['Bedroom 2','12′ × 13′',[7.5,5.12,13],[13,3.23,5.24],[136,142,143,147]],
 ['Bedroom 3','12′ × 10′6″',[9.75,5.15,28.67],[13.75,2.89,34.15],[62,72,74]],
 ['Shared bath','8′ × 4′',[-.829,5.15,25.27],[-4.58,3.26,24.31],[]],
 ['Main bath','7′ × 4′6″',[-2.03,5.1,-.69],[-4.22,3.01,-3.71],[]],
 ['Bath 2','7′ × 4′6″',[12.07,5.1,-.69],[14.22,3.01,-3.71],[]],
 ['Main veranda','5′9″ × 4′6″',[.02,4.75,-.42],[2.74,2.96,-4.3],[]],
 ['Veranda 2','4′7″ × 4′6″',[10.19,4.75,-.42],[7.83,2.96,-4.3],[]],
 ['Shared void','13′5″ × 4′',[-1.68,7.4,21.17],[-7,-2,21.17],[]],
 ['Dining basin','', [7.03,5.15,21.17],[-1,3.64,21.17],[85,87]],
 ['Refrigerators','',[9.23,5.15,24.6],[16.55,3.47,21.76],[56,55]],
 ['Dining window','',[12.36,5.15,15.12],[17.71,5.89,16.5],[53,54]]]
const labels=group(scene,'Plan labels')
for(let [title,x,z] of [['SHARED VOID',-8,21.17],['BATH',-3.8,25.55],['BATH',-4.3,-2.45],['BATH',14.27,-2.45],['VER.',2.48,-2.45],['VER.',8,-2.45]]){
 let c=document.createElement('canvas');c.width=384;c.height=80;let t=c.getContext('2d')
 t.font='bold 37px Arial';t.textAlign='center';t.fillStyle='#23463fea';let w=t.measureText(title).width+34;t.fillRect(192-w/2,4,w,72);t.fillStyle='white';t.fillText(title,192,53)
 let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
 let o=new T.Sprite(new T.SpriteMaterial({map,depthTest:false,depthWrite:false}));o.scale.set(5.7,1.19,1);o.position.set(x,1.7,z);o.renderOrder=15;labels.add(o)
}
let mode=0,index=0,yaw=0,pitch=0,selected,drag,needs=true,history=[],look=false
function dirty(){needs=true}
const outline=new T.BoxHelper(items,0x26735e);outline.visible=false;scene.add(outline)
function cut(){rebake();high.visible=!$('cut').checked;roof.visible=!!mode&&high.visible;dirty()}
function resize(){
 let w=innerWidth,h=innerHeight;renderer.setSize(w,h);cam.aspect=w/h
 cam.fov=mode?(w<h?93:70):Math.max(48,Math.atan(26/(50*cam.aspect))*360/pi)
 cam.updateProjectionMatrix();dirty()
}
function face(){cam.rotation.set(pitch,yaw,0,'YXZ');dirty()}
function view(i){
 if(i===15)setCurtain(true);
 blocks=obstacles();stopMotion();scene.background=i?sky:null
 renderer.setClearColor(i===10||i===11?0xc8dce5:0xe8e6df)
 labels.visible=!i;mode=i;$('add').disabled=i>=12;index=0;select(null);const [label,size,pos,target]=views[i]
 Array.from($('rooms').children).forEach((o,j)=>o.classList.toggle('active',j===i))
 orbit.enabled=!i;cam.position.fromArray(pos);orbit.target.fromArray(target);cam.lookAt(orbit.target)
 let e=new T.Euler().setFromQuaternion(cam.quaternion,'YXZ');yaw=e.y;pitch=e.x
 $('cut').checked=!i;cut();resize();if(!i)orbit.update()
 $('help').textContent=i?'Drag to look around   ·   WASD or arrows to walk   ·   Scroll to move   ·   Esc for overview':'Drag to orbit   ·   Scroll to zoom   ·   Right-drag to pan'
 photo()
}
orbit.maxPolarAngle=pi*.49;orbit.addEventListener('change',dirty)
views.forEach(([n,s],i)=>{let o=document.createElement('button');o.innerHTML=n+'<span>'+s+'</span>';o.onclick=()=>view(i);$('rooms').append(o)})
function photo(){
 let unavailable=!views[mode][4].length
 $('ref').disabled=$('next').disabled=unavailable
 $('info').textContent=mode===15?'One window behind the showcase. Its size and sill height are estimated from the plan and curtain rail.':mode===14?'Two distinct refrigerators. Approximate dimensions based on floor tile spacing.':mode===13?'Dining washbasin modeled from the supplied photo. The mirror reflects the scene in the walkthrough.':mode===12?'Open shaft shared with the neighboring unit. The portion beyond Unit B is inferred.':mode>=10?'Veranda shown with curtains open. Railings and finishes are illustrative.':mode>=7?'Plan dimensions. Fixtures and finishes are illustrative.':'Unit B · Dimensions from the plan. Tile scale 2 × 2 ft. Bathroom fittings are illustrative.'
 if(unavailable){$('photo').hidden=true;return}
 let f=views[mode][4][index];$('pic').src=data[f];$('caption').textContent='Source video  /  '+(f/2).toFixed(1)+' s'}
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
function remember(){rebake();history.push(snapshot());if(history.length>60)history.shift()}
function reload([k,states]){rebake();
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
$('add').onchange=e=>{let fn=options[e.target.value];if(!fn||mode>=12)return;$('photo').hidden=true;remember();let [x,z]=[[4,18],[-1,32],[4,17],[-3,15],[.6,6],[9,7],[10,32],[-3,26],[-3,-2],[13,-2],[2,-2],[8,-2]][mode];items.visible=$('show').checked=true;select(fn(x,z));e.target.value=''}
$('cut').onchange=cut;$('show').onchange=e=>{items.visible=e.target.checked;select(null);rebake()}
let ray=new T.Raycaster,plane=new T.Plane(new V(0,1,0),0)
function point(e){ray.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),cam);return ray.ray.intersectPlane(plane,new V)}
canvas.addEventListener('pointerdown',e=>{
 if(e.button!==0)return
 if(touring){document.activeElement?.blur();look=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);return}
 let p=point(e),hit=items.visible&&ray.intersectObjects(pieces.filter(g=>g.visible),true).find(o=>o.object.material!==shade)
 if(hit&&p&&(!mode||e.shiftKey||selected===hit.object.parent)){
  select(hit.object.parent);drag={p,x:e.clientX,y:e.clientY,pos:selected.position.clone()};orbit.enabled=false;canvas.setPointerCapture(e.pointerId);e.stopImmediatePropagation()
 }else if(mode){look=[e.clientX,e.clientY,hit?.object?.parent];canvas.setPointerCapture(e.pointerId)}else select(null)
},true)
canvas.onpointermove=e=>{
 if(drag&&selected){
 let p=point(e);if(!p||Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<4)return
 if(!drag.started){remember();drag.started=true}
 let pos=p.sub(drag.p).add(drag.pos);if(pos.x<-8||pos.x>X||pos.z<-4.9||pos.z>D||inVoid(pos.x,pos.z))return
 selected.position.set(Math.round(pos.x*10)/10,0,Math.round(pos.z*10)/10);outline.update();dirty()
 }else if(look){
 // Horizontal drags move the scene with the pointer.
 yaw+=(e.clientX-(look[3]??look[0]))*.004;pitch=T.MathUtils.clamp(pitch-(e.clientY-(look[4]??look[1]))*.004,-1.48,1.48);look[3]=e.clientX;look[4]=e.clientY;face()
 }}
canvas.onpointerup=canvas.onpointercancel=e=>{
 if(!touring&&look&&Math.hypot(e.clientX-look[0],e.clientY-look[1])<5)select(look[2]||null)
 if(drag)rebake();drag=null;look=false;orbit.enabled=!mode
}
let touring=false,keys=new Set(),stick=[0,0],last=0,steps=0,velocity=new V(),finger=null
const walls=[],fixed=[],map=$('map'),pen=map.getContext('2d')
model.updateMatrixWorld(true)
base.traverse(o=>{
 if(!o.isMesh||o.material===shade||o.material.transparent)return
 const {min:a,max:b}=new T.Box3().setFromObject(o)
 if(b.y<.64||a.y>4.4||b.x-a.x<.025||b.z-a.z<.025)return
 ;(o.parent.name==='Wall'?walls:fixed).push([a.x,a.z,b.x,b.z])
})
walls.push([-8.2,38.45,18.1,39],[-8.2,-5,18.1,-4.72])
function obstacles(){
 let boxes=[...walls,...fixed]
 for(let g of leaves){let {min,max}=new T.Box3().setFromObject(g.children[0]);boxes.push([min.x,min.z,max.x,max.z])}
 
 if(items.visible)for(let g of pieces)if(g.visible){
 let {w,d}=g.userData,{x,z}=g.position
 if(Math.abs(Math.sin(g.rotation.y))>.5)[w,d]=[d,w]
 boxes.push([x-w/2,z-d/2,x+w/2,z+d/2])
 }
 return boxes
}
let blocks=obstacles()
function clear(x,z){
 if(x< -7.43||x>17.4||z< -4.31||z>38.1||inVoid(x,z))return false
 for(let i=0;i<blocks.length;i++){
 let [a,b,c,d]=blocks[i]
 if(x>a-.38&&x<c+.38&&z>b-.38&&z<d+.38)return false
 }
 return true
}
function safe(x,z){
 if(clear(x,z))return [x,z]
 for(let r=.1;r<6;r+=.1)for(let a=0;a<6.28;a+=.2){
 let u=x+r*Math.cos(a),v=z+r*Math.sin(a)
 if(clear(u,v))return [u,v]
 }
 return [x,z]
}
function move(dx,dz){
 let p=cam.position,n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.1))
 for(let i=0;i<n;i++){
 if(clear(p.x+dx/n,p.z))p.x+=dx/n
 if(clear(p.x,p.z+dz/n))p.z+=dz/n
 }
 dirty()
}
function walk(x,z){
 if(mode===12)return
 let d=new V(x,0,z).applyAxisAngle(new V(0,1,0),yaw)
 move(d.x,d.z)
}
function area(x,z){
 if(z>19.0&&z<23.32&&x<5.86)return 13
 if(z<0)return x<-.6?8:x<split?10:x<10.57?11:9
 if(z>C)return x<split?1:6
 if(z<12.4)return x<split?4:5
 if(z<13.4&&x>=split)return 5
 if(x<K&&z>B)return 7
 if(x<K&&z<A)return 3
 return 2
}
function minimap(){
 let {x,z}=cam.position,i=mode>=13&&Math.hypot(x-views[mode][2][0],z-views[mode][2][2])<1.24?mode:area(x,z)
 $('where').textContent=views[i][0];$('jump').value=i
 pen.setTransform(-10.8,0,0,-10.8,214,430);pen.clearRect(-11,-7,31,48)
 pen.fillStyle='#dddbcd'
 pen.fillRect(-8,-4.9,25.97,43.57);pen.clearRect(-8,A,R+8,B-A)
 for(let [a,b,c,d] of blocks){pen.fillStyle='#9b9f91';pen.fillRect(a,b,c-a,d-b)}
 pen.fillStyle='#394640';for(let [a,b,c,d] of walls)pen.fillRect(a,b,c-a,d-b)
 pen.save();pen.translate(x,z);pen.rotate(-yaw)
 pen.fillStyle='#166d6044';pen.beginPath();pen.moveTo(0,0);pen.arc(0,0,6,-2.28,-.86);pen.fill()
 pen.beginPath();pen.moveTo(0,-1.43);pen.lineTo(.9,.83);pen.lineTo(0,.54);pen.lineTo(-.9,.83);pen.closePath();pen.fillStyle='#b3471a';pen.fill();pen.strokeStyle='white';pen.lineWidth=.24;pen.stroke();pen.restore()
}
map.onclick=e=>{let r=map.getBoundingClientRect(),x=(214-(e.clientX-r.left)*320/r.width)/10.8,z=(430-(e.clientY-r.top)*495/r.height)/10.8
 if(x<-8||x>X||z<-4.9||z>D||inVoid(x,z))return
 let [a,b]=safe(x,z);if(clear(a,b)){cam.position.set(a,5.15,b);dirty()}
}
function stopMotion(){keys.clear();velocity.set(0,0,0);stick=[0,0];$('thumb').style.transform='';finger=null;look=false}
function tour(i){
 stopMotion();touring=true;document.body.classList.add('tour');$('photo').hidden=true
 view(i>=13||i>0&&i<12?i:1)
 let [x,z]=safe(cam.position.x,cam.position.z);cam.position.set(x,5.15,z)
 if(i===1||!i){let [u,v]=safe(3.41,37.45);cam.position.set(u,5.15,v);yaw=.57;pitch=-.17;face()}
 dirty()
}
function exitTour(){touring=false;stopMotion();document.body.classList.remove('tour');view(0)}
for(let i of [1,2,14,15,13,3,4,5,6,7,8,9,10,11])$('jump').add(new Option(views[i][0],i))
$('jump').onchange=e=>{tour(+e.target.value);e.target.blur()}
$('start').onclick=()=>tour(mode)
$('back').onclick=exitTour
let padControl=$('pad')
function steer(e){
 if(e.pointerId!==finger)return
 let r=padControl.getBoundingClientRect(),x=e.clientX-r.left-54,y=e.clientY-r.top-54,l=Math.max(33,Math.hypot(x,y))
 stick=[x/l,y/l];$('thumb').style.transform='translate('+stick[0]*33+'px,'+stick[1]*33+'px)'
}
padControl.onpointerdown=e=>{finger=e.pointerId;padControl.setPointerCapture(finger);steer(e)}
padControl.onpointermove=steer
padControl.onpointerup=padControl.onpointercancel=()=>{stick=[0,0];finger=null;$('thumb').style.transform=''}
canvas.addEventListener('wheel',e=>{if(mode)walk(0,Math.sign(e.deltaY)*.55)})
window.onblur=stopMotion
window.onkeydown=e=>{
 let k=e.key.toLowerCase()
 if($('pages').open)return;if(k==='escape'){exitTour();return}
 if(!mode||mode===12||e.target.tagName==='INPUT'||e.target.tagName==='SELECT')return
 if(['a','s','w','d','arrowup','arrowdown','arrowleft','arrowright','shift'].includes(k)){e.preventDefault();keys.add(k)}
}
window.onkeyup=e=>keys.delete(e.key.toLowerCase())
function tick(time){
 let dt=Math.min(.065,(time-last)*.001);last=time
 if(mode&&mode!==12&&!$('pages').open){
 let key=k=>Number(keys.has(k)),turn=key('arrowleft')-key('arrowright')
 if(turn){yaw+=turn*1.78*dt;face()}
 let dir=new V(stick[0]+key('d')-key('a'),0,stick[1]+Math.max(key('s'),key('arrowdown'))-Math.max(key('w'),key('arrowup')))
 dir.clampLength(0,1).multiplyScalar(key('shift')?6.8:4.05).applyAxisAngle(new V(0,1,0),yaw)
 velocity.lerp(dir,1-Math.exp(-16*dt))
 if(velocity.length()>.015){
 let p=cam.position.clone();move(velocity.x*dt,velocity.z*dt)
 steps+=cam.position.distanceTo(p)*2.85
 if(touring)cam.position.y+=(5.15-cam.position.y)*Math.min(1,dt*8)+.003*Math.sin(steps)*Math.min(velocity.length()/3,1)
 }
 }
 if(needs){
 if(passageWasOpen!==(!!mode&&cam.position.z<1.97))positionDrapes()
 let {x,z}=cam.position,active=mirrors.find(m=>x>m.lo&&x<m.hi&&z>m.z0&&z<m.z1)
 for(let m of mirrors)m.mirror.visible=m===active&&high.visible
 if(!touring&&mode)blocks=obstacles();liveMirror.visible=!active&&high.visible&&cam.position.x>-.9&&Math.abs(cam.position.z-21.17)<11;if(touring)minimap();renderer.render(scene,cam);needs=false}
}


window.onresize=resize
$('export').onclick=async()=>{
 $('status').textContent='Preparing model…'
 try{
 let copy=model.clone();copy.scale.setScalar(.3048);copy.children.find(g=>g.name==='Upper walls').visible=true;copy.children.find(g=>g.name==='Ceiling').visible=false
 copy.traverse(o=>{if(o.name==='Veranda drape')o.visible=true});copy.updateMatrixWorld(true);let out=await new GLTFExporter().parseAsync(copy,{binary:true,onlyVisible:true})
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([out]));a.download='House.glb';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);$('status').textContent='GLB prepared in meters, with full walls and open top.'
 }catch(e){$('status').textContent=e.message;console.error(e)}
}
// Deterministic sky texture
let seed=183
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function surface(w,h,draw){
 let c=document.createElement('canvas');c.width=w;c.height=h;let p=c.getContext('2d');draw(p,w,h)
 let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t
}
for(let [id,m] of Object.entries(cache)){
 let k=id.split(',')[0];m.name=k
 if(['oak','walnut','door'].includes(k)){m.roughness=.43;m.bumpMap=m.map;m.bumpScale=.013}
 if(['tile','stone','upper','lower','edge','marble'].includes(k))m.roughness=.25
 if(k===metal||k===chrome){m.roughness=.21;m.metalness=.56}
}
// Bake a low-resolution 3D occupancy field to darken corners and contact points.
const W=120,Y=48,Z=184,N=W*Y*Z,vox=new Uint8Array(N),volume=new T.Data3DTexture(vox,W,Y,Z)
volume.format=T.RedFormat;volume.minFilter=volume.magFilter=T.LinearFilter;volume.unpackAlignment=1
function bake(){
 let a=new Float32Array(N),tmp=new Float32Array(N)
 const box=new T.Box3()
 model.updateMatrixWorld(true)
 model.traverseVisible(o=>{
 if(!o.isMesh||o.material.transparent)return
 if(!o.geometry.boundingBox)o.geometry.computeBoundingBox()
 box.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld)
 let {min:l,max:r}=box
 if(r.y<-.25||l.y>9.6)return
 let x0=Math.max(0,Math.floor((l.x+10)*4)),x1=Math.min(W,Math.ceil((r.x+10)*4))
 if(x1<=x0)return
 for(let z=Math.max(0,Math.floor((l.z+6)*4));z<Math.min(Z,(r.z+6)*4);z++)
 for(let y=Math.max(0,Math.floor((l.y+1)*4));y<Math.min(Y,(r.y+1)*4);y++){
 let start=(z*Y+y)*W;a.fill(1,start+x0,start+x1)
 }
 })
 function blur(step){
 for(let i=step;i<N-step;i++)tmp[i]=.5*a[i]+.25*(a[i-step]+a[i+step])
 let t=a;a=tmp;tmp=t
 }
 for(let r of [1,2,3]){blur(r);blur(W*r);blur(W*Y*r)}
 for(let i=0;i<N;i++)vox[i]=Math.round(255*a[i])
 volume.needsUpdate=true;dirty()
}
let bakeTimer
function rebake(){clearTimeout(bakeTimer);bakeTimer=setTimeout(bake,120)}
bake()

// Diffuse room falloff, daylight and warm wall washes in world coordinates.
let sky=surface(1024,512,(p,w,h)=>{
 let g=p.createLinearGradient(0,0,0,h)
 for(let [t,c] of [[0,'#71a6ce'],[.46,'#d6e7ee'],[.5,'#fff6e4'],[.59,'#a7b4ad'],[1,'#8b9784']])g.addColorStop(t,c)
 p.fillStyle=g;p.fillRect(0,0,w,h)
 for(let i=0;i<95;i++){let x=rand()*w,y=248+rand()*47,b=8+rand()*38;p.fillStyle=['#aebbbb','#c8c9bf','#d4d7cd','#a5b7b7'][i%4];p.fillRect(x,y,b,120)
 p.fillStyle='#83989875';for(let a=2;a<b-3;a+=5)for(let j=4;j<90;j+=6)p.fillRect(x+a,y+j,2.3,3)}
 for(let j=0;j<64;j++){
 let x=j*16,y=318+rand()*75
 p.fillStyle=['#b1b4ad','#c8c4b9','#c0bfb4'][j%3];p.fillRect(x,y,16,h-y)
 p.fillStyle='#dee0d9';p.fillRect(x,y,16,6)
 p.fillStyle='#899596'
 for(let a=2;a<16;a+=5)for(let b=y+9;b<h;b+=7)p.fillRect(x+a,b,2.6,3)
 }
})
sky.mapping=T.EquirectangularReflectionMapping
let env=new T.PMREMGenerator(renderer)
scene.environment=env.fromScene(new RoomEnvironment(),.045).texture;env.dispose()
function illuminate(m){
 if(!m.isMeshStandardMaterial||m.userData.lit)return
 m.userData.lit=true;m.envMapIntensity=m.metalness>.3?.86:.19
 m.onBeforeCompile=s=>{
 s.uniforms.occField={value:volume};s.vertexShader='varying vec3 worldP;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nworldP=(modelMatrix*vec4(transformed,1.0)).xyz;')
 s.fragmentShader='uniform highp sampler3D occField; varying vec3 worldP;\nfloat pool(vec3 a,vec3 c,vec3 size){vec3 q=(a-c)/size;return 1.0/(1.0+dot(q,q)*2.8);}\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
 vec3 p=worldP;
 float windowLight=pool(p,vec3(4.7,3.,-.7),vec3(8.,7.,6.))+pool(p,vec3(17.3,4.,19.),vec3(5.,6.,20.))+pool(p,vec3(-3.,6.,38.),vec3(5.,4.,5.));
 float wallGlow=pool(p,vec3(-7.4,7.8,33.),vec3(2.,2.,4.))+pool(p,vec3(5.,7.8,33.),vec3(2.,2.,4.))+pool(p,vec3(11.,7.9,13.9),vec3(5.,2.,2.))+pool(p,vec3(-4.,7.,17.),vec3(5.,5.,5.));
 wallGlow+=.65*(pool(p,vec3(-7.7,8.,6.2),vec3(2.,1.6,4.))+pool(p,vec3(11.6,8.,27.5),vec3(4.,1.7,2.))+pool(p,vec3(5.85,8.,30.54),vec3(1.8,1.6,4.)));
 wallGlow+=.48*(pool(p,vec3(17.7,8.,6.),vec3(1.8,1.55,4.))+pool(p,vec3(2.,8.,.27),vec3(4.,1.6,1.8)));
 float y=clamp(p.y,0.,9.5);
 float ao=.74+.26*smoothstep(0.,1.55,y);ao*=1.-.23*smoothstep(8.2,9.54,y);
 if(p.y<.1)ao+=.16;
 vec3 tint=vec3(.95,.96,.98)+vec3(.69,.82,.98)*windowLight+vec3(1.94,1.28,.7)*wallGlow;
 float edge=abs(p.x+3.7-(p.z-28.)*.27);
 float splash=(1.-smoothstep(1.5,4.,edge))*(1.-smoothstep(28.,31.,p.z))*smoothstep(26.,28.,p.z);
 tint+=vec3(.52,.35,.17)*splash*smoothstep(2.7,6.7,y);
 
 vec3 n=inverseTransformDirection(normal,viewMatrix);
 vec3 uvw=(p+vec3(10.,1.,6.)+n*.58)/vec3(30.,12.,46.);
 float occ=texture(occField,uvw).r;
 float nearAO=1.-smoothstep(.12,.76,occ)*.64;
 float winFade=exp(-pow(abs(p.x-17.7)*.305,1.55))*(exp(-pow(abs(p.z-33.1)*.33,2.))+exp(-pow(abs(p.z-16.5)*.44,2.))+exp(-pow(abs(p.z-5.9)*.33,2.)));
 tint+=vec3(.49,.61,.8)*winFade*smoothstep(0.,2.7,p.y);
 outgoingLight*=tint*ao*nearAO*vec3(.973,1.005,1.058);
 outgoingLight=outgoingLight/(1.+.42*max(outgoingLight-vec3(.63),vec3(0.)));
 
 #include <opaque_fragment>`)
 }
}
model.traverse(o=>{if(o.isMesh)illuminate(o.material)})
for(let m of Object.values(cache))illuminate(m)



function modelSpec(){
 model.updateMatrixWorld(true)
 const rooms=views.map(v=>v.slice(0,2))
 let furniture=pieces.map(g=>{
 let r=area(g.position.x,g.position.z),box=new T.Box3()
 for(let o of g.children)if(o.visible&&o.isMesh&&o.material!==shade){
 if(!o.geometry.boundingBox)o.geometry.computeBoundingBox()
 box.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrix))
 }
 let size=box.getSize(new V)
 let {x,z}=g.position,w=size.x,d=size.z,h=box.max.y
 return {room:r,name:g.name,x,z,w,d,h,turned:Math.abs(Math.sin(g.rotation.y))>.5}
 })
 const doors=leaves.map((g,j)=>[g.position.x,g.position.z,g.children[0].position.x*2,Math.round(Math.cos(g.rotation.y)),-Math.round(Math.sin(g.rotation.y)),...[[ -1,0],[1,0],[1,0],[-1,0],[1,0],[0,-1]][j]])
 return {rooms,furniture,walls,doors}
}
window.modelSpec=modelSpec

let openDrape=false
let passageWasOpen=false
function positionDrapes(){
 let nearDoor=!!mode&&cam.position.z<1.97
 passageWasOpen=nearDoor
 high.traverse(o=>{if(o.name==='Window curtain'){
 let opened=openDrape||(o.userData.passage&&nearDoor)
 o.scale.x=opened?.215:1;o.position.x=o.userData.side*o.userData.span*(opened?.446:.25)
 }})
}
function setCurtain(isOpen){
 openDrape=isOpen
 positionDrapes()
 $('drape').textContent=isOpen?'Close curtains':'Open curtains'
 $('drape2').textContent=isOpen?'Close curtains':'Open curtains'
 dirty();rebake()
}
$('drape').onclick=$('drape2').onclick=()=>{setCurtain(!openDrape)}
$('plans').onclick=$('plans2').onclick=()=>{stopMotion();if(!$('sheetFrame').srcdoc)$('sheetFrame').srcdoc=book.doc;$('pages').showModal()}
function locate(code){
 if(/^room-(?:[1-9]|1[01345])$/.test(code)){tour(Number(code.substring(5)));return}
 if(code==='kitchen-entry'){tour(2);cam.position.set(7.48,5.12,17.15);yaw=Math.PI/2;pitch=-.121;face();return}
 if(!Object.hasOwn(book.targets,code))return
 let [eye,aim]=book.targets[code]
 if(code==='L06'){tour(15);return}
 if(code.startsWith('W'))setCurtain(true)
 if(typeof eye==='number'){
 tour(eye)
 if(eye===13||eye===14)return
 }else{
 tour(area(eye[0],eye[2]))
 let [x,z]=safe(eye[0],eye[2]);cam.position.set(x,eye[1],z)
 }
 cam.lookAt(...aim)
 let e=new T.Euler().setFromQuaternion(cam.quaternion,'YXZ');yaw=e.y;pitch=e.x
 dirty()
}
window.addEventListener('message',e=>{if(e.source!==$('sheetFrame').contentWindow||typeof e.data!=='string')return;$('pages').close();locate(e.data)})
window.onhashchange=()=>locate(location.hash.slice(1))
tour(1)
locate(location.hash.slice(1))
renderer.setAnimationLoop(tick)


window.test={clear,cam,tour,move,area,blocks,views}
