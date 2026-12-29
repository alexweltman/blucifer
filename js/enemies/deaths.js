// Local coordinates at the feet, positive X faces the enemy's aim.
function staggerFall(f,hip,depth,compression=0){
 function ease(a,b){
  const u=clamp((f-a)/(b-a),0,1)
  return u*u*(3-2*u)
 }
 const back=ease(0,.33),catchUp=ease(.21,.46)
 const buckle=ease(.35,.86),drop=clamp((f-.34)/.57,0,1)
 const pitch=-.23*ease(0,.14)*(1-ease(.14,.46))+Math.PI/2*drop**1.65
 const rebound=Math.sin(Math.PI*clamp((f-.91)/.09,0,1))
 const pelvis=-28*back+29*buckle
 const height=hip-8*back-(hip-depth-8)*buckle+3*rebound
 for(const k of [-1,1]){
  const step=k<0?back:catchUp
  const foot=16*k-28*step-(k<0?24:40)*buckle
  const lift=11*Math.sin(Math.PI*step)
  const knee=(pelvis+foot)/2+8+12*back-16*buckle
  const leg='M'+(pelvis+k*9)+' '+(-height)+'L'+knee+' '+(-height*.5-lift-3)+'L'+foot+' '+(-9-lift)
  path(leg,null,ink,23);path(leg,null,'#34374c',16)
  rect(foot-10,-13-lift,30,13,ink)
 }
 c.translate(pelvis,-height);c.rotate(pitch-.045*rebound)
 c.scale(1-compression*ease(.77,.91),1);c.translate(0,hip)
}
function fallen(t){
 let b=t.boss?1.6:1,w=t.boss?94:t.kind==='royal'?49:40
 let f=t.fall
 c.translate(t.x,642);c.scale(t.dir,1)
 c.beginPath();c.rect(-500,-720,1000,720);c.clip()
 if(t.h<=0){
  if(t.collapse===1){
   c.translate(0,(t.y-642+108+(t.base?642-t.base:0))*(1-f))
   staggerFall(f,79,35,.26)
   c.translate(0,-108)
   return
  }
  let p=f*(2-f)
  c.translate(0,-w*b*p+(t.y-642+108*b+(t.base?642-t.base:0))*(1-p))
  const fold=t.collapse===2?Math.sin(p*Math.PI):0
  c.scale(1,1-.38*p-.32*fold)
  c.rotate(-Math.PI*.5*(t.collapse===2?p*p:p))
  c.translate(0,-108*b)
 }else c.translate(0,t.y-642)
}
