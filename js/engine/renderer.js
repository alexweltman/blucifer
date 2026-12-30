function grenadeCrate(){
  rect(-34,-32,68,62,ink);rect(-30,-28,60,54,'#306369');rect(-32,-29,64,7,gold)
  grenadePair();label('×3',0,23,13,white,'center')
}
function dropGun(){
 if(inCasa())for(const crate of jail.grenadeCrates){
  if(crate.frags)at(crate.x,crate.base-30,grenadeCrate)
 }
 for(let p of loot)at(p.x,(p.base||642)-27+Math.sin(time*4)*3-(p.cache?clamp(x-plazaEnd,0,rideDistance)*slope:0),()=>{
 if(p.frags)at(-127,-4,grenadeCrate)
 c.shadowColor=gold;c.shadowBlur=10;if(!bag.includes(p.i))at(-15,0,()=>p.i===7?thunderGun(!thunder.claimed||!!mag[7]):gun(p.i));c.shadowBlur=0
 let close=p===nearby();if(bag.includes(p.i)){rect(-20,-12,40,24,ink);rect(-17,-9,34,18,'#35777c');for(let j=-8;j<10;j+=8)rect(j,-6,4,12,cyan)}
 let title=p.i===7?'THUNDERBOLT':p.i>=2?guns[p.i][0]:p.i?'M4':'PISTOL'
 rect(-99,-63,198,26,ink);label(bag.includes(p.i)?(p.bolts?'3 BOLTS':p.i>=5?'CELLS':p.i===2?'12 GA':p.i===4?'ROCKET':p.i?'5.56':'9MM'):(close?'[E] TAKE ':'')+title,0,-44,16,gold,'center')
 })
}

function galleryPan(){
 if(inCasa())return jail.pan||0
 if(route!=='below'||room!==4)return 0
 const p=clamp((x-8650)/920,0,1)
 return rise*p*p*(3-2*p)
}
function underground(hud=true){
 if(capturing()){
  const p=targets[0].capture
  at(-cam,0,()=>{fieldArt();captureArt(p)})
  if(p>=3.08)rect(0,0,1440,810,'rgba(0,0,0,'+clamp((p-3.08)/1.65,0,1)+')')
  return
 }
 at(-cam,galleryPan(),()=>{
 if(route)routeArt();else if(upstairs){
  atrium()
  if(cam+1440>lengthA){brushed(lengthA-19,0,19,642);escalators(lengthA,642,lengthA,cam+1440,time*150)}
 }else{
 if(cam>2880)at(4320,0,liftHall)
 if(cam>0&&cam<2880)at(1440,0,industrial)
 if(cam>1440&&cam<4320)at(2880,0,checkpoint)
 if(cam<1440){c.save();c.beginPath();c.rect(0,0,1440,810);c.clip();tomb();coffin();c.restore()}
 if(cam<1760)breach()
 }
 if(upstairs||route==='tracks'||route==='below')for(let p of supplies)if(Math.abs(cam+720-p.x)<830)supplyArt(p)
 if(route!=='stairs'||elapsed>=12)for(let t of targets)if(t.x>cam-200&&t.x<cam+1640){if(t.facility)labActor(t);else guard(t)}
 if(route==='below')drawFragments()
 if(scene==='bolt')resurrection()
 else if(!(route==='below'&&(exitTimer>0||room===8&&intro>.28))){
 c.beginPath();c.ellipse(x,ground?y+3:footing()+3,53,8,0,0,7);c.fillStyle='#090c1dbb';c.fill()
 if(tramWalk){
  const scale=.78+.22*clamp(Math.abs(tramWalk-1.35)/.46,0,1)
  at(x,y,()=>{c.scale(scale,scale);c.translate(-x,-y);drawHero()})
 }else drawHero()
 if(route==="below"&&room>=8&&ward)drawWard()
 if(bagZone()&&Math.abs(x-flaps)<850){
  const base=534+beltRise(x)-beltRise(flaps)
  at(flaps,base,()=>{
   rect(-36,-580,82,286,ink)
   for(let i=0;i<6;i++){
    const u=-30+i*13,bend=clamp(1-Math.abs(x-flaps-u)/86,0,1)
    path('M'+u+' -305l'+(bend*45)+' '+(266-i%3*18-bend*92),null,i%2?'#31354bef':'#202438ef',12)
   }
   rect(-38,-326,87,29,'#72818c');rect(-36,-323,84,6,gold)
  })
 }
 }
 if(route==='below'&&room===11){
  if(jail.runner)escapedPrisoner(jail.runner)
  drawDischarges()
 }
 dropGun()
 if(ray)beam()
drawBlasts()
 for(let s of shots){
 if(s.frag){at(s.x,s.y,()=>{c.rotate(s.angle);grenade(0,0)});continue}
if(s.deflected){c.save();c.globalAlpha=clamp(s.deflected*6,0,1);path('M'+s.x+' '+s.y+'l'+(-s.u*.026)+' '+(-s.v*.026),null,gold,s.rocket||s.rock?10:4);dot(s.x,s.y,s.rocket||s.rock?6:3,white);c.restore();continue}
if(s.rocket){drawRocket(s);continue}
 if(s.wave||s.rock||s.orb||s.plasma){
  at(s.x,s.y,()=>{let f=s.rifle?'#46caff':s.enemy?(s.orb?'#cd82ff':red):'#48ffbe'
   c.shadowBlur=15;c.shadowColor=f
   if(s.orb)voidBall(s.big?32:15)
   else if(s.wave)path('M-29 20L-18 -42L0 0L8 -69L30 20Z',f)
   else if(s.rock)path('M-19 9L-14 -22L14 -17L20 15L-7 24Z','#be7656',gold,3)
   else{dot(0,0,s.orb?13:7,f);dot(0,0,4,white)}
  });continue
 }
 drawTracer(s,.023,s.enemy?6:3)
 dot(s.x,s.y,s.enemy?4:2,white)
 }
 for(let p of fx){
  if(p.smoke)continue
  if(p.brass){drawCase(p);continue}
  if(!p.spark){rect(p.x,p.y,4,4,p.f);continue}
  const tail=Math.min(.028,p.t)
  path('M'+p.x+' '+p.y+'l'+(-p.u*tail)+' '+(-p.v*tail),null,p.f,2)
  dot(p.x,p.y,1.7,white)
 }
 })
 if(!hud||railScene())return
 if((bag.length||route==='below'&&room===11&&jail.releaseAge===null)&&!['ride','stop'].includes(route))at(mouse.x,mouse.y,()=>{for(let j=0;j<4;j++){c.rotate(Math.PI/2);rect(-2,5,4,12,ink);rect(-1,6,2,10,white)}dot(0,0,2,red)})
 if(lifting>0)for(let d of [-1,1])at(720,0,()=>{
  c.scale(d,1);let w=720*clamp(Math.min(1.35-lifting,lifting)*2.3,0,1)
  rect(720-w,0,w,810,'#31364d');rect(720-w,0,10,810,ink);rect(735-w,0,5,810,'#676780')
 })
 for(let j=0;j<10;j++)rect(31+j*22,42,19,9,j<hp/10?red:ink)
 rect(24,58,242,28,'#101529de')
 label(!bag.length?'UNARMED':reload?'RELOADING':(bag[slot]===1?'M4':guns[bag[slot]][0])+'    '+mag[bag[slot]]+' / '+ammo[bag[slot]],31,78,16,white)
 if(time<pickupUntil){rect(24,162,210,27,ink);label(pickupMsg,33,182,16,cyan)}
 if((route==='tracks'||route==='below')&&grenades>0){rect(24,125,223,30,ink);label('SHIFT       × '+grenades,33,146,16,gold);at(117,140,grenadePair)}
 if(route==='tracks'&&ambush==='active')panel(720,31,324,'SWAT   /   '+targets.filter(t=>t.h>0).length+' remaining',gold)
 if(route==='tracks'&&ambush==='clear')panel(720,31,369,'LEVEL 1 CLEAR   •   →',gold)
 if(route==='below'&&exitTimer){roomUI();return}
 if(route==='below')roomUI()
 if(route==='below'&&blessing){
  rect(25,56,241,72,ink);rect(31,61,218,9,'#43334e')
  rect(31,61,218*charge/capacity,9,red)
  label(charge===capacity?'[G]  EYE OF ABADDON':'ABADDON  '+charge+' / 2000',32,92,17,charge===capacity?gold:white)
  label(!bag.length?'UNARMED':reload?'RELOADING':(bag[slot]===1?'M4':guns[bag[slot]][0])+'    '+mag[bag[slot]]+' / '+ammo[bag[slot]],32,116,16,white)
  if(canDebugCharge())label('H  Charge eye',1402,52,17,gold,'right')
 }
 if(upstairs&&cleared){rect(517,31,406,42,ink);label('CONCOURSE CLEAR',720,60,21,gold,'center')}
 rect(0,738,1440,72,'#0b1022')
 if(route==='stairs')label('↓  Tram station     •     Guards remaining  '+targets.filter(t=>t.h>0).length,40,781,18,white)
 else if(route==='ride'||route==='stop')label('DEN    /    Car 01',40,781,18,white)
 else label('A D   Move      W   Jump      S   Duck      SPACE   Punch',40,781,18,white)
 if(!['ride','stop'].includes(route))label(bag.length?'Mouse  Fire   R  Reload   E  Take   Q  Swap':'E   Take weapon',773,781,17,gold)
 if(hp<=0){rect(0,0,1440,810,'#090e20bc');label('DOWN  //  ENTER TO RETRY',720,410,34,white,'center')}
 label('P   Pause',1396,781,18,gold,'right')
 if(prayer){
  rect(0,0,1440,810,'#080814ba');rect(240,221,960,358,'#0e1021f5')
  for(let z of [222,575])rect(240,z,960,3,'#c99a56')
  c.font='italic 30px Georgia';c.textAlign='center';c.fillStyle=white;c.fillText('The prayers of the Faithful have reached you.',720,294)
  if(room===11){
   label('WISDOM OF AZAZEL',720,364,48,gold,'center')
   label('HEALTH RESTORED',720,405,17,cyan,'center')
   label('V   /   Roll through enemies and electric fields',720,455,21,white,'center')
   label('Roll from a ledge to glide across gaps.',720,492,18,white,'center')
  }else if(room===8){
   label('SHIELD OF BEELZEBUB',720,364,48,gold,'center')
   label('HEALTH RESTORED',720,405,17,cyan,'center')
   label('F or Semicolon   /   Time your shield to parry a charge',720,455,21,white,'center')
   label('Five charges. Eight seconds to refill after the last.',720,492,18,gold,'center')
  }else{
  label('EYE OF ABADDON',720,364,54,gold,'center');label('HEALTH RESTORED',720,400,17,cyan,'center')
  label('Each kill adds the fallen enemy’s full HP to your charge.',720,435,21,white,'center')
  label('At 2,000 HP, aim and press G to pierce foes for 200 damage each.',720,471,21,white,'center')
  }
  label('ENTER  ▸',720,541,20,gold,'center')
 }
 if(room===11&&route==='below'&&jail.fade)rect(0,0,1440,810,'rgba(0,0,0,'+jail.fade+')')
 if(paused){rect(0,0,1440,810,'#090e20bc');label('PAUSED  //  CLICK TO RESUME',720,336,34,white,'center')
 label('Arrow keys   Move / Jump / Duck       Enter   Interact       Right Shift   Grenade',720,416,20,white,'center')
 label("Comma   Punch       Period   Swap       /   Reload       '   Eye of Abaddon",720,461,20,gold,'center')}

}
