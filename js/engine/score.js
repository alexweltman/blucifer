// Lazy script delivery keeps Web Audio sample-accurate even when opened via file://.
const levelScore={
 // Subterranean Anomaly returns on the downbeat before the outro.
 lab:{period:176*60/126,overlap:.16,volume:.20,intro:true},
 cell:{period:42,overlap:6,volume:.21},
 // Dusty Frontier Chase and Terminal Velocity play from the first sample.
 plaza:{period:208,overlap:2.7,volume:.29,intro:true},
 terminal:{period:103,overlap:3.15,volume:.20,intro:true},
 cavern:{period:50.52,overlap:3,volume:.24}
}
async function loadCue(name,data){
 const cue=levelScore[name]
 try{
  const buffer=await audio.decodeAudioData(Uint8Array.from(atob(data),v=>v.charCodeAt(0)).buffer)
  const rate=buffer.sampleRate,start=cue.intro?0:Math.round(rate*.25),span=Math.round(rate*cue.period),fade=Math.round(rate*cue.overlap)
  if(start+span+fade>buffer.length)throw Error('Short audio buffer')
  // For full tracks blend the opening into the tail, looping past the overlap.
  // Ambient cues blend in place at the head and start after the blend.
  for(let i=0;i<buffer.numberOfChannels;i++){
   const samples=buffer.getChannelData(i)
   for(let j=0;j<fade;j++){
    if(cue.intro){
     const a=Math.PI*.5*Math.min(1,j/(rate*.09))
     samples[span+j]=samples[span+j]*Math.cos(Math.PI*.5*j/fade)+samples[j]*Math.sin(a)
     continue
    }
    const a=Math.PI*.5*j/fade
    samples[start+j]=samples[start+j]*Math.sin(a)+samples[start+span+j]*Math.cos(a)
   }
  }
  cue.loopStart=cue.intro?cue.overlap:.25
  cue.buffer=buffer
  cue.offset=cue.intro?0:.25+cue.overlap
 }catch(error){console.warn('Music unavailable',name,error);cue.failed=true}
}
function requestCue(name){
 const cue=levelScore[name]
 if(cue.requested)return
 cue.requested=true
 const script=document.createElement('script')
 script.src='audio/music/'+name+'.js'
 script.onload=()=>script.remove()
 script.onerror=()=>{cue.failed=true;script.remove()}
 document.head.appendChild(script)
}
function stopCue(cue,reset){
 if(cue.source){
  const at=cue.offset+audio.currentTime-cue.started
  cue.offset=at<cue.loopStart?at:cue.loopStart+(at-cue.loopStart)%cue.period
  cue.source.stop();cue.source.disconnect();cue.gain.disconnect()
  cue.source=null
 }
 if(reset)cue.offset=cue.intro?0:.25+cue.overlap
 cue.level=0
}
function syncScore(dt){
 if(!audio)return
 const facility=route==='below'
 const lab=facility&&room>=3&&room<=5
 const terminal=(facility&&room===6)||(upstairs&&!lifting)||['stairs','station','ride','stop','tracks'].includes(route)
 if(scene==='tunnel'&&lifting>0&&!muted)requestCue('terminal')
 const inside=scene==='tunnel'&&(terminal||lab||inCasa()&&!atWisdomShrine())&&!home&&hp>0
 const active=inside&&!paused&&!testing&&!muted&&!document.hidden
 // Allow a little over a second at full speed for the ramp crossfade.
 const rampCue=12200-430
 const name=lab?'lab':terminal?'terminal':x<rampCue?'cell':jail?.inCave?'cavern':'plaza'
 if(active){
  requestCue(name)
  if(lab&&room===5)requestCue('terminal')
  if(inCasa()&&x>10700&&x<rampCue)requestCue('plaza')
  if(inCasa()&&x>21600)requestCue('cavern')
 }
 for(const [key,cue] of Object.entries(levelScore)){
  if(!active){stopCue(cue,!inside);continue}
  if(!cue.buffer)continue
  const selected=key===name
  if(selected&&!cue.source){
   const src=audio.createBufferSource(),gain=audio.createGain()
   src.buffer=cue.buffer;src.loop=true;src.loopStart=cue.loopStart;src.loopEnd=cue.loopStart+cue.period
   gain.gain.value=0;src.connect(gain).connect(audio.destination)
   cue.source=src;cue.gain=gain;cue.started=audio.currentTime;cue.level=0
   src.start(cue.started,cue.offset)
  }
  if(!cue.source)continue
  if(!selected&&!levelScore[name].buffer&&!levelScore[name].failed)continue
  const target=selected?(activePA?.28:1):0
  const speed=activePA?3:terminal||lab?5:name==='cavern'?.85:x>=rampCue&&x<12200?.95:.48
  cue.level+=clamp(target-cue.level,-dt*speed,dt*speed)
  cue.gain.gain.setTargetAtTime(cue.volume*Math.sin(cue.level*Math.PI/2),audio.currentTime,.035)
  if(!selected&&cue.level===0)stopCue(cue,false)
 }
}
