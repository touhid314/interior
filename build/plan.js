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
v(X,-4.9,D);v(-8,-4.9,A);v(-8,B,D);v(split,-4.9,13.4);v(split,C,D)
h(-8,2.1,D);door(3.8,D,3.4,0,'entry');h(5.5,X,D)
h(-8,K,C);h(split,5.99,C);door(7.52,C,3.06);h(9.05,X,C)
h(-8,1.96,12.4);door(3.51,12.4,3.1);h(5.06,split,12.4)
h(split,6,13.4);door(7.55,13.4,3.1);h(9.1,X,13.4)
v(K,12.4,15.98,'stone');door(K,17.33,2.7,1);v(K,18.68,A,'stone')
v(K,B,23.74);door(K,25.03,2.58,1);v(K,26.32,C)
h(-8,K,A,'stone');h(-8,K,B,'marble');v(R,A,B,'marble')
h(-8,-3.37,0);door(-2.17,0,2.4);h(-.97,.14,0);door(2.55,0,4.82);h(4.96,6,0)
door(8,0,4);h(10,10.94,0);door(12.14,0,2.4);h(13.34,X,0)
v(-.6,-4.9,0);v(10.57,-4.9,0);h(-8,-.6,-4.9);h(10.57,X,-4.9)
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
 cyl(g,.12,4.93,-d/2,.04,4.4,steel)
 b(g,.64,7.1,-d/2,1.12,.078,.078,steel)
 cyl(g,1.17,7,-d/2,.35,.1,steel)
 cyl(g,.13,3.3,-d/2,.15,.2,metal).rotation.z=pi/2
 let glass=new T.MeshStandardMaterial({color:0x96c8cb,transparent:true,opacity:.23,depthWrite:false})
 b(g,2.64,3.45,-d+.95,.06,6.8,1.9,glass)
 for(let t of [-d,-d+1.9])cyl(g,2.64,3.45,t,.028,6.8,steel)
 let t=3.95
 shadow(g,t,-d+1.18,1.6,2.38)
 b(g,t,1.72,-d+.4,1.45,2.67,.69,porcelain,.12)
 cyl(g,t,3.07,-d+.4,.1,.02,steel)
 cyl(g,t,.66,-d+1.32,.51,1.23,porcelain).scale.z=1.48
 cyl(g,t,1.29,-d+1.39,.715,.36,porcelain).scale.z=1.42
 cyl(g,t,1.48,-d+1.39,.5,.03,'#7c9b9e').scale.z=1.46
 let ring=mesh(g,new T.TorusGeometry(.62,.109,12,40),porcelain,t,1.51,-d+1.39);ring.rotation.x=pi/2;ring.scale.y=1.39
 let u=w-1.12
 b(g,u,1.45,-d+.76,2.05,2.2,1.47,'oak',.045)
 b(g,u,2.61,-d+.79,2.14,.15,1.54,porcelain,.06)
 cyl(g,u,2.74,-d+.85,.61,.26,porcelain).scale.x=1.38
 cyl(g,u,2.876,-d+.85,.49,.012,'#bdcfd0').scale.x=1.4
 cyl(g,u,3.02,-d+.16,.046,.83,steel);b(g,u,3.42,-d+.36,.09,.09,.45,steel)
 let mirror=group(high,'Mirror',x+(flip?-u:u),z-d+.06)
 b(mirror,0,5.16,0,2.04,2.94,.095,steel,.045);b(mirror,0,5.16,.054,1.93,2.82,.03,'#b5cccf')
}
bath('Main ensuite',-7.8,-.2,7,4.5,false);bath('Bedroom 2 ensuite',17.77,-.2,7,4.5,true);bath('Shared bathroom',-7.8,27.57,8,4,false)

