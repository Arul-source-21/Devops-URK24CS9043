const {service,need,randomUUID}=require('./common');const {scryptSync,randomBytes}=require('crypto');
service('users',3001,{users:[],sessions:{}},(r,d,s)=>{
 r('post','/register',({body:b})=>{need(b.name&&b.email&&typeof b.password==='string'&&b.password.length>=6,'Name, email and password (6+ characters) required');const email=b.email.toLowerCase();need(!d.users.some(u=>u.email===email),'Email already registered');const salt=randomBytes(16).toString('hex');d.users.push({id:randomUUID(),name:b.name,email,salt,hash:scryptSync(b.password,salt,64).toString('hex')});s();return {ok:true};});
 r('post','/login',({body:b})=>{const u=d.users.find(u=>u.email===String(b.email).toLowerCase());need(u&&scryptSync(String(b.password),u.salt,64).toString('hex')===u.hash,'Invalid credentials');const token=randomUUID();d.sessions[token]=u.id;s();return {token,name:u.name};});
 r('get','/session',req=>{const id=d.sessions[req.headers.authorization];need(id,'Login required');return {id};});
 r('post','/logout',req=>{delete d.sessions[req.headers.authorization];s();return {ok:true};});
});
