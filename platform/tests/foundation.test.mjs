import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const lessons=JSON.parse(readFileSync(new URL("../src/ui/foundation-lessons.json",import.meta.url)));
test("60 original lessons, four complete stage groups and valid checks",()=>{
 assert.equal(lessons.length,60);assert.equal(new Set(lessons.map(x=>x.id)).size,60);
 for(const level of [1,2,3,4])for(const strand of ["reading","numbers","geometry"]){
 const items=lessons.filter(x=>x.level===level&&x.strand===strand);assert.equal(items.length,5);
 for(const [i,l] of items.entries()){assert.equal(l.id,"l"+level+"-"+strand+"-"+(i+1));for(const k of ["unit","title","theory","guide","game","practice"])assert.ok(typeof l[k]==="string"&&l[k].length>4);assert.equal(l.checks.length,2);for(const c of l.checks){assert.equal(c.options.length,3);assert.equal(new Set(c.options).size,3);assert.ok(Number.isInteger(c.answer)&&c.answer>=0&&c.answer<c.options.length);assert.ok(c.prompt&&c.explanation)}}
 }
 assert.equal(lessons.flatMap(x=>x.checks).length,120);
});
