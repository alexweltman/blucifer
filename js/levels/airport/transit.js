const departurePA=typeof Audio==='function'?new Audio('audio/voiceovers/den-departure.wav'):null
const tramBrake=12.95,tramStop=14.3
const arrivalPA=typeof Audio==='function'?new Audio('audio/voiceovers/den-arrival.wav'):null
const arrivalEnd=9.4,doorsReady=arrivalEnd+1.1
const voiceClip=name=>typeof Audio==='function'?new Audio('audio/voiceovers/'+name+'.wav'):null
const linePA=voiceClip('a-line'),labPA=voiceClip('containment'),guardRadio=voiceClip('charlie-six')
if(labPA)labPA.loop=true
let activePA=null,radioStart=null
function syncTramAudio(){
 let next=null,offset=elapsed
 if(!paused&&!testing&&!home&&hp>0){
  if(route==='station'&&elapsed<arrivalEnd)next=arrivalPA
  else if(route==='ride'&&elapsed<12.3)next=departurePA
  else if(route==='below'){
   if(jailDialogue()){next=boWarning;offset=jail.call}
   if(room===7&&doorTime>0&&doorTime<5){next=linePA;offset=doorTime}
   if(room===4&&!enteredTesting&&rupture>=2.25){
    offset=(rupture-2.25)%30
    next=labPA
   }
   if(room===8&&radioStart!==null&&clock-radioStart<7.8){next=guardRadio;offset=clock-radioStart}
  }
 }
 if(activePA!==next){
  if(activePA)activePA.pause()
  activePA=next
  if(next&&!next.error){
   next.volume=next===guardRadio?.53:.72;next.muted=muted;next.currentTime=offset
   next.play().catch(()=>{})
  }
 }
 if(activePA)activePA.muted=muted
}
let route='',elapsed=0,rideSave,rolling=0
function travel(part,retry=false){
 tramWalk=0;alarmWait=0
 route=part;elapsed=rolling=0;upstairs=cleared=false;release();paused=false
 boxes.length=0;loot=[];targets=[];shots=[];fx=[];hitStop=punchTime=throwCD=reload=flash=hurt=cd=pickupUntil=0
 x=120;y=642;cam=v=vy=0;ground=true
 if(part==='stairs'){
  if(!retry)rideSave={bag:[...bag],mag:[...mag],ammo:[...ammo],slot,hp}
  else {bag=[...rideSave.bag];mag=[...rideSave.mag];ammo=[...rideSave.ammo];slot=rideSave.slot;hp=rideSave.hp}
  x=landing;y=642;stairsPhase=(time*150)%30
  targets=[1450,2330,3210].map((start,j)=>({start,x:start,y:upStep(start)-108,h:57,max:57,guard:true,dir:-1,fall:0,stun:0,next:.82,flash:0,t:0,index:j}))
 }
 if(part==='station'){x=landing;v=150}
 if(part==='ride'||part==='stop')x=450
 if(activePA){activePA.pause();activePA=null}
 syncTramAudio()
 if(part==='tracks'){setTracks();x=460;sound('rack')}
 if(part==='below'){cathedralStart();sound('thunder')}
 reachCheckpoint(({station:6,ride:7,stop:8,tracks:9,below:10})[part])
}
function transitStep(dt){
 elapsed+=dt
 if(route==='stop'||route==='tracks'&&x<1280){
  alarmWait-=dt
  if(alarmWait<=0){
   sound('tramAlarm',route==='stop'?1:.36*clamp((1280-x)/820,0,1))
   alarmWait=1.45
  }
 }
 if(route==='stop'&&tramWalk){
  tramWalk+=dt;walk+=dt*9;v=218
  x=tramWalk<1.35?450+315*tramWalk/1.35:379+81*(tramWalk-1.35)/.55
  if(tramWalk>=1.9){travel('tracks');return true}
 }
 if(route==='station'&&elapsed>=6.5&&elapsed-dt<6.5)sound('brakeTrain',.28)
 if(route==='station'&&elapsed>=arrivalEnd&&elapsed-dt<arrivalEnd)sound('rack',.48,'doors')
 if(route==='stairs'){
  let d=Math.min(rideDistance,elapsed*150)
  let previous=y
  y=642-slope*Math.min(d,490,rideDistance-d)
  for(let s of shots)s.y+=y-previous
  for(let p of fx)p.y+=y-previous
  for(let t of targets){
   if(elapsed>12&&t.h<=0&&t.y>498){t.y=534;continue}
   let end=460-t.index*98
   t.x=t.h>0?Math.max(end,t.start-elapsed*300):t.x-dt*300
   t.y=upStep(t.x)-108
   if(elapsed>12&&t.h>0){
    let f=clamp((elapsed-12-t.index*.6)/1.05,0,1)
    let goal=targets.find(g=>g.h>0)===t?475:375-80*t.index
    t.x+=(goal-t.x)*f;t.y+=(534-t.y)*f
   }
  }
  if(elapsed>12&&targets.every(t=>t.h<=0)){travel('station');return true}
 }
 if(route==='ride'){
  if(elapsed>=5.85&&elapsed-dt<5.85)sound('rack',.48,'doors')
  if(elapsed>=7.1&&elapsed-dt<7.1)sound('depart',.44)
  if(elapsed<tramStop){
   let speed=clamp(Math.min(elapsed-7.1,(tramStop-elapsed)*.74),0,1)
   rolling+=speed*dt*970
   if(Math.floor(elapsed*2)!==Math.floor((elapsed-dt)*2)&&speed>0)sound('rail',speed*(elapsed<12.3?.27:1))
  }
  if(elapsed>=11.5&&elapsed-dt<11.5)sound('brake',.52,'brakeTrain')
  if(elapsed>=tramStop&&elapsed-dt<tramStop)sound('rack')
  if(elapsed>tramStop+.65)travel('stop')
 }

 return false
}
function panel(px,py,w,txt,color=white,n=21){
 rect(px-w/2,py,w,48,'#111623');rect(px-w/2+6,py+43,w-12,3,'#40b591')
 label(txt,px,py+31,n,color,'center')
}
function signOut(){
 at(8080,325,()=>{
 rect(-63,-235,7,237,ink);rect(183,-235,7,237,ink)
 rect(-229,0,458,102,'#17191e');rect(-220,93,440,4,'#42c19f')
 label('Ground Transportation',-208,36,26);label('& Baggage Claim',-208,72,26)
 path('M146 20L198 73M198 26V73H150',null,white,10)
 })
 if(x>7670&&!cleared&&upstairs)panel(8040,446,405,'Clear the concourse',gold)
}
const slope=.31,rideDistance=1800,landing=555
let stairsPhase=0
function clipArea(left,right,fn){
 if(right<=left)return
 c.save();c.beginPath();c.rect(left,-900,right-left,2700);c.clip();fn();c.restore()
}
function upStep(u){return y-140+(u-landing)*slope}
function escalators(top,base,from,to,distance,outside=false){
 clipArea(from,to,()=>{
 let screenLeft=from-top,screenRight=to-top
 if(outside)at(top,base,()=>{
  c.transform(1,slope,0,1,0,0)
  rect(0,-1250,rideDistance,1600,grad(-660,0,'#24263e','#787e94','#f2eee1','#70738a','#323040'))
  for(let j=0;j<rideDistance;j+=150){
   path('M'+j+' -840q-160 380 0 670',null,'#31354988',4)
   path('M'+(j+4)+' -840q-160 380 0 670',null,'#fff8ea77',3)
  }
  rect(0,-259,rideDistance,120,'#51546a')
  for(let k of [-254,-202,-150,-92])rect(0,k,rideDistance,6,'#fff6d8')
 })
 else{
 rect(from,-400,to-from,1650,grad(-80,800,'#24253b','#9b908c','#39384c'))
 for(let j=Math.floor(screenLeft/252);j<=Math.ceil(screenRight/252);j++)at(top+j*252,0,()=>{
  rect(0,-200,5,1350,'#37344a');rect(6,-200,2,1350,'#d4c1ab')
  rect(28,-200,3,1350,'#555261');rect(32,-200,3,1350,'#555261')
 })
 for(let j=0;j<4;j++)at(top+242+j*474,base+slope*(242+j*474)-424,()=>{
  rect(-140,-12,280,21,ink);rect(-130,-7,260,9,white)
  if(j%2===0)panel(0,66,240,'↑  A Gates',white,20)
 })
 }
 for(let back of [true,false]){
  let Y=base-(back?140:0)
  at(top,Y,()=>{
   c.transform(1,slope,0,1,0,0)
   rect(0,-86,rideDistance,86,'#15243d99');rect(0,-90,rideDistance,9,ink)
   rect(0,0,rideDistance,back?97:650,grad(0,310,'#92929f','#3c4157','#171d32'))
   rect(0,33,rideDistance,6,'#d5cbbd')
   for(let i=0;i<=rideDistance;i+=112)rect(i,-80,5,back?174:500,'#24263866')
   rect(0,0,rideDistance,17,ink)
  })
  let offset=(back?-1:1)*distance%30
  for(let i=Math.floor(screenLeft/30)-1;i<=Math.ceil(screenRight/30)+1;i++){
   let u=i*30+offset
   at(top+u,Y+slope*u,()=>{
    rect(0,-3,31,13,'#414357');rect(0,-3,30,3,'#ded5c4');rect(27,-3,3,10,gold)
   })
  }
  if(back&&route==='stairs'&&elapsed<12)for(let t of targets)if(t.x>-130&&t.x<1550)guard(t)
 }
 for(let side of [0,rideDistance])at(top+side,base+slope*side,()=>{
  if(side)c.scale(-1,1)
  rect(0,-121,19,117,'#363749');rect(3,-117,4,99,'#b0b2ba');dot(9,-107,5,cyan)
  rect(0,-4,33,5,gold)
 })
 })
}
