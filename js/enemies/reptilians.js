function alienGun(id,motion){
 let long=id===6,l=barrelLength[id],light=long?'#4affa4':'#e697ff'
 path('M-11 -17L3 -23H'+(l-14)+'L'+l+' -15V-6L15 1L6 19H-5L-2 -1Z','#1b263c',ink,3)
 if(long){path('M-46 -26L11 -19L8 -9L-47 0Z','#354059',ink,4);rect(18,-2,12,15,ink)}
 if(motion){
  rect(0,-18,l-8,4,"#384266")
  for(let j=0;j<5*motion.charged;j++)rect(14+j*6,-12,3,8,light)
  rect(0,-18,(l-8)*motion.charged,4,light)
  if(!motion.charged)light="#384266"
 }else rect(0,-18,l-8,4,light)
 dot(7,-9,6,'#4b5570');dot(7,-9,3,light)
 rect(l-5,-20,5,15,light)
}
function ellipse(x,y,w,h,f){
 c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill()
}
function greyHead(){
 path('M-32 -20Q-33 -48 0 -48Q33 -48 32 -20Q28 2 9 16Q0 21 -9 16Q-28 2 -32 -20Z','#9da9be',ink,3)
 path('M-30 -24Q-27 -47 7 -45L-10 -37L-21 -11Z','#e7e8dc')
 for(let d of [-1,1])at(0,0,()=>{c.scale(d,1);path('M4 0Q7 -21 26 -21Q24 0 4 0Z','#0b0c20');dot(17,-15,2,'#d6faff')})
 rect(-5,8,10,2,'#494962')
}
function greyBody(animated=false){
 for(let d of [-1,1])at(0,0,()=>{
  c.scale(d,1)
  for(let line of (animated?['M8 17L15 58L8 101L21 107']:['M8 17L15 58L8 101L21 107','M10 -12L31 16L35 58'])){
   path(line,null,ink,13);path(line,null,'#919cb2',8)
  }
  if(!animated)for(let j=0;j<3;j++)path('M35 54l'+(j*5-5)+' 14',null,'#9ba2ba',3)
 })
 path('M-19 -23Q0 -36 19 -23L11 23H-11Z','#a1aaba',ink,3)
 for(let j=0;j<4;j++)rect(-10,-14+j*7,20,2,'#6c748d')
 if(!animated)at(0,-39,greyHead)
}
function reptileHead(){
 path('M-16 16L-24 -10L-38 -21L-22 -22L-28 -36L-8 -29L-2 -39L12 -28L21 -16L45 -9L40 7L15 12L10 21Z','#609550',ink,3)
 path('M-21 -21L-6 -26L14 -22L22 -13L0 -18L-12 -7Z','#bbd578')
 path('M-9 -4L9 2L41 -1L37 7L11 11L5 20L-8 16Z','#a3ae62')
 path('M-8 -26L23 -12L4 -8Z',ink);dot(9,-14,3,'#ff7029');rect(9,-17,2,6,ink)
 path('M-7 -27L16 -23L23 -15Z','#36522e')
 dot(35,-8,2,ink);path('M-1 4L12 -2L28 -3L42 0',null,ink,3)
 path('M13 -1L19 -2L17 7ZM31 -2L38 0L33 6Z',white)
}
function lizard(t){
 let lab=t.kind==='scientist',royal=t.kind==='royal',back=lab&&room===3&&t.phase===0&&!t.seen
 let suit=lab?'#f2eee0':royal?'#785633':'#324e55',trim=royal?gold:'#61f1c9'
 let stride=t.stride||0
 if(t.h<=0)path('M-5 37Q-48 66 -28 127Q-27 98 -23 18Z','#548248',ink,4)
 else path('M-5 37Q-40 99 -99 '+(66+stride*.6)+'Q-47 80 -26 12Z','#548248',ink,4)
 if(t.collapse!==1)for(let d of [-1,1]){
  let foot=15*d+stride*d,up=t.h>0?Math.max(0,Math.cos(t.walkPhase)*d)*Math.abs(stride)*1.4:0
  let leg='M'+d*12+' 29L'+(d*14+stride*d*.5+up)+' '+(67-up)+'L'+foot+' '+(98-up)
  path(leg,null,ink,25);path(leg,null,'#34374c',17)
  rect(foot-12,87-up,34,20,ink);rect(foot-9,100-up,27,3,'#545871')
 }
 c.translate(-t.kick*6,-Math.abs(stride)*.24);c.rotate(-t.kick*.07)
 path('M-32 -13L-8 -30H14L31 -11L24 20L37 66H-37L-29 29Z',suit,ink,4)
 if(lab){
  path('M-19 -22L5 9L19 -21L10 0L9 62H-2L1 8Z','#75838e')
  rect(-24,30,15,20,'#c1c6c8');rect(-22,32,11,5,'#b23f49')
 }else{
  rect(-28,-15,56,47,ink);rect(-21,-11,43,32,suit);rect(-16,4,33,4,trim)
  for(let k=0;k<4;k++)rect(-26+k*14,28,11,20,'#151c28')
 }
 if(t.kind==='worker'){
  path('M-27 -16L-12 -24L0 -4L12 -24L27 -16L31 44H-31Z','#f3772e',ink,3)
  for(let d of [-1,1])rect(d*16-4,-12,8,53,'#fff396')
  rect(-28,23,56,8,'#fff396')
 }
 at(0,-42,()=>{reptileHead();if(royal)path('M-30 -12L-34 -54L-15 -36L3 -57L23 -25Z',gold,ink,3)})
 if(t.executioner&&t.h>0)return executionArmor(t)
 if(t.feeding&&t.h>0){
  path('M-16 -8L16 14L57 -7',null,ink,20);path('M-16 -8L16 14L57 -7',null,suit,14)
  path('M39 9Q63 -33 86 9',null,ink,4)
  path('M35 6H89L82 51H43Z','#879296',ink,4);ellipse(62,6,26,6,gold)
  return
 }
 if(t.working&&t.h>0){
  if(t.kind==='worker'){
   sortHands(t,suit)
   return
  }
  for(let d of [-1,1]){
   const hand=48+d*16,level=-15+6*Math.sin(time*4+d)
   const arm='M'+d*18+' -6L'+(23+d*20)+' 18L'+hand+' '+level
   path(arm,null,ink,21);path(arm,null,suit,14)
   dot(hand,level,10,ink);dot(hand,level,7,'#91ae61')
  }
  return
 }
 at(0,0,()=>{
  c.rotate(back?1.1:t.a-t.kick*.18);c.translate(-8*t.kick,0)
  if(t.h>0)at(40,6,()=>{gun(enemyWeapon(t));if(t.flash){c.shadowBlur=24;c.shadowColor=trim;dot(lab||t.kind==="worker"?46:78,-13,15,trim)}})
  path('M-21 -8L-8 17L36 12',null,ink,22);path('M-21 -8L-8 17L36 12',null,suit,15);dot(37,11,9,'#7d9c51')
 })
 if(t.barrier>0){
  path('M40 -75Q96 0 39 81L27 72Q64 0 25 -65Z','#54e9ff66',cyan,3)
  for(let j=-2;j<=2;j++)rect(47-Math.abs(j)*5,j*22,13,2,cyan)
 }
}
function brute(t,hasHead=true){
 let f='#70462e',p='#ea9874'
 const progress=t.wind&&t.duration?1-t.next/t.duration:0
 const lift=t.attack===0&&t.wind?Math.min(1,progress*2.4,(1-progress)*7):0
 const charge=t.attack===2&&t.wind?progress:0
 if(t.h>0&&t.spin)return spinningBear(t)
 const flex=t.boss?lift:t.wind?1:0
 const sway=t.sway||0,dip=t.dip||0
 for(let d of [-1,1])at(0,0,()=>{
  c.scale(d,1)
  const stride=(t.stride||0)*d,up=(t.weight||0)*Math.max(0,Math.cos(t.walkPhase||0)*d)*13
  const knee=38+stride*.6+dip*.38
  const leg='M21 '+(31+dip*.55)+'L'+knee+' '+(70-up)+'L'+(34+stride)+' '+(93-up)
  path(leg,null,ink,41);path(leg,null,'#46364f',34)
  at(stride,-up,()=>{
   path('M12 88L21 72L27 81L34 70L46 90L62 95L68 104H12Z','#553124',ink,3)
   for(let j=0;j<4;j++)path('M'+(32+j*10)+' 99l3 10 4 -10Z','#e4c092',ink,1)
  })
 })
 c.translate(sway,dip)
 if(charge||t.push)c.scale(.84,1)
 path('M-69 -22Q-63 -87 -16 -72L0 -65L16 -72Q63 -87 69 -22L42 27L25 15L0 54L-25 15L-42 27Z','#553124',ink,4)
 if(!hasHead){ellipse(0,-62,29,12,ink);ellipse(0,-63,23,7,'#849bad');rect(-17,-68,34,9,'#263c4c')}
 for(let d of [-1,1])at(0,0,()=>{
  c.scale(d,1)
  path('M4 -45Q58 -78 56 -14L31 41L0 60Z',f,ink,3)
  path('M0 -14L39 -26L26 5L0 12Z','#563e57')
  if(!charge&&!t.push)at(43,-28,()=>{
   {
    const impact=t.h>0?(t.slam||0):0
    c.scale(1,1+.18*impact)
    c.rotate(-flex*2.51+impact*.32-(t.wind&&t.attack===1?.86*progress:0))
   }
   path('M-18 3Q8 -42 37 -7L40 29Q68 44 57 93L22 101L9 57L-6 34Z',f,ink,4)
   path('M21 -12L34 10L29 31L12 4Z','#c7969a')
   path('M9 51L54 37L60 67L14 80Z','#31364b',ink,3)
   path('M16 58L52 48',null,p,4)
   for(let j=0;j<3;j++)path('M'+(22+j*13)+' 91l4 19 8 -23Z','#dec49f',ink,2)
  })
  path('M22 -38Q78 -106 56 -21',null,'#37636d',7)
  path('M19 -58L45 -62L66 -48L77 -24L62 -33L61 -20L44 -38L40 -29Z','#93603b',ink,2)
 })
 rect(-17,-26,34,58,'#252538');rect(-5,-22,10,48,p)
 if(charge||t.push)c.scale(1/.84,1)
 if((charge||t.push)&&t.h>0)cupPower(t,true,charge,t.push)
 if(hasHead)at(0,-57,()=>{c.scale(.63,.63);if(charge||t.push)turnedHead();else greyHead()})
}
function labActor(t){
 if(t.bones&&skeleton(t))return
 if(t.kind==='calf')return drawCalf(t)
 if(t.kind==="clone")return drawClone(t)
 if(room>=8&&cityActor(t))return
 if(t.fromTrain&&t.entry<1&&t.h>0&&!t.projected)return at(t.x,642,()=>{
  const scale=.72+.28*t.entry
  c.scale(scale,scale);c.translate(-t.x,-642)
  labActor({...t,projected:true})
 })
 if(room===6&&t.base&&!t.raised&&beltRise(x)>0)return at(0,beltRise(x),()=>labActor({...t,raised:true}))
 if(room===6&&t.home>unload&&belt&&!belt.done){
  if(t.home!==12070)return
  if(x<flaps-160)return
  return at(0,beltRise(x)-beltRise(flaps),()=>guard({...t,surprised:true}))
 }
 if(t.kind==='security'||t.kind==='swat'||t.kind==='tsa')return guard(t)
 if((room===5&&rupture<2.25&&t.boss)||(room===4&&rupture<2.25&&t.kind==='grey'))return
 at(t.x,t.y,()=>{
  if(t.h<=0){c.translate(-t.x,-t.y+(t.base?t.base-642:0));fallen(t);c.scale(t.dir,1)}
  if(t.stun>.04){c.shadowColor=white;c.shadowBlur=14}
  if(t.boss&&t.h>0&&t.slam){
   for(let d of [-1,1])at(96*d,194,()=>{
    c.globalAlpha=t.slam;c.scale(d,1)
    path('M-46 0L-83 -64L-22 -22L-18 -95L12 -23L65 -69L38 -14L119 -26L68 0Z','#ffae43')
   })
  }
  if(t.boss&&!t.freed&&t.h>0)for(let d of [-1,1])path('M'+d*330+' -300L'+d*135+' 65',null,'#879097',13)
  at(0,t.h>0&&t.kind==='grey'?Math.sin(time*4)*4:0,()=>{
   c.scale(t.dir,1)
   if(t.boss){
    const height=bossHeight(t)
    c.translate(0,200*(1-height))
    c.scale(1.74,1.87*height)
    if(t.h>0&&t.h<=t.max/2){c.shadowColor=red;c.shadowBlur=15}
   }
   if(t.kind==='grey')psychic(t)
   else if(t.boss)brute(t)
   else lizard(t)
  })
  if(t.h>0&&t.alert&&!t.boss){rect(-37,-124,74,8,ink);rect(-35,-122,70*t.h/t.max,4,red);if(t.barrier)rect(-35,-131,70*t.barrier/240,4,cyan)}
 })
}
