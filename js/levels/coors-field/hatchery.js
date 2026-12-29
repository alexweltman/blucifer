function penShell(left,right){
 rect(left,0,right-left,810,grad(0,810,'#111a28','#344755','#202230','#68716a','#343544'))
 for(let u=left;u<right;u+=80){
  rect(u,75,6,470,'#17222c')
  rect(u+6,75,3,470,'#75838555')
 }
 rect(left,543,right-left,12,ink)
 for(let y of [583,642,727])rect(left,y,right-left,3,'#24213699')
 for(let u=left;u<right;u+=230)path('M'+u+' 549l-85 230',null,'#14182577',3)
 for(let u=left;u<right;u+=400){
  rect(u,0,22,545,ink);rect(u,60,400,14,ink)
  rect(u+91,76,220,10,'#fff5ce')
  path('M'+(u+91)+' 87h220l70 430h-360Z',grad(87,517,'#ffedbb22','#ffedbb00'))
 }
}
function tracksOut(u,y){
 at(u,y,()=>{
  c.rotate(-.14)
  ellipse(0,0,39,14,'#281d24cc')
  for(let k=-1;k<=1;k++)path('M11 '+(k*10-5)+'l'+(62-14*Math.abs(k))+' '+k*9+'l-41 '+(7-k*9)+'Z','#281d24dd')
 })
}
function juvenilePen(){
 clipArea(12700,15500,()=>{
  penShell(12700,15500)
  for(let i=0;i<6;i++)at(12770+i*450,0,()=>{
   rect(0,180,430,366,ink);rect(14,195,401,330,'#32242b')
   path('M160 260H270L374 514H61Z',grad(260,514,'#ff774e88','#ff99332a'))
   rect(209,191,12,52,ink)
   path('M155 260L186 221H244L275 260Z','#7a433b',ink,5)
   ellipse(215,259,58,7,'#ffab6a')
   for(let k=0;k<29;k++)ellipse(38+k*12,505+Math.sin(k*12)*9,23,9,k%2?'#b27b43':'#94603a')
   for(let k=0;k<4;k++)at(69+81*k,494,()=>{
    c.rotate(Math.sin(i+k)*.4)
    path('M-34 -51L-12 -30L5 -58L14 -24L34 -42Q37 22 -25 6Z','#edbd7d',ink,3)
   })
   for(let k=0;k<9;k++)at(37+45*k,193,()=>{
    if(i===2||i===4)c.rotate((k-4)*.071)
    brushed(-6,0,12,i%2===0&&k>1&&k<7?110+k*13:332)
   })
   rect(-4,160,438,25,'#82492f')
   label('0'+(i+2),215,179,19,white,'center')
  })
  for(let u of [13200,14000,14990])ellipse(u,578,80,9,'#795035')
  for(let i=0;i<38;i++)ellipse(13320+i*8,605+Math.sin(i*17)*13,4,2,gold)
 })
}
function surgerySuit(){
 const purple='#7441a2',deep='#392654',cream='#fbebce'
 at(16030,77,()=>{
  for(let d of [-1,1]){
   brushed(d*245,463,30,60);dot(d*245+15,523,18,ink);dot(d*245+15,523,8,'#85939d')
  }
  rect(-403,424,816,48,ink);brushed(-395,433,800,25)
  path('M-389 424V337L-224 300L-117 424Z','#468184',ink,6)
  for(let k of [0,1])at(283+12*k,313+71*k,()=>{
   c.scale(.71,1)
   path('M-128 -38Q-62 -60 10 -39L126 -26V26L29 35Q-54 63 -127 29Z',grad(-50,41,'#9763bd',purple,deep),ink,5)
   for(let j=0;j<7;j++)dot(49+j*9,8*Math.sin(j*2),3+j%3,j%2?'#ef8b57':'#a375ce')
   path('M111 31L107 -47Q126 -86 154 -64L163 -24V32Z','#ebe6e0',ink,5)
   rect(151,-47,10,77,'#9589a4')
   for(let j=0;j<4;j++)rect(108,-33+12*j,22,5,'#766785')
  })
  path('M-173 327L-113 262Q0 239 72 263L60 292L75 316L62 352L72 382L59 418H-150Z',grad(250,420,'#fffbed','#e9e5ec','#aaa0be'),ink,5)
  for(let i=-6;i<=3;i++)rect(i*19,267,2,147,'#74658788')
  path('M-123 275Q-37 247 64 270M-130 402L59 405',null,deep,5)
  for(let [j,ch] of [...'DINGER'].entries())at(-101+j*26,313+1.7*(j-2.5)**2,()=>{c.rotate(.111*(j-2.5));label(ch,0,0,37,deep,'center')})
  label('00',-35,388,78,deep,'center')
  // Two torn fabric rims with batting pulled out along the cut.
  for(let [u,d] of [[75,1],[190,-1]])at(u,344,()=>{
   c.scale(d,1)
   ellipse(0,0,23,79,deep);ellipse(2,0,17,71,'#211831')
   for(let j=0;j<13;j++){
    let h=j*10-60,w=9+6*Math.sin(j*4+d)
    dot(w,h,12,'#cbb9ad');dot(w+4,h-3,9,cream)
    if(j%3===0)path('M-14 '+h+'l9 -5',null,white,2)
   }
  })
  for(let j=0;j<11;j++)dot(90+9*j,419-6*Math.sin(j*4),5+j%6,j%2?cream:'#dacabb')
  at(-252,305,()=>{
   c.rotate(-.32)
   ellipse(0,0,128,113,deep);ellipse(0,-4,121,105,grad(-109,97,'#ad76cf',purple,deep))
   for(let d of [-1,1])at(0,0,()=>{
    c.scale(d,1)
    for(let i=0;i<7;i++)dot(106-2*(i-3)**2,-52+i*18,4+i%3,i%2?'#eb865e':'#b783d5')
    path('M48 -54Q82 -65 81 -118Q118 -51 75 -35Z',cream,deep,4)
    path('M51 -54Q88 -66 81 -118Q98 -52 68 -45Z','#d8b575')
    ellipse(26,-14,26,40,deep);ellipse(26,-14,22,35,white);ellipse(23,-8,14,25,'#352156');dot(18,-20,6,white)
   })
   path('M-57 -59Q-60 -126 4 -115Q62 -111 56 -57Z','#222036',ink,5)
   path('M0 -113L-2 -63M-42 -69Q-41 -98 0 -113',null,'#484359',3)
   label('CR',0,-76,25,white,'center')
   ellipse(2,-57,71,10,ink)
   path('M-78 41Q-26 153 64 79L89 26Z','#e8944e',deep,5)
   path('M-63 43Q0 121 68 44Z',ink);ellipse(7,71,27,7,'#ad5060')
   path('M-91 41Q-102 -7 -65 -1L-38 19Q0 6 41 17Q87 -26 94 30Q88 61 58 49Q6 67 -46 48Q-85 60 -91 41Z',grad(0,60,'#ffe09a','#ffb760','#cb7439'),deep,4)
   for(let d of [-1,1])ellipse(d*29,34,7,5,'#985329')
   path('M-14 29L0 -14L15 28Q0 39 -14 29Z',cream,'#996136',3)
  })
  ellipse(-143,399,57,40,deep);ellipse(-143,392,54,37,purple)
  for(let i=0;i<4;i++){ellipse(-177+i*23,421,13,23,deep);ellipse(-177+i*23,418,11,20,'#9661b7')}
 })
}
function incubationBay(){
 clipArea(15500,17300,()=>{
  penShell(15500,17300)
  surgerySuit()
  at(16700,0,()=>{
   rect(-220,470,440,80,ink);brushed(-214,477,428,28)
   brushed(-132,112,36,360);rect(-145,125,200,61,ink)
   brushed(-40,146,80,80);rect(-17,225,34,35,ink)
   for(let j=0;j<6;j++)rect(-8,260+j*9,16,6,'#acc5c9')
   for(let d of [-1,1])at(0,0,()=>{
    c.scale(d,1);brushed(66,364,61,104)
    rect(82,419,98,12,'#9096a0');rect(171,390,9,70,white)
    path('M0 321Q83 330 119 296Q145 275 170 301Q206 311 177 345Q190 401 137 389Q91 355 0 365Z',grad(287,395,'#fff0bb','#d8ae73','#966440'),ink,5)
    path('M121 315Q147 295 165 320M144 370L133 347L148 328',null,'#aa7749',6)
    brushed(58,351,50,38);rect(58,351,50,7,ink)
   })
   rect(-12,321,24,44,'#dfbc80');ellipse(0,324,18,10,ink);ellipse(0,324,11,5,'#bb7350')
   for(let i=0;i<22;i++)dot(7+i*4,365+Math.sin(i)*4,3,gold)
   path('M0 320V402H215V274H310',null,ink,11);path('M0 320V402H215V274H310',null,'#d29151',5)
  })
  at(17078,334,()=>{
   rect(-106,-217,212,430,ink);rect(-95,-204,190,400,'#193543')
   rect(-72,-183,144,110,white);rect(-65,-177,130,92,'#385765')
   at(-4,-123,()=>{c.scale(1.38,1.38);reptileHead()})
   for(let k=-11;k<=11;k++){
    let w=51*Math.cos(k*.49+time)
    rect(-Math.abs(w),50+k*9,2*Math.abs(w),3,'#75aa74')
    dot(w,50+k*9,7,'#c8ff83');dot(-w,50+k*9,7,'#41c894')
   }
   for(let h of [-69,159])brushed(-82,h,164,23)
  })
 })
}
function zooPen(){
 clipArea(17300,18800,()=>at(17300,0,()=>{
  rect(0,0,1500,810,grad(0,810,'#152839','#547066','#877246','#463839'))
  for(let i=0;i<54;i++){
   rect(i*28,125,26,400,i%2?'#624432':'#794f33')
   for(let h of [155,480])dot(i*28+12,h,4,ink)
  }
  for(let h of [195,425])rect(0,h,1500,24,'#3d2d27')
  for(let k=0;k<3;k++)at(245+k*138,409-k%2*99,()=>{
   rect(-76,-56,152,118,'#ba792c')
   for(let i=0;i<54;i++)rect(-76+19*Math.sin(i),-54+i*2,146,2,i%3?gold:'#d99437')
   for(let d of [-1,1])rect(d*42,-56,7,119,'#745330')
  })
  for(let i=0;i<220;i++)at(100+i*4,506+100*Math.sin(i*17),()=>{c.rotate(i);rect(0,0,39,4,i%3?gold:'#ba792c')})
  at(722,492,()=>{
   path('M-124 -22L-79 68H79L124 -22Z','#93453a',ink,6)
   ellipse(0,-22,127,33,ink)
   for(let j=0;j<70;j++)dot(102*Math.sin(j*17),-23-42*Math.sin(j)**2,10,j%2?'#ad6934':'#d59546')
   ellipse(0,-8,123,12,'#cf6e49')
  })
  for(let i of [110,810,1390]){brushed(i,119,22,447);dot(i+11,114,29,ink);dot(i+11,114,21,Math.sin(time*8)>0?red:'#841b28')}
  for(let i=0;i<8;i++)at(0,190+i*45,()=>{
   path('M128 0H832L'+(966+i%3*48)+' '+(i*12-23)+'M1390 0L'+(1189+i%2*68)+' '+(i*9-12),null,'#c1c8c9',5)
   if(Math.floor(time*14)%8===i)path('M1390 0L1189 0L1154 20L1160 -10L1102 28',null,cyan,6)
  })
  parkSign(450,122,460,'DINGER - EVOLVED','#224835',32)
  path('M1030 557L1300 288M1058 556L1318 316',null,ink,20)
  for(let k=0;k<3;k++)tracksOut(955+k*170,560+k%2*64)
  if(Math.sin(time*8)>0)rect(0,0,1500,670,'#ff20202b')
 }))
}
