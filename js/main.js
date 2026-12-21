const links=document.querySelectorAll('nav a');
addEventListener('scroll',()=>{let id='home';document.querySelectorAll('section').forEach(s=>{if(s.getBoundingClientRect().top<innerHeight/2)id=s.id});links.forEach(a=>a.classList.toggle('on',a.hash=='#'+id))},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)e.target.style.setProperty('--y',e.boundingClientRect.top<0?'-40px':'40px');e.target.classList.toggle('in',e.isIntersecting)}),{rootMargin:'-70px 0px 0px'});
io.observe(h1);document.querySelectorAll('h2,.hi,.foto,.about>p,.box:not(#modal .box,#list .box),.soc,.tabs').forEach(e=>{e.classList.add('rv');e.style.setProperty('--i',[...e.parentNode.children].indexOf(e)%4);io.observe(e)});
const pill=document.getElementById('pill');let cur;
function move(force){const a=document.querySelector('nav a.on');if(a===cur&&!force)return;cur=a;pill.style.width=a.offsetWidth+'px';pill.style.translate=a.offsetLeft+'px';pill.classList.add('go');setTimeout(()=>pill.classList.remove('go'),200)}
addEventListener('scroll',()=>move(),{passive:true});addEventListener('resize',()=>move(true));move();

if(location.hash)document.querySelector(location.hash)?.scrollIntoView();
