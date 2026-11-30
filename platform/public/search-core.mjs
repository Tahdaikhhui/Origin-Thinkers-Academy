/* Worker-side search, independent from UI. No learner data is sent to a server. */
const words=s=>String(s).normalize("NFKD").replace(/\p{M}/gu,"").toLowerCase().match(/[\p{L}\p{N}]+/gu)||[];
export class CatalogSearch{
 constructor(){this.entries=[];this.postings=new Map();this.ids=new Set()}
 add(rows){for(const row of rows){if(!row||typeof row.id!=="string"||this.ids.has(row.id))continue;const i=this.entries.length;this.ids.add(row.id);this.entries.push(row);for(const token of new Set(words([row.title,row.domain,row.stage,row.summary].join(" ")))){if(!this.postings.has(token))this.postings.set(token,[]);this.postings.get(token).push(i)}}}
 facets(){const out={junior:{domains:new Set(),stages:new Set()},advanced:{domains:new Set(),stages:new Set()}};for(const row of this.entries){const f=out[row.academy];if(f){f.domains.add(row.domain);f.stages.add(row.stage)}}return Object.fromEntries(Object.entries(out).map(([k,v])=>[k,{domains:[...v.domains].sort(),stages:[...v.stages].sort()}]))}
 search({query="",academy="",domain="",stage="",status="",answers={},offset=0,limit=100}={}){
  const terms=[...new Set(words(query.slice(0,200)))].slice(0,12);let candidates=null;
  for(const term of terms){const matches=new Set();for(const [word,ids] of this.postings)if(word.startsWith(term))for(const i of ids)matches.add(i);candidates=candidates===null?matches:new Set([...candidates].filter(i=>matches.has(i)));if(!candidates.size)break}
  const source=candidates===null?this.entries:this.entries.filter((_,i)=>candidates.has(i));const result=source.filter(r=>{const a=answers[r.id]||"new";return (!academy||r.academy===academy)&&(!domain||r.domain===domain)&&(!stage||r.stage===stage)&&(!status||status===a)});const start=Math.max(0,Math.trunc(offset)||0),size=Math.min(200,Math.max(1,Math.trunc(limit)||100));return {total:result.length,rows:result.slice(start,start+size)}
 }
}
