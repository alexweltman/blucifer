function wardRadius(){return 112+ripple*56}
function deflect(s,dt){
 if(!ward||route!=='below'||room<8||!s.enemy||s.spent||s.wave)return false
 // Sweep the entire step so fast sniper rounds cannot skip the rim.
 const dx=s.x-x,dy=s.y-y+85,r=wardRadius()
 const speed2=s.u*s.u+s.v*s.v,approach=dx*s.u+dy*s.v
 const outside=dx*dx+dy*dy-r*r,disc=approach*approach-speed2*outside
 if(!speed2||disc<0)return false
 const hit=outside<=0?0:(-approach-Math.sqrt(disc))/speed2
 if(hit<0||hit>dt)return false
 const hx=dx+s.u*hit,hy=dy+s.v*hit,len=Math.hypot(hx,hy)
 const nx=len?hx/len:-s.u/Math.sqrt(speed2),ny=len?hy/len:-s.v/Math.sqrt(speed2)
 const normal=Math.min(0,s.u*nx+s.v*ny)
 s.u-=2*normal*nx;s.v-=2*normal*ny
 s.x=x+r*nx;s.y=y-85+r*ny
 s.deflected=.46;ripple=.24
 sound('spark')
 for(let j=0;j<15;j++){
  const a=Math.atan2(ny,nx)+(Math.random()-.5)*3.2,speed=160+Math.random()*480
  fx.push({x:s.x,y:s.y,u:speed*Math.cos(a),v:speed*Math.sin(a),spark:true,
   t:.07+.18*Math.random(),f:j%3===0?white:j%3===1?gold:'#ff641e'})
 }
 return true
}
function drawWard(){
 at(x,y-85,()=>{
  c.globalAlpha=ward<.12?.65:.96
  const radius=wardRadius()
  dot(0,0,radius,'#ff70251c')
  c.shadowColor='#ff4212';c.shadowBlur=15
  c.beginPath();c.arc(0,0,radius,0,7);c.strokeStyle=ripple?white:'#ff8834';c.lineWidth=4;c.stroke()
  for(let i=0;i<20;i++)at(0,0,()=>{
   c.rotate(i*Math.PI/10+time*.65);c.translate(0,-radius)
   path(i%2?'M-6 11L0 24L6 11M0 9V28':'M-6 17H6M0 10L5 22H-5Z',null,gold,2)
   if(i%3===0)path('M-9 0Q-6 -12 3 '+(-20-10*Math.sin(time*8+i))+'L8 0Z','#ff691a')
  })
 })
}
