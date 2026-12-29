function bossHeight(t){
 if(!t.boss||t.h<=0)return 1
 const wind=t.wind?1-t.next/t.duration:0
 if(t.wind&&t.attack===0)return 1-.17*Math.sin(wind*Math.PI)-.23*clamp((wind-.87)/.13,0,1)
 return 1-.23*(t.slam||0)
}
function chooseAttack(t){
 const pick=t.streak>=3?(t.attack+1+Math.floor(Math.random()*2))%3:Math.floor(Math.random()*3)
 t.streak=pick===t.attack?t.streak+1:1
 t.attack=pick
}
function paceGiant(t,dt,rage){
 const active=!t.wind&&!t.spin&&!t.push&&!t.slam
 const speed=rage?188:123
 if(active){
  if(t.x<=590)t.pace=1
  if(t.x>=1130)t.pace=-1
  if(Math.abs(t.x-x)<282)t.pace=Math.sign(t.x-x)||1
  const dx=t.pace*speed*dt
  t.x=clamp(t.x+dx,315,1200)
  t.walkPhase+=dt*(rage?6.8:4.9)
 }
 const weight=t.weight=clamp((t.weight||0)+(active?1:-1)*dt*6,0,1)
 const p=t.walkPhase
 t.stride=weight*14*Math.sin(p)*t.pace*t.dir
 t.sway=weight*(16*Math.sin(p+.55)+(rage?9:4)*Math.sin(2.43*p))
 t.dip=weight*((rage?19:16)*(1-Math.cos(2*p))+(rage?6:3)*Math.sin(1.47*p))
}
function spinAngle(t){return (1-t.spin)*8*Math.PI/.7}
function headX(t){
 const offset=t.spin?6*Math.sin(spinAngle(t)):(t.sway||0)
 return t.x+offset*1.74*t.dir
}
function headY(t){
 return t.y+200-(200+1.87*(57+.63*15-(t.spin?0:t.dip||0)))*bossHeight(t)
}
function headHit(t,px,py,extra=0){
 return ((px-headX(t))/(38+extra))**2+((py-headY(t))/(41*bossHeight(t)+extra))**2<=1
}
function bossContact(t,s){
 if(headHit(t,s.x,s.y,4))return true
 if(Math.abs(s.x-t.x)<99&&s.y>headY(t)+62&&s.y<641){
  const ahead=(headX(t)-s.x)/s.u
  if(ahead>0&&headHit(t,headX(t),s.y+ahead*s.v,4))return false
  t.deflect=.35;burst(s.x,s.y,cyan,9)
  if(!t.ping){sound('armor');t.ping=.17}
  s.blocked=true;return true
 }
 return false
}
function voidBall(radius){
 c.save();c.shadowColor='#a734ff';c.shadowBlur=radius*1.4
 dot(0,0,radius,'#8824ec');dot(0,0,radius*.72,'#ce78ff')
 c.rotate(time*8)
 for(let i=0;i<3;i++){
  c.rotate(2*Math.PI/3)
  c.beginPath();c.arc(0,0,radius*.96,0,1.23);c.lineWidth=2;c.strokeStyle='#ffcfff';c.stroke()
 }
 dot(0,0,radius*.4,'#fff3ff');c.restore()
}
function giant(t,dt){
 if(!t.wind&&!t.spin&&!t.slam&&!t.push)t.dir=x<t.x?-1:1
 if(rupture<2.95){
  if(rupture>=2.25&&!t.freed){
   t.freed=true;sound('boom')
   for(let o of targets)if(!o.boss)labDamage(o,500,false,true)
   for(let d of [-1,1])burst(t.x+d*138,418,gold,32)
  }
  return
 }
 t.alert=true
 const rage=t.h<=t.max*.5
 t.slam=Math.max(0,(t.slam||0)-dt*2.8)
 t.ping=Math.max(0,(t.ping||0)-dt)
 t.deflect=Math.max(0,(t.deflect||0)-dt)
 paceGiant(t,dt,rage)
 if(t.spin){
  t.spin=Math.max(0,t.spin-dt/t.travel)
  t.x=t.home+(t.end-t.home)*Math.sin(Math.PI*t.spin)
  if(!duck&&!t.raked&&Math.abs(t.x-x)<215){wound(25);t.raked=true}
  if(!t.spin)t.x=t.home
  return
 }
 t.next-=dt
 if(t.wind&&t.attack===2&&t.next>.42&&(x-t.x)*t.dir>0){t.aim=x;t.lane=y-(duck?48:108)}
 if(t.next>0)return
 if(!t.wind){
  chooseAttack(t)
  t.wind=true;t.duration=t.next=rage?.87:1.2;t.aim=x;t.lane=y-108;if(t.attack!==2)sound('enemy',.57,'snarl');return
 }
 t.wind=false
 switch(t.attack){
 case 0:
  t.slam=1
  for(let d of [-1,1])shots.push({x:t.x+d*95,y:616,u:d*(rage?1210:1010),v:0,enemy:true,team:2,wave:true})
  burst(t.x,616,gold,50);sound('boom',1,'stomp');break
 case 1:
  t.home=t.x;t.end=t.dir<0?125:1315;t.travel=(rage?1.12:1.36)/.7;t.spin=1;t.raked=false;sound('swing');break
 case 2:{
  let sx=t.x+t.dir*170,sy=457
  const forward=t.dir*Math.max(80,(t.aim-sx)*t.dir)
  foeShot(t,Math.atan2(t.lane-sy,forward),rage?960:850,{x:sx,y:sy,orb:true,big:true})
  t.push=.45;sound('gaze');break
 }
 }
 t.move++;t.next=rage?.78:1.22
}
