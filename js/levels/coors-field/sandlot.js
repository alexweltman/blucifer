function pictureMenu(beer,i){
 rect(-122,-44,244,88,'#181529')
 rect(-117,-39,234,78,grad(-39,39,beer?'#fff4bd':'#ffe2a8',beer?'#dc9748':'#ef9958'))
 ellipse(0,28,81,6,'#672a3644')
 if(beer){
  for(let k of [-1,1])at(k*31,0,()=>{
   const brew=['#e29a23','#ab481d','#4e231f'][(i+(k===1?1:0))%3]
   path('M13 -11H31V12L16 18',null,white,7)
   path('M-21 -22H20L16 27H-17Z',brew,'#fffbed',4)
   rect(-13,-11,4,32,'#fff8ca88')
   for(let j=-2;j<=2;j++)dot(j*8,-22+Math.cos(j*3)*3,8,'#fffbe3')
   rect(6,-22,7,17,'#fffbe3')
  })
 }else{
  at(i===1?61:-51,1,()=>{
   path('M-39 -7Q-37 -47 0 -34Q34 -34 39 -7Z','#ee9c32','#873828',3)
   for(let k=-2;k<=2;k++)ellipse(k*11,-20+k%2*5,3,1.6,white)
   rect(-38,13,76,14,'#d3762b');rect(-41,1,82,15,'#65241e')
   path('M-40 0H40L16 12L1 4L-17 8Z',gold)
   rect(-39,-5,78,6,'#bb2927')
   for(let k=-4;k<=4;k++)ellipse(k*9,-4+k%2*2,7,4,'#79ac42')
  })
  at(i===1?-47:48,0,()=>{
   c.rotate(-.27)
   path('M-37 2H37',null,'#873828',42);path('M-37 2H37',null,'#f4a940',37)
   path('M-46 0H46',null,'#b6311d',19)
   path('M-39 4L-31 -6L-20 6L-9 -6L2 6L13 -6L24 6L35 -5',null,'#ffe440',4)
  })
 }
}
function sandlotDoor(g){
 const shutter=g.open
 at(g.x,0,()=>{
  rect(-50,0,100,642,ink);rect(-36,260,72,382,'#191424')
  rect(-48,260,15,382,'#614343');rect(33,260,15,382,'#614343')
  const h=382*(1-shutter*shutter*(3-2*shutter))
  if(h>0){
   c.save();c.beginPath();c.rect(-33,260,66,h);c.clip()
   brushed(-33,260,66,h)
   for(let i=0;i<19;i++)rect(-33,260+h-21*i-4,66,4,'#413846')
   rect(-33,245+h,66,15,gold)
   for(let j=-32;j<33;j+=20)path('M'+j+' '+(245+h)+'l10 15',null,ink,8)
   c.restore()
  }
  rect(-68,219,136,47,'#393849')
  dot(-52,241,8,shutter===1?'#74f0a4':red)
  rect(-74,476,31,51,ink);rect(-68,484,19,24,shutter?cyan:gold)
 })
}
function kettle(u,top,steel,altered){
 at(u,top,()=>{
  const metal=c.createLinearGradient(-135,0,135,0)
  const tones=steel?['#393546','#978b84','#f1e0bf','#9b918e','#645056','#beb6a9','#50475a']:['#461e2b','#b6542c','#ffba68','#bb572f','#73302c','#e98340','#532132']
  tones.forEach((f,i)=>metal.addColorStop(i/6,f))
  brushed(-23,-top,46,top);rect(-32,-34,64,14,ink)
  const bottom=539-top
  rect(-138,69,276,bottom-69,ink);rect(-133,69,266,bottom-72,metal)
  ellipse(0,69,138,75,ink);ellipse(0,69,133,70,metal)
  rect(-133,69,266,77,metal)
  for(const j of [73,bottom-30]){
   rect(-138,j,276,13,'#472f36');rect(-136,j,272,7,'#ffdfab99')
   for(let k=-120;k<=120;k+=30)dot(k,j+5,3,ink)
  }
  path('M-105 45Q-83 16 -33 12',null,'#fff4bc99',7)
  path('M89 20V-38H144V-90',null,ink,18);path('M89 20V-38H144V-90',null,'#b99779',10)
  dot(89,-38,19,ink);dot(89,-38,15,white);path('M89 -38l9 -7',null,red,3)
  const mid=(bottom+45)/2
  dot(0,mid,74,ink);dot(0,mid,68,'#bdaa92');dot(0,mid,57,'#382637')
  for(let j=0;j<12;j++)dot(Math.cos(j*.524)*62,mid+Math.sin(j*.524)*62,3,ink)
  if(altered)at(0,mid,()=>{
   dot(0,0,54,grad(-54,54,'#7d3421','#ffa93c','#ffe76b'))
   for(let j=0;j<11;j++)dot(Math.sin(j*7)*32,36-(j*21+time*13)%72,2,'#ffffba')
   at(-5,13+Math.sin(time*2)*3,()=>{
    c.scale(.116,.116);dinoBody(0,true)
   })
   path('M-42 -14Q-36 -38 -12 -41',null,'#fff6cf99',6)
   const hose='M80 80C138 80 94 210 174 201Q210 198 202 158'
   path(hose,null,ink,18);path(hose,null,'#7bb563',7)
   dot(80,80,12,ink);dot(80,80,7,'#a7be7d')
   rect(188,142,28,24,ink);rect(192,146,20,8,'#8b965e')
  })
  else{dot(0,mid,50,metal);rect(-29,mid-5,58,10,ink)}
 })
}
function brooder(u,j){
 at(u,540,()=>{
  rect(-4,-480,8,182,ink)
  path('M-72 -249L-27 -307H27L72 -249Z','#352937',ink,6)
  ellipse(0,-248,70,12,'#ff6031');ellipse(0,-248,43,8,'#ffde82')
  path('M-64 -246L-146 0H146L64 -246Z',grad(-246,0,'#ff512977','#ff301a11'))
  ellipse(0,-9,139,21,'#381e26')
  for(let i=0;i<65;i++)at((i*73)%225-112,-18+(i*17)%29,()=>{
   c.rotate(Math.sin(i)*.65);rect(-19,-3,38,6,['#ad5328','#ffb850','#cd7839'][i%3])
  })
  for(let k of [-1,1])at(k*54,-23,()=>{
   c.rotate(k*.15+(j===1&&k===1?.05*Math.sin(time*28)*Math.pow(Math.max(0,Math.sin(time*2)),10):0))
   if(j===3){
    path('M-48 -61L-30 -40L-9 -77L2 -42L25 -62L45 -39Q24 32 -30 0Z','#f5bd77',ink,4)
    return
   }
   path('M0 0C-102 0 -33 -154 0 -147C44 -150 92 0 0 0Z',grad(-150,0,'#fff8c4','#ffab52','#8d3827'),ink,5)
   for(let i=0;i<17;i++)ellipse(Math.sin(i*8+j)*26,-30-(i*29)%89,3+i%6,4+i%4,'#79322499')
   if(j===2)path('M0 -147L-14 -115L6 -104L-9 -86L10 -75L4 -48',null,'#512236',4)
  })
  rect(-139,0,278,36,'#693824');rect(-139,0,278,6,'#d9924e')
  for(let k of [-117,105])rect(k,-14,15,52,ink)
 })
}
function taproom(){
 clipArea(5060,7200,()=>{
  rect(5060,0,4140,550,grad(0,545,'#241c2b','#8f4633','#4a262a'))
  for(let j=0;j<26;j++)rect(5060,21*j,4140,3,'#28172666')
  for(let u=5060;u<9200;u+=420){
   rect(u,0,22,552,ink);rect(u+5,0,6,551,'#6f5360')
   for(let j=0;j<7;j++)rect(u+25+j*56,80,5,149,'#302738')
  }
  rect(5060,545,4140,265,grad(545,810,'#603328','#af6c42','#33202a'))
  for(let j=0;j<11;j++){
   const b=545+j*18+j*j
   rect(5060,b,4140,3,'#391d2877')
   for(let k=5010+j%3*90;k<9200;k+=273)rect(k,b,3,18+j*2,'#391d2866')
  }
  for(let i=0;i<15;i++){
   const u=5100+i*138
   rect(u,110,134,435,i%3?'#a66441':'#bd8153')
   for(let k=0;k<14;k++){
    rect(u,114+k*31,134,3,'#743d32')
    ellipse(u+14+(i*37+k*53)%102,130+k*31,8,3,'#75372888')
   }
  }
  for(let u of [5140,5580,6060]){
   rect(u,213,442,188,'#402130')
   for(let j=0;j<2;j++){
    for(let k=0;k<15;k++)at(u+18+k*29,293+j*87,()=>{
     const glass=['#92412a','#215441','#733029','#a9692f'][(j+k)%4]
     rect(-9,-43,18,43,glass);rect(-5,-62,10,24,glass);rect(-8,-33,16,18,k%3?'#f2c578':'#b24730')
     rect(-6,-59,3,17,'#ffedd288')
    })
    rect(u,293+j*87,442,12,'#61392e');rect(u,293+j*87,442,3,gold)
   }
  }
  for(let u of [5360,6350])at(u,247,()=>{
   rect(-145,-54,290,158,ink);rect(-138,-47,276,144,'#191c34')
   rect(-136,-45,272,40,'#a93339');label('EMERGENCY ALERT',0,-17,23,white,'center')
   label('SHELTER IN PLACE',0,38,21,white,'center')
   for(let j=0;j<7;j++)rect(-135+38*j,64,38,22,[white,gold,cyan,'#4ae288','#cc67bc',red,'#497ad5'][j])
   for(let j=0;j<23;j++)rect(-136,-42+6*j,272,1,'#ffffff18')
  })
  at(6730,304,()=>{
   rect(-151,-103,302,206,'#58301d');rect(-142,-94,284,188,'#1c3030')
   label('ON TAP',0,-53,30,gold,'center')
   for(const [j,title] of ['Harvest Wheat','Smoked Porter','Mile High IPA'].entries())
    label(title,0,-10+36*j,24,'#e1dbbe','center')
  })
  at(6980,340,()=>{
   rect(-77,-92,154,184,ink);rect(-70,-85,140,170,'#352554')
   path('M-19 -54Q0 -24 19 -54L56 -29L44 -2L32 -8V61H-32V-8L-44 -2L-56 -29Z',white,ink,3)
   label('95',0,29,38,'#532c79','center')
  })
  for(let i=0;i<3;i++)at(6640+133*i,555,()=>{
   c.rotate(i===1?-1.12:0)
   rect(-8,-94,16,92,ink);rect(-48,-9,96,9,ink);rect(-61,-95,122,14,'#563229')
   rect(-61,-98,122,5,'#cf854d')
   if(i!==1){rect(5,-129,22,31,'#f4a532');rect(5,-130,22,7,white)}
  })
  ellipse(6780,579,82,9,'#c5842b')
  for(let k=0;k<18;k++)path('M'+(6690+k*11)+' '+(575+Math.sin(k*7)*20)+'l8 -6l-1 10Z','#cbe1cf')
  rect(5100,423,1450,142,'#583225')
  for(let i=0;i<7;i++)rect(5100,432+i*19,1450,16,i%2?'#9c5935':'#bb7849')
  rect(5100,413,1450,22,ink);rect(5100,410,1450,7,'#f4b66f')
  for(let i=0;i<10;i++)at(5210+i*140,578,()=>{
   if(i===6){c.translate(39,-8);c.rotate(-1.32)}
   path('M-37 0L-29 -93V-152H29V-93L37 0M-33 -36H33',null,ink,8)
   rect(-39,-99,78,15,ink);rect(-34,-98,68,6,'#9f5836')
   for(let k=-2;k<=2;k++)rect(k*10,-147,4,50,ink)
  })
  for(let u of [5480,6210]){
   brushed(u-9,350,18,60);rect(u-69,341,138,16,'#cf8943')
   for(let j=-2;j<=2;j++){rect(u+j*25-5,314,10,56,ink);rect(u+j*25-8,301,16,29,j%2?gold:'#bc3930')}
  }
  for(let j=0;j<4;j++)rect(5060,18+j*16,4140,10,'#c18b63')
  rect(5060,60,4140,54,grad(60,114,'#605056','#d6b291','#73534b','#261c29'))
  for(let u=5130;u<9200;u+=197)rect(u,56,11,62,'#392938')
  for(let u=5240;u<7100;u+=270){
   if(u>5550&&u<6110)continue
   rect(u-3,81,6,105,ink);path('M'+u+' 147l-48 58h96Z',ink)
   ellipse(u,205,41,6,'#ffde99')
   path('M'+u+' 204l-144 370h288Z',grad(204,574,'#ffde8d44','#ffcc6609'))
  }
  at(5840,214,()=>{
   path('M-219 30L-158 -29L-123 -8L-50 -78L21 -19L60 -54L191 27',null,'#5699ff',10)
   rect(-241,14,482,70,ink)
   c.shadowColor='#ff4529';c.shadowBlur=16
   label('SANDLOT BREWERY',0,61,44,'#ffce8c','center')
   c.shadowColor=cyan;label('AT COORS FIELD',0,107,19,'#a8faff','center')
  })
 })
}
function industrialRoom(nursery){
 const lo=nursery?10400:7200,hi=nursery?12700:10400
 clipArea(lo,hi,()=>{
  rect(lo,0,hi-lo,550,grad(0,545,'#151c2c',nursery?'#465154':'#334251','#202430'))
  for(let u=lo;u<hi;u+=34){
   rect(u,0,6,550,'#0c152553');rect(u+6,0,3,550,'#909f9e44')
  }
  for(let u=lo;u<hi;u+=400){
   rect(u,0,20,545,ink);rect(u+5,0,6,545,'#526072')
   path('M'+u+' 210l210 -200l190 200',null,'#212b3a',17)
  }
  rect(lo,545,hi-lo,265,grad(545,810,'#262630',nursery?'#676461':'#455366','#1a202c'))
  for(let u=lo;u<hi;u+=204){
   rect(u,545,3,240,'#18192499')
   if(!nursery)for(let j=0;j<9;j++)rect(u+9+21*j,568,13,155,'#161e29')
   else{
    ellipse(u+72,570+(u%47),53,9,'#362c3144')
    for(let j=0;j<32;j++)rect(u+(j*43)%203,548+(j*53)%190,6,3,'#28232b44')
   }
  }
  for(const b of [555,613,682,734])rect(lo,b,hi-lo,5,'#1b1f29')
  for(let k=0;k<3;k++){
   rect(lo,16+25*k,hi-lo,22,grad(16+25*k,38+25*k,'#484857','#bba582','#52444a'))
   for(let u=lo+80;u<hi;u+=338)rect(u,12+k*25,14,29,ink)
  }
  if(nursery){
   for(let u=lo+175;u<hi;u+=380)at(u,177,()=>{
    dot(0,0,86,ink);dot(0,0,80,'#556069');dot(0,0,73,'#232732')
    for(let j=0;j<6;j++)at(0,0,()=>{
     c.rotate(time*.82+j*Math.PI/3)
     path('M0 0L14 -62Q42 -58 39 -40L9 7Z','#84908d')
    })
    dot(0,0,17,ink)
    for(let j=-3;j<=3;j++)rect(j*18-2,-64,4,128,'#11162099')
   })
   clipArea(lo,hi,()=>{
    c.save();c.beginPath();c.rect(lo,282,hi-lo,270);c.clip()
    for(let u=lo-315;u<hi;u+=39)path('M'+u+' 272l260 288m-260 0l260 -288',null,'#97a2a044',3)
    c.restore()
   })
   rect(lo,270,hi-lo,14,ink)
   for(let j=0;j<7;j++)brooder(lo+210+310*j,[0,0,1,2,1,3,3][j])
   for(let u=lo+150;u<hi;u+=430){
    rect(u,655,159,22,ink)
    for(let j=0;j<15;j++)rect(u+7+10*j,657,4,18,'#636065')
   }
   for(let u of [11250,12040,12590]){
    ellipse(u,604,100,11,'#9b9539aa');ellipse(u-27,601,63,4,'#e7c96177')
    for(let i=0;i<3;i++)path('M'+(u+14*i)+' 600l41 -16l-35 20Z','#29252a')
   }
  }else{
   for(let i=9;i>=0;i--)kettle(7410+i*306,140+i%3*36,i%3===0,i>=5)
   for(const t of targets)if(t.base)at(t.home,t.base,()=>{
    rect(-210,0,420,20,ink);rect(-210,0,420,5,'#a0a8a3')
    for(let k=-199;k<205;k+=17)rect(k,6,7,8,'#646e74')
    for(let d of [-1,1]){
     path('M'+d*190+' 18l'+(-d*86)+' 90v-90',null,'#242331',12)
     rect(196*d-4,-79,8,82,'#d59539')
     rect(d===1?101:-196,-79,96,7,'#efb357')
     rect(d===1?101:-196,-42,96,4,'#efb357')
    }
   })
   for(const u of [7610,8540,9490,10190]){
    brushed(u-17,492,34,60);rect(u-25,478,50,16,ink)
    const pressure=Math.max(0,Math.sin(time*1.6+u))
    for(let j=0;j<15;j++){
     const a=(time*.85+j/15)%1
     at(u+Math.sin(a*6+j)*28,477-210*a,()=>{
      c.globalAlpha=.26*pressure*(1-a);ellipse(0,0,12+54*a,18+a*37,white)
     })
    }
   }
   path('M10090 503Q10120 610 10250 571T10430 567',null,ink,22)
   path('M10090 503Q10120 610 10250 571T10430 567',null,'#80ae55',10)
  }
 })
}
function dugout(){
 rect(9200,90,1400,462,'#342641')
 rect(9200,145,1400,186,'#080e20');stadiumSeats(9200,149)
 rect(9200,329,1400,14,ink)
 for(let i=0;i<28;i++)rect(9200+i*50,145,3,186,'#1a1c29')
 rect(9200,473,1400,30,'#997352')
 for(let u=9200;u<10600;u+=156)rect(u,503,16,58,ink)
 parkSign(9650,362,554,'HOME   /   DUGOUT')
 for(let j=0;j<5;j++)at(9280+j*199,584+49*(j%2),()=>{
  c.rotate(-.16+.35*(j%2))
  ellipse(0,0,45,13,'#31222ee6')
  for(let k=-1;k<=1;k++)path('M14 '+(k*9-4)+'l'+(59-Math.abs(k)*13)+' '+(k*7)+'l-46 '+(5-k*7)+'Z','#31222e')
 })
 rect(10149,173,405,386,ink);rect(10163,190,377,360,grad(190,550,'#eca3ac','#ffe1af','#60ab76'))
 clipArea(10163,10540,()=>stadiumSeats(10163,276));rect(10163,475,377,75,'#559362')
 parkSign(10351,139,401,'FIELD ACCESS','#265353')
}
const visitorStop=2180
