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
b(fittings,9.18,7.7,13.65,.238,.44,.13,'#8995a3',.02)
plate('Shared bathroom switch',.616,4.19,26.93,1,'s')
plate('Kitchen cooker socket',-7.05,4.42,18.71,2,'p')
cable(fittings,black,.018,[-7.05,4.42,18.493],[-7,4.25,18.44],[-6.98,3.05,18.52],[-6.53,3.01,18.26],[-6.27,3.2,17.77])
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

