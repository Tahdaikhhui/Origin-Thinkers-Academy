"use client";
import type {Academy} from "../catalog/types";
import type {LearningRecords} from "../catalog/progress";
const paths={
 junior:[
 {stage:"Genesis",mark:"Aa",title:"Start with the essentials",desc:"Recognize letters, sounds and numbers. Build confidence with small activities."},
 {stage:"Discovery",mark:"✳",title:"Explore the everyday world",desc:"Notice patterns, ask questions and make simple observations."},
 {stage:"Explorer",mark:"↗",title:"Connect ideas",desc:"Compare, measure, explain and investigate using guided examples."},
 {stage:"Architect",mark:"◇",title:"Build and explain",desc:"Design solutions, test ideas and describe what you learned."}],
 advanced:[
 {stage:"Foundation",mark:"01",title:"Establish the foundations",desc:"Define concepts, examine assumptions, learn quantitative tools and test basic reasoning."},
 {stage:"Applied",mark:"02",title:"Apply and investigate",desc:"Work through models, solve unfamiliar problems and evaluate evidence and limitations."}]
};
export default function LearningPath({academy,stages,records,onStage,onLesson}:{academy:Academy;stages:string[];records:LearningRecords;onStage:(s:string)=>void;onLesson:(id:string)=>void}){
 const junior=academy==="junior",recent=Object.entries(records.checks).filter(([id])=>id.startsWith(academy+":")).sort((a,b)=>b[1].updatedAt-a[1].updatedAt)[0];
 const known=paths[academy].filter(p=>stages.includes(p.stage));
 const remaining=stages.filter(s=>!known.some(p=>p.stage===s));
 return <section className="learning-path"><div className="path-heading"><div><p className="eyebrow">{junior?"YOUR DISCOVERY TRAIL":"RECOMMENDED STUDY SEQUENCE"}</p><h2>{junior?"Your learning adventure":"Your academic pathway"}</h2><p>{junior?"Begin with small discoveries, then build bigger ideas.":"Establish the theory before applying it to practical investigations."} All stages remain open.</p></div>{recent&&<button onClick={()=>onLesson(recent[0])}>Revisit last checked lesson →</button>}</div><div className="path-grid">{[...known,...remaining.map(stage=>({stage,mark:"→",title:stage,desc:"Explore lessons in this stage."}))].map((p,i)=><article key={p.stage} className="path-card"><div className="path-mark" aria-hidden="true">{p.mark}</div><p className="eyebrow">STEP {i+1} · {p.stage}</p><h3>{p.title}</h3><p>{p.desc}</p><button onClick={()=>onStage(p.stage)}>Explore {p.stage} →</button></article>)}</div>{stages.length===0&&<p>Preparing your learning pathway…</p>}</section>
}
