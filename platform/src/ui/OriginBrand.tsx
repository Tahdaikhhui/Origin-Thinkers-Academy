import {base} from "../catalog/client";
type Variant="academy"|"junior"|"advanced";
const identity={academy:{file:"mark.svg",concept:"blue-ribbon",division:"ACADEMY"},junior:{file:"mark-junior.svg",concept:"seed-of-knowledge",division:"JUNIOR ACADEMY"},advanced:{file:"mark-advanced.svg",concept:"prism-of-inquiry",division:"ADVANCED ACADEMY"}} as const;
export function OriginEmblem({variant="academy",className=""}:{variant?:Variant;className?:string}){
 const d=identity[variant];return <img className={"origin-emblem "+className} src={base+"/"+d.file} width={80} height={80} alt="" aria-hidden="true" data-origin-variant={variant} data-origin-concept={d.concept}/>;
}
export default function OriginBrand({variant="academy"}:{variant?:Variant}){
 return <span className={"origin-brand-lockup origin-brand-"+variant} data-origin-brand={variant}><OriginEmblem variant={variant}/><span className="origin-brand-type"><span className="origin-brand-title">ORIGIN</span><span className="origin-brand-sub">THINKERS</span><span className="origin-brand-division">{identity[variant].division}</span></span></span>
}
