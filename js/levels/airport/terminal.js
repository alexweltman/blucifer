const lengthA=8390,bridges=[[1790,2460],[3890,4560]],deck=392
const destinations=["CHICAGO - O'HARE",'SAN ANTONIO','INDIANAPOLIS','SEATTLE - SEA','LAS VEGAS - LAS','ATLANTA - ATL','NEW YORK - JFK']
const terminalCover=[530,1240,1670,2660,3250,3730,4580,5120,5860,6540]

function announcePickup(msg){
 pickupMsg=msg;pickupUntil=time+1.25
}
function supplyArt(p){
 at(p.x,p.base??(p.x===9020?642-rise:route==='below'&&room===7?642+clamp(platformStart-x,0,rideDistance)*slope:642),()=>{
  rect(-48,-58,96,56,ink);rect(-44,-53,88,46,'#306369')
  for(let j of [-38,29])rect(j,-51,9,46,'#8bb4ac')
  rect(-19,-44,38,33,'#102e37')
  rect(-11,-31,22,7,white);rect(-3,-39,7,23,white)
  if(p.until>time&&Math.abs(x-p.x)<168){
   rect(-78,-205,156,5,ink);rect(-78,-205,156*(p.until-time)/5,5,cyan)
  }
  if(!p.open){
   rect(-50,-73,100,20,ink);rect(-47,-70,94,12,'#74c9b6')
   rect(-8,-64,16,14,gold)
   if(Math.abs(p.x-x)<142&&y>footing()-92){rect(-81,-231,162,25,ink);label('SPACE  OPEN',0,-213,16,gold,'center')}
  }else{
   path('M-45 -58L-70 -91H16L45 -58Z','#22434b',ink,4)
   if(!p.used){
    let n=p.heal===100?24:18
    at(0,-96+Math.sin(time*4)*3-38*Math.sin(Math.PI*clamp((time-p.open)/.4,0,1)),()=>{
     rect(-n-3,-n-3,2*n+6,2*n+6,ink);rect(-n,-n,n*2,n*2,'#fff')
     rect(-n*.7,-4,n*1.4,8,red);rect(-4,-n*.7,8,n*1.4,red)
    })
   }
  }
 })
}
function resting(){
 return upstairs&&supplies.some(p=>p.until>time&&Math.abs(p.x-x)<168)
}
function collectFrags(p){
 grenades+=p.frags;p.frags=0;sound('load');announcePickup('+3 GRENADES')
}
function collect(dt){
 if(upstairs||route==='tracks'||route==='below'){
  for(let p of supplies)if(route!=='below'&&!p.until&&Math.abs(x-p.x)<131&&y>520){
   p.until=time+5
   shots=shots.filter(s=>!s.enemy)
  }
  for(let p of supplies)if(p.open&&!p.used&&time-p.open>.36&&hp<100&&Math.abs(x-p.x)<82&&y>footing()-98){
   p.used=true;announcePickup('+'+Math.min(100-hp,p.heal)+' HEALTH');hp=Math.min(100,hp+p.heal)
   burst(p.x,footing()-91,white,12);sound('heal')
  }
  if(waves.length&&x>=waves[0]){
   waves.shift()
   targets.push({guard:true,kind:'guard',rear:true,x:cam-112,y:534,max:76,h:76,t:0,next:.6,alert:false,dir:1,stun:0,flash:0,fall:0,burst:0})
  }
 }
 for(let j=loot.length-1;j>=0;j--){
  let p=loot[j]
  if(p.frags&&x>=p.x-175&&x<=p.x+59&&Math.abs(y-642)<62)collectFrags(p)
  if(!bag.includes(p.i)||Math.abs(p.x-x)>59||Math.abs(y-(p.base||642))>70)continue
  if(p.bolts){ammo[7]+=p.bolts;loot.splice(j,1);sound('boltLock');announcePickup('+3   BOLTS');continue}
  ammo[p.i]+=guns[p.i][1];loot.splice(j,1);sound('load')
  announcePickup('+'+guns[p.i][1]+(p.i>=5?'   CELLS':p.i===2?'   SHELLS':p.i===4?'   ROCKET':p.i?'   5.56':'   9MM'))
 }
}

let arrival,cleared=false
function enterA(retry=false){
 route=''
 if(!retry)arrival={bag:[...bag],slot,mag:[...mag],ammo:[...ammo]}
 let lift=retry?0:lifting
 reset(true);upstairs=true;lifting=lift;cleared=false;paused=false
 x=188;bag=[...arrival.bag];slot=arrival.slot;mag=[...arrival.mag];ammo=[...arrival.ammo];grenades=0
 if(bag.includes(0))ammo[0]=Math.max(45,ammo[0])
 supplies=[1900,3500,6100].map((x,j)=>({x,heal:j===1?100:50,open:0,used:false}))
 waves=[5380,6410];pickupUntil=0
 loot=[];boxes.splice(0,boxes.length,...terminalCover)
 targets=[[1060],[1490,'tsa'],[2210,'guard',1],[2420,'tsa'],[3070],[4210,'guard',1],[4330,'tsa'],[4910,'swat'],[5610,'tsa'],[6810,'swat']].map(([x,kind='guard',high])=>{
 let max=kind=='swat'?190:kind=='tsa'?57:76
 return {guard:true,x,kind,y:(high?deck:642)-108,max,h:max,t:0,next:.36,alert:false,dir:-1,stun:0,flash:0,fall:0,burst:0}
 })
 sound('heal')
}
function brushed(x,y,w,h){
 let g=c.createLinearGradient(x,0,x+w,0)
 ;['#656473','#bec2c9','#ece8df','#b4b5ba','#8f909c','#575867'].forEach((f,j)=>g.addColorStop(j/5,f))
 rect(x,y,w,h,g)
}
function gate(i){
 rect(-104,-120,6,125,ink);rect(98,-120,6,125,ink)
 rect(-147,-4,294,125,'#19191d');rect(-143,0,286,116,'#2b2929')
 rect(-134,7,268,2,'#3f917d');rect(-134,64,268,2,'#3f917d')
 c.fillStyle='#fffadb';c.textAlign='left';c.font='bold 26px Arial';c.fillText('Gate',-90,49)
 c.font='bold 49px Arial';c.fillText('A'+(32+2*i),-17,54)
 rect(-134,72,268,37,'#0f0c14')
 c.shadowColor='#f71840';c.shadowBlur=7;label(destinations[i],0,100,destinations[i].length>14?24:27,'#ff465d','center');c.shadowBlur=0
 for(let j=-130;j<131;j+=4)rect(j,74,1,33,'#110915a0')
 for(let j=76;j<107;j+=4)rect(-131,j,262,1,'#11091588')
}
function terminalCoverArt(b,i){
 at(b,538,()=>{
 if(i%3===0||i===4){
  brushed(3,0,118,104);rect(0,0,124,9,'#454556');rect(2,2,120,3,'#dedee0')
  rect(16,15,92,26,ink);rect(21,18,82,4,'#444457');rect(3,94,118,10,'#414453')
  rect(44,51,36,32,'#305963');path('M52 61H72M55 65H69V77H55Z',null,white,3)
 }else{
  for(let k=0;k<2;k++)at(k*63,k?17:0,()=>{
   let h=k?79:96
   rect(18,-12,26,16,ink);rect(23,-8,16,8,'#aaa29c')
   rect(0,0,61,h,ink);rect(4,4,53,h-8,k?'#476996':i%2?'#b44f3c':'#408279')
   rect(8,7,44,4,'#ffffff48')
   for(let j=0;j<4;j++)rect(11+12*j,16,5,h-26,'#16142f55')
   rect(5,h,10,8,ink);rect(46,h,10,8,ink)
   rect(38,6,12,24,white);rect(40,18,8,5,'#554b57')
  })
 }
 })
}
function atrium(){
 at(cam,0,()=>{night();rect(0,0,1440,642,'#32639629')})
 let start=Math.floor(cam/180)
 for(let i=start;i<start+10;i++)at(i*180,0,()=>{
  path('M0 600L180 90',null,'#35324c',6)
  rect(-9,0,18,634,'#191f36');rect(-8,0,4,634,'#777389')
 })
 rect(cam,578,1440,64,'#31334c');rect(cam,642,1440,168,grad(642,800,'#c5b39d','#998771','#796859'))
 for(let j=0;j<470;j++)rect(cam+(j*113-cam%1460+1460)%1460,646+j*47%92,4+j%10,2,j%2?'#664d432a':'#f5ebd533')
 for(let i=0;i<7;i++)at(1050*i,0,()=>{
  if(1050*i>cam+1490||1050*i<cam-1050)return
  for(let k=0;k<4;k++)at(388+k*125,639,()=>{
   path('M15 0L28 -50H88L105 0',null,ink,7)
   path('M5 -43L0 -101Q0 -111 10 -111H94V-51L111 -46V-33H11Z','#353e64',ink,4)
   rect(6,-105,81,4,'#8087a2')
  })
  brushed(848,78,100,562);rect(848,608,100,34,'#535360');rect(848,611,100,4,'#a8a9af');rect(848,90,100,14,ink)
  at(550,123,()=>gate(i))
 })
 rect(cam,0,1440,84,grad(0,84,'#555564','#938f8a','#dad4c7'));rect(cam,84,1440,11,'#494754')
 for(let j=start;j<start+10;j++){rect(j*180,0,3,83,'#716f75');rect(j*180+26,59,128,7,'#fffae3')}
 at(188,642,()=>{
  rect(-157,-421,314,421,'#434457');brushed(-148,-412,296,412)
  rect(-120,-338,240,338,ink)
  for(let d of [-1,1])brushed(d*58-56,-330,112,330)
  rect(-126,-400,252,51,ink);label('TERMINAL A',0,-365,26,white,'center')
  rect(123,-177,19,55,ink);dot(132,-157,5,gold);dot(132,-137,5,cyan)
 })
 for(let [a,b] of bridges)at(a,deck,()=>{
  let w=b-a
  for(let z of [12,w-12]){
   rect(z-5,95-deck,10,deck-95,ink);rect(z-3,95-deck,3,deck-95,'#b8bdc5')
   rect(z-10,-82,20,12,'#646776')
  }
  rect(0,-74,w,74,'#a7d3ed3a');rect(0,-79,w,7,'#bbb8bb')
  for(let j=0;j<w;j+=81)rect(j,-74,5,74,'#808596')
  rect(0,0,w,32,ink);rect(0,0,w,6,'#e5dfd1');rect(0,8,w,16,'#84818a')
  for(let j=40;j<w-80;j+=152)rect(j,30,84,4,white)
 })
 for(let [i,b] of boxes.entries())if(b>cam-130&&b<cam+1440)terminalCoverArt(b,i)
 concourseEnd();signOut()
}
