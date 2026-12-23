from pathlib import Path
def read(name):return Path(name).read_text(encoding='utf-8-sig')
s="import book from './book.json'\n"+read('clean.js')
s=s.replace("v(X,-4.9,D);",read('window.js')+'\n')
s=s.replace("curtain(17.54,16.88,6,-1,'grey')","curtain(17.61,16.88,5.7,-1,'grey')")
s=s.replace("let geo=new T.PlaneGeometry(w,7.45,160,5)", """if(k==='grey'){
 g.name='Dining rail'
 for(let i of [-1,1]){
 let geo=new T.PlaneGeometry(w/2,7.45,88,5),p=geo.attributes.position
 for(let j=0;j<p.count;j++)p.setZ(j,.068*Math.cos(p.getX(j)*17))
 geo.computeVertexNormals()
 let o=mesh(g,geo,material(k,1,1),i*w*.25,4.27,0);o.material.side=T.DoubleSide;o.name='Dining curtain';o.userData.side=i
 }
 for(let j=-w/2;j<=w/2;j+=.37)cyl(g,j,8,0,.046,.25,metal)
 return
 }
 let geo=new T.PlaneGeometry(w,7.45,160,5)""")
s=s.replace("o.parent.name==='Drapes'||","o.parent.name==='Dining rail'||o.parent.name==='Drapes'||")
s=s.replace("['Refrigerators','',[9.23,5.15,24.6],[16.55,3.47,21.76],[56,55]]]", """['Refrigerators','',[9.23,5.15,24.6],[16.55,3.47,21.76],[56,55]],
 ['Dining window','',[12.36,5.15,15.12],[17.71,5.89,16.88],[53,54]]]""")
s=s.replace('1,2,14,13,3,','1,2,14,15,13,3,')
s=s.replace("mode===14?'Two", "mode===15?'Window position inferred from curtain rail and plan. Open the drapes to see the frame.':mode===14?'Two")
s=s.replace("function view(i){","function view(i){\n if(i===15)setCurtain(true);")
s=s.replace("if(k==='escape'){exitTour();return}", "if($('pages').open)return;if(k==='escape'){exitTour();return}")
s=s.replace("tour(1)\nrenderer.setAnimationLoop", """let openDrape=false
function setCurtain(isOpen){
 openDrape=isOpen
 high.traverse(o=>{if(o.name==='Dining curtain'){o.scale.x=isOpen?.215:1;o.position.x=o.userData.side*(isOpen?2.54:1.425)}})
 $('drape').textContent=isOpen?'Close curtain':'Open curtain'
 $('drape2').textContent=isOpen?'Close dining curtain':'Open dining curtain'
 dirty();rebake()
}
$('drape').onclick=$('drape2').onclick=()=>{if(!openDrape)tour(15);else setCurtain(false)}
$('plans').onclick=$('plans2').onclick=()=>{stopMotion();if(!$('sheetFrame').srcdoc)$('sheetFrame').srcdoc=book.doc;$('pages').showModal()}
function locate(code){
 if(!Object.hasOwn(book.targets,code))return
 let [eye,aim]=book.targets[code]
 if(code==='L06'){tour(15);return}
 if(typeof eye==='number'){
 tour(eye)
 if(eye===13||eye===14)return
 }else{
 tour(area(eye[0],eye[2]))
 let [x,z]=safe(eye[0],eye[2]);cam.position.set(x,eye[1],z)
 }
 cam.lookAt(...aim)
 let e=new T.Euler().setFromQuaternion(cam.quaternion,'YXZ');yaw=e.y;pitch=e.x
 dirty()
}
window.addEventListener('message',e=>{if(e.source!==$('sheetFrame').contentWindow||typeof e.data!=='string')return;$('pages').close();locate(e.data)})
window.onhashchange=()=>locate(location.hash.slice(1))
tour(1)
locate(location.hash.slice(1))
renderer.setAnimationLoop""")
s=s.replace("if(i===15)setCurtain(true);","if(i===15)setCurtain(true);")
s=s.replace("let p=cam.position.clone();move(velocity.x*dt,velocity.z*dt)","let p=cam.position.clone();move(velocity.x*dt,velocity.z*dt)")
s=s.replace("if(touring)cam.position.y=5.15+.023","if(touring)cam.position.y+=(5.15-cam.position.y)*Math.min(1,dt*8)+.003")
s=s.replace("let m=palette.get(o.material)","let m=palette.get(o.material)")
s=s.replace("if(!mode||mode===12||e.target","if(!mode||mode===12||e.target")
s=s.replace("if(mode&&mode!==12){","if(mode&&mode!==12&&!$('pages').open){")
html=read("beforeDetails.html").replace('<button id="back">','<button id="drape">Open curtain</button><button id="plans">Plans & inventory</button><button id="back">').replace('<section>','<section><button id="plans2">Plans & inventory</button><button id="drape2">Open dining curtain</button><hr>')
html=html.replace('<footer id="help">','''<style>
#pages{width:97vw;height:96vh;border:0;padding:0;background:#fff;border-radius:14px}#pages::backdrop{background:#101c1ac9}
#sheetFrame{width:100%;height:100%;border:none}#bar{max-width:calc(100vw - 228px);flex-wrap:wrap}
@media(max-width:900px){#bar{max-width:none}}
</style><dialog id="pages"><iframe id="sheetFrame" title="Scaled plans and inventory"></iframe></dialog><footer id="help">''')
Path('main.js').write_text(s,encoding='utf8')
Path('shell.html').write_text(html,encoding='utf8')

