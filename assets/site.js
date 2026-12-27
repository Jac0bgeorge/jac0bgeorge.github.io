// Menu button on small screens
(()=>{const top=document.querySelector('.top'),b=top.querySelector('.mb');
const set=o=>{top.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.lastChild.textContent=o?'Close':'Menu'};
b.addEventListener('click',()=>set(!top.classList.contains('open')));
top.querySelector('.lnk').addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
document.addEventListener('pointerdown',e=>{if(!top.contains(e.target))set(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&top.classList.contains('open')){set(false);b.focus()}});
addEventListener('pageshow',()=>set(false));
})();
// Header: matches the dark opening, turns white after it, hides on the way down and returns on the way up
(()=>{const top=document.querySelector('.top'),first=document.querySelector('main>section');let y=scrollY,t=0;
const f=()=>{t=0;const n=Math.max(0,scrollY);top.classList.toggle('past',n>first.offsetHeight-70);if(Math.abs(n-y)>6){top.classList.toggle('up',n>y&&n>320);y=n}};
addEventListener('scroll',()=>{t=t||requestAnimationFrame(f)},{passive:true});f();
})();
// Motion: only for things below the first screen, and never if the visitor prefers less of it
(()=>{if(!('IntersectionObserver'in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const below=e=>e.getBoundingClientRect().top>innerHeight*.9,q=s=>[...document.querySelectorAll(s)];
const see=(fn,m)=>new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){o.unobserve(e.target);fn(e.target)}}),{rootMargin:`0px 0px ${m} 0px`});
const show=see(e=>e.classList.add('sh'),'-7%');
const sets=['.lead>*,main .sec h2,footer h2','.figs>div','.role,.work,.li,.job','.pair,.sub,.gap,.cb','.args>div,.steps>div,.flow>div,.cond>div,.gates>div,.edu>div','.ses>*,.tri>div,.grp,.pano','.ab>div,.halves>div,.mx,.two>div'];
const seen=new Set();for(const s of sets)for(const e of q(s)){if(!below(e)||(innerWidth<861&&e.closest('.swipe'))||seen.has(e)||[...seen].some(p=>p.contains(e)))continue;seen.add(e);
 const i=[...e.parentNode.children].indexOf(e);e.classList.add('rv');e.style.setProperty('--d',matchMedia('(max-width:860px)').matches||!e.matches('.figs>div,.args>div,.steps>div,.flow>div,.cond>div,.gates>div,.tri>div,.edu>div,.lead>*')?'0s':Math.min(i,4)*.08+'s');show.observe(e);
 e.addEventListener('transitionend',ev=>{if(ev.target===e&&ev.propertyName==='transform'){e.classList.remove('rv','sh');e.style.removeProperty('--d')}})}
// Charts draw themselves once
const draw=see(e=>{e.classList.add('go');setTimeout(()=>e.classList.remove('gr','wp','dt','go'),2400)},'-14%');
for(const [s,c,k] of[['.sub>div:last-child,.gap,.cb,.gold','gr','i'],['#rows,.plot,.loop','wp',''],['#grid','dt','.dot']])for(const e of q(s)){if(!below(e))continue;e.classList.add(c);if(k)e.querySelectorAll(k).forEach((x,i)=>x.style.setProperty('--n',i));draw.observe(e)}
// Headline numbers count up to their value
const num=see(e=>{const full=e.textContent,m=full.match(/[\d,]*\.?\d+/);if(!m)return;const to=parseFloat(m[0].replace(/,/g,''));if(!to)return;const dp=(m[0].split('.')[1]||'').length,t0=performance.now(),D=1100;
 const f=t=>{const p=Math.min(1,(t-t0)/D),v=to*(1-(1-p)**4);e.textContent=p<1?full.replace(m[0],v.toLocaleString('en',{minimumFractionDigits:dp,maximumFractionDigits:dp})):full;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)},'-7%');
q('.figs .serif').filter(below).forEach(e=>num.observe(e));
})();
// Visitor count. Each browser is counted once, on the live site only. If the counter service is down, nothing shows.
(()=>{const box=document.getElementById('count');if(!box||location.hostname!=='jac0bgeorge.github.io')return;
const api='https://abacus.jasoncameron.dev/',key='/jac0bgeorge.github.io/visitors';let seen=null;
try{seen=localStorage.getItem('counted')}catch{}
fetch(api+(seen?'get':'hit')+key).then(r=>r.ok?r.json():Promise.reject()).then(d=>{
 if(!Number.isFinite(d.value))return;try{localStorage.setItem('counted','1')}catch{}
 box.textContent=d.value.toLocaleString('en')+(d.value===1?' visitor so far':' visitors so far')}).catch(()=>{});
})();
