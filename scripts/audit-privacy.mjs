import fs from'node:fs';import path from'node:path';import{fileURLToPath}from'node:url';import{execFileSync}from'node:child_process';
export const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const forbiddenPath=p=>/(^|\/)(?:data|backups|exports|logs|\.openai|\.sites-runtime|\.wrangler|\.codex|\.agents|node_modules)(\/|$)/.test(p)||/(^|\/)\.env(?!\.example$)/.test(p)||/\.(?:pem|key|sqlite\w*|db|zip|tar|gz|log)$/i.test(p)||/(?:backup-.*\.json|museum-library.*\.json)$/i.test(p);
const patterns=[
 ['deployment identity',/appg(?:prj|dep|ver)_[a-f0-9]{20,}/i],
 ['private hosted site',/https?:\/\/[a-z0-9.-]+\.chatgpt\.site/i],
 ['private platform auth binding',/oai-authenticated-user-(?:id|email)|sign(?:in|out)-with-chatgpt/i],
 ['API key',/\bsk-(?:proj-)?[A-Za-z0-9_-]{24,}\b/],
 ['GitHub credential',/\b(?:gh[pousr]_[A-Za-z0-9]{25,}|github_pat_[A-Za-z0-9_]{30,})\b/],
 ['private key block',/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/],
 ['non-empty learning backup',/"(?:saved|learned|history)"\s*:\s*\[\s*["{]|"notes"\s*:\s*\{\s*"/],
 ['Windows personal path',/[A-Z]:[\\/]Users[\\/][^\s"']+/i],
 ['non-example email',/\b[A-Za-z0-9._%+-]+@(?!example\.(?:com|org|test)\b|users\.noreply\.github\.com\b)[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/]
];
export function scanEntries(entries){
 const findings=[];for(const{name,bytes}of entries){if(forbiddenPath(name)){findings.push({file:name,reason:'private/runtime file path'});continue;}if(/\.(?:jpg|png|webp|ico)$/i.test(name)){if(Buffer.from(bytes).includes(Buffer.from('Exif\0\0')))findings.push({file:name,reason:'image EXIF metadata needs review'});continue;}const text=Buffer.from(bytes).toString('utf8');for(const[label,re]of patterns)if(re.test(text))findings.push({file:name,reason:label});}
 return findings;
}
function walk(dir,base=''){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>{const name=base+e.name;if(e.name==='.git'||forbiddenPath(name))return[];return e.isDirectory()?walk(path.join(dir,e.name),name+'/'):[name];});}
export function listSourceFiles(root=ROOT){
 try{const gitRoot=execFileSync('git',['rev-parse','--show-toplevel'],{cwd:root,encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim();if(path.resolve(gitRoot)===path.resolve(root)){return execFileSync('git',['ls-files','-z'],{cwd:root,encoding:'utf8'}).split('\0').filter(Boolean);}}catch{}
 return walk(root);
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const files=listSourceFiles(),findings=scanEntries(files.map(name=>({name,bytes:fs.readFileSync(path.join(ROOT,name))})));
 if(findings.length){console.error('Privacy audit failed. File names and categories only; matched values are not printed.');for(const finding of findings)console.error(finding.file+': '+finding.reason);process.exitCode=1;}
 else console.log('PASS: '+files.length+' source files; no configured credentials, private deployment bindings, personal paths, email addresses or EXIF found.');
}
