// Bake a low-resolution 3D occupancy field to darken corners and contact points.
const W=120,Y=48,Z=184,N=W*Y*Z,vox=new Uint8Array(N),volume=new T.Data3DTexture(vox,W,Y,Z)
volume.format=T.RedFormat;volume.minFilter=volume.magFilter=T.LinearFilter;volume.unpackAlignment=1
function bake(){
 let a=new Float32Array(N),tmp=new Float32Array(N)
 const box=new T.Box3()
 model.updateMatrixWorld(true)
 model.traverseVisible(o=>{
 if(!o.isMesh||o.material.transparent||o.parent.name==='Indoor palm')return
 if(!o.geometry.boundingBox)o.geometry.computeBoundingBox()
 box.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld)
 let {min:l,max:r}=box
 if(r.y<-.25||l.y>9.6)return
 let x0=Math.max(0,Math.floor((l.x+10)*4)),x1=Math.min(W,Math.ceil((r.x+10)*4))
 if(x1<=x0)return
 for(let z=Math.max(0,Math.floor((l.z+6)*4));z<Math.min(Z,(r.z+6)*4);z++)
 for(let y=Math.max(0,Math.floor((l.y+1)*4));y<Math.min(Y,(r.y+1)*4);y++){
 let start=(z*Y+y)*W;a.fill(1,start+x0,start+x1)
 }
 })
 function blur(step){
 for(let i=step;i<N-step;i++)tmp[i]=.5*a[i]+.25*(a[i-step]+a[i+step])
 let t=a;a=tmp;tmp=t
 }
 for(let r of [1,2,3]){blur(r);blur(W*r);blur(W*Y*r)}
 for(let i=0;i<N;i++)vox[i]=Math.round(255*a[i])
 volume.needsUpdate=true;dirty()
}
let bakeTimer
function rebake(){clearTimeout(bakeTimer);bakeTimer=setTimeout(bake,120)}
bake()
