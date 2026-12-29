const rally=2380,soloX=3740,regroup=4320,crossfire=5500
let fragDrop=false
function worldWidth(){return route==='below'?naveWidth: scene==='range'?2880:route==='tracks'?holeX:upstairs?lengthA:5760}
let ambush='waiting',ammoBox=true
function setTracks(){
 ambush='solo';ammoBox=true;fragDrop=false
 boxes.push(3510,crossfire-340,crossfire+216)
 targets=[{guard:true,solo:true,kind:'swat',x:soloX,y:534,dir:-1,t:0,max:190,h:190,next:.65,fall:0,stun:0,alert:false,flash:0,burst:0}]
 supplies=[{x:2660,heal:100,open:0,used:false}]
 waves=[]
}
function trackFight(){
 if(x>=rally)reachCheckpoint(12)
 if(ambush==='solo'){
  if(targets[0].h>0)x=Math.min(x,soloX+160)
  else{ambush='waiting';fragDrop=true;shots=shots.filter(s=>!s.enemy)}
 }
 if(fragDrop&&Math.abs(x-soloX-88)<78&&y>510){
  fragDrop=false;grenades++;sound('load');burst(soloX+88,604,gold,12);announcePickup('+1 GRENADE')
 }
 if(x>=regroup&&ambush==='waiting')reachCheckpoint(13)
 if(ammoBox&&Math.abs(x-2835)<53&&y>555){
  ammoBox=false
  if(!bag.length){bag=[0];slot=0;mag[0]=15}
  for(let id of bag)ammo[id]+=guns[id][1]*2
  announcePickup('AMMO  +2 MAGS');sound('rack')
 }
 if(ambush==='waiting'&&x>=crossfire){
  ambush='active';sound('brake')
  targets=[[crossfire+850,crossfire+480],[crossfire-840,crossfire-480],[crossfire+1050,crossfire+610]].map(([from,mark],j)=>({
   guard:true,kind:'swat',x:from,y:534,mark,dir:Math.sign(mark-from),t:0,
   max:190,h:190,next:.3+j*.17,fall:0,stun:0,alert:false,flash:0,burst:0
  }))
 }
 if(ambush==='active'){
  x=clamp(x,crossfire-665,crossfire+665)
  if(targets.every(t=>t.h<=0)){ambush='clear';shots=shots.filter(s=>!s.enemy);sound('chime')}
 }
}
function shield(b,dir){
 at(b+62,642,()=>{
  c.scale(dir,1)
  path('M-63 -8L-54 -94L-44 -104H44L62 -82V-8Z','#35434f',ink,4)
  path('M43 -101L60 -82V-12H45Z','#182533')
  rect(-42,-96,81,4,'#839299')
  rect(-36,-84,73,23,ink);rect(-31,-79,63,13,'#5a8292')
  path('M-23 -79H0L-14 -66H-36Z','#accad2')
  rect(-55,-19,114,6,'#141f2a')
  for(let k of [-1,1]){
   rect(40*k-12,-14,24,14,ink)
   dot(42*k,-55,3,'#94a4b1')
  }
  path('M-68 -3L-45 -49L-45 -34L-58 -3Z','#617381',ink,2)
  path('M26 -52L38 -42L26 -32L30 -42Z',gold)
  c.scale(dir,1);label('SWAT',0,-35,14,white,'center')
 })
}
function trackSetup(){
 for(let u of [2220,3040,3450,4030,4700,5100,5910,6420])at(u,642,()=>{
  path('M-37 0L0 -105L37 0M0 -106V-211',null,'#10131f',7)
  rect(-28,-228,56,36,ink);rect(-22,-221,44,22,'#ffe3a3')
  path('M-20 -196L-95 0H95L20 -196Z',grad(-196,0,'#ffd58330','#ffe6a506'))
 })
 for(let u of [2440,3090,4180,4850,6340])at(u,642,()=>{
  rect(-55,-55,110,55,ink);rect(-50,-50,100,42,'#414951')
  rect(-49,-49,98,4,'#767f7c')
  for(let k of [-1,1])rect(k*35-5,-53,10,52,'#222734')
  label('POLICE',0,-23,13,'#b3b4a8','center')
 })
 if(ammoBox)at(2835,642,()=>{
  rect(-34,-45,68,45,ink);rect(-29,-39,58,33,'#346a71')
  rect(-29,-39,58,4,cyan);label('AMMO',0,-15,16,white,'center')
 })
 shield(boxes[0],-1);shield(boxes[1],-1);shield(boxes[2],1)
 if(fragDrop)at(soloX+88,610+Math.sin(time*5)*4,()=>{
  rect(-53,-54,106,22,ink);label('GRENADE',0,-38,16,gold,'center')
  c.scale(1.45,1.45);c.shadowColor=gold;c.shadowBlur=9;grenadePair()
 })
 at(crossfire,260,()=>{
  rect(-208,-37,416,57,ink)
  label('SERVICE ACCESS   /   06',0,0,24,'#a3adbd','center')
  for(let k of [-1,1])at(k*189,-49,()=>{
   c.shadowColor=red;c.shadowBlur=18;dot(0,0,9,ambush==='clear'?cyan:Math.sin(time*8)>0?red:'#88313c')
  })
 })
}

function wreck(){
 railWall(cam)
 at(-cam,0,()=>{
  at(-320,650,()=>{
   tramCar(true)
   c.globalAlpha=.22+.4*emergencyGlow()
   for(let a of [24,169,314,459])rect(a,-296,132,159,'#ef1836')
   rect(620,-319,158,308,'#ef1836')
  })
  at(1950,575,()=>{c.scale(-1,1);c.rotate(.079);tramCar(false,true)})
  for(let j=0;j<21;j++)at(811+j*44,630,()=>{
   c.scale(.6+j%4*.4,.45+j%5*.32)
   path('M-40 0L-20 -19L-6 -42L19 -24L31 0Z',j%2?'#535061':'#272537',ink,3)
  })
  for(let j=0;j<19;j++){
   let f=(time*.44+j*.17)%1
   dot(1010+Math.sin(j*35+f)*81,421-387*f,22+f*44,'#6c697933')
   dot(1020+Math.sin(j*2)*92*f,527+f*103,3*(1-f),gold)
  }
  if(route==='tracks'){trackSetup();eyeDoor()}

 })
}
const windup=.42,beamDuration=1
