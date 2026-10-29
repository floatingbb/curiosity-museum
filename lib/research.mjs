import {InputError}from'./exhibit.mjs';
const PUBLIC_SOURCES=['nasa.gov','noaa.gov','si.edu','nist.gov','nhm.ac.uk','openstax.org','myphysicslab.com','mathworld.wolfram.com','whoi.edu'];
const clean=s=>String(s||'').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,' ').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,' ').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
export async function boundedFetch(url,options={},fetcher=fetch,max=2000000){
 const response=await fetcher(url,{...options,redirect:'error',signal:AbortSignal.timeout(45000)});
 if(!response.ok)throw new InputError('外部资料或 AI 服务返回 HTTP '+response.status+'，请检查设置或稍后重试',502);
 const reader=response.body.getReader(),chunks=[];let size=0;
 try{while(true){const{done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>max)throw new InputError('外部响应过大，请换一个主题或资料来源',502);chunks.push(value);}}finally{await reader.cancel().catch(()=>{});}
 const bytes=new Uint8Array(size);let offset=0;for(const part of chunks){bytes.set(part,offset);offset+=part.length;}
 return {text:new TextDecoder().decode(bytes),headers:response.headers};
}
export function validateSourceUrl(value){
 let u;try{u=new URL(value);}catch{throw new InputError('资料网址格式不正确');}
 if(u.protocol!=='https:'||u.username||u.password||u.port||!PUBLIC_SOURCES.some(host=>u.hostname===host||u.hostname.endsWith('.'+host)))throw new InputError('资料仅支持设置面板列出的科研机构 HTTPS 网址');
 u.hash='';return u.href;
}
export async function research(topic,urls=[],fetcher=fetch){
 if(!Array.isArray(urls)||urls.length>3)throw new InputError('最多填写三个资料网址');
 if(urls.length){const verified=urls.map(validateSourceUrl);return Promise.all(verified.map(async url=>{const r=await boundedFetch(url,{},fetcher);const title=clean(r.text.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]||new URL(url).hostname);const body=r.text.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1]||r.text;return{title,url,text:clean(body).slice(0,6500),kind:'用户指定的机构资料',license:'请以原网页授权为准，生成内容仍需人工核验'};}));}
 const params=new URLSearchParams({action:'query',format:'json',generator:'search',gsrsearch:topic,gsrnamespace:'0',gsrlimit:'3',prop:'extracts|info',exintro:'1',explaintext:'1',exchars:'2200',inprop:'url',redirects:'1'});
 const raw=JSON.parse((await boundedFetch('https://zh.wikipedia.org/w/api.php?'+params,{},fetcher)).text);
 const sources=Object.values(raw.query?.pages||{}).filter(p=>p.extract?.length>100).map(p=>({title:p.title,url:'https://zh.wikipedia.org/?curid='+p.pageid,text:p.extract.slice(0,2200),kind:'百科资料，非原始研究',license:'Wikipedia · CC BY-SA；原文作者与历史见原页面'}));
 if(!sources.length)throw new InputError('没有找到足够资料。请缩短关键词，或填写机构资料网址后重试',422);
 return sources;
}
export async function findCover(topic,fetcher=fetch){
 try{
  const params=new URLSearchParams({action:'query',format:'json',generator:'search',gsrsearch:topic+' filetype:bitmap',gsrnamespace:'6',gsrlimit:'4',prop:'imageinfo',iiprop:'url|extmetadata|mime',iiurlwidth:'500'});
  const data=JSON.parse((await boundedFetch('https://commons.wikimedia.org/w/api.php?'+params,{},fetcher)).text);
  for(const page of Object.values(data.query?.pages||{})){
   const i=page.imageinfo?.[0],m=i?.extmetadata||{},license=clean(m.LicenseShortName?.value),src=i?.thumburl||i?.url;
   if(!i||!['image/jpeg','image/png','image/webp'].includes(i.mime)||!src||!/^https:\/\/(upload|thumb)\.wikimedia\.org\//.test(src)||!(/^(CC BY|CC0|Public domain)/.test(license)))continue;
   if(/AI.generated|generative|Midjourney|Stable Diffusion|DALL.?E/i.test(JSON.stringify(m)))continue;
   return{src,alt:clean(page.title.replace(/^File:/,'')),kind:'开放授权图片（请核对是否准确对应主题）',author:clean(m.Artist?.value)||'作者详见原图',credit:clean(m.Artist?.value).slice(0,50)||'作者详见原图',license,licenseUrl:/^https:\/\/creativecommons.org\//.test(m.LicenseUrl?.value||'')?m.LicenseUrl.value:'https://creativecommons.org/publicdomain/mark/1.0/',source:'https://commons.wikimedia.org/wiki/'+encodeURIComponent(page.title),changes:'远程显示原缩略图；以来源页授权为准。'};
  }
 }catch{/* An unavailable image must not prevent a complete text exhibit. */}
 return{src:'/assets/placeholder.svg',alt:'未找到合适的开放图片，使用标注清楚的占位图',kind:'原理占位图，不是实物照片',author:'Curiosity Museum contributors',credit:'待补充相关图片',license:'MIT',licenseUrl:'https://opensource.org/license/mit',source:'https://opensource.org/license/mit',changes:'程序自带矢量占位图，未生成科学实物照片。'};
}
