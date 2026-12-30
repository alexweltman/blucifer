function burst(x,y,f,n){for(let j=0;j<n;j++)fx.push({x,y,f,u:Math.random()*440-220,v:Math.random()*400-290,t:.1+Math.random()*.3})}
function step(dt){
const cover=coverParts()
 if(prayer)return
 if(route==='below'&&room>=8){
  if(room===11){
   if(railScene()){time+=dt;transferTick(dt);return}
   if(jail.climbing){time+=dt;climbShaft(dt);return}
   if(thunderTick(dt))return
   if(jail.fade){jail.fade=Math.max(0,jail.fade-dt*.62);time+=dt;return}
   if(jailDialogue()){jail.call+=dt;time+=dt;return}
  }
  if(capturing()){captureTick(targets[0],dt);return}
  if(inLastCall()){callTick(dt);return}
  if(hallExit){
   hallExit+=dt
   if(hallExit>=.66){
    hallExit=0;x=5870;cam=5150;y=642;v=vy=jump=0;ground=true
    shots=[];fx=[];blast=[];ray=null;reachCheckpoint(26)
   }
   return
  }
  const wasShielded=ward>0
  cool=Math.max(0,cool-dt);ward=Math.max(0,ward-dt);ripple=Math.max(0,ripple-dt)
  if(!cool&&!shields){shields=5;sound('rack',.6)}
  if(wasShielded&&!ward)burst(x,y-85,cyan,14)
  if(intro>0){
   intro=Math.max(0,intro-dt);time+=dt
   if(intro<1&&intro+dt>=1)sound('rack',.65,'doors')
   return
  }
 }
 if(route==='below'){facilityTick(dt);if(exitTimer)return}

if(scene=='tunnel'&&lifting>0){
 lifting=Math.max(0,lifting-dt)
 if(lifting<.68&&!upstairs){
  enterA();reachCheckpoint(3)
 }
 return
}
if(route&&transitStep(dt))return
if(route==='ride'||route==='stop'){time+=dt;return}
if(hitStop>0){hitStop-=dt;return}
if(pumpPending&&cd>.3&&cd-dt<=.3){
 pumpPending=false
 if(bag[slot]===2){
  const [dir,a]=aim()
  ejectCase(2,dir,a)
  sound('rack',1,'pump')
 }
}
dodgeTime=Math.max(0,dodgeTime-dt);rollCooldown=Math.max(0,rollCooldown-dt)
time+=dt;cd-=dt;hurt-=dt;flash=Math.max(0,flash-dt*17)
duck=!!(lowPassage()||ground&&(keys.KeyS||keys.ArrowDown))
if(knockdown>0){knockdown=Math.max(0,knockdown-dt);jump=0;duck=false}
if(lowPassage())jump=0
if(throwCD>followThrough&&throwCD-dt<=followThrough)launch();throwCD=Math.max(0,throwCD-dt);blast=blast.filter(b=>(b.t-=dt)>0)
if(route!=='stairs'){
let move=+(!!(keys.KeyD||keys.ArrowRight))-+(!!(keys.KeyA||keys.ArrowLeft))
if(route==='station'&&elapsed<.41&&!move&&!duck)move=.62
const glide=dodgeTime&&inCasa()&&jail.wisdom
if(dodgeTime)v=rollDir*(glide?900:700)
else if(knockdown>0)v=knockDir*(room===10?1120:320)*Math.max(0,(knockdown-.4)/.32)
else v+=clamp(move*(lowPassage()?205:duck?150:thunder.hold!=null?155:355)-v,-dt*3300,dt*3300)
if(jump>0&&ground&&!dodgeTime){
 const vault=route==='below'&&room===10&&['stagger','stun'].includes(targets[0].action)&&y===642
 vy=vault?-1200:-930;duck=ground=false;jump=0}jump-=dt
if(route==='below'&&room===7){
 if(x>=plazaEnd&&x<platformStart)v=0
 else if(x>=platformStart)v=Math.max(v,(platformStart-x)/dt)
}
if(inCasa()&&jail.inCave&&x>=railX&&ground&&vy>=0) y=railFloor(x+v*dt)
if(inCasa()&&jail.dismount)v=355
if(inCasa()&&jail.entering){v=335;duck=false}
const enteringDuct=route==='below'&&(!duck||ray||throwCD>0||punchTime>0)&&!lowPassage()
x=clamp(x+v*dt,route==='below'&&room===10?(targets[0].action==='approach'?-1100:165):route==='below'&&visited[room-1]?-2:28,scene=='tunnel'?(route?(route==='tracks'?holeX-60:route==='station'?landing+platformWidth-40:route==='below'?(room<7&&opening===1?naveWidth+2:naveWidth-(room===10?165:room===7?50:155)):1400):upstairs?(cleared?lengthA:lengthA-36):5720):2850)
if(enteringDuct){
 if(room===0&&x>naveWidth-118){x=naveWidth-118;v=0}
 if(room===2&&visited[1]&&x<118){x=118;v=0}
}
if(bagZone())bagMovement(dt)
if(route==='below'&&room===7){
 if(x>=plazaEnd&&x<platformStart){
  x=Math.min(platformStart,x+dt*(178-v));v=0;ground=true;y=642;vy=jump=0
 }
 if(doorTime)x=Math.max(x,platformStart+75)
}
if(scene=='tunnel'){
 for(let t of targets)if(!dodgeTime&&t.h>0&&!t.base&&!t.boss&&t.kind!=="calf"&&t.kind!=="clone"&&!t.chasing&&!(bagZone()&&t.home<feed)&&y>t.y-46&&y-130<t.y+108&&Math.abs(x-t.x)<70){x=t.x+(x<t.x?-70:70);v=0}
}
for(const [l,r,h] of cover)if(y>h&&x>l-24&&x<r+24){x=x<(l+r)/2?l-24:r+24;v=0}
let prev=y;vy=glide?0:vy+2440*dt;y+=vy*dt;ground=false
if(route==='below'&&room===10&&targets[0].action==='stun'){
 const boss=targets[0],u=(x-boss.x)*boss.dir
 if(vy>=0&&prev<=393&&y>=393&&u>=-152&&u<=168){
  y=393;vy=0;ground=true
 }else if(Math.min(y,prev)>393&&Math.abs(u)<155){
  x=boss.x+155*(Math.sign(u)||1)*boss.dir
 }
}
if(route==='below'&&room===10&&targets[0].action==='approach'&&x>=-15&&x<144&&y>=508){
 if(prev<=508&&vy>=0){y=508;ground=true;vy=0}
 else x=-16
}

if(route==='below'&&room===8)for(const [u,h] of escapes)if(prev<=h&&y>=h&&vy>=0&&Math.abs(x-u)<148){y=h;ground=true}
for(const [l,r,h] of cover)if(prev<=h&&y>=h&&x>l-24&&x<r+24){y=h;ground=true}
if(upstairs&&prev<=deck&&y>=deck&&bridges.some(([a,b])=>x>=a&&x<=b)){y=deck;ground=true}
if(inCasa()&&!jail.inCave){if(prev>crest+4&&x>18740)x=18740;casaLand(prev)}
if(y>=footing()||route==='below'&&(room===4&&x>=stairStart||room===8&&x>=13500)&&vy>=0&&y>=footing()-3){y=footing();ground=true}if(ground)vy=0
const sliding=lowPassage(),cadence=sliding?.68:1,offset=sliding?.5:0
let phase=Math.floor(walk*cadence/Math.PI+offset);walk+=Math.abs(v)*dt*.033
if(ground&&phase!==Math.floor(walk*cadence/Math.PI+offset))sound(sliding?'crawl':'step')

if(scene==='tunnel'&&!route&&!upstairs&&x>=2720)reachCheckpoint(2)
if(upstairs&&cleared&&x>=lengthA-92&&ground)reachCheckpoint(4)
if(upstairs&&cleared&&x>=lengthA&&ground){travel('stairs');return}
if(route==='station'){x=Math.max(landing,x);cam=clamp(x-landing,0,landing+platformWidth-1440)}
else if(upstairs&&x>lengthA-1400){
 let target=x-landing
 cam+=(target-cam)*dt*8
 cam+=(target-cam)*clamp((x-lengthA+1400)/700,0,1)
}
else if(route==='tracks'){
 trackFight()
 let focus=ambush==='active'?crossfire-720:x-520-200*clamp((x-crossfire+620)/620,0,1)
 if(ambush==='clear')focus=x-520
 cam+=clamp(clamp(focus,0,holeX-678)-cam,-dt*620,dt*620)
}else if(route==='below')walkFacility(dt)
else if(route)cam=0
else if(scene=='tunnel')cam+=((upstairs?clamp(x-555,0,lengthA-landing):clamp(Math.min((x-974)*1.27,x-590),0,4320))-cam)*dt*8;else cam+=(clamp(x-550,0,1440)-cam)*dt*7
}
if(ray)advanceEye(dt)
if(scene=='tunnel'&&(!route||route==='tracks'||route==='below'))collect(dt)
if(route!=='below')for(let p of loot)if(!p.weapon&&p.i>=5){p.t-=dt;if(p.t<=0&&Math.abs(x-p.x)<40&&y>590){if(p.i==12)grenades+=3
else if(p.i>=10){if(hp>=100)continue;hp=Math.min(100,hp+(p.i==10?50:100));sound('heal')}
else ammo[p.i-5]+=[45,60,18,16,4][p.i-5];p.t=12;burst(p.x,610,cyan,14)}}
let i=bag[slot],g=guns[i]
if(reload>0)advanceReload(i,dt)
if(punchTime)strike(dt)
if(i!=null&&i!==7&&fire&&!dodgeTime&&!knockdown&&!lowPassage()&&!ray&&!punchTime&&!throwCD&&!reload&&cd<=0){
if(!mag[i])load()
else{sound(i);mag[i]--;cd=g[2];flash=1
const [dir,a]=aim(),muzzle=gunPoint(dir,a,barrelLength[i],boreY)
pumpPending=i===2
if(i===0||i===1||i===3)ejectCase(i,dir,a)
for(let j=0;j<g[4];j++){
 const r=a+(Math.random()-.5)*[.013,.05,.31,0,0,.01,.028][i],speed=i===4?870:i===3?5460:1820
 const shot={firedFrom:x,plasma:i>=5,rifle:i===6,rocket:i===4,marksman:i===3,flight:0,...muzzle,u:dir*Math.cos(r)*speed,v:Math.sin(r)*speed,d:g[3]}
 // A long barrel must not bypass cover or an enemy pressed against the player.
 const [sx,sy]=shoulder(),ox=x+dir*sx,oy=y+sy
 const steps=Math.ceil(Math.hypot(muzzle.x-ox,muzzle.y-oy)/8)
 let clear=true
 for(let k=1;k<=steps;k++){
  shot.x=ox+(muzzle.x-ox)*k/steps
  shot.y=oy+(muzzle.y-oy)*k/steps
  if(!clearShot(shot)){clear=false;break}
 }
 if(clear)shots.push(shot)
}
}}
for(let t of targets){
if(t.guard){watch(t,dt);continue}
if(t.t>0){if((t.t-=dt)<=0)t.h=80;continue}
if(live&&Math.abs(t.x-x)<715&&(t.next-=dt)<=0){sound(0);let a=Math.atan2(y-106-t.y,x-t.x);shots.push({x:t.x,y:t.y,u:440*Math.cos(a),v:440*Math.sin(a),enemy:true});t.next=1.65}
}
shots=shots.filter(s=>{
if(s.deflected){
 s.x+=s.u*dt;s.y+=s.v*dt
 return (s.deflected-=dt)>0&&s.y>0&&s.y<(room===8?bridgeFloor(s.x):642)
}
if(s.horn)return hornStep(s,dt)
if(s.traceBarrel){
 s.traceBarrel=false
 const {x:mx,y:my,source:t}=s
 const n=Math.ceil(Math.hypot(mx-t.x,my-t.y)/8)
 for(let k=1;k<=n;k++){
  s.x=t.x+(mx-t.x)*k/n;s.y=t.y+(my-t.y)*k/n
  if(!s.guardVolley&&deflect(s,dt))return true
  if(!clearShot(s))return false
 }
}
if(!s.guardVolley&&deflect(s,dt))return true
if(s.rocket)emitExhaust(s,dt)
if(s.frag){
 if((s.life-=dt)<=0)return explode(s)
 s.angle+=s.spin*dt
 s.spin*=Math.exp(-dt*2.3)
 let prev=s.y;s.v+=1200*dt;s.x+=s.u*dt;s.y+=s.v*dt
 const gate=route==='below'&&room===9&&parkGates.find(g=>g.open<1&&s.x>g.x-39)
 if(gate&&s.u>0){
  s.x=gate.x-39;bounce(s,s.u,true);s.u*=-.6
 }
 if(s.x<5||s.x>worldWidth()-5){bounce(s,s.u,true);s.u*=-.6;s.x=clamp(s.x,5,worldWidth()-5)}
 let top=inCasa()?casaFloor(s.x)-6:bagZone()&&belt.center&&!belt.done?beltTop(s.x)-6:route==="below"&&room===8?bridgeFloor(s.x)-6:route==="below"&&room===4?636-elevation(s.x):636
 for(const [l,r,h] of cover)if(s.x>l-6&&s.x<r+6&&s.y>h-6){
 if(prev<=h-6)top=Math.min(top,h-6);else{s.x=s.u>0?l-6:r+6;bounce(s,s.u,true);s.u*=-.55}}
 if(s.y>=top){bounce(s,s.v);s.y=top;s.v*=-.46;s.u*=.73}
 if(targets.some(t=>t.t<=0&&engaged(t)&&Math.hypot(t.x-s.x,t.y-s.y)<40))return explode(s)
 return true}
// Keep the marksman round's collision spacing as fine as a regular bullet.
const steps=route==="below"&&room===9?Math.max(1,Math.ceil(Math.abs(s.u*dt)/20)):s.marksman?3:1
if(s.flight!=null)s.flight+=dt
for(let j=0;j<steps;j++){
 s.x+=s.u*dt/steps;s.y+=s.v*dt/steps
 if(!clearShot(s))return false
}
return true
})
function clearShot(s){
if(scene=='tunnel'&&!(route==='below'&&room===10)&&!s.enemy&&!s.friendly&&(s.x<cam||s.x>cam+1440))return false
if(s.x<(route==='below'&&room===10?-1440:0)||s.x>worldWidth()||s.y< -galleryPan())return false
if(s.y>(inCasa()?casaFloor(s.x):route==='below'&&room===8?bridgeFloor(s.x):route==='stairs'?810:route==='below'&&room===4?642-elevation(s.x):642)||cover.some(([l,r,h])=>s.x>=l&&s.x<=r&&s.y>=h)){if(s.rocket)return explode(s);psiImpact(s);if(!s.enemy)sound('ricochet',.7);burst(s.x,s.y,gold,4);return false}
if(bagZone()&&belt.center&&!belt.done){
 let shield=false
 rideCover(u=>{if(Math.abs(s.x-u)<57&&s.y>beltTop(u)-101&&s.y<beltTop(u))shield=true})
 if(shield||s.y>beltTop(s.x)){psiImpact(s);burst(s.x,s.y,gold,4);return false}
}
if(s.spent||route==="below"&&room===8&&safeCity(s.x))return false
if(route==='below'&&room===9){
 const hit=parkCollision(s)
 if(hit!==undefined)return hit
}
if(s.enemy&&s.team){
 for(let o of targets)if(o.h>0&&o.team!==s.team&&Math.abs(s.x-o.x)<27&&Math.abs(s.y-o.y)<65){psiImpact(s);labDamage(o,35,false,true);return false}
 if(Math.abs(s.x-x)<(s.wave?44:s.big?54:26)&&s.y-(s.wave?43:s.big?30:0)<y&&s.y+(s.big?30:0)>y-(duck?93:176)){
  if(s.rocket)return explode(s)
  psiImpact(s);wound(s.sniper?22:s.big?20:s.wave?15:s.source?.kind==='grey'?18:10);return false
 }
 return true
}
if(s.enemy){if(Math.abs(s.x-x)<23&&s.y<y&&s.y>y-(duck?93:176)){if(!dodgeTime&&hurt<=0){sound('hurt');hp-=10;hurt=.52;burst(s.x,s.y,red,12)}return false}}
else for(let t of targets)if(t.t<=0&&engaged(t)&&(t.kind==="calf"?calfContact(t,s):t.kind==="clone"?cloneContact(t,s):t.boss?bossContact(t,s):t.kind==="drone"?Math.abs(t.x-s.x)<48&&Math.abs(t.y-s.y)<27:t.guard?Math.abs(t.x-s.x)<24&&s.y>t.y-53&&s.y<t.y+108:Math.hypot(t.x-s.x,t.y-s.y)<34)){if(s.blocked)return false;if(s.rocket)return explode(s);damage(t,t.kind==="calf"?calfDamage(t,s):s.d,false,true);if(t.kind!=='calf')burst(s.x,s.y,gold,7);return false}
return true
}
fx=fx.filter(p=>{p.x+=dt*p.u;p.y+=dt*p.v;if(!p.smoke)p.v+=dt*680;if(p.brass)stepCase(p,dt);return (p.t-=dt)>0})
}
const sprite=document.createElement('canvas');sprite.width=sprite.height=400
