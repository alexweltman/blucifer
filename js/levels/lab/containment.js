function glassClock(dt){
 if(room!==4&&room!==5)return
 if(rupture<0){
  if(x<(room===4?395:190))return
  rupture=0;sound('invoke')
 }
 let was=rupture;rupture+=dt
 let b=room===5,cx=b?963:990
 if(was<.77&&rupture>=.77)sound('rack',.65,'crack')
 if(was<1.46&&rupture>=1.46)sound('brake',.91,'crack')
 if(was<2.25&&rupture>=2.25){
  sound('boom',1.08,'shatter')
  burst(cx,390,cyan,60)
  for(let k=0;k<74;k++)glass.push({x:cx+Math.random()*198-99,y:219+Math.random()*300,dx:Math.random()*890-445,dy:-Math.random()*410,rot:k,w:5+Math.random()*15})
 }
 for(let p of glass)if(p.y<640){p.x+=p.dx*dt;p.dy+=1270*dt;p.y=Math.min(640,p.y+p.dy*dt);p.rot+=dt*7}
}
function drawFragments(){
 for(let p of glass)at(p.x,p.y,()=>{c.rotate(p.rot);path('M0 0L'+p.w+' 1L-4 '+(-p.w*.72)+'Z','#78dacaaf','#e6fffa',1)})
}
function containment(b){
 let cx=b?963:990,w=b?212:153
 at(cx,0,()=>{
  rect(-w-21,148,w*2+42,475,ink)
  rect(-w,169,2*w,429,grad(169,590,'#21505b','#308f86','#143740'))
  for(let i=0;i<25;i++)dot(-w+16+i*73%(2*w-28),573-(time*28+i*41)%372,2+i%3,'#bbffe05c')
  if(rupture<2.25)at(Math.sin(rupture*53)*Math.max(0,rupture)*2,400+Math.sin(time*2)*5,()=>{
   c.scale(b?-1.61:-1.19,b?1.65:1.29)
   if(b)brute({wind:rupture>.62&&rupture<1.03||rupture>1.52})
   else greyBody()
  })
  if(rupture<2.25){
   rect(-w,170,2*w,426,'#71ffff30')
   path('M-112 176H-33L-121 587H-149Z M-17 176H3L-93 587H-111Z','#dafff737')
   if(rupture>.74)for(let j=0;j<(rupture>1.44?12:5);j++)at(-10,339,()=>{
    c.rotate(j*.524);c.scale(1,Math.min(1,(rupture-.74)*1.6))
    path('M0 0L-8 -33L6 -54L-18 -84L-14 -120L-39 -148M-18 -84L16 -92L22 -111',null,'#dfffff',2)
   })
  }else path('M-142 173H128L87 262L82 197L1 224L-36 188L-84 287Z M-111 589L-57 526L-69 581L86 540L93 589Z','#89e5da80',cyan,1)
  for(let k of [145,592]){
   rect(-w-28,k,w*2+56,36,'#293c53')
   rect(-w-13,k+6,w*2+26,4,'#8291a5')
   rect(-63,k+16,126,9,rupture>.74?red:cyan)
  }
  label(b?'49':'EBE  /  011',0,137,23,white,'center')
 })
}
function monitor(u,h,flat=false){
 at(u,h,()=>{
  rect(-80,-49,160,98,'#526174');rect(-73,-42,146,84,'#0b2531')
  for(let i=0;i<7;i++)rect(-68,-32+i*11,133,1,'#25444f')
  for(let i=0;i<12;i++)rect(-66+i*12,-38,1,76,'#25444f')
  let start=flat?'M-63 4H63':'M-63 4H-36L-28 -3L-19 4L-14 -25L-7 20L0 4H10L19 -7L30 4H63'
  path(start,null,flat?red:'#5affe4',2)
  rect(-60+(time*66)%120,-37,3,74,'#b2fff440')
  label(flat?'ASYSTOLE':'ECG    72',-57,32,11,white)
 })
}
function lamp(u){
 at(u,103,()=>{
  path('M0 0V52L-79 83L-28 124',null,ink,15)
  path('M0 0V52L-79 83L-28 124',null,'#b3c9cd',8)
  path('M-94 139L-224 442H161L34 139Z',grad(230,552,'#f6ffff49','#aae9fa09'))
  ellipse(-29,133,83,39,'#415561');ellipse(-29,139,77,31,'#cde1df')
  for(let i=-2;i<=2;i++){ellipse(-29+i*28,142,12,16,'#748a91');ellipse(-29+i*28,143,9,12,'#fffada')}
 })
}
function gurney(u,occupied){
 at(u,471,()=>{
  for(let d of [-1,1]){
   path('M0 98L'+d*133+' 20M0 98L'+d*139+' 140',null,ink,14)
   dot(138*d,151,16,ink);dot(138*d,151,8,'#8d999c')
  }
  rect(-165,131,330,12,'#657587');rect(-182,0,364,23,'#415566')
  rect(-175,-18,350,19,'#e5efed');rect(-179,4,358,4,'#94acb4')
  if(occupied){
   at(-68,-46,()=>{c.rotate(-Math.PI/2);c.scale(1.25,1.3);greyBody()})
   path('M-79 -76L58 -69L130 -18H-108Z','#94c6c3','#487e84')
   path('M-77 -70L-24 -56L-60 5L-95 -2Z','#69a5a7')
   for(let d of [-1,1])rect(-139+d*10,-62,11,4,'#222744')
   path('M-159 -32Q-193 -69 -224 -43V-118',null,ink,4)
  }else{
   rect(-165,-37,76,20,'#b0cdcc')
   path('M-72 -29H115L142 -16L118 47L84 49L56 21L-57 43Z','#479397')
   path('M-62 -23L-21 42L-40 0H113L114 42L135 -16Z','#68b7b0')
  }
 })
}
function theatre(u,alien=false){
 at(u,0,()=>{
  rect(-410,150,820,449,'#536c79');rect(-400,163,800,429,grad(164,590,alien?'#314760':'#9dbec5','#526b7b'))
  for(let j=0;j<8;j++)rect(-399+100*j,165,3,425,'#416274')
  rect(-400,388,800,15,'#305269')
  panel(0,147,336,alien?'PATHOLOGY   /   07':'OPERATING ROOM   /   01',white,18)
  lamp(32)
  rect(-308,311,12,274,'#324859');monitor(-303,311,alien)
  gurney(-4,alien)
  rect(239,380,119,222,'#e4ece8')
  for(let j=0;j<4;j++){rect(243,391+51*j,111,47,'#809ea4');rect(281,398+51*j,35,6,ink)}
  for(let j=0;j<4;j++){rect(251+j*25,351-j%2*15,17,29+j%2*15,'#67b5b5');rect(251+j*25,345-j%2*15,17,8,white)}
  path('M-394 167H-295L-361 590H-394Z M337 167H381L277 590H238Z','#d7ffff20')
 })
}
function magnetic(u){
 at(u,412,()=>{
  rect(-176,79,354,130,'#536d82')
  for(let [size,col] of [[202,'#41576a'],[193,'#c3d1d5'],[170,'#f2f6ed'],[119,'#81969f'],[109,'#5ce2d4'],[100,'#293548'],[70,'#131d2d']])dot(0,0,size,col)
  for(let d of [-1,1]){
   rect(136*d-16,-52,32,63,'#3b5269')
   for(let j=0;j<3;j++)dot(136*d,-37+j*15,4,j===2?gold:cyan)
  }
  path('M-49 36H50L147 182H-145Z','#91a4b5',ink,4)
  path('M-48 38H48L99 117H-99Z','#e1ebeb')
  rect(-138,152,278,64,'#889ba7');rect(-113,169,227,8,'#506173')
  panel(0,-271,270,'MRI   /   IMAGING',white,18)
 })
}
function transplant(u){
 at(u,0,()=>{
  rect(-368,149,736,468,'#30475b');rect(-356,163,712,432,grad(150,614,'#26304a','#165453'))
  panel(0,154,496,'PROJECT 49    /    NEURAL INTERFACE',gold,18)
  at(136,408,()=>{c.scale(-1.27,1.34);brute({},false)})
  for(let j=0;j<4;j++){
   let line='M-183 '+(354+j*12)+'C-72 '+(202+j*8)+' 22 '+(245-j*13)+' '+(121+j*10)+' 322'
   path(line,null,ink,9);path(line,null,['#7bced7','#f6775e','#98a3ad','#f6c86c'][j],4)
  }
  rect(-252,286,157,207,'#60ffda38','#96ded4',4)
  at(-175,405,()=>{c.scale(1.7,1.7);greyHead()})
  for(let z of [271,477]){rect(-268,z,188,23,ink);rect(-248,z+5,148,5,cyan)}
  rect(-290,501,238,102,'#667b86')
  monitor(-170,544)
  for(let z of [336,435,531])rect(14,z,250,11,'#878d99')
  rect(0,199,9,405,ink);rect(267,199,9,405,ink)
  label('HOST   /   URSIDAE',136,580,17,white,'center')
 })
}
function researchWing(){
 for(let [u,fn] of [[517,theatre],[1305,magnetic],[1880,v=>consoleBay(v,'RADIOLOGY','Staff access only')],[2340,v=>tube(v)],[2720,v=>tube(v)],[3390,v=>theatre(v,true)],[4100,v=>consoleBay(v,'HISTOLOGY','Tissue analysis')],[4570,v=>tube(v)],[5060,magnetic],[5850,v=>theatre(v,true)],[6690,v=>consoleBay(v,'STAFF REMINDER','Shedding is part of growth.')],[7280,v=>tube(v)],[8120,transplant],[8940,v=>consoleBay(v,'EBE ISOLATION','Pressure rising')]]){
  if(u>cam-460&&u<cam+1900)fn(u)
 }
}
