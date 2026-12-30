function labDamage(t,d,eye=false,other=false,bullet=false){
 if(room===11&&t===targets[0]&&(!jail.open||eye))return
 if(t.kind==='clone'||t.action==='arrive')return
 if(t.h<=0)return
 if(!engaged(t)||room===9&&behindShutter(t.home))return
 if(room===9&&!other&&t.home<2600)joinFight()
 if(!other&&((room===5&&rupture<2.95)||(room===4&&rupture<2.5)))return
 if(t.executioner&&bullet){
  d*=t.state==='crank'?.46:.23
  if(t.state!=='crank')sound('armor',.42)
 }
 if(!eye&&t.barrier>0&&d<100){
  let absorbed=Math.min(t.barrier,d);if(absorbed)sound('armor',.75);t.barrier-=absorbed;d-=absorbed
  burst(t.x+t.dir*45,t.y,cyan,6)
 }
 t.h-=d;t.stun=.09;if(d>0&&!other)reactToDamage(t,bullet)
 if(t.h>0)return
 if(t.kind==='drone'){
  sound('rotorCrash',1.45)
  burst(t.x,t.y,gold,22)
 }
 if(t.kind==='calf')sound('calfDeath',.83)
 t.t=Infinity;t.fall=0;t.dip=t.sway=t.spin=t.slam=t.stun=t.wind=t.flash=t.stride=t.kick=t.push=t.barrier=t.a=0;t.alert=false
 burst(t.x,t.y,t.team===2?'#d486fd':'#85ff97',t.boss?64:18)
 if(!other){
  score++
  if(blessing&&!eye){
   let before=charge;charge=Math.min(capacity,charge+t.max)
   if(before<capacity&&charge===capacity)sound('prayers')
  }
 }
 if(t.boss){sound('boom');for(let s of shots)if(s.enemy)s.spent=true;spawnBlast(t.x,t.y);return}
 if(t.summit)loot.push({x:t.x,base:t.base,i:7,bolts:3,t:0})
 else if(t.casa&&t.kind!=="drone"&&t.base===casaFloor(t.x)&&!other)loot.push({x:t.x,base:t.base,i:t.kind==='royal'?6:1,t:0})
 let id=t.executioner?7:({agent:1,worker:0,tsa:0,security:0,swat:1,scientist:5,enforcer:1,royal:6})[t.kind]
 if(id!=null&&!other&&!t.base&&(!t.chasing||belt.done))loot.push({x:t.x,i:id,t:0})
}
function wound(amount=10){
 if(dodgeTime)return
 if(room>=8&&(ward||room===8&&safeCity(x))){ripple=.24;return}
 if(hurt>0||hp<=0||!room)return
 thunder.hold=null;hp=Math.max(0,hp-amount);hurt=.64;burst(x,y-106,red,13);sound('hurt')
}
function foeShot(t,angle,speed,opts={}){
 const gunshot=opts.x==null&&t.kind!=='drone'
 const muzzle=gunshot?enemyMuzzle(t):{x:t.x,y:t.y}
 shots.push({...muzzle,u:Math.cos(angle)*speed,v:Math.sin(angle)*speed,enemy:true,team:t.team,source:t,flight:0,traceBarrel:gunshot,...opts})
}
