const express=require('express');const {call,need}=require('./common');const app=express();app.use(express.json());app.use(express.static(__dirname+'/public'));
async function session(req){const r=await fetch('http://127.0.0.1:3001/session',{headers:{authorization:req.headers.authorization||''}});const d=await r.json();need(r.ok,d.error);return d.id;}
const route=(method,url,fn)=>app[method]('/api'+url,async(q,s)=>{try{s.json(await fn(q));}catch(e){s.status(400).json({error:e.message});}});
for(const action of ['register','login'])route('post','/'+action,q=>call(3001,'/'+action,'POST',q.body));
route('post','/logout',async q=>{await session(q);const r=await fetch('http://127.0.0.1:3001/logout',{method:'POST',headers:{authorization:q.headers.authorization}});return r.json();});
route('get','/restaurants',()=>call(3002,'/'));route('get','/menu',()=>call(3003,'/'));
route('get','/cart',async q=>call(3004,'/'+await session(q)));route('post','/cart',async q=>call(3004,'/'+await session(q),'POST',q.body));
route('post','/orders',async q=>call(3005,'/'+await session(q),'POST',q.body));
async function enrich(orders){return Promise.all(orders.map(async o=>({...o,...await call(3007,'/'+o.id),...await call(3008,'/'+o.id)})));}
route('get','/orders',async q=>enrich(await call(3005,'/'+await session(q))));
async function manager(q){await session(q);need(q.headers['x-manager-key']===(process.env.MANAGER_KEY||'demo-manager'),'Invalid manager key');}
route('get','/manage',async q=>{await manager(q);return enrich(await call(3005,'/'));});
route('post','/manage/:id',async q=>{await manager(q);const id=q.params.id;need((await call(3005,'/')).some(o=>o.id===id),'Order not found');if(q.body.agent)await call(3008,'/'+id,'POST',{agent:q.body.agent});if(q.body.status){if(q.body.status==='Out for delivery')need((await call(3008,'/'+id)).agent!=='Not assigned','Assign agent first');await call(3007,'/'+id,'POST',{status:q.body.status});}return {ok:true};});
app.listen(3000,()=>console.log('Open http://localhost:3000'));
