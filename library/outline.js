/* Jumps to the part you tap, big pictures, and the list on the left. */
(()=>{
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)], eras=all('.era');
function go(id){const t=document.getElementById(id);if(!t)return;for(let p=t;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;t.scrollIntoView();
 /* pictures above can still be loading, so land again until you scroll */const t0=Date.now();clearInterval(go.t);go.t=setInterval(()=>{if(Date.now()-t0>1600)return clearInterval(go.t);if(Math.abs(t.getBoundingClientRect().top-parseFloat(getComputedStyle(t).scrollMarginTop))>4&&Date.now()-t0>700)t.scrollIntoView({behavior:'instant'})},150)}
['wheel','touchstart','keydown'].forEach(e=>addEventListener(e,()=>clearInterval(go.t),{passive:true}));
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a){e.preventDefault();go(a.getAttribute('href').slice(1))}
 const b=e.target.closest('figure button,.pic');if(b){const i=b.querySelector('img'),g=$('#big');g.innerHTML='';const n=new Image();n.src=i.src;n.alt=i.alt;g.append(n);g.hidden=false;g.scrollTop=0;g.focus()}
 else if(e.target.closest('#big'))$('#big').hidden=true});
addEventListener('keydown',e=>{if(e.key==='Escape')$('#big').hidden=true});
const nav=all('.nav a'),spots=nav.map(a=>document.getElementById(a.hash.slice(1)));
function mark(){let k=0;spots.forEach((s,i)=>{if(s.getBoundingClientRect().top<160)k=i});if(innerHeight+scrollY>=document.documentElement.scrollHeight-4&&scrollY>200)k=nav.length-1;nav.forEach((a,i)=>a.classList.toggle('on',i===k))}
addEventListener('scroll',mark,{passive:true});mark();
/* what you have read, shared with the Reading tab (same saved data) */
const chs=all('[data-ch]');
function sync(){if(!chs.length)return;let S={};try{S=JSON.parse(localStorage.getItem('religion-app-v1')||'{}')||{}}catch(e){}
 const R=S.readings||{},done=Object.keys(R).map(Number),cur=Math.min(S.cur||Math.max(0,...done)+1,chs.length);
 chs.forEach(d=>{const n=+d.dataset.ch;d.classList.toggle('read',!!R[n]);d.classList.toggle('cur',n===cur);d.querySelector('summary span').textContent=n===cur?'You are here':''});
 eras.forEach(d=>{const c=[...d.querySelectorAll('[data-ch]')];if(!c.length)return;const k=c.filter(x=>R[x.dataset.ch]).length,w=d.querySelector('.ch');w.dataset.t??=w.textContent;w.textContent=w.dataset.t+(k===c.length?', all read ✓':k?`, ${k} of ${c.length} read`:'')});
 const el=document.getElementById('ch'+cur),h=$('#here');
 h.hidden=false;h.innerHTML='You are here: <a href="#ch'+cur+'"></a>';h.firstElementChild.textContent=el.querySelector('summary').firstChild.textContent+' →';}
sync();addEventListener('storage',()=>sync());document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
const jump=()=>{if(location.hash)go(decodeURIComponent(location.hash.slice(1)))};addEventListener('hashchange',jump);jump();
})();
