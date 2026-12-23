from pathlib import Path
def read(n):return Path(n).read_text(encoding='utf-8-sig')
s=read('main.js')
def block(a,b,t):
 global s
 i=s.index(a);s=s[:i]+t+'\n'+s[s.index(b,i):]
s=s.replace("10.156,35.52","9.374,35.54")
s=s.replace('main?.07+.95*u:.41+.59*u','main?.055+.91*u:.412+.572*u')
s=s.replace('x+.043*Math.sin(12*v),y+.107+.073*Math.cos(8*a+7*v)+.055*Math.sin(13*v+4*a)+.082*Math.exp(-v*7),z+.034*Math.sin(21*u)','x,y+.135+.038*Math.cos(8*a+7*v)+.029*Math.sin(13*v+4*a)+.05*Math.exp(-v*7),z')
s=s.replace('let path=new T.Shape()','let path=new T.Shape()').replace("(.28+.47*Math.sin(a)**.65+.18*Math.cos(6*a+pi)+.06*Math.cos(22*a+pi))","(.255+.55*Math.sin(a)**1.6+.118*Math.cos(6*a+pi)+.042*Math.cos(18*a+pi))")
s=s.replace("if(!bath)for(let j=0;j<13;j++)","if(!bath)for(let j=0;j<13;j++)")
s=s.replace("let g=group(high,'Drapes',x,z,a);if(z<1){g.name='Veranda drape';g.position.x+=w*.4;w*=.22}","let g=group(high,'Drapes',x,z,a)")
s=s.replace("if(x>17){\n g.name='Curtain rail'","if(x>17||z<1){\n g.name=z<1?'Veranda drape':'Curtain rail'")
s=s.replace("let geo=new T.PlaneGeometry(w/2,7.45,88,5),p=geo.attributes.position","let geo=new T.PlaneGeometry(w/2,7.60,100,19),p=geo.attributes.position")
s=s.replace("for(let j=0;j<p.count;j++)p.setZ(j,.068*Math.cos(p.getX(j)*17))","""for(let j=0;j<p.count;j++){
 let u=p.getX(j),v=(3.8-p.getY(j))/7.6,phase=u*17+v*.55*Math.sin(4*u)
 p.setXYZ(j,u+.014*Math.sin(v*6+u*4),p.getY(j)+.023*Math.sin(phase),.077*Math.cos(phase)+.018*Math.sin(phase*2))
 }""")
s=s.replace("o.userData.span=w","o.userData.span=w;o.userData.passage=z<1")
s=s.replace("for(let j=-w/2;j<=w/2;j+=.37)cyl(g,j,8,0,.046,.25,metal)","""for(let j=-w/2+.094;j<=w/2;j+=.37){
 mesh(g,new T.TorusGeometry(.092,.018,7,18),metal,j,8.081,0).rotation.y=pi/2
 }
 for(let side of [-1,1]){cyl(g,side*(w/2+.16),8.12,0,.069,.122,metal).rotation.z=pi/2
 rod(g,[side*(w/2+.105),8.12,-.239],[side*(w/2+.105),8.12,0],.03,metal)}""")
s=s.replace("function setCurtain(isOpen){","""let passageWasOpen=false
function positionDrapes(){
 let nearDoor=!!mode&&cam.position.z<1.97
 passageWasOpen=nearDoor
 high.traverse(o=>{if(o.name==='Window curtain'){
 let opened=openDrape||(o.userData.passage&&nearDoor)
 o.scale.x=opened?.215:1;o.position.x=o.userData.side*o.userData.span*(opened?.446:.25)
 }})
}
function setCurtain(isOpen){""")
s=s.replace("high.traverse(o=>{if(o.name==='Window curtain'){o.scale.x=isOpen?.215:1;o.position.x=o.userData.side*o.userData.span*(isOpen?.446:.25)}})","positionDrapes()")
s=s.replace("let {x,z}=cam.position,active=mirrors", "if(passageWasOpen!==(!!mode&&cam.position.z<1.97))positionDrapes()\n let {x,z}=cam.position,active=mirrors")
s=s.replace("if(i===15)setCurtain(true);","if(i===15)setCurtain(true);")
s=s.replace("for(let m of mirrors)m.mirror.visible","for(let m of mirrors)m.mirror.visible")
s=s.replace("let w=innerWidth,h=innerHeight","let w=innerWidth,h=innerHeight")
block(" cyl(g,t,.66,-d+1.32"," let ring=mesh", """ let bowl=lathe(g,t,0,-d+1.39,[[.389,.054],[.396,.15],[.342,.59],[.414,.794],[.599,.957],[.682,1.17],[.705,1.386],[.675,1.46],[.53,1.46],[.48,1.346],[.468,1.2],[.344,1.054],[.151,1.01],[0,1.009]],porcelain)
 bowl.scale.z=1.403
 cyl(g,t,1.083,-d+1.39,.347,.029,'#b1c2bc').scale.z=1.39""")
block(" cyl(g,u,2.74,-d+.85", " cyl(g,u,3.02", """ let basin=lathe(g,u,2.67,-d+.85,[[.353,0],[.586,.061],[.624,.17],[.626,.233],[.612,.25],[.563,.249],[.54,.19],[.417,.098],[.157,.061],[0,.058]],porcelain)
 basin.scale.x=1.378""")
s=s.replace("cyl(g,u,2.892,-d+.85,.072,.026,polished)","cyl(g,u,2.741,-d+.85,.072,.026,polished)")
s=s.replace("mesh(g,new T.TorusGeometry(.611,.024,6,48),porcelainGlaze(),u,2.864,-d+.85).rotation.x=pi/2\n g.children.at(-1).scale.x=1.374","")
s=s.replace("function porcelainGlaze(){return enamel}","")
s=s.replace("[.34,5.15,25.96],[-4,2.6,25.27]", "[-.189,5.15,25.61],[-4,3.08,25.04]").replace("[-1.84,5.1,-.63],[-4.22,2.8,-3.1]","[-2.03,5.1,-.69],[-4.22,3.01,-3.71]").replace("[11.88,5.1,-.63],[14.22,2.8,-3.1]","[12.07,5.1,-.69],[14.22,3.01,-3.71]")
s=s.replace("[8.44,5.15,29.09],[13.58,2.88,34.15]","[9.75,5.15,28.67],[13.75,2.89,34.15]")
s=s.replace("[2.6,5.2,27.6],[12,3.2,19]","[5.74,5.2,26.04],[13.58,3.51,19.76]")
s=s.replace("for(let a of [0,1.333,2.666])b(group(roof,'Fan',x,z,a),1.24,8.54,0,1.95,.065,.37,white,.025)","""cyl(roof,x,9.264,z,.176,.28,white)
 cyl(roof,x,8.382,z,.341,.077,'#dcd3bb')
 cyl(roof,x,8.591,z,.445,.033,'#a0957c')
 for(let a of [0,1.333,2.666]){
 let hub=group(roof,'Fan',x,z,a)
 b(hub,.541,8.538,0,.412,.067,.17,metal,.032)
 b(hub,1.482,8.54,0,1.658,.061,.362,white,.029).rotation.x=.116
 }""")
s=s.replace("let g=piece('Glazed crockery cabinet'", "let g=piece('Glazed crockery cabinet'")
s=s.replace("for(let x of [-1.79,-.17])b(g,x,2.31", """for(let j of [-2.56,-.98,.63])b(g,j,2.295,.742,.059,4.01,.076,wood,.009)
 for(let j of [.33,2.244,4.17])b(g,-.96,j,.744,3.298,.053,.071,'oak',.009)
 for(let j of [-1.06,-.894])b(g,j,2.33,.804,.046,.41,.056,gold,.011)
 for(let x of [-1.79,-.17])b(g,x,2.31""")
s=s.replace("lathe(g,x,y,0,[[.16,0]","lathe(g,x,y,0,[[.16,0]")
s=s.replace("cyl(g,x,y+.41,0,.175,.35,enamel)","""if((i+j)%3===0){
 lathe(g,x,y+.196,0,[[.079,0],[.245,.028],[.244,.387],[.108,.47],[.091,.68],[.071,.68],[.064,.55]],i===2?enamel:'#193c51')
 }else{
 cyl(g,x,y+.406,0,.175,.35,enamel)
 mesh(g,new T.TorusGeometry(.105,.023,7,19),enamel,x+.169,y+.42,0)
 cyl(g,x,y+.583,0,.141,.009,'#bbb4a7')
 }""")
s=s.replace("b(g,0,1.5,0,1.6,.2","b(g,0,1.5,0,1.6,.2")
s=s.replace("if(j===1)","if(j===1)")
s=s.replace("for(let i=0;i<3;i++)b(base,1.75","for(let i=0;i<3;i++)b(base,1.75")
s=s.replace("let g=piece(name,x,z,a,w,d)\n b(g,0,h/2,-d/2+.04","""let g=piece(name,x,z,a,w,d)
 if(name==='Open bookcase'){
 b(g,.49,h*.8,d/2-.04,w*.494,h*.376,.065,new T.MeshStandardMaterial({color:'#777b78',transparent:true,opacity:.64,roughness:.15}))
 for(let i=0;i<3;i++)b(g,-.23,1.29+.115*i,.019,1.28-.12*i,.113,.89,['#5c675a','#e6dfc3','#3b463f'][i],.016)
 }
 b(g,0,h/2,-d/2+.04""")
s=s.replace("return mesh(g,new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),24)","return mesh(g,new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),32)")
s=s.replace("if(code==='kitchen-entry')","if(/^room-(?:[1-9]|1[01345])$/.test(code)){tour(Number(code.substring(5)));return}\n if(code==='kitchen-entry')")
Path('main.js').write_text(s,encoding='utf8')

