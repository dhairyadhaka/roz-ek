// Builds the whole website into ./public from brands.json. Run: node build.js
const fs=require('fs'),path=require('path'),O=path.join(__dirname,'public'),craft=require('./crafts.js');
const D=JSON.parse(fs.readFileSync(path.join(__dirname,'brands.json'),'utf8'));
const S=JSON.parse(fs.readFileSync(path.join(__dirname,'stories.json'),'utf8'));
const P=fs.existsSync(path.join(__dirname,'products.json'))?JSON.parse(fs.readFileSync(path.join(__dirname,'products.json'),'utf8')):[];
require('./check.js')(D,S,P);
try{require('child_process').execFileSync(process.execPath,[path.join(__dirname,'check.js')],{stdio:'inherit'})}catch{process.exit(1)}
fs.rmSync(O,{recursive:true,force:true});fs.mkdirSync(O+'/brands',{recursive:true});fs.mkdirSync(O+'/craft');fs.mkdirSync(O+'/products');
for(const [k,s] of craft.tiles())fs.writeFileSync(`${O}/craft/${k}.svg`,s);
const e=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;'),rs=n=>'₹'+n.toLocaleString('en-IN'),num=n=>n.toLocaleString('en-IN');
const M={self:'No outside investors',in:'Investors, none known foreign',for:'Some foreign money'};
// Shopify picture links accept a width, so phones get small files and big screens get sharp ones
const sz=(u,w)=>{if(!/\/cdn\/shop\/|cdn\.shopify\.com/.test(u)||/_\d+x\./.test(u))return u;const x=new URL(u);x.searchParams.set('width',w);return x.href};
const set=u=>sz(u,1)===u?'':` srcset="${[600,1000,1600,2200].map(w=>e(sz(u,w))+` ${w}w`).join(', ')}"`;
for(const x of D){x.cr=craft.of(x.p);x.rl=x.rt?(x.rt.a?`${x.rt.a.toFixed(1)} from ${num(x.rt.n)} ratings`:`${num(x.rt.n)} reviews`):''}
// more products from the same brands, found every morning by add-products.js; hidden ones (off) are left out
const X=P.filter(p=>!p.off).map(p=>{const b=D.find(x=>x.id===p.b);return {id:p.id,br:b,b:b.b,c:b.c,cat:b.cat,p:b.p,m:b.m,mt:b.mt,s:b.s,cr:b.cr,n:e(p.n),k:p.k,pr:p.pr,i:p.i,d:p.d,v:p.v,u:new URL(b.u).origin+'/products/'+p.h,rt:{a:p.a,n:p.n2,gr:1},rl:`${p.a.toFixed(1)} from ${num(p.n2)} ratings`,
t:`Number ${p.k} in ${b.b}’s own bestseller list.`,at:`products/${p.id}.html`}});
const stars=a=>`<span class="stars" style="--a:${a}" role="img" aria-label="${a} out of 5"></span>`;
const plinth=x=>`style="--bg:${x.bg||'#fff'}"${x.bg?'':` data-probe="${e(sz(x.i,80))}"`}`;
const card=(x,r)=>`<a class="card ${x.fit||''}" href="${r}${x.at||`brands/${x.id}.html`}" data-id="${x.id}" ${plinth(x)}><span class="ph"><img src="${e(sz(x.i,1000))}" alt="${x.at?`${e(x.b)} ${x.n}`:e(x.b+' '+x.n)}" loading="lazy"${x.ct?` style="clip-path:inset(${x.ct}% 0 0)"`:''}>${x.g?`<img class="two" src="${e(sz(x.g[0],1000))}" alt="" loading="lazy">`:''}</span><span class="cap"><b>${x.n}</b><span>${x.b}</span></span><span class="cap end"><b>${rs(x.pr)}</b>${x.rt&&x.rt.a?`<span>★ ${x.rt.a.toFixed(1)}</span>`:''}</span></a>`;
const stage=(x,r,o='')=>`<section class="stage ${x.fit||''}" id="stage" style="--bg:${x.bg||'#fff'};--ink:${x.cr.ink};--tile:url(${r}craft/${x.cr.k}.svg);--ts:${x.cr.size}px"${x.bg?'':` data-probe="${e(sz(x.i,80))}"`}><div class="craft" aria-hidden="true"></div><button class="shot" type="button" aria-label="Look closer at the ${e(x.n)}"><img id="pic" src="${e(sz(x.i,1600))}"${set(x.i)} sizes="100vw" alt="${e(x.b+' '+x.n)}" fetchpriority="high"${x.ct?` style="clip-path:inset(${x.ct}% 0 0)"`:''}></button>${o}</section>`;
const page=(file,{title,desc,img,cls='',body,data,more,noindex})=>{const r=file==='404.html'?'/':file.includes('/')?'../':'';
fs.writeFileSync(`${O}/${file}`,`<!DOCTYPE html>
<html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(title)}</title><meta name="description" content="${e(desc)}">${noindex?'<meta name="robots" content="noindex">':''}
<meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(desc)}">${img?`<meta property="og:image" content="${e(sz(img,1200))}"><meta name="twitter:card" content="summary_large_image">`:''}
<link rel="icon" href="${r}icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anek+Latin:wdth,wght@75..125,300..700&family=Rozha+One&display=swap">
<link rel="stylesheet" href="${r}style.css"><script>document.documentElement.classList.add('js')</script></head><body class="${cls}">
<a class="skip" href="#main">Skip to content</a>
<header><a class="logo" href="${r}index.html">Roz Ek</a><nav><a href="${r}catalogue.html"${file==='catalogue.html'?' aria-current="page"':''}>Catalogue</a><a href="${r}about.html"${file==='about.html'?' aria-current="page"':''}>Who owns them</a></nav></header>
<main id="main">${body(r)}</main>
<footer><a class="logo" href="${r}index.html">Roz Ek</a><p>One new-age Indian product, every day. Prices and ratings were read when each brand was added and will change. Photos belong to the brands and load from their own sites. Craft patterns are our own drawings. Not affiliated with the brands.</p></footer>
<dialog id="zoom" aria-label="Closer look"><div class="pan"><img alt=""></div><div class="zbar"><button type="button" data-z="-1">Previous</button><span></span><button type="button" data-z="1">Next</button><button type="button" data-z="x">Close</button></div></dialog>
${data?`<script src="${r}brands.js"></script>`:''}${more?`<script src="${r}more.js"></script>`:''}<script src="${r}app.js"></script><script defer src="/_vercel/insights/script.js"></script></body></html>`)};
// the brand stories in stories.json: how it began, the money, one honest note, one fun fact
const paras=s=>s.split('\n\n').map(p=>`<p>${e(p)}</p>`).join('');
const words=s=>JSON.stringify([s.h,s.lead,s.nums,s.parts,s.money,s.know,s.fun]).split(/\s+/).length;
const story=x=>{const s=S[x.id];if(!s)return '';const m=s.money,top=m.bars&&Math.max(...m.bars.map(b=>b[1])),row=(h,b)=>`<div class="own"><h3>${h}</h3><div>${b}</div></div>`;
return `<section class="story" id="story"><div class="intro"><p class="when">The story of ${e(x.b)}, a ${Math.ceil(words(s)/200)} minute read</p><h2>${e(s.h)}</h2><p class="big">${e(s.lead)}</p></div>
<dl class="nums">${s.nums.map(([v,l])=>`<div><dt>${e(l)}</dt><dd>${e(v)}</dd></div>`).join('')}</dl>
${s.parts.map(([h,t])=>row(e(h),paras(t))).join('')}
${row('The money',(m.bars?`<p class="when">${e(m.unit)}</p><div class="dist money">${m.bars.map(([l,v,t])=>`<p><span>${e(l)}</span><i><u style="width:${v/top*100}%"></u></i><span>${e(t)}</span></p>`).join('')}</div>`:'')+paras(m.text))}
${row('Good to know',paras(s.know))}
${row('Tell a friend',`<p class="big">${e(s.fun)}</p>`)}
<p class="srcs">Read from ${s.src.map(([n,u])=>`<a href="${e(u)}" target="_blank" rel="noopener">${e(n)}</a>`).join(', ')}. Checked ${new Date(s.d+'T00:00Z').toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})}.</p></section>`};
const cats=[...new Set(D.map(x=>x.cat))],t=D[0];
const grid=(L,r)=>`<div class="grid">${L.map(x=>card(x,r)).join('')}</div>`;

page('index.html',{title:'Roz Ek: one new-age Indian product, every day',desc:'A new product from a new-age Indian brand every day, with who makes it, who owns it and where to buy it.',img:t.i,cls:'home',data:1,body:r=>`
<div id="curtain" class="${t.c}" aria-hidden="true" hidden><div class="craft"></div><p><b id="dnum">26</b><span id="dmon">December</span></p></div>
<p class="tag"><span class="sr">Roz ek Indian product, Indian brand, Indian dream, reason to buy Indian.</span><span aria-hidden="true">Roz ek <span id="tw">Indian product</span></span></p>
${stage(t,r)}
<section class="bar"><div><p class="when" id="when">Today’s Indian product</p><h1 id="hn">${t.n}</h1><p class="from" id="hb">${t.b}, ${t.p}</p></div>
<div class="buy"><p><b id="hp">${rs(t.pr)}</b><span id="hr">${t.rl}</span></p><div class="act"><a class="btn main" id="hbuy" href="${e(t.u)}" target="_blank" rel="noopener">Buy from ${t.b}</a><a class="btn" id="hmore" href="brands/${t.id}.html${S[t.id]?'#story':''}">${S[t.id]?'Read their story':'See all of it'}</a></div></div></section>
<section class="tell"><p class="big" id="ht">${t.t}</p><p class="behind" id="hc">Behind it: ${t.cr.name}, ${t.cr.line}.</p><p class="again"><button type="button" id="again">Show me another</button><span id="left"></span></p></section>
<section class="block"><h2>The next seven days</h2><div class="row" id="days">${D.filter(x=>x.m!=='for').slice(0,7).map(x=>card(x,r)).join('')}</div></section>
<section class="block"><div class="head"><h2>Everything so far</h2><a href="catalogue.html">Search the catalogue</a></div>${grid([...D].reverse().slice(0,15),r)}</section>`});

page('catalogue.html',{title:'Catalogue of new-age Indian brands | Roz Ek',desc:`${D.length+X.length} popular products from ${D.length} new-age Indian brands, with price and buy link for each.`,img:D[1].i,data:1,more:1,body:r=>`
<section class="block top"><h1>Catalogue</h1>
<div class="tools"><label for="q">Search a product, brand or city<input id="q" type="search" autocomplete="off" placeholder="Try earbuds, or Coimbatore"></label><label for="own">Who has put money in<select id="own"><option value="">Show all</option>${Object.entries(M).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label></div>
<div id="cats" role="group" aria-label="Category">${['',...cats].map(c=>`<button type="button" data-c="${c}" aria-pressed="${!c}">${c||'All'}</button>`).join('')}</div>
<p id="count" role="status">${D.length+X.length} products</p><div class="grid" id="grid">${[...[...D].reverse(),...[...X].reverse()].sort((a,b)=>a.d<b.d?1:a.d>b.d?-1:0).map(x=>card(x,r)).join('')}</div>
<div id="none" hidden><p>Nothing here matches that yet.</p><button class="btn" type="button" id="clear">Show everything</button></div></section>`});

const ratings=x=>{const q=x.rt;if(!q)return `<p class="big">${x.b} shows no reviews for this product yet.</p>`;
const m=q.ds?Math.max(...q.ds):0;return `<div class="rate"><div>${q.a?`<p class="score">${q.a.toFixed(1)}</p>${stars(q.a)}`:`<p class="score">${num(q.n)}</p>`}<p>${q.a?`from ${num(q.n)} ratings on ${x.b}’s own site`:`reviews on ${x.b}’s own site, which gives no clear average`}${q.gr?'. Some may be for similar products.':''}</p><p><a href="${e(x.u)}" target="_blank" rel="noopener">Read them at ${x.b}</a></p></div>${q.ds?`<div class="dist">${q.ds.map((v,k)=>`<p><span>${5-k} star</span><i><u style="width:${v/q.n*100}%"></u></i><span>${num(v)}</span></p>`).join('')}</div>`:''}</div>`};
D.forEach((x,k)=>{const nx=D[(k+1)%D.length],same=[...D.filter(y=>y!==x&&y.cat===x.cat),...D.filter(y=>y!==x&&y.cat!==x.cat&&y!==nx)].slice(0,4),g=x.g||[];
page(`brands/${x.id}.html`,{title:`${x.b}: ${x.n} | Roz Ek`,desc:x.t,img:x.i,cls:'brand',body:r=>`
${stage(x,r)}
<section class="bar"><div><p class="when">${x.b}</p><h1>${x.n}</h1><p class="from">${x.p}</p></div><div class="buy"><p><b>${rs(x.pr)}</b>${x.rl?`<a href="#reviews">${x.rl}</a>`:''}</p><div class="act"><a class="btn main" href="${e(x.u)}" target="_blank" rel="noopener">Buy from ${x.b}</a></div></div></section>
<section class="tell"><p class="big">${x.t}</p><p class="behind">Behind it: ${x.cr.name}, ${x.cr.line}.</p></section>
${g.length?`<section class="gal n${Math.min(g.length,4)}" aria-label="More photos">${g.map((u,i)=>`<button type="button" class="gi" aria-label="Look closer at photo ${i+2}"><img src="${e(sz(u,1200))}" data-big="${e(sz(u,2200))}" alt="${e(x.b+' '+x.n+', photo '+(i+2))}" loading="lazy"></button>`).join('')}</section>`:''}
${story(x)}
<section class="facts"><dl><div><dt>Why this one</dt><dd>${x.r}</dd></div><div><dt>${M[x.m]}</dt><dd>${x.mt}. <a href="${e(x.s)}" target="_blank" rel="noopener">Source</a></dd></div>${x.y?`<div><dt>Since</dt><dd>${x.y}</dd></div>`:''}<div><dt>Price seen</dt><dd>${new Date(x.d+'T00:00Z').toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})}</dd></div></dl></section>
<section class="block" id="reviews"><h2>What buyers say</h2>${ratings(x)}
<div id="ours" data-b="${x.id}" hidden><div class="head"><h3>From Roz Ek readers</h3><button class="btn" type="button" id="write">Write a review</button></div><div id="list"></div>
<form id="rf" hidden><fieldset><legend>Your rating</legend><div class="pick">${[1,2,3,4,5].map(n=>`<label><input type="radio" name="s" value="${n}" required><span>${n}</span></label>`).join('')}</div></fieldset>
<label for="rn">Your first name<input id="rn" name="n" maxlength="40" required autocomplete="given-name"></label><label for="rt">What was it like to own?<textarea id="rt" name="t" rows="4" minlength="20" maxlength="600" required></textarea></label>
<label class="hp" aria-hidden="true">Leave this empty<input name="w" tabindex="-1" autocomplete="off"></label><label class="tick" for="ro"><input type="checkbox" id="ro" name="own" required>I have bought or used this product</label>
<button class="btn main" type="submit">Send review</button><p>We read every review before it appears. Your first name will be shown.</p></form><p id="rmsg" role="status"></p></div></section>
${X.some(y=>y.br===x)?`<section class="block"><h2>More from ${x.b}</h2><div class="grid four">${X.filter(y=>y.br===x).sort((a,b)=>a.k-b.k).map(y=>card(y,r)).join('')}</div></section>`:''}
<section class="block"><h2>More to discover</h2><div class="grid four">${same.map(y=>card(y,r)).join('')}</div></section>
<a class="next" href="${nx.id}.html" style="--ink:${nx.cr.ink};--tile:url(../craft/${nx.cr.k}.svg);--ts:${nx.cr.size}px"><span class="craft" aria-hidden="true"></span><span>Next</span><b>${nx.n}</b></a>`})});

for(const x of X){const b=x.br,rest=[b,...X.filter(y=>y!==x&&y.br===b).sort((p,q)=>p.k-q.k)].slice(0,4);
page(x.at,{title:`${x.b}: ${x.n.replace(/&amp;/g,'&').replace(/&quot;/g,'"')} | Roz Ek`,desc:`${x.t} Rated ${x.rl}.`,img:x.i,cls:'brand',body:r=>`
${stage(x,r)}
<section class="bar"><div><p class="when">${x.b}</p><h1>${x.n}</h1><p class="from">${x.p}</p></div><div class="buy"><p><b>${rs(x.pr)}</b><a href="#reviews">${x.rl}</a></p><div class="act"><a class="btn main" href="${e(x.u)}" target="_blank" rel="noopener">Buy from ${x.b}</a><a class="btn" href="../brands/${b.id}.html${S[b.id]?'#story':''}">${S[b.id]?'Read their story':'About the brand'}</a></div></div></section>
<section class="tell"><p class="big">${x.t}</p><p class="behind">Behind it: ${x.cr.name}, ${x.cr.line}.</p></section>
<section class="facts"><dl><div><dt>Why this one</dt><dd>Buyers put it at number ${x.k} in ${x.b}’s bestseller list</dd></div><div><dt>${M[x.m]}</dt><dd>${x.mt}. <a href="${e(x.s)}" target="_blank" rel="noopener">Source</a></dd></div><div><dt>Price seen</dt><dd>${new Date(x.v+'T00:00Z').toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})}</dd></div></dl></section>
<section class="block" id="reviews"><h2>What buyers say</h2>${ratings(x)}</section>
<section class="block"><h2>More from ${x.b}</h2><div class="grid four">${rest.map(y=>card(y,r)).join('')}</div></section>`})}

page('about.html',{title:'Who owns these brands | Roz Ek',desc:'How Roz Ek checks who has put money into each Indian brand.',body:()=>`
<section class="block top"><h1>Who really owns them</h1><p class="big">Many new-age brands start in India and then sell a share to investors. We tell you which is which.</p></section>
${[['self','Reported to be built on the founders’ own money. These can be the product of the day.'],['in','Funds or angels have bought a share, and we found no foreign one named. These can be the product of the day too.'],['for','Started and run in India, but a foreign investor owns a share. They are in the catalogue and never the product of the day.']].map(([k,s])=>`<section class="own"><h2>${M[k]}</h2><div><p>${s}</p><p class="names">${D.filter(x=>x.m===k).map(x=>`<a href="brands/${x.id}.html">${x.b}</a>`).join(' ')}</p></div></section>`).join('')}
<section class="own"><h2>What we leave out</h2><p>Atomberg, which joined the stock market in 2026, and Innovist, where France’s L’Oréal bought a majority.</p></section>
<section class="own"><h2>How sure we are</h2><p>Investor details come from press reports, not company filings. Each brand page links to its source.</p></section>
<section class="own"><h2>About the ratings</h2><p>Scores come from each brand’s own website, so the brand controls what appears there. We copy the number and link to it. Reviews from Roz Ek readers are always shown separately.</p></section>
<section class="own"><h2>How more products get in</h2><p>Every morning we look at each brand’s own bestseller list. A product gets in only if it is near the top, in stock, and rated 4.2 or more by at least 10 buyers. We check again daily and hide any that stop passing. Shops do not publish how many they sell, so the bestseller list is our best guide.</p></section>
<section class="own"><h2>The patterns</h2><p>Each product stands in front of a craft from the state its company calls home. Where we could not confirm the state, we use a block-print motif.</p></section>`});
page('moderate.html',{title:'Check reviews | Roz Ek',desc:'For the site owner.',noindex:1,body:()=>`<section class="block top"><h1>Check reviews</h1><form id="mk"><label for="key">Your review password<input id="key" type="password" autocomplete="current-password" required></label><button class="btn main" type="submit">Show waiting reviews</button></form><p id="mmsg" role="status"></p><div id="mlist"></div></section>`});
page('404.html',{title:'Page not found | Roz Ek',desc:'This page does not exist.',body:()=>`<section class="block top"><h1>Nothing on this shelf</h1><p class="big">The page you wanted is not here.</p><p><a class="btn main" href="/">Go to today’s product</a></p></section>`});

fs.writeFileSync(O+'/brands.js','window.BRANDS='+JSON.stringify(D.map(({id,c,n,b,cat,p,m,pr,t,u,i,bg,fit,ct,g,rt,cr,rl})=>({id,c,n,b,cat,p,m,pr,t,u,i:sz(i,1600),th:sz(i,1000),pb:sz(i,80),g1:g?sz(g[0],1000):'',bg,fit,ct,a:rt&&rt.a,cr,rl,st:S[id]?1:undefined})))+';');
fs.writeFileSync(O+'/more.js','window.MORE='+JSON.stringify(X.map(({id,n,b,cat,p,m,t,cr})=>({id,n,b,cat,p,m,t,cr:{name:cr.name}})))+';');
fs.writeFileSync(O+'/icon.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="8" fill="#ffb81c"/><g fill="#c0331a">'+Array.from({length:10},(_,i)=>`<path d="M32 32L27 -8H37Z" transform="rotate(${i*36} 32 32)"/>`).join('')+'</g><circle cx="32" cy="32" r="15" fill="#2a0f1e"/></svg>');
for(const f of['style.css','app.js'])fs.copyFileSync(path.join(__dirname,f),`${O}/${f}`);
