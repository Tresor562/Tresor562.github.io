/* HONTYX × HONTAVYR: Laurent-inspired atmospheric effects */
(()=>{'use strict';
const mq=matchMedia('(prefers-reduced-motion: reduce)');
const off=()=>mq.matches||document.documentElement.classList.contains('motion-off');
const items=[...document.querySelectorAll('main section, main .project-card, main .journey-step, main .glass, main .section-heading')];
items.forEach(el=>{if(!el.classList.contains('hv-reveal'))el.classList.add('hv-reveal')});
const io=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('hv-visible');io.unobserve(e.target)}})},{threshold:.08,rootMargin:'0px 0px -25px 0px'});
items.forEach(el=>io.observe(el));
document.querySelectorAll('.project-card,.glass').forEach(el=>el.classList.add('hv-shine'));
const canvas=document.createElement('canvas');canvas.id='hv-ambient';canvas.setAttribute('aria-hidden','true');document.body.prepend(canvas);
const ctx=canvas.getContext('2d',{alpha:true});if(!ctx)return;
let w=0,h=0,dpr=1,stars=[],raf=0,mouse={x:-9999,y:-9999};
function resize(){w=innerWidth;h=innerHeight;dpr=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.floor(w*dpr);canvas.height=Math.floor(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);stars=Array.from({length:Math.min(65,Math.floor(w/24))},()=>({x:Math.random()*w,y:Math.random()*h,rad:.5+Math.random()*1.3,speed:.08+Math.random()*.24,phase:Math.random()*6.28,cyan:Math.random()>.38}))}
function frame(t){if(off()||document.hidden){raf=0;return}ctx.clearRect(0,0,w,h);for(const p of stars){p.y-=p.speed;if(p.y<0)p.y=h;p.x+=Math.sin(t*.0003+p.phase)*.07;let dx=p.x-mouse.x,dy=p.y-mouse.y,near=Math.max(0,1-Math.hypot(dx,dy)/190);ctx.beginPath();ctx.fillStyle=p.cyan?'rgba(64,221,255,'+(.19+near*.5)+')':'rgba(255,159,59,'+(.13+near*.45)+')';ctx.arc(p.x,p.y,p.rad+near*.7,0,Math.PI*2);ctx.fill()}raf=requestAnimationFrame(frame)}
function play(){if(!raf&&!off()&&!document.hidden)raf=requestAnimationFrame(frame)}
function stop(){if(raf)cancelAnimationFrame(raf);raf=0;ctx.clearRect(0,0,w,h)}
addEventListener('resize',()=>{resize();play()},{passive:true});
addEventListener('pointermove',e=>{mouse.x=e.clientX;mouse.y=e.clientY},{passive:true});
document.addEventListener('visibilitychange',()=>document.hidden?stop():play());
mq.addEventListener('change',()=>off()?stop():play());
document.querySelector('#motion-toggle')?.addEventListener('click',()=>setTimeout(()=>off()?stop():play(),0));
if(matchMedia('(hover:hover) and (pointer:fine)').matches){document.querySelectorAll('.project-card,.glass').forEach(el=>{el.classList.add('hv-pointer-glow');el.addEventListener('pointermove',e=>{if(off())return;let r=el.getBoundingClientRect();el.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');el.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%')},{passive:true})})}
resize();play();
})();