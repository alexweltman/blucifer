function routeArt(){
 if(route==='stairs')stairs()
 if(route==='station')platformView()
 if(route==='ride'||route==='stop'&&tramWalk<1.35){
  const shake=route==='ride'?Math.max(0,1-Math.abs(elapsed-tramStop)*3):0
  at(0,shake*6*Math.sin(elapsed*91),interior)
 }
 if(route==='tracks'||route==='stop'&&tramWalk>=1.35)at(cam,0,wreck)
 if(route==='below')facilityArt()
}
function descent(){
 let p=clamp((clock-2.09)/(endPan-2.09),0,1)
 let offset=Math.round(depth*p*p*(3-2*p))
 at(0,-offset,()=>{
 if(offset<810){
  if(panelReady(18))airportStrike();else{cinematic();lightning()}
 }
 if(offset<depth){
 if(panelReady(18)){
  c.save();c.beginPath();c.rect(0,740,1440,490);c.clip();fault();c.restore()
  rect(0,640,1440,168,grad(640,808,'#130e1800','#130e18','#130e1800'))
 }else fault()
 }
 if(offset+810>depth)at(0,depth,()=>underground(false))
 })
 gospelTitle()
}
function tomb(){
 rect(0,0,1440,810,'#151529')
 for(let row=0;row<10;row++)for(let col=-1;col<11;col++){
 let n=Math.abs(row*11+col*7)
 at(col*148+row%2*73,row*66,()=>{
 path('M3 1H138L146 9V58L138 64H8L1 57V6Z',['#39344a','#40394d','#373349','#312e43','#373147'][n%5])
 path('M4 2H137L145 9H10L4 36Z','#56495b')
 if(n%4==0)path('M63 1L81 22L68 24L98 53L78 27L89 23Z','#211f32')
 })
 }
 for(let cx of [210,720,1230])at(cx,350,()=>{
 c.scale(cx===720?1:.66,1)
 path('M-237 292V0A237 237 0 0 1 237 0V292Z',grad(-230,300,'#111327','#302939','#161629'))
 for(let j=0;j<17;j++)at(0,0,()=>{
 c.rotate((j+.5)*Math.PI/17-Math.PI/2)
 path('M-25 -300H25L19 -238H-19Z',j==8?'#857075':j%3?'#54485b':'#615468',ink,3)
 path('M-19 -239L-25 -296L-13 -287L-12 -247H17L19 -239Z','#938083')
 })
 for(let d of [-1,1])at(268*d,0,()=>{
 for(let j=0;j<5;j++){rect(-31,j*59,62,56,'#514656');rect(-28,j*59,10,56,'#776477');rect(17,j*59,13,56,'#322e41')}
 for(let j of [-8,264]){rect(-49,j,98,30,'#302739');rect(-44,j+2,88,8,'#9d806e')}
 })
 })
 at(720,142,()=>{c.scale(.8,.8);lancet()})
 rect(0,642,1440,168,grad(642,810,'#514356','#141628'))
 for(let j=0;j<14;j++)path('M'+j*120+' 642l'+(j-6)*25+' 168',null,ink,4)
 rect(0,641,1440,4,'#a37b6c');rect(0,699,1440,5,'#251f33')
 age()
 for(let sx of [452,988])at(sx,392,()=>{
 let glow=c.createRadialGradient(0,-40,3,0,-40,255)
 glow.addColorStop(0,'#ff9d46a6');glow.addColorStop(1,'#fe6c1b00');rect(-260,-300,520,520,glow)
 c.scale(.63,.63)
 path('M-27 -9L0 -23L27 -9V73L0 95L-27 73Z','#312435',ink,5)
 for(let d of [-1,1]){dot(d*18,62,4,'#bd8859');path('M0 69L'+d*21+' 19',null,'#92614d',7)}
 rect(-7,6,14,69,ink);path('M-33 0H33L16 24H-16Z','#7c4538',ink,4)
 let f=Math.sin(time*9+sx)*9
 path('M-22 0Q-36 -24 -15 -53L-11 -31L'+f+' -83Q37 -22 21 0Z','#ff703b')
 path('M-13 0L-4 -45L8 -18L16 -28L11 0Z','#ffda70')
 for(let j=0;j<9;j++)dot(Math.sin(time*2+j*43)*23,-30-(time*52+j*29)%111,1.8,gold)
 })
 for(let i=0;i<145;i++)dot(45+i*251%1330+Math.sin(i+time)*12,630-(time*12+i*71)%510,1.4,'#ffca7866')
}
function breach(){
 at(1570,0,()=>{
 path('M-110 641V322L97 289L56 355L19 372L-13 414L-25 463L-6 501L-15 564L33 630L41 641Z','#111324')
 path('M-99 635L-91 432L-45 397L-69 456L-48 532L-66 598L-2 640Z','#242236')
 // Broken facing stones and exposed masonry above the opening.
 path('M-136 0H112V280L88 296L95 331L40 329L14 379L-27 365L-48 400L-107 418L-135 483Z','#211d30',ink,6)
 for(let j=0;j<6;j++)for(let k=0;k<3;k++){
 if(j==5&&k==2)continue
 at(-132+k*81+(j%2)*9,j*58,()=>{
 path('M1 1H74L79 12L73 54H3Z',['#645565','#4d4559','#585061'][(j+k)%3],ink,2)
 path('M2 2H74L62 9H11L4 40Z','#85737a')
 if((j+k)%3==1)path('M23 1L45 26L33 33L63 52L40 32L53 26Z','#262233')
 })
 }
 path('M-135 346H-52L-64 383L-113 392L-135 475Z','#665569',ink,4)
 path('M-45 351L7 350L-9 378L-47 369Z','#756474',ink,3)
 path('M-128 642V416L-94 402L-84 454L-109 484L-92 512L-107 553L-57 591L-25 642Z','#373043',ink,4)
 path('M-123 419L-96 409L-89 449L-117 474Z M-111 558L-73 589L-98 598Z','#756779')
 for(let j=0;j<19;j++)at(-159+j*16,642-((j*11)%3)*3,()=>{
 c.scale(.4+(j*13%10)/10,.3+Math.sin(j*8)**2*(j<8?1.4:.7))
 path('M-20 0L-15 -19L4 -31L22 -26L32 0Z','#4e4758',ink,3)
 path('M-15 -19L4 -31L22 -26L8 -15Z','#91818a')
 })
 })
}
function checkpoint(){
 industrial(true)
 at(705,371,()=>{
 rect(-179,-138,358,272,ink);rect(-171,-131,342,256,'#414256')
 for(let j=0;j<12;j++){rect(-156,-116+j*19,312,14,ink);rect(-156,-116+j*19,312,4,'#67667c')}
 rect(-8,-125,16,246,'#303348')
 rect(-61,-157,122,13,'#ff6649');rect(-58,-155,116,5,'#ffc495')
 })
}
function watch(t,dt){
 if(t.facility)return agentStep(t,dt)
 if(t.h<=0){if(t.rear)t.y=Math.min(534,t.y+dt*480);t.fall=Math.min(1,t.fall+dt*(t.collapse===1?1/staggerDuration:3.8));return}
 t.stun=Math.max(0,t.stun-dt);t.flash=Math.max(0,t.flash-dt)
 let dx=x-t.x
 if(t.solo&&x<3010)return
 if(resting()){t.alert=false;t.next=.35;t.stride=0;return}
 if(t.mark&&Math.abs(t.mark-t.x)>.01){
  let advance=clamp(t.mark-t.x,-208*dt,208*dt)
  t.x+=advance;t.dir=Math.sign(advance);t.stride=Math.sin(time*17+t.mark)*11
  t.a=0;t.alert=true;return
 }
 if(t.rear&&(dx>320||t.vault)&&!t.stun){
  t.x+=dt*(t.x<cam+65?460:222);dx=x-t.x
  t.stride=Math.sin(time*17)*11
  t.vault=false;t.y=534
  for(let b of boxes){
   let d=Math.abs(t.x-b-62)
   if(d<164){t.vault=true;t.y=534-125*Math.min(1,(164-d)/80)}
  }
 }else t.stride=0
 if(Math.abs(dx)>1270||t.x<cam+12||t.x>cam+1428){t.alert=false;t.next=.31;return}
 t.alert=true;t.dir=dx<0?-1:1
 t.a=Math.atan2(y-108-t.y,Math.abs(dx))
 if((t.stun&&t.kind!=='swat')|| (t.next-=dt)>0)return
 let u=t.dir*Math.cos(t.a),v=Math.sin(t.a)
 shots.push({x:t.x+u*42,y:t.y+v*42,u:u*590,v:v*590,enemy:true})
 if(t.kind==='swat'){t.burst=(t.burst+1)%3;t.next=t.burst ? .14 : 1.32}
 else t.next=t.kind==='tsa'?1.25:.83
 sound(enemyWeapon(t))
 t.flash=.085
}
