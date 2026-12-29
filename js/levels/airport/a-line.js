const plazaEnd=1400,platformStart=plazaEnd+rideDistance,trainDoors=[3786,4316,4731,5261]
function nearestDoor(){return trainDoors.reduce((a,b)=>Math.abs(x-a)<Math.abs(x-b)?a:b)}
function plazaLoot(){return [{x:1120,i:6,t:0,cache:true,frags:3}]}
function trainTick(dt){
 if(x<platformStart+510&&!doorTime)return
 const before=doorTime
 doorTime+=dt
 if(!before){
  sound('chime')

 }
 for(let [j,start] of [3,9,15].entries())if(before<start&&doorTime>=start){
  const t=newFoe([Math.max(platformStart+30,cam-75),'swat'],j)
  t.dir=1;targets.push(t)
 }
 if(before<17&&doorTime>=17)sound('brake',.77,'brakeTrain')
 if(before<20&&doorTime>=20)sound('doors',.65)
 if(before<21&&doorTime>=21){
  sound('chime')
  // Leave a clear doorway if the player is waiting at the train.
  for(const [j,kind] of ['enforcer','royal'].entries()){
   const preferred=trainDoors[j+1]
   const u=Math.abs(x-preferred)<110?trainDoors[j?3:0]:preferred
   const t=newFoe([u,kind],j)
   t.fromTrain=true;t.entry=0;t.dir=x<u?-1:1;t.next=.6+j*.24
   targets.push(t)
  }
 }
}
function glassRoof(a,w,base,h){
 const roof=t=>base-h*4*t*(1-t)
 for(let j=0;j<20;j++){
  const l=a+j*w/20,r=l+w/20,b=roof(j/20),e=roof((j+1)/20)
  path('M'+l+' '+b+'L'+r+' '+e+'v-162L'+l+' '+(b-162)+'Z',j%2?'#91c5d44f':'#a6d9ff3b','#29394e',5)
  path('M'+l+' '+b+'L'+r+' '+(e-162)+'M'+l+' '+b+'L'+r+' '+e,null,'#10182c',14)
  path('M'+l+' '+(b-6)+'L'+r+' '+(e-6),null,'#9eaabc',3)
  if(j%3===1)rect(l-12,b,24,5,'#fff3d7')
 }
}
function eastAirfield(){
 rect(0,0,1440,645,grad(0,480,'#080d28','#162250','#343b72','#6962a5'))
 for(let j=1;j<120;j++)dot(j*379%1440,j*j*87%345,.45+j%5*.24,'#c3d7ffab')
 const drift=cam*.065
 at(1020-drift,254,()=>{
  c.shadowColor='#86baff';c.shadowBlur=56;dot(0,0,62,'#e5efff');c.shadowBlur=0
  for(let [u,v,d] of [[-32,-16,13],[-13,-38,7],[29,21,12],[13,41,6]])dot(u,v,d,'#cddcf2')
 })
 at(542-drift,-59,()=>{rect(-18,311,36,210,'#393251');rect(-18,311,8,210,'#b36370');rect(-2,207,4,90,ink);dot(0,207,4,red);rect(-23,260,46,25,'#342c47');path('M-51 278H51L33 321H-33Z',ink);path('M-42 285H42L33 302H-33Z','#ac6172');for(let j=-32;j<36;j+=13)rect(j,284,4,20,ink);rect(-40,309,80,5,'#70506a')})
 rect(0,447,1440,200,grad(447,630,'#314c46','#172d34','#111c2e'))
 for(let j=0;j<2;j++)at(0,460+j*61,()=>{
  rect(0,0,1440,17+j*12,'#191c32')
  for(let u=-(cam*.18%150);u<1500;u+=150){
   rect(u,7+j*6,42,2,'#adb3cb')
   for(let k=0;k<3;k++){
    dot(u+50*k,0,5,'#799aff32');dot(u+50*k,0,2,'#a6daff')
    dot(u+50*k+20,18+j*12,2,'#ffcf83')
   }
  }
 })
}
function plaza(){
 glassRoof(250,1400,176,82)
 for(let j=0;j<14;j++){
  rect(j*104,506,101,135,'#92d8ff44');rect(j*104,503,6,139,'#94aabc')
  rect(j*104,504,104,7,white)
 }
 rect(0,642,plazaEnd,260,grad(642,796,'#ada5a2','#514e63','#292943'))
 for(let j=0;j<14;j++)path('M'+j*105+' 642l-58 175',null,'#282637',3)
 rect(0,642,plazaEnd,5,white)
 for(let d of [-1,1])rect(1120+d*135,91,5,214,ink)
 panel(1120,305,416,'A    Train to Union Station  ↘',white,20)
}
function commuter(arrival=false){
 const arriving=arrival?clamp((intro-1)/3,0,1):clamp((20-doorTime)/6,0,1)
 const depart=Math.max(0,exitTimer-1)**2*265
 const open=arrival?clamp((1-intro)*1.5,0,1):clamp(doorTime-20,0,1)*(1-clamp(exitTimer,0,1))
 at(3578-2450*arriving**2+depart,0,()=>{
  for(let j=0;j<2;j++)at(j*945,0,()=>{
   rect(0,556,949,73,ink)
   for(let a of [70,180,729,839]){dot(a,607,35,ink);dot(a,607,20,'#424355')}
   path('M0 604V330Q0 282 46 275H867Q925 275 925 338V604Z',grad(275,604,'#676f86','#ddd9cd','#98979f','#ded8ca','#686778'),ink,6)
   rect(307,239,265,35,'#777e8c');rect(317,247,243,19,'#303848')
   for(let k=0;k<19;k++)rect(320+k*13,248,3,18,'#9eaaba')
   path('M110 275L240 219L140 173H280',null,ink,8)
   rect(0,492,924,39,'#204e94');rect(0,532,924,8,'#be3641');rect(0,543,924,4,gold)
   for(let k of [28,294,399,504,840]){
    rect(k,348,80,119,ink);rect(k+5,354,70,106,grad(354,462,'#7f8897','#29334c'))
    rect(k+6,356,68,5,white)
    path('M'+(k+48)+' 363l-40 79v-30l26-49Z','#d5eafa39')
   }
   rect(299,297,277,36,ink);label('A  UNION STATION',437,322,21,'#ffad43','center')
   label('RTD',425,520,23,white,'center');label(String(4065+j),854,331,17,ink)
   for(let a of [127,657]){
    rect(a,333,162,305,ink)
    rect(a+5,338,152,295,grad(338,635,'#fff5d4','#b08f71','#534954'))
    for(let k of [24,138])rect(a+k,341,5,281,white)
    clipArea(a,a+162,()=>{
     for(let d of [-1,1]){
      let u=a+81+d*(40+78*open)-40
      rect(u,333,80,305,ink);brushed(u+3,338,74,295)
      rect(u+13,359,54,123,ink);rect(u+18,364,44,113,'#334260')
     }
    })
    rect(a,633,162,9,white)
   }
   c.shadowColor=j?'#ffefac':red;c.shadowBlur=30
   dot(j?903:21,317,10,j?white:red);dot(j?903:21,560,11,j?white:red)
   c.shadowBlur=0
   if(j)path('M923 550l510 -65v145l-510 -61Z','#fff5ac29')
  })
 })
}
function stationEnd(){
 const drop=clamp(x-plazaEnd,0,rideDistance)*slope,base=642-drop,bottom=base+rideDistance*slope
 at(cam,0,eastAirfield)
 if(cam<plazaEnd)clipArea(0,plazaEnd,()=>at(0,-drop,plaza))
 if(cam+1440>plazaEnd&&cam<platformStart)escalators(plazaEnd,base,plazaEnd,platformStart,time*178,true)
 for(let u of [plazaEnd,platformStart])if(Math.abs(cam+720-u)<765){
  const level=u===plazaEnd?base:bottom
  rect(u-21,-600,42,level+600,ink)
  brushed(u-16,-600,32,level+600)
  rect(u-16,level-147,32,103,'#283952')
  rect(u-10,level-142,20,93,'#fff4db')
 }
 if(cam+1440>platformStart)clipArea(platformStart,naveWidth,()=>at(0,bottom-642,()=>{
  glassRoof(2990,2700,375,300)
  for(let u=3220;u<5500;u+=560){
   brushed(u,132,23,510);rect(u,146,203,9,ink)
   path('M'+u+' 238l135 -85',null,ink,6)
  }
  rect(3200,171,2300,4,ink)
  rect(3200,597,2300,50,'#101121')
  if(doorTime>=14)commuter()
  rect(3200,642,2300,210,grad(642,795,'#a3a1a2','#615e71','#424157'))
  for(let u=3200;u<5500;u+=155)path('M'+u+' 642l-48 178',null,'#4a4957',3)
  rect(3200,642,2300,21,gold)
  for(let u=3200;u<5500;u+=12)for(let k of [648,657])dot(u,k,2,'#a97c33')
  for(let u of [3670,4760]){
   for(let d of [-1,1])rect(u+d*168,0,6,188,ink)
   panel(u,181,466,'Denver Airport    |    A   Union Station',white,17)
  }
  at(4420,538,()=>{
   rect(0,0,124,104,ink);brushed(5,5,114,96)
   rect(13,15,98,44,ink);label('RTD',62,45,24,white,'center')
  })
 }))
}
