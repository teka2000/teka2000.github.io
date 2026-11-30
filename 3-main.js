// reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// typing roles
const roles=['Programmer','Ad Designer','Marketer','Video Editor','Gamer'];
let ri=0,ci=0,del=false;const out=document.getElementById('role');
(function tick(){const w=roles[ri];ci+=del?-1:1;out.textContent=w.slice(0,ci);
 let t=del?45:95;if(!del&&ci===w.length){del=true;t=1400}else if(del&&ci===0){del=false;ri=(ri+1)%roles.length;t=300}
 setTimeout(tick,t)})();
// cursor glow
const g=document.getElementById('glow');
addEventListener('pointermove',e=>{g.style.transform=`translate(${e.clientX-260}px,${e.clientY-260}px)`});
// card tilt + spotlight
document.querySelectorAll('.tilt').forEach(c=>{
 c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  c.style.setProperty('--mx',x+'px');c.style.setProperty('--my',y+'px');
  c.style.transform=`perspective(800px) rotateX(${(.5-y/r.height)*6}deg) rotateY(${(x/r.width-.5)*6}deg)`});
 c.addEventListener('pointerleave',()=>{c.style.transform=''});
});
// particles
const cv=document.getElementById('bg'),cx=cv.getContext('2d');let W,H,P=[];
function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight;P=Array.from({length:Math.min(70,W/18|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3}))}
rs();addEventListener('resize',rs);
(function draw(){cx.clearRect(0,0,W,H);
 for(const p of P){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;cx.fillStyle='#49DDE4';cx.fillRect(p.x,p.y,2,2)}
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const a=P[i],b=P[j],d=Math.hypot(a.x-b.x,a.y-b.y);
  if(d<130){cx.strokeStyle=`rgba(73,221,228,${.18*(1-d/130)})`;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}
 requestAnimationFrame(draw)})();
document.getElementById('y').textContent=new Date().getFullYear();
if(location.search.includes('static')){document.documentElement.classList.add('static');document.querySelectorAll('.reveal').forEach(e=>e.classList.add('in'))}

// ---- polish: scroll progress bar + nav shadow + count-up stats ----
(function(){
 const bar=document.createElement('div');bar.id='prog';document.body.appendChild(bar);
 const nav=document.querySelector('.nav');
 function onScroll(){const h=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')';nav.style.boxShadow=scrollY>30?'0 10px 30px -18px rgba(0,0,0,.6)':'none'}
 addEventListener('scroll',onScroll,{passive:true});onScroll();
 document.querySelectorAll('.stat b').forEach(b=>{
  const m=b.textContent.trim().match(/^(\d+)(\D*)$/);if(!m)return;
  const end=+m[1],suf=m[2];let done=false;
  new IntersectionObserver((es,o)=>{if(es[0].isIntersecting&&!done){done=true;o.disconnect();const t0=performance.now();
   (function step(t){const p=Math.min(1,(t-t0)/1000);b.textContent=Math.round(end*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(step)})(t0)}},{threshold:.6}).observe(b);
 });
})();
