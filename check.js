// Stops the build if a brand entry is incomplete or repeated, so a mistake never reaches the live site.
const CATS=['Audio and tech','Bags','Skincare','Fashion','Food and drink','Fitness','Home','Beauty','Kids','Pets','Stationery','Jewellery','Travel'];
module.exports=(D,S={},P=[])=>{const bad=[],seen=new Set();D.forEach((x,k)=>{const no=m=>bad.push(`${x.id||'entry '+k}: ${m}`);
if(!/^[a-z0-9-]+$/.test(x.id||''))no('id must be lower case letters, digits and hyphens');
const id='#'+x.id,name=(x.b||'').toLowerCase().replace(/[^a-z0-9]/g,'');if(seen.has(id)||seen.has(name))no('already in the list');seen.add(id);seen.add(name);
for(const f of['n','b','cat','p','mt','r','t'])if(typeof x[f]!=='string'||!x[f].trim()||/[<>]/.test(x[f]))no(f+' is missing or has < or >');
for(const f of['u','i','s'])if(!/^https:\/\/[^\s"'<>]+$/.test(x[f]||''))no(f+' must be an https link');
if(!['marigold','rani','peacock','sky','brick'].includes(x.c))no('unknown colour');if(!['self','in','for'].includes(x.m))no('m must be self, in or for');
if(!CATS.includes(x.cat))no('unknown category');if(!(Number.isFinite(x.pr)&&x.pr>0))no('pr must be a number');if(!/^\d{4}-\d\d-\d\d$/.test(x.d||''))no('d must be a date');
if(x.g&&!(Array.isArray(x.g)&&x.g.length<7&&x.g.every(u=>/^https:\/\/[^\s"'<>()]+$/.test(u))))no('g must be up to 6 https photo links');
if(x.rt&&!(Number.isInteger(x.rt.n)&&x.rt.n>0&&(x.rt.a===undefined||(x.rt.a>=1&&x.rt.a<=5))))no('rt needs n above 0, and a between 1 and 5 if known');
if(x.bg&&!/^#[0-9a-f]{6}$/.test(x.bg))no('bg must look like #ffffff');if(x.fit&&!['float','scene'].includes(x.fit))no('fit must be float or scene');
if((x.t||'').length>330)no('story is too long');if(k&&D[k-1].c===x.c)no('same colour as the brand before it')});
// brand stories: short enough to read in 5 minutes, with every number traceable to a source
const txt=v=>typeof v==='string'&&v.trim()&&!/[<>]/.test(v),pair=v=>Array.isArray(v)&&v.length===2&&v.every(txt);
for(const [id,s] of Object.entries(S)){const no=m=>bad.push(`story ${id}: ${m}`),m=s.money||{};
if(!D.some(x=>x.id===id))no('no brand has this id');
for(const f of['h','lead','know','fun'])if(!txt(s[f]))no(f+' is missing or has < or >');
if(!(Array.isArray(s.nums)&&s.nums.length===3&&s.nums.every(pair)))no('nums needs 3 pairs of number and label');
if(!(Array.isArray(s.parts)&&s.parts.length>1&&s.parts.length<5&&s.parts.every(pair)))no('parts needs 2 to 4 pairs of heading and text');
if(!txt(m.text))no('money needs text');if(m.bars&&!(txt(m.unit)&&m.bars.length>1&&m.bars.every(b=>b.length===3&&txt(b[0])&&b[1]>0&&txt(b[2]))))no('money bars need a unit, and a label, number and text each');
if(!(Array.isArray(s.src)&&s.src.length>1&&s.src.every(v=>pair(v)&&/^https:\/\/[^\s"'<>]+$/.test(v[1]))))no('src needs at least 2 named https links');
if(!/^\d{4}-\d\d-\d\d$/.test(s.d||''))no('d must be a date');
if(JSON.stringify(s).split(/\s+/).length>900)no('too long, keep it under 900 words')}
// extra products, written by add-products.js
const pid=new Set();for(const p of P){const no=m=>bad.push(`product ${p.id}: ${m}`);if(!/^[a-z0-9-]+$/.test(p.id||'')||pid.has(p.id))no('id is wrong or repeated');pid.add(p.id);
if(!D.some(x=>x.id===p.b))no('no brand has this id');if(!txt(p.n))no('n is missing or has < or >');if(!/^[a-z0-9%_-]+$/.test(p.h||''))no('h is not a product address');if(!/^https:\/\/[^\s"'<>()]+$/.test(p.i||''))no('i must be an https link');
if(!(p.pr>0&&p.k>0&&p.a>=1&&p.a<=5&&Number.isInteger(p.n2)&&p.n2>0))no('price, place or rating is missing');if(!/^\d{4}-\d\d-\d\d$/.test(p.d||'')||!/^\d{4}-\d\d-\d\d$/.test(p.v||''))no('d and v must be dates')}
if(bad.length){console.error(bad.join('\n'));process.exit(1)}console.log(D.length+' brands checked')};


// Photo size. Measures every photo and stops the build if one is under 900 pixels wide.
// A photo that cannot be measured (shop down, or refusing us) only gives a warning.
const MIN=900;
function width(b){const s=(a,z)=>b.toString('latin1',a,z);
if(b.length<32)return 0;
if(s(1,4)==='PNG')return b.readUInt32BE(16);
if(s(0,3)==='GIF')return b.readUInt16LE(6);
if(s(0,4)==='RIFF'&&s(8,12)==='WEBP'){const k=s(12,16);return k==='VP8X'?1+b.readUIntLE(24,3):k==='VP8L'?1+(b.readUInt16LE(21)&0x3fff):k==='VP8 '?b.readUInt16LE(26)&0x3fff:0}
if(s(4,8)==='ftyp'){let w=0;for(let p=b.indexOf('ispe');p>0&&p+16<=b.length;p=b.indexOf('ispe',p+4))w=Math.max(w,b.readUInt32BE(p+8));return w}
if(b[0]===0xff&&b[1]===0xd8){let p=2,turned=false;while(p+9<b.length){if(b[p]!==0xff){p++;continue}const m=b[p+1];if(m===0xff){p++;continue}if(m===1||(m>=0xd0&&m<=0xd9)){p+=2;continue}
const n=b.readUInt16BE(p+2);
if(m===0xe1&&s(p+4,p+8)==='Exif'&&p+2+n<=b.length){const t=p+10,le=s(t,t+2)==='II',r2=o=>le?b.readUInt16LE(o):b.readUInt16BE(o),d=t+(le?b.readUInt32LE(t+4):b.readUInt32BE(t+4));if(d+2<p+2+n)for(let i=0,c=r2(d);i<c&&d+14+i*12<=p+2+n;i++)if(r2(d+2+i*12)===0x112)turned=r2(d+10+i*12)>4}
if(m>=0xc0&&m<=0xcf&&![0xc4,0xc8,0xcc].includes(m))return b.readUInt16BE(p+(turned?5:7));p+=2+n}}
return 0}
async function measure(u){const stop=new AbortController(),t=setTimeout(()=>stop.abort(),10000);
try{const r=await fetch(u,{signal:stop.signal,headers:{accept:'image/webp,image/png,image/jpeg,*/*;q=0.5'}});if(!r.ok)return 0;
let b=Buffer.alloc(0),w=0;for await(const c of r.body){b=Buffer.concat([b,c]);if((w=width(b))||b.length>2e6)break}return w}
catch{return 0}finally{clearTimeout(t);stop.abort()}}
async function photos(D){const L=D.flatMap(x=>[x.i,...(x.g||[])].map(u=>({id:x.id,u}))),small=[],unknown=[];let n=0;
await Promise.all(Array.from({length:12},async()=>{while(n<L.length){const o=L[n++],w=await measure(o.u);if(!w)unknown.push(o);else if(w<MIN)small.push({...o,w})}}));
for(const o of unknown)console.warn(`Warning, could not measure: ${o.id} ${o.u}`);
if(small.length){for(const o of small)console.error(`${o.id}: photo is only ${o.w} pixels wide, it must be at least ${MIN}. ${o.u}`);process.exit(1)}
console.log(`${L.length-unknown.length} of ${L.length} photos measured, all at least ${MIN} pixels wide`)}
module.exports.width=width;module.exports.measure=measure;
if(require.main===module)photos(JSON.parse(require('fs').readFileSync(process.argv[2]||require('path').join(__dirname,'brands.json'),'utf8')));
