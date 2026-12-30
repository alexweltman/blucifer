// One campaign per browser origin. Playtest sessions never write to this slot.
const saveKey='blucifer.campaign.v1'
let playtest=false,notice='',noticeEnd=0
const milestones=[1,2,3,4,6,7,8,9,12,13,10,14,16,17,18,19,20,21,23,24,22,25,26,27,28,29,30,31,34,35,36,37,38,32,33,41,42,43,44,45,46,47,48,49,50]
function readSave(){
 try{
  let s=JSON.parse(localStorage.getItem(saveKey))
  if(!s)return null
  // Earlier builds stored arbitrary positions. Resume at the area's entrance.
  if(s.version===1){
   s.id={tomb:1,tunnel:2,terminal:3,stairs:4,station:6,ride:7,stop:8,tracks:9,below:10}[s.zone]
   if(s.id===2){s.bag=[];s.slot=0;s.hp=100}
   if(s.id===3&&s.arrival){Object.assign(s,s.arrival);s.hp=100}
   if(s.id===4&&s.rideSave)Object.assign(s,s.rideSave)
  }else if(s.version!==2)return null
  for(let a of [s.ammo,s.mag])if(Array.isArray(a)&&[5,7].includes(a.length))while(a.length<guns.length)a.push(0)
  if(!milestones.includes(s.id)||!Number.isInteger(s.hp)||s.hp<1||s.hp>100||
   !Array.isArray(s.bag)||s.bag.length>2||s.bag.some(i=>!Number.isInteger(i)||!guns[i])||
   !Number.isInteger(s.slot)||s.slot<0||s.slot>=Math.max(1,s.bag.length)||
   ![s.ammo,s.mag].every(a=>Array.isArray(a)&&a.length===guns.length&&a.every(n=>Number.isInteger(n)&&n>=0)))return null
  return s
 }catch{return null}
}
const localBuild=location.protocol==='file:'||['localhost','127.0.0.1','[::1]'].includes(location.hostname)
function canDebugCharge(){return localBuild&&playtest&&route==='below'&&blessing}
let saved=readSave(),home=true,confirmNew=false,choice=saved?1:0
function menuItems(){
 return confirmNew?['Cancel','Start New Game']:['New Game','Load Game']
}
function menuCenter(i){return 530+i*380}
function menuAt(){
 if(mouse.y<671||mouse.y>741)return -1
 return menuItems().findIndex((_,i)=>(i===0||saved)&&Math.abs(mouse.x-menuCenter(i))<=172)
}
function selectGame(i){
 if(i<0||i>=menuItems().length)return
 if(confirmNew){
  if(i===0){confirmNew=false;choice=1;return}
 }else if(i===1){continueGame();return}
 else if(saved){confirmNew=true;choice=0;return}
 home=confirmNew=playtest=false;saved=null;noticeEnd=0
 change('oracle')
}
function titleMenu(){
 rect(0,0,1440,810,'#080d21')
 if(panelReady(18))panelArt(18,1,.5,.5)
 rect(0,434,1440,376,grad(434,754,'#070b1c00','#080d21f5','#080d21'))
 at(720,540,()=>{
  c.transform(1,0,-.15,1,0,0);c.font='900 106px Arial';c.textAlign='center'
  c.lineWidth=12;c.strokeStyle='#070b1c';c.strokeText('BLUCIFER',0,0)
  c.fillStyle=grad(-80,0,'#fff9e6','#b9e3ff','#5496e5');c.fillText('BLUCIFER',0,0)
 })
 label('V E N G E A N C E',720,591,32,red,'center')
 for(let d of [-1,1])rect(720+d*249-59,578,118,3,red)
 if(confirmNew)label('Replace your save when you reach the tomb?',720,641,22,white,'center')
 menuItems().forEach((item,i)=>{
  const u=menuCenter(i),focus=choice===i
  if(i===1&&!saved){
   rect(u-172,671,344,70,'#26334b')
   label(item,u,715,26,'#8998ae','center')
   return
  }
  rect(u-172,671,344,70,focus?gold:'#4e6581')
  if(!focus)rect(u-169,674,338,64,'#111b30')
  label(item,u,715,26,focus?ink:white,'center')
 })
 label(confirmNew?'Esc to cancel':saved?'←  →   Select     Enter   Confirm':'Enter to start     •     No saved game',720,784,17,'#abbbcf','center')
}
function notifySave(message){
 notice=message;noticeEnd=performance.now()+2000
}
function reachCheckpoint(id){
 if(testing||scene!=='tunnel'||hp<=0||!milestones.includes(id))return
 const previous=playtest?(route==='below'?entryState:testTrack):saved
 if(milestones.indexOf(id)<=milestones.indexOf(previous?.id))return
 const snapshot={version:2,id,hp,bag:[...bag],slot,ammo:[...ammo],mag:[...mag],grenades,score,charge}
 if(id>=28)Object.assign(snapshot,{ward,cool,shields})
 if(playtest){
  if(route==='tracks')testTrack=snapshot
  if(route==='below')entryState=snapshot
  return
 }
 saved=snapshot
 try{
  localStorage.setItem(saveKey,JSON.stringify(saved))
  notifySave('Checkpoint • '+checkpoints[id])
 }catch{notifySave('Checkpoint in memory only')}
}
function continueGame(){
 if(!saved){notifySave('No checkpoint yet');return}
 restoreCheckpoint(saved,false)
}
function restoreCheckpoint(s,isTest){
 home=confirmNew=false;playtest=isTest
 startTest(s.id,true)
 if(s.id>=28&&s.shields!=null){shields=clamp(s.shields,0,5);ward=clamp(+s.ward||0,0,shieldDuration);cool=clamp(+s.cool||0,0,8)}
 bag=[...s.bag];slot=s.slot;ammo=[...s.ammo];mag=[...s.mag]
 hp=s.hp;grenades=s.grenades||0;score=s.score||0;charge=s.charge||0
 if(s.id===33)fieldLoadout()
 if(route==='below'&&!room)hp=100
 if(upstairs)arrival={bag:[...bag],slot,mag:[...mag],ammo:[...ammo]}
 notifySave('Resumed • '+checkpoints[s.id])
}
function campaignKey(k){
 if(testing)return false
 if(home){
  if(k==='Escape'&&confirmNew)selectGame(0)
  if(saved&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyA','KeyD','Tab'].includes(k))choice=1-choice
  if(k==='KeyL'&&saved&&!confirmNew)selectGame(1)
  if(k==='KeyN'&&!confirmNew)selectGame(0)
  if(k==='Enter'||k==='NumpadEnter'||k==='Space')selectGame(choice)
  return true
 }
 if(k==='KeyL'){continueGame();return true}
 return false
}
function campaignOverlay(){
 if((localBuild||saved)&&(paused||scene==='oracle'&&storyPaused)){
  label(playtest?'Playtest   •   L  Load campaign':'L  Last checkpoint',1400,90,17,white,'right')
 }
 if(performance.now()<noticeEnd){
  rect(510,102,420,38,ink);label(notice,720,128,19,cyan,'center')
 }
}
