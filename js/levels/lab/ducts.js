function fixture(px,py,w,col){
 at(px,py,()=>{rect(-w/2-8,-7,w+16,25,ink);c.shadowBlur=22;c.shadowColor=col;rect(-w/2,0,w,9,col)})
}
function tube(u,broken=false){
 at(u,616,()=>{
  let glow=broken?'#df584f':'#56efbc'
  rect(-126,-426,252,426,ink)
  rect(-111,-390,222,350,grad(-390,-40,broken?'#37172b':'#235364',broken?'#79323c':'#36a797','#11283b'))
  for(let d of [-1,1])at(d*102,0,()=>{brushed(-8,-392,16,355);rect(-2,-360,4,260,glow)})
  if(!broken){
   at(0,-225+Math.sin(time*1.4+u)*11,()=>{c.scale(1.24,1.24);greyBody()})
   for(let j=0;j<21;j++)dot((j*73)%169-84,-53-(time*34+j*47)%313,j%4+1,'#afffe273')
   path('M-89 -385H-19L-77 -46H-89ZM-6 -385H10L-51 -46H-64Z','#d3fffc33')
  }else path('M-92 -386H89V-334L47 -264L60 -348L-25 -319L-10 -368L-81 -243Z M-87 -40L-44 -148L-51 -62L78 -111L90 -38Z','#91e1d96b','#99ccc9',2)
  for(let h of [-423,-41]){rect(-133,h,266,38,'#273246');rect(-124,h+7,248,4,'#738b95');rect(-53,h+19,106,6,glow)}
  label('EBE   /   '+String(Math.floor(u/87)).padStart(3,'0'),0,-441,16,white,'center')
 })
}
function lowPassage(){
 if(inCasa()&&jail.inCave&&!jail.lower&&Math.abs(x-squeezeX)<135)return true
 return route==='below'&&(room===1||room===0&&opening===1&&x>naveWidth-118||room===2&&visited[1]&&x<118)
}
function crawlPose(){
 const dir=Math.abs(v)>1?Math.sign(v):aim()[0],phase=walk*.68
 at(x,y,()=>{
  c.scale(dir,1);c.lineJoin='round';c.lineCap='round'
  function limbs(d){
   const reach=Math.sin(phase)*d,up=Math.max(0,d*Math.cos(phase))*12
   const leg='M-24 -40L'+(-29+reach*20)+' '+(-14-up)+'l-49 -2'
   path(leg,null,ink,30);path(leg,null,d>0?'#393e54':'#262838',23)
   at(-78+reach*20,-16-up,()=>{path('M-9 -19H9V9L-3 13H-16Z','#101321',ink,3);rect(-12,-12,4,19,'#505267')})
   const arm='M25 -44L'+(19+reach*17)+' '+(-24-up)+'L'+(47+reach*24)+' '+(-10-up)
   path(arm,null,ink,24);path(arm,null,d>0?'#197ad6':'#153b91',17)
   rect(40+reach*24,-15-up,24,13,'#278fe1')
  }
  limbs(-1)
  path('M-47 -47L-23 -60L10 -54L9 -24L-37 -22Z','#30374b',ink,4)
  path('M-23 -61Q9 -79 42 -55L28 -29L-19 -23Z','#fff6dc',ink,4)
  path('M-21 -41L15 -33L-18 -25Z','#adb1c8')
  path('M-23 -60L-19 -23',null,ink,8)
  limbs(1)
  at(39,-61+Math.sin(phase*2)*2,()=>{c.scale(.91,.91);horseFace('#197ad6','#56c6ff','#153b91')})
 })
}
function shaft(){
 rect(0,0,naveWidth,810,'#0b0d19')
 for(let j=0;j<9;j++)for(let i=0;i<8;i++){
  let u=i*152-j%2*76
  rect(u,j*60,149,57,grad(j*60,j*60+58,'#46394b','#292337'))
  rect(u+4,j*60+2,139,3,'#564559')
 }
 rect(0,0,1160,508,grad(0,508,'#090b16ec','#0b0c1880','#21182522'))
 rect(0,510,960,132,grad(510,642,'#080914','#392635','#100f1a'))
 for(let i=0;i<6;i++)at(i*160,0,()=>{
  for(let j=0;j<3;j++)rect(j%2*42,513+j*42,155,39,'#98716b18')
  rect(0,484,156,22,'#68515a');rect(0,506,156,5,'#251d30')
  rect(0,642,159,22,'#68515a');rect(0,642,159,4,'#ba9380')
  if(i%3===1)fixture(90,508,56,'#ffc076')
 })
 rect(960,0,960,810,grad(0,780,'#090e1a','#1f2b40','#0c1020'))
 for(let i=0;i<4;i++)at(960+i*240,0,()=>{
  rect(2,0,235,450,'#32405055')
  for(let j=0;j<3;j++){
   let h=280+j*44
   rect(0,h,240,31,grad(h,h+31,'#172033',j===1?'#774133':'#4d5864','#121622'))
   rect(42,h-3,18,37,'#101623');rect(46,h-2,6,33,'#576171')
  }
  rect(0,451,240,231,ink)
  rect(0,510,240,132,grad(510,642,'#121d31','#496070','#182337'))
  path('M0 510L240 642M0 642L240 510',null,'#8fabbb32',3)
  for(let h of [465,642]){
   rect(0,h,240,36,grad(h,h+36,'#a7b7bb','#516170','#232e42'))
   for(let a of [28,212])dot(a,h+15,4,ink)
  }
  rect(-9,451,18,231,'#162031');rect(-5,452,5,228,'#899dab')
  if(i%2)fixture(120,500,98,'#a8faff')
 })
}
function ductMouth(u,entrance,f){
 at(u,0,()=>{
  if(!entrance){
   rect(-21,0,50,642,ink);brushed(-14,0,35,642)
   rect(-24,510,54,132,'#1e3044')
   rect(-25,492,64,18,'#8499a5')
   panel(258,109,330,'RESTRICTED ACCESS',gold,20)
   return
  }
  for(let j=0;j<8;j++){
   rect(-61,j*62,116,62,ink);rect(-58,j*62,110,59,'#59465b')
   rect(-55,j*62,104,5,'#856877')
  }
  rect(-64,493,124,149,'#121321')
  rect(-71,474,141,35,'#79616b');rect(-71,474,141,6,'#b39884')
  rect(-69,642,137,10,'#9d8280')
  if(f<1){
   c.save();c.globalAlpha=1-f
   rect(53,510,907,132,ink)
   for(let j=0;j<3;j++)for(let i=0;i<6;i++){
    const a=j%2?54:107
    rect(a+i*152,510+j*44,149,41,'#2a2334')
   }
   c.restore()
   c.save();c.beginPath();c.rect(-68,509,132,133);c.clip()
   at(0,-134*f,()=>{
    rect(-64,509,122,135,'#171827')
    for(let i=0;i<7;i++){rect(-61,514+i*18,116,10,'#525364');rect(-61,514+i*18,116,3,'#93909a')}
    for(let d of [-1,1])rect(d*48-6,509,9,135,'#303043')
    rect(-64,567,26,20,ink);rect(-61,573,18,7,gold)
   });c.restore()
  }
 })
}
function labWall(dark){
 rect(cam,0,1440,642,grad(0,640,...(dark?['#111525','#253e4a','#101823']:['#617483','#dfe9e6','#95abb3'])))
 for(let j=Math.floor(cam/240);j*240<cam+1440;j++)at(j*240,0,()=>{
  rect(0,95,5,531,dark?'#141d2e':'#768995')
  rect(10,107,213,4,dark?'#365461':'#effbf8')
  rect(12,398,215,48,dark?'#192b38':'#44888e')
  if(j%2===0)fixture(141,68,214,dark?'#ff6859':'#e4ffff')
  if(dark){rect(0,131,240,19,ink);rect(0,133,240,6,'#583c4a');path('M0 119Q80 276 240 119',null,ink,7)}
 })
 rect(cam,597,1440,45,dark?'#0d1726':'#495361')
 if(dark)rect(cam,0,1440,642,'rgba(253,41,48,'+(.045+.044*Math.sin(time*4))+')')
}
function consoleBay(u,title,subtitle){
 at(u,0,()=>{
  rect(-172,182,344,177,ink);rect(-161,194,322,153,'#163348')
  label(title,0,241,20,cyan,'center');label(subtitle,0,276,17,white,'center')
  for(let j=0;j<37;j++)rect(-145+j*8,319,5,-(5+Math.sin(time+j*.6)*5+j%6*3),'#49cab7')
  rect(-201,488,402,154,'#384453');rect(-211,472,422,25,'#1e2a38')
  for(let j=0;j<5;j++){rect(-187+j*76,511,71,121,'#738995');rect(-169+j*76,527,36,6,ink)}
 })
}
function labArt(){
 labWall(room===4||room===5)
 if(room===2){
  for(let i=0;i<4;i++)at(410+i*765,0,()=>{
   rect(-287,159,570,215,ink);rect(-275,171,546,188,'#345168')
   for(let k=0;k<4;k++){
    rect(-264+k*137,222,113,88,'#122437');rect(-254+k*137,232,93,68,'#386873')
    for(let n=0;n<3;n++)rect(-245+k*137+n*24,244,14,45,'#234054')
   }
   label(i===2?'HUMAN RESOURCES':'SECURITY   //   0'+(i+1),0,202,18,white,'center')
   rect(-287,377,570,116,'#445167');rect(-287,377,570,12,gold)
  })
  panel(755,107,450,'AUTHORIZED PERSONNEL ONLY',gold)
  if(cam+1440>2940)holding()
 }
 if(room===3)researchWing()
 if(room===4){
  for(let u of [1550,2120,2510,3320,3700])tube(u,rupture>=2.25&&u!==2120&&u!==3320)
  consoleBay(430,rupture<2.25?'EBE  /  ISOLATION':'CONTAINMENT BREACH',rupture<2.25?'Sedation failing':'0 days since last incident');containment(false)
  consoleBay(2900,'LOCKDOWN','Subject 49  /  Restrain')
  if(rupture>=2.25)for(let k=0;k<26;k++)at(k*167,639,()=>path('M0 0L11 -29L19 -3L56 -13L30 0Z','#66a69f'))
 }
 if(room===5){
  at(963,0,()=>{
   path('M-308 640V226L-216 134H216L308 226V640Z','#0d1827','#536170',14)
   rect(-222,175,444,455,grad(170,620,'#226064','#123a46','#181829'))
   for(let d of [-1,1]){
    brushed(d*245-15,193,30,439)
    for(let k=0;k<8;k++)rect(d*285-24,k*47+251,48,8,'#d4684d')
   }
   label('49',0,353,176,'#589c944d','center')
  })
  containment(true)
  for(let j=0;j<7;j++)path('M'+(154+j*57)+' 0V220Q300 364 805 378',null,j%2?ink:'#424552',10)
 }
}
