import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const data=JSON.parse(readFileSync(new URL("../src/ui/junior-worlds.json",import.meta.url)));
test("four distinct levels contain every one of the eight supplementary domains",()=>{
 assert.equal(data.domains.length,8);assert.equal(data.lessons.length,32);assert.equal(new Set(data.lessons.map(l=>l.id)).size,32);
 const methods=["match","sequence","prediction","design"];
 for(let level=1;level<=4;level++){
  const rows=data.lessons.filter(l=>l.level===level);
  assert.deepEqual(rows.map(l=>l.domain),data.domains.map(d=>d[0]));
  for(const l of rows){
   assert.equal(l.id,"level-"+level+"-"+l.domain);
   assert.ok(l.title.trim().length>=3,l.id);for(const k of ["theory","guide","practice"])assert.ok(l[k].length>15,l.id+" "+k);
   assert.equal(l.activity.mode,methods[level-1]);
   for(const q of [l.activity,l.check]){
    assert.ok(q.prompt&&q.explanation);assert.equal(q.options.length,3);assert.equal(new Set(q.options).size,3);
    if(Array.isArray(q.answer))assert.deepEqual([...q.answer].sort((a,b)=>a-b),[0,1,2]);else assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length);
   }
   assert.equal(Array.isArray(l.activity.answer),level===2);
  }
 }
});
