from pathlib import Path
import subprocess
from playwright.sync_api import sync_playwright
subprocess.run(['node','node_modules/esbuild/bin/esbuild','main.js','--bundle','--minify','--outfile=app.js'],check=True)
out=Path('../Interior.html').resolve()
out.write_text(Path('shell.html').read_text(encoding='utf-8-sig').replace('/*CODE*/',Path('app.js').read_text(encoding='utf8')),encoding='utf8')
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader','--allow-file-access-from-files'])
 t=b.new_page(viewport={'width':1440,'height':940})
 t.on('pageerror',lambda e: print('ERROR',e))
 t.on('console',lambda msg:print(msg.text[:200]) if msg.type=='error' else None)
 t.goto(out.as_uri());t.wait_for_timeout(1000)
 t.select_option('#jump','13',timeout=4000);t.wait_for_timeout(650)
 t.evaluate("document.getElementById('bar').style.visibility='hidden'")
 t.screenshot(path='../Basin.jpg',clip=dict(x=462,y=1,width=516,height=856),quality=96)
 t.evaluate("document.getElementById('bar').style.visibility='visible'")
 t.click('#scheme');t.wait_for_timeout(300);t.click('#scheme')
 t.select_option('#jump','1');t.wait_for_timeout(420)
 t.screenshot(path='../Walk.jpg');t.click('#back',timeout=3500);t.wait_for_timeout(400);t.screenshot(path='overview.jpg');t.screenshot(path='../Preview.jpg',quality=94)
 with t.expect_download(timeout=20000) as d:t.click('#export')
 d.value.save_as('../House.glb')
 for i in [13]:
  t.locator('nav button').nth(i).click();t.wait_for_timeout(250);t.screenshot(path=f'room{i}.jpg')
 t.locator('nav button').nth(3).click();t.wait_for_timeout(450)
 t.screenshot(path='../Kitchen.jpg',clip=dict(x=280,y=0,width=915,height=865),quality=96)
 t.locator('nav button').nth(1).click();t.click('#ref');t.click('#next');assert t.locator('#pic').evaluate('(e)=>e.naturalWidth')>0
 t.select_option('#add','Chair');t.click('#rotate');t.click('#remove');t.click('#undo');t.click('#reset')
 b.close()


