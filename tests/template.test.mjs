import test from'node:test';import assert from'node:assert/strict';import fs from'node:fs/promises';import path from'node:path';import os from'node:os';
import{createMuseum,providerConfig}from'../server.mjs';import{validateGenerated}from'../lib/exhibit.mjs';import{validateSourceUrl,boundedFetch}from'../lib/research.mjs';import{scanEntries,listSourceFiles,ROOT}from'../scripts/audit-privacy.mjs';
import http from 'node:http';
const example=JSON.parse(await fs.readFile(new URL('../templates/example-exhibit.json',import.meta.url),'utf8'));
const credential='synthetic-test-credential-not-a-real-key';
async function fixture({labId}={}){
 const dataDir=await fs.mkdtemp(path.join(os.tmpdir(),'museum-template-test-')),calls=[];let invalid=false;
 const fetcher=async(url,options={})=>{calls.push({url:String(url),options});
  if(String(url).includes('/chat/completions'))return Response.json({choices:[{message:{content:invalid?'not-json':JSON.stringify(labId===undefined?example:{...example,labId})}}]});
  if(String(url).includes('commons.wikimedia.org'))return Response.json({query:{pages:{}}});
  if(String(url).includes('zh.wikipedia.org'))return Response.json({query:{pages:{12:{pageid:12,title:'复数迭代',extract:'数学迭代的公开资料。'.repeat(100)}}}});
  return new Response('<html><title>Public source</title><main>'+('公开科学资料。'.repeat(100))+'</main></html>');
 };
 const server=await createMuseum({dataDir,fetcher,config:{baseUrl:'https://api.example.com/v1',model:'example-model',apiKey:credential}});await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
 const root=await fetch(origin),cookie=root.headers.get('set-cookie').split(';')[0],html=await root.text();
 const call=async(url,body,overrides={})=>{const options={headers:{Cookie:cookie,...(body===undefined?{}:{Origin:origin,'Content-Type':'application/json','X-Museum-CSRF':csrf}),...overrides},...(body===undefined?{}:{method:'POST',body:JSON.stringify(body)})};return fetch(origin+url,options);};
 const status=await(await fetch(origin+'/api/session',{headers:{Cookie:cookie}})).json();let csrf=status.csrf;
 return{calls,dataDir,origin,cookie,html,status,call,setInvalid:()=>{invalid=true;},close:async()=>{await new Promise(r=>server.close(r));assert.equal(path.dirname(path.resolve(dataDir)),path.resolve(os.tmpdir()));assert(path.basename(dataDir).startsWith('museum-template-test-'));await fs.rm(dataDir,{recursive:true,force:true});}};
}
test('default examples and storage namespace are independent',async()=>{
 const rows=JSON.parse(await fs.readFile(new URL('../content/seed-exhibits.json',import.meta.url),'utf8'));assert.equal(rows.length,6);assert.equal(new Set(rows.map(e=>e.id)).size,6);
 const js=await fs.readFile(new URL('../public/app.js',import.meta.url),'utf8');assert(js.includes('curiosity-museum-template-progress-v1'));assert(!js.includes("KEY='curiosity-museum-v1'"));assert(!js.includes('/api/sync'));assert(!js.includes('authenticated-user'));assert(js.includes('${esc(e.title)}'));assert(js.includes('${esc(p)}'));
});
test('generated prose requires complete explanations, quiz, related entry and safe text',()=>{
 assert(validateGenerated(example,['pendulum']));assert.throws(()=>validateGenerated({...example,story:[['one','short']]},['pendulum']));assert.throws(()=>validateGenerated({...example,title:'<img src=x onerror=alert(1)>'},['pendulum']));assert.throws(()=>validateGenerated({...example,related:'unknown'},['pendulum']));
});
test('provider settings and research URLs reject unsafe destinations',()=>{
 assert.equal(providerConfig({}).apiKey,'');for(const baseUrl of ['http://example.com/v1','https://user:pass@example.com/v1','https://example.com/v1?api_key=secret','http://127.0.0.1:8000'])assert.throws(()=>providerConfig({baseUrl,model:'demo',apiKey:credential}));
 for(const u of ['http://nasa.gov/','https://nasa.gov.evil.example/','https://127.0.0.1/','file:///etc/passwd'])assert.throws(()=>validateSourceUrl(u));assert.equal(validateSourceUrl('https://science.nasa.gov/'),'https://science.nasa.gov/');
});
test('local server protects settings and does not expose files or secrets',async()=>{
 const f=await fixture();try{
  assert(!f.html.includes(credential));assert(!JSON.stringify(f.status).includes(credential));assert.equal(f.status.configured,true);
  assert.equal((await fetch(f.origin+'/api/session')).status,401);
  assert.equal((await f.call('/api/provider',{clear:true},{Origin:'https://evil.example'})).status,403);
  assert.equal((await f.call('/api/provider',{clear:true},{'X-Museum-CSRF':'wrong'})).status,403);
  for(const p of ['/.env','/server.mjs','/data/exhibits.json','/%2e%2e%2fserver.mjs'])assert.equal((await f.call(p)).status,404);
  assert.equal((await f.call('/api/catalog.js')).status,200);assert.equal(f.calls.length,0,'opening the app never calls an external provider');
  const response=await f.call('/api/provider',{baseUrl:'https://api.example.com/v1',model:'mine',apiKey:credential});assert(!JSON.stringify(await response.json()).includes(credential));
 }finally{await f.close();}
});
test('retrieval to complete draft to confirmed library, idempotent save, no key leakage',async()=>{
 const f=await fixture();try{
  const response=await f.call('/api/generate',{topic:'复数迭代'});assert.equal(response.status,200);const{draft}=await response.json();assert.equal(draft.reviewStatus,'pending');assert.equal(draft.story.length,3);assert.equal(draft.sources[0][1],'https://zh.wikipedia.org/?curid=12');assert.equal(draft.cover.src,'/assets/placeholder.svg');
  const before=await(await f.call('/api/library')).json();assert.equal(before.exhibits.length,0,'generation does not silently add an exhibit');
  const a=await(await f.call('/api/library',{draftId:draft.id})).json();assert.equal(a.exhibits.length,1);assert.equal(a.exhibits[0].no,'007');const b=await(await f.call('/api/library',{draftId:draft.id})).json();assert.equal(b.exhibits.length,1);
  assert(!(await fs.readFile(path.join(f.dataDir,'exhibits.json'),'utf8')).includes(credential));
  for(const c of f.calls){if(c.url.includes('api.example.com')){assert.equal(c.options.headers.Authorization,'Bearer '+credential);assert(!c.options.body.includes('saved'));assert(!c.options.body.includes('notes'));}else assert(!JSON.stringify(c.options).includes(credential));}
  const payload=JSON.parse(f.calls.find(c=>c.url.includes('chat/completions')).options.body);assert.equal(payload.response_format.type,'json_object');assert.equal(payload.model,'example-model');
  assert.equal((await f.call('/api/library',{draftId:'../../.env'})).status,400);
 }finally{await f.close();}
});
test('changing provider address never carries a previous provider key forward',async()=>{
 const f=await fixture();try{const r=await f.call('/api/provider',{baseUrl:'https://another.example.com/v1',model:'another-model',apiKey:''});assert.equal(r.status,200);assert.equal((await r.json()).configured,false);assert.equal((await f.call('/api/generate',{topic:'复数迭代'})).status,503);assert.equal(f.calls.length,0);}finally{await f.close();}
});
test('upstream errors and malformed AI cannot expose credentials or create a library',async()=>{
 const f=await fixture();try{f.setInvalid();const r=await f.call('/api/generate',{topic:'复数迭代'});assert.equal(r.status,422);assert(!(await r.text()).includes(credential));assert.equal((await(await f.call('/api/library')).json()).exhibits.length,0);}finally{await f.close();}
});
test('external response limits are enforced',async()=>{await assert.rejects(()=>boundedFetch('https://example.com/',{},async()=>new Response('x'.repeat(100)),10));});

test('preset experiment association survives generation, reload and full restore; the directory needs no provider',async()=>{
 const a=await fixture({labId:'birthday'}),b=await fixture();try{
  const directory=await a.call('/api/labs');assert.equal(directory.status,200);assert.equal((await directory.json()).labs.length,94);assert.equal(a.calls.length,0);
  const page=await fetch(a.origin+'/labs.html');assert.equal(page.status,200);assert(page.headers.get('set-cookie'));assert((await page.text()).includes('/museum-labs.js'));
  for(const p of ['/museum-labs.js','/museum-labs.css','/lab-browser.js','/lab-browser.css'])assert.equal((await a.call(p)).status,200);
  const generated=await a.call('/api/generate',{topic:'生日碰撞'});assert.equal(generated.status,200);const draft=(await generated.json()).draft;assert.equal(draft.labId,'birthday');await a.call('/api/library',{draftId:draft.id});
  const backup=await(await a.call('/api/backup')).json();assert.equal((await b.call('/api/restore',backup)).status,200);assert.equal((await(await b.call('/api/library')).json()).exhibits[0].labId,'birthday');assert((await(await b.call('/api/catalog.js')).text()).includes('birthday'));
  const payload=JSON.parse(a.calls.find(x=>x.url.includes('/chat/completions')).options.body);assert(JSON.parse(payload.messages[1].content).experimentOptions.some(x=>x.id==='birthday'));
 }finally{await a.close();await b.close();}
});

test('non-ASCII session and CSRF values are rejected without stopping the server',async()=>{
 const f=await fixture();try{
  const status=await new Promise((resolve,reject)=>{http.get(f.origin+'/api/session',{headers:{Cookie:'museum_session='+String.fromCharCode(233).repeat(64)}},r=>{r.resume();r.on('end',()=>resolve(r.statusCode));}).on('error',reject);});assert.equal(status,401);
  assert.equal((await f.call('/api/provider',{clear:true},{'X-Museum-CSRF':String.fromCharCode(233).repeat(64)})).status,403);assert.equal((await f.call('/api/session')).status,200);
 }finally{await f.close();}
});

test('full backup restores exhibits and drafts idempotently and rejects unsafe imports before writing',async()=>{
 const a=await fixture(),b=await fixture();try{
  const first=(await(await a.call('/api/generate',{topic:'复数迭代'})).json()).draft;await a.call('/api/library',{draftId:first.id});assert.equal((await a.call('/api/generate',{topic:'复数迭代'})).status,409);
  const second=(await(await a.call('/api/generate',{topic:'边界放大'})).json()).draft;
  assert.equal((await a.call('/api/library',{draftId:second.id})).status,409);
  const backup=await(await a.call('/api/backup')).json();assert.equal(backup.exhibits.length,1);assert.equal(backup.drafts.length,2);assert(!JSON.stringify(backup).includes(credential));
  assert.equal((await b.call('/api/restore',backup,{Origin:'https://evil.example'})).status,403);
  const corrupt=structuredClone(backup);corrupt.exhibits[0].sources[0][1]='javascript:alert(1)';assert.equal((await b.call('/api/restore',corrupt)).status,400);assert.equal((await(await b.call('/api/library')).json()).exhibits.length,0);
  // Fixture returns identical titles for every prompt. Give the independent draft a distinct title before restoring it.
  backup.drafts.find(x=>x.id===second.id).title='边界放大与逃逸判据';
  const imported=await b.call('/api/restore',backup);assert.equal(imported.status,200);assert.equal((await imported.json()).exhibits[0].no,'007');assert.equal((await b.call('/api/restore',backup)).status,200);
  const restored=await(await b.call('/api/backup')).json();assert.equal(restored.exhibits.length,1);assert.equal(restored.drafts.length,2);assert.equal((await b.call('/api/library',{draftId:second.id})).status,200);assert.equal((await(await b.call('/api/library')).json()).exhibits[1].no,'008');
 }finally{await a.close();await b.close();}
});

test('broken library returns an error rather than an incomplete full backup',async()=>{
 const f=await fixture();try{await fs.writeFile(path.join(f.dataDir,'exhibits.json'),'broken');assert.equal((await f.call('/api/backup')).status,500);assert.equal((await f.call('/api/catalog.js')).status,500);assert.equal((await f.call('/api/session')).status,200);}finally{await f.close();}
});
test('privacy audit detects runtime paths, credentials, bindings and personal paths without printing values',()=>{
 const bytes=Buffer.from('not-a-secret');assert(scanEntries([{name:'data/library.json',bytes}]).length);assert(scanEntries([{name:'.env',bytes}]).length);
 for(const secret of ['sk-'+('x'.repeat(30)),'ghp_'+('x'.repeat(30)),'appgprj_'+('a'.repeat(32)),'https://private.example.'+'chatgpt.site','C:\\Users\\example-user\\file'])assert(scanEntries([{name:'leak.txt',bytes:Buffer.from(secret)}]).length);
});
test('complete upload candidates pass privacy audit',async()=>{
 const files=listSourceFiles(ROOT),entries=await Promise.all(files.map(async name=>({name,bytes:await fs.readFile(path.join(ROOT,name))})));assert.deepEqual(scanEntries(entries),[]);
});
