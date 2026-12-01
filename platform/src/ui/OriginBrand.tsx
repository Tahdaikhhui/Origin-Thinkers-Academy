"use client";
import {useId} from "react";
type Variant="academy"|"junior";
// An O drawn as a single continuous sculptural ribbon. The small seed completes the opening.
const palettes={
 academy:{front:["#effcff","#8de4f1","#468ad2","#6767d7","#263d78"],inner:["#182c5a","#4d8bb1","#a8eff2"],side:["#364c9c","#142442","#0b1831"],seed:["#fffde6","#ffdc86","#cb8d3d"],highlight:"#f4ffff",shadow:"#0a142c"},
 junior:{front:["#fff5b9","#ffc965","#fa8c74","#df65b9","#7752cc"],inner:["#7740a5","#ad75d2","#ffd6bc"],side:["#b54f95","#693a99","#432b78"],seed:["#e5fffa","#62e4d6","#219cbd"],highlight:"#fffdf3",shadow:"#63396b"}
};
const contour="M116 27 C101 13 81 10 61 16 C27 26 12 53 15 84 C18 120 45 143 79 143 C113 143 140 119 145 87 C148 69 145 53 136 40 L114 56 C120 65 121 77 117 89 C111 108 97 117 79 116 C59 115 43 102 41 81 C39 62 49 45 68 39 C82 34 94 36 101 44 Z";
export function OriginEmblem({variant="academy",className=""}:{variant?:Variant;className?:string}){
 const id=useId().replace(/[^a-zA-Z0-9_-]/g,""),p=palettes[variant],url=(name:string)=>"url(#"+id+"-"+name+")";
 const defs=[["front",p.front],["inner",p.inner],["side",p.side],["seed",p.seed]] as const;
 return <svg className={"origin-emblem "+className} viewBox="0 0 160 160" aria-hidden="true" focusable="false" data-origin-variant={variant} data-origin-concept="origin-o" xmlns="http://www.w3.org/2000/svg">
 <defs>{defs.map(([name,colors])=><linearGradient key={name} id={id+"-"+name} x1="5%" y1="0%" x2="90%" y2="100%">{colors.map((c,i)=><stop key={i} offset={i/(colors.length-1)} stopColor={c}/>)}</linearGradient>)}<linearGradient id={id+"-light"} x1="0%" y1="0%" x2="100%" y2="100%"><stop stopColor={p.highlight} stopOpacity=".8"/><stop offset="1" stopColor={p.highlight} stopOpacity="0"/></linearGradient><linearGradient id={id+"-bevel"} x1="100%" y1="0%" x2="0%" y2="100%"><stop stopColor={p.highlight} stopOpacity=".48"/><stop offset="1" stopColor={p.highlight} stopOpacity=".04"/></linearGradient><radialGradient id={id+"-glint"} cx="32%" cy="24%" r="70%"><stop stopColor="#fff" stopOpacity=".9"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></radialGradient></defs>
 <ellipse cx="82" cy="151" rx="56" ry="5" fill={p.shadow} opacity=".15"/>
 {/* Extrusion and inside wall make the glyph a solid, not a flat circle. */}
 <path d={contour} transform="translate(3 6)" fill={url("side")} stroke={p.shadow} strokeWidth=".6"/>
 <path d="M101 44C94 36 82 34 68 39C49 45 39 62 41 81C43 102 59 115 79 116C97 117 111 108 117 89L120 96C111 118 93 124 76 122C53 120 38 103 36 82C34 59 48 39 68 33C82 29 97 33 105 40Z" fill={url("inner")}/>
 <path data-origin-o="true" d={contour} fill={url("front")} stroke={p.side[0]} strokeWidth=".7" strokeLinejoin="round"/>
 {/* A long, continuous surface highlight emphasizes the custom O silhouette. */}
 <path d="M111 28C97 17 79 15 63 20C34 28 19 53 20 80C21 100 30 117 46 127" fill="none" stroke={url("light")} strokeWidth="2.4" strokeLinecap="round"/>
 <path d="M41 81C43 102 59 115 79 116C97 117 111 108 117 89" fill="none" stroke={url("bevel")} strokeWidth="1.7" strokeLinecap="round"/>
 <path d="M136 40L114 56L117 61L140 45Z" fill={url("side")}/>
 <path d="M116 27L101 44L105 47L120 30Z" fill={url("bevel")}/>
 {/* A single independent seed sits at the beginning of the O, aligned with its two ends. */}
 <g data-origin-core="true"><path d="M122 15L136 29L122 43L108 29Z" transform="translate(2 3)" fill={p.shadow} opacity=".28"/><path d="M122 12L137 27L122 42L107 27Z" fill={url("seed")} stroke={p.seed[2]} strokeWidth=".75" strokeLinejoin="round"/><path d="M122 12L122 27L107 27Z" fill={p.seed[0]} opacity=".8"/><path d="M122 27L137 27L122 42Z" fill={p.seed[2]} opacity=".7"/><path d="M122 12L122 27L107 27M122 27L137 27" fill="none" stroke={p.highlight} strokeWidth=".9" opacity=".75"/><circle cx="118" cy="22" r="5" fill={url("glint")}/></g>
 </svg>
}
export default function OriginBrand({variant="academy"}:{variant?:Variant}){
 return <span className={"origin-brand-lockup origin-brand-"+variant} data-origin-brand={variant}><OriginEmblem variant={variant}/><span className="origin-brand-type"><span className="origin-brand-title">ORIGIN</span><span className="origin-brand-sub">THINKERS</span><span className="origin-brand-division">{variant==="junior"?"JUNIOR ACADEMY":"ACADEMY"}</span></span></span>
}
