from pathlib import Path
def edit(name,changes):
 p=Path(name)
 s=p.read_text(encoding='utf-8-sig')
 for a,b in changes:
  assert a in s,a
  s=s.replace(a,b)
 p.write_text(s,encoding='utf8')
edit('textures.py',[(" D[k]="," if k=='tile':\n  f=c.convertScaleAbs(f,alpha=1.08);c.rectangle(f,(0,0),(255,255),(148,151,153),2)\n D[k]="),("318,410,434,560,1.28","314,425,400,512,1.17"),("312,686,542,710,1.25","319,690,537,710,.92")])
edit('main.js',[
('[-16,46,65]','[-11,42,55]'),('[2.45,5.12,11.7],[-2.48,3.35,4.32]','[1.54,5.12,10.1],[-3.28,3.35,4.32]'),
('cabinet(-3,10.77,2,5.65','cabinet(-3.6,10.88,2,5.35'),
('wall(4.45,0,16.2)','wall(4.45,0,16.2)'),
('wall(-4,23.86,8,0,\'stone\')',"wall(-4,23.86,8,0,'stone');wall(-7.5,24.06,1)"),
("if(!lo)b(g,0,.23","if(!lo)shadow(g,0,0,l*.83,.77);if(!lo)b(g,0,.23"),
("floor(4.5,6,23,12)","floor(4.5,6,23,12)"),
("let w=innerWidth,h=innerHeight","let w=innerWidth,h=innerHeight"),
("25/(55*cam.aspect)","26/(50*cam.aspect)"),
("let out=await","copy.updateMatrixWorld(true);let out=await"),
("b(g,0,h+.1,0,w-.5,.03,d-.45,'linen')","b(g,0,h+.1,0,w-.5,.03,d-.45,material('rug',3,2))"),
("b(g,0,1.95","b(g,0,1.95"),
("legs(g,w,2.75,.51)","if(n>1){for(let j=-14;j<=14;j++)b(g,j*.216,.49,1.327,.215,.86,.085,'wine',.04)};legs(g,w,2.75,.51)"),
("let mode=0","let mode=0"),
("for(let i of [-1,1])b(g,i*.67","for(let i of [-1,1])b(g,i*.67"),
("b(base,-6.8,2.96", """let rack=group(base,'Dish rack',-6.98,17.56)
for(let h of [3.04,3.83,4.62])b(rack,0,h,0,1.16,.085,2.06,'#378c79',.035)
for(let i of [-1,1])for(let j of [-1,1])cyl(rack,i*.52,3.97,j*.96,.054,2.1,'#34826a')
for(let i=0;i<8;i++)cyl(rack,0,4.94,-.78+i*.213,.41,.075,i%3?metal:white).rotation.x=1.31
b(base,-6.8,2.96"""),
("b(g,0,3.47,-.72","cyl(g,0,3.8,-.72,.29,.14,'walnut').rotation.x=pi/2;b(g,0,3.47,-.72"),
("2.05)\nbed", "2.05)\nbed")])
edit('shell.html',[("font:30px","font:26px"),("Click a piece to edit it. Drag it across the floor to move it.","Click a piece to edit it, then drag to move. Objects can overlap.")])
edit('test.py',[("t.screenshot(path='overview.jpg')","t.screenshot(path='overview.jpg');t.screenshot(path='../Preview.jpg',quality=94)"),("t.click('#ref')","t.click('#ref')")])
