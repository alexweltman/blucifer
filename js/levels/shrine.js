function lancet(){
 const frame='M-172 480V207Q-171 93 0 0Q171 93 172 207V480Z'
 path(frame,'#10142d','#625472',16)
 c.save();c.clip(new Path2D(frame))
 for(let i=0;i<32;i++)at(0,246,()=>{
  c.rotate(i*Math.PI/16)
  path('M0 0L-35 -347L35 -347Z',['#483694','#187bb0','#242e77','#832d73'][i%4],ink,4)
  path('M0 -160L-22 -211L0 -257L22 -211Z',i%2?'#ed9569':'#5abdd9',ink,4)
 })
 for(let d of [-1,1])at(0,0,()=>{c.scale(d,1);path('M86 0L127 111L92 276L145 484M70 490L42 413L117 332L177 382',null,ink,6)})
 at(0,248,()=>{
  dot(0,0,147,ink);dot(0,0,141,'#f4b568');dot(0,0,134,'#6b235d')
  for(let k=0;k<16;k++)at(0,0,()=>{c.rotate(k*Math.PI/8);path('M-24 -129L0 -71L24 -129Z','#ae455e',ink,3)})
  for(let d of [-1,1])at(0,0,()=>{
   c.scale(d,1)
   path('M0 -100L68 -72L123 -22L89 -25L127 37L83 18L112 88L61 64L82 119L0 84Z','#101534',ink,6)
   path('M0 -94L35 -81L76 -155L79 -88L62 -50L81 7L44 57L34 111L0 127Z','#1155bc',ink,5)
   path('M0 -80L51 -55L0 39Z','#2c9ae1',ink,3)
   path('M40 -77L70 -129L59 -72Z M57 -46L69 5L31 46L20 89L11 27Z','#53caff',ink,3)
   path('M61 -38L8 -6L24 18L54 5Z',ink)
   c.shadowColor='#ff0915';c.shadowBlur=17;path('M53 -24L16 -5L29 6L47 0Z','#ff1228');dot(34,-6,5,'#fff8a5');c.shadowBlur=0
   path('M0 73L28 65L40 103L28 125H0Z','#193785',ink,4)
   path('M11 98L27 81L30 100L18 106Z',ink)
  })
 })
 c.restore();path(frame,null,ink,8)
}
function shrine(){
 at(altar,642,()=>{
  at(0,0,()=>{
   c.scale(1,.255);c.shadowBlur=18;c.shadowColor='red'
   for(let r of [173,186]){c.beginPath();c.arc(0,0,r,0,7);c.strokeStyle='#fe7457';c.lineWidth=5;c.stroke()}
   path('M0 -168L99 136L-160 -52H160L-99 136Z',null,'#ffb572',8)
  })
  for(let j=0;j<16;j++){
   let a=j*Math.PI/8
   at(214*Math.cos(a),49*Math.sin(a),()=>{
    let h=24+(j*17)%39
    rect(-7,-h,14,h,'#dba17a');rect(-5,-h,6,h,'#ffe6ad')
    c.shadowBlur=18;c.shadowColor='#ff6326'
    at(0,-h,()=>{path('M-5 0Q-9 -6 '+Math.sin(time*8+j)*5+' -23Q10 -5 5 0Z','#ff993a');dot(0,-4,4,white)})
   })
  }
  if(!blessing&&Math.abs(x-altar)<244){
   rect(-271,-340,542,90,'#0c1024f5');rect(-271,-340,542,3,gold)
   label('SHRINE OF BLUCIFER',0,-306,18,gold,'center');label('[E]  Heed the Prayers of the Faithful',0,-271,21,white,'center')
  }
 })
}
function below(){
 rect(cam,0,1440,810,grad(0,810,'#0c0c24','#30203f','#141121'))
 for(let i=Math.floor(cam/672);i<=Math.ceil((cam+1440)/672);i++)at(i*672,0,()=>{
  at(336,59,lancet)
  path('M166 292L508 292L632 645H38Z',grad(290,642,'#4587ff00','#577eff34'))
  for(let d of [-1,1])at(336,0,()=>{
   c.scale(d,1)
   path('M0 0Q296 143 296 327V642H236V325Q236 145 0 47Z','#453959',ink,6)
   path('M0 23Q265 160 265 310',null,'#917190',6)
  })
  rect(-55,276,110,366,'#28263f')
  for(let j=-2;j<3;j++){rect(j*21-9,294,17,318,j%2?'#4d435f':'#65516a');rect(j*21-8,295,4,318,'#91768b')}
  for(let b of [260,599]){rect(-74,b,148,42,'#342a44');rect(-74,b,148,6,'#a28084');rect(-63,b+14,126,8,'#6b526e')}
 })
 rect(cam,642,1440,168,grad(642,795,'#584766','#131329'))
 for(let i=0;i<12;i++)path('M'+(Math.floor(cam/156)*156+i*156)+' 642l-50 168',null,ink,3)
 rect(cam,641,1440,3,'#ad8897');rect(cam,693,1440,3,'#241934')
 for(let i=0;i<90;i++)dot(cam+(i*311+time*9)%1440,640-(time*15+i*137)%530,1.5,'#fcb97a70')
 shrine()
}
