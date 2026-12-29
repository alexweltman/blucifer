function downtownWindow(u,b,w,h){
 at(u,b,()=>{
  const arch='M0 0V-'+(h-w/2)+'a'+w/2+' '+w/2+' 0 0 1 '+w+' 0V0Z'
  path(arch,grad(-h,0,'#33394f','#886462','#ffcd91'),'#453748',9)
  for(let j=1;j<4;j++)rect(w*j/4,-h+13,4,h-13,'#392e40')
  for(let j=39;j<h-25;j+=46)rect(0,-j,w,5,'#392e40')
 })
}
let rotor
function syncDroneBuzz(){
 if(!audio)return
 let near=0
 if(!muted&&!paused&&!testing&&!home&&!prayer&&hp>0&&route==='below'&&(room===8||room===9)&&!hallExit)
  for(const t of targets)if(t.kind==='drone'&&t.h>0&&(room===9?!behindShutter(t.home):cityZone(t.home)===cityZone(x)))
   near=Math.max(near,1-Math.abs(t.x-x)/950)
 const now=audio.currentTime
 if(!near){
  if(rotor){
   rotor.gain.gain.setTargetAtTime(0,now,.012)
   for(const o of rotor.motors)o.stop(now+.08)
   rotor=null
  }
  return
 }
 if(!rotor){
  const gain=audio.createGain();gain.gain.value=0;gain.connect(audio.destination)
  const motors=[0,1].map(i=>{
   const o=audio.createOscillator();o.type=i?'triangle':'sawtooth';o.connect(gain);o.start();return o
  })
  rotor={gain,motors}
 }
 rotor.gain.gain.setTargetAtTime(.039*near,now,.045)
 rotor.motors.forEach((o,i)=>o.frequency.setTargetAtTime(119+7*i+32*near+6*Math.sin(time*8+i),now,.025))
}
function northTowers(){
 for(let i=0;i<10;i++)at(i*238-cam*.18,0,()=>{
  const top=[120,174,295,388,246,96][i%6]
  rect(0,top,225,640-top,i%2?'#746273':'#9a8890')
  rect(-4,top,233,12,'#f2cbae')
  for(let k=0;k<5;k++)for(let j=top+20;j<570;j+=52){
   rect(9+k*42,j,37,45,grad(j,j+45,'#374861','#7892ad'))
   rect(13+k*42,j,2,44,'#cbdfed77')
   if(k===1||k===4){rect(k*42+3,j+29,48,14,'#9eadbe');rect(k*42+3,j+43,48,5,'#493e53')}
  }
 })
}
function stationDoors(){
 at(4930,642,()=>{
  rect(-155,-382,310,382,'#422c31');rect(-146,-374,292,367,'#d59c59')
  rect(-138,-364,276,364,grad(-364,0,'#7897b5','#ffdfa0'))
  for(let d of [-1,1])at(0,0,()=>{
   c.scale(d,1)
   const w=137*(1-.89*clamp(hallExit*2,0,1))
   c.translate(137-w,0);c.scale(w/137,1)
   rect(0,-364,137,364,'#512f2b');rect(11,-351,115,248,grad(-351,-103,'#49617b','#a98269'))
   rect(65,-351,6,248,'#422c31');rect(10,-270,117,6,'#422c31')
   rect(12,-86,113,71,'#805039');rect(8,-159,119,9,gold)
  })
 })
}
function cafe(u,b,color){
 at(u,b,()=>{
  rect(-3,-96,6,96,ink)
  path('M-79 -70L0 -106L79 -70Z',color,ink,2)
  path('M-79 -70L0 -106L-30 -70H30L0 -106L79 -70Z','#ffffff30')
  rect(-39,-40,78,6,'#30293a');rect(-14,-4,28,4,ink)
  for(let d of [-1,1]){c.scale(d,1);path('M34 0V-24H61V0M61 -22V-52',null,ink,4);rect(43,-52,20,17,'#735048')}
 })
}
function streetscape(u){
 if(u<cam-120||u>cam+1500)return
 at(u,609,()=>{
  rect(-8,-153,16,144,'#503b42')
  path('M0 -67L-42 -147M0 -94L49 -164',null,'#503b42',9)
  for(let i=0;i<35;i++){
   let a=i*2.4,r=12*Math.sqrt(i)
   dot(r*Math.cos(a),-166+r*Math.sin(a),27+i%7,['#32474a','#456052','#63754d','#849252'][Math.max(0,Math.floor(1.6-1.5*Math.sin(a)))])
  }
  rect(-50,-18,100,20,'#675661');rect(-54,-23,108,6,'#d6b295')
  rect(125,-217,6,217,ink);rect(118,-31,20,31,ink)
  dot(128,-225,36,'#ffbe5333');dot(128,-225,15,ink);dot(128,-225,12,'#fff0b4')
  rect(115,-241,26,5,ink)
 })
}
function wynkoop(){
 rect(5150,538,4350,104,grad(538,642,'#786173','#c6a599'))
 for(let u=5150;u<9500;u+=88)path('M'+u+' 540l-43 102',null,'#46394d55')
 if(cam<7000)at(5870,0,()=>{
  rect(-730,313,1600,229,'#bd927e')
  path('M-740 319L-694 251H821L883 319Z','#474259',ink,5)
  for(let j=-7;j<=8;j++){
   let u=j*98
   downtownWindow(u-24,514,48,166)
   if(j%2===0){rect(u-39,268,78,39,'#92828a');rect(u-31,275,62,25,'#394260')}
  }
  rect(-372,196,744,346,'#ceb49c');rect(-262,155,524,387,'#e3c8a5')
  for(let i=0;i<21;i++)rect(-370,204+i*16,740,2,'#80525344')
  for(let d of [-1,1]){
   rect(d*233-21,171,42,360,'#b39784');rect(d*233-15,171,30,360,'#efd3ac')
   downtownWindow(d*309-24,393,48,130)
  }
  rect(-278,155,556,19,'#785a58');rect(-281,152,562,9,'#fff1ca')
  for(let j=-1;j<=1;j++){
   downtownWindow(j*124-46,423,92,189)
   rect(j*124-40,444,80,98,'#392f3c');rect(j*124-35,449,70,91,'#61505a');rect(j*124,445,5,97,ink)
  }
  rect(-423,414,846,22,'#25303c');rect(-424,411,848,5,'#7c948b')
  dot(0,130,31,ink);dot(0,130,26,white);path('M-18 124L0 130L5 146',null,ink,4)
  for(let j=0;j<13;j++)at(0,421,()=>{
   c.rotate((j-6)*.099);label('UNION STATION'[j],0,-334,36,'#712e39','center');label('UNION STATION'[j],0,-338,36,'#ff9059','center')
  })
  label('TRAVEL  by  TRAIN',0,199,21,'#913d32','center')
  for(let j of [-3,-2,2,3,5,7])cafe(j*110,566,j>3?'#d88246':'#4075b1')
 })
 for(const [u,w,top,color,name] of [[6740,787,105,'#afa1a1','1747   •   BURGERS & FRIES'],[7730,690,74,'#ad6554','RODIZIO GRILL'],[8420,580,143,'#874f4e',''],[9000,500,66,'#985958','']]){
  if(u+w<cam||u>cam+1440)continue
  at(u,top,()=>{
   rect(0,0,w,542-top,color)
   for(let j=0;j<535-top;j+=13)rect(0,j,w,1,'#42283755')
   rect(0,0,w,12,'#493747');rect(0,13,w,5,'#ebbc97')
   for(let j=30;j<w-65;j+=94){
    if(u===7730||u===8420)downtownWindow(j,380-top,54,139)
    else for(let k=36;k<330-top;k+=96){
     rect(j,k,61,80,'#40364a');rect(j+4,k+4,53,69,grad(k,k+74,'#41536c','#97a1ad'))
     rect(j+27,k,4,78,ink);rect(j-5,k+76,71,5,'#eed1b0')
     if(u===9000){rect(j-8,k+53,77,22,'#8994a8');rect(j-8,k+75,77,7,ink)}
    }
   }
   if(u===7730)label('THE BEATRICE CREAMERY CO.',w/2,63,29,'#f1ce97','center')
   rect(0,418-top,w,124,'#272739')
   for(let j=9;j<w-52;j+=63)rect(j,426-top,55,106,grad(426-top,530-top,'#536274','#262337'))
   rect(-4,397-top,w+8,21,'#503644')
   if(name){rect(w/2-174,381-top,348,44,'#205055');label(name,w/2,410-top,20,white,'center')}
  })
 }
 for(let u of [6920,7120,7330])cafe(u,564,'#db5352')
 for(let u of [5440,6210,6540,6890,7290,7790,8320,8690,9240])streetscape(u)
}
function square(){
 rect(10900,503,2600,139,grad(503,642,'#805456','#cf9078'))
 for(let j=0;j<10;j++)rect(10900,513+j*14,2600,2,'#633c5044')
 for(let u of [10900,12700])at(u,0,()=>{
  rect(0,0,800,532,'#814c4b')
  for(let i=0;i<5;i++){
   let a=i*158+15
   rect(a,0,132,530,grad(0,530,'#639ac5','#264574','#141929'))
   for(let k=0;k<3;k++)rect(a+k*44,0,4,530,'#172442')
   for(let k=1;k<7;k++){
    rect(a,k*75,132,6,ink)
    if(u===12700&&i%2&&k<5){rect(a-6,k*75-22,144,22,'#a9bfcc99');rect(a-6,k*75,144,10,ink)}
   }
  }
  rect(0,360,800,50,ink)
  if(u===10900){
   c.translate(163,0);label("TOM’S",344,392,62,white,'right');label('WATCH BAR',358,392,30,white)
   c.translate(53,0);rect(43,128,55,362,ink)
   Array.from('McGREGOR').forEach((l,i)=>label(l,70,165+i*38,29,white,'center'))
   label('SQUARE',70,466,12,gold,'center')
  }else{
   rect(66,28,68,288,ink)
   Array.from('RALLY').forEach((l,i)=>label(l,100,82+i*49,36,white,'center'))
   label('THE RALLY HOTEL',400,394,26,white,'center')
  }
 })
 for(let j=0;j<2;j++)at(11695+j*504,0,()=>{
  path('M0 63Q252 194 504 63',null,ink,3)
  for(let i=0;i<=18;i++)dot(28*i,68+262*i/18*(1-i/18),5,'#ffefae')
 })
 at(12200,295,()=>{
  for(let d of [-1,1])rect(d*251,-4,16,234,ink)
  rect(-341,-142,682,284,ink)
  if(time%12>10){
   rect(-329,-130,658,260,'#922238')
   label('EMERGENCY BROADCAST',0,-11,42,white,'center');label('SHELTER IN PLACE',0,54,31,white,'center')
   for(let i=0;i<9;i++)rect(-327,Math.sin(i+time*43)*121,650,6,'#ffcbd35a')
  }else{
   rect(-329,-130,658,260,'#29204e')
   path('M-314 13Q-173 -192 -32 13L-173 114Z','#427560')
   path('M-173 95l-70 -68 70 -69 70 69Z','#c78b64',white,4)
   dot(-173,56-75*Math.sin(time*3),7,white)
   label('DEN   5',135,-46,43,white,'center');label('LA    3',135,16,43,white,'center')
   label('▼ 9TH    •    2 OUT',135,85,21,gold,'center')
  }
  for(let i=-130;i<130;i+=5)rect(-329,i,658,2,'#13183144')
 })
 for(let u of [11350,11550,12060,12300,12950,13150])cafe(u,560,'#d76d40')
 for(let u of [11690,12580,13300])streetscape(u)
}
