function atHomePlate(){return ground&&Math.abs(x-17440)<370}
function gateClear(){return radioStart!==null&&!inLastCall()&&!targets.some(t=>t.home>16500&&t.h>0)}
function parkStart(id,save){
 roomEntry(id===33?10:9)
 gift=true;intro=hallExit=0;radioStart=null;gunmen=[];ray=null
 if(room===9){
  for(let i of bag)ammo[i]=Math.max(ammo[i]||0,guns[i][1]*3)
  x=parkGates.find(g=>g.id===id)?.spawn||180
  cam=Math.max(0,x-550)
  for(const g of parkGates)g.open=+(x>g.x)
  joinedFight=false;knockdown=0
  defenders=id===30?[1220,1350].map((u,j)=>({...newFoe([u,'swat'],j),dir:1,h:60,team:3,ally:true,crouched:j===1,exposure:0,next:.25+j*.14} )):[]
  targets=targets.filter(t=>t.home>x)
  loot=[{x:3690,i:4,frags:3,t:0},{x:3980,i:4,t:0},{x:19100,i:4,frags:3,t:0},{x:19420,i:4,t:0}].filter(p=>p.x>x)
 }else{
  Object.assign(targets[0],{x:1050,y:516,action:'approach',next:0,phase:1,dir:-1,
   walls:[0,0],crates:[{x:388,wait:0},{x:1052,wait:0}]})
  dodgeTime=rollCooldown=0;x=-850;cam=-1340;hp=100;grenades=Math.max(3,grenades);knockdown=0
  fieldLoadout()
 }
 if(save){sound('rack');reachCheckpoint(id)}
}
function parkWalk(dt){
 if(x>17200&&x<18800&&Math.floor(time/1.45)!==Math.floor((time-dt)/1.45))sound('penAlarm')

 if(x>1450||x>880&&(flash>.45||throwCD>0||ray||punchTime))joinFight()
 holdLine(dt)
 for(const g of parkGates){
  if(g.open>0)g.open=Math.min(1,g.open+dt*1.24)
  if(g.open<1&&x>g.x-78){x=g.x-78;v=0}
  if(x>=g.spawn)reachCheckpoint(g.id)
 }
 const beat=Math.floor((elapsed-dt)/.23)
 if(x<4870&&beat!==Math.floor(elapsed/.23)){
  const note=[392,523,659,784,0,659,0,587,659,523,0,392,523][(beat+1)%88]
  if(note)sound('organ',note)
 }

}
function parkUI(){
 const gate=room===9&&nearGate()
 if(gate)panel(720,665,405,'[E / ENTER]   Open door',gold)
 if(room===9&&x>19800)panel(720,665,490,'[E / ENTER]   Take the field',gold)
 if(room===10&&targets[0].gate===1&&x<1420)panel(720,342,412,'FIRST BASE   →',gold)
}
function parkSign(u,v,w,text,color='#422b60',size=23){
 rect(u-w/2-5,v-5,w+10,58,ink);rect(u-w/2,v,w,48,color)
 rect(u-w/2,v+43,w,3,'#edbd72');label(text,u,v+32,size,white,'center')
}
function stadiumSeats(u,top,columns=45){
 for(let j=0;j<9;j++){
  rect(u,top+22*j,columns*32,22,j===3?'#563979':'#334259')
  for(let i=0;i<columns;i++){
   rect(u+i*32,top+22*j,28,17,ink)
   rect(u+i*32+2,top+22*j+1,24,11,j===3?'#9269b8':'#52657c')
  }
 }
}
function parkArt(){
 rect(cam,0,1440,810,grad(0,642,'#101328','#384155','#655464'))
 rect(cam,545,1440,265,grad(545,792,'#302e40','#807078','#352f44'))
 for(let u=Math.floor(cam/110)*110;u<cam+1600;u+=110)path('M'+u+' 545l-82 265',null,'#23213566',3)
 for(let j=0;j<6;j++)rect(cam,545+j*j*10,1440,2,'#23213566')
 for(let u=0;u<naveWidth;u+=400){
  if(u+400<cam||u>cam+1440)continue
  rect(u,0,400,545,u<5060?'#78464a':'#354354')
  for(let j=0;j<26;j++){
   rect(u,j*21,400,2,'#1b1c3255')
   for(let k=0;k<6;k++)rect(u+70*k+j%2*35,j*21,2,21,'#24223844')
  }
  rect(u,0,400,92,ink);path('M'+u+' 0l110 84h178l112 -84',null,'#495064',10)
  rect(u,77,400,18,'#22283e');rect(u+76,92,248,11,'#fff3bd')
  rect(u+85,103,230,14,'#ffe49522')
 }
 if(cam<1480){
  for(let u of [35,181,327]){
   rect(u,173,135,372,ink)
   for(let i=0;i<6;i++)rect(u+12+i*21,175,7,367,'#595969')
   brushed(u+20,371,35,190);path('M'+(u+37)+' 416l78 -45m-78 45l71 60m-71 -60v87',null,'#bdc2bb',9)
  }
  parkSign(247,266,451,'HOME PLATE   /   GATE','#39254f')
  rect(547,170,690,370,'#232d34')
  rect(567,185,298,216,'#b2a787')
  for(let i=0;i<9;i++)path('M'+(575+i*32)+' 193v200M573 '+(204+i*22)+'h282',null,'#6e7162',3)
  path('M587 369L653 288L743 326L821 227',null,'#b13932',6)
  for(let [a,b] of [[653,288],[743,326],[821,227]])dot(a,b,9,red)
  rect(877,184,342,218,ink);rect(888,196,320,49,'#a93339')
  label('EMERGENCY ALERT',1048,229,25,white,'center')
  for(let [i,line] of ['STATE OF EMERGENCY','GOVERNOR MISSING','REMAIN INDOORS'].entries())label(line,1048,285+i*38,21,i===2?gold:white,'center')
  for(let j=0;j<32;j++)rect(887,202+j*6,322,1,'#ffffff15')
  rect(538,445,697,23,'#4e3c32');for(let u of [565,1195])rect(u,468,14,92,ink)
  rect(581,400,130,45,ink);rect(587,406,62,13,'#87bd87');rect(593,354,4,48,ink)
  label('COLORADO NATIONAL GUARD',889,155,22,'#ffd398','center')
  at(810,589,()=>fallenGuard(-1,false,false))
 }
 for(let [u,name,color] of [[1340,'CONCESSIONS','#943c45'],[2220,'BEER','#275553'],[4000,'BALLPARK GOODS','#53366c']]){
  if(u>cam+1440||u+868<cam)continue
  rect(u,176,860,370,ink)
  rect(u+16,209,828,240,grad(209,449,'#493247','#b27454'))
  for(let i=0;i<3;i++){
   if(u!==4000){at(u+164+i*267,267,()=>{c.lineCap='round';pictureMenu(u===2220,i)});continue}
   rect(u+42+i*267,224,244,87,'#242033')
   for(let j=0;j<4;j++)rect(u+57+i*267,238+j*17,172-j%2*55,6,'#f3cb9a')
   label('$'+(8+i),u+228+i*267,269,17,gold)
  }
  for(let i=0;i<10;i++)at(u+63+80*i,423,()=>{
   if(u===4000){path('M-31 -75L-13 -88Q0 -66 13 -88L31 -75L39 -46L22 -42V-4H-22V-42L-39 -46Z',i%2?'#e2dedb':'#583c79',ink,3);label('2'+i,0,-27,19,i%2?ink:white,'center')}
   else if(u===2220){rect(-6,-65,12,65,ink);rect(-10,-78,20,41,i%2?gold:'#c05449');rect(-25,-40,29,8,ink)}
   else{rect(-28,-55,56,54,'#fce2ad');rect(-30,-60,60,14,'#b63642');rect(-6,-97,5,38,white)}
  })
  rect(u,424,860,20,'#d8a67a');rect(u+12,444,836,101,color)
  for(let j=0;j<24;j++)rect(u+19+j*35,444,5,101,'#18152d55')
  parkSign(u+430,148,837,name,color,29)
 }
 if(cam<4050&&cam+1440>3080)clipArea(3090,3990,()=>{
  rect(3090,130,900,400,grad(130,425,'#e89192','#fed899','#69a172'))
  stadiumSeats(3090,227);rect(3090,421,900,97,'#3e7853')
  const lap=time*.48,turn=clamp(Math.cos(lap)*9,-1,1)
  at(3540+Math.sin(lap)*309,431,()=>{
   c.scale(.34*(turn<0?-1:1)*(.55+.45*Math.abs(turn)),.34)
   dinoBody(12*Math.abs(Math.sin(lap)),true)
  })
  for(let u of [3090,3523,3963])rect(u,113,26,423,ink)
  rect(3090,471,900,76,'#273642')
  parkSign(3660,489,478,'C O   N G    /    ORDNANCE','#525a39',19)
 })
 if(cam<7200&&cam+1440>5060)taproom()
 if(cam<10400&&cam+1440>7200)industrialRoom(false)
 if(cam<12700&&cam+1440>10400)industrialRoom(true)
 if(cam<15500&&cam+1440>12700)juvenilePen()
 if(cam<17300&&cam+1440>15500)incubationBay()
 if(cam<18800&&cam+1440>17300)zooPen()
 if(cam+1440>18800)at(9600,0,dugout)
 for(const g of parkGates)if(cam<g.x+230&&cam+1440>g.x-260)sandlotDoor(g)
 for(const g of defenders)if(Math.abs(g.x-cam-720)<950){
  guard(g)
 }

 rect(cam,642,1440,7,'#d9b48a')
 for(let u of boxes)at(u,538,()=>{
  if(u===6120){
   rect(0,0,124,104,ink)
   for(let k=0;k<6;k++)rect(5+19*k,5,18,94,k%2?'#aa653b':'#88462f')
   rect(2,8,120,10,'#492737');rect(2,87,120,10,'#492737')
   for(let d of [12,109])for(let b of [13,92])dot(d,b,3,gold)
   return
  }
  if(u>7200){
   for(let j=0;j<2;j++)at(62*j,0,()=>{
    brushed(3,3,56,97)
    for(let b of [2,22,74,95]){rect(0,b,62,8,ink);brushed(2,b,58,4)}
    rect(12,9,38,8,ink);rect(7,40,48,21,u<10400?'#713c2a':'#792937')
    label(u<10400?'SL':'C-'+(j+1),31,56,15,white,'center')
   })
   return
  }
  if(u===1450||u===2780){
   rect(0,4,124,79,ink);rect(5,10,114,64,u===1450?'#963e38':'#226560')
   for(let k=0;k<8;k++)rect(k*14+7,10,7,64,'#faf3d624')
   for(let k of [19,103]){dot(k,87,17,ink);dot(k,87,8,white)}
   rect(-4,0,132,9,white);return
  }
  rect(0,0,124,104,ink);rect(5,6,114,93,'#515842')
  for(let j of [13,94])rect(j,0,15,101,'#282e31')
  rect(0,23,124,7,ink);label('CO NG',62,70,16,'#ded59e','center')
 })
}
