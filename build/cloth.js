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
 drape(g,55,24,cloth(top,main?2:1,1),(u,v)=>{
 let a=2*u-1,s=third?.33+.61*u:main?.07+.95*u:.41+.59*u
 if(third)s=.07+.82*u
 let t=third?.025+.28*v+.08*u:main?.13+.41*v+.125*Math.sin(u*4):.025+.956*v
 let [x,y,z]=coords(s,t)
 return [x+.043*Math.sin(12*v),y+.107+.073*Math.cos(8*a+7*v)+.055*Math.sin(13*v+4*a)+.082*Math.exp(-v*7),z+.034*Math.sin(21*u)]
 })
 if(third){
 for(let s of [-1,1]){let o=mesh(g,new T.SphereGeometry(.19,18,10),'oak',2.58*s,1.96,3.32);o.scale.set(.7,1,.7)}
 }
}
function carvedTop(g,x,y,z,w,h,m){
 let path=new T.Shape()
 path.moveTo(-w/2,0)
 for(let i=0;i<=90;i++){
 let u=i/90,a=u*pi
 path.lineTo(w*(u-.5),(.28+.47*Math.sin(a)**.65+.18*Math.cos(6*a+pi)+.06*Math.cos(22*a+pi))*h)
 }
 path.lineTo(w/2,0);path.closePath()
 mesh(g,new T.ExtrudeGeometry(path,{depth:.106,bevelThickness:.017,bevelSize:.014,bevelSegments:2}),m,x,y,z)
}
function softChair(x,z,a=0,n=3){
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
 if(i!==1)cushion(g,u,2.067,-.255,1.087,1.084,.26,n===1?'leafPrint':i?'goldPrint':'#926664',-.24,i?-.175:.21,wood)
 }
 return g
}

