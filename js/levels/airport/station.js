function stairs(){
 const d=Math.min(rideDistance,elapsed*150),top=landing-d,base=y-d*slope,bottom=top+rideDistance
 if(top>0)clipArea(0,top,()=>{
  let saved=cam;cam=lengthA-top
  rect(0,0,top,810,'#292636')
  rect(0,base+108,top,9,ink)
  at(-cam,base-642,atrium);brushed(top-19,base-900,19,900)
  cam=saved
 })
 escalators(top,base,Math.max(0,top),Math.min(1440,bottom),stairsPhase+d)
 if(bottom<1440)platform(bottom,base+slope*rideDistance)
}
function platform(edge,level){
 clipArea(edge,edge+platformWidth,()=>{
  rect(edge,-230,platformWidth,1300,'#27283a')
  at(edge,level-642,station)
  brushed(edge,level-940,19,940)
 })
}
function platformView(){
 escalators(landing-rideDistance,642-rideDistance*slope,0,landing,stairsPhase+elapsed*150)
 platform(landing,642)
}
function tramCar(open=false,broken=false){
 // Car nose points right. Origin is the car's lower left.
 path('M0 -329Q5 -369 55 -369H893Q951 -368 972 -296L1020 -86Q1034 -22 979 -10H0Z',grad(-370,-10,'#ebe9e1','#bbbcc5','#fff6dc'),ink,5)
 path('M0 -316H890Q925 -316 940 -271L978 -119H0Z','#111827')
 for(let j=0;j<5;j++)at(24+j*145,-296,()=>{
  rect(0,0,132,159,broken?'#302237':'#59667b')
  path('M0 0H65L12 159H0ZM82 0H94L39 159H27Z','#c5e8ff33')
  rect(13,12,106,6,broken?red:white)
 })
 path('M823 -349H895Q933 -344 951 -293L998 -100L961 -75H847Z',ink)
 path('M844 -312H925L971 -132L865 -124Z',broken?'#461f34':'#758a9a')
 path('M851 -308H895L935 -135L872 -130Z','#bad9e443')
 at(872,-324,()=>{if(broken)c.scale(-1,1);label(broken?'17':'32',0,0,22,white)})
 rect(0,-29,989,9,'#41495a')
 for(let j=0;j<3;j++)dot(980-j*7,-57,6,broken?red:white)
 for(let i of [185,613]){
  rect(i,-327,172,317,ink)
  if(open&&i===613){
   rect(i+7,-319,158,308,grad(-300,-5,'#fff5d6','#d7c9b3','#767582'))
   rect(i+15,-256,141,132,'#494c5c');brushed(i+36,-306,9,285)
   rect(i+17,-88,135,12,gold)
  }else for(let k=0;k<2;k++){
   let a=i+5+k*82;rect(a,-319,79,305,'#c4c5cb');rect(a+8,-286,63,159,broken?'#281d2f':'#354255')
  }
 }
 at(480,-61,()=>{if(broken)c.scale(-1,1);label('DEN',0,0,34,'#324056','center')})
 if(broken){
  path('M887 -311L915 -232L869 -204L919 -212L888 -127M916 -230L959 -177M916 -230L933 -278',null,'#e8ba97',4)
  path('M0 -51L95 -82L77 -110L222 -37L100 -52L63 -17Z','#292438')
 }
}
const bayWidth=618,platformGap=450
const doorCenters=[0,1,2].map(i=>640+i*(bayWidth+platformGap))
const platformWidth=doorCenters[2]+512
function canBoard(){
 return route==='station'&&elapsed>=doorsReady&&ground&&Math.abs(x-landing-doorCenters[2])<123
}
function destinationLED(){
 rect(-228,169,456,51,'#59606b')
 rect(-225,173,450,44,'#130d18')
 c.shadowColor='#ff1725';c.shadowBlur=9
 label('Terminal and Baggage Claim',0,204,26,'#ff5544','center')
 c.shadowBlur=0
 for(let j=-216;j<218;j+=4)rect(j,177,1,36,'#21061688')
 for(let j=177;j<214;j+=4)rect(-218,j,436,1,'#21061699')
}
function carEntrance(){
 // The inner car doorway sits behind the station's sliding screens.
 rect(-158,284,316,358,'#211f2a')
 rect(-151,292,302,338,grad(292,625,'#fff2c7','#cabca6','#e6dbbf'))
 rect(-150,306,300,9,'#fffdeb')
 rect(-137,335,274,166,'#57515a')
 for(let d of [-1,1])at(0,0,()=>{
  c.scale(d,1)
  rect(4,342,126,151,'#202339')
  path('M8 344H74L22 489H8Z','#373850')
  rect(9,352,114,5,'#e9dda7')
  rect(62,491,89,64,'#74708a');rect(55,543,98,18,'#494957')
  brushed(83,311,10,283)
  path('M47 317V346L36 366H58L47 346',null,'#fdf6df',4)
  rect(119,292,32,336,'#faf1dc')
  rect(128,328,23,194,ink);rect(133,336,17,176,'#49505e')
  rect(114,315,6,312,'#87858a')
 })
 path('M-114 628L-71 573H71L114 628Z','#c3b79f')
 rect(-129,625,258,5,gold)
}
function screenBay(j){
 const t=route==='station'?elapsed:0
 const open=j===2?clamp((t-arrivalEnd)/.9,0,1):0
 const slide=155*open*open*(3-2*open)
 // One moving car seen through all three sets of platform windows.
 const offset=doorCenters[2]-doorCenters[j]-3500*(1-clamp(t/arrivalEnd,0,1))**2
 function throughGlass(u,v,w,h){
  c.save();c.beginPath();c.rect(u,v,w,h);c.clip()
  at(offset,0,()=>{
   rect(-3320,285,3600,350,'#ede4d3')
   rect(-3320,316,3580,205,ink)
   for(let k=0;k<3;k++){
    const center=-k*(bayWidth+platformGap)
    for(let n of [-3,-2,-1,1]){
     const left=center+n*219-76
     rect(left,334,152,166,'#72849b');rect(left,340,152,8,'#fff0ca')
     rect(left+22,349,5,156,'#c6caca')
    }
    rect(center-150,300,300,248,'#d1cbbe')
    for(let d of [-1,1]){
     rect(center+d*71-51,330,102,173,'#4e6074')
     rect(center+d*71-51,342,102,9,'#ffebbe')
    }
    rect(center-3,300,6,240,ink)
   }
   rect(239,354,30,65,white)
  })
  c.restore()
 }

 rect(-309,250,618,392,'#343441')
 rect(-302,257,604,18,'#595966')
 rect(-299,275,598,7,'#1b1a28')
 if(open){
  carEntrance()
  const gap=152*clamp((t-arrivalEnd-.2)/.9,0,1)
  clipArea(-151,151,()=>{
   for(let d of [-1,1]){
    const u=d*(76+gap)-76
    rect(u,286,152,345,ink);rect(u+3,290,146,337,'#d1cbbe')
    rect(u+25,330,102,173,'#4e6074');rect(u+25,342,102,9,'#ffebbe')
   }
  })
 }
 if(!open)for(let d of [-1,1])throughGlass(d*65-52,325,104,185)
 for(let d of [-1,1])throughGlass(d*211-36,344,72,158)
 for(let d of [-1,1])at(0,0,()=>{
  c.scale(d,1)
  brushed(269,280,33,362)
  rect(156,284,111,357,grad(284,641,'#746f71','#a7a8ad','#686b75'))
  rect(175,344,72,158,'#12132644')
  path('M178 348H243L188 498H178Z','#91aac544')
  rect(175,437,72,4,'#cc4745')
  rect(158,592,109,3,'#535560')
  clipArea(0,155,()=>at(slide,0,()=>{
   const steel=grad(282,640,'#737681','#c1c2c4','#858792')
   rect(2,282,151,43,steel);rect(2,510,151,130,steel)
   rect(2,325,24,185,steel);rect(130,325,23,185,steel)
   rect(7,288,5,344,'#d0ced0')
   rect(26,325,104,185,'#1c223155')
   path('M28 327H104L44 507H28ZM111 327H126L65 507H51Z','#a6b5cf55')
   rect(26,436,104,5,'#ce494c')
   rect(4,594,147,3,'#636474')
   path('M16 558L33 546V570Z','#404354')
  }))
  rect(150,284,6,358,ink)
 })
 rect(-303,637,606,5,'#181a29')
 rect(-53,264,106,6,j===2&&t>=doorsReady?cyan:'#e65451')
 destinationLED()
}
// Cache the stone chips and carpet weave once. Keep decoration independent of gameplay randomness.
const floorTextures=new Map()
function floorGrain(u,y,w,h,carpet=false){
 if(!floorTextures.has(carpet)){
  const tile=document.createElement('canvas')
  tile.width=256;tile.height=128
  const brush=tile.getContext('2d')
  let seed=71
  function next(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  const fibers=carpet?['#25283e9c','#dad1bb82','#424357a9','#9698aa97','#f7e9d66a']:['#40332d55','#faf1dd99','#67565a44']
  for(let i=0;i<(carpet?6900:2600);i++){
   const a=next()*256,b=next()*128
   brush.fillStyle=fibers[i%fibers.length]
   brush.fillRect(a,b,carpet?2+next()*7:1+next()*1.8,carpet?1+next()*2:1.3)
  }
  floorTextures.set(carpet,tile)
 }
 const texture=floorTextures.get(carpet)
 for(let i=0;i<w;i+=256)c.drawImage(texture,0,0,Math.min(256,w-i),h,u+i,y,Math.min(256,w-i),h)
}
function tramFloor(w){
 rect(0,642,w,168,'#353643')
 for(let u=0;u<w;u+=336)at(u,646,()=>{
  rect(0,0,325,105,'#e2d6c1')
  path('M0 0H325L163 54Z','#a77c69')
  path('M0 105H325L163 54Z','#d49d80')
  path('M325 0V105L163 54Z','#c7beb2')
  path('M0 0L163 54L325 0M0 105L163 54L325 105',null,'#f7ebd961',2)
  rect(0,116,325,50,'#cdbfaf')
  path('M0 116H325L163 171Z','#926e62')
 })
 floorGrain(0,646,w,105)
 rect(0,642,w,150,grad(642,792,'#3d2d3a55','#fffde526','#39314144'))
 for(let u=95;u<w;u+=384)path('M'+u+' 649l36 0 -55 90h-61Z','#fffae638')
}
function concourseMarker(u){
 at(u,0,()=>{
  const half=platformGap/2
  rect(-half,250,platformGap,392,'#343441')
  for(let i=0;i<3;i++)at((i-1)*150,0,()=>{
   rect(-74,252,148,390,grad(252,642,'#534e55','#adaaa4','#847e7b','#534f55'))
   rect(-74,253,3,388,'#c6beba')
   rect(-74,589,148,4,'#c4bab0')
   rect(-74,594,148,46,'#4c4953')
  })
  rect(-195,141,390,99,'#e5dfd5');rect(-184,150,368,81,'#212329')
  dot(-104,190,31,'#067849');label('A',-104,205,44,white,'center')
  label('Gates',28,205,44,white,'center')
  at(0,-39,()=>{
   c.scale(1.52,1.16)
  rect(-71,263,142,161,'#3b3d47');rect(-66,269,132,150,'#505463')
  label('Terminal',0,285,12,white,'center')
  for(let i=0;i<3;i++){
   let a=-44+i*44
   label('ABC'[i],a,308,16,white,'center')
   path('M'+(a-20)+' 313h31l10 10h-31Z',gold)
   for(let k=0;k<10;k++)rect(a-14,330+k*7,17+(i*7+k*11)%14,2,k%4?'#c8cbd2':'#94d3bf')
  }
  rect(28,399,26,13,gold)
  })
  for(let i=0;i<2;i++)at(-152+i*68,548,()=>{
   brushed(0,0,59,91);rect(-2,-4,63,13,i?'#197b62':'#242837')
   ellipse(29,0,16,4,ink);label(i?'CANS':'WASTE',29,29,12,ink,'center')
   rect(0,84,59,6,'#43424c')
  })
 })
}
function station(){
 const w=platformWidth
 rect(0,-360,w,1002,grad(0,640,'#333547','#acadb1','#757783'))
 for(let u=0;u<w;u+=192){
  rect(u,0,3,129,'#393848')
  rect(u+24,79,144,13,'#444651');rect(u+30,82,132,7,'#fff9d7')
 }
 rect(0,119,w,12,'#252538');rect(0,131,w,119,grad(131,250,'#91929d','#e1ded5'))
 rect(0,245,w,8,'#403e49')
 rect(0,598,w,44,'#494859')
 for(let j=0;j<3;j++)at(doorCenters[j],0,()=>screenBay(j))
 for(let u of [255,w-128]){
  brushed(u-47,131,94,511)
  rect(u-47,602,94,40,'#54505a');rect(u-47,603,94,4,'#838086')
 }
 for(let j=0;j<3;j++)at(49+j*47,400,()=>path('M0 0L19 18L0 36H15L34 18L15 0Z','#f4e9cf'))
 for(let j=1;j<doorCenters.length;j++)concourseMarker((doorCenters[j-1]+doorCenters[j])/2)
 tramFloor(w)
 for(let u of doorCenters){
  rect(u-156,644,312,6,'#c69954')
  for(let z=-140;z<=140;z+=14)rect(u+z,658,7,3,'#867260')
 }
 at(doorCenters[2],0,()=>{
  if(route==='station'&&elapsed>arrivalEnd)path('M-114 650H114L184 738H-184Z',grad(650,738,'#ffdd9766','#ffdd9700'))
  if(canBoard())panel(0,82,242,'[E]  Board tram',gold)
 })
}
