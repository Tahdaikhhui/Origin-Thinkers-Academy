export function evaluate(kind,r,a){
 if(kind==="tiles")return {ok:a.length===r.answer.length&&a.every((v,i)=>v===r.answer[i]),detail:"Compare each tile with the rule."};
 if(kind==="count")return {ok:new Set(a).size===r.answer&&a.length===r.answer&&a.every(i=>Number.isInteger(i)&&i>=0&&i<r.max),detail:a.length+" selected."};
 if(kind==="rect"){const [w,h]=a,area=w*h,p=2*(w+h);return {ok:[w,h].every(v=>Number.isInteger(v)&&v>=1&&v<=8)&&(r.measure==="dimensions"?w===r.answer[0]&&h===r.answer[1]:r.measure==="area"?area===r.answer:r.measure==="perimeter"?p===r.answer:area===r.answer[0]&&p===r.answer[1]),detail:"Area "+area+"; perimeter "+p+"."}}
 if(kind==="robot"){let x=0,y=0,trace=[[0,0]];const moves={right:[1,0],left:[-1,0],down:[0,1],up:[0,-1]};for(const cmd of a){if(!Object.hasOwn(moves,cmd))return {ok:false,detail:"Unknown command.",trace};const [dx,dy]=moves[cmd];x+=dx;y+=dy;if(x<0||x>3||y<0||y>3||r.blocks.some(([i,j])=>i===x&&j===y))return {ok:false,detail:"Blocked at move "+trace.length+". Repair that command.",trace};trace.push([x,y])}return {ok:a.length<=r.limit&&x===r.goal[0]&&y===r.goal[1],detail:"Stopped at column "+(x+1)+", row "+(y+1)+".",trace}}
 if(kind==="shadow"){const n=a/(r.ratio-1);return {ok:Number.isInteger(a)&&a>=1&&a<=6&&n===r.answer,detail:"Model shadow: "+Number(n.toFixed(2))+" units."}}
 if(kind==="lever"){const l=r.load*r.left,b=a*r.right;return {ok:Number.isInteger(a)&&a>=1&&a<=r.max&&l===b,detail:"Turning effects: "+l+" and "+b+"."}}
 return {ok:false,detail:"Unknown activity."};
}
