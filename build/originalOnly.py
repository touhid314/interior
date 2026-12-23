from pathlib import Path
def read(n):return Path(n).read_text(encoding='utf-8-sig')
s=read('main.js')
s=s[:s.index('let weave=surface')]+s[s.index("for(let [id,m] of Object.entries(cache))"):]
s=s[:s.index(' let match={wine')]+"""}\n"""+s[s.index('// Bake a low-resolution'):]
s=s.replace("for(let m of palette.values())illuminate(m)","").replace('&&!extras.includes(o)','').replace('// Interior palette, textile weave, artwork and plants','// Deterministic sky texture').replace("||o.parent.name==='Indoor palm'","")
s=s.replace("Window position inferred from curtain rail and plan. Open the drapes to see the frame.", "One window behind the showcase. Its size and sill height are estimated from the plan and curtain rail.").replace('x<5.86','x<5.86')
s=s.replace("if(!o.isMesh||o.material===shade||o.material.transparent)return","if(!o.isMesh||o.material===shade||o.material.transparent)return")
s=s.replace("let g=group(high,name+' window',x,z,a)","let g=group(high,name+' window',x,z,a)")
s=s.replace("const options={'Sofa'","const options={'Sofa'")
s=s.replace("o.name='Dining curtain'","o.name='Window curtain'").replace("o.name==='Dining curtain'","o.name==='Window curtain'").replace("g.name='Dining rail'","g.name='Curtain rail'")
s=s.replace("if(i===15)setCurtain(true);","if(i===15)setCurtain(true);")
s=s.replace("if(!mode||mode===12||e.target.tagName","if(!mode||mode===12||e.target.tagName")
s=s.replace("let w=innerWidth,h=innerHeight","let w=innerWidth,h=innerHeight")
s=s.replace("const rooms=views.map","const rooms=views.map")
Path('main.js').write_text(s,encoding='utf8')
p=read('shell.html').replace('<button id="scheme">Show original</button>','').replace('<button id="compare">Show original</button><hr>','').replace('DESIGN TOOLS','EDIT LAYOUT')
Path('shell.html').write_text(p,encoding='utf8')
p=read('sheets.py').replace('The video supports one dining window behind the display cabinet. A possible second opening by the refrigerators is unconfirmed.','The owner confirmed one dining window behind the showcase and a solid wall behind both refrigerators.').replace('Other fans, downlights, light output','Other fans, light output').replace('Added decorative lighting is illustrative.','Only visible fixtures and estimated fan locations are indicated.').replace('inventory.append([rooms[r][0],label','inventory.append(["Dining" if r==14 else rooms[r][0],label')
Path('sheets.py').write_text(p,encoding='utf8')
t=read('lasttest.py').replace(" t.click('#scheme');t.wait_for_timeout(300);t.click('#scheme')"," assert t.locator('#scheme,#compare').count()==0").replace(" t.select_option('#jump','14');"," t.click('#drape');t.select_option('#jump','14');")
t=t.replace(" t.goto(Path('../Plans.html')"," t.goto(Path('../Plans.html')")
Path('finaltest.py').write_text(t,encoding='utf8')

