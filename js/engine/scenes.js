function change(next){
 if(next==='retry'&&route==='below'){
 if(room===11&&jail.casaID)return restoreCheckpoint(playtest?entryState:saved,playtest)
 if(room===11)return jail.demo!=null?mineCheckpoint(false):jailStart(false)
 if(entryState)restoreCheckpoint(entryState,true);else startTest(chapterIDs[room])
 return
 }
 if(next==='retry'&&route==='tracks'){
  if(testTrack)restoreCheckpoint(testTrack,true)
  else startTest(9)
  return
 }
 if(next==='retry'&&route==='stairs'){
 startTest(4,true);bag=[...rideSave.bag];mag=[...rideSave.mag];ammo=[...rideSave.ammo];slot=rideSave.slot;hp=rideSave.hp;return
}
 route=''
 release();paused=false;scene=next;clock=0
 if(next=='oracle'){
  page=0;storyWaiting=storyPaused=storySilent=false;time=0
  if(gospelAudio)gospelAudio.currentTime=0
  playStory()
 }
 if(next=='bolt'){
  gospelAudio?.pause();storyWaiting=storyPaused=false
  if(strikeAudio){
   strikeAudio.currentTime=0;strikeAudio.muted=muted
   strikeAudio.play().catch(()=>{if(scene==='bolt')sound('thunder')})
  }else sound('thunder')
  prepareTomb()
 }
 if(next=='tomb'){prepareTomb();scene='tunnel'}
 if(next=='retry'&&upstairs){scene='tunnel';enterA(true);return}
 if(next=='retry'){prepareTomb();scene='tunnel';x=2720;cam=2110}
 function prepareTomb(){
 upstairs=false;lifting=0;reset(true);x=967;mouse={x:1210,y:502};targets=[3600,4640,5230].map((x,i)=>({guard:true,x,y:534,h:i?95:160,max:i?95:160,t:0,next:.4,alert:false,dir:-1,stun:0,flash:0,fall:0}));loot=[];boxes.length=0;live=false;ammo.fill(0);mag.fill(0);grenades=0
 }
 if(next=='range'){lifting=0;upstairs=false;boxes.splice(0,boxes.length,522,1120,1790,2370);reset(false,true)}
}
