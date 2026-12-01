"use client";
import {useId} from "react";
type Variant="academy"|"junior";
export function OriginEmblem({variant="academy",className=""}:{variant?:Variant;className?:string}){
 const id=useId().replace(/[^a-zA-Z0-9_-]/g,""),junior=variant==="junior";
 const c=junior?{rim:["#fff0bd","#ff9f5b","#d84b68"],orbit:["#35e1d2","#469aff","#ef6889"],page:["#fffdf2","#ffddac","#ec9b72"],base:["#8c58d9","#5239a2"],step:["#ffe385","#ffab3e","#d76b27"],star:["#fff9cd","#ffce52","#e78429"],shadow:"#6f3158",line:"#fff5df"}:{rim:["#b8fcff","#429dbe","#245172"],orbit:["#b5f6f1","#37b4c8","#344d96"],page:["#ffffff","#c4e5ee","#779cae"],base:["#3d79b2","#173b5a"],step:["#b8faff","#45c4d3","#25678c"],star:["#fffce5","#e9cc7a","#bb863e"],shadow:"#14263e",line:"#e3ffff"};
 const fill=(name:string)=>"url(#"+id+"-"+name+")";
 const defs=[["rim",c.rim],["orbit",c.orbit],["page",c.page],["base",c.base],["step",c.step],["star",c.star]] as const;
 return <svg className={"origin-emblem "+className} viewBox="0 0 160 160" aria-hidden="true" focusable="false" data-origin-variant={variant} xmlns="http://www.w3.org/2000/svg">
 <defs>{defs.map(([name,stops])=><linearGradient key={name} id={id+"-"+name} x1="0%" y1="0%" x2="100%" y2="100%">{stops.map((s,i)=><stop key={i} offset={i/(stops.length-1)} stopColor={s}/>)}</linearGradient>)}<linearGradient id={id+"-ink"} x1="0" y1="0" x2="0" y2="1"><stop stopColor={c.shadow}/><stop offset="1" stopColor={c.shadow} stopOpacity=".25"/></linearGradient></defs>
 <ellipse cx="80" cy="145" rx="55" ry="8" fill={c.shadow} opacity=".16"/>
 {/* A single open orbit represents the ongoing journey of inquiry. */}
 <path d="M126 37C103 13 57 18 31 46C5 74 16 117 48 134C78 151 126 133 143 99" stroke={c.shadow} strokeWidth="13" fill="none" strokeLinecap="round" opacity=".55" transform="translate(0 4)"/>
 <path d="M126 37C103 13 57 18 31 46C5 74 16 117 48 134C78 151 126 133 143 99" stroke={fill("orbit")} strokeWidth="12" fill="none" strokeLinecap="round"/>
 <path d="M122 32C99 12 58 21 35 46C17 65 15 91 25 109" stroke={c.line} strokeWidth="2" strokeLinecap="round" fill="none" opacity=".75"/>
 {/* Three rising facets connect the open book with the spark. */}
 <path d="M49 94V78L67 67V94M67 94V59L85 48V94M85 94V37L103 26L103 94Z" fill={c.shadow} opacity=".28" transform="translate(4 3)"/>
 <path d="M47 93V78L64 68V96Z" fill={fill("rim")}/><path d="M64 68L70 72V97L64 96Z" fill={c.shadow} opacity=".48"/>
 <path d="M65 96V60L82 50V98Z" fill={fill("orbit")}/><path d="M82 50L88 54V98H82Z" fill={c.shadow} opacity=".4"/>
 <path d="M83 98V42L100 32L100 99Z" fill={fill("step")}/><path d="M100 32L107 37V99L100 99Z" fill={c.shadow} opacity=".45"/>
 <path d="M47 78L64 68M65 60L82 50M83 42L100 32" stroke={c.line} strokeWidth="1.8" strokeLinecap="round" fill="none"/>
 {/* The curved book leaves share the geometry in both variants. */}
 <path d="M80 132C59 121 35 123 15 129L27 99C47 92 66 99 80 112C94 99 113 92 133 99L145 129C125 123 101 121 80 132Z" fill={c.shadow} opacity=".32" transform="translate(0 5)"/>
 <path d="M80 132C59 121 35 123 15 129L27 99C47 92 66 99 80 112C94 99 113 92 133 99L145 129C125 123 101 121 80 132Z" fill={fill("base")} stroke={c.shadow} strokeWidth="1.5" strokeLinejoin="round"/>
 <path d="M80 126C59 111 39 112 22 118L33 89C53 84 69 93 80 106C91 93 107 84 127 89L138 118C121 112 101 111 80 126Z" fill={fill("page")} stroke={c.rim[1]} strokeWidth="1.2" strokeLinejoin="round"/>
 <path d="M80 106V126M35 95C53 91 66 98 75 107M125 95C107 91 94 98 85 107" stroke={c.shadow} strokeWidth="1.4" opacity=".37" fill="none" strokeLinecap="round"/>
 <path d="M33 89C53 84 69 93 80 106C91 93 107 84 127 89" stroke={c.line} strokeWidth="2.5" fill="none" strokeLinecap="round"/>
 {/* Four-point spark: curiosity and a new idea. */}
 <path d="M112 7C115 20 119 24 132 27C119 30 115 34 112 47C109 34 105 30 92 27C105 24 109 20 112 7Z" fill={c.shadow} opacity=".25" transform="translate(1 3)"/>
 <path d="M112 7C115 20 119 24 132 27C119 30 115 34 112 47C109 34 105 30 92 27C105 24 109 20 112 7Z" fill={fill("star")} stroke={c.star[2]} strokeWidth="1" strokeLinejoin="round"/>
 <path d="M112 13V41M98 27H126" stroke="#fffef0" strokeWidth="1.5" strokeLinecap="round" opacity=".9"/>
 <circle cx="139" cy="65" r="4" fill={fill("star")}/><circle cx="21" cy="52" r="2.5" fill={fill("rim")}/>
 </svg>
}
export default function OriginBrand({variant="academy"}:{variant?:Variant}){
 const isJunior=variant==="junior";
 return <span className={"origin-brand-lockup origin-brand-"+variant} data-origin-brand={variant}><OriginEmblem variant={variant}/><span className="origin-brand-type"><span className="origin-brand-title">ORIGIN</span><span className="origin-brand-sub">THINKERS</span><span className="origin-brand-division">{isJunior?"JUNIOR ACADEMY":"ACADEMY"}</span></span></span>
}
