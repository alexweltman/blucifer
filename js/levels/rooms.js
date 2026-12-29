// The Facility. Positions are local to a room. Only room entrances and fixed route checkpoints are saved.
const altar=1008,capacity=2000
let naveWidth=2016,room=0,doorOpen=false,entryState=null,exitTimer=0,scanned=false,doorTime=0
const rooms=[
 ['SANCTUARY',2016,[],[],[]],
 ['VENTILATION SHAFT',1920,[],[],[]],
 ['RESTRICTED ACCESS',4560,[603,1550,2250],[1330],[[980,'security'],[1400,'swat'],[2020,'security'],[2580,'swat']]],
 ['MEDICAL WING',9580,[3730,4620,5620,6550,7620,8730],[3650,6300,8250],[[4120,'scientist'],[4500,'enforcer'],[5140,'scientist'],[5500,'enforcer'],[5950,'royal'],[6780,'scientist'],[7240,'enforcer'],[7760,'enforcer'],[9030,'royal']]],
 ['CONTAINMENT BREACH',9620,[790,2150,3110],[1790,3410,9020],[[990,'grey'],[1330,'enforcer'],[1550,'grey'],[2510,'grey'],[2700,'scientist'],[2920,'royal'],[3700,'grey']]],
 ['SUBJECT 49',1440,[],[1300],[[963,'boss'],[765,'scientist'],[1180,'scientist']]],
 ['BAGGAGE INSPECTION',17220,[720,1580,2370,3330,4040,13120,14540,15320,16540],[1440,4480,13520,15730],[
  [1150,'scientist'],[1930,'scientist'],[2620,'scientist'],[3670,'worker'],[4260,'worker'],
  [5700,'worker',314],[6200,'worker',342,true],[6740,'enforcer',292],[7570,'worker',340],
  [7860,'worker',292,true],[8510,'enforcer',336],[9040,'worker',286],
  [12070,'tsa'],[13430,'security'],[14350,'tsa'],[14940,'swat'],[16170,'security'],[16800,'swat']
 ]],
 ['DENVER AIRPORT STATION',5500,[4420],[3710],[]],
 ['MILE HIGH',17940,[2580,3660,4560,6360,7060,8220,11380,12480],[1980,4870,7830],[
 [2940,'agent'],[3420,'drone'],[3990,'agent'],[4490,'agent'],[4680,'drone'],
 [6620,'agent'],[6770,'sniper',286],[7330,'drone'],[7660,'agent'],[8600,'enforcer'],[8890,'sniper',286],
 [11640,'agent'],[11850,'royal'],[12070,'drone'],[12780,'enforcer'],[13040,'agent'],[13200,'drone'],[13010,'agent',230]
 ]],
 ['COORS FIELD',20200,[1450,2780,4300,6120,7750,8810,9780,11000,11980],[470,2350,3470,5400,6870,8360,9360,10580,11500,12600,12980,14480,15660],[
  [1780,'agent'],[1920,'agent'],[2030,'drone'],[2480,'enforcer'],[2690,'drone'],[3130,'agent'],
  [3860,'drone'],[4290,'drone'],[4610,'royal'],[4830,'drone'],
  [5920,'agent'],[6690,'agent'],
  [7930,'agent',325],[8180,'enforcer'],[8520,'drone'],[8950,'scientist',286],
  [9180,'agent'],[9470,'drone'],[9830,'enforcer',330],[10120,'royal'],
  [10870,'worker'],[11240,'scientist'],[11750,'enforcer'],[12290,'royal'],
  [13480,'worker'],[13780,'calf'],[14600,'enforcer'],[15020,'calf']
 ]],
 ['HOME PLATE',1440,[],[245,1195],[[1050,'clone']]],
 ['HOLDING BLOCK',23700,[],[8660],[[1160,'security']]]
]
const vital={calf:125,clone:3,agent:105,drone:100,sniper:80,tsa:85,worker:84,security:95,swat:190,scientist:76,enforcer:180,royal:200,grey:110,boss:1500}
const chapterIDs=[10,16,17,18,19,20,21,22,25]
function newFoe([u,kind,base,reinforce],j){
 let max=vital[kind],boss=kind==='boss'
 return {launcher:kind==="agent"&&!!base,home:u,pace:j%2?-1:1,walkPhase:0,kick:0,push:0,guard:true,facility:true,x:u,base,reinforce,y:base?base-108:boss?440:534,h:max,max,kind,boss,team:['grey','boss'].includes(kind)?2:1,
  t:0,next:.75+j%3*.22,dir:-1,stun:0,flash:0,fall:0,alert:false,phase:j*2,stride:0,a:0,
  barrier:kind==='royal'?240:0,burst:0,move:0}
}
// Keep visited sections intact while crossing their shared thresholds.
let enteredTesting=false,seal=0,visited=[],opening=0,rupture=-1,glass=[]
function sectionState(){
 return {belt,room,naveWidth,targets,loot,supplies,cover:[...boxes],doorOpen,scanned,doorTime,opening,rupture,enteredTesting,glass,elapsed}
}
function useSection(state){
 ;({belt,room,naveWidth,targets,loot,supplies,doorOpen,scanned,doorTime,opening,rupture,enteredTesting,glass,elapsed}=state)
 boxes.splice(0,boxes.length,...state.cover)
}
function passThrough(direction){
 const n=room+direction,shift=direction===1?-naveWidth:rooms[n][1]
 const carried={x:x+shift,y,v,vy,ground,walk,cam:cam+shift,duck,keys,fire,mouse,blessing,charge,hurt,cd,reload,punchTime,throwCD,hitStop}
 visited[room]=sectionState()
 if(visited[n])useSection(visited[n])
 else{
  roomEntry(n,false,true)
  if(n===1)hp=100
  reachCheckpoint(chapterIDs[n])
 }
 ;({x,y,v,vy,ground,walk,cam,duck,keys,fire,mouse,blessing,charge,hurt,cd,reload,punchTime,throwCD,hitStop}=carried)
 if(room===5&&direction===1)y+=rise
 if(room===4&&direction===-1)y-=rise
 throwX+=shift
 shots=[];fx=[];blast=[];ray=null
 if(!room)hp=100
}
function adjacent(n,offset){
 if(n<0||n>=rooms.length)return
 let active=sectionState(),oldCam=cam,oldX=x
 try{
  if(visited[n])useSection(visited[n])
  else{
   room=n;belt=n===6?newBelt():null;naveWidth=rooms[n][1];boxes.splice(0,boxes.length,...rooms[n][2])
   supplies=rooms[n][3].map(provisions)
   doorTime=0;targets=rooms[n][4].map(newFoe);loot=n===2?[{x:292,i:1,t:0}]:n===7?plazaLoot():[];rupture=-1;enteredTesting=false;glass=[];elapsed=0;opening=0
  }
  cam-=offset;x-=offset
  at(offset,0,()=>clipArea(0,naveWidth,()=>{
   sectionArt()
   for(let p of supplies)supplyArt(p)
   for(let t of targets)if(t.x>cam-220&&t.x<cam+1660)labActor(t)
   drawFragments()
   if(loot.length)dropGun()
  }))
 }finally{useSection(active);cam=oldCam;x=oldX}
}
function facilityArt(){
 if(room===11)return jailArt()
 if(room===10)return fieldArt()
 if(room===5&&cam<0){
  if(visited[4])at(0,rise,()=>adjacent(4,-bridgeEnd))
  else rect(cam,0,-cam,810,ink)
 }else if(room&&cam<0)adjacent(room-1,-rooms[room-1][1])
 if(cam+1440>naveWidth){
  if(room===4)at(0,-rise,()=>{rect(naveWidth,740,1440,420,ink);adjacent(5,naveWidth)})
  else adjacent(room+1,naveWidth)
 }
 clipArea(0,naveWidth,sectionArt)
 if(room<7&&cam+1440>naveWidth-264)at(0,room===4?-rise:0,()=>threshold(naveWidth,room,opening))
 if(room&&room<8&&cam<245)threshold(0,room-1,room===5?seal:visited[room-1]?1:0)
}
function threshold(u,n,f,scanner=false,title=null){
 if(n===6&&!title)return at(u,0,()=>{
  brushed(-35,0,70,642)
  rect(-47,268,94,374,ink)
  rect(-40,274,80,368,'#69869b')
  for(let d of [-1,1])at(d*(19+f*34),0,()=>{
   rect(-19,277,38,365,'#bddaf07a');rect(-18,277,4,365,white)
   rect(-17,455,34,7,gold)
  })
  panel(0,218,278,'LEVEL 5   /   PLAZA  →',white,18)
 })
 if(n<2)return ductMouth(u,n===0,f)
 at(u,0,()=>{
  const lit=f===1?cyan:red
  rect(-57,0,114,642,ink)
  for(let d of [-1,1])at(0,0,()=>{
   c.scale(d,1)
   brushed(34,0,18,322)
   rect(10,0,14,306,'#384455')
   for(let y=20;y<300;y+=52)dot(42,y,4,ink)
  })
  brushed(-57,327,114,315)
  for(let side of [-1,1])at(0,0,()=>{
   c.scale(side,1)
   rect(9,329,13,311,'#202937');rect(19,329,3,311,'#9caec0')
   rect(36,329,7,310,'#516072')
   for(let j=0;j<7;j++)dot(49,350+j*44,3,ink)
  })
  rect(-7,329,14,311,'#394556')
  c.save();c.beginPath();c.rect(-56,326,112,316);c.clip()
  at(0,-318*f,()=>{
   brushed(-34,326,68,313)
   rect(-29,326,11,312,'#415365')
   for(let j=0;j<7;j++)rect(-34,345+40*j,68,4,'#364252')
   rect(-41,613,82,29,ink)
   for(let j=0;j<4;j++)path('M'+(-41+j*20)+' 637l9 -19h10l-9 19Z',gold)
  });c.restore()
  rect(-70,294,140,36,ink);rect(-58,304,116,8,lit)
  rect(-65,640,130,8,'#919cac')
  at(-49,211,()=>{
   path('M-138 17L137 -18L151 -7V40L137 37L-138 66Z','#333f51',ink,3)
   c.transform(.88,-.112,0,1,0,0)
   panel(0,0,312,title?title:scanner?'ANIMAL HOLDING':n===2?'MEDICAL WING':n===3?'CONTAINMENT':rooms[n+1][0],white,19)
  })
  if(scanner){
   rect(-97,414,59,95,ink);rect(-91,420,47,80,'#163b47')
   for(let k=0;k<4;k++)rect(-83+k*7,437-Math.sin(k)*6,5,24,cyan)
   rect(-84,452,28,20,cyan);rect(-56,444,5,20,cyan)
   if(scanned&&!doorOpen)rect(-91,424+doorTime*68,47,4,gold)
  }
 })
}
