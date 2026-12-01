"use client";
import {useId} from "react";
type Variant="academy"|"junior";
// Origin and inquiry: a sculptural O/Q with a faceted seed, no embedded wordmark.
const palettes={
 academy:{front:["#effcff","#8de4f1","#468ad2","#6767d7","#263d78"],inner:["#182c5a","#4d8bb1","#a8eff2"],side:["#364c9c","#142442","#0b1831"],seed:["#fffde6","#ffdc86","#cb8d3d"],highlight:"#f4ffff",shadow:"#0a142c"},
 junior:{front:["#fff5b9","#ffc965","#fa8c74","#df65b9","#7752cc"],inner:["#7740a5","#ad75d2","#ffd6bc"],side:["#b54f95","#693a99","#432b78"],seed:["#e5fffa","#62e4d6","#219cbd"],highlight:"#fffdf3",shadow:"#63396b"}
};
// A custom O with a diagonal inquiry prism at its lower-right edge.
// The seed at the centre and the prism are aligned along the same diagonal.
const contour="M80 12 C119 12 146 40 146 78 C146 117 118 144 80 144 C41 144 14 117 14 78 C14 40 41 12 80 12Z M80 40 C58 40 43 56 43 78 C43 100 58 116 80 116 C102 116 117 100 117 78 C117 56 102 40 80 40Z";
const prism="M91 93L104 85L149 130L139 145L124 137Z";
export function OriginEmblem({variant="academy",className=""}:{variant?:Variant;className?:string}){
 const id=useId().replace(/[^a-zA-Z0-9_-]/g,""),p=palettes[variant],url=(name:string)=>"url(#"+id+"-"+name+")";
 const defs=[["front",p.front],["inner",p.inner],["side",p.side],["seed",p.seed]] as const;
 return <svg className={"origin-emblem "+className} viewBox="0 0 160 160" aria-hidden="true" focusable="false" data-origin-variant={variant} data-origin-concept="origin-oq" xmlns="http://www.w3.org/2000/svg">
 <defs>{defs.map(([name,colors])=><linearGradient key={name} id={id+"-"+name} x1="5%" y1="0%" x2="90%" y2="100%">{colors.map((c,i)=><stop key={i} offset={i/(colors.length-1)} stopColor={c}/>)}</linearGradient>)}<linearGradient id={id+"-light"} x1="0%" y1="0%" x2="100%" y2="100%"><stop stopColor={p.highlight} stopOpacity=".9"/><stop offset="1" stopColor={p.highlight} stopOpacity=".12"/></linearGradient><linearGradient id={id+"-bevel"} x1="100%" y1="0%" x2="0%" y2="100%"><stop stopColor={p.highlight} stopOpacity=".8"/><stop offset="1" stopColor={p.highlight} stopOpacity=".08"/></linearGradient><radialGradient id={id+"-glint"} cx="32%" cy="24%" r="70%"><stop stopColor="#fff" stopOpacity=".75"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></radialGradient></defs>
 <ellipse cx="82" cy="151" rx="57" ry="5" fill={p.shadow} opacity=".15"/>
 {/* Solid ring: an O in its own right, with a real transparent counter. */}
 <path d={contour} fillRule="evenodd" transform="translate(3 5)" fill={url("side")} stroke={p.shadow} strokeWidth=".5"/>
 <path data-origin-o="true" d={contour} fillRule="evenodd" fill={url("front")} stroke={p.side[0]} strokeWidth=".7"/>
 <path d="M80 40C102 40 117 56 117 78C117 100 102 116 80 116C58 116 43 100 43 78C43 56 58 40 80 40Z M80 45C60 45 47 59 47 78C47 98 61 111 80 111C99 111 113 98 113 78C113 59 99 45 80 45Z" fillRule="evenodd" fill={url("inner")}/>
 <path d="M133 43C121 24 102 17 80 17C44 17 19 43 19 78C19 98 28 117 43 128" fill="none" stroke={url("light")} strokeWidth="2.5" strokeLinecap="round"/>
 <path d="M44 78C44 100 59 115 80 115C101 115 116 100 116 78" fill="none" stroke={url("bevel")} strokeWidth="1.6" strokeLinecap="round"/>
 {/* A faceted seed is the first premise, not an ornamental star. */}
 <g data-origin-core="true"><path d="M77 61L93 77L77 93L61 77Z" transform="translate(2 3)" fill={p.shadow} opacity=".2"/><path d="M77 58L94 75L77 92L60 75Z" fill={url("seed")} stroke={p.seed[2]} strokeWidth=".7"/><path d="M77 58V75H60Z" fill={p.seed[0]}/><path d="M77 75H94L77 92Z" fill={p.seed[2]} opacity=".8"/><path d="M77 58V75H94M60 75H77V92" stroke={p.highlight} strokeWidth="1.1" fill="none" opacity=".85"/><circle cx="73" cy="69" r="5" fill={url("glint")}/></g>
 {/* The prism turns O into a subtle Q, extending thought into inquiry. */}
 <g data-origin-inquiry="true"><path d={prism} transform="translate(2 4)" fill={p.shadow} opacity=".33"/><path d={prism} fill={url("side")} stroke={p.side[0]} strokeWidth=".6" strokeLinejoin="round"/><path d="M91 93L104 85L149 130L135 137Z" fill={url("front")} stroke={p.side[0]} strokeWidth=".65" strokeLinejoin="round"/><path d="M135 137L149 130L139 145L124 137Z" fill={url("inner")}/><path d="M104 85L149 130L135 137L91 93" stroke={url("light")} strokeWidth="1.35" strokeLinejoin="round" fill="none"/><path d="M91 93L135 137" stroke={p.highlight} strokeWidth=".9" opacity=".6"/></g>
 </svg>
}
export default function OriginBrand({variant="academy"}:{variant?:Variant}){
 return <span className={"origin-brand-lockup origin-brand-"+variant} data-origin-brand={variant}><OriginEmblem variant={variant}/><span className="origin-brand-type"><span className="origin-brand-title">ORIGIN</span><span className="origin-brand-sub">THINKERS</span><span className="origin-brand-division">{variant==="junior"?"JUNIOR ACADEMY":"ACADEMY"}</span></span></span>
}
