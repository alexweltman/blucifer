function lastCallArt(){
 const t=radioStart===null?0:clock-radioStart
 rect(15500,520,1440,122,grad(520,642,'#655564','#c19888'))
 for(let j=0;j<12;j++)path('M'+(15500+j*120)+' 522l-42 120',null,'#765963',2)
 for(let i=0;i<4;i++)rect(15500,520+i*9,1440,2,'#49364566')
 // Abandoned transport with broken windshield and open door.
 at(16385,565,()=>{
  c.rotate(.045)
  for(let i=0;i<13;i++){
   let f=(time*.28+i/13)%1
   c.globalAlpha=.46*(1-f)
   dot(-153-f*94+Math.sin(i*33+f*5)*18,-96-f*325,18+f*42,'#372d39')
  }
  c.globalAlpha=1
  rect(-193,-35,375,34,ink)
  for(let d of [-1,1]){
   dot(d*120,-24,42,ink);dot(d*120,-24,24,'#595b49');dot(d*120,-24,12,'#282837')
  }
  path('M-209 -40L-181 -89L-97 -99L-54 -158H143L180 -92V-42H166Q119 -105 76 -42H-76Q-122 -111 -164 -40Z','#656b4e',ink,6)
  path('M-85 -97L-49 -149H31V-97ZM44 -97V-149H134L158 -97Z','#1e2735',ink,4)
  path('M-67 -116L-40 -124L-43 -144L-31 -130L-15 -139L-31 -119L-10 -108',null,'#9aadb0',3)
  rect(-69,-96,103,61,ink);rect(87,-166,63,10,ink);rect(143,-239,4,75,ink)
  path('M-71 -126L-36 -97V-8L-82 -51Z','#929266',ink,5)
  path('M-75 -105L-42 -89V-62L-76 -85Z',ink)
  label('CO NG',42,-62,18,white)
  for(let j=0;j<7;j++)dot(54+j*17,-83+j*5%24,4,ink)
 })
 for(let u of [15747,16457,16805])at(u,616,()=>{
  path('M-101 0V-23L-88 -40V-85H-37L-29 -72L-11 -83H87V-38L99 -18V0Z','#88828a',ink,4)
  rect(-85,-65,169,26,ink)
  for(let i=0;i<5;i++)at(-84+32*i,-64,()=>path('M0 24L14 0H30L16 24Z',gold))
  for(let j=0;j<6;j++)dot(-78+j*26,-27+j*11%18,4,ink)
 })
 for(let [u,d] of [[15608,1],[15950,-1],[16322,1]])at(u,641,()=>fallenGuard(d,u===15608,u===16322))
 at(16506,632,()=>{c.rotate(.13);gun(1)})
 for(let i=0;i<14;i++)rect(16332+i*31,626+(17*i)%14,9,4,'#b68a51')
 at(16600,640,()=>{
  let f=clamp((t-firstShot)/.58,0,1)
  const olive='#7e8059',skin='#bb815e'
  at(0,0,()=>{
   c.translate(0,-40+11*f);c.rotate(-1.55*f*f);c.translate(0,40)
   at(0,-40,()=>{
    c.rotate(1.55*f*f);c.translate(0,40-11*f)
    for(let d of ['M0 '+(-39+11*f)+'L'+(-18+54*f)+' -10H'+(-52+114*f),'M3 '+(-42+11*f)+'L40 '+(-49+25*f)+'L44 -9H62']){
    path(d,null,ink,23);path(d,null,olive,15)
   }
   rect(36,-12,33,13,ink);rect(-62+114*f,-22,17,22,ink)
   })
   c.rotate(.07+.027*Math.sin(time*5))
   path('M-22 -37L-27 -89L-15 -101H14L23 -91L17 -38Z',olive,ink,4)
   rect(-17,-90,33,42,'#434b38');rect(-24,-49,46,11,ink)
   for(let j=0;j<3;j++)rect(j*12-19,-69,10,17,'#99916a')
   path('M-15 -119H17L23 -106L17 -95H-6Z',skin,ink,3)
   path('M-24 -112Q-26 -147 3 -144Q22 -144 24 -121H32V-116H-7L-12 -107Z',olive,ink,4)
   rect(-17,-131,14,8,'#444c36');rect(8,-114,9,4,ink)
   path('M-17 -87L-30 -62L-4 -54M15 -85L30 -65L33 -94',null,ink,21)
   path('M-17 -87L-30 -62L-4 -54M15 -85L30 -65L33 -94',null,olive,14)
   rect(-28,-87,14,9,'#ded9b6');rect(-14,-60,18,13,'#862e36')
   dot(33,-96,9,skin)
  })
  at(39+62*f,-103+96*f*f,()=>{
   c.rotate(1.55*f);rect(-8,-14,16,32,ink);rect(3,-41,3,29,ink);rect(-5,-10,9,4,red)
  })
 })
 for(let [i,g] of gunmen.entries()){
  if(t<3.35+i*.95)continue
  at(g.x,642,()=>{
   const scale=.69+.31*clamp((t-3.35-i*.95)/.9,0,1)
   c.scale(scale,scale);c.translate(-g.x,-642);guard(g)
  })
  if(g.flash>0){const m=enemyMuzzle(g);path('M'+m.x+' '+m.y+'L16601 558',null,gold,3)}
 }
}

function cityWalk(){
 if(x>=guardCheckpointX)reachCheckpoint(29)
 if(cam+1440>=16548&&radioStart===null)beginCall()
 if(!bridgeRaid&&x>=13800){
  bridgeRaid=true
  for(let i=0;i<5;i++){
   const t=newFoe([13880+i*305,'drone'],i)
   t.raid=true;t.y=-65;t.phase=i*1.8;t.next=.75+.27*(i%3)
   targets.push(t)
  }
 }
 if(x<5150)x=Math.min(x,5010)
 else x=Math.max(x,5200)
 if(gift&&x>=10900)reachCheckpoint(28)
 if(!gift&&x>10450){x=10450;v=0}
}
function cityUI(){
 if(room===11)jailUI()
 if(room>=9)parkUI()
 if(intro>0)panel(720,32,550,'03   /   MILE HIGH     •     5:47 AM',white)
 if(!gift&&Math.abs(x-10200)<260)panel(720,98,560,'[E]  Heed the Prayers of the Faithful',gold)

 if(gift){
  rect(24,197,257,59,ink)
  for(let j=0;j<5;j++)at(49+j*50,212,()=>{
   path('M-14 -11L0 -15L14 -11V-2Q13 10 0 16Q-13 10 -14 -2Z',j<shields?'#236493':'#202638',j<shields?cyan:'#596379',2)
   if(j<shields)path('M0 -11L10 -8V-2Q10 6 0 12Z',ward?white:cyan)
  })
  label(!shields?'RECHARGE  '+Math.ceil(cool)+' s':ward?'SHIELD ACTIVE':'F / ;   BEELZEBUB',152,247,16,gold,'center')
  rect(29,251,247*(1-cool/(shields?.8:8)),3,cyan)
 }
 if(room===8&&!hallExit&&Math.abs(x-4930)<162&&ground)panel(720,98,370,'[E / ENTER]   Exit station',gold)
 if(room===8&&atHomePlate())panel(720,662,520,gateClear()?'[E / ENTER]   Enter Coors Field':'Take down the two agents',white)
}
