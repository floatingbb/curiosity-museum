import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs/promises';import{createRequire}from'node:module';
import '../public/museum-labs.js';import{validateGenerated}from'../lib/exhibit.mjs';
const{fixture}=createRequire(import.meta.url)('./ui-harness.cjs'),catalog=JSON.parse(await fs.readFile(new URL('../content/lab-catalog.json',import.meta.url),'utf8')),example=JSON.parse(await fs.readFile(new URL('../templates/example-exhibit.json',import.meta.url),'utf8'));
test('94 preset models match the public catalog and calculate finite results across their ranges',()=>{
 assert.equal(catalog.length,94);assert.deepEqual(catalog.map(m=>m.id).sort(),Object.keys(MuseumLabs.models).sort());
 for(const m of catalog){for(const values of [m.controls.map(c=>c.value),m.controls.map(c=>c.min),m.controls.map(c=>c.max)]){const r=MuseumLabs.evaluate(m.id,values);assert(r.scene.includes('<'));assert(r.metrics.length>=2);assert(!/NaN|Infinity|undefined/.test(r.scene+JSON.stringify(r.metrics)),m.id);}}
 assert.equal(MuseumLabs.evaluate('pythagoras',[3,4]).metrics[0][1],'5');assert.equal(MuseumLabs.evaluate('birthday',[23,100]).metrics[0][1],'50.7%');for(let n=0;n<=4;n++)assert.equal(MuseumLabs.evaluate('qr',[n,42]).metrics[1][1],42);
});
test('directory opens and operates all 94 experiments without adding exhibits, spending API calls or marking learned',async()=>{
 const calls=[],f=fixture(async url=>{calls.push(url);return{ok:true,json:async()=>url==='/api/labs'?{labs:catalog}:{csrf:'test-csrf',configured:false}};});f.runDirectory();await new Promise(r=>setImmediate(r));assert(f.nodes.get('#lab-count').textContent.includes('94 / 94'));
 for(const m of catalog){await f.nodes.get('#lab-list').emit('click',{target:{closest:()=>({dataset:{lab:m.id}})}});assert(f.nodes.get('#lab-dialog').open);assert(f.nodes.get('#lab-visual').innerHTML.length>100);f.nodes.get('#lab-0').value=m.controls[0].max;await f.nodes.get('#lab-0').emit('input');await f.nodes.get('#lab-record').click();assert.equal(f.nodes.get('#lab-record-count').textContent,'1 / 5');await f.nodes.get('#reset-lab').click();await f.nodes.get('#lab-close').click();assert(!f.nodes.get('#lab-dialog').open);}
 assert.equal(f.api.getExhibits().length,6);assert.equal(f.api.getState().learned.length,0);assert(!calls.some(x=>/generate|provider/.test(x)));f.nodes.get('#lab-search').value='生日';await f.nodes.get('#lab-search').emit('input');assert(f.nodes.get('#lab-list').innerHTML.includes('data-lab="birthday"'));
});
test('generation only accepts known preset IDs and remains compatible with old unassociated exhibits',()=>{
 assert.equal(validateGenerated({...example,labId:'birthday'},['pendulum']).labId,'birthday');assert.equal(validateGenerated(example,['pendulum']).labId,null);
 for(const labId of ['javascript:alert(1)','../../private','not-a-model',{id:'birthday'}])assert.throws(()=>validateGenerated({...example,labId},['pendulum']));
});
test('generated exhibit mounts its associated lab, retains supplementary quiz and manual learning semantics',async()=>{
 const extra={...example,id:'generated-12345678-1234-1234-1234-123456789abc',no:'007',labId:'birthday',generated:true},f=fixture(undefined,new Map(),[extra]);f.api.openExhibit(extra.id,'lab');assert(f.nodes.get('#lab-visual'));assert(f.nodes.get('#tab-content').innerHTML.includes('补充自测'));await f.nodes.get('#lab-action').click();await f.nodes.get('#quiz-options').emit('click',{target:{closest:()=>({dataset:{choice:String(example.quiz.answer)}})}});assert.equal(f.api.getState().learned.length,0);
});
