const stairStart=7020, rise=276, bridgeEnd=9620
function elevation(u){return clamp((u-stairStart)/2,0,rise)}
function footing(){if(inCasa())return casaFloor(x);if(route==="below"&&room===8)return bridgeFloor(x);if(bagZone()&&belt.center&&!belt.done)return 534;return route==='below'&&room===4?642-elevation(x):642}
function provisions(u){return {x:u,heal:u===9020?100:50,open:0,used:false}}
function trialWing(){
 if(cam+1440<4140)return
 clipArea(4140,bridgeEnd,()=>{
  rect(7050,-rise,2570,rise+1,grad(-rise,0,'#070c18','#0e1728'))
  for(let a=7600;a<9600;a+=294)at(a,-rise,()=>{
   rect(0,0,23,300,'#192438')
   for(let j=0;j<3;j++){rect(0,55+j*36,294,28,'#273248');rect(0,59+j*36,294,5,'#49566b')}
   path('M0 170Q80 287 294 197',null,'#05091a',9)
   fixture(136,167,112,'#e5dcbb')
  })
  rect(4140,0,5480,810,grad(0,740,'#0e1728','#344158','#131828'))
  for(let a=4140;a<bridgeEnd;a+=360)at(a,0,()=>{
   rect(0,0,8,646,'#101829');rect(9,0,4,646,'#546176')
   rect(0,61,360,14,ink);rect(0,61,360,4,'#576070')
   if(a<7020)fixture(179,72,197,'#ddf7ff')
   else{
    path('M0 34Q138 235 360 45',null,ink,10)
    path('M40 52Q245 130 278 212',null,'#171b25',6)
    fixture(180,140,95,'#ffdb9f')
    path('M132 148H228L331 351H36Z','#ffe5990c')
   }
  })
  rect(4140,642,5480,168,grad(642,766,'#40455a','#141926'))
  rect(4140,642,5480,6,'#818997')
  if(cam<5580)at(4140,0,()=>{
   rect(68,116,1304,469,ink);rect(79,127,1282,447,'#113045')
   for(let i=0;i<40;i++)rect(80+32*i,128,1,445,'#215063')
   for(let i=0;i<14;i++)rect(80,128+32*i,1280,1,'#215063')
   panel(720,134,558,'PROJECT 49   /   BIOMECHANICS',cyan,22)
   at(720,374,()=>{c.scale(1.49,1.52);brute({})
    for(let d of [-1,1])at(0,0,()=>{
     c.scale(d,1)
     path('M0 -48V40L36 55L33 92M0 -28L58 -22L78 17L85 57',null,'#9af8ff',5)
     for(let h of [-17,-6,5,16])path('M0 '+h+'q24 13 36 -1',null,cyan,3)
     for(let [a,b] of [[58,-22],[78,17],[36,55],[0,37]])dot(a,b,6,white)
    })
   })
   for(let [a,h,title] of [[250,231,'EBE  /  CORTEX'],[325,443,'ULNA   +   RADIUS'],[1120,282,'URSID  /  SPINE'],[1116,476,'KERATIN  /  03']]){
    label(title,a,h,18,white,'center')
    let to=a<700?606:834
    path('M'+a+' '+(h+11)+'H'+(to+(a<700?-126:126))+'L'+to+' '+(h<350?320:454),null,cyan,2)
    dot(to,h<350?320:454,5,cyan)
   }
   at(267,343,()=>{c.scale(1.6,1.6);greyHead()})
   for(let i=0;i<3;i++)at(1060+i*44,326,()=>path('M0 0L32 -6Q33 64 -23 104Q8 55 0 0Z','#50809a',cyan,3))
   label('ANATOMICAL SURVEY     /     REV  08',720,555,16,cyan,'center')
  })
  if(cam<7060&&cam+1440>5580)at(5580,0,()=>{
   panel(720,128,512,'IMPACT RANGE   /   TRIAL  049',gold)
   for(let i=0;i<3;i++)at(64+i*442,0,()=>{
    rect(0,204,415,430,ink);rect(8,214,399,414,grad(214,628,'#79848c','#454d58','#292b39'))
    for(let j=0;j<5;j++)rect(8,224+j*91,399,4,'#303442')
    for(let j=0;j<22;j++)rect(9+j*18,596,9,14,gold)
    panel(207,220,260,['SHEAR','CONCUSSION','PSIONIC'][i],white,18)
    if(!i)for(let j=0;j<3;j++)at(45+j*48,305,()=>path('M206 0Q105 86 -9 243L28 164L-2 176L86 99Z',ink,'#c39d84',3))
    if(i===1){
     path('M194 634L246 560L212 496L263 445L244 360M216 495L132 462L84 393M234 574L318 542L380 458',null,ink,12)
     path('M22 636L102 553L134 606L235 561L298 604L341 576L403 641Z','#444458',ink,6)
    }
    if(i===2){
     for(let k=0;k<20;k++)at(221,392,()=>{c.rotate(k*.314);path('M-21 -4L0 -'+(91+k%5*14)+'L37 -36Z','#29213b')})
     dot(221,392,82,'#18152a');dot(221,392,60,'#52335f')
     at(217,394,()=>{c.globalAlpha=.55;voidBall(26)})
    }
   })
   at(436,641,()=>{
    rect(-79,-16,159,16,ink);rect(-11,-122,22,115,'#69757f')
    path('M-13 -99L-70 -184L-19 -233L21 -208L38 -161L11 -166L26 -137Z','#ca853c',ink,6)
    dot(-27,-179,19,red);dot(-27,-179,9,white);dot(107,-27,29,ink);dot(107,-27,24,'#bb8146')
   })
  })
  if(cam+1440>stairStart)gallery()
 })
}
function gallery(){
 at(7572,0,()=>{
  rect(12,407,2024,235,'#262334')
  for(let i=0;i<7;i++){
   rect(28+284*i,427,277,206,'#403544')
   fixture(145+i*284,421,74,'#ff755b')
  }
  panel(908,433,422,'SUBJECT 48   /   TERMINATED',red,18)
  path('M81 642L310 605L695 637L943 593L1312 622L1570 600L1841 646Z','#631928')
  for(let i=0;i<98;i++)ellipse(140+i*191%1670,613+i*23%47,3+i%17,3,'#821c30')
  for(let i=0;i<25;i++)at(710+i*79%492,490+i*37%142,()=>dot(0,0,2+i%8,'#781c31'))
  at(921,566,()=>{
   c.scale(1.5,.79);c.rotate(-1.48);brute({})
   path('M-47 -32L25 33M-56 -10L5 45',null,'#9f1829',11)
  })
  for(let [u,d] of [[315,1],[629,-1],[1430,1],[1770,-1]])at(u,614,()=>{
   c.scale(d,.75);c.rotate(-1.54)
   lizard({...newFoe([0,u===629?'scientist':'enforcer'],1),h:0})
   dot(10,-14,13,'#842033')
  })
  for(let i=0;i<23;i++)at(158+i*173%1580,635,()=>path('M0 0l14 -'+(6+i%5*6)+'l9 22Z','#a7dcea80'))
  for(let i=0;i<4;i++)at(i*535,0,()=>path('M0 637V378H199L0 518',null,'#151b27',18))
 })
 for(let i=0;i<23;i++)at(7020+i*24,642-i*12,()=>{
  rect(0,-8,26,13,'#515e70');rect(0,-9,26,4,gold)
  rect(1,5,24,18,ink)
 })
 for(let z=7020;z<9620;z+=138){
  const y0=642-elevation(z),y1=642-elevation(z+138)
  rect(z,y0-111,7,112,'#ce8e34')
  for(let h of [111,59])path('M'+z+' '+(y0-h)+'L'+(z+138)+' '+(y1-h),null,gold,6)
 }
 rect(7572,366,2048,39,ink)
 for(let j=0;j<128;j++)rect(7572+j*16,371,8,17,'#616d79')
 rect(7572,366,2048,6,'#b8c5cb');rect(7572,396,2048,5,'#586471')
 if(!supplies.find(p=>p.x===9020)?.stocked)at(9240,366,()=>{
  rect(-59,-56,118,56,ink);rect(-54,-51,108,46,'#535a37')
  rect(-59,-65,118,13,gold);label('AMMO',0,-21,18,white,'center')
 })
}
