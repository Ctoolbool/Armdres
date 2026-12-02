document.documentElement.classList.add('js');
const b=document.querySelector('.burger'),n=document.getElementById('nav');
b.addEventListener('click',()=>{const o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
const yr=new Date().getFullYear();
document.querySelectorAll('#y').forEach(e=>e.textContent=yr);
document.querySelectorAll('[data-years]').forEach(e=>e.dataset.count=yr-2018);

const still=matchMedia('(prefers-reduced-motion: reduce)').matches;

// Count-up numbers
function count(el){
  const end=+el.dataset.count;
  if(still){el.textContent=end;return}
  const t0=performance.now(),d=1400;
  (function step(t){const p=Math.min((t-t0)/d,1);el.textContent=Math.round(end*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)})(t0);
}

// Scroll reveal
document.querySelectorAll('.stagger').forEach(g=>[...g.children].forEach((c,i)=>c.style.transitionDelay=Math.min(i*45,700)+'ms'));
const els=document.querySelectorAll('.reveal,.stagger,[data-count]');
if('IntersectionObserver' in window&&!still){
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return;
    e.target.classList.add('in');
    if(e.target.dataset.count)count(e.target);
    io.unobserve(e.target);
  }),{threshold:.15,rootMargin:'0px 0px -40px 0px'});
  els.forEach(e=>io.observe(e));
}else{els.forEach(e=>{e.classList.add('in');if(e.dataset.count)count(e)})}

// Before/after sliders
document.querySelectorAll('.ba input').forEach(r=>r.addEventListener('input',()=>r.parentNode.style.setProperty('--p',r.value+'%')));

// Contact form: preselect service from ?service=, check photo size
const f=document.forms.estimate;
if(f){
  const s=new URLSearchParams(location.search).get('service');
  if(s){const o=[...f.service.options].find(o=>o.value===s);if(o)f.service.value=s}
  const warn=document.getElementById('photo-warn');
  const check=()=>{let t=0;f.querySelectorAll('input[type=file]').forEach(i=>{if(i.files[0])t+=i.files[0].size});const big=t>7.5*1024*1024;warn.hidden=!big;return !big};
  f.querySelectorAll('input[type=file]').forEach(i=>i.addEventListener('change',check));
  f.addEventListener('submit',e=>{if(!check()){e.preventDefault();warn.scrollIntoView({block:'center'})}});
}

// Areas dropdown (click/tap toggle, Esc / outside click to close)
document.querySelectorAll('.dd').forEach(d=>{
  const t=d.querySelector('.dd-t');
  const set=o=>{d.classList.toggle('open',o);t.setAttribute('aria-expanded',o)};
  t.addEventListener('click',e=>{e.stopPropagation();set(!d.classList.contains('open'))});
  document.addEventListener('click',e=>{if(!d.contains(e.target))set(false)});
  d.addEventListener('keydown',e=>{if(e.key==='Escape'){set(false);t.focus()}});
});

// Contact form: prefill area from ?area=
if(f){const a=new URLSearchParams(location.search).get('area');if(a&&f.address&&!f.address.value)f.address.value=a}
