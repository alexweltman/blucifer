let last=performance.now()
function frame(now){if(!reload&&reloadSource)stopReloadFX();let dt=Math.min(.05,(now-last)/1000);last=now;
syncTramAudio();syncDroneBuzz();syncMachinery();syncPowers();syncTombMusic(dt);syncScore(dt)
if(scene!=='oracle'||testing||home)gospelAudio?.pause()
if(scene!=='bolt'||testing||home||document.hidden)strikeAudio?.pause()
if(scene==='bolt'&&document.hidden)dt=0
if(testing){canvas.style.cursor='default';draw();testMenu();requestAnimationFrame(frame);return}
canvas.style.cursor=home?(menuAt()>=0?'pointer':'default'):'none'
if(home){titleMenu();requestAnimationFrame(frame);return}
if(scene==='oracle')storyTick(dt)
else if(!paused)clock+=dt
if(scene=='oracle'||scene=='bolt'){
 time+=dt
 if(scene=='bolt'){
 if(strikeAudio&&!strikeAudio.paused&&strikeAudio.currentTime>0)clock=strikeAudio.currentTime
 if(!strikeAudio||strikeAudio.error)for(let t of strikes.slice(1))if(clock-dt<t&&clock>=t)sound('thunder')
 if(strikeAudio&&strikeAudio.paused&&!strikeAudio.ended&&!strikeAudio.error&&clock>.15&&clock<endAwakening&&strikeAudio.currentTime>.05){
  strikeAudio.currentTime=clock;strikeAudio.play().catch(()=>{})
 }
 if(clock>=endAwakening){strikeAudio?.pause();change('tunnel');reachCheckpoint(1)}
 }
 dt=0
}
while(dt>0&&!paused&&hp>0){let n=Math.min(.004,dt);step(n);dt-=n}draw()

campaignOverlay()
if(localBuild&&(scene==='oracle'&&storyPaused||paused)){rect(1192,24,218,36,'#0d1327dc');label('C   Checkpoints',1301,48,18,white,'center')}
requestAnimationFrame(frame)}
requestAnimationFrame(frame)
