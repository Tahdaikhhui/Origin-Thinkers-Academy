/* Structural audit only; never represents independent expert approval. */
import {hash} from "./catalog-core.mjs";
export function reviewAudit(entries,revision){
 const rows=[],seen=new Map(),counts={};
 for(const e of entries){
  const normalized=e.body.normalize("NFKC").toLowerCase().replace(/\s+/g," ").trim();
  const fingerprint=hash(normalized);
  if(seen.has(fingerprint))throw Error("Duplicate lesson explanation: "+seen.get(fingerprint)+" and "+e.id);
  seen.set(fingerprint,e.id);
  const words=normalized.split(/\s+/).length;
  const flags=[];if(e.kind==="lesson"&&words<35)flags.push("short-explanation");if(e.objective&&words<35)throw Error("New structured explanation too short: "+e.id);
  if(e.objective!==undefined&&(typeof e.objective!=="string"||!e.objective.trim()))throw Error("Invalid objective "+e.id);
  if(e.misconception!==undefined&&(typeof e.misconception!=="string"||!e.misconception.trim()))throw Error("Invalid misconception "+e.id);
  if(e.reference!==undefined){const u=new URL(e.reference);if(u.protocol!=="https:"||u.hostname!=="openstax.org")throw Error("Unapproved further reading "+e.id)}
  const key=e.academy+" / "+e.stage;counts[key]=(counts[key]||0)+1;
  rows.push({id:e.id,title:e.title,academy:e.academy,kind:e.kind,domain:e.domain,stage:e.stage,explanationWords:words,flags,contentHash:hash(JSON.stringify(e)),hasPracticeGuide:!!e.guide,hasObjective:!!e.objective,hasMisconception:!!e.misconception,furtherReading:e.reference||null,reviewStatus:e.reviewStatus});
 }
 return {schemaVersion:1,revision,method:"Automated structural checks; not independent educator review or proof of originality.",total:rows.length,independentlyReviewed:rows.filter(r=>r.reviewStatus==="reviewed").length,flaggedForDepth:rows.filter(r=>r.flags.length).length,withPracticeGuides:rows.filter(r=>r.hasPracticeGuide).length,withObjectives:rows.filter(r=>r.hasObjective).length,withMisconceptions:rows.filter(r=>r.hasMisconception).length,withFurtherReading:rows.filter(r=>r.furtherReading).length,counts,entries:rows};
}
