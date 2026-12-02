// Original fictional investigations; independent academic review pending.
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
  },
  {
    "id": "methods-likelihood-ratios",
    "field": "Logic & reasoning",
    "title": "Two reports, one observation",
    "scene": "A committee is evaluating whether a prototype meets a requirement. Two summaries appear to corroborate each other, but both derive from one measurement.",
    "evidence": [
      "Prior probability of meeting the requirement: 0.2.",
      "The original observation has likelihood ratio 4 under the stipulated hypotheses.",
      "Both summaries reproduce precisely the same observation."
    ],
    "tasks": [
      "Convert the prior probability to odds and update on the original observation.",
      "Calculate the result of incorrectly multiplying the likelihood ratio twice.",
      "Specify the evidence needed to justify a second independent update."
    ],
    "solution": [
      "Prior odds are 1:4; one update gives 1:1, or probability 0.5.",
      "Multiplying twice gives odds 4:1, probability 0.8. This would double count the observation.",
      "A second observation needs a justified conditional likelihood model. Separate measurement sources and account for shared calibration, data and other dependencies."
    ],
    "transfer": "If a genuinely conditionally independent second result has likelihood ratio 2, posterior odds become 2:1. Explain why.",
    "limit": "Fictional probabilities and likelihoods; not an empirical reliability assessment."
  },
  {
    "id": "methods-queue-averages",
    "field": "Systems thinking",
    "title": "The crowded service desk",
    "scene": "An education center wants to reduce congestion without increasing the number of requests it completes. Two stable operating periods give different occupancy figures.",
    "evidence": [
      "Period A: 12 completed requests/hour, mean occupancy 6.",
      "Period B: 12 completed requests/hour, mean occupancy 3.",
      "Occupancy includes waiting and service; both periods use the same system boundary."
    ],
    "tasks": [
      "Use Little's law to infer mean total time for each period.",
      "Can these data alone establish that waiting time rather than service time decreased?",
      "Design a measurement record to distinguish waiting and service."
    ],
    "solution": [
      "W=L/λ: A=0.5 h (30 minutes), B=0.25 h (15 minutes).",
      "No. Total time combines both waiting and service. The available figures cannot identify the contribution of each.",
      "Record arrival, start of service and departure times for comparable requests, define the observation period and assess whether a steady-state approximation is appropriate."
    ],
    "transfer": "If occupancy becomes 8 at throughput 16/hour, compare mean time with period A.",
    "limit": "Idealized steady-state averages; no claim about actual service performance or every individual's wait."
  },
  {
    "id": "methods-group-weights",
    "field": "Mathematics & statistics",
    "title": "The misleading academy average",
    "scene": "A fictional school announces improved combined scores, though neither of its two study groups changed its average. The group sizes changed.",
    "evidence": [
      "Period 1: group A has 30 learners averaging 60; B has 10 averaging 80.",
      "Period 2: A has 10 learners averaging 60; B has 30 averaging 80.",
      "Assume disjoint groups and the same score measure."
    ],
    "tasks": [
      "Calculate the combined mean in both periods.",
      "Compare changes within groups with the combined change.",
      "Propose a report that distinguishes composition from achievement."
    ],
    "solution": [
      "Period 1: (1800+800)/40=65. Period 2: (600+2400)/40=75.",
      "Both group means stay fixed. The combined average rises ten points because the weights change.",
      "Report group sizes and means, the observed combined mean and a fixed-weight comparison. A 50:50 comparison gives 70 in both periods."
    ],
    "transfer": "Construct a third period with combined mean 70 while retaining both group means.",
    "limit": "Synthetic aggregates; changes do not establish causal effects of teaching."
  },
  {
    "id": "methods-thermal-mixing",
    "field": "Scientific inquiry",
    "title": "The two-temperature prediction",
    "scene": "A researcher tests an ideal thermal mixing calculation using fictional data. Two observations disagree with the prediction, but no measurement uncertainty is provided.",
    "evidence": [
      "Cool starting temperature 20°C; warm starting temperature 60°C.",
      "Warm-to-cool heat-capacity ratios: trial A 1, trial B 3.",
      "Fictional final readings: A 38°C, B 46°C.",
      "Model assumes isolation, constant heat capacities, no phase changes or container effects."
    ],
    "tasks": [
      "Calculate both ideal final temperatures.",
      "Compute observed-minus-predicted residuals and explain what they show.",
      "Identify at least two plausible departures from the model and a way to distinguish them in a supervised measurement design."
    ],
    "solution": [
      "A=(60+20)/2=40°C. B=(180+20)/4=50°C.",
      "Residuals are −2°C and −4°C. These show departures from the ideal values, not their cause.",
      "Heat loss, container heat capacity or measurement bias could contribute. Appropriate reference checks, container characterization and controlled repeated measurements help distinguish them."
    ],
    "transfer": "Predict the ideal final temperature for warm-to-cool capacity ratio 0.5.",
    "limit": "Illustrative paper-and-screen calculation, not instructions to perform hot-material experiments."
  },
  {
    "id": "methods-tolerance-stacks",
    "field": "Engineering & design",
    "title": "Will the parts actually fit?",
    "scene": "A team approves an assembly from nominal dimensions. The required clearance must hold at every allowed dimensional extreme.",
    "evidence": [
      "Opening C=31±0.2 mm.",
      "Parts A=20±0.2 mm and B=10±0.1 mm.",
      "Clearance D=C−A−B must be at least 0.6 mm.",
      "All dimensions can vary independently within their specified bounds; no probability distribution is given."
    ],
    "tasks": [
      "Calculate nominal, minimum and maximum clearance.",
      "Decide whether the worst-case requirement passes.",
      "Evaluate increasing nominal C to 31.2 mm without changing tolerances."
    ],
    "solution": [
      "Nominal D=1 mm. Minimum=30.8−20.2−10.1=0.5 mm. Maximum=31.2−19.8−9.9=1.5 mm.",
      "It fails the 0.6 mm minimum despite nominal fit.",
      "New minimum=31.0−20.2−10.1=0.7 mm, so this specific requirement passes. Other fit requirements still need testing."
    ],
    "transfer": "Compare with halving A's tolerance while retaining the original opening.",
    "limit": "Ideal linear dimensions only; not product safety or manufacturing certification."
  },
  {
    "id": "methods-decision-framing",
    "field": "Philosophy & human inquiry",
    "title": "The wording of a decision",
    "scene": "A fictional study asks whether equivalent descriptions affect choices. Two groups receive different descriptions of the same binary outcome.",
    "evidence": [
      "Frame A: 80 of 100 cases succeed; frame B: 20 of 100 cases fail.",
      "Each group contains 40 participants.",
      "A: 28 select the proposal; B: 20 select it.",
      "No records establish random assignment or comprehension of the wording."
    ],
    "tasks": [
      "Compute selection proportions and their difference.",
      "Explain whether the observed difference alone establishes a causal framing effect.",
      "Propose an improved comparison that preserves equivalent information."
    ],
    "solution": [
      "A=28/40=70%; B=20/40=50%; difference 20 percentage points.",
      "No. Selection differences, interpretation or sampling variation may explain the result. The missing assignment information limits causal inference.",
      "Use a prespecified randomized comparison, equivalent wording and outcome definitions, comprehension checks, appropriate consent and an uncertainty analysis."
    ],
    "transfer": "If both groups select at 60%, what conclusion about this specific observed contrast follows?",
    "limit": "Fictional counts; no psychological diagnosis or universal claim about decision-making."
  },
  {
    "id": "methods-threshold-evaluation",
    "field": "Computer science & AI",
    "title": "The threshold review",
    "scene": "A sorting classifier assigns scores to six labeled items. A developer proposes lowering the threshold to recover missed positives.",
    "evidence": [
      "Actual positives have scores 0.9, 0.7, 0.3.",
      "Actual negatives have scores 0.8, 0.4, 0.2.",
      "A score at or above the threshold is predicted positive.",
      "Fictional score set; no calibrated probability claim."
    ],
    "tasks": [
      "Compute TP, FP, FN and TN at threshold 0.6.",
      "Repeat at threshold 0.3; compare precision and recall.",
      "Explain what independent evidence would support a threshold choice."
    ],
    "solution": [
      "At 0.6: TP=2, FP=1, FN=1, TN=2. Precision and recall both equal 2/3.",
      "At 0.3: TP=3, FP=2, FN=0, TN=1. Precision=3/5, recall=1.",
      "Define the intended error trade-off and evaluate on held-out representative labeled examples; report denominators and uncertainty."
    ],
    "transfer": "At threshold 0.95, explain why precision is undefined rather than automatically zero.",
    "limit": "Tiny synthetic dataset, not a deployed or clinically validated classifier."
  },
  {
    "id": "methods-geometric-flux",
    "field": "Physics & astronomy",
    "title": "The fading beacon",
    "scene": "A theoretical observatory compares fictional flux measurements with an inverse-square prediction. One value deviates from the prediction.",
    "evidence": [
      "Reference flux at distance d: 36 units.",
      "At 2d: observed flux 9 units.",
      "At 3d: observed flux 3 units.",
      "Ideal model assumes constant isotropic power and no attenuation."
    ],
    "tasks": [
      "Calculate ideal flux at both distances.",
      "Find observed-minus-predicted residuals and the relative error at 3d.",
      "Explain alternative causes of the discrepancy and a measurement that could distinguish them."
    ],
    "solution": [
      "At 2d: 36/4=9. At 3d: 36/9=4.",
      "Residuals 0 and −1; relative error at 3d is −1/4=−25% of predicted flux.",
      "Calibration, attenuation, changing output or nonisotropic emission could matter. Independent calibrated measurements at several distances and directions would test the model."
    ],
    "transfer": "At 6d, predict flux from the original reference under ideal assumptions.",
    "limit": "Constructed observations; not actual astronomical evidence."
  },
  {
    "id": "methods-screening-evidence",
    "field": "Life sciences",
    "title": "The denominator that changes everything",
    "scene": "Two fictional populations receive the same stipulated screening test. A reviewer confuses sensitivity with the fraction of positive results that are true positives.",
    "evidence": [
      "Each population has 1000 hypothetical individuals.",
      "Population A prevalence 2%; B prevalence 20%.",
      "Sensitivity 90%; specificity 90% for both.",
      "Use expected counts under the stated model."
    ],
    "tasks": [
      "Calculate true and false positives in A.",
      "Calculate them in B and compare positive predictive values.",
      "Explain why these toy figures cannot diagnose a real individual."
    ],
    "solution": [
      "A: 20 cases, 980 noncases. Expected TP=18, FP=98; PPV=18/116≈15.5%.",
      "B: 200 cases, 800 noncases. Expected TP=180, FP=80; PPV=180/260≈69.2%.",
      "The stipulated test characteristics and prevalence are invented; actual interpretation needs validated clinical context and appropriate professional evaluation."
    ],
    "transfer": "At prevalence 50% and the same rates, calculate expected PPV.",
    "limit": "Mathematical teaching example only; no actual screening recommendation or medical advice."
  },
  {
    "id": "methods-residence-scale",
    "field": "Earth & environment",
    "title": "Two reservoirs, different time scales",
    "scene": "A water-system model compares two reservoirs with equal average stock but different balanced throughflows. A manager interprets residence time as the exact time for every particle.",
    "evidence": [
      "Reservoir A: volume 1200 L, flow 100 L/h.",
      "Reservoir B: volume 1200 L, flow 300 L/h.",
      "Assume steady volume and equal inflow/outflow for each.",
      "No tracer measurements or mixing information are supplied."
    ],
    "tasks": [
      "Calculate both inventory-based residence-time scales.",
      "Explain whether these values give individual particle travel times.",
      "Design a theoretical tracer-response comparison without assuming perfect mixing is established."
    ],
    "solution": [
      "A: 1200/100=12 h; B: 1200/300=4 h.",
      "No. Flow pathways and mixing can create a distribution of transit times.",
      "Define a conservative tracer model, a fixed input pulse, predicted output response and sampling times. Compare alternative mixing assumptions; a real study requires appropriate authorization and procedures."
    ],
    "transfer": "Find the scale if B doubles its volume with flow unchanged.",
    "limit": "Idealized accounting, not an operational drinking-water treatment procedure."
  },
  {
    "id": "methods-regret-decisions",
    "field": "Economics & decision science",
    "title": "The uncertain infrastructure choice",
    "scene": "An academy considers three fictional infrastructure choices. Scenario probabilities are unavailable, so the board compares maximum regret.",
    "evidence": [
      "Payoffs in scenario 1 and scenario 2: A=(80,10), B=(50,40), C=(65,30).",
      "All payoffs use the same invented units; larger is better.",
      "No scenario probabilities or nonfinancial measures are given."
    ],
    "tasks": [
      "Calculate the best available payoff in each scenario and every action's regret.",
      "Determine the minimax-regret choice.",
      "Compare expected values assuming equal probabilities, and discuss the distinction."
    ],
    "solution": [
      "Scenario maxima 80 and 40. A regrets (0,30), B (30,0), C (15,10).",
      "Maximum regrets 30,30,15; C minimizes the maximum.",
      "Equal-probability expected payoffs A=45, B=45, C=47.5. C also leads here, but these criteria need not agree; the equal-probability assumption is additional."
    ],
    "transfer": "If the probability of scenario 1 is 0.9, compare expected payoffs again.",
    "limit": "Fictional decision exercise, not a commercial valuation or investment recommendation."
  },
  {
    "id": "methods-causal-graphs",
    "field": "Research & knowledge",
    "title": "The tutoring study that cannot yet prove causation",
    "scene": "An observational study reports higher later scores for learners who volunteer for tutoring. Prior achievement differs between the groups.",
    "evidence": [
      "Tutoring group: mean prior score 75, later score 85.",
      "Comparison group: mean prior score 60, later score 70.",
      "No random assignment, individual records or uncertainty estimates are supplied.",
      "Hypothesis: prior achievement affects participation and later score."
    ],
    "tasks": [
      "Draw a causal diagram and identify a backdoor path.",
      "Compare the later-score gap and the change in each group mean.",
      "Explain why neither contrast alone establishes an effect; propose a stronger design."
    ],
    "solution": [
      "Prior achievement → tutoring and prior achievement → later score create a backdoor path; tutoring → later score is the hypothesized effect.",
      "Later gap=15 points; both group means rise by 10. Difference in changes=0 in the reported aggregates.",
      "Without defensible design assumptions, comparability and uncertainty, neither identifies the causal effect. A prospective randomized study where appropriate, or a justified observational adjustment design, would offer stronger evidence."
    ],
    "transfer": "Describe a plausible unmeasured common cause and how it might bias the comparison.",
    "limit": "Synthetic group averages; no actual study participants or causal finding."
  }
,

  {
    "id": "research-bayesian-evidence",
    "field": "Logic & reasoning",
    "title": "The arithmetic of changing your mind — investigation",
    "scene": "An archivist sees a marker on a fictional document. The marker is common among rare documents but also occurs on ordinary ones.",
    "evidence": [
      "Prior probability of unusual class: 0.10.",
      "Marker probability given unusual class: 0.80.",
      "Marker probability given ordinary class: 0.20."
    ],
    "tasks": [
      "Calculate the prior odds and likelihood ratio.",
      "Calculate posterior odds and convert them to probability.",
      "Recalculate if the prior is 0.50; explain why this does not establish document authenticity."
    ],
    "solution": [
      "Prior odds are 1:9; likelihood ratio 0.8/0.2=4.",
      "Posterior odds are 4:9; probability 4/13≈0.308.",
      "With equal prior odds, posterior odds 4:1 give probability 0.8; the model depends on assumed class rates and marker validity."
    ],
    "transfer": "If the marker occurs equally often in both classes, calculate the posterior for the original prior.",
    "limit": "Fictional probabilities; no actual authenticity determination."
  },
  {
    "id": "research-fixed-point-stability",
    "field": "Systems thinking",
    "title": "Why equilibrium does not guarantee recovery — investigation",
    "scene": "A fictional controller keeps a variable at ten when perfectly initialized, but a small disturbance grows on successive updates.",
    "evidence": [
      "F(x)=10+a(x−10).",
      "Initial state x₀=14.",
      "Compare a=0.6, −0.6 and 1.2."
    ],
    "tasks": [
      "Verify that ten is a fixed point for all three rules.",
      "Compute the first two steps for each multiplier.",
      "Classify the behavior and explain why local linearization cannot settle all nonlinear cases."
    ],
    "solution": [
      "F(10)=10 in each case.",
      "For 0.6: 12.4,11.44; for −0.6: 7.6,11.44; for 1.2: 14.8,15.76.",
      "The first two contract, the third expands; nonlinear derivatives may differ away from the fixed point."
    ],
    "transfer": "Compare trajectories starting at six with the same multipliers.",
    "limit": "An ideal scalar discrete model, not a validated controller."
  },
  {
    "id": "research-least-squares",
    "field": "Mathematics & statistics",
    "title": "Fitting a line by minimizing a geometric error — investigation",
    "scene": "A fictional measuring instrument produces two paired readings; a learner must choose a slope rather than draw a line by eye.",
    "evidence": [
      "x=(1,2,3), y=(2,3,5).",
      "Fit y=bx without an intercept.",
      "Compare b=1.5 and the exact least-squares minimizer."
    ],
    "tasks": [
      "Compute Σxy, Σx² and b.",
      "Calculate residuals and verify their dot product with x.",
      "Compare squared error with b=1.5; discuss a possible model limitation."
    ],
    "solution": [
      "Σxy=23, Σx²=14, b=23/14.",
      "Residuals (5/14,−4/14,1/14); dot product (5−8+3)/14=0.",
      "Optimal squared error=42/196=3/14; at b=1.5 it is 0.5. A forced origin may be inappropriate."
    ],
    "transfer": "Explain what changes if every explanatory value equals zero.",
    "limit": "Synthetic measurements; no statistical generalization established."
  },
  {
    "id": "research-buffer-equilibrium",
    "field": "Scientific inquiry",
    "title": "How an equilibrium resists chemical disturbance — investigation",
    "scene": "Two hypothetical mixtures have equal acid-to-base ratios but different total amounts.",
    "evidence": [
      "Hypothetical pKa=5.0.",
      "Initial acid 0.10 mol, conjugate base 0.10 mol.",
      "A stipulated conversion moves 0.02 mol from base to acid."
    ],
    "tasks": [
      "Find the initial ideal pH.",
      "Calculate the new amounts and pH.",
      "Compare with a buffer initially containing 0.20 mol of each component under the same conversion."
    ],
    "solution": [
      "Initial ratio=1, pH≈5.",
      "New ratio=0.08/0.12; pH≈4.824.",
      "New ratio=0.18/0.22; pH≈4.913. The larger reservoir produces a smaller shift."
    ],
    "transfer": "Explain why the formula fails if the conjugate base is fully depleted.",
    "limit": "Paper-only ideal equilibrium calculation; no chemical handling instructions."
  },
  {
    "id": "research-design-tolerance-stack",
    "field": "Engineering & design",
    "title": "Engineering a fit before manufacturing it — investigation",
    "scene": "A hypothetical prototype fits at nominal dimensions but two allowed extremes overlap.",
    "evidence": [
      "Opening 30.0±0.10 mm.",
      "Insert 29.8±0.15 mm.",
      "Required clearance at least 0.05 mm."
    ],
    "tasks": [
      "Calculate nominal and worst-case clearance bounds.",
      "Determine whether the current drawing guarantees the requirement.",
      "Find the minimum nominal opening if other tolerances and insert dimensions remain unchanged."
    ],
    "solution": [
      "Nominal 0.20; bounds −0.05 to 0.45 mm.",
      "No, the worst case is below 0.05 mm.",
      "Require A₀−29.8−0.25≥0.05, so A₀≥30.10 mm."
    ],
    "transfer": "Explain how correlated dimensions might change the attainable extreme combinations.",
    "limit": "Simplified linear geometry, not a certified mechanical design."
  },
  {
    "id": "research-moral-framing",
    "field": "Philosophy & human inquiry",
    "title": "From spontaneous judgment to defensible moral reasoning — investigation",
    "scene": "A fictional academy committee reads equivalent descriptions: eighty learners retain access, or twenty learners lose access.",
    "evidence": [
      "Policy X: 80 of 100 learners retain access, 20 lose access.",
      "Policy Y describes precisely the same outcome using loss wording.",
      "No differences in costs, affected people or uncertainty are stipulated."
    ],
    "tasks": [
      "Identify what differs and what remains fixed.",
      "State a principle for assessing the policy and apply it to both frames.",
      "Construct a changed case with a morally relevant difference and explain why it might alter judgment."
    ],
    "solution": [
      "Only description changes; stipulated outcomes and affected people are identical.",
      "A principle grounded in access and equal treatment should evaluate the identical facts consistently.",
      "For example, a disproportionate loss imposed on those with no alternatives could be relevant to fairness; this is a changed case, not mere framing."
    ],
    "transfer": "Compare equal-total outcomes with different distributions of benefits and justify your distinction.",
    "limit": "Hypothetical philosophical exercise; no empirical claim about actual participants."
  },
  {
    "id": "research-dynamic-programming",
    "field": "Computer science & AI",
    "title": "From exhaustive search to reusable subproblems — investigation",
    "scene": "A route planner repeatedly recomputes the cheapest path to the same stop.",
    "evidence": [
      "Allowed moves: +1 or +2.",
      "Arrival costs (2,5,1,4,2).",
      "D[0]=0; D[1]=2."
    ],
    "tasks": [
      "Derive the recurrence from the two possible predecessors.",
      "Compute D[2] through D[5] and reconstruct a cheapest route.",
      "Compare the result with a greedy rule that chooses the cheapest next arrival, and explain why local choices are not a proof of optimality."
    ],
    "solution": [
      "D[i]=c[i]+min(D[i−1],D[i−2]).",
      "D[2]=5,D[3]=3,D[4]=7,D[5]=5; route 0→1→3→5.",
      "Greedy also selects 1,3,5 in this example, but agreement in one instance proves nothing. A different cost sequence can make a locally cheap move lead to a costly continuation."
    ],
    "transfer": "Add a maximum of one two-step move and describe a suitable expanded state.",
    "limit": "Abstract route optimization, not a benchmark of any real routing system."
  },
  {
    "id": "research-standing-wave-modes",
    "field": "Physics & astronomy",
    "title": "How boundaries select the allowed frequencies — investigation",
    "scene": "A virtual string with fixed endpoints can vibrate in several distinct patterns.",
    "evidence": [
      "Ideal fixed-end string, L=0.5 m.",
      "Wave speed 12 m/s.",
      "Compare modes n=1,2,3."
    ],
    "tasks": [
      "Calculate all three wavelengths and frequencies.",
      "Locate the interior nodes for n=3.",
      "Calculate frequencies if tension is quadrupled at constant density and length."
    ],
    "solution": [
      "Wavelengths 1,0.5,1/3 m; frequencies 12,24,36 Hz.",
      "Nodes at L/3 and 2L/3, approximately 0.167 and 0.333 m.",
      "Speed doubles to 24 m/s; frequencies 24,48,72 Hz."
    ],
    "transfer": "Explain why replacing one fixed boundary with a different support changes the allowed modes.",
    "limit": "Idealized linear wave model; no actual measurements."
  },
  {
    "id": "research-population-logistic",
    "field": "Life sciences",
    "title": "The difference between growth and unlimited growth — investigation",
    "scene": "A hypothetical habitat population grows rapidly at first and more slowly near its modeled capacity.",
    "evidence": [
      "r=0.4 per time unit; K=200.",
      "Examine N=50,100,150 and 250.",
      "Use dN/dt=rN(1−N/K)."
    ],
    "tasks": [
      "Calculate modeled growth rates at the four states.",
      "Find the theoretical maximum rate and population.",
      "Explain what evidence would be needed before treating K as constant for an actual population."
    ],
    "solution": [
      "Rates 15,20,15,−25 per time unit.",
      "Maximum at N=100; rate 20.",
      "Repeated observations under comparable conditions, resource measurements and model comparisons would help assess whether the parameter is stable."
    ],
    "transfer": "Compare maximum growth when K doubles but r remains fixed.",
    "limit": "Synthetic ecological model, not advice for managing real populations."
  },
  {
    "id": "research-reservoir-residence",
    "field": "Earth & environmental systems",
    "title": "Why a steady reservoir still contains moving material — investigation",
    "scene": "A fictional reservoir remains at the same water level while clean inflow replaces tracer-containing water.",
    "evidence": [
      "V=600 m³, Q=60 m³/day.",
      "Initial tracer concentration=8 arbitrary units/m³.",
      "Incoming tracer concentration=2 units/m³."
    ],
    "tasks": [
      "Write the concentration equation and compute τ.",
      "Calculate concentrations after 10 and 20 days.",
      "Explain why the final concentration is not zero and identify a mixing limitation."
    ],
    "solution": [
      "dC/dt=(2−C)/10; τ=10 days.",
      "C(10)=2+6/e≈4.207; C(20)=2+6/e²≈2.812.",
      "The inlet supplies tracer continuously; imperfect mixing could produce different local concentrations."
    ],
    "transfer": "Compute the new time scale if throughflow doubles while volume remains constant.",
    "limit": "Ideal reservoir simulation, not a real water-quality assessment."
  },
  {
    "id": "research-game-best-responses",
    "field": "Economics & decision science",
    "title": "When individually rational choices create collective dilemmas — investigation",
    "scene": "Two hypothetical teams would both benefit from cooperating, but each can gain by withholding when the other cooperates.",
    "evidence": [
      "C,C=(4,4); C,W=(1,6); W,C=(6,1); W,W=(2,2).",
      "Players choose simultaneously; first payoff belongs to player 1.",
      "Treat payoffs as stipulated preferences."
    ],
    "tasks": [
      "Find each player's best responses.",
      "Identify the pure equilibrium and compare it with mutual cooperation.",
      "Recompute the result if withholding against a cooperator pays 3 instead of 6, and withholding against withholding still pays 2."
    ],
    "solution": [
      "W beats C against either opponent action for both players.",
      "W,W is unique; each receives 2 rather than 4 at C,C.",
      "Against C, C now gives 4 rather than 3; against W, W gives 2 rather than 1. Both C,C and W,W are pure equilibria."
    ],
    "transfer": "Explain how a credible agreement could change the payoffs or feasible strategies.",
    "limit": "Fictional strategic model; no claim about real participants' preferences."
  },
  {
    "id": "research-power-and-effects",
    "field": "Research & knowledge",
    "title": "Planning an investigation around evidence rather than significance — investigation",
    "scene": "Two hypothetical investigations estimate the same mean difference, but the smaller study has a much wider uncertainty interval.",
    "evidence": [
      "Two independent groups with known σ=12.",
      "Compare n=36 and n=144 per group.",
      "Use normal-model interval half-width 1.96×SE."
    ],
    "tasks": [
      "Compute both standard errors.",
      "Compute corresponding interval half-widths.",
      "Explain why sample size alone cannot establish a causal effect."
    ],
    "solution": [
      "SE=12√(2/36)≈2.828 and 12√(2/144)≈1.414.",
      "Half-widths approximately 5.54 and 2.77.",
      "Selection, confounding, measurement quality and design assumptions still affect causal identification."
    ],
    "transfer": "Explain how correlated observations might alter the independent-sample formula.",
    "limit": "Synthetic planning illustration; not a real study or power guarantee."
  }

,

  {
    "id": "analysis-mathematical-induction",
    "field": "Logic & reasoning",
    "title": "Mathematical induction and recursive proof — evidence investigation",
    "scene": "A student checks the first hundred sums of odd numbers and claims the identity is proved.",
    "evidence": [
      "Claim: sum of the first n positive odd integers equals n².",
      "The next term after n terms is 2n+1.",
      "Domain: integers n≥1."
    ],
    "tasks": [
      "Verify the base case.",
      "Prove the conditional step algebraically.",
      "Explain the scope of a base case at n=3."
    ],
    "solution": [
      "At n=1 both expressions equal one.",
      "Assume S(k)=k²; S(k+1)=k²+2k+1=(k+1)².",
      "The chain starting at three proves n≥3 only; earlier cases need separate proof."
    ],
    "transfer": "Prove that the sum of the first n positive even integers is n(n+1).",
    "limit": "A formal proof exercise on the specified integer domain."
  },
  {
    "id": "analysis-markov-states",
    "field": "Systems thinking",
    "title": "Markov transitions and stationary distributions — evidence investigation",
    "scene": "A fictional activity system switches between two states at stipulated fixed probabilities.",
    "evidence": [
      "A→B probability 0.25; B→A probability 0.50.",
      "Initial A probability 0.20.",
      "Use the recurrence pₙ₊₁=0.5+0.25pₙ."
    ],
    "tasks": [
      "Calculate stationary probability.",
      "Calculate the first two updates.",
      "Explain whether stationarity fixes individual states."
    ],
    "solution": [
      "p*=2/3.",
      "p₁=0.55; p₂=0.6375.",
      "No; both transition probabilities remain positive."
    ],
    "transfer": "Analyze a=b=1 and describe why a stationary distribution need not attract every initial distribution.",
    "limit": "Ideal two-state stochastic model, not an observed behavior forecast."
  },
  {
    "id": "analysis-constrained-optimization",
    "field": "Mathematics & statistics",
    "title": "Constrained optimization and feasible boundaries — evidence investigation",
    "scene": "A virtual designer must maximize an area using a weighted resource budget.",
    "evidence": [
      "Constraint 3x+y=18, x,y≥0.",
      "Objective xy.",
      "Feasible x interval [0,6]."
    ],
    "tasks": [
      "Substitute and differentiate.",
      "Find the optimum and endpoint values.",
      "Verify by completing the square."
    ],
    "solution": [
      "A=18x−3x²; A′=18−6x.",
      "x=3,y=9,A=27; endpoints give zero.",
      "A=27−3(x−3)², establishing the maximum."
    ],
    "transfer": "Impose x≤2 and determine the new maximizing values.",
    "limit": "Ideal continuous resource model, not a physical construction plan."
  },
  {
    "id": "analysis-hess-enthalpy",
    "field": "Scientific inquiry",
    "title": "Hess's law and thermochemical cycles — evidence investigation",
    "scene": "A paper-only thermochemical table lists two routes between identical endpoint states.",
    "evidence": [
      "Fictional A→B +30 kJ.",
      "B→C −70 kJ.",
      "A→D +15 kJ; matching states and amounts."
    ],
    "tasks": [
      "Calculate A→C.",
      "Calculate D→C.",
      "Explain why reaction rate is undetermined."
    ],
    "solution": [
      "−40 kJ.",
      "D→A −15; D→C −55 kJ.",
      "The enthalpy difference does not specify kinetics or activation barriers."
    ],
    "transfer": "Calculate the enthalpy change of twice the stipulated C→A reaction.",
    "limit": "Fictional paper-only energy accounting; no chemical handling."
  },
  {
    "id": "analysis-dimensional-similarity",
    "field": "Engineering & design",
    "title": "Dimensional analysis and physical similarity — evidence investigation",
    "scene": "A virtual gravity-based prototype scales length fourfold at fixed acceleration.",
    "evidence": [
      "ℓ has dimension L; g has L/T².",
      "Assume time depends only on these quantities.",
      "Scale ℓ by nine while holding g fixed."
    ],
    "tasks": [
      "Match exponents in ℓᵃgᵇ.",
      "Find the time-scale ratio.",
      "Explain why dimensions cannot determine C."
    ],
    "solution": [
      "a=1/2,b=−1/2.",
      "The ratio is three.",
      "A dimensionless multiplier leaves dimensions unchanged."
    ],
    "transfer": "Derive a characteristic speed scale using only ℓ and g.",
    "limit": "Ideal dimensional argument, not a verified engineering design."
  },
  {
    "id": "analysis-distributive-justice",
    "field": "Philosophy & human inquiry",
    "title": "Distributive justice and competing welfare criteria — evidence investigation",
    "scene": "A fictional committee must distribute learning opportunities among three recipients.",
    "evidence": [
      "A=(10,4,2), B=(6,5,4), C=(5,5,5).",
      "All units are fictional and stipulated comparable.",
      "Compare total and minimum benefit."
    ],
    "tasks": [
      "Calculate each total and minimum.",
      "Rank the choices under both criteria.",
      "Identify a relevant omitted consideration."
    ],
    "solution": [
      "Totals 16,15,15; minima 2,4,5.",
      "Additive total favors A; maximum-minimum favors C.",
      "Basic needs or rights might justify a constraint before optional benefits are compared."
    ],
    "transfer": "Construct equal-total allocations with unequal minima and justify a choice.",
    "limit": "Hypothetical ethical analysis, not a real policy recommendation."
  },
  {
    "id": "analysis-information-entropy",
    "field": "Computer science & AI",
    "title": "Shannon entropy and expected information — evidence investigation",
    "scene": "A virtual symbol stream favors one of two possible symbols.",
    "evidence": [
      "Binary probabilities 0.5 and 0.25.",
      "Use log₂ and zero-probability limits.",
      "Compare independent fair draws with repeated copies of one fair draw."
    ],
    "tasks": [
      "Calculate both entropies.",
      "Compare joint entropy of two independent draws and two copies.",
      "Explain why actual code length can differ."
    ],
    "solution": [
      "1 bit and approximately 0.811 bits.",
      "Independent pair: 2 bits; identical copies: 1 bit.",
      "Code lengths are integers; coding overhead and source structure matter."
    ],
    "transfer": "Calculate entropy for four equally probable outcomes and compare with two.",
    "limit": "Stipulated distributions, not actual compression measurements."
  },
  {
    "id": "analysis-escape-energy",
    "field": "Physics & astronomy",
    "title": "Gravitational potential and escape energy — evidence investigation",
    "scene": "A virtual planetary model doubles radial distance from the same central mass.",
    "evidence": [
      "Normalized GM=18 and radius 4.",
      "Assume ideal isolated spherical Newtonian mass.",
      "Compare with radius 8."
    ],
    "tasks": [
      "Compute circular and escape speeds at radius 4.",
      "Compute escape speed at radius 8.",
      "Explain why energy alone does not specify a trajectory."
    ],
    "solution": [
      "Circular √4.5≈2.121; escape 3.",
      "Escape √4.5≈2.121.",
      "Direction, collision, other bodies and drag are not specified."
    ],
    "transfer": "Double both GM and r and calculate the new speed ratio.",
    "limit": "Abstract gravitational model, not operational flight guidance."
  },
  {
    "id": "analysis-genetic-linkage",
    "field": "Life sciences",
    "title": "Genetic linkage and recombination frequencies — evidence investigation",
    "scene": "A fictional cross yields frequent parental classes and less frequent recombinant classes.",
    "evidence": [
      "Parental counts 72,68.",
      "Recombinant counts 18,22.",
      "Total 180 fictional observations."
    ],
    "tasks": [
      "Estimate recombination fraction.",
      "Calculate expected class counts under fitted symmetry.",
      "Calculate approximate binomial standard error."
    ],
    "solution": [
      "40/180=2/9≈0.222.",
      "Parental 70 each; recombinant 20 each.",
      "√[(2/9)(7/9)/180]≈0.031, assuming independence and correct classification."
    ],
    "transfer": "Compare the standard error with four times as many observations at the same fraction.",
    "limit": "Synthetic inheritance model, not genetic health interpretation."
  },
  {
    "id": "analysis-adiabatic-lapse",
    "field": "Earth & environmental systems",
    "title": "Adiabatic cooling and atmospheric stability — evidence investigation",
    "scene": "A virtual dry parcel rises one kilometer where the environment cools 6 K/km.",
    "evidence": [
      "Initial temperature 25°C for both.",
      "Γd=9.8 K/km.",
      "Γe=5 or 11 K/km; displacement 0.5 km."
    ],
    "tasks": [
      "Find the parcel temperature.",
      "Find both environmental temperatures and differences.",
      "Classify the dry restoring or reinforcing tendency."
    ],
    "solution": [
      "20.1°C.",
      "22.5°C and 19.5°C; differences −2.4 K and +0.6 K.",
      "First restoring, second reinforcing under dry assumptions."
    ],
    "transfer": "Explain why using the dry lapse rate for saturated rising air can mislead.",
    "limit": "Ideal stipulated atmospheric profile, not a real forecast."
  },
  {
    "id": "analysis-social-marginal-cost",
    "field": "Economics & decision science",
    "title": "Marginal social cost and external effects — evidence investigation",
    "scene": "A fictional activity creates a marginal cost borne by third parties.",
    "evidence": [
      "MB=30−q.",
      "MPC=6+q; marginal external damage=6.",
      "Continuous nonnegative q, competitive benchmark."
    ],
    "tasks": [
      "Calculate private and social quantities.",
      "Find triangular welfare loss.",
      "Identify a missing institutional or distributional consideration."
    ],
    "solution": [
      "Private 12, social 9.",
      "Base 3 and height 6 give loss 9 tokens.",
      "Affected groups may bear different damages and policy costs."
    ],
    "transfer": "Set external marginal damage to zero and compare both quantities.",
    "limit": "Fictional partial-equilibrium exercise, not real economic policy advice."
  },
  {
    "id": "analysis-randomization-inference",
    "field": "Research & knowledge",
    "title": "Randomization inference and sharp null hypotheses — evidence investigation",
    "scene": "A miniature fictional trial allocates exactly two of four units to treatment.",
    "evidence": [
      "Outcomes 2,4,6,8; exactly two treated.",
      "All six assignments are equally likely; observed treated pair 6,8.",
      "Statistic: treated mean minus control mean; absolute two-sided tail."
    ],
    "tasks": [
      "Enumerate the six statistic values.",
      "Calculate the observed difference and exact p-value.",
      "Explain why the result does not give the probability of the null."
    ],
    "solution": [
      "−4,−2,0,0,2,4.",
      "Observed 4; two extreme assignments give 1/3.",
      "The probability is conditional on the specified null and random assignment."
    ],
    "transfer": "Compare the prespecified one-sided positive tail with the two-sided result.",
    "limit": "Synthetic exact randomization exercise, not real research findings."
  }

,

  {
    "id": "depth-inclusion-exclusion",
    "field": "Logic & reasoning",
    "title": "Inclusion–exclusion and overlapping evidence — evidence investigation",
    "scene": "A fictional library report counts learners in three overlapping study groups.",
    "evidence": [
      "Three fictional groups A,B,C have sizes 20,18,15.",
      "Pairwise intersection sizes AB=6, AC=5, BC=4.",
      "The triple intersection contains 2 people."
    ],
    "tasks": [
      "Calculate the union size.",
      "Calculate how many members belong to A only.",
      "Explain why the triple intersection is added back."
    ],
    "solution": [
      "20+18+15−6−5−4+2=40.",
      "20−6−5+2=11.",
      "Triple members were removed three times after being counted three times, so add them once."
    ],
    "transfer": "Calculate how many learners are in exactly two groups.",
    "limit": "Synthetic finite-set accounting; not observed learner data."
  },
  {
    "id": "depth-queue-utilization",
    "field": "Systems thinking",
    "title": "Queue utilization and nonlinear waiting — evidence investigation",
    "scene": "A hypothetical help desk has an average service rate only slightly above its arrival rate.",
    "evidence": [
      "Ideal M/M/1 system with μ=15 per hour.",
      "Compare arrival rates λ=5,10,14 per hour.",
      "Assume stationary operation and independent exponential service."
    ],
    "tasks": [
      "Calculate each utilization.",
      "Find total mean time and mean queue wait for each.",
      "Explain why the formula does not apply at λ=15."
    ],
    "solution": [
      "ρ=1/3,2/3,14/15.",
      "W=6,12,60 minutes; mean service=4 minutes, so Wq=2,8,56 minutes.",
      "At equal rates the model has no stationary distribution with finite mean time."
    ],
    "transfer": "Compare λ=10 with service capacities 15 and 20 per hour.",
    "limit": "Ideal queueing model, not measured service performance."
  },
  {
    "id": "depth-orthogonal-basis",
    "field": "Mathematics & statistics",
    "title": "Orthogonal bases and vector decomposition — evidence investigation",
    "scene": "A fictional data representation rotates its coordinate axes without changing the underlying vector.",
    "evidence": [
      "u=(1,1) and w=(1,−1).",
      "Vector v=(6,2).",
      "Both basis vectors have squared norm 2."
    ],
    "tasks": [
      "Verify orthogonality.",
      "Compute the two expansion coefficients.",
      "Reconstruct v and compare its squared norm with coefficient contributions."
    ],
    "solution": [
      "u·w=1−1=0.",
      "Coefficients (6+2)/2=4 and (6−2)/2=2.",
      "4u+2w=(6,2); squared norm 40=2×16+2×4."
    ],
    "transfer": "Normalize u and w and recompute the coordinates of v.",
    "limit": "Exact Euclidean vector calculation."
  },
  {
    "id": "depth-reaction-order",
    "field": "Scientific inquiry",
    "title": "Reaction order and initial-rate inference — evidence investigation",
    "scene": "A fictional initial-rate table contains three concentration combinations.",
    "evidence": [
      "Synthetic concentrations A,B: (1,1), (2,1), (1,3).",
      "Corresponding initial rates: 2,8,6 in consistent arbitrary units.",
      "Assume r=kAᵐBⁿ."
    ],
    "tasks": [
      "Find m and n.",
      "Determine k in the stipulated units.",
      "Predict the rate at A=2,B=3 and describe a needed independent check."
    ],
    "solution": [
      "m=2,n=1.",
      "k=2.",
      "Predicted rate 2×4×3=24; compare with an independently supplied hypothetical observation."
    ],
    "transfer": "Explain how changing temperature across rows could confound inference of reaction order.",
    "limit": "Paper-only synthetic kinetic inference; no chemical handling."
  },
  {
    "id": "depth-elastic-deformation",
    "field": "Engineering & design",
    "title": "Stress, strain and linear elastic models — evidence investigation",
    "scene": "A virtual bar is compared with a second bar of twice the cross-sectional area.",
    "evidence": [
      "Normalized F=30,L₀=3,A=5,E=900.",
      "Second virtual bar has area 10, other inputs unchanged.",
      "Use only the stipulated linear elastic model."
    ],
    "tasks": [
      "Calculate stress and strain for the first bar.",
      "Calculate extension for both bars.",
      "Explain why no safety conclusion follows."
    ],
    "solution": [
      "Stress=6; strain=6/900=1/150.",
      "Extension=0.02; second bar=0.01.",
      "No strength, buckling, geometry verification or real material data are supplied."
    ],
    "transfer": "Find how the extension changes if both length and area double.",
    "limit": "Ideal symbolic engineering exercise, not structural or fabrication guidance."
  },
  {
    "id": "depth-collective-ranking",
    "field": "Philosophy & human inquiry",
    "title": "Collective preference cycles and social choice — evidence investigation",
    "scene": "A fictional three-person committee has three consistent but different rankings.",
    "evidence": [
      "Voter 1: A>B>C; voter 2: B>C>A; voter 3: C>A>B.",
      "Use pairwise majority comparisons.",
      "Also compare a positional rule assigning 2,1,0 points."
    ],
    "tasks": [
      "Calculate the winner of each pairwise comparison.",
      "Calculate all three positional scores.",
      "Explain why choosing a tie-break or agenda rule involves additional procedural assumptions."
    ],
    "solution": [
      "A beats B 2–1; B beats C 2–1; C beats A 2–1.",
      "Each receives 3 points.",
      "The scores alone do not identify a unique choice; procedures and fairness criteria need justification."
    ],
    "transfer": "Replace voter 3's ranking with A>C>B and recompute pairwise results.",
    "limit": "Hypothetical institutional reasoning, not real election advice."
  },
  {
    "id": "depth-topological-order",
    "field": "Computer science & AI",
    "title": "Topological sorting and dependency constraints — evidence investigation",
    "scene": "A fictional project has tasks with prerequisite relationships.",
    "evidence": [
      "Vertices A,B,C,D,E.",
      "Edges A→C,B→C,C→D,B→E.",
      "Use alphabetical tie-breaking among available vertices."
    ],
    "tasks": [
      "Track initial indegrees and each removal.",
      "Verify the resulting order against every edge.",
      "Add D→A and explain what changes."
    ],
    "solution": [
      "Initial indegrees A=0,B=0,C=2,D=1,E=1; order A,B,C,D,E.",
      "Each edge points forward in the order.",
      "A→C→D→A is a directed cycle; no topological order exists."
    ],
    "transfer": "Find a second valid ordering for the original graph using a different tie rule.",
    "limit": "Abstract dependency graph; not a real project schedule."
  },
  {
    "id": "depth-thermal-conduction",
    "field": "Physics & astronomy",
    "title": "Thermal conduction and steady heat flux — evidence investigation",
    "scene": "A hypothetical two-layer slab has one layer with twice the thermal resistance of the other.",
    "evidence": [
      "Ideal layers R₁=1,R₂=3 K/W.",
      "Boundary temperatures 30°C and 10°C.",
      "Neglect contact resistance and other heat transfer modes."
    ],
    "tasks": [
      "Calculate steady power.",
      "Calculate each layer's temperature drop and interface temperature from the hot side.",
      "Explain which assumptions would fail in transient heating."
    ],
    "solution": [
      "20/4=5 W.",
      "Drops 5 K and 15 K; interface 25°C.",
      "Thermal energy storage changes the profile; steady common power need not hold instantly."
    ],
    "transfer": "Double both layer resistances and compare steady power.",
    "limit": "Ideal plane-layer transport; not an actual thermal design."
  },
  {
    "id": "depth-diversity-index",
    "field": "Life sciences",
    "title": "Species diversity and effective species numbers — evidence investigation",
    "scene": "Two fictional survey plots each contain four species, but one is strongly dominated by a single species.",
    "evidence": [
      "Synthetic counts A=(25,25,25,25).",
      "Counts B=(70,10,10,10).",
      "Both samples total 100 individuals."
    ],
    "tasks": [
      "Calculate proportions and richness for both.",
      "Compute Shannon diversity using natural logarithms.",
      "Compute effective diversity and explain a sampling limitation."
    ],
    "solution": [
      "Both richness 4; proportions as given by division by 100.",
      "A=ln4≈1.3863; B≈0.94045.",
      "Effective diversity A=4, B≈2.56; unequal detection can distort recorded abundance."
    ],
    "transfer": "Compare two samples with identical relative abundances but different total counts.",
    "limit": "Synthetic ecological statistics; not a real biodiversity or conservation assessment."
  },
  {
    "id": "depth-sediment-budget",
    "field": "Earth & environmental systems",
    "title": "Sediment continuity and channel storage — evidence investigation",
    "scene": "A virtual river reach receives more sediment than is exported during a stipulated interval.",
    "evidence": [
      "Hypothetical reach input 80 and tributary 20 units/day.",
      "Output 110 units/day; measured storage change −6 units/day.",
      "No other terms are initially listed."
    ],
    "tasks": [
      "Calculate the predicted storage change.",
      "Find the residual measured minus predicted.",
      "Give two possible explanations without claiming a mechanism is established."
    ],
    "solution": [
      "80+20−110=−10 per day.",
      "Residual −6−(−10)=+4 per day.",
      "An omitted input or uncertainty in output/storage measurements could account for it."
    ],
    "transfer": "Compute four-day storage change if output drops to 90 after the first day.",
    "limit": "Synthetic sediment budget, not river engineering or hazard prediction."
  },
  {
    "id": "depth-public-good",
    "field": "Economics & decision science",
    "title": "Public goods and voluntary contribution incentives — evidence investigation",
    "scene": "Two fictional participants benefit from a shared resource regardless of who contributes.",
    "evidence": [
      "Three hypothetical participants; one contribution costs 1 token.",
      "Each contribution produces 0.4 benefit for each participant.",
      "Choices are independent binary contributions."
    ],
    "tasks": [
      "Find the private net change from contributing.",
      "Find the combined net change per contribution.",
      "Compare total net benefit when zero versus all three contribute."
    ],
    "solution": [
      "0.4−1=−0.6.",
      "3×0.4−1=+0.2.",
      "Zero contributions yields zero; three yields collective gain 0.6 tokens."
    ],
    "transfer": "Find the per-person benefit threshold at which a contribution breaks even privately.",
    "limit": "Fictional payoff model, not evidence about actual behavior or policy advice."
  },
  {
    "id": "depth-difference-in-differences",
    "field": "Research & knowledge",
    "title": "Difference-in-differences and comparison trends — evidence investigation",
    "scene": "A fictional program is introduced while both participating and comparison groups improve.",
    "evidence": [
      "Fictional treated means: pre 40, post 58.",
      "Comparison means: pre 44, post 54.",
      "An earlier period gives treated 34 and comparison 38."
    ],
    "tasks": [
      "Compute both changes and the difference-in-differences contrast.",
      "Compare earlier pre-period trends.",
      "Explain why matching earlier changes cannot establish parallel counterfactual trends after treatment."
    ],
    "solution": [
      "Changes 18 and 10; contrast 8.",
      "Both groups rose by 6 from the earlier period to pre.",
      "Pre-trend agreement is informative but future untreated trends are unobserved; differential shocks may occur."
    ],
    "transfer": "Recompute if the comparison post mean is 62 and interpret the descriptive contrast.",
    "limit": "Synthetic group means; no actual causal finding."
  }

,

  {
    "id": "inquiry-conditional-independence",
    "field": "Logic & reasoning",
    "title": "Conditional independence and evidence factorization — evidence investigation",
    "scene": "A synthetic archive pools reports from two environments with different event rates.",
    "evidence": [
      "Two equally likely strata.",
      "Within first stratum A and B are independent with probability 0.6 each.",
      "Within second stratum each has probability 0.2 and they are independent."
    ],
    "tasks": [
      "Compute each marginal probability.",
      "Compute the pooled joint probability.",
      "Compare with the marginal product and state what can be concluded."
    ],
    "solution": [
      "P(A)=P(B)=0.4.",
      "Joint=(0.36+0.04)/2=0.20.",
      "Marginal product=0.16; the events are not marginally independent."
    ],
    "transfer": "Repeat when both strata have event probability 0.6 and explain the difference.",
    "limit": "Stipulated probabilities, not evidence about real reports."
  },
  {
    "id": "inquiry-competing-time-scales",
    "field": "Systems thinking",
    "title": "Competing time scales and coupled relaxation — evidence investigation",
    "scene": "A fictional sensor combines fast and slow relaxing signals.",
    "evidence": [
      "x₀=2,y₀=1; rates a=1,b=0.25.",
      "Measure x+y at t=0 and t=4.",
      "Both deviations are positive and independent."
    ],
    "tasks": [
      "Calculate time constants.",
      "Calculate x,y and total at t=4.",
      "Identify the dominant component and state why the approximation is conditional."
    ],
    "solution": [
      "1 and 4 time units.",
      "x=2e⁻⁴≈0.0366,y=e⁻¹≈0.3679,total≈0.4045.",
      "The slow term dominates at this time; different amplitudes or coupling may change the comparison."
    ],
    "transfer": "Find the time at which x and y become equal for these initial values and rates.",
    "limit": "Ideal uncoupled mathematical relaxation, not a real system forecast."
  },
  {
    "id": "inquiry-covariance-correlation",
    "field": "Mathematics & statistics",
    "title": "Covariance, correlation and linear dependence — evidence investigation",
    "scene": "A virtual dataset has perfectly symmetric curved dependence.",
    "evidence": [
      "x=(−2,0,2), y=(4,0,4).",
      "Use population means and denominator 3.",
      "Both variables are nonconstant."
    ],
    "tasks": [
      "Compute both means.",
      "Compute population covariance.",
      "Explain why independence does not follow."
    ],
    "solution": [
      "μx=0; μy=8/3.",
      "Products cancel, so covariance=0.",
      "Y=X² exactly; knowing X determines Y despite zero correlation."
    ],
    "transfer": "Replace y with −3x+5 and compute the resulting correlation.",
    "limit": "Synthetic finite-population statistics; not a causal inference."
  },
  {
    "id": "inquiry-gibbs-equilibrium",
    "field": "Scientific inquiry",
    "title": "Gibbs energy and reaction equilibrium — evidence investigation",
    "scene": "A fictional reversible reaction has a quotient below its equilibrium constant.",
    "evidence": [
      "Dimensionless K=4.",
      "Compare Q=1,4,16.",
      "Compute ΔrG/(RT)=ln(Q/K)."
    ],
    "tasks": [
      "Calculate the three normalized Gibbs energy changes.",
      "Classify forward, equilibrium and reverse tendencies.",
      "Explain why the result does not specify reaction speed."
    ],
    "solution": [
      "−ln4,0,+ln4.",
      "Forward, equilibrium, reverse respectively.",
      "Rates depend on kinetic mechanisms and barriers absent from the model."
    ],
    "transfer": "Compare the magnitude of normalized Gibbs energy for reciprocal Q/K ratios.",
    "limit": "Paper-only thermodynamics; no chemical handling or procedure."
  },
  {
    "id": "inquiry-fault-tree-common-cause",
    "field": "Engineering & design",
    "title": "Fault trees and common-cause failure — evidence investigation",
    "scene": "A virtual redundant service relies on a single common resource.",
    "evidence": [
      "Shared event probability c=0.05.",
      "Conditional individual module failure probabilities 0.2 and 0.1.",
      "When the shared event occurs both fail; otherwise conditional failures are independent."
    ],
    "tasks": [
      "Calculate the conditional redundant failure probability.",
      "Combine with the shared event.",
      "Compare with ignoring the shared event and explain the limitation."
    ],
    "solution": [
      "0.2×0.1=0.02.",
      "0.05+0.95×0.02=0.069.",
      "Ignoring the shared event gives 0.02; the model needs defensible event probabilities and dependencies."
    ],
    "transfer": "Set the independent module probabilities to zero while preserving the shared event and interpret.",
    "limit": "Abstract reliability exercise; no actual safety guarantee."
  },
  {
    "id": "inquiry-virtue-practical-wisdom",
    "field": "Philosophy & human inquiry",
    "title": "Virtue ethics and practical wisdom — evidence investigation",
    "scene": "A fictional student discovers a collaborator's mistake shortly before a presentation.",
    "evidence": [
      "Fictional group report contains a consequential factual error.",
      "The collaborator can be contacted before publication.",
      "Correction is possible without hiding who is responsible."
    ],
    "tasks": [
      "Identify relevant virtues and competing considerations.",
      "Compare private correction before publication with knowingly leaving the error.",
      "Describe a changed circumstance that could require a different response."
    ],
    "solution": [
      "Honesty, courage, responsibility and care are relevant.",
      "Private correction can address the error while avoiding unnecessary humiliation; knowingly leaving it undermines accuracy.",
      "If immediate harm or a failed correction process changes the situation, broader escalation may be justified; explain why."
    ],
    "transfer": "Compare a virtue-based justification with a duty-based justification for correcting the same report.",
    "limit": "Hypothetical philosophical exercise; no universal prescription for actual conflicts."
  },
  {
    "id": "inquiry-prefix-codes",
    "field": "Computer science & AI",
    "title": "Prefix codes and uniquely decodable representation — evidence investigation",
    "scene": "A virtual archive encodes several symbols using variable-length bit strings.",
    "evidence": [
      "A=0, B=10, C=110, D=111.",
      "Probabilities 0.5,0.25,0.125,0.125.",
      "Received bits 011011110."
    ],
    "tasks": [
      "Check that the code is prefix-free.",
      "Decode the received bits.",
      "Calculate expected code length."
    ],
    "solution": [
      "Each codeword ends at a distinct leaf, and none is a prefix of another.",
      "0|110|111|10 gives ACDB.",
      "0.5+0.5+0.375+0.375=1.75 bits."
    ],
    "transfer": "Compute expected length when the four symbols instead have equal probability; compare with fixed two-bit coding.",
    "limit": "Abstract coding model, not a measured compression ratio."
  },
  {
    "id": "inquiry-polarization-intensity",
    "field": "Physics & astronomy",
    "title": "Polarization and Malus's law — evidence investigation",
    "scene": "A virtual optical analyzer rotates relative to a linearly polarized incident wave.",
    "evidence": [
      "Linearly polarized input intensity 100 arbitrary units.",
      "Ideal analyzer angles 0°,45°,60°,90°.",
      "Assume identical propagation medium and ideal polarizers."
    ],
    "tasks": [
      "Calculate all four transmitted intensities.",
      "Explain the difference between amplitude and intensity.",
      "Insert an ideal 45° polarizer between aligned input and a 90° analyzer; calculate final intensity."
    ],
    "solution": [
      "100,50,25,0.",
      "The field component scales as cos θ, intensity as its square.",
      "First transmits 50; the next is 45° relative to it and transmits 25."
    ],
    "transfer": "Calculate ideal final intensity for unpolarized input through two ideal polarizers at a relative angle of 60°.",
    "limit": "Ideal optical model, not instructions for physical apparatus."
  },
  {
    "id": "inquiry-osmotic-potential",
    "field": "Life sciences",
    "title": "Osmosis and water potential — evidence investigation",
    "scene": "A virtual membrane separates two compartments with different solute and pressure contributions.",
    "evidence": [
      "Compartment A: solute contribution −0.6, pressure +0.4.",
      "Compartment B: solute contribution −0.3, pressure zero.",
      "Use identical hypothetical potential units."
    ],
    "tasks": [
      "Calculate both total potentials.",
      "Determine the modeled initial direction.",
      "Find the pressure contribution in A that equalizes potentials."
    ],
    "solution": [
      "A=−0.2; B=−0.3.",
      "A toward B, from higher to lower potential.",
      "A pressure +0.3 gives −0.3, equal to B."
    ],
    "transfer": "Explain how permeability to a solute could change the long-run comparison.",
    "limit": "Synthetic membrane model; not health or clinical guidance."
  },
  {
    "id": "inquiry-radiative-forcing-response",
    "field": "Earth & environmental systems",
    "title": "Radiative imbalance and climate response time — evidence investigation",
    "scene": "A fictional climate model doubles effective heat capacity at unchanged forcing and restoring coefficient.",
    "evidence": [
      "Hypothetical F=3, λ=1.5 in consistent units.",
      "Two models have C=3 and C=6.",
      "Both start at T=0."
    ],
    "tasks": [
      "Find equilibrium anomaly for both.",
      "Calculate time constants.",
      "Compare anomalies at t=2 in each model."
    ],
    "solution": [
      "Both equilibrium anomalies are 2 K.",
      "τ=2 and 4 time units.",
      "At t=2: 2(1−e⁻¹)≈1.264 and 2(1−e⁻⁰⋅⁵)≈0.787 K."
    ],
    "transfer": "Explain how doubling λ at fixed C and F changes equilibrium and time constant.",
    "limit": "Ideal linear energy-balance illustration, not a regional climate prediction."
  },
  {
    "id": "inquiry-monopoly-markup",
    "field": "Economics & decision science",
    "title": "Monopoly output and marginal revenue — evidence investigation",
    "scene": "A fictional single-price seller lowers price to increase sales.",
    "evidence": [
      "Hypothetical demand P=30−2q.",
      "Constant marginal cost 6; no fixed costs.",
      "Assume nonnegative continuous quantity and single price."
    ],
    "tasks": [
      "Calculate monopoly output and price.",
      "Calculate the competitive benchmark quantity.",
      "Find the triangular modeled welfare loss."
    ],
    "solution": [
      "MR=30−4q=6 gives q=6,P=18.",
      "P=6 gives q=12.",
      "Base 6 and height 12 give loss 36 tokens."
    ],
    "transfer": "Compare benchmark outcomes when marginal cost rises to 10.",
    "limit": "Synthetic partial-equilibrium model, not actual market or investment advice."
  },
  {
    "id": "inquiry-interrater-agreement",
    "field": "Research & knowledge",
    "title": "Inter-rater agreement and chance correction — evidence investigation",
    "scene": "Two fictional coders label the same records and use similar category proportions.",
    "evidence": [
      "Synthetic agreement table: both positive 30, both negative 50.",
      "Rater A positive/B negative 10; A negative/B positive 10.",
      "Total 100."
    ],
    "tasks": [
      "Calculate observed agreement and both marginal positive rates.",
      "Compute expected agreement from marginal rates.",
      "Calculate kappa and identify a validity limitation."
    ],
    "solution": [
      "pₒ=0.8; both positive rates=0.4.",
      "pₑ=0.4²+0.6²=0.52.",
      "κ=0.28/0.48=7/12≈0.583; shared labeling errors could remain."
    ],
    "transfer": "Explain why kappa is undefined when both raters classify every item into the same single category.",
    "limit": "Synthetic classification audit; no evaluation of actual people."
  }

,

  {
    "id": "reliability-series-parallel",
    "field": "Engineering & design",
    "title": "Shared supply and a redundancy comparison",
    "scene": "A virtual display requires one shared supply and at least one working module.",
    "evidence": [
      "Supply success c=0.85; each module success r=0.8.",
      "Assume mutually independent supply and module events.",
      "Compare one, two and three modules over the same stipulated mission."
    ],
    "tasks": [
      "Compute success with one module.",
      "Find success with two and three modules.",
      "Find the limit as module count increases and explain why it is conditional."
    ],
    "solution": [
      "0.85×0.8=0.68.",
      "0.85(1−0.2²)=0.816; 0.85(1−0.2³)=0.8432.",
      "Limit 0.85; a different dependency model could change the result."
    ],
    "transfer": "Find success for two modules at supply probability 0.95.",
    "limit": "Synthetic reliability calculation, not a safety certification."
  },
  {
    "id": "methods-quadrature",
    "field": "Mathematics",
    "title": "A bounded integration error audit",
    "scene": "A fictional integrator approximates the area under x².",
    "evidence": [
      "Integrand x² from 0 to 3.",
      "Use n=3 and n=6 equal-width rectangles.",
      "Left/right gap is 27/n."
    ],
    "tasks": [
      "Compute left and right sums at n=3.",
      "Compute exact integral and compare n=6 gap.",
      "Find n needed for gap at most 0.05."
    ],
    "solution": [
      "Widths 1: left=0+1+4=5, right=1+4+9=14.",
      "Exact=9; gap at n=6 is 4.5.",
      "27/n≤0.05 requires n≥540."
    ],
    "transfer": "Determine the gap bound if interval ends at 1 instead.",
    "limit": "Exact mathematical benchmark for the stated monotone integrand."
  },
  {
    "id": "methods-delayed-feedback",
    "field": "Systems thinking",
    "title": "A delayed correction that amplifies errors",
    "scene": "A simulated controller uses either current or previous error.",
    "evidence": [
      "Immediate: zₙ₊₁=(1−g)zₙ, z₀=1.",
      "Delayed: eₙ₊₁=eₙ−geₙ₋₁, e₋₁=e₀=1.",
      "Set g=1.25."
    ],
    "tasks": [
      "Compute first three immediate updates.",
      "Compute first three delayed updates.",
      "Compare multiplier magnitude and delayed root modulus."
    ],
    "solution": [
      "−0.25,0.0625,−0.015625.",
      "−0.25,−1.5,−1.1875.",
      "Immediate magnitude 0.25; delayed complex roots have modulus √1.25>1, so modes grow."
    ],
    "transfer": "Repeat the root-modulus comparison for gain 0.8.",
    "limit": "Ideal recurrence comparison, not a real control-system design."
  },
  {
    "id": "methods-decay-kinetics",
    "field": "Scientific inquiry",
    "title": "Decay curves and conserved bookkeeping",
    "scene": "A synthetic signal loses a fixed fraction per unit time.",
    "evidence": [
      "Initial amount 96 arbitrary units.",
      "Half-life three time units; no additional source.",
      "Compare t=0,3,6,9."
    ],
    "tasks": [
      "Find the four remaining amounts.",
      "Find cumulative losses and verify conservation.",
      "Find the natural-log slope of the ideal positive signal."
    ],
    "solution": [
      "96,48,24,12.",
      "0,48,72,84; amount plus loss always 96.",
      "Slope −ln2/3 per time unit."
    ],
    "transfer": "Compare a six-unit half-life at t=9.",
    "limit": "Stipulated mathematical decay model; no physical experimental instructions."
  },
  {
    "id": "methods-phase-interference",
    "field": "Physics",
    "title": "An independent phase-amplitude benchmark",
    "scene": "Two equal-amplitude sinusoidal virtual signals combine.",
    "evidence": [
      "Each amplitude 4 units.",
      "Phase differences 0°,60°,120°,180°.",
      "Use 2A|cos(φ/2)|."
    ],
    "tasks": [
      "Calculate all four combined amplitudes.",
      "Verify the 120° case using the trigonometric sum identity.",
      "Explain why zero local amplitude does not establish zero total system energy."
    ],
    "solution": [
      "8,4√3≈6.928,4,0.",
      "Coefficient 8 cos60°=4.",
      "Spatial redistribution and source interactions are outside this local displacement model."
    ],
    "transfer": "Compare phase differences 90° and 270°.",
    "limit": "Ideal equal-frequency superposition, not an energy-flux measurement."
  },
  {
    "id": "methods-saturation-kinetics",
    "field": "Life sciences",
    "title": "Saturation and parameter sensitivity",
    "scene": "Two fictional kinetic curves have identical maximum rates.",
    "evidence": [
      "Vmax=12 relative units.",
      "Compare Km=2 and Km=4.",
      "Evaluate S=0,2,4,8 in consistent units."
    ],
    "tasks": [
      "Compute both rate tables.",
      "Find S giving 75 percent of Vmax for each model.",
      "Explain why equal limiting rates do not establish equal mechanisms."
    ],
    "solution": [
      "Km=2: 0,6,8,9.6; Km=4: 0,4,6,8.",
      "S=3Km, so 6 and 12.",
      "Distinct mechanisms or parameter assumptions may yield similar curves."
    ],
    "transfer": "Find the substrate multiple for 80 percent of the limit.",
    "limit": "Synthetic kinetic model, no biological or medical experiment."
  },
  {
    "id": "theory-abductive-comparison",
    "field": "Logic & reasoning",
    "title": "Discriminating observations for rival explanations",
    "scene": "A virtual application freezes under two overlapping conditions.",
    "evidence": [
      "H1 predicts freezes whenever network interruption occurs.",
      "H2 predicts freezes only when memory exceeds a stipulated threshold.",
      "Observed freeze occurred when both conditions held."
    ],
    "tasks": [
      "Explain why the observation cannot discriminate H1 from H2.",
      "Design two contrasting synthetic test cases.",
      "Describe what results would challenge both hypotheses."
    ],
    "solution": [
      "Both predict the observed freeze.",
      "Test interruption with low memory; then high memory without interruption.",
      "A freeze with neither condition, or failure to freeze in both predicted cases, challenges the deterministic hypotheses."
    ],
    "transfer": "Add a third hypothesis requiring both conditions and design a discriminating case.",
    "limit": "Fictional troubleshooting reasoning, not an actual diagnostic conclusion."
  },
  {
    "id": "theory-hysteresis",
    "field": "Systems thinking",
    "title": "State retention under a two-threshold rule",
    "scene": "An ideal virtual switch retains its state inside a temperature band.",
    "evidence": [
      "Switch on at ≥26°C; off at ≤24°C.",
      "Start off at 23°C.",
      "Sequence 25,26,25,24.5,24,25,27,25°C."
    ],
    "tasks": [
      "Trace all eight states.",
      "Identify every temperature value observed with both states.",
      "Contrast the model with a single threshold at 25°C."
    ],
    "solution": [
      "Off,on,on,on,off,off,on,on.",
      "25°C appears with both states.",
      "A single threshold has no state-retention band; exact behavior depends on its boundary convention."
    ],
    "transfer": "Repeat with the same sequence but start on at 25°C.",
    "limit": "Abstract state machine, not real equipment instructions."
  },
  {
    "id": "theory-eigen-directions",
    "field": "Mathematics",
    "title": "Verify invariant directions of a symmetric matrix",
    "scene": "A virtual transformation stretches two distinct vector directions.",
    "evidence": [
      "Matrix rows (3,1) and (1,3).",
      "Vectors u=(1,1), v=(1,−1).",
      "Test w=(2,0)."
    ],
    "tasks": [
      "Compute Au and Av and their eigenvalues.",
      "Write w as a sum of u and v.",
      "Use the decomposition to calculate Aw and check directly."
    ],
    "solution": [
      "Au=4u; Av=2v.",
      "w=u+v.",
      "Aw=4u+2v=(6,2), matching direct multiplication."
    ],
    "transfer": "Use the decomposition to calculate A²w.",
    "limit": "Exact linear-algebra exercise; no empirical claim."
  },
  {
    "id": "theory-limiting-reactants",
    "field": "Scientific inquiry",
    "title": "Reaction extent and a symbolic mass ledger",
    "scene": "A purely fictional equation sets molar consumption ratios.",
    "evidence": [
      "Symbolic equation 2A+B→3C.",
      "Initial A=7 mol, B=4 mol, C=0.",
      "Assume complete single-reaction conversion within the model."
    ],
    "tasks": [
      "Determine maximum feasible extent.",
      "Calculate leftover amounts and theoretical product.",
      "If stipulated product is 8.4 mol, calculate relative yield and identify one limitation."
    ],
    "solution": [
      "min(7/2,4)=3.5 mol.",
      "A=0, B=0.5, C=10.5 mol.",
      "8.4/10.5=0.8; the ratio alone cannot identify why yield differs."
    ],
    "transfer": "Repeat with initial A=10 and B=2.",
    "limit": "Paper-only symbolic stoichiometry, no chemical handling."
  },
  {
    "id": "theory-measurement-error-budget",
    "field": "Engineering & design",
    "title": "Correlated uncertainties in a sum",
    "scene": "Two virtual dimensional measurements enter the same derived total.",
    "evidence": [
      "Standard uncertainties 0.6 and 0.8 mm.",
      "For sum A+B use variance σA²+σB²+2ρσAσB.",
      "Compare ρ=−0.5,0,+0.5."
    ],
    "tasks": [
      "Calculate each total variance.",
      "Find the three standard uncertainties.",
      "Explain why tolerances cannot automatically be substituted for standard deviations."
    ],
    "solution": [
      "0.52,1,1.48 mm².",
      "Approximately 0.721,1,1.217 mm.",
      "Tolerance limits and probabilistic standard deviations have distinct definitions."
    ],
    "transfer": "Find the standard uncertainty of the difference at ρ=0.5.",
    "limit": "Stipulated uncertainty model, not a certified measurement."
  },
  {
    "id": "theory-reconstructive-memory",
    "field": "Philosophy & human inquiry",
    "title": "Corroboration after a shared account",
    "scene": "A fictional archival record changes after its author reads another summary.",
    "evidence": [
      "Initial account records events A and B.",
      "A later account adds C after exposure to a second summary containing C.",
      "No independent contemporaneous record of C is supplied."
    ],
    "tasks": [
      "Distinguish independent and potentially dependent evidence.",
      "Name two kinds of evidence that could test C.",
      "Explain why the change alone does not establish deliberate deception."
    ],
    "solution": [
      "The later account may depend on the second summary.",
      "A dated contemporaneous record or an independent witness account obtained without exposure could help.",
      "Memory reconstruction, misunderstanding or other mechanisms are possible; intent is not established."
    ],
    "transfer": "Construct a different case with independent corroboration and compare its evidential value.",
    "limit": "Fictional archival reasoning, not a judgment of an actual person's memory."
  },
  {
    "id": "theory-binary-search-invariant",
    "field": "Computer science & AI",
    "title": "An absent-target binary-search trace",
    "scene": "A virtual search uses an ordered list and inclusive bounds.",
    "evidence": [
      "Array [2,5,8,11,14,17,20].",
      "Search target 13; indices 0 through 6.",
      "Midpoint floor((low+high)/2)."
    ],
    "tasks": [
      "Trace midpoint values and revised intervals.",
      "State the invariant before each comparison.",
      "Explain termination when low exceeds high."
    ],
    "solution": [
      "mid=3 (11), interval 4..6; mid=5 (17), interval 4..4; mid=4 (14), interval 4..3.",
      "If target exists, its index remains within the active interval.",
      "Empty interval excludes all possible indices under sorted-input assumptions."
    ],
    "transfer": "Trace target 2 and compare number of comparisons.",
    "limit": "Abstract algorithm trace, not performance on a real dataset."
  },
  {
    "id": "theory-collision-momentum",
    "field": "Physics",
    "title": "Momentum and translational energy accounting",
    "scene": "Two virtual masses undergo a perfectly inelastic collision.",
    "evidence": [
      "m₁=3 kg,v₁=+2 m/s.",
      "m₂=1 kg,v₂=−2 m/s.",
      "Assume isolated one-dimensional system and final sticking."
    ],
    "tasks": [
      "Calculate initial total momentum and final velocity.",
      "Compute initial and final translational kinetic energy.",
      "Explain why reduced translational energy does not violate energy conservation."
    ],
    "solution": [
      "Momentum 4 kg m/s; final velocity 1 m/s.",
      "Initial 8 J; final 2 J; reduction 6 J.",
      "Energy can transfer into internal energy or other modes not tracked by translational kinetic energy."
    ],
    "transfer": "Compare final velocity when the second object's mass increases to 3 kg.",
    "limit": "Ideal virtual collision only, not a physical test procedure."
  },
  {
    "id": "theory-hardy-weinberg",
    "field": "Life sciences",
    "title": "Genotype expectations from a synthetic sample",
    "scene": "A fictional population has three genotype categories.",
    "evidence": [
      "AA=36,Aa=48,aa=16; total 100.",
      "Use p=(2AA+Aa)/(2n).",
      "Assume random union for expected proportions."
    ],
    "tasks": [
      "Calculate p and q.",
      "Find expected genotype counts.",
      "Compare observed and expected counts and state what agreement does not prove."
    ],
    "solution": [
      "p=120/200=0.6,q=0.4.",
      "36,48,16.",
      "They match exactly, but one sample does not establish absence of selection or other evolutionary processes."
    ],
    "transfer": "Compare sample counts 40,40,20 and calculate expectations using its own allele frequencies.",
    "limit": "Synthetic genetic statistics, no real genetic or health inference."
  },
  {
    "id": "theory-darcy-flow",
    "field": "Earth & environment",
    "title": "Signed groundwater flux and pore velocity",
    "scene": "A hypothetical homogeneous saturated medium has a specified head gradient.",
    "evidence": [
      "Head decreases 0.3 m along positive x over 15 m.",
      "K=0.004 m/s; area 4 m².",
      "Effective porosity 0.2 under additional ideal assumptions."
    ],
    "tasks": [
      "Compute gradient and signed specific discharge.",
      "Compute volumetric flow and convert to liters per second.",
      "Estimate average pore velocity and explain the approximation."
    ],
    "solution": [
      "Gradient −0.02; q=+0.00008 m/s.",
      "0.00032 m³/s=0.32 L/s.",
      "q/0.2=0.0004 m/s; heterogeneous pathways may differ."
    ],
    "transfer": "Reverse the head gradient and compare sign and magnitude.",
    "limit": "Fictional homogeneous Darcy model, not site-specific water engineering."
  }

,

  {
    "id": "rigor-pigeonhole-bounds",
    "field": "Logic & reasoning",
    "title": "The pigeonhole principle and unavoidable coincidences — evidence investigation",
    "scene": "A fictional archive assigns 37 distinct records to six exhaustive, mutually exclusive categories.",
    "evidence": [
      "53 fictional entries, seven categories.",
      "Each entry belongs to exactly one category.",
      "No restriction on category occupancy beyond the total."
    ],
    "tasks": [
      "Compute the guaranteed largest occupancy.",
      "Give a distribution achieving that bound.",
      "Explain why one cannot name the largest category from the total alone."
    ],
    "solution": [
      "Ceiling(53/7)=8.",
      "For example, four categories of eight and three of seven total 53.",
      "The assignments are unspecified; a guarantee of existence does not identify a category."
    ],
    "transfer": "Find the smallest total guaranteeing at least nine entries in one of seven categories.",
    "limit": "Exact finite counting under stipulated exclusive assignment."
  },
  {
    "id": "rigor-branching-expectation",
    "field": "Systems thinking",
    "title": "Branching processes and expected growth — evidence investigation",
    "scene": "A fictional branching system has many independent possible descendant counts.",
    "evidence": [
      "Each individual produces zero descendants with probability 0.25 or two with probability 0.75.",
      "Initial population four.",
      "All draws independent and identically distributed."
    ],
    "tasks": [
      "Find the mean offspring count.",
      "Calculate expected size at generations one and three.",
      "Find the probability of immediate extinction."
    ],
    "solution": [
      "m=1.5.",
      "E[Z₁]=6; E[Z₃]=13.5.",
      "All four must produce zero: 0.25⁴=1/256."
    ],
    "transfer": "Compare expected growth for two offspring distributions with equal means but different probabilities of zero descendants.",
    "limit": "Ideal independent branching model, not a real population or outbreak prediction."
  },
  {
    "id": "rigor-taylor-approximation",
    "field": "Mathematics & statistics",
    "title": "Taylor polynomials and approximation error — evidence investigation",
    "scene": "A virtual calculator approximates a smooth function using three local coefficients.",
    "evidence": [
      "Approximate e^0.1 around zero.",
      "Use a second-order polynomial.",
      "The third derivative is at most e^0.1 on [0,0.1]."
    ],
    "tasks": [
      "Compute the polynomial value.",
      "Compute the upper bound on absolute error.",
      "Explain why the bound is conditional on the interval."
    ],
    "solution": [
      "1+0.1+0.005=1.105.",
      "e^0.1×0.001/6≈0.0001842.",
      "The derivative bound must hold throughout the interval; it may not apply farther away."
    ],
    "transfer": "Compare first- and second-order error bounds for e^0.1 using the corresponding derivatives.",
    "limit": "Exact analytic approximation under stated differentiability assumptions."
  },
  {
    "id": "rigor-partition-equilibrium",
    "field": "Scientific inquiry",
    "title": "Partition equilibrium and material distribution — evidence investigation",
    "scene": "A fictional equilibrium system contains a dissolved substance in two different-sized phases.",
    "evidence": [
      "Stipulated total amount 18 units.",
      "V₁=2,V₂=1 volume units; K=4.",
      "Assume constant volumes, one chemical form and ideal dilute partition."
    ],
    "tasks": [
      "Calculate equilibrium concentration in each phase.",
      "Calculate both phase amounts and verify conservation.",
      "Find the fraction of total amount in phase two."
    ],
    "solution": [
      "C₁=18/(2+4)=3; C₂=12.",
      "Amounts are 6 and 12, totaling 18.",
      "Fraction is 12/18=2/3."
    ],
    "transfer": "Compare the phase-two amount fraction for V₂=2 while holding K and V₁ fixed.",
    "limit": "Paper-only equilibrium accounting; no chemical handling or separation instructions."
  },
  {
    "id": "rigor-cumulative-fatigue",
    "field": "Engineering & design",
    "title": "Cumulative fatigue damage as an ideal model — evidence investigation",
    "scene": "A virtual component has two stipulated cycle regimes.",
    "evidence": [
      "Fictional reference counts 2000 and 10000.",
      "History A exposure 400 and 3000.",
      "History B exposure 800 and 1000."
    ],
    "tasks": [
      "Calculate both linear damage indices.",
      "Compare the histories under this stipulated rule.",
      "Explain why the calculation cannot determine actual safety."
    ],
    "solution": [
      "A=0.2+0.3=0.5; B=0.4+0.1=0.5.",
      "The indices are equal under the model.",
      "Real response may depend on sequence, material variability, flaws and loading conditions."
    ],
    "transfer": "Find the change in the modeled index when every exposure count doubles while references stay fixed.",
    "limit": "Synthetic engineering accounting, not component design, inspection or operating guidance."
  },
  {
    "id": "rigor-agency-judgment",
    "field": "Philosophy & human inquiry",
    "title": "Stoic agency, judgment and responsibility — evidence investigation",
    "scene": "A fictional presentation is interrupted despite careful preparation.",
    "evidence": [
      "A fictional team misses a deadline after an unforeseeable infrastructure failure.",
      "The team can communicate accurately, reorganize and request assistance.",
      "It cannot guarantee the recipient's response."
    ],
    "tasks": [
      "Separate choices, influence and uncertain outcomes.",
      "Explain how accepting uncertainty can coexist with corrective action.",
      "Identify a circumstance in which the team would still bear responsibility."
    ],
    "solution": [
      "Communication and replanning are choices; cooperation is influence; the recipient's response is uncertain.",
      "Acknowledging the failure does not prevent efforts to remedy it.",
      "Ignoring known risks or misleading others would remain relevant to evaluation of the team's conduct."
    ],
    "transfer": "Compare this analysis with an outcome-focused ethical evaluation of the same fictional case.",
    "limit": "Original philosophical interpretation, not mental-health advice or a universal prescription."
  },
  {
    "id": "rigor-disjoint-set-forests",
    "field": "Computer science & AI",
    "title": "Disjoint-set forests and connectivity queries — evidence investigation",
    "scene": "A virtual undirected network adds links between previously separate groups.",
    "evidence": [
      "Elements A,B,C,D,E initially separate.",
      "Union(A,B), union(C,D), union(B,C).",
      "Then query A,D and A,E."
    ],
    "tasks": [
      "List partitions after each union.",
      "Answer both connectivity queries.",
      "Explain whether removing the B–C edge can be handled by ordinary union–find alone."
    ],
    "solution": [
      "After first: AB,C,D,E; second: AB,CD,E; third: ABCD,E.",
      "A,D connected; A,E not connected.",
      "Ordinary union–find merges groups but has no general split operation for deletions."
    ],
    "transfer": "Trace a forest implementation with union by size and path compression for the same operations.",
    "limit": "Abstract algorithm exercise; not a performance benchmark."
  },
  {
    "id": "rigor-diffraction-grating",
    "field": "Physics & astronomy",
    "title": "Diffraction gratings and angular interference — evidence investigation",
    "scene": "A fictional optical spectrum has regularly spaced grating features.",
    "evidence": [
      "Ideal normal incidence, d=1.5 μm, λ=0.5 μm.",
      "Consider positive orders m=1,2,3,4.",
      "Use d sin θ=mλ."
    ],
    "tasks": [
      "Calculate the four sine values.",
      "Identify orders with a real angular solution.",
      "Explain why the condition does not specify intensity or detectability."
    ],
    "solution": [
      "1/3,2/3,1,4/3.",
      "Orders 1 and 2 have interior angles; 3 lies at the grazing boundary; 4 is impossible.",
      "Finite geometry, illumination and instrument response affect actual peaks."
    ],
    "transfer": "Compare first-order angle for a smaller wavelength at the same spacing.",
    "limit": "Ideal symbolic optics, not an apparatus or laser-safety procedure."
  },
  {
    "id": "rigor-cooperative-binding",
    "field": "Life sciences",
    "title": "Cooperative binding and saturation curves — evidence investigation",
    "scene": "A fictional binding system exhibits a steeper response near its half-saturation concentration.",
    "evidence": [
      "Use normalized concentration L/K=0.5,1,2.",
      "Compare h=1 and h=2.",
      "All values are hypothetical fractional responses."
    ],
    "tasks": [
      "Calculate the three responses for h=1.",
      "Calculate the three responses for h=2.",
      "Compare midpoint and steepness without inferring a microscopic mechanism."
    ],
    "solution": [
      "1/3,1/2,2/3.",
      "1/5,1/2,4/5.",
      "Both share midpoint one half; h=2 gives a sharper transition in this range."
    ],
    "transfer": "Explain what happens to the modeled midpoint if K doubles while h stays fixed.",
    "limit": "Synthetic biochemical curve comparison, not clinical or treatment guidance."
  },
  {
    "id": "rigor-isotope-mixing",
    "field": "Earth & environmental systems",
    "title": "Isotope fraction mixing and source accounting — evidence investigation",
    "scene": "A fictional environmental mixture has an isotope fraction between those of two stipulated sources.",
    "evidence": [
      "Fictional source fractions A=0.20,B=0.50.",
      "Observed mixture fraction is stipulated as 0.32.",
      "No fractionation, other sources or measurement error in the model."
    ],
    "tasks": [
      "Calculate the modeled share from A.",
      "Calculate the share from B and reconstruct the mixture fraction.",
      "Explain why a third source could make the inference underdetermined."
    ],
    "solution": [
      "f=(0.32−0.50)/(0.20−0.50)=0.60.",
      "B=0.40; 0.60×0.20+0.40×0.50=0.32.",
      "One tracer and a sum constraint generally do not identify three independent source shares."
    ],
    "transfer": "Calculate the mixture fraction if the element amount from A equals that from B.",
    "limit": "Synthetic isotope-fraction accounting, not actual environmental source attribution."
  },
  {
    "id": "rigor-risk-pooling",
    "field": "Economics & decision science",
    "title": "Risk pooling and correlated losses — evidence investigation",
    "scene": "A virtual mutual-aid group combines identical uncertain losses.",
    "evidence": [
      "Each of four fictional independent losses has mean 2 and variance 16.",
      "Compare individual loss and the four-person average.",
      "Also consider perfectly positively correlated identical losses."
    ],
    "tasks": [
      "Find the expected average loss.",
      "Calculate its variance under independence.",
      "Compare with perfectly correlated losses and state a limitation."
    ],
    "solution": [
      "Expected average=2.",
      "Variance=16/4=4.",
      "Perfect positive correlation gives variance 16; actual contracts, dependence and costs are unspecified."
    ],
    "transfer": "Calculate the average-loss variance for two losses of variance 16 and correlation 0.5.",
    "limit": "Synthetic economic probability exercise, not insurance or investment advice."
  },
  {
    "id": "rigor-cluster-design-effect",
    "field": "Research & knowledge",
    "title": "Clustered observations and the design effect — evidence investigation",
    "scene": "A fictional educational survey records ten responses per classroom.",
    "evidence": [
      "Fictional 240 observations in equal clusters of 12.",
      "Within-cluster correlation ρ=0.1; across clusters independent.",
      "Compare with the independent model."
    ],
    "tasks": [
      "Calculate the design effect.",
      "Calculate the variance-equivalent independent count.",
      "Find the standard error multiplier and explain one scope limitation."
    ],
    "solution": [
      "1+11×0.1=2.1.",
      "240/2.1≈114.29.",
      "Multiply independent SE by √2.1≈1.449; unequal clusters or different estimands may need other methods."
    ],
    "transfer": "Compare the design effect at cluster sizes 6 and 12 with fixed correlation 0.1.",
    "limit": "Synthetic equal-cluster calculation, not an analysis of real participants."
  }

];
