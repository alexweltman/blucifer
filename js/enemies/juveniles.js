// Juveniles lock their direction during the windup, leaving a window to jump.
function calfContact(t,s){
 if(t.action==='arrive')return false
 const u=(s.x-t.x)*t.dir
 return u>-71&&u<99&&s.y>= (u>21?532:555)&&s.y<=642
}
function parry(){
 ward=0;ripple=.24
 burst(x,y-85,cyan,36);burst(x,y-85,white,12)
 sound('spark');sound('thump',.85)
}
function calfDamage(t,s){
 if((s.x-t.x)*t.dir>21&&s.u*t.dir<0&&t.action!=='dazed'){
  sound('armor',.55);burst(s.x,s.y,gold,7)
  return s.d*.45
 }
 t.flinch=.18;burst(s.x,s.y,'#a91e35',14)
 return s.d
}
function calfStep(t,dt){
 t.flinch=Math.max(0,(t.flinch||0)-dt)
 if(t.h<=0){t.fall=Math.min(1,t.fall+dt*2.6);return}
 t.y=587
 const field=room===10
 if(!field&&behindShutter(t.home))return
 if(t.action==='arrive'){
  t.next-=dt
  if(t.next<=0)t.action=null
  return
 }
 if(t.rebound>0){
  t.x=clamp(t.x-t.dir*dt*t.rebound*3800,field?102:12820,field?1338:15380)
  t.rebound-=dt
 }
 const dx=x-t.x
 if(!t.action){
  if(!field&&(x<12760||x>15500||Math.abs(dx)>1040))return
  t.action='paw';t.next=1.24;t.dir=Math.sign(dx)||1
  sound('calfRush',.75)
 }
 const before=t.next
 t.next-=dt
 if(t.action==='paw'){
  for(const mark of [.84,.36])if(before>mark&&t.next<=mark){
   burst(t.x+40*t.dir,637,'#b08259',9);sound('stomp',.5)
  }
  if(t.next<=0){t.action='rush';t.speed=180;t.hit=false;t.next=2.6}
 }else if(t.action==='rush'){
  t.speed=Math.min(890,t.speed+dt*1900)
  t.x+=t.dir*t.speed*dt
  if(Math.floor(before*9)!==Math.floor(t.next*9))burst(t.x-48*t.dir,634,'#b48b65',4)
  for(const o of targets){
   if(o===t||o.kind==='calf'||o.h<=0||o.base||o.x<12700||o.x>15500)continue
   if(Math.abs(t.x+t.dir*64-o.x)<55){
    labDamage(o,220,false,true);o.collapse=0;o.dir=-t.dir
    sound('thump');burst(o.x,550,gold,12)
   }
  }
  const front=(x-t.x)*t.dir
  if(!t.hit&&front>-55&&front<112&&y>544){
   t.hit=true
   if(ward){
    parry();sound('calfStun',.78);t.action='dazed';t.next=2;t.rebound=.24
    return
   }
   else if(hurt<=0&&!knockdown){
    wound(18);knockdown=.72;knockDir=t.dir;hurt=.91;ray=null;punchTime=0
    sound('thump');burst(x,y-84,gold,11)
   }
  }
  const left=field?102:12820,right=field?1338:15380
  if(t.x<=left||t.x>=right||t.next<=0){
   t.x=clamp(t.x,left,right);t.action='dazed';t.next=1.85;sound('calfStun',.7)
   burst(t.x+t.dir*85,581,gold,20);sound('armor')
  }
 }else if(t.next<=0){
  t.action=null
 }
}
function drawCalf(t){
 if(t.action==='arrive'){
  if(room===10){
   if(t.next>.85)return
   const p=t.next/.85
   return at(-t.dir*414*p,-208*Math.sin(Math.PI*p),()=>drawCalf({...t,action:null}))
  }
  if(t.next>.35)return
  const scale=1-t.next*2
  return at(t.x,642-360*t.next,()=>{c.scale(scale,scale);c.translate(-t.x,-642);drawCalf({...t,action:null})})
 }
 const dead=t.h<=0,run=!dead&&t.action==='rush',paw=!dead&&t.action==='paw',dazed=!dead&&t.action==='dazed'
 const coat=t.flinch>.07?'#f35351':t.home===13780?'#558777':'#a97151',shadow=t.home===13780?'#315451':'#634139'
 const stride=run?time*24:0
 at(t.x,642,()=>{
  ellipse(0,-3,94,8,'#10152477')
  c.scale(t.dir,1);c.lineJoin='round'
  if(t.flinch&&!dead){
   c.translate(8*t.flinch/.18,-5);c.rotate(.09*t.flinch/.18)
  }
  if(dead)c.scale(1,1-.67*t.fall)
  function leg(u,phase,near){
   const lift=run?Math.max(0,Math.cos(stride+phase))*15:paw&&near&&u>0?Math.max(0,Math.sin((1.24-t.next)*13))*13:0
   at(u+(run?Math.sin(stride+phase)*13:-lift*.5),-lift,()=>{
    path('M-15 -47L14 -41L10 -15L16 -3Q0 3 -14 -3L-11 -19Z',near?coat:shadow,ink,4)
    for(let n=-1;n<=1;n++)ellipse(n*7+2,-6,3,4,'#ebd299')
   })
  }
  leg(-53,0,false);leg(24,3.14,false)
  c.translate(0,run?Math.sin(stride*2)*3:0)
  path('M-51 -66Q-87 -59 -115 -77Q-98 -43 -46 -37Z',shadow,ink,4)
  ellipse(-10,-54,67,40,ink);ellipse(-10,-54,63,36,coat)
  ellipse(-7,-40,48,19,'#c0ae7e')
  for(let i=0;i<6;i++)ellipse(-54+i*13,-69-10*Math.sin(i*.58),5,7,shadow)
  leg(-42,3.14,true);leg(37,0,true)
  at(51,-69+(run?14:paw?10:0)+(dazed?Math.sin(time*18)*3:0),()=>{
   c.rotate(dead?.44:run?.08:paw?.24:dazed?.29:Math.sin(time*3)*.04)
   path('M-8 29L-29 12L-20 7L-39 -14L-28 -15L-34 -37L-21 -32L-15 -50L-3 -40L11 -51L17 -35L31 -37L25 -17L35 -6Z',shadow,ink,4)
   for(let i=0;i<4;i++)dot(-19+i*10,-17-9*Math.sin(i),4,'#ebad54')
   path('M7 -14L45 -33L15 -6Z','#e1c890',ink,3)
   path('M-6 -11Q12 -26 29 -9L51 6L48 26L26 32L-5 23Z',coat,ink,4)
   path('M-7 -8L34 -32L6 -1ZM35 1L53 -13L46 7Z','#fff0c6',ink,3)
   path('M39 9L54 10L46 26L29 25Z',ink)
   dot(16,5,7,ink);if(!dead)dot(17,5,3,gold)
   rect(-16,5,12,16,gold);label(t.home===13780?'2':'3',-10,17,11,ink,'center')
  })
  if(dazed)for(let k=0;k<3;k++)dot(53+32*Math.cos(time*6+k*2.1),-126+6*Math.sin(time*6+k*2.1),4,gold)
 })
}
