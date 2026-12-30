const checkpoints=['Opening','Ancient tomb','First guard','Terminal A','Before escalator','Escalator fight','Tram platform','Tram ride','Emergency stop','Track walk','Underground','Firing range','Shield guard','Track ambush','Shrine of Blucifer','Eye of Abaddon','Ventilation shaft','Restricted access','Medical wing','Containment breach','Subject 49','Luggage inspection','A Line station','Conveyor belt','Baggage claim','Union Station','Wynkoop Street','Alley shrine','McGregor Square','Guard checkpoint','Home Plate gates','Sandlot Taproom','Dugout','The diamond','Brewhouse','Hatchery','Juvenile pen','Surgery','Enclosure','Dinger Phase 2','After Dinger','Holding block','Executioner','Mine ramp','Waterfall base','Upper plaza',"Black Bart’s Cave","Treasure cavern","Spiked chasms","Rail overlook","Station descent"]
// Sandbox first, then campaign order. Saves and retries use stable IDs.
const testOrder=[11,0,1,2,3,4,5,6,7,8,9,12,13,10,14,15,16,17,18,19,20,21,23,24,22,25,26,27,28,29,30,31,34,35,36,37,38,32,33,39,40,41,42,43,44,45,46,47,48,49,50]
let testing=false,selection=1,testTrack=null
function startTest(i,retry=false){
 stopOpening()
 if(!retry){entryState=null;testTrack=null;testing=false;playtest=true;home=confirmNew=false;noticeEnd=0}
 testing=false;paused=false;lifting=0;route='';upstairs=false;scene='tunnel';cleared=false
 reset()
 if(i===0)return change('oracle')
 if(i===1)return change('tomb')
 if(i===2)return change('retry')
 if(i===11)return change('range')
 enterA()
 if(i===3)return
 supplies=[];targets=[];loot=[];waves=[];cleared=true
 x=lengthA-92;cam=x-landing;mouse={x:1030,y:486}
 if(i===4)return
 if(i===14){travel('below');x=altar;cam=x-550;if(retry)awaken();return}
 if(i>=46&&i<=50)return caveStart(i,!retry)
 if(i===43||i===44||i===45)return casaStart(i,!retry)
 if(i===42)return mineCheckpoint(!retry)
 if(i===41)return jailStart(!retry)
 if(i>=30){
  bag=(i===32||i===33)?[1,4]:[1,2];slot=0;grenades=3;shields=5;ward=cool=ripple=0;gift=true
  if(i===39||i===40){
   bag=[1,4];slot=1
   parkStart(33,!retry)
   x=300;cam=0
   Object.assign(targets[0],{phase:3,h:3,horns:3,enraged:true,action:'wait',next:1})
   if(i===40)Object.assign(targets[0],{h:0,horns:0,action:'out',fall:1,t:Infinity,next:0})
   if(!retry)entryState.id=i
   return
  }
  parkStart(i,!retry);return
 }
 if(i>=25){
  bag=i===25?[1]:[1,2];slot=0;grenades=3;cityStart(i);if(!retry)reachCheckpoint(i);return
 }
 if(i>=15){
  roomEntry(i>=23?6:i===15?3:i-15)
  if(i>=23)startBaggagePart(i)
  bag=[0,i===20?6:1];slot=1;ammo[bag[slot]]=guns[bag[slot]][1]*5;grenades=2
  if(i===15){charge=capacity;x=3540;cam=2990;mouse={x:1250,y:511}}
  if(!retry)reachCheckpoint(i>=23?i:chapterIDs[room])
  return
 }
 if(i===12||i===13){
  travel('tracks');x=i===12?rally:regroup;cam=x-520
  if(i===13){
   targets=[];ambush='waiting';ammoBox=false;supplies=[]
   bag=[0,1];slot=1;mag[1]=guns[1][1];ammo[1]=30;grenades=1
  }
  if(!retry)reachCheckpoint(i)
  return
 }
 travel(['stairs','station','ride','stop','tracks','below'][i-5])
}
function testMenu(){
 rect(0,0,1440,810,'#060918da')
 rect(238,90,964,674,'#11182e');rect(238,90,964,4,gold)
 label('BLUCIFER   //   PLAYTEST',292,154,19,gold)
 label('Choose a checkpoint',292,207,36);label('Campaign saves disabled',1140,154,17,white,'right')
 testOrder.forEach((id,i)=>{
  const title=checkpoints[id]
  let a=292+292*(i%3),b=216+29*Math.floor(i/3)
  rect(a,b,279,28,i===selection?gold:'#232e48')
  label(String(i+1).padStart(2,'0'),a+18,b+25,17,i===selection?ink:'#95add2')
  label(title,a+51,b+25,18,i===selection?ink:white)
 })
 label('Arrows to select    Enter to start    Esc to resume',292,740,18,'#a6b6d2')
}
function checkpointAt(){
 let a=mouse.x-292,b=mouse.y-216
 if(a<0||b<0||a>=876||b>=29*Math.ceil(testOrder.length/3)||a%292>=279||b%29>=28)return -1
 const i=Math.floor(a/292)+3*Math.floor(b/29);return i<testOrder.length?i:-1
}
function testKey(e){
 if((localBuild&&e.code==='Backquote')||e.code==='KeyC'||(testing&&e.code==='Escape')){
  release();testing=!testing;return true
 }
 if(!testing)return false
 e.preventDefault()
 let delta={ArrowRight:1,ArrowLeft:-1,ArrowDown:3,ArrowUp:-3}[e.code]
 if(delta)selection=(selection+delta+testOrder.length)%testOrder.length
 if(e.code==='Enter'||e.code==='NumpadEnter')startTest(testOrder[selection])
 return true
}
