'use strict';
const covers={"pendulum":{"alt":"双摆运动的长曝光轨迹照片","kind":"长曝光实拍","author":"Cristian V.","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Chaos_Theory_%26_Double_Pendulum_-_1.jpg","changes":"仅缩小尺寸、转换为 JPEG；页面展示时可能裁切，未改变科学内容。此图片依原授权分发。","src":"/assets/pendulum.jpg","credit":"Cristian V."},"shrimp":{"alt":"雀尾螳螂虾 Odontodactylus scyllarus 的水下照片","kind":"生物实拍","author":"Thierry Peres","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","source":"https://commons.wikimedia.org/wiki/File:Odontodactylus_scyllarus.jpg","changes":"仅缩小尺寸、转换为 JPEG；页面展示时可能裁切，未改变科学内容。此图片依原授权分发。","src":"/assets/shrimp.jpg","credit":"Thierry Peres"},"gears":{"alt":"安提基特拉机械 A 残片背面的馆藏照片","kind":"馆藏照片","author":"Logg Tandy","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Antikythera_Fragment_A_(Back).webp","changes":"仅缩小尺寸、转换为 JPEG；页面展示时可能裁切，未改变科学内容。此图片依原授权分发。","src":"/assets/gears.jpg","credit":"Logg Tandy"},"fractal":{"alt":"曼德博集合局部的数值计算图像","kind":"数学计算图","author":"Aokoroko","license":"CC0","licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","source":"https://commons.wikimedia.org/wiki/File:Mandelbrot_Set_Image_100.png","changes":"仅缩小尺寸、转换为 JPEG；页面展示时可能裁切，未改变科学内容。此图片依原授权分发。","src":"/assets/fractal.jpg","credit":"Aokoroko"},"ferro":{"alt":"磁场作用下出现尖峰的磁性流体实拍","kind":"实验实拍","author":"Steve Jurvetson","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","source":"https://commons.wikimedia.org/wiki/File:Ferrofluid_in_magnetic_field.jpg","changes":"仅缩小尺寸、转换为 JPEG；页面展示时可能裁切，未改变科学内容。此图片依原授权分发。","src":"/assets/ferro.jpg","credit":"Steve Jurvetson"},"lens":{"alt":"韦布与哈勃观测数据呈现的爱因斯坦环图像","kind":"天文观测图","author":"ESA/Webb, NASA & CSA, G. Mahler Acknowledgement: M. A. McDonald","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0","source":"https://commons.wikimedia.org/wiki/File:Spying_a_spiral_through_a_cosmic_lens_(potm2503a).jpg","changes":"仅缩小尺寸、转换为 JPEG；页面展示时可能裁切，未改变科学内容。此图片依原授权分发。","src":"/assets/lens.jpg","credit":"ESA/Webb, NASA & CSA, G. Mahler Acknowledgement: M. A. McDonald"}};
const exhibits = [
 {id:'pendulum',no:'001',title:'双摆与混沌',category:'物理世界',tags:'非线性动力学 × 数学',question:'只差 0.1°，未来会有多不一样？',summary:'两根摆杆遵循相同的规律，却能画出截然不同的未来。',wonder:'混沌并不等于没有规律。双摆的运动由确定的方程描述，但在某些运动状态下，微小的初始差异会随时间放大，让长期预测变得困难。',story:[['先预测，再观察','把两个双摆摆到几乎相同的位置，同时松手。它们起初可能重合，之后逐渐分开。确定的运动规律，并不保证长期预测容易。'],['为什么多一根杆会改变这么多？','上摆和下摆相互牵动，能量在两个运动之间交换。小角度运动可以近似得很规则；大幅度时，非线性效应更突出，但并非每一种初始状态都混沌。'],['把问题带走','把初始偏差设为 0，两组轨迹是否重合？再用 0.01° 与 0.1° 比较。分离速度会随初始状态改变，不能把一次演示当成普遍定律。']],sources:[['myPhysicsLab · 双摆方程与推导','https://www.myphysicslab.com/pendulum/double-pendulum-en.html','模型方程、变量定义、小幅与大幅运动的区别']],limit:'两个等质量质点、两根等长无质量刚杆，固定支点，无摩擦、无空气阻力。采用固定步长 RK4 数值积分，有限精度会影响长期轨迹；适合理解现象，不用于精密预测。',related:'fractal',bridge:'双摆把简单规律变成复杂轨迹；一个短短的迭代公式，也能长出复杂的分形边界。'},
 {id:'shrimp',no:'002',title:'螳螂虾的第二拳',category:'不可思议的生命',tags:'生物力学 × 流体',question:'打中猎物之后，为什么还有一次冲击？',summary:'高速捕食足附近的空化气泡，藏着一次额外的冲击。',wonder:'雀尾螳螂虾的高速打击可在水中产生空化：局部压力降低，形成蒸汽泡。泡的塌缩还能带来额外冲击。',story:[['肌肉之外的力量','捕食足的结构可以储存和快速释放弹性能量，帮助完成高速打击。'],['空化不是把空气打进水里','当局部液体压力低到一定程度时，可以形成蒸汽空泡；压力恢复后，气泡可能塌缩。真实过程还受气泡核、几何形状和瞬态流动影响。'],['从动物到船舶','研究者通过高速影像和力、声学测量，识别了直接打击与空化塌缩带来的作用。螺旋桨附近也可能发生空化，并损伤表面。']],sources:[['Patek Lab · 螳螂虾高速运动研究','https://pateklab.biology.duke.edu/research/mechanics-of-ultrafast-movement/mechanics-of-movement-mantis-shrimp/','研究团队对高速打击、空化和冲击测量的介绍'],['Patek 等 · Nature 2004 原始论文','https://ib.berkeley.edu/labs/patek/shrimpMechanics/Pateketal2004Nature.pdf','Deadly strike mechanism of a mantis shrimp']],limit:'使用伯努利式的压力尺度 p≈p₀+ρgh−ρv²/2，取水温约 20°C、蒸汽压 2.34 kPa。速度是理想局部流速，并非捕食足速度；忽略几何、黏性和瞬态效应。动画仅示意，不是螳螂虾的真实空化模拟。',related:'ferro',bridge:'螳螂虾让你看见液体中的压力效应；另一种液体，则会把磁场的作用显现出来。'},
 {id:'gears',no:'003',title:'沉船里的天文计算器',category:'失落的工程智慧',tags:'古代工程 × 天文学',question:'没有芯片，齿轮也能计算吗？',summary:'安提基特拉机械，用机械关系表达天文周期。',wonder:'安提基特拉机械是一种古代齿轮装置，用来表示和预测部分天文现象。计算可以由机械运动完成，不一定需要电子芯片。',story:[['把比例变成机械','相互啮合的齿轮，每次接触都要通过相同数量的齿。于是转速与齿数成反比。'],['把周期连起来','借助不同齿数及多级传动，可以把一个输入转动换算成另一种周期。这类设计能把抽象的天文关系落实为可读的指针位置。'],['区分实物与复原','残存部件和研究支持它的天文计算用途，但一些细节仍依赖研究与复原。右侧实验只解释两齿轮传动，不复原整台古代机械。']],sources:[['ASME · 安提基特拉机械工程地标','https://www.asme.org/about-asme/engineering-history/landmarks/271-the-antikythera-mechanism','装置的工程史与用途'],['Nature Astronomy · 研究综述','https://www.nature.com/articles/s41550-017-0347-2','Our current knowledge of the Antikythera Mechanism']],limit:'理想的两外啮合齿轮，忽略摩擦、间隙和齿形。轮廓为概念绘图，不是渐开线工程模型，也不是安提基特拉机械的复原。',related:'lens',bridge:'古人用机械追踪天空；现代天文学家还能借助引力形成的“透镜”观察远方。'},
 {id:'fractal',no:'004',title:'无限，藏在边界里',category:'数学的奇怪角落',tags:'复数 × 迭代',question:'反复做同一件事，能长出多复杂的图案？',summary:'从 z²+c 出发，探索曼德博集合的边界。',wonder:'从 z=0 开始，反复计算 z←z²+c。让序列保持有界的复数 c 构成曼德博集合。一个很短的规则，能定义极其复杂的边界。',story:[['给每个位置一个数','画面中的横坐标是 c 的实部，纵坐标是虚部。每个像素都在独立测试这个复数。'],['为什么可以判断“逃逸”？','从 z=0 出发，一旦 |z| 超过 2，后续序列就会逃向无穷。我们用逃逸之前的迭代次数着色。'],['黑色不代表证明','程序只能计算有限次数。黑色像素表示在本次迭代上限内未逃逸，可能属于集合，也可能只是逃逸得很慢。放大后增加迭代次数，会得到更细的边界。']],sources:[['Wolfram MathWorld · Mandelbrot Set','https://mathworld.wolfram.com/MandelbrotSet.html','集合定义、迭代与逃逸性质']],limit:'直接计算复数迭代，使用有限像素、有限迭代次数和浮点数。颜色为可视化选择；黑色仅表示本次计算未检测到逃逸，不能证明点属于集合。',related:'pendulum',bridge:'分形中，复杂性来自反复应用规则；双摆也能用简单方程产生难以预测的运动。'},
 {id:'ferro',no:'005',title:'会回应磁场的液体',category:'物理世界',tags:'材料 × 磁学',question:'液体为什么能被磁铁牵动？',summary:'微小磁性颗粒，让液体对磁场作出响应。',wonder:'磁性流体把微小磁性颗粒分散在载液中。外加磁场能够影响这些颗粒，进而改变液体的受力和形状。',story:[['它仍然是一种液体','磁性颗粒足够小，并经过适当稳定处理，能够分散在载液中。它不是简单地把铁屑倒进水里。'],['看得见的相互作用','磁场、表面张力、重力等因素共同影响液面。你看到的形状，是不同作用竞争后的结果。'],['从工程走向艺术','NASA 对磁性流体的早期研究与液体控制有关。如今它也被用于工程装置和艺术展示。动画中的尖峰只是概念图，不能读作磁场分布的精确地图。']],sources:[['NASA · 磁性流体的早期研究','https://www.nasa.gov/history/novel-rocket-fuel-spawned-ferrofluid-industry/','研究背景与液体的磁响应'],['NASA Spinoff · 磁性流体与艺术','https://spinoff.nasa.gov/Spinoff2018/cg_3.html','工程发展和艺术应用']],limit:'尖峰按手工设计的函数绘制，磁场强度为无单位滑杆。未求解流体和电磁场方程，没有临界场强预测能力，仅用于理解外场与形变的联系。',related:'shrimp',bridge:'磁场可以改变液面形状；快速流动带来的压力变化，则可能在水中制造蒸汽泡。'},
 {id:'lens',no:'006',title:'宇宙自己的放大镜',category:'宇宙与未知',tags:'引力 × 光学',question:'没有玻璃，为什么也能形成透镜？',summary:'前景天体的引力，能让远处天体的光改变路径。',wonder:'质量会使时空弯曲，改变光的传播路径。引力透镜能使遥远天体的像变形、放大，甚至出现多个像。',story:[['不是宇宙中摆了一块玻璃','来自背景光源的光经过前景质量附近时，传播路径会受到影响。从观察者看来，光源的位置与形状可能改变。'],['对齐时，会发生什么？','在理想对称情形中，光源、透镜和观察者接近对齐，可以形成环状的像，称为爱因斯坦环。'],['自然提供的观察工具','天文学家利用引力透镜研究遥远天体及前景质量分布。真实星系透镜可以有复杂结构，远远超过这个点质量玩具模型。']],sources:[['NASA / Hubble · 引力透镜','https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-gravitational-lenses/','引力透镜、放大与观测应用']],limit:'二维薄透镜、单个点质量，无量纲坐标。按 β=θ−θ/|θ|² 反向映射绘制扩展光源，爱因斯坦角取 1；未使用真实天体质量和距离，不用于实际天文测量。',related:'gears',bridge:'今天我们用引力透镜探索宇宙；古代工程师则用齿轮，把天文周期装进一台机器。'}
];
for(const e of (globalThis.MUSEUM_LIBRARY||[])){if(!exhibits.some(x=>x.id===e.id)){exhibits.push(e);if(e.cover)covers[e.id]=e.cover;}}
const $ = s=>document.querySelector(s);
const $$ = s=>Array.from(document.querySelectorAll(s));
const byId = id=>exhibits.find(e=>e.id===id);
const esc = s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='curiosity-museum-template-progress-v1';
const RECORD_PREFIX=KEY+':record:';
const validId=id=>typeof id==='string'&&/^[A-Za-z0-9_-]{1,100}$/.test(id);
function cleanState(raw){
 if(!raw || typeof raw!=='object' || Array.isArray(raw))throw Error('备份格式不正确');
 const saved=Array.isArray(raw.saved)?[...new Set(raw.saved.filter(validId))]:[];
 const learned=Array.isArray(raw.learned)?[...new Set(raw.learned.filter(validId))]:[];
 const history=Array.isArray(raw.history)?raw.history.filter(h=>h&&validId(h.id)&&typeof h.at==='string'&&Number.isFinite(Date.parse(h.at))).slice(0,100):[];
 const notes={}; for(const [id,value]of Object.entries(raw.notes||{}))if(validId(id)&&!['__proto__','constructor','prototype'].includes(id)&&typeof value==='string')notes[id]=value.slice(0,10000);
 const daily=raw.daily&&/^\d{4}-\d{2}-\d{2}$/.test(raw.daily.day)&&(raw.daily.id===null||validId(raw.daily.id))?{day:raw.daily.day,id:raw.daily.id}:null;
 return {version:1,saved,learned,history,notes,daily};
}
function readStoredState(){
 const raw=localStorage.getItem(KEY),out=raw?cleanState(JSON.parse(raw)):cleanState({});
 for(let i=0;i<localStorage.length;i++){const key=localStorage.key(i);if(!key?.startsWith(RECORD_PREFIX))continue;const [kind,id]=key.slice(RECORD_PREFIX.length).split(':');if(!validId(id))continue;
  let value;try{value=JSON.parse(localStorage.getItem(key));}catch{continue;}
  if(['saved','learned'].includes(kind)&&typeof value==='boolean')out[kind]=value?[...new Set([...out[kind],id])]:out[kind].filter(x=>x!==id);
  if(kind==='notes'&&typeof value==='string'&&!['__proto__','constructor','prototype'].includes(id))out.notes[id]=value.slice(0,10000);
  if(kind==='history'&&typeof value==='string'&&Number.isFinite(Date.parse(value)))out.history=[...out.history.filter(x=>x.id!==id),{id,at:value}];
  if(kind==='daily'&&value&&/^\d{4}-\d{2}-\d{2}$/.test(value.day)&&(value.id===null||validId(value.id)))out.daily=value;
 }
 out.history.sort((a,b)=>Date.parse(b.at)-Date.parse(a.at));out.history=out.history.slice(0,100);return out;
}
let state=cleanState({}),storageOK=true;
try{state=readStoredState();}catch{storageOK=false;}
let persistedState=structuredClone(state);
let view='all',category='全部',learningFilter='unread',current=null,tab='wonder',stopLab=()=>{},toastTimer,page=1,lastQuery='';
const PAGE_SIZE=18;
function toast(msg){$('#toast').textContent=msg;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),3500);}
function persist(){try{
 // Each changed item has its own key: an older tab cannot replace unrelated records.
 for(const kind of ['saved','learned'])for(const id of new Set([...state[kind],...persistedState[kind]]))if(state[kind].includes(id)!==persistedState[kind].includes(id))localStorage.setItem(RECORD_PREFIX+kind+':'+id,JSON.stringify(state[kind].includes(id)));
 for(const [id,value]of Object.entries(state.notes))if(value!==persistedState.notes[id])localStorage.setItem(RECORD_PREFIX+'notes:'+id,JSON.stringify(value));
 for(const row of state.history)if(row.at!==persistedState.history.find(x=>x.id===row.id)?.at)localStorage.setItem(RECORD_PREFIX+'history:'+row.id,JSON.stringify(row.at));
 if(JSON.stringify(state.daily)!==JSON.stringify(persistedState.daily))localStorage.setItem(RECORD_PREFIX+'daily:selection',JSON.stringify(state.daily));
 state=readStoredState();persistedState=structuredClone(state);storageOK=true;return true;
 }catch{storageOK=false;toast('浏览器无法保存，请导出备份以保留记录。');return false;}}
function dailyIndex(date=new Date()){return Math.floor(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000)%exhibits.length;}
function chooseDaily(date,learned,previous){
 const day=[date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
 if(previous&&previous.day===day&&byId(previous.id)&&!learned.includes(previous.id))return {day,id:previous.id};
 const start=dailyIndex(date);
 for(let i=0;i<exhibits.length;i++){const e=exhibits[(start+i)%exhibits.length];if(!learned.includes(e.id))return {day,id:e.id};}
 return {day,id:null};
}
let today=null;
function refreshToday(date=new Date()){
 const next=chooseDaily(date,state.learned,state.daily);
 if(!state.daily||state.daily.day!==next.day||state.daily.id!==next.id){state.daily=next;persist();}
 today=byId(next.id)||null;
}
function art(id){
 const cover=covers[id];
 if(cover)return `<figure class="exhibit-photo"><img src="${esc(cover.src)}" alt="${esc(cover.alt)}" loading="lazy" decoding="async"><figcaption>${esc(cover.kind)} · ${esc(cover.credit)}</figcaption></figure>`;
 let inner='';
 if(id==='pendulum'){
  const curves=Array.from({length:18},(_,i)=>{let d='';for(let j=0;j<220;j++){const t=j/219*6.28,x=205+98*Math.sin(t*2.03+i*.026)+36*Math.sin(t*5.13),y=158+62*Math.cos(t*3.07+i*.035)+30*Math.cos(t*4.4);d+=(j?'L':'M')+x.toFixed(1)+','+y.toFixed(1);}return `<path d="${esc(d)}" fill="none" stroke="${i%2?'#258A8B':'#4655B8'}" opacity=".24" stroke-width=".7"/>`;}).join('');
  inner=`<circle cx="200" cy="150" r="118" fill="none" stroke="#6978B8" opacity=".12"/><path d="M200 45L273 125L168 221" stroke="#4655B8" stroke-width="2" fill="none"/>${curves}<circle cx="200" cy="45" r="4" fill="#4655B8"/><circle cx="273" cy="125" r="9" fill="#258A8B"/><circle cx="168" cy="221" r="13" fill="#4655B8"/><text x="285" y="128" fill="#606983" font-size="10">m₁</text><text x="185" y="240" fill="#606983" font-size="10">m₂</text>`;
 }else if(id==='shrimp'){
  inner=`<g transform="rotate(-24 200 150)"><path d="M110 200Q175 217 225 155Q253 112 229 86Q205 61 182 99Q168 131 140 153Z" fill="#A9D8D4" stroke="#258A8B" stroke-width="1.5"/>${[0,1,2,3,4,5].map(i=>`<path d="M${130+i*14} ${190-i*9}l-20 -17m24 13l12 22" stroke="#5264BA" fill="none"/>`).join('')}<path d="M213 111L278 142L260 172M221 112L277 105" fill="none" stroke="#4655B8" stroke-width="9" stroke-linecap="round"/><circle cx="210" cy="81" r="7" fill="#4655B8"/><path d="M207 76Q209 40 245 35M196 80Q175 40 181 25" stroke="#258A8B" fill="none"/></g><g fill="none" stroke="#258A8B">${[8,19,32].map(r=>`<circle cx="298" cy="185" r="${r}" opacity="${.7-r/60}"/>`).join('')}</g>`;
 }else if(id==='gears'){
  inner=gearSvg(172,145,74,24,'#4655B8')+gearSvg(280,182,37,12,'#258A8B')+`<circle cx="172" cy="145" r="104" stroke="#5264BA" fill="none" opacity=".18" stroke-dasharray="2 9"/><path d="M172 145L172 92M280 182L302 182" stroke="#4655B8" stroke-width="3"/>`;
 }else if(id==='fractal'){
  function branch(x,y,r,n){if(n===0)return '';return `<circle cx="${x}" cy="${y}" r="${r}" stroke="#4655B8" stroke-width=".8" fill="#DFE4FA88"/>`+[0,1,2,3,4,5].map(i=>{let a=i*Math.PI/3;return branch(x+Math.cos(a)*r*1.28,y+Math.sin(a)*r*1.28,r*.34,n-1)}).join('');}
  inner=branch(200,150,67,4);
 }else if(id==='ferro'){
  inner=`<ellipse cx="200" cy="223" rx="125" ry="29" fill="#DCE6F8" stroke="#4655B8"/><g stroke="#4655B8" stroke-width="1.1">${Array.from({length:11},(_,i)=>{const x=85+i*23,h=35+85*Math.sin(i/10*Math.PI);return `<path d="M${x-20} 218Q${x-5} 215 ${x} ${218-h}Q${x+6} 213 ${x+20} 218" fill="#8392CB"/>`;}).join('')}</g><ellipse cx="200" cy="247" rx="102" ry="5" fill="#4655B8" opacity=".25"/>`;
 }else{
  inner=`${Array.from({length:38},(_,i)=>`<circle cx="${(i*79+11)%390}" cy="${(i*47+3)%280}" r="${i%3===0?1.4:.6}" fill="#606983" opacity=".5"/>`).join('')}<circle cx="200" cy="150" r="75" fill="none" stroke="#A7B7D5" stroke-width="13" opacity=".24"/><circle cx="200" cy="150" r="76" fill="none" stroke="#4655B8" stroke-width="3" stroke-dasharray="155 62 60 200" transform="rotate(-30 200 150)"/><circle cx="200" cy="150" r="23" fill="#4655B8"/><ellipse cx="200" cy="150" rx="39" ry="21" fill="none" stroke="#258A8B" opacity=".6"/>`;
 }
 return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
}
function gearSvg(x,y,r,n,color){let pts=[];for(let i=0;i<n*4;i++){let a=i/(n*4)*Math.PI*2,rr=r*(i%4===1||i%4===2?1:.87);pts.push((x+Math.cos(a)*rr)+','+(y+Math.sin(a)*rr));}return `<g stroke="${color}" fill="#F6F7FB"><polygon points="${pts.join(' ')}"/><circle cx="${x}" cy="${y}" r="${r*.66}"/><circle cx="${x}" cy="${y}" r="${r*.14}"/>${[0,1,2,3].map(i=>{let a=i*Math.PI/2;return `<path d="M${x+Math.cos(a)*r*.17} ${y+Math.sin(a)*r*.17}L${x+Math.cos(a)*r*.64} ${y+Math.sin(a)*r*.64}" stroke-width="5"/>`;}).join('')}</g>`;}
function renderHero(){
 refreshToday();
 $('#hero-number').textContent=today?' / '+today.no:' / 全部已学习';$('#hero-title').textContent=today?today.title:'全部展品已学习完成。';$('#hero-question').textContent=today?today.question:'今天不再推荐已学习展品。可在「已学习」里复习，也可以手动把某件改回未学习。';$('#hero-tags').textContent=today?today.tags:`已学习 ${state.learned.length} / ${exhibits.length} 件`;
 const heroArt=$('#hero-art');
 const coverKey=today?'exhibit:'+today.id:'complete';
 if(heroArt.dataset.coverKey!==coverKey){
  heroArt.innerHTML=today?art(today.id):'<div class="all-learned"><span>✓</span><p>给每一次认真探索，留下标记。</p></div>';
  heroArt.dataset.coverKey=coverKey;
 }
 $('#explore-today').disabled=!today;$('#explore-today').textContent=today?'开始探索 ↗':'全部已学习';
 $('#hero-hint').textContent=today?'今日推荐仅从未学习中选择 · 点开不会自动标记':'可以随时复习 · 也可以手动改回未学习';
 $('#dateline').textContent=new Date().toLocaleDateString('zh-CN',{year:'numeric',month:'long',day:'numeric',weekday:'long'});
}

// Learning paths are calculated from the local library and progress only.
const deeperNotes={
 pendulum:['轨迹分离不代表能量不守恒。','在小角度下可用 sin θ ≈ θ 线性化；大摆角要保留非线性项。','对两条相近轨迹计算 ln[δ(t)/δ(0)] / t。正的有限时间增长率提示局部敏感性，单次测量不能证明混沌。'],
 shrimp:['高速水流可能让局部压力降低。','忽略损失和高度变化时，p + ρv²/2 保持不变。','取远处静水压 p∞，令局部压力等于饱和蒸气压 pᵥ，可得临界速度估计 √[2(p∞−pᵥ)/ρ]。非稳态和气核会改变实际起泡条件。'],
 gears:['啮合齿轮在接触位置传递运动。','外啮合时 ω₂/ω₁ = −Z₁/Z₂，Z 是齿数。','由节圆切向速度相等得到 r₁ω₁ = −r₂ω₂。相同模数下半径与齿数成正比，级联传动的总速比是各级速比之积。'],
 fractal:['重复同一条规则，边界会显出细节。','从 z₀ = 0 开始，重复 zₙ₊₁ = zₙ² + c。','若 |c| ≤ 2 且 |z| > 2，则 |z²+c| ≥ |z|²−2 > |z|，迭代逃逸。有限步内尚未逃逸不等于永不逃逸。'],
 ferro:['磁场会改变磁性液体的表面形状。','磁场作用与重力、表面张力竞争。','深液层近似下，重力与毛细恢复项的尺度为 ρg 和 γk²。令两项相当得到 k ≈ √(ρg/γ)，对应长度 2π/k。示意场强不能换算成实测磁感应强度。'],
 lens:['大质量天体会改变远处光线的路径。','点质量薄透镜近似下，β = θ − θᴱ²/θ。','将方程乘以 θ，解二次方程得到 θ± = (β ± √(β²+4θᴱ²))/2。同轴时 β = 0，旋转对称使像形成角半径为 θᴱ 的环。']
};
function pathWeights(e){
 const words=x=>String(x.tags||'').split(/[ ×、·，,/]+/).filter(Boolean);
 const score=x=>(x.category===e.category?2:0)+(x.related===e.id||e.related===x.id?3:0)+words(x).filter(w=>words(e).includes(w)).length*2;
 return exhibits.filter(x=>x.id!==e.id).map(x=>({x,w:score(x)})).sort((a,b)=>b.w-a.w);
}
function nextMuseum(){
 const refs=[...new Set([...state.saved,...state.history.slice(0,8).map(h=>h.id)])].map(byId).filter(Boolean);
 const rank=new Map(exhibits.map(e=>[e.id,0]));
 for(const e of refs)for(const {x,w} of pathWeights(e))rank.set(x.id,rank.get(x.id)+w*(state.saved.includes(e.id)?2:1));
 return exhibits.filter(e=>!state.learned.includes(e.id)&&!state.saved.includes(e.id)).sort((a,b)=>rank.get(b.id)-rank.get(a.id)).slice(0,4)
}
function addPath(e,name){
 const root=$('#tab-content');if(!root?.append)return;
 const panel=document.createElement('section');panel.className='museum-path';
 if(name==='lab'){
  const sliders=Array.from(root.querySelectorAll('input[type=range]'));if(!sliders.length)return;
  const summary=()=>sliders.map(s=>[s.closest('label')?.firstChild?.textContent?.trim()||s.getAttribute('aria-label')||s.id,s.value]);
  panel.innerHTML='<h3>自由实验 · 参数对照</h3><p>先记录 A，调节滑杆再记录 B。只对比参数，观察结果可写入展品笔记。</p><button>记录 A</button> <button>记录 B</button> <button>恢复 A</button><div></div>';
  let a,b;const [first,second,restore]=panel.querySelectorAll('button');restore.disabled=true;
  const draw=()=>{panel.querySelector('div').innerHTML=summary().map(([k,v],i)=>'<p>'+esc(k)+'　A '+esc(a?.[i]?.[1]??'—')+'　B '+esc(b?.[i]?.[1]??'—')+'</p>').join('')};
  first.onclick=()=>{a=summary();restore.disabled=false;draw()};second.onclick=()=>{b=summary();draw()};
  restore.onclick=()=>sliders.forEach((s,i)=>{s.value=a[i][1];s.dispatchEvent(new Event('input',{bubbles:true}))});root.append(panel);return
 }
 if(name!=='wonder'&&name!=='story')return;
 const levels=Object.hasOwn(deeperNotes,e.id)?deeperNotes[e.id]:[e.summary||e.wonder,e.story.map(p=>p[0]).join(' · '),e.limit||'请查阅展品资料与实验边界。'];
 const related=pathWeights(e).filter(r=>r.w>0).slice(0,4);
 panel.innerHTML='<div class="path-levels">'+['直观','本科',Object.hasOwn(deeperNotes,e.id)?'推导':'模型边界'].map((v,i)=>'<button data-level="'+i+'">'+v+'</button>').join('')+'</div><p></p><h3>知识关联 · '+esc(e.title)+'</h3><div class="path-links">'+related.map(({x},i)=>'<button data-jump="'+i+'"><small>'+esc(x.related===e.id||e.related===x.id?'关联展品':x.category===e.category?x.category:x.tags)+'</small>'+esc(x.title)+'</button>').join('')+'</div><button data-refs>查看来源与模型限制 ↗</button>';
 const choose=i=>{panel.querySelector('p').textContent=levels[i];panel.querySelectorAll('[data-level]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.level===i)))};
 panel.onclick=ev=>{const a=ev.target.closest('button')?.dataset;if(!a)return;if(a.level!==undefined)choose(+a.level);if(a.jump!==undefined)openExhibit(related[+a.jump].x.id);if(a.refs!==undefined)showTab('sources')};
 choose(name==='story'?1:0);root.append(panel)
}
function museumSuggestions(){
 const anchor=$('#hero-hint');if(!anchor?.after||!document.createElement)return;
 let box=$('#museum-suggestions');if(!box){box=document.createElement('details');box.id='museum-suggestions';box.className='museum-path';anchor.after(box)}
 const choices=nextMuseum();box.innerHTML='<summary>根据收藏与最近阅读继续探索</summary>'+choices.map((e,i)=>'<button data-next-exhibit="'+i+'">'+esc(e.title)+'</button>').join('')+(choices.length?'':'<p>已看完当前推荐，可回顾收藏。</p>');
 box.onclick=event=>{const i=event.target.closest('button')?.dataset.nextExhibit;if(i!==undefined)openExhibit(choices[+i].id)}
}

function render(){
 museumSuggestions();
 renderHero();
 $('#saved-count').textContent=state.saved.length;
 const headings={all:['THE COLLECTION','从哪里开始好奇？'],saved:['YOUR CABINET','属于你的好奇心收藏'],history:['YOUR FOOTPRINTS','每一次探索，都有迹可循']};
 $('#section-kicker').textContent=headings[view][0];$('#section-title').textContent=headings[view][1];$('#intro').hidden=view!=='all';
 $$('nav button').forEach(b=>{b.classList.toggle('active',b.dataset.view===view);b.setAttribute('aria-pressed',String(b.dataset.view===view));});
 const cats=['全部',...new Set(exhibits.map(e=>e.category))];$('#filters').innerHTML=cats.map(c=>`<button data-category="${c}" class="${c===category?'active':''}" aria-pressed="${c===category}">${c}</button>`).join('');
 const q=$('#search').value.trim().toLowerCase();
 let list=view==='history'?[...new Set(state.history.map(h=>h.id))].map(byId).filter(Boolean):exhibits.filter(e=>view!=='saved'||state.saved.includes(e.id));
 list=list.filter(e=>(category==='全部'||e.category===category)&&[e.title,e.tags,e.question,e.summary,e.category,e.wonder,...e.story.flat()].join(' ').toLowerCase().includes(q));
 const readCount=list.filter(e=>state.learned.includes(e.id)).length;
 $('#learning-filters').innerHTML=[['unread','未学习',list.length-readCount],['learned','已学习',readCount],['all','全部',list.length]].map(([key,label,count])=>`<button data-learning-filter="${key}" class="${learningFilter===key?'active':''}" aria-pressed="${learningFilter===key}">${label} <span>${count}</span></button>`).join('');
 list=list.filter(e=>learningFilter==='all'||(learningFilter==='learned')===state.learned.includes(e.id));
 const queryKey=JSON.stringify([view,category,learningFilter,q]);if(queryKey!==lastQuery){page=1;lastQuery=queryKey;}
 const total=list.length,pages=Math.max(1,Math.ceil(total/PAGE_SIZE));page=Math.max(1,Math.min(page,pages));
 $('#pager').hidden=total===0;$('#page-status').textContent=`共 ${total} 件 · 第 ${page} / ${pages} 页`;
 $('#prev-page').disabled=page===1;$('#next-page').disabled=page===pages;
 list=list.slice((page-1)*PAGE_SIZE,page*PAGE_SIZE);
 $('#cards').innerHTML=list.map(e=>`<article class="card"><button class="card-open" data-open="${e.id}" aria-label="探索${esc(e.title)}"><div class="card-art"><span class="card-code">EXHIBIT / ${e.no}</span>${art(e.id)}</div><div class="card-copy"><div class="card-category">${e.category}</div><h3>${esc(e.title)}</h3><p>${esc(e.summary)}</p></div></button><div class="learning-row"><span class="learning-badge ${state.learned.includes(e.id)?'done':''}">${state.learned.includes(e.id)?'✓ 已学习':'○ 未学习'}</span><button data-learned="${e.id}">${state.learned.includes(e.id)?'改为未学习':'确认已学习'}</button></div><div class="card-bottom"><span>${view==='history'?new Date(state.history.find(h=>h.id===e.id).at).toLocaleDateString('zh-CN'):(e.quiz&&!e.labId?'阅读 + 预测自测':'阅读 + 动手实验')}</span><button class="card-save" data-save="${e.id}" aria-pressed="${state.saved.includes(e.id)}">${state.saved.includes(e.id)?'◆ 已收藏':'◇ 收藏'}</button></div></article>`).join('');
 $('#empty').hidden=!!list.length;$('#empty').textContent=q||category!=='全部'?'没有匹配的展品，试试其他关键词、学科或学习状态。':learningFilter==='learned'?'这里还没有已学习展品。读完后请手动点击「确认已学习」。':learningFilter==='unread'?'这里没有未学习展品了。切换到「已学习」或「全部」可以复习。':view==='saved'?'陈列柜还是空的。点开喜欢的展品，点击「加入收藏」。':'还没有探索足迹。从「探索展厅」打开第一件展品吧。';
 $('#progress').textContent=`手动确认已学习 ${state.learned.length} / ${exhibits.length} 件 · 浏览过 ${new Set(state.history.map(h=>h.id)).size} 件`;
}
function updateLearned(){const done=state.learned.includes(current.id);$('#mark-learned').textContent=done?'✓ 已学习 · 改为未学习':'确认已学习';$('#mark-learned').setAttribute('aria-pressed',String(done));$('#learning-status').textContent=done?'已由你手动确认学习完成，可随时改回未学习。':'未学习 · 只有你点击「确认已学习」后才会更改状态。';}
function toggleLearned(id){if(!byId(id))return;const done=!state.learned.includes(id);state.learned=done?[...state.learned,id]:state.learned.filter(x=>x!==id);persist();render();if(current)updateLearned();toast(done?'已标记为已学习，今后每日推荐会跳过它':'已改回未学习，可以再次进入每日推荐');}
function toggleSave(id){state.saved=state.saved.includes(id)?state.saved.filter(s=>s!==id):[...state.saved,id];persist();render();if(current)updateSave();toast(state.saved.includes(id)?'已放入你的陈列柜':'已从陈列柜移出');}
function updateSave(){$('#save').textContent=state.saved.includes(current.id)?'◆ 已收藏':'◇ 加入收藏';$('#save').setAttribute('aria-pressed',String(state.saved.includes(current.id)));}
function imageSource(e){const c=covers[e.id];return c?`<section class="image-source"><h3>封面图片 · 来源与授权</h3><p>${esc(c.alt)}</p><p>作者 / 机构：${esc(c.author)}<br>图片类型：${esc(c.kind)}<br>授权：<a href="${esc(c.licenseUrl)}" target="_blank" rel="noopener noreferrer">${esc(c.license)} ↗</a></p><a href="${esc(c.source)}" target="_blank" rel="noopener noreferrer">查看原图及完整图片说明 ↗</a><small>${esc(c.changes)}</small></section>`:'';}
function openExhibit(id,nextTab='wonder'){
 const e=byId(id);if(!e)return;stopLab();current=e;
 state.history=[{id,at:new Date().toISOString()},...state.history.filter(h=>h.id!==id)].slice(0,100);persist();render();
 $('#detail-code').textContent=`EXHIBIT / ${e.no} · ${e.tags}`;$('#detail-title').textContent=e.title;$('#detail-question').textContent=e.question;$('#note').value=state.notes[id]||'';$('#note-status').textContent=storageOK?'笔记自动保存在当前浏览器':'暂时无法本地保存，请导出备份';
 $('#portal-copy').textContent=e.bridge;$('#portal-go').textContent=`探索相关展品：${byId(e.related).no} ${byId(e.related).title} →`;updateSave();updateLearned();if(!$('#exhibit').open)$('#exhibit').showModal();showTab(nextTab);$('#exhibit').scrollTop=0;
}
function showTab(name){
 stopLab();stopLab=()=>{};tab=name;
 const e=current;
 $('#content-status').textContent=e.generated?'AI 整理 · 待人工核验':'初始示例 · 有来源的解释';
 $$('.tabs button').forEach(b=>{let active=b.dataset.tab===tab;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;if(b.dataset.tab==='lab')b.textContent=e.quiz&&!e.labId?'03 / 预测与自测':'03 / 动手实验';});
 if(tab==='wonder')$('#tab-content').innerHTML=`<div class="wonder-layout"><div class="wonder-art">${art(e.id)}</div><div><div class="eyebrow gold">30 SECONDS OF WONDER</div><p class="lead">${esc(e.wonder)}</p><button class="outline" data-next="story">我想知道为什么 →</button></div></div>`;
 if(tab==='story')$('#tab-content').innerHTML=`<div class="reading">${e.story.map(([h,p])=>`<h3>${esc(h)}</h3><p>${esc(p)}</p>`).join('')}<button class="outline" data-next="lab">${e.quiz&&!e.labId?'做一道预测题':'亲手试一试'} →</button></div>`;
 if(tab==='sources')$('#tab-content').innerHTML=`<div class="sources-list"><div class="notice"><b>事实与模型分开看</b><br>本展品列出可追溯来源。AI 新增内容仍需人工核验，存在有效链接不等于事实已核实；模型和演示的适用条件见下文。</div>${e.sources.map(([n,u,d])=>`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(n)} ↗<small>${esc(d)}</small></a>`).join('')}${imageSource(e)}<p class="notice"><b>本展品演示的边界</b><br>${esc(e.limit)}</p><p class="body-copy">封面采用已注明来源的实拍、馆藏照片、数学计算图或天文观测图，不使用 AI 生成封面。互动实验中的原理示意与数值模拟由本程序绘制，不是实验测量数据。图片按各自列明的授权使用。</p></div>`;
 if(tab==='lab')mountLab(e);
 addPath(e,tab);
}
function deriv(s,g=9.81){
 const [a,b,u,v]=s,d=a-b,den=3-Math.cos(2*d);
 return [u,v,(-3*g*Math.sin(a)-g*Math.sin(a-2*b)-2*Math.sin(d)*(v*v+u*u*Math.cos(d)))/den,2*Math.sin(d)*(2*u*u+2*g*Math.cos(a)+v*v*Math.cos(d))/den];
}
function rk4(s,h,g){const k1=deriv(s,g),k2=deriv(s.map((v,i)=>v+h*k1[i]/2),g),k3=deriv(s.map((v,i)=>v+h*k2[i]/2),g),k4=deriv(s.map((v,i)=>v+h*k3[i]),g);return s.map((v,i)=>v+h*(k1[i]+2*k2[i]+2*k3[i]+k4[i])/6);}
function energy(s,g=9.81){const[a,b,u,v]=s;return u*u+.5*v*v+u*v*Math.cos(a-b)-g*(2*Math.cos(a)+Math.cos(b));}
function range(id,label,min,max,value,step,unit=''){return `<label class="control" for="${id}">${label}<output id="${id}-out">${value}${unit}</output><input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${value}" data-unit="${unit}"></label>`;}
function mountQuiz(e){
 const quiz=e.quiz;
 const options=selected=>quiz.options.map((option,i)=>`<button type="button" data-choice="${i}" class="quiz-choice ${selected===i?'chosen':''} ${selected!==null&&i===quiz.answer?'correct':''}" aria-pressed="${selected===i}"><span>${String.fromCharCode(65+i)}</span>${esc(option)}${selected!==null&&i===quiz.answer?' ✓':''}</button>`).join('');
 $('#tab-content').innerHTML=`<section class="quiz-panel"><div class="eyebrow gold">PREDICT / CHECK / UNDERSTAND</div><h3>${esc(quiz.question)}</h3><div id="quiz-options">${options(null)}</div><div id="quiz-feedback" class="quiz-feedback" role="status" aria-live="polite" hidden></div><p class="lab-note">先做预测，再看解释。自测结果不会自动标记已学习；是否学完由你自己确认。</p><p class="notice">${esc(e.limit)}</p></section>`;
 $('#quiz-options').onclick=event=>{const button=event.target.closest('[data-choice]');if(!button)return;const selected=Number(button.dataset.choice);if(!Number.isInteger(selected)||selected<0||selected>=quiz.options.length)return;$('#quiz-options').innerHTML=options(selected);$('#quiz-feedback').hidden=false;$('#quiz-feedback').innerHTML=`<strong>${selected===quiz.answer?'答对了。':'看看关键条件。'} 正确答案：${String.fromCharCode(65+quiz.answer)}</strong><p>${esc(quiz.explanation)}</p>`;};
}
function mountLab(e){
 if(e.labId&&globalThis.MuseumLabs?.models[e.labId]){stopLab=globalThis.MuseumLabs.mount({...e,id:e.labId});return;}
 if(e.quiz){mountQuiz(e);return;}
 const configs={pendulum:['微小差异，两条未来','先观察默认状态，再把偏差设为 0 比较。',range('angle','初始上摆角度',10,170,120,1,'°')+range('delta','第二组角度偏差',0,1,.1,.01,'°')+range('gravity','重力加速度',1.6,20,9.81,.01,' m/s²')],shrimp:['什么时候可能形成空泡？','增加局部流速，或改变水深，观察理想压力尺度。',range('velocity','理想局部流速',0,30,10,.1,' m/s')+range('depth','水深',0,20,0,.5,' m')],gears:['用齿数计算转速','输入齿轮固定为 24 齿；改变输出齿数。',range('teeth','输出齿轮齿数',12,48,36,1,' 齿')+range('rpm','输入转速',1,30,10,1,' rpm')],fractal:['放大边界，看看里面','画布点击重新定位中心；滑杆改变放大倍数。',range('zoom','放大倍数',1,40,1,1,'×')+range('iterations','迭代上限',40,300,100,10,' 次')],ferro:['把磁场的作用显现出来','提高示意场强，看平滑液面逐渐长出尖峰。',range('field','示意场强',0,100,55,1,'%')],lens:['移动光源，寻找光环','光源接近轴心时，点质量透镜可形成近似环像。',range('alignment','光源横向偏移',-1.5,1.5,.35,.01,'') ]};
 const [title,desc,controls]=configs[e.id];
 $('#tab-content').innerHTML=`<div class="lab-layout"><div><canvas id="lab-canvas" class="lab-canvas" width="640" height="420" aria-label="${esc(e.title)}互动演示"></canvas><p class="lab-note">${e.id==='pendulum'?'● 靛蓝：基准双摆　● 青蓝：带微小初始偏差的双摆。两者相互独立，轨迹显示最近一段运动。':'示意画面 · 调整右侧参数，观察变化。'}</p></div><div class="lab-controls"><h3>${title}</h3><p>${desc}</p>${controls}<div class="lab-buttons">${['pendulum','gears'].includes(e.id)?'<button id="pause-lab">暂停</button>':''}<button id="reset-lab">重置</button></div><div class="readout" id="readout" aria-live="off"></div></div></div><p class="notice">${esc(e.limit)}</p>`;
 const canvas=$('#lab-canvas'),ctx=canvas.getContext('2d'),get=id=>Number($('#'+id).value);
 let active=true,paused=false,raf=0,time=0,last=null,accumulator=0,first=true,s1,s2,tracks=[[],[]],cx=-.5,cy=0;
 const defaults={};$$('#tab-content input').forEach(i=>defaults[i.id]=i.value);
 function reset(){time=0;last=null;accumulator=0;tracks=[[],[]];if(e.id==='pendulum'){const a=get('angle')*Math.PI/180;s1=[a,Math.PI/2,0,0];s2=[a+get('delta')*Math.PI/180,Math.PI/2,0,0];}first=true;}
 function background(){ctx.fillStyle='#F7F8FD';ctx.fillRect(0,0,640,420);ctx.strokeStyle='#DFE3EF';ctx.lineWidth=1;ctx.beginPath();for(let x=0;x<=640;x+=40){ctx.moveTo(x,0);ctx.lineTo(x,420);}for(let y=0;y<=420;y+=40){ctx.moveTo(0,y);ctx.lineTo(640,y);}ctx.stroke();}
 function line(points,color,width=2){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();}
 function circle(x,y,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();}
 function text(str,x,y,color='#606983',size=12){ctx.fillStyle=color;ctx.font=`${size}px "Segoe UI", "Microsoft YaHei", sans-serif`;ctx.fillText(str,x,y);}
 function staticDraw(){
  if(e.id==='fractal'){
   const w=320,h=210,img=ctx.createImageData(w,h),zoom=get('zoom'),max=get('iterations');
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){const cr=cx+(x/w-.5)*3.6/zoom,ci=cy+(y/h-.5)*2.3625/zoom;let zr=0,zi=0,n=0;while(zr*zr+zi*zi<=4&&n<max){const next=zr*zr-zi*zi+cr;zi=2*zr*zi+ci;zr=next;n++;}const k=(y*w+x)*4,t=n/max;if(n===max){img.data[k]=40;img.data[k+1]=49;img.data[k+2]=85;}else{img.data[k]=235-150*Math.sqrt(t);img.data[k+1]=239-130*Math.sqrt(t);img.data[k+2]=252-60*Math.sqrt(t);}img.data[k+3]=255;}
   const off=document.createElement('canvas');off.width=w;off.height=h;off.getContext('2d').putImageData(img,0,0);ctx.drawImage(off,0,0,640,420);$('#readout').textContent=`中心 c = ${cx.toFixed(4)} ${cy<0?'−':'+'} ${Math.abs(cy).toFixed(4)}i\n${max} 次迭代 · ${zoom} 倍放大`;return;
  }
  if(e.id==='lens'){
   const w=320,h=210,img=ctx.createImageData(w,h),offset=get('alignment');
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){const tx=(x-w/2)/50,ty=(y-h/2)/50,r2=tx*tx+ty*ty;let v=0;if(r2>.0001){const bx=tx-tx/r2,by=ty-ty/r2;v=Math.exp(-((bx-offset)**2+by*by)/.014);}const k=(y*w+x)*4;img.data[k]=247-177*v;img.data[k+1]=248-163*v;img.data[k+2]=253-69*v;img.data[k+3]=255;}
   const off=document.createElement('canvas');off.width=w;off.height=h;off.getContext('2d').putImageData(img,0,0);ctx.drawImage(off,0,0,640,420);circle(320,210,7,'#258A8B');text('前景点质量',335,207);$('#readout').textContent=`光源 β = ${offset.toFixed(2)}\n坐标以爱因斯坦角归一化`;return;
  }
  if(e.id==='shrimp'){
   const v=get('velocity'),depth=get('depth'),p=101.325+9.81*depth-.5*v*v,possible=p<=2.34;
   ctx.fillStyle='#E0EDF5';ctx.fillRect(45,125,550,240);line([[45,125],[595,125]],'#258A8B',2);for(let i=0;i<6;i++)line([[70,160+i*31],[250+v*5,160+i*31]],'#258A8B66');circle(405,245,possible?48:9,possible?'#CAD2F1':'#258A8B');if(possible){ctx.strokeStyle='#4655B8';ctx.lineWidth=2;ctx.beginPath();ctx.arc(405,245,65,0,Math.PI*2);ctx.stroke();}text('示意水流 →',60,100);text(possible?'达到理想空化判据':'未达到理想空化判据',65,395);$('#readout').textContent=`理想压力尺度 ${p.toFixed(2)} kPa\n蒸汽压参考 2.34 kPa${p<0?'\n负值表示该液相近似已失效':''}`;return;
  }
  if(e.id==='ferro'){
   const f=get('field')/100;ctx.fillStyle='#B8C5E6';ctx.strokeStyle='#4655B8';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(65,330);ctx.lineTo(65,285);
   for(let x=65;x<=575;x++){let envelope=Math.sin((x-65)/510*Math.PI),peak=Math.pow((1+Math.cos((x-65)*.13))/2,5);ctx.lineTo(x,285-f*170*envelope*peak);}ctx.lineTo(575,330);ctx.closePath();ctx.fill();ctx.stroke();line([[170,360],[470,360]],'#4655B8',12);text('示意磁体',280,394);$('#readout').textContent=`示意场强 ${Math.round(f*100)}%\n图形变化，不对应真实物理量`;return;
  }
 }
 function frame(stamp){
  if(!active)return;
  if(!document.hidden && !paused){const dt=last===null?0:Math.min((stamp-last)/1000,.05);time+=dt;if(e.id==='pendulum'){accumulator+=dt;while(accumulator>=1/240){s1=rk4(s1,1/240,get('gravity'));s2=rk4(s2,1/240,get('gravity'));accumulator-=1/240;}}}
  last=stamp;
  if(e.id==='pendulum'){
   background();const poses=[s1,s2].map(s=>{let x=320+90*Math.sin(s[0]),y=190+90*Math.cos(s[0]);return [[320,190],[x,y],[x+90*Math.sin(s[1]),y+90*Math.cos(s[1])]];});
   poses.forEach((p,i)=>{const col=i?'#258A8B':'#4655B8';if(!paused&&!document.hidden){tracks[i].push(p[2]);if(tracks[i].length>900)tracks[i].shift();}line(tracks[i],i?'#258A8B66':'#4655B866',1.2);line(p,col,2);circle(p[1][0],p[1][1],5,col);circle(p[2][0],p[2][1],8,col);});circle(320,190,4,'#1C2340');
   text('TWO INITIAL CONDITIONS',22,29);text(`${time.toFixed(1)} s`,552,29);
   const dist=Math.hypot(poses[0][2][0]-poses[1][2][0],poses[0][2][1]-poses[1][2][1])/90;$('#readout').textContent=`末端距离 ${dist.toFixed(4)} m\n模拟时间 ${time.toFixed(1)} s`;
  }else if(e.id==='gears'){
   background();const n=get('teeth'),rpm=get('rpm'),r1=80,r2=80*n/24,x1=200,x2=x1+r1+r2;
   function gear(x,r,teeth,angle,color){ctx.save();ctx.translate(x,210);ctx.rotate(angle);ctx.strokeStyle=color;ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<=teeth*4;i++){let a=i/(teeth*4)*Math.PI*2,rr=r*(i%4===1||i%4===2?1:.9);const px=Math.cos(a)*rr,py=Math.sin(a)*rr;i?ctx.lineTo(px,py):ctx.moveTo(px,py);}ctx.closePath();ctx.stroke();line([[0,0],[r*.65,0]],color,3);circle(0,0,7,color);ctx.restore();}
   gear(x1,r1,24,time*rpm*Math.PI/30,'#4655B8');gear(x2,r2,n,-time*rpm*Math.PI/30*24/n+Math.PI/n,'#258A8B');text('输入 / 24 齿',120,390);text(`输出 / ${esc(n)} 齿`,x2-45,390);$('#readout').textContent=`输出 ${(rpm*24/n).toFixed(2)} rpm\n方向相反 · 转速比 24 : ${esc(n)}`;
  }else if(first){background();staticDraw();first=false;}
  if(['pendulum','gears'].includes(e.id))raf=requestAnimationFrame(frame);
 }
 function redraw(){reset();if(!['pendulum','gears'].includes(e.id))frame(performance.now());}
 $$('#tab-content input').forEach(input=>input.addEventListener('input',()=>{$('#'+input.id+'-out').textContent=input.value+input.dataset.unit;redraw();}));
 $('#reset-lab').onclick=()=>{$$('#tab-content input').forEach(i=>{i.value=defaults[i.id];$('#'+i.id+'-out').textContent=i.value+i.dataset.unit;});cx=-.5;cy=0;paused=false;if($('#pause-lab'))$('#pause-lab').textContent='暂停';redraw();};
 if($('#pause-lab'))$('#pause-lab').onclick=()=>{paused=!paused;$('#pause-lab').textContent=paused?'继续':'暂停';last=null;};
 if(e.id==='fractal')canvas.addEventListener('click',event=>{const rect=canvas.getBoundingClientRect(),zoom=get('zoom');cx+=(event.clientX-rect.left)/rect.width*3.6/zoom-1.8/zoom;cy+=(event.clientY-rect.top)/rect.height*2.3625/zoom-1.18125/zoom;first=true;frame(performance.now());});
 reset();raf=requestAnimationFrame(frame);stopLab=()=>{active=false;cancelAnimationFrame(raf);};
}
$('#cards').addEventListener('click',event=>{const open=event.target.closest('[data-open]'),save=event.target.closest('[data-save]'),learn=event.target.closest('[data-learned]');if(open)openExhibit(open.dataset.open);if(save)toggleSave(save.dataset.save);if(learn)toggleLearned(learn.dataset.learned);});
$('#learning-filters').addEventListener('click',event=>{const b=event.target.closest('[data-learning-filter]');if(b){learningFilter=b.dataset.learningFilter;render();}});
$('#filters').addEventListener('click',event=>{const b=event.target.closest('[data-category]');if(b){category=b.dataset.category;render();}});
$$('nav button').forEach(b=>b.addEventListener('click',()=>{view=b.dataset.view;category='全部';learningFilter=view==='all'?'unread':'all';$('#search').value='';render();window.scrollTo({top:0});}));
$('.brand').addEventListener('click',event=>{event.preventDefault();view='all';category='全部';learningFilter='unread';$('#search').value='';render();window.scrollTo({top:0});});
$('#search').addEventListener('input',render);
$('#explore-today').onclick=()=>{renderHero();if(today)openExhibit(today.id);};
$('#random').onclick=()=>{refreshToday();const unread=exhibits.filter(e=>!state.learned.includes(e.id));if(!unread.length){toast('全部展品都已学习，可切换到「已学习」复习');return;}const choices=unread.length>1?unread.filter(e=>e.id!==today?.id):unread;openExhibit(choices[Math.floor(Math.random()*choices.length)].id);};
$('#close-detail').onclick=()=>$('#exhibit').close();
$('#exhibit').addEventListener('close',()=>{stopLab();current=null;});
$('#save').onclick=()=>toggleSave(current.id);
$('#mark-learned').onclick=()=>toggleLearned(current.id);
$$('.tabs button').forEach(b=>b.addEventListener('click',()=>showTab(b.dataset.tab)));
$('.tabs').addEventListener('keydown',event=>{const bs=$$('.tabs button'),i=bs.indexOf(document.activeElement);if(i<0)return;let next;if(event.key==='ArrowRight')next=(i+1)%bs.length;if(event.key==='ArrowLeft')next=(i+bs.length-1)%bs.length;if(event.key==='Home')next=0;if(event.key==='End')next=bs.length-1;if(next!==undefined){event.preventDefault();showTab(bs[next].dataset.tab);bs[next].focus();}});
$('#tab-content').addEventListener('click',event=>{const b=event.target.closest('[data-next]');if(b)showTab(b.dataset.next);});
$('#note').addEventListener('input',()=>{if(!current)return;state.notes[current.id]=$('#note').value;$('#note-status').textContent=persist()?'已自动保存 · '+new Date().toLocaleTimeString('zh-CN'):'无法本地保存，请导出备份';});
$('#portal-go').onclick=()=>openExhibit(current.related);
$('#help').onclick=()=>$('#guide').showModal();$('#close-guide').onclick=()=>$('#guide').close();$('#start-visit').onclick=()=>$('#guide').close();
function downloadBackup(data,name){const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);}
$('#export').onclick=async()=>{const button=$('#export');button.disabled=true;try{const response=await fetch('/api/backup',{credentials:'same-origin',cache:'no-store'});const library=await response.json();if(!response.ok)throw Error(library.error||'无法读取展品库，未生成不完整备份');persist();downloadBackup({version:2,kind:'curiosity-museum-backup',progress:state,library,exportedAt:new Date().toISOString()},'CuriosityMuseum-backup-'+new Intl.DateTimeFormat('sv-SE',{year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())+'.json');toast('已导出完整备份：学习记录、新增展品与草稿（不含密钥）');}catch(error){toast(error.message);}finally{button.disabled=false;}};
$('#import').onclick=()=>$('#import-file').click();
$('#import-file').addEventListener('change',async event=>{const file=event.target.files[0];if(!file)return;try{
 if(file.size>16*1024*1024)throw Error('备份文件过大');const backup=JSON.parse(await file.text()),raw=backup.version===2&&backup.kind==='curiosity-museum-backup'?backup.progress:backup;
 if(raw?.version!==1||!Array.isArray(raw.saved)||!Array.isArray(raw.history)||!raw.notes||typeof raw.notes!=='object')throw Error('请选择本馆导出的备份文件');const incoming=cleanState(raw);
 if(backup.version===2){const sessionResponse=await fetch('/api/session',{credentials:'same-origin',cache:'no-store'}),session=await sessionResponse.json();if(!sessionResponse.ok)throw Error(session.error);const response=await fetch('/api/restore',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json','X-Museum-CSRF':session.csrf},body:JSON.stringify(backup.library)}),data=await response.json();if(!response.ok)throw Error(data.error||'展品恢复失败，未导入学习记录');for(const e of data.exhibits)if(!byId(e.id)){exhibits.push(e);if(e.cover)covers[e.id]=e.cover;}}
 if(!persist())throw Error('无法保存学习记录，请检查浏览器存储');state.saved=[...new Set([...state.saved,...incoming.saved])];state.learned=[...new Set([...state.learned,...incoming.learned])];state.notes={...incoming.notes,...state.notes};const combined=[...state.history,...incoming.history].sort((a,b)=>Date.parse(b.at)-Date.parse(a.at));state.history=combined.filter((h,i)=>combined.findIndex(x=>x.id===h.id)===i).slice(0,100);const ok=persist();render();if(current)updateLearned();toast(ok?'已合并备份，已有的同名笔记优先保留':'已合并，但无法本地保存，请重新导出备份');
 }catch(error){toast(error.message||'无法读取备份，请检查文件格式');}event.target.value='';});
window.addEventListener('storage',event=>{if(event.key!==KEY&&!event.key?.startsWith(RECORD_PREFIX))return;try{state=readStoredState();persistedState=structuredClone(state);render();if(current){updateLearned();updateSave();if(document.activeElement!==$('#note'))$('#note').value=state.notes[current.id]||'';}}catch{toast('其他页面的记录暂时无法读取，已有记录未清除');}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)renderHero();});
function turnPage(delta){page+=delta;render();$('#cards').scrollIntoView({behavior:'smooth',block:'start'});}
$('#prev-page').addEventListener('click',()=>turnPage(-1));$('#next-page').addEventListener('click',()=>turnPage(1));
render();if(!storageOK)setTimeout(()=>toast('本地保存不可用，参观后请导出备份。'),500);else if(!Array.isArray(globalThis.MUSEUM_LIBRARY))setTimeout(()=>toast('新增展品库未加载，相关学习记录已保留，请刷新重试。'),500);

(()=>{
 let csrf='',draft=null,configured=false;
 const status=$('#provider-status');
 async function api(url,body){const response=await fetch(url,{method:body===undefined?'GET':'POST',credentials:'same-origin',cache:'no-store',headers:body===undefined?{}:{'Content-Type':'application/json','X-Museum-CSRF':csrf},body:body===undefined?undefined:JSON.stringify(body),signal:AbortSignal.timeout(165000)});const data=await response.json();if(!response.ok)throw Error(data.error||'操作未成功');return data;}
 async function session(){const data=await api('/api/session');csrf=data.csrf;configured=data.configured;$('#provider-url').value=data.baseUrl||'';$('#provider-model').value=data.model||'';$('#provider-key').placeholder=configured?'已设置；同地址留空可保留，换地址须重填':'尚未配置，请填写自己的密钥';status.textContent=configured?'已配置。本机服务只会在你点击生成后调用 AI。':'默认未配置，不会自动调用收费服务。';}
 function showError(node,error){node.textContent=error.name==='TimeoutError'?'请求超时，请稍后重试。':error.message;}
 $('#settings-open').onclick=()=>{$('#settings-dialog').showModal();session().catch(e=>showError(status,e));};
 $('#settings-close').onclick=()=>$('#settings-dialog').close();
 $('#template-guide').onclick=()=>{$('#settings-dialog').close();$('#guide').showModal();};
 $('#provider-form').addEventListener('submit',async event=>{event.preventDefault();const field=$('#provider-key');try{await api('/api/provider',{baseUrl:$('#provider-url').value,model:$('#provider-model').value,apiKey:field.value});field.value='';await session();}catch(e){field.value='';showError(status,e);}});
 $('#provider-clear').onclick=async()=>{try{await api('/api/provider',{clear:true});$('#provider-key').value='';await session();}catch(e){showError(status,e);}};
 $('#generate-open').onclick=async()=>{try{await session();if(!configured){$('#settings-dialog').showModal();status.textContent='请先配置你自己的 AI 服务，再生成展品。';return;}$('#generation-dialog').showModal();}catch(e){toast(e.message);}};
 $('#generation-close').onclick=()=>$('#generation-dialog').close();
 function paragraph(parent,tag,text){const node=document.createElement(tag);node.textContent=text;parent.appendChild(node);return node;}
 function preview(e){const box=$('#draft-body');box.replaceChildren();if(e.cover){const img=document.createElement('img');img.src=e.cover.src;img.alt=e.cover.alt;box.appendChild(img);}paragraph(box,'h3',e.title);paragraph(box,'p',e.question);paragraph(box,'p',e.wonder);for(const[h,p]of e.story){paragraph(box,'h4',h);paragraph(box,'p',p);}if(e.labId&&globalThis.MuseumLabs?.models[e.labId]){const model=globalThis.MuseumLabs.models[e.labId];paragraph(box,'h4','关联的动手实验');paragraph(box,'p',model.title+'。'+model.boundary);}paragraph(box,'h4','预测与自测');paragraph(box,'p',e.quiz.question);e.quiz.options.forEach((p,i)=>paragraph(box,'p',String.fromCharCode(65+i)+' · '+p));paragraph(box,'p','正确选项：'+String.fromCharCode(65+e.quiz.answer)+'。'+e.quiz.explanation);paragraph(box,'h4','适用边界');paragraph(box,'p',e.limit);paragraph(box,'h4','实际检索的资料');for(const[name,url,description]of e.sources){const a=paragraph(box,'a',name);a.href=url;a.target='_blank';a.rel='noopener noreferrer';paragraph(box,'p',description);}$('#draft-preview').hidden=false;}
 $('#generate-form').addEventListener('submit',async event=>{event.preventDefault();const button=$('#generate-submit'),progress=$('#generation-status');button.disabled=true;$('#draft-preview').hidden=true;draft=null;progress.textContent='正在检索资料、编写和检查模板。可能需要一分钟，请保持页面打开。';try{const urls=$('#generation-urls').value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);const result=await api('/api/generate',{topic:$('#generation-topic').value,urls});draft=result.draft;preview(draft);progress.textContent='已生成完整草稿，尚未加入展厅。请先阅读与核对。';}catch(e){showError(progress,e);}finally{button.disabled=false;}});
 $('#draft-add').onclick=async()=>{if(!draft)return;const button=$('#draft-add');button.disabled=true;try{const data=await api('/api/library',{draftId:draft.id});for(const e of data.exhibits)if(!byId(e.id)){exhibits.push(e);if(e.cover)covers[e.id]=e.cover;}page=1;render();$('#generation-dialog').close();openExhibit(draft.id);toast('已加入你的本机展厅 · AI 内容仍待核验');draft=null;}catch(e){showError($('#generation-status'),e);}finally{button.disabled=false;}};
 $('#library-export').onclick=async()=>{try{const data=await api('/api/library');const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='museum-library.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);}catch(e){showError(status,e);}};
 session().catch(()=>{status.textContent='请通过 Start.cmd 或 node server.mjs 启动，再打开本机网址。';});
})();
