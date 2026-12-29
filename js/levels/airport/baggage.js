function suitcase(i,h=77){
 rect(-20,-h-14,40,20,ink);rect(-14,-h-9,28,10,'#aeb2ad')
 rect(-57,-h,114,h,ink);rect(-52,-h+5,104,h-11,caseColors[i%6])
 rect(-50,-h+6,100,5,'#ffffff4d')
 for(let d of [-1,1]){
  rect(d*34-5,-h+3,10,h-5,'#25273d');rect(d*34-6,-8,12,8,ink)
  rect(d*34-4,-h*.52,8,9,'#b99660')
 }
 rect(5,-h+9,17,29,white);rect(7,-h+28,13,4,ink)
}
// Shared belt coordinates let a worker take a particular passing case.
function sortStep(t,dt){
 const travel=time*94
 if(t.carry){
  t.carry.age+=dt
  if(t.carry.age>=1.12){t.stack=t.carry.id;t.carry=null}
  return
 }
 if(t.home>cam+1400||!t.working||t.kind!=='worker'||t.stack!=null)return
 const grip=t.home-80
 for(let id=0;id<10;id++){
  const u=(travel+id*226)%2260
  if(!belt.removed.has(id)&&Math.abs(2790+u-grip)<2){
   belt.removed.set(id,travel+2260-u)
   t.carry={id,age:0};break
  }
 }
}
function sortHands(t,suit){
 const p=t.carry?t.carry.age/1.12:0
 const h=-63+128*p-14*Math.sin(p*Math.PI)
 const u=80-12*Math.sin(p*Math.PI)
 if(t.carry)at(u,h+4+39*p,()=>suitcase(t.carry.id))
 for(let d of [-1,1]){
  const a=18*d,b=-6,tx=u+19*d,ty=h
  const dx=tx-a,dy=ty-b,L=Math.hypot(dx,dy)
  const bend=Math.sqrt(Math.max(0,58*58-L*L/4))/L
  const arm='M'+a+' '+b+'L'+((a+tx)/2-dy*bend)+' '+((b+ty)/2+dx*bend)+'L'+tx+' '+ty
  path(arm,null,ink,22);path(arm,null,suit,15)
  dot(tx,ty,12,ink);dot(tx,ty,9,'#91ae61')
  for(let k=-1;k<=1;k++)rect(tx+4,ty+k*4,8,3,'#c1d981')
 }
}
function inspectionTable(a,i){
 at(a,512,()=>{
  for(let d of [-1,1]){brushed(d*221,0,16,128);dot(d*221+8,122,10,ink)}
  rect(-263,0,526,25,ink);rect(-259,3,518,12,'#acb9bf')
  rect(-218,-158,207,148,ink);rect(-211,-151,193,123,caseColors[i])
  rect(-200,-140,171,98,'#29354b')
  path('M-192 -131L-36 -56M-36 -131L-192 -56',null,'#84818c',8)
  for(let j=0;j<5;j++)at(116+(j%2?11:-8),-2-j*19,()=>{
   c.scale(1-j*.07,1)
   path('M-94 0Q-103 -17 -74 -23L60 -24Q88 -27 97 -4L72 0Z',['#52779b','#e3b884','#9b5260','#519287','#ebe1ba'][j],ink,4)
   path('M-62 -19l23 10h78l17 -10',null,'#20243f70',3)
  })
  rect(-221,-42,213,42,ink);rect(-216,-37,203,31,caseColors[i]);rect(-135,-27,42,11,ink)
 })
}
function baggageHall(){
 const z=belt||newBelt(),shift=beltRise(x)
 rect(cam,0,1440,810,'#101728')
 if(cam<feed){
  clipArea(0,feed,()=>{
   labWall(false)
   rect(cam,642,1440,170,grad(642,810,'#66747f','#222939'))
   for(let i=0;i<4;i++)if(Math.abs(cam+720-390-i*697)<1100){
    const a=390+i*697
    panel(a,151,400,i===0?'SECONDARY INSPECTION':'SEARCH BAY    /    0'+(i+1),white,19)
    inspectionTable(a,i)
    if(i===2)panel(a+172,302,242,'RETAINED ITEMS',cyan,16)
   }
   clipArea(2880,feed,()=>at(2880,0,()=>{
    rect(0,0,2070,642,grad(0,642,'#192536','#54677a','#253444'))
    for(let d of [-1,1])at(1060,200,()=>{
     c.rotate(.16*d);rect(-1300,0,2600,54,ink)
     for(let j=0;j<57;j++)rect(-1350+((time*106+46*j)%2622),4,42,41,'#65778c')
    })
    for(let j=0;j<6;j++){
     if(j<5)brushed(32+j*398,0,39,640);fixture(207+j*398,60,213,white)
    }
    rect(0,475,2070,142,ink)
    for(let j=0;j<46;j++)rect((time*94+j*46)%2116-46,483,40,112,'#46576c')
    for(let i=0;i<10;i++)if(!(z.removed.get(i)>time*94))at((time*94+i*226)%2260-90,475,()=>suitcase(i))
    for(let a of [512,1390])at(a,0,()=>{
     rect(-72,285,144,65,ink);rect(-67,291,134,48,'#72828c')
     rect(-49,333,98,7,red);path('M-49 342H49L94 475H-94Z','#ff404044')
     for(let j=0;j<2;j++)rect(-46+90*j,0,5,285,ink)
    })
    panel(900,110,462,'SORTATION    /    OUTBOUND',white)
    for(let t of targets)if(t.stack!=null)at(t.home-2960,642,()=>suitcase(t.stack))
    brushed(2010,0,60,215);rect(2008,209,62,8,gold)
   }))
   threshold(2880,6,z.gate,false,'SORTATION')
  })
 }
 if(cam+1440<feed)return
 clipArea(feed,flaps,()=>{
  for(let i=0;i<32;i++){
   let u=i<23?feed+i*200:ramp+(i-23)*200
   if(u<cam-210||u>cam+1440)continue
   at(u,534+shift-beltRise(u),()=>{
    const angled=u>=ramp
    if(angled)c.transform(1,-.46,0,1,0,0)
    rect(0,-1090,204,2100,angled?'#1c2130':'#202c42')
    rect(3,-920,193,856,'#354456')
    for(let j=0;j<3;j++){rect(0,-444+j*40,205,30,ink);rect(0,-439+j*40,205,16,j===1?'#96523a':'#607589')}
    rect(0,-780,18,1080,ink);rect(3,-780,9,1080,'#586575')
    path('M18 -18L199 -275',null,'#172336',17)
    if(angled){
     rect(0,-950,205,586,'#111827');rect(0,-370,204,26,'#506075')
     fixture(75,-336,65,i%2?gold:red)
     at(100,-215,()=>{
      c.transform(1,.46,0,1,0,0);c.rotate(-Math.atan(.46))
      path('M-33 0H32M7 -24L32 0L7 24',null,gold,8)
     })
    }else if(i%2)fixture(108,-396,124,'#a6e5ff')
   })
  }
  for(let t of targets)if(beltEnemy(t)&&t.home>cam-220&&t.home<cam+1650)at(t.home,(t.launch||t.base)+shift,()=>{
   for(let d of [-1,1]){rect(121*d,-520,6,520,ink);rect(121*d,-520,2,520,'#788193')}
   rect(-153,0,306,30,ink);rect(-152,0,304,6,gold)
   for(let j=0;j<17;j++)rect(-147+j*17,10,8,12,'#708292')
   for(let d of [-1,1])path('M'+d*144+' 0V-92H0',null,'#c49a41',5)
  })
 })
 if(cam+1440>flaps)at(0,shift-beltRise(flaps),claimHall)
 clipArea(feed,unload,()=>{
  for(let u=feed;u<unload;u+=40){
   if(u<cam-48||u>cam+1450)continue
   at(u,534+shift-beltRise(u),()=>{
    c.transform(1,(beltRise(u)-beltRise(u+40))/40,0,1,0,0)
    rect(0,0,42,108,ink);rect(0,10,42,86,'#405166')
    rect(0,1,42,6,'#98b1bf');rect(0,89,42,6,gold)
    c.transform(1,(beltRise(u+40)-beltRise(u))/40,0,1,0,0)
    c.translate(0,(beltRise(u)-beltRise(u+40))/2)
    dot(20,49,17,ink);dot(20,49,11,'#6a7889')
    dot(20+6*Math.sin(z.travel/14),49-6*Math.cos(z.travel/14),4,white)
   })
  }
  rideCover((u,i)=>at(u,beltTop(u),()=>{
   if(u>ramp&&u<flaps)c.rotate(-Math.atan(.46))
   suitcase(i,101)
  }))
 })
}
function claimFloor(){
 rect(flaps,622,naveWidth-flaps,1220,'#77788a')
 const start=flaps+Math.max(0,Math.floor((cam-flaps)/256))*256
 for(let u=start;u<cam+1440;u+=256){
  rect(u,622,128,87,'#828291');rect(u+128,622,128,87,'#717489')
  rect(u+3,624,124,83,'#8d8c961e')
  floorGrain(u,622,256,87,true)
  rect(u,622,256,87,'#71758744')
 }
 rect(flaps,694,naveWidth-flaps,170,grad(694,826,'#e3dac8','#bdb6ae','#9998a4'))
 rect(flaps,694,naveWidth-flaps,7,'#65616b')
 for(let a=flaps;a<naveWidth+50;a+=177){
  path('M'+a+' 699l-48 110',null,'#747079',6)
  path('M'+(a+43)+' 707h75l-30 5h-62Z','#fff8df94')
 }
}
const claims=[12720,14470,16220],claimSpeed=86
// Two straights joined by semicircles. Depth 1 is nearest the player.
function claimItem(i,j){
 const arc=Math.PI*105,half=720+arc
 const distance=(belt.claimTime[i]*claimSpeed+j*half/6+2*half-110)% (2*half)
 const side=distance<half?1:-1,d=distance%half
 const turn=Math.max(0,d-720)/105
 const u=side*(Math.min(d,720)-360+105*Math.sin(turn))
 const depth=side*Math.cos(turn)
 return {u,v:509+49*depth,depth,turn:side*Math.sin(turn)}
}
function strikeCarousel(px,py){
 for(let i of [1,2]){
  if(belt.taken[i])continue
  const {u,v,depth}=claimItem(i,0),cx=claims[i]+u
  if(depth<.4||Math.abs(cx-x)>144||Math.abs(cx-px)>76||Math.abs(v-30-py)>90)continue
  if(i===1){
   if(hp>=100){announcePickup('HEALTH FULL');return}
   const heal=Math.min(50,100-hp)
   hp+=heal;announcePickup('+'+heal+' HEALTH')
  }else{grenades+=2;announcePickup('+2 GRENADES')}
  belt.taken[i]=true;burst(cx,v-30,gold,16);sound('rack');hitStop=.02
 }
}
function drawClaimItems(i){
 for(let j=0;j<12;j++){
  const crate=i>0&&j===0
  if(crate&&belt.taken[i])continue
  const {u,v,depth,turn}=claimItem(i,j)
  if(depth<0&&Math.abs(u)<350)continue
  at(u,v,()=>{
   const scale=.68+.1*depth
   c.scale(scale*(1.09-.59*Math.abs(turn)),scale)
   rect(-53,-4,106,8,'#15112688')
   c.rotate(turn*.12)
   if(!crate){suitcase(i+j);return}
   rect(-52,-77,104,77,ink);rect(-47,-71,94,66,'#306369')
   for(let k of [-41,32])rect(k,-67,9,61,'#8bb4ac')
   rect(-48,-72,96,11,'#74c9b6');rect(-9,-68,18,12,gold)
   rect(-27,-54,54,43,ink)
   if(i===1){rect(-16,-38,32,11,white);rect(-5,-49,11,32,white)}
   else at(0,-32,()=>{c.scale(1.3,1.3);grenadePair()})
  })

 }
}
function baggageCarousel(i){
 // Foreshortened stainless slats wrap around the raised central island.
 const shell='M-513 531Q-511 438 -407 426H407Q511 438 513 531V554Q503 592 404 595H-404Q-503 592 -513 554Z'
 path('M-508 547H508V581Q492 629 392 632H-392Q-492 629 -508 581Z','#1c1d29',ink,5)
 path('M-514 526H514V568Q504 617 404 619H-404Q-504 617 -514 568Z',grad(530,619,'#555660','#dfdcd3','#85838a'),ink,4)
 path(shell,grad(442,596,'#53515b','#a7a5a9','#eae6d9','#817e81'),'#484853',4)
 c.save();c.clip(new Path2D(shell))
 for(let k=-17;k<17;k++){
  const top=k*29+belt.claimTime[i]*claimSpeed/1.26%29,base=top*1.26
  path('M'+top+' 426L'+base+' 598',null,'#444550',3)
  path('M'+(top+3)+' 426L'+(base+3)+' 598',null,'#fff9e7a6',2)
 }
 for(let k=-2;k<=2;k++)path('M'+(k*222)+' 440h54l-115 169h-75Z','#fffde537')
 c.restore()
 drawClaimItems(i)
 rect(-412,346,824,116,'#272736')
 rect(-412,402,824,60,ink);rect(-409,407,818,51,grad(407,458,'#e3dfd6','#797a81','#bab8b2'))
 rect(-399,397,798,10,'#393b46')
 for(let j=0;j<21;j++)rect(-390+j*37,352,33,44,'#353744')
 rect(-394,346,785,8,'#9e9ca1')
 rect(-46,423,92,7,'#a93233')
 const {u,depth}=claimItem(i,0)
 if(i&&!belt.taken[i]&&depth>=.4&&Math.abs(claims[i]+u-x)<144){
  rect(u-81,370,162,25,ink);label('SPACE  OPEN',u,388,16,gold,'center')
 }
 for(let d of [-1,1])rect(d*90-3,103,6,92,'#35353c')
 rect(-157,174,314,109,ink);rect(-150,181,300,95,'#163882')
 rect(-150,181,300,23,'#2954a4')
 label('Arriving flights',-140,198,14,white)
 label(['Chicago - O’Hare','Las Vegas','New York - JFK'][i],-140,231,22,white)
 label(['UA 714','WN 305','DL 612'][i],-140,261,18,white)
 label('Arrived',140,261,15,'#9ee5eb','right')
 rect(-116,282,232,60,ink);rect(-112,285,224,52,'#ffbf26')
 label('Claim',-51,319,19,ink,'center');label(String(i+14),44,325,40,ink,'center')
}
function claimHall(){
 clipArea(flaps,naveWidth,()=>{
  rect(flaps,0,naveWidth-flaps,642,grad(0,642,'#797582','#d1cfc9','#83838e'))
  rect(flaps,0,naveWidth-flaps,150,grad(0,150,'#a39e9c','#e6dfcf','#99979b'))
  for(let j=0;flaps+j*130<naveWidth;j++){
   const u=flaps+j*130
   rect(u,0,2,150,'#6a6976');rect(u,148,130,8,'#464553')
   rect(u,71,130,2,'#898591')
   if(j%2===0)fixture(u+122,100,210,'#fffce7')

  }
  for(const u of [13595,15345]){
   brushed(u-65,155,130,472)
   rect(u-67,582,134,42,'#555664');rect(u-67,582,134,4,'#bfbcb8')
  }
  claimFloor()
  for(let i=0;i<3;i++)if(Math.abs(cam+720-(claims[i]))<1280)at(claims[i],0,()=>baggageCarousel(i))
  for(let [u,a,b] of [[13595,'↑  All Gates','↑  South Security'],[15345,'→  Ground Transportation','→  Train to City'],[naveWidth-410,'→  Train to City','→  A Line  /  Denver']])at(u,0,()=>{
   for(let d of [-1,1])rect(d*131,0,4,171,'#424151')
   rect(-198,167,396,102,ink);rect(-194,171,388,49,'#ffc32e');rect(-194,220,388,45,'#30333c')
   label(a,-179,204,22,ink);label(b,-179,250,20,white)
  })
  rect(flaps,0,70,540,ink)
  for(let j=0;j<5;j++)rect(flaps+j*16,200,13,298-j*13,'#404757')
 })
}
