import {readdirSync,statSync,writeFileSync,existsSync,readFileSync,mkdirSync} from "node:fs";
import {resolve,relative,dirname} from "node:path";
import {createHash} from "node:crypto";
import {fileURLToPath} from "node:url";
import {hash} from "./catalog-core.mjs";
const root=resolve("out"),limit=18000,maxFile=20*1024*1024;
if(!existsSync(resolve(root,"index.html"))||!existsSync(resolve(root,"legacy/junior/index.html")))throw Error("Export missing required pages");
writeFileSync(resolve(root,".nojekyll"),"");
// Preserve previously bookmarked Junior routes, including hash-based lesson IDs.
mkdirSync(resolve(root,"junior"),{recursive:true});
writeFileSync(resolve(root,"junior/index.html"),`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Origin Junior</title><p>Opening Origin Junior… <a href="../#junior/home">Continue</a></p><script>location.replace(!location.hash||location.hash==="#home"?"../#junior/home":"../legacy/junior/"+location.search+location.hash)</script></html>`);
mkdirSync(resolve(root,"advanced"),{recursive:true});
writeFileSync(resolve(root,"advanced/index.html"),`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Origin Advanced</title><p>Opening Origin Advanced… <a href="../#advanced/home">Continue</a></p><script>const h=location.hash.slice(1);location.replace("../#"+(!h||h==="home"?"advanced/home":h.startsWith("advanced/")?h:h.startsWith("lesson/")?"advanced/"+h:h==="learn"?"advanced/library":h==="library"||h==="journey"||h==="atlas"||h==="offline"?"advanced/"+h:h))</script></html>`);
let files=0,bytes=0,largest=0;
function walk(dir){for(const item of readdirSync(dir,{withFileTypes:true})){const p=resolve(dir,item.name);if(item.isDirectory())walk(p);else{const n=statSync(p).size;files++;bytes+=n;largest=Math.max(largest,n);if(n>maxFile)throw Error("Asset exceeds internal 20 MiB budget: "+p)}}}walk(root);if(files>limit)throw Error("Export exceeds internal 18,000 file budget");
const catalog=resolve(root,"catalog"),m=JSON.parse(readFileSync(resolve(catalog,"manifest.json"),"utf8"));for(const c of m.chunks){for(const [name,expected] of [[c.index,c.sha256],[c.content,c.contentSha256]]){const text=readFileSync(resolve(catalog,name),"utf8");if(hash(text)!==expected||JSON.parse(text).length!==c.count)throw Error("Catalog checksum/count mismatch: "+name)}}
const audit=JSON.parse(readFileSync(resolve(catalog,"review-audit.json"),"utf8"));if(audit.revision!==m.revision||audit.total!==m.total||audit.entries.length!==m.total)throw Error("Review register mismatch");
console.log(JSON.stringify({files,bytes,largest,actualCatalogEntries:m.total,independentlyReviewed:audit.independentlyReviewed},null,2));

/* Opt-in offline plan; hashes cover exact served bytes, not merely lesson counts. */
const digest=b=>createHash("sha256").update(b).digest("hex");
function asset(path,source=path){const bytes=readFileSync(resolve(root,source));return {path,bytes:bytes.length,sha256:digest(bytes)}}
const shell=[asset("","index.html"),asset("catalog-worker.mjs"),asset("search-core.mjs"),asset("mark.svg"),asset("mark-junior.svg"),asset("mark-advanced.svg"),asset("catalog/manifest.json"),...m.chunks.map(c=>asset("catalog/"+c.index))];
function shellWalk(dir){for(const item of readdirSync(dir,{withFileTypes:true})){const p=resolve(dir,item.name);if(item.isDirectory())shellWalk(p);else if(!p.endsWith(".map"))shell.push(asset(relative(root,p).split("\\").join("/")))}}
shellWalk(resolve(root,"_next/static"));
const packs=Object.fromEntries(["junior","advanced"].map(a=>[a,{count:m.counts[a],assets:m.chunks.filter(c=>c.academy===a).map(c=>asset("catalog/"+c.content))}]));
const template=readFileSync(resolve(dirname(fileURLToPath(import.meta.url)),"offline-worker.js"),"utf8");
const release=digest(JSON.stringify({shell,packs,worker:digest(template)})).slice(0,24);
const plan={schemaVersion:1,release,catalogRevision:m.revision,shell,packs};
for(const [a,p] of Object.entries(packs)){const size=[...shell,...p.assets].reduce((n,x)=>n+x.bytes,0);if(size>20*1024*1024||shell.length+p.assets.length>2000)throw Error("Offline pack exceeds current budget "+a);console.log("Offline pack "+a+": "+p.count+" activities; "+size+" bytes")}
writeFileSync(resolve(root,"offline-plan.json"),JSON.stringify(plan));
writeFileSync(resolve(root,"offline-worker.js"),"const ORIGIN_OFFLINE_RELEASE="+JSON.stringify(release)+";\n"+template);
