// The belt advances independently of the player's movement within the camera.
const feed=4950,ramp=9530,flaps=11330,unload=11630
let belt=null
function bagZone(){return route==='below'&&room===6}
function newBelt(){
 return {removed:new Map(),center:0,travel:0,done:false,gate:0,look:0,checkpoint:false,claimTime:[0,0,0],taken:[false,false,false]}
}
function beltRise(u){return clamp(u-ramp,0,flaps-ramp)*.46}
function beltTop(u){return 534+ beltRise(x)-beltRise(u)}
function engaged(t){
 return (!t.casa||casaVisible(t))&&(!bagZone()||!(t.base&&!belt.center||t.home>unload&&!belt.done))
}
function beltEnemy(t){return t.home>feed&&t.home<ramp}
function rideCover(fn){
 if(!belt||cam+1440<feed||cam>unload)return
 for(let i=-2;i<=2;i++){
  let u=feed+325+belt.travel+516*i
  if(u>feed+68&&u<unload-68&&u>cam-120&&u<cam+1560)fn(u,i+2)
 }
}
function bagMovement(dt){
 const z=belt
 if(!z.done&&!z.center){
  if(x>2690)z.gate=Math.min(1,z.gate+dt*2)
  if(z.gate<1&&x>2770){x=2770;v=0}
  if(x>feed-30&&(y>534||vy===0&&ground)){x=feed-30;v=0}
  if(x>=feed&&vy>=0&&y>=531){
   y=534;vy=0;ground=true;z.center=x;sound('rack')
  }
  if(x>=4560&&!z.checkpoint){
   z.checkpoint=true;reachCheckpoint(23)
  }
 }
 if(z.center&&!z.done){
  const speed=z.center<ramp?205:232
  const limit=unload+20
  const delta=Math.min(dt*speed,Math.max(0,limit-z.center))
  z.travel+=delta;z.center+=delta
  const span=Math.min(355,Math.max(0,(unload+20-z.center)*.48))
  x=clamp(x+delta,Math.max(feed,z.center-span),Math.min(limit+225,z.center+span))
  if(!machinery&&Math.floor(z.travel/90)!==Math.floor((z.travel-delta)/90))sound('roller')
  if(z.center>=unload+20){
   z.done=true;x=unload+20;sound('chime')
   reachCheckpoint(24)
  }
 }
 if(z.done){
  x=Math.max(x,unload+15)
  claims.forEach((u,i)=>{if(z.claimTime[i]||x>=u-1550)z.claimTime[i]+=dt})
 }
 if(z.center&&!z.done&&bag.length&&bag.every(id=>!mag[id]&&!ammo[id])){
  ammo[bag[slot]]=guns[bag[slot]][1]
  announcePickup('EMERGENCY MAGAZINE')
 }
}
function beltBrain(t,dt){
 if(t.kind==='worker'&&t.home<feed){
  sortStep(t,dt)
  if(t.carry)return true
 }
 if(t.home<2880&&Math.abs(t.x-x)>425||t.home>=2880&&t.home<feed&&(x<2870||Math.abs(t.x-x)>395)){
  if(!t.seen&&t.h===t.max){t.working=true;t.dir=-1;return true}
 }
 t.working=false;t.seen=true
 if(beltEnemy(t)){
  if(!belt.center)return true
  if(!t.chasing){
   if(!t.reinforce||x<t.home+50||belt.done)return belt.done
   t.chasing=true;t.launch=t.base;t.base=0;t.air=0;t.next=.65
  }
  if(t.air<1){
   t.air=Math.min(1,t.air+dt/.76)
   t.x=t.home+155*t.air
   t.y=t.launch-108+(534-t.launch)*t.air-430*t.air*(1-t.air)
   t.dir=1;t.stride=13
   return true
  }
  const gap=t.home<7000?175:320
  const step=Math.min(dt*365,Math.max(0,(belt.done?Math.max(unload+(t.home<7000?168:36),x-gap):x-gap)-t.x))
  t.x+=step;t.stride=step?12*Math.sin(time*14):0
  t.y=beltTop(t.x)-108+clamp((t.x-unload+64)/64,0,1)*108
  if(t.x>=unload)t.y=534
  if(!belt.done&&Math.abs(beltRise(x)-beltRise(t.x))>270)return true
 }
 if(t.home>unload){
  if(!belt.done)return true
  if(t.home===12070&&belt.look<1.55){
   belt.look+=dt;t.dir=-1;t.surprised=true;t.alert=false
   if(belt.look>=1.55){t.surprised=false;t.next=.4;sound('rack')}
   return true
  }
 }
 return false
}
function startBaggagePart(i){
 const claim=i===24
 x=claim?unload+72:4650;cam=x-550
 belt.gate=1;belt.checkpoint=true
 belt.done=claim;belt.center=claim?unload+20:0
 targets=targets.filter(t=>t.home>(claim?unload:feed))
 loot=[];supplies=supplies.filter(p=>p.x>=x-100)
}
const caseColors=['#b85545','#42867d','#785992','#b57b38','#467698','#723c55']
