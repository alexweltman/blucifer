// Preserve the original dugout and diamond save IDs.
const parkGates=[
 {x:5060,id:31,spawn:5350,name:'Sandlot Brewery'},
 {x:7200,id:34,spawn:7410,name:'Brewhouse'},
 {x:10400,id:35,spawn:10610,name:'Hatchery'},
 {x:12700,id:36,spawn:12900,name:'Juvenile pen'},
 {x:15500,id:37,spawn:15700,name:'Surgery'},
 {x:17300,id:38,spawn:17460,name:'Enclosure'},
 {x:18800,id:32,spawn:18900,name:'Dugout'}
]
function nearGate(){return parkGates.find(g=>!g.open&&x>=g.x-260&&x<g.x)}
function behindShutter(u){return parkGates.some(g=>g.open<1&&u>g.x)}
let defenders=[],joinedFight=false
function joinFight(){
 if(joinedFight||!defenders.some(g=>g.h>0))return
 joinedFight=true
 for(const [j,t] of targets.filter(t=>t.h>0&&t.kind==='agent'&&t.home<2000).entries()){
  t.next=.06+j*.14;t.burst=0
 }
}
function holdLine(dt){
 for(const g of defenders){
  if(g.h<=0){g.fall=Math.min(1,g.fall+dt*2.6);continue}
  if(x<460&&!joinedFight)continue
  g.flash=Math.max(0,g.flash-dt)
  g.next-=dt
  const foe=targets.find(t=>t.h>0&&t.x>g.x&&t.x<g.x+1150&&t.kind!=='drone')
  g.alert=!!foe
  if(foe&&g.next<=0){
   foeShot(g,0,1300,{x:g.x+110,y:g.crouched?531:516,friendly:true,enemy:false})
   g.flash=.08;g.next=++g.burst%3?.14:1.1
   if(Math.abs(g.x-cam-720)<820)sound(1,.58)
  }
  g.exposure+=dt
 }
}
function engageGuard(t,dt){
 if(t.kind!=='agent'||t.home>2000)return false
 const g=defenders.findLast(g=>g.h>0)
 if(!g)return false
 if(!g.exposure)return true
 t.dir=-1;t.a=0;t.alert=true
 if((t.next-=dt)<=0){
  foeShot(t,Math.PI,880,{x:t.x-108,y:516,guardVolley:true,liveRound:joinedFight})
  if(t.x>cam-120&&t.x<cam+1600)sound(1,.58)
  t.flash=.08;t.next=++t.burst%3?.13:.55
 }
 return true
}
function parkCollision(s){
 if(parkGates.some(g=>g.open<1&&Math.abs(s.x-g.x)<26)){
  if(s.rocket)return explode(s)
  return false
 }
 if(s.friendly){
  for(const t of targets)if(t.h>0&&Math.abs(t.x-s.x)<25&&Math.abs(t.y-s.y)<58){
   if(joinedFight)labDamage(t,3,false,true,true);burst(s.x,s.y,gold,5);return false
  }
  return s.x<s.source.x+1200
 }
 if(s.guardVolley){
  for(const g of defenders)if(g.h>0&&Math.abs(g.x-s.x)<24){
   if(s.liveRound){g.h-=20;burst(s.x,s.y,red,7);sound('bodyHit',.7)}
   else burst(s.x,s.y,gold,3)
   return false
  }
  return s.x>1160
 }
}
