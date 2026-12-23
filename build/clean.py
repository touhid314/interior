from pathlib import Path
s=Path('main.js').read_text(encoding='utf-8-sig')
for a,b in [('function rug(','sofa(-3.74'),('// Woven rug','function art('),('function leafGeo','for(let g of pieces){')]:
 i=s.index(a);s=s[:i]+s[s.index(b,i):]
s=s.replace(",'Rug':rug","").replace("&&g.name!=='Rug'","").replace("vase(g,.72,h+.035,0,h<2?.74:1.23)","").replace("let tray=cyl(g,.72,h,0,.62,.075,wood)","let tray=cyl(g,.72,h,0,.62,.075,wood)")
s=s.replace("'Coat tree'","'Coat rack'")
Path('clean.js').write_text(s,encoding='utf8')

