let pumpPending=false
let grenades,blast,throwCD,throwDir,throwX,throwY
function bounce(s,speed,wall=false){
 if(Math.abs(speed)>=35){
  const direction=wall?-Math.sign(speed):Math.sign(s.u)||1
  s.spin=direction*clamp(Math.abs(speed)*.026+Math.abs(s.u)*.009,4,21)
 }
 if(Math.abs(speed)<65||time<(s.quietUntil||0))return
 s.quietUntil=time+.055
 sound('bounce',clamp(Math.abs(speed)/500,.12,1))
}
function grenade(px,py){
 dot(px,py,10,ink);dot(px,py,8,'#91a95a')
 rect(px-7,py,14,2,'#46572d');rect(px-4,py-11,8,5,ink);dot(px,py-9,3,red)
}
function grenadePair(){
 for(let d of [-1,1])at(d*7,d*2+3,()=>{
  c.rotate(d*.32)
  dot(5,-11,5,ink);dot(5,-11,4,gold);dot(5,-11,2,ink)
  grenade(0,0)
  rect(-4,-6,2,12,'#526035');rect(2,-6,2,12,'#526035')
  path('M-5 -10H3L10 -1',null,white,2)
 })
}
function toss(){
 if(!grenades||throwCD>0||punchTime)return
 if(knockdown)return
 grenades--;throwCD=pitchLength;throwDir=aim()[0];throwX=mouse.x+cam;throwY=mouse.y-galleryPan()
 sound('load',1,'pin')
}
// Local elbow and hand positions, timed from windup through recovery.
const pitchLength=.152,releaseAt=.068,followThrough=pitchLength-releaseAt
const pitch=[[0,-8,17,20,4],[.028,-29,8,-13,-19],[.045,-12,-9,8,-34],[releaseAt,18,-14,57,-23],[.097,24,6,62,7],[pitchLength,-5,18,33,7]]
function samplePose(t,poses=pitch){
 let j=1;while(j<poses.length-1&&poses[j][0]<t)j++
 let a=poses[j-1],b=poses[j],f=clamp((t-a[0])/(b[0]-a[0]),0,1)
 return a.slice(1).map((v,k)=>{
  let w=b[k+1],p=poses[Math.max(0,j-2)][k+1],q=poses[Math.min(poses.length-1,j+1)][k+1]
  return v+(w-v)*f*f*(3-2*f)+.5*f*(1-f)*((w-p)*(1-f)-(q-v)*f)
 })
}
function launch(){
 let [,,hx,hy]=samplePose(releaseAt),sx=clamp(x+throwDir*(hx+(duck?7:0)),5,worldWidth()-5),sy=y-(duck?51:111)+hy
 let dx=throwX-sx,dy=throwY-sy,t=clamp(Math.abs(dx)/690,.52,1.08)
 let u=clamp(dx/t,-800,800),speedY=clamp(dy/t-600*t,-915,260)
 // Low, close aim drives the grenade into the ground at throwing speed.
 if(dy>0&&Math.abs(throwX-x)<360&&throwY>=y-62){
  let distance=Math.hypot(dx,dy)
  u=690*dx/distance;speedY=690*dy/distance
 }
 shots.push({frag:true,angle:0,spin:0,x:sx,y:sy,u,v:speedY,life:1.45})
}
