function sectionArt(){
 if(room===9)return parkArt()
 if(room===10)return fieldArt()
 if(room===8)return cityArt()
 if(!room){below();return}
 if(room===1){shaft();return}
 else if(room===6){
  baggageHall()
  boxes.forEach((b,i)=>{if(b>cam-150&&b<cam+1440)terminalCoverArt(b,i+1)})
  return
 }
 else if(room===7)return stationEnd()
 else labArt()
 rect(cam,642,1440,168,grad(642,796,room===3?'#a6bfc2':'#4c4a60','#171926'))
 rect(cam,642,1440,6,room===7?gold:'#97a1aa')
 for(let j=0;j<12;j++)path('M'+(Math.floor(cam/145)*145+j*145)+' 648l-56 109',null,'#11162d66',3)
 for(let b of boxes)at(b,538,()=>{
  rect(0,0,124,104,ink);rect(4,4,116,94,'#435765');rect(11,17,102,66,'#293a4c')
  for(let i=0;i<6;i++)rect(18,28+i*8,88,3,'#60717d')
  rect(4,4,116,6,room===4?red:gold)
 })
 if(room===4){
  trialWing()
  if(cam<4320&&cam+1440>3950)threshold(4140,3,doorTime,false,'TESTING')
 }
}
function roomUI(){
 if(room>=8)return cityUI()
 let boss=targets.find(t=>t.boss&&t.h>0)
 if(boss){
  panel(720,21,550,'SUBJECT 49',white,22)
  rect(450,74,540,13,ink);rect(453,77,534*boss.h/boss.max,7,red)
 }else if(elapsed<3.7&&!prayer)panel(720,32,508,'02   /   '+rooms[room][0],white,20)
 if(room===4&&x>3810&&!canExit())panel(720,122,308,'←  '+targets.filter(t=>t.h>0).length+' remaining',gold,18)
 if(room===4&&rupture>.75&&rupture<2.6)panel(720,117,436,'SEDATION FAILURE',red)
 if(room===5&&!boss)panel(720,36,408,'SUBJECT 49 DOWN   →',cyan)
 if(room>1&&room<7&&room!==4&&!(room===2&&doorOpen)&&canExit()&&!atExit()&&room!==5)panel(720,31,415,'AREA CLEAR   →',cyan)
 if(room===3&&x>3500&&x<4020&&targets[0].seen&&targets[0].h>0)panel(720,112,485,'DR. VOSS   /   Principal investigator',cyan,18)
 if(room===0&&atExit()&&blessing&&!lowPassage()){
  if(!doorOpen||opening===1)panel(naveWidth-cam-105,394,340,doorOpen?'[S] Crouch   [D] Crawl':'[E] Slide hatch open',gold,19)
 }
 if(room===7&&!exitTimer){
  if(doorTime>0&&doorTime<5)panel(720,109,740,'The next A Line train to Union Station will arrive shortly.',white,18)
  else if(doorTime>=21&&!canExit()){
   const foes=targets.filter(t=>t.fromTrain&&t.h>0)
   const arrow=foes.every(t=>t.x<cam+30)?'←  ':foes.every(t=>t.x>cam+1410)?'→  ':''
   panel(720,109,428,arrow+'CLEAR THE TRAIN   /   '+foes.length,gold,19)
  }
  else if(doorTime>=21)panel(720,109,425,atExit()?'[E]  Board A Line':(x<nearestDoor()?'Board A Line  →':'←  Board A Line'),gold)
  else if(doorTime>5)panel(720,109,406,doorTime>=16?'A LINE   /   ARRIVING':'UNION STATION   '+Math.ceil(21-doorTime)+' s',white)
 }else if(atExit()&&!exitTimer&&(!canExit()||room===7||room===2&&!doorOpen)){
  let msg=!canExit()?(room?'←  '+targets.filter(t=>t.h>0&&(room!==6||t.home>unload||t.chasing)).length+' remaining':'←  Visit the shrine'):room===2&&!doorOpen?(scanned?'Scanning…':'[E]  Scan hand'):room===7?'[E]  Board A Line':'[E]  '+rooms[room+1][0]
  panel(clamp(exitX()-cam,300,1100),134,464,msg,canExit()?gold:red,19)
 }
 if(exitTimer){
  rect(0,0,1440,810,'rgba(6,10,24,'+clamp((exitTimer-4)*.85,0,.94)+')')
  if(exitTimer>5.1){
   label('LEVEL 2 COMPLETE',720,313,23,gold,'center')
   label('THE FACILITY',720,403,72,white,'center')
   label('Next stop   /   Union Station',720,468,26,cyan,'center')
   label('ENTER   /   Continue to Union Station',720,550,22,gold,'center')
  }
 }
}
