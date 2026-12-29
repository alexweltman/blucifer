function patrol(t,dt,distance){
 let speed=t.kind==='royal'?49:t.kind==='scientist'?64:93
 let limits=[t.home-148,t.home+148]
 for(let [l,r] of coverParts()){
  if(r<t.home)limits[0]=Math.max(limits[0],r+31)
  if(l>t.home)limits[1]=Math.min(limits[1],l-34)
 }
 if(t.x>=limits[1]-1)t.pace=-1
 if(t.x<=limits[0]+1)t.pace=1
 let motion=distance<144?-t.dir:t.pace
 let advance=clamp(t.x+dt*speed*motion,limits[0],limits[1])
 if(!t.stun&&Math.abs(advance-x)>75&&targets.every(o=>o===t||o.h<=0||Math.abs(o.x-advance)>75)){
  let delta=advance-t.x
  t.x=advance;t.walkPhase+=Math.abs(delta)*.073
  t.stride=Math.abs(delta)>.001?Math.sin(t.walkPhase)*14*motion*t.dir:0
 }else t.stride=0
}
