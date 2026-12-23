import numpy as np,cv2 as cv,base64,json
from pathlib import Path
f=cv.imread('t7.png')
src=np.float32([[442,442],[709,439],[703,582],[441,570]])
tile=cv.warpPerspective(f,cv.getPerspectiveTransform(src,np.float32([[0,0],[511,0],[511,255],[0,255]])),(512,256),flags=cv.INTER_CUBIC)
lum=cv.cvtColor(tile,cv.COLOR_BGR2GRAY).astype('float32')
grain=lum-cv.GaussianBlur(lum,(0,0),4)
dark=(lum-lum.mean())*1.33+.73*grain
out=np.uint8(np.clip(np.float32([184,186,187])+dark[:,:,None],0,255))
cv.imwrite('sample.png',out)
m=json.loads(Path('maps.json').read_text())
m['basinPorcelain']='data:image/png;base64,'+base64.b64encode(cv.imencode('.png',out)[1]).decode()
Path('detailedMaps.json').write_text(json.dumps(m))
def quad(key,i,p,w,h):
 f=cv.imread(str(i)+'.jpg')
 im=cv.warpPerspective(f,cv.getPerspectiveTransform(np.float32(p),np.float32([[0,0],[w,0],[w,h],[0,h]])),(w,h))
 m[key]='data:image/jpeg;base64,'+base64.b64encode(cv.imencode('.jpg',im,[1,97])[1]).decode()
quad('floral',56,[[393,431],[567,435],[556,679],[385,679]],280,405)
quad('landscape',53,[[534,437],[719,435],[719,546],[526,544]],320,168)
quad('inlay',56,[[47,630],[160,630],[159,762],[46,762]],180,200)
quad('carved',53,[[206,782],[407,773],[410,892],[213,891]],240,156)
quad('diningSurface',56,[[6,852],[131,850],[140,895],[6,898]],228,164)
for i in [4,29,30,49,54,59,66,78,84,85,87,102,117,124,143,146,154]:
 m[str(i)]='data:image/jpeg;base64,'+base64.b64encode(cv.imencode('.jpg',cv.resize(cv.imread(str(i)+'.jpg'),(450,800)),[1,90])[1]).decode()
Path('detailedMaps.json').write_text(json.dumps(m))

