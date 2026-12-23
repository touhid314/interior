from pathlib import Path
def read(n):return Path(n).read_text(encoding='utf-8-sig')
html=read('beforeWalk.html').replace('<aside>',read('walk.html')+'<aside>').replace('<nav id="rooms">','<button id="start">Walk inside →</button><nav id="rooms">').replace('<section>','<section><button id="compare">Show original</button><hr>')
Path('shell.html').write_text(html,encoding='utf8')
s="import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js'\n"+read('beforeWalk.js')
s=s.replace('0xf3e6d9,2.12','0xf3e6d9,1.82').replace('0xfff8ea,1.56','0xfff8ea,1.47')
s=s.replace("if(z<1)g.name='Veranda drape'","if(z<1){g.name='Veranda drape';g.position.x+=w*.41;g.scale.x=.23}")
s=s.replace("for(let g of high.children)if(g.name==='Veranda drape')g.visible=i!==10&&i!==11","blocks=obstacles();stopMotion();scene.background=i?sky:null")
s=s.replace('if(e.button!==0)return','''if(e.button!==0)return
 if(touring){look=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);return}''').replace('if(look&&Math.hypot','if(!touring&&look&&Math.hypot')
s=s.replace('yaw-=e.movementX*.005;pitch=T.MathUtils.clamp(pitch-e.movementY*.005','yaw-=(e.clientX-(look[3]??look[0]))*.004;pitch=T.MathUtils.clamp(pitch-(e.clientY-(look[4]??look[1]))*.004').replace('-1.48,1.48);face()', '-1.48,1.48);look[3]=e.clientX;look[4]=e.clientY;face()')
s=s[:s.index('function walk(x,z)')]+read('walk.js')+'\n'+s[s.index('window.onresize=resize'):]
s=s[:s.rindex('view(0)')]+read('decor.js')+'\n'+read('light.js')+"""
tour(1)
renderer.setAnimationLoop(tick)
"""
Path('main.js').write_text(s,encoding='utf8')

