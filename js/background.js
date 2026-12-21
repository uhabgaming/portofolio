const c=document.getElementById('c'),x=c.getContext('2d');let W,H,mx=.5;
function size(){W=c.width=innerWidth;H=c.height=innerHeight}size();addEventListener('resize',()=>{size();draw(0)});
addEventListener('pointermove',e=>mx=e.clientX/W);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function draw(t){x.clearRect(0,0,W,H);x.globalAlpha=.4;const g=x.createLinearGradient(0,0,W,0);g.addColorStop(0,'#3b82f6');g.addColorStop(1,'#a855f7');x.strokeStyle=g;
for(let i=0;i<34;i++){x.beginPath();for(let px=0;px<=W+12;px+=12){const u=px/W,p=Math.sin((u-mx*.3)*3.14);const y=H*.55+Math.sin(u*5+t/2400+i*.11)*H*.2*p+Math.sin(u*11-t/3100+i*.23)*H*.07+(i-17)*5*Math.cos(u*4+t/4000);px?x.lineTo(px,y):x.moveTo(px,y)}x.stroke()}
if(!still&&t!==0)requestAnimationFrame(draw)}
draw(0);if(!still)requestAnimationFrame(draw);
