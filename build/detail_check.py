import cv2 as c,numpy as np
regions=[(4,90,0,520,516),(30,161,837,348,350),(49,315,0,395,310),(59,122,386,317,251),(59,152,892,230,360),(79,0,356,440,445),(84,0,384,182,266),(102,55,200,462,326),(102,162,424,444,430),(117,240,420,222,220),(124,14,460,330,481),(141,370,0,300,600),(143,266,44,400,430),(145,270,220,320,488),(153,240,510,274,226)]
a=[]
for i,x,y,w,h in regions:
 f=c.imread(str(i)+'.jpg')[y:y+h,x:x+w]
 r=min(288/f.shape[1],326/f.shape[0])
 f=c.resize(f,None,fx=r,fy=r)
 a.append(c.putText(c.copyMakeBorder(f,0,326-len(f),0,288-f.shape[1],0),str(i),(0,21),0,.62,(255,200,50),2))
c.imwrite('points.jpg',np.vstack([np.hstack(a[i:i+5]) for i in range(0,len(a),5)]))
v=c.VideoCapture('../VID20261222233138.mp4')
v.set(0,42200)
a=[]
for i in range(40):
 ok,f=v.read();a.append(c.resize(f[:725],(203,204)))
 c.imwrite('t%d.png'%i,f[:740])
c.imwrite('alltiles.jpg',np.vstack([np.hstack(a[i:i+8]) for i in range(0,len(a),8)]))
