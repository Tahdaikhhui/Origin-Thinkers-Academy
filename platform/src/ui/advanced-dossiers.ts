// Original, fictional investigation dossiers. Independent academic review pending.
export const dossiers = [
  {
    "id": "formal-quantifiers",
    "field": "Logic & reasoning",
    "title": "The scholarship rule",
    "scene": "An academy promises that every accepted applicant meets both a writing and a mathematics threshold. A reviewer finds an accepted applicant who passed writing but whose mathematics mark is missing. The board claims its rule has been verified.",
    "evidence": [
      "Rule: acceptance implies writing ≥ 60 and mathematics ≥ 60.",
      "Applicant A: accepted, writing 78, mathematics 65.",
      "Applicant B: accepted, writing 72, mathematics unrecorded.",
      "Applicant C: rejected, writing 80, mathematics 82."
    ],
    "tasks": [
      "Express the rule with a universal quantifier and identify its negation.",
      "Which observation would refute the rule? Does B already refute it?",
      "Explain why C does not contradict the rule, and propose an audit that addresses missing marks."
    ],
    "solution": [
      "For every applicant x, accepted(x) implies W(x)≥60 and M(x)≥60. Its negation requires at least one accepted applicant failing either threshold.",
      "B is unresolved, not a demonstrated counterexample. An accepted applicant with a verified mathematics mark of 59 would refute the rule.",
      "The rule gives necessary, not sufficient, conditions for acceptance. Audit every accepted applicant's marks and explicitly report missing evidence."
    ],
    "transfer": "Rewrite the policy if meeting both thresholds is also sufficient for acceptance.",
    "limit": "Fictional records; missing evidence does not establish a false condition."
  },
  {
    "id": "network-flow-cut",
    "field": "Systems thinking",
    "title": "The interrupted supply network",
    "scene": "A relief warehouse sends packages through two independent routes to a distribution point. The coordinator wants to improve delivery but can upgrade only one link.",
    "evidence": [
      "Route A: warehouse → hub A capacity 12 crates/hour; hub A → destination capacity 7.",
      "Route B: warehouse → hub B capacity 5; hub B → destination capacity 9.",
      "Assume steady flow, no other links, unlimited stock and demand.",
      "An upgrade adds 4 crates/hour to one link."
    ],
    "tasks": [
      "Draw the network and calculate the current maximum flow.",
      "Compare all four single-link upgrades and choose the best.",
      "Identify a cut whose capacity equals the original maximum; explain a real-world limitation."
    ],
    "solution": [
      "A carries min(12,7)=7 and B min(5,9)=5, totaling 12.",
      "Increasing A's downstream link gives 11+5=16; increasing B's upstream gives 7+9=16. Upgrading either nonlimiting link leaves 12.",
      "Cut the A downstream and B upstream links: 7+5=12. This is an upper bound attained by the stated routing. Queues, disruptions and variable travel times may reduce observed delivery."
    ],
    "transfer": "If both routes depend on one loading dock capped at 10 crates/hour, recalculate total feasible throughput.",
    "limit": "Ideal deterministic flow network, not an emergency logistics plan."
  },
  {
    "id": "regression-residuals",
    "field": "Mathematics & statistics",
    "title": "The model that misses the afternoon",
    "scene": "A campus technician models electricity demand from outdoor temperature. The same simple line looks adequate overall, but the residuals might reveal an omitted pattern.",
    "evidence": [
      "Prediction model: y = 2x + 10; x is a temperature index, y is demand units.",
      "Morning: x=2, observed y=12; x=4, observed y=16.",
      "Afternoon: x=2, observed y=16; x=4, observed y=20.",
      "Use residual = observed − predicted."
    ],
    "tasks": [
      "Calculate the four predictions and residuals.",
      "Compare average residual overall versus by time of day.",
      "Propose a revised model and an independent test; explain why four points are insufficient evidence."
    ],
    "solution": [
      "Predictions 14,18,14,18. Residuals −2,−2,+2,+2.",
      "Overall mean residual 0; morning −2, afternoon +2. Cancellation hides a systematic difference.",
      "A candidate adds a time-of-day offset: −2 morning, +2 afternoon. Evaluate on new data at varied temperatures; the small constructed sample cannot establish generalization or causation."
    ],
    "transfer": "If a new afternoon observation at x=6 is 19, compare both models' errors.",
    "limit": "Synthetic observations; the line is stipulated, not estimated from this sample."
  },
  {
    "id": "chemical-equilibrium",
    "field": "Scientific inquiry",
    "title": "The equilibrium ledger",
    "scene": "A sealed idealized system contains two interconverting molecular species A and B. A student assumes equal concentrations at equilibrium, but the equilibrium constant indicates otherwise.",
    "evidence": [
      "Reaction A ⇌ B at fixed temperature.",
      "K = [B]/[A] = 3.",
      "Total concentration [A]+[B] = 0.80 mol/L.",
      "Assume ideal behavior, constant volume and no other reactions."
    ],
    "tasks": [
      "Write the conservation and equilibrium equations and solve for A and B.",
      "Repeat with total concentration 1.20 mol/L under the same assumptions.",
      "Explain why equilibrium is not the absence of molecular change."
    ],
    "solution": [
      "B=3A; 4A=0.80, giving A=0.20 and B=0.60 mol/L.",
      "A=0.30 and B=0.90 mol/L; the stipulated ratio is unchanged.",
      "At dynamic equilibrium the forward and reverse rates are equal. Macroscopic concentrations remain constant even though interconversion continues."
    ],
    "transfer": "If a temperature change yields K=1 with the original total, solve again and state why K must be supplied.",
    "limit": "Purely mathematical example; not a laboratory protocol. Real activities may differ from concentrations."
  },
  {
    "id": "requirements-traceability",
    "field": "Engineering & design",
    "title": "The reading lamp acceptance review",
    "scene": "A design team proposes a battery-powered reading lamp. Its prototype is attractive, but the school needs measurable evidence before accepting it.",
    "evidence": [
      "R1: illumination ≥ 300 lux at the specified desk point.",
      "R2: runtime ≥ 4 h at the intended brightness.",
      "R3: mass ≤ 500 g.",
      "Prototype readings: 320 lux, 3.6 h, 470 g. All are fictional."
    ],
    "tasks": [
      "Build a requirements-to-test matrix and mark pass or fail.",
      "Identify the blocking requirement and describe a design trade-off.",
      "Specify a repeatable retest and evidence record; avoid claiming safety compliance from these three tests."
    ],
    "solution": [
      "R1 pass (320≥300); R2 fail (3.6<4); R3 pass (470≤500). All three must pass for the stated acceptance.",
      "Runtime is the blocker. More battery capacity may raise mass; lower power may reduce illumination. Re-evaluate coupled requirements.",
      "Specify measurement geometry, brightness, runtime cutoff, calibrated instruments and repeated observations. Separate electrical and product safety requirements need their own evidence."
    ],
    "transfer": "A revision achieves 310 lux, 4.2 h, 510 g. Evaluate acceptance and recommend the next design iteration.",
    "limit": "Illustrative requirements, not engineering standards or actual product certification."
  },
  {
    "id": "moral-reasoning",
    "field": "Philosophy & human inquiry",
    "title": "One library, two duties",
    "scene": "A rural learning center has ten study seats during evening hours. Some learners need predictable access for exams; others cannot book ahead because of irregular work. The director must design a fair allocation.",
    "evidence": [
      "Ten seats; booking requests exceed capacity.",
      "Exam candidates need reliable study time.",
      "Walk-in learners may face unpredictable working hours.",
      "No evidence establishes either group's exact need or outcomes."
    ],
    "tasks": [
      "Present a defensible equal-access argument and a need-sensitive argument.",
      "Design a rule that makes room for both, and explain who may still be disadvantaged.",
      "Identify evidence that would justify revising your allocation."
    ],
    "solution": [
      "Equal access emphasizes consistent rules and fair opportunity; need-sensitive access emphasizes different constraints and barriers. Neither alone settles the decision.",
      "One defensible pilot reserves five bookable seats and five walk-in seats with transparent release of unused reservations. It can still disadvantage people arriving late or unable to travel.",
      "Collect waiting times, unused seats, access patterns and voluntary feedback without unnecessary personal data. Revisit the rule if either group is systematically excluded."
    ],
    "transfer": "How would your reasoning change if the center could add a second study session?",
    "limit": "An ethical deliberation with multiple defensible answers, not an automatically scored moral verdict."
  },
  {
    "id": "graph-shortest-path",
    "field": "Computer science & AI",
    "title": "The delivery route debugger",
    "scene": "A campus robot chooses the cheapest route between buildings. A developer assumes the path with fewest edges is cheapest, even though edges have different costs.",
    "evidence": [
      "Directed edges with nonnegative cost: S→A 4, S→B 2, B→A 1, A→T 3, B→T 7.",
      "Start S; destination T.",
      "No other edges; cost is additive."
    ],
    "tasks": [
      "Enumerate the possible routes and compute total costs.",
      "Trace Dijkstra's algorithm by tentative distances, settled vertices and updates.",
      "Explain the nonnegative-weight assumption and give a regression test for the code."
    ],
    "solution": [
      "S-A-T=7; S-B-T=9; S-B-A-T=6, the minimum.",
      "Set S=0, A=4, B=2, T=∞. Settle B: A=3, T=9. Settle A: T=6. Settle T. Path predecessors are T←A←B←S.",
      "Dijkstra's settled-distance guarantee requires nonnegative weights. Assert cost 6 and the path S,B,A,T; test an unreachable destination separately."
    ],
    "transfer": "Change B→A to 6. Recompute the cheapest path and expected test output.",
    "limit": "A small directed graph, not a physical robot navigation simulator."
  },
  {
    "id": "blackbody-radiation",
    "field": "Physics & astronomy",
    "title": "Two ideal stars",
    "scene": "Two fictional stars appear in a model catalog. The second has twice the surface temperature but a smaller radius. A learner predicts luminosity using temperature alone.",
    "evidence": [
      "Star A: temperature 3000 K, radius R.",
      "Star B: temperature 6000 K, radius R/4.",
      "Ideal emitted power per area ∝ T⁴; spherical surface area ∝ radius².",
      "Peak wavelength in wavelength form ∝ 1/T."
    ],
    "tasks": [
      "Calculate B/A emitted power per area and surface area ratios.",
      "Combine them to compare total luminosity and peak wavelength.",
      "Explain why apparent brightness requires additional information."
    ],
    "solution": [
      "Power per area ratio (6000/3000)⁴=16; area ratio (1/4)²=1/16.",
      "Luminosity ratio 16×1/16=1. Peak wavelength B/A=1/2.",
      "Observed flux depends on distance (inverse square in the ideal isotropic model), and attenuation may matter. Real stars need not be ideal blackbodies."
    ],
    "transfer": "If B is twice as distant as A, compare their observed bolometric flux under the same ideal assumptions.",
    "limit": "Idealized spherical stars; no actual astronomical measurements."
  },
  {
    "id": "genetic-drift",
    "field": "Life sciences",
    "title": "The disappearing allele",
    "scene": "Two simulated populations begin with equal allele frequency. A researcher sees a larger change in the smaller sample and immediately declares that natural selection is acting.",
    "evidence": [
      "Starting frequency of allele A: 0.50.",
      "Small sample: 7 A copies out of 10.",
      "Large sample: 53 A copies out of 100.",
      "Sampling model assumes equal independent probability 0.50 per copy."
    ],
    "tasks": [
      "Calculate each sampled frequency and change from baseline.",
      "Compute the binomial standard deviation of sampled frequency sqrt(p(1−p)/n).",
      "Explain why these samples alone do not establish selection and suggest a simulation comparison."
    ],
    "solution": [
      "Small 0.70, change +0.20; large 0.53, change +0.03.",
      "Small sqrt(0.25/10)≈0.158; large sqrt(0.25/100)=0.05. Sampling variation generally shrinks with n.",
      "Both fluctuations are compatible with random sampling; no differential fitness evidence is supplied. Simulate many independent draws at both sizes and compare distributions, then test a specified selection model separately."
    ],
    "transfer": "Predict the sampling standard deviation for 400 independent gene copies.",
    "limit": "Toy independent binomial draws; real reproduction and effective population size can differ."
  },
  {
    "id": "carbon-mass-balance",
    "field": "Earth & environment",
    "title": "The cumulative carbon budget",
    "scene": "A city reports that annual emissions are falling. A student interprets this as a falling atmospheric carbon stock. Use a toy global accounting model to test that inference.",
    "evidence": [
      "Initial stock: 100 carbon units.",
      "Year 1 emissions 10, uptake 6.",
      "Year 2 emissions 8, uptake 6.",
      "Year 3 emissions 6, uptake 5.",
      "All flows use the same carbon units per year."
    ],
    "tasks": [
      "Calculate the annual changes and stock after each year.",
      "Calculate cumulative emissions and cumulative uptake.",
      "Explain when the stock would actually fall and why declining emissions alone do not establish this."
    ],
    "solution": [
      "Changes +4,+2,+1; stocks 104,106,107.",
      "Cumulative emissions 24; uptake 17; net addition 7.",
      "Stock falls when total removals exceed additions within the defined boundary. A lower positive net inflow still increases the stock."
    ],
    "transfer": "Find year 4 stock if emissions are 4 and uptake 6.",
    "limit": "Constructed budget, not real climate projections; all unmodeled flows excluded by assumption."
  },
  {
    "id": "discounted-value",
    "field": "Economics & decision science",
    "title": "Two public learning investments",
    "scene": "A fictional academy has a limited budget and compares two mutually exclusive equipment projects. Their benefits are expressed in hypothetical tokens; both require the same initial outlay.",
    "evidence": [
      "Both projects cost 100 tokens now.",
      "Project A returns 65 after year 1 and 65 after year 2.",
      "Project B returns 0 after year 1 and 140 after year 2.",
      "Assume all receipts occur at year end; discount rates 0% and 10%."
    ],
    "tasks": [
      "Compute each net present value at 0%.",
      "Compute each net present value at 10%, rounding to two decimals.",
      "Explain whether the ordering changes and identify an omitted nonfinancial criterion."
    ],
    "solution": [
      "A=30; B=40. B has higher NPV at 0%.",
      "A=65/1.1+65/1.21−100≈12.81; B=140/1.21−100≈15.70. B still leads at 10%; do not invent a reversal.",
      "Earlier cash flows become relatively more valuable at higher rates; here the ordering has not changed between the two tested rates. Accessibility, reliability and educational benefits may also matter."
    ],
    "transfer": "Try a 25% rate: A=52+41.6−100=−6.4; B=89.6−100=−10.4. Explain the reversal and negative values.",
    "limit": "Fictional accounting exercise; no actual investment recommendation."
  },
  {
    "id": "reproducible-computational-work",
    "field": "Research & knowledge",
    "title": "The missing research record",
    "scene": "Two researchers report different average processing times from what they believe is the same dataset. They must trace the discrepancy before claiming a faster method.",
    "evidence": [
      "Raw fictional times in seconds: 12, 15, 9, 24.",
      "Researcher A reports 15 seconds, using every observation.",
      "Researcher B reports 12 seconds after excluding 24.",
      "No exclusion rule was recorded before analysis."
    ],
    "tasks": [
      "Reproduce both means and identify the differing procedure.",
      "Write a minimal reproducibility record including data, units, algorithm, inclusion rule and expected output.",
      "Separate reproducibility from justified exclusion and external validity."
    ],
    "solution": [
      "All four sum to 60, mean 15. Excluding 24 leaves sum 36, mean 12.",
      "Record the exact values in order, seconds, sum divided by count, inclusion of all observations and expected 15. Record B's exclusion separately and document its rationale.",
      "Both calculations reproduce, but exclusion may bias the result. Neither mean demonstrates transfer to other tasks or establishes causation."
    ],
    "transfer": "Add a new time of 20 seconds, recompute the all-observation mean, and preserve the original analysis record.",
    "limit": "Synthetic data; a reproducible result can still be scientifically misleading."
  }
];
