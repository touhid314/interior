from pathlib import Path
def read(n):return Path(n).read_text(encoding='utf-8-sig')
p=Path('sheets.py');s=read(p)
i=s.index(' # WindoW');j=s.index(' for a,b,c,d in [[-.6',i)
s=s[:i]+""" for name,x,z,a,w,bot,head,ref,eye in windows:
  for v in [-.158,.112]:
   if a==-1:s+=rect(x+v,z-w/2,x+v+.046,z+w/2,'#236977')
   else:s+=rect(x-w/2,z+v,x+w/2,z+v+.046,'#236977')
  for t in [-.5,0,.5]:
   if a==-1:s+=rect(x-.2,z+w*t-.048,x+.2,z+w*t+.048,'#236977')
   else:s+=rect(x+w*t-.048,z-.2,x+w*t+.048,z+.2,'#236977')
"""+s[j:]
s=s.replace('rooms=spec','windows=json.load(open("windows.json"))\nrooms=spec').replace('17.7 8 16.88','17.7 8 16.5').replace('-4 5.85 18.65','-5.58 5.85 18.65').replace('-7.05 4.42 18.71','-7.55 4.42 18.71')
s=s.replace('css="""',"""winrows=[]
for i,(name,x,z,a,w,bot,head,ref,eye) in enumerate(windows):
 left=[38.47-z-w/2,z-w/2-13.6,z-w/2-.2,x-w/2+7.8,x-w/2+7.8,x-w/2+7.8,17.77-x-w/2,x-w/2+7.8][i]
 desc=['entry side','bedroom 2 side','bath side','sink side','outer wall','outer wall','outer wall','outside corner'][i]
 sub=f'Sill {round(bot*12)}″ · offset {round(left*12)}″ from {desc}'
 winrows.append((x,z,name,sub,f'{round(w*12)}″ × {round((head-bot)*12)}″',ref,eye,[x,(head+bot)/2,z]))
page('Windows and grilles','Approximate rough openings. Offsets are measured from the interior corner along the indicated wall to the first jamb. Select a row to inspect the opening with curtains drawn aside.','W',winrows,'#376278',['Opening and position','Width × height'],'Plan widths were estimated from the room proportions. The plan does not dimension window heights or sills. The video supports one dining window behind the display cabinet. A possible second opening by the refrigerators is unconfirmed. The two veranda entries are separate openings. Verify rough openings, sill heights, grille patterns and glazing on site.')
css=\"\"\"""")
p.write_text(s,encoding='utf8')
s=read('main.js').replace("socket',-7.05,4.42","socket',-7.55,4.42").replace("[-7.05,4.42,18.493]","[-7.55,4.42,18.493]")
Path('main.js').write_text(s,encoding='utf8')
s=read('deliver.py').replace("=='Close curtain'","=='Close curtains'").replace(" t.click('#drape')",""" t.click('#drape')
 t.click('#plans')
 frame.locator('.register a[data-focus="W04"]').click()
 t.wait_for_timeout(440)
 t.screenshot(path='kWindow.jpg')""")
s=s.replace("t.set_default_timeout(7000)","t.set_default_timeout(18000)")
Path('lasttest.py').write_text(s,encoding='utf8')

