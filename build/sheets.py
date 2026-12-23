from pathlib import Path
import json,csv,html
spec=json.load(open('spec.json'));f=spec['furniture'];f[35]['name']='Coat rack'
windows=json.load(open("windows.json"))
rooms=spec['rooms']
mm=304.8/50
pages=[];targets={};inventory=[]
def X(x):return (18.6-x)*mm
def Z(z):return (39.5-z)*mm
def rect(a,b,c,d,fill,stroke='none'):
 return f'<rect x="{X(c):.3f}" y="{Z(d):.3f}" width="{(c-a)*mm:.3f}" height="{(d-b)*mm:.3f}" fill="{fill}" stroke="{stroke}" stroke-width=".23"/>'
def text(x,z,t,k=2.48,color='#57695e'):
 return f'<text x="{X(x)}" y="{Z(z)}" fill="{color}" font-size="{k}" text-anchor="middle">{t}</text>'
def plan():
 s='<svg width="208mm" height="280mm" viewBox="0 0 208 280" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="grid" width="12.192" height="12.192" patternUnits="userSpaceOnUse"><path d="M12.192 0H0V12.192" fill="none" stroke="#d0d8d4" stroke-width=".18"/></pattern></defs>'
 s+=rect(-8,-4.9,17.97,38.67,'#f6f5ef')+rect(-8,-4.9,17.97,38.67,'url(#grid)')
 s+=rect(-14.92,18.97,-1.3,23.37,'#dce6e5','#587273')+text(-8.56,21.42,'SHARED VOID')+text(-8.56,20.77,'13′5″ × 4′',2.12)
 for a,b,c,d in spec['walls'][:-2]:s+=rect(a,b,c,d,'#334843')
 for name,x,z,a,w,bot,head,ref,eye in windows:
  for v in [-.158,.112]:
   if a==-1:s+=rect(x+v,z-w/2,x+v+.046,z+w/2,'#236977')
   else:s+=rect(x-w/2,z+v,x+w/2,z+v+.046,'#236977')
  for t in [-.5,0,.5]:
   if a==-1:s+=rect(x-.2,z+w*t-.048,x+.2,z+w*t+.048,'#236977')
   else:s+=rect(x+w*t-.048,z-.2,x+w*t+.048,z+.2,'#236977')
 for a,b,c,d in [[-.6,-4.97,10.57,-4.8],[2.1,38.56,5.5,38.7]]:s+=rect(a,b,c,d,'#977954')
 for x,z,w,d in [(-6.77,15.68,1.94,6.07),(-4.02,17.76,3.52,1.95),(-1.62,13.61,3.09,1.89),(-.22,21.17,1.65,3.10),(-.68,18.05,1.66,1.22),(-1.85,18.09,.74,1.12)]:
  s+=rect(x-w/2,z-d/2,x+w/2,z+d/2,'#ccdad8','#8a9f9c')
 for x,z,w,d in [(-7.8,27.57,8,4),(-7.8,-.2,7,4.5),(17.77,-.2,-7,4.5)]:
  t=1 if w>0 else -1
  for u,width,depth in [(1.29,2.55,d),(3.95,1.46,2.82),(abs(w)-(1.97 if w==8 else 1.12),2.13,1.56)]:
   s+=rect(x+t*u-width/2,z-d,x+t*u+width/2,z-d+depth,'#dce5e6','#a1b4b1')
 for x,z,w,dx,dz,cx,cz in spec['doors']:
  # Positions are in feet and the arc radius is the leaf width.
  u,v=X(x+w*dx),Z(z+w*dz)
  sweep=int(dx*cz-dz*cx>0)
  s+=f'<path d="M{X(x)} {Z(z)} L{u} {v}" fill="none" stroke="#845f3d" stroke-width=".64"/><path d="M{u} {v} A{w*mm} {w*mm} 0 0 {sweep} {X(x+w*cx)} {Z(z+w*cz)}" fill="none" stroke="#977954" stroke-width=".25" stroke-dasharray=".8 .44"/>'
 for g in f:
  x,z,w,d=[g[k] for k in ['x','z','w','d']]
  if g['turned']:w,d=d,w
  s+=rect(x-w/2,z-d/2,x+w/2,z+d/2,'#e8decb','#b5a88d')
 for i,x,z in [(1,.34,35),(2,5.37,18.7),(3,-3.85,15.17),(4,.34,8.34),(5,9.13,8.47),(6,9.52,33.74),(7,-3.62,25.6),(8,-4.14,-2.34),(9,14.3,-2.34),(10,2.51,-2.17),(11,8,-2.17)]:
  s+=text(x,z,rooms[i][0].upper(),2.26)+text(x,z-.59,rooms[i][1],2.06)
 s+=text(-11.92,36.15,'UNIT B',4.7,'#23453b')+text(-11.92,35.19,'1 : 50   /   A3',2.65)
 for i in range(4):s+=rect(-9.9-i,-.12,-8.9-i,.07,'#263d35' if i%2==0 else '#fff','#263d35')
 s+=text(-11.4,-.9,'4 ft   /   24.384 mm',2.4)
 return s
def link(id):return f'<a href="Interior.html#{id}" data-focus="{id}">'
def page(title,subtitle,code,rows,color,headers,note):
 s=plan();t=''
 for j,(x,z,label,sub,dim,ref,eye,aim) in enumerate(rows):
  id=code+str(j+1).zfill(2)
  targets[id]=[eye,aim]
  s+=link(id)+f'<circle cx="{X(x)}" cy="{Z(z)}" r="3.38" fill="{color}" stroke="white" stroke-width=".34"/>'+text(x,z-.14,id,2.06,'white')+'</a>'
  t+=link(id)+f'<span style="background:{color}">{id}</span><div><b>{label}</b><em>{sub}</em></div><div>{dim}</div><div>{ref}</div></a>'
 pages.append(f'<div class="sheet"><div>{s}</svg></div><div class="register"><small>UNIT B &nbsp; / &nbsp; {len(pages)+1:02d} &nbsp; / &nbsp; INTERIOR STUDY</small><h2>{title}</h2><p>{subtitle}</p><div class="cols"><b>ID</b><b>{headers[0]}</b><b>{headers[1]}</b><b>Evidence</b></div>{t}<div class="foot">{note}</div></div></div>')
evidence=[10,6,6,8,14.5,2,26.5,26,26,26,26,26,27,26.5,28,28,28,29,26.5,59,58.5,62,62,63,56,56,71,69,73,74,68,75,36,38.5,32,32,33,32,39]
def furniture(indices):
 out=[]
 for i in indices:
  g=f[i];x,z,w,d,h=[g[k] for k in ['x','z','w','d','h']]
  n=6 if i==7 else 2 if i==1 else 1
  label=g['name']+(' × '+str(n) if n>1 else '')
  dims=[round(v*12) for v in (w,d,h)]
  dim=' × '.join(map(str,dims))
  r=g['room'];sub=rooms[r][0]
  src=str(evidence[i])+' s'
  if i in (16,22,30,31,34,36,38):sub+=' · partial view'
  if i==13:sub+=' · includes picture'
  if i==16:sub+=' · includes appliance'
  if i==4:sub+=' · includes TV'
  out.append((x,z,label,sub,dim,src,14 if i in [14,15] else r,[x,h*.55,z]))
  inventory.append([rooms[r][0],g['name'],n,*dims,src,'Estimated'])
 return out
foot='Model dimensions in inches, rounded to the nearest inch. Width × depth × height applies to each unit. Counts and sizes are inferred from the walkthrough. Dashed arcs show estimated door swings. Check clearances on site before ordering.'
page('Living and dining','Existing furniture and freestanding appliances. Select a row to locate it in the walkthrough. One tag identifies each matching set.','F',furniture([0,1,3,4,5,6,7,13,14,15,16,17,18]),'#87512e',['Item','W × D × H  /  in'],foot)
page('Bedroom furniture','Beds, storage, seating and accessories. Some pieces were obscured by belongings. The two main bedroom wardrobe sections may be connected.','B',furniture(range(19,39)),'#87512e',['Item','W × D × H  /  in'],foot)
fixed=[
(-.27,21.17,'Vanity and vessel','Dining recess','37 × 20 × 40','Photo',13),
(-6.77,15.68,'Sink counter','Kitchen · open underside','73 × 23 × 36','51 s',3),
(-4.02,17.76,'Cooktop and shelf','Kitchen · two burners','42 × 23 × 38','51 s',3),
(-6.93,13.49,'Green dish rack','Kitchen · four tiers','18 × 16 × 26','51 s',3),
(-6.75,17.76,'Countertop cooker','Kitchen · plugged in','13 × 13 × 12','51 s',3),
(-.68,18.05,'Trolley with dispenser','Kitchen entrance','20 × 15 × 66','45 s',3),
(-1.85,18.09,'Red storage rack','Kitchen entrance','13 × 9 × 51','49 s',3),
(-1.62,13.61,'Covered worktable','Kitchen side wall','37 × 23 × 32','53.5 s',3),
(-4.93,16.03,'Red footstool','Kitchen floor','12 × 10 × 7','51 s',3),
(17.695,20.81,'Wall clock','Above silver refrigerator','11 × 2 × 19','28 s',14)]
for x,z,label,sub,dims,src,r in fixed:inventory.append(["Dining" if r==14 else rooms[r][0],label,1,*dims.split(' × '),src,'Estimated'])
page('Kitchen and fittings','Counter lengths follow the visible shelf runs. The freestanding kitchen pieces are grouped with the kitchen in the model.','K',[(x,z,l,u,d,r,i,[x,2.8,z]) for x,z,l,u,d,r,i in fixed],'#2c6d66',['Item','W × D × H  /  in'],foot)
with open('../Furniture.csv','w',newline='',encoding='utf-8-sig') as stream:
 writer=csv.writer(stream);writer.writerow(['Area','Description','Quantity','Width in','Depth in','Height in','Source','Dimensions']);writer.writerows(inventory)

def points(lines):
 out=[]
 for line in lines.strip().splitlines():
  loc,title,desc,ref,eye=line.split('|');x,y,z=map(float,loc.split())
  eye=list(map(float,eye.split())) if ' ' in eye else int(eye)
  out.append((x,z,title,desc,str(round(y*12))+'″',ref,eye,[x,y,z]))
 return out
page('Power and controls','Tags locate visible plates and wall openings. Heights are approximate model centers above the finished floor. Adjacent items that share a position are grouped.','E',points("""
.54 4.32 38.44|Entry switch bank|Panel above at approximately 75″|2 s|.6 4.92 35.9
5.35 1.03 36.29|Low round opening|Living room · function unclear|15 s|3.3 1.8 36.1
10.96 4.28 27.56|Dining controls|Plugged point below at about 13″|29.5 s|10.1 3.7 25.17
9.57 7.7 13.61|High plate and box|By bedroom 2 · function unclear|24.5 s|8.8 6.3 16.2
.61 4.19 26.93|Shared bath switch|Dining side of door|42 s|2.6 4.65 26.8
-.26 4.6 19.21|Mirror wall connection|Plug and visible cable on right return|Photo|1.16 4.86 21
-7.55 4.42 18.71|Cooker socket|Kitchen · black appliance lead|51 s|-4.7 4.8 15.92
-4.01 4.1 .21|Main bath controls|Two visible red indicators|58.5 s|-3.8 4.6 2.85
.98 4.25 12.19|Main bedroom bank|Partly visible behind storage|62 s|.8 4.32 9.9
9.96 4.28 13.19|Bedroom 2 controls|Multi-module faceplate|73 s|8.5 4.6 10.46
14.17 4.1 .21|Bedroom 2 bath switch|Marked plate next to door|77 s|13.6 4.3 2.56
17.75 7.4 10.08|Bedroom 2 high outlet|Marked control at about 50″ nearby|72 s|14.8 5.8 9.88
5.78 4.32 29.63|Bedroom 3 controls|Partly obscured beside clothes stand|39 s|8.46 4.84 29.23
.01 8.21 .214|Main bedroom high plate|Above the veranda partition|58.5 s|.24 6.4 3.2
17.751 8.45 33.1|Bedroom 3 high plate|Above the window rail|36 s|14 6.3 33.1
"""),'#ac5c32',['Observed feature','Center height'],'The number and type of individual ports are approximate. Hidden refrigerator, TV and data connections, circuit assignments and wiring routes are unverified. Use the visible points for layout review only.')
page('Water and drainage','The dining recess and kitchen are visible. The three bathrooms follow the plan footprint. Their fixture layouts are proposed.','P',points("""
-.87 3.53 21.17|Dining basin mixer|Single lever · gold-edged vessel|Photo|1.85 4.02 21.08
-7.56 3.72 15.46|Kitchen wall tap|High curved spout and control|51 s|-5 4.25 15.07
-6.79 2.4 15.44|Sink basket and overflow|Slotted back panel and metal rim|51 s|-5.1 4.64 15.4
-7.35 2.06 14.53|Under-sink fitting|Small chrome fitting · use unclear|51 s|-5 1.48 14.84
-7.25 .49 15.19|Waste connection|Dark curved hose and white sleeve|51 s|-5.1 1.34 15.92
-6.5 .13 25.57|Shared shower|Drain, shower head and screen|Proposed|7
-3.85 1.5 24.95|Shared WC|Close-coupled bowl and cistern|Proposed|7
-1.77 2.9 24.42|Shared vanity|Tap, bowl, mirror and storage|Proposed|7
-6.5 .13 -4.1|Main shower|Drain, shower head and screen|Proposed|8
-3.85 1.5 -3.32|Main WC|Close-coupled bowl and cistern|Proposed|8
-1.92 2.9 -3.85|Main vanity|Tap, bowl, mirror and storage|Proposed|8
16.47 .13 -4.1|Bedroom 2 shower|Drain, shower head and screen|Proposed|9
13.82 1.5 -3.32|Bedroom 2 WC|Close-coupled bowl and cistern|Proposed|9
11.89 2.9 -3.85|Bedroom 2 vanity|Tap, bowl, mirror and storage|Proposed|9
"""),'#286780',['Fitting','Model height'],'Heights refer to the tagged component, such as a tap base, drain, basin rim or seat. The drain route below the floor, hidden supplies, traps and veranda drainage need site measurements.')
page('Lighting and openings','Wall lights, ceiling features and window treatments. Existing locations are interpreted from the camera pan. Only visible fixtures and estimated fan locations are indicated.','L',points("""
-7.73 8 33|Living wall light|Above armchairs|6.5 s|1
5.3 8 33|TV wall light|Above covered stand|14 s|1
-3 7.75 38.4|High grille|Living entrance wall|4 s|1
11.64 8 27.51|Dining wall light|Near bedroom 3|29 s|2
12 8 13.67|Dining wall light|Beside bedroom 2|25.5 s|2
17.7 8 16.5|Dining window and light|Grille behind showcase · sill ≈ 33″|26.5 s|2
9 8.53 20|Dining ceiling fan|Three blades|26.5 s|2
-1 5.38 21.17|Illuminated mirror|Wall bar above at approximately 90″|Photo|13
-5.58 5.85 18.65|Kitchen grille|Faces the shared open shaft|49.5 s|3
-3.75 9.3 16.1|Kitchen ceiling|Dropped perimeter and light|47 s|3
-7.72 8 6.23|Main wall light|Above bed|60 s|4
2.55 8.12 .43|Main veranda opening|Drapes and rail|56 s|4
8 8.12 .43|Bedroom 2 veranda|Drapes and rail|68 s|5
17.7 8 6|Bedroom 2 window|Wall light and curtains|71 s|5
17.7 8 33|Bedroom 3 window|Curtain rod and patterned drapes|36 s|6
5.85 8 30.54|Bedroom 3 light|Above clothes stand|39 s|6
11 8.53 33|Bedroom 3 fan|Three blades|31 s|6
"""),'#4b6257',['Feature','Model height'],'Assumed ceiling height 9′6″. Other fans, light output, glazing and railing details are provisional. Check actual openings, beam drops and ceiling heights on site.')

winrows=[]
for i,(name,x,z,a,w,bot,head,ref,eye) in enumerate(windows):
 left=[38.47-z-w/2,z-w/2-13.6,z-w/2-.2,x-w/2+7.8,x-w/2+7.8,x-w/2+7.8,17.77-x-w/2,x-w/2+7.8][i]
 desc=['entry side','bedroom 2 side','bath side','sink side','outer wall','outer wall','outer wall','outside corner'][i]
 sub=f'Sill {round(bot*12)}″ · offset {round(left*12)}″ from {desc}'
 winrows.append((x,z,name,sub,f'{round(w*12)}″ × {round((head-bot)*12)}″',ref,eye,[x,(head+bot)/2,z]))
page('Windows and grilles','Approximate rough openings. Offsets are measured from the interior corner along the indicated wall to the first jamb. Select a row to inspect the opening with curtains drawn aside.','W',winrows,'#376278',['Opening and position','Width × height'],'Plan widths were estimated from the room proportions. The plan does not dimension window heights or sills. The owner confirmed one dining window behind the showcase and a solid wall behind both refrigerators. The two veranda entries are separate openings. Verify rough openings, sill heights, grille patterns and glazing on site.')
css="""
*{box-sizing:border-box}body{background:#dfe5df;color:#203d37;margin:0;font:14px 'Segoe UI',Arial,sans-serif}main{width:420mm;margin:auto}header{padding:14px 22px;background:#173b33;color:white;position:sticky;top:0;z-index:1;display:flex;align-items:center;gap:18px}header button{padding:9px 15px;border:0;border-radius:6px;background:#f6f1e7;color:#18372e;cursor:pointer}header a{color:inherit}header span{flex:1}
.sheet{display:flex;gap:4mm;width:420mm;height:297mm;padding:8mm;background:white;margin:12px auto;break-after:page}.sheet:last-child{break-after:auto}.register{flex:1;padding:3mm 0}small{letter-spacing:2px;font-weight:700;color:#9d542e}h2{font:30px Georgia;margin:7px 0}p{font-size:13px;line-height:1.5;color:#4d625c;margin:3px 0 13px}
.register a,.cols{display:grid;grid-template-columns:12mm 1fr 33mm 22mm;align-items:center;border-bottom:1px solid #d6dfdd;font-size:12px;min-height:10.65mm;color:inherit;text-decoration:none}.cols{background:#edf1ed;min-height:7mm;text-transform:uppercase;font-size:10px;letter-spacing:1px}.register a:hover,svg a:hover circle{background:#fbefdc;fill:#d17b44}em{display:block;font-size:11.5px;color:#63706a;font-style:normal}a span{border-radius:4px;padding:3px;color:white;width:34px;text-align:center;font-size:11px}.foot{padding:9px 10px;font-size:12px;line-height:1.5;background:#f6f4ee;margin-top:12px}svg text{font-family:Arial,sans-serif;font-weight:bold}svg a{cursor:pointer}
@page{size:A3 landscape;margin:0}@media print{body{background:white}header{display:none}.sheet{margin:0}main{zoom:1!important}*{print-color-adjust:exact}}
"""
doc='''<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Unit B | Scaled plans and inventory</title><style>'''+css+'''</style><header><strong>UNIT B</strong><span>Click an item for its 3D view. Print A3 landscape at 100% for 1:50.</span><button onclick="window.print()">Print</button><button onclick="parent!==window?parent.postMessage('dismiss','*'):location.href='Interior.html'">Return to 3D</button></header><main>'''+''.join(pages)+'''</main><script>
function size(){document.querySelector('main').style.zoom=Math.max(.48,Math.min(1,(innerWidth-24)/1588))}onresize=size;size()
if(parent!==window)document.addEventListener('click',e=>{let a=e.target.closest('[data-focus]');if(a){e.preventDefault();parent.postMessage(a.dataset.focus,'*')}})
</script></html>'''
Path('../Plans.html').write_text(doc,encoding='utf8')
Path('book.json').write_text(json.dumps(dict(doc=doc,targets=targets)))
