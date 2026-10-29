import test from'node:test';import assert from'node:assert/strict';import{createRequire}from'node:module';const{fixture}=createRequire(import.meta.url)('./ui-harness.cjs');
import fs from 'node:fs/promises';
const sample=JSON.parse(await fs.readFile(new URL('../templates/example-exhibit.json',import.meta.url),'utf8'));
const extra={...sample,id:'generated-12345678-1234-1234-1234-123456789abc',no:'007',generated:true};
const key='curiosity-museum-template-progress-v1';

test('catalog failure preserves generated records through refresh and subsequent edits',async()=>{
 const storage=new Map(),a=fixture(undefined,storage,[extra]);a.api.toggleLearned(extra.id);a.api.toggleSave(extra.id);a.api.openExhibit(extra.id);a.nodes.get('#note').value='Synthetic recovery note';await a.nodes.get('#note').emit('input');
 const b=fixture(undefined,storage,null);assert(b.api.getState().learned.includes(extra.id));assert.equal(b.api.getState().notes[extra.id],'Synthetic recovery note');b.api.toggleSave('lens');
 const c=fixture(undefined,storage,[extra]);assert(c.api.getState().saved.includes(extra.id));assert(c.api.getState().saved.includes('lens'));assert.equal(c.api.getState().notes[extra.id],'Synthetic recovery note');
});

test('stale tabs retain independent edits, explicit undo and empty notes',async()=>{
 const storage=new Map(),a=fixture(undefined,storage),b=fixture(undefined,storage);a.api.toggleLearned('lens');b.api.toggleLearned('pendulum');a.api.toggleSave('shrimp');b.api.openExhibit('gears');b.nodes.get('#note').value='Synthetic note';await b.nodes.get('#note').emit('input');
 let c=fixture(undefined,storage);assert(c.api.getState().learned.includes('lens'));assert(c.api.getState().learned.includes('pendulum'));assert(c.api.getState().saved.includes('shrimp'));assert.equal(c.api.getState().notes.gears,'Synthetic note');
 a.api.toggleLearned('lens');b.nodes.get('#note').value='';await b.nodes.get('#note').emit('input');c=fixture(undefined,storage);assert(!c.api.getState().learned.includes('lens'));assert.equal(c.api.getState().notes.gears,'');
 b.storageEvent({key:key+':record:learned:lens'});assert(!b.api.getState().learned.includes('lens'));
});

test('full UI backup exports library and progress, imports library before generated progress, accepts legacy',async()=>{
 const requests=[],library={version:1,exhibits:[extra],drafts:[]};
 const network=async(url,options={})=>{requests.push({url,options});return{ok:true,json:async()=>url==='/api/backup'?library:url==='/api/restore'?{exhibits:[extra]}:{csrf:'test-csrf',configured:false}};};
 const a=fixture(network,new Map(),[extra]);a.api.toggleSave(extra.id);await a.nodes.get('#export').click();const backup=JSON.parse(await a.downloads.at(-1).text());assert.equal(backup.version,2);assert.equal(backup.library.exhibits[0].id,extra.id);assert(backup.progress.saved.includes(extra.id));assert(!JSON.stringify(backup).includes('apiKey'));
 const b=fixture(network);b.nodes.get('#import-file').files=[{size:100,text:async()=>JSON.stringify(backup)}];await b.nodes.get('#import-file').emit('change');assert(b.api.getExhibits().some(e=>e.id===extra.id));assert(b.api.getState().saved.includes(extra.id));assert(requests.some(r=>r.url==='/api/restore'));
 b.nodes.get('#import-file').files=[{size:100,text:async()=>JSON.stringify({version:1,saved:['lens'],learned:[],history:[],notes:{}})}];await b.nodes.get('#import-file').emit('change');assert(b.api.getState().saved.includes('lens'));assert(b.api.getState().saved.includes(extra.id));
});

test('library export failure never downloads a misleading partial full backup',async()=>{
 const f=fixture(async url=>({ok:url!=='/api/backup',json:async()=>({error:'Library unavailable',csrf:'test'})}));await f.nodes.get('#export').click();assert.equal(f.downloads.length,0);assert.equal(f.nodes.get('#export').disabled,false);
});

test('storage quota failure still permits backing up unsaved in-memory learning records',async()=>{
 const storage=new Map();storage.set=()=>{throw Error('Quota exceeded');};const f=fixture(async()=>({ok:true,json:async()=>({version:1,exhibits:[],drafts:[]})}),storage);f.api.toggleLearned('lens');await f.nodes.get('#export').click();const backup=JSON.parse(await f.downloads.at(-1).text());assert(backup.progress.learned.includes('lens'));
});
test('six seed labs, manual learning, bookmarking, notes and source tabs remain usable',async()=>{
 const f=fixture(),{api,nodes,groups}=f;assert.equal(api.getExhibits().length,6);assert.equal(api.getState().learned.length,0);assert.equal(api.getState().saved.length,0);
 for(const id of ['pendulum','shrimp','gears','fractal','ferro','lens']){
  api.openExhibit(id,'lab');await f.tick();assert(nodes.get('#readout').textContent.length>5);await nodes.get('#reset-lab').click();await f.tick();api.showTab('story');assert(nodes.get('#tab-content').innerHTML.includes('reading'));api.showTab('sources');assert(nodes.get('#tab-content').innerHTML.includes('封面图片'));assert.equal(api.getState().learned.length,0);
 }
 api.toggleSave('lens');assert(api.getState().saved.includes('lens'));api.openExhibit('lens');nodes.get('#note').value='本机测试笔记';await nodes.get('#note').emit('input');assert.equal(api.getState().notes.lens,'本机测试笔记');api.toggleLearned('lens');assert(api.getState().learned.includes('lens'));api.toggleLearned('lens');assert(!api.getState().learned.includes('lens'));await nodes.get('#settings-open').click();assert(nodes.get('#settings-dialog').open);
});
test('UI saves a key only through the local API, clears the password field, and opens generation settings',async()=>{
 let configured=false;const calls=[];const f=fixture(async(url,options={})=>{calls.push({url,options});if(url==='/api/provider')configured=true;return{ok:true,json:async()=>({csrf:'test-csrf',configured,baseUrl:'https://api.example.com/v1',model:'example-model'})};});
 await new Promise(r=>setImmediate(r));await f.nodes.get('#generate-open').click();assert(f.nodes.get('#settings-dialog').open);f.nodes.get('#provider-key').value='synthetic-test-placeholder';f.nodes.get('#provider-url').value='https://api.example.com/v1';f.nodes.get('#provider-model').value='example-model';await f.nodes.get('#provider-form').emit('submit');assert.equal(f.nodes.get('#provider-key').value,'');assert(calls.some(c=>c.url==='/api/provider'));await f.nodes.get('#settings-close').click();await f.nodes.get('#generate-open').click();assert(f.nodes.get('#generation-dialog').open);assert.equal(f.api.getState().learned.length,0);
});
