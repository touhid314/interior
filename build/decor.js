// Interior palette, textile weave, artwork and plants
let seed=183
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function surface(w,h,draw){
 let c=document.createElement('canvas');c.width=w;c.height=h;let p=c.getContext('2d');draw(p,w,h)
 let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t
}
let weave=surface(512,512,(p,w,h)=>{
 let a=p.createImageData(w,h)
 for(let i=0;i<w*h;i++){let v=181+rand()*65+((i%4<2)!=(Math.floor(i/w)%4<2)?7:0);a.data.set([v,v,v,255],i*4)}p.putImageData(a,0,0)
})
weave.repeat.set(2,2)
function textile(color){return new T.MeshStandardMaterial({color,map:weave,bumpMap:weave,bumpScale:.012,roughness:.94})}
const oatmeal=textile('#f4e5cb'),pine=textile('#386357'),clay=textile('#bd6742'),smoke=textile('#82938a'),bone=textile('#fff9ee')
const bronze=new T.MeshStandardMaterial({color:0xb58a53,roughness:.34,metalness:.46})
let design=true
const decor=group(items,'Proposed accents'),trim=group(high,'Proposed wall finishes')
let palette=new Map()
for(let [id,m] of Object.entries(cache)){
 let k=id.split(',')[0];m.name=k
 if(['oak','walnut','door'].includes(k)){m.roughness=.43;m.bumpMap=m.map;m.bumpScale=.013}
 if(['tile','stone','upper','lower','edge','marble'].includes(k))m.roughness=.25
 if(k===metal||k===chrome){m.roughness=.21;m.metalness=.56}
 let match={wine:oatmeal,blue:pine,navy:bone,linen:bone,rug:smoke,check:bone,aqua:bone,grey:bone,rose:oatmeal,red:material('#646965'),'#236860':material('walnut'),'#375337':material('walnut')}[k]
 if(match)palette.set(m,match)
}
let styled=[]
model.traverse(o=>{
 if(!o.isMesh)return
 let m=palette.get(o.material),n=o.parent.name
 if(n==='Sofa'||n==='Armchair'){
 if(o.material.name==='linen')m=clay
 if(o.material.name==='rug')m=pine
 }
 if(n==='Double bed'&&o.position.y>1.9)m=o.position.y>1.97?pine:oatmeal
 if(n==='Coffee table'&&o.position.y>1.4)m=o.position.y>1.5?material('marble'):material('walnut')
 if(o.parent.name==='Drapes'||o.parent.name==='Veranda drape'){if(m)m.side=T.DoubleSide}
 if(m)styled.push([o,o.material,m])
})
function updateScheme(){
 decor.visible=trim.visible=design
 for(let [o,a,b] of styled){let m=design?b:a;if(o.original)o.original=m;if(!o.parent.userData.tint)o.material=m}
 $('scheme').textContent=design?'Show original':'Show redesign'
 $('compare').textContent=design?'Show original':'Show redesign'
 dirty()
}
$('scheme').onclick=$('compare').onclick=()=>{design=!design;updateScheme()}
// Woven rug, concentric borders and an offset geometric motif
let carpet=surface(768,960,(p,w,h)=>{
 p.fillStyle='#d9c5a6';p.fillRect(0,0,w,h)
 for(let i of [12,19,42,48,57,99]){p.lineWidth=i===42?8:2;p.strokeStyle='#635744';p.strokeRect(i,i,w-i*2,h-i*2)}
 for(let x=0;x<9;x++)for(let y=0;y<11;y++){
 p.save();p.translate(128+x*64,120+y*72);p.rotate(pi/4);p.strokeStyle='#71644e';p.lineWidth=2;p.strokeRect(-10,-10,20,20)
 p.fillStyle=(x+y)%3?'#8f8067':'#86513f';p.fillRect(-5,-5,10,10);p.restore()}
 for(let i=0;i<170000;i++){p.fillStyle=rand()>.5?'#ffffff39':'#29190029';p.fillRect(rand()*w,rand()*h,rand()*4,1)}
})
b(decor,-3.28,.026,33,6.95,.041,8.38,new T.MeshStandardMaterial({map:carpet,bumpMap:weave,bumpScale:.012}))
function art(x,z,a,w,h,num){
 let g=group(trim,'Framed landscape',x,z,a)
 let tex=surface(650,800,(p,w,h)=>{
 p.fillStyle='#eee2cc';p.fillRect(0,0,w,h);p.fillStyle='#c7784a';p.beginPath();p.arc(num?410:212,246,99,0,pi*2);p.fill()
 ;['#c9ae8d','#af8c6f','#72837a','#435e55','#243d39'].forEach((k,j)=>{
 p.fillStyle=k;p.beginPath();p.moveTo(0,h);for(let i=0;i<=w;i+=2)p.lineTo(i,354+j*79+Math.sin((i+num*650)*.008+j*2)*64+Math.cos(i*.023+j*4)*16+rand()*5)
 p.lineTo(w,h);p.fill()})
 for(let i=0;i<60000;i++){p.fillStyle='#fff9df23';p.fillRect(rand()*w,rand()*h,1.5,2)}
 })
 b(g,0,5.66,0,w,h,.11,wood,.025);b(g,0,5.66,.059,w-.09,h-.09,.025,white)
 mesh(g,new T.PlaneGeometry(w-.38,h-.38),new T.MeshStandardMaterial({map:tex}),0,5.66,.076)
}
art(-5.12,28.08,0,2.44,3.23,0);art(-2.39,28.08,0,2.44,3.23,1)
art(11.95,13.7,0,3.22,3.5,1);art(-7.68,6.2,1,3.6,3.77,0);art(10.46,38.33,2,3.25,3.48,1)
for(let i=0;i<36;i++)b(trim,5.29,4.4,29.5+i*.2,.14,8.26,.124,i%3?'walnut':'oak',.014)
for(let [x,z,a] of [[-7.74,33,1],[5.28,33,-1],[12,13.69,0],[17.64,19,-1],[17.66,6,-1],[17.66,33,-1]]){
 let g=group(trim,'Cove',x,z,a)
 b(g,0,8.06,0,4.3,.34,.34,'walnut',.03)
 b(g,0,7.89,0,4.15,.038,.31,new T.MeshBasicMaterial({color:0xffe2a4}))
}
function leafGeo(){
 let g=new T.PlaneGeometry(1,1,6,10),p=g.attributes.position
 for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i)+.5,r=Math.sin(pi*y);p.setXYZ(i,x*r**.73,y-.42*y*y,.84*y*y+.24*Math.abs(x)*r)}
 g.computeVertexNormals();return g
}
let leaf=leafGeo(),greens=['#254d31','#4f733b','#678749','#365e3c'].map(color=>new T.MeshStandardMaterial({color,side:T.DoubleSide}))
function plant(x,z,size){
 let g=group(decor,'Indoor palm',x,z);g.scale.setScalar(size)
 shadow(g,0,0,1.6,1.6)
 mesh(g,new T.CylinderGeometry(.64,.48,1.23,40),oatmeal,0,.65,0)
 cyl(g,0,1.28,0,.6,.06,'#433324')
 for(let j=0;j<21;j++){
 let a=j*2.4,l=.77+rand()*1.32,r=.18+rand()*.48
 let v=new V(r*Math.cos(a),l,r*Math.sin(a))
 let stem=cyl(g,v.x/2,1.28+l/2,v.z/2,.018,v.length(),greens[1]);stem.quaternion.setFromUnitVectors(new V(0,1,0),v.normalize())
 let o=mesh(g,leaf,greens[j%4],r*Math.cos(a),1.28+l,r*Math.sin(a));o.rotation.set(-.65+rand()*.8,pi/2-a,rand()*.4-.2,'YXZ');o.scale.set(.44+rand()*.42,1.24+rand()*.75,1.5)
 }}
plant(-.08,28.92,.84);plant(-6.85,37.43,.7);plant(16.74,26.34,.95);plant(-.006,-3.8,.67);plant(9.64,-3.88,.75);plant(6.64,11.7,.7)
function vase(g,x,y,z,s){
 let geo=new T.LatheGeometry([[.15,0],[.22,.02],[.29,.27],[.28,.44],[.13,.63],[.115,.79],[.14,.81],[.13,.85],[.09,.85],[.09,.78]].map(([a,b])=>new T.Vector2(a*s,b*s)),40)
 mesh(g,geo,'#a45c3c',x,y,z)
 for(let j=0;j<6;j++){
 let o=mesh(g,leaf,greens[j%4],x,y+.8*s,z);o.rotation.set(-.39,j*1.8,0,'YXZ');o.scale.set(.23*s,.8*s,.63*s)
 }}
for(let g of pieces){
 if(g.name==='Coffee table'||g.name==='Dining table'){
 let h=g.name==='Coffee table'?1.61:2.68
 let tray=cyl(g,.72,h,0,.62,.075,wood)
 vase(g,.72,h+.035,0,h<2?.74:1.23)
 if(h<2){b(g,-.72,h,0,1.04,.1,.71,pine,.02);b(g,-.72,h+.1,0,.94,.1,.64,white,.02).rotation.y=.15}
 }
 if(g.name==='Double bed'){
 for(let i of [-1,1])b(g,i*.88,2.4,-2.27,1.56,1.05,.51,i>0?pine:clay,.22).rotation.x=-.29
 for(let j=0;j<6;j++)b(g,0,2.054,1.82+j*.192,5.42,.033,.029,oatmeal,.01)
 }
}
for(let [x,z] of [[-4.8,30.25],[2.6,30.25],[2.6,36.7],[-5.35,36.7],[5.4,21],[11.77,16],[11.77,24.54],[-3,15.7],[3.3,7.4],[10,7],[10,33],[-3.9,-2.4],[14,-2.4],[-4,25]]){
 cyl(roof,x,9.41,z,.29,.09,bronze);cyl(roof,x,9.35,z,.225,.04,new T.MeshBasicMaterial({color:0xfff1ca}))
}
updateScheme()

