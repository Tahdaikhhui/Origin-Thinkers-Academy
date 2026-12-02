"use client";
import {useId} from "react";
import paths from "../../.generated/advanced-pathways.json";
export const identities = {
 reason:{color:"#8cdbff",shape:"prism",symbol:"◇"},
 systems:{color:"#c1adff",shape:"network",symbol:"⌘"},
 quant:{color:"#ffd38c",shape:"function",symbol:"∑"},
 science:{color:"#a3f3c7",shape:"microscope",symbol:"⌕"},
 build:{color:"#ffab92",shape:"gear",symbol:"⚙"},
 human:{color:"#f4c7ee",shape:"balance",symbol:"⚖"},
 compute:{color:"#95baff",shape:"chip",symbol:"</>"},
 physical:{color:"#9ee9f1",shape:"atom",symbol:"◎"},
 bio:{color:"#aee69f",shape:"helix",symbol:"✳"},
 earth:{color:"#8ce2ce",shape:"globe",symbol:"⊕"},
 economics:{color:"#e9bf85",shape:"market",symbol:"↗"},
 research:{color:"#cbbcf9",shape:"archive",symbol:"▤"},
} as const;
type Track=keyof typeof identities;
const byDomain=new Map(paths.map(d=>[d.title,d.track]));
const byLesson=new Map(paths.flatMap(d=>d.paths.flatMap(p=>p.lessons.map(l=>[l.id,d.track] as const))));
export function disciplineTrack(domain?:string,lesson?:string):Track|undefined{const candidate=(lesson&&byLesson.get(lesson.replace(/^advanced:/,"")))||(domain&&(byDomain.get(domain)||domain));return candidate&&Object.prototype.hasOwnProperty.call(identities,candidate)?candidate as Track:undefined}
export function DisciplineMark({domain,lesson,large=false}:{domain?:string;lesson?:string;large?:boolean}){
 const uid=useId(),track=disciplineTrack(domain,lesson),id=track?identities[track]:undefined;
 const g=uid+"-light",f=uid+"-dark",p="url(#"+g+")",q="url(#"+f+")",color=id?.color||"#b5d9e9";
 const stroke={stroke:color,strokeWidth:1.7,strokeLinejoin:"round" as const,strokeLinecap:"round" as const};
 const key=id?.shape||"prism";
 return <span className={"discipline-mark"+(large?" discipline-mark-large":"")} data-discipline={track||"general"} aria-hidden="true"><svg viewBox="0 0 88 88" focusable="false" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id={g} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f9ffff"/><stop offset=".48" stopColor={color}/><stop offset="1" stopColor="#415778"/></linearGradient><linearGradient id={f} x1="0" y1="0" x2="1" y2="1"><stop stopColor={color}/><stop offset="1" stopColor="#17243b"/></linearGradient></defs><ellipse cx="44" cy="76" rx="28" ry="5" fill="#030916" opacity=".65"/><path d="M10 65 44 48 78 65 44 82Z" fill={q} opacity=".28"/><g {...stroke}>
 {key==="prism"&&<><path d="M44 9 73 44 44 74 15 44Z" fill={p}/><path d="M44 9V74L73 44Z" fill={q}/><path d="m15 44 29 9 29-9M44 9v44" fill="none" stroke="#e6f5ff"/></>}
 {key==="network"&&<><path d="M44 15 18 29 18 58 44 72 70 58 70 29 44 15 44 44 18 29M44 44 70 29M44 44 44 72M18 58 44 44 70 58" fill="none" strokeWidth="2.5"/>{[[44,15],[18,29],[18,58],[44,72],[70,58],[70,29],[44,44]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={i===6?9:5.7} fill={p}/>)}</>}
 {key==="function"&&<><path d="M13 66 33 13 74 21 54 74Z" fill={q}/><path d="M13 66 33 13 70 17 50 68Z" fill="#1b2a40"/><path d="M23 56 54 56M31 65 31 29M25 54Q37 54 43 34T63 24" fill="none" strokeWidth="2.4"/><path d="m63 24-5 1 2 5" fill="none"/></>}
 {key==="microscope"&&<><path d="M16 72 68 72 74 64 23 64Z" fill={p}/><path d="M55 64Q76 39 50 28L40 37Q59 44 45 64Z" fill={q}/><path d="m35 13 18 8-12 24-18-8z" fill={p}/><path d="m30 39 10 5-5 9-10-5zM30 55h31v5H30z" fill={q}/></>}
 {key==="gear"&&<><path d="m38 10 12 0 3 9 8 3 8-4 8 9-4 8 3 8 8 3v12l-9 3-3 8-8 1-7-5-8 3-3 8H34l-3-8-8-3-8 4-8-9 4-8-3-8-8-3V33l9-3 3-8 8-4 8 4 8-3Z" transform="translate(5 4) scale(.9)" fill={q}/><path d="m38 10 12 0 3 9 8 3 8-4 8 9-4 8 3 8 8 3v12l-9 3-3 8-8 1-7-5-8 3-3 8H34l-3-8-8-3-8 4-8-9 4-8-3-8-8-3V33l9-3 3-8 8-4 8 4 8-3Z" transform="translate(2 0) scale(.9)" fill={p}/><circle cx="39" cy="38" r="12" fill="#14243a"/><circle cx="39" cy="38" r="6" fill={q}/></>}
 {key==="balance"&&<><path d="M24 73 64 73 70 67 30 67Z" fill={p}/><path d="M41 67V18L47 15V67Z" fill={q}/><circle cx="44" cy="17" r="5" fill={p}/><path d="M13 29 44 23 75 29M18 29 8 52h23L18 29M70 29 58 52h24L70 29" fill="none" strokeWidth="2.4"/><path d="M8 52Q19 69 31 52ZM58 52Q70 69 82 52Z" fill={p}/></>}
 {key==="chip"&&<><path d="m15 25 31-16 29 16v34L44 76 15 59Z" fill={q}/><path d="m15 25 29 15 31-15-29-16Z" fill={p}/><path d="M44 40V76L75 59V25" fill={q}/><path d="m25 29 19-10 20 10-20 10Z" fill="#172941"/>{[0,1,2].map(i=><path key={i} d={"M"+(17+i*8)+" "+(40+i*4)+"l-7 4m"+(40-i*2)+" "+(9-i*8)+" 7-4"} fill="none" strokeWidth="3"/>)}<path d="m38 25-5 4 5 3m12-7 5 4-5 3" fill="none" stroke="#dcecff" strokeWidth="2"/></>}
 {key==="atom"&&<><ellipse cx="44" cy="42" rx="33" ry="13" fill="none" transform="rotate(30 44 42)"/><ellipse cx="44" cy="42" rx="33" ry="13" fill="none" transform="rotate(-30 44 42)"/><ellipse cx="44" cy="42" rx="33" ry="13" fill="none" transform="rotate(90 44 42)"/><circle cx="44" cy="42" r="11" fill={p}/><circle cx="68" cy="58" r="4.5" fill={p}/><circle cx="20" cy="57" r="4.5" fill={p}/><circle cx="44" cy="9" r="4.5" fill={p}/></>}
 {key==="helix"&&<><path d="M25 11C72 20 70 36 44 44S15 65 63 75M63 11C16 20 18 36 44 44S73 65 25 75" fill="none" strokeWidth="5"/><path d="M31 14 57 14M29 23 59 23M30 33 58 33M34 51 54 51M28 61 60 61M31 70 57 70" strokeWidth="2.7" stroke="#f0ffe5"/><circle cx="44" cy="44" r="4" fill={p}/></>}
 {key==="globe"&&<><circle cx="44" cy="42" r="30" fill={q}/><ellipse cx="44" cy="42" rx="14" ry="30" fill="none"/><path d="M14 42H74M20 25Q44 36 68 25M20 59Q44 48 68 59M44 12V72" fill="none"/><path d="m29 21 13 3 4 10-9 9-8-5-6-10zM52 44l12-3 5 8-10 11-3 8-7-5 1-10z" fill={p}/></>}
 {key==="market"&&<><path d="M12 66 37 78 77 58 52 47Z" fill={q}/>{[[20,48,19],[34,36,31],[48,21,46]].map(([x,y,h],i)=><g key={i}><path d={`M${x} ${y}l9 -5 10 5-9 5Z`} fill={p}/><path d={`M${x} ${y}l10 5v${h}l-10 -5Z`} fill={q}/><path d={`M${x+10} ${y+5}l9 -5v${h}l-9 5Z`} fill={p}/></g>)}<path d="m14 36 18-13 11 3 24-17m-9 0h9v9" stroke="#fff1c5" strokeWidth="2.5" fill="none"/></>}
 {key==="archive"&&<><path d="M12 20 44 30 76 20V65L44 77 12 65Z" fill={q}/><path d="M12 16 44 27 76 16V60L44 72 12 60Z" fill={p}/><path d="M44 27V72M20 27 36 33M20 36 36 42M20 45 36 51M52 33 68 27M52 42 68 36M52 51 68 45" stroke="#233750" strokeWidth="2.3" fill="none"/></>}
 </g></svg></span>
}
