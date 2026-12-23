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
 if(items.visible)for(let g of pieces)if(g.visible&&g.name!=='Rug'){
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
 if(z<0)return x<-.6?8:x<split?10:x<10.57?11:9
 if(z>C)return x<split?1:6
 if(z<12.4)return x<split?4:5
 if(z<13.4&&x>=split)return 5
 if(x<K&&z>B)return 7
 if(x<K&&z<A)return 3
 return 2
}
function minimap(){
 let {x,z}=cam.position,i=area(x,z)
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
 view(i>0&&i<12?i:1)
 let [x,z]=safe(cam.position.x,cam.position.z);cam.position.set(x,5.15,z)
 if(i===1||!i){cam.position.set(3.41,5.15,37.45);yaw=.57;pitch=-.17;face()}
 dirty()
}
function exitTour(){touring=false;stopMotion();document.body.classList.remove('tour');view(0)}
for(let i=1;i<12;i++)$('jump').add(new Option(views[i][0],i))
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
 if(k==='escape'){exitTour();return}
 if(!mode||mode===12||e.target.tagName==='INPUT'||e.target.tagName==='SELECT')return
 if(['a','s','w','d','arrowup','arrowdown','arrowleft','arrowright','shift'].includes(k)){e.preventDefault();keys.add(k)}
}
window.onkeyup=e=>keys.delete(e.key.toLowerCase())
function tick(time){
 let dt=Math.min(.065,(time-last)*.001);last=time
 if(mode&&mode!==12){
 let key=k=>Number(keys.has(k)),turn=key('arrowleft')-key('arrowright')
 if(turn){yaw+=turn*1.78*dt;face()}
 let dir=new V(stick[0]+key('d')-key('a'),0,stick[1]+Math.max(key('s'),key('arrowdown'))-Math.max(key('w'),key('arrowup')))
 dir.clampLength(0,1).multiplyScalar(key('shift')?6.8:4.05).applyAxisAngle(new V(0,1,0),yaw)
 velocity.lerp(dir,1-Math.exp(-16*dt))
 if(velocity.length()>.015){
 let p=cam.position.clone();move(velocity.x*dt,velocity.z*dt)
 steps+=cam.position.distanceTo(p)*2.85
 if(touring)cam.position.y=5.15+.023*Math.sin(steps)*Math.min(velocity.length()/3,1)
 }
 }
 if(needs){if(touring)minimap();renderer.render(scene,cam);needs=false}
}

