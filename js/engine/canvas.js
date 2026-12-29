let canvas=document.querySelector('canvas'),c=canvas.getContext('2d'),ink='#101529',gold='#ffca51',white='#fff1d5',red='#ff4745',cyan='#67ecff',floor=642
function rect(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function path(d,f,s,w=2){let p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}}
function dot(x,y,r,f){c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function label(t,x,y,n,f=white,a='left'){c.fillStyle=f;c.textAlign=a;c.font='bold '+n+'px monospace';c.fillText(t,x,y)}
function at(x,y,fn){c.save();c.translate(x,y);fn();c.restore()}
function grad(y,b,...colors){let g=c.createLinearGradient(0,y,0,b);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function sky(cam){
rect(0,0,1440,645,grad(0,520,'#333467','#aa6584','#ff946d','#ffda88'))
at(-cam*.12,0,()=>{
c.shadowColor='#ffb457';c.shadowBlur=65;dot(965,309,111,'#ffe79a');c.shadowBlur=0
for(let i=0;i<32;i++)at((i*397)%1740,120+i*191%229,()=>{c.scale(.5+i%5*.27,1);path('M-160 0L-40 -5L15 -13L90 -10L136 -3L260 0Z',i%2?'#ffb87855':'#84466b44')})
for(let k=0;k<3;k++)for(let i=0;i<19;i++)at(i*109-k*44,310+54*k+Math.sin(i*7.8+k)*43,()=>{
path('M-180 170L-51 34L-33 30L0 0L29 26L43 29L169 170V290H-180Z',['#ae6176','#70496a','#433c61'][k])
path('M0 0L-12 28L-24 22L-57 54L-51 34L-33 30Z',k?'#cc7780':'#ffc194')})
})
at(0,0,()=>{
at(1250-((time*46+210)%1900-210),198+Math.sin(time*.2)*30,()=>{c.rotate(-.1);path('M-82 0Q-72 -11 -50 -9L-19 -9L22 -40H36L10 -8L62 -7L83 -26H91L84 -2L97 1L63 4L8 7L39 22H25L-17 8H-58Q-79 7 -82 0', '#37304d');dot(90,-25,2,red)})
})
at(-cam*.36,0,()=>{
for(let x=0;x<2210;x+=72){rect(x,486-x%47,72,110,'#302e4d');for(let j=0;j<5;j++)rect(x+5+j*13,496,9,4,j%3?'#fa996a':'#82728b')}
at(1196,0,()=>{rect(-18,311,36,210,'#393251');rect(-18,311,8,210,'#b36370');rect(-2,207,4,90,ink);dot(0,207,4,red);rect(-23,260,46,25,'#342c47');path('M-51 278H51L33 321H-33Z',ink);path('M-42 285H42L33 302H-33Z','#ac6172');for(let j=-32;j<36;j+=13)rect(j,284,4,20,ink);rect(-40,309,80,5,'#70506a')})
for(let i=0;i<8;i++)at(20+i*139,489,()=>{c.scale(1,i%3==1?1.22:.83);path('M-117 0Q-24 -14 0 -128Q26 -19 118 0Z','#ffbc95','#965774');path('M0 -128Q26 -19 118 0H-18Q8 -35 0 -128','#ad6276');path('M0 -128Q19 -22 51 0H22Z','#e68a80');rect(-1,-140,2,17,ink)})
rect(0,489,1100,43,'#282640');for(let i=0;i<70;i++)rect(i*16,494,12,22,i%4?'#81495e':'#ff9864')
})
rect(0,527,1440,120,grad(527,640,'#58425c','#25273f'))
for(let i=0;i<20;i++){let x=i*90-cam*.6%90;rect(x,540,55,3,'#be7a75');dot(x,529,2,gold);rect(x,554,4,68,ink)}
for(let j=0;j<5;j++)rect(0,561+j*11,1440,2,'#15193099')
rect(0,618,1440,24,'#191d32')
}
