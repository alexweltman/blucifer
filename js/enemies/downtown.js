function cityEnemy(t,dt){
 const drone=t.kind==='drone',sniper=t.kind==='sniper'
 t.dir=x<t.x?-1:1
 if(t.raid){
  t.x=t.home+116*Math.sin(time*2.24+t.phase)
  t.y=Math.min(t.y+dt*295,157+57*Math.sin(time*3.1+t.phase))
  if(t.y<65)return
 }else if(drone){t.x=t.home+100*Math.sin(time*2.24);t.y=(t.casa?t.base-290:310)+58*Math.sin(time*3.78+t.phase)}
 t.alert=(!t.casa||casaVisible(t))&&Math.abs(x-t.x)<870&&t.x>cam&&t.x<cam+1440
 if(!t.alert)return
 if(t.launcher){
  if(t.next>.45)t.a=Math.atan2(y-77-t.y,Math.abs(x-t.x))
  if((t.next-=dt)<=0){
   foeShot(t,t.dir===1?t.a:Math.PI-t.a,420,{rocket:true})
   t.flash=.16;t.next=3.2;sound(enemyWeapon(t))
  }
  return
 }
 if(!sniper&&!drone&&!t.base)patrol(t,dt,Math.abs(x-t.x))
 if(!sniper||t.next>.42)t.a=Math.atan2(y-108-t.y,Math.abs(x-t.x))
 if((t.next-=dt)>0)return
 foeShot(t,t.dir===1?t.a:Math.PI-t.a,sniper?2260:520,{sniper})
 t.flash=.1;t.burst=(t.burst+1)%(t.raid?2:3);t.next=sniper?2.2:t.raid?(t.burst===1?.2:2.1):t.burst?.15:1.65
 sound(enemyWeapon(t))
}
function droneFloor(t){return (t.casa?t.base:bridgeFloor(t.x))-20}
function cityActor(t){
 if(t.kind==='drone'){
  at(t.x,t.y+(droneFloor(t)-t.y)*t.fall**2,()=>{
   c.rotate(t.fall*(2.9+Math.PI*2))
   for(let d of [-1,1]){
    rect(d*37-26,-12,52,9,ink)
    rect(d*40-34,-20,68,4,'#63778e')
    rect(d*40-20,-23,40,4,'#bbd1dc')
   }
   path('M-36 -14H36L19 17H-19Z','#3c5264',ink,5)
   dot(0,5,13,ink);dot(0,5,7,t.h<=0?ink:t.flash?gold:red)
  });return true
 }
 if(!['sniper','agent'].includes(t.kind))return false
 if(t.kind==='sniper'&&t.alert&&t.h>0&&t.next<.76){
  path('M'+t.x+' '+t.y+'l'+(t.dir*1200*Math.cos(t.a))+' '+1200*Math.sin(t.a),null,'#ff283ccc',3)
 }
 guard(t);return true
}
