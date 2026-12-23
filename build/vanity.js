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
const basinTile=material('marble',2,4).clone();basinTile.color.set('#d6e4f3');basinTile.map=basinTile.map.clone();basinTile.map.repeat.set(2,5.6)
for(let g of [vanity,niche]){
 let lo=g===vanity?0:1.28,hi=g===vanity?1.28:9.46
 b(g,0,(lo+hi)/2,.041,3.998,hi-lo,.036,basinTile)
 for(let i=0;i<9;i++){
 let y=.92+i*1.06;if(y>lo&&y<hi)b(g,0,y,.063,3.99,.008,.008,'#eeeae1')
 }
 b(g,0,(lo+hi)/2,.063,.008,hi-lo,.009,'#eeeae1')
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
b(niche,1.987,4.58,.84,.041,.4,.237,enamel,.013)
b(niche,1.933,4.61,.84,.081,.123,.094,white,.015)
mesh(niche,new T.TubeGeometry(new T.CatmullRomCurve3([new V(.7,4.55,.125),new V(1.32,3.95,.16),new V(1.89,4.25,.33),new V(1.93,4.61,.84)]),48,.009,8,false),white,0,0,0)

