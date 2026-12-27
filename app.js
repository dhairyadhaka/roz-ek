(()=>{
const $=i=>document.getElementById(i),all=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,B=window.BRANDS||[],rs=n=>'₹'+n.toLocaleString('en-IN');
const noPhoto=i=>{if(i.classList.contains('two'))i.remove();else if(!i.closest('dialog'))i.parentNode.classList.add('no')};
document.addEventListener('error',e=>{if(e.target.tagName==='IMG')noPhoto(e.target)},true);
all('img').forEach(i=>{if(i.complete&&!i.naturalWidth&&i.loading!=='lazy'&&i.getAttribute('src'))noPhoto(i)});

// brands added without a measured background: read the colour at the edges of the photo
function probe(el,src){const i=new Image();i.crossOrigin='anonymous';i.onload=()=>{try{const c=document.createElement('canvas');c.width=c.height=24;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,24,24);x.drawImage(i,0,0,24,24);const d=x.getImageData(0,0,24,24).data,p=[];for(let k=0;k<24;k+=2)for(const [a,b] of[[k,0],[k,23],[0,k],[23,k]]){const o=(b*24+a)*4;p.push([d[o],d[o+1],d[o+2]])}
 const m=[0,1,2].map(j=>p.map(v=>v[j]).sort((a,b)=>a-b)[p.length>>1]),off=p.filter(v=>v.some((n,j)=>Math.abs(n-m[j])>10)).length;
 el.classList.toggle('float',off<p.length*.15);el.classList.toggle('scene',off>=p.length*.15);el.style.setProperty('--bg',off<p.length*.15?`rgb(${m})`:'#f3f1ef')}catch{}};i.src=src}
all('[data-probe]').forEach(e=>probe(e,e.dataset.probe));

if(!calm&&'IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);e.target.classList.add('in-view')}}),{rootMargin:'0px 0px -6% 0px'});all('.tell>*,.gi,.block>h2,.rate').forEach(x=>{x.classList.add('rise');io.observe(x)})}

// the product leans a little towards the cursor
const st=$('stage'),pic=$('pic');
if(st&&!calm&&matchMedia('(hover:hover)').matches)st.addEventListener('pointermove',e=>{const r=st.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;pic.style.transform=`translate(${x*-14}px,${y*-10}px)`});

// closer look: click to magnify, move to look around
const z=$('zoom');if(z&&pic){const im=z.querySelector('.pan img'),pan=z.querySelector('.pan'),lab=z.querySelector('.zbar span');let L=[],k=0;
 const show=n=>{k=(n+L.length)%L.length;pan.classList.remove('in');im.style.transform='';im.src=L[k][0];im.alt=L[k][1];lab.textContent=`${k+1} of ${L.length}`;all('[data-z="1"],[data-z="-1"]',z).forEach(b=>b.hidden=L.length<2)};
 const open=n=>{const big=u=>{try{const x=new URL(u);if(x.searchParams.has('width'))x.searchParams.set('width',2200);return x.href}catch{return u}};L=[[big(pic.src),pic.alt],...all('.gi img').map(i=>[i.dataset.big,i.alt])];z.showModal();show(n)};
 all('.shot').forEach(b=>b.addEventListener('click',()=>open(0)));all('.gi').forEach((b,i)=>b.addEventListener('click',()=>open(i+1)));
 const at=e=>{const r=pan.getBoundingClientRect();im.style.transformOrigin=`${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%`};
 pan.addEventListener('click',e=>{at(e);im.style.transform=pan.classList.toggle('in')?'scale(2.6)':''});pan.addEventListener('pointermove',e=>{if(pan.classList.contains('in'))at(e)});
 z.addEventListener('click',e=>{const d=e.target.dataset.z;if(d==='x')z.close();else if(d)show(k+ +d)});z.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(k+1);if(e.key==='ArrowLeft')show(k-1)})}

// the line at the top: each phrase is struck out and replaced, once through, then it rests on the last one
const tw=$('tw');if(tw&&calm)tw.textContent='reason to buy Indian';
else if(tw){const say=['Indian brand','Indian dream','reason to buy Indian'],nap=ms=>new Promise(r=>setTimeout(r,ms));(async()=>{await nap(4200);for(const t of say){tw.className='cut';await nap(750);tw.className='gone';await nap(260);tw.textContent=t;tw.className='';await nap(2100)}})()}

if($('hn')){
 const F=B.filter(x=>x.m!=='for'),wait=ms=>new Promise(r=>setTimeout(r,calm?0:ms));
 const dayNo=()=>{const d=new Date();return Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(2026,11,26))/864e5)},on=i=>F[((i%F.length)+F.length)%F.length];
 let shown=dayNo(),now=on(shown);const cu=$('curtain'),craft=(el,x)=>{el.style.setProperty('--ink',x.cr.ink);el.style.setProperty('--tile',`url(craft/${x.cr.k}.svg)`);el.style.setProperty('--ts',x.cr.size+'px')};
 const load=x=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=x.i;setTimeout(r,3000)});
 function put(x,today){now=x;st.className='stage '+(x.fit||'');st.style.setProperty('--bg',x.bg||'#fff');if(!x.bg)probe(st,x.pb);craft(st,x);pic.parentNode.classList.remove('no');pic.removeAttribute('srcset');if(pic.src!==x.i)pic.src=x.i;pic.alt=x.b+' '+x.n;pic.style.clipPath=x.ct?`inset(${x.ct}% 0 0)`:'';
  $('when').textContent=today?'Today, '+new Date().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'}):'From the catalogue';$('hn').textContent=x.n;$('hb').textContent=`${x.b}, ${x.p}`;$('hp').textContent=rs(x.pr);$('hr').textContent=x.rl;$('ht').textContent=x.t;$('hc').textContent=`Behind it: ${x.cr.name}, ${x.cr.line}.`;$('hbuy').textContent='Buy from '+x.b;$('hbuy').href=x.u;$('hmore').textContent=x.st?'Read their story':'See all of it';$('hmore').href=`brands/${x.id}.html${x.st?'#story':''}`}
 function week(){const d=new Date();all('#days .card').forEach((a,i)=>{const x=on(shown+i);a.className='card '+(x.fit||'');a.href=`brands/${x.id}.html`;const m=a.querySelectorAll('img');if(m[0].getAttribute('src')!==x.th)m[0].src=x.th;m[0].alt=x.b+' '+x.n;m[0].style.clipPath=x.ct?`inset(${x.ct}% 0 0)`:'';if(m[1]){if(x.g1)m[1].src=x.g1;else m[1].remove()}
  a.querySelector('.cap b').textContent=x.n;a.querySelector('.cap span').textContent=x.b;let em=a.querySelector('em');if(!em){em=document.createElement('em');a.prepend(em)}em.textContent=i?new Date(d.getFullYear(),d.getMonth(),d.getDate()+i).toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'}):'Today'});$('dnum').textContent=d.getDate();$('dmon').textContent=d.toLocaleDateString('en-IN',{month:'long'})}
 function clock(){if(dayNo()!==shown){shown=dayNo();put(on(shown),true);week()}const d=new Date(),m=Math.ceil((new Date(d.getFullYear(),d.getMonth(),d.getDate()+1)-d)/6e4);$('left').textContent=`Next one in ${m>=60?Math.floor(m/60)+' h ':''}${m%60} min`}
 put(now,true);week();clock();setInterval(clock,2e4);document.addEventListener('visibilitychange',()=>{if(!document.hidden)clock()});
 let seen;try{seen=localStorage.getItem('roz-day')===String(shown);localStorage.setItem('roz-day',shown)}catch{}
 if(!calm&&!seen&&!location.hash){cu.className=now.c;craft(cu,now);cu.hidden=false;Promise.all([load(now),wait(1100)]).then(()=>{cu.classList.add('up');return wait(1100)}).then(()=>cu.hidden=true)}
 let bag=[];const btn=$('again');btn.addEventListener('click',async()=>{btn.disabled=true;if(!bag.length)bag=B.filter(x=>x!==now&&x!==on(shown)).sort(()=>Math.random()-.5);const x=bag.pop();await load(x);const go=()=>put(x,false);scrollTo({top:0,behavior:calm?'auto':'smooth'});if(!calm&&document.startViewTransition)document.startViewTransition(go).ready.catch(()=>{});else go();btn.disabled=false});
}

if($('q')){const slug=c=>c.toLowerCase().replace(/ /g,'-'),cards=all('#grid .card'),A=[...B,...(window.MORE||[])],by=Object.fromEntries(A.map(x=>[x.id,x]));let cat='';
 const run=()=>{const q=$('q').value.trim().toLowerCase().split(/\s+/),o=$('own').value;let n=0;cards.forEach(c=>{const x=by[c.dataset.id],ok=(!cat||x.cat===cat)&&(!o||x.m===o)&&q.every(w=>[x.n,x.b,x.cat,x.p,x.t,x.cr.name].join(' ').toLowerCase().includes(w));if(ok){n++;$('grid').append(c)}else c.remove()});
  all('#cats button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===cat));$('count').textContent=n===A.length?`${n} products`:`${n} of ${A.length} products`;$('none').hidden=!!n};
 const go=()=>{if(calm||!document.startViewTransition)return run();cards.forEach(c=>c.style.viewTransitionName='c-'+c.dataset.id);const t=document.startViewTransition(run);t.ready.catch(()=>{});t.finished.finally(()=>cards.forEach(c=>c.style.viewTransitionName=''))};
 const hash=()=>{const b=B.find(x=>slug(x.cat)===location.hash.slice(1));cat=b?b.cat:'';run()};
 $('q').addEventListener('input',run);$('own').addEventListener('change',go);$('cats').addEventListener('click',e=>{const b=e.target.closest('button');if(b){cat=b.dataset.c;history.replaceState(null,'',cat?'#'+slug(cat):location.pathname+location.search);go()}});
 $('clear').addEventListener('click',()=>{cat='';$('q').value='';$('own').value='';go()});addEventListener('hashchange',hash);hash()}

// reader reviews: shown only once the review store is switched on
const el=(t,c,s)=>{const x=document.createElement(t);if(c)x.className=c;if(s!=null)x.textContent=s;return x};
const review=(r,extra)=>{const a=el('article','rv'),s=el('span','stars');s.style.setProperty('--a',r.s);s.setAttribute('role','img');s.setAttribute('aria-label',r.s+' out of 5');a.append(s,el('p','',r.t),el('small','',`${r.n}, ${new Date(r.d).toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})}${extra||''}`));return a};
const ours=$('ours');
if(ours){fetch('/api/reviews?b='+ours.dataset.b).then(r=>r.ok?r.json():null).then(j=>{if(!j||!j.open)return;ours.hidden=false;const l=$('list');if(j.list.length)l.replaceChildren(...j.list.map(r=>review(r)));else l.append(el('p','','No reader reviews yet. Yours could be the first.'))}).catch(()=>{});
 $('write').addEventListener('click',()=>{$('rf').hidden=false;$('write').hidden=true;$('rf').querySelector('input').focus()});
 $('rf').addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.target),b=e.target.querySelector('[type=submit]');b.disabled=true;let m='That did not go through. Please try again in a minute.';
  try{const r=await fetch('/api/reviews',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({b:ours.dataset.b,s:+f.get('s'),n:f.get('n'),t:f.get('t'),w:f.get('w'),own:!!f.get('own')})}),j=await r.json();if(r.ok){e.target.hidden=true;m='Thank you. We will read it and put it up soon.'}else if(j.error)m=j.error}catch{}b.disabled=false;$('rmsg').textContent=m})}
if($('mk')){let key='';const call=(m,b)=>fetch('/api/reviews'+(m==='GET'?'?waiting=1':''),{method:m,headers:{'content-type':'application/json','x-key':encodeURIComponent(key)},body:b&&JSON.stringify(b)}).then(async r=>{const j=await r.json();if(!r.ok)throw Error(j.error);return j});
 const load=async()=>{try{const j=await call('GET');$('mmsg').textContent=j.list.length?`${j.list.length} waiting`:'Nothing is waiting.';$('mlist').replaceChildren(...j.list.map(r=>{const a=review(r,', about '+r.b);const y=el('button','btn main','Put it up'),n=el('button','btn','Delete'),d=el('div','act');d.style.cssText='justify-content:start;margin-top:12px';for(const [q,ok] of[[y,true],[n,false]])q.onclick=async()=>{y.disabled=n.disabled=true;try{await call('PUT',{id:r.id,ok});a.remove();$('mmsg').textContent=ok?'It is on the site now.':'Deleted.'}catch(e){$('mmsg').textContent=e.message;y.disabled=n.disabled=false}};d.append(y,n);a.append(d);return a}))}catch(e){$('mmsg').textContent=e.message}};
 $('mk').addEventListener('submit',e=>{e.preventDefault();key=$('key').value;load()})}
})();
