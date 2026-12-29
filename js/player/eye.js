function fireEye(){
 if(knockdown)return
 if(charge<capacity||!blessing||punchTime||throwCD||ray||(room===5&&rupture<2.95))return
 charge=0;flash=0
 ray={age:0,dir:aim()[0],targetX:mouse.x+cam,targetY:mouse.y-galleryPan(),hit:new Set(),firing:false}
 advanceEye(0);sound('invoke',.78,'eyeRise')
}
function advanceEye(dt){
 const r=ray
 r.age+=dt
 const t=r.age-windup
 if(t>=beamDuration+.14){ray=null;return}
 const ease=n=>{n=clamp(n,0,1);return n*n*(3-2*n)}
 const pull=ease(r.age/.28),snap=ease((t+.12)/.12),recover=1-ease((t-beamDuration)/.14)
 r.lean=(-.33*pull+.49*snap)*recover
 r.tilt=(-.79*pull+.69*snap)*recover
 // Apply the same head rotation, crouch and belt pivot used by hero().
 const h=Math.cos(r.tilt),k=Math.sin(r.tilt),pivot=duck?-26:-76
 let ex=15*h+15*k,ey=15*k-15*h-25
 if(duck){ex+=5-.19*ey;ey=1+.66*ey}
 ey-=(duck?49:111)+pivot
 const co=Math.cos(r.lean),si=Math.sin(r.lean)
 r.ox=x+r.dir*(ex*co-ey*si);r.oy=y+pivot+ex*si+ey*co
 if(t<0||t>=beamDuration)return
 if(!r.firing){
  r.firing=true
  let a=Math.atan2(r.targetY-r.oy,r.targetX-r.ox)
  r.u=Math.cos(a);r.v=Math.sin(a)
  sound('gaze',1.06,'eyeBeam');burst(r.ox,r.oy,red,22)
 }
 if(room===11&&jail.releaseAge===null)return jailEye(r)
 const {ox,oy,u,v}=r
 // Intersect a forward ray with each enemy's standing hitbox.
 for(let t of targets){
  if(t.kind==='clone'||t.h<=0||r.hit.has(t)||route==='below'&&room===9&&behindShutter(t.home)||(route==='below'&&room===5&&rupture<2.95))continue
  if(t.boss){
   const dist=(headX(t)-ox)*u+(headY(t)-oy)*v
   if(dist>=0&&headHit(t,ox+dist*u,oy+dist*v,8)){r.hit.add(t);damage(t,200,true);burst(headX(t),headY(t),red,18)}
   continue
  }
  let near=0,far=Infinity
  for(let [p,d,lo,hi] of [[ox,u,t.x-(t.kind==="calf"?84:25),t.x+(t.kind==="calf"?84:25)],[oy,v,t.y-53,t.kind==="calf"?642:t.y+108]]){
   if(Math.abs(d)<1e-8){if(p<lo||p>hi)far=-1;continue}
   let m=(lo-p)/d,n=(hi-p)/d
   near=Math.max(near,Math.min(m,n));far=Math.min(far,Math.max(m,n))
  }
  if(near<=far){r.hit.add(t);damage(t,200,true);burst(ox+near*u,oy+near*v,red,23)}
 }
}
function beam(){
 const {ox,oy,u,v,age}=ray,t=age-windup
 if(t>=beamDuration)return
 at(ox,oy,()=>{
  c.shadowColor='#ff092d';c.shadowBlur=22
  if(t<0){
   const f=age/windup
   for(let j=0;j<12;j++)at(0,0,()=>{
    c.rotate(j*Math.PI/6+age*4)
    rect(5+74*(1-f),-1,5+12*f,2,j%2?red:white)
   })
   dot(0,0,3+10*f,red);dot(0,0,2+5*f,white)
   return
  }
  c.rotate(Math.atan2(v,u))
  const power=(1+.65*Math.exp(-t*14)+.09*Math.sin(t*69))*Math.min(1,(beamDuration-t)*14)
  c.scale(1,power)
  for(let [w,f] of [[52,'#ff14202b'],[29,'#ff163f77'],[16,'#ff072a'],[6,'#fffada']])rect(0,-w/2,naveWidth,w,f)
  for(let j=0;j<17;j++)rect((t*1450+j*277)%1660,Math.sin(31*t+j)*15,45+j*2,1.6,'#ffce9c')
  dot(0,0,16,red);dot(0,0,9,'#fff7cd')
 })
}
