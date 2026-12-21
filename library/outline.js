/* Opens the part you tap, the "Open all" button, big pictures, and the list on the left. */
(()=>{
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)], eras=all('.era');
function go(id){const t=document.getElementById(id);if(!t)return;for(let p=t;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;t.scrollIntoView();label()}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a){e.preventDefault();go(a.getAttribute('href').slice(1))}
 const b=e.target.closest('figure button');if(b){const i=b.querySelector('img'),g=$('#big');g.innerHTML='';const n=new Image();n.src=i.src;n.alt=i.alt;g.append(n);g.hidden=false;g.scrollTop=0;g.focus()}
 else if(e.target.closest('#big'))$('#big').hidden=true});
addEventListener('keydown',e=>{if(e.key==='Escape')$('#big').hidden=true});
const btn=$('#openall');
function label(){btn.textContent=eras.every(d=>d.open)?'Close all':'Open all'}
btn.addEventListener('click',()=>{const o=!eras.every(d=>d.open);eras.forEach(d=>d.open=o);label()});
eras.forEach(d=>d.addEventListener('toggle',label));
const nav=all('.nav a');
function mark(){let cur='';for(const d of eras)if(d.getBoundingClientRect().top<140)cur=d.id;nav.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+cur))}
addEventListener('scroll',mark,{passive:true});mark();label();
/* what you have read, shared with the Reading tab (same saved data) */
const chs=all('[data-ch]');
function sync(first){if(!chs.length)return;let S={};try{S=JSON.parse(localStorage.getItem('religion-app-v1')||'{}')||{}}catch(e){}
 const R=S.readings||{},done=Object.keys(R).map(Number),cur=Math.min(S.cur||Math.max(0,...done)+1,chs.length);
 chs.forEach(d=>{const n=+d.dataset.ch;d.classList.toggle('read',!!R[n]);d.classList.toggle('cur',n===cur);d.querySelector('summary span').textContent=n===cur?'You are here':''});
 eras.forEach(d=>{const c=[...d.querySelectorAll('[data-ch]')];if(!c.length)return;const k=c.filter(x=>R[x.dataset.ch]).length,w=d.querySelector('.ch');w.dataset.t??=w.textContent;w.textContent=w.dataset.t+(k===c.length?', all read ✓':k?`, ${k} of ${c.length} read`:'')});
 const el=document.getElementById('ch'+cur),era=el.closest('.era'),h=$('#here');
 h.hidden=false;h.innerHTML='You are here: <a href="#ch'+cur+'"></a>';h.firstElementChild.textContent=el.querySelector('summary').firstChild.textContent+' →';
 if(first&&!location.hash)era.open=true;label()}
sync(true);addEventListener('storage',()=>sync());document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
const jump=()=>{if(location.hash)go(decodeURIComponent(location.hash.slice(1)))};addEventListener('hashchange',jump);jump();
})();
