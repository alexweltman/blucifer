function agentStep(t,dt){
 if(t.kind==='clone')return cloneTick(t,dt)
 if(t.kind==='calf')return calfStep(t,dt)
 if(room===9&&t.home===13480&&t.h>0){
  t.dir=1;t.feeding=true
  if(x>12850&&t.x>13375)t.x-=dt*86
  return
 }
 if(t.kind==='drone'&&t.h<=0){
  t.fall=Math.min(1,t.fall+dt/.6)
  if(t.fall<1&&Math.random()<dt*32)burst(t.x,t.y+(droneFloor(t)-t.y)*t.fall**2,gold,2)
  return
 }
 if(t.h<=0){t.fall=Math.min(1,t.fall+dt*(t.boss?1.4:t.collapse===1?1/staggerDuration:3.5));t.kick=t.stride=t.flash=0;return}
 if(room===11&&t===targets[0])return jailGuard(t,dt)
 if(t.summit)return summitTick(t,dt)
 if(t.casa&&t.kind!=='drone'&&!casaVisible(t))return
 if(t.executioner)return executionTick(t,dt)
 t.kick=Math.max(0,t.kick-dt*4.9);t.push=Math.max(0,t.push-dt)
 if(room===4&&rupture<2.55){
  if(t.kind==='grey'){
   const out=clamp((rupture-2.25)/.3,0,1)
   t.y=400+out*(72+Math.sin(time*2+t.phase)*46)
   t.x=t.home-95*out*(2-out)
  }
  return
 }
 t.stun=Math.max(0,t.stun-dt);t.flash=Math.max(0,t.flash-dt)

 if(room===9){
  if(behindShutter(t.home))return
  if(engageGuard(t,dt))return
 }
 if(t.casa&&t.kind==='drone')return cityEnemy(t,dt)
 if(room===9&&['drone','agent'].includes(t.kind))return cityEnemy(t,dt)
 if(room===8){
  if(safeCity(x)||cityZone(x)!==cityZone(t.home)){t.alert=false;return}
  if(['drone','sniper','agent'].includes(t.kind))return cityEnemy(t,dt)
 }
 if(t.boss){giant(t,dt);return}
 if(room===5)return
 if(room===6&&beltBrain(t,dt))return
 if(t.kind==='grey')t.y=472+Math.sin(time*2+t.phase)*46
 if(t.fromTrain&&t.entry<1){
  t.entry=Math.min(1,t.entry+dt*1.2)
  t.stride=12*Math.sin(t.entry*12)
  t.dir=x<t.x?-1:1
  t.x=t.home+(t.kind==='royal'?85:-78)*t.entry
  return
 }
 if(room===7&&t.kind==='swat'){
  const old=t.x
  t.x+=Math.min(dt*214,Math.max(0,x-360-t.x))
  const over=clamp((t.x-4310)/348,0,1)
  t.y=534-152*Math.sin(over*Math.PI)
  if(over>0&&over<1)t.next=.5
  t.stride=t.x>old?12*Math.sin(time*16):0;t.walkPhase+=dt*10
 }
 if(t.flanker&&t.x<x-350)t.x=Math.min(3810,x-350,t.x+dt*440)
 let victim=null,distance=Math.abs(x-t.x)
 if(t.x>cam+1420||t.x<cam+20){t.alert=false;return}
 if(!t.flanker)for(let o of targets)if(o.team!==t.team&&o.h>0&&Math.abs(o.x-t.x)<Math.min(590,distance)){victim=o;distance=Math.abs(o.x-t.x)}
 let tx=victim?victim.x:x,ty=victim?victim.y:y-109
 t.dir=tx<t.x?-1:1;t.a=Math.atan2(ty-t.y,Math.abs(tx-t.x))
 if(room===3&&t.phase===0&&!t.seen){
  if(x<3500){t.dir=1;return}
  t.seen=true;t.next=1.4;sound('brake')
 }
 t.alert=true
 if(room===7&&distance>720)return
 if(t.kind==='grey'&&distance>820){t.alert=false;return}
 if(!t.base&&!t.chasing&&['scientist','enforcer','royal','worker'].includes(t.kind))patrol(t,dt,distance)
 // Hold fire when the line from the muzzle to the player crosses a cart.
 if(t.casa&&cartCover.some(([l,r,h])=>{
  const edge=t.dir>0?l:r
  if((edge-t.x)*t.dir<=0||(tx-edge)*t.dir<0)return false
  return t.y+(ty-t.y)*(edge-t.x)/(tx-t.x)>=h
 }))return
 if((t.next-=dt)>0)return
 const auto=['enforcer','royal','swat'].includes(t.kind),orb=t.kind==='grey'
 t.kick=1
 if(orb)t.push=.45
 let hand=orb?76:0
 let startX=t.x+t.dir*hand,startY=t.y
 foeShot(t,Math.atan2(ty-startY,tx-startX),orb?495:auto?550:445,{...(orb?{x:startX,y:startY}:{}),orb,plasma:t.kind==='royal'||t.kind==='scientist',rifle:t.kind==='royal'})
 const royal=t.kind==='royal'
 t.flash=.095;t.burst=(t.burst+1)%(royal?3:2)
 t.next=orb?1.42:royal?(t.burst?.15:.88):auto?(t.burst?.19:t.kind==='enforcer'?1.24:room===7?2.15:1.44):1.72;if(orb)sound('invoke');else sound(enemyWeapon(t))
}
