// Thunderbolt. The crank stores mechanical progress independently of the magazine.
const thunderID=7,chargeSeconds=2.5
let thunder
function resetThunder(){
 if(thunder?.sound)fadeFX(thunder.sound)
 thunder={hold:null,turn:0,duration:3,arcs:[],sound:null}
}
function syncThunder(active){
 if(!active&&!thunder.sound)return
 const e=targets.find(t=>t.executioner&&t.h>0&&t.state==='aim')
 const duration=thunder.hold!=null?chargeSeconds:e?.wind
 const remaining=thunder.hold!=null?duration-thunder.hold:e?.next
 if(thunder.sound&&(!active||!duration||remaining<=0||thunder.sound.owner!==e)){
  fadeFX(thunder.sound);thunder.sound=null
 }
 if(active&&duration&&remaining>0&&!thunder.sound){
  thunder.sound=sampleFX('boltWind',.68,'boltWind',false,duration,remaining)
  if(thunder.sound)thunder.sound.owner=e
 }
}
function boltPress(){
 if(bag[slot]!==thunderID||reload||punchTime||ray||throwCD||cd>0||hp<=0||paused||testing)return
 if(!mag[7]){sound('rack',.35);return}
 thunder.hold=0
}
function boltRelease(){
 if(!thunder||thunder.hold==null)return
 const full=thunder.hold>=chargeSeconds
 thunder.hold=null
 if(bag[slot]!==7||!mag[7]||paused||hp<=0||testing||home||punchTime||ray||throwCD)return
 const [dir,a]=aim(),m=gunPoint(dir,a,105,boreY)
 mag[7]=0;thunder.duration=full?6:3;thunder.turn=0;flash=1;cd=.28
 sound(full?'boltStorm':'boltSnap',1.38)
 const enemies=targets.filter(t=>t.h>0&&t.x>=cam&&t.x<=cam+1440&&engaged(t))
 const dx=dir*Math.cos(a),dy=Math.sin(a)
 const fork=full&&enemies.length?{x:m.x+dx*95,y:m.y+dy*95}:null
 if(fork)arcShot(m,fork)
 let first=null,dist=Infinity
 for(const t of enemies){
  const u=t.x-m.x,v=t.y-m.y
  if(full){
   strikeBolt(fork,t,true)
  }else{
   // Trace from the shoulder too, so a point-blank shot still connects.
   const near=(t.x-x)*dir>=0&&(t.x-m.x)*dir<0&&Math.abs(t.y-m.y)<85
   const d=u*dx+v*dy
   if(d<dist&&(near||d>=0&&Math.abs(u*dy-v*dx)<Math.abs(dx)*73+Math.abs(dy)*31)){
    first=t;dist=d
   }
  }
 }
 if(first)strikeBolt(m,first)
 else if(!full||!enemies.length){
  const d=Math.min(1550,dy>0?(642-m.y)/dy:Infinity)
  arcShot(m,{x:m.x+d*dx,y:m.y+d*dy})
 }
}
function arcShot(from,to,branch=false){
 thunder.arcs.push({from,branch,to:{x:to.x,y:to.y},age:0})
 burst(to.x,to.y,cyan,16)
}
function strikeBolt(m,t,branch=false){
 arcShot(m,t,branch)
 if(t.boss){damage(t,220);return}
 labDamage(t,t.h+t.barrier+150,false,true)
 score++;electrocute(t)
}
function electrocute(t){
 t.bones=.001;t.h=0;t.t=Infinity
 if(!thunder.fried||time-thunder.fried>.15)sound('boltFry',.72)
 thunder.fried=time
}
function windCrank(obj,dt){
 const before=obj.turn
 obj.turn=Math.min(obj.duration,before+dt)
 if(before<.46&&obj.turn>=.46)sound('boltLock',.76)
 const cycles=obj.duration===6?8:4
 for(let i=0;i<cycles;i++){
  const tick=.6+i*(obj.duration-.72)/cycles
  if(before<tick&&obj.turn>=tick)sound('boltRatchet',.64)
 }
 if(before<obj.duration-.16&&obj.turn>=obj.duration-.16)sound('boltLock',.83)
}
function arcLine(x1,y1,x2,y2,amp,seed=0){
 const n=Math.max(4,Math.ceil(Math.hypot(x2-x1,y2-y1)/24))
 let d='M'+x1+' '+y1
 for(let i=1;i<n;i++){
  const h=Math.sin(i*47.1+Math.floor(time*42)*4.8+seed)*amp
  d+='L'+(x1+(x2-x1)*i/n+h*.44)+' '+(y1+(y2-y1)*i/n+h)
 }
 d+='L'+x2+' '+y2
 path(d,null,'#367eff99',amp>6?12:5);path(d,null,white,amp>6?4:1.6)
}
function drawDischarges(){
 if(!thunder.arcs.length)return
 const pulse=Math.max(0,1-thunder.arcs[0].age/.13)
 rect(cam,0,1440,810,'rgba(155,196,255,'+.24*pulse+')')
 for(const {from:a,to:b,age,branch} of thunder.arcs)at(0,0,()=>{
  const power=(1-age/.34)*(age<.09?1:.72+.25*Math.cos(age*71))
  c.globalAlpha=power;c.lineJoin='round';c.globalCompositeOperation='lighter'
  const length=Math.hypot(b.x-a.x,b.y-a.y)
  let seed=Math.floor(age*21)+Math.round(b.x)
  function jitter(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296-.5}
  // Subdivide a single channel so every fork originates on the incandescent core.
  function split(x,y,u,v,depth,spread){
   if(!depth)return [[u,v]]
   const mx=(x+u)/2+spread*jitter()*.55,my=(y+v)/2+spread*jitter()
   return [...split(x,y,mx,my,depth-1,spread*.58),...split(mx,my,u,v,depth-1,spread*.58)]
  }
  const points=split(a.x,a.y,b.x,b.y,5,Math.min(148,length*.34))
  const line='M'+a.x+' '+a.y+'L'+points.join(' ')
  path(line,null,'#112d6155',46);path(line,null,'#2052df88',23)
  for(let i=3;i<30;i+=5){
   const [u,v]=points[i],span=Math.min(170,length*.42)
   const tip=split(u,v,u+span*jitter(),v+span*(i%2?1:-1)*(.65+jitter()),3,span*.47)
   const fork='M'+u+' '+v+'L'+tip.join(' ')
   path(fork,null,'#446aff88',5);path(fork,null,'#afffff',1.6)
  }
  path(line,null,'#55bfff',11);path(line,null,'#ffffff',5+5*pulse)
  halo(a.x,a.y,97,'#52baffaa');halo(b.x,b.y,184,'#79eaffca')
  if(!branch&&age<.07)at(a.x+(b.x-a.x)*age/.07,a.y+(b.y-a.y)*age/.07,()=>{
   c.rotate(Math.atan2(b.y-a.y,b.x-a.x));quarrel()
  })
 })
}
function quarrel(){
 rect(-57,-2,51,5,'#deeaff')
 path('M-13 -8L6 0L-13 8L-9 0Z',cyan,ink,2)
 path('M-57 0L-65 -8H-51L-42 0L-51 8H-65Z','#ed7d38',ink,2)
}
function thunderGun(loaded,power=0,turn=0,duration=3){
 const winding=turn>0,progress=clamp((turn-.6)/(duration-.72),0,1)
 const handle=progress*Math.PI*(duration===6?16:8)
 path('M-33 -25H54L72 -13L53 1H14L6 18H-8L-4 0L-32 -5Z','#29364b',ink,4)
 rect(-28,-21,44,12,ink)
 for(let i=0;i<7;i++)rect(-25+i*6,-19,4,8,i<7*(loaded?1:progress)?cyan:'#455575')
 for(const d of [-1,1])at(0,-12,()=>{
  c.scale(1,d)
  path('M23 6L54 5L72 16L104 12L107 18L69 26L43 15H23Z','#80472f',ink,3)
  for(let i=0;i<6;i++)rect(26+5*i,6+i,3,11,'#f69953')
  rect(95,13,11,6,cyan)
 })
 if(loaded||turn>.13)at(92,-12-clamp(1-turn/.48,0,1)*(loaded?0:42),quarrel)
 dot(3,-4,12,ink);dot(3,-4,9,'#d57844');dot(3,-4,5,'#3a2631')
 at(3,-4,()=>{c.rotate(handle);rect(0,-3,15,7,'#e7b777');dot(15,0,6,ink)})
 if(loaded||power){
  halo(104,-12,30+power*57,'#37dfff8f')
  if(power||Math.sin(time*12)>.28)arcLine(104,-28,104,5,3+power*7)
  if(power)dot(105,-12,3+power*9,white)
 }
 const seat=winding?clamp(1-turn/.48,0,1):0
 return [3+15*Math.cos(handle)+12*seat,-4+15*Math.sin(handle)-39*seat]
}
function crankPose(turn,duration,skin,light){
 // Left arm stays behind the receiver, supporting the fore-end.
 c.translate(-6,14)
 c.lineJoin=c.lineCap='round'
 function limb(sx,sy,ex,ey,hx,hy){
  const d='M'+sx+' '+sy+'L'+ex+' '+ey+'L'+hx+' '+hy
  path(d,null,ink,21);path(d,null,skin,14)
 }
 limb(-17,-20,4,16,38,7)
 const [hx,hy]=thunderGun(false,0,turn,duration)
 rect(28,-1,21,16,ink);rect(31,0,15,12,skin)
 for(let i=0;i<3;i++)rect(32+i*5,0,2,8,light)
 // Right arm starts at the same near shoulder as the firing pose.
 const sx=-47,sy=-20,dx=hx-sx,dy=hy-sy,r=Math.hypot(dx,dy)
 const bend=Math.sqrt(Math.max(0,35*35-r*r/4))/r
 const ex=sx+dx/2-dy*bend,ey=sy+dy/2+dx*bend
 limb(sx,sy,ex,ey,hx,hy)
 dot(sx,sy,14,ink);dot(sx,sy,11,skin);ellipse(sx,sy-5,8,4,light)
 path('M'+ex+' '+(ey-3)+'L'+hx+' '+(hy-3),null,light,3)
 dot(hx,hy,11,ink);dot(hx,hy,8,skin)
 for(let i=-1;i<=1;i++)rect(hx-5,hy+4*i,10,2,light)
}
function skeleton(t){
 const age=t.bones,reptile=t.kind==='enforcer'||t.kind==='royal'||t.kind==='scientist'||t.executioner
 const fall=clamp((age-.95)/.65,0,1)
 if(age<.38&&Math.floor(age*23)%2)return false
 at(t.x,t.base||642,()=>{
  c.scale(t.dir,1)
  const col=age<.4?'#edffff':age<1?'#b39a81':'#847c78'
  if(age<.4){c.shadowBlur=16;c.shadowColor=cyan;c.translate(5*Math.sin(age*110),0)}
  function bone(x1,y1,x2,y2,i){
   const h=-7-Math.abs(Math.sin(i*57))*19
   at(x1+(Math.sin(i*13)*68-x1)*fall,y1+(h-y1)*fall,()=>{
    c.rotate(Math.atan2(y2-y1,x2-x1)*(1-fall)+fall*i*.036)
    const w=Math.hypot(x2-x1,y2-y1)
    rect(0,-3,w,6,col);dot(0,0,4,col);dot(w,0,4,col)
   })
  }
  for(let d of [-1,1]){
   bone(9*d,-69,19*d,-37,d);bone(19*d,-37,24*d,-6,d*2)
   bone(20*d,-118,38*d,-91,d*3);bone(38*d,-91,52*d,-108,d*4)
   for(let i=0;i<5;i++)bone(0,-118+i*8,d*(23-i*2),-111+i*8,d*(5+i))
  }
  bone(0,-134,0,-63,10);bone(-14,-69,14,-69,11)
  if(reptile)for(let i=0;i<10;i++)dot(-8-i*8,-68+fall*48+i*4,7-i*.45,col)
  at(77*fall,-149+fall*130,()=>{
   c.rotate(.6*fall)
   if(reptile){
    path('M-22 -6L-13 -19L9 -15L49 4L45 12L-8 10Z',col)
    dot(3,-5,7,ink);dot(39,4,3,ink)
    for(let k=13;k<44;k+=8)path('M'+k+' 10l3 6l3 -6Z',col)
    at(-7,13,()=>{c.rotate(.46*clamp((age-.49)*4,0,1));rect(0,0,52,5,col)})
   }else{
    ellipse(0,-5,19,18,col)
    path('M-15 2H15L11 14H-11Z',col)
    for(const d of [-1,1])ellipse(8*d,0,5.8,6.5,ink)
    path('M0 4L-3 10H3Z',ink)
    const gap=clamp((age-.49)*12,0,3)
    rect(-10,15+gap,20,5,col)
    for(let k=-6;k<=6;k+=4)rect(k,12,1.4,6+gap,ink)
   }
  })
  if(age<4)for(let i=0;i<12;i++){
   const p=(age*.88+i*.15)%1
   c.globalAlpha=(1-p)*.36*clamp(4-age,0,1)
   dot(Math.sin(i*17+age*3)*(16+p*20),-94+fall*68-132*p,6+p*16,'#bacbd4')
  }
 })
 return true
}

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
function thunderUI(){
 if(executing())return
 const elite=jail.elite?.alert?jail.elite:jail.hunter
 if(elite?.h>0&&elite.x<cam+1440){
  panel(720,52,440,'EXECUTIONER',gold)
  rect(506,100,428,9,ink);rect(509,101,422*elite.h/elite.max,6,red)
 }
 if(bag[slot]!==7)return
 const p=reload?thunder.turn/thunder.duration:(thunder.hold||0)/chargeSeconds
 rect(24,122,245,42,ink)
 label(reload?'CRANKING':!mag[7]?ammo[7]?'R   CRANK':'NO BOLTS':p===1?'RELEASE   /   STORM':'HOLD FIRE   /   CHARGE',34,145,16,p===1?cyan:gold)
 rect(34,151,219,6,'#384257');rect(34,151,219*p,6,cyan)
}

// The crosscut opens into a deserted service bar before the final stairs.
function mineBar(i){
 const warm=i===9
 rect(33,196,398,377,ink)
 rect(45,211,374,354,grad(211,565,'#141323','#442d39','#2a1629'))
 for(let row=0;row<3;row++){
  const b=304+row*63
  rect(48,b,369,12,'#985133')
  for(let k=0;k<12;k++)at(69+29*k,b,()=>{
   if((k+row*2+i)%5===0)return
   const f=['#467368','#92512e','#743747'][(i+row+k)%3]
   rect(-9,-28,18,28,f);rect(-4,-41,8,14,f);rect(-3,-39,2,29,'#ffffff55')
   rect(-8,-21,16,11,'#e7be84')
  })
 }
 rect(10,448,448,146,'#562d2b')
 for(let j=0;j<9;j++){
  rect(15+j*49,454,45,132,j%2?'#85402b':'#77362a')
  dot(34+j*49,471,4,'#dda771')
 }
 rect(2,437,459,20,ink);rect(4,439,455,7,'#e99857')
 for(let u of [86,218,368])at(u,604,()=>{
  if(!warm&&u===218)c.rotate(.89)
  path('M-26 0L-13 -97H13L26 0M-18 -38H18',null,ink,9)
  rect(-42,-115,84,23,'#a93736');ellipse(0,-115,43,9,'#df6445')
 })
 halo(224,236,194,warm?'#ff6a3055':'#4143ff66')
}
