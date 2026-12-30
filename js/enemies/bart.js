function boneLeg(x1,y1,x2,y2,w){
 const line='M'+x1+' '+y1+'L'+x2+' '+y2
 path(line,null,ink,w+7);path(line,null,'#cdbb96',w)
 for(const [u,b] of [[x1,y1],[x2,y2]])dot(u,b,w*.66,'#e4cea2')
}
function skullFace(lit,jaw){
 path('M-34 -7Q-39 -51 0 -51Q42 -47 35 -6L30 10L17 15V26H-17V13L-32 8Z','#e8d7b8',ink,5)
 for(let d of [-1,1]){
  ellipse(d*15,-9,12,14,ink)
  if(lit){halo(d*15,-10,36,'#ff2819c4');dot(d*15,-8,5,'#ff7b32')}
 }
 path('M-5 7L0 -3L6 7Z',ink)
 rect(-16,21,33,8+jaw,ink);rect(-14,23+jaw,29,7,'#d0ad83')
 for(let i=-2;i<=2;i++)rect(i*6,15,2,15+jaw,ink)
}
function outlaw(jaw,live){
 path('M-66 -103L-89 -35L-62 -41L-66 14H65L71 -103Z','#242136',ink,8)
 path('M-44 -128L46 -128L103 -52L57 -67L50 -38L20 -47L-41 -19L-93 -48Z',live?'#a63026':'#734739',ink,6)
 path('M-77 -63L-38 -45L24 -69L76 -65',null,'#ed9739',8)
 for(let i=-2;i<=2;i++)rect(i*21,-39,10,20,'#723332')
 rect(-55,-17,110,14,ink);rect(-14,-20,28,21,gold)
 at(1,-133,()=>{
  skullFace(live,6+6*jaw)
  path('M-53 -31L-39 -86L-11 -76L31 -89L49 -30Z','#3c2430',ink,7)
  rect(-45,-49,89,14,'#c37a31')
  path('M-102 -57Q-44 -24 101 -54Q87 -4 7 -24Q-80 -10 -102 -57Z','#572f28',ink,7)
  dot(0,-41,8,gold)
 })
}
