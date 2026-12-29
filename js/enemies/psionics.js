// The far shoulder reaches above the sphere. The near elbow swings across the ribs.
function cupPower(t,big,charge,push){
 const set=push?clamp(t.push/.17,0,1):clamp(charge*4,0,1)
 const reach=push?clamp(t.push/.34,0,1):clamp((charge-.83)/.17,0,1)**2
 const pull=push?0:Math.sin(charge*Math.PI)
 const cx=big?78-15*pull+20*reach:60-12*pull+16*reach
 const cy=big?9:0
 const radius=big?19:15
 c.save();c.lineJoin=c.lineCap='round'
 function arm(far){
  const sign=far?-1:1
  const sx=far?(big?29:12):(big?-32:-12)
  const sy=big?-23:-10
  const hx=sx*(1-set)+(cx-4)*set
  const hy=(big?75:58)*(1-set)+(cy+sign*(radius+(big?10:6)))*set
  const ex=sx+(far?1:-1)*(big?19:10)+(far?8:big?64:32)*set+reach*14
  const ey=(big?29:19)*(1-set)+(cy+sign*(big?32:23))*set
  const line='M'+sx+' '+sy+'Q'+(sx+(far?8:0))+' '+(ey-4)+' '+ex+' '+ey+'L'+hx+' '+hy
  const color=big?(far?'#573325':'#925332'):(far?'#838fa6':'#b8c3d5')
  path(line,null,ink,big?31:14);path(line,null,color,big?24:9)
  if(big){
   dot(sx,sy,18,ink);dot(sx,sy,15,color)
   at((hx+ex)*.5,(hy+ey)*.5,()=>{c.rotate(Math.atan2(hy-ey,hx-ex));rect(-7,-15,14,30,'#233248');rect(-5,-13,3,26,'#ef9967')})
  }
  at(hx,hy,()=>{
   c.rotate((1-set)*Math.PI*.5)
   c.scale(big?1.3:1,sign)
   ellipse(0,0,10,6,ink);ellipse(0,0,8,4,color)
   for(let j=0;j<3;j++)path('M'+(j*4-2)+' 1l7 -2 4 -5',null,big?'#ffe2b4':'#e2e4fd',2.6)
  })
 }
 arm(true)
 if(big){
  path('M-46 -36L8 -52L31 -30L21 28L-20 42Z','#673a29',ink,3)
  path('M4 -34L23 -28L29 15L9 19Z','#24303e',ink,3)
  path('M15 -24L19 9',null,'#ff9861',5)
 }else{
  path('M-16 -18L11 -19L16 -3L7 22H-10Z','#a3adc4',ink,3)
  for(let i=0;i<3;i++)rect(1,2+i*6,9,2,'#626e82')
 }
 arm(false)
 if(charge>.12)at(cx,cy,()=>voidBall(radius*clamp((charge-.12)/.66,0,1)))
 c.restore()
}
function turnedHead(){
 path('M-31 -23Q-27 -53 9 -46Q38 -42 32 -13L34 1L27 4L23 15Q18 24 5 15Q-31 1 -31 -23Z','#a4b0c6',ink,3)
 path('M-27 -24Q-20 -51 12 -42Q-11 -39 -20 -19Z','#e0edf4')
 path('M-1 -18Q23 -22 23 0Q6 -1 -1 -18Z',ink)
 dot(13,-13,2,cyan);path('M15 8L26 7',null,ink,2)
}
function psychic(t){
 const charge=t.alert&&t.h>0?clamp(1-t.next/.84,0,1):0
 const push=t.h>0&&t.push>0?t.push:0
 if(!charge&&!push){greyBody();return}
 greyBody(true);cupPower(t,false,charge,push)
 at(4,-40,turnedHead)
}
function spinningBear(t){
 const angle=spinAngle(t),front=Math.cos(angle),turn=Math.sin(angle)
 const width=43+18*Math.abs(front)
 function arm(side){
  const depth=-side*turn
  const scale=1+.17*depth
  at(36*side*front,-24+6*depth,()=>{
   c.scale(side*scale,scale);c.lineJoin=c.lineCap='round'
   let a=front*92,b=front*49
   let limb='M0 0L'+b+' 29L'+a+' 49'
   path(limb,null,ink,42);path(limb,null,depth>0?'#985f40':'#523328',35)
   ellipse(a*.83,42,18,21,'#293341')
   dot(a,49,17,'#79452d')
   for(let i=-1;i<=1;i++)path('M'+a+' '+(49+i*8)+'l'+(front*38+5)+' '+(i*7+4)+'l'+(-front*36)+' 4Z','#ffe3ad',ink,1)
  })
 }
 const near=turn>0?-1:1
 arm(-near)
 for(let d of [-1,1])at(d*28*front,0,()=>{
  const step=d*turn,foot=step*41
  path('M0 23L'+(foot*.5)+' 65L'+foot+' '+(92-Math.max(0,step)*21),null,ink,34)
  path('M0 23L'+(foot*.5)+' 65L'+foot+' '+(92-Math.max(0,step)*21),null,'#513544',26)
 })
 ellipse(0,-6,width+4,68,ink);ellipse(0,-6,width,65,'#754129')
 for(let k=-2;k<=2;k++)at(k*width*.33,-43,()=>path('M-15 0L0 -17L18 3L9 0L0 17Z','#995930'))
 if(front>0)at(turn*39,0,()=>{c.scale(front,1);rect(-18,-26,36,59,ink);rect(-6,-21,12,48,'#ff8956')})
 else for(let j=0;j<5;j++)rect(-turn*31-10,-34+j*16,20,12,'#46343b')
 at(turn*6,-57,()=>{
  c.scale(.63,.63)
  if(front>.75)greyHead()
  else{
   ellipse(0,-16,34,35,ink);ellipse(0,-16,31,32,'#9ba8bd')
   if(front>-.32){ellipse(turn*22,-16,8,11,ink);dot(turn*24,-19,2,white)}
  }
 })
 arm(near)
 for(let j=0;j<3;j++){
  c.beginPath();c.ellipse(0,22+j*7,145,17,0,angle+j*.52,angle+j*.52+3.7)
  c.strokeStyle=j===1?'#fff6e1':'#ff995e';c.lineWidth=2;c.stroke()
 }
}
const staggerDuration=.82
