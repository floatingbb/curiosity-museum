import test from'node:test';import assert from'node:assert/strict';import{createRequire}from'node:module';const{fixture}=createRequire(import.meta.url)('./ui-harness.cjs');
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
