// Reuse soft, irregular plumes across impacts. Only particle positions change each frame.
const blastSprites=[]
function blastSprite(kind){
 if(blastSprites[kind])return blastSprites[kind]
 const tile=document.createElement('canvas')
 tile.width=tile.height=128
 const ctx=tile.getContext('2d')
 const colors=[
  ['#fffef1','#ffea80','#ff8624','#ff480000'],
  ['#ffda54','#ff8019','#d5340c','#96150000'],
  ['#74605a','#493c3b','#292630','#1a192500'],
  ['#fffdef','#fff8ba','#ff942b83','#ff550000'],
  ['#ffeed3','#c3b9ad','#807c80','#49465400']
 ][kind]
 function puff(x,y,r){
  const g=ctx.createRadialGradient(x,y,0,x,y,r)
  colors.forEach((color,i)=>g.addColorStop([0,.35,.67,1][i],color))
  ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)
 }
 if(kind===3)puff(64,64,64)
 else{
  // Layer noise at different scales to break up the silhouette and the hot core.
  const pixels=ctx.createImageData(128,128),grid=Float32Array.from({length:4096},()=>Math.random()-.5)
  function noise(x,y){
   const j=Math.floor(y)*64+Math.floor(x),u=x%1,v=y%1
   return (grid[j]*(1-u)+grid[j+1]*u)*(1-v)+(grid[j+64]*(1-u)+grid[j+65]*u)*v
  }
  const palette=colors.map(color=>[1,3,5].map(i=>parseInt(color.slice(i,i+2),16)))
  for(let y=0;y<128;y++)for(let x=0;x<128;x++){
   const radius=Math.hypot(x-64,y-64)/64
   const turbulence=noise(x/26,y/26)+.58*noise(x/11,y/11)+.32*noise(x/5,y/5)+.14*noise(x/2.5,y/2.5)
   const density=.77-radius+.54*turbulence
   const k=clamp(2.7-3.3*density,0,2.99),j=Math.floor(k),index=4*(128*y+x)
   for(let channel=0;channel<3;channel++)pixels.data[index+channel]=palette[j][channel]*(1-k+j)+palette[j+1][channel]*(k-j)
   pixels.data[index+3]=255*clamp(density*3.5,0,1)*clamp((1-radius)*6,0,1)
  }
  ctx.putImageData(pixels,0,0)
 }
 return blastSprites[kind]=tile
}
function spawnBlast(px,py,frag=false){
 const duration=frag ? .94 : 1.34
 const grounded=py>=630
 const clouds=[],sparks=[]
 for(let i=0;i<(frag?10:16);i++){
  const a=i*2.4+Math.random()*.5,d=18+Math.random()*86
  clouds.push({dx:d*Math.cos(a),dy:d*Math.sin(a),spin:Math.random()*3-1.5,
   radius:35+Math.random()*32,heat:.72+Math.random()*.55,delay:Math.random()*.045})
 }
 for(let i=0;i<(frag?46:32);i++){
  const a=Math.random()*Math.PI*(grounded?1:2),speed=220+Math.random()*(frag?880:650)
  sparks.push({u:Math.cos(a)*speed,v:-Math.sin(a)*speed,life:.18+Math.random()*.55,size:1+Math.random()*3})
 }
 blast.push({x:px,y:py,t:duration,duration,frag,grounded,clouds,sparks})
}
const exhaustLife=.46
function emitExhaust(s,dt){
 const speed=Math.hypot(s.u,s.v)
 if(!speed)return
 // Space the puffs along the flight path, independent of frame rate.
 const distance=speed*dt
 let offset=s.nextPuff||0
 for(;offset<distance;offset+=8){
  const along=(offset-35)/speed
  fx.push({smoke:true,x:s.x+s.u*along,y:s.y+s.v*along,
   u:Math.random()*32-16,v:-14-Math.random()*38,t:exhaustLife,angle:Math.random()*6.28})
 }
 s.nextPuff=offset-distance
}
function drawExhaust(){
 for(const p of fx)if(p.smoke)at(p.x,p.y,()=>{
  const age=1-p.t/exhaustLife,r=9+27*Math.sqrt(age)
  c.rotate(p.angle+age)
  c.globalAlpha=.78*(1-age)**2
  c.drawImage(blastSprite(4),-r,-r,r*2,r*2)
 })
}
function drawRocket(s){
 at(s.x,s.y,()=>{
  c.rotate(Math.atan2(s.v,s.u))
  if(s.horn){
   path('M-68 0L-27 -8V8Z','#ff8321')
   path('M-52 0L-27 -4V4Z',white)
   path('M-30 -10Q6 -13 47 0Q10 4 -30 11Z','#ffe3b1',ink,3)
   rect(-30,-10,8,20,'#ac3830');rect(-19,-9,4,18,gold)
   return
  }
  const tail=40+6*Math.sin(time*73)
  path('M-'+tail+' 0L-18 -5V5Z','#ff8422')
  path('M-33 0L-18 -3V3Z','#fff8ae')
  path('M-20 -6H0L9 0L0 6H-20Z','#95a568',ink)
 })
}
function drawBlasts(){
 drawExhaust()
 for(const b of blast)at(b.x,b.y,()=>{
  const t=b.duration-b.t,size=b.frag ? .79 : 1,fire=b.frag ? .27 : .48
  function sprite(id,x,y,r,alpha,spin=0){
   if(alpha<=0||r<=0)return
   at(x,y,()=>{
    c.globalAlpha=clamp(alpha,0,1);c.rotate(spin)
    c.drawImage(blastSprite(id),-r,-r,2*r,2*r)
   })
  }
  if(b.grounded){c.beginPath();c.rect(-600,-600,1200,620);c.clip()}
  for(const p of b.clouds){
   const age=t-p.delay
   if(age<=0)continue
   const travel=size*(1-Math.exp(-age*12))
   const x=p.dx*travel+p.spin*age*23
   const y=(b.grounded?-Math.abs(p.dy):p.dy)*travel-age*(57+p.radius*.6)
   const r=p.radius*(travel+age*.48)
   sprite(2,x,y,r,Math.min(age*9,1)*b.t/b.duration*.89,p.spin*age)
   const heat=1-age/(fire*p.heat)
   sprite(1,x,y,r*1.13,heat*1.9,p.spin*age)
   sprite(0,x*.81,y*.84,r*heat,heat*1.6,-p.spin*age)
  }
  c.globalCompositeOperation='lighter'
  sprite(3,0,-t*70,size*(110+200*(1-Math.exp(-t*22))),Math.max(0,1-t/fire)**2*.47)
  sprite(3,0,0,190,1-t/.078)
  for(const [i,p] of b.sparks.entries()){
   if(t>=p.life)continue
   const d=(1-Math.exp(-4*t))/4,x=p.u*d,y=p.v*d+410*t*t
   c.globalAlpha=1-(t/p.life)**2
   if(i%4===0){
    c.globalCompositeOperation='source-over'
    at(x,y,()=>{c.rotate(i+t*17);rect(-p.size,-p.size,p.size*2.5,p.size*1.5,'#251d23')})
    c.globalCompositeOperation='lighter'
   }else{
    const tail=.044*Math.exp(-4*t)
    c.beginPath();c.moveTo(x-p.u*tail,y-p.v*tail-25*t);c.lineTo(x,y)
    c.strokeStyle='#ff681d';c.lineWidth=p.size;c.stroke()
    dot(x,y,p.size*.62,'#ffde70')
   }
  }
 })
}
function explode(s){
 sound('boom',1,s.frag?'grenade':'blast');spawnBlast(s.x,s.y,s.frag)
 if(s.enemy){
  const dist=Math.hypot(x-s.x,clamp(s.y,y-(duck?93:176),y)-s.y)
  if(dist<185)wound(Math.ceil(30-20*dist/185))
  return false
 }
 for(let t of targets)if(t.kind!=="clone"&&t.t<=0&&Math.hypot((t.boss?headX(t):t.x)-s.x,(t.boss?headY(t):t.y)-s.y)<=185)damage(t,s.frag?200:120)
 return false
}
