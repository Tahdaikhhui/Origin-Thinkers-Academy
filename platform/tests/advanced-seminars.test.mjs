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
 assert.equal(seminars.chapters.length,100);assert.equal(models.length,50);assert.equal(seminars.projects.length,50);
 assert.equal(new Set(seminars.chapters.map(c=>c.id)).size,100);assert.equal(new Set(models.map(m=>m.id)).size,50);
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
 assert.equal(dossiers.length,100);assert.equal(new Set(dossiers.map(d=>d.id)).size,100);
 assert.equal(new Set(dossiers.map(d=>d.title)).size,100);
 assert.ok(dossiers.every(d=>ids.has(d.id)&&d.evidence.length>=3&&d.tasks.length===3&&d.solution.length===3&&d.transfer.length>20&&d.limit.length>20));
 assert.equal(new Set(seminars.projects.map(p=>p.id)).size,50);
});

test("Intellectual development modules have valid unique curriculum links and six balanced skills",()=>{
 const modules=JSON.parse(readFileSync(new URL("../src/ui/advanced-thinking.json",import.meta.url),"utf8"));
 assert.equal(modules.length,12);assert.equal(new Set(modules.map(m=>m.lesson)).size,12);assert.equal(new Set(modules.map(m=>m.title)).size,12);
 const skills=new Set(modules.map(m=>m.skill));assert.equal(skills.size,6);for(const s of skills)assert.equal(modules.filter(m=>m.skill===s).length,2);
 for(const m of modules){assert.ok(ids.has(m.lesson),m.lesson);assert.equal(m.options.length,3);assert.equal(new Set(m.options).size,3);assert.ok(Number.isInteger(m.answer)&&m.answer>=0&&m.answer<3);assert.ok(m.evidence.length>=2);for(const k of ["scenario","explanation","reason","transfer","criteria"])assert.ok(m[k].length>30,m.lesson+" "+k)}
});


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

test("Twelve original theoretical chapters cover twelve disciplines",()=>{const originalIds=["theory-abductive-comparison","theory-hysteresis","theory-eigen-directions","theory-limiting-reactants","theory-measurement-error-budget","theory-reconstructive-memory","theory-binary-search-invariant","theory-collision-momentum","theory-hardy-weinberg","theory-darcy-flow","theory-adverse-selection","theory-multiple-testing"];const chapters=seminars.chapters.filter(c=>originalIds.includes(c.id));assert.equal(chapters.length,12);assert.equal(seminars.chapters.filter(c=>c.id.startsWith("theory-")).length,15);assert.equal(new Set(chapters.map(c=>c.field)).size,12);for(const c of chapters){assert.ok(ids.has(c.id));assert.ok(c.exercise.length>35&&c.answer.length>35);assert.ok(c.sections.every(s=>s.text.split(/\s+/).length>=65));}});

test("Advanced is self-contained and exposes six original curriculum gateways",()=>{const academy=readFileSync(new URL("../src/ui/Academy.tsx",import.meta.url),"utf8");const experience=readFileSync(new URL("../src/ui/AdvancedExperience.tsx",import.meta.url),"utf8");assert.doesNotMatch(academy,/AcademicResources|LessonResources|AdvancedResources/);assert.equal((experience.match(/id:"advanced-/g)||[]).length,6);assert.match(academy,/item\.academy==="junior"&&item\.reference/);});

test("Every Advanced curriculum discipline has a unique dimensional identity",()=>{const src=readFileSync(new URL("../src/ui/DisciplineMark.tsx",import.meta.url),"utf8");const ids=[...src.matchAll(/^ (\w+):\{color:"[^"]+",shape:"([^"]+)"/gm)];assert.equal(ids.length,12);assert.equal(new Set(ids.map(m=>m[2])).size,12);const pathways=JSON.parse(readFileSync(new URL("../.generated/advanced-pathways.json",import.meta.url),"utf8"));assert.deepEqual(ids.map(m=>m[1]).sort(),pathways.map(d=>d.track).sort());});

test("Research foundations chapters and dossiers correspond to twelve distinct research lessons",async()=>{const researchIds=["research-bayesian-evidence","research-fixed-point-stability","research-least-squares","research-buffer-equilibrium","research-design-tolerance-stack","research-moral-framing","research-dynamic-programming","research-standing-wave-modes","research-population-logistic","research-reservoir-residence","research-game-best-responses","research-power-and-effects"];const ch=seminars.chapters.filter(c=>researchIds.includes(c.id));assert.equal(ch.length,12);assert.equal(new Set(ch.map(c=>c.field)).size,12);for(const c of ch){assert.ok(c.sections.every(s=>s.text.split(/\s+/).length>55));assert.ok(ids.has(c.id));}const src=readFileSync(new URL("../src/ui/advanced-dossiers.ts",import.meta.url),"utf8");const js=ts.transpileModule(src,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;const {dossiers}=await import("data:text/javascript;base64,"+Buffer.from(js).toString("base64"));assert.equal(dossiers.filter(d=>researchIds.includes(d.id)).length,12);});

test("Research laboratories have independent numerical benchmarks and invariants",()=>{close(model("research-bayesian-evidence").evaluate(2,20)[0],100/3);close(model("research-bayesian-evidence").evaluate(2,20)[1],50);close(model("research-fixed-point-stability").evaluate(2,-.6)[0],1.44);close(model("research-fixed-point-stability").evaluate(1,-.6)[0],-2.4);close(model("research-least-squares").evaluate(23/14,5)[0],3/14);close(model("research-buffer-equilibrium").evaluate(.02,.1)[0],5+Math.log10(2/3));close(model("research-design-tolerance-stack").evaluate(30,.15)[0],-.05);close(model("research-moral-framing").evaluate(65,45)[1],45);for(let a=0;a<=12;a++)for(let b=0;b<=12;b++){const [d,g]=model("research-dynamic-programming").evaluate(a,b);assert.ok(d<=g);const c=[0,3,b,a,2,7,1];const enumerate=i=>i===6?0:Math.min(...[1,2].filter(k=>i+k<=6).map(k=>c[i+k]+enumerate(i+k)));close(d,enumerate(0));}assert.ok(Array.from({length:13},(_,a)=>Array.from({length:13},(_,b)=>model("research-dynamic-programming").evaluate(a,b))).flat().some(([d,g])=>d<g));close(model("research-standing-wave-modes").evaluate(3,1)[0],18);close(model("research-population-logistic").evaluate(100,200)[0],20);close(model("research-population-logistic").evaluate(250,200)[0],-25);close(model("research-reservoir-residence").evaluate(10,60)[0],2+6/Math.E);close(model("research-game-best-responses").evaluate(50,6)[0],2.5);close(model("research-game-best-responses").evaluate(50,6)[1],4);close(model("research-power-and-effects").evaluate(100,10)[0],Math.sqrt(2));});
test("All twelve research foundations have a distinct interactive model",()=>{assert.equal(models.filter(m=>m.id.startsWith("research-")).length,12);assert.ok(models.filter(m=>m.id.startsWith("research-")).every(m=>seminars.chapters.some(c=>c.id===m.id)));});

test("Analytic-methods laboratory benchmarks and boundaries",()=>{close(model("analysis-markov-states").evaluate(2,.2)[0],.7);close(model("analysis-markov-states").evaluate(0,.2)[0],1);close(model("analysis-constrained-optimization").evaluate(4.5,18)[0],40.5);close(model("analysis-constrained-optimization").evaluate(4.5,18)[1],40.5);close(model("analysis-hess-enthalpy").evaluate(30,-70)[0],-40);close(model("analysis-hess-enthalpy").evaluate(30,-70)[1],40);close(model("analysis-information-entropy").evaluate(0,4)[0],0);close(model("analysis-information-entropy").evaluate(100,4)[0],0);close(model("analysis-information-entropy").evaluate(50,4)[0],4);close(model("analysis-information-entropy").evaluate(25,2)[0],1.6225562489182657);close(model("analysis-escape-energy").evaluate(4,18)[1],3);close(model("analysis-social-marginal-cost").evaluate(6,30)[0],12);close(model("analysis-social-marginal-cost").evaluate(6,30)[1],9);});
test("Analytic-methods chapters and investigations link to the actual catalog",async()=>{const ch=seminars.chapters.filter(c=>c.id.startsWith("analysis-"));assert.equal(ch.length,12);assert.ok(ch.every(c=>ids.has(c.id)));assert.equal(models.filter(m=>m.id.startsWith("analysis-")).length,12);const source=readFileSync(new URL("../src/ui/advanced-dossiers.ts",import.meta.url),"utf8");const js=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;const {dossiers}=await import("data:text/javascript;base64,"+Buffer.from(js).toString("base64"));assert.equal(dossiers.filter(d=>d.id.startsWith("analysis-")).length,12);});

test("Ten completion laboratories meet independent benchmarks and boundary invariants",()=>{for(let n=1;n<=30;n++)for(let a=1;a<=9;a+=2){const [v,w]=model("analysis-mathematical-induction").evaluate(n,a);close(v,w);}close(model("analysis-dimensional-similarity").evaluate(16,2)[0],Math.sqrt(8));close(model("analysis-dimensional-similarity").evaluate(16,2)[1],Math.sqrt(32));close(model("analysis-distributive-justice").evaluate(6,18)[0],6);close(model("analysis-distributive-justice").evaluate(12,18)[0],3);for(const p of [0,.2,.5]){const [a,b]=model("analysis-genetic-linkage").evaluate(p,100);close(2*(a+b),100);}close(model("analysis-adiabatic-lapse").evaluate(1,6)[0],10.2);close(model("analysis-adiabatic-lapse").evaluate(1,6)[1],14);close(model("analysis-randomization-inference").evaluate(6,1)[0],1/3);close(model("analysis-randomization-inference").evaluate(6,1)[1],1/6);close(model("analysis-randomization-inference").evaluate(2,2)[1],5/6);close(model("analysis-randomization-inference").evaluate(3,2)[0],1);close(model("theory-finite-difference-derivatives").evaluate(.1,1)[0],.31);close(model("theory-finite-difference-derivatives").evaluate(.1,1)[1],.01);close(model("theory-rc-time-constant").evaluate(1,1)[0],5*(1-1/Math.E));close(model("theory-rc-time-constant").evaluate(0,1)[0],0);for(const p of [0,.4,.5,1])close(model("theory-hardy-weinberg").evaluate(p,1000).reduce((a,b)=>a+b,0),1000);close(model("theory-hardy-weinberg").evaluate(.5,1000)[1],500);close(model("theory-multiple-testing").evaluate(10,5)[0],1-.95**10);close(model("theory-multiple-testing").evaluate(10,5)[1],.5);});

test("Disciplinary-depth chapters and capstones use actual catalog anchors",()=>{const chapters=seminars.chapters.filter(c=>c.id.startsWith("depth-"));assert.equal(chapters.length,12);assert.ok(chapters.every(c=>ids.has(c.id)&&c.sections.length===4&&c.sections.every(s=>s.text.split(/\s+/).length>55)));const projects=seminars.projects.filter(p=>p.id.startsWith("depth-"));assert.equal(projects.length,8);assert.ok(projects.every(p=>ids.has(p.anchor)&&p.links.every(l=>ids.has(l))));});

test("Inquiry-methods chapters and capstones link to actual curriculum",()=>{const chapters=seminars.chapters.filter(c=>c.id.startsWith("inquiry-"));assert.equal(chapters.length,12);assert.ok(chapters.every(c=>ids.has(c.id)&&c.sections.every(s=>s.text.split(/\s+/).length>55)));const projects=seminars.projects.filter(p=>p.id.startsWith("inquiry-"));assert.equal(projects.length,4);assert.ok(projects.every(p=>ids.has(p.anchor)&&p.links.every(l=>ids.has(l))));});

test("Consolidation capstones have fourteen distinct existing anchors",()=>{const p=seminars.projects.filter(p=>p.id.startsWith("consolidation-"));assert.equal(p.length,14);assert.equal(new Set(seminars.projects.map(p=>p.anchor)).size,50);for(const x of p)assert.ok(ids.has(x.anchor)&&x.links.every(l=>ids.has(l)));});

test("Research rigor chapters and twelve evidence dossiers have actual catalog anchors",async()=>{const ch=seminars.chapters.filter(c=>c.id.startsWith("rigor-"));assert.equal(ch.length,12);assert.ok(ch.every(c=>ids.has(c.id)&&c.sections.length===4&&c.sections.every(s=>s.text.split(/\s+/).length>55)));const source=readFileSync(new URL("../src/ui/advanced-dossiers.ts",import.meta.url),"utf8");const js=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;const {dossiers}=await import("data:text/javascript;base64,"+Buffer.from(js).toString("base64"));const added=dossiers.filter(d=>d.id.startsWith("rigor-"));assert.equal(added.length,12);assert.ok(added.every(d=>ids.has(d.id)));});

test("Hundred-chapter milestone adds fifteen original chapters anchored to existing lessons",()=>{const added=["rigor-cumulative-fatigue","rigor-agency-judgment","rigor-cooperative-binding","rigor-isotope-mixing","rigor-risk-pooling","counterexample-test","stock-flow-accounting","matrix-transformations","theory-ideal-gas-state","requirements-traceability","theory-lost-update","harmonic-motion","gene-expression","comparative-advantage","theory-missing-data-mechanisms"];assert.equal(added.length,15);assert.equal(new Set(added).size,15);for(const id of added){const c=seminars.chapters.find(c=>c.id===id);assert.ok(c&&ids.has(id),id);assert.equal(c.sections.length,4);assert.ok(c.sections.every(s=>s.text.split(/\s+/).length>55),id);assert.ok(c.exercise.length>50&&c.answer.length>50,id)}});
