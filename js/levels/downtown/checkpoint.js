// Collision volumes share the painted bumper and roof offsets.
let streetCover=[]
function coverParts(){
 if(inCasa())return cartCover
 return route==='below'&&room===8?streetCover:boxes.map(b=>[b,b+124,538])
}
let shields=5
let bridgeRaid=false,hallExit=0,gift=false,ward=0,cool=0,ripple=0,intro=0
const escapes=[[6490,469],[6770,286],[8610,469],[8890,286]]
const guardCheckpointX=15200
function cityStart(id,campaign=false){
 roomEntry(8)
 streetCover=boxes.flatMap(b=>b<5150?[[b,b+124,538]]:[[b-86,b+195,572],[b-12,b+106,535]])
 radioStart=null;gunmen=[];bridgeRaid=id===29;hallExit=0;gift=id>=27;intro=id===25?4:0;shields=5;ward=cool=ripple=0
 x=id===25?508:id===26?5870:id===28?10900:id===29?guardCheckpointX:10200;cam=id===26?5150:Math.max(0,x-550)
 if(id===29)y=bridgeFloor(x)
 if(id===25){for(const id of bag)ammo[id]=Math.max(ammo[id],guns[id][1]*2);loot.push({x:2260,i:2,t:0});sound('rail',.75,'brakeTrain')}
 else targets=targets.filter(t=>t.home>x)
 hp=100
 if(campaign)reachCheckpoint(25)
}
function cityZone(u){return u<1840?0:u<5150?1:u<9500?2:u<10900?3:4}
function safeCity(u){return cityZone(u)===3}
// Charlie Six's transmission starts with 270 ms of radio squelch.
const firstShot=7.24,callEnd=8.06
let callCamera=0,gunmen=[]
function inLastCall(){
 return route==='below'&&room===8&&radioStart!==null&&gunmen.length>0
}
function beginCall(){
 radioStart=clock;callCamera=cam
 release();v=0;shots=[];blast=[];fx=[];ray=null;hurt=0;flash=0
 gunmen=[16909,17065].map((u,i)=>newFoe([u,'agent'],i))
}
function callTick(dt){
 const t=clock-radioStart
 time+=dt
 // Finish the approach while Charlie Six is already on the radio.
 const advance=Math.min(Math.max(0,16180-x),dt*355)
 x+=advance;v=advance/dt;walk+=advance*.033
 if(!ground){
  vy+=2440*dt;y+=vy*dt
  if(y>=642){ground=true;y=642;vy=0}
 }
 let p=clamp(t/2.1,0,1)
 cam=callCamera+(15930-callCamera)*p*p*(3-2*p)
 for(let [j,g] of gunmen.entries()){
  let walk=clamp((t-3.35-j*.95)/2.38,0,1)
  g.x=17216+(g.home-17216)*walk
  g.stride=walk<1?Math.sin(walk*24)*13:0
  g.alert=walk>.91;g.a=Math.atan2(21,g.x-16600)
  const round=Math.floor((t-firstShot-j*.065)/.14)
  if(round>=0&&round<3&&g.round!==round){
   g.round=round;g.flash=.072;sound(enemyWeapon(g))
  }
  g.flash=Math.max(0,g.flash-dt)
 }
 if(t>=callEnd){
  for(let g of gunmen){g.alert=true;g.next=.85;g.a=0;targets.push(g)}
  gunmen=[];release()
 }
}
function fallenGuard(dir,seated,bare){
 c.scale(dir,1)
 ellipse(0,-5,90,7,'#361e29aa');ellipse(-22,-4,48,4,'#702833')
 const cloth='#7e815a'
 function limb(line){path(line,null,ink,21);path(line,null,cloth,14)}
 function helmet(){path('M-24 0Q-20 -43 19 -20L24 -4H29V2Z',cloth,ink,4);rect(-10,-18,13,7,'#515439')}
 limb(seated?'M-9 -18L27 -41L62 -9':'M-4 -20L36 -14L69 -9')
 limb(seated?'M-11 -16L24 -10L53 -10':'M-9 -20L39 -25L68 -10')
 rect(51,-19,26,18,ink)
 at(-7,-17,()=>{
  c.rotate(seated?-.36:-1.47)
  path('M-20 0L-23 -52H22L18 0Z',cloth,ink,4)
  rect(-12,-49,31,38,'#464e38');rect(-18,-14,39,10,ink)
  for(let j=0;j<3;j++)rect(-12+j*11,-28,8,12,'#aa9e78')
  at(2,-65,()=>{
   c.rotate(.48);dot(0,0,18,ink);dot(1,1,14,'#be865e')
   if(!bare)helmet()
   else path('M-16 7Q-25 -22 10 -15L16 -6H-5L-10 8Z',ink)
   rect(6,3,8,2,ink)
  })
  limb('M-12 -45L-22 -16L9 -3');rect(-22,-45,13,7,white)
 })
 if(bare)at(108,-4,helmet)
 if(!seated&&!bare)at(118,-6,()=>{c.rotate(.13);gun(1)})
}
