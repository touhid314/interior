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
 import json
 Path('spec.json').write_text(json.dumps(t.evaluate('modelSpec()')),encoding='utf8')
 t.select_option('#jump','14');t.wait_for_timeout(550);t.screenshot(path='fridges.jpg')
 t.select_option('#jump','13',timeout=4000);t.wait_for_timeout(650)
 t.evaluate("document.getElementById('bar').style.visibility='hidden'")
 t.screenshot(path='testbasin.jpg',clip=dict(x=462,y=1,width=516,height=856),quality=96)

 b.close()