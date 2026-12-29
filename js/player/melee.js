let punchTime,punchDir,punchAngle,struck,hitStop
const swingLength=.17
// Elbow, knuckles, and forward weight shift during the hook.
const hook=[[0,-13,21,20,-8,0],[.024,-38,2,-15,-26,-5],[.046,-9,-32,35,-43,3],[.067,26,-20,75,-3,12],[.088,31,5,66,24,14],[.115,13,22,39,31,8],[swingLength,-13,21,20,-8,0]]
function punch(){
 if(knockdown)return
 if(punchTime||throwCD)return
 ;[punchDir,punchAngle]=aim()
 punchAngle=clamp(punchAngle,-1.24,.95)
 punchTime=swingLength;struck=new Set();flash=0;sound('swing')
}
function fist(t=swingLength-punchTime){
 let [ex,ey,hx,hy,lean]=samplePose(t,hook)
 let a=punchAngle*clamp(Math.min(t/.048,(swingLength-t)/.07),0,1),cs=Math.cos(a),sn=Math.sin(a)
 return [hx*cs-hy*sn,hx*sn+hy*cs,ex*cs-ey*sn,ex*sn+ey*cs,lean]
}
function strike(dt){
 punchTime=Math.max(0,punchTime-dt)
 let elapsed=swingLength-punchTime
 if(elapsed<.049||elapsed>.097)return
 let [hx,hy,,,lean]=fist(),px=x+punchDir*(hx+lean+(duck?7:0)),py=y-(duck?51:111)+hy
 if(bagZone()&&belt.done)strikeCarousel(px,py)
 if(upstairs||route==='tracks'||route==='below')for(let p of supplies){
  if(!p.open&&y>footing()-92&&(Math.abs(x-p.x)<65||Math.abs(px-p.x)<69&&Math.abs(x-p.x)<146&&py>footing()-149&&py<footing()+29)){
   p.open=time;burst(p.x,footing()-66,cyan,16);sound('rack');hitStop=.02
  }
 }
 for(let t of targets){
  if(t.boss){if(!struck.has(t)&&headHit(t,px,py,15)){struck.add(t);damage(t,80);sound("thump")}continue}
  if(t.t>0||struck.has(t)||(t.kind==="calf"?!calfContact(t,{x:px,y:py}):t.guard?Math.abs(t.x-px)>47||py<t.y-70||py>t.y+111:Math.hypot(t.x-px,t.y-py)>51))continue
  if(coverParts().some(([l,r,h])=>Math.min(py,t.y)>h&&Math.max(x,t.x)>l&&Math.min(x,t.x)<r))continue
  hitStop=.029;struck.add(t);damage(t,80);burst(px,py,gold,18);sound('thump')
 }
}
let blessing=false,prayer=false,charge=0,ray=null
