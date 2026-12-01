"use client";
import {useEffect,useState} from "react";
import {speakLesson,stopLessonAudio} from "./VoiceStudio";
import raw from "./structured-demonstrations.json";
type Frame={text:string;groups:string[]};
type Model={kind:"frames";frames:Frame[]}|{kind:"count";items:string[];symbol:boolean};
const models=raw as unknown as Record<string,Model>;
const words=["nothing","one","two","three","four","five","six","seven","eight","nine","ten"];
export function Picture({value}:{value:string}){
 const v=value.trim(),common={viewBox:"0 0 88 88",className:"concrete-picture","aria-hidden":true as const};
 if(v==="🍎")return <svg {...common}><ellipse cx="44" cy="78" rx="29" ry="5" fill="#294c3a" opacity=".15"/><path d="M44 23C19 9 8 34 18 59C26 80 39 76 44 70C53 77 67 76 75 55C83 32 68 10 44 23Z" fill="#c84945" stroke="#943c38" strokeWidth="2"/><path d="M44 24Q43 11 51 5" fill="none" stroke="#76513b" strokeWidth="5" strokeLinecap="round"/><path d="M50 17Q62 2 76 11Q66 25 50 17Z" fill="#5e9d60"/><path d="M28 29Q18 38 25 50" fill="none" stroke="#f49f91" strokeWidth="6" strokeLinecap="round"/></svg>;
 if(v==="⚽")return <svg {...common}><ellipse cx="44" cy="79" rx="30" ry="5" fill="#25473c" opacity=".15"/><circle cx="44" cy="42" r="34" fill="#f6f8ee" stroke="#53636b" strokeWidth="2"/><path d="M44 26L59 37L53 54H35L29 37Z M13 26L24 13L34 20L29 37L16 40Z M75 26L65 13L54 20L59 37L73 40Z M35 54L25 64L30 73L44 76L44 62Z M53 54L63 64L58 73L44 76L44 62Z" fill="#344957"/><path d="M20 19Q31 10 42 11" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round"/></svg>;
 if(v==="🧺"||v==="▱")return <svg {...common}><ellipse cx="44" cy="78" rx="30" ry="5" fill="#294c3a" opacity=".13"/><path d="M18 34Q18 4 44 6Q70 4 70 34" stroke="#8c663b" strokeWidth="7" fill="none"/><path d="M9 34H79L68 72H20Z" fill="#c8934e" stroke="#8c663b" strokeWidth="2"/><path d="M16 45H73M19 56H70M22 66H67M30 35L34 72M44 35V72M58 35L54 72" stroke="#e7b97a" strokeWidth="3"/><ellipse cx="44" cy="34" rx="35" ry="8" fill="#795533"/><ellipse cx="44" cy="32" rx="29" ry="4" fill="#b78a54"/></svg>;
 if(v==="🍃")return <svg {...common}><ellipse cx="44" cy="77" rx="28" ry="5" fill="#294c3a" opacity=".13"/><path d="M17 67Q5 20 73 9Q84 61 36 73Z" fill="#6da76b" stroke="#3d704c" strokeWidth="2"/><path d="M14 78Q38 43 67 17M31 54L21 35M45 39L61 46" stroke="#3d704c" strokeWidth="3" fill="none" strokeLinecap="round"/></svg>;
 if(v==="●"||v==="○"||v==="◯")return <svg {...common}><ellipse cx="44" cy="79" rx="27" ry="5" fill="#294c3a" opacity=".13"/><circle cx="44" cy="42" r="31" fill={v==="●"?"#6a9b90":"#f6faf3"} stroke="#416c61" strokeWidth="3"/>{v==="●"&&<ellipse cx="33" cy="29" rx="10" ry="6" fill="#b4d7c6"/>}</svg>;
 return <span className="concrete-symbol" aria-hidden="true">{v}</span>
}
export const objectPattern=/^(?:🍎|⚽|🧺|▱|🍃|●|○|◯)$/u;
export function ModelGroup({value}:{value:string}){if(value==="🧺 🍎")return <div className="concrete-basket-full" aria-label="Basket containing an apple"><Picture value="🧺"/><Picture value="🍎"/></div>;const pieces=value.trim().split(/\s+/);if(pieces.every(x=>objectPattern.test(x)))return <div className="concrete-group" aria-label={value}>{pieces.map((v,i)=><Picture key={i} value={v}/>)}</div>;return <div className="concrete-group concrete-words">{value}</div>}
export default function ConcreteStudio({id,onReady}:{id:string;onReady:()=>void}){
 const m=models[id], [step,setStep]=useState(0),[heard,setHeard]=useState(""),[done,setDone]=useState(false);
 useEffect(()=>()=>stopLessonAudio(),[]);
 if(!m)return null;
 const max=m.kind==="count"?m.items.length+(m.symbol?1:0):m.frames.length;
 function advance(){if(done)return;if(step<max){const n=step+1;setStep(n);if(m.kind==="count"){const say=n>m.items.length?"This written numeral is "+(m.items.length===0?"zero":words[m.items.length]):words[n];speakLesson(say,setHeard)}else speakLesson(m.frames[n-1].text,setHeard);if(n===max){setDone(true);onReady()}}else{setDone(true);onReady()}}
 const current=m.kind==="frames"&&step>0?m.frames[step-1]:null;
 const moved=m.kind==="count"?Math.min(step,m.items.length):0;
 return <section className="concrete-studio"><p className="eyebrow">WATCH ME FIRST</p><h3>{m.kind==="count"?"Move and count together":"See how it works"}</h3>
 {m.kind==="count"?<><div className="concrete-count-board"><div><p>Waiting here</p><div className="concrete-group">{m.items.length===0&&<span className="concrete-empty">Empty</span>}{m.items.slice(moved).map((v,i)=><Picture key={i+moved} value={v}/>)}</div></div><div><p>Already counted</p><div className="concrete-group">{m.items.slice(0,moved).map((v,i)=><Picture key={i} value={v}/>)}</div></div></div><p className="concrete-narration" aria-live="polite">{moved===0?"Start with the objects.":moved===m.items.length?"That is "+words[moved]+" altogether.":words[moved]}</p>{m.symbol&&step>m.items.length&&<div className="concrete-numeral" aria-label={"Written numeral "+m.items.length}>{m.items.length}</div>}</>:<>{current?<><div className="concrete-scene" data-lesson={id} data-step={step}>{current.groups.filter(Boolean).map((v,i)=><ModelGroup key={i} value={v}/>)}</div><p className="concrete-narration" aria-live="polite">{current.text}</p><button onClick={()=>speakLesson(current.text,setHeard)}>Hear this example</button></>:<p>See the example one little move at a time.</p>}</>}
 <div className="trail-actions"><button className="primary" disabled={done} onClick={advance}>{done?"Example complete ✓":m.kind==="count"&&step<m.items.length?"Move the next object":m.kind==="count"?"Show the written numeral":"Show me the next part"}</button>{done&&<button onClick={()=>{setStep(0);setDone(false);setHeard("")}}>Watch again</button>}</div>{heard&&<p className="muted">{heard}</p>}<button onClick={()=>{stopLessonAudio();setHeard("Stopped.")}}>Stop example audio</button><p className="muted">Watch with a grown-up if the voice is not available.</p></section>
}
