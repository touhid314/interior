from pathlib import Path
def read(n):return Path(n).read_text(encoding='utf-8-sig')
s=read('baseline.js').replace('./detailedMaps.json','./roomMaps.json')
def block(a,b,t):
 global s
 i=s.index(a);s=s[:i]+t+'\n'+s[s.index(b,i):]
block('function sofa(','function table(',read('cloth.js').replace('function softChair(','function sofa('))
block(' b(g,0,1.47,0,5.3,.59,6.62',' return g\n}\nfunction tv',' quilt(g,k)')
s=s.replace("if(small)b(g,0,h+.1,0,w-.5,.03,d-.45,material('rug',3,2))","""if(small){
 skirt(g,w,d,h+.04,.66,'wicker',3)
 for(let [u,v,k,y] of [[.37,.37,'#e7d9bd',.105],[.5,.5,'#b4a783',.115],[.64,.64,'rug',.125]])b(g,0,h+y,0,w-u,.015,d-v,k)
 b(g,-.5,h+.161,.18,.799,.084,.204,'#232226',.031)
 for(let i=0;i<6;i++)for(let j of [-1,1])b(g,-.756+i*.103,h+.211,.18+j*.043,.048,.011,.048,i===0&&j===1?'#a33933':'#bdbbb6',.004)
 }""")
s=s.replace("material('diningSurface',2,2)","material('diningTop',2,2)")
s=s.replace("if(!small){","""if(!small){
 material('diningTop',2,2).roughness=.15
 for(let i of [-1,1]){
 b(g,0,h-.214,i*1.489,5.57,.08,.103,'oak',.015)
 for(let j of [-1,1])b(g,j*2.69,h-.41,i*1.406,.524,.385,.156,'walnut',.046).rotation.z=j*.4
 }
 """)
block(" for(let t of [-1,1]){\n rod(g,[.67*t","function cabinet(", """ carvedTop(g,0,3.122,-.821,1.43,1.128,'walnut')
 let p=new T.Shape()
 p.moveTo(-.128,1.49);p.quadraticCurveTo(-.178,2.5,-.303,2.85);p.quadraticCurveTo(-.43,3.42,0,3.57)
 p.quadraticCurveTo(.43,3.42,.303,2.85);p.quadraticCurveTo(.178,2.5,.128,1.49);p.closePath()
 mesh(g,new T.ExtrudeGeometry(p,{depth:.095,bevelSize:.026,bevelThickness:.028,bevelSegments:3}),'walnut',0,0,-.773)
 for(let s of [1,-1]){
 cable(g,'walnut',.066,[s*.671,3.46,-.692],[s*.52,3.61,-.692],[s*.272,3.348,-.692],[s*.138,3.18,-.692])
 for(let j of [0,1,2])mesh(g,new T.TorusGeometry(.082,.027,7,18),wood,s*(.14+.15*j),3.727-.117*j,-.705)
 rod(g,[-.647,1.03,s*.619],[.647,1.03,s*.619],.055,'walnut')
 }
 return g
}""")
block(" for(let t of [-1,1]){\n b(g,0,1.5,t*.89"," b(g,0,3.47,0,4.32", """ skirt(g,4.54,1.84,1.91,.805,'tvLace',3)
 material('#121921').roughness=.096
 for(let i=-11;i<=11;i++)b(g,i*.195,1.103,.953,.19,.084,.051,'rug',.022)""")
s=s.replace("cabinet(4.31,8.41,-1,3.66","cabinet(4.31,7.366,-1,3.66").replace('dressing(3.62,5.09,-1);chair(1.76,4.57,-1)','dressing(3.62,4.13,-1);chair(1.76,4.15,-1)').replace('standFan(4.35,2.84','standFan(4.35,1.868')
s=s.replace("cabinet(12.6,29.08,0,3.7,5.5","cabinet(8.453,37.36,2,3.7,5.5").replace("rackStand(13.75,37.33)","rackStand(12.018,37.514)").replace("shelf(9.79,29.31,0,'Slatted","shelf(8.95,33.72,1,'Slatted").replace("11.05,36.99","10.156,35.52")
s=s.replace('let slim=shelf','let slim=shelf').replace("7.16,30.61,1,2.53","7.16,30.61,1,2.53")
s=s.replace("const options=",read('trim.js')+'\n'+read('leaf.js')+'\nconst options=')
s=s.replace("let boxes=[...walls,...fixed]","""let boxes=[...walls,...fixed]
 for(let g of leaves){let {min,max}=new T.Box3().setFromObject(g.children[0]);boxes.push([min.x,min.z,max.x,max.z])}
 """)
s=s.replace("let o=mesh(g,geo,material(k,1,1),i*w*.25,4.27,0);", "let o=mesh(g,geo,material(k,1,1),i*w*.25,4.27,0);")
s=s.replace("if(needs){if(!touring", """if(needs){
 let {x,z}=cam.position,active=mirrors.find(m=>x>m.lo&&x<m.hi&&z>m.z0&&z<m.z1)
 for(let m of mirrors)m.mirror.visible=m===active&&high.visible
 if(!touring""").replace("liveMirror.visible=high.visible&&","liveMirror.visible=!active&&high.visible&&")
s=s.replace("13.24","13.24").replace("[7.68,5.15,28.22],[14,3.15,33.66],[72]","[8.44,5.15,29.09],[13.58,2.88,34.15],[62,72,74]").replace("[112]],","[111,117,120,112]],").replace("[136,142]","[136,142,143,147]").replace("[21,34,0]","[18,13,21,33,0]").replace("[53,56,42]","[52,53,56,42]")
s=s.replace("material('tile',w/2,d/2)","material('tile',w/2,d/2)")
s=s.replace("if(abs(normal.y)>.0 && p.y<.1)ao+=.19;","if(p.y<.1)ao+=.16;")
s=s.replace("outgoingLight*=tint*ao*nearAO;","""float winFade=exp(-pow(abs(p.x-17.7)*.305,1.55))*(exp(-pow(abs(p.z-33.1)*.33,2.))+exp(-pow(abs(p.z-16.5)*.44,2.))+exp(-pow(abs(p.z-5.9)*.33,2.)));
 tint+=vec3(.49,.61,.8)*winFade*smoothstep(0.,2.7,p.y);
 outgoingLight*=tint*ao*nearAO*vec3(.973,1.005,1.058);""")
s=s.replace("if(!o.isMesh||o.material.transparent)return","if(!o.isMesh||o.material.transparent)return")
s=s.replace("if(!m.isMeshStandardMaterial||m.userData.lit)return","if(!m.isMeshStandardMaterial||m.userData.lit)return")
s=s.replace("let o=mesh(g,geo,material(k,w/4,1),0,4.27,0);","let o=mesh(g,geo,material(k,w/4,1),0,4.27,0);")
Path('main.js').write_text(s,encoding='utf8')


