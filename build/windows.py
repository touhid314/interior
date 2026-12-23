from pathlib import Path
import json
def read(n):return Path(n).read_text(encoding='utf-8-sig')
s=read('main.js')
def block(a,b,t):
 global s
 i=s.index(a);s=s[:i]+t+'\n'+s[s.index(b,i):]
# name, center x/z, wall rotation, width, sill, head, reference, eye
w=[
['Bedroom 3',17.97,33.1,-1,6,2.75,7.5,'Plan · 36 s',[13.85,5.9,33]],
['Dining · showcase',17.97,16.5,-1,4,2.75,7.5,'Plan · 26 s',[12.95,5.27,15.44]],
['Bedroom 2',17.97,5.9,-1,6,2.75,7.5,'Plan · 71 s',[13,5.6,6]],
['Kitchen · shaft',-5.58,18.97,2,3.5,3.87,7.55,'Plan · 49 s',[-4.1,5.4,15.23]],
['Shared bath · shaft',-5.11,23.37,0,2,5.84,7.5,'Plan only',[-3.52,5.35,26.57]],
['Main bath',-4.15,-4.9,0,3,5.84,7.5,'Plan only',[-3.14,5.22,-1.19]],
['Bedroom 2 bath',14.54,-4.9,0,3,5.84,7.5,'Plan only',[13.19,5.2,-1.19]],
['Living · high grille',-3.49,38.67,2,5,7.04,8.64,'4 s',[-3.7,5.92,34.91]]
]
Path('windows.json').write_text(json.dumps(w))
block('function facadeWindow','v(-8,-4.9,A)',"""const openings="""+json.dumps(w)+"""
function opening([name,x,z,a,w,sill,top]){
 let bath=name.includes('bath'),finish=name.includes('Kitchen')?'stone':name.includes('Shared')?'marble':'plaster'
 let g=group(high,name+' window',x,z,a)
 g.userData={widthFt:w,sillFt:sill,headFt:top,source:'Approximate'}
 wall(x,z,w,a,finish,top)
 b(g,0,(1.28+sill)/2,0,w,sill-1.28,.4,finish)
 let low=group(base,'Window base',x,z,a)
 b(low,0,.64,0,w,1.28,.4,finish)
 b(low,0,.23,0,w,.46,.436,'#b6afa2')
 b(g,0,sill,0,w+.055,.093,.576,'marble',.012)
 let height=top-sill,mid=(sill+top)/2,al='#8d9696'
 for(let i of [-1,1])b(g,i*(w/2-.055),mid,-.083,.11,height,.194,al,.013)
 for(let y of [sill+.098,top-.085])b(g,0,y,-.066,w,.11,.26,al,.012)
 for(let i of [-1,1]){
 let xx=i*w/4
 for(let j of [-1,1])b(g,xx+j*(w/4-.084),mid,-.059+i*.05,.077,height-.2,.079,al)
 b(g,xx,mid,-.06+i*.05,w/2-.16,height-.34,.017,new T.MeshStandardMaterial({color:'#c9e3f3',transparent:true,opacity:bath?.72:.16,roughness:bath?.7:.12,depthWrite:false}))
 b(g,i*.148,mid,.048,.063,.29,.063,dark,.014)
 }
 for(let y=sill+.33;y<top-.1;y+=.45)b(g,0,y,.135,w,.041,.044,'#6d7371')
 for(let u=-w/2+.12;u<w/2;u+=(w-.24)/4)b(g,u,mid,.14,.039,height,.052,'#737978')
}
openings.forEach(opening)
function wallRun(a,b,f,vertical=false){
 for(let [,x,z,,w] of openings.filter(f).sort((l,r)=>l[vertical?2:1]-r[vertical?2:1])){
 let center=vertical?z:x
 if(vertical)v(x,a,center-w/2)
 else h(a,center-w/2,z,z===18.97?'stone':z===23.37?'marble':'plaster')
 a=center+w/2
 }
 let [,x,z]=openings.find(f)
 if(vertical)v(x,a,b)
 else h(a,b,z,z===18.97?'stone':z===23.37?'marble':'plaster')
}
wallRun(-4.9,D,o=>o[1]===X,true)
""")
s=s.replace("h(-8,2.1,D);","wallRun(-8,2.1,o=>o[2]===D);").replace("h(-8,K,A,'stone');h(-8,K,B,'marble');","wallRun(-8,K,o=>o[2]===A);wallRun(-8,K,o=>o[2]===B);").replace("h(-8,-.6,-4.9);h(10.57,X,-4.9)","wallRun(-8,-.6,o=>o[2]===-4.9&&o[1]<0);wallRun(10.57,X,o=>o[2]===-4.9&&o[1]>0)")
block("function windowGrid","for(let [x,z,a] of [[-7.73","")
s=s.replace("let g=group(y<1?base:high,'Tile course'", """if(z===18.74&&y>4){
 for(let [u,t] of [[-7.77,-7.33],[-3.83,.17]])b(high,(u+t)/2,y,z,t-u,h,.042,material(k,(t-u)/2,4))
 b(high,-5.58,8.44,z,3.5,1.78,.042,material(k,1.75,1.4));continue
 }
 let g=group(y<1?base:high,'Tile course'""")
s=s.replace("curtain(17.54,6.6,6","curtain(17.54,5.9,6.28").replace("curtain(17.61,16.88,5.7","curtain(17.61,16.5,4.6").replace("curtain(17.54,33,6","curtain(17.54,33.1,6.28")
s=s.replace("if(k==='grey'){","if(x>17){").replace("o.userData.side=i","o.userData.side=i;o.userData.span=w").replace("o.userData.side*(isOpen?2.54:1.425)","o.userData.side*o.userData.span*(isOpen?.446:.25)")
s=s.replace("setCurtain(true);","setCurtain(true);").replace("if(!openDrape)tour(15);else setCurtain(false)","setCurtain(!openDrape)").replace("Open dining curtain","Open curtains").replace("Close dining curtain","Close curtains").replace("Open curtain'","Open curtains'").replace("Close curtain'","Close curtains'")
s=s.replace("if(code==='L06'){tour(15);return}","if(code==='L06'){tour(15);return}\n if(code.startsWith('W'))setCurtain(true)")
s=s.replace("let g=group(trim,'Cove'","let g=group(trim,'Cove'")
s=s.replace("if(o.parent.name==='Dining rail'||","if(o.parent.name==='Dining rail'||")
s=s.replace("17.71,5.89,16.88","17.71,5.89,16.5")
s=s.replace("let [x,z]=safe(eye[0],eye[2]);","let [x,z]=safe(eye[0],eye[2]);")
s=s.replace("if(!fn||mode>=12)return;remember();","if(!fn||mode>=12)return;$('photo').hidden=true;remember();")
s=s.replace("x<5.86","x<5.86")
Path('main.js').write_text(s,encoding='utf8')
html=read('shell.html').replace('Open dining curtain','Open curtains').replace('Open curtain</button>','Open curtains</button>').replace('article{right:20px','article{right:246px')
Path('shell.html').write_text(html,encoding='utf8')

