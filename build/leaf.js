// Open timber leaves follow the bedroom entries and bathroom openings.
const leaves=[]
function leafDoor(label,x,z,w,q,bath=false){
 const g=group(high,label,x,z,q)
 leaves.push(g)
 b(g,w/2,3.576,0,w,7.037,.119,bath?'oak':'walnut',.021)
 for(let sign of [-1,1]){
 let y=3.24
 if(!bath)for(let j=0;j<13;j++){
 b(g,w*.535,.386+j*.525,sign*.062,w-.34,.013,.01,wood)
 }
 for(let j of [.49,3.28,6.45])cyl(g,.032,j,sign*.062,.033,.316,polished)
 cyl(g,w-.244,y,sign*.075,.107,.053,polished).rotation.x=pi/2
 b(g,w-.244,y-.174,sign*.078,.123,.382,.038,polished,.016)
 cyl(g,w-.244,y-.254,sign*.11,.033,.037,dark).rotation.x=pi/2
 b(g,w-.243,y,sign*.153,.089,.095,.152,polished,.042)
 b(g,w-.412,y,sign*.22,.408,.068,.083,polished,.033)
 }
 b(g,w,3.21,0,.016,.33,.086,metal)
}
leafDoor('Main bedroom open door',4.874,12.245,2.804,1)
leafDoor('Bedroom 2 open door',6.192,13.239,2.789,1)
leafDoor('Bedroom 3 open door',6.167,27.91,2.734,-1)
leafDoor('Main bath door',-1.137,-.091,2.075,1,true)
leafDoor('Bedroom 2 bath door',11.108,-.091,2.075,1,true)
leafDoor('Shared bath door',.282,26.137,2.241,2,true)

