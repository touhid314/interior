import json,struct,cv2 as cv
from pathlib import Path
from playwright.sync_api import sync_playwright
f=Path('../House.glb').read_bytes()
magic,ver,size,chunk,fmt=struct.unpack('<4s4I',f[:20])
assert size==len(f) and ver==2 and magic==b'glTF'
nodes=json.loads(f[20:20+chunk])['nodes']
print(next(n for n in nodes if n.get('name')=='Home'))
print([n['name'] for n in nodes if 'door' in n.get('name','')])
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
 t=b.new_page(viewport={'width':1300,'height':850})
 t.set_default_timeout(5000)
 t.on('pageerror',lambda e:print('ERROR',str(e)[:200]))
 t.goto(Path('../Rooms.html').resolve().as_uri())
 links=t.eval_on_selector_all('article a','aa=>aa.map(o=>o.href)')
 assert len(links)==14 and t.evaluate('Array.from(document.images).every(i=>i.naturalWidth>0)')
 t.screenshot(path='gallerycheck.jpg')
 cv.imwrite('smgallery.jpg',cv.resize(cv.imread('gallerycheck.jpg'),(780,510)))
 t.set_viewport_size({'width':390,'height':810})
 assert t.evaluate('document.body.scrollWidth===innerWidth')
 t.set_viewport_size({'width':1192,'height':810})
 t.locator('article a').nth(1).click()
 t.wait_for_timeout(600)
 for url in links:
  t.goto(url)
  num=url.split('-')[-1]
  t.wait_for_timeout(240)
  print(num,t.locator('#jump').input_value(),t.locator('#where').inner_text())
 b.close()
