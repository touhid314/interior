const kitchen=group(base,'Kitchen fittings'),chrome='#aeb4b5',black='#262323',green='#258267',crimson='#b22921'
function kitchenTiles(x,z,a,w){
 for(let [y,h,k] of [[.9,1.78,'lower'],[2.53,1.48,'lower'],[3.57,.6,'border'],[6.6,5.46,'upper']]){
 let g=group(y<1?base:high,'Tile course',x,z,a)
 b(g,0,y,0,w,h,.042,material(k,w/2,Math.max(1,h/1.38)))
 if(y>4)for(let j=4.95;j<9;j+=1.19)b(g,0,j,.025,w,.01,.012,'#9da5a4')
 }
}
kitchenTiles(-7.77,15.68,1,6.14);kitchenTiles(-3.8,12.63,0,7.94)
kitchenTiles(-3.8,18.74,2,7.94);kitchenTiles(.17,14.28,-1,3.35)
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
cyl(kitchen,-6.79,1.32,15.44,.07,2.05,black)
b(kitchen,-7.23,.36,15.44,.99,.15,.15,white)
b(kitchen,-7.24,3.73,15.46,.94,.08,.08,chrome)
cyl(kitchen,-6.79,3.96,15.46,.052,.54,chrome)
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

