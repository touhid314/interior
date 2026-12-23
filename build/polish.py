from pathlib import Path
p=Path('main.js')
s=p.read_text(encoding='utf8').replace(' yaw-=(e.clientX',' // Horizontal drags move the scene with the pointer.\n yaw+=(e.clientX')
s=s.replace("for(let j=0;j<1800;j++){let x=rand()*w,y=313+rand()*100;p.fillStyle=['#70856b','#789373','#8c9f71'][j%3];p.beginPath();p.arc(x,y,rand()*14,0,pi*2);p.fill()}","""for(let j=0;j<64;j++){
 let x=j*16,y=318+rand()*75
 p.fillStyle=['#b1b4ad','#c8c4b9','#c0bfb4'][j%3];p.fillRect(x,y,16,h-y)
 p.fillStyle='#dee0d9';p.fillRect(x,y,16,6)
 p.fillStyle='#899596'
 for(let a=2;a<16;a+=5)for(let b=y+9;b<h;b+=7)p.fillRect(x+a,b,2.6,3)
 }""")
s=s.replace('return {rooms,furniture,walls}',"""const doors=leaves.map((g,j)=>[g.position.x,g.position.z,g.children[0].position.x*2,Math.round(Math.cos(g.rotation.y)),-Math.round(Math.sin(g.rotation.y)),...[[ -1,0],[1,0],[1,0],[-1,0],[1,0],[0,-1]][j]])
 return {rooms,furniture,walls,doors}""")
p.write_text(s,encoding='utf8')
p=Path('sheets.py')
s=p.read_text(encoding='utf-8-sig')
s=s.replace(" for g in f:", """ for x,z,w,dx,dz,cx,cz in spec['doors']:
  # Positions are in feet and the arc radius is the leaf width.
  u,v=X(x+w*dx),Z(z+w*dz)
  sweep=int(dx*cz-dz*cx>0)
  s+=f'<path d="M{X(x)} {Z(z)} L{u} {v}" fill="none" stroke="#845f3d" stroke-width=".64"/><path d="M{u} {v} A{w*mm} {w*mm} 0 0 {sweep} {X(x+w*cx)} {Z(z+w*cz)}" fill="none" stroke="#977954" stroke-width=".25" stroke-dasharray=".8 .44"/>'
 for g in f:""")
s=s.replace("39 s|8.46 4.84 29.23", """39 s|8.46 4.84 29.23
.01 8.21 .214|Main bedroom high plate|Above the veranda partition|58.5 s|.24 6.4 3.2
17.751 8.45 33.1|Bedroom 3 high plate|Above the window rail|36 s|14 6.3 33.1""")
s=s.replace("Check clearances on site before ordering.","Dashed arcs show estimated door swings. Check clearances on site before ordering.")
p.write_text(s,encoding='utf8')
