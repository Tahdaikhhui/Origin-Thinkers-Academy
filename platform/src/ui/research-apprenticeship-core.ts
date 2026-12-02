// Separate learner-owned research drafts; never changes existing lesson progress.
export const researchStorageKey="origin-research-apprenticeship-v1";
export const fieldNames=["Protocol and prediction","Calculations and observations","Independent verification","Interpretation and conclusion","Limitations and ethics"] as const;
export type Draft={responses:string[];checks:boolean[]};
export type Drafts=Record<string,Draft>;
export const blankDraft=():Draft=>({responses:Array(5).fill(""),checks:Array(3).fill(false)});
export function sanitizeDraft(value:unknown):Draft|null{if(!value||typeof value!=="object")return null;const d=value as Partial<Draft>;if(!Array.isArray(d.responses)||d.responses.length!==5||!d.responses.every(v=>typeof v==="string"&&v.length<=3000)||!Array.isArray(d.checks)||d.checks.length!==3||!d.checks.every(v=>typeof v==="boolean"))return null;return {responses:[...d.responses],checks:[...d.checks]}}
export function sanitizeDrafts(value:unknown,ids:string[]):Drafts{const out:Drafts={};if(!value||typeof value!=="object"||Array.isArray(value))return out;for(const id of ids){const d=sanitizeDraft((value as Record<string,unknown>)[id]);if(d)out[id]=d}return out}
export function draftProgress(d:Draft){const written=d.responses.filter(v=>v.trim()).length,reviewed=d.checks.filter(Boolean).length;return {written,reviewed,ready:written===5&&reviewed===3}}
