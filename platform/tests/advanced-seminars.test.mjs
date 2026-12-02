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
 assert.equal(seminars.chapters.length,30);assert.equal(models.length,22);assert.equal(seminars.projects.length,12);
 assert.equal(new Set(seminars.chapters.map(c=>c.id)).size,30);assert.equal(new Set(models.map(m=>m.id)).size,22);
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

test("Methods laboratories match independent numerical benchmarks and boundaries",()=>{
 const d=model("methods-delayed-feedback");close(d.evaluate(3,.5)[0],0);close(d.evaluate(3,.5)[1],.125);close(d.evaluate(0,1)[0],1);
 const q=model("methods-quadrature");close(q.evaluate(4,2)[0],1.75);close(q.evaluate(4,2)[1],8/3);assert.ok(q.evaluate(24,2)[0]>q.evaluate(4,2)[0]);
 const decay=model("methods-decay-kinetics");close(decay.evaluate(8,4)[0],20);close(decay.evaluate(8,4)[1],60);close(decay.evaluate(0,4)[0],80);
 close(model("methods-thermal-mixing").evaluate(1,60)[0],40);close(model("methods-thermal-mixing").evaluate(1/3,60)[0],30);
 close(model("methods-phase-interference").evaluate(180,2)[0],0);close(model("methods-phase-interference").evaluate(90,2)[0],2*Math.SQRT2);
 close(model("methods-saturation-kinetics").evaluate(2,2)[0],6);close(model("methods-saturation-kinetics").evaluate(4,2)[0],8);
});

test("Inquiry inventory links to real lessons and includes matched worked reasoning",async()=>{
 const source=readFileSync(new URL("../src/ui/advanced-dossiers.ts",import.meta.url),"utf8");
 const js=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
 const {dossiers}=await import("data:text/javascript;base64,"+Buffer.from(js).toString("base64"));
 assert.equal(dossiers.length,24);assert.equal(new Set(dossiers.map(d=>d.id)).size,24);
 assert.equal(new Set(dossiers.map(d=>d.title)).size,24);
 assert.ok(dossiers.every(d=>ids.has(d.id)&&d.evidence.length>=3&&d.tasks.length===3&&d.solution.length===3&&d.transfer.length>20&&d.limit.length>20));
 assert.equal(new Set(seminars.projects.map(p=>p.id)).size,12);
});

test("Intellectual development modules have valid unique curriculum links and six balanced skills",()=>{
 const modules=JSON.parse(readFileSync(new URL("../src/ui/advanced-thinking.json",import.meta.url),"utf8"));
 assert.equal(modules.length,12);assert.equal(new Set(modules.map(m=>m.lesson)).size,12);assert.equal(new Set(modules.map(m=>m.title)).size,12);
 const skills=new Set(modules.map(m=>m.skill));assert.equal(skills.size,6);for(const s of skills)assert.equal(modules.filter(m=>m.skill===s).length,2);
 for(const m of modules){assert.ok(ids.has(m.lesson),m.lesson);assert.equal(m.options.length,3);assert.equal(new Set(m.options).size,3);assert.ok(Number.isInteger(m.answer)&&m.answer>=0&&m.answer<3);assert.ok(m.evidence.length>=2);for(const k of ["scenario","explanation","reason","transfer","criteria"])assert.ok(m[k].length>30,m.lesson+" "+k)}
});

test("Academic library has 26 distinct HTTPS links mapped to lessons in twelve disciplines",()=>{const rows=JSON.parse(readFileSync(new URL("../src/ui/advanced-resources.json",import.meta.url),"utf8"));assert.equal(rows.length,26);assert.equal(new Set(rows.map(r=>r.url)).size,26);assert.equal(new Set(rows.map(r=>r.domain)).size,12);for(const r of rows){assert.ok(ids.has(r.lesson),r.lesson);assert.equal(new URL(r.url).protocol,"https:");assert.ok(r.publisher&&r.activity&&r.checked&&r.access)}});

test("Eight new laboratory formulas match independent benchmarks",()=>{
 const l=model("methods-likelihood-ratios");close(l.evaluate(20,4)[0],50);close(l.evaluate(20,1)[0],20);
 close(model("methods-queue-averages").evaluate(12,6)[0],30);
 const w=model("methods-group-weights");close(w.evaluate(30,80)[0],65);close(w.evaluate(10,80)[0],75);close(w.evaluate(40,80)[0],60);
 const e=model("methods-conversion-chains");close(e.evaluate(80,75)[0],60);close(e.evaluate(80,75)[1],40);close(e.evaluate(100,100)[0],100);
 close(model("methods-geometric-flux").evaluate(2,1)[0],.25);
 close(model("methods-residence-scale").evaluate(100,1200)[0],12);
 const t=model("methods-trophic-transfer");close(t.evaluate(20,10)[0],200);close(t.evaluate(20,10)[1],20);
 const b=model("methods-contribution-margin");close(b.evaluate(20,4)[0],200);close(b.evaluate(20,4)[1],200);assert.ok(b.evaluate(60,10)[0]<b.evaluate(60,10)[1]);
});

test("Theoretical chapters and further-reading destinations match one-to-one across twelve disciplines",()=>{const chapters=seminars.chapters.filter(c=>c.id.startsWith("theory-"));const resources=JSON.parse(readFileSync(new URL("../src/ui/advanced-resources.json",import.meta.url),"utf8")).filter(r=>r.lesson.startsWith("theory-"));assert.equal(chapters.length,12);assert.equal(resources.length,12);assert.equal(new Set(chapters.map(c=>c.field)).size,12);assert.deepEqual(chapters.map(c=>c.id).sort(),resources.map(r=>r.lesson).sort());for(const c of chapters){const resource=resources.find(r=>r.lesson===c.id);assert.equal(c.field,resource.domain);assert.ok(c.exercise.length>35&&c.answer.length>35);assert.ok(c.sections.every(s=>s.text.split(/\s+/).length>=65));}});
