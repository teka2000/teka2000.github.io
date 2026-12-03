// reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// typing roles
let roles=['Programmer','Ad Designer','Marketer','Video Editor','Gamer'];
let ri=0,ci=0,del=false;const out=document.getElementById('role');
(function tick(){const w=roles[ri];ci+=del?-1:1;out.textContent=w.slice(0,ci);
 let t=del?45:95;if(!del&&ci===w.length){del=true;t=1400}else if(del&&ci===0){del=false;ri=(ri+1)%roles.length;t=300}
 setTimeout(tick,t)})();
// cursor glow
const g=document.getElementById('glow');
addEventListener('pointermove',e=>{g.style.transform=`translate(${e.clientX-280}px,${e.clientY-280}px)`});
// card tilt + spotlight
document.querySelectorAll('.tilt').forEach(c=>{
 c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  c.style.setProperty('--mx',x+'px');c.style.setProperty('--my',y+'px');
  c.style.transform=`perspective(800px) rotateX(${(.5-y/r.height)*6}deg) rotateY(${(x/r.width-.5)*6}deg)`});
 c.addEventListener('pointerleave',()=>{c.style.transform=''});
});
// particles
let PC='#89E900',PR='137,233,0';
function readTheme(){const s=getComputedStyle(document.documentElement);PC=s.getPropertyValue('--lime').trim()||PC;PR=s.getPropertyValue('--rgb').trim()||PR}
const cv=document.getElementById('bg'),cx=cv.getContext('2d');let W,H,P=[];
function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight;P=Array.from({length:Math.min(70,W/18|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3}))}
rs();addEventListener('resize',rs);
(function draw(){cx.clearRect(0,0,W,H);
 for(const p of P){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;cx.fillStyle=PC;cx.fillRect(p.x,p.y,2,2)}
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const a=P[i],b=P[j],d=Math.hypot(a.x-b.x,a.y-b.y);
  if(d<130){cx.strokeStyle=`rgba(${PR},${.16*(1-d/130)})`;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}
 requestAnimationFrame(draw)})();
document.getElementById('y').textContent=new Date().getFullYear();
if(location.search.includes('static')){document.documentElement.classList.add('static');document.querySelectorAll('.reveal').forEach(e=>e.classList.add('in'))}

// ---- theme + language ----
const I18N={"en": {"nav_about": "About", "nav_skills": "Skills", "nav_work": "Work", "nav_contact": "Contact", "theme": "Theme", "avail": "AVAILABLE FOR PROJECTS", "h1a": "YOSEIF", "h1b": "TEKA", "im": "I'm a", "lead": "I build things, design ads and grow brands. Learning by doing, shipping real projects.", "see": "See my work", "hi": "Say hi", "k1": "About", "h2a": "Hands-on, curious, always building.", "a1": "I'm Yoseif, known online as TEKA. I'm a business information systems student in Egypt, aiming at programming and AI.", "a2": "I design ads, work in marketing and edit video. I learn by doing, so every skill here comes from real practice.", "k2": "What I do", "s1t": "Programming", "s1p": "Apps, websites and desktop applications. Web basics and AI tools. Growing project by project.", "s2t": "Ad Design", "s2p": "Bold, clean visuals for social media and campaigns.", "s3t": "Marketing", "s3p": "Social media management and content that gets attention.", "s4t": "Video Editing", "s4p": "Promo videos, reels and cinematic edits.", "s5t": "Data &amp; Computers", "s5p": "Data entry, data analysis and solid everyday computer skills.", "s6t": "Gaming", "s6p": "A real love for games, hardware and tech.", "k3": "Work", "p1t": "TEKA Intro Video", "p1p": "A 25 second promo intro in 4K, vertical and landscape. Motion, type and sound.", "c1": "Video", "c2": "Motion", "p2t": "Mobile App", "p2p": "A mobile app I'm working on. Not released yet.", "c3": "App", "p3t": "Website", "p3p": "A website I'm working on. Not released yet.", "c4": "Web", "p4t": "Desktop Application", "p4p": "A desktop app I'm working on. Not released yet.", "c5": "Desktop", "k4": "Contact", "big": "LET'S BUILD<br>SOMETHING.", "tg": "Message me on WhatsApp", "foot": "YOSEIF TEKA", "wip": "IN PROGRESS"}, "ar": {"nav_about": "نبذة", "nav_skills": "مهاراتي", "nav_work": "أعمالي", "nav_contact": "تواصل", "theme": "الألوان", "avail": "متاح لمشاريع جديدة", "h1a": "يوسف", "h1b": "تيكا", "im": "أنا", "lead": "بعمل حاجات من الصفر، وبصمم إعلانات، وبكبّر البراندات. بتعلم بالتجربة وبنفذ مشاريع حقيقية.", "see": "شوف أعمالي", "hi": "قول أهلاً", "k1": "نبذة عني", "h2a": "بجرّب بإيدي، فضولي، ودايمًا ببني حاجة.", "a1": "أنا يوسف، معروف أونلاين باسم TEKA. طالب نظم معلومات الأعمال في مصر، وهدفي البرمجة والذكاء الاصطناعي.", "a2": "بصمم إعلانات، وبشتغل في التسويق، وبعمل مونتاج فيديو. بتعلم بالتجربة، فكل مهارة هنا جاية من تطبيق حقيقي.", "k2": "بعمل إيه", "k3": "أعمالي", "k4": "تواصل", "big": "يلا نبني<br>حاجة.", "tg": "كلمني على واتساب", "foot": "يوسف تيكا", "s1t": "برمجة", "s1p": "تطبيقات ومواقع وبرامج ديسكتوب. أساسيات الويب وأدوات الذكاء الاصطناعي. بكبر مشروع بعد مشروع.", "s2t": "تصميم إعلانات", "s2p": "تصميمات جريئة ونظيفة للسوشيال ميديا والحملات.", "s3t": "تسويق", "s3p": "إدارة سوشيال ميديا ومحتوى بيشد الانتباه.", "s4t": "مونتاج فيديو", "s4p": "فيديوهات ترويجية وريلز ومونتاج سينمائي.", "s5t": "بيانات وكمبيوتر", "s5p": "إدخال بيانات وتحليلها ومهارات كمبيوتر قوية في الاستخدام اليومي.", "s6t": "جيمنج", "s6p": "حب حقيقي للألعاب والهاردوير والتقنية.", "p1t": "فيديو تعريفي TEKA", "p1p": "فيديو ترويجي 25 ثانية بدقة 4K، طولي وعرضي. حركة وخطوط وصوت.", "c1": "فيديو", "c2": "موشن", "p2t": "تطبيق موبايل", "p2p": "تطبيق موبايل لسه شغال عليه. لسه منزلش.", "c3": "تطبيق", "p3t": "موقع إلكتروني", "p3p": "موقع ويب لسه شغال عليه. لسه منزلش.", "c4": "ويب", "p4t": "برنامج ديسكتوب", "p4p": "برنامج ديسكتوب لسه شغال عليه. لسه منزلش.", "c5": "ديسكتوب", "wip": "شغال عليه"}};
const ROLES={en:['Programmer','Ad Designer','Marketer','Video Editor','Gamer'],ar:['مبرمج','مصمم إعلانات','مسوّق','محرر فيديو','جيمر']};
const BADGE={en:"OPEN TO WORK \u2022 LET'S BUILD \u2022 OPEN TO WORK \u2022 ",ar:"\u0645\u062a\u0627\u062d \u0644\u0644\u0639\u0645\u0644 \u2022 \u064a\u0644\u0627 \u0646\u0628\u0646\u064a \u2022 \u0645\u062a\u0627\u062d \u0644\u0644\u0639\u0645\u0644 \u2022 "};
const MARQ={en:['PROGRAMMING','AD DESIGN','MARKETING','VIDEO EDITING','GAMING','AI TOOLS'],ar:['برمجة','تصميم إعلانات','تسويق','مونتاج فيديو','جيمنج','أدوات الذكاء الاصطناعي']};
const root=document.documentElement;
const store={get(k,d){try{return localStorage.getItem(k)||d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
function setTheme(t){root.setAttribute('data-theme',t);store.set('teka-theme',t);
 document.querySelector('meta[name=theme-color]').setAttribute('content',t==='forest'?'#064734':'#222222');readTheme()}
function setLang(l){root.lang=l;root.dir=l==='ar'?'rtl':'ltr';store.set('teka-lang',l);
 document.querySelectorAll('[data-i]').forEach(el=>{const v=I18N[l][el.dataset.i];if(v!=null)el.innerHTML=v});
 roles=ROLES[l];ri=0;ci=0;del=false;
 document.querySelectorAll('.track').forEach(t=>{const sp=t.querySelectorAll('span');sp.forEach((s,i)=>{s.textContent=MARQ[l][i%MARQ[l].length]})});
 document.title=l==='ar'?'يوسف تيكا | بورتفوليو':'YOSEIF TEKA | Portfolio';
 document.getElementById('langBtn').textContent=l==='ar'?'AR | English':'EN | عربي';
 document.getElementById('themeBtn').setAttribute('aria-label',l==='ar'?'غيّر الألوان':'Switch theme');
 document.getElementById('langBtn').setAttribute('aria-label',l==='ar'?'Switch to English':'التبديل للعربي')}
document.getElementById('themeBtn').addEventListener('click',()=>setTheme(root.dataset.theme==='forest'?'lime':'forest'));
document.getElementById('langBtn').addEventListener('click',()=>setLang(root.lang==='ar'?'en':'ar'));
const qs=new URLSearchParams(location.search);
setTheme((qs.get('theme')||store.get('teka-theme','lime'))==='forest'?'forest':'lime');
setLang((qs.get('lang')||store.get('teka-lang','en'))==='ar'?'ar':'en');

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

