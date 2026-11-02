const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync(__dirname+'/../public/app.js','utf8');
const html=fs.readFileSync(__dirname+'/../public/index.html','utf8');
const storage=new Map();
function fixture(network,profileStorage=new Map(),catalog=[]){
 const nodes=new Map(),groups={},frames=new Map(),downloads=[],windowEvents={};let frameId=0,clock=0;
 const paint=new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),measureText:s=>({width:s.length*7})},{get:(o,k)=>k in o?o[k]:()=>{}});
 class El{
  constructor(id=''){this.id=id;this.dataset={};this.events={};this.value='';this.textContent='';this.hidden=false;this.open=false;this.attrs={};this.style={};this.files=[];this._html='';this.children=[];this.classList={toggle(){},add(){},remove(){}};}
  set innerHTML(value){this._html=value;if(['tab-content','discovery-reader'].includes(this.id)){for(const id of this.children)nodes.delete(id);this.children=[];groups['#tab-content input']=[];for(const match of value.matchAll(/<(\w+)\b([^>]*\bid="([^"]+)"[^>]*)>/g)){const el=new El(match[3]),attrs=match[2];for(const a of attrs.matchAll(/([\w-]+)="([^"]*)"/g)){if(a[1].startsWith('data-'))el.dataset[a[1].slice(5)]=a[2];else el[a[1]]=a[2];}nodes.set('#'+el.id,el);this.children.push('#'+el.id);if(match[1]==='input')groups['#tab-content input'].push(el);}}}
  get innerHTML(){return this._html;}
  addEventListener(type,fn){(this.events[type]??=[]).push(fn);}
  async emit(type,event={}){event.target??=this;event.preventDefault??=()=>{};for(const fn of this.events[type]||[])await fn(event);if(this['on'+type])await this['on'+type](event);}
  click(){return this.emit('click');}focus(){document.activeElement=this;}setAttribute(k,v){this.attrs[k]=v;}showModal(){this.open=true;}close(){this.open=false;this.emit('close');}getContext(){return paint;}getBoundingClientRect(){return{left:0,top:0,width:640,height:420};}scrollIntoView(){}replaceChildren(){this.children=[];}appendChild(node){this.children.push(node);}remove(){}
 }
 for(const m of html.split('<script>')[0].matchAll(/\bid="([^"]+)"/g))nodes.set('#'+m[1],new El(m[1]));
 for(const c of ['brand','tabs'])nodes.set('.'+c,new El(c));
 groups['nav button']=['all','saved','history'].map(x=>{const e=new El();e.dataset.view=x;return e;});
 groups['.tabs button']=['wonder','story','lab','sources'].map(x=>{const e=new El();e.dataset.tab=x;return e;});groups['#tab-content input']=[];
 const document={hidden:false,activeElement:null,getElementById:id=>nodes.get('#'+id)||null,querySelector:s=>nodes.get(s)||null,querySelectorAll:s=>groups[s]||[],createElement:()=>new El(),body:new El(),addEventListener(){}};
 const context={MUSEUM_LIBRARY:catalog??undefined,document,window:{scrollTo(){},addEventListener:(name,fn)=>{windowEvents[name]=fn;}},localStorage:{get length(){return profileStorage.size;},key:i=>[...profileStorage.keys()][i]??null,getItem:k=>profileStorage.get(k)??null,setItem:(k,v)=>profileStorage.set(k,v)},structuredClone,console,Date,Math,Number,JSON,Array,Object,String,Set,Error,Blob,URL:class extends URL{static createObjectURL(blob){downloads.push(blob);return 'blob:qa'}static revokeObjectURL(){}},URLSearchParams,AbortController,AbortSignal,fetch:network||(async()=>{throw Error('Offline test')}),setTimeout:()=>1,clearTimeout(){},setInterval:()=>1,requestAnimationFrame:fn=>{frames.set(++frameId,fn);return frameId;},cancelAnimationFrame:id=>frames.delete(id),performance:{now:()=>clock}};
 vm.createContext(context);vm.runInContext(fs.readFileSync(__dirname+'/../public/museum-labs.js','utf8'),context);vm.runInContext(source+'\nglobalThis.api={openExhibit,showTab,toggleSave,toggleLearned,chooseDaily,cleanState,render,getState:()=>state,getCurrent:()=>current,getToday:()=>today,getExhibits:()=>exhibits};',context);
 return {api:context.api,nodes,groups,downloads,storage:profileStorage,runDirectory(){const markup=fs.readFileSync(__dirname+'/../public/labs.html','utf8');for(const m of markup.matchAll(/\bid="([^"]+)"/g))if(!nodes.has('#'+m[1]))nodes.set('#'+m[1],new El(m[1]));vm.runInContext(fs.readFileSync(__dirname+'/../public/lab-browser.js','utf8'),context);},storageEvent:event=>windowEvents.storage?.(event),async tick(){clock+=16.6667;const jobs=[...frames.values()];frames.clear();jobs.forEach(fn=>fn(clock));},get frames(){return frames.size}};
}
module.exports={fixture};
