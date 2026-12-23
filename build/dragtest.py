from pathlib import Path
from playwright.sync_api import sync_playwright
import numpy as np, cv2 as cv
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
 t=b.new_page(viewport={'width':1152,'height':800})
 t.on('pageerror',lambda e:print('ERROR',str(e)[:180]))
 t.goto(Path('../Interior.html').resolve().as_uri())
 t.wait_for_timeout(750)
 def shot():
  t.wait_for_timeout(250)
  return cv.imdecode(np.frombuffer(t.screenshot(),dtype='uint8'),cv.IMREAD_GRAYSCALE)[170:630,270:878]
 def shift(a,b):
  pts=cv.goodFeaturesToTrack(a,300,.007,7)
  q,st,err=cv.calcOpticalFlowPyrLK(a,b,pts,None,winSize=(19,19),maxLevel=4)
  return np.median((q-pts)[(st==1)&(err<16)],axis=0)
 for room in (1,3,6):
  t.select_option('#jump',str(room))
  t.mouse.move(565,372)
  a=shot()
  t.mouse.down()
  t.mouse.move(585,372,steps=4)
  c=shot()
  t.mouse.move(565,372,steps=4)
  t.mouse.up()
  d=shot()
  t.mouse.move(645,375)
  e=shot()
  print(room,'right',shift(a,c),'left',shift(c,d),'release',shift(d,e))
  assert shift(a,c)[0]>20 and shift(c,d)[0]<-20 and abs(shift(d,e)[0])<.5
 b.close()
