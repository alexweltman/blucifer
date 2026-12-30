function dinoBody(step,silhouette=false,pose='rest',chained=true,bow=0,facing=-1,rise=0,horns=3,growth=0,wounds=0,flinch=0,hurt=0){
 const hide=silhouette?ink:flinch>.65?'#ff7166':'#73476e',shade=silhouette?ink:'#412d51',bone=silhouette?ink:'#f2d6a5'
 at(-86,-131,()=>{
  c.rotate(.48*rise)
  path('M19 -45Q-113 -36 -207 -98Q-132 29 -2 50Z',shade,ink,7)
 })
 function leg(u,k,col){
  if(rise&&u>0){
   // Swing from the shoulder, then fold the wrist back toward the chest.
   const beat=Math.sin(time*12+k)
   at(u,-109,()=>{
    c.rotate(-rise*(.94+.38*beat))
    path('M-34 -9Q-44 22 -25 62L24 63Q38 22 29 -8Z',col,ink,6)
    at(0,54,()=>{
     c.rotate(rise*(1.15+.36*Math.cos(time*12+k)))
     path('M-25 -5L-29 47Q0 65 31 49L24 -3Z',col,ink,6)
     for(let j=-1;j<=1;j++)ellipse(j*16,44,7,9,bone)
    })
   })
   return
  }
  const paw=pose==='windup'&&u===79?Math.sin(time*18):0
  const brace=u<0?.89*rise:0
  at(-114+(u+114)*Math.cos(brace)+Math.sin(step+k)*21+24*paw,(u+114)*Math.sin(brace)-Math.max(0,Math.cos(step+k))*21-25*Math.max(0,paw),()=>{
   c.rotate(brace*.56)
   path('M-36 -113L-24 -52L-32 -6Q-4 5 39 -5L27 -30L32 -113Z',col,ink,6)
   for(let j=0;j<3;j++)ellipse(-4+j*15,-10,7,8,bone)
  })
 }
 leg(-58,0,shade);leg(114,3.14,shade)
 ellipse(-6,-144,165,109,ink);ellipse(-6,-144,158,102,hide)
 if(!silhouette)path('M-155 -116Q-172 -166 -129 -199Q-111 -177 -106 -131L-116 -88Q-144 -89 -155 -116Z',pose==='stun'?'#bd7785':'#935878')
 path('M-110 -221Q-20 -276 100 -228L117 -88L80 -62L56 -86L33 -56L6 -79L-27 -54L-76 -71Z',silhouette?ink:'#ded1c6',ink,6)
 if(!silhouette){
  for(let i=0;i<9;i++)rect(-81+i*19,-213,2,127,'#866782')
  path('M-86 -211L-53 -163L-35 -132L-72 -98',null,'#b9abb4',7)
  at(-13,-138,()=>{c.scale(facing,1);label('01',0,0,73,'#432652','center')})
 }
 if(rise){
  c.save();c.globalAlpha=rise
  path('M-68 -88Q-25 -70 4 -91L29 -77L68 -96Q71 -60 26 -48Q-31 -32 -68 -55Z',flinch>.65?'#fff2db':flinch?'#ff6453':'#ce8e8b')
  path('M-26 -69Q3 -56 34 -73M-20 -55Q5 -47 21 -58',null,'#a46578',4)
  if(wounds)path('M-41 -76L-20 -67L-24 -61L-6 -45L-31 -57L-28 -64Z','#8d213b')
  if(wounds>1)path('M11 -83L37 -71L29 -66L43 -55L20 -64L26 -70Z','#8d213b')
  c.restore()
 }
 leg(-114,3.14,hide);leg(79,0,hide)
 at(129,-153+26*bow+(pose==='windup'?37:pose==='rush'?21:0),()=>{
  if(pose==='hurt'){
   // Hang the head for a beat, then shake twice before looking up.
   const sag=Math.min(1,hurt*6,(1-hurt)*5)
   const beat=clamp((hurt-.32)/.61,0,1)
   const shake=Math.sin(beat*4*Math.PI)*Math.sin(beat*Math.PI)
   c.translate(-10*sag+22*shake,39*sag)
   c.rotate(.39*sag+.33*shake)
  }
  if(pose==='regrow')c.rotate(.24*Math.sin(time*31))
  if(pose==='rage')c.translate(9*Math.sin(time*29),6*Math.cos(time*24))
  c.rotate(.06+.36*bow+(pose==='windup'?.15*Math.sin(time*16):pose==='rage'?.18*Math.sin(time*24):0))
  for(let i=0;i<9;i++)at(-18,-26,()=>{c.rotate(-1.96+i*.36);path('M-14 -78L0 -126L16 -78Z',bone,ink,5)})
  path('M19 58Q-109 70 -120 -37Q-109 -136 -37 -133Q54 -130 68 -61L64 19Z',hide,ink,8)
  path('M-28 45Q-72 33 -89 -29L-52 -16L-64 -94L-16 -61L2 -96L26 -39Z',shade)
  path('M-20 -50L36 -68L128 11L119 51L51 66L-10 34Z',hide,ink,6)
  function horn(index,x,y,shape){
   const size=horns>index?1:growth
   if(size<1)ellipse(x,y,13,9,shade,ink,3)
   if(size>0)at(x,y,()=>{
    c.scale(size,size)
    path(shape,pose==='rage'&&(wounds===2||horns===index+1)&&Math.sin(time*24)>0?gold:bone,ink,5)
   })
  }
  horn(1,6,-35,'M-18 -12L105 -84L18 12Z')
  horn(0,109,14,'M-15 -7L20 -49L14 6Z')
  horn(2,49,-36,'M-14 -13L106 -70L14 13Z')
  path('M11 -17L52 -4L31 9L14 5Z',ink)
  if(pose!=='hurt'||hurt>.84)dot(32,-1,7,silhouette?ink:'#ff4726')
  path('M86 15L129 24L111 59L91 44L44 46',shade,ink,6)
  dot(94,6,6,ink)
  if(!silhouette&&chained){rect(-19,36,62,17,ink);for(let k=0;k<4;k++)at(-16+k*15,44,()=>rect(0,-6,8,11,'#9aa4aa'))}
 })
}
function fieldLoadout(){
 // Retain the equipped weapon if the launcher wasn't picked up in the dugout.
 if(!bag.includes(4)){
  if(bag.length<2)bag.push(4)
  else bag[1-slot]=4
 }
 if(bag.length===1)bag.push(1)
 for(const id of bag){
  mag[id]=guns[id][1]
  ammo[id]=Math.max(ammo[id]||0,id===4?4:6*guns[id][1])
 }
}
function fieldCrates(t,dt){
 for(const crate of t.crates){
  crate.wait=Math.max(0,crate.wait-dt)
  if(!crate.wait&&Math.abs(x-crate.x)<76&&y>560&&ammo[4]<4){
   ammo[4]+=3;crate.wait=10;sound('rack');announcePickup('+3 ROCKETS')
  }
 }
}
function fieldScore(t){
 const strikes=t.enraged&&t.action==='leave'?3:3-t.h
 for(const crate of t.crates)at(crate.x,602,()=>{
  rect(-47,-37,94,68,ink);rect(-42,-32,84,58,'#555f3c')
  rect(-46,-32,92,9,crate.wait?'#333848':gold)
  at(0,1,()=>{
   c.rotate(-.94)
   const paint=crate.wait?'#848676':gold
   path('M0 -34Q11 -24 10 -9V9L17 22V27L7 22H-7L-17 27V22L-10 9V-9Q-11 -24 0 -34Z',paint,ink,3)
   rect(-8,-11,16,5,ink);rect(-4,25,8,7,paint)
  })
 })
 // Fixed ballpark linescore. Only the strike lamps respond to the fight.
 for(let u of [413,1027]){rect(u,191,24,125,ink);rect(u+5,191,5,125,'#51505f')}
 rect(345,27,750,217,ink);rect(352,34,736,203,'#324f49')
 rect(361,43,718,185,'#102b2a')
 label('C O O R S   F I E L D',720,71,24,white,'center')
 for(const h of [80,112,174])rect(368,h,704,2,'#839484')
 for(const u of [507,910])rect(u,80,2,95,'#839484')
 for(let j=0;j<12;j++){
  const u=j<9?531+j*44:943+(j-9)*49
  label(j<9?String(j+1):'RHE'[j-9],u,104,19,white,'center')
  for(let k=0;k<2;k++)label(['00010200 360','2000100  350'][k][j],u,137+k*29,23,gold,'center')
 }
 label('VISITORS',435,137,20,white,'center');label('ROCKIES',435,166,20,white,'center')
 for(const [u,name,n] of [[388,'BALL',3],[606,'STRIKE',3],[882,'OUT',2]]){
  label(name,u,210,21,white)
  for(let j=0;j<n;j++)at(u+name.length*14+26+j*34,202,()=>{
   dot(0,0,14,ink);dot(0,0,10,'#394941')
   if(name==='STRIKE'&&j<strikes){c.shadowBlur=16;c.shadowColor=red;dot(0,0,11,'#ff4933');dot(-3,-3,4,'#ffb49b')}
  })
 }
 if(t.action==='approach'&&x> -540)panel(720,668,470,'W / ↑   JUMP THE BARRIER',gold)

}
const chargeRecoilDuration=.48
function drawClone(t){
 if(['approach','wait','wave'].includes(t.action))return
 const leap=t.action==='enter'||t.action==='leave',lift=leap?300*Math.sin(Math.PI*t.next):0
 at(t.x,642,()=>{
  ellipse(0,0,230-lift*.32,16,'#16202b88')
  c.translate(0,-lift);c.scale(t.dir,1)
  if(t.fall){
   const p=t.fall
   c.translate(0,-128-135*Math.sin(Math.PI*p))
   c.rotate(-.89-(Math.PI-.89)*p)
   c.translate(0,128)
  }
  if(leap)c.rotate(.32*Math.cos(Math.PI*t.next))
  const stagger=t.action==='stagger',p=stagger?1-t.next/chargeRecoilDuration:0
  const lower=clamp((p-.48)/.52,0,1)
  if(stagger){
   // Rock back on the hind feet before the forefeet settle.
   c.translate(-110,0);c.rotate(-.105*Math.sin(Math.PI*Math.min(1,p/.72)));c.translate(110,0)
  }
  const flinch=t.action==='rear'&&t.bellyHit?clamp((t.next-lowerTime)/bellyRecoil,0,1):0
  const kick=flinch?Math.sin(Math.PI*Math.sqrt(1-flinch)):0
  const liftPhase=t.action==='rear'?clamp(Math.min((bellyTime-t.next)/riseTime,t.next/lowerTime),0,1):0
  const rise=liftPhase*liftPhase*(3-2*liftPhase)
  if(rise){
   c.translate(-114,0);c.rotate(-.89*rise-.21*kick);c.translate(114,0)
  }
  const stride=stagger?-p*2*Math.PI:t.action==='rush'?time*24:t.action==='back'?-time*13:leap?time*8:0
  dinoBody(stride,false,t.action,t.phase<3,t.action==='stun'?1:lower*lower*(3-2*lower),t.dir,rise,t.horns??3,t.action==='regrow'?clamp((1.15-t.next)/.95,0,1):0,t.enraged?3-t.h:0,flinch,t.action==='hurt'?1-t.next/hurtPause:0)
  if(t.action==='stun'){
   for(let i=0;i<4;i++){
    const a=time*5+i*Math.PI/2
    at(100+85*Math.cos(a),-302+18*Math.sin(a),()=>path('M0 -15L4 -5L16 -4L7 4L10 15L0 9L-10 15L-7 4L-16 -4L-4 -5Z',gold,ink,2))
   }
  }
 })
}
function dodge(){
 if(route!=='below'||room<10||targets[0]?.action==='approach'||dodgeTime||rollCooldown||!ground||knockdown||punchTime||throwCD||ray)return
 const t=targets[0]
 rollDir=Number(!!(keys.KeyD||keys.ArrowRight))-Number(!!(keys.KeyA||keys.ArrowLeft))||(room===11?aim()[0]:Math.sign(t.x-x))||1
 dodgeTime=.5;rollCooldown=2;jump=0;reload=0
 burst(x,y,cyan,8);sound('thump',.4)
}
const hurtPause=1.25,bellyRecoil=.38,riseTime=.32,lowerTime=.28,bellyTime=riseTime+1.1+lowerTime
function hornStep(s,dt){
 const t=s.source
 if(t.action!=='horn')return false
 const blocked=deflect(s,dt)
 if(!blocked){
  emitExhaust(s,dt)
  s.x+=s.u*dt
  s.y=Math.min(s.lane,s.y+s.v*dt)
  if(s.y===s.lane)s.v=0
  const hit=Math.abs(x-s.x)<34&&s.y>=y-(duck?93:176)&&s.y<=y+6
  if(!hit&&s.x>100&&s.x<1340)return true
  if(hit)wound(28)
  spawnBlast(s.x,s.y,false);sound('boom',.84,'blast')
 }
 if(--t.hornsInFlight>0)return blocked
 t.action='rear';t.bellyHit=false;t.next=bellyTime;sound('bullRush',.93)
 return blocked
}
function cloneContact(t,s){
 if(t.enraged&&['rage','horn','rear','hurt','regrow'].includes(t.action)){
  const u=(s.x-t.x)*t.dir
  if(t.action==='rear'){
   if(Math.hypot(u+88,s.y-497)>47)return false
   if(s.rocket&&!t.bellyHit&&t.next<=bellyTime-riseTime&&t.next>=lowerTime){
    t.bellyHit=true
    burst(s.x,s.y,"#bf203b",32)
    if(--t.h===0){
     t.t=Infinity;t.action='out';score++
     sound('bullDeath',1.3)
    }else{
     sound('bullStun',1.05)
     t.next=lowerTime+bellyRecoil
    }
    return true
   }
  }else if(u< -164||u>258||s.y<389||s.y>638)return false
  if(!s.rocket){s.blocked=true;sound('ricochet');burst(s.x,s.y,gold,6)}
  return true
 }
 if(!t.h||!['back','windup','rush','stun','recover'].includes(t.action))return false
 const u=(s.x-t.x)*t.dir
 if(u< -164||u>258||s.y<389||s.y>638)return false
 if(t.action==='stun'&&s.rocket&&u< -95&&s.y>=423&&s.y<=594&&s.u*t.dir>0&&(s.firedFrom-t.x)*t.dir< -130){
  if(t.h===1){t.enraged=true;t.h=3;t.horns=3}
  else t.h--
  t.action='leave';t.next=1;t.launch=t.x
  sound('enemy',.9,'snarl')
  burst(s.x,s.y,gold,36)
 }else if(!s.rocket){
  s.blocked=true;sound('ricochet');burst(s.x,s.y,gold,6)
 }
 return true
}
function cloneTick(t,dt){
 const begin=(action,seconds)=>{t.action=action;t.next=seconds}
 if(t.action==='approach'){
  if(x>=144){x=Math.max(x,165);begin('wait',2.8)}
  return
 }
 fieldCrates(t,dt)
 t.next=Math.max(0,t.next-dt)
 if(t.action==='out'){
  if(t.fall===1&&t.gate!==1){
   t.gate=Math.min(1,(t.gate||0)+dt*1.4)
   if(t.gate===1){naveWidth=3040;sound('stomp',.8)}
  }
  const before=t.fall
  t.fall=Math.min(1,t.fall+dt*1.35)
  if(before<1&&t.fall===1){sound('stomp');sound('stadiumCheer',.52);burst(t.x,621,'#d79049',38)}
  return
 }
 if(t.action==='wait'){
  if(!t.next){
   t.dir=x<720?-1:1;t.launch=t.dir===1?-320:1760;t.x=t.launch
   begin('enter',1);sound('thunder',1,'roar')
  }
  return
 }
 if(t.action==='enter'||t.action==='leave'){
  const leaving=t.action==='leave'
  const end=leaving?(t.dir>0?1760:-320):(t.dir>0?390:1050)
  t.x=t.launch*t.next+end*(1-t.next)
  if(!leaving&&t.enraged){
   const limit=end+t.dir*465
   if((x-limit)*t.dir<0)x+=t.dir*Math.min(Math.abs(limit-x),dt*1100)
  }
  if(t.next)return
  if(!leaving){
   sound('stomp');burst(t.x,632,gold,16)
   if(t.enraged){begin('rage',1.85);sound('bullRush',1.2)}
   else begin('back',0)
   return
  }
  if(t.enraged){begin('wait',1);return}
  begin('wave',0)
  for(let j=0;j<=t.phase;j++){
   const side=j%2?-t.dir:t.dir,landing=side<0?285:1155
   const calf=newFoe([landing,'calf'],j)
   Object.assign(calf,{y:587,action:'arrive',next:.85+j*.66,dir:-side})
   targets.push(calf)
  }
  return
 }
 if(t.enraged){
  // The arena stays split for the entire horn duel, including missed shots.
  if((x-t.x)*t.dir<465){x=t.x+465*t.dir;v=0}
  if(t.action==='rage'&&!t.next){
   begin('horn',0)
   const volley=t.h===1
   t.hornsInFlight=volley?3:1
   for(let i=0;i<t.hornsInFlight;i++){
    const index=--t.horns
    const [offset,height]=[[237,488],[177,421],[225,426]][index]
    const lane=volley?[591,511,551][index]:551
    const muzzle=t.x+t.dir*offset,speed=645
    shots.push({enemy:true,rocket:true,horn:true,source:t,x:muzzle,y:height,lane,
     u:t.dir*speed,v:(lane-height)*speed/Math.max(190,Math.abs(x-muzzle)-60)})
    burst(muzzle,height,gold,18)
   }
   sound(4)
  }else if(t.action==='rear'&&!t.next&&t.bellyHit){
   begin('hurt',hurtPause);sound('stomp',.65)
  }else if((t.action==='rear'||t.action==='hurt')&&!t.next&&(!t.horns||t.h===1)){
   begin('regrow',1.15);sound('bullRush',1.15)
  }else if(t.action==='regrow'&&!t.next){
   t.horns=3;begin('rage',1.6)
  }else if((t.action==='rear'||t.action==='hurt')&&!t.next){
   begin('rage',1.6);sound('bullRush',1.1)
  }
  return
 }
 if(t.action==='wave'){
  if(targets.some(o=>o.kind==='calf'&&o.h>0))return
  targets.splice(1);t.phase++
  for(const crate of t.crates)crate.wait=0
  begin('wait',1.35);return
 }
 if(t.action==='stagger'){
  const progress=Math.min(1,(1-t.next/chargeRecoilDuration)/.78)
  t.x=t.impactX-t.dir*t.recoil*progress*(2-progress)
  if(!t.next){
   burst(t.x+t.dir*82,635,'#cd935c',10)
   sound('stomp',.45);begin('stun',dingerStunDuration);sound('bullStun',1.06)
  }
  return
 }
 const dir=Math.sign(x-t.x)||t.dir
 if(t.action==='stun'||t.action==='recover'){
  if(!t.next)begin('back',0)
  return
 }
 if(t.action==='back'||t.action==='windup'){
  if(dir!==t.dir){t.dir=dir;begin('back',0)}
  const start=t.dir===1?390:1050
  if(t.action==='back'){
   t.x+=clamp(start-t.x,-dt*375,dt*375)
   if(Math.abs(t.x-start)<1)begin('windup',1.85-.18*t.phase)
   return
  }
  if(Math.floor(t.next*3)!==Math.floor((t.next+dt)*3)){
   burst(t.x+t.dir*88,636,'#d39559',15);sound('stomp',.45)
  }
  if(t.next<=.55&&t.next+dt>.55)sound('bullRush',1.05)
  if(!t.next){t.hit=false;begin('rush',0)}
  return
 }
 t.x=clamp(t.x+t.dir*dt*(655+95*t.phase),390,1050)
 const gap=(x-t.x)*t.dir
 if(!t.hit&&gap<245){
  if(ward){
   parry()
   t.impactX=t.x
   t.recoil=Math.min(68,t.dir>0?t.x-390:1050-t.x)
   begin('stagger',chargeRecoilDuration)
   const contact=t.x+t.dir*222
   for(let i=0;i<38;i++){
    const a=i*2.4,speed=230+Math.random()*540
    fx.push({x:contact,y:537,u:Math.cos(a)*speed,v:Math.sin(a)*speed-135,
     spark:true,t:.14+Math.random()*.24,f:[white,cyan,gold,'#ff8936'][i%4]})
   }
   return
  }
  t.hit=true;wound(25);knockdown=.72;knockDir=t.dir
  sound('thump')
 }
 burst(t.x-t.dir*110,636,'#ad723e',2)
 if(t.x!==(t.dir>0?1050:390))return
 sound('boom');burst(t.x+t.dir*270,540,gold,35)
 t.walls[t.dir>0?1:0]++
 begin('recover',.8)
}
