import cv2 as c,numpy as np,base64,json
D={}
def save(k,f):
 if k=='tile':
  f=c.convertScaleAbs(f,alpha=1.08);c.rectangle(f,(0,0),(255,255),(148,151,153),2)
 D[k]='data:image/jpeg;base64,'+base64.b64encode(c.imencode('.jpg',f,[1,94])[1]).decode()
def frame(i):return c.imread(str(i)+'.jpg')
def patch(k,i,a,b,x,y,g=1):
 save(k,c.convertScaleAbs(frame(i)[b:y,a:x],alpha=g))
def quad(k,i,p,w,h):
 save(k,c.warpPerspective(frame(i),c.getPerspectiveTransform(np.float32(p),np.float32([[0,0],[w,0],[w,h],[0,h]])),(w,h)))
quad('entry',0,[[59,131],[557,57],[532,1152],[104,1076]],484,1030)
quad('door',84,[[145,218],[357,198],[358,984],[169,940]],246,760)
quad('tile',82,[[187,1012],[406,1018],[420,1136],[149,1127]],256,256)
patch('plaster',21,25,260,515,675,1.09)
patch('wine',21,47,778,291,820,1.37)
patch('blue',14,213,814,364,850,1.15)
patch('oak',84,192,282,341,566)
patch('walnut',138,574,433,643,716,1.18)
patch('stone',96,314,425,400,512,1.17)
patch('marble',84,487,149,703,428,1.18)
patch('rose',72,12,260,325,637,1.18)
patch('aqua',140,558,324,716,623,1.09)
patch('grey',52,400,408,518,570)
patch('granite',96,319,690,537,710,.92)
patch('linen',72,219,808,347,960)
patch('check',138,600,780,714,811)
patch('rug',14,319,1130,361,1243,1.13)
patch('red',56,397,446,548,676)
patch('navy',118,15,882,401,959)
for i in [0,21,34,42,53,56,72,96,112,136,142]:
 save(str(i),c.resize(frame(i),(450,800),interpolation=c.INTER_AREA))
json.dump(D,open('maps.json','w'))
a=[]
for k in list(D)[:19]:
 f=c.resize(c.imdecode(np.frombuffer(base64.b64decode(D[k].split(',')[1]),np.uint8),1),(110,126))
 a.append(c.putText(f,k,(1,18),0,.51,(10,220,255),1))
c.imwrite('samples.jpg',np.vstack((np.hstack(a[:10]),np.hstack(a[9:]))))

