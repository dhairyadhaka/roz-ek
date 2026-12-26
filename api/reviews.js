// Reader reviews. Every review waits until the site owner approves it at /moderate.
const crypto=require('crypto'),IDS=new Set(require('../brands.json').map(x=>x.id));
const env=()=>({url:process.env.KV_REST_API_URL||process.env.UPSTASH_REDIS_REST_URL,token:process.env.KV_REST_API_TOKEN||process.env.UPSTASH_REDIS_REST_TOKEN,key:process.env.REVIEW_KEY});
const db=async(...cmd)=>{const {url,token}=env(),r=await fetch(url,{method:'POST',headers:{authorization:'Bearer '+token,'content-type':'application/json'},body:JSON.stringify(cmd.map(String))});const j=await r.json();if(!r.ok||j.error)throw Error('store');return j.result};
const hash=s=>crypto.createHash('sha256').update(s).digest();
const rows=a=>{const o=[];for(let i=0;i<(a||[]).length;i+=2)o.push(JSON.parse(a[i+1]));return o.sort((x,y)=>y.d-x.d)};
const clean=(s,n)=>String(s||'').replace(/[\u0000-\u0009\u000b-\u001f\u007f\u200b-\u200f\u202a-\u202e]/g,' ').trim().slice(0,n);
const ip=q=>String(q.headers['x-real-ip']||q.headers['x-forwarded-for']||'').split(',')[0];
module.exports=async(q,s)=>{const {url,token,key}=env(),out=(c,o)=>{s.setHeader('cache-control','no-store');s.status(c).json(o)};
 if(!url||!token||!key||key.length<12)return out(200,{open:false,list:[]});
 const who=k=>k+hash(ip(q)+key).toString('hex').slice(0,24);
 const limit=async(k,max,sec)=>{const id=who(k),n=await db('INCR',id);if(n===1)await db('EXPIRE',id,sec);return n>max};
 const owner=async()=>{if(+(await db('GET',who('bad:'))||0)>=20)return false;let k='';try{k=decodeURIComponent(q.headers['x-key']||'')}catch{}
  if(crypto.timingSafeEqual(hash(k),hash(key)))return true;await limit('bad:',20,3600);return false};
 try{const body=typeof q.body==='object'&&q.body?q.body:{};
  if(q.method==='GET'){if(q.query.waiting){if(!await owner())return out(401,{error:'That password is not right.'});return out(200,{list:rows(await db('HGETALL','waiting'))})}
   if(!IDS.has(q.query.b))return out(404,{error:'Unknown product.'});return out(200,{open:true,list:rows(await db('HGETALL','ok:'+q.query.b)).slice(0,50).map(({n,s,t,d})=>({n,s,t,d}))})}
  if(q.method==='POST'){if(body.w)return out(200,{ok:true});const n=clean(body.n,40),t=clean(body.t,600);
   if(!IDS.has(body.b)||!Number.isInteger(body.s)||body.s<1||body.s>5||!n||t.length<20||body.own!==true)return out(400,{error:'Please give a rating, your name and at least 20 characters, and tick the box.'});
   if(/https?:|www\./i.test(n+t))return out(400,{error:'Please leave out web links.'});
   if(await limit('sent:',5,3600))return out(429,{error:'That is a lot of reviews in one hour. Please try later.'});if(await db('HLEN','waiting')>=500)return out(429,{error:'We are catching up on reviews. Please try tomorrow.'});
   const id=crypto.randomUUID();await db('HSET','waiting',id,JSON.stringify({id,b:body.b,s:body.s,n,t,d:Date.now()}));return out(200,{ok:true})}
  if(q.method==='PUT'){if(!await owner())return out(401,{error:'That password is not right.'});const raw=await db('HGET','waiting',clean(body.id,40));if(!raw)return out(404,{error:'That review is no longer waiting.'});const r=JSON.parse(raw);
   if(body.ok===true)await db('HSET','ok:'+r.b,r.id,raw);await db('HDEL','waiting',r.id);return out(200,{ok:true})}
  return out(405,{error:'Not allowed.'})}catch{return out(503,{error:'Reviews are not available right now. Please try again soon.'})}};
