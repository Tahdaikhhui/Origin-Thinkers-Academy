import paths from "../../.generated/advanced-pathways.json";
import seminars from "./advanced-seminars.json";
import {models} from "./advanced-seminar-models";
import {dossiers} from "./advanced-dossiers";
import thinking from "./advanced-thinking.json";
import studies from "./research-apprenticeship.json";

export const schools=[
 {id:"reasoning",title:"School of Reasoning & Human Understanding",description:"Logic, moral judgment, intellectual agency and economic decisions.",tracks:["reason","human","economics"]},
 {id:"formal",title:"School of Mathematics, Computing & Systems",description:"Mathematical structures, algorithms, complex systems and models.",tracks:["quant","compute","systems"]},
 {id:"natural",title:"School of Natural & Earth Sciences",description:"Physical mechanisms, living systems and the planetary environment.",tracks:["physical","bio","earth"]},
 {id:"applied",title:"School of Discovery, Engineering & Research",description:"Experimental science, design verification and disciplined inquiry.",tracks:["science","build","research"]}
] as const;
export const stages=[
 {id:"Foundation",title:"01 · Foundations",description:"Establish concepts, notation and first principles."},
 {id:"Applied",title:"02 · Applied understanding",description:"Use concepts to solve problems, compare models and interpret evidence."},
 {id:"Research",title:"03 · Advanced inquiry",description:"Examine assumptions, evaluate limitations and undertake deeper investigations."}
] as const;
export const lessonOwners=new Map(paths.flatMap(d=>d.paths.flatMap(p=>p.lessons.map(l=>[l.id,d.track] as const))));
export type ResourceKind="chapters"|"models"|"investigations"|"capstones"|"thinking"|"research";
export const resourceKinds=[
 {id:"chapters",label:"Academic chapters",description:"Extended theory and worked academic reading."},
 {id:"models",label:"Interactive models",description:"Manipulate variables and verify bounded mathematical results."},
 {id:"investigations",label:"Evidence investigations",description:"Analyze fictional evidence and compare explained solutions."},
 {id:"capstones",label:"Interdisciplinary capstones",description:"Develop documented projects and evaluate design trade-offs."},
 {id:"thinking",label:"Intellectual development",description:"Reasoning, judgment and transfer challenges."},
 {id:"research",label:"Research apprenticeship",description:"Discipline-linked research protocols and notebooks."}
] as const;
export type AcademicResource={id:string;kind:ResourceKind;title:string;detail:string;anchor:string;tracks:string[];href?:string};
const ownership=(ids:string[])=>[...new Set(ids.map(id=>lessonOwners.get(id)).filter((v):v is string=>typeof v==="string"))];
export const academicResources:AcademicResource[]=[
 ...seminars.chapters.map(c=>({id:c.id,kind:"chapters" as const,title:c.title,detail:c.field,anchor:c.id,tracks:ownership([c.id])})),
 ...models.map(m=>({id:m.id,kind:"models" as const,title:m.title,detail:m.unit,anchor:m.id,tracks:ownership([m.id])})),
 ...dossiers.map(d=>({id:d.id,kind:"investigations" as const,title:d.title,detail:d.field,anchor:d.id,tracks:ownership([d.id])})),
 ...seminars.projects.map(p=>({id:p.id,kind:"capstones" as const,title:p.title,detail:p.fields,anchor:p.anchor,tracks:ownership([p.anchor,...p.links])})),
 ...thinking.map(m=>({id:m.lesson,kind:"thinking" as const,title:m.title,detail:m.skill,anchor:m.lesson,tracks:ownership([m.lesson])})),
 ...studies.map(s=>({id:s.id,kind:"research" as const,title:s.title,detail:"Research assignment",anchor:s.lesson,tracks:ownership([s.lesson]),href:"#advanced/research/"+encodeURIComponent(s.id)}))
];
export const domainResources=(track:string)=>academicResources.filter(r=>r.tracks.includes(track));
export const stageRank=(level:string)=>{const index=stages.findIndex(s=>s.id===level);return index<0?stages.length:index};
export type Domain=typeof paths[number];
export type Pathway=Domain["paths"][number];
export const orderedLessons=(domain:Domain)=>domain.paths.flatMap(p=>p.lessons.map(l=>({...l,pathId:p.id,pathTitle:p.title}))).sort((a,b)=>stageRank(a.level)-stageRank(b.level));
