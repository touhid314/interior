import cv2 as c, numpy as np
v=c.VideoCapture('VID20261222233138.mp4')
for i in range(157):
 v.set(0,i*500)
 ok,f=v.read()
 if ok:c.imwrite('build/%d.jpg'%i,f,[1,97])

