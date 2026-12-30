// Two floors share one continuous shaft. Only the shaft connects the routes.
const shaftX=25900,shaftRadius=88,squeezeX=24900,vaultFloor=crest+1060
const caveEnd=railX+5730,wallAbove=shaftX+650,wallBelow=shaftX-295
const shrineX=shaftX+2750,winchX=shaftX-600,spires=[24130,25500]
const shrinePass=shaftX+1860
const rifts=[[27680,28010],[28820,29185]]
// The same teeth define the silhouette and the lethal contact points.
const pitSpikes=new Map(rifts.map(([a,b])=>{
 const count=Math.ceil((b-a)/32)
 return [a,Array.from({length:count},(_,i)=>({
  u:a+(i+.5)*(b-a)/count,tip:70+(i*37+a)%61
 }))]
}))
function riftAt(u){return rifts.find(([a,b])=>u>a&&u<b)}
function atWisdomShrine(){return jail?.inCave&&jail.lower&&Math.abs(x-shrineX)<475}
function caveStart(id,save){
 casaStart(45,false)
 naveWidth=caveEnd
 Object.assign(jail,{inCave:true,casaID:id,plaza:true,lower:id===47})
 if(id>=48)Object.assign(jail,{wisdom:true,ladder:1})
 x=jail.lower?shaftX:id===48?wallAbove+425:23840;y=jail.lower?vaultFloor:crest
 if(id>=49)x=railX+(id===49?-230:570)
 if(id===50){jail.transfer=transferEnd;stationPatrol()}
 cam=x-510;jail.pan=(jail.lower?620:530)-y;grenades=3;ammo[2]=30
 if(save)reachCheckpoint(id)
}
function useAltar(){
 if(!ground||!jail.lower)return false
 if(!jail.wisdom&&Math.abs(x-shrineX)<165){
  jail.wisdom=prayer=true;hp=100;release();sound('prayers');burst(x,y-95,cyan,42)
  return true
 }
 if(jail.wisdom&&!jail.ladder&&Math.abs(x-winchX)<140){
  jail.ladder=.001;sound('rack');return true
 }
 return false
}
function nearLadder(){return jail.lower&&ground&&jail.ladder===1&&Math.abs(x-shaftX)<95}
function startClimb(){
 if(!nearLadder()||dodgeTime||ray||throwCD||punchTime||thunder.hold!=null)return false
 release();ground=duck=false;v=vy=jump=0;x=shaftX;jail.climbing=true
 return true
}
function shaftCamera(){
 const depth=clamp((y-crest)/(vaultFloor-crest),0,1)
 jail.pan=530-crest+depth*(90+crest-vaultFloor)
}
function climbShaft(dt){
 const before=y
 y=Math.max(crest,y-dt*300)
 if(Math.floor(before/64)!==Math.floor(y/64))sound('step',.45)
 x=shaftX;cam=x-510;shaftCamera()
 if(y===crest){
  jail.climbing=jail.lower=false
  v=355;vy=-540;jail.dismount=true
 }
}
function caveWalk(dt){
 if(x<23500)return
 if(x>=railX-300||jail.casaID>=49)return railWalk(dt)
 if(jail.dismount&&ground)jail.dismount=false
 if(!jail.lower&&Math.floor(time*.53)!==Math.floor((time-dt)*.53))sound('drip')
 if(x>23700&&jail.casaID===45){jail.casaID=46;reachCheckpoint(46)}
 if(jail.casaID>=46)x=Math.max(23690,x)
 if(jail.ladder&&jail.ladder<1){
  const old=jail.ladder
  jail.ladder=Math.min(1,old+dt*.45)
  if(Math.floor(old*10)!==Math.floor(jail.ladder*10))sound(jail.ladder===1?'thump':'boltRatchet',.58)
 }
 function stopAt(u,r){
  if(Math.abs(x-u)<r){x=u+r*Math.sign(x-u||-1);v=0}
 }
 if(!jail.lower&&x>wallAbove){
  if(ground&&x>wallAbove+110&&jail.casaID!==48){
   jail.casaID=48;reachCheckpoint(48)
  }
  if(y>crest){
   const [a,b]=riftAt(x)
   x=clamp(x,a+1,b-1);v=0
   for(const spike of pitSpikes.get(a)){
    if(Math.abs(x-spike.u)<=20&&y>=crest+spike.tip){
     hp=vy=0;burst(x,y,red,20);sound('hurt');break
    }
   }
   return
  }
 }else if(y>crest&&!jail.lower)jail.lower=jail.falling=true
 if(jail.lower){
  if(y<vaultFloor-425)x=clamp(x,shaftX-58,shaftX+58)
  x=clamp(x,winchX-100,shrineX+315)
  if(y>vaultFloor-93)stopAt(shrinePass,55)
  if(ground&&jail.casaID!==47){jail.casaID=47;reachCheckpoint(47);sound('thump');burst(x,y-8,gold,24)}
  if(ground)jail.falling=false
  if(jail.falling)shaftCamera()
  else jail.pan=620-vaultFloor
 }else{
  jail.pan+=(530-crest-jail.pan)*(1-Math.exp(-8*dt))
  for(const u of spires)if(y>crest-93)stopAt(u,55)
  if(!ground||!duck)stopAt(squeezeX,136)
  if(x>24405&&jail.rattle==null){jail.rattle=0;sound('rack');sound('thump')}
  if(jail.rattle!=null&&jail.rattle<2){
   jail.rattle+=dt
   if(Math.floor(jail.rattle*5)!==Math.floor((jail.rattle-dt)*5))sound('boltRatchet',.48)
  }
  x=Math.min(x,caveEnd-240)
 }
 const wall=jail.lower?wallBelow:wallAbove
 if(!dodgeTime||!jail.wisdom)stopAt(wall,52)
 else if(Math.abs(x-wall)<20&&!jail.arcing){
  jail.arcing=true;burst(wall,y-82,cyan,26);sound('wardSnap')
 }
 if(Math.abs(x-wall)>35)jail.arcing=false
}
function caveUI(){
 if(jail.wisdom){
  rect(24,264,257,33,ink)
  label(rollCooldown?'ROLL   '+rollCooldown.toFixed(1):'V   /   SPECTRAL ROLL',152,286,16,cyan,'center')
  rect(30,293,245*(1-rollCooldown/2),3,cyan)
 }
 if(!ground||!jail.lower)return
 if(!jail.wisdom&&Math.abs(x-shrineX)<165)panel(720,658,490,'[E]   Heed the prayers',gold)
 if(!jail.ladder&&Math.abs(x-winchX)<140)panel(720,658,400,'[E]   Lower ladder',gold)
 if(nearLadder())panel(720,663,380,'[W]   Climb',gold)
}
function ladderPose(){
 // Hold each rung for half a stride, then reach past the opposite hand.
 const rise=vaultFloor-y
 const sway=3*Math.sin(rise*Math.PI/32)
 function grip(side){
  const phase=(rise+(side>0?32:0))%64
  const t=clamp((phase-32)/32,0,1)
  return phase-64*t*t*(3-2*t)
 }
 at(x,y,()=>{
  c.lineCap=c.lineJoin='round'
  function limb(line,w,color){
   path(line,null,ink,w+7);path(line,null,color,w)
  }
  for(const d of [-1,1]){
   const hand=-180+grip(-d),foot=-24+grip(d)
   const knee=d*(21+(8-foot)*.23)
   limb('M'+d*13+' -68L'+knee+' '+(-39+foot*.43)+'L'+d*19+' '+(foot-9),19,'#454962')
   at(d*19,foot,()=>{
    rect(-13,-19,26,22,ink);rect(-10,-16,20,10,'#252741');rect(-10,-4,20,4,'#66637a')
   })
   const elbow=d*(35+(hand+180)*.35)
   limb('M'+(sway+d*22)+' -121L'+elbow+' '+((hand-121)/2+5)+'L'+d*31+' '+hand,18,'#197ad6')
   dot(d*31,hand,13,ink);dot(d*31,hand,10,'#46baff')
   rect(d*31-7,hand-3,14,3,'#1461ad')
  }
  at(sway,0,()=>{
   path('M-30 -128L0 -139L30 -128L22 -63H-22Z','#343951',ink,6)
   for(const d of [-1,1]){
    dot(d*24,-121,13,'#2084da')
    rect(d*16-4,-128,8,48,'#15182d')
   }
   rect(-25,-78,50,13,ink);rect(-9,-76,18,8,'#636881')
   // Rear view, matching ears, blue neck and a trailing mane.
   path('M-17 -125L-25 -155L-30 -188L-11 -171H11L30 -188L25 -155L17 -125Z','#197ad6',ink,5)
   path('M-23 -174L-16 -163L-21 -155ZM23 -174L16 -163L21 -155Z','#57c9ff')
   path('M-18 -157L-11 -176L4 -185L3 -178L16 -170L21 -145L14 -149L20 -127L11 -131L14 -109L3 -114L-4 -94L-16 -120L-21 -114L-16 -144L-22 -138Z','#090f23')
   path('M-7 -169L4 -159L-6 -163L8 -132L-3 -140L1 -116L-13 -146Z','#343660')
  })
 })
}

function caveField(u,b,h){
 at(u,b,()=>{
  halo(0,-h/2,245,'#00ffac35')
  rect(-19,-h,38,h,'#34ffac38')
  for(let j=-1;j<=1;j++){
   let line='M0 0'
   for(let i=1;i<32;i++)line+='L'+(j*12+9*Math.sin(i*38+j*7+Math.floor(time*22)))+' '+(-i*h/32)
   path(line+'L0 '+(-h),null,j?'#47ffc2':'#e0ffdc',j?2:4)
  }
  for(const d of [1,-1])at(0,d===1?0:-h,()=>{
   c.scale(1,d)
   path('M-58 0V-17L-26 -40H26L58 -17V0Z','#264556',ink,6)
   rect(-24,-40,48,7,'#92ffbd')
   for(let k=-2;k<=2;k++)rect(k*14-4,-21,8,13,'#38ebaf')
  })
 })
}
function caveBones(u,b){
 at(u,b-27,()=>{
  c.scale(.65,.65)
  for(const d of [-1,1]){
   boneLeg(93,0,164,d*17,10);boneLeg(164,d*17,236,21,10)
   boneLeg(36,0,83,28*d,9)
  }
  for(let j=0;j<5;j++)ellipse(36+j*13,0,10,30-j*3,'#cfbc94')
  boneLeg(0,0,100,0,10);c.rotate(-.65);skullFace(false,1)
 })
}
function caveWeb(u,b){
 at(u,b,()=>{
  for(let j=0;j<7;j++)path('M0 0L'+j*31+' '+(169-j*27),null,'#bec8df66',2)
  for(let k=1;k<6;k++)path('M0 '+k*29+'q'+k*8+' '+(-k*13)+' '+k*32+' '+(-k*28),null,'#bec8df55',2)
 })
}
function treasureHeap(u,w,h){
 if(Math.abs(u-cam-720)>1100)return
 at(u,vaultFloor,()=>{
  halo(0,-h*.52,w*1.5,'#ff94004a')
  path('M-'+w+' 0Q0 -'+2*h+' '+w+' 0Z',grad(-h,0,'#ffca56','#b6611c','#582419'))
  for(let i=0;i<360;i++){
   const a=Math.sin(i*18.32971+u+i*i*.031)*.99,p=a*w,b=-h*(1-a*a)*((i*43)%101)/100
   ellipse(p,b,12,6,'#864018');ellipse(p,b-3,12,5,['#f39b26','#ffde69','#cc7117','#ffe89a'][i%4])
   if(i%23===0)at(p,b-7,()=>{
    path('M-13 -6L-6 -13H8L15 -6L0 9Z',['#fa3372','#37cbd2','#71ff98'][i%3],ink,2)
    path('M-11 -6L0 -11L-3 0Z',white)
   })
   if(Math.sin(i*43+time*3)>.994)path('M'+p+' '+b+'l0 -24m-9 12h18',null,'#fffdd7',3)
  }
 })
}
function strongbox(u,b){
 at(u,b,()=>{
  path('M-98 -66V-128Q0 -164 98 -128V-66Z','#462028',ink,7)
  for(let j=0;j<32;j++)ellipse(-86+j%16*11,-76-19*Math.sin(j*2.5),11,6,j%2?gold:'#fff0a1')
  rect(-105,-76,210,76,ink);rect(-99,-70,198,64,'#813c24')
  for(const k of [-84,68])rect(k,-132,16,128,'#df9037')
  rect(-100,-75,200,10,gold);rect(-16,-74,32,32,gold);dot(0,-57,6,ink)
 })
}
function paintedHorse(){
 at(shrineX,vaultFloor-327,()=>{
  halo(0,28,370,'#ff723132')
  const paint='#d88950'
  for(const d of [-1,1])at(0,0,()=>{
   c.scale(d,1)
   for(let i=0;i<3;i++)at(165+i*49,85-26*i,()=>{
    dot(0,-22,9,paint)
    path('M0 -10V27L-13 56M0 27L12 56M-20 -22L-13 2H14L23 -22',null,paint,6)
   })
   path('M132 -54l36 -30 35 24 42 -37 31 25 37 -46',null,paint,8)
  })
  path('M-184 -186L-18 -214L-157 -220Z','#62c5e4');dot(-157,-202,19,cyan)
  path('M-82 31Q-149 21 -151 109L-109 61L-127 109L-78 63L-86 105L-65 139L-93 175H-51L-36 132L-41 94L-21 86L18 119L8 167H36L43 106L12 56L37 -25L94 -52L124 -11L142 -30L108 -82L42 -74L49 -93L98 -124L147 -107L155 -130L105 -148L78 -126L74 -168L111 -149L135 -164L98 -204L91 -236L79 -213L57 -239L58 -208L-23 -178L11 -176L-60 -133L-5 -140L-68 -86L-28 -96Z','#2586cd','#67ceee',4)
  path('M-69 37L9 -100L-16 21L-6 57L-44 69Z','#145699')
  path('M78 -196L101 -190L86 -185Z',red);halo(87,-190,22,'#ff2500aa')
  for(let i=0;i<170;i++)rect(160*Math.sin(i*21),195*Math.cos(i*47),3+i%8,3,'#19142155')
 })
 at(shrineX-altar,vaultFloor-642,shrine)
}
function shaftRig(){
 const p=jail.ladder||0
 rect(shaftX-123,crest-301,123,6,'#837367')
 rect(shaftX-123,crest-298,6,493,'#837367')
 rect(shaftX-123,crest+195,winchX-shaftX+123,6,'#837367')
 for(const [u,b] of [[shaftX-123,crest-298],[shaftX-123,crest+195],[winchX,crest+195]]){
  dot(u,b,17,'#51424a');dot(u,b,11,'#ac9270');dot(u,b,5,ink)
 }
 rect(winchX,crest+195,6,735,'#837367')
 at(shaftX,crest-295,()=>{
  for(const d of [-1,1])rect(d*34-4,0,8,24+p*1331,'#c79b68')
  for(let i=0;i<42*p;i++)rect(-42,15+i*32,84,9,'#eed299')
  rect(-57,-18,114,35,'#74482d')
  for(let i=-4;i<=4;i++)rect(i*11-4,-22,8,44,'#daaa68')
 })
 at(winchX,vaultFloor,()=>{
  halo(0,-120,225,'#fc9b4344')
  path('M-90 0L-44 -171H44L90 0Z','#755038',ink,8)
  dot(0,-124,75,ink);dot(0,-124,65,'#967255');dot(0,-124,46,'#322936')
  c.translate(0,-124);c.rotate(p*25)
  for(let i=0;i<6;i++){c.rotate(Math.PI/3);rect(-6,0,12,52,'#bd9063')}
  rect(-9,-10,100,20,gold);dot(91,0,16,ink);dot(91,0,10,red)
 })
}
function caveSpire(){
   path('M-55 0L-39 -60L-21 -33L2 -93L24 -39L40 -64L56 0Z','#46435b',ink,5)
   path('M-21 -33L2 -93L-3 -39L-18 -5Z','#a5c0d7')
}
function caveArt(){
 if(cam+1440>railX)at(railX,crest,railArt)
 if(cam>=railX)return
 const black='#06060e',left=23500
 c.save();c.beginPath();c.rect(left,crest-850,railX-left,2450);c.clip()
 rect(left,crest-850,railX-left,2450,black)
 for(const lower of [false,true]){
  const floor=lower?vaultFloor:crest,h=lower?770:395
  if(floor+galleryPan()<-30||floor-h+galleryPan()>810)continue
  at(0,floor,()=>{
   rect(left,-h,railX-left,h,grad(-h,0,black,'#292536','#111324'))
   for(let i=Math.max(0,Math.floor((cam-left)/155)-1);i*155+left<cam+1650;i++){
    const u=left+155*i
    for(let j=0;j<(lower?6:3);j++)at(u+35*Math.sin(i*42+j*37),-68-j*136,()=>{
     c.rotate(.3*Math.sin(i*27+j))
     path('M-102 -45L-25 -93L82 -75L116 25L13 93L-86 62Z',['#222233','#191925','#292638','#171a2a'][(i+j*3)%4],'#10101c',5)
     path('M-102 -45L-25 -93L82 -75L12 -44L-42 -25Z','#747f9b26')
    })
    at(u,-h,()=>{
     c.scale(1,.54+.46*Math.cos(i*31)**2)
     path('M-105 -130H110V41L62 85L33 61L11 112L-9 55L-64 66L-105 38Z',black)
     if(i%4===1)caveWeb(-50,28)
     if(i%3===1){
      const drop=((time*.53+i*.17)%1)**2
      ellipse(11,111+drop*360,3,7,'#86c0d7')
     }
    })
   }
   rect(left,0,railX-left,270,black)
   for(let i=0;i<65;i++)at(left+i*100,0,()=>{
    path('M0 0H102L79 29L37 46L0 24Z','#252337')
    rect(0,0,100,6,lower?'#ac8058':'#647085')
   })
  })
 }
 at(0,crest,()=>{
  for(const u of spires)at(u,0,caveSpire)
  for(const [a,b] of rifts){
   rect(a,0,b-a,300,grad(0,230,'#222339','#111327',black))
   for(const edge of [a,b])at(edge,0,()=>{
    c.scale(edge===a?1:-1,1)
    path('M-62 0H0L-15 78L-3 121L-48 213L-34 119Z','#302f47')
    path('M-62 0H0L-15 78L-13 18Z','#76c1cc')
    halo(-8,0,62,'#56dcff38')
   })
   rect(a,50,b-a,210,grad(50,235,'#67193300','#ae493e','#261525'))
   for(const {u,tip} of pitSpikes.get(a))at(u,tip,()=>{
    path('M-23 165L-15 68L-9 49L0 0L13 55L22 165Z','#554760','#100e1e',3)
    path('M0 0L-9 49L-15 68L-20 155L-3 99L5 62Z','#ac7a7b')
    path('M0 0L-9 49L3 30L7 33Z','#ffe4c1')
   })
   rect(a,155,b-a,125,grad(155,238,'#06060e00',black))
  }
  at(squeezeX,0,()=>{
   path('M-175 -412H173L87 -107L51 -175L7 -110L-41 -151L-91 -103Z','#343347',ink,6)
   path('M-175 -412H173L70 -201L9 -246L-62 -192Z',black)
   path('M-141 -276L-91 -103L-90 -184ZM7 -110L51 -175L15 -142Z','#748099')
  })
  caveBones(23725,0);caveBones(25120,0);caveBones(wallAbove+315,0)
  at(24600,0,()=>{
   const t=jail.rattle||0,p=clamp(Math.min(t*8,(2-t)*2),0,1)
   halo(0,-130,238,'rgba(255,54,19,'+p*.53+')')
   c.save();c.beginPath();c.rect(-185,-375,370,325);c.clip()
   at(0,174-241*p,()=>{c.rotate(.07*Math.sin(time*25));outlaw(Math.sin(time*19),true)})
   c.restore()
   rect(-111,-70,222,70,'#5f3525');rect(-111,-70,222,9,'#ae7543')
   for(const u of [-90,77])rect(u,-71,13,71,'#332433')
  })
  caveField(wallAbove,0,357)
  rect(shaftX-shaftRadius,-1,shaftRadius*2,430,grad(0,430,'#11101f','#664026','#ffcc6866'))
  halo(shaftX,113,214,'#ffbb4844')
 })
 if(vaultFloor+galleryPan()<1250){
  for(const [edge,d] of [[winchX-235,1],[shrineX+590,-1]])at(edge,vaultFloor,()=>{
   c.scale(d,1)
   path('M-700 -800H24L-20 -628L53 -510L-8 -400L35 -328L-17 -139L44 0H-700Z',black)
   path('M-68 -600L53 -510L-8 -400L35 -328L-17 -139L44 0L-80 -97L-35 -312L-75 -380L10 -502Z','#1a1927')
  })
  for(const [dx,w,h] of [[510,405,228],[945,362,342],[1120,284,155]])treasureHeap(shaftX+dx,w,h)
  strongbox(shaftX+414,vaultFloor);strongbox(shaftX+908,vaultFloor-144)
  caveBones(shaftX+695,vaultFloor)
  for(let j=0;j<10;j++)at(shaftX+1060+j%4*58+Math.floor(j/4)*13,vaultFloor-24*Math.floor(j/4),()=>{
   path('M0 0L6 -22H50L57 0Z','#eda12b','#7c421b',2);rect(8,-21,40,5,'#fff497')
  })
  // A low basalt arch separates the hoard from the candle chamber.
  at(shrinePass,vaultFloor,()=>{
   path('M-490 -850H530L431 -578L303 -525L206 -418L90 -392L-9 -433L-160 -384L-265 -482L-397 -503Z',black)
   path('M-397 -503L-265 -482L-160 -384L-9 -433L90 -392L206 -418L303 -525L147 -481L62 -502L-46 -472L-172 -489L-274 -552Z','#353249')
   caveWeb(-242,-472)
   caveSpire()
   halo(466,-177,274,'#ff85322b')
   for(let j=0;j<3;j++){
    const u=367+j*35,h=32+j*13
    rect(u,-h,9,h,'#ecc79e');ellipse(u+4,-h-7,4,9+Math.sin(time*7+j),gold)
   }
  })
  paintedHorse();caveField(wallBelow,vaultFloor,746)
 }
 shaftRig()
 c.restore()
}
