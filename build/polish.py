from pathlib import Path
exec(Path('make.py').read_text(encoding='utf-8-sig'))
s=s.replace('// Diffuse room',read('ao.js')+'\n// Diffuse room')
s=s.replace("s.vertexShader='varying","s.uniforms.occField={value:volume};s.vertexShader='varying")
s=s.replace("s.fragmentShader='varying","s.fragmentShader='uniform highp sampler3D occField; varying")
s=s.replace('outgoingLight*=tint*ao;',"""
 vec3 n=inverseTransformDirection(normal,viewMatrix);
 vec3 uvw=(p+vec3(10.,1.,6.)+n*.58)/vec3(30.,12.,46.);
 float occ=texture(occField,uvw).r;
 float nearAO=1.-smoothstep(.12,.76,occ)*.64;
 outgoingLight*=tint*ao*nearAO;
 outgoingLight=outgoingLight/(1.+.42*max(outgoingLight-vec3(.63),vec3(0.)));
 """).replace("vec3(.82,.52,.27)","vec3(.52,.35,.17)")
s=s.replace("if(touring)minimap();renderer","if(touring)minimap();renderer")
s=s.replace("let styled=[]","let extras=[],styled=[]").replace("if(g.name==='Coffee table'||g.name==='Dining table'){","let first=g.children.length;if(g.name==='Coffee table'||g.name==='Dining table'){")
s=s.replace("for(let j=0;j<6;j++)b(g,0,2.054,1.82+j*.192,5.42,.033,.029,oatmeal,.01)\n }","for(let j=0;j<6;j++)b(g,0,2.054,1.82+j*.192,5.42,.033,.029,oatmeal,.01)\n }extras.push(...g.children.slice(first))")
s=s.replace("decor.visible=trim.visible=design","decor.visible=trim.visible=design;for(let o of extras)o.visible=design")
s=s.replace("design=!design;updateScheme()","design=!design;updateScheme();rebake()")
s=s.replace("function cut(){","function cut(){rebake();").replace("function remember(){","function remember(){rebake();").replace("function reload([k,states]){","function reload([k,states]){rebake();").replace("drag=null;look=false;orbit.enabled","if(drag)rebake();drag=null;look=false;orbit.enabled")
s=s.replace("items.visible=e.target.checked;select(null)","items.visible=e.target.checked;select(null);rebake()")
s=s.replace("function clear(x,z){","function clear(x,z){")
s=s.replace("if(i===1||!i){cam.position.set(3.41,5.15,37.45);","if(i===1||!i){let [u,v]=safe(3.41,37.45);cam.position.set(u,5.15,v);")
s=s.replace("return cache[id]=new T.MeshStandardMaterial(opts)","let result=new T.MeshStandardMaterial(opts);illuminate(result);return cache[id]=result")
s=s.replace("let a=map","let a=map")
s=s.replace("if(!m.isMeshStandardMaterial||m.userData.lit)return","if(!m.isMeshStandardMaterial||m.userData.lit)return")
s=s.replace("function illuminate(m){","function illuminate(m){")
s=s.replace("window.onresize=resize","window.onresize=resize")
Path('main.js').write_text(s,encoding='utf8')
Path('shell.html').write_text(html.replace('body:not(.tour) .hud{display:none}', 'body:not(.tour) .hud{display:none!important}'),encoding='utf8')

