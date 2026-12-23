from pathlib import Path
p=Path('sheets.py')
t=p.read_text(encoding='utf-8-sig')
if 'WindoW' not in t:
 t=t.replace(' for a,b,c,d in [[-.6',""" # WindoW symbols
 for z,w in [(16.88,5.14),(6.6,6),(33,6)]:
  for x in [17.8,18.07]:s+=rect(x,z-w/2,x+.068,z+w/2,'#236977')
  for t in [-.5,0,.5]:s+=rect(17.77,z+w*t-.06,18.17,z+w*t+.06,'#236977')
 for a,b,c,d in [[-.6""")
 t=t.replace('17.7 8 19|Dining window and light|Curtain rail facing table','17.7 8 16.88|Dining window and light|Grille behind showcase · sill ≈ 33″')
 p.write_text(t,encoding='utf8')
s=Path('inspect.py.tmp').read_text(encoding='utf-8-sig').replace(" t.select_option('#jump','14');", """ t.set_default_timeout(7000)
 t.click('#plans');frame=t.frame_locator('#sheetFrame');frame.locator('.sheet').first.wait_for()
 t.wait_for_timeout(300);t.screenshot(path='plans.jpg')
 frame.locator('.register a[data-focus="L06"]').click()
 t.wait_for_timeout(550);t.screenshot(path='../Dining-window.jpg',quality=93)
 assert t.locator('#drape').inner_text()=='Close curtain'
 t.click('#drape')
 t.click('#plans')
 frame.locator('.register a[data-focus="E01"]').click()
 t.wait_for_timeout(380);t.screenshot(path='power.jpg')
 t.select_option('#jump','14');""").replace("path='fridges.jpg'","path='../Refrigerators.jpg',quality=93")
s=s.replace(" b.close()", """ t.goto(Path('../Plans.html').resolve().as_uri())
 t.wait_for_timeout(200)
 print('sheets and rows',t.locator('.sheet').count(),t.locator('.register a').count())
 print(t.evaluate("Array.from(document.querySelectorAll('.sheet')).map(o=>o.getBoundingClientRect().bottom-o.querySelector('.foot').getBoundingClientRect().bottom)"))
 t.locator('.sheet').nth(1).screenshot(path='bedplan.jpg')
 b.close()""")
Path('deliver.py').write_text(s,encoding='utf8')

