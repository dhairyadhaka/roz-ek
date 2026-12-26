// Builds the whole website into ./public from brands.json. Run: node build.js
const fs=require('fs'),path=require('path'),O=path.join(__dirname,'public');
const D=JSON.parse(fs.readFileSync(path.join(__dirname,'brands.json'),'utf8'));
require('./check.js')(D);
fs.rmSync(O,{recursive:true,force:true});fs.mkdirSync(O+'/brands',{recursive:true});
const e=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;'),rs=n=>'₹'+n.toLocaleString('en-IN');
const M={self:'No outside investors',in:'Investors, none known foreign',for:'Some foreign money'};
const pic=(x,o='')=>`<span class="ph"><img src="${e(x.i)}" alt="${e(x.b+' '+x.n)}" ${o}></span>`;
const card=(x,r)=>`<a class="card ${x.c}" href="${r}brands/${x.id}.html" data-id="${x.id}">${pic(x,'loading="lazy"')}<b>${x.b}</b><span>${x.n}</span><strong>${rs(x.pr)}</strong></a>`;
const page=(file,{title,desc,img,cls='',body,data})=>{const r=file==='404.html'?'/':file.includes('/')?'../':'';
fs.writeFileSync(`${O}/${file}`,`<!DOCTYPE html>
<html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(title)}</title><meta name="description" content="${e(desc)}">
<meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(desc)}">${img?`<meta property="og:image" content="${e(img)}"><meta name="twitter:card" content="summary_large_image">`:''}
<link rel="icon" href="${r}icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hind:wght@400;500;600&family=Rozha+One&display=swap">
<link rel="stylesheet" href="${r}style.css"><script>document.documentElement.classList.add('js')</script></head><body class="${cls}">
<a class="skip" href="#main">Skip to content</a>
<header><div class="in"><a class="logo" href="${r}index.html">Roz Ek</a><nav><a href="${r}catalogue.html"${file==='catalogue.html'?' aria-current="page"':''}>Catalogue</a><a href="${r}about.html"${file==='about.html'?' aria-current="page"':''}>Who owns them</a></nav></div></header>
<main id="main">${body(r)}</main>
<footer><div class="in"><a class="logo" href="${r}index.html">Roz Ek</a><p>One new-age Indian product, every day. Prices were read when each brand was added and will change. Photos belong to the brands and load from their own sites. Not affiliated with the brands.</p></div></footer>
${data?`<script src="${r}brands.js"></script>`:''}<script src="${r}app.js"></script></body></html>`)};
const rays=`<svg class="rays" viewBox="-100 -100 200 200" aria-hidden="true">${Array.from({length:18},(_,i)=>`<path d="M0 0L-9 -100H9Z" transform="rotate(${i*20})"/>`).join('')}</svg>`;
const self=D.filter(x=>x.m==='self').slice(-6).reverse(),cats=[...new Set(D.map(x=>x.cat))],t=D[0];

page('index.html',{title:'Roz Ek: one new-age Indian product, every day',desc:'A new product from a new-age Indian brand every day, with who makes it, who owns it and where to buy it.',img:t.i,cls:'home',data:1,body:r=>`
<section id="hero" class="${t.c}"><div class="in">
<div class="boxwrap">${rays}<div class="box open" id="box"><div class="tray">${pic(t,'id="hpic" fetchpriority="high"')}</div>
<div class="sleeve" aria-hidden="true"><svg viewBox="-100 -100 200 200" preserveAspectRatio="xMidYMid slice">${Array.from({length:14},(_,i)=>`<path d="M0 0L-16 -160H16Z" transform="rotate(${i*360/14})"/>`).join('')}<circle r="52"/></svg><div class="lab"><b id="dnum">26</b><span id="dmon">December</span></div></div></div></div>
<div class="txt" id="txt"><p class="when" id="when">Today’s Indian product</p><h1 id="hn">${t.n}</h1><p class="by" id="hb">by ${t.b}, ${rs(t.pr)}</p><p class="story" id="ht">${t.t}</p>
<div class="act"><a class="btn main" id="hbuy" href="${e(t.u)}" target="_blank" rel="noopener">Buy from ${t.b}</a><a class="btn" id="hmore" href="brands/${t.id}.html">The full story</a></div>
<p class="under"><button type="button" id="again">Open another box</button><span id="left"></span></p></div></div></section>
<section class="pad"><div class="in"><h2 class="rise">The next seven days</h2><div class="row" id="days">${D.filter(x=>x.m!=='for').slice(0,7).map(x=>card(x,r)).join('')}</div></div></section>
<section class="stackhead"><div class="in"><h2 class="rise">Built without outside investors</h2><p class="rise">The latest to join us with no outside funding, according to press reports.</p></div></section>
<div class="stack">${self.map(x=>`<article class="panel ${x.c}"><div class="in"><div class="txt"><h3>${x.b}</h3><p class="by">${x.p==='India'?'':x.p+', s'}${x.p==='India'?'S':''}ince ${x.y}</p><p class="story">${x.t}</p><a class="btn main" href="brands/${x.id}.html" data-id="${x.id}">Meet ${x.b}</a></div>${pic(x,'loading="lazy"')}</div></article>`).join('')}</div>
<section class="pad"><div class="in"><h2 class="rise">Look around by category</h2><ul class="cats">${cats.map(c=>`<li class="rise"><a href="catalogue.html#${c.toLowerCase().replace(/ /g,'-')}">${c}<span>${D.filter(x=>x.cat===c).map(x=>x.b).join(', ')}</span></a></li>`).join('')}</ul></div></section>`});

page('catalogue.html',{title:'Catalogue of new-age Indian brands | Roz Ek',desc:`${D.length} new-age Indian brands with a popular product, price and buy link for each.`,img:D[1].i,data:1,body:r=>`
<section class="pad"><div class="in"><h1 class="plain">New-age Indian brands</h1>
<div class="tools"><label for="q">Search a product, brand or city<input id="q" type="search" autocomplete="off" placeholder="Try earbuds, or Coimbatore"></label><label for="own">Who has put money in<select id="own"><option value="">Show all</option>${Object.entries(M).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label></div>
<div id="cats" role="group" aria-label="Category">${['',...cats].map(c=>`<button type="button" data-c="${c}" aria-pressed="${!c}">${c||'All'}</button>`).join('')}</div>
<p id="count" role="status">${D.length} brands</p><div class="grid" id="grid">${D.map(x=>card(x,r)).join('')}</div>
<div id="none" hidden><p>Nothing here matches that yet.</p><button class="btn" type="button" id="clear">Show everything</button></div></div></section>`});

D.forEach((x,k)=>{const nx=D[(k+1)%D.length],same=[...D.filter(y=>y!==x&&y.cat===x.cat),...D.filter(y=>y!==x&&y.cat!==x.cat&&y!==nx)].slice(0,4);
page(`brands/${x.id}.html`,{title:`${x.b}: ${x.n} | Roz Ek`,desc:x.t,img:x.i,cls:'brand',body:r=>`
<section class="bhero ${x.c}"><div class="in"><div class="boxwrap">${rays}${pic(x,'fetchpriority="high" class="main"')}</div>
<div class="txt"><p class="when">${x.b}</p><h1>${x.n}</h1><p class="by">${rs(x.pr)}</p><p class="story">${x.t}</p>
<dl><div><dt>Why this one</dt><dd>${x.r}</dd></div><div><dt>${M[x.m]}</dt><dd>${x.mt}</dd></div><div><dt>From</dt><dd>${x.p}</dd></div>${x.y?`<div><dt>Since</dt><dd>${x.y}</dd></div>`:''}</dl>
<div class="act"><a class="btn main" href="${e(x.u)}" target="_blank" rel="noopener">Buy from ${x.b}</a></div><p class="under"><span>Price seen on ${new Date(x.d+'T00:00Z').toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})}</span><a href="${e(x.s)}" target="_blank" rel="noopener">Where the ownership details come from</a></p></div></div></section>
<section class="pad"><div class="in"><h2 class="rise">More to discover</h2><div class="grid four">${same.map(y=>card(y,r)).join('')}</div></div></section>
<a class="next ${nx.c}" href="${nx.id}.html"><span class="in"><span>Next brand</span><b>${nx.b}</b></span></a>`})});

page('about.html',{title:'Who owns these brands | Roz Ek',desc:'How Roz Ek checks who has put money into each Indian brand.',body:()=>`
<section class="pad"><div class="in"><h1 class="plain">Who really owns them</h1><p class="lead">Many new-age brands start in India and then sell a share to investors. We tell you which is which.</p></div></section>
${[['self','marigold','Reported to be built on the founders’ own money. These can be the product of the day.'],['in','peacock','Funds or angels have bought a share, and we found no foreign one named. These can be the product of the day too.'],['for','rani','Started and run in India, but a foreign investor owns a share. They are in the catalogue and never the product of the day.']].map(([k,c,s])=>`<section class="band ${c}"><div class="in"><h2 class="rise">${M[k]}</h2><div class="rise"><p>${s}</p><p class="names">${D.filter(x=>x.m===k).map(x=>`<a href="brands/${x.id}.html">${x.b}</a>`).join(' ')}</p></div></div></section>`).join('')}
<section class="pad"><div class="in two"><div class="rise"><h2>What we leave out</h2><p>Atomberg, which joined the stock market in 2026, and Innovist, where France’s L’Oréal bought a majority.</p></div><div class="rise"><h2>How sure we are</h2><p>Investor details come from press reports, not company filings. Each brand page links to its source.</p></div></div></section>`});
page('404.html',{title:'Page not found | Roz Ek',desc:'This page does not exist.',body:()=>`<section class="pad"><div class="in"><h1 class="plain">This box is empty</h1><p class="lead">The page you wanted is not here.</p><p><a class="btn" href="/">Go to today’s product</a></p></div></section>`});

fs.writeFileSync(O+'/brands.js','window.BRANDS='+JSON.stringify(D.map(({s,r,mt,d,...x})=>x))+';');
fs.writeFileSync(O+'/icon.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="8" fill="#ffb81c"/><g fill="#c0331a">'+Array.from({length:10},(_,i)=>`<path d="M32 32L27 -8H37Z" transform="rotate(${i*36} 32 32)"/>`).join('')+'</g><circle cx="32" cy="32" r="15" fill="#2a0f1e"/></svg>');
for(const f of['style.css','app.js'])fs.copyFileSync(path.join(__dirname,f),`${O}/${f}`);
