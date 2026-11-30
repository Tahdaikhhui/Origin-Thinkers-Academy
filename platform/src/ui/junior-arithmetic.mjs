export function arithmetic(level,i){
 if(!Number.isInteger(level)||level<1||level>4||!Number.isInteger(i)||i<0||i>=24)throw Error("Invalid exercise");
 const k=Math.floor(i/4),mode=i%4;
 if(level===1){const a=(i*3+2)%11;return {prompt:"Count the objects. How many?",dots:a,answer:a,why:"Point to each object once. The last counting number is "+a+"."}}
 if(level===2){const a=5+k,b=mode+1;if(mode===0)return {prompt:a+" + "+b+" = ?",answer:a+b,why:"Join "+a+" and "+b+" objects."};if(mode===1)return {prompt:a+" − "+b+" = ?",answer:a-b,why:"Remove "+b+" from "+a+"."};if(mode===2)return {prompt:"What comes after "+(a+8)+"?",answer:a+9,why:"Add one to find the next number."};return {prompt:"Which is greater: "+a+" or "+(a+3)+"?",answer:a+3,why:"The larger quantity is "+(a+3)+"."}}
 if(level===3){const a=k+2,b=mode+2;if(mode===0)return {prompt:a+" tens and "+b+" ones make?",answer:10*a+b,why:a+" tens are "+10*a+"; add "+b+"."};if(mode===1)return {prompt:"7 + "+a+" = ?",answer:7+a,why:"Make ten first if the sum passes ten."};if(mode===2)return {prompt:a+" groups of "+b+" make?",answer:a*b,why:"Add "+b+" a total of "+a+" times."};return {prompt:"Share "+a*b+" equally among "+a+" groups. How many each?",answer:b,why:"Each group receives "+b+"."}}
 const a=24+3*k,b=17+k;if(mode===0)return {prompt:a+" + "+b+" = ?",answer:a+b,why:"Add tens and ones, regrouping if needed."};if(mode===1)return {prompt:a+" − "+b+" = ?",answer:a-b,why:"Subtract ones and tens, exchanging a ten if needed."};if(mode===2)return {prompt:"Find half of "+(a*2)+".",answer:a,why:"Divide into two equal groups."};return {prompt:"A box has "+a+" pencils. Add "+b+" and give away 8. How many remain?",answer:a+b-8,why:"First add "+b+", then subtract 8."}
}
export const exerciseCount=24;
