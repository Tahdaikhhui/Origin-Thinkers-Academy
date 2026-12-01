export type Activity={id:string;domain:string;level:number;source:"generated-practice";kind:"choice"|"recall"|"select"|"order"|"open";prompt:string;options:string[];answer:string[];explanation:string;stimulus?:string[];grid?:{size:number;start:[number,number];moves:string[]}};
export type Domain={id:string;title:string;mark:string;target:number;skill:string};
export const activities:Activity[];
export const domains:Domain[];
export const levels:string[];
export function checkActivity(activity:Activity,response:string[]):boolean|null;
export function getActivities(domain:string,level:number):Activity[];
