function railWall(offset){
 rect(0,0,1440,810,grad(0,720,'#0e1022','#303348','#111524'))
 for(let j=0;j<5;j++){
  let u=j*396-offset%396
  rect(u,0,26,642,'#101526');rect(u+4,0,5,642,'#464960')
  rect(u+60,134,182,14,'#474654');rect(u+67,137,166,6,'#b6d5dc')
  rect(u+100,350,64,112,'#161b30');dot(u+130,370,5,red)
 }
 for(let j of [51,77,206,522,548]){rect(0,j,1440,15,ink);rect(0,j,1440,3,'#514658')}
 rect(0,610,1440,200,'#161625')
 for(let j=0;j<25;j++)rect(j*65-offset%65,610,33,124,'#363448')
 for(let j of [620,678]){rect(0,j,1440,17,ink);rect(0,j,1440,6,'#858390')}
}
function emergencyGlow(){return .5+.5*Math.cos(time*4.35)}
function interior(){
 const stopped=route==='stop',emergency=stopped||elapsed>=tramStop
 const pulse=emergencyGlow()
 railWall(rolling)
 rect(0,0,1440,214,grad(0,214,'#3c3e52','#a6a5aa','#dad4c6'))
 rect(0,214,1440,18,ink);rect(0,512,1440,130,'#96949b')
 for(let j=0;j<5;j++){
  let u=j*315;rect(u,229,30,294,'#dad5ca');rect(u+47,136,204,10,white)
  brushed(u+46,178,12,464)
  path('M'+(u+113)+' 182v43l-15 25h30l-15 -25',null,'#e6e1d9',6)
 }
 rect(0,175,1440,7,'#686477')
 rect(0,642,1440,168,grad(642,810,'#bdb8b0','#57566b'))
 for(let d of [0,1150]){rect(d,464,290,126,'#595974');rect(d,538,290,18,'#9a9ab7');rect(d,591,290,51,ink)}
 const close=clamp((elapsed-4.55)/1.3,0,1)
 const gap=142*(stopped?clamp((elapsed-.12)/.88,0,1):1-close*close*(3-2*close))
 rect(614,218,302,424,ink)
 rect(623,228,284,412,'#b7bdcd')
 rect(623,289,284,225,'#637488');rect(623,535,284,105,'#ddd5c7')
 rect(623,619,284,10,gold)
 if(stopped){
  c.save();c.beginPath();c.rect(623,228,284,401);c.clip()
  railWall(0);c.restore()
  rect(623,629,284,13,'#858790');rect(623,629,284,4,gold)
 }
 clipArea(623,907,()=>{
  for(const d of [-1,1]){
   const u=765+d*(71+gap)-71
   brushed(u,228,142,414);rect(u+12,268,118,227,ink)
   rect(u+19,275,104,213,grad(275,488,'#445268','#172038'))
   path('M'+(u+31)+' 448l60 -173h26l-73 213h-13Z','#ffffff19')
   rect(u+(d<0?138:0),228,4,414,ink)
  }
 })
 if(emergency){
  rect(0,0,1440,738,'#0b081a99')
  c.save();c.globalAlpha=.11+.21*pulse;rect(0,0,1440,738,'#e71122');c.restore()
  for(let i=0;i<5;i++)at(47+i*315,136,()=>{
   c.shadowColor=red;c.shadowBlur=16+32*pulse
   rect(0,0,204,10,pulse>.5?'#ff7759':red)
  })
 }
 const warning=stopped||elapsed>tramBrake
 panel(765,89,533,warning?'EMERGENCY STOP':'NEXT   •   MAIN TERMINAL',warning?red:gold)
 if(stopped&&elapsed>=1&&!tramWalk)panel(765,263,282,'E / Enter   Exit tram',gold)
}
