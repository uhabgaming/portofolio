const h1=document.querySelector('h1');let n=0;h1.setAttribute('aria-label','Welcome to my portofolio');
h1.innerHTML=['WELCOME TO MY','PORTOFOLIO'].map(l=>[...l].map(ch=>`<span aria-hidden="true" style="--i:${n++}">${ch}</span>`).join('')).join('<br>');
