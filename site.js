
const header=document.querySelector('.site-header');
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
const setHeader=()=>header?.classList.toggle('scrolled',window.scrollY>18);
setHeader();window.addEventListener('scroll',setHeader,{passive:true});
toggle?.addEventListener('click',()=>nav?.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.08});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
const form=document.querySelector('[data-static-form]');
form?.addEventListener('submit',e=>{e.preventDefault();const btn=form.querySelector('button[type="submit"]');const note=form.querySelector('.form-note');btn.textContent='Messaggio pronto';btn.disabled=true;if(note)note.textContent='Prototipo statico: collega il form al CRM/backend scelto prima della pubblicazione.';setTimeout(()=>{btn.textContent='Invia';btn.disabled=false},3200)});
