// Twelve 130px jumps from the pool to the upper plaza.
const crest=382-12*130
const ledges=[18125,18355,18585,18355,18125,18355,18585,18355,18125,18355,18125,18355].map((u,i)=>({
 u,b:382-130*(i+1),w:[178,148,204,150,248,150,192,148,210,165,180,332][i],loose:i===1||i===5
}))
function inCasa(){return route==='below'&&room===11&&!!jail}
function casaFloor(u){
 if(jail?.inCave&&u>=railX)return railFloor(u)
 if(jail?.inCave&&!jail.lower&&riftAt(u))return crest+400
 if(jail?.inCave&&u>=23500&&(jail.lower||Math.abs(u-shaftX)<shaftRadius))return vaultFloor
 return u>=18800?crest:u>18020?540:642-260*clamp((u-11000)/1200,0,1)}
function casaVisible(t){return t.y+galleryPan()>70&&t.y+galleryPan()<675&&Math.abs(t.x-cam-720)<720}
function casaStart(id,save){
 mineCheckpoint(false)
 jail.demo=3;jail.patrol=true;jail.casaID=id
 bag=[2,7];mag[7]=1;ammo[7]=2;thunder.claimed=true
 x=10760;y=642;cam=x-510
 if(id>=44){
  jail.hall=true;x=17918;y=382
  if(id===45){jail.sentry=true;x=18930;y=crest}
  jail.pan=595-y;cam=x-510
 }
 if(save)reachCheckpoint(id)
}
function casaLand(prev){
 if(vy<0)return
 if(x<=18020&&prev<=casaFloor(x)+3&&y>=casaFloor(x)-2){y=casaFloor(x);ground=true}
 for(const [i,l] of ledges.entries()){
  const onTop=i===11&&x>=18189
  if((!onTop&&Math.abs(x-l.u)>l.w/2+9)||prev>l.b||y<l.b||jail.cracks?.[i]>1)continue
  ground=true;y=l.b;jail.stone=l
  if(l.loose){jail.cracks??={};jail.cracks[i]??=.001}

 }
}
function casaFoes(list){
 for(const [u,b,k='enforcer'] of list)targets.push(Object.assign(newFoe([u,k,b],targets.length),{casa:true}))
}
function casaWalk(dt){
 if(x>=10760&&!jail.casaID){jail.casaID=43;reachCheckpoint(43)}
 if(x>11900&&!jail.hall){
  jail.hall=true
  casaFoes([[13020,161],[13720,382],[14220,161],[15190,382,'royal'],[15800,161],[16360,382],[17210,161,'royal']])
  casaFoes([13450,14980,16140,17020].map(u=>[u,382,"drone"]))
  for(const u of [14470,17520])supplies.push({...provisions(u),base:382})
  loot.push({x:14880,base:382,i:2,t:0})
 }
 if(x>17800&&!jail.sentry){
  jail.sentry=true
  jail.casaID=44;reachCheckpoint(44)
  const l=ledges[6]
  casaFoes([[l.u+56,l.b]])
  jail.elite=Object.assign(newFoe([18640,'enforcer',crest],0),{casa:true,summit:true,executioner:true,h:300,max:300,state:'ready',turn:0,duration:3})
  targets.push(jail.elite)
 }
 if(x>18860&&ground&&y===crest&&jail.casaID<45){jail.casaID=45;reachCheckpoint(45)}
 if(x>=18800&&!jail.plaza){
  jail.plaza=true
  casaFoes([[19830,crest],[20340,crest-218],[21080,crest,'royal'],[22040,crest-218],[22500,crest]])
  casaFoes([20100,21360,22340].map(u=>[u,crest,"drone"]))
  for(const u of [19400,21650])supplies.push({...provisions(u),base:crest})
 }
 for(const k in jail.cracks){
  const age=jail.cracks[k]+=dt,l=ledges[k]
  if(age>1&&age-dt<=1){burst(l.u,l.b,'#ac8262',18);sound('thump')}
  if(age>4)delete jail.cracks[k]
 }
 if(x>18020&&y>=539){
  burst(x,521,cyan,26);sound('brake',.25)
  jail.stone=null;x=17918;y=382
  v=vy=0;ground=true
 }
 const target=642-casaFloor(Math.min(18020,x))+(x>17500?clamp(350-y,0,1538):0)
 jail.pan=(jail.pan||0)+(target-(jail.pan||0))*(1-Math.exp(-dt*7))
}
function summitTick(t,dt){
 t.kick=Math.max(0,t.kick-5*dt);t.stun=Math.max(0,t.stun-dt)
 t.alert=x>18020&&x<19300&&y<=252&&(!!jail.stone||ground)
 if(!t.alert){t.state='ready';t.turn=t.a=0;return}
 t.dir=x<t.x?-1:1
 if(t.state==='crank'){
  windCrank(t,dt)
  if(t.turn>=3){t.state='ready';t.turn=0}
  return
 }
 if(t.state==='ready'){t.state='aim';t.next=t.wind=1.68}
 // Track the last occupied stone, then commit before the shot.
 if(t.next>.58){
  const rock=jail.stone
  t.lockX=ground||!rock||rock.b===crest?x:clamp(x,rock.u-rock.w/2,rock.u+rock.w/2)
  t.lockY=ground?y:rock?.b??crest
  t.stone=t.lockY>crest
  t.a=Math.atan2(t.lockY-t.y-6,Math.max(1,Math.abs(t.lockX-t.x)-40))
 }
 if((t.next-=dt)>0)return
 const m={x:t.x+t.dir*(40+105*Math.cos(t.a)+12*Math.sin(t.a)),y:t.y+6+105*Math.sin(t.a)-12*Math.cos(t.a)}
 const hit=Math.abs(t.lockX-x)<65&&Math.abs(t.lockY-y)<64
 const blocked=hit&&ward>0
 const end=blocked?{x:x-t.dir*wardRadius(),y:y-95}:{x:t.lockX,y:t.lockY-(t.stone?0:90)}
 arcShot(m,end);sound('boltSnap',1.38)
 burst(end.x,end.y,cyan,24)
 if(blocked){ripple=.24;sound('spark');burst(end.x,end.y,white,35)}
 else if(hit)wound(75)
 t.state='crank';t.turn=0;t.kick=1;t.a=0
}
let fallsAudio
function syncFalls(active){
 const volume=active&&inCasa()?clamp(1-Math.abs(x-18400)/3900,0,1):0
 if(!volume&&!fallsAudio)return
 if(!volume){fallsAudio.source.stop();fallsAudio=null;return}
 if(!fallsAudio){
  const source=audio.createBufferSource(),filter=audio.createBiquadFilter(),gain=audio.createGain()
  source.buffer=noise;source.loop=true;filter.frequency.value=940;filter.Q.value=-4;gain.gain.value=0
  source.connect(filter).connect(gain).connect(audio.destination);source.start()
  fallsAudio={source,gain}
 }
 fallsAudio.gain.gain.setTargetAtTime(volume*(.16+.012*Math.sin(time*2)),audio.currentTime,.25)
}
function casaPalm(u,b,size){
 at(u,b,()=>{
  c.scale(size,size)
  path('M-25 0Q-47 -230 10 -416L29 -410Q-14 -213 20 0Z','#554144',ink,5)
  for(let j=0;j<18;j++)at(-5-9*Math.sin(j/5)+j*j*.056,-j*22,()=>path('M-17 -7L1 0L17 -6',null,'#b9926866',5))
  for(const d of [-1,1])for(let j=0;j<4;j++)at(15,-409,()=>{
   c.scale(d,1);c.rotate(j*.52-.78)
   const col=['#235360','#356555','#173e41','#276055'][j]
   path('M0 0Q114 -109 215 48Q124 -37 0 0Z',col,ink,2)
   for(let k=1;k<10;k++)at(k*19,-66*Math.sin(k*.28)+k*4,()=>path('M0 0q22 6 30 68L8 16Z',col))
   path('M0 0Q106 -82 215 48',null,'#8fbc8177',3)
  })
 })
}
function casaLamp(u,b){
 at(u,b,()=>{
  rect(-6,-202,12,202,'#234541');rect(-17,-15,34,15,'#356259')
  rect(-12,-190,24,12,'#608170')
  halo(0,-210,119,'#ffc056bb');dot(0,-210,23,'#fffad8')
 })
}
function casaArt(){
 rect(11000,-2150,12700,2970,grad(-500,480,'#090f24','#442139','#6d4037'))
 for(let i=0;i<21;i++){
  const u=11000+322*i
  if(u<cam-390||u>cam+1500)continue
  at(u,382,()=>{
   const peach=i%3===0?'#c6785f':'#d29b73'
   rect(0,-520,323,795,peach)
   for(let j=0;j<2;j++)at(0,-221*j,()=>{
    path('M39 0V-106C39 -216 282 -216 282 -106V0Z',grad(-195,0,'#ffcd78','#85464a','#251930'),'#7e3f43',12)
    path('M54 0V-102C54 -193 267 -193 267 -102V0Z',null,'#ffc88b',6)
    for(let k=0;k<2;k++){
     rect(k*245+22,-112,31,112,'#ebad79');rect(k*245+15,-119,45,15,'#a55749')
     rect(k*245+15,-111,45,5,'#ffc797')
    }
    rect(158,-180,4,53,ink);halo(160,-126,82,'#ffbe48cc');dot(160,-126,10,'#ffefa6')
    rect(0,0,323,15,'#733342');rect(0,0,323,4,'#fac08a')
    if(j){
     for(let k=0;k<16;k++){rect(20*k,-66,4,65,ink);path('M'+(20*k)+' -27q10 -34 20 0',null,ink,3)}
     rect(0,-68,323,6,ink)
    }
   })
   rect(0,-520,323,16,'#843742');rect(0,-504,323,5,'#f5aa75')
   if(i%3===0){
    rect(99,-149,124,141,'#ecc189')
    for(let k=0;k<16;k++)rect(105,-141+k*8,112,8,k%2?'#2e5145':'#396a59')
    rect(159,-141,5,129,'#203e38')
   }
   if(i>=4){
    for(const d of [-1,1])at(161+d*101,-2,()=>{
     rect(-27,-92,54,44,'#663131',ink,4);rect(-29,-51,58,10,ink)
     for(const a of [-23,19])rect(a,-45,6,45,ink)
    })
    rect(153,-77,15,77,ink);rect(84,-82,154,12,'#8d4338')
    path('M84 -82H238V-53L204 -61L152 -47L84 -55Z','#bd4745')
    ellipse(162,-84,37,5,'#fff0be');rect(180,-127,3,42,ink);rect(182,-126,23,13,'#ff4051')
    rect(113,-104,13,20,'#89bfce')
   }
  })
 }
 for(let i=0;i<8;i++){
  let u=11000+i*885
  if(u<cam-890||u>cam+1450)continue
  at(u,-144,()=>{
   path('M0 0Q442 197 885 0',null,ink,4)
   for(let j=0;j<15;j++){
    const t=(j+.5)/15
    at(885*t,394*t*(1-t),()=>{
     c.rotate(.44*(1-2*t));rect(-25,0,50,38,['#e87745','#2eb6a3','#be3863','#e4ba51'][j%4])
     for(let k=-1;k<=1;k++)dot(12*k,19,k?3:7,'#312237')
    })
   }
  })
 }
 for(const u of [11935,12625,13582,14300,15370,16440,17420])if(Math.abs(u-cam-720)<1000)casaPalm(u,casaFloor(u),1.13)
 at(11000,642,()=>{
  c.transform(1,-260/1200,0,1,0,0)
  rect(0,-86,1200,620,'#c69f7b');rect(0,-87,1200,14,'#ffe2ad')
  for(let i=0;i<=20;i++)rect(i*60,-140,5,57,ink)
  for(const b of [-140,-110])rect(0,b,1200,6,ink)
  rect(0,0,1200,560,grad(0,180,'#b77257','#462d36','#21182b'))
  rect(0,0,1200,7,'#ffc892')
 })
 for(const u of [12200,13250,14162,15140,16070,17020])casaLamp(u,casaFloor(u))
 rect(12200,382,5820,500,grad(382,530,'#a2604e','#452637','#181831'))
 for(let j=0;j<4;j++)for(let k=0;k<49;k++)rect(12200+k*120+(j%2)*60,382+j*30,117,27,'#ffac7030')
 rect(12200,382,5820,5,'#ffd491')
 if(cam<11900)mineArch()
 if(cam+1440>17000&&cam<19300)fallsArt()
 if(cam+1440>18800)upperVillage()
 for(const [l,r,h] of cartCover)if(l<cam+1440&&r>cam)at((l+r)/2,h,paletasCart)
 drawStrikeWarning()
}
function fallsArt(){
 at(18400,0,()=>{
  rect(-859,-2100,1830,2482,'#070d24')
  for(let i=0;i<285;i++)dot(-848+i*653%1550,-2010+i*337%2160,1.2+.66*Math.sin(i+time),'#c9f2ff')
  for(let d of [-1,1])at(0,0,()=>{
   c.scale(d,1)
   for(let i=0;i<13;i++)for(let j=0;j<4;j++){
    const u=231+j*173+49*Math.sin(i*3+j),b=417-172*i+j*19
    if(b+jail.pan< -180||b+jail.pan>993)continue
    at(u,b,()=>{
     c.rotate(.3*Math.sin(i*13+j))
     const pal=d<0?['#1b2c49','#254060','#284a59','#363657']:['#533443','#734134','#483146','#352844']
     path('M-125 -74L-32 -132L67 -113L132 -42L113 107L-54 142L-123 45Z',pal[(j+i*i)%4],'#13192e',5)
     path('M-125 -74L-32 -132L67 -113L-42 -65L-123 45Z',d<0?'#77cbe347':'#ffad6144')
     path('M-123 45L-31 26L67 -113L41 56L-54 142Z','#0a09273d')
     for(let k=0;k<7;k++)ellipse(Math.sin(k*13+i)*83,Math.cos(k*17+j)*95,5+k*2,4+k,'#07152755')
    })
   }
  })
  for(let i=0;i<5;i++){
   let u=i%2?420:-620,b=339-i*290
   at(u,b,()=>{
    path('M-106 0H110L88 23L8 76L-81 36Z','#382a38',ink,4)
    rect(-106,-6,216,9,'#94624e')
    for(let j=-90;j<=90;j+=30)rect(j,-84,4,80,ink)
    rect(-96,-85,198,6,ink)
    if(i===1){
     path('M-140 -187L0 -268L140 -187Z','#7c4935',ink,5)
     for(let j=-120;j<=120;j+=24)path('M0 -268L'+j+' -185',null,'#bc7745',3)
     for(const d of [-1,1])rect(d*98,-188,10,185,'#502e26')
    }
   })
   halo(u,b-90,208,'#ff7c2c88');casaLamp(u,b)
  }
  casaPalm(-626,382,1.27);casaPalm(476,-247,1.65)
  gardenEdge()
  rect(-900,382,520,500,grad(382,530,'#975c4a','#452637','#181831'))
  for(let j=0;j<4;j++)for(let k=0;k<4;k++)rect(-900+k*130,382+j*30,126,27,'#ffac7030')
  rect(-900,382,520,6,'#ffd491')
  rect(-380,382,1380,500,grad(382,663,'#102894','#208dfe','#073393','#051336'))
  halo(-36,405,400,'#168bffbb')
  for(let i=0;i<5;i++){
   let u=-210+i*77
   rect(u,-1178,62,1610,grad(-1178,410,'#c8f9ff66','#83ceff21','#4cbeff88'))
   for(let k=0;k<21;k++){
    const h=(time*960+k*307+i*99)%1600
    rect(u+6+49*Math.sin(k*87)**2,-1178+h,2+k%4,Math.min(112,1600-h),'#d0fbff47')
   }
  }
  path('M-211 -1178H478V-1000L363 -1041L300 -1033L229 -1089L204 -1084L157 -1131L-202 -1140Z','#263b51',ink,5)
  for(let i=0;i<6;i++)path('M'+(158+47*i)+' -1164l36 42l19 -42Z','#507183')
  rect(-211,crest,1200,19,'#327d93')
  path('M-211 -1178H478V-1000L363 -1041L300 -1033L229 -1089L204 -1084L157 -1131L-202 -1140Z','#263b51',ink,5)
  for(let i=0;i<6;i++)path('M'+(158+47*i)+' -1164l36 42l19 -42Z','#507183')
  rect(-211,crest,1200,6,'#aeffff')
  for(let i=0;i<22;i++)ellipse(-206+i*18,crest+5,17,6+3*Math.sin(time*6+i),'#9edbed88')
  for(let j=0;j<65;j++){
   const p=(time*.67+j*.173)%1
   ellipse(-50+Math.sin(j*33)*220,429-p*96,44*p,40*p,'rgba(191,238,255,'+.33*(1-p)+')')
   ellipse(-45+Math.sin(j*44)*324,404+j*4,22+18*Math.sin(time*2+j),2,'#adfaff63')
  }
  for(const [i,l] of ledges.entries())at(l.u-18400,l.b,()=>{
   if(i===11)return
   const age=jail.cracks?.[i]||0
   if(age>1)return
   c.translate(age*3*Math.sin(time*58),0);c.scale(l.w/200,1)
   path('M-100 0H100L85 35L39 55L-12 43L-61 57L-94 30Z',l.loose?'#98533b':'#37485e',ink,5)
   path('M-96 6H97L69 20L-26 13L-69 30Z',l.loose?'#cf7b54':'#587892')
   rect(-99,0,198,6,l.loose?'#ffc780':'#adf2ee')
   if(l.loose)path('M-43 0L-25 19L-36 32L-11 44M56 0L41 21L53 47',null,ink,4)
  })
 })
}

function mineArch(){
 at(11000,642,()=>{
  // The rise starts within the timbered tunnel.
  c.transform(1,-260/1200,0,1,0,0)
  rect(0,-780,666,780,grad(-670,-5,'#171421','#483333','#241c28'))
  for(let j=0;j<6;j++)for(let k=0;k<5;k++)at(67+130*k,-66-j*113,()=>{
   path('M-66 -47L2 -74L68 -33L64 45L-16 68L-67 39Z',['#493338','#59403a','#392831'][(k+2*j)%3],ink,3)
   path('M-64 -45L2 -72L65 -33L8 -50Z','#997055')
  })
  // Meet the last flat timber at world y 120. Only the framing follows the slope.
  for(const u of [24,302,580])at(u,0,()=>{
   rect(-24,-490,48,490,ink);rect(-19,-490,36,490,'#694230')
   rect(-18,-480,6,478,'#a06a45');rect(7,-453,4,340,'#432626')
   for(const side of [-1,1])if(u+side*100>0&&u+side*100<580)at(0,0,()=>{
    c.scale(side,1)
    path('M14 -358L119 -478H76L12 -410Z','#503226',ink,5)
   })
  })
  rect(0,-522,600,56,ink);rect(0,-516,600,43,'#72462f');rect(0,-482,600,7,'#381f20')
  for(let u=24;u<580;u+=69)dot(u,-495,4,ink)
  for(const u of [163,441])at(u,-379,()=>{
   c.transform(1,260/1200,0,1,0,0)
   mineLantern(0,0,u)
  })
  path('M568 -722H846V-284H801Q792 -390 662 -390V0H568Z','#ac7658',ink,6)
  path('M596 0V-414Q780 -460 807 -270',null,'#edbb88',27)
  rect(782,-285,60,285,'#cb895e');rect(790,-277,14,271,'#ffd293')
  rect(766,-291,90,23,'#ffdf9f');rect(770,-22,84,22,'#eeb177')
  for(let j=0;j<7;j++)rect(571,-j*57-12,89,6,'#704437')
  rect(558,-427,116,26,'#ffe1a2');rect(558,-30,116,30,'#ebaf78')
 })
}
function gardenEdge(){
 // Overlapping boulders and planted terraces soften the edge of the grotto.
 for(let i=0;i<5;i++)at(-1080+i*82,382,()=>{
  const h=95+i*69
  path('M-92 0L-80 '+(-h*.56)+'L-14 '+(-h)+'L62 '+(-h*.84)+'L138 0Z','#374050',ink,4)
  path('M-80 '+(-h*.56)+'L-14 '+(-h)+'L62 '+(-h*.84)+'L-10 '+(-h*.72)+'Z','#657779')
  for(let k=0;k<7;k++)at(-10,-h+12,()=>{
   c.rotate((k-3)*.45)
   path('M0 0Q-30 -50 1 -86Q15 -54 0 0Z',k%2?'#287260':'#194a49')
  })
 })
 for(let i=0;i<14;i++)at(-859,340-i*50,()=>{
  const w=70+42*Math.sin(i*14)
  path('M70 -68L-'+w+' -23L-25 38L72 51Z',i%2?'#243346':'#344251')
 })
 casaPalm(-950,382,1.45)
}
function villageWell(){
 for(const d of [-1,1])rect(110*d-9,-272,18,256,'#633b2a')
 rect(-134,-181,268,12,'#bc8050')
 for(let i=-3;i<=3;i++)rect(i*6,-186,4,21,'#f4bd75')
 rect(0,-174,4,64,'#ebaf68')
 path('M-25 -119H27L19 -73H-19Z','#815444',ink,4)
 for(let j=0;j<3;j++)for(let i=-3;i<=3;i++)rect(i*42-20,-25-j*25,40,24,(i+j)%2?'#b87652':'#d89662')
 rect(-157,-88,314,17,'#ffd699')
 path('M-175 -248L-85 -324H85L175 -248Z','#a64938',ink,5)
 for(let i=-7;i<=7;i++)path('M'+i*22+' -249L'+i*11+' -322',null,'#df8151',7)
 rect(-177,-251,354,11,'#f49955')
 halo(0,-227,122,'#ffbd4166')
}
function marketShop(i,name){
 const tint=['#20615d','#973e46','#365084','#7f394e'][i%4]
 const roof=-399-(i*47%105)
 rect(-206,roof,412,-roof,['#de9859','#bf6951','#daae70','#ba755c'][i%4])
 rect(-206,roof,412,19,'#743735')
 for(let k=-9;k<=9;k++){
  rect(k*22-10,roof-9,21,22,'#b85836')
  dot(k*22,roof+12,10,'#8a382a');rect(k*22-7,roof-8,4,17,'#ed9b5b')
 }
 for(const d of [-1,1])at(d*84,-218,()=>{
  path('M-39 0V-105A39 39 0 0 1 39 -105V0Z',grad(-135,0,'#ffbf60','#622933','#231426'),'#ffce86',6)
  rect(-3,-138,6,123,ink)
  for(let k=-3;k<=3;k++)rect(k*17,-59,4,59,ink)
  rect(-60,-60,120,5,ink)
 })
 rect(-185,-218,370,16,'#693634');rect(-187,-218,374,4,'#ffd285')
 rect(-177,-202,354,194,'#51292a')
 rect(-167,-176,220,136,grad(-163,-45,'#5a3330','#ffb54a','#6b3528'))
 rect(64,-165,105,165,tint);rect(74,-152,84,91,'#281c2b')
 for(let j=0;j<3;j++)rect(75,-149+j*30,82,4,tint)
 dot(144,-46,5,gold)
 for(let j=0;j<2;j++){
  for(let k=0;k<5;k++)at(-143+k*42,-50-49*j,()=>{
   const col=['#bd4142','#3ca79a','#f19a41','#a44860','#47619b'][(j+i+k)%5]
   if(i%3===0){
    ellipse(0,-16,16,16,col);rect(-8,-35,16,13,col);rect(-11,-36,22,5,'#6c3431')
    rect(-15,-18,30,6,'#ffe4a0');dot(0,-15,3,tint)
   }else if(i%3===1){
    ellipse(0,-10,18,10,'#e3953c');for(let a=-1;a<=1;a++)path('M'+(a*8)+' -17l-5 10',null,'#ffdc87',3)
   }else{
    rect(-13,-17,26,16,'#8e412b')
    for(let a=-1;a<=1;a++){rect(a*8,-29,3,13,'#315441');dot(a*10,-27-a*a*5,8,col);dot(a*10,-27-a*a*5,3,gold)}
   }
  })
  rect(-169,-50-j*49,225,8,'#622f2a')
 }
 rect(-171,-295,342,58,ink);rect(-166,-290,332,48,tint)
 label(name,0,-256,26,'#ffedba','center')
 for(let k=0;k<14;k++)at(-196+k*28,-207,()=>{
  let cloth=k%2?tint:'#ffe2ac'
  rect(0,0,29,39,cloth);dot(14,38,14,cloth)
 })
}
function plazaTree(){
 path('M-23 0L-8 -166L-80 -272L0 -198L62 -317L14 -177L22 0Z','#553633',ink,5)
 for(let i=0;i<25;i++)dot(108*Math.sin(i*31),-265+82*Math.cos(i*43),57-i%4*6,['#173b39','#20564a','#255e47'][i%3])
 for(let j=0;j<3;j++)for(let k=0;k<21;k++){
  const u=k*13-130,b=-340+j*63+39*Math.sin(k*.16)
  halo(u,b,22,'#00ffb989');dot(u,b,3,'#8bffdd')
 }
 rect(-61,-55,122,55,'#9c5436');rect(-69,-62,138,16,'#eca568')
}
function upperVillage(){
 at(18800,crest,()=>{
  // Only the shallow paving layer crosses the cliff. Keep the grotto visible below.
  rect(0,-1020,5000,1020,grad(-710,0,'#090f26','#47273a','#de884a'))
  for(let i=0;i<15;i++)at(i*306,-640,()=>{
   path('M0 0Q153 126 306 0',null,ink,4)
   for(let k=0;k<15;k++){
    let t=k/15,b=252*t*(1-t)
    halo(306*t,b,22,'#ffe08566');dot(306*t,b,4,'#ffe39a')
   }
  })
  const shops=['ARTESANÍAS','PANADERÍA','FLORES','CERÁMICA','DULCERÍA','LA FLOR','EL MERCADO']
  for(const [i,u] of [240,650,1060,2760,3170,3580,3990].entries()){
   if(Math.abs(18800+u-cam-720)<1010)at(u,0,()=>marketShop(i,shops[i]))
  }
  if(cam>18550&&cam<21400)at(1910,0,()=>{
   // Recessed courtyard and bell tower.
   for(let i=-3;i<=3;i++)at(181*i,0,()=>{
    rect(-91,-310,182,310,'#ad6746')
    path('M-66 0V-132A66 66 0 0 1 66 -132V0Z',grad(-200,0,'#c67238','#371f30','#1c1426'),'#e7ac66',6)
    rect(-92,-320,184,23,'#7e3831');rect(-92,-316,184,5,'#e89a53')
    halo(0,-147,71,'#ffaf44ac');dot(0,-147,8,'#ffe087')
   })
   rect(-120,-499,240,208,'#edaa59')
   path('M-139 -495Q-126 -606 0 -615Q128 -605 139 -495Z','#b76533',ink,6)
   rect(-153,-504,306,17,'#693337')
   path('M-71 -310V-388A71 71 0 0 1 71 -388V-310Z','#361d29')
   rect(-5,-459,10,55,'#955232')
   path('M-46 -344Q-26 -366 -26 -394Q0 -430 26 -394Q26 -365 46 -344Z','#f2b644',ink,4)
   dot(0,-338,9,'#ca7c30')
   for(const d of [-1,1]){
    at(388*d,0,plazaTree);casaLamp(236*d,0)
    rect(407*d-90,-59,180,15,'#a76038');rect(407*d-90,-91,180,22,'#c5723f')
    for(const side of [-1,1])rect(407*d+side*72,-46,9,46,ink)
   }
   for(const d of [-1,1])at(d*370,-218,()=>{
    rect(-116,0,232,14,'#723f32');rect(-117,0,234,4,'#ffc177')
    for(const k of [-1,1]){
     rect(k*96,12,8,206,ink)
     path('M'+k*96+' 76l'+(-k*65)+' -62',null,ink,6)
    }
    for(let k=-5;k<=5;k++)rect(k*21,-52,4,52,ink)
    rect(-115,-54,230,5,ink)
   })
   villageWell()
  })
  for(const u of [66,867,2960,3800])casaLamp(u,0)
  for(const u of [1220,3370])casaPalm(u,0,1.08)
  path('M0 0H5000V520H880L680 316L440 165L265 124L100 146L-30 80Z',grad(0,180,'#723c37','#392035','#161324'))
  for(let i=0;i<6;i++)at(i*104,0,()=>{
   path('M-51 32L87 36L128 95L51 160L-16 115Z',i%2?'#3a3545':'#483344',ink,4)
   path('M-51 32L87 36L19 64L-16 115Z','#754743')
  })
  rect(0,0,5000,41,'#763933')
  for(let i=0;i<55;i++)rect(i*92,5,89,27,'#b66e4c')
  rect(0,0,5000,6,'#fbd28c')
  if(cam>21100)at(4430,0,bartSkull)
 })
}
function bartSkull(){
 const ivory=grad(-575,-205,'#779583','#c3c7a6','#fff3cc','#978b6b')
 const dark='#0e0a14'
 path('M-245 -890H650V0H-285L-304 -183L-276 -256L-341 -423L-266 -612Z',dark)
 for(let i=0;i<6;i++)at(195+i*43,0,()=>{
  path('M-100 0Q-135 -336 155 -365L310 -306V0Z',i%2?'#361424':'#1c101a')
 })
 halo(40,-119,284,'#ef230cd4')
 path('M-198 0Q-196 -240 9 -235Q140 -221 169 0Z',grad(-219,0,'#5b0e18','#e83a23','#59101c'))
 path('M-148 0Q-149 -193 1 -184Q77 -171 96 0Z','#2b0c16')
 for(let i=0;i<8;i++)path('M'+(-144+30*i)+' -160l8 41l-6 102',null,'#a5222266',7)
 // Far canine behind the player, near canine frames the passage.
 path('M-243 -294Q-305 -179 -262 -50Q-233 -42 -184 -258Z',ivory,ink,7)
 path('M-294 -348Q-374 -545 -218 -584Q-127 -612 -53 -564Q42 -625 174 -579Q312 -511 247 -348L194 -309L190 -220L101 -236Q-38 -272 -251 -226L-242 -303Z',ivory,ink,8)
 path('M-307 -502Q-271 -564 -177 -538L-57 -492L-113 -413Q-189 -379 -278 -411Z',dark,'#677467',8)
 path('M-36 -495Q166 -618 217 -503Q260 -410 106 -394Q10 -385 -36 -495Z',dark,'#677467',9)
 path('M-128 -345Q-76 -458 -10 -353L-20 -330L-119 -324Z',dark)
 path('M-293 -381L-241 -303L-253 -254L-222 -316L-174 -346ZM224 -380L115 -355L166 -322L173 -267L186 -327Z','#748171')
 path('M118 -592L71 -556L86 -547L49 -513M73 -555L48 -568M-234 -389L-209 -365L-221 -346',null,'#545b4d',5)
 for(let i=0;i<6;i++)at(-198+i*57,-246-14*Math.sin(i*.6),()=>{
  path('M-30 14L-25 -19Q0 -50 26 -17L29 17L7 22Z','#e5e2bd','#68655e',4)
 })
 path('M111 -272Q149 -318 205 -265Q245 -147 182 -39Q158 -21 151 -84Z',ivory,ink,7)
 path('M186 -251Q225 -188 182 -57L169 -126Z','#737867')
 rect(-278,0,850,223,grad(0,154,'#6c2921','#170e18'))
 halo(-73,0,124,'#ff4c204f')
}

function atSkull(){return !jail.inCave&&ground&&x>=22980&&y===crest}

function drawStrikeWarning(){
 const t=jail.elite
 if(!t?.alert||t.h<=0||t.state!=='aim'||t.next>.58)return
 at(t.lockX,t.lockY,()=>{
  const p=1-t.next/.58
  halo(0,-6,90+65*p,'#56bbffcc')
  rect(-65,-4,130,7,white)
  for(let i=0;i<8;i++){
   const u=(i-3.5)*21,b=(time*4+i*.41)%1
   arcLine(u,0,u+Math.sin(i*17)*19,-8-b*(30+58*p),5,i)
   dot(u,0,3+2*p,white)
  }
 })
}

const cartCover=[12680,14040,15420,16600,19590,20210,21810].map(u=>[u-84,u+84,(u<18800?382:crest)-100])
function paletasCart(){
 const teal='#168985',cream='#fff1bb',coral='#ec5150'
 ellipse(0,99,90,6,'#140d2099')
 for(const d of [-1,1])at(d*54,83,()=>{
  dot(0,0,17,ink);dot(0,0,12,cream);dot(0,0,8,teal);dot(0,0,4,ink)
 })
 path('M-79 18H-105V42',null,ink,9)
 rect(-81,7,162,72,ink);rect(-76,11,152,64,teal)
 rect(-76,15,152,51,cream)
 for(let i=-2;i<=2;i++)at(i*30,26,()=>{
  c.rotate(i*.18);c.scale(.74,.67)
  rect(-2,12,5,13,'#9c5834')
  path('M-9 15V-4Q0 -19 9 -4V15Z',[coral,teal,'#ffa738',coral,teal][i+2],ink,2)
  rect(-5,-4,3,11,white)
 })
 label('PALETAS',0,62,20,'#94273b','center')
 rect(-84,0,168,11,ink);rect(-80,3,160,5,'#9de4d8')
 rect(-3,3,6,8,ink)
}
