import json
s=json.load(open('spec.json'));boxes=[]
for i,o in enumerate(s['furniture']):
 w,d=o['w'],o['d']
 if o['turned']:w,d=d,w
 x,z=o['x'],o['z']
 for j,(a,b,c,e) in enumerate(boxes+s['walls']):
  dx=min(c,x+w/2)-max(a,x-w/2);dz=min(e,z+d/2)-max(b,z-d/2)
  if min(dx,dz)>.001: print('Overlap',i,o['name'],j if j<i else 'wall',dx,dz)
 boxes.append((x-w/2,z-d/2,x+w/2,z+d/2))

