const guns=[['M9 PISTOL',15,.21,19,1,1.1],['CARBINE',30,.091,13,1,1.55],['12G PUMP',6,.61,15,8,1.8],['MARKSMAN',8,.44,65,1,1.7],['ROCKET',1,.65,120,1,1.75],['ARC PISTOL',16,.19,41,1,1.05],['PLASMA',32,.11,25,1,1.55],['THUNDERBOLT',1,.28,500,1,3]]
const barrelLength=[39,76,69,90,84,46,77,105]
const gripForward=39,gripDown=6,boreY=-12
function gripX(){return gripForward-flash*5}
function shoulder(){return duck?[7,-51]:[0,-111]}
// Mirror and rotate in the same order as hero(), in world coordinates.
function gunPoint(dir,a,localX,localY){
 const [sx,sy]=shoulder(),along=gripX()+localX,down=gripDown+localY
 return {x:x+dir*(sx+along*Math.cos(a)-down*Math.sin(a)),
         y:y+sy+along*Math.sin(a)+down*Math.cos(a)}
}
function ejectCase(i,dir,a){
 const port=gunPoint(dir,a,i===2?17:7,-13)
 const back=165+Math.random()*65,up=315+Math.random()*60
 fx.push({...port,brass:true,shell:i===2,length:[9,13,17,14][i],
  u:v*.42-dir*(back*Math.cos(a)-up*Math.sin(a)),v:-up-50*Math.sin(a),
  angle:a*dir,spin:dir*(13+Math.random()*14),floor:footing()-3,t:1.25})
}
function drawCase(p){
 at(p.x,p.y,()=>{
  c.globalAlpha=Math.min(1,p.t*5)
  c.rotate(p.angle)
  const l=p.length,h=p.shell?7:4
  rect(-l/2-1,-h/2-1,l+2,h+2,ink)
  rect(-l/2,-h/2,l,h,p.shell?'#c62d23':'#cc8424')
  rect(-l/2,1-h/2,l-1,1.5,p.shell?'#ff7461':'#fff2ae')
  rect(-l/2,-h/2,p.shell?5:2,h,gold)
  rect(-l/2-1,-h/2-1,2,h+2,'#ffdb86')
 })
}
function stepCase(p,dt){
 p.angle+=p.spin*dt
 if(p.y<p.floor||p.v<=0)return
 p.y=p.floor
 p.v=p.v>72?-p.v*.34:0
 p.u*=.58;p.spin*=.55
 if(!p.v){p.spin=p.u=0;p.angle=Math.round(p.angle/Math.PI)*Math.PI}
}
function drawTracer(s,duration,width){
 const span=Math.min(duration,s.flight??duration)
 path('M'+s.x+' '+s.y+'l'+(-s.u*span)+' '+(-s.v*span),null,s.enemy?red:gold,width)
}
// Enemy art and firing audio share the player's weapon IDs.
function enemyWeapon(t){
 if(t.launcher)return 4
 switch(t.kind){
  case 'sniper':return 3
  case 'scientist':return 5
  case 'royal':return 6
  case 'agent':case 'swat':case 'enforcer':case 'drone':return 1
  default:return 0
 }
}
function gun(i,motion){
if(i===7)return thunderGun(!!mag[7],(thunder.hold||0)/chargeSeconds)
if(i>=5)return alienGun(i,motion)
if(i===4){
rect(-57,-26,141,28,ink);rect(-51,-23,129,20,'#596948');rect(-50,-21,128,4,'#aeba77')
for(let j of [-56,-22,42,72])rect(j,-28,9,32,ink)
rect(54,-23,7,21,gold);rect(-8,-2,14,18,ink);rect(-5,-35,24,10,ink);rect(15,-33,4,5,red);return}
let l=barrelLength[i]
rect(-7,-8,14,25,ink);rect(-5,-6,9,19,'#52536a')
if(i){path('M-48 -12H5V-2L-36 3L-47 11Z',ink);rect(-44,-9,28,5,'#63647a');if(!motion||i===2){rect(13,-4,12,i==1?26:14,ink);rect(15,4,7,i==1?15:4,'#50516a')}}
const slide=i===0&&motion?12*motion.pump:0
c.translate(-slide,0)
rect(-10,-18,l-8,17,ink);rect(-8,-16,l-13,6,'#878499');rect(0,-15,13,5,'#33384e');rect(l-19,-16,19,7,ink);rect(l-6,-18,6,11,ink);rect(l-24,-20,4,4,ink)
c.translate(slide,0)
if(i==2)rect(22-15*(motion?motion.pump:Math.sin(Math.PI*clamp(cd/.61,0,1))),-9,24,10,'#bf6841')
if(i==3){rect(-9,-29,36,8,ink);rect(0,-22,8,6,ink);rect(24,-31,7,12,ink);rect(29,-29,2,7,cyan)}
if(i==1)for(let j=0;j<5;j++)rect(27+j*6,-15,3,5,ink)
}

function enemyMuzzle(t){
 const reptile=['worker','scientist','enforcer','royal'].includes(t.kind)
 const along=(reptile?40-8*t.kick:35)+barrelLength[enemyWeapon(t)]
 const down=(reptile?6:9)+boreY
 const a=t.a||0
 // Include torso recoil and gait, or the guard's crouch and hit shear.
 const dy=(t.crouched?39:0)+along*Math.sin(a)+down*Math.cos(a)
 const shift=reptile?-6*t.kick:t.stun>0?.17*(dy-108):0
 return {x:t.x+t.dir*(shift+along*Math.cos(a)-down*Math.sin(a)),
         y:t.y+dy-(reptile?Math.abs(t.stride||0)*.24:0)}
}
function enemyGun(t){
 const id=enemyWeapon(t)
 gun(id)
 if(t.flash)at(barrelLength[id],boreY,()=>{
  if(id===5||id===6){
   c.shadowBlur=22;c.shadowColor=cyan;dot(4,0,12,cyan);dot(5,0,7,white)
  }else path('M0 0L14 -12L10 -4L39 0L11 5L16 13Z',white,gold,3)
 })
}
