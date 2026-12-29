function mineCheckpoint(save){
 jailStart(false)
 Object.assign(jail,{open:1,fade:0,call:9,releaseAge:3,shutter:1})
 targets[0].h=0;targets[0].t=Infinity;targets[0].fall=1
 x=7230;cam=x-510;charge=500
 bag=[0,2];slot=1;ammo[0]=30;mag[0]=15;mag[2]=6;ammo[2]=12
 loot=[]
 if(save)reachCheckpoint(42)
}
function executing(){return route==='below'&&room===11&&jail?.demo<2.45}
function mineWalk(dt){
 if(jail.demo==null&&x>=7490&&ground){
  release();v=ward=reload=punchTime=throwCD=0;ray=null;shots=[];jail.demo=0
  jail.runner={x:x+895,y:534,dir:-1}
  jail.hunter=Object.assign(newFoe([x+993,'enforcer'],0),{executioner:true,h:300,max:300,state:'aim',wind:1.4,next:1.4,turn:0,duration:3})
  targets.push(jail.hunter)
  reachCheckpoint(42)
 }
 if(jail.hunter?.h>0)x=clamp(x,7030,jail.hunter.x-85)
 if(x>8980&&!jail.patrol){
  jail.patrol=true
  for(const [u,k] of [[9610,'agent'],[9780,'enforcer'],[9920,'agent']]){
   const o=newFoe([u,k],1);o.next=2.6;o.team=1;targets.push(o)
  }
 }
}
function thunderTick(dt){
 thunder.arcs=thunder.arcs.filter(a=>(a.age+=dt)<.34)
 if(thunder.hold!=null&&thunder.hold<chargeSeconds){
  thunder.hold=Math.min(chargeSeconds,thunder.hold+dt)
  if(thunder.hold===chargeSeconds)sound('boltLock',.86)
 }
 for(const t of [...targets,jail.runner]){
  if(!t?.bones||t.bones>4)continue
  if(t.bones<1.06&&t.bones+dt>=1.06&&(!thunder.clatter||time-thunder.clatter>.15)){
   sound('boltBones',.84);thunder.clatter=time
  }
  t.bones+=dt
 }
 if(!executing())return false
 time+=dt;jail.demo+=dt
 if(!jail.runner.bones)jail.runner.x-=dt*363
 executionTick(jail.hunter,dt)
 return true
}
function executionTick(t,dt){
 const demo=executing(),victim=jail.runner
 t.dir=-1;t.kick=Math.max(0,t.kick-5*dt);t.stun=Math.max(0,t.stun-dt)
 t.alert=!demo;t.stride=0;t.a=0
 if(t.state==='crank'){
  windCrank(t,dt)
  if(t.turn>=t.duration){t.state='ready';t.turn=0}
  return
 }
 if(!demo&&t.x>cam+1390){
  t.x-=100*dt;t.stride=11*Math.sin(time*8);t.state='ready';return
 }
 if(t.state==='ready'){t.state='aim';t.next=t.wind=1.75}
 t.next-=dt
 if(demo||t.x-x>490){
  t.x-=dt*(demo?164:76);t.walkPhase+=dt*8;t.stride=12*Math.sin(t.walkPhase)
 }
 if(t.next>0)return
 const muzzle={x:t.x-145,y:t.y-6}
 const blocked=!demo&&ward>0
 const end=demo?victim:{x:x+(blocked?wardRadius():0),y:y-(duck?48:95)}
 arcShot(muzzle,end);sound('boltSnap',1.38)
 if(demo)electrocute(victim)
 else if(blocked){ripple=.24;sound('spark');burst(end.x,end.y,white,35)}
 else wound(75)
 t.state='crank';t.kick=1;t.turn=0
}
function executionArmor(t){
 const copper='#c66d37',lit='#ffbb65',p=t.state==='aim'?1-t.next/t.wind:0
 rect(-65,-66,42,119,ink);rect(-59,-58,30,101,'#354457')
 for(let j=0;j<5;j++){
  rect(-61,-50+j*19,34,9,copper);rect(-57,-49+j*19,22,2,lit)
  dot(-42,-37+j*19,3,cyan)
 }
 path('M-46 -57Q-22 -105 26 -81L45 -54L10 -63L-14 -47Z',copper,ink,4)
 path('M-44 -59L-20 -76L25 -77',null,lit,4)
 path('M-38 -17L-9 -32L37 -19L28 27L0 44L-34 28Z','#7c3928',ink,4)
 for(let j=0;j<4;j++)path('M-29 '+(-17+j*12)+'l30 9l28 -9',null,copper,7)
 path('M-50 -5L-39 -31L-16 -32L0 -14L-11 5Z',copper,ink,4)
 if(p)halo(-47,-32,70*p,'#4acfff99')
 if(p>.8){
  arcLine(-52,-55,38,-18,9)
  dot(40,-15,10+4*Math.sin(time*50),white)
 }
 at(40,6,()=>{
  if(t.summit&&t.state==='aim')c.rotate(t.a)
  if(t.state==='crank')crankPose(t.turn,3,'#789453','#c7d577')
  else{
   thunderGun(true,p)
   path('M-63 -12L-50 19L1 6',null,ink,23)
   path('M-63 -12L-50 19L1 6',null,copper,14)
   dot(1,6,9,'#789453')
  }
 })
}
function escapedPrisoner(t){
 if(t.bones&&skeleton(t))return
 at(t.x,642,()=>{
  const stride=Math.sin(time*18)
  c.scale(-1,1)
  for(const d of [-1,1]){
   const line='M0 -68L'+(8+d*stride*31)+' -42L'+(d*stride*45-8)+' -9'
   path(line,null,ink,23);path(line,null,'#504353',16)
  }
  at(0,-70,()=>{
   c.rotate(.28)
   path('M-23 4L-29 -56L0 -65L27 -58L18 5Z','#a9a399',ink,4)
   ellipse(0,-81,22,26,ink);ellipse(3,-80,19,21,'#b67655')
   rect(9,-86,11,4,white);ellipse(14,-71,5,6,ink)
   for(const d of [-1,1]){
    const arm='M0 -47L'+(33*d*stride)+' -22l24 -21'
    path(arm,null,ink,18);path(arm,null,'#b67655',11)
   }
  })
 })
}
