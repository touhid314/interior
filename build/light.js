// Diffuse room falloff, daylight and warm wall washes in world coordinates.
let sky=surface(1024,512,(p,w,h)=>{
 let g=p.createLinearGradient(0,0,0,h)
 for(let [t,c] of [[0,'#71a6ce'],[.46,'#d6e7ee'],[.5,'#fff6e4'],[.59,'#a7b4ad'],[1,'#8b9784']])g.addColorStop(t,c)
 p.fillStyle=g;p.fillRect(0,0,w,h)
 for(let i=0;i<95;i++){let x=rand()*w,y=248+rand()*47,b=8+rand()*38;p.fillStyle=['#aebbbb','#c8c9bf','#d4d7cd','#a5b7b7'][i%4];p.fillRect(x,y,b,120)
 p.fillStyle='#83989875';for(let a=2;a<b-3;a+=5)for(let j=4;j<90;j+=6)p.fillRect(x+a,y+j,2.3,3)}
 for(let j=0;j<1800;j++){let x=rand()*w,y=313+rand()*100;p.fillStyle=['#70856b','#789373','#8c9f71'][j%3];p.beginPath();p.arc(x,y,rand()*14,0,pi*2);p.fill()}
})
sky.mapping=T.EquirectangularReflectionMapping
let env=new T.PMREMGenerator(renderer)
scene.environment=env.fromScene(new RoomEnvironment(),.045).texture;env.dispose()
function illuminate(m){
 if(!m.isMeshStandardMaterial||m.userData.lit)return
 m.userData.lit=true;m.envMapIntensity=m.metalness>.3?.86:.19
 m.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 worldP;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nworldP=(modelMatrix*vec4(transformed,1.0)).xyz;')
 s.fragmentShader='varying vec3 worldP;\nfloat pool(vec3 a,vec3 c,vec3 size){vec3 q=(a-c)/size;return 1.0/(1.0+dot(q,q)*2.8);}\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
 vec3 p=worldP;
 float windowLight=pool(p,vec3(4.7,3.,-.7),vec3(8.,7.,6.))+pool(p,vec3(17.3,4.,19.),vec3(5.,6.,20.))+pool(p,vec3(-3.,6.,38.),vec3(5.,4.,5.));
 float wallGlow=pool(p,vec3(-7.4,7.8,33.),vec3(2.,2.,4.))+pool(p,vec3(5.,7.8,33.),vec3(2.,2.,4.))+pool(p,vec3(11.,7.9,13.9),vec3(5.,2.,2.))+pool(p,vec3(-4.,7.,17.),vec3(5.,5.,5.));
 float y=clamp(p.y,0.,9.5);
 float ao=.74+.26*smoothstep(0.,1.55,y);ao*=1.-.23*smoothstep(8.2,9.54,y);
 if(abs(normal.y)>.0 && p.y<.1)ao+=.19;
 vec3 tint=vec3(.95,.96,.98)+vec3(.69,.82,.98)*windowLight+vec3(1.94,1.28,.7)*wallGlow;
 float edge=abs(p.x+3.7-(p.z-28.)*.27);
 float splash=(1.-smoothstep(1.5,4.,edge))*(1.-smoothstep(28.,31.,p.z))*smoothstep(26.,28.,p.z);
 tint+=vec3(.82,.52,.27)*splash*smoothstep(2.7,6.7,y);
 outgoingLight*=tint*ao;
 #include <opaque_fragment>`)
 }
}
model.traverse(o=>{if(o.isMesh)illuminate(o.material)})
for(let m of Object.values(cache))illuminate(m)
for(let m of palette.values())illuminate(m)

