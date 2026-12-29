function pacingBear(range,stone=false){
  const p=time*.59,dir=Math.cos(p)>0?1:-1
  at(range*Math.sin(p),0,()=>{
   c.scale(dir,1)
   ellipse(0,0,214,13,'#17132199')
   const stride=Math.sin(10*Math.sin(p))*Math.abs(Math.cos(p))
   function legs(side){
    for(let end of [-1,1]){
     let dx=end*side*stride*38,foot=end*111+dx+side*13,up=Math.max(0,side*end*Math.cos(10*Math.sin(p))*21*dir)
     let line='M'+end*103+' -119L'+(end*110+dx*.6-12)+' -66L'+foot+' '+(-18-up)
     path(line,null,ink,63);path(line,null,side>0?(stone?'#205db6':'#654030'):(stone?'#102d69':'#35252a'),54)
     if(stone)path('M'+end*103+' -119L'+(end*110+dx*.6-30)+' -68L'+foot+' '+(-18-up)+'Z',side>0?'#397bce':'#193c82')
     ellipse(foot+9,-14-up,36,16,(stone?'#0c2556':'#291d21'))
     for(let j=0;j<3;j++)dot(foot+30+j*6,-11-up,3,(stone?'#6db2f5':'#cbac83'))
    }
   }
   legs(-1)
   at(0,4*Math.sin(time*3),()=>{
    path('M-153 -68Q-205 -215 -80 -209L21 -218Q89 -285 150 -206L173 -139L141 -76L133 -90L120 -60L94 -85Q13 -52 -91 -79L-118 -62Z',(stone?'#184b9f':'#62402e'),ink,6)
    path('M-157 -163Q-142 -204 -75 -201L23 -210Q82 -269 131 -213L80 -217L39 -179L39 -193L-76 -168L-66 -183Z',(stone?'#4089dc':'#926039'))
    if(stone){
     path('M-157 -163L-76 -168L-131 -105ZM-76 -168L39 -193L-23 -107ZM39 -179L80 -217L123 -165L65 -132Z','#306fc4')
     path('M-131 -105L-76 -168L-23 -107L-91 -79ZM-23 -107L65 -132L94 -85L4 -74Z','#113780')
     path('M80 -217L131 -213L123 -165ZM-76 -168L-66 -183L23 -210Z','#64a5ee')
    }
    at(170,-152+7*Math.sin(time*2),()=>{
     for(let a of [-39,23]){dot(a,-49,22,ink);dot(a,-49,15,(stone?'#2358a7':'#875634'))}
     path('M-66 -16Q-37 -92 40 -43L52 -11L92 8L79 43L32 48L-10 66L-8 48L-52 62Z',(stone?'#2667bf':'#70462e'),ink,5)
     path('M14 19L44 -5L90 9L78 39L28 38Z',(stone?'#478dd9':'#c09364'))
     if(stone)path('M-62 -16L-28 -51L11 -37L-13 -7ZM11 -37L40 -43L52 -11ZM14 19L44 -5L77 6Z','#5997e1')
     ellipse(80,12,17,12,ink);dot(27,-10,7,ink);dot(29,-12,2,stone?cyan:gold)
     path('M38 27L74 33',null,ink,4)
    })
   })
   legs(1)
  })
}
function holding(){
 at(3120,0,()=>{
  rect(0,0,1440,642,grad(0,642,'#1a2530','#637277','#29343d'))
  for(let j=0;j<10;j++){
   rect(j*144,0,4,642,'#29323d')
   rect(j*144+6,32,132,8,'#95a3a1')
  }
  rect(146,127,1148,504,ink)
  rect(163,146,1114,449,grad(146,595,'#101b23','#554b40','#211f26'))
  for(let j=0;j<12;j++)rect(170+j*92,186,88,304,'#14162155')
  path('M163 590L231 486H1213L1277 590Z','#5d5046')
  for(let j=0;j<95;j++)rect(208+j*197%1003,515+j*19%65,17,3,'#ae8f5b')
  for(let d of [345,1095])fixture(d,152,203,'#ffdf9e')
  panel(720,72,526,'URSUS ARCTOS    /    HOLDING  49',gold,20)
  at(720,558,()=>pacingBear(252))
  for(let j=0;j<=17;j++){
   let u=163+j*65
   rect(u,144,13,458,ink);rect(u+3,144,6,458,'#728088')
  }
  for(let h of [176,559]){rect(154,h,1132,17,ink);rect(154,h,1132,4,'#96a19e')}
  rect(148,594,1144,48,'#303a40')
  for(let k=0;k<51;k++)path('M'+(149+k*22)+' 616l10 -19h11l-10 19Z','#d89a36')
  threshold(0,2,opening,true)
 })
}
