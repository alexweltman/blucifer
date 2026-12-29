function bridgeFloor(u){return 642-clamp(Math.min(u-13500,15500-u),0,500)*.44}
function crossing(u,n){
 if(u<cam-240||u>cam+1680)return
 at(u,0,()=>{
  rect(-101,0,202,540,grad(0,510,'#6e77a8','#f8af99','#ffdfad'))
  for(let i=-3;i<=3;i++){
   let h=70+Math.abs(i)*41
   rect(i*28-14,414-h,28,h,'#796e85')
   for(let j=0;j<3;j++)rect(i*28-10+j*8,425-h,4,h-22,'#b29ba1')
  }
  for(let d of [-1,1])at(0,0,()=>{
   c.scale(d,1)
   path('M23 410V324L102 175V546Z','#604855')
   for(let j=0;j<6;j++)rect(30+12*j,330-j*20,5,66+16*j,'#36374c')
   path('M20 410L102 533V640Z','#a68a86')
  })
  path('M-20 410H20L103 540L125 636L221 810H-221L-125 636L-103 540Z',grad(410,810,'#786677','#3d394e','#25293e'))
  path('M0 419V540M0 681V808',null,'#ecc576',4)
  for(let j=-3;j<=3;j++)at(j*31,560,()=>{
   c.transform(1,0,j*.055,1,0,0);rect(-10,0,20,76,'#e1cdb2')
  })
  rect(-128,656,256,7,'#eadac1')
  rect(-98,289,8,302,ink);rect(-98,291,160,7,ink);rect(36,288,33,82,ink)
  for(let i=0;i<3;i++)dot(52,304+i*24,9,i?'#56504e':red)
  rect(-147,327,116,29,'#206655');label(n+'th St',-89,348,17,white,'center')
 })
}
function blockade(){
 // All vehicles and obstacles are on the road below the playable deck.
 for(let i of [-3,-1,1,3])at(i*112, i===1?631:i===-1?602:644,()=>{
  if(i<0)c.scale(-1,1)
  const burning=i===1
  rect(-101,-6,207,16,'#15162399')
  for(let j=-75;j<=75;j+=50){
   dot(j,-19,25,ink);dot(j,-19,15,'#54594d');dot(j,-19,7,'#252a2c')
  }
  path('M-99 -40V-98H29L61 -67L104 -53L98 -23H-89Z',burning?'#544740':'#667053',ink,5)
  path('M-92 -92H23L45 -69H-92Z','#909470')
  path('M-94 -64H60L93 -51H-94Z','#454f40')
  for(let j=-82;j<0;j+=29)rect(j,-86,20,11,ink)
  path('M4 -88H21L38 -72H4Z',ink)
  rect(-65,-114,62,17,ink);rect(-61,-111,53,11,'#71755b')
  rect(-12,-112,67,7,ink);rect(-82,-137,3,40,ink)
  path('M-34 -63L-30 -54H-20L-28 -48L-25 -38L-34 -44L-43 -38L-40 -48L-48 -54H-38Z',white)
  rect(84,-50,14,9,gold)
  if(!burning)return
  for(let k=0;k<22;k++){
   const f=(time*.44+k/22)%1
   c.globalAlpha=.76*(1-f)
   dot(27-104*f+Math.sin(k*25+f*7)*19,-101-f*273,24+f*45,'#1e1925')
  }
  c.globalAlpha=1
  const glow=c.createRadialGradient(14,-99,0,14,-99,124)
  glow.addColorStop(0,'#ffad27db');glow.addColorStop(1,'#ff4a0000')
  rect(-110,-223,248,248,glow)
  for(let k=0;k<8;k++)at(-49+k*16,-72+8*Math.sin(k),()=>{
   c.scale(1,.57+.28*Math.sin(time*11+k*2)+.48*Math.sin(k*.45))
   path('M0 0Q-32 -12 -12 -65L-6 -43Q10 -70 -8 -115Q45 -40 16 -6Z','#ff5020')
   path('M0 0Q-16 -12 1 -39L7 -25L10 -64Q31 -8 0 0','#ffcf3c')
  })
  for(let k=0;k<25;k++){
   const f=(time*.88+k*.137)%1
   rect(65*Math.sin(k*36)-f*49,-79-f*154,3,6,gold)
  }
 })
 for(let u of [-353,-121,121,353])at(u,717,()=>{
  path('M-110 0V-17L-98 -34V-60H98V-34L110 -17V0Z','#969396',ink,4)
  rect(-104,-18,208,15,'#5d5861')
  rect(-97,-58,194,26,ink)
  for(let j=-96;j<78;j+=32)at(j,-57,()=>path('M0 24L14 0H29L15 24Z',gold))
  for(let d of [-1,1]){rect(d*84-7,-74,14,15,ink);dot(d*84,-73,6,Math.sin(time*6+u)>0?gold:red)}
  if(Math.abs(u)===121){rect(-65,-51,130,28,ink);label('ROAD CLOSED',0,-31,17,white,'center')}
 })
}
function footbridge(){
 clipArea(13500,15500,()=>at(14500,0,()=>{
  // The street narrows toward a break between the towers.
  rect(-1000,333,2000,477,grad(333,810,'#c49085','#58485c'))
  for(let d of [-1,1])at(0,0,()=>{
   c.scale(d,1)
   for(let i=0;i<5;i++){
    const u=65+i*i*37,h=80+i*61
    rect(u,340-h,70+i*81,h+205,i%2?'#886369':'#554e65')
    for(let k=0;k<5;k++)rect(u+7+k*(11+10*i),355-h,5+i*6,h+129,'#30364c')
   }
   path('M535 481L1000 253V653L535 761Z','#776475')
   for(let j=0;j<8;j++)rect(562+j*59,479-j*28,8,254,'#524558')
   rect(675,148,9,373,ink);rect(585,148,99,9,ink)
   rect(560,154,75,11,'#fff0be')
   at(686,206,()=>{c.scale(d,1);rect(-62,0,124,34,'#235e58');label('20th St',0,24,20,white,'center')})
  })
  path('M-34 314H34L723 810H-723Z',grad(314,810,'#ae8390','#423d50','#22273a'))
  for(let i=-2;i<=2;i++)at(i*26,333,()=>{
   if(i%2===0)path('M0 0l'+i*335+' 477',null,i?white:gold,4)
   else for(let k=1;k<9;k++)at(i*k*k*4.9,k*k*7,()=>path('M0 0l'+i*k*3+' '+k*4.3,null,white,4))
  })
  blockade()
  path('M-1000 642L-500 422H500L1000 642V812H500V448H-500V812H-1000Z','#44374b')
  for(let i=-1000;i<=1000;i+=50)rect(i-3,bridgeFloor(i+14500)-76,6,79,ink)
  for(let h of [0,-46,-78])at(0,h,()=>path('M-1000 642L-500 422H500L1000 642',null,h?ink:'#e2b691',h?6:11))
  for(let d of [-1,1]){rect(d*460-22,448,44,380,ink);rect(d*460-17,448,30,380,'#847582')}
 }))
 at(17440,0,ballpark)
}
function ballpark(){
 const stone='#e0b799'
 rect(-500,208,1000,434,'#854343')
 for(let d of [-1,1])at(0,0,()=>{
  c.scale(d,1)
  path('M90 134Q245 140 364 219V316H90Z','#172033',ink,7)
  for(let j=0;j<9;j++)rect(110+j*29,143+j*j,6,153,'#505064')
  path('M0 235Q231 217 406 291V642H0Z','#ac5949',ink,6)
  rect(355,185,61,457,'#773d42');rect(357,185,14,457,'#c0765d')
  rect(422,147,4,404,ink)
  path('M426 154L493 181L426 213Z','#603d94',ink,3)
  for(let j=0;j<4;j++)for(let k=0;k<2;k++){
   let u=114+j*62+(j===3?128:0),b=264+j*j*4+k*104
   rect(u,b,45,89,ink);rect(u+4,b+5,37,79,grad(b,b+89,'#28304b','#446188'))
   rect(u+21,b,4,88,ink);rect(u,b+32,45,4,ink);rect(u-4,b+87,53,6,stone)
  }
  rect(99,491,251,151,ink)
  rect(104,527,232,115,grad(527,642,'#332333','#090c19'))
  rect(92,483,260,9,stone)
 })
 for(let j=0;j<5;j++)for(let d of [-1,1]){
  const k=d<0?4-j:j
  at(d*(130+k*46),135+4*k*k,()=>{
   c.rotate(d*(.07+k*.065));c.font='900 55px Georgia';c.textAlign='center'
   const l=(d<0?'COORS':'FIELD')[j]
   c.strokeStyle=ink;c.lineWidth=9;c.strokeText(l,0,0);c.fillStyle=white;c.fillText(l,0,0)
  })
 }
 for(let d of [-1,1])label('H O M E   P L A T E',d*223,517,16,white,'center')
 rect(-79,95,158,547,'#914840')
 path('M-83 106Q0 -16 83 106Z','#333043',ink,7)
 rect(-3,0,6,58,ink)
 path('M3 4H64V34H3Z',white);for(let i=0;i<4;i++)rect(3,4+i*8,61,5,'#c54e4b')
 rect(3,4,24,17,'#23335c')
 for(let d of [-1,1]){
  rect(58*d-31,170,62,472,'#b76451')
  for(let j of [169,235,481,530])rect(58*d-35,j,70,8,stone)
 }
 for(let j=0;j<2;j++){rect(-26,260+j*107,52,88,'#253553');rect(-2,260+j*107,4,88,ink);rect(-26,299+j*107,52,4,ink)}
 for(let j=0;j<33;j++)rect(-84,180+j*14,168,1,'#44253755')
 dot(0,111,56,ink);dot(0,111,50,white)
 for(let j=0;j<12;j++)at(0,111,()=>{c.rotate(j*Math.PI/6);rect(-2,-47,4,7,ink)})
 path('M-28 94L0 111L5 140',null,ink,5)
 rect(-33,538,66,104,ink)
 for(let u of [-405,-77,77,405]){rect(u-41,583,82,45,stone);rect(u-45,579,90,9,'#ffdbb9');for(let j=-3;j<=3;j++)dot(u+10*j,575,9,j%2?'#50405a':'#516454')}
 at(301,636,()=>{
  rect(-65,-65,130,65,'#302933');rect(-72,-76,144,12,'#6a5046')
  label('THE PLAYER',0,-32,14,stone,'center')
  path('M-41 -77L-26 -94L-22 -150L-29 -200L-55 -231L-22 -259L14 -245L31 -193L58 -153L46 -144L15 -171L10 -146L31 -86L44 -76H10L-6 -126L-13 -76Z','#59454a',ink,5)
  dot(-7,-267,20,'#6c5350');path('M-37 -269Q-14 -304 10 -281L15 -269Z',ink)
  path('M-20 -225L-67 -248L-73 -264L-50 -267L-11 -247Z','#735953',ink,4)
  path('M-20 -215L-14 -163L9 -166M16 -234L27 -196L52 -156',null,'#b38970',4)
 })
}
function cityArt(){
 rect(cam,0,1440,810,grad(0,540,'#626da0','#edabba','#ffda98'))
 for(let j=0;j<17;j++){
  let u=cam+j*110-((cam*.3)%110),h=95+(j+Math.floor(cam*.3/110))*67%206
  rect(u,489-h,108,h+170,'#76677e')
  for(let k=0;k<6;k++)rect(u+10+k*16,510-h,7,h-30,'#b59999')
 }
 if(cam<1840)clipArea(0,1840,()=>{
  northTowers()
  path('M0 400Q260 0 760 58T1840 240V0H0Z','#f3dabb')
  for(let i=0;i<3;i++)path('M0 '+(410-i*40)+'Q260 '+(-i*40)+' 760 '+(58-i*40)+'T1840 '+(240-i*40),null,i?'#b49388':'#fff3d7',12)
  for(let j=0;j<16;j++)path('M'+j*130+' 0l-94 83',null,'#ffebca',7)
  for(let u=0;u<1840;u+=420){
   rect(u,346,15,298,'#fff6d4');path('M'+u+' 418l-90 -85h420',null,'#eed3b4',10)
  }
  at(-3808,0,()=>commuter(true))
 })
 if(cam<5150&&cam+1440>1840)clipArea(1840,5150,()=>{
  rect(1840,0,3310,650,grad(0,640,'#553c45','#efc895','#ab836c'))
  for(let u=1840;u<5150;u+=472){
   rect(u,0,25,642,'#87614e');rect(u+5,0,8,642,'#ffdda6')
   for(let j=0;j<3;j++)downtownWindow(u+50+j*128,490,101,331)
   rect(u+224,0,5,218,ink);rect(u+141,214,171,9,'#634446')
   for(let j=-3;j<4;j++){dot(u+226+j*25,200,10,'#fff1ad');rect(u+223+j*25,207,6,16,ink)}
   for(let j=0;j<5;j++)rect(u+69,530+j*17,312,13,'#65423d')
   rect(u+66,613,322,25,'#36293a')
  }
  for(const u of [3190,4260])at(u,0,()=>{
   rect(-170,349,340,240,'#392934');rect(-161,358,322,214,'#694438')
   for(let k=0;k<4;k++){
    rect(-150,408+k*34,300,6,'#c78f65')
    for(let j=0;j<7;j++)rect(-140+j*42,387+k*34,19,20,j%3?'#342635':'#b49772')
   }
   rect(-181,531,362,111,'#39272d');rect(-187,529,374,12,'#e7c6a4')
   for(let k=0;k<14;k++)rect(-170+k*25,552,17,81,'#774834')
   panel(0,307,345,'C O F F E E    •    CLOSED',white,16)
  })
  stationDoors()
  rect(2150,578,220,64,ink);rect(2156,588,208,46,'#455963')
  label('12 GAUGE',2260,560,16,gold,'center')
 })
 for(const u of [1840])at(u,0,()=>{
  const gap=clamp((370-Math.abs(x-u))/230,0,1)
  brushed(-36,0,72,642)
  rect(-54,254,108,388,ink);rect(-49,260,98,382,'#9ac5d1')
  for(let d of [-1,1]){const a=d*(23+46*gap)-23;rect(a,260,46,382,'#425367bb');rect(a,430,46,6,gold)}
 })
 if(cam+1440>5150)clipArea(5150,naveWidth,()=>{
  wynkoop()
  for(let [u,h] of escapes){
   rect(u-148,h,296,14,ink)
   for(let j=-140;j<149;j+=24)rect(u+j,h-54,4,54,ink)
   rect(u-148,h-55,296,6,ink)
   path('M'+(u-145)+' '+h+'l68 73v-73',null,ink,7)
  }
  rect(9500,0,1400,645,grad(0,640,'#181833','#56304d','#2c2039'))
  for(let j=0;j<32;j++){
   rect(9500,j*21,1400,3,'#140e2277')
   for(let k=0;k<21;k++)rect(9500+k*70+j%2*35,j*21,3,21,'#180f2577')
  }
  at(10200,313,()=>{
   for(let j=0;j<72;j++){let a=j*2.4;dot(Math.cos(a)*(155+j*2),Math.sin(a)*167,j%12+2,j%2?'#f05d65':'#3b9dd8')}
   c.rotate(-.16);c.scale(3.4,3.4);horseFace('#207fe4','#7feaff','#172e87')
  })
  for(let d of [-1,1])at(10200+d*418,370,()=>{
   c.rotate(-.23);c.font='italic 900 55px sans-serif';c.fillStyle='#ff987d';c.textAlign='center';c.fillText(d<0?'HE WILL':'RIDE AGAIN',0,0)
   path('M-119 13L133 5L-66 27M80 12V69',null,'#ff987d',6)
  })
  if(cam+1440>10900)square()
 })
 rect(cam,642,1440,169,grad(642,810,'#aa8984','#473f58','#262339'))
 for(let j=0;j<14;j++)path('M'+(Math.floor(cam/120)*120+j*120)+' 642l-50 180',null,'#393243',3)
 rect(cam,642,1440,6,cam<1300?gold:'#dfb093')
 if(cam>=5150){
  crossing(7628,18);crossing(11006,19)
  at(13010,230,()=>{
   rect(-133,0,266,15,ink);rect(-133,0,266,4,'#bdaba1')
   path('M-124 12l52 42V12M124 12l-52 42V12',null,ink,7)
   for(let i=-6;i<=6;i++)rect(i*21,-43,4,43,ink)
   rect(-132,-46,264,6,ink)
  })
 }
 if(cam+1440>13500)footbridge()
 if(cam+1440>15500)lastCallArt()
 for(let b of boxes)at(b,642,()=>{
  if(b<5150){rect(0,-104,124,104,ink);brushed(6,-98,112,92);rect(13,-88,98,26,ink);return}
  for(let d of [-1,1]){dot(62+d*88,-25,28,ink);dot(62+d*88,-25,15,'#828397')}
  path('M-86 -41V-68L-34 -75L-4 -107H94L132 -77L195 -68V-32H-86Z',b%3?'#37455e':'#884748',ink,5)
  path('M-22 -74L2 -99H34V-74ZM44 -99H91L120 -74H44Z','#95acb8')
  rect(166,-63,26,10,white);rect(-81,-65,15,13,red)
 })
 if(cam+1440>9500&&cam<10900)at(10200-altar,0,shrine)
}
