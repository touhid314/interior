from pathlib import Path
def read(f):return Path(f).read_text(encoding='utf-8-sig')
s="import {Reflector} from 'three/examples/jsm/objects/Reflector.js'\n"+read('preBasin.js')
s=s[:s.index('b(base,-.27,1.48')]+read('vanity.js')+'\n'+s[s.index('function piece('):]
s=s.replace('[-7,-2,21.17],[]]]',"""[-7,-2,21.17],[]],
 ['Dining basin','', [7.03,5.15,21.17],[-1,3.64,21.17],[]]]""")
s=s.replace("i>0&&i<12?i:1","i===13||i>0&&i<12?i:1").replace("for(let i=1;i<12;i++)$('jump')","for(let i of [1,2,13,3,4,5,6,7,8,9,10,11])$('jump')")
s=s.replace("if(z<0)return x<-.6","if(z>19.0&&z<23.32&&x<5.86)return 13\n if(z<0)return x<-.6")
s=s.replace("disabled=i===12","disabled=i>=12").replace("if(!fn||mode===12)","if(!fn||mode>=12)")
s=s.replace("$('info').textContent=mode===12?", "$('info').textContent=mode===13?'Dining washbasin modeled from the supplied photo. The mirror reflects the scene in the walkthrough.':mode===12?")
s=s.replace('if(touring)minimap();renderer.render','liveMirror.visible=high.visible&&cam.position.x>-.9&&Math.abs(cam.position.z-21.17)<11;if(touring)minimap();renderer.render')
Path('main.js').write_text(s,encoding='utf8')
t=read('tourtest.py').replace(" t.screenshot(path='../Walk.jpg');",""" t.select_option('#jump','13',timeout=4000);t.wait_for_timeout(650)
 t.evaluate("document.getElementById('bar').style.visibility='hidden'")
 t.screenshot(path='../Basin.jpg',clip=dict(x=462,y=1,width=516,height=856),quality=96)
 t.evaluate("document.getElementById('bar').style.visibility='visible'")
 t.click('#scheme');t.wait_for_timeout(300);t.click('#scheme')
 t.select_option('#jump','1');t.wait_for_timeout(420)
 t.screenshot(path='../Walk.jpg');""").replace('range(1,13)','[13]')
Path('basintest.py').write_text(t,encoding='utf8')

