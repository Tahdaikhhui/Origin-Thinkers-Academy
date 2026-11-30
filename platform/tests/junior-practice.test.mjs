import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {arithmetic,exerciseCount} from "../src/ui/junior-arithmetic.mjs";
const data=JSON.parse(readFileSync(new URL("../src/ui/junior-practice-data.json",import.meta.url)));
test("four levels have authored sound cards, books, spelling, games and projects",()=>{
 assert.deepEqual(data.map(d=>d.level),[1,2,3,4]);
 assert.equal(data.flatMap(d=>d.phonics).length,49);
 assert.equal(data.flatMap(d=>d.spelling).length,55);
 assert.equal(data.flatMap(d=>d.books).length,12);
 assert.equal(data.flatMap(d=>d.game).length,16);
 assert.equal(data.flatMap(d=>d.project).length,8);
 for(const d of data){
  assert.equal(d.books.length,3);assert.equal(d.game.length,4);assert.equal(d.project.length,2);
  for(const [g,w,s] of d.phonics)assert.ok(g&&w&&s);
  for(const w of d.spelling)assert.match(w,/^[a-z]+$/);
  for(const b of d.books){assert.ok(b.pages.length>=3&&b.pages.every(p=>p.trim()));assert.equal(b.options.length,3);assert.ok(b.options[b.answer]&&b.teach)}
  for(const q of d.game){assert.equal(q.o.length,3);assert.ok(q.o[q.a]&&q.why)}
  for(const p of d.project)assert.ok(p.steps.length===3&&p.evidence);
 }
});
test("96 bounded arithmetic rounds have correct answers, including every numeral zero to ten",()=>{
 assert.equal(exerciseCount,24);
 for(let l=1;l<=4;l++)for(let i=0;i<exerciseCount;i++){
  const q=arithmetic(l,i),k=Math.floor(i/4),m=i%4;
  let expected;
  if(l===1){expected=(i*3+2)%11;assert.equal(q.dots,expected)}
  if(l===2){const a=5+k,b=m+1;expected=[a+b,a-b,a+9,a+3][m]}
  if(l===3){const a=k+2,b=m+2;expected=[10*a+b,7+a,a*b,b][m]}
  if(l===4){const a=24+3*k,b=17+k;expected=[a+b,a-b,a,a+b-8][m]}
  assert.equal(q.answer,expected);assert.ok(q.prompt&&q.why&&Number.isInteger(q.answer)&&q.answer>=0);
 }
 assert.equal(new Set(Array.from({length:24},(_,i)=>arithmetic(1,i).answer)).size,11);
 assert.throws(()=>arithmetic(0,0));assert.throws(()=>arithmetic(1,24));
});
