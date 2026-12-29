function walkFacility(dt){
 if(room===11)return jailWalk(dt)
 if(room===10){
  const t=targets[0]
  if(t.gate===1&&x>=visitorStop&&ground){
   release();v=vy=ward=reload=throwCD=punchTime=flash=hurt=knockdown=0
   shots=[];blast=[];fx=[];ray=null;t.capture=0
  }
  const aimCam=t.action==='approach'?clamp(x-490,-1440,0):t.gate===1?clamp(x-600,0,visitorStop-720):0
  cam+=clamp(aimCam-cam,-dt*750,dt*750)
  return
 }
 if(room===8)cityWalk()
 if(room===9)parkWalk(dt)
 if((room===4||room===5)&&rupture<2.25)x=Math.min(x,room===4?540:430)
 if(room<7&&(room<3||x>naveWidth-535)&&canExit()&&(room!==2&&room!==0||doorOpen))opening=Math.min(1,opening+dt*1.75)
 if(room<7&&x>=naveWidth&&opening===1){passThrough(1);return}
 if(room===5){
  if(canExit()&&visited[4])seal=Math.min(1,seal+dt*2)
  else if(!canExit()&&(x>=115||seal<1)){
   x=Math.max(x,108)
   if(seal>0){seal=Math.max(0,seal-dt*2.6);if(!seal)sound('boom')}
  }else if(!canExit())x=Math.max(0,x)
  if(seal<1)x=Math.max(108,x)
 }
 if(x<0&&visited[room-1]){passThrough(-1);return}
 let low=visited[room-1]?-550:0,high=room>=7?naveWidth-1440:naveWidth-550
 if(room===0&&opening<1)high=naveWidth-1040+490*opening
 if(room===2&&opening<1&&x>2990){x=2990;v=0}
 if(room===5&&!canExit()){high=0;low=seal===0?0:low}
 const tracking=belt?.center&&!belt.done?belt.center:x
 if(room===6&&belt.done)low=unload-540
 if(room===9){
  const gate=parkGates.find(g=>g.open<1)
  if(gate)high=Math.min(high,gate.x-1220+780*gate.open)
 }
 if(room===8){if(x<5150)high=3710;else low=5150}
 const lead=room===8&&radioStart!==null?550-300*clamp(1-Math.abs(x-16180)/900,0,1):550
 const desired=clamp(tracking-lead,low,high)
 cam+=clamp(desired-cam,-dt*560,dt*560)
}
