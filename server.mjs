import http from'node:http';import {fileURLToPath,pathToFileURL}from'node:url';import path from'node:path';import fs from'node:fs/promises';import{randomBytes,randomUUID,timingSafeEqual}from'node:crypto';
import{InputError,validateGenerated,makePrompt,LAB_CATALOG}from'./lib/exhibit.mjs';import{boundedFetch,research,findCover}from'./lib/research.mjs';
const ROOT=path.dirname(fileURLToPath(import.meta.url));
const safeEqual=(a,b)=>{if(typeof a!=='string'||typeof b!=='string')return false;const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&timingSafeEqual(x,y);};
export function providerConfig(raw){
 const base=String(raw.baseUrl||'').trim(),model=String(raw.model||'').trim(),key=String(raw.apiKey||'').trim();
 if(!base)return{baseUrl:base,model,apiKey:key,allowLocal:!!raw.allowLocal};
 let u;try{u=new URL(base);}catch{throw new InputError('AI 服务地址格式不正确');}
 const local=['127.0.0.1','localhost','[::1]'].includes(u.hostname);
 if(u.username||u.password||u.search||u.hash||(!raw.allowLocal&&local)||(u.protocol!=='https:'&&!(raw.allowLocal&&local&&u.protocol==='http:')))throw new InputError('AI 地址必须为无凭据的 HTTPS 地址；本机模型需另行启用 ALLOW_LOCAL_AI');
 if(model.length>150||key.length>2000||/[\r\n]/.test(key))throw new InputError('模型或密钥格式不正确');
 return{baseUrl:u.href.replace(/\/$/,''),model,apiKey:key,allowLocal:!!raw.allowLocal};
}
async function readJson(request,max=40000){
 if(!request.headers['content-type']?.startsWith('application/json'))throw new InputError('只接受 JSON 请求',415);
 const chunks=[];let size=0;for await(const chunk of request){size+=chunk.length;if(size>max)throw new InputError('请求过大',413);chunks.push(chunk);}
 try{return JSON.parse(Buffer.concat(chunks).toString('utf8'));}catch{throw new InputError('JSON 格式不正确');}
}

// Reserve a configurable amount before sending each generation request.
function generationLimit(name,fallback){
 const v=process.env[name];if(v==null||v==='')return fallback;
 const n=Number(v);if(!Number.isFinite(n)||n<0)throw new InputError('生成预算配置无效：'+name,400);return n
}
function nextCharge(prev,now){
 const day=now.toISOString().slice(0,10),month=day.slice(0,7);
 const amount=generationLimit('MUSEUM_ESTIMATE_PER_CALL',1);
 if(amount<=0)throw new InputError('每次预留额度必须大于 0',400);
 const today=(prev.day===day?prev.today:0)+amount,monthly=(prev.month===month?prev.monthly:0)+amount;
 if(!Number.isFinite(today)||!Number.isFinite(monthly))throw new InputError('请检查本机预算记录',400);
 if(today>generationLimit('MUSEUM_DAILY_BUDGET',Infinity)+1e-9||monthly>generationLimit('MUSEUM_MONTHLY_BUDGET',Infinity)+1e-9)throw new InputError('已达到本机生成预算，暂不发送模型请求',429);
 return {day,month,today,monthly}
}
const simpleTitle=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[\s，。！？、：；,.!?;:·《》“”"'—-]/gu,'');

export async function createMuseum({projectRoot=ROOT,dataDir=path.join(projectRoot,'data'),config={},fetcher=fetch}={}){
 const publicDir=path.join(projectRoot,'public'),session=randomBytes(32).toString('hex'),csrf=randomBytes(32).toString('hex');let provider=providerConfig(config),busy=false,saveQueue=Promise.resolve();
 const seeds=JSON.parse(await fs.readFile(path.join(projectRoot,'content','seed-exhibits.json'),'utf8'));
 const template=JSON.parse(await fs.readFile(path.join(projectRoot,'templates','exhibit-template.json'),'utf8'));
 async function library(){try{const rows=JSON.parse(await fs.readFile(path.join(dataDir,'exhibits.json'),'utf8'));if(!Array.isArray(rows))throw Error();return rows;}catch(e){if(e.code==='ENOENT')return[];throw new InputError('本机展品库无法读取，请先备份 data 文件夹后检查格式',500);}}
 async function writeJson(name,data){await fs.mkdir(path.dirname(name),{recursive:true});const tmp=name+'.'+randomUUID()+'.tmp';await fs.writeFile(tmp,JSON.stringify(data,null,2),{mode:0o600});await fs.rename(tmp,name);}
 async function drafts(){try{const names=await fs.readdir(path.join(dataDir,'drafts'));return Promise.all(names.filter(n=>/^generated-[0-9a-f-]{36}\.json$/.test(n)).map(async n=>JSON.parse(await fs.readFile(path.join(dataDir,'drafts',n),'utf8'))));}catch(e){if(e.code==='ENOENT')return[];throw new InputError('草稿库无法读取，未生成不完整备份',500);}}
 const queue=operation=>{const result=saveQueue.then(operation);saveQueue=result.catch(()=>{});return result;};
 function restoredExhibit(raw,ids){
  if(!raw||!/^generated-[0-9a-f-]{36}$/.test(raw.id))throw new InputError('备份中的展品编号无效');
  const out=validateGenerated(raw,ids),safeUrl=value=>{try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password&&value.length<2500;}catch{return false;}};
  if(!Array.isArray(raw.sources)||raw.sources.length<1||raw.sources.length>10||raw.sources.some(row=>!Array.isArray(row)||row.length!==3||row.some(x=>typeof x!=='string'||x.length>5000)||!safeUrl(row[1])))throw new InputError('备份中的资料来源无效');
  const c=raw.cover;if(!c||typeof c!=='object'||!Object.values(c).every(x=>typeof x==='string'&&x.length<5000)||!(c.src==='/assets/placeholder.svg'||/^https:\/\/(upload|thumb)\.wikimedia\.org\//.test(c.src))||!safeUrl(c.source)||!safeUrl(c.licenseUrl))throw new InputError('备份中的封面或授权信息无效');
  return{...out,id:raw.id,generated:true,reviewStatus:'pending',sources:raw.sources,cover:c,generatedAt:Number.isFinite(Date.parse(raw.generatedAt))?raw.generatedAt:new Date().toISOString()};
 }
 const json=(res,status,body)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(body));};
 const server=http.createServer(async(req,res)=>{
  // Loopback only, strict Host + Origin + cookie + CSRF. Do not expose this
  // single-owner starter as a public multi-user service or a port-forwarded app.
  const host=req.headers.host||'',port=server.address()?.port,validHosts=['127.0.0.1:'+port,'localhost:'+port];
  if(!validHosts.includes(host)){json(res,403,{error:'只允许本机访问'});return;}
  const origin='http://'+host;let url;try{url=new URL(req.url,origin);}catch{json(res,400,{error:'请求路径不正确'});return;}
  const cookie=req.headers.cookie?.split(';').map(s=>s.trim()).find(s=>s.startsWith('museum_session='))?.slice('museum_session='.length);
  try{
   const authenticated=safeEqual(cookie,session);
   if(url.pathname.startsWith('/api/')){
    if(!authenticated)throw new InputError('请先打开本机博物馆首页',401);
    if(req.method==='POST'&&(req.headers.origin!==origin||!safeEqual(req.headers['x-museum-csrf'],csrf)))throw new InputError('请求来源或会话校验失败',403);
    if(req.method==='GET'&&url.pathname==='/api/session'){json(res,200,{csrf,configured:!!(provider.baseUrl&&provider.model&&provider.apiKey),baseUrl:provider.baseUrl,model:provider.model});return;}
    if(req.method==='GET'&&url.pathname==='/api/labs'){json(res,200,{labs:LAB_CATALOG});return;}
    if(req.method==='GET'&&url.pathname==='/api/backup'){const backup=await queue(async()=>({version:1,exhibits:await library(),drafts:await drafts()}));json(res,200,backup);return;}
    if(req.method==='POST'&&url.pathname==='/api/restore'){
     const body=await readJson(req,16*1024*1024);
     if(body?.version!==1||!Array.isArray(body.exhibits)||!Array.isArray(body.drafts)||body.exhibits.length>500||body.drafts.length>1000)throw new InputError('完整备份中的展品库格式或数量无效');
     const result=await queue(async()=>{
      const existing=await library(),ids=[...seeds,...existing,...body.exhibits].map(e=>e?.id);
      const incoming=body.exhibits.map(e=>restoredExhibit(e,ids)),pending=body.drafts.map(e=>restoredExhibit(e,ids));
      if(new Set(incoming.map(e=>e.id)).size!==incoming.length||new Set(pending.map(e=>e.id)).size!==pending.length)throw new InputError('备份中有重复的展品编号');
      const merged=[...existing];for(const e of incoming)if(!merged.some(x=>x.id===e.id))merged.push({...e,no:String(seeds.length+merged.length+1).padStart(3,'0')});
      if(merged.length>500)throw new InputError('恢复后会超过 500 件新增展品上限');
      // Validate the complete import before any writes; merge without replacing existing data.
      const oldDraftIds=new Set((await drafts()).map(e=>e.id));for(const e of pending)if(!oldDraftIds.has(e.id))await writeJson(path.join(dataDir,'drafts',e.id+'.json'),e);
      await writeJson(path.join(dataDir,'exhibits.json'),merged);return merged;
     });json(res,200,{exhibits:result});return;
    }
    if(req.method==='GET'&&url.pathname==='/api/catalog.js'){
     const rows=await library();res.writeHead(200,{'Content-Type':'text/javascript; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end('globalThis.MUSEUM_LIBRARY='+JSON.stringify(rows).replace(/</g,'\\u003c')+';');return;
    }
    if(req.method==='POST'&&url.pathname==='/api/provider'){
     const body=await readJson(req),sameDestination=String(body.baseUrl||'').trim().replace(/\/$/,'')===provider.baseUrl;
     provider=body.clear?{baseUrl:'',model:'',apiKey:'',allowLocal:provider.allowLocal}:providerConfig({...body,apiKey:body.apiKey||(sameDestination?provider.apiKey:''),allowLocal:provider.allowLocal});
     json(res,200,{configured:!!(provider.baseUrl&&provider.model&&provider.apiKey),baseUrl:provider.baseUrl,model:provider.model});return;
    }
    if(req.method==='POST'&&url.pathname==='/api/generate'){
     if(busy)throw new InputError('已有一件展品正在生成，请等待完成',409);
     if(!provider.baseUrl||!provider.model||!provider.apiKey)throw new InputError('请先设置自己的 AI 服务地址、模型和 API 密钥',503);
     const body=await readJson(req);if(typeof body.topic!=='string'||body.topic.trim().length<2||body.topic.length>160)throw new InputError('请输入 2 至 160 字的主题');
     if(body.urls!==undefined&&(!Array.isArray(body.urls)||body.urls.some(u=>typeof u!=='string')))throw new InputError('资料网址格式不正确');
     busy=true;try{
      const cfg={...provider},related=[...seeds,...await library()];
      const topicKey=simpleTitle(body.topic);
      if(!topicKey)throw new InputError('请输入有效的展品主题');
      if(related.some(e=>[e.title,e.question,e.requestTopic].some(s=>simpleTitle(s)===topicKey)))throw new InputError('展厅已有相同标题或主题，请先搜索后再生成',409);
      const budgetFile=path.join(dataDir,'generation-budget.json');
      let previous={};try{previous=JSON.parse(await fs.readFile(budgetFile,'utf8'))}catch(err){if(err.code!=='ENOENT')throw err}
      nextCharge(previous,new Date());
      const sources=await research(body.topic.trim(),body.urls||[],fetcher);
      await writeJson(budgetFile,nextCharge(previous,new Date()));
      const response=await boundedFetch(cfg.baseUrl+'/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+cfg.apiKey},body:JSON.stringify({model:cfg.model,messages:makePrompt(template,body.topic.trim(),sources,related),response_format:{type:'json_object'},stream:false})},fetcher,1500000);
      let raw;try{const envelope=JSON.parse(response.text),message=envelope.choices?.[0]?.message?.content;raw=JSON.parse(message);}catch{throw new InputError('AI 没有返回有效 JSON，请检查模型兼容性或重试',422);}
      if(raw.insufficient)throw new InputError('现有资料不足以生成完整展品，请更换主题或补充机构资料网址',422);
      const exhibit=validateGenerated(raw,related.map(e=>e.id)),id='generated-'+randomUUID();
      Object.assign(exhibit,{id,requestTopic:body.topic.trim(),generated:true,reviewStatus:'pending',generatedAt:new Date().toISOString(),sources:sources.map(s=>[s.title,s.url,s.kind+'；'+s.license]),cover:await findCover(body.topic.trim(),fetcher)});
      await writeJson(path.join(dataDir,'drafts',id+'.json'),exhibit);json(res,200,{draft:exhibit});return;
     }finally{busy=false;}
    }
    if(req.method==='POST'&&url.pathname==='/api/library'){
     const body=await readJson(req);if(typeof body.draftId!=='string'||!/^generated-[0-9a-f-]{36}$/.test(body.draftId))throw new InputError('草稿编号不正确');
     const draft=JSON.parse(await fs.readFile(path.join(dataDir,'drafts',body.draftId+'.json'),'utf8').catch(()=>{throw new InputError('草稿不存在，请重新生成',404);}));
     const add=async()=>{const rows=await library();if(rows.some(e=>e.id===draft.id))return rows;if(rows.some(e=>simpleTitle(e.title)===simpleTitle(draft.title)))throw new InputError("此标题已有展品，请检查后再加入",409);if(rows.length>=500)throw new InputError('已达到本机模板版 500 件新增展品上限，请先备份整理');validateGenerated(draft,[...seeds,...rows].map(e=>e.id));rows.push({...draft,no:String(seeds.length+rows.length+1).padStart(3,'0')});await writeJson(path.join(dataDir,'exhibits.json'),rows);return rows;};
     const operation=saveQueue.then(add);saveQueue=operation.catch(()=>{});json(res,200,{exhibits:await operation});return;
    }
    if(req.method==='GET'&&url.pathname==='/api/library'){json(res,200,{version:1,exhibits:await library()});return;}
    throw new InputError('没有这个接口',404);
   }
   if(req.method!=='GET'&&req.method!=='HEAD')throw new InputError('不支持该请求方法',405);
   const relative=url.pathname==='/'?'index.html':decodeURIComponent(url.pathname).slice(1),target=path.resolve(publicDir,relative);
   if(!target.startsWith(publicDir+path.sep)||relative.includes('\\'))throw new InputError('没有这个文件',404);
   const content=await fs.readFile(target).catch(()=>{throw new InputError('没有这个文件',404);});
   const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png'};
   const headers={'Content-Type':types[path.extname(target)]||'application/octet-stream','X-Content-Type-Options':'nosniff','Cache-Control':'no-store','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data: https://upload.wikimedia.org https://thumb.wikimedia.org; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'"};
   if(relative==='index.html'||relative==='labs.html')headers['Set-Cookie']='museum_session='+session+'; HttpOnly; SameSite=Strict; Path=/';
   res.writeHead(200,headers);res.end(req.method==='HEAD'?undefined:content);
  }catch(error){json(res,error instanceof InputError?error.status:500,{error:error instanceof InputError?error.message:'操作暂未成功，请检查本机设置或稍后重试。密钥不会写入错误信息。'});}
 });
 server.requestTimeout=180000;return server;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const port=Number(process.env.PORT||8787);if(!Number.isInteger(port)||port<1024||port>65535)throw new Error('PORT 需为 1024 至 65535');
 const server=await createMuseum({config:{baseUrl:process.env.AI_BASE_URL,model:process.env.AI_MODEL,apiKey:process.env.AI_API_KEY,allowLocal:process.env.ALLOW_LOCAL_AI==='1'}});
 server.listen(port,'127.0.0.1',()=>console.log('Curiosity Museum: http://127.0.0.1:'+port+'\nLocal-only starter. No account, credentials or private data are bundled.'));
}
