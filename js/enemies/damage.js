function reactToDamage(t,bullet){
 const metal=t.kind==='drone'
 if(t.h<=0&&!metal&&!t.boss&&t.kind!=='clone')t.collapse=Math.floor(Math.random()*3)
 if(!audio||muted)return
 if(bullet)sound(metal?'armor':'bodyHit',.92)
 const reptile=['worker','scientist','enforcer','royal'].includes(t.kind)
 const human=['guard','tsa','swat','agent','sniper','security',undefined].includes(t.kind)
 if(!t.guard||!(reptile||human))return
 const now=audio.currentTime,dead=t.h<=0
 if(now<nextVoice||now<(t.voiceAfter||0)||Math.random()>= (dead ? .22 : .50))return
 const cue=reptile ? (dead?'reptileDeath':'reptilePain') : (dead?'lastBreath':'flinch')
 sound(t.kind==='royal'?'royalVoice':cue,dead ? .84 : .72,cue)
 nextVoice=now+(dead?1.65:.85)
 t.voiceAfter=now+2.4
}
function damage(t,d,fromEye=false,bullet=false){
 if(t.facility)return labDamage(t,d,fromEye,false,bullet)
 t.h-=d;reactToDamage(t,bullet)
 if(t.guard){
  t.stun=t.kind==='swat' ? .065 : .32;if(t.kind!=='swat')t.next=.36
  if(t.h<=0){t.t=Infinity;score++;let id=t.kind==='swat'?1:0
  if(!route||route==='tracks')loot.push({i:id,x:t.x,t:0,base:t.rear?642:t.y+108})
  if(!bag.includes(id)){mag[id]=guns[id][1];ammo[id]=30}

  if(upstairs&&!waves.length&&targets.every(other=>other.h<=0))cleared=true}
  return
 }
 if(t.h<=0){score++;t.t=2.4;burst(t.x,t.y,red,35)}
}
