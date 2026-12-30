// The daily product finder. Run: node add-products.js   (GitHub runs it every morning, see .github/workflows/daily-products.yml)
// 1. Re-checks every product already in products.json: price, stock, bestseller place and rating. One that no longer passes is hidden, and comes back if it passes again.
// 2. Adds up to 20 new products from the brands in brands.json, only ones that pass every rule below.
// To try it on a few brands: ONLY=comet,phool node add-products.js
// It reads what each shop publishes. Shops do not publish units sold, so a high place in the shop's own bestseller list stands in for sales.
const fs=require('fs'),path=require('path'),{measure}=require('./check.js');
const RULES={perDay:20,perShopPerDay:2,perShop:12,topPlace:20,minRating:4.2,minRatings:10,minPhoto:900,minPrice:50};
const NOT=/gift ?-?(card|box|wrap|bag)|e-?gift|voucher|sample|tester|customi[sz]|personali[sz]|engrav|warranty|\bservice|extra pages|refill|spare|replacement|workshop|masterclass|membership|subscription|shipping|packag|mystery|donat|do not|\btest\b|free gift/i;
const CLAIM=/belly|weight|slim|detox|diabet|\bpcos|immun|hair ?-?(fall|loss|growth)|acne|pimple|cure|treatment|therap|fat ?-?burn|whiten|fairness|brighten|glow|pain|probiotic|supplement|gumm(y|ies)|capsule|tablet|ayurved|anti-?age?ing|period|sleep ?aid|heal|gut|deworm|\btick\b|flea|cleans(e|ing) (herbal|tea)|liver|kidney|chakra|energy stone|reiki|evil ?eye|good ?luck|prosperity|dark ?-?spot|pigment|wrinkle|scar\b|stress|anxiety|hormon|metabol|digest|blood|sugar control|cholesterol|thyroid|fertility|libido|height|bloat|constipat|\bcough|\bcold relief/i;
const BADPIC=/banner|infograph|size-?_?chart|ingredient|benefit|certificat|before|chatgpt|gemini|midjourney|dall|screen ?-?_?shot|whatsapp|creative|offer|sale|poster|logo/i;
const file=f=>path.join(__dirname,f),read=(f,d)=>fs.existsSync(file(f))?JSON.parse(fs.readFileSync(file(f),'utf8')):d;
const today=new Date(Date.now()+5.5*36e5).toISOString().slice(0,10),daysAgo=d=>Math.round((Date.parse(today)-Date.parse(d))/864e5),nap=ms=>new Promise(r=>setTimeout(r,ms));
const stopAt=Date.now()+(+process.env.MINUTES||12)*6e4;

async function get(u){for(let k=0;;k++){await nap(k?4000*k:700);try{const r=await fetch(u,{headers:{'user-agent':'Mozilla/5.0 (compatible; RozEkCatalogue)',accept:'*/*'},signal:AbortSignal.timeout(15000)});if(r.ok)return await r.text();if(![429,430,500,502,503].includes(r.status)||k>1)throw Error('status '+r.status)}catch(e){if(k>1||/status 4(?!29|30)/.test(e.message))throw e}}}

// The shop's own order of best sellers, then price, stock and photo size for each
async function shop(b){const o=new URL(b.u).origin,h=await get(o+'/collections/all?sort_by=best-selling'),m=h.search(/<main/i);
const list=[...new Set([...h.slice(Math.max(0,m)).matchAll(/href=["'](?:https?:\/\/[^/"']+)?(?:\/[a-z]{2}(?:-[a-z]{2})?)?(?:\/collections\/[^/"']+)?\/products\/([a-z0-9%_-]+)(?=["'?#])/gi)].map(x=>x[1].toLowerCase()))];
if(list.length<3)throw Error('no bestseller list');
const info={};for(let p=1;p<5;p++){const L=JSON.parse(await get(`${o}/products.json?limit=250&page=${p}`)).products;for(const x of L)info[x.handle.toLowerCase()]=x;if(L.length<250||list.slice(0,RULES.topPlace+8).every(x=>info[x]))break}
const real=list.filter(x=>info[x]&&!NOT.test(info[x].title+' '+info[x].product_type)),limit=Math.min(RULES.topPlace,Math.max(3,Math.ceil(real.length/2)));
return {o,info,real,place:x=>real.indexOf(x)+1,limit}}

// The rating shown for this exact product on its own page. Anything unclear counts as no rating.
async function rating(s,handle){const h=await get(`${s.o}/products/${handle}`),id=String(s.info[handle].id);
const num=(t,r)=>{const m=t.match(r);return m?+m[1]:NaN},ok=(a,n,k)=>a>=1&&a<=5&&Number.isInteger(n)&&n>0?{a:Math.round(a*100)/100,n,k}:null;
for(const m of h.matchAll(/<[^>]*(?:jdgm-prev-badge|loox-rating)[^>]*>/g)){const near=h.slice(Math.max(0,m.index-400),m.index)+m[0],ids=[...near.matchAll(/data-(?:product-)?id=['"](\d+)/g)];if(!ids.length||ids.at(-1)[1]!==id)continue;
const r=ok(num(m[0],/data-(?:average-)?rating=['"]([\d.]+)/),num(m[0],/data-(?:number-of-reviews|raters)=['"](\d+)/),'badge');if(r)return r}
const l=h.match(/"aggregateRating"\s*:\s*\{[^}]*\}/);return l?ok(num(l[0],/"ratingValue"\s*:\s*"?([\d.]+)/),num(l[0],/"(?:reviewCount|ratingCount)"\s*:\s*"?(\d+)/),'page'):null}

const good=r=>r&&r.a>=RULES.minRating&&r.n>=RULES.minRatings;
function name(t,b,type=''){let s=t.replace(/[<>]/g,'').replace(/\s+/g,' ').trim();const br=new RegExp('^(the )?'+b.b.replace(/[^\w ]/g,'.')+'[\\s:–-]+','i');s=s.replace(br,'');
s=s.split(/\s?[|–—·]\s|\s?-\s|\s\/\s|\/\/|\s?[([]|,\s|:\s/)[0].trim();if(s.length>38)s=s.split(/ (?:with|for) /i)[0];if(s.length>60)s=s.slice(0,60).replace(/\s+\S*$/,'');
if(s===s.toUpperCase()&&/[A-Z]{4}/.test(s))s=s.toLowerCase().replace(/(^|\s)\S/g,c=>c.toUpperCase());s=s.replace(/\b[A-Z]{5,}\b/g,w=>w[0]+w.slice(1).toLowerCase());
// "The Godfather" says little on its own, so add what the shop calls it: "The Godfather, baseball cap"
const ty=type.replace(/^(mens?|women'?s?) /i,'').trim().toLowerCase().replace(/(ss|x|ch|sh)es$/,(m,a,i,t)=>/glasses$/.test(t)?m:a).replace(/([^s])s$/,(m,a,i,t)=>/(glasses|jeans|pants|shorts|trousers|pyjamas|leggings)$/.test(t)?m:a);if(s.split(' ').length<4&&/^[a-z][a-z -]{2,22}$/.test(ty)&&!/accessor|type|construction|ware|toys?$|essential|gift|combo|default|other|collection|hidden|adult|bestsell|new\b/.test(ty)&&!ty.split(/[ -]/).some(w=>s.toLowerCase().includes(w.slice(0,4))))s+=', '+ty;return s}
const price=x=>{const v=x.variants.filter(v=>v.available!==false);return v.length?Math.min(...v.map(v=>Math.round(+v.price))):0};

async function pool(L,n,f){let k=0;await Promise.all(Array.from({length:n},async()=>{while(k<L.length)await f(L[k++])}))}

// A brand added in the last 3 days by the morning task, which cannot measure photos itself: drop small photos, and drop the brand if its main photo is small
async function newBrands(D,S){let ch=false;for(const b of D.filter(x=>daysAgo(x.d)<3&&daysAgo(x.d)>=0)){const small=async u=>{const w=await measure(u);return w>0&&w<RULES.minPhoto};
if(await small(b.i)){console.log(`REMOVED brand ${b.id}: its main photo is too small`);D.splice(D.indexOf(b),1);delete S[b.id];ch=true;continue}
const g=[];for(const u of b.g||[])if(!await small(u))g.push(u);if(b.g&&g.length<b.g.length){if(g.length)b.g=g;else delete b.g;ch=true;console.log(`${b.id}: dropped a small photo`)}}return ch}

async function main(){const D=read('brands.json'),S=read('stories.json',{}),P=read('products.json',[]);
if(await newBrands(D,S)){fs.writeFileSync(file('brands.json'),JSON.stringify(D,null,1)+'\n');fs.writeFileSync(file('stories.json'),'{\n'+Object.entries(S).map(([k,v])=>JSON.stringify(k)+':{'+Object.entries(v).map(([a,b])=>JSON.stringify(a)+':'+JSON.stringify(b)).join(',\n')+'}').join(',\n\n')+'\n}\n')}
const shown=b=>P.filter(p=>p.b===b.id&&!p.off).length,had=P.filter(p=>p.d===today).length,want=Math.max(0,RULES.perDay-had),found=[],why={},skip=(k)=>{why[k]=(why[k]||0)+1};let hidden=0,back=0,failed=[];
// brands with the fewest products go first, in a different order each day
const seed=x=>{let h=2166136261;for(const c of today+x.id)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const order=[...D].sort((a,b)=>shown(a)-shown(b)||seed(a)-seed(b));
await pool(process.env.ONLY?order.filter(b=>process.env.ONLY.split(",").includes(b.id)):order,8,async b=>{const mine=P.filter(p=>p.b===b.id);if(Date.now()>stopAt)return failed.push(b.id+' (out of time)');
try{const s=await shop(b),pairs=[],read=async h=>{const r=await rating(s,h);if(r)pairs.push(r);return r};
for(const p of mine){const x=s.info[p.h],k=s.place(p.h);let off='';
if(x)p.n=name(x.title,b,x.product_type||'');if(!x||!price(x))off='sold out';else if(CLAIM.test(x.title)||NOT.test(x.title))off='name does not pass the filter';else if(!k||k>s.limit*1.5)off='no longer a bestseller';
else{p.pr=price(x);p.k=k;if(daysAgo(p.rd)>=7){const r=await read(p.h);p.rd=today;if(r){p.a=r.a;p.n2=r.n}}if(p.a<RULES.minRating)off='rating fell'}
if(off&&!p.off)hidden++;if(!off&&p.off)back++;if(off)p.off=off;else delete p.off;p.v=today}
const main=(new URL(b.u).pathname.split('/products/')[1]||'').toLowerCase(),pass=[];let looked=0;
if(want)for(const h of s.real.slice(0,s.limit)){if(pass.length>=RULES.perShopPerDay||looked>=6||shown(b)+pass.length>=RULES.perShop||Date.now()>stopAt)break;
if(h===main||mine.some(p=>p.h===h))continue;const x=s.info[h],i=x.images[0],pr=price(x),n=name(x.title,b,x.product_type||'');
if(!pr){skip('sold out');continue}if(pr<RULES.minPrice){skip('not a real product');continue}if(CLAIM.test(x.title)){skip('health or beauty claim in the name');continue}
if(!i||i.width<RULES.minPhoto||BADPIC.test(i.src.split('/').pop())){skip('photo too small or unsuitable');continue}
const two=t=>t.toLowerCase().split(' ').slice(0,2).join(' ');if(n.length<3||[...mine,...pass,{n:b.n,pr:b.pr}].some(p=>p.n.toLowerCase()===n.toLowerCase()||(two(p.n)===two(n)&&p.pr===pr))){skip('too similar to one we have');continue}
looked++;const r=await read(h);if(!r){skip('no clear rating');continue}if(!good(r)){skip(r.a<RULES.minRating?'rating too low':'too few ratings');continue}
if([...mine.map(p=>({a:p.a,n:p.n2})),...pass.map(p=>({a:p.a,n:p.n2}))].some(q=>q.a===r.a&&q.n===r.n)){skip('same rating as another product');continue}
pass.push({b:b.id,h,n,pr,i:i.src.replace(/^http:/,'https:'),a:r.a,n2:r.n,k:s.place(h),d:today,v:today,rd:today,src:r.k})}
// a rating in the page data can belong to the whole shop: trust it only when two products show different numbers
const own=new Set(pairs.map(r=>r.a+'/'+r.n)).size===pairs.length&&pairs.length>1;
for(const p of pass){if(p.src==='page'&&!own){skip('rating may be for the whole shop');continue}delete p.src;found.push(p)}
}catch(e){failed.push(`${b.id} (${e.message.slice(0,40)})`);for(const p of mine)if(!p.off&&daysAgo(p.v)>14){p.off='shop could not be read';hidden++}}});
// one from each shop first, then second ones, so the day is varied
const add=[],ids=new Set(P.map(p=>p.id)),turn={};for(const p of found)p.t=turn[p.b]=(turn[p.b]||0)+1;
for(const p of found.sort((x,y)=>x.t-y.t||y.n2-x.n2)){if(add.length>=want)break;if(await measure(p.i)<RULES.minPhoto){skip('photo could not be measured');continue}
delete p.t;p.id=(p.b+'-'+p.h.replace(/%[0-9a-f]{2}/g,'').replace(/[^a-z0-9]+/g,'-')).slice(0,80).replace(/-+$/,'');if(ids.has(p.id))continue;ids.add(p.id);add.push(p)}
const all=[...P,...add].map(({id,b,h,n,pr,i,a,n2,k,d,v,rd,off})=>({id,b,h,n,pr,i,a,n2,k,d,v,rd,...(off?{off}:{})}));
fs.writeFileSync(file('products.json'),'[\n'+all.map(x=>JSON.stringify(x)).join(',\n')+'\n]\n');
console.log(`Added ${add.length} products, hid ${hidden}, brought back ${back}. ${all.filter(p=>!p.off).length} showing now.`);
for(const p of add)console.log(`+ ${p.b}: ${p.n}, Rs ${p.pr}, ${p.a} from ${p.n2} ratings, number ${p.k} in its bestsellers`);
console.log('Skipped:',why);console.log('Shops not read:',failed.join(', ')||'none');
// if almost nothing could be read, fail loudly so GitHub emails the owner
if(failed.length>D.length*.7)process.exitCode=1}
main();
