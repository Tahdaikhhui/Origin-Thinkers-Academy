"use client";
import {useId} from "react";
type Variant="academy"|"junior";
// One geometric primitive repeated around a single origin: the mark itself follows first principles.
const palettes={
 academy:{faces:[["#d5fbff","#4ccfe6","#1684b4"],["#c5cfff","#7188eb","#394fb8"],["#e7fff5","#6fd4c1","#148e9c"]],edge:["#13334f","#262b67","#124b56"],core:["#fff9e3","#f4cf7e","#bf873d"],shine:"#f3ffff",shadow:"#061528"},
 junior:{faces:[["#fff1a6","#ffc24d","#ef8b23"],["#ffd0df","#f4769e","#d84474"],["#c3f9f3","#43d6d1","#298ac6"]],edge:["#ba621e","#982c66","#17618e"],core:["#fff7dc","#e0c2ff","#9159d7"],shine:"#fffdf7",shadow:"#432e6d"}
};
export function OriginEmblem({variant="academy",className=""}:{variant?:Variant;className?:string}){
 const id=useId().replace(/[^a-zA-Z0-9_-]/g,""),p=palettes[variant],url=(name:string)=>"url(#"+id+"-"+name+")";
 return <svg className={"origin-emblem "+className} viewBox="0 0 160 160" aria-hidden="true" focusable="false" data-origin-variant={variant} data-origin-concept="first-principles" xmlns="http://www.w3.org/2000/svg">
 <defs>{p.faces.map((stops,i)=><linearGradient key={"face"+i} id={id+"-face"+i} x1="8%" y1="0%" x2="100%" y2="100%">{stops.map((s,j)=><stop key={j} offset={j/2} stopColor={s}/>)}</linearGradient>)}{p.faces.map((stops,i)=><linearGradient key={"fold"+i} id={id+"-fold"+i} x1="0%" y1="0%" x2="100%" y2="75%"><stop stopColor={stops[1]}/><stop offset="1" stopColor={p.edge[i]}/></linearGradient>)}<linearGradient id={id+"-core"} x1="0%" y1="0%" x2="100%" y2="100%">{p.core.map((s,i)=><stop key={i} offset={i/2} stopColor={s}/>)}</linearGradient><radialGradient id={id+"-aura"}><stop stopColor={p.core[1]} stopOpacity=".30"/><stop offset="1" stopColor={p.core[1]} stopOpacity="0"/></radialGradient></defs>
 <ellipse cx="80" cy="148" rx="51" ry="5" fill={p.shadow} opacity=".13"/>
 <circle cx="80" cy="80" r="40" fill={url("aura")}/>
 {/* Three identical folded units: observe, question, reconstruct. Together they form the open O. */}
 {[0,1,2].map(i=><g key={i} data-origin-unit={i} transform={"rotate("+i*120+" 80 80)"}>
  <path d="M84 12L139 44L139 106L116 93L116 58L84 39Z" fill={p.shadow} opacity=".22" transform="translate(2 5)"/>
  <path d="M84 12L139 44L139 106L116 93L116 58L84 39Z" fill={url("face"+i)} stroke={p.edge[i]} strokeWidth=".6" strokeLinejoin="round"/>
  <path d="M139 44L139 106L116 93L116 58Z" fill={url("fold"+i)}/>
  <path d="M84 12L139 44L116 58L84 39Z" fill={p.faces[i][0]} opacity=".45"/>
  <path d="M84 12L139 44L116 58L84 39" fill="none" stroke={p.shine} strokeWidth="1.25" opacity=".8" strokeLinejoin="round"/>
  <path d="M116 58L116 93L139 106" fill="none" stroke={p.shine} strokeWidth=".85" opacity=".35"/>
 </g>)}
 {/* Three construction lines connect the fundamental unit to the emerging whole. */}
 {[0,1,2].map(i=><path key={i} transform={"rotate("+i*120+" 80 80)"} d="M80 59V48" stroke={p.faces[i][1]} strokeWidth="1.7" strokeLinecap="round" opacity=".8"/>)}
 {/* The origin: a small three-faced solid, from which the larger geometry is derived. */}
 <g data-origin-core="true"><path d="M80 63L95 72V89L80 98L65 89V72Z" fill={p.shadow} opacity=".24" transform="translate(1 3)"/><path d="M80 60L96 69L80 78L64 69Z" fill={url("core")} stroke={p.shine} strokeWidth=".9"/><path d="M64 69L80 78V96L64 87Z" fill={p.core[1]}/><path d="M80 78L96 69V87L80 96Z" fill={p.core[2]}/><path d="M64 69L80 78L96 69M80 78V96" stroke={p.shine} strokeWidth="1.2" fill="none" opacity=".85"/><circle cx="80" cy="78" r="2.1" fill={p.shine}/></g>
 </svg>
}
export default function OriginBrand({variant="academy"}:{variant?:Variant}){
 return <span className={"origin-brand-lockup origin-brand-"+variant} data-origin-brand={variant}><OriginEmblem variant={variant}/><span className="origin-brand-type"><span className="origin-brand-title">ORIGIN</span><span className="origin-brand-sub">THINKERS</span><span className="origin-brand-division">{variant==="junior"?"JUNIOR ACADEMY":"ACADEMY"}</span></span></span>
}
