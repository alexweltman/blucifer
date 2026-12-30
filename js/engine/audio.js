let audio,noise,muted=false,nextVoice=0
function unlock(){
 if(!window.AudioContext)return
 if(!audio){audio=new AudioContext();noise=audio.createBuffer(1,audio.sampleRate,audio.sampleRate)
 let data=noise.getChannelData(0);for(let j=0;j<data.length;j++)data[j]=Math.random()*2-1}
 if(audio.state=='suspended')audio.resume()
}
const weaponFX=['m9','m4','shotgun','marksman','rocket','arc','plasma']
const fxCache=new Map(),takeIndex=new Map(),fxTimes=new Map()
const fxVolume={arc:.52,rocket:.59,swing:.23,punch:.49,pin:.3,bounce:.25,grenade:.57,blast:.68,armor:.31,ricochet:.17,pump:.34}
let fxBus,reloadSource
function footSurface(){
 if(route==='stairs'||route==='ride')return 'metal'
 if(route==='below'){
  if(room===11)return x>4370&&x<6240?'metal':'concrete'
  if(room===10)return 'grass'
  if(room===8)return x<5150?'tile':x>13500&&x<15500?'metal':'concrete'
  if(room===6&&y<642)return 'metal'
  if(room===9)return x>7200&&x<10400?'metal':'concrete'
 }
 return upstairs||route==='station'||route==='below'?'tile':'concrete'
}
function stopReloadFX(){
 if(reloadSource)reloadSource.stop()
 reloadSource=null
}
const shieldDuration=.35, dingerStunDuration=3.5
const chargingFX=new Map()
function fadeFX(effect){
 effect.gain.gain.setTargetAtTime(0,audio.currentTime,.012)
 effect.src.stop(audio.currentTime+.07)
}
function syncPowers(){
 if(!audio||typeof combatAudio==='undefined')return
 const active=!muted&&!paused&&!testing&&!home&&!prayer&&hp>0&&scene==='tunnel'&&route==='below'
 syncThunder(active)
 syncFalls(active)
 // Follow the caster's visible windup, including interrupted attacks and rage speed.
 const charging=t=>active&&t.h>0&&t.alert&&t.next>0&&
  (t.boss?t.wind&&t.attack===2:t.kind==='grey'&&t.next<=.84)
 for(const [t,effect] of chargingFX){
  if(!charging(t)||!targets.includes(t)){fadeFX(effect);chargingFX.delete(t)}
 }
 if(active&&room<8)for(const t of targets){
  if(!charging(t)||chargingFX.has(t))continue
  const name=t.boss?'subjectRise':'psiRise'
  const effect=sampleFX(name,t.boss?.82:.49,name,false,t.boss?t.duration:.84,t.next)
  if(effect)chargingFX.set(t,effect)
 }
}
function psiImpact(s){
 if(s.orb&&!s.spent)sound(s.big?'subjectHit':'psiHit',s.big?1.08:.72)
}
let machinery
function syncMachinery(){
 if(!audio||typeof combatAudio==='undefined')return
 let name
 if(!muted&&!paused&&!testing&&!home&&!prayer&&hp>0&&scene==='tunnel'){
  if(route==='stairs'||route==='station'&&x<landing+300||
    route==='below'&&room===7&&x>plazaEnd-160&&x<platformStart+160)name='escalator'
  if(route==='below'&&room===6&&belt.center&&!belt.done)name='conveyor'
 }
 if(name===machinery?.name)return
 if(machinery){
  machinery.gain.gain.setTargetAtTime(0,audio.currentTime,.025)
  machinery.src.stop(audio.currentTime+.15)
  machinery=null
 }
 if(name&&combatAudio[name])machinery=sampleFX(name,.21,name,true)
}
function sampleFX(type,strength,sample,loop=false,duration=0,remaining=duration){
 if(typeof combatAudio==='undefined')return false
 const name=typeof sample==='number'?weaponFX[sample]:sample==='step'?footSurface():sample==='thump'?'punch':sample
 const takes=combatAudio[name]
 if(!takes)return false
 const gap=name==='bodyHit'?.055:name==='spark'?.055:name==='ricochet'?.105:name==='armor'?.065:type==='enemy'?.035:0
 if(gap&&audio.currentTime-(fxTimes.get(name)??-1)<gap)return true
 fxTimes.set(name,audio.currentTime)
 const index=takeIndex.get(name)||0,key=name+index
 takeIndex.set(name,(index+1)%takes.length)
 if(!fxCache.has(key)){
  const raw=atob(takes[index]),buffer=audio.createBuffer(1,raw.length/2,24000),data=buffer.getChannelData(0)
  for(let j=0;j<data.length;j++){
   const n=raw.charCodeAt(j*2)+256*raw.charCodeAt(j*2+1)
   data[j]=(n>=32768?n-65536:n)/32768
  }
  fxCache.set(key,buffer)
 }
 if(!fxBus){fxBus=audio.createGain();fxBus.connect(audio.destination)}
 const src=audio.createBufferSource(),gain=audio.createGain(),loading=name.startsWith('load-')
 src.buffer=fxCache.get(key)
 if(loading){
  stopReloadFX();reloadSource=src
  src.onended=()=>{if(reloadSource===src)reloadSource=null}
 }
 src.playbackRate.value=loading?Math.max(.76,src.buffer.duration/guns[weaponFX.indexOf(name.slice(5))][5]):typeof sample==='number'?1:.96+.08*Math.random()
 gain.gain.value=strength*(type==='step'?.17:loading?.31:fxVolume[name]??.44)
 if(loop){
  src.loop=true;src.playbackRate.value=1
  const volume=gain.gain.value;gain.gain.value=0
  gain.gain.setTargetAtTime(volume,audio.currentTime,.07)
 }
 if(duration)src.playbackRate.value=src.buffer.duration/duration
 if(type==='royalVoice')src.playbackRate.value*=.8
 if(name==='eyeBeam'||name==='eyeRise')src.playbackRate.value=1
 if(name==='marksman'){
  src.playbackRate.value*=.92
  const bass=audio.createBiquadFilter()
  bass.type='lowshelf';bass.frequency.value=230;bass.gain.value=3
  src.connect(bass);bass.connect(gain)
 }else src.connect(gain)
 gain.connect(fxBus)
 src.start(0,duration?src.buffer.duration*clamp(1-remaining/duration,0,.99):0)
 return {src,gain,name}
}
function sound(type,strength=1,sample=type){
 if(!audio||muted)return
 if(sampleFX(type,strength,sample))return true
 function play(f,end,dur,vol,delay=0,wave='sine'){
 let t=audio.currentTime+delay,g=audio.createGain(),n=wave=='noise',src=n?audio.createBufferSource():audio.createOscillator(),osc=n?audio.createBiquadFilter():src
 if(n){src.buffer=noise;src.connect(osc)}else src.type=wave
 osc.frequency.setValueAtTime(f,t);osc.frequency.exponentialRampToValueAtTime(end,t+dur)
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.003);g.gain.exponentialRampToValueAtTime(.0001,t+dur)
 osc.connect(g);g.connect(audio.destination);src.start(t);src.stop(t+dur)}
 function hiss(f,d,v,t=0){play(f,230,d,v,t,'noise')}
 if(type==='drip'){
  play(720,1760,.093,.038);play(710,1630,.17,.013,.15);return
 }
 if(type==='organ'){
  const f=strength
  for(let [ratio,gain] of [[1,.058],[2,.031],[3,.016],[.5,.032]]){
   play(f*ratio,f*ratio,.62,gain)
   play(f*ratio,f*ratio,.52,gain*.25,.15)
  }
  return
 }
 if(type==='penAlarm'){
  play(410,870,.58,.063,0,'triangle')
  play(870,410,.64,.058,.57,'triangle')
  return
 }
 if(type==='tramAlarm'){
  const f=strength<1?340:540
  play(f,f,.38,.105*strength,0,'triangle')
  play(f*1.33,f*1.33,.38,.09*strength,.32,'triangle')
  return
 }
 if(type===5||type===6){play(type===5?1250:730,88,.22,.125,0,'triangle');hiss(5000,.16,.15);return}
 if(typeof type=='number'){let d=[.31,.22,.57,.46,.69][type];hiss(type==4?1800:9200,d,.46);play(185,39,d,.28);hiss(1800,d+.14,.25,.024)}
 if(type==='crawl'){hiss(740,.23,.105);hiss(410,.14,.065,.07);return}
 if(type==='roller'){play(79,43,.25,.046);hiss(470,.2,.048);return}
 if(type=='step'){hiss(1300,.135,.16);play(110,48,.115,.08)}
 if(type=='load'){hiss(6100,.14,.21);play(870,325,.07,.05,0,'triangle')}
 if(type=='rack'){hiss(4500,.18,.23);hiss(6800,.1,.2,.085)}
 if(type=='enemy'){play(960,155,.29,.095,0,'triangle');hiss(4200,.12,.12)}
 if(type=='hurt'){play(177,42,.43,.16,0,'sawtooth');hiss(2900,.4,.28)}

 if(type=='bounce'){
  play(1280,1100,.105,.105*strength,0,'triangle')
  play(2350,2140,.162,.052*strength,.003)
  hiss(4900,.076,.22*strength)
 }
 if(type==='armor'){play(1710,630,.15,.065,0,'triangle');hiss(3900,.045,.06)}
 if(type=='swing'){
  play(850,7400,.085,.36,0,'noise')
  play(6400,360,.145,.37,.03,'noise')
  play(410,75,.12,.065,.022,'triangle')
 }
 if(type=='thump'){play(143,37,.28,.33);hiss(3400,.14,.34)}
 if(type=='thunder'){hiss(8800,.63,.47);play(112,26,1.8,.42);hiss(970,.97,.55,.1);hiss(620,.98,.41,.58)}
 if(type=='boom'){hiss(3900,.95,.62);play(115,24,.88,.42);hiss(870,.83,.47,.09)}
 if(type=='chime'){play(740,740,.5,.105);play(554,554,.7,.115,.26)}
 if(type=='rail'){play(85,73,.72,.085*strength);hiss(710,.68,.13*strength)}
 if(type=='brake'){play(1460,288,1.34,.062,0,'triangle');hiss(3600,.94,.23)}
 if(type==='prayers'){[220,329,440,554].forEach((f,i)=>play(f,f,2,.09,i*.14))}
 if(type==='invoke'){play(80,700,.52,.14,0,'triangle');play(180,1250,.42,.085,.04);hiss(2300,.38,.15)}
 if(type==='gaze'){for(let j=0;j<5;j++){play(104+j*6,61,.44,.15,j*.18,'triangle');hiss(4500,.36,.13,j*.18)}play(1560,45,.48,.2,0,'sawtooth');play(190,32,.6,.4);hiss(7400,.4,.28)}
 if(type=='heal'){play(560,580,.19,.11);play(840,890,.24,.1,.085)}
}
