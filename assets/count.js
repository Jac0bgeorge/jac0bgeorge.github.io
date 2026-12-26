// Visitor count. Each browser is counted once, on the live site only. If the counter service is down, nothing shows.
(()=>{const box=document.getElementById('count');if(!box||location.hostname!=='jac0bgeorge.github.io')return;
const api='https://abacus.jasoncameron.dev/',key='/jac0bgeorge.github.io/visitors';let seen=null;
try{seen=localStorage.getItem('counted')}catch{}
fetch(api+(seen?'get':'hit')+key).then(r=>r.ok?r.json():Promise.reject()).then(d=>{
 if(!Number.isFinite(d.value))return;try{localStorage.setItem('counted','1')}catch{}
 box.textContent=d.value.toLocaleString('en')+(d.value===1?' visitor so far':' visitors so far')}).catch(()=>{});
})();
