function modelSpec(){
 model.updateMatrixWorld(true)
 const rooms=views.map(v=>v.slice(0,2))
 let furniture=pieces.map(g=>{
 let r=area(g.position.x,g.position.z),box=new T.Box3()
 for(let o of g.children)if(o.isMesh&&o.material!==shade&&!extras.includes(o)){
 if(!o.geometry.boundingBox)o.geometry.computeBoundingBox()
 box.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrix))
 }
 let size=box.getSize(new V)
 let {x,z}=g.position,w=size.x,d=size.z,h=box.max.y
 return {room:r,name:g.name,x,z,w,d,h,turned:Math.abs(Math.sin(g.rotation.y))>.5}
 })
 return {rooms,furniture,walls}
}
window.modelSpec=modelSpec
