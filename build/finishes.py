from pathlib import Path
p=Path('main.js')
s=p.read_text(encoding='utf8')
s=s.replace("b(clock,0,6.36,0,.89,1.54,.14,wood,.068)", """b(clock,0,6.36,0,.89,1.54,.14,'#e9e3cf',.068)
 b(clock,0,5.96,.072,.71,.56,.045,'#5b493b',.022)
 mesh(clock,new T.TorusGeometry(.401,.027,8,48),gold,0,6.62,.138)
 rod(clock,[0,6.185,.127],[0,5.94,.127],.025,gold)""").replace("5.96,.09,.203","5.96,.112,.188")
s=s.replace("17.55,20.81,-1","17.695,20.81,-1")
s=s.replace("1.78,.145,1.18,'#b55038',.06)","1.78,.145,1.18,'crimsonCloth',.06)")
s=s.replace("if(i!==1)cushion(g,u,2.067,-.255","if(i!==1)cushion(g,n===1?u:i?.48:-1.86,2.067,-.255")
s=s.replace(" return g\n}\n\n\nfunction table",""" if(n>1){
 // Two straps and a side pocket on the red bag visible at the right end of the sofa.
 b(g,1.91,1.978,.034,1.383,.915,.727,'#a92b22',.153)
 b(g,1.91,1.922,.36,1.19,.514,.113,'#bb352d',.05)
 b(g,1.91,2.14,.426,1.158,.043,.03,dark,.014)
 for(let z of [-.309,.397])for(let side of [-1,1]){
 b(g,1.91+side*.338,2.18,z,.104,.451,.042,dark,.018)
 }
 for(let z of [-.29,.386])cable(g,dark,.047,[1.572,2.37,z],[1.666,2.588,z],[1.91,2.64,z],[2.15,2.588,z],[2.248,2.37,z])
 }
 return g
}


function table""")
s=s.replace("if(k==='check'){", """if(k==='navy'){
 let ebony='#311d1c'
 g.children.at(-1).material=material(ebony)
 for(let t of [-1,1]){
 b(g,1.28*t,2.64,-3.197,2.44,1.279,.048,'#412824',.022)
 b(g,1.28*t,2.64,-3.165,2.31,1.15,.041,ebony,.018)
 for(let n=0;n<3;n++){
 let x=t*(1.04+.33*n)
 cable(g,'#533631',.026,[x-t*.35,2.24,-3.125],[x,2.52,-3.125],[x+t*.2,2.95,-3.125],[x+t*.42,3.095,-3.125])
 }}
 }
 if(k==='check'){""").replace("6.14,1,'navy'),wood)","6.14,1,'navy'),'#311d1c')")
s=s.replace("let a=2*u-1,s=third?.33+.61*u:main?.055+.91*u:.412+.572*u\n if(third)s=.07+.82*u","let a=2*u-1,s=third?.07+.82*u:main?.055+.91*u:.474+.512*u")
s=s.replace(" drape(g,55,24,cloth(top,main?2:1,1),(u,v)=>{"," function fold(u,v){")
s=s.replace("z]\n })\n if(third){","""z]
 }
 drape(g,55,32,cloth(top,main?2:1,1),fold)
 for(let axis of [0,1])for(let edge of [0,1]){
 drape(g,48,6,cloth(top),(u,v)=>{
 let [x,y,z]=axis?fold(edge,u):fold(u,edge)
 let push=(edge?1:-1)*.036*Math.sin(pi*v)
 return [x+(axis?push:0),y-.152*v,z+(axis?0:push)]
 })
 }
 if(third){""")
s=s.replace("let g=group(high,'Wall light',x,z,a);b(g,0,8,0,4,.2,.17,new T.MeshBasicMaterial({color:0xfffdf6}),.05)","""let g=group(high,'Wall light',x,z,x>17||x===5.3?-1:a)
 b(g,0,8,-.018,4.04,.203,.108,'#eae6d9',.021)
 for(let j of [-1,1])b(g,j*1.955,8,.049,.102,.185,.121,white,.026)
 b(g,0,8,.072,3.811,.139,.109,new T.MeshBasicMaterial({color:0xfffdf6}),.049)""")
s=s.replace("float y=clamp(p.y", """wallGlow+=.65*(pool(p,vec3(-7.7,8.,6.2),vec3(2.,1.6,4.))+pool(p,vec3(11.6,8.,27.5),vec3(4.,1.7,2.))+pool(p,vec3(5.85,8.,30.54),vec3(1.8,1.6,4.)));
 wallGlow+=.48*(pool(p,vec3(17.7,8.,6.),vec3(1.8,1.55,4.))+pool(p,vec3(2.,8.,.27),vec3(4.,1.6,1.8)));
 float y=clamp(p.y""")
s=s.replace('[-.189,5.15,25.61],[-4,3.08,25.04]','[-.829,5.15,25.27],[-4.58,3.26,24.31]')
s=s.replace('[3.35,2.46,-4.3]','[2.74,2.96,-4.3]').replace('[7.12,2.46,-4.3]','[7.83,2.96,-4.3]')
p.write_text(s,encoding='utf8')
p=Path('sheets.py')
s=p.read_text(encoding='utf8').replace("(16.47,20.83,'Wall clock'","(17.695,20.81,'Wall clock'")
p.write_text(s,encoding='utf8')
