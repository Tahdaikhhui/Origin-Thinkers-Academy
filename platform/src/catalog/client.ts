import type {CatalogManifest,LessonContent} from "./types";
export const base=process.env.NEXT_PUBLIC_BASE_PATH||"";
export const catalogURL=base+"/catalog/";
export async function manifest():Promise<CatalogManifest>{const r=await fetch(catalogURL+"manifest.json");if(!r.ok)throw Error("Learning catalog unavailable");return r.json()}
const cache=new Map<string,LessonContent[]>();
export async function lesson(m:CatalogManifest,id:string,contentPath?:string):Promise<LessonContent>{const academy=id.split(":")[0];for(const c of m.chunks.filter(c=>c.academy===academy&&(!contentPath||c.content===contentPath))){let list=cache.get(c.content);if(!list){const r=await fetch(catalogURL+c.content);if(!r.ok)throw Error("Lesson content unavailable");list=await r.json() as LessonContent[];cache.set(c.content,list);if(cache.size>4)cache.delete(cache.keys().next().value!)}const item=list.find(l=>l.id===id);if(item)return item}throw Error("Lesson not found")}
