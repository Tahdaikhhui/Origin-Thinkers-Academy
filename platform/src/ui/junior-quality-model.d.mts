export type Reader={id:string;level:number;title:string;pages:[string,string,string][];question:string;options:string[];answer:string};
export const books:Reader[];export const levelNames:string[];export const studioNames:Record<string,string>;
export function pendulumPeriod(length:number):number;export function rampTime(height:number,length?:number):number;export function balanceTorque(mass:number,arm:number):number;export function shadowLength(height:number,angle:number):number;
export function bridgeTest(parts:(string|null)[],load:number):{connected:boolean;capacity:number;passed:boolean};
export function mathTarget(level:number,round:number):{a:number;b:number;total:number;kind:string};
export function summarizeRecords(items:{id:string;level:number}[],records:Record<string,{status:string}>,level:number):{available:number;attempted:number;correct:number;recorded:number;review:number};
