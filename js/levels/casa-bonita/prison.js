// Level 4 — the holding block and the old mine.
const boWarning=typeof Audio==='function'?new Audio('audio/voiceovers/save-bo.mp3'):null
const releaseX=880,releaseY=360,mineGate=4370
let jail
function jailStart(save){
 resetThunder()
 roomEntry(11)
 jail={grenadeCrates:[{x:10930,base:642,frags:3},{x:19150,base:crest,frags:3}],fade:1,releaseAge:null,open:0,shutter:0,call:-1}
 hp=100;bag=[];slot=grenades=ward=cool=knockdown=dodgeTime=intro=hallExit=0
 mag.fill(0);ammo.fill(0);gift=true;shields=5;charge=capacity
 x=380;mouse={x:710,y:480}
 loot.push({x:5400,i:2,t:0})
 if(save)reachCheckpoint(41)
}
const panelGreen=.64,gateStart=1.12
function jailEye(r){
 if(jail.releaseAge!==null)return
 const dx=releaseX-r.ox,dy=releaseY-r.oy
 if(dx*r.u+dy*r.v<0||Math.abs(dx*r.v-dy*r.u)>54)return
 jail.releaseAge=0
 sound('spark')
 for(let i=0;i<32;i++){
  const angle=Math.random()*Math.PI*2,speed=130+Math.random()*265
  fx.push({x:releaseX,y:releaseY,u:speed*Math.cos(angle),v:speed*Math.sin(angle)-110,
   spark:true,t:.16+Math.random()*.42,f:[gold,cyan,white][i%3]})
 }
 // Cut the beam short so the release indicator is visible.
 r.age=windup+beamDuration-.16
}
function jailGuard(t,dt){
 if(jail.open<.85)return
 t.alert=true;t.dir=Math.sign(x-t.x)||-1
 t.stun=Math.max(0,t.stun-dt)
 if(t.stun)return
 const dist=Math.abs(t.x-x)
 if(dist>79){
  t.x+=t.dir*dt*315;t.stride=22*Math.sin(time*19);t.a=.55
  t.next=.75
 }else{
  t.stride=0;t.a=.05;t.next-=dt
  if(t.next<=0){t.next=1.15;sound('swing');if(Math.abs(y-642)<96){sound('thump');wound(13)}}
 }
}
function jailWalk(dt){
 const guard=targets[0]
 if(jail.releaseAge===null){
  if(!ray)charge=Math.min(capacity,charge+dt*capacity/1.5)
 }else if(jail.open<1){
  const before=jail.releaseAge
  jail.releaseAge+=dt
  if(before<panelGreen&&jail.releaseAge>=panelGreen)sound('chime',.55)
  if(before<gateStart&&jail.releaseAge>=gateStart)sound('doors',.75)
  jail.open=clamp((jail.releaseAge-gateStart)*1.25,0,1)
 }
 if(jail.shutter)jail.shutter=Math.min(1,jail.shutter+dt*.84)
 if(guard.h>0)x=Math.min(x,742,guard.x-65)
 if(jail.shutter<1)x=Math.min(x,mineGate-65)
 if(x>3170&&ground&&jail.call<0){jail.call=0;release();v=0}
 for(const crate of jail.grenadeCrates){
  if(crate.frags&&Math.abs(x-crate.x)<60&&Math.abs(y-crate.base)<62)collectFrags(crate)
 }
 mineWalk(dt)
 if(x>10000&&(!jail.inCave||x<23500))casaWalk(dt)
 if(jail.inCave)caveWalk(dt)
 if(!jail.inCave)x=Math.min(x,23145)
 else if(jail.entering){
  if(x>=23260)jail.entering=false
 }else if(x<22980)jail.inCave=false
 cam=clamp(x-510,0,mineGate-1440+(naveWidth-mineGate)*jail.shutter)
 if(jail.inCave&&jail.lower)cam=Math.min(cam,shrineX-750)
}
function jailDialogue(){
 return route==='below'&&room===11&&jail.call>=0&&jail.call<6.922
}
function jailUI(){
 thunderUI()
 if(jail.inCave)caveUI()
 if(atSkull())panel(720,669,400,'[E]   Enter cave',gold)
 if(!bag.length&&nearby())panel(720,669,370,'[E]   Take handgun',gold)
 else if(!jail.shutter&&x>mineGate-245)panel(720,669,390,'[E]   Raise the gate',gold)
 if(jailDialogue()){
  const p=jail.call
  panel(720,106,820,p<2.5?'Blucifer! You gotta get out of here, man!':p<5.1?'They got Bo. You gotta save him, man!':'They got him at Mile High Stadium!',white,24)
 }
}
function halo(u,b,r,color){
 const g=c.createRadialGradient(u,b,0,u,b,r)
 g.addColorStop(0,color);g.addColorStop(1,'transparent')
 rect(u-r,b-r,2*r,2*r,g)
}
function detainee(j,player,running=false,escort=null){
 const id=player?4+j%3:j,call=id===5&&jailDialogue()
 const skin=['#b67753','#85503b','#efb382','#d4a07a','#9e5a39','#75412e','#d79260'][id]
 const hair=['#312133','#211d28','#a64529','#cad0cb','#251b25','#241d2a','#532e24'][id]
 const cloth=player?'#f05a20':['#52668a','#353951','#8c374f','#3d4959'][j]
 const pant=player?'#dddfe8':'#23293d',woman=id===0||id===2,sit=escort===null&&(id===1||id===6)
 const phase=time*(1.65+.09*id)+id*2.7,b=Math.sin(phase),look=Math.sin(phase*.47)
 const hip=sit?-49:-82,spread=[17,35,12,20,29,31,45][id]
 function limb(d,color,w){
  path(d,null,ink,w+5);path(d,null,color,w)
 }
 c.lineCap=c.lineJoin='round'
 ellipse(0,-2,63,7,'#080c1c88')
 if(sit){rect(-69,-52,138,12,'#82604a');rect(-63,-40,9,40,ink);rect(55,-40,9,40,ink)}
 for(const d of [-1,1]){
  const stride=Math.sin(time*17)*d
  const marching=escort!==null
  const foot=marching?d*(15+21*Math.sin(escort)):running?stride*45: d*spread,knee=running?foot*.7+17:foot*(sit?1.35:.72)
  const lift=marching&&escort===0?0:marching?Math.max(0,d*Math.cos(escort))*15:running?Math.max(0,-d*Math.cos(time*17))*27:0
  limb('M'+d*12+' '+hip+'L'+knee+' '+((sit?-56:-49)-lift*.6)+'L'+foot+' '+(-12-lift),pant,player?24:18)
  if(player)limb('M'+knee+' '+(-43-lift*.6)+'L'+foot+' '+(-14-lift),'#172c51',17)
  at(foot,-3-lift,()=>{
   c.scale(d,1);path('M-10 0V-13H9L25 -6V0Z',ink)
   rect(-8,-3,31,3,player?white:'#6c6470')
  })
 }
 c.translate(0,hip+(running?-6*Math.abs(Math.sin(time*17)):2*b))
 c.rotate(running?.24:[-.06,.14,.07,-.09,.03,-.05,-.14][id]+.023*b)
 const wide=player?42:29
 if(woman)path('M-24 -108Q-1 -139 21 -105L33 -61L-37 -57Z',hair,ink,4)
 rect(-11,-91,22,30,skin)
 if(player){
  path('M-54 -61L-41 -76L-17 -80L0 -68L17 -80L41 -76L54 -61L33 -25L31 4H-31L-33 -25Z',cloth,ink,4)
  path('M-19 -79L0 -65L19 -79M-35 -8H35',null,'#132749',6)
  path('M-39 -62L-25 -44L-29 -13L-35 -22ZM38 -55L24 -20L34 -29Z','#bc3516')
  label('DENVER',0,-48,12,white,'center')
  label(escort!==null?['68','33','87','72'][j]:['14','82','77'][j],0,-14,36,white,'center')
 }else{
  path('M-32 -55L-27 -68L-9 -73H9L27 -68L32 -55L23 -24L31 13H-31L-23 -24Z',cloth,ink,4)
  path('M-14 -71L0 -27L14 -71Z','#efe4d5')
  if(!woman)path('M-5 -68H5L3 -62L6 -39L0 -26L-6 -39L-3 -62Z',j===1?'#bc3945':'#2d7890')
  path('M-14 -71L-20 -56L-12 -53L-16 -48L0 -23L17 -49L12 -54L21 -57L14 -71',null,'#171e35',3)
  rect(10,-26,13,3,ink);dot(0,-13,2,gold);dot(0,1,2,gold);dot(19,-53,3,gold)
 }
 at(0,player?-95:-91,()=>{
  c.rotate((sit?.22:id===3?-.13:0)+look*.1)
  c.scale(escort!==null?-1:running?1:id===2||id===3||id===5||id===6?-1:1,1)
  path('M-19 -16L-9 -25L14 -22L21 -10L20 0L26 6L20 8L17 21L4 24L-16 13Z',skin,ink,3)
  path('M-18 -8L-3 -13L-7 6L3 22L-16 13Z','#33162c44')
  if(id===4||id===6||id===1)path('M-16 -3L-3 9L14 12L20 8L17 23L4 27L-14 15Z',hair)
  if(id===4)for(let k=0;k<6;k++)dot(-19+k*6,-18-Math.sin(k*.6)*7,8,hair)
  else path(woman?'M-23 11Q-34 -36 2 -31Q22 -31 24 -10L5 -19L-10 -6L-15 15Z':'M-21 4L-24 -19L-10 -29L21 -25L25 -14L0 -16L-10 -7L-12 5Z',hair,ink,2)
  if(!player&&j===0)dot(-19,-27,13,hair)
  dot(-13,4,5,skin);if(woman)dot(-13,10,3,gold)
  path('M3 -7L16 -4',null,ink,3)
  if(b<.975){rect(6,-2,10,4,white);rect(11,-2,5,5,ink)}
  if(id===1||id===3)path('M-12 -2H20L17 6H4L2 -2',null,ink,2)
  if(running)ellipse(12,14,5,6,ink)
  else if(call)ellipse(12,14,7,4+3*Math.sin(time*26),ink)
  else path('M8 15L15 13L18 14',null,ink,2)
 })
 // Each pair describes the elbow and hand relative to the waist.
 const poses=[
  [[-39,-20,14,-35],[38,-27,-17,-40]],
  [[-43,-7,-10,-80+b*3],[43,-7,33,22]],
  [[-42,-21,-23,-8],[45,-42,36+6*b,-70+7*look]],
  [[-38,-26,-4,-14],[40,-30,0,-18+4*b]],
  [[-58,-24,-30,-6],[57,-28,34,-9]],
  call?[[-73,-56,-104,-79+b*12],[64,-41,68,-88+9*b]]:[[-55,-24,-20,-8],[58,-41,52,-73+b*5]],
  [[-59,-4,-27,12],[55,-5,17,10+4*b]]
 ]
 if(escort!==null)poses[id]=[[-61,-33,-8,-14],[55,-32,8,-14]]
 if(running)poses[id]=[-1,1].map(d=>{
  const swing=-d*Math.sin(time*17)
  return [34*swing-6,-20-10*swing,48*swing+19,-33-34*swing]
 })
 poses[id].forEach(([ex,ey,hx,hy],k)=>{
  const sx=k?wide:-wide,sy=player?-57:-52
  limb('M'+sx+' '+sy+'L'+ex+' '+ey+'L'+hx+' '+hy,player?skin:cloth,player?19:15)
  if(player){
   const a=Math.atan2(ey-sy,ex-sx)
   at(sx,sy,()=>{c.rotate(a);rect(-9,-14,31,28,cloth);rect(13,-14,7,28,'#172c51');rect(10,-14,3,28,white)})
  }
  at(hx,hy,()=>{
   c.rotate(Math.atan2(hy-ey,hx-ex))
   rect(-12,-8,6,16,white);ellipse(2,0,11,9,ink);ellipse(2,0,9,7,player?'#e8eef9':skin)
   if(call&&!k)rect(5,-7,21,5,white)
  })
 })
}
function cell(u,j){
 at(u,0,()=>{
  rect(-384,141,768,461,ink);rect(-365,161,730,420,grad(161,581,'#090e18','#39464c'))
  rect(-365,535,730,46,'#555458')
  halo(0,288,312,'#c1d8bd33')
  fixture(0,158,166,'#b2ccbd')
  if(j===1)at(0,573,()=>{c.scale(.86,.86);pacingBear(137,true)})
  else for(let k=0;k<(j?3:4);k++)at((j?[-202,33,204]:[-256,-99,97,259])[k],573,()=>{c.scale(1.07,1.07);detainee(k,j===2)})
  for(let i=-6;i<=6;i++){
   const bar=i*56
   rect(bar-5,166,10,411,'#0d1721');rect(bar-5,166,2,411,'#708086')
  }
  rect(-365,263,730,11,ink);rect(-365,265,730,2,'#6b737b')
  rect(-50,112,100,37,ink);label('0'+(j+2),0,140,24,'#a2b0ae','center')
 })
}
function jailArt(){
 if(cam<mineGate){
  rect(0,0,mineGate,810,grad(0,642,'#060912','#26323b','#182629'))
  for(let j=0;j<11;j++)for(let i=0;i<29;i++){
   const u=i*160-80*(j%2),b=55+j*55
   if(u<cam-170||u>cam+1440)continue
   rect(u,b,158,53,['#46595444','#6b71652c','#283a4266'][(i*7+j*j)%3])
   if((i+j)%4===0)path('M'+u+' '+b+'l36 17l-11 12l19 24',null,'#101923',3)
  }
  if(cam<740){
   for(let j=0;j<96;j++){
    const u=(j*137)%702,b=582-(j*29)%77
    ellipse(u,b,7+j%19,5+j%9,'#41503636')
   }
   path('M620 84V176Q620 198 640 198H662V229',null,'#384445',17)
   path('M617 84V176Q617 201 640 201H659V229',null,'#737568',4)
  }
  rect(0,642,mineGate,168,grad(642,761,'#394648','#18232e','#10121f'))
  rect(0,642,mineGate,5,'#748081')
  rect(0,652,mineGate,3,ink)
  for(let u=0;u<mineGate;u+=184)rect(u,647,3,106,'#10152188')
  for(let i=0;i<64;i++){
   const u=i*69
   if(u<cam-120||u>cam+1510)continue
   rect(u,58,15+i%5*7,110+i*89%370,'#0d201c45')
   const stain=665+(i*37+i*i*13)%62
   ellipse(u,stain,12+i*11%39,4,'#080e1655')
   rect(u-8,stain-1,16,2,'#77969644')
  }
  for(let j=0;j<3;j++)if(Math.abs(cam+720-1760-900*j)<1110)cell(1760+j*900,j)
  if(cam<1370){
   rect(0,0,1370,62,ink);rect(0,78,1370,25,'#111b23');rect(0,80,1370,5,'#54626a')
   rect(0,0,768,642,'#030a12aa')
   path('M315 191L20 642H710L397 191Z','#fff4a312')
   halo(360,253,398,'#ffe5a13a')
   rect(352,0,8,180,ink);fixture(358,184,88,'#ffedbb')
   path('M306 184L331 153H385L412 184Z','#31383b',ink,4)
   rect(38,548,244,27,ink);rect(50,523,221,24,'#596458');rect(60,504,78,18,'#868775')
   for(let u of [50,251])rect(u,575,13,67,ink)
   for(let i=0;i<19;i++)rect(104+i*10,346+i%4*2,3,27,'#b4ad8b77')
   for(let i=0;i<4;i++)path('M'+(100+i*50)+' 371l42 -20',null,'#aaa38488',3)
   for(let u of [190,662]){
    const p=(time*.66+u*.37)%1
    dot(u,641-(u===662?412:538)*(1-p*p),3,'#abcbd1');ellipse(u,641,5+24*p,2,'#98c3c766')
   }
   rect(740,0,73,270,ink)
   at(740,260-jail.open*407,()=>{
    for(let i=0;i<4;i++){rect(i*21,0,11,382,ink);rect(i*21,0,3,382,'#87979b')}
    for(let h of [0,169,354])rect(-5,h,87,28,ink)
   })
   path('M778 210H880V310',null,ink,12)
   const unlocked=jail.releaseAge>=panelGreen,col=unlocked?'#48ff80':red
   rect(833,307,94,106,ink);rect(839,313,82,94,'#53606a')
   rect(846,320,68,80,ink);halo(880,360,75,col+'55')
   dot(880,360,25,col);dot(880,360,17,unlocked?'#123c28':'#4e1822');dot(880,360,10,col)
   label('RELEASE',880,297,18,white,'center')
  }
 }
 if(cam<11000&&cam+1440>mineGate)clipArea(mineGate,11000,mineArt)
 if(cam+1440>11000&&cam<23600)casaArt()
 if(cam+1440>23500)caveArt()
 if(Math.abs(cam+720-mineGate)<810)at(mineGate,0,()=>{
  rect(-46,0,92,321,ink)
  at(-30,302-jail.shutter*350,()=>{
   rect(0,0,60,340,ink)
   for(let i=0;i<12;i++){rect(4,i*28,52,24,'#58606a');rect(4,i*28,52,5,'#88867e')}
   rect(0,318,60,18,gold)
  })
  fixture(0,291,84,jail.shutter?cyan:red)
 })
}
