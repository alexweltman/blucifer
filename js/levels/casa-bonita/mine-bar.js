function mineBar(i){
 const warm=i===9
 rect(33,196,398,377,ink)
 rect(45,211,374,354,grad(211,565,'#141323','#442d39','#2a1629'))
 for(let row=0;row<3;row++){
  const b=304+row*63
  rect(48,b,369,12,'#985133')
  for(let k=0;k<12;k++)at(69+29*k,b,()=>{
   if((k+row*2+i)%5===0)return
   const f=['#467368','#92512e','#743747'][(i+row+k)%3]
   rect(-9,-28,18,28,f);rect(-4,-41,8,14,f);rect(-3,-39,2,29,'#ffffff55')
   rect(-8,-21,16,11,'#e7be84')
  })
 }
 rect(10,448,448,146,'#562d2b')
 for(let j=0;j<9;j++){
  rect(15+j*49,454,45,132,j%2?'#85402b':'#77362a')
  dot(34+j*49,471,4,'#dda771')
 }
 rect(2,437,459,20,ink);rect(4,439,455,7,'#e99857')
 for(let u of [86,218,368])at(u,604,()=>{
  if(!warm&&u===218)c.rotate(.89)
  path('M-26 0L-13 -97H13L26 0M-18 -38H18',null,ink,9)
  rect(-42,-115,84,23,'#a93736');ellipse(0,-115,43,9,'#df6445')
 })
 halo(224,236,194,warm?'#ff6a3055':'#4143ff66')
}
