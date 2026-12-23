from pathlib import Path
from playwright.sync_api import sync_playwright
import cv2 as c,numpy as np
out=Path('../Interior.html').resolve()
dest=Path('tourpics')
dest.mkdir(exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
 t=b.new_page(viewport={'width':1220,'height':856})
 t.on('pageerror',lambda e:print('ERROR',e))
 t.on('console',lambda m: print(m.text[:300]) if m.type=='error' else None)
 t.goto(out.as_uri());t.wait_for_timeout(700)
 t.add_style_tag(content='.hud {visibility:hidden!important}')
 a=[]
 for i in [1,2,3,4,5,6,7,8,9,10,11,13,14,15]:
  t.evaluate("i=>{let el=document.getElementById('jump'); el.value=i; el.onchange({target:el})}",i)
  t.wait_for_timeout(390)
  target=str(dest/f'{i}.jpg')
  t.screenshot(path=target,quality=95)
  a.append(c.resize(c.imread(target),(415,291)))
 b.close()
for j in (0,6):c.imwrite('batch%d.jpg'%j,np.vstack([np.hstack(a[j:j+3]),np.hstack(a[j+3:j+6])]))

