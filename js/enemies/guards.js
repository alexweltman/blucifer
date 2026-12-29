function guard(t){

 at(t.x,t.y+108,()=>{
 c.beginPath();c.rect(-215,-240,430,240);c.clip()
 c.scale(t.dir,1)
 const f=t.fall||0,kneel=t.collapse===2||t.crouched,forward=t.collapse===1
 const bend=t.crouched?1:kneel?Math.min(1,f*2.4):0
 const tilt=kneel?clamp((f-.38)/.62,0,1):f
 const pitch=(kneel?1:-1)*tilt*tilt*Math.PI/2
 if(forward)staggerFall(f,65,23)
 else if(!kneel){
  c.translate(-20*f,-24*f-10*Math.sin(Math.PI*f))
  c.rotate(pitch)
 }
 if(t.stun>0&&t.h>0)c.transform(1,0,.17,1,0,0)
 let heavy=t.kind==='swat',tsa=t.kind==='tsa'
 let shirt=t.ally?'#85875b':t.stun>.02?'#ff9181':t.kind==='agent'||t.kind==='sniper'?'#19192a':heavy?'#38454d':tsa?'#317bda':'#77879c'
 if(kneel){
  for(const k of [-1,1]){
   const foot=k*19-21*bend
   const leg='M'+k*9+' '+(-65+39*bend)+'L'+(k*12+29*bend)+' '+(-33+23*bend)+'L'+foot+' -9'
   path(leg,null,ink,24);path(leg,null,'#303448',17);path(leg,null,'#46495c',5)
   rect(foot-9,-12,29,12,ink)
  }
  c.translate(0,-65+39*bend);c.rotate(pitch);c.translate(0,65)
 }
 let strideLeg=t.stride||0;if(!kneel&&!forward)for(let k of [-1,1])at(k*9,-65,()=>{
 let d='M0 0L'+(k*9+6)+' 32L'+k*(15+strideLeg)+' 56'
 path(d,null,ink,24);path(d,null,'#303448',17);path(d,null,'#46495c',5)
 rect(k*(15+strideLeg)-11,51,32,14,ink);rect(k*(15+strideLeg)-9,59,27,2,'#595669')
 })
 path('M-21 -65L-26 -115L-11 -126H13L23 -116L20 -65Z',shirt,ink,4)
 rect(-21,-111,39,40,'#232a3d');rect(-23,-75,46,11,ink);rect(1,-74,10,7,'#b8a579')
 for(let j=0;j<3;j++)rect(-19+j*12,-92,10,13,'#424960')
 path('M-11 -124L-16 -147L13 -150L21 -131L17 -118H0Z','#bd8063',ink,3)
 if(!['agent','sniper'].includes(t.kind))path('M-16 -143L-19 -156L-8 -163L16 -160L19 -151L31 -147L29 -144Z','#38425b',ink,3)
 rect(7,-157,7,7,gold);rect(-8,-141,28,7,ink);rect(11,-140,7,2,'#afcbd8')
 if(tsa){
  rect(-21,-116,42,43,shirt);rect(-3,-118,6,40,ink);rect(-19,-112,10,8,gold)
  rect(-17,-159,36,14,'#1951a1');at(2,-148,()=>{c.scale(t.dir,1);label('TSA',0,0,11,white,'center')})
 }
 if(t.kind==='agent'||t.kind==='sniper'){
  rect(-20,-116,40,48,shirt)
  path('M-14 -120L1 -74L13 -119Z',white)
  path('M-4 -118H5L2 -111L6 -91L0 -83L-5 -91L-2 -111Z','#93293a')
  path('M-16 -139L-22 -161L11 -157L19 -149H-3L-9 -138Z',ink)
  rect(-6,-143,28,11,ink);rect(11,-141,7,2,cyan)
 }
 if(heavy){
  path('M-24 -143Q-26 -174 2 -174Q25 -174 25 -143L18 -120H-16Z','#26323c',ink,4)
  rect(-8,-153,35,15,ink);rect(-4,-150,29,7,'#ea9f50')
  rect(-29,-122,57,56,ink);rect(-23,-118,46,49,'#384452')
  for(let j=0;j<4;j++)rect(-21+j*11,-88,9,17,'#17212f')
  rect(-32,-115,15,26,'#525e69');rect(-26,-55,18,21,'#4c5863')
 }
 if(t.ally){
  path('M-26 -140Q-19 -184 20 -158L27 -139Z','#888961',ink,4)
  rect(-23,-120,46,47,'#51573d');rect(-16,-111,32,10,'#acaa78')
  for(let j=-1;j<=1;j++)rect(j*13-6,-93,11,17,'#928f61')
 }
 if(t.h<=0){
  const reach=forward||kneel?22:-15
  const arm='M-14 -108L'+(-22+reach*f)+' -78L'+(reach*2*f)+' -58'
  path(arm,null,ink,20);path(arm,null,shirt,13);dot(reach*2*f,-58,8,'#bd8063')
 }
 if(t.h>0&&t.surprised){
  path('M-21 -112L-32 -78L-25 -61M19 -112L29 -81L36 -61',null,shirt,15)
  at(0,-199,()=>{c.scale(t.dir,1);label('?',0,0,33,gold,'center')})
  return
 }
 if(t.h>0){
 at(0,-108,()=>{
 c.rotate(t.alert?t.a:.73)
 path('M6 0L21 13L38 5',null,ink,16)
 at(35,9,()=>{
  if(t.taser){
   rect(-6,-11,40,17,ink);rect(0,-8,29,10,gold);rect(7,0,9,14,ink)
   for(let k of [-10,0])rect(32,k,7,4,cyan)
   return
  }
  gun(enemyWeapon(t));if(t.launcher)c.translate(48,0);else if(heavy)c.translate(37,0);if(t.flash)path('M39 -12L63 -20L56 -12L70 -7L43 -6Z',white,gold,2)})
 path('M-14 -4L-4 15L35 11',null,ink,21);path('M-14 -4L-4 15L35 11',null,shirt,14)
 rect(28,4,14,14,'#d59c75')
 })
 dot(-15,-109,10,shirt);if(!['agent','sniper'].includes(t.kind))path('M-21 -114H-9L-10 -106L-15 -102L-20 -106Z',gold,ink,1)
 if(heavy&&!t.ally){rect(-22,-119,44,14,ink);at(0,-108,()=>{c.scale(t.dir,1);label('SWAT',0,0,12,white,'center')})}
 if(t.ally){label('NG',0,-193,17,'#8bffba','center')}else if(t.alert&&!capturing()){rect(-33,-189,66,8,ink);rect(-31,-187,62*t.h/t.max,4,heavy?gold:red)}
 }
 })
}
