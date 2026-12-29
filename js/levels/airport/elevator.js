function liftHall(){
 industrial(true)
 for(let i=0;i<3;i++)at(470+i*141,363,()=>{
  rect(0,0,132,278,ink);rect(4,5,122,267,'#384357')
  for(let k=0;k<6;k++)rect(18,19+k*9,92,5,ink)
  rect(100,133,12,30,'#829099')
 })
 at(1250,642,()=>{
  rect(-149,-389,298,389,ink);rect(-135,-375,270,375,'#53586e')
  rect(-116,-313,232,313,ink)
  for(let d of [-1,1])at(d*56-53,-305,()=>{
   rect(0,0,106,305,'#76788c');rect(4,0,9,305,'#9899a8')
   rect(18,88,76,8,'#49485b')
  })
  rect(-113,-366,226,44,ink);label('↑  TERMINAL A',0,-336,22,white,'center')
  let ready=targets.every(t=>t.h<=0)
  dot(-132,-112,6,ready?cyan:red)
  if(Math.abs(x-5570)<146){rect(-138,-445,276,35,ink);label(ready?'[E]  TAKE LIFT':'SECURITY LOCKDOWN',0,-420,19,ready?gold:red,'center')}
 })
}
const tileStart=7170,doorX=6940,holeX=7190
function tiles(w){
 rect(0,0,w,168,grad(0,168,'#efe4cc','#b8b4b3','#777485'))
 for(let u=0;u<w;u+=112){
  rect(u,0,2,158,'#6660778a')
  if(u%336===0)rect(u+2,0,110,49,'#fff9dd47')
 }
 for(let h of [0,49,118])rect(0,h,w,3,'#726c76')
 rect(0,15,w,5,'#fff6e7a6')
}
function concourseEnd(){
 at(tileStart,642,()=>{
  let w=lengthA-tileStart
  tiles(w);rect(-8,0,10,140,'#615264')
  for(let z of [605]){brushed(z,-547,85,547);rect(z,-38,85,38,'#515463')}
  rect(w-78,0,76,9,gold)
 })
}
function eyeDoor(){
 at(doorX,642,()=>{
  for(let d of [-1,1])at(0,0,()=>{
   c.scale(d,1)
   for(let j=0;j<6;j++)at(121,-59*(j+1),()=>{
    path('M0 2H58L66 15V56H3Z','#6e6261',ink,4)
    path('M4 5H56L62 12H14L6 47Z','#a08c78')
   })
   path('M0 -465L186 -364L122 -324L0 -394Z','#66595a',ink,7)
  })
  path('M-117 0V-328L0 -394L117 -328V0Z',grad(-394,0,'#94837a','#615761','#373343'),ink,7)
  path('M-116 -275L-72 -258L-89 -230L-40 -194L-83 -232L-64 -260Z M117 -90L64 -118L80 -152L70 -118Z M-18 -379L-4 -340L-27 -310L3 -340Z','#322c38')
  for(let j=0;j<77;j++)rect(-106+j*73%211,-8-(j*41)%314,2+j%6,2,'#251f2d55')
  for(let k of [2,0])at(0,-224+k,()=>{
   let f=k?'#af9982':'#282330'
   c.strokeStyle=f;c.lineWidth=3;c.beginPath();c.arc(0,0,61,0,7);c.stroke()
   path('M0 -53L-48 32H48Z M-29 6Q0 -21 29 6Q0 32 -29 6Z',null,f,4)
   dot(0,5,9,f)
   for(let j=0;j<32;j++)at(0,0,()=>{c.rotate(j*Math.PI/16);rect(-1,-58,2,6,f)})
  })
  if(Math.abs(x-doorX)<205)panel(0,-514,250,'[E]  Level 2',gold)
 })
 at(holeX,0,()=>{
  path('M-25 606L12 580L80 605L160 586L236 600L324 577L393 609L465 587L535 607L571 644L514 691L600 810H-33L-55 733L15 672Z',grad(580,764,'#311e2c','#080817','#02020a'))
  for(let n of [620,678]){
   path('M-108 '+n+'h100l22 14 -32 3h-90Z','#888997',ink,2)
   path('M-13 '+n+'l47 22 15 64 -24 -55 -40 -15Z','#484455')
  }
  path('M-87 638Q66 655 73 808M484 607Q372 687 394 804',null,'#080d1d',8)
  for(let j=0;j<36;j++)dot(35+j*137%439,780-(time*31+j*59)%153,j%3+1,'#fa754659')
  for(let u of [-80,554]){rect(u,557,10,62,ink);dot(u+5,552,8,Math.sin(time*5)>0?red:'#912d3a')}
 })
}
