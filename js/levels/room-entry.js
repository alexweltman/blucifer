function roomEntry(n,save=false,walking=false){
 if(!walking)visited=[]
 belt=n===6?newBelt():null
 if(n===5)seal=walking?1:0
 opening=n===1?1:0;rupture=-1;enteredTesting=false;glass=[]
 room=n;route='below';scene='tunnel';upstairs=false;lifting=0;live=false
 const [,width,cover,meds,foes]=rooms[n]
 naveWidth=width;elapsed=exitTimer=doorTime=0;doorOpen=scanned=prayer=paused=false
 release();x=n===5?205:165;y=642;mouse={x:980,y:514};ground=true
 walk=cam=v=vy=hitStop=punchTime=throwCD=reload=flash=cd=hurt=pickupUntil=0
 boxes.splice(0,boxes.length,...cover);supplies=meds.map(provisions)
 waves=[];loot=n===7?plazaLoot():[];shots=[];fx=[];blast=[];ray=null;targets=foes.map(newFoe)
 blessing=n!==0
 if(!n){charge=0;hp=100}
 if(n===1)grenades=Math.max(1,grenades)
 if(n===2)loot.push({x:292,i:1,t:0})
 if(n>0&&n<7){
  for(let id of bag)ammo[id]=Math.max(ammo[id]||0,guns[id][1]*(n===5?Math.max(5,Math.ceil(3100/(guns[id][1]*guns[id][3]*guns[id][4]))):2))
  if(n===4||n===6)grenades=Math.max(2,grenades)
  if(n===5)hp=Math.max(70,hp)
  if(n===6)hp=Math.max(40,hp)
 }
 if(save){
  sound(n===4?'brake':n===5?'thunder':'rack')
  reachCheckpoint(chapterIDs[n])
 }
}
function cathedralStart(){roomEntry(0)}
function awaken(ready=false){blessing=true;charge=ready?capacity:0;hp=100}
function heed(){
 awaken();sound('prayers');release();prayer=true
 reachCheckpoint(14)
}
