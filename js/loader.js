// Memuat tiap bagian HTML, lalu menjalankan skripnya berurutan
(async()=>{
  const app=document.getElementById('app');
  try{
    const parts=await Promise.all(['home','about','portfolio','contact'].map(async n=>{const r=await fetch(`html/${n}.html`);if(!r.ok)throw Error(n);return r.text()}));
    app.innerHTML=parts.join('');
  }catch(e){app.textContent='Gagal memuat halaman. Buka lewat server (Live Server atau Vercel).';return}
  for(const n of ['config','background','home','portfolio','contact','main']){const s=document.createElement('script');s.src=`js/${n}.js`;s.async=false;document.body.append(s)}
})();
