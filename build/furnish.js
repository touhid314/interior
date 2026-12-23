function rod(g,a,z,r,m){
 let start=new V(...a),end=new V(...z),v=end.clone().sub(start),p=start.lerp(end,.5)
 let o=cyl(g,p.x,p.y,p.z,r,v.length(),m);o.quaternion.setFromUnitVectors(new V(0,1,0),v.normalize());return o
}
function lathe(g,x,y,z,pts,m){return mesh(g,new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),24),m,x,y,z)}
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
 let g=piece('Glazed crockery cabinet',16.91,16.75,-1,5.5,1.56)
 b(g,0,2.26,-.7,5.45,4.24,.12,wood)
 for(let x of [-2.65,.72,2.65])b(g,x,2.27,0,.13,4.36,1.48,'walnut',.025)
 for(let y of [.24,1.44,2.89,4.32])b(g,0,y,0,5.5,.135,1.56,'walnut',.03)
 for(let i of [0,1,2])for(let j=0;j<4;j++){
 let y=[.32,1.53,2.98][i],x=-2.17+j*.765
 lathe(g,x,y,0,[[.16,0],[.24,.08],[.315,.18],[.32,.23],[.29,.23],[.14,.04]],i===1?'#486165':enamel)
 cyl(g,x,y+.41,0,.175,.35,enamel)
 }
 for(let x of [-1.79,-.17])b(g,x,2.31,.714,1.59,3.79,.024,new T.MeshStandardMaterial({color:0xbad1cb,transparent:true,opacity:.18,depthWrite:false}))
 b(g,1.674,2.24,.02,1.78,4.06,1.42,'walnut')
 panel(g,1.674,1.77,.744,1.54,2.57,'inlay')
 for(let y of [3.43,3.96]){b(g,1.674,y,.749,1.69,.46,.054,'oak',.024);cyl(g,1.67,y,.8,.066,.09,gold).rotation.x=pi/2}
 b(g,.24,5.29,-.42,3.76,1.78,.16,wood,.02);panel(g,.24,5.29,-.33,3.57,1.59,'landscape')
}
function shelf(x,z,a,name,w,h,d){
 let g=piece(name,x,z,a,w,d)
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
 let g=piece('Coat tree',x,z,0,1.24,1.24)
 cyl(g,0,.1,0,.61,.16,dark);cyl(g,0,2.74,0,.055,5.45,metal)
 for(let i=0;i<6;i++){
 let a=i*pi/3,y=4.75+i%2*.31
 rod(g,[0,y,0],[.55*Math.sin(a),y+.27,.55*Math.cos(a)],.027,metal)
 mesh(g,new T.SphereGeometry(.065,12,8),wood,.55*Math.sin(a),y+.27,.55*Math.cos(a))
 }}
function seats(){
 table(11.58,20.5,1)
 for(let z of [19.16,21.84]){chair(9.36,z,1);chair(13.8,z,-1)}
 chair(11.58,16.88);chair(11.58,24.12,2)
 displayCabinet()
 fridge(16.6,20.83,false);fridge(16.53,23.51,true)
 let g=piece('Appliance chair',15.99,26.53,2,1.83,1.71);legs(g,1.83,1.71,1.62)
 b(g,0,1.57,0,1.83,.17,1.71,wood)
 for(let t of [-1,1])b(g,t*.75,2.55,-.76,.14,2.17,.14,wood)
 b(g,0,3.56,-.76,1.6,.21,.14,wood)
 b(g,0,2.22,.04,1.78,1.1,1.41,'#1d2022',.08)
 b(g,-.16,2.22,.754,1.27,.87,.03,'#303b3f')
 b(g,.476,2.22,.808,.069,.81,.088,metal,.02)
 cyl(g,0,3.09,0,.46,.64,'#292929');cyl(g,0,3.44,0,.48,.058,metal)
 let foot=piece('Low stool',11.96,26.55,2,1.78,1.18);legs(foot,1.78,1.18,.98);b(foot,0,1,0,1.78,.145,1.18,'#b55038',.06)
 standFan(16.05,14.52,-1,'#ada797')
 let clock=group(high,'Dining wall clock',17.55,20.81,-1)
 b(clock,0,6.36,0,.89,1.54,.14,wood,.068)
 cyl(clock,0,6.62,.09,.418,.096,enamel).rotation.x=pi/2
 cyl(clock,0,5.96,.09,.203,.08,gold).rotation.x=pi/2
 for(let i=0;i<12;i++)b(clock,.351*Math.sin(i*pi/6),6.62+.351*Math.cos(i*pi/6),.142,.016,.058,.014,wood).rotation.z=-i*pi/6
 for(let a of [.4,-1.4])rod(clock,[0,6.62,.154],[.28*Math.sin(a),6.62+.28*Math.cos(a),.154],.014,dark)
}
seats()
detailsOnBed(bed(-4.26,6.14,1,'navy'),wood)
shelf(-6.46,1.016,0,'Open bookcase',2.25,5.62,1.39)
cabinet(-4.56,11.17,2,5.74,7.21,'walnut')
cabinet(4.36,8.41,-1,3.66,7.08,'walnut')
dressing(3.62,5.09,-1);chair(1.91,4.57,-1).name='Spare chair'
standFan(4.35,2.84,-1,'#65a7c0')
detailsOnBed(bed(14.19,6.62,-1),wood)
cabinet(16.76,2.05,-1,3,6.79,'walnut');cabinet(16.76,11.46,-1,2.35,6.8,'#236860')
dressing(13.73,12.35,2);cabinet(6.8,5.2,1,3,3.6,'oak','Low storage')
let bench=piece('Bedside bench',9.72,10.98,2,3.42,1.53);legs(bench,3.42,1.53,1.14);b(bench,0,1.21,0,3.42,.23,1.53,'walnut',.066)
detailsOnBed(bed(14.17,33.2,-1,'linen'),'oak')
cabinet(6.8,34,1,4,6.5,'#375337');cabinet(12.6,29.03,0,3.7,5.5,'oak','Chest')
rackStand(13.75,37.33)
let slim=shelf(9.97,29.31,0,'Slatted storage unit',1.62,4.78,1.11)
for(let j=0;j<17;j++)b(slim,0,.195+j*.272,.566,1.58,.254,.048,dark,.02)
let tub=piece('Lidded hamper',11.05,36.99,0,1.41,1.41)
cyl(tub,0,1.22,0,.676,2.38,'#cbb891');cyl(tub,0,2.45,0,.703,.16,'#ddceac')
let stand=piece('Clothes stand',7.16,30.56,1,2.53,1.08)
for(let x of [-1.13,1.13]){b(stand,x,2.17,0,.1,4.32,.1,wood);b(stand,x,.07,0,.12,.14,1.08,wood)}
rod(stand,[-1.2,4.31,0],[1.2,4.31,0],.067,wood)

