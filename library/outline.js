/* Jumps to the part you tap, big pictures, and the list on the left. */
(()=>{
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)], eras=all('.era');
function go(id){const t=document.getElementById(id);if(!t)return;for(let p=t;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;t.scrollIntoView();
 /* pictures above can still be loading, so land again until you scroll */const t0=Date.now();clearInterval(go.t);go.t=setInterval(()=>{if(Date.now()-t0>1600)return clearInterval(go.t);if(Math.abs(t.getBoundingClientRect().top-parseFloat(getComputedStyle(t).scrollMarginTop))>4&&Date.now()-t0>700)t.scrollIntoView({behavior:'instant'})},150)}
['wheel','touchstart','keydown'].forEach(e=>addEventListener(e,()=>clearInterval(go.t),{passive:true}));
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a){e.preventDefault();go(a.getAttribute('href').slice(1))}
 const b=e.target.closest('figure button,.pic');if(b){const i=b.querySelector('img'),g=$('#big');g.innerHTML='';const n=new Image();n.src=i.dataset.full||i.src;n.alt=i.alt;g.append(n);g.hidden=false;g.scrollTop=0;g.focus()}
 else if(e.target.closest('#big'))$('#big').hidden=true});
addEventListener('keydown',e=>{if(e.key==='Escape')$('#big').hidden=true});
/* no gaps: people and their photos left, what happened and the maps right. This picks how tall each photo is
   (200 to 360), which people show a big photo, and if the yellow boxes go two in a row, so both sides end together. */
function fit(p){const [l,r]=p.children,H=x=>{x.style.alignSelf='start';const h=x.getBoundingClientRect().height;x.style.alignSelf='';return h},ph=x=>[...x.querySelectorAll('.ph')];
 l.classList.remove('mini');ph(p).forEach(x=>{x.style.height='';x.classList.remove('on')});
 if(getComputedStyle(l).display==='contents'||!l.offsetWidth)return;
 const W=l.offsetWidth-36,size=x=>{const i=x.querySelector('img'),n=W*i.height0/i.width0;return [Math.min(200,n),Math.max(210,Math.min(360,n*1.25))]};
 ph(p).forEach(x=>{const i=x.querySelector('img');i.width0=+i.getAttribute('width');i.height0=+i.getAttribute('height')});
 const R=ph(r).map(x=>[x,...size(x)]),O=[...l.querySelectorAll('.own')].map(x=>[x,...size(x)]),sum=(a,k)=>a.reduce((t,x)=>t+x[k],0);
 R.forEach(x=>x[0].style.height='0');const r0=H(r),a=[H(l)];if(l.querySelectorAll('.yy>.cd').length>1){l.classList.add('mini');a.push(H(l));l.classList.remove('mini')}
 let best=null;a.forEach((h,m)=>{for(let k=0;k<1<<O.length;k++){const on=O.filter((x,i)=>k>>i&1);if(m&&on.some(x=>x[0].closest('.yy')))continue;
  const lo=h+sum(on,1)+13*on.length,hi=h+sum(on,2)+13*on.length,ro=r0+sum(R,1),rh=r0+sum(R,2),gap=Math.max(0,lo-rh,ro-hi),T=Math.max(lo,ro)*.6+Math.min(hi,rh)*.4,f=(t,x,y)=>y>x?Math.min(1,Math.max(0,(t-x)/(y-x))):.5;
  const A=gap?(lo>rh?0:1):f(T,lo,hi),B=gap?(lo>rh?1:0):f(T,ro,rh),c=gap+m*50+(on.length?Math.abs(A-.5)*20:0)+(R.length?Math.abs(B-.5)*40:0)-on.length*6;if(!best||c<best.c)best={c,m,on,A,B,gap}}});
 l.classList.toggle('mini',!!best.m);best.on.forEach(x=>{x[0].classList.add('on');x[0].style.height=x[1]+(x[2]-x[1])*best.A+'px'});R.forEach(x=>x[0].style.height=x[1]+(x[2]-x[1])*best.B+'px');p.dataset.gap=Math.round(best.gap)}
let fw=0;const fitAll=()=>{if(innerWidth===fw)return;fw=innerWidth;all('.pair').forEach(fit)};fitAll();addEventListener('resize',()=>{clearTimeout(fit.t);fit.t=setTimeout(fitAll,120)});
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
