// Isi karya Anda di sini: [judul, keterangan]
const data={Projects:[['Website portofolio','Halaman ini: profil, karya, dan kontak.']],Certificates:[],Awards:[]};
const list=document.getElementById('list'),bs=document.querySelectorAll('.tabs button');
function show(k){list.innerHTML=data[k].map(([t,d])=>`<div class="box"><h3>${t}</h3><p>${d}</p></div>`).join('')||'<div class="box"><p>Belum ada data. Segera ditambahkan.</p></div>';bs.forEach(b=>b.setAttribute('aria-pressed',b.textContent==k))}
bs.forEach(b=>b.onclick=()=>show(b.textContent));show('Projects');
const vt=f=>document.startViewTransition&&!still?document.startViewTransition(f):f();
bs.forEach(b=>b.onclick=()=>vt(()=>{show(b.textContent);list.querySelectorAll('.box').forEach((e,i)=>e.style.viewTransitionName='c'+i)}));
const modal=document.getElementById('modal'),mb=modal.firstElementChild;let src;
list.onclick=e=>{src=e.target.closest('.box');if(!src||!src.querySelector('h3'))return;src.style.viewTransitionName='share';vt(()=>{src.style.viewTransitionName='';mb.querySelector('h3').textContent=src.querySelector('h3').textContent;mb.querySelector('p').textContent=src.querySelector('p').textContent;mb.style.viewTransitionName='share';modal.hidden=false})};
function shut(){if(modal.hidden)return;const t=vt(()=>{modal.hidden=true;mb.style.viewTransitionName='';src.style.viewTransitionName='share'});const end=()=>src.style.viewTransitionName='';t?t.finished.then(end):end()}
mb.querySelector('button').onclick=shut;addEventListener('keydown',e=>e.key=='Escape'&&shut());
