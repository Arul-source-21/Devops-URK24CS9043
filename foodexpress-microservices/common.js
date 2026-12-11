const express=require('express');
const fs=require('fs'); const path=require('path');
const {randomUUID}=require('crypto');
function service(name,port,initial,setup){
 const app=express(); app.use(express.json());
 const dir=path.join(__dirname,'data'); fs.mkdirSync(dir,{recursive:true});
 const file=path.join(dir,name+'.json');
 const db=fs.existsSync(file)?JSON.parse(fs.readFileSync(file)):initial;
 const save=()=>fs.writeFileSync(file,JSON.stringify(db,null,2));
 const route=(method,url,fn)=>app[method](url,async(req,res)=>{try{res.json(await fn(req));}catch(e){res.status(e.status||400).json({error:e.message});}});
 setup(route,db,save); app.listen(port,()=>console.log(name+' : '+port));
}
async function call(port,url,method='GET',body){const r=await fetch('http://127.0.0.1:'+port+url,{method,headers:{'Content-Type':'application/json'},body:body===undefined?undefined:JSON.stringify(body)});const d=await r.json();if(!r.ok)throw Error(d.error||'Service error');return d;}
function need(condition,message){if(!condition)throw Error(message);}
module.exports={service,call,need,randomUUID};
