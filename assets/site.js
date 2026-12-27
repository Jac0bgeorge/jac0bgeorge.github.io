// Menu button on small screens
(()=>{const top=document.querySelector('.top'),b=top.querySelector('.mb');
const set=o=>{top.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.lastChild.textContent=o?'Close':'Menu'};
b.addEventListener('click',()=>set(!top.classList.contains('open')));
top.querySelector('.lnk').addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
document.addEventListener('pointerdown',e=>{if(!top.contains(e.target))set(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&top.classList.contains('open')){set(false);b.focus()}});
addEventListener('pageshow',()=>set(false));
})();
// Visitor count. Each browser is counted once, on the live site only. If the counter service is down, nothing shows.
(()=>{const box=document.getElementById('count');if(!box||location.hostname!=='jac0bgeorge.github.io')return;
const api='https://abacus.jasoncameron.dev/',key='/jac0bgeorge.github.io/visitors';let seen=null;
try{seen=localStorage.getItem('counted')}catch{}
fetch(api+(seen?'get':'hit')+key).then(r=>r.ok?r.json():Promise.reject()).then(d=>{
 if(!Number.isFinite(d.value))return;try{localStorage.setItem('counted','1')}catch{}
 box.textContent=d.value.toLocaleString('en')+(d.value===1?' visitor so far':' visitors so far')}).catch(()=>{});
})();
