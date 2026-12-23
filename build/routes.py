from pathlib import Path
import subprocess
from playwright.sync_api import sync_playwright
p=Path('probe.js')
p.write_text(Path('main.js').read_text(encoding='utf8')+'''
window.test={clear,cam,tour,move,area,blocks,views}
''',encoding='utf8')
subprocess.run(['node','node_modules/esbuild/bin/esbuild','probe.js','--bundle','--minify','--outfile=probe.min.js'],check=True)
out=Path('probe.html').resolve()
out.write_text(Path('shell.html').read_text(encoding='utf8').replace('/*CODE*/',Path('probe.min.js').read_text(encoding='utf8')),encoding='utf8')
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
 t=b.new_page(viewport={'width':1152,'height':740})
 t.on('pageerror',lambda e:print('ERROR',e))
 t.goto(out.as_uri());t.wait_for_timeout(500)
 t.keyboard.down('w');t.wait_for_timeout(750);t.keyboard.up('w')
 print(t.evaluate('test.cam.position.toArray()'))
 print(t.evaluate("""()=>{
 let {cam,clear,area,move,tour}=test
 tour(1)
 let start=cam.position.clone(),q=[[34,374]],prev=new Map(),reached={},seen=new Set()
 for(let i=0;i<q.length;i++){
 let p=q[i],[x,z]=p,k=area(x/10,z/10);reached[k]=(reached[k]||0)+1
 for(let [u,v] of [[x-2,z],[x+2,z],[x,z-2],[x,z+2]]){
 let id=u+1000*v;if(seen.has(id))continue;seen.add(id)
 if(clear(u/10,v/10)&&clear((x+u)/20,(z+v)/20)){let a=[u,v];prev.set(a,p);q.push(a)}
 }}
 let checks=[]
 for(let i=1;i<=11;i++){
 tour(i);let {x,z}=cam.position;let goal=q.reduce((a,b)=>Math.hypot(b[0]/10-x,b[1]/10-z)<Math.hypot(a[0]/10-x,a[1]/10-z)?b:a)
 let route=[];for(let a=goal;a;a=prev.get(a))route.push(a)
 cam.position.set(3.4,5.15,37.4)
 for(let a of route.reverse())move(a[0]/10-cam.position.x,a[1]/10-cam.position.z)
 checks.push([i,area(x,z),Math.hypot(cam.position.x-x,cam.position.z-z).toFixed(2)])
 }
 tour(1);move(0,30);return [reached,checks,cam.position.z]
 }"""))
 t.click('#scheme');t.wait_for_timeout(400);t.screenshot(path='source.jpg')
 t.click('#scheme');t.select_option('#jump','4');t.wait_for_timeout(450);t.screenshot(path='mainbed.jpg')
 t.set_viewport_size({'width':390,'height':844});t.select_option('#jump','1');t.wait_for_timeout(400)
 t.mouse.move(82,760);t.mouse.down();t.mouse.move(82,720);t.wait_for_timeout(600);t.mouse.up()
 print(t.evaluate('test.cam.position.toArray()'))
 b.close()
