let tramWalk=0,alarmWait=0
let knockdown=0,knockDir=1
let dodgeTime=0,rollCooldown=0,rollDir=1
function reset(unarmed=false,range=false){
 dodgeTime=rollCooldown=0
 knockdown=0
 tramWalk=0
 blessing=prayer=false;charge=0;ray=null
punchTime=hitStop=0;
release();pickupUntil=0;grenades=5;throwCD=0;blast=[];x=310;y=floor;cam=v=vy=walk=slot=cd=reload=hurt=score=jump=flash=0;ground=true;duck=false;hp=100;bag=unarmed?[]:[0];resetThunder();ammo=[90,120,36,40,8,0,0,0];mag=guns.map(g=>g[1]);shots=[];fx=[]
// Range weapon IDs 5 and 6 overlap with conventional ammo IDs.
loot=[[120,4],[420,1],[740,5],[970,6],[1330,2],[1640,3]].map(([x,i])=>({x,i,t:0,weapon:true}))
loot.push(...[[220,6],[1460,7],[2010,5],[1530,8],[2110,6],[2630,7],[850,10],[2540,11],[2200,10],[2750,11],[1950,9],[1060,12],[2300,12]].map(([x,i])=>({x,i,t:0})))
if(range){ammo[5]=guns[5][1]*6;ammo[6]=guns[6][1]*6}
if(unarmed)loot.push({x:44,i:0,t:0,weapon:true})
targets=[[850,497],[1280,341],[1560,487],[2010,384],[2250,510],[2710,455]].map(([x,y])=>({x,y,h:80,t:0,next:2}))
}
reset()
function aim(){let dx=mouse.x+cam-x,dy=mouse.y-galleryPan()-y+(duck?49:111);return [dx<0?-1:1,Math.atan2(dy,Math.abs(dx))]}
function horseFace(blue,light,dark){
path('M11 -34Q-22 -47 -32 -25L-43 -11L-34 -13L-52 8L-40 4L-53 23L-31 17L-39 25L-16 20L-7 -9Z','#0a1024',ink,3)
path('M-8 -30L-29 -19L-21 -20L-42 9L-25 -1L-31 11L-9 -6Z','#303254')
path('M-16 10L-19 -14L-13 -32L-17 -51L-3 -39L8 -35L15 -49L18 -30L25 -21L26 -14L45 1L43 11L35 15L10 5L0 9L-5 19Z',blue,ink,4)
path('M-16 -16L-8 -26L-7 -8L6 2L-5 15L-15 9ZM14 -11L35 5L12 -1Z',dark)
path('M-4 -33L16 -29L24 -17L13 -22L4 -20ZM25 -12L42 2L32 0Z',light)
path('M-13 -34L-3 -43L20 -36L31 -25L14 -29L19 -24L0 -28L-11 -19Z',ink)
path('M6 -19L23 -14L12 -10Z',ink,ink,4);c.shadowColor='red';c.shadowBlur=10;path('M6 -19L23 -14L12 -12Z','#ff1722','red');dot(15,-15,2,'#fff3aa');c.shadowBlur=0
dot(38,4,3,ink);path('M21 5L41 11',null,ink,2)
}
function hero(pose){
if(lowPassage())return crawlPose()
let [dir,a]=aim(),i=bag[slot],blue='#197ad6',light='#56c6ff',dark='#153b91'
if(capturing()){dir=1;a=.36;i=null}
if(route==='stop'&&tramWalk){dir=1;a=.3}
if(ray){dir=ray.dir;a=.72-ray.lean}
if(punchTime){dir=punchDir;a=duck?.24:.55}
if(throwCD>0){dir=throwDir;a=duck?.17:.39}
at(x,y,()=>{
c.scale(dir,1);c.lineJoin='round'
let stride=ground?Math.sin(walk)*Math.min(1,Math.abs(v)/230):.77
for(let k of [-1,1])at(0,duck?-35:-69,()=>{
let foot=k*(23+stride*25),lift=ground?Math.max(0,k*Math.cos(walk)*Math.min(1,Math.abs(v)/220)*21):k==1?20:3
if(pose){
 c.rotate(-1.44*(pose.fold-pose.lean))
 lift+=pose.tuck*(k===1?36:15)
 foot+=pose.tuck*k*16
}
let knee=duck?k*28+16:foot*.65+10,b=duck?35:69
if(pose)knee+=pose.tuck*18
let d='M'+k*9+' 0L'+knee+' '+(b*.47-lift*.6)+'L'+foot+' '+(b-11-lift)
path(d,null,ink,30);path(d,null,k==1?'#34394a':'#222737',23);path(d,null,'#46485a',5)
rect(knee-15,b*.47-lift*.6-11,25,15,ink);rect(knee-13,b*.47-lift*.6-9,21,4,'#5d5966')
at(foot,b-lift,()=>{path('M-14 -24H10L12 -12L23 -7V0H-14Z','#0a1020');rect(-12,-5,33,2,'#504454');for(let j=0;j<3;j++)rect(-4,-21+j*4,13,2,'#666276')})
})
if(ray){let pivot=duck?-26:-76;c.translate(0,pivot);c.rotate(ray.lean);c.translate(0,-pivot)}
if(punchTime)c.translate(fist()[4],0)
at(0,duck?-49:-111,()=>{
if(duck){c.translate(5,1);c.transform(1,0,-.19,.66,0,0)}
path('M-25 -16L-7 -30L15 -25L28 -6L20 37H-23L-31 2Z',blue,ink,4)
path('M-21 -19L-13 -23Q5 4 16 -19L23 -15Q18 -4 31 4L21 33L-22 36L-28 7Z','#fff6dc',ink,3)
path('M-26 5L4 20L-10 20L19 29L-21 34Z','#adb1c8')
rect(-24,31,47,12,ink);rect(4,33,13,7,'#9a8790')
at(0,-25,()=>{
if(pose)c.rotate(.32*pose.lean+.16*pose.tuck)
if(ray)c.rotate(ray.tilt)
horseFace(blue,light,dark)
})
})
c.translate(...shoulder());let angle=a
let reach=i?61:39,ex=Math.cos(angle)*reach,ey=Math.sin(angle)*reach
function arm(d){path(d,null,ink,24);path(d,null,dark,19);path(d,null,blue,14)}
if(capturing()){
 const z=targets[0].capture
 arm(z>=1.85&&z<2.92?'M-12 -9L21 18L30 -17':'M-12 -9L-6 22L9 49')
 return
}
if(dodgeTime){arm('M-12 -9Q12 25 30 -3');return}
if(reload&&i!=null&&!throwCD&&!punchTime&&!ray)return reloadPose(i,a,arm,blue,light)
if(i==null){
 arm('M16 1L32 15L42 -9');dot(42,-9,13,ink);dot(42,-9,10,blue);rect(36,-16,12,4,light)
}else{
if(punchTime||throwCD){ex=36*Math.cos(angle)-8*Math.sin(angle);ey=36*Math.sin(angle)+8*Math.cos(angle)}
arm('M16 1L'+(duck?'30 10':'26 22')+'L'+ex+' '+ey)
at(0,0,()=>{c.rotate(angle);c.translate(gripX(),gripDown);gun(i)
if(i&&!throwCD&&!punchTime){rect(17,-5,14,11,blue);for(let j=0;j<3;j++)rect(18+4*j,-5,2,7,light)}
if(flash>.45)at(barrelLength[i],boreY,()=>path('M0 0L14 -12L10 -4L39 0L11 5L16 13Z',white,gold,3))})
if(punchTime||throwCD)dot(ex,ey,9,blue)
}
let tx=Math.cos(angle)*36-Math.sin(angle)*8,ty=Math.sin(angle)*36+Math.cos(angle)*8
let elbow=duck?10:22
let joint=-12
if(punchTime||(!throwCD&&i==null)){
 if(punchTime){
  ;[tx,ty,joint,elbow]=fist()
  let t=swingLength-punchTime
  if(t>.035&&t<.115){
   let trail=''
   for(let j=0;j<=8;j++){
    let [u,v,,,lean]=fist(Math.max(0,t-.042+j*.00525))
    trail+=(j?'L':'M')+(u+lean-fist()[4])+' '+v
   }
   path(trail,null,'#94eaff77',19);path(trail,null,'#fff7dedd',4)
  }
 }else{tx=20;ty=-8}
 angle=punchTime?Math.atan2(ty-elbow,tx-joint):0
 arm('M-14 0L'+joint+' '+elbow+'L'+tx+' '+ty)
}else if(throwCD>0){
 ;[joint,elbow,tx,ty]=samplePose(pitchLength-throwCD)
 arm('M-14 0L'+joint+' '+elbow+'L'+tx+' '+ty)
 if(throwCD>followThrough)grenade(tx,ty)
 angle=Math.atan2(ty-elbow,tx-joint)
}else arm('M-14 0Q-22 '+elbow+' -5 '+elbow+'L'+tx+' '+ty)
path('M-30 0Q-29 -18 -12 -15Q3 -12 0 4L-8 9L-14 6L-19 14L-30 11Z',blue,ink,2)
path('M-28 0Q-23 -17 -10 -11L-4 -5L-17 -7Z',light)
path('M'+joint+' '+(elbow-4)+'L'+(tx-4)+' '+(ty-4),null,light,4)
at(tx,ty,()=>{c.rotate(angle);if(punchTime||(!throwCD&&i==null)){
 rect(-17,-10,8,20,ink);rect(-14,-10,3,20,gold)
 dot(1,0,15,ink);dot(1,0,12,blue)
 for(let j=0;j<4;j++)rect(1,-10+j*5,10,4,light)
 dot(-4,5,5,blue);return}
if(throwCD>followThrough)c.translate(-10,0);rect(-6,-9,14,17,blue);for(let j=0;j<4;j++)rect(0,-8+j*4,10,2,light)})
})
}
