from pathlib import Path
s=Path('original.js').read_text(encoding='utf-8-sig')
def block(a,b,t):
 global s
 i=s.index(a);j=s.index(b,i)
 s=s[:i]+t+'\n'+s[j:]
block('floor(-1,30','function wall','')
block('wall(-6.675','function curtain',Path('plan.js').read_text(encoding='utf-8-sig'))
s=s.replace('hi-lo,.26','hi-lo,.4').replace('.46,.3','.46,.435').replace('7.24,.34','7.24,.44')
block('curtain(-.1','function windowGrid',"""curtain(2.55,.43,5.13,0,'rose');curtain(8,.43,4.3,0,'aqua');curtain(17.54,6.6,6,-1,'aqua');curtain(17.54,16.88,6,-1,'grey');curtain(17.54,33,6,-1,'rose')""")
block('windowGrid(-4',' let g=group(high,\'Wall light',"""windowGrid(-3,38.4,4,2,7.75,1.7);windowGrid(-4,18.69,4,2,5.45,4)
for(let x of [-6.25,16.2])windowGrid(x,-4.64,2.3,0,6.6,1.5)
windowGrid(-6.15,23.64,2.3,0,6.6,1.5)
for(let [x,z,a] of [[-7.73,33,1],[5.3,33,1],[12,13.67,0],[17.7,19,1],[2,.27,0],[17.7,6,1],[17.7,33,1]]){""")
s=s.replace('[[-1,30],[8,18],[-1,6],[10,6],[10,30]]','[[-1,33],[9,20],[-1,6],[11,6],[11,33]]')
block('counter(-6.8','for(let h of [3.04',"""counter(-6.73,15.68,2.05,6.05);counter(-2.84,17.74,5.68,1.94)
let rack=group(base,'Dish rack',-6.98,13.36)""")
s=s.replace('19.82','15.45').replace('22.8','17.74').replace('17.45','21.17').replace('base,.95,','base,-.27,').replace('base,1.75,','base,.53,')
block('sofa(-3.16','const options',"""sofa(-3.74,29.42);sofa(-6.34,32.49,1,1);sofa(-6.34,35.45,1,1);table(-3,33.17,1,true);tv(4.57,33,-1);cabinet(.48,37.64,2,2.6,3.32,'oak','Entry cabinet',1.34)
table(11.76,20.4,1);for(let z of [18.4,20.4,22.4]){chair(9.49,z,1);chair(14.03,z,-1)}
cabinet(16.77,16.39,-1,5,5,'oak','Sideboard');cabinet(16.69,20.28,-1,2.41,5.73,'#a4aaa9','Fridge',1.95);cabinet(16.64,23.15,-1,2.58,6.56,'red','Fridge',2.05)
bed(-4.26,6.14,1,'navy');cabinet(4.36,5,-1,3.3,6.5,wood);cabinet(-4,11.17,2,5.35,7,'walnut')
bed(14.19,6.62,-1);cabinet(16.76,2.05,-1,3,6.79,'walnut');cabinet(16.76,11.46,-1,2.35,6.8,'#236860');cabinet(6.8,5.2,1,3,3.6,'oak','Chest')
bed(14.17,33.2,-1,'linen');cabinet(6.8,34,1,4,6.5,'#375337');cabinet(12.6,29.03,0,3.7,5.5,'oak','Chest')""")
block('const views=', 'let mode=',"""const views=[
 ['Whole home','',[5,53,-12],[3,0,17],[42,0,21,34,53,56,96,72,112,136,142]],
 ['Living room','13′2″ × 10′6″',[4,5.1,37.4],[-3,3,30],[21,34,0]],
 ['Dining','17′2″ × 14′',[2.6,5.2,27.6],[12,3.2,19],[53,56,42]],
 ['Kitchen','8′ × 6′2″',[.72,5.16,17.45],[-6.64,3.52,15.42],[96]],
 ['Main bedroom','13′2″ × 12′',[3.55,5.12,11.9],[-2.28,3.35,4.32],[112]],
 ['Bedroom 2','12′ × 13′',[7.5,5.12,13],[13,3.23,5.24],[136,142]],
 ['Bedroom 3','12′ × 10′6″',[7.68,5.15,28.22],[14,3.15,33.66],[72]],
 ['Shared bath','8′ × 4′',[.34,5.15,25.96],[-4,2.6,25.27],[]],
 ['Main bath','7′ × 4′6″',[-1.84,5.1,.1],[-4.22,2.8,-3.1],[]],
 ['Bath 2','7′ × 4′6″',[11.88,5.1,.1],[14.22,2.8,-3.1],[]],
 ['Main veranda','5′9″ × 4′6″',[2.55,5.1,1.9],[2.55,2,-4.6],[]],
 ['Veranda 2','4′7″ × 4′6″',[8,5.1,1.9],[8,2,-4.6],[]],
 ['Shared void','13′5″ × 4′',[-1.68,7.4,21.17],[-7,-2,21.17],[]]]
const labels=group(scene,'Plan labels')
for(let [title,x,z] of [['SHARED VOID',-8,21.17],['BATH',-3.8,25.55],['BATH',-4.3,-2.45],['BATH',14.27,-2.45],['VER.',2.48,-2.45],['VER.',8,-2.45]]){
 let c=document.createElement('canvas');c.width=384;c.height=80;let t=c.getContext('2d')
 t.font='bold 37px Arial';t.textAlign='center';t.fillStyle='#23463fea';let w=t.measureText(title).width+34;t.fillRect(192-w/2,4,w,72);t.fillStyle='white';t.fillText(title,192,53)
 let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
 let o=new T.Sprite(new T.SpriteMaterial({map,depthTest:false,depthWrite:false}));o.scale.set(5.7,1.19,1);o.position.set(x,1.7,z);o.renderOrder=15;labels.add(o)
}""")
s=s.replace('mode=i;index','labels.visible=!i;mode=i;index').replace('function photo(){','''function photo(){
 let unavailable=!views[mode][4].length
 $('ref').disabled=$('next').disabled=unavailable
 $('info').textContent=mode===12?'Open shaft shared with the neighboring unit. The portion beyond Unit B is inferred.':mode>=7?'Plan dimensions. Fixtures and finishes are illustrative.':'Unit B · Dimensions from the plan. Tile scale 2 × 2 ft. Bathroom fittings are illustrative.'
 if(unavailable){$('photo').hidden=true;return}
 ''')
s=s.replace('[[4,18],[-1,32],[4,17],[-3,19],[.6,6],[7,7],[10,27]][mode]', '[[4,18],[-1,32],[4,17],[-3,15],[.6,6],[9,7],[10,32],[-3,26],[-3,-2],[13,-2],[2,-2],[8,-2]][mode]').replace('if(!fn)return','if(!fn||mode===12)return').replace('mode=i;index', "mode=i;$('add').disabled=i===12;index")
s=s.replace('pos.x>16||pos.z<0||pos.z>36','pos.x>X||pos.z<-4.9||pos.z>D||inVoid(pos.x,pos.z)')
s=s.replace('cam.position.add(new V(x,0,z).applyAxisAngle(new V(0,1,0),yaw));','let p=cam.position.clone().add(new V(x,0,z).applyAxisAngle(new V(0,1,0),yaw));if(mode!==12&&inVoid(p.x,p.z))return;cam.position.copy(p);')
s=s.replace('let u=w-1.12','let u=w-(w===8?2.07:1.12)')
Path('main.js').write_text(s,encoding='utf8')
html=Path('original.html').read_text(encoding='utf-8-sig').replace('01 &nbsp; / &nbsp; FLOOR STUDY','UNIT B &nbsp; / &nbsp; FLOOR PLAN').replace('width:222px','width:250px').replace('nav button{','nav button{padding:6px;').replace('Closed spaces are unmodeled.','Bathroom fixtures are illustrative.')
Path('shell.html').write_text(html,encoding='utf8')

