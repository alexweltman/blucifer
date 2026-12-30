onkeydown=e=>{
if(e.metaKey||e.altKey){release();return}
let k=e.code;if(e.repeat)return
unlock()
if(home)e.preventDefault()
if((testing||k==='KeyC'||localBuild&&k==='Backquote')&&testKey(e))return
if(campaignKey(k))return
if((capturing()||railScene()||executing()||jailDialogue()||inLastCall())&&!["KeyM","KeyP","Escape"].includes(k))return
if(route==='below'&&room>=8&&(k==='KeyF'||k==='Semicolon')){
 e.preventDefault()
 if(gift&&!paused&&!prayer&&!cool&&shields&&hp>0){ward=shieldDuration;cool=--shields?.8:8;sound('wardSnap',1.17)}
 return
}
if(!localBuild&&['KeyI','KeyN','KeyJ','KeyB','KeyH','KeyC','Backquote','KeyT','KeyU','KeyF'].includes(k))return
if(k=='KeyM'){muted=!muted;for(const clip of [gospelAudio,strikeAudio])if(clip)clip.muted=muted;if(fxBus)fxBus.gain.value=muted?0:1;return}
if(k=='Space'||k.startsWith('Arrow'))e.preventDefault()
if(prayer){if(k==='Enter'||k==='NumpadEnter'){prayer=paused=false;elapsed=5}return}
if(k==='KeyH'&&canDebugCharge()){charge=capacity;sound('prayers');return}
if(k=='KeyI'){startTest(0);return}
if(k=='KeyN'){startTest(4);return}
if(k=='KeyJ'){startTest(3);return}
if(k=='KeyB'){startTest(11);return}
if(scene=='oracle'||scene=='bolt'){
 if(scene==='bolt'&&k==='Escape'&&clock>=endPan){clock=endAwakening;strikeAudio?.pause();return}
 if(scene==='oracle'){
  if(k==='Escape'){storyPaused=false;change('bolt')}
  if(storyWaiting&&['Space','Enter','NumpadEnter'].includes(k)){e.preventDefault();playStory();return}
  if(k==='Space'){storyPaused=!storyPaused;if(storyPaused)gospelAudio?.pause();else playStory()}
  if(k==='ArrowLeft')turnPanel(-1)
  if(['Enter','NumpadEnter','ArrowRight'].includes(k)){e.preventDefault();turnPanel(1)}
 }
 return
}
if(scene=='tunnel'&&hp<=0&&(k=='Enter'||k=='NumpadEnter')){if(!playtest&&saved)continueGame();else change('retry');return}
if(scene=='tunnel'&&lifting>0)return
if(scene=='tunnel'&&['KeyT','KeyU','KeyF'].includes(k))return
if(k=='Escape'||k=='KeyP'){release();paused=!paused;return}
if(k=='KeyT'||k=='KeyU'){reset(k=='KeyU',true);paused=false}
if(paused||hp<=0)return
if(route==='ride')return
const alternate={Enter:'KeyE',NumpadEnter:'KeyE',Slash:'KeyR',Period:'KeyQ',Quote:'KeyG',Comma:'Space'}[k]
if(alternate){e.preventDefault();k=alternate}
if(route==='stop'){if(k==='KeyE'&&elapsed>=1&&!tramWalk)tramWalk=.001;return}

if(route==='below'&&exitTimer){if(exitTimer>5.1&&(e.code==='Enter'||e.code==='NumpadEnter'))cityStart(25,true);return}
if(inCasa()&&jail.inCave&&(jail.climbing||(['KeyW','ArrowUp'].includes(k)&&startClimb())))return
if(k==='KeyV'&&inCasa()&&jail.wisdom&&!paused&&hp>0&&thunder.hold==null){dodge();return}
if(dodgeTime)return
if(route==='below'&&k==='KeyE'){labInteract();return}
if(lowPassage()&&['KeyG','Space','ShiftLeft','ShiftRight','KeyW','ArrowUp'].includes(k))return
if(route==='below'&&k==='KeyG'){fireEye();return}
if(k==='KeyE'&&route==='tracks'&&ambush==='clear'&&ground&&Math.abs(x-doorX)<205){sound('rack');travel('below');return}
if(k==='KeyE'&&canBoard()){travel('ride');return}
keys[e.code]=true
if(ray&&['ShiftLeft','ShiftRight','Space','KeyR'].includes(k))return
if(k=='ShiftLeft'||k=='ShiftRight')toss()
if(k=='Space')punch()
if(['KeyW','ArrowUp'].includes(k))jump=.13
if(k=='KeyR')load()
if(k=='KeyF'){live=!live;shots=shots.filter(s=>!s.enemy);targets.forEach(t=>t.next=1)}
if(k=='KeyQ')equip(1-slot)
if(k=='Digit1'||k=='Digit2')equip(+k.at(-1)-1)
if(k=='KeyE'&&scene=='tunnel'&&!route&&!upstairs&&Math.abs(x-5570)<146&&ground&&targets.every(t=>t.h<=0)){lifting=1.35;release();sound('rack',.78,'lift');return}
if(k=='KeyE'){let p=nearby();if(p){if(scene=='tunnel'&&bag.includes(p.i))return;let old=bag.length==2?bag[slot]:null;if(old==null)slot=bag.length;bag[slot]=p.i;reload=0;if(old==null)loot.splice(loot.indexOf(p),1);else p.i=old}}
}
onkeyup=e=>keys[e.code]=false
function release(){if(thunder)thunder.hold=null;keys={};fire=false;duck=false;jump=0}
onblur=()=>{release();paused=scene=='range'||scene=='tunnel';syncScore(0)}
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopOpening();onblur()}})
canvas.oncontextmenu=e=>{e.preventDefault();release()}
function pointer(e){let b=canvas.getBoundingClientRect();mouse.x=(e.clientX-b.left)*1440/b.width;mouse.y=(e.clientY-b.top)*810/b.height}
onmousemove=e=>{pointer(e);if(!testing&&home&&menuAt()>=0)choice=menuAt();if(testing&&checkpointAt()>=0)selection=checkpointAt()}
canvas.onmousedown=e=>{unlock();pointer(e);if(!testing&&home){if(!e.button)selectGame(menuAt());return}if(testing){let i=checkpointAt();if(i>=0&&!e.button)startTest(testOrder[i]);return}
if(scene==='oracle'&&storyWaiting&&!home){playStory();return}
if(capturing()||railScene()||executing()||jailDialogue()||inLastCall()||prayer||scene=='oracle'||scene=='bolt')return;pointer(e);if(!e.button){if(paused)paused=false;else{
 if(reload&&bag[slot]===2&&mag[2]&&cd<=0&&!throwCD&&!punchTime&&!ray&&!lowPassage()){reload=0;stopReloadFX()}
 boltPress();fire=true
}}}
onmouseup=e=>{if(!e.button){boltRelease();fire=false}}
let lastWheel=-Infinity,wheelDirection=0
canvas.addEventListener('wheel',e=>{
 if(e.ctrlKey||e.metaKey||!e.deltaY||Math.abs(e.deltaX)>Math.abs(e.deltaY))return
 e.preventDefault()
 if(capturing()||testing||paused||hp<=0||bag.length<2)return
 // Continuous scrolling emits a stream of events, including momentum.
 const direction=Math.sign(e.deltaY)
 const discrete=e.deltaMode!==0||Math.abs(e.deltaY)===100
 if(discrete||direction!==wheelDirection||e.timeStamp-lastWheel>140)equip(1-slot)
 wheelDirection=direction
 lastWheel=e.timeStamp
},{passive:false})
