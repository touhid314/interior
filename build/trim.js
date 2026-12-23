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
 cyl(g,u,2.892,-d+.85,.072,.026,polished)
 cyl(g,u,3.43,-d+.55,.056,.095,polished)
 b(g,u,3.55,-d+.3,.094,.036,.28,polished,.017)
 mesh(g,new T.TorusGeometry(.611,.024,6,48),porcelainGlaze(),u,2.864,-d+.85).rotation.x=pi/2
 g.children.at(-1).scale.x=1.374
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
function porcelainGlaze(){return enamel}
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

