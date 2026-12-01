import {readFileSync,writeFileSync,mkdirSync,rmSync,existsSync,copyFileSync} from "node:fs";
import {resolve,dirname} from "node:path";
import {fileURLToPath} from "node:url";
import vm from "node:vm";
import {partition} from "./catalog-core.mjs";
import {reviewAudit} from "./review-audit.mjs";
const platform=resolve(dirname(fileURLToPath(import.meta.url)),".."),repo=resolve(platform,".."),read=p=>readFileSync(resolve(repo,p),"utf8");
const advanced=["curriculum.js","advanced-content.js","advanced-progression.js","advanced-library.js","advanced-depth.js","advanced-pathways.js"];
const junior=["junior/content.js","junior/progression.js","junior/library-expansion.js","junior/deeper-learning.js"];
const ctx=vm.createContext(Object.create(null));
vm.runInContext(advanced.map(read).join("\n")+"\n;globalThis.advanced={TRACKS,LESSONS};",ctx,{timeout:3000});
vm.runInContext(junior.map(read).join("\n"),ctx,{timeout:3000});
vm.runInContext(read("guided-practice.js"),ctx,{timeout:3000});
vm.runInContext(read("inspiration-data.js"),ctx,{timeout:3000});
const J=ctx.ORIGIN_JUNIOR,A=ctx.advanced,reviewStatus="original-review-pending";
function lesson(l,academy,domain){return {id:academy+":"+l.id,legacyId:l.id,academy,kind:"lesson",title:l.title,domain,stage:l.stage||l.level,summary:l.example,reviewStatus,legacyHref:(academy==="junior"?"legacy/junior/":"legacy/")+"#lesson/"+l.id,body:l.body,example:l.example,task:l.task,question:l.question,options:l.options,answer:l.answer,explanation:l.why,...(l.objective?{objective:l.objective}:{}),...(l.misconception?{misconception:l.misconception}:{}),...(l.reference?{reference:l.reference}:{})}}
const entries=[...A.LESSONS.map(l=>lesson(l,"advanced",A.TRACKS.find(t=>t.id===l.track).name)),...J.lessons.map(l=>lesson(l,"junior",J.tracks.find(t=>t[0]===l.track)[1])),...J.alphabet.map((a,i)=>({id:"junior:"+a.id,legacyId:a.id,academy:"junior",kind:"alphabet",title:"Letter "+a.letter,domain:"Alphabet A–Z",stage:"Genesis",summary:a.word+" · "+a.sound,reviewStatus,legacyHref:"legacy/junior/#alphabet/"+a.id,body:a.letter+" "+a.letter.toLowerCase()+" — "+a.sound+". "+a.concept,example:a.word,discoveryPrompt:a.prompt,soundExample:a.match,task:"Trace both letter shapes, type them, listen to the examples, and explore the discovery question.",question:"Which other word uses this letter "+(a.letter==="X"?"in the word":"at the start")+"?",options:i%2?[a.other,a.match]:[a.match,a.other],answer:i%2,explanation:a.match+" uses "+a.letter+"."}))];
for(const e of entries){const g=ctx.ORIGIN_GUIDES[e.id];if(g)e.guide=g;}
const {manifest,files}=partition(entries),catalog=resolve(platform,"public/catalog"),legacy=resolve(platform,"public/legacy"),generated=resolve(platform,".generated");
for(const dir of [catalog,legacy,generated]){rmSync(dir,{recursive:true,force:true});mkdirSync(dir,{recursive:true})}
for(const [path,content] of files){const target=resolve(catalog,path);mkdirSync(dirname(target),{recursive:true});writeFileSync(target,content)}
const audit=reviewAudit(entries,manifest.revision);writeFileSync(resolve(catalog,"review-audit.json"),JSON.stringify(audit,null,2)+"\n");console.log("Curriculum audit:",JSON.stringify({total:audit.total,withPracticeGuides:audit.withPracticeGuides,flaggedForDepth:audit.flaggedForDepth,withObjectives:audit.withObjectives,withMisconceptions:audit.withMisconceptions,withFurtherReading:audit.withFurtherReading,independentlyReviewed:audit.independentlyReviewed}));
writeFileSync(resolve(generated,"advanced-pathways.json"),JSON.stringify(ctx.ORIGIN_ADVANCED_PATHS,null,2));
const advancedEntries=entries.filter(e=>e.academy==="advanced");const pathwayIds=ctx.ORIGIN_ADVANCED_PATHS.flatMap(d=>d.paths.flatMap(p=>p.lessons.map(l=>"advanced:"+l.id)));if(pathwayIds.length!==advancedEntries.length||new Set(pathwayIds).size!==advancedEntries.length||advancedEntries.some(e=>!pathwayIds.includes(e.id)))throw Error("Advanced pathways and lesson catalog differ");
writeFileSync(resolve(generated,"advanced-lessons.json"),JSON.stringify(advancedEntries));
writeFileSync(resolve(generated,"inspiration.json"),JSON.stringify(ctx.ORIGIN_INSPIRATION,null,2));
writeFileSync(resolve(generated,"knowledge-network.json"),JSON.stringify(ctx.ORIGIN_KNOWLEDGE_NETWORK,null,2));
const json=JSON.stringify(manifest,null,2)+"\n";writeFileSync(resolve(catalog,"manifest.json"),json);writeFileSync(resolve(generated,"manifest.json"),json);
const expandedAssets=["index.html","explorer.css","explorer.js","expanded-network.json","discovery.html","discovery.css","discovery.js","visual-amos-tversky.svg","visual-bi-sheng.svg","visual-dawon-kahng.svg","visual-john-bowlby.svg","visual-mary-ainsworth.svg","visual-donald-hebb.svg","visual-hierocles.svg"];for(const name of expandedAssets){const source=resolve(repo,"knowledge-map",name);for(const root of [resolve(platform,"public/knowledge-map"),resolve(legacy,"knowledge-map")]){mkdirSync(root,{recursive:true});copyFileSync(source,resolve(root,name))}}
for(const name of ["index.html","studio.js","studio.css","models.js"]){for(const root of [resolve(platform,"public/studio"),resolve(legacy,"studio")]){mkdirSync(root,{recursive:true});copyFileSync(resolve(repo,"studio",name),resolve(root,name))}}
for(const name of ["index.html","institution.css","institution.js"]){for(const root of [resolve(platform,"public/institution"),resolve(legacy,"institution")]){mkdirSync(root,{recursive:true});copyFileSync(resolve(repo,"institution",name),resolve(root,name))}}
const assets=["index.html","app.js","style.css","mark.svg","mark-junior.svg","mark-advanced.svg","orbit.svg",...advanced,"thinking-content.js","thinking-studio.js","guided-practice.js","inspiration-data.js","inspiration-board.js","journey.js","junior/index.html","junior/app.js","junior/junior.css","junior/writing.js",...junior];
for(const name of new Set(assets)){if(!existsSync(resolve(repo,name))){if(name==="journey.js")continue;throw Error("Missing legacy asset "+name)}const dest=resolve(legacy,name);mkdirSync(dirname(dest),{recursive:true});copyFileSync(resolve(repo,name),dest)}
for(const [name,relativeHome] of [["index.html","../#academy"],["junior/index.html","../../#academy"]]){const dest=resolve(legacy,name);let html=readFileSync(dest,"utf8");if(name==="index.html")html=html.replace("<nav class=\"origin-index-nav origin-public-nav\" aria-label=\"Main navigation\">","<a class=\"button\" href=\""+relativeHome+"\">Origin Gateway ↗</a><nav class=\"origin-index-nav origin-public-nav\" aria-label=\"Main navigation\">");else html=html.replace("class=\"switch\" href=\"../index.html#academy\"","class=\"switch\" href=\""+relativeHome+"\"");writeFileSync(dest,html)}
console.log("Catalog inventory:",JSON.stringify({total:manifest.total,counts:manifest.counts,kinds:manifest.kinds,chunks:manifest.chunks.length,revision:manifest.revision}));
