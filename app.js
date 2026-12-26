(()=>{
const $=i=>document.getElementById(i),all=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,B=window.BRANDS||[];
const noPhoto=i=>i.parentNode.classList.add('no');
document.addEventListener('error',e=>{if(e.target.tagName==='IMG')noPhoto(e.target)},true);
all('img').forEach(i=>{if(i.complete&&!i.naturalWidth&&i.loading!=='lazy')noPhoto(i)});

// things rise or uncover as they scroll into view
let see=x=>x.classList.add('in-view');
if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>{let k=0;es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);e.target.querySelectorAll('.ph').forEach(p=>p.style.transitionDelay=k*70+'ms');k++;e.target.classList.add('in-view')}})},{rootMargin:'0px 0px -6% 0px'});see=x=>io.observe(x)}
all('.rise,.card').forEach(x=>see(x));

// the clicked photo grows into the brand page
document.addEventListener('click',e=>{const a=e.target.closest('a[data-id]');if(!a)return;const p=(a.closest('.panel')||a).querySelector('.ph');all('.ph').forEach(x=>x.style.viewTransitionName='none');if(p)p.style.viewTransitionName='photo'});
addEventListener('pageshow',e=>{if(e.persisted)all('.ph').forEach(x=>x.style.viewTransitionName='')});

if($('hero')){
 const F=B.filter(x=>x.m!=='for'),rs=n=>'₹'+n.toLocaleString('en-IN'),wait=ms=>new Promise(r=>setTimeout(r,calm?0:ms));
 const dayNo=()=>{const d=new Date();return Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(2026,11,26))/864e5)},on=i=>F[((i%F.length)+F.length)%F.length];
 let shown=dayNo(),now=on(shown);
 const load=x=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=x.i;setTimeout(r,2500)});
 function put(x,today){now=x;$('hero').className=x.c;const p=$('hpic');p.parentNode.classList.remove('no');if(p.src!==x.i)p.src=x.i;p.alt=x.b+' '+x.n;
  $('when').textContent=today?'Today’s Indian product, '+new Date().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'}):'Another one from the catalogue';
  $('hn').textContent=x.n;$('hb').textContent=`by ${x.b}, ${rs(x.pr)}`;$('ht').textContent=x.t;$('hbuy').textContent='Buy from '+x.b;$('hbuy').href=x.u;$('hmore').href=`brands/${x.id}.html`;$('hmore').dataset.id=x.id}
 function week(){const d=new Date();all('#days .card').forEach((a,i)=>{const x=on(shown+i);a.className=a.className.replace(/marigold|rani|peacock|sky|brick/,x.c);a.href=`brands/${x.id}.html`;a.dataset.id=x.id;const m=a.querySelector('img');if(m.getAttribute('src')!==x.i)m.src=x.i;m.alt=x.b+' '+x.n;
  a.querySelector('b').textContent=x.b;a.querySelector('span:not(.ph)').textContent=x.n;a.querySelector('strong').textContent=rs(x.pr);let em=a.querySelector('em');if(!em){em=document.createElement('em');a.prepend(em)}
  em.textContent=i?new Date(d.getFullYear(),d.getMonth(),d.getDate()+i).toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'}):'Today'})
  $('dnum').textContent=d.getDate();$('dmon').textContent=d.toLocaleDateString('en-IN',{month:'long'})}
 function clock(){if(dayNo()!==shown){shown=dayNo();put(on(shown),true);week()}const d=new Date(),m=Math.ceil((new Date(d.getFullYear(),d.getMonth(),d.getDate()+1)-d)/6e4);$('left').textContent=`Next one in ${m>=60?Math.floor(m/60)+' h ':''}${m%60} min`}
 const box=$('box'),txt=$('txt'),btn=$('again');
 put(now,true);week();clock();setInterval(clock,2e4);document.addEventListener('visibilitychange',()=>{if(!document.hidden)clock()});
 if(!calm){const s=box.querySelector('.sleeve');s.style.transition='none';box.classList.remove('open');txt.classList.add('wait');s.offsetWidth;s.style.transition='';btn.disabled=true;
  Promise.all([load(now),wait(700)]).then(()=>{box.classList.add('open');return wait(450)}).then(()=>{txt.classList.remove('wait');btn.disabled=false})}
 let bag=[];
 btn.addEventListener('click',async()=>{btn.disabled=true;if(!bag.length)bag=B.filter(x=>x!==now&&x!==on(shown)).sort(()=>Math.random()-.5);const x=bag.pop();
  box.classList.remove('open');txt.classList.add('wait');await Promise.all([wait(1000),load(x)]);put(x,false);box.classList.add('shake');await wait(520);box.classList.remove('shake');box.classList.add('open');await wait(450);txt.classList.remove('wait');btn.disabled=false;btn.focus({preventScroll:true})});
}

if($('grid')&&$('q')){
 const slug=c=>c.toLowerCase().replace(/ /g,'-'),cards=all('#grid .card'),by=Object.fromEntries(B.map(x=>[x.id,x]));let cat='';
 cards.forEach(c=>c.classList.add('fl'));
 const run=()=>{const q=$('q').value.trim().toLowerCase().split(/\s+/),o=$('own').value;let n=0;
  cards.forEach(c=>{const x=by[c.dataset.id],ok=(!cat||x.cat===cat)&&(!o||x.m===o)&&q.every(w=>[x.n,x.b,x.cat,x.p,x.t].join(' ').toLowerCase().includes(w));c.hidden=!ok;if(ok){n++;c.classList.add('in-view')}});
  all('#cats button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===cat));$('count').textContent=n===B.length?`${n} brands`:`${n} of ${B.length} brands`;$('none').hidden=!!n};
 const go=()=>{if(calm||!document.startViewTransition)return run();cards.forEach(c=>c.style.viewTransitionName='c-'+c.dataset.id);const t=document.startViewTransition(run);t.ready.catch(()=>{});t.finished.finally(()=>cards.forEach(c=>c.style.viewTransitionName=''))};
 const hash=()=>{const b=B.find(x=>slug(x.cat)===location.hash.slice(1));cat=b?b.cat:'';run()};
 $('q').addEventListener('input',run);$('own').addEventListener('change',go);
 $('cats').addEventListener('click',e=>{const b=e.target.closest('button');if(b){cat=b.dataset.c;history.replaceState(null,'',cat?'#'+slug(cat):location.pathname+location.search);go()}});
 $('clear').addEventListener('click',()=>{cat='';$('q').value='';$('own').value='';go()});
 addEventListener('hashchange',hash);hash();
}
})();
