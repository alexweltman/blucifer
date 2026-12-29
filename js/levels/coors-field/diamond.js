function visitorField(){
 at(1440,0,()=>{
  rect(0,0,1600,810,grad(0,370,'#574975','#e89396','#ffe098'))
  for(let j=0;j<27;j++){
   const h=56+j*57%130
   rect(j*61,301-h,58,h,'#675671')
   for(let k=0;k<4;k++)rect(j*61+7+12*k,314-h,5,h-20,'#9b7881')
  }
  for(const u of [420,1260]){
   rect(u-6,104,12,178,ink);rect(u-94,46,188,72,ink)
   for(let j=-4;j<=4;j++)for(let k=0;k<3;k++)dot(u+j*20,62+k*20,8,'#fff3b9')
  }
  stadiumSeats(0,267,50)
  rect(0,452,1600,66,'#174343');rect(0,452,1600,6,gold)
  rect(0,518,1600,292,'#38754e')
  for(let i=0;i<10;i++)path('M'+i*160+' 520h80l-35 235h-112Z','#447f50')
  label('330',350,497,26,'#bed5be','center')

 })
}
function capturing(){
 return scene==='tunnel'&&route==='below'&&room===10&&targets[0]?.capture!=null
}
function captureTick(t,dt){
 const old=t.capture,p=t.capture+=dt
 time+=dt
 cam+=clamp(x-720-cam,-dt*480,dt*480)
 if(old<1.85&&p>=1.85)sound('wardSnap',1.2)
 if(p>=1.85&&p<2.92&&Math.floor(old*7)!==Math.floor(p*7))sound('spark',.85)
 if(old<3.43&&p>=3.43)sound('thump',1.3)
 if(p>=6.2)jailStart(true)
}
function captureArt(p){
 const shock=p>=1.85&&p<2.92
 const fall=clamp((p-2.92)/.53,0,1)**2
 for(const d of [-1,1])for(let j=2;j>=0;j--){
  const run=clamp((p-.18*j)/1.28,0,1)
  const u=x+d*(275+j*132+(1-run)*560)
  const base=642-j*14
  const a={...newFoe([u,'agent'],j),dir:-d,y:base-108,alert:true,a:.55*(1-run),stride:run<1?25*Math.sin(p*19+j):0,taser:!j}
  guard(a)
 }
 ellipse(x-65*fall,645,53+52*fall,9,'#10132188')
 at(x-10*fall,642-36*fall,()=>{
  if(shock){c.translate(5*Math.sin(p*106),4*Math.cos(p*85));c.shadowBlur=22;c.shadowColor=cyan}
  c.rotate(-1.56*fall)
  c.translate(-x,-642)
  hero()
 })
 if(!shock)return
 for(const d of [-1,1]){
  const u=x+d*204
  for(const k of [-1,1]){
   const endY=537+k*14
   path('M'+u+' 539Q'+(u-d*95)+' 570 '+x+' '+endY,null,ink,2)
   let arc='M'+u+' 539'
   for(let i=1;i<=14;i++)arc+='L'+(u-d*i*14.5)+' '+(539+(endY-539)*i/14+10*Math.sin(i*81+p*113+k))
   path(arc,null,'#2cafff',6);path(arc,null,white,2)
  }
  dot(u,539,5,cyan)
  for(let j=0;j<7;j++)at(x+22*d,535,()=>{
   c.rotate(j*2.4+p*14)
   path('M8 0L39 8L32 -2L'+(65+23*Math.sin(j+p*62))+' 6',null,j%2?white:cyan,3)
  })
 }
}
// World coordinates keep the two base paths continuous as the camera pans.
function infield(){
 at(720,694,()=>{
  // Mirror first and third. Both dirt paths and the chalk share the bag center.
  const bagX=1720,bagY=-92,secondY=-154
  for(const side of [-1,1])at(0,0,()=>{
   c.scale(side,1)
   const bag=bagX+' '+bagY
   path('M0 '+secondY+'L'+bag,null,'#b76d4b',16)
   path('M0 0L'+bag,null,'#b76d4b',32)
   ellipse(bagX,bagY,109,27,'#b76d4b')
  })
  at(0,secondY,()=>{
   ellipse(0,0,118,20,'#b76d4b')
   path('M-36 0L0 -10L36 0L0 10Z','#fff2d9',ink,3)
  })
  ellipse(0,-12,345,104,'#b76d4b')
  ellipse(0,-14,301,85,'#bf7650')
  for(const side of [-1,1])at(0,0,()=>{
   c.scale(side,1)
   path('M0 0L2240 '+(bagY*2240/bagX),null,'#ffe5c4',5)
   path('M68 -57H195L235 18H81Z',null,'#ffe5c4',4)
   at(bagX,bagY,()=>path('M-48 0L0 -18L48 0L0 18Z','#fff2d9',ink,3))
  })
  path('M-49 -45H49L54 -19L0 0L-54 -19Z','#fff2d9',ink,4)
 })
}
function fieldArt(){
 if(cam<0)at(-1440,0,()=>{
  rect(0,0,1440,810,grad(0,370,'#574975','#e89396','#ffe098'))
  stadiumSeats(0,267)
  rect(0,452,1440,6,gold)
  rect(0,455,1440,65,'#174343')
  rect(0,518,1440,292,'#38754e')
  for(let i=0;i<9;i++)path('M'+i*160+' 520h80l-35 235h-112Z','#447f50')
  for(let u of [1063,1162,1214]){ellipse(u,600,29,7,'#5a352b');rect(u-12,592,20,6,gold)}
 })

 const t=targets[0]
 rect(0,0,1440,810,grad(0,370,'#574975','#e89396','#ffe098'))
 dot(1170,175,72,'#ffeabe')
 for(let j=0;j<27;j++){
  let h=45+j*73%156
  rect(j*56,315-h,54,h,'#675671')
  for(let k=0;k<4;k++)rect(j*56+6+12*k,328-h,5,h-20,'#9b7881')
 }
 for(let u of [236,1204]){
  for(let d of [-1,1])rect(u+16*d,94,8,269,ink)
  rect(u-94,46,188,72,ink)
  for(let j=-4;j<=4;j++)for(let k=0;k<3;k++)dot(u+j*20,62+k*20,8,targets[0].h===1&&Math.sin(time*21+j+k)<-.62?'#554058':'#fff3b9')
 }
 stadiumSeats(0,267)
 rect(0,455,1440,65,'#174343');rect(0,452,1440,6,gold)
 label('DENVER   •   5280',720,498,24,'#93b5a5','center')
 rect(0,518,1440,290,'#38754e')
 for(let i=0;i<9;i++)path('M'+i*160+' 520h80l-35 235h-112Z','#447f50')
 if(cam>0)visitorField()
 infield()
 for(const side of [-1,1])at(side<0?0:1440,0,()=>{
  if(side>0&&t.gate){
   ellipse(-16+56*t.gate,646,98,10,'#42252088')
   c.translate(-16,621);c.rotate(1.55*t.gate*t.gate);c.translate(16,-621)
  }
  c.scale(-side,1)
  if(side<0||!t.gate)ellipse(71,646,98,10,'#42252088')
  dot(16,621,22,ink);dot(16,621,10,'#938982')
  path('M9 506H106L109 611L151 636V644H25Z','#394431',ink,5)
  rect(16,510,87,106,'#8a9364')
  path('M16 515H53L66 535L48 562L16 552ZM60 614L74 585L103 578V614Z','#465639')
  path('M68 510H103V542L89 551L69 536ZM16 570L48 562L65 588L46 614H16Z','#283529')
  path('M16 536L30 541L24 556L16 554ZM103 562L81 569L87 584L103 579Z','#c5b88b')
  at(60,551,()=>{
   c.scale(-side,1)
   rect(-43,-14,86,33,ink)
   label('NATIONAL',0,-1,14,white,'center');label('GUARD',0,14,16,gold,'center')
   path('M0 -41L4 -32H14L6 -26L9 -16L0 -22L-9 -16L-6 -26L-14 -32H-4Z',gold,ink,2)
  })
  path('M25 609H100L149 637H44Z','#72784e',ink,3)
  for(let k=0;k<3;k++)at(34+23*k,608,()=>path('M0 0V-26L24 7Z','#394431'))
  for(let j=0;j<Math.min(4,t.walls[side>0?1:0]);j++)at(25+j*13,569-j%2*17,()=>path('M0 0l5 -9l5 4l-2 8Z',ink))
 })
 fieldScore(t)
}
