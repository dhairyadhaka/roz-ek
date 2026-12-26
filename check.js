// Stops the build if a brand entry is incomplete or repeated, so a mistake never reaches the live site.
const CATS=['Audio and tech','Bags','Skincare','Fashion','Food and drink','Fitness','Home','Beauty','Kids','Pets','Stationery','Jewellery','Travel'];
module.exports=D=>{const bad=[],seen=new Set();D.forEach((x,k)=>{const no=m=>bad.push(`${x.id||'entry '+k}: ${m}`);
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
if(bad.length){console.error(bad.join('\n'));process.exit(1)}console.log(D.length+' brands checked')};
