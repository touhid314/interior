from pathlib import Path
s=Path("basintest.py").read_text(encoding="utf-8-sig")
s=s.replace(" t.select_option('#jump','13',timeout=4000)", """ import json
 Path('spec.json').write_text(json.dumps(t.evaluate('modelSpec()')),encoding='utf8')
 t.select_option('#jump','14');t.wait_for_timeout(550);t.screenshot(path='fridges.jpg')
 t.select_option('#jump','13',timeout=4000)""")
s=s.replace("for i in [13]","for i in [1,2,3,4,5,6,13,14]")
Path('inspect.py.tmp').write_text(s)
Path('dtest.py').write_text(s.replace(" t.screenshot(path='../Basin.jpg'", " t.screenshot(path='testbasin.jpg'").split(' t.evaluate("document.getElementById(\'bar\').style.visibility=\'visible')[0]+"\n b.close()")
