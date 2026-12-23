from pathlib import Path
def read(name):return Path(name).read_text(encoding='utf-8-sig')
s=read('beforeDetails.js').replace('./maps.json','./detailedMaps.json')
def block(a,b,c):
 global s
 i=s.index(a);j=s.index(b,i)
 s=s[:i]+c+'\n'+s[j:]
block("const basinTile=", "shadow(vanity", """const basinTile=material('marble')
const grout='#deddda'
for(let j=0;j<10;j++){
 let h=Math.min(1,9.45-j),g=j<2?vanity:niche
 for(let i of [-1,1]){
 let m=material('basinPorcelain',1,h)
 m.roughness=.32;m.bumpMap=m.map;m.bumpScale=.001
 b(g,i,j+h/2,.047,1.993,h-.008,.026,m,.003)
 }
 b(g,0,j,.049,4,.008,.014,grout)
 b(g,0,j+h/2,.048,.008,h,.018,grout)
 for(let i of [-1,1])b(g,1.993*i,j+h/2,.77,.014,h,1.53,'#edece7')
}""")
s=s.replace("v(R,A,B,'marble')","v(R,A,B,'plaster')")
s=s.replace("b(niche,1.987","b(niche,1.974").replace("b(niche,1.933","b(niche,1.922")
block("cyl(kitchen,-6.79,1.32","for(let z of [12.8","")
s=s.replace("function piece(name",read("services.js")+"\nfunction piece(name")
block("table(11.76,20.4","const options",read("furnish.js"))
s=s.replace("bed(14.19,6.62,-1)","bed(14.19,6.62,-1)").replace("shelf(-6.46,1.016","shelf(-6.46,1.016")
s=s.replace("let g=cabinet(x,z,a,4.8,1.85,'oak','TV console',1.34)","""let g=piece('TV and covered table',x,z,a,4.55,1.85)
 for(let i of [-1,1])for(let j of [-1,1])rod(g,[i*1.84,0,j*.73],[i*1.65,1.84,j*.65],.047,dark)
 b(g,0,1.86,0,4.55,.13,1.85,'rug',.054)
 for(let t of [-1,1]){
 b(g,0,1.5,t*.89,4.54,.74,.042,'#b7a0b4')
 b(g,t*2.24,1.5,0,.045,.74,1.8,'#b7a0b4')
 }
 for(let i=-10;i<=10;i++)b(g,i*.21,1.146,.905,.239,.16,.047,'rug',.022)""")
s=s.replace("let w=n*1.89", "let w=n*1.89").replace("if(n>1){for(let j=-14","""if(n===1){
 for(let j=-4;j<=4;j++){let t=.21*j,h=3.09+.34*Math.cos(t*1.86);mesh(g,new T.TorusGeometry(.139,.043,8,24),wood,t,h,-1.092)}
 for(let t of [-1,1])lathe(g,t*1.18,.25,1.13,[[.095,0],[.14,.07],[.07,.55],[.11,.74],[.077,1.2],[.147,1.68]],wood)
 }
 if(n>1){for(let j=-14""")
s=s.replace("if(small)b(g,0,h+.1","""if(!small){
 b(g,0,h+.104,0,w-.05,.032,d-.045,material('diningSurface',2,2),.015)
 for(let i of [-1,1])for(let j of [-1,1])lathe(g,i*2.81,0,j*1.432,[[.16,0],[.143,.14],[.18,.25],[.12,.43],[.13,1.2],[.21,1.6],[.174,1.75],[.256,2.11],[.23,2.49]],'walnut')
 }
 if(small)b(g,0,h+.1""")
s=s.replace("cyl(g,0,3.8,-.72","""for(let t of [-1,1]){
 rod(g,[.67*t,3.48,-.72],[.29*t,3.99,-.72],.105,'walnut')
 mesh(g,new T.TorusGeometry(.143,.045,8,22),wood,.266*t,3.79,-.72)
 }
 cyl(g,0,3.93,-.72""")
s=s.replace("b(g,0,h-.08,0,w+.1","""if(name==='Wardrobe'&&k==='walnut'){
 for(let i of [-1,1])for(let j of [-1,1])b(g,i*w/4,h*(j>0?.73:.26),d/2+.068,w*.408,h*.408,.056,'walnut',.024)
 b(g,0,h-.265,0,w+.064,.107,d+.11,wood,.032)
 }
 b(g,0,h-.08,0,w+.1""")
s=s.replace("[-1,3.64,21.17],[]]]","""[-1,3.64,21.17],[85,87]],
 ['Refrigerators','',[10.1,5.15,24.84],[16.55,3.42,21.59],[56,55]]]""").replace("i===13||i>0","i>=13||i>0").replace("[1,2,13,3,4","[1,2,14,13,3,4")
s=s.replace("let {x,z}=cam.position,i=area(x,z)","let {x,z}=cam.position,i=mode>=13&&Math.hypot(x-views[mode][2][0],z-views[mode][2][2])<1.24?mode:area(x,z)")
s=s.replace("mode===13?'Dining","mode===14?'Two distinct refrigerators. Approximate dimensions based on floor tile spacing.':mode===13?'Dining")
s=s.replace("if(g.name==='Coffee table'||g.name==='Dining table')","if(g.name==='Coffee table'||g.name==='Dining table')")
s=s.replace("plant(6.64,11.7,.7)","plant(6.64,11.7,.7)")
s=s.replace("b(trim,5.29,4.4,29.5+i*.2","b(trim,5.29,4.4,29.5+i*.161")
s=s.replace("let tray=cyl(g,.72,h,0","let tray=cyl(g,.72,h,0").replace("1.61:2.68","1.61:2.74")
s=s.replace("9.18,7.7,13.65","9.26,7.7,13.65")
s=s.replace("for(let g of pieces){\n let first", "for(let g of pieces){\n let first")
s=s.replace("s=s","s=s")
s=s.replace("tour(1)\nrenderer",read('snapshot.js')+"\ntour(1)\nrenderer")
html=read("beforeDetails.html")
Path('main.js').write_text(s,encoding='utf8')
Path('shell.html').write_text(html,encoding='utf8')

