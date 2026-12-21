const head=()=>({apikey:SB_KEY,...(SB_KEY.startsWith('eyJ')&&{Authorization:'Bearer '+SB_KEY})});
async function api(path,opt={}){if(!SB_URL||!SB_KEY)throw Error('Supabase belum disambungkan.');const r=await fetch(SB_URL+path,{...opt,headers:{...head(),...opt.headers}});if(!r.ok)throw Error('Gagal terhubung ke server. Coba lagi.');return r}
const post=(t,o)=>api('/rest/v1/'+t,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(o)});
async function load(){try{const rows=await(await api('/rest/v1/comments?select=name,body,avatar_url&order=created_at.desc&limit=50')).json();
document.getElementById('cms').replaceChildren(...rows.map(c=>{const d=document.createElement('div'),a=document.createElement(c.avatar_url?'img':'i'),t=document.createElement('div'),b=document.createElement('b'),p=document.createElement('p');d.className='cm';if(c.avatar_url){a.src=c.avatar_url;a.alt=''}b.textContent=c.name;p.textContent=c.body;t.append(b,p);d.append(a,t);return d}))}catch(e){}}
function wire(id,send,ok){const f=document.getElementById(id);f.onsubmit=async e=>{e.preventDefault();const s=f.querySelector('[role=status]'),b=f.querySelector('button');b.disabled=true;s.textContent='Mengirim...';try{await send(Object.fromEntries(new FormData(f)));f.reset();s.textContent=ok}catch(x){s.textContent=x.message}b.disabled=false}}
wire('fm',d=>post('messages',d),'Pesan terkirim.');
wire('fc',async({photo,...d})=>{if(photo.size){if(photo.size>5242880)throw Error('Foto maksimal 5 MB.');const p=crypto.randomUUID();await api('/storage/v1/object/avatars/'+p,{method:'POST',headers:{'Content-Type':photo.type},body:photo});d.avatar_url=SB_URL+'/storage/v1/object/public/avatars/'+p}await post('comments',d);await load()},'Komentar terkirim.');
load();
