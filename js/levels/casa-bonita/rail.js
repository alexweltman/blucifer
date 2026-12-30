// Distances along the maintenance gallery, relative to the mouth of the cave.
const railX=30000,transferEnd=9.45,railDepth=450
const descents=[1280,2390,3500]
function railFloor(u){
 let level=crest
 for(const start of descents)level+=150*clamp((u-railX-start)/550,0,1)
 return level
}
function railScene(){return inCasa()&&jail.transfer!=null&&jail.transfer<transferEnd}
function stationPatrol(){
 for(const [u,k] of [[1950,'enforcer'],[2270,'enforcer'],[3160,'royal'],[4130,'enforcer'],[4570,'enforcer'],[5120,'royal']]){
  casaFoes([[railX+u,railFloor(railX+u),k]])
 }
 for(const u of [1520,3370,4790])supplies.push({...provisions(railX+u),base:railFloor(railX+u)})
}
function railWalk(dt){
 if(jail.casaID<49&&ground){jail.casaID=49;reachCheckpoint(49)}
 if(jail.casaID>=49)x=Math.max(railX-295,x)
 if(jail.transfer==null&&x>=railX+350&&ground){
  x=railX+350;release();jump=v=vy=dodgeTime=ward=0
  thunder.hold=null;ray=null;shots=[];jail.transfer=0
 }
 const look=clamp((x-railX+120)/455,0,1)*clamp((railX+1340-x)/780,0,1)
 const target=530-railFloor(x)-286*look
 jail.pan+=(target-jail.pan)*(1-Math.exp(-dt*6))
}
function transferTick(dt){
 const t=jail.transfer+=dt
 jail.pan+=(244-crest-jail.pan)*(1-Math.exp(-dt*6))
 for(const [start,sample,gain] of [[.08,'depart',.38],[1.1,'brakeTrain',.65],[2.6,'doors',.55],[3,'rack',.68],[8.72,'doors',.4]]){
  if(t>=start&&t-dt<start)sound(sample,gain)
 }
 if(t>3.6&&t<8.4&&Math.floor(t*4)!==Math.floor((t-dt)*4))sound('step',.37)
 if(t>=transferEnd){
  jail.transfer=transferEnd;jail.casaID=50;stationPatrol();reachCheckpoint(50)
 }
}
function prisonShuttle(t){
 const slide=clamp((t-.25)/2.3,0,1)
 const car=562+980*(1-slide)**2
 const gate=clamp((t-2.6)*2,0,1)-clamp((t-8.72)*2,0,1)
 at(car,0,()=>{
  path('M0 -63L34 -125H548L595 -79L571 -18H18Z','#1c3241',ink,7)
  rect(31,-126,517,8,'#61ecc4')
  for(let i=0;i<5;i++){
   rect(43+i*103,-112,77,56,'#0e1827')
   rect(51+i*103,-106,60,5,'#3a6873')
  }
  for(const u of [54,139,441,529]){
   dot(u,-23,26,ink);dot(u,-23,16,'#4e6071');dot(u,-23,8,'#182232')
  }
  path('M0 -77H586L607 -41L565 -24H17Z','#38606a',ink,6)
  rect(37,-57,518,8,'#79ffd3');rect(215,-67,164,32,ink)
  label('RT   /   07',297,-43,21,'#7de6cf','center')
  halo(10,-58,86,'#78ffd676');dot(10,-58,9,white)
  at(0,-80,()=>{c.rotate(-gate*2.12);rect(-8,-105,16,106,'#527885');rect(-6,-103,6,100,gold)})
 })
 // Each captive steps down at the same end of the car, followed by the escort.
 for(let i=4;i>=0;i--){
  const travel=Math.max(0,t-3.12)*184
  const local=66+101*i+(i===4?39:0)-travel
  const step=clamp((40-local)/110,0,1)
  const u=car+local
  if(u<36||u>cam-railX+1580)continue
  at(u,-80+80*step-13*Math.sin(step*Math.PI),()=>{
   const phase=travel/17+i
   if(i===4){
    c.scale(-.98,.98);c.translate(0,-108)
    lizard({kind:'enforcer',h:1,kick:0,a:t<2.7?.34:.06,stride:travel?14*Math.sin(phase):0,walkPhase:phase})
   }else{
    c.scale(.86,.86);detainee(i,true,false,travel?phase:0)
    rect(-14,-80,28,6,'#91ced2')
   }
  })
 }
}
function railHall(){
 rect(0,-850,5800,1800,grad(-495,485,'#080c18','#17273a','#324654','#0a101f'))
 for(let i=0;i<16;i++){
  const u=i*380
  if(u+410<cam-railX||u>cam-railX+1440)continue
  at(u,0,()=>{
   rect(0,-510,45,967,'#0b1424');rect(5,-510,8,960,'#465868')
   path('M41 -328L179 -190H247L380 -328',null,'#415160',13)
   rect(58,-386,299,199,'#101927')
   for(let k=0;k<8;k++)rect(72,-365+k*21,271,8,'#263445')
   rect(0,-195,380,26,ink);rect(0,-192,380,4,'#598392')
   rect(135,-166,144,7,'#9afdf2')
   halo(207,-156,196,'#38dfce33')
   rect(0,91,380,23,'#101529');rect(0,95,380,5,'#537286')
   rect(72,132,275,219,'#0d1b29')
   for(let k=0;k<5;k++)rect(79+k*54,140,46,202,'#1d3340')
   rect(116,123,191,6,'#a2fff3')
   halo(210,144,175,'#42ffdb38')
   for(let k=0;k<6;k++)rect(k*64,412,39,58,'#263649')
   rect(0,433,380,13,'#748e98');rect(0,445,380,8,ink)
   rect(0,453,380,285,grad(453,672,'#293747','#101624','#080d16'))
   rect(0,462,380,7,'#5e8691')
   for(let k=0;k<5;k++)rect(k*76,474,48,6,'#d29f4f')
   // Rock behind the steel frames, with suspended power and signal lines.
   for(let k=0;k<3;k++)at(92+k*103,234+28*Math.sin(i*5+k),()=>{
    c.rotate(.32*Math.sin(i*61+k))
    path('M-54 -83L-11 -114L46 -92L67 7L21 118L-53 89L-66 10Z',k===1?'#213344':'#223047','#101b2c',4)
    path('M-54 -83L-11 -114L46 -92L9 -73L-21 -21Z','#42606e')
    path('M-53 89L-8 57L67 7L21 118Z','#141e30')
   })
   path('M0 90Q192 184 380 90M0 90Q222 229 380 90',null,'#080e1b',6)
   rect(115,124,190,7,'#9bfceb');halo(205,129,148,'#58d7cb38')
   for(const d of [15,362]){
    rect(d,100,10,311,'#121c2d')
    for(let k=0;k<5;k++)rect(d,166+52*k,10,22,'#b58642')
   }
   if(i%3===1){
    rect(136,-136,141,72,ink);rect(142,-130,129,60,'#264455')
    label('0'+(1+Math.floor(i/3)),206,-85,40,'#a7dcd4','center')
   }
  })
 }
}
function railArt(){
 c.beginPath();c.rect(0,-850,5800,1800);c.clip()
 railHall()
 if(cam+1440>railX+4020)at(4380,84,()=>{
  rect(-355,-121,754,211,ink);rect(-348,-114,740,197,'#162f3c')
  path('M-282 17H-154L-107 -30H54L98 14H308',null,'#60f6c8',6)
  path('M-107 -30L-48 28H28',null,'#f1b951',5)
  for(const [u,b,name] of [[-282,17,'DIA'],[-107,-30,'COORS FIELD'],[98,14,'MILE HIGH'],[308,14,'CASA BONITA']]){
   dot(u,b,12,ink);dot(u,b,7,white)
   label(name,u,b+(name==='MILE HIGH'?36:-26),18,white,'center')
  }
  halo(308,14,44,'#ff5c4366');dot(308,14,7+2*Math.sin(time*4),red)
 })
 if(cam+1440>railX+4780)at(4500,railDepth-10,()=>{
  // Unoccupied service car at the far berth.
  prisonShuttle(transferEnd)
 })
 if(cam<railX+1370)at(0,railDepth,()=>{
  path('M0 0V-300H184L241 -234V0Z','#070c18',ink,6)
  path('M241 0V-234L184 -300H0',null,'#486373',17)
  path('M228 -6V-225L177 -284H36',null,'#70edcf',4)
  for(let i=0;i<3;i++)path('M'+(130+i*34)+' -251l-16 12 16 12',null,gold,5)
  prisonShuttle(jail.transfer||0)
  path('M0 -451H110L61 -384L93 -311L29 -219L56 -172L0 -101Z','#191925')
  rect(0,-305,105,316,'#10182a')
  rect(86,-299,13,300,'#597183')
  rect(82,-216,19,73,'#fa6042');halo(90,-176,96,'#ff492e50')
 })
 // The overhead span has no drop-through sections. Sloping service ramps
 // beyond the span descend to a different berth on the same line.
 for(let u=0;u<5740;u+=55){
  if(u+65<cam-railX||u>cam-railX+1440)continue
  const b=railFloor(railX+u)-crest,dy=railFloor(railX+u+55)-crest-b
  at(u,b,()=>{
   if(u%165===0){
    rect(-4,-85,9,88,'#344857')
    if(u>1300){rect(0,28,24,470-b,'#131f2d');rect(0,28,5,470-b,'#445364')}
   }
   c.transform(1,dy/55,0,1,0,0)
   rect(0,-88,56,7,'#758e96');rect(0,-50,56,4,'#455969')
   rect(0,0,56,44,'#0c1323');rect(0,0,56,6,'#acccd0')
   rect(3,11,49,23,'#283948');rect(7,15,41,4,'#495b68')
   rect(0,40,56,5,'#4bc7bc')
   if(u%220===0)rect(12,26,33,5,gold)
  })
 }
 path('M0 -530H272L215 -347L115 -320L53 -263L0 -158Z','#090d18')
 path('M0 -370L135 -353L71 -307L40 -227L0 -204Z','#242535')
 path('M0 0H130L62 79L93 127L0 222Z','#171928')
 path('M0 0H124L62 72L0 95Z','#303447')
 rect(7,-319,13,319,ink);rect(10,-318,5,316,'#78828d')
 rect(4,-245,24,72,'#88ece7');halo(16,-211,97,'#4ffffd42')
}
