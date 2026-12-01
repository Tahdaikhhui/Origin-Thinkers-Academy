import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import ts from "typescript";
const src=readFileSync(new URL("../src/ui/advanced-seminar-models.ts",import.meta.url),"utf8");
const js=ts.transpileModule(src,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const {models,sampleBinomial}=await import("data:text/javascript;base64,"+Buffer.from(js).toString("base64"));
const seminars=JSON.parse(readFileSync(new URL("../src/ui/advanced-seminars.json",import.meta.url),"utf8"));
const catalog=JSON.parse(readFileSync(new URL("../.generated/advanced-lessons.json",import.meta.url),"utf8"));
const ids=new Set(catalog.map(l=>l.legacyId));
const model=id=>models.find(m=>m.id===id);
const close=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-9,actual+" != "+expected);
test("Seminar inventory and all links are present in actual Advanced catalog",()=>{
 assert.equal(seminars.chapters.length,12);assert.equal(models.length,8);assert.equal(seminars.projects.length,6);
 assert.equal(new Set(seminars.chapters.map(c=>c.id)).size,12);assert.equal(new Set(models.map(m=>m.id)).size,8);
 assert.ok(seminars.chapters.every(c=>ids.has(c.id)&&c.sections.length===4&&c.sections.every(s=>s.text.split(/\s+/).length>55)));
 assert.ok(models.every(m=>ids.has(m.id)&&m.derivation.length===4));
 assert.ok(seminars.projects.every(p=>ids.has(p.anchor)&&p.links.every(id=>ids.has(id))&&p.milestones.length===4&&p.rubric.length===4));
});
test("Every permitted model input is finite and each output has a series",()=>{
 for(const m of models)for(let i=0;i<=Math.round((m.x.max-m.x.min)/m.x.step);i++)for(let j=0;j<=Math.round((m.y.max-m.y.min)/m.y.step);j++){
 const a=m.evaluate(m.x.min+i*m.x.step,m.y.min+j*m.y.step);assert.equal(a.length,m.series.length);assert.ok(a.every(Number.isFinite),m.id);
 }
});
test("Analytical benchmarks and boundary cases",()=>{
 const [a,b]=model("chemical-equilibrium").evaluate(3,.8);close(a,.2);close(b,.6);close(a+b,.8);
 close(model("diffusion-length").evaluate(25,.5)[0],5);
 const [one,two]=model("reliability-series-parallel").evaluate(.9,.95);close(one,.855);close(two,.9405);
 close(model("harmonic-motion").evaluate(0,1)[0],.1);close(model("harmonic-motion").evaluate(Math.PI/2,1)[0],-.1);
 const [f,l]=model("blackbody-radiation").evaluate(2,.25);close(f,16);close(l,1);
 close(model("genetic-drift").evaluate(100,.5)[0],.05);
 close(model("carbon-mass-balance").evaluate(5,-2)[0],90);
 const [p,q]=model("discounted-value").evaluate(25,100);close(p,-6.4);close(q,-10.4);
});
test("Seeded binomial experiment is reproducible and count-preserving",()=>{
 const a=sampleBinomial(100,.5,137),b=sampleBinomial(100,.5,137);assert.deepEqual(a,b);assert.equal(a.bins.reduce((x,y)=>x+y,0),200);assert.ok(Math.abs(a.mean-.5)<.04);assert.ok(a.sd>.025&&a.sd<.08);
 assert.throws(()=>sampleBinomial(0,.5,137));assert.throws(()=>sampleBinomial(100,2,137));
});
