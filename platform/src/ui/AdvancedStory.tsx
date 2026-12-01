"use client";
import {useState} from "react";
import type {LessonContent} from "../catalog/types";
import {base} from "../catalog/client";
import "./advanced-story.css";

const methods:Record<string,{name:string;prompt:string;criteria:string}>={
 reason:{name:"Argument workshop",prompt:"State a claim, its premises, the inference, and a counterexample or competing explanation. Revise the claim after considering the case.",criteria:"Can another reader identify exactly what the premises support?"},
 systems:{name:"System mapping",prompt:"Name the system boundary, key stocks or actors, connections and changing conditions. Draw a small map or describe the links, and identify a leverage point.",criteria:"Does the map explain what changes and what remains outside the model?"},
 quant:{name:"Mathematical reasoning",prompt:"Define quantities and units. Write the relationship, show the intermediate calculations, and check the answer against a boundary case or alternative method.",criteria:"Are the operations, units and assumptions consistent?"},
 science:{name:"Experimental reasoning",prompt:"Separate the hypothesis from observations. Identify variables, controls, predicted results and a possible alternative explanation.",criteria:"Would the proposed comparison distinguish the competing explanations?"},
 build:{name:"Design review",prompt:"State a measurable requirement. Propose a design, identify a failure mode, and write an acceptance test with a passing criterion.",criteria:"Can someone else reproduce the test and decide if the requirement was met?"},
 human:{name:"Socratic inquiry",prompt:"Write two defensible positions. Identify the values, evidence and affected parties behind each; explain what could change your judgment.",criteria:"Have you represented the alternative fairly rather than merely dismissed it?"},
 compute:{name:"Algorithmic investigation",prompt:"Specify inputs and expected output. Trace a small example, test an edge case, and explain the computational assumptions.",criteria:"Is the procedure explicit enough for someone else to execute and inspect?"},
 physical:{name:"Physical model",prompt:"Sketch or describe the physical system. Name the quantities, governing relationship, assumptions and a condition under which the model fails.",criteria:"Does your explanation distinguish the ideal model from a real observation?"},
 bio:{name:"Biological explanation",prompt:"Identify the biological scale, mechanism and evidence. Separate a population or sample observation from a claim about every individual.",criteria:"Does the evidence support the proposed mechanism, and what alternative remains?"},
 earth:{name:"Environmental accounting",prompt:"Set a spatial and temporal boundary. Record flows, stocks or observations with units; identify missing information and potential trade-offs.",criteria:"Are comparisons made using equivalent boundaries and time periods?"},
 economics:{name:"Decision analysis",prompt:"Identify feasible alternatives, constraints, costs and incentives. Compare consequences under stated assumptions and vary one uncertain input.",criteria:"Does the conclusion survive a plausible change in assumptions?"},
 research:{name:"Research notebook",prompt:"State the research question, evidence source, procedure, uncertainty and limits. Distinguish what was planned from what was discovered later.",criteria:"Could another investigator inspect the evidence and reproduce the stated procedure?"}
};
const labIds:Record<string,string>={"bayesian-updating":"Bayesian posterior","discrete-stability":"Feedback stability","integral-accumulation":"Accumulation from rate","chemical-equilibrium":"Equilibrium composition","reliability-series-parallel":"Redundant component reliability","water-mass-transport":"Watershed mass transport"};
export function StoryOpening({item,track,onAdd}:{item:LessonContent;track:string;onAdd:(note:string)=>void}){
 const [prediction,setPrediction]=useState(""),[revealed,setRevealed]=useState(false),[saved,setSaved]=useState(false);const story=item.story;if(!story)return null;const method=methods[track];
 return <section className="advanced-story" aria-label="Narrative case">
 <header className="as-header"><span className="as-kicker">THE ART OF INQUIRY · CASE FILE</span><h2>Enter the problem</h2><p>Fictional scenario grounded in the concept. Predict first; compare your reasoning afterward.</p></header>
 <div className="as-case"><span className="as-label">THE SCENE</span><p>{story.scene}</p></div>
 <div className="as-question"><span className="as-label">THE DECISION</span><h3>{story.prompt}</h3><label className="field">Your prediction or reasoning<textarea rows={3} maxLength={1800} value={prediction} onChange={e=>{setPrediction(e.target.value);setSaved(false)}} placeholder="Make an attempt before reading the explanation…"/></label>
 <div className="as-actions"><button type="button" aria-expanded={revealed} aria-controls="story-reasoning" onClick={()=>setRevealed(x=>!x)}>{revealed?"Hide the reasoning":"Reveal the reasoning"}</button><button type="button" disabled={!prediction.trim()||saved} onClick={()=>{onAdd("Case prediction: "+prediction.trim());setSaved(true)}}>{saved?"Added to notes":"Add prediction to my notes"}</button></div>
 {revealed&&<div id="story-reasoning" className="as-reveal"><h3>Reason through the case</h3><p>{story.reveal}</p><p>Compare this explanation with your initial idea. Identify the assumption or evidence that mattered most.</p></div>}
 </div>{method&&<p className="as-method-tag">Approach: {method.name}</p>}
 </section>
}
export function StoryPractice({item,track,onAdd}:{item:LessonContent;track:string;onAdd:(note:string)=>void}){
 const [reflection,setReflection]=useState(""),[saved,setSaved]=useState(false),[recall,setRecall]=useState(false);const method=methods[track];if(!item.story||!method)return null;return <section className="advanced-method"><p className="as-kicker">FROM UNDERSTANDING TO PRACTICE</p><h3>{method.name}</h3><p>{method.prompt}</p><p><strong>Review your work:</strong> {method.criteria}</p>{labIds[item.legacyId]&&<p><a className="button" href={base+"/studio/index.html?scope=advanced#labs"}>Open Applied Labs · {labIds[item.legacyId]} ↗</a></p>}
 <div className="as-recall"><h4>Recall without looking</h4><p>Explain the opening case and its key principle in your own words before checking the explanation again.</p><label className="field">My explanation<textarea rows={4} maxLength={2000} value={reflection} onChange={e=>{setReflection(e.target.value);setSaved(false)}} placeholder="Explain the mechanism, evidence and limitation…"/></label><div className="as-actions"><button type="button" aria-expanded={recall} onClick={()=>setRecall(x=>!x)}>{recall?"Hide comparison":"Compare with the case explanation"}</button><button type="button" disabled={!reflection.trim()||saved} onClick={()=>{onAdd("Recall / transfer: "+reflection.trim());setSaved(true)}}>{saved?"Added to notes":"Add explanation to my notes"}</button></div>{recall&&<p className="as-reveal">{item.story.reveal}</p>}<p className="muted">Compare and revise; written reasoning is not automatically graded.</p></div></section>
}
