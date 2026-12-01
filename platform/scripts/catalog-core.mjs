import {createHash} from "node:crypto";
export const hash=value=>createHash("sha256").update(value).digest("hex");
export const MAX_ENTRIES=200, MAX_BYTES=1024*1024;
const safe=/^[a-z0-9-]+$/;
export function validate(entries){
 const seen=new Set();
 for(const e of entries){
  if(!["junior","advanced"].includes(e.academy)||!["alphabet","lesson"].includes(e.kind)||typeof e.legacyId!=="string"||!safe.test(e.legacyId)||e.id!==e.academy+":"+e.legacyId||seen.has(e.id))throw Error("Invalid or duplicate entry "+e.id);
  seen.add(e.id);
  for(const key of ["title","domain","stage","summary","body","example","task","question","explanation"])if(typeof e[key]!=="string"||!e[key].trim())throw Error("Missing "+key+" for "+e.id);
  if(!["original-review-pending","reviewed"].includes(e.reviewStatus)||!Array.isArray(e.options)||e.options.length<2||e.options.some(x=>typeof x!=="string"||!x.trim())||new Set(e.options).size!==e.options.length||!Number.isInteger(e.answer)||e.answer<0||e.answer>=e.options.length)throw Error("Invalid assessment "+e.id);
  if(e.guide!==undefined){const g=e.guide;if(!g||!Array.isArray(g.steps)||g.steps.length!==3||g.steps.some(s=>typeof s!=="string"||!s.trim())||["goal","transfer","criteria","hint"].some(k=>typeof g[k]!=="string"||!g[k].trim()))throw Error("Invalid practice guide "+e.id)}
  if(e.story!==undefined&&(e.academy!=="advanced"||!e.story||["scene","prompt","reveal"].some(k=>typeof e.story[k]!=="string"||!e.story[k].trim())))throw Error("Invalid narrative case "+e.id);
  if(e.legacyHref!==(e.academy==="junior"?"legacy/junior/":"legacy/")+"#"+(e.kind==="alphabet"?"alphabet/":"lesson/")+e.legacyId)throw Error("Invalid legacy link "+e.id);
 }
}
function metadata(e){const {body,example,task,question,options,answer,explanation,objective,misconception,reference,discoveryPrompt,soundExample,guide,story,...rest}=e;return rest}
export function partition(entries){validate(entries);const files=new Map(),chunks=[],counts={junior:0,advanced:0},kinds={lesson:0,alphabet:0};for(const e of entries){counts[e.academy]++;kinds[e.kind]++}
 for(const academy of ["junior","advanced"]){
  const subset=entries.filter(e=>e.academy===academy).sort((a,b)=>a.id.localeCompare(b.id,"en"));let batch=[],bytes=2,seq=0;
  function flush(){if(!batch.length)return;const id=academy+"-"+String(++seq).padStart(4,"0"),index="chunks/"+id+".index.json",content="chunks/"+id+".content.json",a=JSON.stringify(batch.map(metadata)),b=JSON.stringify(batch);if(Buffer.byteLength(a)>MAX_BYTES||Buffer.byteLength(b)>MAX_BYTES)throw Error("Chunk exceeds byte cap");files.set(index,a);files.set(content,b);chunks.push({id,academy,count:batch.length,index,content,sha256:hash(a),contentSha256:hash(b)});batch=[];bytes=2}
  for(const e of subset){const n=Buffer.byteLength(JSON.stringify(e))+1;if(n+2>MAX_BYTES)throw Error("Individual lesson exceeds chunk budget "+e.id);if(batch.length>=MAX_ENTRIES||bytes+n>MAX_BYTES)flush();batch.push(e);bytes+=n}flush()
 }
 const revision=hash(JSON.stringify(chunks)).slice(0,20);
 const manifest={schemaVersion:1,revision,total:entries.length,counts,kinds,chunks};return {manifest,files};
}
