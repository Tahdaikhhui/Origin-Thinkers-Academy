/* Original fictional learning cases. Independent academic review pending. */
globalThis.ORIGIN_ADVANCED_STORIES={
  "decompose": {
    "scene": "A library's return queue grows. A donor offers computers, but the librarian notices that misplaced books take minutes to find.",
    "prompt": "What should be measured first?",
    "reveal": "Separate retrieval, registration and shelving times. Improve the slowest stage before buying equipment."
  },
  "assumptions": {
    "scene": "A bus operator claims every full bus earns money, overlooking discounted fares and repair costs.",
    "prompt": "What premise is hidden?",
    "reveal": "Revenue must exceed costs. A full bus with high costs can lose money."
  },
  "evidence": {
    "scene": "A classroom improves after receiving books and extra tutoring at the same time.",
    "prompt": "Can the books alone receive credit?",
    "reveal": "No. Compare equivalent groups with book access and tutoring varied separately."
  },
  "revision": {
    "scene": "A paper-plane designer predicts heavier planes always fly farther. Three trials contradict the prediction.",
    "prompt": "What should the designer do?",
    "reveal": "Keep all trials, check controls and narrow the claim to the tested conditions."
  },
  "boundaries": {
    "scene": "A gardener counts rainfall entering a tank but overlooks water spilling from its top.",
    "prompt": "What is missing from the model?",
    "reveal": "Track initial storage, inflow, withdrawals and overflow within the same boundary."
  },
  "feedback": {
    "scene": "A greenhouse fan responds to temperature readings ten minutes old, repeatedly overshooting the target.",
    "prompt": "Why might correction oscillate?",
    "reveal": "Delayed information can cause excessive corrections. Compare response strength and delay."
  },
  "bottlenecks": {
    "scene": "A workshop cuts 12 covers, binds 8 books and inspects 10 each hour. Its manager buys a faster cutter.",
    "prompt": "Will output increase?",
    "reveal": "Under stable conditions, binding limits throughput to 8 per hour."
  },
  "resilience": {
    "scene": "Two backup pumps share one electrical supply. A storm disables both.",
    "prompt": "Why did redundancy fail?",
    "reveal": "A shared dependency creates common-mode failure. Independent supply could address that specific risk."
  },
  "units": {
    "scene": "A student enters a lamp's 20 watts into a spreadsheet labeled watt-hours.",
    "prompt": "What conversion is missing?",
    "reveal": "Multiply power by duration: four hours at 20 W uses 80 Wh."
  },
  "rates": {
    "scene": "Two clinics report 40 and 60 missed appointments; the larger serves three times as many scheduled visits.",
    "prompt": "What would make comparison fair?",
    "reveal": "Divide missed visits by total scheduled visits over comparable periods."
  },
  "expected": {
    "scene": "A virtual delivery plan earns 100 points with chance 0.6, otherwise zero; another earns 55 certainly.",
    "prompt": "Compare the two.",
    "reveal": "The first expectation is 60 points but has a 40% chance of zero. Expected value is not certainty."
  },
  "optimization": {
    "scene": "A designer fits as many tables as possible into a classroom but blocks its exit.",
    "prompt": "Is the maximum acceptable?",
    "reveal": "No. Optimize within every stated constraint, including access and safety."
  },
  "hypothesis": {
    "scene": "A gardener suspects shade slows seedlings but records only whether they look healthy.",
    "prompt": "How can the claim be tested?",
    "reveal": "Specify height change over a fixed interval, vary light and control other relevant conditions."
  },
  "measurement": {
    "scene": "Two students measure the same board as 19.9 and 20.1 centimeters.",
    "prompt": "What might explain the disagreement?",
    "reveal": "Instrument resolution, alignment or technique. Record repeated measurements and uncertainty."
  },
  "comparison": {
    "scene": "One class uses a new study method and studies longer than another class.",
    "prompt": "What is confounded?",
    "reveal": "Study time and method vary together. Equalize time or design separate comparisons."
  },
  "replication": {
    "scene": "An exciting first experiment is followed by three smaller effects. A teammate proposes publishing only the first.",
    "prompt": "What belongs in the report?",
    "reveal": "All relevant trials, methods and uncertainty. Selecting favorable results distorts evidence."
  },
  "requirements": {
    "scene": "A study timer must help a learner who needs silence and another who needs large digits.",
    "prompt": "How can needs become tests?",
    "reveal": "Specify silent operation and readable display under stated conditions, then verify them."
  },
  "prototype": {
    "scene": "A team decorates a model bridge for weeks before discovering it cannot span the gap.",
    "prompt": "What should the first prototype test?",
    "reveal": "The critical span and load goals. Early inexpensive failure informs revision."
  },
  "failure": {
    "scene": "A lamp works until its connector is moved. The test report only checks initial power-on.",
    "prompt": "What evidence is missing?",
    "reveal": "A safe controlled connector test with an explicit continuity criterion."
  },
  "portfolio": {
    "scene": "A classroom application succeeds in one connected school and is proposed for schools with unreliable internet.",
    "prompt": "What should be examined before scaling?",
    "reveal": "Offline function, support, costs and accessibility in representative environments."
  },
  "values": {
    "scene": "A library can fund either an accessible entrance or additional books. Both proposals have benefits.",
    "prompt": "How should a decision be justified?",
    "reveal": "Identify affected parties, duties, consequences and constraints; explain competing reasons."
  },
  "incentives": {
    "scene": "A support desk rewards ticket closures. Staff begin closing difficult cases without solving them.",
    "prompt": "What changed?",
    "reveal": "The incentive rewards the proxy, not resolution. Include quality and durable outcomes."
  },
  "debate": {
    "scene": "Two students dispute transport policy, each describing the other's view in a way the other rejects.",
    "prompt": "What should happen first?",
    "reveal": "Restate both views fairly, then identify genuine disagreements about facts and values."
  },
  "future": {
    "scene": "A cheap device cannot be repaired, shifting replacement costs to future school budgets.",
    "prompt": "What is missing from the decision?",
    "reveal": "Lifetime cost, maintainability, waste and effects on future users."
  },
  "base-rate": {
    "scene": "A detector flags rare damaged records but also flags many of the much more numerous intact records.",
    "prompt": "Why are flags not proof of damage?",
    "reveal": "Posterior probability depends on prevalence and both true- and false-positive rates."
  },
  "causal-graph": {
    "scene": "Students carrying umbrellas have wetter shoes. A classmate concludes umbrellas cause wet shoes.",
    "prompt": "What is a competing explanation?",
    "reveal": "Rain causes both. Examine rainfall as a common cause before attributing the effect to umbrellas."
  },
  "feedback-delay": {
    "scene": "A store orders whenever shelves look empty; deliveries take a week, and extra orders pile up.",
    "prompt": "What information is ignored?",
    "reveal": "Pending deliveries and delay. Delayed feedback can lead to overcorrection."
  },
  "redundancy": {
    "scene": "Two servers share cooling and both stop when the cooling fails.",
    "prompt": "Can their failures be treated as independent?",
    "reveal": "Not without evidence. Model shared cooling failures separately."
  },
  "derivative": {
    "scene": "A cyclist's average speed hides a brief acceleration near a hill.",
    "prompt": "What measures local position change?",
    "reveal": "The derivative of position with respect to time, approximated with nearby observations."
  },
  "vectors": {
    "scene": "A boat moves east while a current carries it north. A trainee adds only the speeds.",
    "prompt": "What is missing?",
    "reveal": "Direction. Add vector components to find the resultant motion."
  },
  "energy-balance": {
    "scene": "A battery runs a study lamp for less time than its ideal budget predicts.",
    "prompt": "Where might the difference arise?",
    "reveal": "Conversion losses, other loads, actual capacity and cutoff conditions."
  },
  "measurement-uncertainty": {
    "scene": "A thermometer displays 21.30°C but differs systematically from a reference.",
    "prompt": "Do decimals prove accuracy?",
    "reveal": "No. Resolution differs from bias; calibration and repeated observations characterize uncertainty."
  },
  "acceptance-tests": {
    "scene": "A file organizer promises to preserve originals. Its test verifies only new folder names.",
    "prompt": "Which test would address preservation?",
    "reveal": "Compare file identities, counts and content hashes before and after, including error conditions."
  },
  "gradient": {
    "scene": "A model's loss decreases until a larger learning rate makes the next step overshoot.",
    "prompt": "Why can a downhill direction fail?",
    "reveal": "A finite step may go beyond the locally favorable region. Compare step sizes and loss histories."
  },
  "opportunity": {
    "scene": "A student can either attend a workshop or complete a project in one afternoon.",
    "prompt": "What is the opportunity cost?",
    "reveal": "The value of the best feasible alternative forgone, not all alternatives added together."
  },
  "steelman": {
    "scene": "One learner favors open research data; another emphasizes privacy. Each thinks the other ignores an important value.",
    "prompt": "How can the debate improve?",
    "reveal": "State the strongest genuine concern on both sides and examine compatible safeguards."
  },
  "falsifiability": {
    "scene": "A tutor says a method always works when used correctly and labels every failure incorrect use.",
    "prompt": "How can the claim be made testable?",
    "reveal": "Define correct use and success before observing outcomes, including what would count against the claim."
  },
  "calibration": {
    "scene": "A forecaster assigns 80% confidence to ten predictions and five occur.",
    "prompt": "What should a calibration audit examine?",
    "reveal": "Across many comparable predictions, do about 80% occur? Ten observations are noisy."
  },
  "stocks-flows": {
    "scene": "A library begins with 100 books, receives 15 and lends 25 with no returns.",
    "prompt": "What remains?",
    "reveal": "90 books: initial stock plus inflows minus outflows."
  },
  "network-resilience": {
    "scene": "A network has many internal connections, but every internet route passes through one router.",
    "prompt": "What does removing it reveal?",
    "reveal": "A single point of failure for internet access, despite multiple internal paths."
  },
  "linear-equation": {
    "scene": "A club pays 20 tokens plus 3 per workbook; its bill is 41.",
    "prompt": "How many workbooks?",
    "reveal": "Subtract 20 and divide by 3: x=7. Substitute into the original equation to check."
  },
  "sampling": {
    "scene": "A survey of reading habits reaches only visitors arriving before eight in the morning.",
    "prompt": "Can more responses remove the bias?",
    "reveal": "Not necessarily. The sampling frame excludes other users; improve coverage."
  },
  "momentum": {
    "scene": "Two carts collide on an ideal track and one reverses direction.",
    "prompt": "Did momentum disappear?",
    "reveal": "Consider both carts' signed momenta. With negligible external impulse, total momentum is conserved."
  },
  "natural-selection": {
    "scene": "A fictional insect population has inherited variation in dry-weather tolerance. A dry season changes reproductive success.",
    "prompt": "What could establish selection?",
    "reveal": "Evidence of inherited variation and differential reproductive contribution over generations, not purposeful change by individuals."
  },
  "algorithm": {
    "scene": "A librarian wants to halve the search space of an unsorted list at each step.",
    "prompt": "What prerequisite is absent?",
    "reveal": "A suitable ordering or monotone predicate. Binary search cannot discard arbitrary halves safely."
  },
  "prototype-test": {
    "scene": "A model passes its easiest trial and a team announces it works everywhere.",
    "prompt": "What would improve the test?",
    "reveal": "Predefine representative conditions and failure criteria, then record successes and failures."
  },
  "public-goods": {
    "scene": "A flood-warning signal benefits residents even when some do not contribute to maintenance.",
    "prompt": "Why might contributions be insufficient?",
    "reveal": "People can benefit without paying. Collective rules can coordinate funding and access."
  },
  "scientific-institutions": {
    "scene": "A journal corrects an influential result. A reader treats the correction as proof that inquiry is useless.",
    "prompt": "What process is demonstrated?",
    "reveal": "Scrutiny and transparent correction can improve reliability, without guaranteeing every claim."
  },
  "necessary-sufficient": {
    "scene": "A room requires a valid keycard, but only authorized cards open that particular room.",
    "prompt": "Is validity sufficient?",
    "reveal": "No. It is necessary in this system, but room-specific authorization is also required."
  },
  "decision-tree": {
    "scene": "A simulated repair checks power before testing a display.",
    "prompt": "Why order the checks?",
    "reveal": "A failed prerequisite can explain downstream symptoms. Conditional branches guide interpretation."
  },
  "queue": {
    "scene": "A help desk receives 11 requests per hour and resolves 10 sustainably.",
    "prompt": "What happens over time?",
    "reveal": "Backlog tends to grow if the excess persists. Initial queue size can hide the imbalance."
  },
  "threshold": {
    "scene": "An extra liter enters a tank below capacity, then another enters when it is already full.",
    "prompt": "Why do outcomes differ?",
    "reveal": "Storage and overflow obey different rules at the capacity boundary."
  },
  "exponential": {
    "scene": "A virtual colony grows by 10% each period. A learner expects a constant numerical increment.",
    "prompt": "Is the increment constant?",
    "reveal": "No. Repeated multiplication by 1.1 makes the increment increase with population."
  },
  "variance": {
    "scene": "Two classes have identical mean scores but one has much wider variation.",
    "prompt": "What measure distinguishes them?",
    "reveal": "Variance or standard deviation describes spread; the means alone do not."
  },
  "heat-transfer": {
    "scene": "Two identical mugs contain water at different temperatures in the same room.",
    "prompt": "Which initially cools faster in a simple model?",
    "reveal": "The hotter mug, if conditions and heat-transfer coefficients match; rate depends on temperature difference."
  },
  "conservation-mass": {
    "scene": "A closed virtual reaction vessel starts with 50 g of material and forms visually different products.",
    "prompt": "What is its final total mass?",
    "reveal": "50 g under ordinary closed-system chemical accounting."
  },
  "complexity": {
    "scene": "Doubling input size doubles one program's operation count but quadruples another's.",
    "prompt": "What patterns are suggested?",
    "reveal": "Linear versus quadratic growth; collect more sizes before establishing a scaling relationship."
  },
  "accessibility-test": {
    "scene": "A mouse user reaches every menu item, but a keyboard user cannot reach the last link.",
    "prompt": "Is the demo sufficient?",
    "reveal": "No. Test keyboard operation, focus order, focus visibility and other accessibility needs."
  },
  "externalities": {
    "scene": "A factory saves money by releasing waste into a river, increasing downstream treatment costs.",
    "prompt": "What does its private calculation omit?",
    "reveal": "External costs borne by others. Private and social costs can differ."
  },
  "uncertainty-policy": {
    "scene": "A town considers an expensive flood barrier whose effectiveness is uncertain.",
    "prompt": "How can it compare choices?",
    "reveal": "Use plausible scenarios, sensitivity analysis and consequences of failure, rather than one prediction."
  },
  "argument-validity": {
    "scene": "A valid argument form is used with a false premise. A student calls the argument sound.",
    "prompt": "What is the distinction?",
    "reveal": "Validity concerns logical consequence; soundness also requires true premises."
  },
  "value-information": {
    "scene": "A measurement costs more than the maximum possible benefit of changing a fictional route.",
    "prompt": "Is it worth buying solely for this choice?",
    "reveal": "No under the stated payoff assumptions. Compare expected improvement in decisions to measurement cost."
  },
  "capacity-utilization": {
    "scene": "A repair service operates near full capacity. A small arrival surge produces a long queue.",
    "prompt": "Why does headroom matter?",
    "reveal": "Spare capacity absorbs variability. Waiting depends on arrival and service patterns, not only averages."
  },
  "sensitivity-analysis": {
    "scene": "A storage recommendation depends on uncertain demand estimates.",
    "prompt": "How can robustness be examined?",
    "reveal": "Vary demand over a plausible range with other assumptions fixed and inspect changes in the recommendation."
  },
  "linear-inequality": {
    "scene": "A project has 12 tokens, needs 4 in reserve, and pays 2 per supply.",
    "prompt": "What is the maximum number?",
    "reveal": "2x+4≤12 implies x≤4. For whole supplies, four is feasible and five is not."
  },
  "confidence-interval": {
    "scene": "A survey team repeats a sampling procedure and computes a 95% confidence interval each time.",
    "prompt": "What does 95% refer to?",
    "reveal": "Long-run coverage of the procedure under its assumptions, not a posterior probability for one fixed parameter."
  },
  "electric-energy": {
    "scene": "Two rooms use identical 40 W lights but for different durations.",
    "prompt": "Which uses more energy?",
    "reveal": "The one running longer: energy equals power times duration."
  },
  "work-potential": {
    "scene": "A virtual crane raises 2 kg by 3 m at constant speed near Earth.",
    "prompt": "What energy change occurs?",
    "reveal": "mgh≈58.86 J. Actual input energy may be higher due to losses."
  },
  "invariant": {
    "scene": "A sorting routine rearranges items; the tester wants to know whether duplicates survive.",
    "prompt": "What should remain invariant?",
    "reveal": "The multiset of inputs, including multiplicities; ordering and termination must also be checked."
  },
  "fault-isolation": {
    "scene": "A blank display prompts a team to replace cables and change settings simultaneously.",
    "prompt": "Why does this obstruct diagnosis?",
    "reveal": "It hides which intervention changed the result. Use controlled safe checks one at a time."
  },
  "price-elasticity": {
    "scene": "Two analysts calculate price changes using different starting points in a fictional market.",
    "prompt": "How can they compare symmetrically?",
    "reveal": "Use midpoint percentage changes for both quantity and price, with stated assumptions."
  },
  "measurement-incentives": {
    "scene": "A school rewards exercise submissions. Learners repeatedly choose the easiest questions.",
    "prompt": "What did the metric encourage?",
    "reveal": "Volume instead of understanding. Include difficulty, reasoning, revision and transfer evidence."
  },
  "bit-representation": {
    "scene": "A museum digitizes a four-color image; a designer proposes one bit per pixel.",
    "prompt": "How many bits are needed?",
    "reveal": "Two bits provide four codes; a codebook assigns meanings to patterns."
  },
  "search-invariants": {
    "scene": "A binary search discards half of a sorted archive after comparing the middle item.",
    "prompt": "What must remain true?",
    "reveal": "If the target exists, it remains in the candidate range. Ordering and shrinking range support correctness."
  },
  "train-test-generalization": {
    "scene": "A handwriting classifier fits its training examples perfectly but struggles with new writers.",
    "prompt": "What evaluation is needed?",
    "reveal": "Independent held-out writers representative of intended use, without leakage."
  },
  "classification-evaluation": {
    "scene": "A detector catches most faulty products but rejects many good ones. The manager reports accuracy only.",
    "prompt": "What reveals the trade-off?",
    "reveal": "A confusion matrix, sensitivity, specificity and relevant error costs across thresholds."
  },
  "forces-free-body": {
    "scene": "A crate remains stationary despite a horizontal push.",
    "prompt": "Does zero acceleration mean no forces?",
    "reveal": "No. Gravity, normal force, push and static friction can balance."
  },
  "orbital-period": {
    "scene": "A virtual satellite moves to a larger circular orbit around the same planet.",
    "prompt": "How does its period change?",
    "reveal": "It increases as radius to the three-halves power in the ideal model."
  },
  "wave-model": {
    "scene": "Two linear wave pulses overlap with opposite displacements and briefly cancel at one point.",
    "prompt": "Have they permanently vanished?",
    "reveal": "No. Their displacements superpose locally; they can continue after overlap."
  },
  "spectral-evidence": {
    "scene": "An astronomer notices dark lines in a virtual spectrum and wants to identify elements by color alone.",
    "prompt": "What is stronger evidence?",
    "reveal": "Compare line patterns with known transitions, accounting for shifts and conditions."
  },
  "cell-boundaries": {
    "scene": "A virtual cell sits in a higher external concentration of a permeable solute.",
    "prompt": "Will every particle move inward?",
    "reveal": "No. Random motion can yield net movement along a gradient under suitable conditions."
  },
  "genetic-probability": {
    "scene": "In a simple independent Mendelian model, two heterozygous parents have one recessive-trait offspring.",
    "prompt": "Must their next offspring differ?",
    "reveal": "No. The modeled probabilities remain the same for the next independent outcome."
  },
  "population-growth": {
    "scene": "A virtual colony doubles while resources are plentiful and later slows as food becomes scarce.",
    "prompt": "Why change the model?",
    "reveal": "Resource constraints undermine indefinite exponential growth; bounded models may approximate slowing."
  },
  "health-evidence": {
    "scene": "A hypothetical intervention lowers risk from two in 100 to one in 100.",
    "prompt": "What does a 50% relative reduction omit?",
    "reveal": "The absolute reduction is one percentage point over the stated period; baseline and uncertainty matter."
  },
  "carbon-reservoirs": {
    "scene": "An atmospheric model gains carbon from emissions while land and oceans remove some.",
    "prompt": "What explains stock change?",
    "reveal": "Consistent inflow and outflow accounting across the defined reservoir boundary."
  },
  "radiative-balance": {
    "scene": "A modeled planet absorbs more radiation than it emits.",
    "prompt": "What happens to stored energy?",
    "reveal": "It increases while imbalance persists; equilibrium requires balanced energy flows."
  },
  "watershed-budget": {
    "scene": "Rainfall exceeds measured immediate runoff in a watershed. A learner calls the remainder lost.",
    "prompt": "Which terms might account for it?",
    "reveal": "Evapotranspiration, infiltration, storage change and other flows over the defined period."
  },
  "resource-lifecycle": {
    "scene": "Two packages differ in manufacturing impact and reuse rate. A comparison includes production only.",
    "prompt": "What could change the ranking?",
    "reveal": "Use a common functional unit and include relevant use, transport and end-of-life stages."
  },
  "marginal-choice": {
    "scene": "A workshop gains less from each successive extra machine hour.",
    "prompt": "Which benefit matters now?",
    "reveal": "The benefit of the next hour compared with its incremental cost."
  },
  "market-equilibrium": {
    "scene": "A fictional market offers 80 units while buyers want 120 at the current price.",
    "prompt": "What is the imbalance?",
    "reveal": "Excess demand of 40 units; actual adjustment depends on assumptions and institutions."
  },
  "risk-diversification": {
    "scene": "Two revenue streams depend on the same seasonal demand shock.",
    "prompt": "Why may diversification disappoint?",
    "reveal": "The streams can be correlated. Risk reduction depends on dependence, weights and variability."
  },
  "collective-choice": {
    "scene": "Every member benefits from a shared resource but prefers others to fund upkeep.",
    "prompt": "Why might the group underprovide it?",
    "reveal": "Individual incentives may conflict with collective outcomes; compare coordination rules."
  },
  "primary-secondary-evidence": {
    "scene": "A historian finds a dated letter and a later textbook interpreting the same event.",
    "prompt": "Which is primary for the writer's account?",
    "reveal": "The letter, although its claims still require context and corroboration."
  },
  "innovation-lineage": {
    "scene": "Two inventions resemble each other and appeared decades apart.",
    "prompt": "What supports direct influence?",
    "reveal": "Evidence of transmission or access, such as citations or correspondence; similarity is insufficient."
  },
  "study-design": {
    "scene": "A study measures creativity using the number of words written in five minutes.",
    "prompt": "What should be investigated?",
    "reveal": "Whether the measure supports the intended interpretation rather than mostly measuring writing speed."
  },
  "reproducible-synthesis": {
    "scene": "Two analysts obtain different estimates from the same dataset because their exclusions differ.",
    "prompt": "What makes the synthesis inspectable?",
    "reveal": "Record inputs, inclusion rules, code, assumptions and sensitivity to choices."
  },
  "counterexample-test": {
    "scene": "A learner claims every rectangle has more area than every triangle, then draws a tiny rectangle beside a large triangle.",
    "prompt": "What does this demonstrate?",
    "reveal": "A counterexample disproves the universal comparison, not its opposite."
  },
  "stock-flow-accounting": {
    "scene": "A warehouse begins with 200 usable units, receives 40, ships 30 and loses 5 to damage.",
    "prompt": "How much usable stock remains?",
    "reveal": "205 units if those are the only flows. Define usable stock consistently."
  },
  "matrix-transformations": {
    "scene": "A drawing program doubles horizontal coordinates and preserves vertical coordinates.",
    "prompt": "Where does (3,2) move?",
    "reveal": "To (6,2). Apply the transformation to basis vectors to understand the geometry."
  },
  "reaction-rate-model": {
    "scene": "A virtual product concentration rises rapidly at first, then slowly.",
    "prompt": "How is reaction rate estimated?",
    "reveal": "Compare concentration slopes over specified intervals, with units; concentration is not itself rate."
  },
  "engineering-test-matrix": {
    "scene": "A virtual device passes normal-input tests but fails on missing input.",
    "prompt": "How should its test matrix change?",
    "reveal": "Link missing-input behavior to a requirement, test and expected outcome, then record the result."
  },
  "behavioral-evidence": {
    "scene": "Two groups respond differently to differently worded choices. The investigator names a cognitive bias immediately.",
    "prompt": "What evidence is missing?",
    "reveal": "Control wording and assignment, inspect uncertainty and test alternative explanations before identifying a cause."
  },
  "relational-data-model": {
    "scene": "A school duplicates book titles across loan records, then updates only some copies.",
    "prompt": "How could database design help?",
    "reveal": "Use separate book and loan tables linked by stable keys and appropriate constraints."
  },
  "electric-field-potential": {
    "scene": "A virtual test charge moves through an electric field. A learner treats field and potential as identical.",
    "prompt": "How do they differ?",
    "reveal": "Field is force per charge; potential is energy per charge. Spatial potential change relates to field."
  },
  "enzyme-activity": {
    "scene": "A modeled enzyme rate rises with substrate concentration and approaches a plateau.",
    "prompt": "Why is doubling substrate not always doubling rate?",
    "reveal": "Active sites may approach saturation in the ideal kinetic model; real conditions matter."
  },
  "ecosystem-energy-budget": {
    "scene": "A toy food chain transfers 10% of 1000 energy units at each step.",
    "prompt": "What remains after two steps?",
    "reveal": "10 units under the illustrative rule. Actual ecological efficiencies vary."
  },
  "real-nominal-values": {
    "scene": "A fictional salary rises 5% while the relevant price index rises 10%.",
    "prompt": "How changes purchasing power?",
    "reveal": "1.05/1.10≈0.955, about a 4.5% decline under the stated assumptions."
  },
  "uncertainty-communication": {
    "scene": "A press release gives only the central estimate of a study with a wide interval.",
    "prompt": "What context is missing?",
    "reveal": "Uncertainty, methods, population scope, assumptions and meaningful limitations."
  },
  "data-structures": {
    "scene": "A program inserts items at the front frequently but also looks up positions.",
    "prompt": "How should a structure be chosen?",
    "reveal": "Compare access, insertion and memory costs for the actual workload; no structure wins universally."
  },
  "model-overfitting": {
    "scene": "A curve matches noisy training points but performs worse on held-out observations.",
    "prompt": "What does this suggest?",
    "reveal": "Overfitting is plausible; compare complexity and independent evaluation while investigating alternatives."
  },
  "mechanical-energy": {
    "scene": "A virtual cart descends a frictionless hill as potential energy falls and speed rises.",
    "prompt": "What is conserved?",
    "reveal": "Kinetic plus potential energy in the ideal model with no nonconservative work."
  },
  "stellar-spectra": {
    "scene": "Two ideal stellar spectra have different peak wavelengths. The shorter peak suggests greater temperature.",
    "prompt": "Can total luminosity be inferred from this alone?",
    "reveal": "No. Area and actual spectral behavior also matter."
  },
  "gene-expression": {
    "scene": "Two cells share a genome but make different amounts of proteins.",
    "prompt": "Why can behavior differ?",
    "reveal": "Expression and regulation depend on cell type, history and conditions; genome alone is insufficient."
  },
  "epidemiological-rates": {
    "scene": "A hypothetical town records 20 new cases this month and 100 existing cases at month end.",
    "prompt": "Why are counts not interchangeable?",
    "reveal": "Incidence concerns new cases over time; prevalence concerns existing cases in a defined population and period."
  },
  "climate-feedback": {
    "scene": "A virtual warming reduces reflective ice and raises absorbed energy.",
    "prompt": "Is this an initiating forcing?",
    "reveal": "The ice response is a feedback in the described model: it changes the response to an initial perturbation."
  },
  "water-quality-evidence": {
    "scene": "One river sample after a storm is proposed as representative of the whole year.",
    "prompt": "What additional evidence is needed?",
    "reveal": "Sampling across relevant times and locations, quality controls and uncertainty."
  },
  "comparative-advantage": {
    "scene": "One fictional producer is faster at bread and cloth, but sacrifices more bread per extra cloth than another.",
    "prompt": "Who has comparative advantage in cloth?",
    "reveal": "The producer with lower opportunity cost of cloth, not necessarily higher absolute output."
  },
  "strategic-payoffs": {
    "scene": "Two teams decide whether to contribute; each outcome depends on both choices.",
    "prompt": "What does a payoff matrix clarify?",
    "reveal": "Outcomes for each strategy combination, making incentives and possible equilibria inspectable."
  },
  "historical-source-triangulation": {
    "scene": "A diary, official report and later newspaper disagree about an event.",
    "prompt": "Should a historian count votes?",
    "reveal": "No. Assess independence, provenance, perspective and context; copied sources are not independent."
  },
  "measurement-validity": {
    "scene": "A questionnaire produces stable scores but may measure confidence rather than reasoning.",
    "prompt": "What distinction matters?",
    "reveal": "Reliability is consistency; validity concerns support for the intended interpretation."
  },
  "formal-quantifiers": {
    "scene": "Every trial has a successful procedure, but a reader infers one procedure succeeds in all trials.",
    "prompt": "Why is the inference invalid?",
    "reveal": "Each trial may have a different successful procedure. Reversing quantifier order strengthens the claim."
  },
  "bayesian-updating": {
    "scene": "A fictional archive detector flags damaged records with likelihood 0.8 and intact ones with likelihood 0.2. Prior damage probability is 0.2.",
    "prompt": "What fraction of positive flags are damaged?",
    "reveal": "In 1000 records expect 160 damaged flags and 160 intact flags: posterior 160/320=0.5."
  },
  "discrete-stability": {
    "scene": "A controller begins 10 units away from target and multiplies deviation by −0.5 each step.",
    "prompt": "What happens after three updates?",
    "reveal": "10→−5→2.5→−1.25. Magnitude shrinks while sign alternates in this recurrence."
  },
  "network-flow-cut": {
    "scene": "Two disjoint routes have capacities (8,4) and (6,9) units per hour.",
    "prompt": "What is maximum flow?",
    "reveal": "Each route is limited by its bottleneck, so 4+6=10; a cut of capacity 10 proves the bound."
  },
  "integral-accumulation": {
    "scene": "A virtual vehicle moves with velocity 2t m/s. A student multiplies the final speed at three seconds by three.",
    "prompt": "Why is that too large?",
    "reveal": "The velocity graph forms a triangle with area 0.5×3×6=9 m, not a rectangle."
  },
  "regression-residuals": {
    "scene": "An analyst fits points (0,1),(1,3),(2,5) with lines y=1+2x and y=2+x.",
    "prompt": "Which line has smaller squared residual sum?",
    "reveal": "y=1+2x has zero residuals. Perfect training fit does not establish causation or predictive validity."
  },
  "chemical-equilibrium": {
    "scene": "A virtual A⇌B reaction has total concentration 1 mol/L and equilibrium ratio B/A=4.",
    "prompt": "Which composition satisfies both?",
    "reveal": "A=0.2 and B=0.8 mol/L. Equal reaction rates need not mean equal concentrations."
  },
  "diffusion-length": {
    "scene": "A virtual tracer has characteristic displacement 3 mm after nine seconds with fixed diffusivity.",
    "prompt": "When does that displacement double?",
    "reveal": "36 seconds in the ideal free-diffusion model, since distance scales as square root of time."
  },
  "requirements-traceability": {
    "scene": "A study timer must work offline, yet every verification test uses an internet connection.",
    "prompt": "What is the gap?",
    "reveal": "The offline requirement lacks verification evidence. Add a defined offline test and record actual results."
  },
  "reliability-series-parallel": {
    "scene": "Two independent fictional components each have reliability 0.9, and either can sustain operation.",
    "prompt": "What is ideal parallel reliability?",
    "reveal": "1−(0.1×0.1)=0.99. A shared failure would violate independence."
  },
  "moral-reasoning": {
    "scene": "A library must choose accessibility repairs or collection expansion. Two proposals invoke justice differently.",
    "prompt": "What should a serious ethical argument address?",
    "reveal": "Affected parties, duties, outcomes, constraints and uncertainty, rather than simply naming a theory."
  },
  "cognitive-bias-design": {
    "scene": "Participants choose a gain-framed or loss-framed fictional questionnaire before answering.",
    "prompt": "What threatens the causal interpretation?",
    "reveal": "Self-selection can confound framing. Random assignment to equivalent descriptions helps isolate it."
  },
  "graph-shortest-path": {
    "scene": "A route A–C costs 8, while A–B costs 2 and B–C costs 3.",
    "prompt": "Which route is shorter?",
    "reveal": "A–B–C costs 5. Relax edges and track tentative distances for nonnegative weighted graphs."
  },
  "evaluation-distribution-shift": {
    "scene": "A fictional classifier scores 95% on clean test images and 65% on blurred test images.",
    "prompt": "What can be concluded?",
    "reveal": "Performance differs under those conditions; inspect samples and error causes before generalizing."
  },
  "harmonic-motion": {
    "scene": "A virtual spring with stiffness 4 N/m holds a mass of 1 kg, then 4 kg.",
    "prompt": "How does period change?",
    "reveal": "T=2π√(m/k), so period doubles from π to 2π seconds in the ideal model."
  },
  "blackbody-radiation": {
    "scene": "Equal-area ideal surfaces have temperatures 300 K and 600 K.",
    "prompt": "What is the emitted-power ratio?",
    "reveal": "(600/300)^4=16, under the Stefan–Boltzmann law with absolute temperature."
  },
  "genetic-drift": {
    "scene": "One sampled gene copy changes category in each of two fictional populations of 10 and 100 copies.",
    "prompt": "Compare frequency changes.",
    "reveal": "0.1 versus 0.01. Finite sampling can cause larger fluctuations in smaller effective populations."
  },
  "biological-experimental-controls": {
    "scene": "A virtual assay has blank 0.1, positive control 0.9 and test 0.6.",
    "prompt": "What is blank-corrected test signal?",
    "reveal": "0.5 in the stated units; positive control supports detection, not complete specificity."
  },
  "carbon-mass-balance": {
    "scene": "A toy atmospheric stock starts at 100 units, with annual emissions 10 and uptake 6.",
    "prompt": "What is stock after five years?",
    "reveal": "120 units if flows remain constant. The net annual increase is four."
  },
  "water-mass-transport": {
    "scene": "Two virtual streams carry 10 L/s at 2 mg/L and 30 L/s at 1 mg/L.",
    "prompt": "Which transports more pollutant per second?",
    "reveal": "The second: 30 mg/s versus 20 mg/s. Dilution does not necessarily reduce mass load."
  },
  "elasticity-incidence": {
    "scene": "A toy competitive market has demand elasticity magnitude 0.5 and supply elasticity 1.5.",
    "prompt": "What share of a small tax falls on consumers in the local model?",
    "reveal": "1.5/(1.5+0.5)=75%. The conclusion depends on the market assumptions."
  },
  "discounted-value": {
    "scene": "Two fictional projects pay 121 tokens after two years or 110 after one year, discounted at 10% annually.",
    "prompt": "Which present value is higher?",
    "reveal": "Both equal 100 tokens. The timing comparison alone does not address risks or other constraints."
  },
  "preregister-analysis": {
    "scene": "A team declares task time as its main outcome, then notices an error-count pattern after seeing data.",
    "prompt": "How should it report that new analysis?",
    "reveal": "As exploratory, with the departure disclosed; consider an independent confirmatory test."
  },
  "reproducible-computational-work": {
    "scene": "A researcher reports mean 4 for [2,4,6] but omits the calculation procedure.",
    "prompt": "What would make rerunning possible?",
    "reveal": "Provide input, exact algorithm or code, environment and expected output; reproducibility is not scientific correctness."
  }
};

Object.assign(globalThis.ORIGIN_ADVANCED_STORIES,{
  "methods-conditional-proof": {
    "scene": "A door can unlock with either a code or a key.",
    "prompt": "Does seeing it unlocked establish that a code was entered?",
    "reveal": "No. The mechanical key provides a counterexample to that inference."
  },
  "methods-likelihood-ratios": {
    "scene": "Two reports quote the same original measurement.",
    "prompt": "Should their likelihood ratios be multiplied as independent measurements?",
    "reveal": "No. The dependency must be accounted for in the evidence model."
  },
  "methods-queue-averages": {
    "scene": "A library averages five visitors in a service area and ten completed visits per hour.",
    "prompt": "What mean time is consistent with these figures?",
    "reveal": "Under the stated conditions, five divided by ten is half an hour."
  },
  "methods-delayed-feedback": {
    "scene": "A controller adjusts a fictional room's temperature using a reading one interval old.",
    "prompt": "Why can the correction overshoot?",
    "reveal": "It continues to respond to a previous error even after the current state has moved."
  },
  "methods-quadrature": {
    "scene": "A simulated flow rate increases throughout a filling interval.",
    "prompt": "Is the left sum an upper or lower bound for total inflow?",
    "reveal": "A lower bound, because the selected rate is no greater than subsequent rates in each subinterval."
  },
  "methods-group-weights": {
    "scene": "Two classes retain their average scores while their enrollments change.",
    "prompt": "Can the school-wide average change?",
    "reveal": "Yes. The contribution of each class to the overall average depends on its size."
  },
  "methods-decay-kinetics": {
    "scene": "A fictional sample loses half its remaining marker signal every two hours.",
    "prompt": "Does it reach zero after four hours in this model?",
    "reveal": "No. One quarter of the starting amount remains."
  },
  "methods-thermal-mixing": {
    "scene": "A tiny warm object touches a much larger cool object of the same material.",
    "prompt": "Will their equilibrium temperature necessarily be halfway between their starting temperatures?",
    "reveal": "No. The larger heat capacity has greater influence."
  },
  "methods-tolerance-stacks": {
    "scene": "A prototype fits nominal parts but jams at their allowed extremes.",
    "prompt": "What must be checked before approval?",
    "reveal": "Worst-case functional clearance and the evidence supporting the dimensions."
  },
  "methods-conversion-chains": {
    "scene": "A two-stage device loses one tenth of the energy entering each stage.",
    "prompt": "Is the total loss exactly 20% of the original?",
    "reveal": "No. The retained fraction is 0.81; total loss is 19%."
  },
  "methods-epistemic-virtue": {
    "scene": "A respected teacher discovers a numerical error in a public explanation.",
    "prompt": "How can the teacher strengthen the inquiry?",
    "reveal": "Acknowledge the error, correct it and make the revised reasoning visible."
  },
  "methods-decision-framing": {
    "scene": "One announcement says 80% succeeded; another says 20% did not.",
    "prompt": "Are the numbers equivalent for the same binary outcome?",
    "reveal": "Yes, if the population, interval and definitions are the same."
  },
  "methods-hash-collisions": {
    "scene": "Two fictional registry codes map to the same bucket.",
    "prompt": "Should one record automatically replace the other?",
    "reveal": "No. The collision must be handled and the full keys compared."
  },
  "methods-threshold-evaluation": {
    "scene": "A fictional sorting tool misses useful items at a high threshold.",
    "prompt": "What should be examined when lowering the threshold?",
    "reveal": "Recovered positives may increase, but false positives may also increase."
  },
  "methods-geometric-flux": {
    "scene": "Two observers view the same ideal luminous source at different distances.",
    "prompt": "Can measured flux differ despite unchanged source power?",
    "reveal": "Yes. The power is spread over spheres of different areas."
  },
  "methods-phase-interference": {
    "scene": "Identical fictional waves arrive at one point in opposite phases.",
    "prompt": "What does the linear model predict there?",
    "reveal": "The instantaneous displacements cancel at that point."
  },
  "methods-saturation-kinetics": {
    "scene": "A simulated reaction receives increasing substrate while enzyme amount stays constant.",
    "prompt": "Why does the modeled curve flatten?",
    "reveal": "The velocity approaches the finite limiting rate Vmax."
  },
  "methods-screening-evidence": {
    "scene": "A toy screening test is applied to populations with different prevalence.",
    "prompt": "Can positive predictive value differ while sensitivity and specificity stay fixed?",
    "reveal": "Yes. The relative number of cases and noncases changes."
  },
  "methods-residence-scale": {
    "scene": "A fictional tank's average stock is unchanged while flow increases.",
    "prompt": "How does S/Q change?",
    "reveal": "It decreases because the same stock is divided by a larger rate."
  },
  "methods-trophic-transfer": {
    "scene": "A fictional food web contains several alternative routes between levels.",
    "prompt": "Why is one linear chain insufficient?",
    "reveal": "Energy may flow through several pathways, each requiring consistent accounting."
  },
  "methods-contribution-margin": {
    "scene": "A fictional workbook project sells more copies but variable cost per unit rises.",
    "prompt": "What should its planner recalculate?",
    "reveal": "Contribution margin and the resulting break-even quantity."
  },
  "methods-regret-decisions": {
    "scene": "A community board cannot justify probabilities for two hypothetical budget scenarios.",
    "prompt": "Can it still compare the largest missed payoff of each action?",
    "reveal": "Yes, given an explicit payoff table, while stating the rule's limitations."
  },
  "methods-calibration-bias": {
    "scene": "A ruler gives the same incorrect length repeatedly.",
    "prompt": "Does repeatability establish accuracy?",
    "reveal": "No. Compare with a suitable reference and investigate the systematic difference."
  },
  "methods-causal-graphs": {
    "scene": "A school compares volunteers in an additional study program with nonvolunteers.",
    "prompt": "What competing explanation should be investigated?",
    "reveal": "Prior differences may affect both volunteering and later performance."
  }
});

Object.assign(globalThis.ORIGIN_ADVANCED_STORIES,{
  "theory-disjunction-elimination": {
    "scene": "A technician argues that a failure must be either a hardware fault or a software fault, but has not considered loss of external power.",
    "prompt": "What assumption needs examination before the proof by cases can be accepted?",
    "reveal": "The proposed alternatives must cover all allowed failures; external power loss could be an omitted case."
  },
  "theory-abductive-comparison": {
    "scene": "A greenhouse record shows slower plant growth after cloudy weather, but soil moisture changed at the same time.",
    "prompt": "Does the record establish that reduced light caused the change?",
    "reveal": "No. Compare competing explanations and seek observations that distinguish their predictions."
  },
  "theory-hysteresis": {
    "scene": "A fictional ventilation system changes its output at two different thresholds depending on its current mode.",
    "prompt": "Why can the same temperature correspond to two different modes?",
    "reveal": "The state retains the effect of the preceding threshold crossing."
  },
  "theory-dependency-cascades": {
    "scene": "Two study-room displays have independent screens but share one network switch.",
    "prompt": "Why might both displays stop showing new information simultaneously?",
    "reveal": "A common dependency can fail, making independent screens insufficient for the defined service."
  },
  "theory-eigen-directions": {
    "scene": "A transformation stretches a drawing threefold horizontally and twofold vertically.",
    "prompt": "Which axes retain their direction after the transformation?",
    "reveal": "Both coordinate axes; each is scaled without rotating into another direction."
  },
  "theory-finite-difference-derivatives": {
    "scene": "A sensor reports nearly identical values at very short time intervals because of its limited resolution.",
    "prompt": "Why could dividing their difference by a tiny time step be misleading?",
    "reveal": "Quantization and measurement error can dominate the estimated rate."
  },
  "theory-limiting-reactants": {
    "scene": "A model reaction needs twice as much A as B per unit extent. Equal initial amounts of A and B are supplied.",
    "prompt": "Can both reactants be completely consumed in the stipulated single reaction?",
    "reveal": "No. A is limiting and some B remains."
  },
  "theory-ideal-gas-state": {
    "scene": "Two hypothetical gas states have the same volume and number of molecules but different absolute temperatures.",
    "prompt": "Which state has greater ideal pressure?",
    "reveal": "The higher-temperature state, assuming the ideal equilibrium equation applies."
  },
  "theory-safety-factor-models": {
    "scene": "A prototype supports one expected load in a simplified simulation but has never been evaluated under repeated loading.",
    "prompt": "Does the one simulation demonstrate fatigue resistance?",
    "reveal": "No. The relevant failure mode and repeated-load evidence need separate evaluation."
  },
  "theory-measurement-error-budget": {
    "scene": "Two readings share a calibration reference that may shift both readings in the same direction.",
    "prompt": "Is it justified to assume independent measurement errors automatically?",
    "reveal": "No. Shared calibration can induce correlated errors; examine the covariance or an appropriate conservative bound."
  },
  "theory-moral-luck": {
    "scene": "Two learners make the same unjustified assumption; one happens to obtain a correct answer.",
    "prompt": "Should correctness alone establish that their reasoning differed in quality?",
    "reveal": "No. Examine the reasoning independently of the lucky or unlucky result."
  },
  "theory-reconstructive-memory": {
    "scene": "A group remembers a meeting after reading one person's detailed summary.",
    "prompt": "Why are their later matching accounts not automatically independent corroboration?",
    "reveal": "They may share information introduced by the summary rather than independently recalled details."
  },
  "theory-binary-search-invariant": {
    "scene": "A lookup uses binary search on newly appended records that have not been kept in order.",
    "prompt": "Why might an existing record be missed?",
    "reveal": "The algorithm's ordering assumption fails, so a discarded interval could contain the target."
  },
  "theory-lost-update": {
    "scene": "Two fictional inventory updates independently read the same starting count and then write their revised values.",
    "prompt": "What could go wrong if their reads overlap?",
    "reveal": "One update may be overwritten unless the operation is coordinated by a suitable atomic or transactional mechanism."
  },
  "theory-collision-momentum": {
    "scene": "Two fictional carts stick together after moving toward one another with equal opposite momenta.",
    "prompt": "Can their final combined momentum be zero even when each initially moved?",
    "reveal": "Yes. Opposite momenta add to zero, while kinetic energy can be transformed into other forms."
  },
  "theory-rc-time-constant": {
    "scene": "A hypothetical sensor filter has twice the capacitance but unchanged resistance.",
    "prompt": "How does its ideal response time scale change?",
    "reveal": "The time constant doubles, under the stated ideal circuit model."
  },
  "theory-hardy-weinberg": {
    "scene": "A fictional genotype sample differs from the random-mating expectation.",
    "prompt": "Can the difference alone prove that one allele improves fitness?",
    "reveal": "No. Several biological and measurement explanations remain possible and must be evaluated."
  },
  "theory-homeostatic-regulation": {
    "scene": "A theoretical organism experiences a disturbance that lowers its regulated internal variable.",
    "prompt": "What would a negative-feedback response tend to do?",
    "reveal": "Oppose the decrease, tending to restore the variable toward its regulated range."
  },
  "theory-darcy-flow": {
    "scene": "Two fictional observation points have different elevations and pressures.",
    "prompt": "Which combined quantity determines the flow direction in this simple model?",
    "reveal": "Hydraulic head, not either elevation or pressure by itself."
  },
  "theory-mixed-surface-albedo": {
    "scene": "A fictional landscape replaces a reflective patch with a darker surface while incoming radiation stays the same.",
    "prompt": "What can the simplified shortwave calculation establish?",
    "reveal": "The darker patch absorbs more shortwave energy, but further modeling is needed to predict temperature."
  },
  "theory-sunk-costs": {
    "scene": "A fictional team wants to finish a poor project solely because months of work have already been invested.",
    "prompt": "Which comparison should guide its next decision?",
    "reveal": "Compare future feasible consequences, including recoverable assets and relevant obligations, rather than treating past effort as a reason by itself."
  },
  "theory-adverse-selection": {
    "scene": "Buyers cannot distinguish two quality levels and offer one common price.",
    "prompt": "Why might the better-quality goods disappear from the offer pool?",
    "reveal": "The pooled price may be too low for their sellers, changing the distribution of available goods."
  },
  "theory-multiple-testing": {
    "scene": "A fictional research team tests many unrelated outcomes and reports only the smallest p-value.",
    "prompt": "What important analysis information is missing?",
    "reveal": "The full testing family, planned hypotheses and handling of multiplicity are needed to interpret the result."
  },
  "theory-missing-data-mechanisms": {
    "scene": "A fictional feedback form is returned mostly by learners who finished every task.",
    "prompt": "Why might the average satisfaction score be unrepresentative?",
    "reveal": "Completion may influence response and satisfaction, creating selection that needs examination."
  }
});

Object.assign(globalThis.ORIGIN_ADVANCED_STORIES,{
  "research-bayesian-evidence": {
    "scene": "An archivist sees a marker on a fictional document. The marker is common among rare documents but also occurs on ordinary ones.",
    "prompt": "Does a marker found in 80 percent of rare documents make a marked document 80 percent likely to be rare?",
    "reveal": "No. With a 10 percent prior and a 20 percent false-marker rate, the posterior is 4/13, about 31 percent."
  },
  "research-fixed-point-stability": {
    "scene": "A fictional controller keeps a variable at ten when perfectly initialized, but a small disturbance grows on successive updates.",
    "prompt": "Does the existence of a fixed point prove the controller is stable?",
    "reveal": "No. For a differentiable scalar discrete rule, check the local multiplier; absolute magnitude above one implies local instability."
  },
  "research-least-squares": {
    "scene": "A fictional measuring instrument produces two paired readings; a learner must choose a slope rather than draw a line by eye.",
    "prompt": "Which slope minimizes squared residuals for x=(1,2) and y=(2,3) through the origin?",
    "reveal": "The minimizing slope is (1×2+2×3)/(1²+2²)=1.6."
  },
  "research-buffer-equilibrium": {
    "scene": "Two hypothetical mixtures have equal acid-to-base ratios but different total amounts.",
    "prompt": "Do they necessarily have equal capacity to resist a fixed amount of added acid?",
    "reveal": "No. Equal ratio predicts equal approximate pH, but larger amounts can absorb more conversion before the ratio changes substantially."
  },
  "research-design-tolerance-stack": {
    "scene": "A hypothetical prototype fits at nominal dimensions but two allowed extremes overlap.",
    "prompt": "Can a nominal gap of 0.3 mm guarantee fit if the combined tolerance is 0.35 mm?",
    "reveal": "No. The worst-case clearance is −0.05 mm."
  },
  "research-moral-framing": {
    "scene": "A fictional academy committee reads equivalent descriptions: eighty learners retain access, or twenty learners lose access.",
    "prompt": "If the same consequences produce different judgments, what should be examined?",
    "reveal": "Examine framing and the reasons each judgment relies on, while keeping genuine moral differences distinct."
  },
  "research-dynamic-programming": {
    "scene": "A route planner repeatedly recomputes the cheapest path to the same stop.",
    "prompt": "Which information can be reused if all future choices depend only on the current position?",
    "reveal": "Store the minimum cost of reaching each position and reuse it in later recurrence steps."
  },
  "research-standing-wave-modes": {
    "scene": "A virtual string with fixed endpoints can vibrate in several distinct patterns.",
    "prompt": "Why cannot arbitrary wavelengths satisfy both fixed-end conditions?",
    "reveal": "The string must contain an integer number of half-wavelengths between its endpoints."
  },
  "research-population-logistic": {
    "scene": "A hypothetical habitat population grows rapidly at first and more slowly near its modeled capacity.",
    "prompt": "At what population is the ideal total logistic growth rate greatest?",
    "reveal": "At K/2, where the rate is rK/4."
  },
  "research-reservoir-residence": {
    "scene": "A fictional reservoir remains at the same water level while clean inflow replaces tracer-containing water.",
    "prompt": "Does a constant volume imply that tracer mass remains constant?",
    "reveal": "No. The outflow removes tracer; for a well-mixed conservative reservoir the concentration approaches the incoming concentration exponentially."
  },
  "research-game-best-responses": {
    "scene": "Two hypothetical teams would both benefit from cooperating, but each can gain by withholding when the other cooperates.",
    "prompt": "Can a mutually worse outcome still be a strategic equilibrium?",
    "reveal": "Yes, if neither player can improve by changing their own action alone."
  },
  "research-power-and-effects": {
    "scene": "Two hypothetical investigations estimate the same mean difference, but the smaller study has a much wider uncertainty interval.",
    "prompt": "Does failure to reject a null in the smaller study demonstrate that the effect is absent?",
    "reveal": "No. Its uncertainty may be compatible with both negligible and important effects."
  }
});

Object.assign(globalThis.ORIGIN_ADVANCED_STORIES,{
  "analysis-mathematical-induction": {
    "scene": "A student checks the first hundred sums of odd numbers and claims the identity is proved.",
    "prompt": "What is missing?",
    "reveal": "The implication from an arbitrary valid case to its successor, with a valid base case."
  },
  "analysis-markov-states": {
    "scene": "A fictional activity system switches between two states at stipulated fixed probabilities.",
    "prompt": "Can aggregate fractions stay constant while individual states keep changing?",
    "reveal": "Yes. Balanced probability flows can preserve the aggregate distribution."
  },
  "analysis-constrained-optimization": {
    "scene": "A virtual designer must maximize an area using a weighted resource budget.",
    "prompt": "Does the optimum always have equal dimensions?",
    "reveal": "No; unequal resource weights can change optimal proportions."
  },
  "analysis-hess-enthalpy": {
    "scene": "A paper-only thermochemical table lists two routes between identical endpoint states.",
    "prompt": "Should identical endpoints give different net enthalpy changes?",
    "reveal": "No, if amounts and states match."
  },
  "analysis-dimensional-similarity": {
    "scene": "A virtual gravity-based prototype scales length fourfold at fixed acceleration.",
    "prompt": "How does its characteristic time scale change?",
    "reveal": "It doubles because time scales as √(ℓ/g)."
  },
  "analysis-distributive-justice": {
    "scene": "A fictional committee must distribute learning opportunities among three recipients.",
    "prompt": "Can distinct evaluative criteria rank the same allocations differently?",
    "reveal": "Yes; total benefit and the minimum individual benefit can favor different choices."
  },
  "analysis-information-entropy": {
    "scene": "A virtual symbol stream favors one of two possible symbols.",
    "prompt": "Does the biased distribution have less entropy than an equally likely pair?",
    "reveal": "Yes; binary entropy peaks at p=0.5."
  },
  "analysis-escape-energy": {
    "scene": "A virtual planetary model doubles radial distance from the same central mass.",
    "prompt": "What happens to its ideal escape threshold?",
    "reveal": "It is divided by √2."
  },
  "analysis-genetic-linkage": {
    "scene": "A fictional cross yields frequent parental classes and less frequent recombinant classes.",
    "prompt": "Which counts enter the recombination estimate?",
    "reveal": "Sum the recombinant classes and divide by all observations."
  },
  "analysis-adiabatic-lapse": {
    "scene": "A virtual dry parcel rises one kilometer where the environment cools 6 K/km.",
    "prompt": "Is the parcel warmer or cooler?",
    "reveal": "It is approximately 3.8 K cooler in the ideal model."
  },
  "analysis-social-marginal-cost": {
    "scene": "A fictional activity creates a marginal cost borne by third parties.",
    "prompt": "Why can privately optimal quantity exceed the social benchmark?",
    "reveal": "The private decision omits the stipulated external marginal damage."
  },
  "analysis-randomization-inference": {
    "scene": "A miniature fictional trial allocates exactly two of four units to treatment.",
    "prompt": "Why can the assignment scheme define a comparison distribution?",
    "reveal": "Under the sharp null, outcomes remain fixed while assignment labels vary."
  }
});

Object.assign(globalThis.ORIGIN_ADVANCED_STORIES,{
  "depth-inclusion-exclusion": {
    "scene": "A fictional library report counts learners in three overlapping study groups.",
    "prompt": "Why might the sum of the group totals exceed the number of people?",
    "reveal": "One person can belong to several groups; inclusion–exclusion counts each union member once."
  },
  "depth-queue-utilization": {
    "scene": "A hypothetical help desk has an average service rate only slightly above its arrival rate.",
    "prompt": "Does a modest increase in demand necessarily produce a modest increase in waiting?",
    "reveal": "No. The ideal M/M/1 delay increases nonlinearly as utilization approaches one."
  },
  "depth-orthogonal-basis": {
    "scene": "A fictional data representation rotates its coordinate axes without changing the underlying vector.",
    "prompt": "Can the coordinates change while the vector remains the same?",
    "reveal": "Yes. A basis changes the representation, not the underlying geometric vector."
  },
  "depth-reaction-order": {
    "scene": "A fictional initial-rate table contains three concentration combinations.",
    "prompt": "What does a fourfold rate increase after doubling one concentration imply in the stipulated power-law model?",
    "reveal": "It implies second order in that concentration if other factors are fixed."
  },
  "depth-elastic-deformation": {
    "scene": "A virtual bar is compared with a second bar of twice the cross-sectional area.",
    "prompt": "What happens to its ideal extension if all other modeled quantities remain fixed?",
    "reveal": "It halves according to FL₀/(AE)."
  },
  "depth-collective-ranking": {
    "scene": "A fictional three-person committee has three consistent but different rankings.",
    "prompt": "Can majority preference be cyclic?",
    "reveal": "Yes, each pairwise comparison can have a different majority coalition."
  },
  "depth-topological-order": {
    "scene": "A fictional project has tasks with prerequisite relationships.",
    "prompt": "What indicates that no dependency-respecting ordering exists?",
    "reveal": "A directed cycle makes it impossible to place every prerequisite before its dependent."
  },
  "depth-thermal-conduction": {
    "scene": "A hypothetical two-layer slab has one layer with twice the thermal resistance of the other.",
    "prompt": "Which layer has the larger temperature drop under steady ideal heat flow?",
    "reveal": "The layer with twice the resistance has twice the temperature drop."
  },
  "depth-diversity-index": {
    "scene": "Two fictional survey plots each contain four species, but one is strongly dominated by a single species.",
    "prompt": "Does equal richness require equal Shannon diversity?",
    "reveal": "No. The distribution of relative abundances changes the index."
  },
  "depth-sediment-budget": {
    "scene": "A virtual river reach receives more sediment than is exported during a stipulated interval.",
    "prompt": "What must happen to stored sediment if all boundary terms are complete?",
    "reveal": "Its mass increases by the difference between inflow and outflow."
  },
  "depth-public-good": {
    "scene": "Two fictional participants benefit from a shared resource regardless of who contributes.",
    "prompt": "Can each prefer not to contribute even when joint contribution raises combined welfare?",
    "reveal": "Yes, if private benefit is below individual cost but total benefit exceeds it."
  },
  "depth-difference-in-differences": {
    "scene": "A fictional program is introduced while both participating and comparison groups improve.",
    "prompt": "How can the comparison trend change the estimated contrast?",
    "reveal": "Subtract its improvement from the treated group's improvement."
  }
});

Object.assign(globalThis.ORIGIN_ADVANCED_STORIES,{
  "inquiry-conditional-independence": {
    "scene": "A synthetic archive pools reports from two environments with different event rates.",
    "prompt": "Can independent observations within each environment become associated when pooled?",
    "reveal": "Yes. Mixing environments changes marginal joint probabilities."
  },
  "inquiry-competing-time-scales": {
    "scene": "A fictional sensor combines fast and slow relaxing signals.",
    "prompt": "Which component tends to persist longer?",
    "reveal": "The one with the larger time constant, assuming a nonzero initial contribution."
  },
  "inquiry-covariance-correlation": {
    "scene": "A virtual dataset has perfectly symmetric curved dependence.",
    "prompt": "Can the linear correlation be zero even when one variable determines the other?",
    "reveal": "Yes. A symmetric nonlinear relation can have zero covariance."
  },
  "inquiry-gibbs-equilibrium": {
    "scene": "A fictional reversible reaction has a quotient below its equilibrium constant.",
    "prompt": "What does the sign of its reaction Gibbs energy indicate?",
    "reveal": "The modeled forward direction lowers Gibbs energy under the stated conditions."
  },
  "inquiry-fault-tree-common-cause": {
    "scene": "A virtual redundant service relies on a single common resource.",
    "prompt": "Does duplicating modules remove the shared resource's failure contribution?",
    "reveal": "No. Both modules can still be disabled by the shared event."
  },
  "inquiry-virtue-practical-wisdom": {
    "scene": "A fictional student discovers a collaborator's mistake shortly before a presentation.",
    "prompt": "Why might honest correction require judgment rather than automatic public criticism?",
    "reveal": "The duty to correct, effects on others and context all matter."
  },
  "inquiry-prefix-codes": {
    "scene": "A virtual archive encodes several symbols using variable-length bit strings.",
    "prompt": "Why must the decoder know where each codeword ends?",
    "reveal": "Prefix-free codewords permit immediate parsing without guessing boundaries."
  },
  "inquiry-polarization-intensity": {
    "scene": "A virtual optical analyzer rotates relative to a linearly polarized incident wave.",
    "prompt": "Does halving the field amplitude halve the intensity?",
    "reveal": "No; under the ideal relation intensity falls to one quarter."
  },
  "inquiry-osmotic-potential": {
    "scene": "A virtual membrane separates two compartments with different solute and pressure contributions.",
    "prompt": "Can pressure reverse the tendency suggested by solute concentration?",
    "reveal": "Yes. The total water potential, not the solute term alone, determines the modeled tendency."
  },
  "inquiry-radiative-forcing-response": {
    "scene": "A fictional climate model doubles effective heat capacity at unchanged forcing and restoring coefficient.",
    "prompt": "Does its final equilibrium anomaly change?",
    "reveal": "No; the time constant doubles while equilibrium remains F/λ."
  },
  "inquiry-monopoly-markup": {
    "scene": "A fictional single-price seller lowers price to increase sales.",
    "prompt": "Why does marginal revenue differ from the price of the extra unit?",
    "reveal": "The lower price also applies to earlier units in the stipulated single-price model."
  },
  "inquiry-interrater-agreement": {
    "scene": "Two fictional coders label the same records and use similar category proportions.",
    "prompt": "Does their agreement alone establish the labels are correct?",
    "reveal": "No. Shared errors or unclear definitions can produce agreement without validity."
  }
});

Object.assign(globalThis.ORIGIN_ADVANCED_STORIES,{
  "rigor-pigeonhole-bounds": {
    "scene": "A fictional archive assigns 37 distinct records to six exhaustive, mutually exclusive categories.",
    "prompt": "What occupancy is unavoidable regardless of the assignment?",
    "reveal": "At least one category has seven records or more."
  },
  "rigor-branching-expectation": {
    "scene": "A fictional branching system has many independent possible descendant counts.",
    "prompt": "Does increasing expected population rule out eventual extinction?",
    "reveal": "No; extinction is possible whenever a lineage can have no descendants."
  },
  "rigor-taylor-approximation": {
    "scene": "A virtual calculator approximates a smooth function using three local coefficients.",
    "prompt": "How can accuracy be assessed without assuming the approximation is exact?",
    "reveal": "Use a derivative bound on the relevant interval and Taylor's remainder formula."
  },
  "rigor-partition-equilibrium": {
    "scene": "A fictional equilibrium system contains a dissolved substance in two different-sized phases.",
    "prompt": "Can the phase with higher concentration contain less total material?",
    "reveal": "Yes. Total amount depends on concentration multiplied by phase volume."
  },
  "rigor-cumulative-fatigue": {
    "scene": "A virtual component has two stipulated cycle regimes.",
    "prompt": "Can a single dimensionless sum fully represent actual material degradation?",
    "reveal": "No. Sequence effects and many physical mechanisms are absent from the simplified model."
  },
  "rigor-agency-judgment": {
    "scene": "A fictional presentation is interrupted despite careful preparation.",
    "prompt": "Does an unwanted outcome by itself demonstrate that the learner acted badly?",
    "reveal": "No. Evaluate the learner's reasons and conduct as well as consequences and available alternatives."
  },
  "rigor-disjoint-set-forests": {
    "scene": "A virtual undirected network adds links between previously separate groups.",
    "prompt": "How can membership queries avoid repeatedly traversing the entire graph?",
    "reveal": "Maintain a disjoint-set forest whose roots identify connected components."
  },
  "rigor-diffraction-grating": {
    "scene": "A fictional optical spectrum has regularly spaced grating features.",
    "prompt": "Why can only a finite set of orders satisfy the ideal angular condition?",
    "reveal": "The magnitude of sine cannot exceed one."
  },
  "rigor-cooperative-binding": {
    "scene": "A fictional binding system exhibits a steeper response near its half-saturation concentration.",
    "prompt": "Does a steeper curve imply a different midpoint when K stays fixed?",
    "reveal": "No. Every positive exponent gives a half response at L=K."
  },
  "rigor-isotope-mixing": {
    "scene": "A fictional environmental mixture has an isotope fraction between those of two stipulated sources.",
    "prompt": "Can the source shares always be recovered from one tracer?",
    "reveal": "Only under the two-source assumptions with distinct source fractions and compatible weights."
  },
  "rigor-risk-pooling": {
    "scene": "A virtual mutual-aid group combines identical uncertain losses.",
    "prompt": "Will pooling remove the variability of losses when everyone is affected simultaneously?",
    "reveal": "No. Perfectly correlated losses retain the same variability per participant."
  },
  "rigor-cluster-design-effect": {
    "scene": "A fictional educational survey records ten responses per classroom.",
    "prompt": "Why may responses from many learners contain less independent information than the raw count suggests?",
    "reveal": "Within-cluster correlation increases the variance of the mean relative to independent sampling."
  }
});

Object.assign(globalThis.ORIGIN_ADVANCED_STORIES,{
  "mastery-de-morgan": {
    "scene": "A fictional document filter includes records that are complete and approved.",
    "prompt": "Which records are excluded by this rule?",
    "reveal": "Any incomplete or unapproved record, including both failures."
  },
  "mastery-validity-soundness": {
    "scene": "A fictional debate reaches a correct conclusion through faulty reasoning.",
    "prompt": "Does this establish that the argument is sound?",
    "reveal": "No. Validity and factual premises require separate examination."
  },
  "mastery-renewal-reward": {
    "scene": "A fictional machine completes short and long production cycles.",
    "prompt": "Why can an average of cycle-level rates be misleading?",
    "reveal": "Longer cycles occupy a larger fraction of elapsed time."
  },
  "mastery-conservation-network": {
    "scene": "A virtual distribution network reports inconsistent input and output totals.",
    "prompt": "Does the mismatch identify a specific missing edge?",
    "reveal": "No. Missing flows, storage or measurement errors may explain it."
  },
  "mastery-determinant-area": {
    "scene": "A fictional coordinate transformation stretches one direction and shears another.",
    "prompt": "Can the area ratio be calculated without tracing every point?",
    "reveal": "Yes, the absolute determinant gives the planar area ratio."
  },
  "mastery-partial-derivatives": {
    "scene": "A fictional cost model has two independently adjustable inputs.",
    "prompt": "How can their separate local effects be compared?",
    "reveal": "Differentiate each input while holding the other fixed."
  },
  "mastery-colligative-model": {
    "scene": "A hypothetical property table compares solutes with different effective particle counts.",
    "prompt": "Can equal molality give different modeled freezing shifts?",
    "reveal": "Yes, the effective particle factor may differ."
  },
  "mastery-phase-rule": {
    "scene": "A fictional pure substance has a two-phase coexistence curve.",
    "prompt": "Can pressure and temperature vary independently while staying on that curve?",
    "reveal": "No; the ordinary rule gives one degree of freedom."
  },
  "mastery-buckling-scaling": {
    "scene": "Two virtual columns differ only in effective length.",
    "prompt": "Why has the longer model a lower ideal stability scale?",
    "reveal": "The ideal relationship contains inverse squared effective length."
  },
  "mastery-stress-concentration": {
    "scene": "A virtual geometric transition amplifies a locally modeled stress.",
    "prompt": "Does the average alone reveal the peak?",
    "reveal": "No; the distribution or a stipulated concentration factor is needed."
  },
  "mastery-rawls-original-position": {
    "scene": "A fictional committee designs school access before learning members' eventual roles.",
    "prompt": "Why might that uncertainty alter the committee's reasoning?",
    "reveal": "It encourages rules not tailored to a known personal advantage."
  },
  "mastery-kant-universalization": {
    "scene": "A fictional researcher conceals unfavorable findings while claiming transparency.",
    "prompt": "Why might this be criticized independently of short-term benefits?",
    "reveal": "It relies on an assurance of honesty that the researcher does not honor."
  },
  "mastery-merge-sort": {
    "scene": "A fictional archive sorts records that can share equal dates.",
    "prompt": "How can original order among equal dates be preserved?",
    "reveal": "Select the left sorted subsequence first on equal keys."
  },
  "mastery-heap-priority": {
    "scene": "A simulated task queue retrieves the smallest priority repeatedly.",
    "prompt": "Must every key be sorted before the smallest is available?",
    "reveal": "No. The root-minimum property follows from the local invariant."
  },
  "mastery-angular-momentum": {
    "scene": "A virtual rotating system changes moment of inertia without external torque.",
    "prompt": "What happens to speed when inertia decreases?",
    "reveal": "Angular speed increases in the stipulated constant-momentum model."
  },
  "mastery-snell-refraction": {
    "scene": "A fictional ray approaches a boundary between two stipulated optical media.",
    "prompt": "What does an inferred sine above one indicate?",
    "reveal": "There is no real transmitted propagating angle under the ideal angular model."
  },
  "mastery-photosynthetic-limits": {
    "scene": "A fictional plant model responds strongly at low light but less at higher light.",
    "prompt": "Why does incremental response shrink?",
    "reveal": "The stipulated saturating curve approaches its maximum asymptotically."
  },
  "mastery-predator-prey-model": {
    "scene": "A virtual ecosystem has populations above or below modeled thresholds.",
    "prompt": "Must both populations increase simultaneously?",
    "reveal": "No. Their derivatives have different sign conditions."
  },
  "mastery-porosity-saturation": {
    "scene": "A virtual porous material has many isolated voids.",
    "prompt": "Does a large void volume ensure easy water movement?",
    "reveal": "No. Flow depends on connectivity and pore geometry."
  },
  "mastery-isostatic-balance": {
    "scene": "A virtual crustal column has elevation and a low-density root.",
    "prompt": "Why can the root compensate added surface mass?",
    "reveal": "It replaces denser modeled mantle with lower-density crust."
  },
  "mastery-consumer-producer-surplus": {
    "scene": "A virtual market has buyers with varying willingness to pay.",
    "prompt": "Is expenditure equal to consumer surplus?",
    "reveal": "No. Surplus measures the excess of modeled willingness to pay over expenditure."
  },
  "mastery-price-discrimination-model": {
    "scene": "A fictional seller faces two different stipulated demand schedules.",
    "prompt": "Must the model yield equal prices across segments?",
    "reveal": "No, distinct demand intercepts may give distinct benchmark prices."
  },
  "mastery-blinding-protocol": {
    "scene": "A fictional interface comparison uses independent reviewers.",
    "prompt": "Which information may be withheld during scoring?",
    "reveal": "The condition label, when scoring does not require it."
  },
  "mastery-measurement-scales": {
    "scene": "A fictional questionnaire uses ordered satisfaction labels numbered one to five.",
    "prompt": "Do equal numerical steps establish equal differences in satisfaction?",
    "reveal": "No. Ordering alone is insufficient."
  }
});

Object.assign(globalThis.ORIGIN_ADVANCED_STORIES,{
  "synthesis-diagonal-argument": {
    "scene": "A fictional archivist claims a numbered catalog contains every infinite binary sequence.",
    "prompt": "Can the proposed enumeration be contradicted without inspecting the full catalog?",
    "reveal": "Define one sequence by flipping the bit at each diagonal position; it cannot equal any indexed row."
  },
  "synthesis-discrete-convolution": {
    "scene": "A fictional sensor retains a diminishing contribution from earlier input pulses.",
    "prompt": "Why can its output remain nonzero after the input returns to zero?",
    "reveal": "Earlier inputs continue contributing through nonzero delayed impulse-response coefficients."
  },
  "synthesis-complex-rotation": {
    "scene": "A virtual geometric representation applies successive quarter-turns to a point.",
    "prompt": "What algebraic operation expresses a counterclockwise quarter-turn?",
    "reveal": "Multiply by i, which sends (a,b) to (−b,a)."
  },
  "synthesis-equilibrium-temperature": {
    "scene": "A fictional thermodynamic table gives positive reaction enthalpy and two temperatures.",
    "prompt": "Can the equilibrium trend be inferred from the enthalpy sign?",
    "reveal": "Yes, within the stipulated temperature model, positive standard enthalpy corresponds to increasing K."
  },
  "synthesis-sampling-aliasing": {
    "scene": "A virtual measurement system records a seven-cycle-per-second cosine ten times per second.",
    "prompt": "Could the same samples be explained by a lower-frequency cosine?",
    "reveal": "Yes. A three-cycle-per-second cosine yields the same zero-phase samples."
  },
  "synthesis-is-ought": {
    "scene": "A fictional board argues that its most popular teaching method should therefore become mandatory.",
    "prompt": "Does popularity alone justify the obligation?",
    "reveal": "No. A further normative principle connecting popularity to the obligation must be defended."
  },
  "synthesis-stable-matching": {
    "scene": "A fictional assignment process tentatively holds preferred proposals while other applicants continue.",
    "prompt": "Why are held proposals provisional rather than final immediately?",
    "reveal": "A later preferred proposal may replace the current one, allowing the process to resolve competing preferences."
  },
  "synthesis-buoyancy": {
    "scene": "A virtual block floats with part of its volume above a fictional fluid surface.",
    "prompt": "Why is its submerged fraction linked to its average density?",
    "reveal": "Its weight equals the weight of the fluid displaced by the submerged volume."
  },
  "synthesis-viability-selection": {
    "scene": "A synthetic population begins with equal allele frequencies but one genotype has a lower stipulated survival weight.",
    "prompt": "Must the allele frequencies remain equal after modeled survival?",
    "reveal": "No. Differential survival changes the normalized representation of alleles."
  },
  "synthesis-seismic-travel": {
    "scene": "A virtual seismic signal crosses two fictional layers along a stipulated path.",
    "prompt": "Can different layer arrangements have the same total time?",
    "reveal": "Yes. Distinct lengths and speeds can yield the same sum of travel times."
  },
  "synthesis-certainty-equivalent": {
    "scene": "A fictional agent ranks a certain token amount and a lottery by square-root utility.",
    "prompt": "Can the certain amount have lower wealth than the lottery's mean but equal modeled utility?",
    "reveal": "Yes; a concave utility function can give that result."
  },
  "synthesis-bootstrap-resampling": {
    "scene": "A fictional researcher has three observations and generates many resampled means.",
    "prompt": "Has the researcher acquired additional independent data?",
    "reveal": "No. The replicates are generated from the empirical distribution of the same observations."
  }
});

Object.assign(globalThis.ORIGIN_ADVANCED_STORIES,{
  "integrated-equivalence-relations": {
    "scene": "A fictional record archive groups serial numbers by their remainder after division by four.",
    "prompt": "Can a record belong to two different remainder classes?",
    "reveal": "No; each integer has exactly one remainder from zero through three."
  },
  "integrated-state-observability": {
    "scene": "A fictional machine exposes only one display reading, although its internal model has two coordinates.",
    "prompt": "Can its second coordinate be inferred without opening the machine?",
    "reveal": "Yes in a suitable observable model, using the known update law and successive readings."
  },
  "integrated-rank-nullity": {
    "scene": "A virtual mapping converts three independent control coordinates into two measured quantities.",
    "prompt": "Why can multiple inputs produce the same output?",
    "reveal": "A nonzero null-space direction can be added without changing the image."
  },
  "integrated-chemical-potential": {
    "scene": "Two fictional gas regions contain the same component under the same temperature and standard-state convention.",
    "prompt": "Which region has higher modeled chemical potential if its partial pressure is larger?",
    "reveal": "The region with larger partial pressure, because the logarithm is increasing."
  },
  "integrated-quantization-resolution": {
    "scene": "A virtual instrument reports a value rounded to the nearest tenth but has an unknown offset.",
    "prompt": "Does displaying more decimal places establish better accuracy?",
    "reveal": "No. Smaller rounding steps do not remove the unknown offset."
  },
  "integrated-contractualism": {
    "scene": "A fictional academy is choosing between two scheduling rules, one of which prevents a small group from participating.",
    "prompt": "What does a contractualist analysis ask beyond the total convenience of each rule?",
    "reveal": "Whether the burden imposed on affected individuals is reasonably justifiable in light of available alternatives."
  },
  "integrated-strongly-connected-components": {
    "scene": "A fictional service dependency graph contains two services that can reach each other and a downstream service that cannot return.",
    "prompt": "Do all three services belong to one strongly connected component?",
    "reveal": "No. The downstream service is separate unless it can reach back."
  },
  "integrated-doppler-acoustic": {
    "scene": "A virtual receiver moves toward a stationary periodic sound source.",
    "prompt": "Why does its observed frequency rise?",
    "reveal": "It encounters successive wavefronts at a greater rate."
  },
  "integrated-cell-cycle-checkpoints": {
    "scene": "A fictional cell-cycle simulator pauses a cell before its next modeled transition.",
    "prompt": "Does the pause prove that the cell will repair every possible defect?",
    "reveal": "No. The gate only represents a specified regulatory condition in the simplified model."
  },
  "integrated-radiometric-decay": {
    "scene": "A fictional mineral model retains one quarter of its original parent isotope.",
    "prompt": "What must be true before interpreting the two-half-life result as a geological age?",
    "reveal": "The initial condition, relevant closure history and decay model must be justified."
  },
  "integrated-binding-price-ceiling": {
    "scene": "A fictional exchange limits its price below the modeled equilibrium.",
    "prompt": "Does the demand curve alone determine how many units will be supplied?",
    "reveal": "No. The supply curve and any relevant allocation rules must also be considered."
  },
  "integrated-factorial-design": {
    "scene": "A fictional teaching experiment varies worked examples and feedback together.",
    "prompt": "Could the benefit of examples differ depending on whether feedback is present?",
    "reveal": "Yes. A factorial interaction contrast represents that difference on a specified scale."
  }
});

Object.assign(globalThis.ORIGIN_ADVANCED_STORIES,{
  "frontier-contraposition": {
    "scene": "A virtual proof checker examines the claim that every multiple of eight is even.",
    "prompt": "Does every even integer have to be a multiple of eight?",
    "reveal": "No; six is an even integer not divisible by eight. It is a counterexample to the converse, not to the original claim."
  },
  "frontier-exclusive-disjunction": {
    "scene": "A fictional rule system allows exactly one of two options.",
    "prompt": "Does selecting both satisfy the rule?",
    "reveal": "No. Inclusive OR would accept both options, but XOR rejects this combination because both propositions are true."
  },
  "frontier-linear-controllability": {
    "scene": "A virtual controller directly affects only the first of two coordinates.",
    "prompt": "Can it reach a nonzero second coordinate?",
    "reveal": "Yes. The swapping update transfers the first input to the second coordinate, producing two independent input directions."
  },
  "frontier-graph-diffusion": {
    "scene": "A virtual two-node network starts with unequal stored amounts.",
    "prompt": "Does symmetric transfer change their combined amount?",
    "reveal": "No. The outgoing contribution at one node is exactly the incoming contribution at the other, so their sum remains fixed."
  },
  "frontier-integration-by-parts": {
    "scene": "A virtual symbolic calculator proposes an antiderivative for x cos x.",
    "prompt": "How can the formula be checked independently?",
    "reveal": "Differentiate the proposed expression and compare with x cos x; an added constant does not change the derivative."
  },
  "frontier-singular-values": {
    "scene": "A fictional linear map sends a circular input region into a thin ellipse.",
    "prompt": "What does the short semiaxis indicate?",
    "reveal": "One direction has a small stretching factor, so recovering variation along that input direction may be sensitive to output errors."
  },
  "frontier-arrhenius-model": {
    "scene": "A fictional kinetics table gives two constants at different temperatures.",
    "prompt": "What permits their comparison using the stated ratio?",
    "reveal": "The activation parameter and prefactor must be assumed constant over that interval; a different mechanism could require a different expression."
  },
  "frontier-nernst-relation": {
    "scene": "A fictional electrochemical calculation compares two compositions.",
    "prompt": "Does the quotient determine the loaded device's current?",
    "reveal": "No. It gives a reversible potential under the specified assumptions; the current depends on additional electrical and kinetic information."
  },
  "frontier-control-charts": {
    "scene": "A virtual quality dashboard reports a point beyond its reference band.",
    "prompt": "Does that establish a particular fault?",
    "reveal": "No. It flags an inconsistency with the baseline that needs investigation, rather than proving a specific failure mechanism."
  },
  "frontier-frequency-components": {
    "scene": "A virtual signal combines a low-frequency cosine and higher-frequency sine.",
    "prompt": "Is the sum necessarily one sinusoid?",
    "reveal": "No. Different frequencies generally yield a more complex waveform, although each specified component still contributes through linear addition."
  },
  "frontier-hobbes-social-contract": {
    "scene": "A fictional community has no agreed procedure for settling disputes.",
    "prompt": "Why might its members support shared adjudication?",
    "reveal": "An enforceable common procedure may reduce uncertainty and recurring conflict, although the scope of its authority requires further justification."
  },
  "frontier-mill-liberty": {
    "scene": "A fictional study space considers restricting harmless private reading choices.",
    "prompt": "Does majority disapproval settle the moral justification?",
    "reveal": "No. Under the harm principle a reason connected to harm to others needs to be defended; disapproval does not establish it."
  },
  "frontier-prefix-trie": {
    "scene": "A fictional dictionary stores art and article.",
    "prompt": "How can it recognize art as a complete word without ending the longer path?",
    "reveal": "Place a terminal marker on the art node while retaining its descendants; the complete key and prefix roles can coexist."
  },
  "frontier-finite-automata": {
    "scene": "A fictional validator checks even parity of a binary message.",
    "prompt": "Must it retain every earlier bit?",
    "reveal": "No. Its two states summarize the parity of the prefix already read, and each transition preserves that interpretation."
  },
  "frontier-photoelectric-effect": {
    "scene": "A virtual photon-energy model varies frequency while retaining the material.",
    "prompt": "Why can maximum electron energy change?",
    "reveal": "The energy per photon changes in proportion to frequency, while the stipulated work function remains fixed in this comparison."
  },
  "frontier-faraday-induction": {
    "scene": "A virtual loop experiences a rising magnetic flux.",
    "prompt": "What does the negative sign represent?",
    "reveal": "The induced orientation opposes the specified change in flux; reversing the convention reverses the signed representation consistently."
  },
  "frontier-genetic-code-translation": {
    "scene": "A fictional RNA segment changes between two glycine codons.",
    "prompt": "Does its amino acid assignment necessarily change?",
    "reveal": "No. Different codons can specify the same amino acid, although this does not establish identical expression or every other biological property."
  },
  "frontier-competitive-inhibition": {
    "scene": "A virtual enzyme response shifts its half-saturation point but retains its asymptotic maximum.",
    "prompt": "Is this consistent with the stipulated model?",
    "reveal": "Yes, but other evidence is necessary to identify a real inhibition mechanism; a matching response shape is not proof."
  },
  "frontier-coriolis": {
    "scene": "A virtual rotating-frame model compares identical horizontal motion at different latitudes.",
    "prompt": "Why can the modeled horizontal deflection differ?",
    "reveal": "The local horizontal parameter depends on the sine of latitude, including its sign; the model omits other forces."
  },
  "frontier-pressure-scale-height": {
    "scene": "A fictional planet has a warmer uniform atmosphere.",
    "prompt": "Why does pressure decline more slowly in this model?",
    "reveal": "At fixed gravity and molar mass, increasing absolute temperature increases scale height and reduces the magnitude of the exponent."
  },
  "frontier-monopsony": {
    "scene": "A fictional buyer raises its uniform price to obtain an additional unit.",
    "prompt": "Why can marginal expenditure exceed the new price?",
    "reveal": "The higher price applies to earlier units too, so the expenditure change includes both the added unit and higher previous payments."
  },
  "frontier-lorenz-curve": {
    "scene": "Two fictional distributions have identical total resources but different individual shares.",
    "prompt": "Can their inequality coefficients differ?",
    "reveal": "Yes. Equal aggregate totals do not imply equal distributions, and the Lorenz curve depends on relative cumulative shares."
  },
  "frontier-intention-to-treat": {
    "scene": "A fictional randomized study has some participants switch interfaces.",
    "prompt": "Why might assignment and as-used estimates differ?",
    "reveal": "Switching may depend on characteristics associated with outcomes, changing the meaning of the comparison beyond the original randomized allocation."
  },
  "frontier-equivalence-testing": {
    "scene": "A fictional comparison gives a broad interval crossing zero and an equivalence margin.",
    "prompt": "Does it support equivalence by the stated criterion?",
    "reveal": "No. The interval is not wholly inside the prespecified range, so insufficient precision can prevent an equivalence conclusion."
  }
});

Object.assign(globalThis.ORIGIN_ADVANCED_STORIES,{
  "frontier-proof-contradiction": {
    "scene": "A fictional mathematician asserts that there is a smallest positive rational number.",
    "prompt": "What construction would contradict the claim?",
    "reveal": "Half of any positive rational is a smaller positive rational, violating the assumed minimality."
  },
  "frontier-phase-locking": {
    "scene": "A fictional pair of periodic signals maintains a fixed nonzero offset.",
    "prompt": "Could their phases lock despite unequal natural frequencies?",
    "reveal": "Yes, the modeled coupling can compensate for a small enough mismatch."
  },
  "frontier-generating-functions": {
    "scene": "A fictional inventory counts choices from two categories by combined size.",
    "prompt": "Why multiply their counting polynomials?",
    "reveal": "Each coefficient adds the contributions of all allowable pairs whose sizes sum to its degree."
  },
  "frontier-activity-coefficients": {
    "scene": "A fictional solution table assigns different coefficients at equal normalized concentration.",
    "prompt": "Must the chemical-potential terms coincide?",
    "reveal": "No, their logarithmic activity contributions differ under the common standard-state convention."
  },
  "frontier-finite-element-approximation": {
    "scene": "A virtual mesh matches the exact field at its two endpoints.",
    "prompt": "Is the approximation necessarily exact between nodes?",
    "reveal": "No. A linear interpolant can differ from a curved function in the interior."
  },
  "frontier-existential-choice": {
    "scene": "A fictional learner faces several difficult options after a setback.",
    "prompt": "Does recognizing constraints make deliberation meaningless?",
    "reveal": "No. Available choices and reasons for undertaking them remain relevant."
  },
  "frontier-bellman-ford": {
    "scene": "A fictional route graph includes a negative adjustment on a directed edge.",
    "prompt": "Can an ordinary finite shortest path still exist?",
    "reveal": "Yes, unless a reachable negative cycle can reduce the relevant path weight without bound."
  },
  "frontier-carnot-bound": {
    "scene": "A fictional engine model changes the cold temperature while retaining the hot temperature.",
    "prompt": "What happens as the cold temperature increases?",
    "reveal": "The reversible bound decreases because the cold-to-hot ratio increases."
  },
  "frontier-ecological-succession": {
    "scene": "A fictional survey compares habitats with different retained soil and seed sources.",
    "prompt": "Does equal time since disturbance imply equal community composition?",
    "reveal": "No. Different initial conditions and ecological processes can lead to different trajectories."
  },
  "frontier-stratigraphic-order": {
    "scene": "A fictional fault cuts two strata beneath an uncut upper layer.",
    "prompt": "What would help establish that the top layer postdates faulting?",
    "reveal": "A contact showing deposition after faulting, rather than merely an uncut layer above the fault's termination."
  },
  "frontier-real-interest-rate": {
    "scene": "A fictional token balance grows while the basket price increases.",
    "prompt": "Does its nominal growth establish its purchasing-power change?",
    "reveal": "No. The price-index change must also be included."
  },
  "frontier-direct-standardization": {
    "scene": "A fictional survey compares groups with different age compositions.",
    "prompt": "Could their crude difference reflect composition rather than within-stratum rates alone?",
    "reveal": "Yes. Common weights help isolate the chosen composition adjustment."
  }
});

Object.assign(globalThis.ORIGIN_ADVANCED_STORIES,{
  "applied-case-exhaustion": {
    "scene": "A fictional proof editor reads an argument covering only positive and negative numbers.",
    "prompt": "Has every real number been covered?",
    "reveal": "No. Zero remains unexamined; its omission leaves the universal conclusion unproved."
  },
  "applied-flow-cut": {
    "scene": "A simulated distribution network has only one outgoing source link of capacity four.",
    "prompt": "Can downstream routes deliver six units continuously?",
    "reveal": "No. The cut around the source limits all feasible throughput to four units."
  },
  "applied-roots-unity": {
    "scene": "A fictional phase clock requires three equally spaced states.",
    "prompt": "Would a ninety-degree increment close the three-state cycle?",
    "reveal": "No. Three equal increments of one hundred and twenty degrees complete the full rotation."
  },
  "applied-partial-pressures": {
    "scene": "A virtual gas vessel doubles oxygen mole fraction while holding total pressure fixed.",
    "prompt": "What happens to oxygen partial pressure?",
    "reveal": "It doubles under the ideal model, because the pressure contribution is proportional to mole fraction."
  },
  "applied-forced-resonance": {
    "scene": "A fictional instrument mount vibrates near its undamped natural frequency.",
    "prompt": "Does greater damping leave the response unchanged?",
    "reveal": "No. Increasing damping raises the denominator and reduces amplitude at that frequency."
  },
  "applied-epistemic-injustice": {
    "scene": "A fictional committee rejects a sound observation because the observer belongs to a stereotyped group.",
    "prompt": "Would equal evidential standards help address the problem?",
    "reveal": "Yes, although wider institutional practices may also require examination."
  },
  "applied-disjoint-set": {
    "scene": "A virtual connectivity checker inserts links into an undirected graph.",
    "prompt": "Can equal representatives establish connectivity after these insertions?",
    "reveal": "Yes, in this insertion-only model equal representatives denote the same connected component."
  },
  "applied-torque-equilibrium": {
    "scene": "A virtual balanced beam has unequal weights on opposite sides.",
    "prompt": "Must the force magnitudes be equal?",
    "reveal": "No. Opposing moments can balance unequal forces if their perpendicular moment arms differ appropriately."
  },
  "applied-allometric-scaling": {
    "scene": "A simulated collection compares geometrically similar organisms of differing sizes.",
    "prompt": "Does the larger organism automatically have the same area per unit mass?",
    "reveal": "No. Under the stated geometric and density assumptions, this ratio decreases with size."
  },
  "applied-critical-refraction": {
    "scene": "A hypothetical survey diagram labels an angle relative to the horizontal interface.",
    "prompt": "Is that the standard angle for Snell's law?",
    "reveal": "No. Measure the incident angle from the normal, perpendicular to the interface."
  },
  "applied-segmented-pricing": {
    "scene": "A virtual seller cannot prevent high-price customers buying through the cheaper segment.",
    "prompt": "Can the seller assume markets remain separate?",
    "reveal": "No. Arbitrage can undermine the pricing arrangement and invalidate the separated-market model."
  },
  "applied-regression-discontinuity": {
    "scene": "A hypothetical eligibility administrator selectively revises scores around the cutoff.",
    "prompt": "Is a visible outcome jump automatically causal?",
    "reveal": "No. Manipulation can undermine continuity and comparability near the cutoff."
  }
});

Object.assign(globalThis.ORIGIN_ADVANCED_STORIES,{
  "models-burden-of-proof": {
    "scene": "A fictional review panel receives a claim that an undetected process explains all failures.",
    "prompt": "Does failure to disprove the process establish that it exists?",
    "reveal": "No. The claimant still needs positive support, or a prediction that distinguishes the proposed process from alternatives."
  },
  "models-reliability-parallel": {
    "scene": "A hypothetical archive uses two servers connected to one shared power supply.",
    "prompt": "Can the independent parallel formula automatically predict their overall reliability?",
    "reveal": "No. A shared power loss can disable both simultaneously, introducing a common failure cause."
  },
  "models-newton-root": {
    "scene": "A fictional solver begins the same square-root problem at x=0.",
    "prompt": "Can it compute the first Newton step?",
    "reveal": "No. The derivative 2x is zero at that point, so the update formula is undefined."
  },
  "models-solubility-product": {
    "scene": "A virtual chemistry model mixes equal volumes of two dilute ion solutions.",
    "prompt": "Can the unmixed concentrations be substituted directly into Q?",
    "reveal": "No. Mixing changes concentrations; compute the final volume and diluted values first."
  },
  "models-wheatstone-bridge": {
    "scene": "A simulated bridge has an unknown resistor and three calibrated resistors.",
    "prompt": "Must the supply voltage be known exactly to infer the unknown from perfect balance?",
    "reveal": "No. In the ideal ratio model the common nonzero supply cancels from the balance condition."
  },
  "models-care-ethics": {
    "scene": "A hypothetical support team assumes that offering the same help to everyone is always sufficient.",
    "prompt": "What might a care-oriented analysis add?",
    "reveal": "It would examine actual needs, relationships and whether the proposed help is responsive rather than simply uniform."
  },
  "models-prefix-sums": {
    "scene": "A virtual analytics dashboard repeatedly totals different contiguous slices of one fixed data sequence.",
    "prompt": "Must every query scan all requested elements?",
    "reveal": "No. Precomputed cumulative sums permit two lookups and one subtraction for each range."
  },
  "models-bernoulli-energy": {
    "scene": "A fictional horizontal pipe narrows while carrying steady ideal incompressible flow.",
    "prompt": "Does the reduced cross-section require slower fluid speed?",
    "reveal": "No. With constant volume flow rate, reducing cross-section increases the average speed."
  },
  "models-island-biogeography": {
    "scene": "A fictional island has stable species richness across several years.",
    "prompt": "Does that prove that no species arrived or disappeared?",
    "reveal": "No. Immigration and extinction may balance while the identities of species change."
  },
  "models-stream-power": {
    "scene": "A hypothetical river doubles discharge while its energy slope stays fixed.",
    "prompt": "Does the model predict twice the stream power?",
    "reveal": "Yes. With all other terms unchanged the formula is linear in discharge."
  },
  "models-present-value-annuity": {
    "scene": "A fictional project analyst values two identical payments, one now and one next year.",
    "prompt": "Should both payments be discounted for one full year?",
    "reveal": "No. The immediate payment already has present timing and receives no one-year discount."
  },
  "models-negative-controls": {
    "scene": "A hypothetical investigator observes no association with one proposed negative-control outcome.",
    "prompt": "Does this prove the primary estimated effect is unbiased?",
    "reveal": "No. The control may be insensitive to other bias mechanisms or estimated imprecisely."
  }
});

Object.assign(globalThis.ORIGIN_ADVANCED_STORIES,{
  "constraints-analogical-inference": {
    "scene": "A fictional planner compares a school to a factory because both organize schedules and use buildings.",
    "prompt": "Do those similarities alone establish that factory productivity measures are appropriate for assessing learning?",
    "reveal": "No. The purposes, measurement conditions and mechanisms of learning must also be considered."
  },
  "constraints-betweenness-centrality": {
    "scene": "A fictional communication network connects two clusters through one intermediary node.",
    "prompt": "Could that node have high betweenness despite modest degree?",
    "reveal": "Yes. It can mediate many shortest paths between clusters without having many direct neighbors."
  },
  "constraints-trapezoidal-integration": {
    "scene": "A virtual measurement station estimates cumulative output using readings at equally spaced times.",
    "prompt": "Does doubling the number of intervals guarantee an exact integral for every function?",
    "reveal": "No. It can reduce error under smoothness assumptions but cannot guarantee exactness for arbitrary functions."
  },
  "constraints-acid-base-titration": {
    "scene": "A simulated titration of a weak monoprotic acid reaches its stoichiometric equivalence.",
    "prompt": "Must the resulting solution have pH seven?",
    "reveal": "No. Conjugate-base hydrolysis can make the equivalence solution basic in a weak-acid strong-base titration."
  },
  "constraints-gear-ratio": {
    "scene": "A fictional mechanism uses a larger driven gear to obtain increased output torque.",
    "prompt": "Does the gear pair also increase output power above input power?",
    "reveal": "No. Ideal power is conserved and real losses reduce output power."
  },
  "constraints-moral-particularism": {
    "scene": "A hypothetical decision maker treats every promise as having exactly the same moral force regardless of circumstances.",
    "prompt": "Would a particularist necessarily accept this approach?",
    "reveal": "No. Particularism permits the relevance or weight of a consideration to depend on its surrounding context."
  },
  "constraints-fenwick-tree": {
    "scene": "A virtual inventory counter receives frequent single-item quantity changes and asks for cumulative totals.",
    "prompt": "Must it rebuild an ordinary prefix array after every update?",
    "reveal": "Not if it uses a Fenwick tree: point additions and prefix queries both require logarithmically many steps."
  },
  "constraints-parallel-axis": {
    "scene": "A fictional rotating rod is moved from a central pivot to an end pivot without changing its mass.",
    "prompt": "Does its moment of inertia about the perpendicular pivot stay the same?",
    "reveal": "No. Moving the parallel axis away from the center of mass adds Md²."
  },
  "constraints-gene-flow": {
    "scene": "A fictional population receives newcomers who never reproduce with the resident population.",
    "prompt": "Does their presence alone establish lasting gene flow into the resident gene pool?",
    "reveal": "No. Their genetic material must contribute to the recipient gene pool."
  },
  "constraints-geostrophic-wind": {
    "scene": "A virtual weather chart shows straight, parallel pressure contours in the midlatitudes above the frictional boundary layer.",
    "prompt": "Should ideal geostrophic flow point directly across the contours toward lower pressure?",
    "reveal": "No. The balanced velocity is parallel to the contours, with its direction dependent on hemisphere."
  },
  "constraints-purchasing-power-parity": {
    "scene": "A fictional trader sees a market rate of five A units per B unit but a basket-based parity of four.",
    "prompt": "Can the trader automatically exchange currency at the parity rate?",
    "reveal": "No. Purchasing power parity is a price-comparison measure, not a guaranteed executable currency quotation."
  },
  "constraints-collider-selection": {
    "scene": "A hypothetical study includes only applicants admitted through either of two independent qualifications.",
    "prompt": "Could the qualifications become associated within the admitted group?",
    "reveal": "Yes. Selection on admission, a common effect, can induce an association absent in the wider population."
  }
});

Object.assign(globalThis.ORIGIN_ADVANCED_STORIES,{
  "structure-necessary-sufficient": {
    "scene": "A hypothetical admission rule requires a submitted form, but some submitted applications are rejected.",
    "prompt": "Does submitting the form guarantee admission?",
    "reveal": "No. The form is necessary under the rule, but additional requirements can make it insufficient."
  },
  "structure-percolation": {
    "scene": "A virtual network retains most of its edges but loses the only bridge between two clusters.",
    "prompt": "Must the two clusters remain connected because most edges survived?",
    "reveal": "No. Connectivity depends on where the losses occur, not solely on the fraction of surviving edges."
  },
  "structure-bisection": {
    "scene": "A virtual solver finds opposite signs on either side of a discontinuity.",
    "prompt": "Does the sign change alone guarantee a zero?",
    "reveal": "No. The intermediate value guarantee requires continuity throughout the interval."
  },
  "structure-chromatography-retention": {
    "scene": "A simulated chromatogram displays two substances at the same apparent retention factor.",
    "prompt": "Does that prove they are chemically identical?",
    "reveal": "No. Co-migration is possible, so identification requires additional supporting evidence."
  },
  "structure-thermal-expansion": {
    "scene": "A hypothetical bridge member is heated while a movement joint allows its full free expansion.",
    "prompt": "Does this ideal freely expanding member necessarily develop axial thermal stress?",
    "reveal": "No. Free expansion is accommodated without the axial restraint stress predicted for a fully fixed member."
  },
  "structure-akrasia": {
    "scene": "A hypothetical learner stops studying after discovering that a family member urgently needs assistance.",
    "prompt": "Does this necessarily exemplify akrasia?",
    "reveal": "No. New relevant reasons may rationally change the learner's practical judgment."
  },
  "structure-segment-tree": {
    "scene": "A virtual dashboard requires both repeated interval totals and frequent changes to individual values.",
    "prompt": "Must each update rebuild every stored interval?",
    "reveal": "No. A point update only recomputes the affected leaf and its ancestors."
  },
  "structure-capacitor-energy": {
    "scene": "A virtual isolated charged capacitor has its capacitance increased while charge remains fixed.",
    "prompt": "Does its voltage increase?",
    "reveal": "No. With fixed Q, V=Q/C decreases when capacitance increases."
  },
  "structure-kin-selection": {
    "scene": "A fictional population contains relatives that compete intensely for limited local breeding opportunities.",
    "prompt": "Can relatedness alone establish that a costly helping trait will spread?",
    "reveal": "No. Net benefits, costs and the structure of competition must also be accounted for."
  },
  "structure-infiltration": {
    "scene": "A fictional catchment receives a gentle storm after prolonged wet weather has saturated the soil.",
    "prompt": "Does rainfall below a dry-soil infiltration capacity guarantee no runoff?",
    "reveal": "No. Saturation can limit additional storage and generate runoff under different conditions."
  },
  "structure-deadweight-loss": {
    "scene": "A hypothetical analyst counts all tax revenue as destroyed social surplus.",
    "prompt": "Is that correct in conventional competitive-market surplus accounting?",
    "reveal": "No. Revenue is a transfer to government; deadweight loss measures the net gains from trade that disappear."
  },
  "structure-attrition-bias": {
    "scene": "A fictional study reports identical dropout percentages in both randomized arms.",
    "prompt": "Does this alone establish an unbiased complete-case comparison?",
    "reveal": "No. The characteristics and likely outcomes of missing participants may differ despite identical proportions."
  }
});

Object.assign(globalThis.ORIGIN_ADVANCED_STORIES,{
  "dynamics-falsifiability": {
    "scene": "A virtual researcher explains every possible temperature change as confirmation of the same hypothesis.",
    "prompt": "Does this strategy distinguish the hypothesis from its competitors?",
    "reveal": "No. If every possible outcome is treated as confirmation, the stated test has no discriminating power."
  },
  "dynamics-saddle-node": {
    "scene": "A simulated system follows its attracting equilibrium as μ decreases through zero.",
    "prompt": "Can it continue following the same real equilibrium branch into negative μ?",
    "reveal": "No. The equilibrium equation has no real solution for negative μ."
  },
  "dynamics-simpson-rule": {
    "scene": "A fictional numerical analyst uses three samples to estimate the integral of a highly irregular function.",
    "prompt": "Does Simpson's rule guarantee exactness merely because three samples are available?",
    "reveal": "No. Exactness depends on the function class; a general irregular integrand can have substantial error."
  },
  "dynamics-langmuir-adsorption": {
    "scene": "A hypothetical adsorption experiment doubles pressure when a surface is already nearly saturated.",
    "prompt": "Should the occupied fraction necessarily double?",
    "reveal": "No. The ideal occupancy approaches a finite upper limit of one, so additional pressure has diminishing effect."
  },
  "dynamics-cantilever-deflection": {
    "scene": "A virtual designer doubles the length while keeping load and bending stiffness fixed.",
    "prompt": "Does the ideal tip deflection merely double?",
    "reveal": "No. It increases eightfold because length enters the formula cubed."
  },
  "dynamics-higher-order-desires": {
    "scene": "A hypothetical agent experiences an impulse and immediately acts on it, without considering whether it should guide action.",
    "prompt": "Does the impulse alone establish a second-order volition?",
    "reveal": "No. A second-order volition concerns which first-order desire the agent wants to be effective."
  },
  "dynamics-kruskal-mst": {
    "scene": "A virtual network planner adds the cheapest remaining edge even though its endpoints are already connected.",
    "prompt": "Should that edge be accepted by Kruskal's algorithm?",
    "reveal": "No. Its addition would create a cycle in the current forest."
  },
  "dynamics-lorentz-force": {
    "scene": "A simulated charged particle moves exactly parallel to a uniform magnetic field.",
    "prompt": "Does the magnetic field exert a nonzero Lorentz force on it?",
    "reveal": "No. The cross product vanishes for parallel vectors."
  },
  "dynamics-founder-effect": {
    "scene": "A fictional island population has an allele frequency very different from that of its source after a small founding event.",
    "prompt": "Does the difference alone prove natural selection favored the allele?",
    "reveal": "No. Random sampling at founding can produce a frequency difference without selection."
  },
  "dynamics-sediment-settling": {
    "scene": "A virtual sediment model applies the Stokes formula to much larger grains moving in turbulent flow.",
    "prompt": "Is the same quadratic radius scaling guaranteed?",
    "reveal": "No. Outside the creeping-flow regime, drag behavior differs and the Stokes assumptions fail."
  },
  "dynamics-laspeyres-index": {
    "scene": "A hypothetical household replaces an expensive good with a cheaper substitute after relative prices change.",
    "prompt": "Does a Laspeyres index immediately replace the base quantities with the household's new quantities?",
    "reveal": "No. The Laspeyres calculation holds base-period quantities fixed."
  },
  "dynamics-interrupted-time-series": {
    "scene": "A hypothetical school introduces a new curriculum on the same day that its assessment method changes.",
    "prompt": "Can an observed level shift automatically be attributed solely to the curriculum?",
    "reveal": "No. The assessment change is a competing explanation for the discontinuity."
  }
});

Object.assign(globalThis.ORIGIN_ADVANCED_STORIES,{
  "mechanisms-inference-rule": {
    "scene": "A fictional examiner knows that every valid code in a toy system has even length. A candidate has odd length.",
    "prompt": "Can the examiner infer that the candidate is invalid under this rule?",
    "reveal": "Yes. The required consequence fails, so the candidate cannot satisfy the stated validity condition."
  },
  "mechanisms-branching-process": {
    "scene": "A fictional colony has expected offspring count above one but begins with a single individual.",
    "prompt": "Must the colony survive forever?",
    "reveal": "No. Early generations can still produce no descendants, so extinction can occur despite expected growth."
  },
  "mechanisms-euler-integration": {
    "scene": "A virtual numerical model of decay uses a step h=1.1 for y′=−2y.",
    "prompt": "Will the computed values necessarily decay in magnitude?",
    "reveal": "No. The update factor is 1−2h=−1.2, whose magnitude exceeds one."
  },
  "mechanisms-henry-law": {
    "scene": "A virtual sealed vessel doubles the gas partial pressure while holding temperature and solvent conditions fixed.",
    "prompt": "Does the equilibrium dissolved concentration double under the stated law?",
    "reveal": "Yes, in the dilute proportionality regime; the time required to approach equilibrium is a separate question."
  },
  "mechanisms-heat-exchanger": {
    "scene": "A fictional exchanger has a cold stream with smaller heat-capacity rate than its hot stream.",
    "prompt": "Can the maximum transfer be calculated using the larger rate instead?",
    "reveal": "No. The smaller heat-capacity rate constrains the maximum under the specified model."
  },
  "mechanisms-moral-disengagement": {
    "scene": "A hypothetical team distributes a questionable task among many participants so each believes someone else is accountable.",
    "prompt": "Which possible mechanism does this illustrate?",
    "reveal": "Diffusion of responsibility: perceived accountability is spread across the group, potentially weakening individual self-regulation."
  },
  "mechanisms-amortized-array": {
    "scene": "A virtual data structure has one slow append that copies thousands of elements.",
    "prompt": "Does that contradict the constant amortized bound?",
    "reveal": "No. Occasional expensive operations are accounted for across the complete insertion sequence."
  },
  "mechanisms-inductor-energy": {
    "scene": "A simulated inductor carries a steady nonzero current.",
    "prompt": "Must its ideal terminal voltage remain nonzero to maintain the stored energy?",
    "reveal": "No. The ideal voltage depends on current change, which is zero for constant current."
  },
  "mechanisms-bottleneck-sampling": {
    "scene": "A fictional population rebounds numerically after a brief bottleneck.",
    "prompt": "Does the recovery in census size guarantee recovery of every lost allele?",
    "reveal": "No. Lost variation requires sources such as mutation or migration to reappear; numerical growth alone does not restore it."
  },
  "mechanisms-unit-hydrograph": {
    "scene": "A virtual catchment receives a second equal rainfall pulse one time step later.",
    "prompt": "Can the second response simply be added without shifting its timing?",
    "reveal": "No. The response to the later pulse must be shifted by one time step before superposition."
  },
  "mechanisms-income-substitution": {
    "scene": "A fictional inferior good becomes cheaper, and the household can afford a broader range of alternatives.",
    "prompt": "Must its income and substitution effects point in the same direction?",
    "reveal": "No. The compensated substitution effect favors the cheaper good, while the income effect can oppose it for an inferior good."
  },
  "mechanisms-measurement-invariance": {
    "scene": "A hypothetical evaluator observes different raw questionnaire totals across two groups without checking how items function.",
    "prompt": "Can the difference automatically be interpreted as a difference in the latent construct?",
    "reveal": "No. Group-dependent item functioning or measurement parameters could contribute to the observed gap."
  }
});

Object.assign(globalThis.ORIGIN_ADVANCED_STORIES,{
  "completion-modus-ponens": {
    "scene": "A fictional classifier marks every square as a rectangle, and a displayed figure is a rectangle.",
    "prompt": "Must it be a square?",
    "reveal": "No. The reverse implication fails because nonsquare rectangles exist."
  },
  "completion-scope-ambiguity": {
    "scene": "A virtual report states that not all sensors are working.",
    "prompt": "Does that establish that none are working?",
    "reveal": "No. At least one fails, but others may work."
  },
  "completion-argument-mapping": {
    "scene": "A fictional reviewer rejects one of two independent records supporting an event.",
    "prompt": "Must the other record become irrelevant?",
    "reveal": "No. Convergent evidence can retain its own evidential contribution."
  },
  "completion-base-rate-neglect": {
    "scene": "A virtual screening tool detects ninety percent of true cases.",
    "prompt": "Does that imply ninety percent of positive results are true cases?",
    "reveal": "No. The number of false positives and the underlying prevalence also matter."
  },
  "completion-defeasible-defaults": {
    "scene": "A fictional knowledge base learns a new exception to an earlier default.",
    "prompt": "Must it preserve its earlier provisional conclusion?",
    "reveal": "No. The exception can legitimately defeat the default."
  },
  "completion-eulerian-network": {
    "scene": "A fictional route inspector adds one diagonal to the square.",
    "prompt": "Does the modified graph still admit a closed Eulerian circuit?",
    "reveal": "No. The diagonal makes its two endpoints odd-degree vertices."
  },
  "completion-feedback-gain": {
    "scene": "A virtual controller increases gain while retaining a long delay.",
    "prompt": "Does the static gain formula prove the controller remains stable?",
    "reveal": "No. Stability requires analysis of the dynamic loop, including delay."
  },
  "completion-renewal-residual": {
    "scene": "A fictional passenger arrives at a stop at a random time rather than just after a departure.",
    "prompt": "Are short and long intervals equally likely to contain that arrival?",
    "reveal": "No. Longer intervals occupy more clock time and are more likely to be sampled."
  },
  "completion-network-assortativity": {
    "scene": "A virtual analyst measures positive assortativity in a network.",
    "prompt": "Does that establish the network has one connected component?",
    "reveal": "No. Mixing patterns do not determine the number of components."
  },
  "completion-inventory-bullwhip": {
    "scene": "A fictional supplier observes nearly constant customer purchases but highly irregular retailer orders.",
    "prompt": "Must the upstream pattern reflect equivalent volatility in actual customer demand?",
    "reveal": "No. Replenishment decisions and aggregation can amplify fluctuations independently of purchases."
  },
  "completion-euler-polynomial": {
    "scene": "A virtual algebra checker finds p(3)=0.",
    "prompt": "Does this alone prove that x−3 occurs twice as a factor?",
    "reveal": "No. It establishes at least one factor, not its multiplicity."
  },
  "completion-gram-schmidt": {
    "scene": "A virtual procedure obtains a zero residual for a new vector.",
    "prompt": "Can it normalize that residual to a unit vector?",
    "reveal": "No. Zero has no direction and cannot be divided by its norm."
  },
  "completion-conditional-expectation": {
    "scene": "A virtual analyst averages the two mode means without weighting.",
    "prompt": "Will this necessarily recover the overall mean?",
    "reveal": "No. Modes with different probabilities must receive different weights."
  },
  "completion-chebyshev-bound": {
    "scene": "A fictional analyst assumes the Chebyshev bound gives the exact probability of an extreme observation.",
    "prompt": "Is this justified?",
    "reveal": "No. The bound is an upper limit and may be far above the actual probability."
  },
  "completion-power-series-radius": {
    "scene": "A virtual symbolic tool finds a radius of convergence equal to two.",
    "prompt": "Does this determine convergence at both endpoints?",
    "reveal": "No. Each endpoint requires a separate analysis."
  },
  "completion-raoult-law": {
    "scene": "A fictional liquid contains equal amounts of two ideal components with unequal vapor pressures.",
    "prompt": "Must the vapor contain equal mole fractions?",
    "reveal": "No. The more volatile component contributes a larger fraction of the vapor."
  },
  "completion-beer-lambert": {
    "scene": "A virtual spectrometer measures a solution well above its calibration range.",
    "prompt": "Can the linear formula be used without checking for deviations?",
    "reveal": "No. Extrapolation can be unreliable if the instrument or solution departs from the model."
  },
  "completion-electrolysis-charge": {
    "scene": "A virtual electrochemical cell has competing reactions at the electrode.",
    "prompt": "Does the total transferred charge uniquely determine the desired product amount?",
    "reveal": "No. The fraction of current driving the desired reaction must also be known."
  },
  "completion-isotope-abundance": {
    "scene": "A hypothetical sample has altered isotopic composition after separation.",
    "prompt": "Must its average atomic mass match the original sample exactly?",
    "reveal": "No. Changing isotope fractions can change the weighted average."
  },
  "completion-chemical-rate-integral": {
    "scene": "A virtual reaction begins at half the original reactant concentration with unchanged k.",
    "prompt": "Does its second-order half-life remain unchanged?",
    "reveal": "No. The half-life doubles because it is inversely proportional to initial concentration."
  },
  "completion-strain-gauge": {
    "scene": "A fictional gauge reports local strain on a complex component.",
    "prompt": "Can the reading alone determine the entire component's stress field?",
    "reveal": "No. A local measurement and an appropriate constitutive and structural model are needed."
  },
  "completion-pwm-average": {
    "scene": "A virtual engineer assumes a resistive load dissipates the same power at the PWM average as at the actual waveform.",
    "prompt": "Is that generally correct?",
    "reveal": "No. Resistive heating depends on mean squared voltage, so RMS voltage matters."
  },
  "completion-hydraulic-pascal": {
    "scene": "A virtual designer increases the output piston area without increasing input work.",
    "prompt": "Can the system deliver arbitrarily large output work?",
    "reveal": "No. Ideal force multiplication is accompanied by reduced displacement."
  },
  "completion-beam-section": {
    "scene": "A fictional designer rotates a rectangular beam ninety degrees while retaining identical material and area.",
    "prompt": "Must bending stiffness remain unchanged?",
    "reveal": "No. The section's geometric distribution about the bending axis changes."
  },
  "completion-process-capability": {
    "scene": "A virtual process drifts toward the upper specification while its variation is unchanged.",
    "prompt": "Will Cp necessarily reveal the drift?",
    "reveal": "No. Cp uses only specification width and variation; Cpk reflects mean displacement."
  },
  "completion-psychological-reactance": {
    "scene": "A virtual tutor assumes every student who rejects a suggestion is experiencing reactance.",
    "prompt": "Is this inference warranted?",
    "reveal": "No. Students may disagree for evidential, practical or other reasons unrelated to perceived freedom."
  },
  "completion-virtue-epistemology": {
    "scene": "A virtual evaluator trusts a claim solely because its speaker appears intellectually courageous.",
    "prompt": "Does that establish the claim's truth?",
    "reveal": "No. Character may matter to inquiry, but the evidence and competence relevant to the claim still require evaluation."
  },
  "completion-procedural-justice": {
    "scene": "A virtual applicant receives a favorable decision made through undisclosed personal favoritism.",
    "prompt": "Does the favorable outcome establish procedural fairness?",
    "reveal": "No. The decision process can be unfair despite benefiting that applicant."
  },
  "completion-moral-responsibility-control": {
    "scene": "A virtual assessor observes that a person causally contributed to an outcome.",
    "prompt": "Does causal contribution alone establish full moral responsibility?",
    "reveal": "No. Knowledge, control and coercion may alter responsibility under different accounts."
  },
  "completion-cognitive-dissonance": {
    "scene": "A virtual observer sees someone change an opinion after encountering reliable evidence.",
    "prompt": "Must this be an attempt to reduce cognitive dissonance?",
    "reveal": "No. Evidence-based revision can occur without the proposed dissonance mechanism."
  }
});

Object.assign(globalThis.ORIGIN_ADVANCED_STORIES,{
  "completion-bloom-filter": {
    "scene": "A fictional cache receives a positive filter result.",
    "prompt": "Can it return the requested record without checking actual storage?",
    "reveal": "No. A positive result can be false, so the underlying store must still be consulted."
  },
  "completion-avl-rotation": {
    "scene": "A virtual implementation rotates a subtree after insertion.",
    "prompt": "Should the sorted order of its keys change?",
    "reveal": "No. A correct rotation preserves the binary search ordering."
  },
  "completion-b-tree": {
    "scene": "A virtual disk index stores more keys in each fetched node.",
    "prompt": "Can greater branching reduce the number of block reads along a search path?",
    "reveal": "Yes, provided the node fits the chosen block and maintains the indexing structure."
  },
  "completion-breadth-first": {
    "scene": "A fictional route graph gives edges different travel costs.",
    "prompt": "Does ordinary BFS necessarily minimize total cost?",
    "reveal": "No. Minimizing edge count and minimizing weighted cost are different objectives."
  },
  "completion-depth-first": {
    "scene": "A virtual DFS encounters an edge to a previously finished vertex.",
    "prompt": "Does that fact alone establish a directed cycle?",
    "reveal": "No. The endpoint's active or finished state matters."
  },
  "completion-dijkstra-weighted": {
    "scene": "A fictional graph includes an edge of negative cost.",
    "prompt": "Can the nonnegative-weight correctness proof be used unchanged?",
    "reveal": "No. A negative edge can make a later route unexpectedly cheaper."
  },
  "completion-memoization": {
    "scene": "A virtual function reads a changing configuration file but caches results using only its numeric argument.",
    "prompt": "Can old cached values always be reused safely?",
    "reveal": "No. The omitted configuration state may change the result."
  },
  "completion-bipartite-color": {
    "scene": "A virtual conflict graph contains one triangle and many isolated vertices.",
    "prompt": "Can the isolated vertices make the whole graph bipartite?",
    "reveal": "No. The odd cycle in the triangle already prevents a proper two-coloring."
  },
  "completion-kmp-prefix": {
    "scene": "A virtual search sees a mismatch immediately after matching ABAB's first three characters.",
    "prompt": "Must it restart scanning the text from the original match position?",
    "reveal": "No. The prefix table allows reuse of a compatible matched suffix."
  },
  "completion-huffman-tree": {
    "scene": "A fictional encoding assigns one symbol code 0 and another code 01.",
    "prompt": "Is that set prefix-free?",
    "reveal": "No. Code 0 is a prefix of 01, which violates the prefix condition."
  },
  "completion-transaction-isolation": {
    "scene": "A virtual database reports no direct same-row write conflict.",
    "prompt": "Does this prove the business invariant survived?",
    "reveal": "No. Different-row writes can jointly violate an invariant checked against earlier snapshots."
  },
  "completion-elastic-spring-series": {
    "scene": "A virtual assembly connects two identical springs in series.",
    "prompt": "Does the total extension under a given force decrease compared with one spring?",
    "reveal": "No. Both springs extend, so total extension doubles for identical springs."
  },
  "completion-rolling-motion": {
    "scene": "A virtual solid disk and thin hoop roll down the same ideal incline from rest.",
    "prompt": "Must they acquire equal center speeds at a given vertical drop?",
    "reveal": "No. Different rotational inertia partitions the available energy differently."
  },
  "completion-angular-impulse": {
    "scene": "A simulated rotor receives equal positive and negative torque impulses.",
    "prompt": "Is its net angular momentum change necessarily nonzero?",
    "reveal": "No. Equal opposite angular impulses cancel when evaluated about the same fixed axis."
  },
  "completion-electric-potential-energy": {
    "scene": "A virtual negative charge moves to a point of higher electrostatic potential.",
    "prompt": "Must its potential energy increase?",
    "reveal": "No. Its negative charge reverses the sign of the energy change."
  },
  "completion-kirchhoff-loop": {
    "scene": "A virtual circuit calculation finds a loop sum of 3 V after including all ideal sources and resistor drops.",
    "prompt": "Can that satisfy the stated ideal voltage law?",
    "reveal": "No. A nonzero sum indicates a sign, model or calculation inconsistency under the assumptions."
  },
  "completion-transformer-ratios": {
    "scene": "A virtual transformer receives a steady direct current after transients have ended.",
    "prompt": "Can it sustain ordinary transformer action from that constant flux?",
    "reveal": "No. Induction requires changing linked magnetic flux."
  },
  "completion-thermal-entropy": {
    "scene": "A virtual body releases heat while a refrigerator cools it.",
    "prompt": "Does the body's entropy decrease necessarily violate the second law?",
    "reveal": "No. The combined system and surroundings must be considered, including entropy production."
  },
  "completion-acoustic-standing-resonance": {
    "scene": "A virtual interface joins two ideal fluids with equal acoustic impedance.",
    "prompt": "Does the model predict a reflected pressure wave at normal incidence?",
    "reveal": "No. The numerator in the reflection coefficient is zero."
  },
  "completion-compton-shift": {
    "scene": "A virtual scattering model predicts a negative wavelength shift for a photon scattered by a free electron initially at rest.",
    "prompt": "Does the stated Compton formula permit that result?",
    "reveal": "No. Since cos θ≤1, the wavelength shift is nonnegative."
  },
  "completion-de-broglie": {
    "scene": "A virtual microscope uses particles with shorter wavelength than before.",
    "prompt": "Does wavelength alone guarantee that the instrument resolves every smaller detail?",
    "reveal": "No. Coherence, optics, interactions and detector limitations also influence resolution."
  },
  "completion-lorentz-time": {
    "scene": "A fictional analyst uses an everyday speed in the time-dilation formula.",
    "prompt": "Should the difference generally be comparable to the elapsed time itself?",
    "reveal": "No. For speeds much smaller than c, γ is extremely close to one."
  }
});

Object.assign(globalThis.ORIGIN_ADVANCED_STORIES,{
  "completion-mitosis-meiosis": {
    "scene": "A simulated cell has replicated all its chromosomes before meiosis I.",
    "prompt": "Has its number of homologous chromosome sets doubled?",
    "reveal": "No. Replication increases DNA content without doubling the number of chromosome sets."
  },
  "completion-operon-control": {
    "scene": "A virtual bacterium has abundant lactose and abundant glucose.",
    "prompt": "Must expression equal its maximum under lactose availability alone?",
    "reveal": "No. Glucose-related regulation can affect the degree of activation even when repression is relieved."
  },
  "completion-membrane-potential": {
    "scene": "A virtual cell has several ion channels open simultaneously.",
    "prompt": "Must its voltage equal the equilibrium potential of one arbitrarily chosen ion?",
    "reveal": "No. Relative permeabilities and other ion gradients affect the actual voltage."
  },
  "completion-antibody-affinity": {
    "scene": "A virtual antibody binds one target more strongly than another in an equilibrium assay.",
    "prompt": "Does affinity alone establish its effectiveness in a living organism?",
    "reveal": "No. Biological function also depends on specificity, accessibility, kinetics and context."
  },
  "completion-receptor-signaling": {
    "scene": "A fictional cell's downstream targets are already nearly saturated.",
    "prompt": "Must doubling the input signal double the final response?",
    "reveal": "No. Finite target availability and other pathway constraints can limit amplification."
  },
  "completion-oxygen-dissociation": {
    "scene": "A virtual blood model doubles hemoglobin concentration while preserving the same saturation.",
    "prompt": "Must its hemoglobin-bound oxygen content remain unchanged?",
    "reveal": "No. The number of available binding sites has increased, even though the occupied fraction is unchanged."
  },
  "completion-life-table": {
    "scene": "A virtual analyst divides the deaths during the second interval by the initial cohort of 100.",
    "prompt": "Does that give conditional mortality among those alive at age one?",
    "reveal": "No. The conditional denominator must be the 80 individuals at risk at the interval's start."
  },
  "completion-metapopulation": {
    "scene": "A virtual habitat landscape maintains seventy-five percent patch occupancy while local populations disappear and reappear.",
    "prompt": "Does stable occupancy imply that every occupied patch is permanent?",
    "reveal": "No. Recolonization and local extinction can balance while patch identities change."
  },
  "completion-phylogenetic-parsimony": {
    "scene": "A virtual analyst has a single binary character favoring one tree.",
    "prompt": "Does this establish that the inferred tree is certainly correct?",
    "reveal": "No. Other characters and evolutionary models may favor alternatives."
  },
  "completion-competitive-exclusion": {
    "scene": "A virtual ecologist observes two species using one shared resource.",
    "prompt": "Must one species inevitably disappear?",
    "reveal": "No. Other resources, niche dimensions and population processes can permit coexistence."
  },
  "completion-soil-water-balance": {
    "scene": "A virtual soil model reports unchanged storage during a rainy week.",
    "prompt": "Does that imply evapotranspiration was zero?",
    "reveal": "No. Outputs can balance inputs while storage remains unchanged."
  },
  "completion-darcy-transmissivity": {
    "scene": "A virtual aquifer loses saturated thickness while conductivity stays constant.",
    "prompt": "Must its transmissivity remain constant?",
    "reveal": "No. Under the homogeneous model, transmissivity scales with saturated thickness."
  },
  "completion-potential-temperature": {
    "scene": "A virtual dry parcel rises adiabatically into lower pressure and cools.",
    "prompt": "Must its potential temperature decrease by the same amount?",
    "reveal": "No. Ideal dry adiabatic motion conserves potential temperature despite changes in actual temperature."
  },
  "completion-latent-heat-flux": {
    "scene": "A virtual wet surface receives constant radiation but gradually dries.",
    "prompt": "Must its evaporation remain constant?",
    "reveal": "No. Water availability and other transfer constraints can alter the latent flux."
  },
  "completion-pressure-gradient-ocean": {
    "scene": "A virtual instrument displays gauge pressure at the water surface.",
    "prompt": "Must its reading equal the atmospheric absolute pressure?",
    "reveal": "No. Gauge pressure is measured relative to its reference, which can be the local atmosphere."
  },
  "completion-ocean-ekman": {
    "scene": "A virtual analyst observes a surface-current direction different from the depth-integrated Ekman transport direction.",
    "prompt": "Does this alone contradict the ideal theory?",
    "reveal": "No. The depth-integrated direction and individual layer currents are distinct."
  },
  "completion-clausius-clapeyron": {
    "scene": "A virtual air parcel warms while its actual vapor pressure remains constant.",
    "prompt": "Must its relative humidity remain unchanged?",
    "reveal": "No. Saturation vapor pressure rises, so the ratio of actual to saturation pressure falls."
  },
  "completion-radiative-emissivity": {
    "scene": "A virtual surface has the same temperature as its surrounding black enclosure.",
    "prompt": "Must its emitted radiation vanish?",
    "reveal": "No. Emission continues, but incoming absorption balances it in the stated net-exchange model."
  },
  "completion-plate-motion": {
    "scene": "A virtual boundary exhibits both convergence and strike-parallel motion.",
    "prompt": "Must it be classified as purely convergent in a local kinematic description?",
    "reveal": "No. Both components are relevant to describing oblique relative motion."
  },
  "completion-sediment-shields": {
    "scene": "A virtual river has the same Shields parameter in two different sediment beds.",
    "prompt": "Must both have identical sediment transport rates?",
    "reveal": "No. The parameter is a useful dimensionless ratio but does not capture all sediment and flow characteristics."
  }
});

Object.assign(globalThis.ORIGIN_ADVANCED_STORIES,{
  "completion-cross-price-elasticity": {
    "scene": "A fictional analyst sees positive cross-price elasticity between two products.",
    "prompt": "Does this establish that the products have identical functions?",
    "reveal": "No. It indicates a demand response consistent with substitution, not physical identity."
  },
  "completion-consumer-budget": {
    "scene": "A virtual household's income doubles while both prices stay fixed.",
    "prompt": "Does the slope of its budget boundary change?",
    "reveal": "No. Relative prices remain unchanged, although both intercepts double."
  },
  "completion-cournot-competition": {
    "scene": "A fictional firm raises its competitor's assumed output while demand and marginal cost remain fixed.",
    "prompt": "Does its interior Cournot best response increase?",
    "reveal": "No. Greater competing quantity reduces its residual marginal-revenue opportunity in this model."
  },
  "completion-bertrand-competition": {
    "scene": "A virtual model has two sellers with distinct products and loyal customers.",
    "prompt": "Does the homogeneous-good Bertrand conclusion automatically apply?",
    "reveal": "No. Differentiation alters how customers respond to price differences."
  },
  "completion-price-floor": {
    "scene": "A virtual regulator sets a floor of twenty in this market.",
    "prompt": "Must the unrestricted equilibrium change?",
    "reveal": "No. The minimum lies below the equilibrium price and is nonbinding under the model."
  },
  "completion-fiscal-multiplier": {
    "scene": "A virtual economy is already constrained by production capacity.",
    "prompt": "Can the fixed-price multiplier be applied unchanged as a real output forecast?",
    "reveal": "No. Capacity and price responses violate key simplifying assumptions."
  },
  "completion-money-velocity": {
    "scene": "A virtual economy doubles a money aggregate while nominal output remains unchanged.",
    "prompt": "Must measured velocity remain fixed by the identity?",
    "reveal": "No. Given unchanged nominal output, measured velocity halves."
  },
  "completion-balance-of-payments": {
    "scene": "A virtual analyst counts the imported goods but omits the payment-side financial transaction.",
    "prompt": "Is the resulting ledger a complete double-entry account?",
    "reveal": "No. The import must have an accounting counterpart in the relevant financial or other account."
  },
  "completion-moral-hazard": {
    "scene": "A virtual insurer faces uncertainty about applicants' existing risk characteristics before enrollment.",
    "prompt": "Is that alone the standard hidden-action moral hazard problem?",
    "reveal": "No. Pre-contract hidden type information is commonly analyzed as adverse selection."
  },
  "completion-repeated-games": {
    "scene": "A virtual game has players who place almost no weight on future rounds.",
    "prompt": "Will a distant future penalty necessarily prevent a profitable immediate deviation?",
    "reveal": "No. Heavy discounting reduces the present value of future consequences."
  },
  "completion-instrumental-variables": {
    "scene": "A virtual encouragement directly changes the outcome even among people whose treatment is unchanged.",
    "prompt": "Could this threaten the exclusion restriction?",
    "reveal": "Yes. The instrument may affect outcomes through a pathway other than treatment."
  },
  "completion-matching-overlap": {
    "scene": "A virtual analyst obtains excellent balance on measured age and baseline scores.",
    "prompt": "Does this prove no unmeasured confounding remains?",
    "reveal": "No. Balance diagnostics address measured variables, not every possible common cause."
  },
  "completion-sensitivity-bounds": {
    "scene": "A virtual report finds its conclusion unchanged over a narrow chosen bias range.",
    "prompt": "Does this prove the result is unaffected by all unmeasured confounding?",
    "reveal": "No. The finding is conditional on the chosen range and sensitivity model."
  },
  "completion-meta-analysis": {
    "scene": "A virtual synthesis includes studies of fundamentally different outcome scales without conversion.",
    "prompt": "Can their numerical effect estimates be pooled directly as though they measured the same quantity?",
    "reveal": "No. A common interpretable effect definition must be established first."
  },
  "completion-publication-bias": {
    "scene": "A virtual review finds an asymmetric funnel plot.",
    "prompt": "Does the asymmetry uniquely establish publication bias?",
    "reveal": "No. Other mechanisms can generate asymmetry, so supporting evidence is needed."
  },
  "completion-survival-censoring": {
    "scene": "A virtual analyst treats every censored individual as permanently event-free.",
    "prompt": "Is that consistent with the meaning of right censoring?",
    "reveal": "No. Future event status after the last observation is unknown."
  },
  "completion-likelihood-profile": {
    "scene": "A virtual analyst fixes nuisance parameters at their global estimates for every θ value.",
    "prompt": "Is this necessarily the profile likelihood?",
    "reveal": "No. True profiling reoptimizes nuisance parameters at each candidate value of θ."
  },
  "completion-simulation-study": {
    "scene": "A virtual simulation doubles its replicate count while retaining identical dataset sizes.",
    "prompt": "Does this directly reduce the uncertainty inside each simulated study?",
    "reveal": "No. It reduces uncertainty in the simulation's aggregate performance estimate, not the sampling variation of each generated study."
  },
  "completion-cross-validation-leakage": {
    "scene": "A virtual analyst trains the classifier only on training folds but selects features using all outcome labels.",
    "prompt": "Has the full evaluation pipeline avoided leakage?",
    "reveal": "No. Feature selection has used held-out outcome information."
  },
  "completion-estimand-missingness": {
    "scene": "A virtual report excludes every participant who changes programs without explaining its target quantity.",
    "prompt": "Does that automatically estimate the effect of initial assignment?",
    "reveal": "No. Exclusion can alter the estimand and introduce selection bias."
  }
});
