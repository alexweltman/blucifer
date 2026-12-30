function drawHero(){
 if(inCasa()&&jail.climbing)return ladderPose()
 if(dodgeTime){
  const p=1-2*dodgeTime,wasDucking=duck
  if(inCasa()&&jail.wisdom){
   for(let j=0;j<12;j++)halo(x-j*rollDir*11,y-55+20*Math.sin(j+time*19),64-j*3,'#38dbff59')
  }
  duck=true
  at(x,y-60,()=>{c.rotate(rollDir*p*2*Math.PI);c.translate(-x,60-y);hero()})
  duck=wasDucking
  return
 }
 if(knockdown>0){
  const p=clamp(Math.min((.72-knockdown)/.16,knockdown/.26),0,1)
  at(x,y-36*p,()=>{c.rotate(knockDir*1.48*p);c.translate(-x,-y);hero()})
  return
 }
 if(hurt<=0){hero();return}
 let screen=c;c=sprite.getContext('2d');c.clearRect(0,0,400,400)
 at(200-x,220-y,hero)
 c.globalCompositeOperation='source-atop'
 rect(0,0,400,400,Math.floor(hurt*12)%2?'#fff4dce8':'#ff2035a8')
 c.globalCompositeOperation='source-over';c=screen;c.drawImage(sprite,x-200,y-220)
}
function draw(){
if(scene=='tunnel')return underground()
if(scene=='bolt')return descent()
if(scene==='oracle'&&!home)return gospelFrame()
if(scene!='range')return cinematic()
sky(cam)
at(-cam,0,()=>{
rect(0,642,2880,168,grad(642,790,'#49425a','#171c31','#0e1425'))
rect(0,642,2880,4,'#ef9867')
for(let j=0;j<34;j++){rect(j*90,663,60,5,'#bc805a');path('M'+j*180+' 646l-104 164',null,'#171c31',2)}
for(let b of boxes)at(b,538,()=>{
rect(0,0,124,104,ink);rect(4,5,116,92,'#53566b');rect(9,18,106,73,'#30344a')
path('M10 21L112 87M10 87L112 21',null,'#43485d',9)
rect(0,0,124,5,'#eea16b');for(let j=0;j<6;j++)at(j*19+9,6,()=>path('M0 0H11L5 10H-6Z',gold))
label('DEN',62,65,25,'#a8a2a7','center')
for(let j of [10,113])for(let k of [24,87])dot(j,k,3,ink)
})
for(let p of loot)if(p.t<=0)at(p.x,607+Math.sin(time*3+p.x)*3,()=>{
if(p.weapon){let near=p==nearby();c.shadowColor=gold;c.shadowBlur=9;at(-12,9,()=>{c.scale(.69,.69);gun(p.i)});c.shadowBlur=0
let t=(near?'[E] '+(bag.length==2?'SWAP ':'TAKE '):'')+guns[p.i][0];rect(-t.length*5-6,-52,t.length*10+12,23,ink);label(t,0,-35,16,gold,'center')}
else if(p.i==10||p.i==11){let size=p.i==10?16:25;c.translate(0,24-size);rect(-size-3,-size-3,2*size+6,2*size+6,ink);rect(-size,-size,size*2,size*2,'#fff');rect(-size,-size+size*2-4,size*2,4,'#b5bdcf');rect(-size*.7,-size*.22,size*1.4,size*.44,'#eb2939');rect(-size*.22,-size*.7,size*.44,size*1.4,'#eb2939')}
else if(p.i===12){label('FRAG',0,-23,14,gold,'center');c.scale(1.4,1.4);grenadePair()}
else{rect(-21,-4,42,29,ink);rect(-18,0,36,20,'#237384');rect(-18,0,36,3,cyan);for(let j=-7;j<=7;j+=7)rect(j,6,4,11,white);label(['9MM','5.56','12G','.308','RKT'][p.i-5],0,-11,14,cyan,'center')}
})
for(let t of targets)if(t.t<=0)at(t.x,t.y,()=>{
for(let k of [-1,1]){rect(k*39-10,-9,20,22,ink);rect(k*39-14,-14,28,5,'#9191a0');rect(k*39-7,13,14,4,live?red:cyan)}
dot(0,0,35,ink);dot(0,0,30,'#ece1c4');dot(0,0,23,'#bb303b');dot(0,0,15,white);dot(0,0,10,red)
rect(-31,-50,62,7,ink);rect(-29,-48,58*t.h/80,3,live?red:gold)})
drawHero()
drawBlasts()
for(let s of shots){
if(s.frag){at(s.x,s.y,()=>{c.rotate(s.angle);grenade(0,0)});continue}
if(s.rocket){drawRocket(s);continue}
if(s.plasma){
 at(s.x,s.y,()=>{const color=s.rifle?'#46caff':'#e697ff';c.shadowBlur=15;c.shadowColor=color;dot(0,0,7,color);dot(0,0,4,white)})
 continue
}
drawTracer(s,.022,s.enemy?7:3);dot(s.x,s.y,s.enemy?5:2,white)}
for(let p of fx){if(p.brass)drawCase(p);else if(!p.smoke)rect(p.x,p.y,4,4,p.f)}
})

rect(0,0,1440,115,grad(0,115,'#101225fa','#10122500'))
at(34,50,()=>{c.transform(1,0,-.18,1,0,0);c.font='900 39px Arial';c.fillStyle=white;c.textAlign='left';c.fillText('BLUCIFER',0,0)})
for(let j=0;j<10;j++)rect(31+j*22,62,19,9,j<hp/10?red:ink)
label('DEN  //  WEAPONS RANGE',720,38,19,white,'center')
label((live?'LIVE FIRE':'PRACTICE')+'   •   KILLS '+String(score).padStart(2,'0'),720,66,17,live?red:gold,'center')
for(let j=0;j<2;j++){let i=bag[j],f=j==slot?gold:'#b7b6cb';label((j+1)+'  '+(i==null?'EMPTY':guns[i][0]),1100,40+j*32,20,f);if(i!=null)label(j==slot&&reload?'RELOADING':mag[i]+' / '+ammo[i],1405,40+j*32,20,f,'right')}
rect(0,724,1440,86,'#0c1121');rect(0,724,1440,2,'#35394c')
label('SHIFT       × '+grenades,32,99,16,gold);at(116,93,grenadePair)
label('SPACE  Punch    U  Restart unarmed',32,125,16,white)
label('M  Sound '+(muted?'off':'on'),1406,99,16,white,'right')
let l=32
for(let [k,t] of [['A D','Move'],['W ↑','Jump'],['S','Duck'],['MOUSE','Aim / fire'],['E','Take'],['Q / WHEEL','Swap'],['R','Reload'],['F','Live fire'],['T','Reset'],['P','Pause']]){
let w=k.length*10+16;rect(l,751,w,31,'#273048');label(k,l+8,772,16,gold);label(t,l+w+8,772,16);l+=w+8+t.length*9.65+22}
at(mouse.x,mouse.y,()=>{for(let j=0;j<4;j++){c.rotate(Math.PI/2);rect(-2,6,4,12,ink);rect(-1,7,2,10,white)}dot(0,0,2,red)})
if(paused||hp<=0){rect(0,0,1440,810,'#090e20bc');label(hp<=0?'DOWN  //  T TO RESET':'PAUSED  //  CLICK TO RESUME',720,410,34,white,'center')}
}
