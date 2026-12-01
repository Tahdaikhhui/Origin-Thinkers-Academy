"use client";
import {useState} from "react";
import {dossiers} from "./advanced-dossiers";
import "./advanced-dossier.css";
type Dossier=(typeof dossiers)[number];
export function DossierDirectory({onOpen}:{onOpen:(id:string)=>void}){
 return <section className="dossier-directory panel" aria-labelledby="dossier-directory-title"><p className="eyebrow">EVIDENCE · REASONING · APPLICATION</p><h2 id="dossier-directory-title">The Inquiry Collection</h2><p>Twelve extended investigations across the disciplines. Work from a fictional evidence set, develop your reasoning and compare it with an explained solution.</p><div className="dossier-grid">{dossiers.map((d,i)=><button type="button" key={d.id} onClick={()=>onOpen("advanced:"+d.id)}><small>{String(i+1).padStart(2,"0")} / {d.field}</small><strong>{d.title}</strong><span>Open linked investigation →</span></button>)}</div></section>;
}
export function DossierPractice({lesson,onAdd}:{lesson:string;onAdd:(note:string)=>boolean}){
 const d=dossiers.find(x=>x.id===lesson);return d?<Investigation key={d.id} d={d} onAdd={onAdd}/>:null;
}
function Investigation({d,onAdd}:{d:Dossier;onAdd:(note:string)=>boolean}){
 const [answers,setAnswers]=useState<string[]>(["","",""]),[show,setShow]=useState(false),[saved,setSaved]=useState(false),[status,setStatus]=useState("");
 const attempted=answers.filter(a=>a.trim()).length;
 return <section className="advanced-dossier" aria-label="Extended investigation"><p className="eyebrow">INQUIRY COLLECTION / {d.field}</p><h3>{d.title}</h3><p className="dossier-scene">{d.scene}</p><h4>Evidence dossier</h4><ul className="dossier-evidence">{d.evidence.map(e=><li key={e}>{e}</li>)}</ul><p className="muted">{d.limit}</p><h4>Build your investigation</h4><p>Record your reasoning before comparing with the worked solution. Open-ended work is not automatically graded.</p><p role="status">{attempted} of 3 responses drafted</p>{d.tasks.map((task,i)=><div key={i} className="dossier-task"><label className="field"><strong>{i+1}. {task}</strong><textarea rows={3} maxLength={900} value={answers[i]} onChange={e=>{setAnswers(a=>a.map((v,j)=>j===i?e.target.value:v));setSaved(false);setStatus("")}} placeholder="Show your reasoning, not only the result."/></label></div>)}<div className="as-actions"><button type="button" aria-expanded={show} onClick={()=>setShow(x=>!x)}>{show?"Hide worked solution":"Compare with worked solution"}</button><button type="button" disabled={!attempted||saved} onClick={()=>{const note="Inquiry: "+d.title+"\n"+answers.map((a,i)=>a.trim()?String(i+1)+". "+a.trim():"").filter(Boolean).join("\n");const ok=onAdd(note);setSaved(ok);setStatus(ok?"Added to lesson notes.":"Notes are full. Export or shorten existing notes first.")}}>{saved?"Inquiry saved to notes":"Save inquiry responses to notes"}</button></div><p role="status" className="muted">{status}</p>{show&&<div className="dossier-solution"><h4>Worked reasoning</h4><ol>{d.solution.map(s=><li key={s}>{s}</li>)}</ol><p><strong>Review:</strong> Identify one assumption or limitation in your own response.</p></div>}<div className="dossier-transfer"><h4>Transfer the idea</h4><p>{d.transfer}</p></div></section>;
}
