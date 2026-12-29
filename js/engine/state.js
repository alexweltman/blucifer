let supplies=[],waves=[],pickupMsg='',pickupUntil=0
let time=0,cam=0,x,y,v,vy,duck,ground,walk,hp,bag,slot,ammo,mag,loot,targets,shots,fx,cd,reload,hurt,score,live=false,paused=false,flash=0,jump=0,keys={},mouse={x:890,y:472},fire=false
const boxes=[522,1120,1790,2370],clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
