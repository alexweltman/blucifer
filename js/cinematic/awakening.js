function statue(){
 let blue='#114593',shade='#0a1b4c',edge='#599df9'
 c.lineJoin='round'
 function shape(d,f=blue){path(d,f,ink,5)}
 path('M611 369Q520 340 487 429T381 524Q455 540 489 498L465 531Q533 510 544 455T618 415Z',ink)
 path('M581 377Q525 370 505 440T424 518Q480 504 504 462L491 498Q516 481 531 430Z','#27417b')
 shape('M667 362L725 425L696 480L732 544L750 559H698L689 533L663 481L669 441L622 415Z',shade)
 shape('M790 288L890 256Q908 252 914 276L925 342L907 375L891 359L900 333L881 295L813 338Z',shade)
 shape('M576 422Q540 372 618 335Q655 317 678 259Q689 213 723 174L765 131L790 168Q764 211 799 240Q848 282 806 329Q781 350 742 360Q694 416 631 426L597 476L601 525L624 555L575 557L568 529L558 471L581 437Z')
 path('M574 408Q568 362 631 344L690 282L660 348L612 372Z M689 268Q703 202 751 174L728 233L706 265Z M563 475L578 458L581 524L572 514Z',edge)
 path('M596 430L645 391L632 411Q725 375 737 298L762 334L801 312L783 288L748 236L767 176L783 179Q761 211 796 242Q860 317 739 355Q703 404 627 422L594 475L595 523L584 489Z',shade)
 path('M578 425Q596 358 653 365Q612 375 578 425M711 328L732 262L704 282Z','#0d408f')
 shape('M766 278Q794 269 815 251L871 218Q889 210 897 234L905 300L881 334L865 322L881 291L869 256L817 300Q784 324 760 311')
 path('M772 282L874 221L889 225L853 246L803 285Z',edge)
 path('M777 310L870 249L884 291L876 307L897 299L896 238L882 236L799 294Z',shade)
 path('M880 296L901 304L882 337L863 325ZM898 338L925 343L907 377L889 362ZM572 533L599 530L628 559H574ZM696 536L724 534L757 560H695Z',ink)
 path('M758 150Q667 75 562 108L618 128L510 151L588 159L530 202L599 185L546 247L624 216L584 279L663 236Z','#090e21')
 path('M741 141L637 108L675 133L560 149L655 152L590 176L708 155Z','#243b74')
 path('M762 141Q726 112 655 153L602 147L642 171L586 191L646 188L596 222L640 213L598 255L644 236L621 273L686 257L713 192Z',ink)
 path('M733 144L651 167L680 168L632 194L682 181L630 237L683 206L663 245L719 170Z','#273f79')
 shape('M722 185L740 149L734 115L759 135L779 132L792 107L794 143L812 160L818 180L851 208L845 229L825 234L783 204L758 203L743 220',blue)
 path('M739 176L754 160L748 184L765 197L782 184L775 201L822 223L792 197L845 219L840 228L826 230L784 201L757 201L743 214Z',shade)
 path('M751 148L786 141L809 163L772 155L750 171ZM811 179L845 207L833 208Z',edge)
 path('M724 145L746 129L773 138L786 153L754 146L721 163ZM785 164L811 172L797 180ZM809 216L843 226L824 226Z',ink)
 path('M727 189L699 234L719 215L692 280L745 220M708 325L672 371L706 354L677 383L732 350Z',shade)
 path('M773 156L814 169L798 182L785 175Z','#060c20')
 path('M800 209L846 222L827 236L807 227Z','#070c21')
 path('M811 215L817 226L820 218L828 220L832 229L836 221Z','#b4c5ec')
 path('M815 174L799 190L804 196L782 209L798 194L793 189Z','#651635')
 dot(837,212,5,ink)
 at(799,172,()=>{c.shadowColor='red';c.shadowBlur=20;dot(0,0,10,'#ff001d55');path('M-14 -7L13 0L-2 6Z','#ff141a','red',3);dot(1,0,3,'#fff3ad')})
 path('M500 553H800L861 614H445Z','#393652',ink,4)
 rect(485,554,329,9,'#b77679');rect(0,607,1440,203,'#11152b')
}
function cinematic(){
 night()
 at(684,551,()=>{c.scale(1.29,1.17);c.translate(-684,-551);statue()})
}
function industrial(second=false){
 rect(0,0,1440,810,grad(0,650,'#10142b','#43405b','#1e273d'))
 for(let i=0;i<12;i++){rect(i*128,0,3,642,'#171b30');rect(i*128+9,318,4,4,'#77718a')}
 for(let i of [140,175,212,514]){rect(0,i,1440,26,ink);rect(0,i+3,1440,13,'#4a4963');rect(0,i+3,1440,3,'#837088')}
 for(let i=0;i<4;i++)at(4+i*430,0,()=>{
 path('M-45 642V0H194L73 122L42 235V642Z','#191d33',ink,6)
 path('M0 642V194L49 92L159 0H187L65 119L32 235V642Z','#514760')
 rect(29,320,7,310,'#aa6664')
 rect(1,270,68,43,ink);c.shadowColor='#ff7648';c.shadowBlur=24;rect(8,280,54,20,'#ffad58');rect(11,283,48,7,'#fff4ba');c.shadowBlur=0
 for(let j=15;j<63;j+=13)rect(j,278,3,24,ink)
 })
 if(!second)at(998,230,()=>{
 path('M0 412V64L64 0H242L306 64V412Z','#59516a',ink,8)
 path('M19 412V73L73 20H233L286 73V412Z','#28283f',ink,6)
 rect(148,24,9,388,ink)
 rect(21,322,264,38,ink);for(let j=0;j<8;j++)at(22+j*32,323,()=>path('M0 36L18 0H33L15 36Z','#d78a4a'))
 dot(153,237,46,ink);dot(153,237,35,'#a7564b');dot(153,237,26,ink)
 for(let j=0;j<4;j++)at(153,237,()=>{c.rotate(j*Math.PI/4);rect(-4,-31,8,62,'#a7564b')})
 })
 path('M279 42H457L725 642H38Z',grad(42,642,'#7df9fa46','#50fff408'))
 for(let i=0;i<9;i++)rect(274+i*21,33,15,15,'#94ebeb')
 for(let i=0;i<58;i++)dot(180+i*79%390+10*Math.sin(time+i),75+(i*133+time*14)%555,i%3*.8,'#b1f7ff66')
 rect(0,642,1440,168,grad(642,810,'#504761','#0b1022'));rect(0,642,1440,4,'#968095')
 for(let j=0;j<12;j++)path('M'+j*145+' 646l-65 164',null,ink,3)
}
const endAwakening=13.6
function riseEase(t,start,duration){
 const p=clamp((t-start)/duration,0,1)
 return p*p*(3-2*p)
}
function resurrection(){
 const sit=riseEase(clock,6.29,1.25),stand=riseEase(clock,7.78,.76)
 const leap=clamp((clock-8.57)/.86,0,1),arc=4*leap*(1-leap)
 const land=clamp((clock-9.43)/.36,0,1)
 const px=680+28*stand+259*leap
 const py=617+59*(1-sit)-94*stand+119*leap*leap-109*arc+12*Math.sin(Math.PI*land)
 if(clock<6.29)return
 at(0,0,()=>{
  // The lip hides the legs until the vault clears the front of the stone.
  c.beginPath();c.rect(0,0,1440,544+200*riseEase(clock,8.69,.27));c.clip()
  c.translate(px,py-69)
  c.rotate(-1.55*(1-sit)+.24*Math.sin(Math.PI*stand)+.14*arc)
  c.translate(-x,69-y)
  hero({tuck:arc,lean:1-sit,fold:1-stand})
 })
 if(leap>0)at(px,645,()=>{
  c.globalAlpha=.65*leap;c.beginPath();c.ellipse(0,0,53,8,0,0,7);c.fillStyle=ink;c.fill()
 })
}
function gospelTitle(){
 if(clock<10.25)return
 const hit=riseEase(clock,10.25,.24),fade=1-riseEase(clock,12.67,endAwakening-12.67)
 at(720,393,()=>{
  c.globalAlpha=hit*fade
  rect(-720,-393,1440,810,'#050514e6')
  const scale=1+.23*(1-hit)+.04*riseEase(clock,10.49,3)
  c.scale(scale,scale)
  c.textAlign='center';c.font='900 202px Georgia, serif'
  c.shadowColor='#b12c17';c.shadowBlur=42
  c.fillStyle='#6f2219';c.fillText('BLUCIFER:',0,35,1230)
  c.shadowBlur=0;c.fillStyle=grad(-125,29,'#fff8dc','#e6b875','#a65732')
  c.fillText('BLUCIFER:',0,26,1230)
  c.globalAlpha*=riseEase(clock,10.43,.32)
  c.font='bold 88px Georgia, serif';c.fillStyle='#ff593b'
  c.fillText('V E N G E A N C E',0,147,930)
  for(const side of [-1,1])at(0,0,()=>{
   c.scale(side,1);path('M442 117L614 111L442 106Z','#e4ae6b')
  })
 })
}
const sepulchre=typeof Audio==='function'?new Audio('audio/music/sepulchre.mp3'):null
let tombStarting=false
let shrinePlayback=false
function syncTombMusic(dt){
 if(!sepulchre)return
 const reveal=scene==='bolt'&&clock>=11
 const below=scene==='tunnel'&&route==='below'
 const shrine=below&&(room===0||room===8&&safeCity(x)||room===11&&atWisdomShrine())
 const passage=below&&room===1&&shrinePlayback
 const inside=scene==='tunnel'&&!route&&(!upstairs||lifting>0)
 if(!reveal&&!inside&&!shrine&&!passage){
  shrinePlayback=false
  sepulchre.pause()
  if(sepulchre.currentTime)sepulchre.currentTime=0
  return
 }
 if(shrine&&!shrinePlayback){
  shrinePlayback=true;sepulchre.currentTime=4.5
 }
 if(testing||home||paused||document.hidden||hp<=0){sepulchre.pause();return}
 sepulchre.loop=true;sepulchre.muted=muted
 const target=.48*(reveal?riseEase(clock,11,2.6):upstairs?riseEase(lifting,0,.44):1)
 sepulchre.volume=shrine?target:passage?.48*clamp(1-x/1250,0,1):sepulchre.currentTime===0?0:Math.max(0,Math.min(target,sepulchre.volume+dt*.38))
 if(sepulchre.paused&&!tombStarting&&!sepulchre.error){
  tombStarting=true
  sepulchre.play().catch(()=>{}).finally(()=>{tombStarting=false})
 }
}

function coffin(){
 const slide=scene==='bolt'?riseEase(clock,4.91,1.97):1
 at(549,642,()=>{c.scale(1.16,1.16);
 rect(-14,-13,322,13,ink)
 path('M0 -86L39 -121H255L294 -86V-16H0Z','#8f929f',ink,5)
 path('M17 -88L49 -111H246L273 -88Z','#10142a')
 rect(0,-84,294,66,'#606378');rect(0,-84,294,5,'#c0c3c6')
 for(let j of [9,36,260,279])rect(j,-75,7,54,'#48485e')
 rect(51,-71,202,43,ink);rect(54,-68,196,37,'#af8252');rect(57,-65,190,31,'#513a37')
 c.font='bold 22px Georgia';c.fillStyle='#ffe1a1';c.textAlign='center';c.fillText('Blucifer',152,-44)
 if(slide>0&&slide<1){
  c.shadowBlur=16;c.shadowColor='#ff591f'
  rect(12,-89,254*slide,3,'#ffb960')
  c.shadowBlur=0
 }
 c.translate(121+166*slide,0)
 c.scale(1.04,1)
 path('M-114 -104L-74 -139H133L167 -104V-88H-114Z','#787e94',ink,4)
 path('M-110 -106L-72 -136H132L163 -106Z','#b1b6be')
 path('M-77 -113L-58 -130H121L139 -113Z','#828a9b')
 rect(-110,-105,274,4,'#d5d4cf')
 })
}
const strikes=[0,.73,1.62],depth=1230,endPan=4.7
function lightning(){
 let i=clock<strikes[1]?0:clock<strikes[2]?1:2,t=clock-strikes[i]
 if(t>.52)return
 at(0,0,()=>{
 c.globalAlpha=(1-t/.52)**2
 rect(0,0,1440,640,'#bcdcff6b')
 c.shadowColor='#60bcff';c.shadowBlur=24
 const bolts=['M312 -6L451 58L422 71L591 97L565 119L685 157L730 149L803 130','M1300 -8L1194 49L1204 66L1070 97L1011 160L968 151L921 213','M517 -5L604 38L588 50L710 63L686 80L794 93L824 128']
 path(bolts[i],null,'#687eff',16);path(bolts[i],null,white,6)
 path(['M591 97L523 148L475 156L484 171L363 233','M1070 97L1110 124L1094 130L1164 200','M686 80L575 137L551 130L448 189M794 93L892 68L885 55L983 1'][i],null,'#caeaff',3)
 path(i==1?'M921 213L879 232L856 278L806 294L748 349L711 350L620 413L588 461L599 547':'M808 129L762 168L774 190L738 231L751 250L711 303L628 348L647 364L580 434L591 540',null,'#c1f5ff',4)
 })
}
function fault(){
 // Interlocking strata cut by a branching, tapered fracture.
 let seed=8671
 function rand(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
 rect(0,636,1440,594,'#211d31')
 for(let j=0;j<24;j++){
  let y=635+j*26
  for(let x=-90;x<1440;){
   let w=60+rand()*216,h=rand()*17
   path('M'+x+' '+y+'l'+w+' -6 -19 24 -'+(w*.67)+' '+h+'Z',['#43374b','#30293e','#393145','#4c3a48'][Math.floor(rand()*4)])
   x+=w-22
  }
 }
 function split(x,y,X,Y,w,root){
  let n=root?38:9
  for(let j=1;j<=n;j++){
   let a=x+(X-x)/(n-j+1),b=y+(Y-y)/(n-j+1)
   if(j<n){a+=(rand()-.5)*(root?59:30);b+=(rand()-.5)*18}
   let z=w*(1-.82*j/n)
   path('M'+x+' '+y+'L'+a+' '+b,null,'#78605b',z+4)
   path('M'+x+' '+y+'L'+a+' '+b,null,'#0c0e1b',z)
   if(root&&j%5===2)split(a,b,a+(j%2?1:-1)*(80+rand()*157),b+45+rand()*67,8,false)
   if(root&&j%4!==0)path('M'+(x-z*.3)+' '+y+'L'+(a-z*.3)+' '+b,null,'#b8533577',2)
   x=a;y=b
  }
 }
 c.save();c.beginPath();c.rect(0,555,1440,675);c.clip();split(590,551,720,1230,29,true);c.restore()
}
function age(){
 for(let i=0;i<210;i++){
  let u=i*157%1290,v=(i*137+i*i)%620
  rect(u,v,2+i%6,1+i%3,'#07091544')
 }
 for(let [a,b,d] of [[55,337,1],[369,338,-1],[486,329,1],[950,329,-1],[1253,335,-1],[1045,330,1]])at(a,b,()=>{
  c.scale(d*.84,.88)
  for(let k=0;k<6;k++)path('M0 0L'+(k*23)+' '+(131-k*32),null,'#cbbea958',1.3)
  for(let k of [.28,.51,.78,1])at(0,0,()=>{c.scale(k,k);path('M0 131Q13 95 23 99Q20 68 46 67Q46 36 69 35Q65 6 92 3Q94 -21 115 -29',null,'#cbbfa765',1.3)})
 })
 for(let j=0;j<65;j++)at(15+j*97%1270,641,()=>{
  c.scale(.32+j%4*.18,.17+j%5*.09)
  path('M-40 0L-11 -16L6 -20L39 0Z','#81716a')
  path('M-9 -14L3 -26L20 -21L25 -7Z','#524554',ink,2)
 })
 for(let i=0;i<5;i++)at(160+225*i,620,()=>{
  let g=c.createRadialGradient(0,0,1,0,0,170);g.addColorStop(0,'#daba8826');g.addColorStop(1,'#c6ab8400');c.scale(1.55,.4);rect(-170,-170,340,340,g)
 })
 path('M720 0L709 22L731 38L708 67L710 87L685 122L705 84L701 64L722 40L702 22L711 0Z','#0b0f20')
 path('M709 64L659 57L628 80M728 40L766 29L789 36',null,ink,3)
 for(let j=0;j<33;j++)dot(720+Math.sin(j*17)*j*2,74+(time*46+17*j)%420,j%3+.5,'#cdb79955')
}
