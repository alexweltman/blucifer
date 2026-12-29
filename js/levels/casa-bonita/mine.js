function mineArt(){
 rect(mineGate,0,naveWidth-mineGate,810,grad(0,705,'#100e1b','#583c37','#342632'))
 for(let i=0;i<43;i++)at(mineGate+i*169,0,()=>{
  if(mineGate+i*169<cam-200||mineGate+i*169>cam+1620)return
  for(let j=0;j<6;j++)at(j%2*64,j*101,()=>{
   c.scale(1,1+.1*Math.sin(i*19+j))
   path('M-79 -51L29 -64L96 -21L88 29L20 65L-61 47L-98 3Z',['#423038','#61443c','#352630','#533932','#714f41'][(i*13+j*j)%5],'#2d2029',4)
   path('M-98 3L-79 -51L29 -64L-49 -25Z','#ffe29a16')
   path('M88 29L20 65L-61 47L10 39Z','#130d1d55')
  })
 })
 rect(mineGate,642,naveWidth-mineGate,168,grad(642,754,'#60453a','#36252a','#231c27'))
 rect(mineGate,642,naveWidth-mineGate,5,'#bb8559')
 for(let i=0;i<15;i++){
  const u=4560+465*i
  if(Math.abs(cam+720-u)>1110)continue
  at(u,0,()=>{
   rect(-24,132,48,510,ink);rect(-19,132,36,505,'#694230')
   rect(-18,149,6,441,'#a06a45');rect(7,187,4,340,'#432626')
   path('M14 284L119 164H76L12 232ZM451 284L346 164H389L453 232Z','#503226',ink,5)
   rect(-30,120,504,56,ink);rect(-25,126,495,43,'#72462f');rect(-23,160,492,7,'#381f20')
   for(let k=0;k<6;k++)dot(17+k*80,147,4,ink)
   const dining=u>6100
   if(i===9||i===12){mineBar(i)}
   else if(dining&&[6,10,14].includes(i)){
    path('M43 584V376L102 271L218 229L312 257L405 363V584Z','#16172d',ink,9)
    halo(247,451,215,'#2543d189')
    for(let k=0;k<7;k++){
     rect(72+k*11,565-k*17,301-k*22,16,'#3b3857')
     rect(72+k*11,565-k*17,301-k*22,4,'#827eaf')
    }
    path('M30 240Q227 412 445 244',null,ink,4)
    for(let k=1;k<8;k++){
     const b=244+83*Math.sin(k*Math.PI/8)
     dot(30+k*52,b,7,'#ffefb1');halo(30+k*52,b,32,'#ffab4777')
    }
   }else if(dining){
    halo(230,408,244,'#2439ffbe')
    for(let side of [-1,1])at(233+side*136,569,()=>{
     c.scale(side,1)
     rect(-57,-65,113,66,'#381d26');rect(35,-169,31,157,ink)
     rect(29,-159,30,130,'#8c3e30');rect(-55,-73,104,30,'#b46541')
    })
    rect(219,449,27,130,'#271a23')
    rect(107,438,251,27,ink);rect(108,439,249,15,'#ad6942')
    ellipse(232,438,126,13,'#d28a55')
    for(let k of [151,286]){
     ellipse(k,433,32,7,'#fff0c1');rect(k-7,419,21,13,'#ac3926')
     rect(k+35,399,17,36,'#b7e6efab');rect(k+34,398,19,3,white)
    }
    if(i%2===0){rect(231,363,4,71,'#e9c284');path('M235 363H278L263 375L278 387H235Z','#df2825')}else{ellipse(230,426,38,16,'#754327');for(let k=0;k<5;k++)dot(210+k*10,419-k%2*6,8,'#e5a159')}
   }
   if([6,10,14].includes(i))return
   mineLantern(231,268+26*Math.sin(i*44),i)
  })
 }
 for(let u=4410;u<6250;u+=80)path('M'+u+' 647h31v43h-31Z','#39231f',ink,3)
 for(let h of [642,675]){
  rect(mineGate,h,1870,13,ink);rect(mineGate,h,1870,5,'#ac9080')
 }
 at(5080,595,()=>{
  for(const u of [-90,90]){dot(u,18,29,ink);dot(u,18,20,'#695558');dot(u,18,8,ink)}
  for(let i=0;i<16;i++)at(i*16-120,-138-42*Math.sin(i*.21),()=>{
   c.rotate(i*19);path('M-27 0L-10 -25L18 -18L33 16L-12 31Z',i%3?'#595465':'#cb9140',ink,4)
   path('M-27 0L-10 -25L18 -18L1 -11Z','#efd99877')
  })
  path('M-164 -145H164L117 0H-117Z','#74503e',ink,8)
  for(let i=0;i<3;i++)rect(-139+i*12,-120+i*39,278-i*24,5,'#40242a')
  for(let u of [-93,93]){rect(u-10,-144,20,145,'#30303b');for(let j=0;j<3;j++)dot(u,-128+j*54,5,'#a38965')}
  rect(-174,-154,348,19,'#302b34')
 })
}

function mineLantern(u,b,i){
 at(u,b,()=>{
  rect(-3,-131,6,113,ink)
  halo(0,5,263+5*Math.sin(time*5+i),'#ffac365f')
  rect(-22,-32,44,65,ink);fixture(0,-18,28,'#ffec9f')
  rect(-13,-12,26,37,'#fff4c6');rect(-26,28,52,7,'#281925')
  path('M-26 -27L-10 -47H10L26 -27Z','#332222',ink,3)
 })
}
