// Window returns and sliding tracks. Room side faces -X.
function facadeWindow(z,w,sill,top,name){
 let g=group(high,name,X,z,-1)
 wall(X,z,w,1,'plaster',top)
 b(g,0,(1.28+sill)/2,0,w,sill-1.28,.4,'plaster')
 let low=group(base,'Window base',X,z,-1)
 b(low,0,.64,0,w,1.28,.4,'plaster')
 b(low,0,.23,0,w,.46,.436,'#b6afa2')
 b(g,0,sill,0,w+.055,.093,.576,'marble',.012)
 let height=top-sill,mid=(sill+top)/2,al='#8d9696'
 for(let i of [-1,1])b(g,i*(w/2-.055),mid,-.083,.11,height,.194,al,.013)
 for(let y of [sill+.098,top-.085])b(g,0,y,-.066,w,.11,.26,al,.012)
 for(let i of [-1,1]){
 let xx=i*w/4
 for(let s of [-1,1])b(g,xx+s*(w/4-.084),mid,-.059+i*.05,.077,height-.2,.079,al)
 b(g,xx,mid,-.06+i*.05,w/2-.16,height-.34,.017,new T.MeshStandardMaterial({color:'#c9e3f3',transparent:true,opacity:.16,roughness:.12,depthWrite:false}))
 b(g,i*.148,mid,.048,.063,.427,.063,dark,.014)
 }
 for(let y=sill+.33;y<top-.1;y+=.45)b(g,0,y,.135,w,.041,.044,'#6d7371')
 for(let u=-w/2+.12;u<w/2;u+=(w-.24)/4)b(g,u,mid,.14,.039,height,.052,'#737978')
}
v(X,-4.9,3.6);facadeWindow(6.6,6,2.79,7.61,'Bedroom 2 window')
v(X,9.6,14.31);facadeWindow(16.88,5.14,2.74,7.61,'Dining window behind showcase')
v(X,19.45,30);facadeWindow(33,6,2.81,7.61,'Bedroom 3 window')
v(X,36,D)

