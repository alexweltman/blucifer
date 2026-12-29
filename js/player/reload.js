function nearby(){return loot.find(p=>(p.weapon||p.i<5||route==="below")&&Math.abs(p.x-x)<(scene=="tunnel"?94:68)&&Math.abs(y-(p.base||642))<62)}
function equip(s){if(bag[s]!=null&&s!=slot){slot=s;reload=0;thunder.hold=null}}
let shellsToLoad=0
const shellSeat=.74
function load(){
 const i=bag[slot]
 if(reload||!ammo[i]||mag[i]>=guns[i][1])return
 if(i===7){reload=thunder.duration-thunder.turn;return}
 reload=guns[i][5]
 if(i===2)shellsToLoad=Math.min(ammo[i],guns[i][1]-mag[i])
 sound('load',1,'load-'+weaponFX[i])
}
function advanceReload(i,dt){
 if(i===7){
  windCrank(thunder,dt);reload=thunder.duration-thunder.turn
  if(!reload){ammo[i]--;mag[i]=1;thunder.turn=0}
  return
 }
 const g=guns[i],before=reload
 reload=Math.max(0,reload-dt)
 if(i===2){
  // Cross each insertion exactly once, even on a long frame.
  for(let j=1;j<=shellsToLoad;j++){
   const remaining=g[5]*(1-(.1+(j-1+shellSeat)*.66/shellsToLoad))
   if(before>remaining&&reload<=remaining){ammo[i]--;mag[i]++}
  }
 }else if(!reload){
  const n=Math.min(ammo[i],g[1]-mag[i]);ammo[i]-=n;mag[i]+=n
 }
 if(!reload&&typeof combatAudio==='undefined')sound('rack')
}
function reloadPose(i,aimAngle,arm,blue,light){
 if(i===7)return at(39,6,()=>crankPose(thunder.turn,thunder.duration,blue,light))
 const t=1-reload/guns[i][5]
 function ease(a,b){
  const u=clamp((t-a)/(b-a),0,1)
  return u*u*(3-2*u)
 }
 const blend=ease(0,.14)*(1-ease(.9,1)),pump=ease(.77,.86)-ease(.86,.95)
 const angle=aimAngle*(1-blend)+[ -.08,-.12,-.17,-.22,.16,-.33,-.24 ][i]*blend
 const gx=gripX()-(i===4?39:6)*blend,gy=gripDown+(duck?1:9)*blend
 const plasma=i>=5,rocket=i===4,shotgun=i===2
 const port=[0,19,13,19,84,10,24][i],size=[21,28,0,21,0,19,26][i]
 const seat=[.54,.48,.76,.57,.4,.54,.43][i]
 const rise=ease(seat-.23,seat),cycle=clamp((t-.1)/.66,0,1)*shellsToLoad
 const phase=cycle%1,feed=clamp(phase/shellSeat,0,1)
 let hx=port+12*(1-rise),hy=size-5+34*(1-rise)
 if(shotgun){
  const pull=cycle>=shellsToLoad?0:phase<shellSeat?1-feed:(phase-shellSeat)/(1-shellSeat)
  hx=port-15*pull;hy=7+24*pull
 }else if(rocket){
  hx=port+14*(1-rise)+6;hy=-5+16*(1-rise)
 }
 const handle=[-10,16,34,4,30,15,25][i]-pump*[12,6,15,23,0,0,0][i]
 const reach=ease(.02,shotgun ? .1 : .22),finish=ease(seat,shotgun ? .81 : seat+.17),rest=ease(.91,1)
 // Keep the support wrist below the receiver. Approach the slide from behind.
 const home=i===0?5:22
 hx=home+(hx-home)*reach
 hy=2+(hy-2)*reach
 hx+=(handle-hx)*finish;const contact=i===0?-14:i===1?10:i===3?-13:0
 hy+=(contact-hy)*finish
 if(i===0){
  const rack=ease(seat,seat+.11)-ease(.87,.95)
  hx+=( -11-12*pump-hx)*rack
  hy=hy*(1-finish)+finish*(12-26*(ease(.66,.74)-ease(.86,.93)))
 }
 hx+=(home-hx)*rest;hy+=(2-hy)*rest
 if(i===1)hy=Math.max(hy,9*blend)
 const cos=Math.cos(angle),sin=Math.sin(angle)
 const point=(u,v)=>[u*cos-v*sin,u*sin+v*cos]
 const [sx,sy]=point(gx+hx,gy+hy),[tx,ty]=point(gx,gy)
 arm('M16 1L'+(sx*.58+3)+' '+Math.min(duck?29:52,sy*.6+22)+'L'+sx+' '+sy)
 function hand(u,v){
  dot(u,v,10,ink);dot(u,v,8,blue)
  for(let j=-1;j<=1;j++)rect(u-5,v+j*4-1,10,2,light)
 }
 function clip(empty){
  rect(-6,0,12,size,ink);rect(-4,2,8,size-5,empty?'#47495c':'#9298aa')
  if(plasma)rect(-3,3,6,size-8,empty?'#343049':i===5?'#e697ff':'#4affa4')
  else if(!empty)rect(-4,-2,8,4,gold)
  rect(-7,size-3,14,4,ink)
 }
 at(0,0,()=>{
  c.rotate(angle);c.translate(gx,gy)
  if(rocket){
   at(84+14*(1-rise)-62*ease(.4,.63),-13+16*(1-rise),()=>{
    if(t<.12||t>.63)return
    c.globalAlpha=ease(.12,.19)
    path('M0 -6H32L46 0L32 6H0Z','#87964d',ink,3);rect(26,-6,5,12,gold)
   })
  }else if(shotgun){
   if(t>=.1&&t<.76&&phase<shellSeat){
    const u=13-15*(1-feed),v=2+21*(1-feed)
    rect(u-10,v-5,20,10,ink);rect(u-9,v-4,18,8,red);rect(u-9,v-4,4,8,gold);rect(u-4,v-3,11,2,'#ffaea2')
   }
  }else{
   const drop=clamp((t-.09)/.34,0,1)
   if(drop<1)at(port-22*drop*drop,96*drop*drop,()=>{
    c.globalAlpha=1-drop**3;c.rotate(1.6*drop);clip(true)
   })
   if(t>seat-.25)at(port+12*(1-rise),34*(1-rise),()=>{
    c.globalAlpha=ease(seat-.25,seat-.19);clip(false)
   })
  }
  if(i===0)hand(hx,hy)
  gun(i,{pump,charged:ease(seat,seat+.21)})
  if(i===1||i===3){rect(6-pump*(i===3?23:6),-14,13,5,ink);rect(6-pump*(i===3?23:6),-14,7,3,white)}
  if(i!==0)hand(hx,hy)
 })
 arm('M-14 0Q-18 '+(duck?24:39)+' '+tx+' '+ty)
 dot(-15,-3,13,blue);rect(-23,-12,14,4,light)
 hand(tx,ty)
}
