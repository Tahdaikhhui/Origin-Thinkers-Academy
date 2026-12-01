import {base} from "../catalog/client";
type Variant="academy"|"junior";
export function OriginEmblem({variant="academy",className=""}:{variant?:Variant;className?:string}){
 return <img className={"origin-emblem "+className} src={base+(variant==="junior"?"/mark-junior.svg":"/mark.svg")} width={80} height={80} alt="" aria-hidden="true" data-origin-variant={variant} data-origin-concept="blue-ribbon"/>;
}
export default function OriginBrand({variant="academy"}:{variant?:Variant}){
 return <span className={"origin-brand-lockup origin-brand-"+variant} data-origin-brand={variant}><OriginEmblem variant={variant}/><span className="origin-brand-type"><span className="origin-brand-title">ORIGIN</span><span className="origin-brand-sub">THINKERS</span><span className="origin-brand-division">{variant==="junior"?"JUNIOR ACADEMY":"ACADEMY"}</span></span></span>
}
