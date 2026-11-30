import {readdirSync,statSync,writeFileSync,existsSync,readFileSync,mkdirSync} from "node:fs";
import {resolve} from "node:path";
import {hash} from "./catalog-core.mjs";
const root=resolve("out"),limit=18000,maxFile=20*1024*1024;
if(!existsSync(resolve(root,"index.html"))||!existsSync(resolve(root,"legacy/junior/index.html")))throw Error("Export missing required pages");
writeFileSync(resolve(root,".nojekyll"),"");
// Preserve previously bookmarked Junior routes, including hash-based lesson IDs.
mkdirSync(resolve(root,"junior"),{recursive:true});
writeFileSync(resolve(root,"junior/index.html"),`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Origin Junior</title><p>Opening Origin Junior… <a href="../legacy/junior/">Continue</a></p><script>location.replace("../legacy/junior/"+location.search+location.hash)</script></html>`);
let files=0,bytes=0,largest=0;
function walk(dir){for(const item of readdirSync(dir,{withFileTypes:true})){const p=resolve(dir,item.name);if(item.isDirectory())walk(p);else{const n=statSync(p).size;files++;bytes+=n;largest=Math.max(largest,n);if(n>maxFile)throw Error("Asset exceeds internal 20 MiB budget: "+p)}}}walk(root);if(files>limit)throw Error("Export exceeds internal 18,000 file budget");
const catalog=resolve(root,"catalog"),m=JSON.parse(readFileSync(resolve(catalog,"manifest.json"),"utf8"));for(const c of m.chunks){for(const [name,expected] of [[c.index,c.sha256],[c.content,c.contentSha256]]){const text=readFileSync(resolve(catalog,name),"utf8");if(hash(text)!==expected||JSON.parse(text).length!==c.count)throw Error("Catalog checksum/count mismatch: "+name)}}
const audit=JSON.parse(readFileSync(resolve(catalog,"review-audit.json"),"utf8"));if(audit.revision!==m.revision||audit.total!==m.total||audit.entries.length!==m.total)throw Error("Review register mismatch");
console.log(JSON.stringify({files,bytes,largest,actualCatalogEntries:m.total,independentlyReviewed:audit.independentlyReviewed},null,2));
