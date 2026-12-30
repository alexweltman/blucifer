function exitX(){return room===2&&!doorOpen?3120:naveWidth}
function atExit(){if(room===7)return Math.abs(x-nearestDoor())<125&&ground;return x>exitX()-312&&ground}
function canExit(){if(room===6)return belt.done&&targets.every(t=>t.h<=0||t.home<unload&&!t.chasing);if(room===7)return doorTime>=21&&!targets.some(t=>t.fromTrain&&t.h>0);return (room!==0||blessing)&&targets.every(t=>t.h<=0)}
function labInteract(){
 if(inCasa()&&jail.inCave&&useAltar())return
 if(inCasa()&&atSkull()){naveWidth=caveEnd;jail.inCave=true;jail.entering=true;sound('step');return}
 if(room===11&&ground&&x>mineGate-245&&!jail.shutter){jail.shutter=.001;sound('doors');return}
 if(room===8&&atHomePlate()&&gateClear()){parkStart(30,true);return}
 if(room===9&&ground){
  const gate=nearGate()
  if(gate){gate.open=.001;sound('doors',.65);return}
 }
 if(room===9&&x>19800&&ground){parkStart(33,true);return}
 if(room===8&&Math.abs(x-4930)<162&&ground){
  if(!hallExit){hallExit=.001;release();sound('rack')}
  return
 }
 if(room===8&&Math.abs(x-10200)<260&&!gift){
  gift=prayer=true;hp=100;sound('prayers');release();reachCheckpoint(27);return
 }
 if(room===0&&atExit()&&blessing&&!doorOpen){doorOpen=true;sound('rack');return}
 if(room===0&&!blessing&&Math.abs(x-altar)<244&&ground){heed();return}
 if(atExit()&&canExit()&&(room===7||room===2&&!scanned)){
  if(room===7){if(!exitTimer){x=nearestDoor();exitTimer=.01;sound('chime');sound('doors',.65);release();ray=null;shots=[]}return}
  if(room===2&&!scanned){scanned=true;doorTime=.01;sound('chime');return}
  
  return
 }
 let p=nearby()
 if(!p||bag.includes(p.i))return
 if(p.frags)collectFrags(p)
 if(bag.length<2)slot=bag.length
 let old=bag[slot];bag[slot]=p.i;thunder.hold=null
 if(p.i===7){
  if(p.bolts){ammo[7]+=p.bolts;delete p.bolts;thunder.claimed=true;sound('boltLock')}
  else if(!thunder.claimed){mag[7]=1;ammo[7]=2;thunder.claimed=true;sound('boltLock')}
 }else{mag[p.i]=guns[p.i][1];ammo[p.i]=Math.max(ammo[p.i]||0,guns[p.i][1]*2)}
 if(old==null)loot.splice(loot.indexOf(p),1);else p.i=old
 reload=0;sound('rack')
}
function facilityTick(dt){
 glassClock(dt)
 if(room===4){
  if(canExit()&&x>3500)doorTime=Math.min(1,doorTime+dt*2)
  if(doorTime<1&&x>4010){x=4010;v=0}
  if(x>=4140)enteredTesting=true
  if(x>=1640&&!targets.some(t=>t.flanker)){
   const g=newFoe([cam-85,'grey'],targets.length)
   g.flanker=true;g.y=460;g.next=.65;g.dir=1;targets.push(g)
  }
  const crate=supplies.find(p=>p.x===9020)
  if(crate&&!crate.stocked&&Math.abs(x-9240)<68&&ground){
   crate.stocked=true
   for(let id of bag)ammo[id]+=guns[id][1]*2
   announcePickup('AMMO   +2 MAGS');sound('rack')
  }
 }
 if(room===0){hp=100;return}
 if(scanned&&!doorOpen&&(doorTime+=dt)>1){doorOpen=true;sound('rack')}
 if(room===7){
  if(exitTimer){if(exitTimer<1&&exitTimer+dt>=1)sound('depart',.87);exitTimer+=dt;return}
  trainTick(dt)
 }

}
