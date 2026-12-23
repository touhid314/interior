from pathlib import Path
import json,base64
spec=json.load(open('spec.json'))
rooms=spec['rooms']
notes={
1:'Carved timber chairs, patterned cushions, pleated sofa cover and woven tablecloth.',
2:'Six dining chairs, a glazed crockery cabinet and a pedestal fan beside the showcase.',
3:'Two burners, a four-tier dish rack, wall tap, sink drain and cooker connection.',
4:'Dark timber headboard, floral bedding, low storage drawers and a bookcase beside the bath.',
5:'Slatted bed, checked quilt, folded cream blanket and two aqua curtains.',
6:'Rose curtains, patterned bedding and a clear passage past the storage unit and hamper.',
7:'The shower sits at the far end, with the basin and WC along the shaft wall.',
8:'The vanity, WC and screened shower fit within the plan dimensions.',
9:'The fixture layout mirrors the main bath. The window faces outside.',
10:'Three tracks at the threshold, stacked glazing and a timber handrail.',
11:'A narrower opening beside the bath, with the curtain drawn back on approach.',
13:'Gold-rimmed vessel, patterned cabinet, illuminated mirror and wall connection.',
14:'Silver and red floral refrigerators against the solid dining wall.',
15:'Curtains drawn back to show the single dining window behind the showcase.'}
groups=[('Living and dining',[1,2,3]),('Dining details',[13,14,15]),('Bedrooms',[4,5,6]),('Bathrooms',[7,8,9]),('Verandas',[10,11])]
doc="""<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Unit B · Room guide</title>
<style>
*{box-sizing:border-box}body{background:#f8f6f0;color:#243d33;font:16px/1.48 system-ui,sans-serif;margin:0}main,header{max-width:1450px;margin:auto;padding:0 5%}header{display:flex;gap:22px;align-items:center;flex-wrap:wrap;padding-block:25px}a{color:inherit;text-underline-offset:4px}header b,small{font-size:12px;letter-spacing:.14em;text-transform:uppercase}header b{margin-right:auto}header a{font-size:14px}header a:last-child{background:#244539;color:#fff;padding:10px 17px;border-radius:5px;text-decoration:none}h1,h2{font-family:Georgia,serif;font-weight:400;margin:0;line-height:1.14}h1{font-size:clamp(42px,6vw,81px);margin-top:32px;letter-spacing:-.04em}main>p{max-width:680px;margin:17px 0 42px}section{padding:24px 0 40px;border-top:1px solid #ccd1c5}h2{font-size:32px;margin-bottom:19px}section>div{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}article{min-width:0}article a{text-decoration:none;display:block}img{width:100%;border-radius:5px;aspect-ratio:1220/856;display:block;object-fit:cover}a:hover img{outline:3px solid #c59e70}h3{font-size:20px;font-weight:550;letter-spacing:-.02em;margin:11px 0 4px}h3 span{float:right;font-size:16px;color:#506e60}small{color:#865034;letter-spacing:.07em}article p{font-size:14px;color:#4a544c;margin:6px 0 0}section>p{margin:-6px 0 18px;font-size:14px}footer{padding:18px 0 45px;border-top:1px solid #ccd1c5;font-size:14px}
@media(max-width:890px){section>div{grid-template-columns:1fr 1fr}header{gap:14px}}@media(max-width:610px){section>div{grid-template-columns:1fr}header{gap:12px}header b{width:100%}header a{font-size:13px}header a:last-child{padding:8px}h1{margin-top:8px}}
</style><header><b>Unit B &nbsp; / &nbsp; Existing home</b><a href="Plans.html">Plans</a><a href="Furniture.csv">Inventory</a><a href="Interior.html">Walk inside →</a></header><main><h1>Room by room</h1><p>Select a view to enter the 3D walkthrough. Room dimensions follow the floor plan. The reconstruction uses a 2 × 2 ft floor tile for scale.</p>"""
for title,ids in groups:
 doc+=f'<section><h2>{title}</h2>'
 if ids[0]==7:doc+='<p>Fixture positions and finishes are estimates. The video does not show the bathroom interiors.</p>'
 if ids[0]==10:doc+='<p>The railings, sliding panels and exterior views are illustrative.</p>'
 doc+='<div>'
 for i in ids:
  name,dim=rooms[i]
  img=base64.b64encode(Path(f'tourpics/{i}.jpg').read_bytes()).decode()
  doc+=f'<article><a href="Interior.html#room-{i}"><img alt="" src="data:image/jpeg;base64,{img}"><h3>{name}<span>3D ↗</span></h3></a><small>{dim or "Detail view"}</small><p>{notes[i]}</p></article>'
 doc+='</div></section>'
doc+='<footer>Furniture sizes, openings and service positions are estimated from the footage and photos. See the <a href="Plans.html">scaled plans</a> for the shared void, inventory and reference times.</footer></main></html>'
Path('../Rooms.html').write_text(doc,encoding='utf8')

