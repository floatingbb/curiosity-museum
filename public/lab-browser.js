(()=>{'use strict';
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let catalog=[],stop=()=>{};
function render(){const q=$('#lab-search').value.trim().toLowerCase(),rows=catalog.filter(m=>[m.id,m.title,m.goal,m.boundary,m.kind,...m.controls.map(c=>c.label)].join(' ').toLowerCase().includes(q));$('#lab-count').textContent=`共 ${rows.length} / ${catalog.length} 项交互实验`;$('#lab-list').innerHTML=rows.map(m=>`<article class="lab-tile"><small>${esc(m.kind)}</small><h2>${esc(m.title)}</h2><p>${esc(m.goal)}</p><button class="outline" data-lab="${esc(m.id)}">打开实验 ↗</button></article>`).join('');}
$('#lab-search').addEventListener('input',render);
$('#lab-list').addEventListener('click',event=>{const button=event.target.closest('[data-lab]');if(!button)return;const m=catalog.find(m=>m.id===button.dataset.lab);if(!m||!globalThis.MuseumLabs?.models[m.id])return;stop();$('#lab-title').textContent=m.title;$('#lab-dialog').showModal();stop=globalThis.MuseumLabs.mount({id:m.id,title:m.title,sources:m.sources,quiz:null});$('#lab-dialog').scrollTop=0;});
$('#lab-close').onclick=()=>$('#lab-dialog').close();$('#lab-dialog').addEventListener('close',()=>stop());
fetch('/api/labs',{credentials:'same-origin',cache:'no-store'}).then(async r=>{const data=await r.json();if(!r.ok)throw Error(data.error||'实验目录读取失败');catalog=data.labs.filter(m=>globalThis.MuseumLabs?.models[m.id]);render();}).catch(error=>{$('#lab-count').textContent=error.message||'请通过本机服务打开，再刷新重试。';});
})();
