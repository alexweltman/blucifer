function night(){
const cam=0;rect(0,0,1440,645,grad(0,520,'#080d28','#162250','#343b72','#6962a5'))
at(-cam*.12,0,()=>{
for(let j=1;j<155;j++)dot(j*379%1440,j*j*87%304,.45+(j%5)*.24,'#c3d7ffab')
c.shadowColor='#86baff';c.shadowBlur=62;dot(1060,128,76,'#e5efff');c.shadowBlur=0
for(let [a,b,r] of [[1023,110,19],[1041,85,9],[1098,157,15],[1077,174,7]])dot(a,b,r,'#cddcf2')
for(let i=0;i<32;i++)at((i*397)%1740,120+i*191%229,()=>{c.scale(.5+i%5*.27,1);path('M-160 0L-40 -5L15 -13L90 -10L136 -3L260 0Z',i%2?'#6277ae33':'#16162e55')})
for(let k=0;k<3;k++)for(let i=0;i<19;i++)at(i*109-k*44,310+54*k+Math.sin(i*7.8+k)*43,()=>{
path('M-180 170L-51 34L-33 30L0 0L29 26L43 29L169 170V290H-180Z',['#43497d','#303560','#232647'][k])
path('M0 0L-12 28L-24 22L-57 54L-51 34L-33 30Z',k?'#7679ae':'#a0a8d5')})
})
at(0,0,()=>{
at(1250-((time*46+210)%1900-210),198+Math.sin(time*.2)*30,()=>{c.rotate(-.1);path('M-82 0Q-72 -11 -50 -9L-19 -9L22 -40H36L10 -8L62 -7L83 -26H91L84 -2L97 1L63 4L8 7L39 22H25L-17 8H-58Q-79 7 -82 0', '#0f142b');dot(90,-25,2,red)})
})
at(-cam*.36,0,()=>{
for(let x=0;x<2210;x+=72){rect(x,486-x%47,72,110,'#21223d');for(let j=0;j<5;j++)rect(x+5+j*13,496,9,4,j%3?'#fa996a':'#82728b')}
at(1196,0,()=>{rect(-18,311,36,210,'#393251');rect(-18,311,8,210,'#666895');rect(-2,207,4,90,ink);dot(0,207,4,red);rect(-23,260,46,25,'#342c47');path('M-51 278H51L33 321H-33Z',ink);path('M-42 285H42L33 302H-33Z','#65577e');for(let j=-32;j<36;j+=13)rect(j,284,4,20,ink);rect(-40,309,80,5,'#70506a')})
for(let i=0;i<8;i++)at(20+i*139,489,()=>{c.scale(1,i%3==1?1.22:.83);path('M-117 0Q-24 -14 0 -128Q26 -19 118 0Z','#bbcaf9','#3a426f');path('M0 -128Q26 -19 118 0H-18Q8 -35 0 -128','#596497');path('M0 -128Q19 -22 51 0H22Z','#848fc6');rect(-1,-140,2,17,ink)})
rect(0,489,1100,43,'#282640');for(let i=0;i<70;i++)rect(i*16,494,12,22,i%4?'#363453':'#ff9864')
})
rect(0,527,1440,120,grad(527,640,'#302c49','#12142a'))
for(let i=0;i<20;i++){let x=i*90-cam*.6%90;rect(x,540,55,3,'#636698');dot(x,529,2,gold);rect(x,554,4,68,ink)}
for(let j=0;j<5;j++)rect(0,561+j*11,1440,2,'#15193099')
rect(0,618,1440,24,'#191d32')
}
let upstairs=false,lifting=0
let scene='oracle',page=0,clock=0
// Camera poses are [zoom, horizontal crop fraction, vertical crop fraction].
// Each shot owns its caption timings so recorded dialogue can replace the reading clock.
const folios=typeof Image==='undefined'?[]:[1,2,3,4,5,'cherry-creek','foundry'].map(i=>{
 const img=new Image();img.src='assets/opening/'+i+'.jpg';return img
})
// First value is an absolute panel offset. Remaining values are relative caption changes.
const gospelTiming=[[0.0, 4.24, 6.86, 10.4], [14.55], [19.44], [25.16, 5.29], [35.22, 6.46], [44.9, 4.34, 7.1, 10.54], [58.5], [64.26], [67.25], [70.34, 3.12], [76.99, 2.41], [83.34], [88.34, 5.45], [96.8, 3.01], [103.02, 7.0], [113.58], [120.55, 3.65], [128.85], [132.89], [136.06, 4.62], [144.88], [150.03083, 2.01], [154.67983]]
const gospel=[
[0, [1, 0.5, 0.5], [1.18, 0.55, 0.18], "In the beginning, two brothers ruled the universe:|Yahweh, and Lucifer.|But Lucifer grew weary of his brother’s mercy.|And so he plotted to seize the throne for himself."],
[3, [1.24, 0.6, 0], [1, 0.45, 1], "Enraged by his betrayal, Yahweh cast his brother from Heaven."],
[4, [1.18, 0, 0.4], [1.06, 0.95, 0.85], "There, wounded and alone, Lucifer was discovered by a wild mare."],
[5, [1, 0.5, 0.5], [1.19, 0.5, 0.44], "And the mare showed him the very mercy he had sought to banish from Heaven.|And in time, the Prince of Darkness fell in love."],
[6, [1.22, 0, 0.42], [1.06, 1, 0.78], "Yahweh discovered his brother’s refuge and condemned him to an eternity beneath the Earth.|But Lucifer had left something behind."],
[7, [1.04, 0.83, 0], [1.32, 0.5, 1], "On the coldest night of winter, beneath an azure comet,|the mare gave birth to a son.|His coat was as blue as the comet’s tail.|And she named him Blucifer."],
[8, [1, 0.5, 0.5], [1.12, 0.47, 0.94], "From the depths of Hell came three demon kings, each bearing a gift."],
[9, [1.02, 0.5, 0.5], [1.2, 0.81, 0.55], "Abaddon brought the gift of Strength."],
[10, [1.14, 0.15, 0.53], [1.02, 0.5, 0.5], "Beelzebub brought the gift of Endurance."],
[11, [1.23, 0.35, 0.85], [1, 0.5, 0.5], "And Azazel, the gift of Wisdom.|For they knew what he would one day become."],
[20, [1.23, 0, 0.38], [1.08, 1, 0.5], "Many centuries passed.|When settlers first made camp along the banks of Cherry Creek,"],
[12, [1.15, 0, 0.46], [1.12, 1, 0.35], "they were preyed upon by an ancient evil that dwelled beneath the mountains."],
[13, [1.15, 0.55, 0.12], [1, 0.5, 0.5], "But when all hope was lost, a great blue beast descended from the peaks|and drove the monsters deep underground."],
[14, [1, 0.5, 0.5], [1.12, 0.38, 0.36], "The settlers built shrines in his honor.|For thirty years, there was peace."],
[15, [1.04, 0.7, 0.6], [1.2, 0.2, 0.42], "And so, content that his people were safe, Blucifer closed his eyes for the last time.|He was laid to rest in a meadow east of Denver."],
[17, [1.2, 0.5, 0.1], [1, 0.5, 0.5], "His followers erected a magnificent likeness above his tomb, that he might watch over them for eternity."],
[16, [1.14, 0.03, 0.1], [1, 0.5, 0.5], "But soon came those who worshipped his uncle.|They destroyed his churches and drove his followers from the land."],
[17, [1.03, 0.5, 0.4], [1.17, 1, 0], "In time, all that remained was the statue."],
[18, [1.21, 0, 0], [1.08, 0, 0], "And as the decades gave way to a century…"],
[21, [1.54, 0, 0.91], [1, 0.5, 0.5], "…the banished creatures gathered their strength, biding their time.|Until, at last, they began their assault upon the surface."],
[19, [1, 0.5, 0.5], [1.13, 0.12, 0.4], "And from the depths of Hell, Lucifer called upon his son."],
[19, [1.13, 0.12, 0.4], [1.32, 0.01, 0.28], "Arise, my son.|There is work to be done."]
].map(([panel,from,to,copy],i)=>{
 const [offset,...cuts]=gospelTiming[i]
 const duration=gospelTiming[i+1][0]-offset
 const cues=copy.split('|').map((text,j)=>({text,start:cuts[j-1]??0,end:cuts[j]??duration}))
 return {panel,from,to,cues,duration,offset}
})
// Native media works on file URLs too. The recording drives the camera clock.
const gospelAudio=typeof Audio==='function'?new Audio('audio/voiceovers/gospel.wav'):null
const strikeAudio=typeof Audio==='function'?new Audio('audio/sfx/strikes.wav'):null
let storyWaiting=false,storySilent=false,storyStarting=false
function playStory(){
 if(!gospelAudio||storySilent||storyStarting||storyPaused||testing||home||scene!=='oracle')return
 storyWaiting=false
 gospelAudio.muted=muted
 if(!gospelAudio.paused)return
 storyStarting=true
 gospelAudio.play().catch(e=>{
  if(e.name==='NotAllowedError')storyWaiting=true
  else if(e.name!=='AbortError')storySilent=true
 }).finally(()=>storyStarting=false)
}
function storyTick(dt){
 const img=panelImage(gospel[page].panel)
 if(storyPaused||document.hidden||img&&!img.complete){gospelAudio?.pause();return}
 if(!gospelAudio||storySilent||gospelAudio.error){
  clock+=dt
  if(clock>=gospel[page].duration)turnPanel(1)
  return
 }
 if(gospelAudio.ended){change('bolt');return}
 if(storyWaiting)return
 playStory()
 const t=gospelAudio.currentTime
 while(page+1<gospel.length&&t>=gospel[page+1].offset)page++
 clock=clamp(t-gospel[page].offset,0,gospel[page].duration)
}
function stopOpening(){
 gospelAudio?.pause();strikeAudio?.pause()
}
let storyPaused=false
function turnPanel(delta){
 if(page+delta>=gospel.length){storyPaused=false;change('bolt');return}
 page=Math.max(0,page+delta);clock=0
 if(gospelAudio)gospelAudio.currentTime=gospel[page].offset
 playStory()
}
// The first five pages are 2x2 grids. Subsequent illustrations are full frames.
function panelImage(id){return folios[id<20?id>>2:5+id-20]}
function panelReady(id){
 const img=panelImage(id)
 return img&&img.naturalWidth>0
}
function panelArt(id,z,u,v){
 const img=panelImage(id)
 if(!panelReady(id))return
 // Inset all edges to keep ink gutters out of the camera.
 const grid=id<20?2:1,w=img.naturalWidth/grid,h=img.naturalHeight/grid
 const sw=Math.min(w-12,(h-12)*16/9)/z,sh=sw*9/16
 c.drawImage(img,(id%grid)*w+6+(w-12-sw)*u,((id>>1)%grid)*h+6+(h-12-sh)*v,sw,sh,0,0,1440,810)
}
function shotArt(shot,t){
 const f=t*t*(3-2*t)
 panelArt(shot.panel,...shot.from.map((a,i)=>a+(shot.to[i]-a)*f))
}
function gospelFrame(){
 const shot=gospel[page],t=clock/shot.duration
 rect(0,0,1440,810,'#080709')
 c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high'
 const dissolve=shot.panel===17&&page>0&&gospel[page-1].panel===16?0:shot.panel===18?1.65:shot.panel===21?1.25:shot.panel===2||shot.panel===12?.08:.53
 if(!storyPaused&&!storyWaiting&&clock<dissolve){
  if(page)shotArt(gospel[page-1],1)
  c.globalAlpha=clock/dissolve
 }
 shotArt(shot,clamp(t,0,1));c.globalAlpha=1
 const above=shot.panel===7||shot.panel===8
 if(above)rect(0,0,1440,220,grad(0,220,'#060509dc','#06050995','#06050900'))
 else rect(0,522,1440,288,grad(522,810,'#06050900','#060509af','#060509fa'))
 const cue=shot.cues.find(q=>q.end>clock)||shot.cues.at(-1)
 const last=page===gospel.length-1
 c.textAlign='center';c.font=(last?'italic 48':'36')+'px Georgia, serif'
 c.shadowColor='#000';c.shadowBlur=6;c.fillStyle=last?'#ffcf89':'#fff3da'
 c.globalAlpha=storyPaused?1:clamp(Math.min(clock-cue.start,cue.end-clock)*7,0,1)
 const words=cue.text.split(' ')
 let lines=[cue.text]
 if(c.measureText(cue.text).width>1190){
  let best=Infinity
  for(let j=1;j<words.length;j++){
   const pair=[words.slice(0,j).join(' '),words.slice(j).join(' ')]
   const width=Math.max(...pair.map(l=>c.measureText(l).width))
   if(width<best){best=width;lines=pair}
  }
 }
 lines.forEach((l,i)=>c.fillText(l,720,(above?91:715)+(i-(lines.length-1)/2)*46,1250))
 c.shadowBlur=0;c.globalAlpha=1
 rect(0,806,1440*(page+t)/gospel.length,3,'#d0a464')
 if(storyWaiting){
  c.globalAlpha=1;c.fillStyle='#fff1d5';c.font='italic 46px Georgia'
  c.fillText('BLUCIFER: VENGEANCE',720,687)
  c.font='20px monospace';c.fillText('CLICK OR PRESS ENTER TO BEGIN',720,751)
 }else if(storyPaused||page===0&&clock<6){
  c.font='16px monospace';c.fillStyle='#e3d3b7'
  c.fillText((storyPaused?'SPACE  Resume':'SPACE  Pause')+'      ← / →  Panel      ENTER  Next      ESC  Skip',720,786)
 }
 c.restore()
}
function airportStrike(){
 panelArt(18,1,.5,.5)
 const i=clock<strikes[1]?0:clock<strikes[2]?1:2,age=clock-strikes[i]
 c.save()
 c.shadowColor='#ff1700';c.shadowBlur=22
 dot(641,71,5+3*i+8*Math.exp(-age*9),'#ff3517')
 c.shadowColor='#79caff';c.shadowBlur=12
 const cracks=['M641 71l-29 19 7 22-27 28 5 31-26 42','M571 213l-18 17 12 32-39 27 4 30-47 28-39 68','M444 415l-7 35-44 40-8 42-40 59m181-302 38 14 8 26 41 22']
 for(let j=0;j<=i;j++)path(cracks[j],null,'#d0ecff',2)
 if(age<.46){
  c.globalAlpha=(1-age/.46)**2
  const bolt=['M185 0L359 37 341 53 529 40 496 66 641 71M359 37L317 91 223 116','M1125 0L956 58 979 70 850 95 872 66 641 71M850 95L833 128 757 155','M563 0L607 22 582 37 641 71M607 22L711 14 767 54'][i]
  path(bolt,null,'#91c8ff',14);path(bolt,null,'white',5)
  c.globalAlpha*=.32+i*.18;rect(0,0,1440,810,'#eefaff')
 }
 c.restore()
}
