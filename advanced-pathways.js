/* Original Advanced expansion and ordered subdomain curricula; independent educational review pending. */
(()=>{
TRACKS.push(...[
  {
    "id": "compute",
    "name": "Computer Science & AI",
    "desc": "Algorithms, data representation, learning systems and evaluation.",
    "color": "#8baaf5",
    "icon": "⌘",
    "num": "07"
  },
  {
    "id": "physical",
    "name": "Physics & Astronomy",
    "desc": "Forces, waves, orbital science and the measurement of the universe.",
    "color": "#91c4d4",
    "icon": "◎",
    "num": "08"
  },
  {
    "id": "bio",
    "name": "Life Sciences & Health",
    "desc": "Cells, genetics, populations and the evidence behind public health.",
    "color": "#9fc7a3",
    "icon": "✳",
    "num": "09"
  },
  {
    "id": "earth",
    "name": "Earth & Environmental Systems",
    "desc": "Climate mechanisms, resources, ecosystems and sustainable design.",
    "color": "#aac9bc",
    "icon": "◇",
    "num": "10"
  },
  {
    "id": "economics",
    "name": "Economics & Decision Science",
    "desc": "Scarcity, market mechanisms, risk and collective decision-making.",
    "color": "#d6b58a",
    "icon": "↔",
    "num": "11"
  },
  {
    "id": "research",
    "name": "Research, History & Knowledge",
    "desc": "Historical evidence, research design, reproducibility and synthesis.",
    "color": "#c1aed9",
    "icon": "▤",
    "num": "12"
  }
]);
LESSONS.push(...[
  {
    "track": "compute",
    "id": "bit-representation",
    "title": "Bits, encoding and information",
    "level": "Foundation",
    "body": "A bit represents one of two possible states. A sequence of n bits has 2^n distinct patterns when all combinations are available. Encoding is a convention that maps these patterns to numbers, characters or other symbols; the same bits can have different meanings under different conventions. An unsigned binary integer assigns weights that are powers of two, while text and images use separate conventions. Storage size alone does not measure semantic meaning. A reliable system specifies its encoding before interpreting any data.",
    "example": "An unsigned four-bit pattern 1011 represents 8+0+2+1=11. Four bits distinguish 16 values, from 0 through 15.",
    "task": "Invent a three-bit encoding for eight fictional weather states. Encode and decode five messages, then explain what happens when two partners use different maps.",
    "question": "How many distinct patterns can five independent bits represent?",
    "options": [
      "32",
      "10",
      "25"
    ],
    "answer": 0,
    "why": "Each added bit doubles the number of patterns: 2^5=32.",
    "objective": "Interpret binary patterns and distinguish representation from meaning.",
    "misconception": "A bit pattern is not inherently a number; its interpretation depends on the agreed encoding.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "search-invariants",
    "title": "Search algorithms and invariants",
    "level": "Applied",
    "body": "An algorithm is a finite, specified procedure. Binary search requires an ordered sequence and maintains an interval that must contain the target if it exists. A comparison at the midpoint eliminates a half of the remaining interval because of the ordering assumption. Repetition ends when the target is found or the interval is empty. This establishes correctness separately from efficiency. In a random-access sorted array, halving takes logarithmically many comparisons, but maintaining order and accessing data also have costs.",
    "example": "Find 19 in [2,5,8,12,19,22,31,40]. Compare 12, discard the lower half, compare 22, then compare 19.",
    "task": "Write pseudocode with inclusive lower and upper indices. Trace a present target and an absent one. State the invariant and explain how it proves termination.",
    "question": "Which requirement makes discarding half safe?",
    "options": [
      "The target is the largest value",
      "The sequence has even length",
      "The sequence is sorted"
    ],
    "answer": 2,
    "why": "Ordering makes every item on one side of the midpoint too small or too large.",
    "objective": "Trace a search algorithm, identify its precondition and explain its correctness.",
    "misconception": "A faster search procedure is not necessarily correct on unsorted data.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "train-test-generalization",
    "title": "Learning from data and generalization",
    "level": "Foundation",
    "body": "A supervised learning model estimates a relationship between input features and target labels using examples. A training set fits model parameters, a validation set helps choose among models, and a test set estimates performance on data not used for those decisions. Leakage occurs when information from the evaluation set or the future enters training. High training accuracy can reflect memorization rather than transferable skill. Appropriate evaluation also depends on the population, label quality and the costs of different errors.",
    "example": "A model that memorizes 100 training questions answers all 100 correctly but only 60 of 100 new questions. Its training score is not a reliable estimate of generalization.",
    "task": "Create 20 fictional observations with two features and one label. Split them before defining a rule. Compare training and held-out errors and explain the uncertainty of a small test set.",
    "question": "Which practice best protects a final test set?",
    "options": [
      "Duplicate its examples in training",
      "Keep it separate from fitting and model selection",
      "Tune the model on its errors repeatedly"
    ],
    "answer": 1,
    "why": "The final test estimates performance only if it was not used to choose the model.",
    "objective": "Explain generalization, leakage and the purpose of data splits.",
    "misconception": "A high training score is not proof that a system learned a useful rule.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "classification-evaluation",
    "title": "Classification errors and decision thresholds",
    "level": "Applied",
    "body": "A binary classifier can produce true positives, false positives, true negatives and false negatives. Precision divides true positives by all predicted positives; recall divides them by all actual positives. A score threshold changes which cases are predicted positive, often creating a trade-off between precision and recall. Accuracy can hide poor minority-class performance. Compare alternatives on the same representative evaluation set, describe the consequences of each error, and avoid claiming that a metric alone establishes fairness or clinical suitability.",
    "example": "For 100 cases with 20 actual positives, predictions contain 15 true positives and 10 false positives. Recall=15/20=75%; precision=15/25=60%; accuracy=(15+70)/100=85%.",
    "task": "Make confusion matrices for two thresholds on a fictional equipment-fault dataset. Compute precision and recall, then defend a threshold given different missed-fault and false-alarm costs.",
    "question": "What is precision in the worked example?",
    "options": [
      "60%",
      "75%",
      "85%"
    ],
    "answer": 0,
    "why": "Precision is 15/(15+10), or 60%.",
    "objective": "Compute classification metrics and compare thresholds under explicit costs.",
    "misconception": "Accuracy alone does not show whether rare but important cases are handled well.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "forces-free-body",
    "title": "Free-body diagrams and net force",
    "level": "Foundation",
    "body": "A free-body diagram isolates one object and represents external forces as vectors. Newton's second law relates the vector sum of forces to the object's acceleration for constant mass in an inertial frame. Equal opposing forces yield zero acceleration, not necessarily zero velocity. Weight is gravitational force, whereas mass describes inertia; normal force is a contact interaction and need not always equal weight. Choosing the system boundary and axes is essential before adding forces.",
    "example": "A 4 kg cart experiences 12 N rightward and 4 N leftward. Net force is 8 N rightward, so acceleration is 2 m/s² rightward.",
    "task": "Draw diagrams for a cart moving at constant speed and one accelerating downhill. State assumptions about friction and compare the net forces.",
    "question": "What is the acceleration of a 3 kg cart under a net 9 N force?",
    "options": [
      "27 m/s²",
      "0 m/s²",
      "3 m/s²"
    ],
    "answer": 2,
    "why": "Acceleration equals net force divided by mass.",
    "objective": "Represent forces and calculate acceleration using a chosen system boundary.",
    "misconception": "Motion does not require an unbalanced force when velocity is constant.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "orbital-period",
    "title": "Circular orbits and gravitational motion",
    "level": "Applied",
    "body": "An ideal circular orbit is continuous free fall: gravity supplies inward centripetal acceleration rather than disappearing. For a small satellite orbiting a much larger spherical body, equating GM/r² to v²/r gives v=√(GM/r). The period is 2πr/v. A larger circular orbit has slower speed and a longer period. These relationships assume a central gravitational field and neglect atmospheric drag, other bodies and nonspherical effects. Real mission trajectories require numerical modeling and verification.",
    "example": "At twice the orbital radius, circular speed becomes 1/√2 of its original value; period becomes 2√2 times the original period.",
    "task": "Using dimensionless units with GM=1, calculate circular speed and period at radii 1, 2 and 4. Graph the relative trends and list three model limits.",
    "question": "If orbital radius increases fourfold, how does ideal circular speed change?",
    "options": [
      "It stays constant",
      "It halves",
      "It quadruples"
    ],
    "answer": 1,
    "why": "Speed is proportional to 1/√r.",
    "objective": "Derive and compare ideal circular-orbit relationships.",
    "misconception": "Astronauts in orbit experience weightlessness due to free fall, not an absence of gravity.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "wave-model",
    "title": "Waves, frequency and interference",
    "level": "Foundation",
    "body": "A traveling wave transports a disturbance through space; the oscillation of a medium need not travel with the wave over long distances. Wavelength is the distance between successive equal-phase points, frequency is cycles per unit time, and phase speed is their product for a periodic wave. In linear media, overlapping waves add their displacements. Identical in-phase waves reinforce; opposite-phase waves can cancel locally. Such cancellation redistributes energy rather than destroying energy everywhere.",
    "example": "A wave with frequency 5 Hz and wavelength 2 m has phase speed 10 m/s. Two equal sinusoidal displacements at opposite phase sum to zero at a point.",
    "task": "Draw two equal sine waves and add their heights at eight equally spaced positions for both in-phase and opposite-phase cases. Compare the result.",
    "question": "A wave travels at 12 m/s with frequency 3 Hz. What is its wavelength?",
    "options": [
      "4 m",
      "36 m",
      "0.25 m"
    ],
    "answer": 0,
    "why": "Wavelength equals speed divided by frequency.",
    "objective": "Relate wave quantities and predict simple interference.",
    "misconception": "A wave's speed is not necessarily the speed of the oscillating particles.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "spectral-evidence",
    "title": "Spectra as evidence about distant objects",
    "level": "Applied",
    "body": "A spectrum measures radiation intensity as a function of wavelength or frequency. Atoms and molecules interact with particular photon energies, producing characteristic patterns of absorption or emission under suitable conditions. Scientists compare these patterns with laboratory reference measurements to infer composition, temperature and motion. A spectral shift may result from relative motion or other physical mechanisms; an observed feature requires calibration and competing explanations. A single color is not enough to establish composition.",
    "example": "An illustrative absorption line with rest wavelength 500 nm appears at 501 nm. The fractional shift is 1/500=0.002; interpreting it as a low-speed Doppler shift gives an approximate recession speed of 600 km/s.",
    "task": "Create a paper table of three rest wavelengths and corresponding shifted measurements. Check whether a common fractional shift fits all three and explain why consistency matters.",
    "question": "Which evidence strengthens an identification of an element?",
    "options": [
      "One bright color without calibration",
      "The apparent size of the object",
      "Several matching calibrated spectral lines"
    ],
    "answer": 2,
    "why": "A pattern of independent matching lines is more discriminating than a single feature.",
    "objective": "Explain how calibrated spectra support indirect physical inference.",
    "misconception": "A spectral line cannot be interpreted correctly without its context and measurement uncertainty.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "cell-boundaries",
    "title": "Cells, membranes and concentration gradients",
    "level": "Foundation",
    "body": "Cells maintain internal conditions through selective boundaries and regulated exchanges. A concentration gradient is a difference in concentration across space. Passive diffusion tends to produce net movement down a concentration gradient when movement is permitted. Membrane proteins can facilitate transport; active transport uses energy directly or indirectly to maintain gradients. Osmosis concerns water movement across a selectively permeable membrane and depends on water potential and solute conditions. Cellular behavior cannot be predicted from concentration alone when transport mechanisms and other forces matter.",
    "example": "In a simple model, freely permeable solute diffuses from a region of high concentration to low concentration until no net movement remains; individual particles still move.",
    "task": "Use colored counters to model two compartments. Simulate random exchanges with and without a selective barrier; record the counts at each round.",
    "question": "Which mechanism can maintain a solute gradient against passive diffusion?",
    "options": [
      "Stopping all molecular motion",
      "Energy-coupled active transport",
      "Unrestricted passive diffusion alone"
    ],
    "answer": 1,
    "why": "Active transport can use energy to maintain a nonequilibrium gradient.",
    "objective": "Compare selective transport mechanisms and describe dynamic equilibrium.",
    "misconception": "Equilibrium means zero net flux, not that all molecules stop moving.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "genetic-probability",
    "title": "Inheritance and conditional genetic probability",
    "level": "Applied",
    "body": "A gene is a DNA region involved in a biological function; alleles are alternative forms of a genetic locus. Under a simplified Mendelian model, each parent contributes one allele at a locus, and independent gamete combinations have calculable probabilities. A dominant phenotype does not imply that the dominant allele is more common, beneficial or stronger. Many traits involve multiple genes, environment and more complex inheritance. The model is a useful starting point, not a tool for individual medical diagnosis.",
    "example": "For two heterozygous parents Aa × Aa, the idealized offspring genotype probabilities are 1/4 AA, 1/2 Aa and 1/4 aa. If A is completely dominant, the A phenotype occurs with probability 3/4.",
    "task": "Draw a Punnett square for Aa × aa. Compare genotype and phenotype probabilities and list assumptions that may fail in real organisms.",
    "question": "In Aa × Aa, what is the probability of aa under the simplified model?",
    "options": [
      "25%",
      "50%",
      "75%"
    ],
    "answer": 0,
    "why": "One of four equally likely allele combinations is aa.",
    "objective": "Use a simple inheritance model and identify its assumptions.",
    "misconception": "Dominance does not determine allele frequency in a population.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "population-growth",
    "title": "Population growth and limiting factors",
    "level": "Foundation",
    "body": "Population size changes through births, deaths, immigration and emigration. Exponential growth is a mathematical idealization with constant proportional growth. Resource limitation, competition, predation and disease can alter growth rates. A logistic model describes one possible density-dependent pattern, with growth proportional to population size and remaining capacity. Carrying capacity is not a permanent universal constant; it changes with environmental conditions and resource access. A model should be compared against observations before being used to forecast.",
    "example": "A fictional closed population begins at 100, has 15 births and 8 deaths during one interval, and ends at 107. A change in habitat could alter either rate.",
    "task": "Build a three-interval population table with births and deaths. Compare a constant proportional growth scenario with one where births decrease as density rises.",
    "question": "With 12 births, 5 deaths and 3 emigrants, what is the net population change?",
    "options": [
      "Increase by 10",
      "Decrease by 4",
      "Increase by 4"
    ],
    "answer": 2,
    "why": "Net change is 12−5−3=4.",
    "objective": "Account for population changes and distinguish exponential assumptions from ecological constraints.",
    "misconception": "Carrying capacity is not a fixed property independent of the environment.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "health-evidence",
    "title": "Public-health evidence and absolute risk",
    "level": "Applied",
    "body": "A health intervention's effect can be reported as an absolute risk difference or a relative change. Absolute risk compares event proportions directly, while relative reduction divides the difference by baseline risk. Both depend on the population and observation period. Random allocation may reduce confounding in appropriate trials, but attrition, measurement error and external validity still matter. Observational studies can provide useful evidence with different limitations. This lesson uses fictional data and is not a recommendation about medical treatment.",
    "example": "In a fictional trial, 10 of 100 participants in a comparison group and 6 of 100 in an intervention group experience an event. Absolute reduction is 4 percentage points; relative reduction is 40%.",
    "task": "Compare fictional studies with baseline risks of 20% and 2%, each reduced by half. Calculate both reductions and explain why context matters.",
    "question": "In the worked example, what is the absolute risk reduction?",
    "options": [
      "60 percentage points",
      "4 percentage points",
      "40 percentage points"
    ],
    "answer": 1,
    "why": "Subtract 6% from 10%; relative reduction is a different measure.",
    "objective": "Interpret absolute and relative changes and assess limits of health evidence.",
    "misconception": "Large relative risk reductions can correspond to small absolute changes.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "carbon-reservoirs",
    "title": "Carbon reservoirs and flows",
    "level": "Foundation",
    "body": "Carbon moves among atmosphere, oceans, soils, organisms and geological reservoirs. A reservoir is a stock; photosynthesis, respiration, combustion and other exchanges are flows. A stock increases when inflows exceed outflows. Fossil fuel combustion transfers carbon from long-term geological storage into faster-cycling reservoirs, and natural uptake does not instantly cancel every emission. Distinguish mass of carbon from mass of carbon dioxide, and use consistent units and timescales. A simple budget helps explain why reducing an inflow does not necessarily reduce a stock immediately.",
    "example": "In a fictional annual budget, 10 units enter the atmosphere and 6 leave. The atmospheric stock rises by 4 units; reducing inflow to 8 still yields a rise of 2.",
    "task": "Construct a three-reservoir model with conservation of carbon. Change one transfer rate and track total carbon and each reservoir separately.",
    "question": "If emissions are 8 units and net uptake 6 units, what happens to the atmospheric stock?",
    "options": [
      "It increases by 2 units",
      "It decreases by 2 units",
      "It remains constant"
    ],
    "answer": 0,
    "why": "A positive net inflow increases the stock.",
    "objective": "Explain stock-flow carbon budgets and conservation across reservoirs.",
    "misconception": "A falling emission rate does not automatically mean a falling atmospheric concentration.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "radiative-balance",
    "title": "Radiative balance and climate feedbacks",
    "level": "Applied",
    "body": "Earth receives solar energy and emits thermal infrared radiation. The reflected fraction of incoming sunlight is described by planetary albedo. Greenhouse gases interact with infrared radiation and alter the energy balance; surface and atmospheric temperatures adjust through physical processes. A positive feedback amplifies an initial change, while a negative feedback counteracts it. Ice-albedo feedback is an example of amplification: less reflective ice can increase absorbed sunlight. A simplified balance omits regional dynamics and cannot by itself predict a particular year's weather.",
    "example": "If average incoming energy is modeled as 340 W/m² and albedo is 0.30, absorbed energy is 238 W/m². At albedo 0.25, absorption rises to 255 W/m², all else equal.",
    "task": "Calculate absorbed energy for three albedos. Draw a feedback diagram and separate the initial forcing from the response. Identify two missing processes.",
    "question": "What happens to absorbed sunlight when albedo decreases, other things equal?",
    "options": [
      "It decreases",
      "It becomes zero",
      "It increases"
    ],
    "answer": 2,
    "why": "The absorbed fraction is 1−albedo.",
    "objective": "Calculate a simple absorbed-energy budget and classify feedback.",
    "misconception": "Weather variability does not invalidate a long-term energy-balance mechanism.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "watershed-budget",
    "title": "Watersheds, runoff and water storage",
    "level": "Foundation",
    "body": "A watershed is an area that drains toward a shared outlet. Water entering as precipitation can infiltrate, evaporate, be taken up by plants, flow out as runoff or change storage in soil and groundwater. The balance depends on the chosen spatial boundary and time interval. Impermeable surfaces often increase rapid runoff, while vegetation and soil conditions can slow it; the effects vary by site and saturation. A useful model records volumes or equivalent depths with consistent area and units.",
    "example": "In a simplified monthly watershed budget, precipitation is 100 mm, evapotranspiration 45 mm and runoff 30 mm, giving a 25 mm increase in storage.",
    "task": "Sketch two equal-area fictional catchments, one with more paved surfaces. Propose a rain event budget and a measurement to compare peak runoff.",
    "question": "With 80 mm precipitation, 25 mm evaporation and 35 mm runoff, what is storage change?",
    "options": [
      "−20 mm",
      "20 mm",
      "60 mm"
    ],
    "answer": 1,
    "why": "Storage change equals inputs minus outputs: 80−25−35.",
    "objective": "Construct a water budget and explain the role of boundaries.",
    "misconception": "A watershed is defined by drainage, not necessarily a political boundary.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "resource-lifecycle",
    "title": "Life-cycle boundaries and environmental trade-offs",
    "level": "Applied",
    "body": "A life-cycle comparison traces relevant inputs and outputs through material extraction, production, use and end-of-life treatment. A functional unit states the equivalent service being compared, such as delivering 1,000 liters of drinking water. Results depend on energy sources, transport distances, lifespan, reuse frequency and what is excluded. A product can have higher manufacturing impacts but lower impacts per use over time. Comparing unlike functional units or ignoring important boundaries creates misleading rankings.",
    "example": "A fictional reusable container has 120 impact units to manufacture and 2 per use; a single-use alternative costs 8 per use. Equality occurs at 20 uses in this simplified model.",
    "task": "Calculate the crossover if reusable cleaning increases to 4 units per use. List omitted impacts and test a scenario where the container is lost early.",
    "question": "At 30 uses in the original model, which has lower modeled impact?",
    "options": [
      "Reusable: 180 versus 240",
      "Single-use: 8 versus 120",
      "They are equal"
    ],
    "answer": 0,
    "why": "Reusable impact is 120+2×30=180; single-use is 8×30=240.",
    "objective": "Compare designs using a functional unit and sensitivity analysis.",
    "misconception": "Reusable is not automatically preferable under every lifecycle assumption.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "marginal-choice",
    "title": "Marginal analysis and scarce resources",
    "level": "Foundation",
    "body": "Economic choices arise because time, resources and attention are limited. Marginal benefit is the additional benefit from one more unit of an activity, while marginal cost is the additional cost. A rational comparison depends on the objective and relevant alternatives. Sunk costs cannot be recovered and should not alone determine future choices. Opportunity cost is the value of the best forgone alternative, not the sum of every possible alternative. Nonmonetary consequences may be important.",
    "example": "A project has already cost 100 units. Continuing costs 20 more and produces a benefit valued at 15; stopping avoids that future cost. The sunk 100 does not change the comparison.",
    "task": "Allocate six hours among three fictional study activities with declining marginal benefits. Select units in order of incremental benefit under the time constraint.",
    "question": "Which cost should govern the decision to continue a failed project?",
    "options": [
      "Only the money already spent",
      "Every past expense regardless of alternatives",
      "Relevant future costs and benefits"
    ],
    "answer": 2,
    "why": "Sunk expenditure is not recoverable; compare consequences that can still change.",
    "objective": "Apply marginal analysis and distinguish opportunity and sunk costs.",
    "misconception": "A large past investment does not prove that continuing is worthwhile.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "market-equilibrium",
    "title": "Supply, demand and equilibrium",
    "level": "Applied",
    "body": "A demand schedule describes quantities buyers would purchase at different prices, holding other factors fixed; supply describes quantities sellers offer under comparable assumptions. A competitive equilibrium is a price-quantity pair where planned supply equals planned demand. A movement along a curve differs from a shift caused by changes in income, costs, technology or other determinants. Real markets may feature market power, externalities, imperfect information and institutional constraints, so the simple model is not a universal policy verdict.",
    "example": "In a fictional market, Qd=100−2P and Qs=20+2P. Equating gives P=20 and Q=60. If demand rises to 120−2P, equilibrium becomes P=25 and Q=70.",
    "task": "Draw both schedules and solve for equilibrium after a cost increase changes supply to Qs=10+2P. Explain the assumptions and possible limits.",
    "question": "What is equilibrium price for Qd=100−2P and Qs=20+2P?",
    "options": [
      "60",
      "20",
      "40"
    ],
    "answer": 1,
    "why": "Setting quantities equal yields 80=4P, so P=20.",
    "objective": "Solve and interpret a simple market equilibrium.",
    "misconception": "A higher observed price does not by itself identify a demand shift.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "risk-diversification",
    "title": "Risk, dependence and diversification",
    "level": "Foundation",
    "body": "Risk describes uncertainty about consequences, not simply the possibility of a loss. Expected value averages outcomes weighted by probabilities, but does not capture the full distribution or a decision-maker's tolerance for risk. Combining exposures may reduce variability when their outcomes are not perfectly positively correlated. Common causes can make apparently separate risks fail together. Diversification cannot remove all uncertainty, particularly system-wide shocks. Use fictional examples and do not infer investment recommendations from a simple model.",
    "example": "Two independent fair binary outcomes each pay either 0 or 10 points. Their average pays 0 with probability 1/4, 5 with probability 1/2 and 10 with probability 1/4; mean remains 5.",
    "task": "Compare two independent outcomes with two perfectly correlated outcomes. Write the probability distribution of their average and compare variability.",
    "question": "If two outcomes are perfectly positively correlated and identical, what happens to variability when averaging them?",
    "options": [
      "It is unchanged",
      "It becomes zero",
      "It always doubles"
    ],
    "answer": 0,
    "why": "Identical outcomes move together, so their average equals either outcome.",
    "objective": "Explain how dependence changes diversification and outcome variability.",
    "misconception": "The number of exposures alone does not determine how much risk is reduced.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "collective-choice",
    "title": "Strategic interaction and collective action",
    "level": "Applied",
    "body": "A strategic situation occurs when the outcome of one person's action depends on the choices of others. A payoff table makes these dependencies explicit. A best response maximizes a participant's specified payoff given another choice; a Nash equilibrium is a combination in which no participant improves by changing alone. An equilibrium need not maximize collective welfare. Institutions, commitments, repeated interaction and information can change incentives. A numerical game represents assumptions about behavior and payoffs, not universal human motivation.",
    "example": "Two fictional users choose conserve or overuse. Mutual conservation pays (3,3), unilateral overuse pays (5,0) to the overuser and conserver, and mutual overuse pays (1,1). Each has an individual incentive to overuse, despite better collective outcomes from conservation.",
    "task": "Draw the payoff matrix, mark best responses, and redesign one rule to make conservation attractive. Consider how measurement errors might undermine the rule.",
    "question": "What is the Nash equilibrium in the stated one-shot game?",
    "options": [
      "Both conserve",
      "Either player unilaterally conserves",
      "Both overuse"
    ],
    "answer": 2,
    "why": "Overuse is each player's best response to either action by the other.",
    "objective": "Identify strategic incentives and evaluate an institutional change.",
    "misconception": "An individually stable outcome need not be socially desirable.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "primary-secondary-evidence",
    "title": "Historical sources and corroboration",
    "level": "Foundation",
    "body": "Historical inquiry reconstructs past events from incomplete evidence. A primary source originates in the period or activity under study, while a secondary source interprets or synthesizes evidence afterward; the distinction depends on the research question. A contemporary source may contain errors, bias or selective memory. Corroboration compares independent evidence and asks whether apparent agreement arises from copying the same account. Interpret records in their institutional, linguistic and social context rather than treating age as proof of accuracy.",
    "example": "A fictional inventor's diary claims a prototype worked. An independent test notebook records repeated failures, and a later biography repeats the diary. The biography is not a second independent confirmation of success.",
    "task": "Create a source matrix for the three fictional documents. Record author, date, proximity, purpose, possible bias and whether each supports the claim.",
    "question": "Which evidence most strengthens the claim that a prototype worked?",
    "options": [
      "A later unverified celebratory speech",
      "Independent contemporaneous test records with a clear method",
      "Multiple biographies copying the same diary"
    ],
    "answer": 1,
    "why": "Independent records with inspectable methods provide stronger corroboration.",
    "objective": "Classify historical evidence and evaluate source independence.",
    "misconception": "Primary sources are not automatically true or unbiased.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "innovation-lineage",
    "title": "Innovation lineages and causal claims",
    "level": "Applied",
    "body": "A knowledge lineage describes relationships among ideas, instruments, methods, institutions and later applications. Documented influence requires evidence such as correspondence, citations, records of collaboration or clear technical dependence. A thematic parallel is weaker: two people may independently pursue similar problems. An enabling technology can be necessary within one historical pathway without being sufficient to cause the final innovation. Histories of invention should recognize teams, material resources, prior traditions and failures rather than retrospectively constructing an inevitable chain.",
    "example": "Electromagnetic induction supports generator design, but a functioning electricity grid also needs materials, safety standards, transformers, investment and many engineers. Faraday's work is a technical foundation, not the sole cause of the grid.",
    "task": "Choose three thinkers from the academy's board. Create a graph with documented, technical and thematic edge labels; identify what evidence would change each classification.",
    "question": "Which label is appropriate when no evidence of direct influence exists but methods resemble one another?",
    "options": [
      "Thematic parallel",
      "Documented personal influence",
      "Proof of sole invention"
    ],
    "answer": 0,
    "why": "Similarity supports a comparison, not a claim of documented transmission.",
    "objective": "Build a historically qualified knowledge graph from source evidence.",
    "misconception": "Chronological order alone cannot establish causation.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "study-design",
    "title": "Operational definitions and study design",
    "level": "Foundation",
    "body": "Research starts with a question that can be answered using a specified method. An operational definition translates a concept into observable measures; it is not identical to the concept itself. A comparison group, sampling plan and measurement protocol help isolate relevant effects. Random assignment in an experiment can reduce systematic group differences in expectation, but small samples may remain imbalanced. Before collecting data, specify the primary outcome and plausible confounders. Ethical constraints and feasibility determine which designs are appropriate.",
    "example": "A fictional study asks whether retrieval practice improves recall. It defines recall as the number of correct responses on an equivalent delayed test, assigns comparable study time and uses randomly allocated groups.",
    "task": "Design a harmless study comparing two note-taking methods. Specify outcome, assignment, timing, consent, possible bias and an interpretation limit.",
    "question": "Which is an operational definition of delayed recall?",
    "options": [
      "Being a clever learner",
      "Having a good feeling about learning",
      "Correct answers on a defined test after 48 hours"
    ],
    "answer": 2,
    "why": "Correct answers on a defined test after 48 hours provide a measurable procedure tied to the concept.",
    "objective": "Specify a testable question, observable outcome and comparison design.",
    "misconception": "A precise numerical measure is not necessarily a valid representation of the intended concept.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "reproducible-synthesis",
    "title": "Reproducibility, replication and synthesis",
    "level": "Applied",
    "body": "A computational analysis is reproducible when the same inputs, code and specified environment can produce the stated results within appropriate tolerances. Replication tests a finding using new observations or independent implementations. Synthesis compares studies that may differ in populations, definitions and methods. A pooled estimate can conceal important heterogeneity; transparent inclusion criteria and uncertainty are essential. Preserve a record of data transformations and avoid selectively excluding inconvenient results. Independent review remains valuable even when code runs correctly.",
    "example": "Two fictional studies report improvements of 2 and 8 points using different tests and populations. A simple average of 5 may be mathematically correct but scientifically misleading if the scales or contexts are not comparable.",
    "task": "Prepare a reproducibility checklist for a small spreadsheet analysis. Then compare two fictional results, list sources of heterogeneity and decide whether pooling is defensible.",
    "question": "What is the strongest reason not to average two effect estimates immediately?",
    "options": [
      "An average is always forbidden",
      "Their measurements may represent different outcomes or populations",
      "Their numbers have different digits"
    ],
    "answer": 1,
    "why": "Comparability must be established before synthesis.",
    "objective": "Design reproducible work and distinguish repetition of code from independent replication.",
    "misconception": "A reproducible analysis can still rely on biased data or an invalid model.",
    "review": "original; independent review pending"
  }
]);
LESSONS.push(...[
  {
    "track": "reason",
    "id": "counterexample-test",
    "title": "Testing universal claims with counterexamples",
    "level": "Applied",
    "body": "A universal claim asserts that every member of a defined class satisfies a condition. One valid counterexample defeats that claim, provided the example satisfies the stated assumptions. A counterexample does not by itself prove a competing universal claim. Distinguish a genuine contradiction from an example outside the domain of the original statement. In empirical inquiry, a surprising observation may also reveal measurement error or an overlooked assumption, so verify the observation before drawing a conclusion.",
    "example": "The claim that all prime numbers are odd is false because 2 is prime and even.",
    "task": "Write three universal claims about integers. Find a counterexample to each false claim, or explain why the claim holds under its assumptions.",
    "question": "Which defeats the claim that every rectangle has equal side lengths?",
    "options": [
      "A rectangle with sides 2 and 5",
      "A circle",
      "A square"
    ],
    "answer": 0,
    "why": "The rectangle satisfies the premise but not the proposed conclusion.",
    "objective": "Evaluate universal claims by checking their assumptions and searching for counterexamples.",
    "misconception": "An example consistent with a universal claim does not prove it.",
    "review": "original; independent review pending"
  },
  {
    "track": "systems",
    "id": "stock-flow-accounting",
    "title": "Stock-flow accounting and conservation",
    "level": "Applied",
    "body": "A stock measures an accumulated quantity at a moment, while a flow measures a rate of change per unit time. Over a finite time interval the ending stock equals the starting stock plus accumulated inflows minus accumulated outflows. This accounting identity works for money, inventory and many physical quantities if the system boundary is clearly defined. Rates may vary over time, so multiplying a rate by duration is appropriate only for a constant rate or a suitable interval average. Keeping units explicit prevents confusing accumulated quantities with rates.",
    "example": "A tank starts with 40 L. It receives 8 L/min and loses 3 L/min for six minutes, ending with 70 L.",
    "task": "Create a six-step inventory table with changing arrivals and withdrawals. Verify the balance and identify which changes alter the final stock.",
    "question": "A tank receives 5 L/min and loses 2 L/min for 4 minutes. How much does its volume increase?",
    "options": [
      "28 L",
      "3 L",
      "12 L"
    ],
    "answer": 2,
    "why": "Net inflow is 3 L/min, multiplied by 4 minutes.",
    "objective": "Construct and check a stock-flow balance with consistent units.",
    "misconception": "A high inflow rate does not imply that a stock is growing if outflows are larger.",
    "review": "original; independent review pending"
  },
  {
    "track": "quant",
    "id": "matrix-transformations",
    "title": "Matrices as linear transformations",
    "level": "Applied",
    "body": "A matrix represents a linear mapping between finite-dimensional vector spaces once bases are chosen. Multiplying a matrix by a column vector combines its columns using the vector's coordinates as weights. This makes rotations, scalings, reflections and combinations of coordinates expressible through the same operation. Matrix multiplication represents composition, so reversing the order can change the result. Not every transformation is linear: translating a point by a fixed nonzero vector fails to preserve the origin in ordinary Cartesian coordinates.",
    "example": "The matrix with rows (2,0) and (0,3) maps the vector (4,5) to (8,15).",
    "task": "Draw a triangle on graph paper. Apply the scaling matrix and then a reflection across the vertical axis; compare coordinates and areas.",
    "question": "What does the matrix with rows (1,0) and (0,-1) do to (3,4)?",
    "options": [
      "(4,3)",
      "(3,-4)",
      "(-3,4)"
    ],
    "answer": 1,
    "why": "The first coordinate stays fixed and the second changes sign.",
    "objective": "Interpret a two-dimensional matrix through its action on coordinates.",
    "misconception": "Matrix multiplication is not generally commutative.",
    "review": "original; independent review pending"
  },
  {
    "track": "science",
    "id": "reaction-rate-model",
    "title": "Chemical reaction rates and measurement",
    "level": "Applied",
    "body": "A reaction rate measures how rapidly reactant or product concentrations change. Collision frequency, energy barriers and molecular orientation can influence the rate, but the mathematical rate law is determined experimentally rather than simply read from the balanced equation. In a simple first-order model the rate of disappearance is proportional to the remaining concentration. A catalyst may increase reaction rate by providing an alternative mechanism without changing the equilibrium constant at a fixed temperature. Temperature, concentration and measurement timing must be controlled when comparing experiments.",
    "example": "If a first-order process halves the concentration every ten minutes, 80 units become 40 after ten minutes and 20 after twenty.",
    "task": "Use a spreadsheet to simulate three different half-lives. Plot concentration against time and describe which model changes fastest.",
    "question": "For a first-order process with a half-life of 5 minutes, what fraction remains after 10 minutes?",
    "options": [
      "One quarter",
      "One half",
      "Zero"
    ],
    "answer": 0,
    "why": "Two successive halvings leave one quarter.",
    "objective": "Distinguish kinetic rate from equilibrium and interpret first-order models.",
    "misconception": "A catalyst does not necessarily increase the equilibrium yield.",
    "review": "original; independent review pending"
  },
  {
    "track": "build",
    "id": "engineering-test-matrix",
    "title": "Engineering test matrices and failure modes",
    "level": "Applied",
    "body": "A test matrix connects a requirement to a measurable condition, input, expected result and evidence. Normal cases show intended behavior, boundary cases examine limits, and failure cases reveal how a system responds when assumptions fail. A failure-mode analysis considers what can go wrong, how serious the consequences would be, and how the problem can be detected or reduced. Testing cannot demonstrate the absence of every possible defect; its value depends on the quality and coverage of the selected cases.",
    "example": "A rain sensor controller should activate at a threshold, remain off below it, and enter a safe state when the sensor is disconnected.",
    "task": "Design a six-case test matrix for a fictional temperature alarm, including exact threshold, invalid input and recovery.",
    "question": "Which is a boundary test for an alarm that activates at 40 degrees?",
    "options": [
      "Only test 100 degrees",
      "Inspect the logo",
      "Try exactly 40 degrees"
    ],
    "answer": 2,
    "why": "The exact threshold checks the transition between states.",
    "objective": "Design measurable acceptance tests including failure cases.",
    "misconception": "Passing normal cases alone does not demonstrate reliability.",
    "review": "original; independent review pending"
  },
  {
    "track": "human",
    "id": "behavioral-evidence",
    "title": "Psychological evidence and cognitive biases",
    "level": "Applied",
    "body": "A cognitive bias is a systematic pattern of judgment relative to a specified comparison or normative standard. Evidence for a bias depends on the task, the sample and the interpretation of the response. Confirmation bias can involve selective exposure, selective interpretation or selective recall; these are distinct mechanisms that require different measurements. An individual mistake is not sufficient to infer a stable psychological trait. Better decisions can be supported by recording predictions in advance, considering alternatives and checking contradictory evidence.",
    "example": "A researcher records a prediction before looking at results, then lists evidence both supporting and challenging it.",
    "task": "Compare two fictional explanations for a failed project. Make a table of supporting and disconfirming observations for each.",
    "question": "Which procedure best reduces selective interpretation?",
    "options": [
      "Choose the most confident speaker",
      "Specify evaluation criteria before observing the outcome",
      "Ignore contradictory data"
    ],
    "answer": 1,
    "why": "Predefined criteria reduce opportunities to reinterpret results selectively.",
    "objective": "Evaluate psychological evidence without diagnosing individuals.",
    "misconception": "Bias labels are not proof of someone's motives or personality.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "relational-data-model",
    "title": "Relational databases and query reasoning",
    "level": "Foundation",
    "body": "A relational database organizes data into tables whose rows represent records and whose columns represent attributes. A primary key identifies a row uniquely; a foreign key expresses a relationship to a record in another table. Queries select, filter and combine data according to conditions. Joins can increase the number of output rows when multiple records match, so counts must be interpreted carefully. Normalization can reduce redundant information and update anomalies, although schema design must also consider actual application requirements.",
    "example": "A Courses table has one row per course, while Enrollments stores learner and course identifiers. Joining them connects each enrollment with a course title.",
    "task": "Draw a schema for a small library and write plain-language queries for borrowed books and borrowers with more than one loan.",
    "question": "What is the primary purpose of a foreign key?",
    "options": [
      "Represent a reference to a related record",
      "Encrypt every row",
      "Sort records alphabetically"
    ],
    "answer": 0,
    "why": "Foreign keys represent referential relationships.",
    "objective": "Design a small relational schema and reason about joins.",
    "misconception": "A join does not automatically produce one row per original record.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "electric-field-potential",
    "title": "Electric fields and potential differences",
    "level": "Applied",
    "body": "An electric field describes force per unit positive test charge at a location. Electric potential describes potential energy per unit charge relative to a reference. A potential difference tells how much electric potential energy changes per unit charge moved between two points. In a uniform electrostatic field, the potential decreases in the direction of the field, with the magnitude of the potential difference equal to field strength times displacement along that direction. The field is a vector, whereas potential is a scalar. Real fields may vary spatially.",
    "example": "A uniform field of 100 V/m acting along a displacement of 0.02 m produces a potential drop of 2 V.",
    "task": "Sketch field lines and equipotential lines for a simplified parallel-plate arrangement and compare three distances.",
    "question": "Which quantity is a vector?",
    "options": [
      "Electric potential",
      "Electric charge magnitude",
      "Electric field"
    ],
    "answer": 2,
    "why": "Electric field has both magnitude and direction.",
    "objective": "Relate uniform electric fields to potential differences.",
    "misconception": "Voltage is not the same quantity as electric current.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "enzyme-activity",
    "title": "Enzymes and biological reaction rates",
    "level": "Foundation",
    "body": "Enzymes are biological catalysts that speed reactions by reducing the activation energy of a reaction pathway. Many enzymes bind particular substrates in an active site, but binding and catalytic efficiency depend on conditions. Increasing substrate concentration often increases reaction rate until the available enzyme becomes saturated. Temperature and pH can affect activity and stability, and a high temperature may disrupt the protein's structure. Enzymes accelerate approach to equilibrium without altering the equilibrium constant for the same reaction conditions.",
    "example": "In an idealized saturation experiment, doubling substrate concentration at low concentration can increase rate substantially, while doubling it near saturation produces a smaller change.",
    "task": "Plot a fictional rate curve from substrate values 1, 2, 4, 8 and rates 2, 3, 4, 4.5. Explain the pattern without assuming exact kinetics.",
    "question": "Why can increasing substrate yield little extra rate at high concentration?",
    "options": [
      "Equilibrium ceases to exist",
      "Most enzyme active sites are occupied",
      "All substrates become enzymes"
    ],
    "answer": 1,
    "why": "The amount of available catalytic enzyme limits further increases.",
    "objective": "Interpret enzyme saturation and explain the role of catalysts.",
    "misconception": "Enzymes do not change the reaction's equilibrium constant.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "ecosystem-energy-budget",
    "title": "Ecosystem energy budgets and trophic transfer",
    "level": "Applied",
    "body": "Energy enters most ecosystems through photosynthesis, although some communities rely on chemosynthesis. Producers convert energy into organic matter; consumers obtain part of that energy by eating organisms or organic material. Respiration transfers energy to heat, and uneaten material and waste can enter detrital pathways. The fraction transferred between trophic levels varies considerably among ecosystems and organisms. A simple energy pyramid is useful for comparing orders of magnitude but should not be mistaken for a universal fixed transfer rate.",
    "example": "If producer production is 1000 energy units and the transfer efficiency to primary consumers is 15%, their production is 150 units.",
    "task": "Calculate a three-level energy budget using transfer efficiencies of 10%, 20% and 15%. Explain how the assumptions affect the result.",
    "question": "Why is less energy generally available at higher trophic levels?",
    "options": [
      "Organisms use energy in metabolism and not all biomass is consumed",
      "Energy is destroyed",
      "Producers do not respire"
    ],
    "answer": 0,
    "why": "Energy is transferred to heat and other pathways, limiting consumer production.",
    "objective": "Model energy transfer using explicit efficiencies.",
    "misconception": "The familiar ten-percent rule is not an exact biological constant.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "real-nominal-values",
    "title": "Nominal values, purchasing power and inflation",
    "level": "Foundation",
    "body": "A nominal price or income is measured in the currency units of its own period. A real value adjusts for changes in the price level using an appropriate price index. The index describes the cost of a specified basket relative to a base period, so different baskets may experience different inflation rates. To compare nominal incomes across periods, divide each by the corresponding index expressed as a ratio relative to the base. Changes in purchasing power depend on both nominal income and price changes.",
    "example": "Income rises from 100 to 110 while a price index rises from 100 to 120. Real income in base-period units becomes 110/1.2, about 91.67.",
    "task": "Build a three-year table with income and prices, calculate real income and compare nominal versus real growth.",
    "question": "If nominal income rises 5% and the relevant price index rises 10%, what happens to real income?",
    "options": [
      "It rises by exactly 5%",
      "It stays unchanged",
      "It decreases"
    ],
    "answer": 2,
    "why": "The ratio 1.05/1.10 is below one.",
    "objective": "Calculate purchasing-power changes from nominal values and price indices.",
    "misconception": "A higher nominal income does not necessarily imply greater purchasing power.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "uncertainty-communication",
    "title": "Communicating uncertainty and research limitations",
    "level": "Applied",
    "body": "Research conclusions depend on measurement quality, sampling, model assumptions and the scope of the design. Uncertainty can be quantitative, such as an interval around an estimate, or qualitative, such as missing evidence about a mechanism. A limitation explains how a specific feature of the study constrains interpretation; it is not a generic disclaimer. A claim should distinguish what was observed, what is inferred and what remains unknown. Transparent reporting helps other investigators decide whether an apparent finding is worth replicating or extending.",
    "example": "A simulated experiment estimates a 4% improvement on one dataset. The result supports a claim about that dataset under the model assumptions, not a universal improvement.",
    "task": "Write an observation, inference and limitation for a fictional comparison of two algorithms. Identify one independent follow-up test.",
    "question": "Which conclusion is best supported by one successful simulation?",
    "options": [
      "The result proves the theory conclusively",
      "The model produced the reported result under stated assumptions",
      "The method works in every real-world context"
    ],
    "answer": 1,
    "why": "The evidence is conditional on the simulated setting.",
    "objective": "Communicate findings with scope, assumptions and limitations.",
    "misconception": "A narrow limitation does not automatically invalidate a useful finding.",
    "review": "original; independent review pending"
  }
]);
LESSONS.push(...[
  {
    "track": "compute",
    "id": "data-structures",
    "title": "Data structures and access costs",
    "level": "Foundation",
    "body": "A data structure organizes information so that specified operations can be performed efficiently. An array provides indexed access and often stores elements contiguously, while a linked structure represents relationships through references. Hash tables use a hash function to locate candidate positions and must handle collisions. The best structure depends on the frequency of operations, memory constraints and required ordering. Complexity describes growth with input size rather than guaranteeing a particular running time on every machine.",
    "example": "An array gives direct access to its fifth element; searching an unsorted array may require examining every element.",
    "task": "Compare arrays, linked lists and hash tables for a contact directory. Specify lookup, insertion and ordering requirements.",
    "question": "Which property is essential for a useful hash table?",
    "options": [
      "A collision-handling strategy",
      "All keys must be consecutive integers",
      "Every lookup must scan all entries"
    ],
    "answer": 0,
    "why": "Distinct keys can map to the same location, so collisions must be resolved.",
    "objective": "Choose a data structure based on operations and constraints.",
    "misconception": "Constant expected lookup time is not a guarantee for every possible input.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "model-overfitting",
    "title": "Overfitting and independent model evaluation",
    "level": "Applied",
    "body": "A model overfits when it captures patterns specific to training observations that do not generalize adequately to new cases. A validation set supports model selection, while a held-out test set estimates performance after choices are finalized. Repeatedly inspecting the test set can turn it into another validation set. Evaluation must also reflect the intended deployment population, because changes in data distribution can invalidate a strong historical score. Simpler models and regularization may help but require empirical comparison.",
    "example": "A classifier scores 98% on training data and 65% on unseen observations; this gap warrants investigation.",
    "task": "Create a fictional comparison of three models using training, validation and test scores. Select using validation results and explain test limitations.",
    "question": "Which data should remain untouched during model selection?",
    "options": [
      "Training set",
      "Validation set",
      "Final held-out test set"
    ],
    "answer": 2,
    "why": "Keeping final test data independent reduces selection bias.",
    "objective": "Distinguish training performance from generalization evidence.",
    "misconception": "A high training score is not evidence of reliable deployment.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "mechanical-energy",
    "title": "Mechanical energy and conservation",
    "level": "Foundation",
    "body": "Mechanical energy combines kinetic energy with potential energy associated with conservative interactions. In a closed model with only conservative forces, total mechanical energy remains constant while its components change. Friction converts mechanical energy into other forms such as internal energy, so mechanical energy can decrease without violating total energy conservation. Gravitational potential energy near Earth's surface is approximated by mgh relative to a chosen reference height. The approximation assumes gravity remains essentially constant over the distance studied.",
    "example": "A 2 kg object raised 3 m gains approximately 58.9 J of gravitational potential energy when g is 9.81 m/s².",
    "task": "Compare energy at three positions on an idealized frictionless ramp, then add a specified energy loss.",
    "question": "Which quantity remains conserved in a closed system including frictional heating?",
    "options": [
      "Mechanical energy alone",
      "Total energy",
      "Kinetic energy alone"
    ],
    "answer": 1,
    "why": "Friction redistributes energy rather than destroying it.",
    "objective": "Construct mechanical and total energy balances.",
    "misconception": "Energy conservation does not mean mechanical energy stays constant in every system.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "stellar-spectra",
    "title": "Stellar spectra and temperature",
    "level": "Applied",
    "body": "A star's continuous spectrum can often be approximated by thermal radiation, with its peak wavelength related to temperature. Absorption lines arise when atoms or ions absorb particular wavelengths in cooler material along the light path. Line patterns help identify elements, while their strengths also depend on temperature, density and ionization state. A measured spectrum can be affected by instrumentation, interstellar material and motion. Reliable interpretation uses multiple features and calibrated observations rather than assigning temperature or composition from one line alone.",
    "example": "A hotter ideal blackbody has a shorter peak wavelength than a cooler one, according to Wien's displacement law.",
    "task": "Compare three fictional stellar spectra with different peak wavelengths and absorption lines; distinguish temperature evidence from composition evidence.",
    "question": "For an ideal blackbody, increasing temperature shifts the wavelength peak toward what?",
    "options": [
      "Shorter wavelengths",
      "Longer wavelengths",
      "No change"
    ],
    "answer": 0,
    "why": "Wien's law gives an inverse relationship between peak wavelength and temperature.",
    "objective": "Interpret thermal continua and spectral lines separately.",
    "misconception": "Line strength alone does not directly measure elemental abundance.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "gene-expression",
    "title": "Gene expression and regulation",
    "level": "Foundation",
    "body": "Genes contain sequences that can contribute to functional RNA or protein products. In protein-coding gene expression, transcription produces RNA from DNA, and translation uses messenger RNA to assemble amino acids. Regulation can occur at multiple stages, including transcription, RNA processing, translation and protein degradation. Cells with similar genomic DNA can therefore exhibit very different structures and functions. Environmental signals may influence regulatory processes, but expression patterns must be measured rather than assumed from the presence of a gene alone.",
    "example": "A muscle cell and a nerve cell may contain similar DNA but produce different sets and amounts of proteins.",
    "task": "Draw a flow diagram from DNA to RNA to protein and mark three points at which expression can change.",
    "question": "Which process produces RNA using DNA as a template?",
    "options": [
      "Translation",
      "Protein degradation",
      "Transcription"
    ],
    "answer": 2,
    "why": "Transcription synthesizes RNA from a DNA template.",
    "objective": "Explain how regulatory processes affect cell function.",
    "misconception": "Having a gene does not imply that it is expressed in every cell.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "epidemiological-rates",
    "title": "Incidence, prevalence and epidemiological comparison",
    "level": "Applied",
    "body": "Incidence describes new cases arising within a population over a specified interval or amount of person-time. Prevalence measures existing cases at a time or during a period. A condition can have high prevalence even if few new cases arise when affected people live with it for a long time. Meaningful comparisons require consistent definitions, denominators and observation periods. Differences in age distribution, testing or reporting may distort raw comparisons, so epidemiological interpretation often requires adjustment and careful study design.",
    "example": "A population of 1,000 has 50 existing cases at the start of a year; prevalence at that moment is 5%.",
    "task": "Use a fictional population table to calculate point prevalence and new-case risk among initially unaffected people.",
    "question": "Which measure describes existing cases at one particular moment?",
    "options": [
      "Case fatality rate",
      "Point prevalence",
      "Incidence rate"
    ],
    "answer": 1,
    "why": "Point prevalence describes existing cases divided by the population at that time.",
    "objective": "Distinguish common epidemiological measures and denominators.",
    "misconception": "Prevalence and incidence are not interchangeable.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "climate-feedback",
    "title": "Climate feedback and response times",
    "level": "Applied",
    "body": "A feedback occurs when a change in a system alters processes that influence the original change. In climate systems, warming can reduce reflective snow and ice, increasing absorbed solar energy and reinforcing warming. Other feedbacks and heat storage processes operate on different timescales. A positive feedback amplifies a perturbation but does not necessarily cause unlimited growth, because competing processes and physical limits matter. Distinguish external forcing from the responses that follow it when interpreting simplified climate models.",
    "example": "Reducing surface reflectivity in an idealized model increases absorbed solar radiation if incoming radiation stays fixed.",
    "task": "Draw causal arrows linking temperature, ice cover, reflectivity and absorbed sunlight; label the sign of each relationship.",
    "question": "What distinguishes a feedback from an external forcing?",
    "options": [
      "A feedback responds to and influences a system change",
      "A feedback cannot affect temperature",
      "A feedback is always negative"
    ],
    "answer": 0,
    "why": "Feedback depends on a response within the system that influences the original perturbation.",
    "objective": "Represent climate feedbacks without confusing them with external drivers.",
    "misconception": "Positive feedback is not synonymous with unlimited runaway change.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "water-quality-evidence",
    "title": "Water quality and sampling design",
    "level": "Applied",
    "body": "Water quality depends on the substances, organisms and physical characteristics relevant to a particular use. A sampling plan specifies locations, collection times, handling and the indicators to measure. One sample may miss changes caused by rainfall, discharge cycles or seasonal conditions. Measurements must be compared with suitable standards and uncertainty, not merely a single visually appealing result. A clear sample is not necessarily safe to drink because dissolved contaminants and pathogens may be invisible. Field investigations should avoid contact with potentially contaminated water.",
    "example": "Two simulated streams have similar appearance but different dissolved oxygen and conductivity readings.",
    "task": "Design a safe observation and hypothetical sampling plan for comparing upstream and downstream water quality; identify timing and confounders.",
    "question": "Why is visual clarity insufficient evidence of safe drinking water?",
    "options": [
      "Clear water always has no minerals",
      "Clarity measures every pathogen",
      "Some hazards cannot be seen"
    ],
    "answer": 2,
    "why": "Invisible dissolved substances and microorganisms may still be present.",
    "objective": "Design a representative environmental sampling plan.",
    "misconception": "A single indicator cannot establish water safety.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "comparative-advantage",
    "title": "Comparative advantage and opportunity costs",
    "level": "Foundation",
    "body": "Comparative advantage concerns the opportunity cost of producing one good in terms of another, not simply the absolute output of a producer. Under a simplified model with fixed resources and transferable goods, specialization according to lower opportunity costs can create gains from trade. The distribution of gains depends on trading terms and institutions. Real economies also face adjustment costs, transport costs, market power and changing productivity. A model demonstrating potential aggregate gains does not by itself establish that every participant benefits.",
    "example": "If A sacrifices two units of cloth to produce one unit of food while B sacrifices four, A has a comparative advantage in food.",
    "task": "Construct a two-producer production table, calculate opportunity costs and identify a potentially mutually beneficial exchange ratio.",
    "question": "Comparative advantage is determined by what?",
    "options": [
      "Larger population",
      "Lower opportunity cost",
      "Higher absolute output in every good"
    ],
    "answer": 1,
    "why": "The concept compares what must be sacrificed to produce a unit.",
    "objective": "Calculate comparative advantage and distinguish it from absolute productivity.",
    "misconception": "Potential total gains do not guarantee fair distribution.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "strategic-payoffs",
    "title": "Strategic interaction and payoff matrices",
    "level": "Applied",
    "body": "A payoff matrix represents the outcomes of combinations of choices by two or more decision makers. A best response is a choice that maximizes a player's payoff given the other player's specified action. A Nash equilibrium is a combination in which no player can improve their own payoff by changing action alone. An equilibrium need not maximize total welfare, be unique or be reached in practice. The interpretation depends on whether the payoffs realistically reflect incentives, information and the available strategies.",
    "example": "In a fictional two-player coordination game, both players receive 3 for choosing the same project and 0 for choosing different projects.",
    "task": "Build a two-by-two payoff matrix for competing fictional suppliers, identify each best response and look for equilibrium.",
    "question": "At a Nash equilibrium, which statement holds?",
    "options": [
      "No player benefits from a unilateral change",
      "All players necessarily receive equal payoffs",
      "Total welfare is always maximal"
    ],
    "answer": 0,
    "why": "Each player's strategy is a best response to the others' strategies.",
    "objective": "Analyze best responses and equilibrium in simple games.",
    "misconception": "An equilibrium is not necessarily socially desirable.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "historical-source-triangulation",
    "title": "Historical source triangulation",
    "level": "Applied",
    "body": "Historical research compares records produced under different circumstances and by authors with different purposes. A source can be valuable without being impartial, and several later accounts may depend on the same earlier document. Triangulation examines whether independently produced evidence supports a claim, while checking chronological context, provenance and inconsistencies. Absence of evidence has different significance depending on what records could reasonably have survived. A responsible historical argument distinguishes firmly documented facts, plausible interpretations and unresolved questions.",
    "example": "Three biographies repeat an invention story from one memoir; they are not three independent eyewitness accounts.",
    "task": "Construct a source table for a fictional historical discovery, marking date, author, purpose, dependence and the claims each source supports.",
    "question": "What makes two sources genuinely stronger corroboration?",
    "options": [
      "They use identical wording",
      "They are both recently published",
      "They provide relevant evidence independently"
    ],
    "answer": 2,
    "why": "Independent evidence reduces the risk that agreement reflects repetition of one source.",
    "objective": "Evaluate source independence and historical confidence.",
    "misconception": "Multiple citations do not necessarily imply multiple independent sources.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "measurement-validity",
    "title": "Measurement validity and reliability",
    "level": "Applied",
    "body": "Reliability concerns the consistency of a measurement under specified conditions. Validity concerns whether interpretations and uses of the measured results are justified for the intended construct and context. A measure can be consistent yet systematically capture the wrong feature. Research design should identify the construct, measurement procedure, plausible error sources and comparison evidence. Different forms of validity evidence can come from content coverage, relationships to other measures and observed response processes. No single coefficient proves that a measure is suitable for every application.",
    "example": "A scale consistently reports two kilograms above a reference mass: it may be repeatable but inaccurate.",
    "task": "Design a fictional assessment of reasoning skill and identify two reliability checks and two sources of validity evidence.",
    "question": "Which statement is correct?",
    "options": [
      "Validity never depends on context",
      "A reliable measure can still be invalid for its intended purpose",
      "Reliability proves validity"
    ],
    "answer": 1,
    "why": "Consistency alone cannot establish that the intended construct is being measured.",
    "objective": "Distinguish consistency from justified interpretation.",
    "misconception": "A precise score is not automatically a valid measure.",
    "review": "original; independent review pending"
  }
]);
const plans=[
  {
    "track": "reason",
    "paths": [
      {
        "id": "reason-1",
        "title": "Reasoning & logic",
        "lessons": [
          "decompose",
          "assumptions",
          "necessary-sufficient",
          "argument-validity"
        ]
      },
      {
        "id": "reason-2",
        "title": "Evidence & causal inference",
        "lessons": [
          "evidence",
          "falsifiability",
          "base-rate",
          "causal-graph"
        ]
      },
      {
        "id": "reason-3",
        "title": "Decision & intellectual revision",
        "lessons": [
          "revision",
          "calibration",
          "decision-tree",
          "value-information"
        ]
      }
    ]
  },
  {
    "track": "systems",
    "paths": [
      {
        "id": "systems-1",
        "title": "Stocks & feedback",
        "lessons": [
          "boundaries",
          "stocks-flows",
          "feedback",
          "feedback-delay"
        ]
      },
      {
        "id": "systems-2",
        "title": "Flow & nonlinear dynamics",
        "lessons": [
          "bottlenecks",
          "queue",
          "capacity-utilization",
          "threshold"
        ]
      },
      {
        "id": "systems-3",
        "title": "Resilience & modeling",
        "lessons": [
          "resilience",
          "network-resilience",
          "redundancy",
          "sensitivity-analysis"
        ]
      }
    ]
  },
  {
    "track": "quant",
    "paths": [
      {
        "id": "quant-1",
        "title": "Algebra & measurement",
        "lessons": [
          "units",
          "rates",
          "linear-equation",
          "linear-inequality"
        ]
      },
      {
        "id": "quant-2",
        "title": "Functions & optimization",
        "lessons": [
          "vectors",
          "exponential",
          "derivative",
          "optimization"
        ]
      },
      {
        "id": "quant-3",
        "title": "Probability & statistics",
        "lessons": [
          "expected",
          "sampling",
          "variance",
          "confidence-interval"
        ]
      }
    ]
  },
  {
    "track": "science",
    "paths": [
      {
        "id": "science-1",
        "title": "Experimental reasoning",
        "lessons": [
          "hypothesis",
          "measurement",
          "comparison",
          "replication"
        ]
      },
      {
        "id": "science-2",
        "title": "Physical measurements & energy",
        "lessons": [
          "measurement-uncertainty",
          "energy-balance",
          "heat-transfer",
          "electric-energy"
        ]
      },
      {
        "id": "science-3",
        "title": "Matter, motion & living systems",
        "lessons": [
          "conservation-mass",
          "momentum",
          "work-potential",
          "natural-selection"
        ]
      }
    ]
  },
  {
    "track": "build",
    "paths": [
      {
        "id": "build-1",
        "title": "Design & verification",
        "lessons": [
          "requirements",
          "acceptance-tests",
          "prototype",
          "prototype-test"
        ]
      },
      {
        "id": "build-2",
        "title": "Algorithms & optimization",
        "lessons": [
          "algorithm",
          "complexity",
          "invariant",
          "gradient"
        ]
      },
      {
        "id": "build-3",
        "title": "Reliable & accessible systems",
        "lessons": [
          "failure",
          "fault-isolation",
          "accessibility-test",
          "portfolio"
        ]
      }
    ]
  },
  {
    "track": "human",
    "paths": [
      {
        "id": "human-1",
        "title": "Ethics & deliberation",
        "lessons": [
          "values",
          "debate",
          "steelman",
          "future"
        ]
      },
      {
        "id": "human-2",
        "title": "Institutions & incentives",
        "lessons": [
          "incentives",
          "public-goods",
          "scientific-institutions",
          "measurement-incentives"
        ]
      },
      {
        "id": "human-3",
        "title": "Policy & trade-offs",
        "lessons": [
          "opportunity",
          "externalities",
          "price-elasticity",
          "uncertainty-policy"
        ]
      }
    ]
  },
  {
    "track": "compute",
    "paths": [
      {
        "id": "compute-1",
        "title": "Representation & algorithms",
        "lessons": [
          "bit-representation",
          "search-invariants"
        ]
      },
      {
        "id": "compute-2",
        "title": "Machine learning & evaluation",
        "lessons": [
          "train-test-generalization",
          "classification-evaluation"
        ]
      }
    ]
  },
  {
    "track": "physical",
    "paths": [
      {
        "id": "physical-1",
        "title": "Mechanics & orbital science",
        "lessons": [
          "forces-free-body",
          "orbital-period"
        ]
      },
      {
        "id": "physical-2",
        "title": "Waves & astronomical evidence",
        "lessons": [
          "wave-model",
          "spectral-evidence"
        ]
      }
    ]
  },
  {
    "track": "bio",
    "paths": [
      {
        "id": "bio-1",
        "title": "Cell biology & inheritance",
        "lessons": [
          "cell-boundaries",
          "genetic-probability"
        ]
      },
      {
        "id": "bio-2",
        "title": "Population & public-health evidence",
        "lessons": [
          "population-growth",
          "health-evidence"
        ]
      }
    ]
  },
  {
    "track": "earth",
    "paths": [
      {
        "id": "earth-1",
        "title": "Carbon & climate systems",
        "lessons": [
          "carbon-reservoirs",
          "radiative-balance"
        ]
      },
      {
        "id": "earth-2",
        "title": "Water & resource engineering",
        "lessons": [
          "watershed-budget",
          "resource-lifecycle"
        ]
      }
    ]
  },
  {
    "track": "economics",
    "paths": [
      {
        "id": "economics-1",
        "title": "Choices & market models",
        "lessons": [
          "marginal-choice",
          "market-equilibrium"
        ]
      },
      {
        "id": "economics-2",
        "title": "Risk & strategic institutions",
        "lessons": [
          "risk-diversification",
          "collective-choice"
        ]
      }
    ]
  },
  {
    "track": "research",
    "paths": [
      {
        "id": "research-1",
        "title": "Historical inquiry & innovation",
        "lessons": [
          "primary-secondary-evidence",
          "innovation-lineage"
        ]
      },
      {
        "id": "research-2",
        "title": "Scientific design & synthesis",
        "lessons": [
          "study-design",
          "reproducible-synthesis"
        ]
      }
    ]
  }
];
for(const lesson of [{"track":"reason","id":"counterexample-test"},{"track":"systems","id":"stock-flow-accounting"},{"track":"quant","id":"matrix-transformations"},{"track":"science","id":"reaction-rate-model"},{"track":"build","id":"engineering-test-matrix"},{"track":"human","id":"behavioral-evidence"},{"track":"compute","id":"relational-data-model"},{"track":"physical","id":"electric-field-potential"},{"track":"bio","id":"enzyme-activity"},{"track":"earth","id":"ecosystem-energy-budget"},{"track":"economics","id":"real-nominal-values"},{"track":"research","id":"uncertainty-communication"}]){const plan=plans.find(d=>d.track===lesson.track);plan.paths[plan.paths.length-1].lessons.push(lesson.id)}
for(const lesson of [{"track":"compute","id":"data-structures","path":0},{"track":"compute","id":"model-overfitting","path":1},{"track":"physical","id":"mechanical-energy","path":0},{"track":"physical","id":"stellar-spectra","path":1},{"track":"bio","id":"gene-expression","path":0},{"track":"bio","id":"epidemiological-rates","path":1},{"track":"earth","id":"climate-feedback","path":0},{"track":"earth","id":"water-quality-evidence","path":1},{"track":"economics","id":"comparative-advantage","path":0},{"track":"economics","id":"strategic-payoffs","path":1},{"track":"research","id":"historical-source-triangulation","path":0},{"track":"research","id":"measurement-validity","path":1}])plans.find(d=>d.track===lesson.track).paths[lesson.path].lessons.push(lesson.id);
// Place database modeling with representation, not machine learning.
const computePlan=plans.find(d=>d.track==="compute");computePlan.paths[1].lessons=computePlan.paths[1].lessons.filter(id=>id!=="relational-data-model");computePlan.paths[0].lessons.push("relational-data-model");
globalThis.ORIGIN_ADVANCED_PATHS=plans.map(d=>({track:d.track,title:TRACKS.find(t=>t.id===d.track).name,description:TRACKS.find(t=>t.id===d.track).desc,paths:d.paths.map(p=>({...p,lessons:p.lessons.map(id=>{const l=LESSONS.find(x=>x.id===id&&x.track===d.track);if(!l)throw Error('Missing pathway lesson '+id);return {id,title:l.title,level:l.level}})}))}));
})();

/* Advanced depth expansion: two original lessons per existing discipline. */
(()=>{const added=[
  {
    "track": "reason",
    "id": "formal-quantifiers",
    "title": "Quantifiers and logical scope",
    "level": "Research",
    "body": "A universal statement asserts that every member of a specified domain satisfies a predicate; an existential statement asserts at least one such member. The negation of a universal statement is the existence of a counterexample, not the universal negation. Quantifier order matters: each learner having some mentor does not imply that one mentor serves every learner. Empty domains and ambiguous predicates deserve explicit attention. Formalizing the scope prevents persuasive language from silently strengthening a claim.",
    "example": "Every square is a rectangle. Its negation is that at least one square is not a rectangle.",
    "task": "Negate each claim: all models fit the data; some models fit the data; every problem has some solution.",
    "question": "What is the negation of 'Every trial succeeded'?",
    "options": [
      "At least one trial did not succeed",
      "No trial succeeded",
      "Every trial failed"
    ],
    "answer": 0,
    "why": "Negating a universal claim requires only one counterexample.",
    "objective": "Translate quantified statements and their negations.",
    "misconception": "A single counterexample disproves a universal claim, not necessarily a statistical tendency.",
    "review": "original; independent review pending"
  },
  {
    "track": "reason",
    "id": "bayesian-updating",
    "title": "Bayesian updating and evidence",
    "level": "Applied",
    "body": "Bayesian reasoning combines a prior probability with a likelihood describing how probable the observed evidence is under each hypothesis. The posterior is proportional to the prior multiplied by the likelihood and normalized across alternatives. A likelihood ratio measures evidence strength between two hypotheses, while the prior captures their relative plausibility before the observation. Updating depends on model assumptions, including how evidence was collected. Reusing correlated evidence as if independent can make posterior confidence unjustifiably high.",
    "example": "Prior probability 0.2; positive evidence has likelihood 0.8 under H and 0.2 under not-H. Posterior = 0.16/(0.16+0.16)=0.5.",
    "task": "Construct a table of 1000 hypothetical cases and calculate the posterior under two different priors.",
    "question": "Given the example, what is the posterior probability of H?",
    "options": [
      "0.8",
      "0.5",
      "0.2"
    ],
    "answer": 1,
    "why": "The two weighted likelihoods are both 0.16.",
    "objective": "Compute posterior probability from priors and likelihoods.",
    "misconception": "Likelihood is not the same as posterior probability.",
    "review": "original; independent review pending"
  },
  {
    "track": "systems",
    "id": "discrete-stability",
    "title": "Stability of discrete feedback",
    "level": "Research",
    "body": "A discrete feedback model updates a state at fixed time intervals. Near an equilibrium, a simple linear deviation model can be written e(t+1)=a e(t). When the magnitude of a is below one, deviations shrink; when it exceeds one, they grow. Negative multipliers cause alternating signs, which can produce oscillations. Stability of this linear approximation does not guarantee stability far from equilibrium or under delays. Explicitly identify the state, time step and operating range before interpreting the model.",
    "example": "With e(0)=10 and a=−0.5, deviations are 10, −5, 2.5, −1.25.",
    "task": "Simulate eight steps for a=0.5, −0.8 and 1.1; compare trajectories.",
    "question": "Which multiplier produces shrinking alternating deviations?",
    "options": [
      "1.1",
      "−1.2",
      "−0.8"
    ],
    "answer": 2,
    "why": "Its absolute value is less than one and its sign is negative.",
    "objective": "Analyze local stability using discrete recurrence.",
    "misconception": "Negative feedback does not automatically guarantee a stable system.",
    "review": "original; independent review pending"
  },
  {
    "track": "systems",
    "id": "network-flow-cut",
    "title": "Network flow and bottleneck cuts",
    "level": "Applied",
    "body": "A flow network represents directed connections with nonnegative capacities. A feasible flow respects each capacity and conserves flow at intermediate vertices. A cut separates source from sink; the sum of capacities directed across it provides an upper bound on total throughput. Under standard single-commodity maximum-flow assumptions, the maximum feasible flow equals the minimum cut capacity. Real logistics may also have time, quality, shared resource and integer constraints not captured in a simple static network.",
    "example": "Two disjoint paths have bottleneck capacities 4 and 6 units per hour. Together they carry at most 10 units per hour.",
    "task": "Draw two paths with capacities (8,4) and (6,9); allocate a feasible maximum flow and identify a cut.",
    "question": "What is the maximum flow in the example network?",
    "options": [
      "10",
      "17",
      "4"
    ],
    "answer": 0,
    "why": "The bottlenecks are 4 and 6, and both paths can attain those values.",
    "objective": "Use conservation and cuts to bound feasible throughput.",
    "misconception": "Adding capacity away from a limiting cut may not increase total flow.",
    "review": "original; independent review pending"
  },
  {
    "track": "quant",
    "id": "integral-accumulation",
    "title": "Integration as accumulated change",
    "level": "Applied",
    "body": "A definite integral accumulates a quantity whose rate varies over an interval. When a function represents velocity in meters per second, integrating with respect to seconds yields displacement in meters. The sign matters: negative velocity reduces net displacement, while total distance accumulates absolute velocity. Riemann sums approximate the integral using interval widths and sampled values. For sufficiently regular functions, smaller intervals improve the approximation. A continuous model may not describe abrupt changes or noisy measurements exactly.",
    "example": "Velocity v(t)=2t from t=0 to 3 gives displacement ∫2t dt=9 m.",
    "task": "Estimate the integral with three left-endpoint rectangles and compare with the exact integral.",
    "question": "What is the exact displacement in the example?",
    "options": [
      "6 m",
      "9 m",
      "18 m"
    ],
    "answer": 1,
    "why": "The antiderivative is t², evaluated from zero to three.",
    "objective": "Connect rate, units and definite integration.",
    "misconception": "The integral of signed velocity is displacement, not always total distance.",
    "review": "original; independent review pending"
  },
  {
    "track": "quant",
    "id": "regression-residuals",
    "title": "Least squares and residual analysis",
    "level": "Research",
    "body": "A linear regression model predicts a response using an intercept and slope. Ordinary least squares minimizes the sum of squared vertical residuals, where a residual is observed minus predicted response. The resulting coefficients describe a fitted association, not necessarily a causal effect. Residual plots help reveal curvature, changing variability or unusual observations. Extrapolating beyond the observed input range can be unreliable. Statistical inference about fitted coefficients additionally requires assumptions about sampling and error structure.",
    "example": "For points (0,1),(1,3),(2,5), the line y=1+2x has zero residuals.",
    "task": "Compare candidate lines y=1+2x and y=2+x on those three observations; calculate squared residual sums.",
    "question": "Which criterion does ordinary least squares minimize?",
    "options": [
      "Sum of predictor values",
      "Largest predicted value",
      "Sum of squared residuals"
    ],
    "answer": 2,
    "why": "Least squares minimizes squared vertical deviations.",
    "objective": "Calculate residuals and interpret regression fit.",
    "misconception": "A perfect fit to a tiny sample does not guarantee future predictive accuracy.",
    "review": "original; independent review pending"
  },
  {
    "track": "science",
    "id": "chemical-equilibrium",
    "title": "Dynamic chemical equilibrium",
    "level": "Applied",
    "body": "In a reversible chemical reaction at equilibrium, forward and reverse reaction rates are equal, so macroscopic concentrations remain constant under unchanged conditions. The equilibrium constant is expressed using activities raised to stoichiometric powers; dilute-solution concentrations can approximate activities in suitable cases. A catalyst changes the speed of reaching equilibrium but does not change the equilibrium constant at fixed temperature. A shift in concentration may change the reaction quotient and lead to net reaction until equilibrium is restored.",
    "example": "For ideal A ⇌ B with K=[B]/[A]=4 and total concentration 1 mol/L, [A]=0.2 and [B]=0.8 mol/L.",
    "task": "Solve the same conservation and equilibrium equations for K=2 and total concentration 3 mol/L.",
    "question": "At equilibrium, which quantities are equal?",
    "options": [
      "Forward and reverse rates",
      "All reactant and product concentrations",
      "All reaction constants at every temperature"
    ],
    "answer": 0,
    "why": "Equal opposing rates produce no net concentration change.",
    "objective": "Explain equilibrium using rates, mass balance and equilibrium ratios.",
    "misconception": "Chemical equilibrium is dynamic, not a halt in molecular reaction.",
    "review": "original; independent review pending"
  },
  {
    "track": "science",
    "id": "diffusion-length",
    "title": "Diffusion and characteristic times",
    "level": "Research",
    "body": "Diffusion is the spreading of particles driven statistically by random motion. In one-dimensional free diffusion with constant diffusivity D, mean squared displacement is 2Dt. This relation implies that a characteristic distance grows as the square root of time rather than linearly. Doubling the characteristic distance requires four times the duration under the same assumptions. Boundaries, fluid flow, interactions and changing diffusivity can alter the relationship. The characteristic distance describes a distribution, not a deterministic path of each particle.",
    "example": "For D=0.5 mm²/s and t=9 s, root mean squared displacement is 3 mm.",
    "task": "Compute characteristic distances for t=1,4,9,16 s and plot the relationship.",
    "question": "How does the characteristic distance change when time quadruples?",
    "options": [
      "It quadruples",
      "It doubles",
      "It halves"
    ],
    "answer": 1,
    "why": "The distance scales with the square root of time.",
    "objective": "Interpret diffusion scaling and its assumptions.",
    "misconception": "Individual particles do not all travel the characteristic distance.",
    "review": "original; independent review pending"
  },
  {
    "track": "build",
    "id": "requirements-traceability",
    "title": "Requirements traceability and verification",
    "level": "Applied",
    "body": "A traceability matrix connects stakeholder needs to requirements, design choices and verification evidence. Each requirement should be testable, scoped and identifiable. Traceability makes gaps visible: a design component without a requirement may be unnecessary, while a requirement without a test may remain unverified. Verification checks whether specified requirements were met; validation considers whether the resulting system actually serves the intended need. A matrix is only as useful as the quality and currency of its evidence.",
    "example": "A reading interface must support keyboard navigation. Requirement R1 links to a tab-order test and its observed result.",
    "task": "Design a matrix for an offline study timer with three requirements, tests and expected outcomes.",
    "question": "What does a requirement without a linked test indicate?",
    "options": [
      "Automatic failure of every component",
      "Proof of successful validation",
      "A verification coverage gap"
    ],
    "answer": 2,
    "why": "No linked evidence establishes that requirement's verification.",
    "objective": "Construct and interpret a requirements traceability matrix.",
    "misconception": "Passing a test does not automatically validate the entire product.",
    "review": "original; independent review pending"
  },
  {
    "track": "build",
    "id": "reliability-series-parallel",
    "title": "Reliability in series and parallel",
    "level": "Research",
    "body": "Reliability over a specified mission is the probability a system performs its required function under stated conditions. For independent components that must all work, series reliability is the product of component reliabilities. For two independent redundant components where either suffices, reliability is one minus the probability both fail. Shared power, common environmental conditions and correlated design defects can invalidate independence. Redundancy also adds complexity and maintenance costs. Real reliability claims require appropriate failure data and mission definitions.",
    "example": "Two components each with reliability 0.9 yield series reliability 0.81 and ideal parallel reliability 0.99.",
    "task": "Compare series and parallel arrangements for components with reliability 0.8 and 0.95.",
    "question": "What is the example's ideal parallel reliability?",
    "options": [
      "0.99",
      "0.81",
      "1.8"
    ],
    "answer": 0,
    "why": "Both fail with probability 0.1×0.1=0.01.",
    "objective": "Calculate reliability under explicit independence assumptions.",
    "misconception": "Redundant components are not necessarily independent.",
    "review": "original; independent review pending"
  },
  {
    "track": "human",
    "id": "moral-reasoning",
    "title": "Ethical frameworks and conflicting duties",
    "level": "Applied",
    "body": "Ethical reasoning examines what ought to be done, not merely what people prefer. Consequentialist approaches consider outcomes; duty-based approaches consider obligations and constraints; virtue-oriented approaches emphasize character and practical judgment. Each has many variants, and their recommendations may conflict. A careful argument states affected parties, relevant facts, duties, foreseeable harms and uncertainty. Ethical disagreement is not settled by labeling a position with a philosophical school. Reasoned comparison should represent alternatives fairly and explain trade-offs.",
    "example": "A public library must allocate limited funds between accessibility improvements and new books. Different ethical considerations may support different priorities.",
    "task": "Write a short argument for each allocation using two distinct ethical frameworks and identify shared concerns.",
    "question": "Which practice improves ethical deliberation?",
    "options": [
      "Assume one label settles the decision",
      "State competing reasons and affected parties",
      "Ignore foreseeable harms"
    ],
    "answer": 1,
    "why": "Transparent reasoning permits meaningful comparison of competing principles.",
    "objective": "Compare ethical frameworks in a concrete decision.",
    "misconception": "Ethical frameworks are not interchangeable slogans.",
    "review": "original; independent review pending"
  },
  {
    "track": "human",
    "id": "cognitive-bias-design",
    "title": "Cognitive bias and experimental design",
    "level": "Research",
    "body": "Cognitive biases describe systematic patterns of judgment that can arise under particular conditions. Confirmation bias involves favoring information that supports existing beliefs, while framing effects concern how presentation changes choices. The size and reliability of an effect depend on population, task, measurement and replication. A classroom demonstration alone cannot establish a universal property of the mind. Random assignment, balanced wording and a predeclared analysis can help distinguish an experimental effect from selection and interpretation artifacts.",
    "example": "Two fictional groups receive logically equivalent choices framed as gains or losses; compare choice proportions.",
    "task": "Design a hypothetical randomized framing study without collecting personal data. State the outcome and plausible limitations.",
    "question": "Which feature helps isolate a framing effect?",
    "options": [
      "Letting participants choose their preferred frame",
      "Changing both outcomes and wording",
      "Random assignment to equivalent descriptions"
    ],
    "answer": 2,
    "why": "Random assignment and equivalent outcomes reduce confounding.",
    "objective": "Design a controlled hypothetical study of judgment.",
    "misconception": "A bias label does not explain every individual decision.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "graph-shortest-path",
    "title": "Shortest paths and graph algorithms",
    "level": "Applied",
    "body": "A weighted graph represents nodes and edges with costs. The shortest-path problem seeks a route of minimum total edge weight between specified nodes. Dijkstra's algorithm repeatedly finalizes the tentative minimum-distance node and relaxes outgoing edges; its correctness relies on nonnegative weights. Breadth-first search suffices when all edges have equal cost. A graph model omits details not encoded as weights or constraints, and real navigation may depend on time-varying costs. Explain both correctness and computational assumptions.",
    "example": "Edges A–B=2, B–C=3, A–C=8. The route A–B–C costs 5.",
    "task": "Trace tentative distances from A and show why the direct edge is not optimal.",
    "question": "What is the shortest cost from A to C?",
    "options": [
      "5",
      "8",
      "10"
    ],
    "answer": 0,
    "why": "The two-edge route costs 2+3=5.",
    "objective": "Trace graph relaxation and identify valid algorithm assumptions.",
    "misconception": "Dijkstra's algorithm is not generally correct for negative edge weights.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "evaluation-distribution-shift",
    "title": "Model evaluation under distribution shift",
    "level": "Research",
    "body": "A machine-learning model may be evaluated on observations drawn from a different distribution than its training data. Covariate shift changes input frequencies while preserving the conditional target relationship, whereas concept shift changes that relationship. These distinctions depend on how the problem and population are defined. Aggregate accuracy can conceal subgroup errors or changing error costs. Robust evaluation requires held-out data representative of intended use, uncertainty estimates and checks for leakage. Performance degradation should prompt investigation rather than automatic retraining.",
    "example": "A classifier scores 95% on clean images and 65% on blurred images; this indicates performance differs across those evaluation conditions.",
    "task": "Design fictional evaluation slices for lighting, blur and image size, and describe sample-size caveats.",
    "question": "What is the strongest supported conclusion from the example?",
    "options": [
      "The model is useless everywhere",
      "Performance differs under the tested blur condition",
      "All future images will be classified correctly"
    ],
    "answer": 1,
    "why": "The two evaluations support a scoped comparison only.",
    "objective": "Evaluate model performance across conditions and uncertainty.",
    "misconception": "Training accuracy does not establish robustness under distribution shift.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "harmonic-motion",
    "title": "Simple harmonic motion and energy",
    "level": "Applied",
    "body": "An ideal mass attached to a linear spring experiences restoring force F=−kx, leading to simple harmonic motion when damping and external driving are absent. Angular frequency is √(k/m), and period is 2π√(m/k). Mechanical energy alternates between kinetic and spring potential energy while total energy remains constant in the ideal model. Increasing mass lengthens the period; increasing spring stiffness shortens it. Real oscillators may exhibit damping or nonlinear restoring forces.",
    "example": "For m=1 kg and k=4 N/m, angular frequency is 2 rad/s and period is π seconds.",
    "task": "Calculate periods for masses 1,4 and 9 kg with fixed k=4 N/m.",
    "question": "How does period change when mass quadruples?",
    "options": [
      "Quadruples",
      "Halves",
      "Doubles"
    ],
    "answer": 2,
    "why": "Period is proportional to the square root of mass.",
    "objective": "Relate restoring force, frequency and energy.",
    "misconception": "An undamped ideal oscillator does not lose energy each cycle.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "blackbody-radiation",
    "title": "Thermal radiation and blackbody scaling",
    "level": "Research",
    "body": "An ideal blackbody absorbs all incident radiation and emits a temperature-dependent spectrum. The Stefan–Boltzmann law gives emitted power per unit surface area as σT⁴, with temperature in kelvin. Wien's displacement law relates the peak wavelength of the wavelength-form spectrum inversely to temperature. These ideal laws help interpret stellar radiation, but actual spectra include absorption features and departures from blackbody behavior. Inferring luminosity also requires emitting area; observed flux depends on distance.",
    "example": "If absolute temperature doubles, ideal emitted power per area rises by 2⁴=16.",
    "task": "Compare two ideal surfaces at 300 K and 600 K; calculate the power-per-area ratio and peak-wavelength ratio.",
    "question": "What is the emitted power-per-area ratio?",
    "options": [
      "16",
      "2",
      "4"
    ],
    "answer": 0,
    "why": "Absolute temperature enters the fourth power.",
    "objective": "Use blackbody scaling while distinguishing flux, temperature and area.",
    "misconception": "Celsius temperature cannot be substituted directly in absolute-temperature laws.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "genetic-drift",
    "title": "Genetic drift and finite populations",
    "level": "Research",
    "body": "Genetic drift describes random changes in allele frequencies due to finite sampling of reproductive contributions. Unlike selection, drift does not require differences in expected reproductive success among alleles. Random fluctuations are generally stronger in smaller effective populations, and neutral alleles can become fixed or lost. A bottleneck can reduce variation, but the resulting effects depend on population history and other evolutionary forces. Effective population size may differ from census size, so a toy sampling model is not a complete population description.",
    "example": "A neutral allele with frequency 0.5 can have frequency 0.4 after sampling ten gene copies, even without selection.",
    "task": "Use fictional samples of 10 and 100 gene copies; compare the effect of one copy changing on frequency.",
    "question": "In a sample of ten gene copies, one copy changes frequency by what amount?",
    "options": [
      "0.01",
      "0.1",
      "1"
    ],
    "answer": 1,
    "why": "One out of ten is a tenth of the sample.",
    "objective": "Explain drift as finite sampling and compare population scales.",
    "misconception": "Allele frequency changes do not automatically establish natural selection.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "biological-experimental-controls",
    "title": "Biological controls and assay interpretation",
    "level": "Applied",
    "body": "A biological assay measures a response under specified conditions, often using controls to distinguish the target process from background effects. A negative control tests whether a signal appears without the expected active factor; a positive control checks whether the assay can detect a known response. Technical repeats help assess measurement variation, while biological replicates sample independent biological units. These concepts differ, and treating repeated readings of one sample as independent organisms can overstate the evidence. Safety and ethical approval matter for actual biological experiments.",
    "example": "A fictional color assay produces readings 0.1 for blank, 0.9 for positive control and 0.6 for a test sample.",
    "task": "Plan an analysis using only fictional data; subtract the blank and identify what a failed positive control would imply.",
    "question": "What is the blank-corrected test signal in the example?",
    "options": [
      "0.6",
      "0.9",
      "0.5"
    ],
    "answer": 2,
    "why": "Subtract the background 0.1 from the test 0.6.",
    "objective": "Interpret controls and distinguish kinds of replication.",
    "misconception": "A signal alone does not prove an assay is specific.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "carbon-mass-balance",
    "title": "Carbon budgets and cumulative emissions",
    "level": "Research",
    "body": "A carbon budget tracks changes in stocks by accounting for flows into and out of a defined system. For an atmospheric carbon stock, emissions add carbon while uptake by land and oceans removes some. The balance is an accounting identity when all relevant flows are represented consistently. Units matter: mass of carbon and mass of carbon dioxide are different quantities. A fixed uptake fraction is only a simplified scenario; real sinks change with climate, concentration and ecosystem processes. Cumulative emissions cannot be inferred from a single year's rate.",
    "example": "A toy annual budget adds 10 units and removes 6; atmospheric stock rises by 4 units.",
    "task": "Calculate five-year stock changes under constant flows and under declining uptake.",
    "question": "What is the annual stock change in the example?",
    "options": [
      "+4 units",
      "+16 units",
      "−4 units"
    ],
    "answer": 0,
    "why": "Stock change equals inflow minus outflow.",
    "objective": "Construct consistent carbon stock-flow accounts.",
    "misconception": "A declining emission rate can still increase cumulative atmospheric carbon.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "water-mass-transport",
    "title": "Watershed pollutant load and dilution",
    "level": "Applied",
    "body": "A concentration measures mass per volume, whereas pollutant load describes total mass transported per time. For a well-mixed flow with concentration C and volumetric flow Q, instantaneous load is CQ, provided units are compatible. Lower concentration can coincide with higher load if discharge increases sufficiently. Mixing calculations assume conservation of the tracked substance unless reactions, settling or other losses are modeled. Field observations require representative sampling; a single concentration reading cannot establish a watershed's total annual load.",
    "example": "A flow of 10 L/s at 2 mg/L transports 20 mg/s. A flow of 30 L/s at 1 mg/L transports 30 mg/s.",
    "task": "Compare the two fictional flows and convert each load to grams per hour.",
    "question": "Which flow has higher load?",
    "options": [
      "The 10 L/s flow",
      "The 30 L/s flow",
      "They are equal"
    ],
    "answer": 1,
    "why": "30 mg/s exceeds 20 mg/s despite lower concentration.",
    "objective": "Distinguish concentration, discharge and transported mass.",
    "misconception": "Dilution does not necessarily reduce pollutant mass transport.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "elasticity-incidence",
    "title": "Tax incidence and market elasticity",
    "level": "Research",
    "body": "Tax incidence concerns how a tax's economic burden is shared, which may differ from who legally remits it. In a simple competitive market, the relatively less elastic side tends to bear more of a small per-unit tax because it adjusts quantity less readily. The result depends on assumptions about market structure, supply and demand, adjustment time and the relevant market. A linear local approximation is not a universal policy prediction. Distributional effects require evidence about households, firms and alternatives.",
    "example": "With demand elasticity magnitude 0.5 and supply elasticity 1.5, a local competitive approximation assigns consumers 1.5/(0.5+1.5)=75% of a small tax.",
    "task": "Compare the local burden shares for three elasticity pairs; discuss the assumptions.",
    "question": "Which side bears more in the example?",
    "options": [
      "Producers",
      "Neither",
      "Consumers"
    ],
    "answer": 2,
    "why": "Demand is less elastic; the simple approximation assigns consumers 75%.",
    "objective": "Explain economic versus legal tax incidence.",
    "misconception": "Who sends payment to the government need not bear the full economic burden.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "discounted-value",
    "title": "Discounted value and intertemporal choice",
    "level": "Applied",
    "body": "Discounting represents future amounts in present-value terms using an assumed discount rate. With constant annual rate r, a future amount F received after t years has present value F/(1+r)^t. Net present value sums discounted inflows and outflows. The choice of discount rate can reflect opportunity cost, uncertainty or normative choices depending on context. Nominal cash flows require consistent nominal rates, and real flows require real rates. This classroom model is not a recommendation for a particular investment.",
    "example": "A fictional receipt of 121 tokens in two years discounted at 10% has present value 100 tokens.",
    "task": "Compare two fictional project schedules using 0%, 5% and 10% discount rates.",
    "question": "What is the example's present value?",
    "options": [
      "100 tokens",
      "121 tokens",
      "110 tokens"
    ],
    "answer": 0,
    "why": "121/(1.1²)=100.",
    "objective": "Compute discounted values and compare rate sensitivity.",
    "misconception": "A larger future amount is not always larger in present-value terms.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "preregister-analysis",
    "title": "Preregistration and analysis flexibility",
    "level": "Research",
    "body": "Preregistration records a research question, design, outcomes and planned analysis before observing the relevant results. It can reduce undisclosed flexibility and clarify which analyses were planned versus exploratory. Deviations are sometimes necessary and should be documented rather than hidden. Preregistration does not guarantee good measurement, adequate sample size, valid inference or honest execution. A transparent report distinguishes confirmatory tests from hypothesis generation and makes the analysis choices inspectable. The design should also specify exclusions, missing data and uncertainty reporting.",
    "example": "A fictional study predeclares its primary outcome as mean task time, then notices an unexpected pattern in error counts. The new analysis should be labeled exploratory.",
    "task": "Write a preregistration for a simulated study of two search procedures before viewing synthetic outcomes.",
    "question": "How should an unplanned analysis be described?",
    "options": [
      "As if planned from the beginning",
      "As exploratory, with the deviation disclosed",
      "As invalid regardless of purpose"
    ],
    "answer": 1,
    "why": "Exploration is useful when its status is accurately communicated.",
    "objective": "Distinguish planned inference from exploration.",
    "misconception": "Preregistration is not a guarantee of validity or replication.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "reproducible-computational-work",
    "title": "Reproducible computational workflows",
    "level": "Applied",
    "body": "A computational result is reproducible when another investigator can recreate it from the specified inputs, code, environment and procedure, within appropriate numerical tolerances. Recording dependency versions, random seeds, data provenance and run instructions reduces ambiguity. Reproducibility is distinct from replication with new observations and from correctness: a flawed analysis can reproduce perfectly. Sensitive data should be protected; synthetic or appropriately authorized inputs may be used to illustrate a method. A useful artifact also includes expected outputs and checks.",
    "example": "A deterministic analysis of [2,4,6] returns mean 4; a repeatable procedure records inputs, algorithm and expected result.",
    "task": "Write a small reproducibility package for a fictional model with input table, pseudocode, expected output and verification criterion.",
    "question": "What does reproducing the same result establish?",
    "options": [
      "The result must be scientifically true",
      "The model generalizes to every population",
      "The specified procedure can recreate the result"
    ],
    "answer": 2,
    "why": "Reproducibility alone does not establish correctness or external validity.",
    "objective": "Document a reproducible computation and its limits.",
    "misconception": "Reproducibility is not equivalent to independent replication.",
    "review": "original; independent review pending"
  }
];LESSONS.push(...added);const titles={"reason":"Formal logic & probabilistic inference","systems":"Network flows & dynamic stability","quant":"Calculus & statistical modeling","science":"Chemical and transport processes","build":"Verification & reliability engineering","human":"Ethics & cognitive science","compute":"Graph algorithms & robust learning","physical":"Oscillations & thermal radiation","bio":"Population genetics & assay design","earth":"Carbon & watershed accounting","economics":"Economic incidence & time valuation","research":"Preregistration & reproducible computation"};for(const d of globalThis.ORIGIN_ADVANCED_PATHS){const items=added.filter(l=>l.track===d.track);d.paths.push({id:d.track+'-depth',title:titles[d.track],lessons:items.map(({id,title,level})=>({id,title,level}))})}})();

/* Authored methods expansion. */
(()=>{const added=[
  {
    "track": "reason",
    "id": "methods-conditional-proof",
    "title": "Conditional proof and countermodels",
    "level": "Applied",
    "body": "A conditional proof establishes a conclusion under an explicitly stated assumption. In classical propositional logic, an implication is false precisely when its antecedent is true and its consequent false. An argument is invalid if there exists an assignment satisfying all premises while falsifying its conclusion. In a finite propositional truth table, checking every assignment can establish validity. A single supportive assignment cannot. In scientific reasoning, the truth of the premises must also be investigated; a formally valid inference may still rest on an inaccurate description of the world.",
    "example": "P implies Q, and Q is true. This does not entail P: choose P false and Q true.",
    "task": "Build the truth table for P implies Q, not Q; determine whether not P follows.",
    "question": "Which assignment refutes the converse?",
    "options": [
      "P false and Q true",
      "P true and Q true",
      "P true and Q false"
    ],
    "answer": 0,
    "why": "It makes the original implication and Q true while P is false.",
    "objective": "Construct and interpret countermodels.",
    "misconception": "A conclusion supported by one example is not necessarily a valid inference.",
    "review": "original; independent review pending"
  },
  {
    "track": "reason",
    "id": "methods-likelihood-ratios",
    "title": "Likelihood ratios and dependent evidence",
    "level": "Research",
    "body": "Odds express a probability p as p divided by one minus p. A likelihood ratio compares the probabilities of an observation under competing hypotheses. Bayes' rule in odds form multiplies prior odds by the likelihood ratio to obtain posterior odds. For a sequence of observations, use the appropriate conditional likelihoods; multiplying marginal ratios is justified only by suitable conditional independence assumptions. Reports derived from the same measurement are not independent confirmations. A transparent calculation states the hypotheses, prior, evidence model and dependence assumptions rather than hiding them inside a confidence score.",
    "example": "Prior odds 1:4 and likelihood ratio 4 yield posterior odds 1:1, corresponding to probability 0.5.",
    "task": "Compare two conditionally independent results with likelihood ratio 4 to a duplicated report of the first result.",
    "question": "What probability corresponds to odds 1:2?",
    "options": [
      "1/2",
      "1/3",
      "2/3"
    ],
    "answer": 1,
    "why": "There is one favorable part out of three total parts.",
    "objective": "Update odds and account for dependence.",
    "misconception": "Duplicated evidence need not increase confidence.",
    "review": "original; independent review pending"
  },
  {
    "track": "systems",
    "id": "methods-queue-averages",
    "title": "Queues and Little's law",
    "level": "Applied",
    "body": "Little's law relates the long-run average number in a stable system L, average throughput λ and average time spent W by L = λW, under appropriate averaging conditions. All quantities must refer to the same boundary and population of items. It does not require a particular service-time distribution, but is not a prediction of individual waiting times. If arrival rates persistently exceed service capacity, queues can grow and a steady-state calculation may be inappropriate. Compare actual throughput and occupancy before designing interventions.",
    "example": "A desk completes 12 visits per hour; the average visit lasts 0.25 hour. Average occupancy is three.",
    "task": "Compare two desks with the same throughput but mean visits of 15 and 25 minutes. State which measurements would reveal waiting rather than service time.",
    "question": "Throughput is 20 items/hour and mean time is 0.2 hour. What is L?",
    "options": [
      "0.01",
      "100",
      "4"
    ],
    "answer": 2,
    "why": "The product is four items on average.",
    "objective": "Relate steady-state occupancy, time and throughput.",
    "misconception": "Little's law does not predict every individual's wait.",
    "review": "original; independent review pending"
  },
  {
    "track": "systems",
    "id": "methods-delayed-feedback",
    "title": "Delayed feedback and oscillation",
    "level": "Research",
    "body": "A feedback controller adjusts a system in response to the difference between a measured state and its target. If the measurement is delayed, a response may continue after the current error has changed sign. Consider a discrete teaching model e(n+1)=e(n)−g e(n−1), with stipulated gain g and initial errors e(0)=e(1)=1. A sequence of computed states helps distinguish convergence, oscillation and growing error. The sign of the correction does not itself establish stability. Actual controllers require a system model, measurement assumptions and verification under operating conditions.",
    "example": "With g=0.5 the sequence starts 1, 1, 0.5, 0, −0.25, −0.25.",
    "task": "Compute eight updates at gains 0.25 and 1.25; compare whether magnitudes shrink or grow.",
    "question": "If current error is 0.5, preceding error 1, and gain 0.5, what is next?",
    "options": [
      "0",
      "0.25",
      "1"
    ],
    "answer": 0,
    "why": "Substitution gives 0.5−0.5×1=0.",
    "objective": "Analyze a delayed correction recurrence.",
    "misconception": "Negative feedback does not guarantee stability.",
    "review": "original; independent review pending"
  },
  {
    "track": "quant",
    "id": "methods-quadrature",
    "title": "Riemann sums and numerical integration",
    "level": "Applied",
    "body": "Integration represents accumulated change when a rate varies across an interval. Divide an interval into equal subintervals of width Δx, evaluate the function at selected points, and sum the products f(xᵢ)Δx. For a continuous function on a closed bounded interval, these Riemann sums converge to the definite integral as the partition becomes finer. On an increasing function, left and right endpoint sums provide lower and upper bounds respectively. Midpoint estimates may be more accurate but are not always bounds. An approximation should include a justified accuracy assessment.",
    "example": "For f(x)=x² on [0,2], four equal subintervals give left sum 1.75 and right sum 3.75; exact integral is 8/3.",
    "task": "Compute the midpoint estimate with four and eight subintervals and compare absolute errors.",
    "question": "For f(x)=x² on [0,2] with two subintervals, what is the left sum?",
    "options": [
      "4",
      "1",
      "2"
    ],
    "answer": 1,
    "why": "Width is one; the left endpoints are zero and one.",
    "objective": "Calculate and assess numerical integral estimates.",
    "misconception": "A smaller step size is not by itself a certificate of accuracy.",
    "review": "original; independent review pending"
  },
  {
    "track": "quant",
    "id": "methods-group-weights",
    "title": "Weighted means and subgroup aggregation",
    "level": "Research",
    "body": "An overall arithmetic mean must account for the sizes of the groups being combined. For disjoint groups with means mᵢ and counts nᵢ, the combined mean is Σnᵢmᵢ/Σnᵢ, provided the same measurement is used. An unweighted mean of group means assigns equal importance to each group, which may answer a different question. Frequency weights, survey weights and precision weights have distinct interpretations. A combined average can hide subgroup patterns, and changing the proportions of groups can change the aggregate even if their separate means remain fixed.",
    "example": "Ten observations average 60 and thirty average 80. The combined mean is 75, not 70.",
    "task": "Construct two tables with unchanged subgroup means but different group counts; compare overall means.",
    "question": "Five observations average 4 and fifteen average 8. What is the combined mean?",
    "options": [
      "6",
      "8",
      "7"
    ],
    "answer": 2,
    "why": "The weighted total is 140, divided by 20.",
    "objective": "Choose appropriate aggregation weights.",
    "misconception": "Averaging group means equally is not generally equivalent to averaging observations.",
    "review": "original; independent review pending"
  },
  {
    "track": "science",
    "id": "methods-decay-kinetics",
    "title": "First-order change and half-life",
    "level": "Applied",
    "body": "A first-order decay model assumes the rate of decrease of an amount N is proportional to the amount remaining: dN/dt=−kN, with constant positive k. Separation and integration yield N(t)=N₀ exp(−kt). Half-life is ln(2)/k. Equal half-life intervals remove equal fractions, not equal absolute amounts. The relationship is a useful idealization, but not a universal description of every decreasing process. State the time units, initial amount, and whether any additional sources or background signals exist. Use observations to test the model rather than assuming every decrease is exponential.",
    "example": "An initial 80 units with a four-hour half-life leaves 40 after four hours and 20 after eight.",
    "task": "Tabulate remaining amount and amount lost over three half-life intervals; compare the successive losses.",
    "question": "What fraction remains after three half-lives?",
    "options": [
      "1/8",
      "1/3",
      "1/6"
    ],
    "answer": 0,
    "why": "The remaining fraction is (1/2)³.",
    "objective": "Derive and interpret exponential decay.",
    "misconception": "Half-life is not the loss of a constant absolute amount.",
    "review": "original; independent review pending"
  },
  {
    "track": "science",
    "id": "methods-thermal-mixing",
    "title": "Thermal mixing and heat capacity",
    "level": "Applied",
    "body": "When two objects exchange heat in a thermally isolated system without phase changes, the energy lost by the warmer object equals the energy gained by the cooler one. For constant specific heat c, a temperature change ΔT corresponds to an energy change mcΔT. Setting the sum to zero gives a weighted mean of starting temperatures, with heat capacities mc as weights. The model assumes negligible container heat capacity and no energy exchange with the surroundings. Temperature and total thermal energy describe different quantities; identical temperatures do not imply identical stored energy.",
    "example": "One kilogram at 60°C mixed with three kilograms of the same material at 20°C gives 30°C in the ideal model.",
    "task": "Find final temperature when the heat capacities are in ratio 2:1 and starting temperatures are 50°C and 20°C. Check the range.",
    "question": "Equal heat capacities start at 10°C and 50°C. What is final temperature?",
    "options": [
      "40°C",
      "30°C",
      "60°C"
    ],
    "answer": 1,
    "why": "Equal heat-capacity weights give the arithmetic mean.",
    "objective": "Use energy conservation to model mixing.",
    "misconception": "Temperature cannot generally be averaged without thermal weights.",
    "review": "original; independent review pending"
  },
  {
    "track": "build",
    "id": "methods-tolerance-stacks",
    "title": "Dimensional tolerances and worst-case clearance",
    "level": "Applied",
    "body": "Manufactured parts vary from their nominal dimensions. A tolerance specifies allowed values, not a probability distribution. For a linear assembly dimension D=A+B−C, worst-case bounds use the allowed extreme values with the signs of each term. No independence or normal-distribution assumption is needed for those bounds. A statistical tolerance analysis instead requires a justified distribution and dependence model. Design review should connect each dimensional requirement to an actual function and a suitable inspection method. Nominal fit is not sufficient if permitted extremes can prevent assembly.",
    "example": "A=20±0.2 mm and B=10±0.1 mm give A+B between 29.7 and 30.3 mm.",
    "task": "Calculate minimum clearance C−A−B for C=31±0.2 mm; compare with a required 0.4 mm.",
    "question": "Maximum of 10±0.1 mm plus 5±0.2 mm?",
    "options": [
      "15.1 mm",
      "14.7 mm",
      "15.3 mm"
    ],
    "answer": 2,
    "why": "Add upper bounds 10.1 and 5.2.",
    "objective": "Calculate worst-case assembly bounds.",
    "misconception": "A tolerance is not automatically a standard deviation.",
    "review": "original; independent review pending"
  },
  {
    "track": "build",
    "id": "methods-conversion-chains",
    "title": "Efficiency in energy conversion chains",
    "level": "Applied",
    "body": "Efficiency is useful output energy divided by input energy for a stated boundary and interval. When stages operate in series and each useful output becomes the next input, their efficiencies multiply. Energy not counted as useful output may leave the intended pathway as heat, sound or other forms; energy is conserved across an adequately defined boundary. Efficiency differs from power and total consumption. Compare designs at equivalent useful outputs and operating conditions. Even a higher efficiency may accompany higher total consumption if demand or operating duration increases.",
    "example": "A 100 J input passes through efficiencies 0.8 and 0.75, producing 60 J useful output.",
    "task": "Compare upgrading either stage to 0.9; calculate output and losses, and identify the larger gain.",
    "question": "Two consecutive 90% stages retain what percentage?",
    "options": [
      "81%",
      "90%",
      "180%"
    ],
    "answer": 0,
    "why": "Multiply 0.9 by 0.9.",
    "objective": "Compute and interpret conversion efficiency.",
    "misconception": "Sequential efficiencies do not add.",
    "review": "original; independent review pending"
  },
  {
    "track": "human",
    "id": "methods-epistemic-virtue",
    "title": "Intellectual humility and justified belief",
    "level": "Foundation",
    "body": "Intellectual humility is the willingness to recognize the limits of one's knowledge and revise beliefs when reasons warrant revision. It does not require treating every claim as equally justified. A learner may hold a conclusion confidently while acknowledging its assumptions and possible counterevidence. Intellectual courage, honesty, care and fair consideration support inquiry but do not replace verification. Productive disagreement separates the evidence for a claim from a person's status or sincerity. A reasoned response to criticism can retain the parts of a conclusion that remain supported while correcting the parts that do not.",
    "example": "A learner finds a counterexample and narrows a claim rather than discarding every previous finding.",
    "task": "Write a claim, state what evidence could change your confidence, then distinguish a relevant criticism from an irrelevant attack.",
    "question": "Which action demonstrates intellectual humility?",
    "options": [
      "Accept every view equally",
      "Revise when warranted by evidence",
      "Refuse all judgments"
    ],
    "answer": 1,
    "why": "Humility supports justified but revisable judgments.",
    "objective": "Practice calibrated confidence and fair revision.",
    "misconception": "Humility does not mean abandoning justified beliefs.",
    "review": "original; independent review pending"
  },
  {
    "track": "human",
    "id": "methods-decision-framing",
    "title": "Framing and decision consistency",
    "level": "Applied",
    "body": "A framing effect occurs when equivalent descriptions of a choice produce different judgments. Gain and loss frames may describe identical numerical outcomes while emphasizing different aspects. Such observations challenge assumptions about description-invariant preferences. A change in one person's choice is not sufficient to diagnose irrationality: participants may infer different contexts or interpret uncertainty differently. A careful study presents genuinely equivalent choices, balances assignment across conditions and avoids confusing presentation with changed information. Record choice distributions and uncertainty, and do not extrapolate from a small convenience sample to all people.",
    "example": "Saving 60 of 100 units and losing 40 describe the same binary allocation.",
    "task": "Construct equivalent gain and loss descriptions; propose a comparison study and a check that participants interpreted them consistently.",
    "question": "What must be held constant to isolate framing?",
    "options": [
      "Only word order",
      "Every person's preference",
      "Underlying outcomes and probabilities"
    ],
    "answer": 2,
    "why": "If outcomes or probabilities differ, the underlying choices differ.",
    "objective": "Distinguish descriptions from decision structure.",
    "misconception": "Different descriptions are not always equivalent if they change facts.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "methods-hash-collisions",
    "title": "Hash tables and collision handling",
    "level": "Applied",
    "body": "A hash function maps keys into a finite set of bucket indices. When possible keys outnumber buckets, some keys must collide. Separate chaining stores multiple keys in one bucket; open addressing examines alternative positions under a probing rule. With suitable hashing and load assumptions, expected lookup performance can be good, although worst-case performance can be worse. Equality of hash values does not imply equality of keys. A correct implementation compares actual keys and handles insertion, lookup, deletion and resizing consistently. Test both ordinary input and deliberately colliding keys.",
    "example": "Using h(k)=k mod 5, the keys 2, 7 and 12 all map to bucket 2.",
    "task": "Trace the insertion and lookup of 3, 8, 13 and 4 in five buckets; record chain lengths.",
    "question": "What is h(17) when h(k)=k mod 5?",
    "options": [
      "2",
      "3",
      "5"
    ],
    "answer": 0,
    "why": "The remainder of 17 divided by five is two.",
    "objective": "Trace collision handling and full-key comparison.",
    "misconception": "Matching hash values do not establish matching keys.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "methods-threshold-evaluation",
    "title": "Classifier thresholds and error trade-offs",
    "level": "Research",
    "body": "A binary classifier can convert scores into predictions using a threshold. Lowering that threshold expands or preserves the set predicted positive. For fixed labeled examples, both true and false positive counts can therefore increase or stay unchanged. Precision equals TP/(TP+FP) when predicted positives exist; recall equals TP/(TP+FN) when actual positives exist. Precision need not change monotonically. A suitable threshold depends on error costs, intended use and evaluation population. Scores are not necessarily calibrated probabilities. Evaluate on held-out data and report the underlying counts.",
    "example": "Positive scores 0.9,0.7,0.3; negative scores 0.8,0.4,0.2. At threshold 0.6: TP=2, FP=1, FN=1, TN=2.",
    "task": "Compute matrices at thresholds 0.2, 0.6 and 0.85; compare precision and recall where defined.",
    "question": "Recall at threshold 0.6?",
    "options": [
      "1/3",
      "2/3",
      "1"
    ],
    "answer": 1,
    "why": "Two of the three actual positives are recovered.",
    "objective": "Evaluate thresholds and distinguish error types.",
    "misconception": "Lower thresholds do not guarantee higher precision.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "methods-geometric-flux",
    "title": "Geometric spreading and inverse-square flux",
    "level": "Applied",
    "body": "An ideal isotropic point source emitting constant power P distributes it over a sphere of area 4πr² at distance r. In a lossless medium its flux is P/(4πr²). Doubling distance reduces flux to one quarter while total power crossing a sphere stays the same. The model assumes effectively pointlike isotropic emission and no attenuation. Extended sources, directed beams and absorbing media can differ. Distinguish intrinsic source power from detector power, which also depends on detector area and orientation. State the reference distance before comparing ratios.",
    "example": "A detector reads eight relative flux units at d. At 2d the ideal flux is two units.",
    "task": "Calculate relative flux at distance ratios 0.5, 1, 2 and 3; discuss detector area.",
    "question": "At three times the reference distance, what fraction remains?",
    "options": [
      "1/3",
      "1/6",
      "1/9"
    ],
    "answer": 2,
    "why": "The dependence is inverse square.",
    "objective": "Derive and apply geometric flux scaling.",
    "misconception": "Lower observed flux does not prove lower source power.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "methods-phase-interference",
    "title": "Superposition and two-wave interference",
    "level": "Research",
    "body": "In a linear wave model, total displacement is the sum of individual displacements. Two sinusoidal waves of amplitude A and equal frequency with phase difference φ combine as A sin θ+A sin(θ+φ)=2A cos(φ/2) sin(θ+φ/2). The magnitude of the resulting amplitude is the absolute value of 2A cos(φ/2). Equal phases reinforce and opposite phases cancel at the modeled point. Local cancellation does not imply energy destruction; energy transfer and spatial distribution depend on the physical system and sources. The model assumes linear superposition.",
    "example": "For A=1 cm and φ=π, the ideal combined displacement is zero at the selected point.",
    "task": "Compare phase differences 0, π/2 and π, and sketch the resulting amplitudes.",
    "question": "A=2 cm, φ=0. What is the resultant amplitude?",
    "options": [
      "4 cm",
      "2 cm",
      "0 cm"
    ],
    "answer": 0,
    "why": "Identical in-phase displacements add to twice the amplitude.",
    "objective": "Apply linear superposition and phase relationships.",
    "misconception": "Destructive interference does not destroy energy.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "methods-saturation-kinetics",
    "title": "Enzyme saturation and initial reaction rates",
    "level": "Applied",
    "body": "The Michaelis–Menten model describes an initial reaction velocity v=Vmax[S]/(Km+[S]) under specific kinetic assumptions. When substrate concentration equals Km, velocity is half Vmax. Increasing substrate produces diminishing gains as the modeled rate approaches saturation. Km is a kinetic parameter and is not universally a binding dissociation constant. Rate measurements need appropriate conditions, controlled enzyme concentration and temperature. A saturation curve alone does not uniquely establish a molecular mechanism. The following exercise uses dimensionless teaching quantities, not an actual experimental protocol or a medical recommendation.",
    "example": "With Vmax=12 and Km=2, substrate level two gives velocity six.",
    "task": "Compute velocities at substrate levels 0, 1, 2, 4 and 8, and explain the limit.",
    "question": "At [S]=3Km, what fraction of Vmax is predicted?",
    "options": [
      "1/3",
      "3/4",
      "1/4"
    ],
    "answer": 1,
    "why": "Substituting gives 3/(1+3)=3/4.",
    "objective": "Interpret a saturation relationship.",
    "misconception": "Doubling substrate does not always double velocity.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "methods-screening-evidence",
    "title": "Screening evidence and population base rates",
    "level": "Research",
    "body": "A screening result's interpretation depends on prevalence and on sensitivity and specificity in the relevant population. Sensitivity is the probability of a positive result among cases; specificity is the probability of a negative result among noncases. Positive predictive value is the fraction of positive results belonging to cases. For a rare condition, a modest false-positive rate can produce more false positives than true positives. Actual population estimates need suitable validation and uncertainty analysis. Invented teaching figures cannot establish an individual diagnosis or substitute for professional evaluation.",
    "example": "Of 1000 fictional people, 20 have a condition. At 90% sensitivity and specificity, expected positives include 18 true and 98 false positives.",
    "task": "Repeat at 10% prevalence with the same rates; compare predictive values and explain the changed denominator.",
    "question": "Expected false positives in the original example?",
    "options": [
      "18",
      "2",
      "98"
    ],
    "answer": 2,
    "why": "Ten percent of 980 noncases is 98.",
    "objective": "Calculate expected screening counts and explain base rates.",
    "misconception": "Sensitivity is not the probability of a condition given a positive test.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "methods-residence-scale",
    "title": "Reservoirs and residence-time scales",
    "level": "Applied",
    "body": "A reservoir stores material while flows enter and leave. Under steady-state conditions with stock S and constant total outflow Q, the ratio S/Q is an inventory-based residence-time scale. In an ideal well-mixed constant-volume reservoir, an initial conservative tracer pulse decays exponentially as it is replaced by tracer-free inflow. Actual reservoirs can have multiple pathways, stagnant zones and varying flows, producing a distribution of travel times. The inventory divided by outflow is not the exact age of every particle. State the boundary, units and steady-state assumption before using the estimate.",
    "example": "A reservoir contains 1200 L with balanced inflow and outflow of 100 L/h. Its scale is 12 hours.",
    "task": "Compare the residence-time scale after doubling volume versus doubling outflow, and describe a limitation of complete mixing.",
    "question": "For 900 L and 150 L/h, what is S/Q?",
    "options": [
      "6 h",
      "0.167 h",
      "1050 h"
    ],
    "answer": 0,
    "why": "Volume divided by flow has units of time.",
    "objective": "Estimate residence-time scales and qualify them.",
    "misconception": "Residence time does not guarantee identical travel time for all particles.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "methods-trophic-transfer",
    "title": "Ecological energy flow and trophic transfer",
    "level": "Applied",
    "body": "An ecological energy budget accounts for rates of energy entering, moving through and leaving a defined system. If production P at one trophic level contributes fraction e to production at the next level, a simple chain has Pnext=eP. Repeated equal transfer fractions yield geometric decline. Actual fractions depend on organisms, food webs and measurement conventions; no single percentage applies universally. Production rates must have matching units and time intervals. Energy flows through ecosystems while materials may cycle. A food web can include multiple paths rather than a single sequence.",
    "example": "A toy chain begins at 1000 production units/year. Transfer fractions 0.2 and 0.1 yield 200 and 20.",
    "task": "Compare two chains with different transfer fractions and discuss why energy budgets cannot alone determine population sizes.",
    "question": "Two transfers each retain 20%. What fraction remains?",
    "options": [
      "20%",
      "4%",
      "40%"
    ],
    "answer": 1,
    "why": "The product of two fractions of 0.2 is 0.04.",
    "objective": "Track energy transfer and acknowledge variable efficiencies.",
    "misconception": "There is no universal fixed transfer percentage.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "methods-contribution-margin",
    "title": "Break-even and contribution margin",
    "level": "Applied",
    "body": "In a simple linear cost model, fixed cost F remains constant over a specified output range, variable cost v is constant per unit, and revenue per unit is p. Profit is (p−v)q−F. If p exceeds v, break-even quantity is F/(p−v), rounded upward when units are indivisible and the aim is nonnegative profit. If margin is nonpositive with positive fixed cost, increasing quantity cannot produce break-even in this model. Demand, capacity, taxes and nonlinear costs may invalidate the assumptions. A conditional calculation is not evidence of commercial viability.",
    "example": "F=120 tokens, p=10 and v=4 give break-even 20 units.",
    "task": "Compare variable costs 4 and 6; assess both when expected demand is only 18 units.",
    "question": "F=100, p=8, v=3. What is break-even quantity?",
    "options": [
      "12.5",
      "33.33",
      "20"
    ],
    "answer": 2,
    "why": "Fixed cost divided by contribution margin gives 100/5.",
    "objective": "Calculate break-even under linear assumptions.",
    "misconception": "Revenue is not profit or guaranteed demand.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "methods-regret-decisions",
    "title": "Scenario decisions and minimax regret",
    "level": "Research",
    "body": "A payoff table specifies the outcome of each feasible action under each scenario. Regret is the difference between the best available payoff in that scenario and the payoff for a selected action. Minimax regret chooses an action with the smallest maximum regret over the listed scenarios. It does not require scenario probabilities, but depends on the included scenarios and alternatives. Expected value answers a different question using probability weights. Neither rule automatically represents a person's values, risk tolerance or constraints. Compare them transparently and distinguish assumed payoffs from evidence.",
    "example": "A yields 80 or 10, B yields 50 or 40. Scenario maxima are 80 and 40; both actions have maximum regret 30.",
    "task": "Add C yielding 65 or 30. Calculate regrets for every action; compare with expected value at equal probabilities.",
    "question": "Maximum regret for C?",
    "options": [
      "15",
      "10",
      "30"
    ],
    "answer": 0,
    "why": "Regrets are 15 and 10, so the maximum is 15.",
    "objective": "Construct and interpret a regret table.",
    "misconception": "Minimax regret is not expected-value maximization.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "methods-calibration-bias",
    "title": "Repeatability, systematic bias and calibration",
    "level": "Applied",
    "body": "Repeatability concerns agreement among measurements made under specified repeated conditions. A precise instrument can consistently report a biased value; precision alone does not establish accuracy. Compare readings against suitable references, state units and resolution, and distinguish systematic offsets from random variation. Calibration may identify a relationship between readings and reference values but cannot remove every uncertainty. Averaging repeated readings may reduce independent random error without removing systematic bias. A credible measurement record identifies reference uncertainty, environmental conditions and the limits of any correction applied.",
    "example": "A fictional scale reads 10.2,10.2,10.3 g for a stipulated reference of 10.0 g. Mean is about 10.233 g.",
    "task": "Calculate estimated offset, propose a second reference point, and explain why one correction might not apply across a range.",
    "question": "Tightly clustered readings exceed a known reference. What follows?",
    "options": [
      "Necessary accuracy",
      "Possible systematic bias despite repeatability",
      "Identical future readings"
    ],
    "answer": 1,
    "why": "Repeatability and reference agreement are distinct.",
    "objective": "Separate random variation from systematic bias.",
    "misconception": "Averaging does not automatically remove systematic offset.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "methods-causal-graphs",
    "title": "Causal diagrams and confounding",
    "level": "Research",
    "body": "A directed acyclic graph represents hypothesized causal relations among variables. A confounder is a common cause of an exposure and an outcome that can create associations not attributable solely to the exposure's effect. Adjusting for suitable pre-exposure common causes may block noncausal paths under specified assumptions. Adjusting indiscriminately can introduce bias, for example when conditioning on a collider caused by two other variables. A graph expresses assumptions rather than proving them. Study design, measurement validity and sensitivity to unmeasured causes determine how credible a causal interpretation is.",
    "example": "Prior achievement influences tutoring enrollment and later scores in a fictional study. An unadjusted difference mixes selection and possible effects.",
    "task": "Draw the hypothesized arrows, describe an adjustment strategy and identify an unmeasured variable that could invalidate it.",
    "question": "A common cause of exposure and outcome is called what here?",
    "options": [
      "Only an outcome",
      "A collider by definition",
      "A confounder"
    ],
    "answer": 2,
    "why": "A common cause can create a noncausal association.",
    "objective": "Represent confounding and distinguish association from causal claims.",
    "misconception": "Controlling every available variable is not always appropriate.",
    "review": "original; independent review pending"
  }
];
const names={"reason":"Proof and evidence updating","systems":"Queueing and delayed feedback","quant":"Numerical methods and aggregation","science":"Kinetics and thermal balance","build":"Tolerances and energy conversion","human":"Intellectual judgment and framing","compute":"Data structures and classifier evaluation","physical":"Radiation and interference","bio":"Enzyme kinetics and screening evidence","earth":"Reservoirs and ecological energy","economics":"Viability and scenario decisions","research":"Measurement and causal inference"};
LESSONS.push(...added);for(const d of globalThis.ORIGIN_ADVANCED_PATHS){const items=added.filter(l=>l.track===d.track);d.paths.push({id:d.track+'-methods',title:names[d.track],lessons:items.map(({id,title,level})=>({id,title,level}))})}})();

/* Authored theoretical foundations and advanced inquiry. */
(()=>{const added=[
  {
    "track": "reason",
    "id": "theory-disjunction-elimination",
    "title": "Disjunction elimination and case analysis",
    "level": "Applied",
    "body": "A proof by cases starts from alternatives known to cover the relevant possibilities. If each alternative separately implies the same conclusion, the conclusion follows without identifying which alternative actually holds. In propositional logic, P or Q, P implies R, and Q implies R together entail R. The alternatives need not be mutually exclusive, but they must cover every permitted case. A common mistake is to prove a claim for several examples and overlook another allowed case. For an empirical decision, also ask whether the classification itself is supported by observations.",
    "example": "An integer is even or odd. Squaring an even integer gives an even result, while squaring an odd integer gives an odd result. Each case proves that parity is preserved.",
    "task": "Prove that the product of any two consecutive integers is even. Divide into cases according to the parity of the first integer.",
    "question": "What property must the alternatives have in a proof by cases?",
    "options": [
      "They must be equally probable",
      "They must cover all permitted cases",
      "They must have identical premises"
    ],
    "answer": 1,
    "why": "Coverage is essential; the conclusion must follow in every allowed case.",
    "objective": "Construct an exhaustive proof by cases.",
    "misconception": "A collection of examples need not exhaust the possible cases.",
    "review": "original; independent review pending"
  },
  {
    "track": "reason",
    "id": "theory-abductive-comparison",
    "title": "Abductive inference and competing explanations",
    "level": "Research",
    "body": "Abductive reasoning compares candidate explanations for observations. Unlike deductive entailment, the selection of an explanation generally remains revisable as evidence and alternatives change. A useful comparison asks what each hypothesis predicts, which observations it explains, how much unsupported structure it adds, and whether a new test can distinguish it from rivals. Simplicity is a defeasible consideration rather than an automatic guarantee of truth. A hypothesis that accommodates every outcome after the fact may offer little predictive discrimination. Keep the hypothesis space explicit, and avoid treating the best explanation considered so far as necessarily the true explanation.",
    "example": "A clock stops. A depleted battery and a damaged mechanism both explain the observation. A suitable independent power test could help distinguish them.",
    "task": "Construct two competing explanations for unexpectedly slow fictional software. State a prediction unique to each and identify a discriminating measurement.",
    "question": "Why is an explanation that fits an observation not necessarily established?",
    "options": [
      "Other explanations may fit the same observation",
      "Observations never support explanations",
      "The simplest explanation is always false"
    ],
    "answer": 0,
    "why": "Shared predictions leave alternatives unresolved.",
    "objective": "Compare explanations using distinct testable predictions.",
    "misconception": "Inference to a plausible explanation is not deductive proof.",
    "review": "original; independent review pending"
  },
  {
    "track": "systems",
    "id": "theory-hysteresis",
    "title": "Hysteresis and history-dependent systems",
    "level": "Applied",
    "body": "Some systems respond differently to the same input depending on their previous state. Hysteresis occurs when transitions depend on the direction or history of change, so a single instantaneous input-output function cannot describe the full behavior. Consider a thermostat with separate switch-on and switch-off thresholds. Between those thresholds, the output retains its previous state. This can reduce rapid switching caused by small fluctuations around a target. The appropriate model includes a state variable and an update rule. Hysteresis is not merely a time delay: it represents distinct switching conditions, although real systems may exhibit both.",
    "example": "A cooling device switches on at 26°C or higher, switches off at 24°C or lower, and otherwise retains its state. At 25°C it may be on or off.",
    "task": "Starting off, trace the controller at 23, 25, 26, 25, 24 and 25°C. Compare with a single-threshold controller.",
    "question": "At 25°C after cooling from 27°C, what is the device state?",
    "options": [
      "Off",
      "Undefined in the stipulated model",
      "On"
    ],
    "answer": 2,
    "why": "After switching on above 26°C, it stays on until reaching 24°C or below.",
    "objective": "Trace a state-dependent switching rule.",
    "misconception": "The current input alone may not determine the output.",
    "review": "original; independent review pending"
  },
  {
    "track": "systems",
    "id": "theory-dependency-cascades",
    "title": "Dependency graphs and cascading failures",
    "level": "Research",
    "body": "A dependency graph represents which components require other components to provide a defined function. If a service depends on a database and a shared power source, failure of either required dependency can disable the service even if its own software remains intact. Multiple services may fail together because they share a dependency. Counting affected nodes without tracing the failure logic can misidentify the initiating fault. Model each node's required inputs, distinguish AND dependencies from redundant OR alternatives, and inspect the consequences of removing a node. This graph is an idealization; actual recovery, capacity, timing and correlated failures require further evidence.",
    "example": "A and B both require P; C requires either A or B. Removing A alone leaves C available, but removing P disables both A and B and therefore C.",
    "task": "Draw the dependency graph. Compare removal of P, A and B; propose an independent alternative for P and identify a remaining shared dependency.",
    "question": "Which failure disables both A and B in the example?",
    "options": [
      "Failure of A alone",
      "Failure of P",
      "Failure of C"
    ],
    "answer": 1,
    "why": "P is a necessary common dependency of A and B.",
    "objective": "Trace conditional availability through a dependency graph.",
    "misconception": "Two alternatives are not independent merely because they have different names.",
    "review": "original; independent review pending"
  },
  {
    "track": "quant",
    "id": "theory-eigen-directions",
    "title": "Eigenvectors and invariant directions",
    "level": "Applied",
    "body": "A linear transformation represented by a square matrix may have directions in which a nonzero vector is mapped to a scalar multiple of itself. Such a vector is an eigenvector and the scalar is its eigenvalue: Av=λv. The zero vector is excluded because it would satisfy the equation for every scalar without identifying a direction. An eigenvalue can be negative, reversing orientation, or zero, collapsing the vector to zero. Eigenvectors describe special behavior of a transformation, not necessarily all directions. A matrix need not have a full set of independent real eigenvectors; its algebraic structure matters.",
    "example": "For the diagonal matrix with entries 3 and 2, vector (1,0) maps to (3,0), while (0,1) maps to (0,2). Their eigenvalues are 3 and 2.",
    "task": "Apply that matrix to (1,1) and determine whether it is an eigenvector. Explain geometrically why the result differs from the coordinate directions.",
    "question": "For diag(3,2), what eigenvalue belongs to (0,1)?",
    "options": [
      "2",
      "3",
      "0"
    ],
    "answer": 0,
    "why": "Multiplication gives (0,2)=2(0,1).",
    "objective": "Recognize invariant directions and verify eigenpairs directly.",
    "misconception": "Not every vector is an eigenvector of a given matrix.",
    "review": "original; independent review pending"
  },
  {
    "track": "quant",
    "id": "theory-finite-difference-derivatives",
    "title": "Finite differences and derivative approximation",
    "level": "Research",
    "body": "A derivative describes the local rate of change of a differentiable function. A forward difference uses [f(x+h)−f(x)]/h to estimate that rate at x. A central difference uses [f(x+h)−f(x−h)]/(2h). For sufficiently smooth functions, Taylor expansion shows a leading truncation error typically proportional to h for the forward rule and h squared for the central rule. These statements require the corresponding derivative bounds near x. In finite-precision arithmetic, very small h can amplify rounding or measurement error. Numerical differentiation therefore involves a balance rather than a universal command to choose the smallest available step.",
    "example": "For f(x)=x² at x=2 with h=0.1, the forward estimate is 4.1 and the central estimate is exactly 4 in exact arithmetic.",
    "task": "For f(x)=x³ at x=1, calculate forward and central differences for h=0.1 and compare them with the exact derivative 3.",
    "question": "What is the forward difference for x² at x=2 with h=0.5?",
    "options": [
      "4",
      "5",
      "4.5"
    ],
    "answer": 2,
    "why": "(2.5²−2²)/0.5=4.5.",
    "objective": "Compare numerical derivative estimates and distinguish truncation from roundoff.",
    "misconception": "Smaller h does not guarantee smaller total numerical error.",
    "review": "original; independent review pending"
  },
  {
    "track": "science",
    "id": "theory-limiting-reactants",
    "title": "Stoichiometry and limiting reactants",
    "level": "Applied",
    "body": "A balanced chemical equation specifies relative amounts of reactants consumed and products formed under the stated reaction model. Convert each initial amount into moles, then divide by its stoichiometric coefficient to find the maximum reaction extent that each reactant could support. The smallest value determines the limiting reactant or jointly limiting reactants. The theoretical product amount is its coefficient multiplied by that extent. This calculation assumes the reaction proceeds to the specified completion without competing reactions or losses. The actual yield can be lower, and the equation alone does not establish a practical procedure or its safety.",
    "example": "For the fictional reaction 2A+B→3C, starting with 5 mol A and 2 mol B gives maximum extent 2 mol; theoretical C is 6 mol and 1 mol A remains.",
    "task": "Repeat the calculation for 4 mol A and 3 mol B. Find theoretical product and unused reactant.",
    "question": "For 2A+B→3C, with 2 mol A and 2 mol B, theoretical C is?",
    "options": [
      "6 mol",
      "3 mol",
      "2 mol"
    ],
    "answer": 1,
    "why": "A permits extent one mole and limits the formation of three moles C.",
    "objective": "Use balanced coefficients to calculate theoretical reaction extent.",
    "misconception": "The smaller initial mole amount is not always the limiting reactant.",
    "review": "original; independent review pending"
  },
  {
    "track": "science",
    "id": "theory-ideal-gas-state",
    "title": "Ideal gas states and proportional relationships",
    "level": "Applied",
    "body": "The ideal gas equation PV=nRT connects pressure, volume, amount of substance and absolute temperature in an equilibrium state. For a fixed amount of ideal gas at constant temperature, pressure is inversely proportional to volume. At constant volume, pressure scales with absolute temperature. These relationships compare states and do not determine the energy transferred along an unspecified process. Use consistent units and kelvin for temperature ratios. Real gases can depart from ideal behavior, especially when interactions and molecular volume become important. This mathematical exercise neither establishes a real container's pressure rating nor supplies an experimental procedure.",
    "example": "At fixed amount and temperature, halving volume doubles ideal pressure. At fixed volume, increasing temperature from 300 K to 450 K multiplies pressure by 1.5.",
    "task": "Compare two ideal states in which volume doubles and absolute temperature triples while amount stays fixed. Compute the pressure ratio.",
    "question": "At fixed amount and volume, temperature changes from 300 K to 600 K. Pressure becomes?",
    "options": [
      "Half",
      "Four times",
      "Twice"
    ],
    "answer": 2,
    "why": "P is proportional to absolute temperature when n and V are fixed.",
    "objective": "Apply state-variable ratios under specified constraints.",
    "misconception": "Celsius temperature ratios cannot be substituted for absolute-temperature ratios.",
    "review": "original; independent review pending"
  },
  {
    "track": "build",
    "id": "theory-safety-factor-models",
    "title": "Design margins and simplified safety factors",
    "level": "Applied",
    "body": "A safety factor is a ratio used in some engineering design methods to compare a specified capacity with a corresponding demand. In a simple static teaching model, a member with capacity C and anticipated load L has ratio C/L. This arithmetic alone cannot establish a safe design. Capacity and load must be defined for compatible failure modes, conditions and units, and an applicable design standard may instead require partial factors, load combinations or other criteria. Fatigue, impact, variability, deterioration and uncertainty can invalidate a single static comparison. A responsible design review identifies the governing failure modes and independent verification requirements.",
    "example": "A fictional component has stipulated capacity 900 N and demand 300 N, giving a capacity-to-demand ratio of 3.",
    "task": "Compare stipulated ratios for 900 N capacity under 300, 450 and 600 N demand. Explain why these numbers cannot certify a real structure.",
    "question": "For a stipulated capacity of 800 N and demand of 400 N, the simple ratio is?",
    "options": [
      "2",
      "0.5",
      "400"
    ],
    "answer": 0,
    "why": "Capacity divided by demand equals two.",
    "objective": "Calculate a simplified margin and identify its limits.",
    "misconception": "A positive design margin is not a certification of actual safety.",
    "review": "original; independent review pending"
  },
  {
    "track": "build",
    "id": "theory-measurement-error-budget",
    "title": "Measurement uncertainty and error budgets",
    "level": "Research",
    "body": "An error budget documents the sources contributing to uncertainty in a derived measurement. Suppose D=A+B, and the two inputs have independent zero-mean measurement errors with standard deviations σA and σB. Under the additive model, the variance of the sum is σA²+σB², giving standard deviation equal to the square root of that sum. If errors are correlated, covariance contributes twice to the variance. Worst-case tolerance bounds answer a different question and cannot be replaced automatically by a standard deviation. Report the measurement model, assumptions, units, calibration evidence and meaning of uncertainty before interpreting the result.",
    "example": "Independent standard deviations 0.3 mm and 0.4 mm give a sum standard deviation of 0.5 mm; deterministic bounds of ±0.3 and ±0.4 mm instead permit a worst-case sum deviation of ±0.7 mm.",
    "task": "Calculate the independent uncertainty for 0.6 and 0.8 mm. Compare with worst-case additive bounds of those magnitudes.",
    "question": "Which extra quantity matters when additive measurement errors are correlated?",
    "options": [
      "Number of decimal places only",
      "Covariance of the errors",
      "The measurement's display color"
    ],
    "answer": 1,
    "why": "Variance of a sum includes twice the covariance.",
    "objective": "Distinguish independent variance propagation from deterministic tolerances.",
    "misconception": "Root-sum-square is not a universal worst-case bound.",
    "review": "original; independent review pending"
  },
  {
    "track": "human",
    "id": "theory-moral-luck",
    "title": "Moral luck and outcome-sensitive judgment",
    "level": "Research",
    "body": "The problem of moral luck arises when people judge an agent partly by consequences or circumstances outside that agent's control. Imagine two people making equally careless choices, with one encountering a harmful outcome and the other avoiding harm through chance. A control-oriented view emphasizes the choices and information available to each person. Outcome-sensitive views may also consider actual harm, obligations of repair or the consequences of the action. These approaches need not assign identical meaning to blame, responsibility and remedy. A defensible analysis separates the decision, the foreseeable risk, the actual result and the principle used to judge each.",
    "example": "Two fictional organizers ignore the same warning about a scheduling conflict. Chance causes one event to exclude learners while the other runs without disruption.",
    "task": "Explain how a control-based view and an outcome-sensitive view might assess the organizers. Distinguish prevention duties from obligations of repair.",
    "question": "Which distinction is central to this philosophical problem?",
    "options": [
      "All consequences are intentionally chosen",
      "Luck eliminates every responsibility",
      "Chosen conduct and consequences partly outside control"
    ],
    "answer": 2,
    "why": "The tension concerns evaluation of conduct and outcomes when luck influences the latter.",
    "objective": "Compare philosophical judgments under uncertain outcomes.",
    "misconception": "Equal outcomes need not imply equal conduct, and unequal outcomes need not imply unequal foresight.",
    "review": "original; independent review pending"
  },
  {
    "track": "human",
    "id": "theory-reconstructive-memory",
    "title": "Memory as reconstruction and evidence",
    "level": "Applied",
    "body": "Human remembering is not necessarily a literal recording of an event. Recall can involve reconstructing information from stored traces, expectations and later information. A confident report can be accurate or inaccurate; confidence alone is not an independent verification of its content. A useful evidence practice records an account before presenting potentially influencing information, distinguishes contemporaneous records from later recollections, and compares accounts with independent observations when available. The possibility of reconstruction does not mean every memory is false. It means that the conditions of retrieval and corroborating evidence matter when evaluating a specific recollection.",
    "example": "Two witnesses independently write accounts of a fictional classroom event. After discussing it together, their later accounts become more similar, which does not establish that the shared details are accurate.",
    "task": "Design a paper-based comparison of initial and later fictional accounts. Identify evidence that could distinguish corroboration from shared influence.",
    "question": "Does high confidence alone prove that a recalled detail is accurate?",
    "options": [
      "No",
      "Yes, always",
      "Only when two people discuss it"
    ],
    "answer": 0,
    "why": "Confidence is not a guarantee of accuracy; independent evidence matters.",
    "objective": "Evaluate recollection and distinguish independent corroboration from shared influence.",
    "misconception": "Memory reconstruction does not imply that all memories are unreliable.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "theory-binary-search-invariant",
    "title": "Binary search and loop invariants",
    "level": "Applied",
    "body": "Binary search finds a target in an ordered collection by repeatedly comparing the target with the middle item of a remaining search interval. For an ascending array, a comparison smaller than the target eliminates the middle item and all earlier items; a larger comparison eliminates the middle and later items. The invariant is that if the target occurs, at least one occurrence remains inside the current interval until success. Each unsuccessful comparison strictly shrinks the interval, guaranteeing termination for finite arrays. Its logarithmic comparison count depends on the ordering assumption and efficient indexed access. Duplicate keys require a specified policy if a particular occurrence is needed.",
    "example": "In sorted values [2,5,8,11,14,17,20], searching for 17 first compares 11, then 17.",
    "task": "Trace successful and unsuccessful searches for targets 14 and 6 using inclusive interval endpoints. State the invariant after each comparison.",
    "question": "What prerequisite makes the eliminated half safe to discard?",
    "options": [
      "Distinct values only",
      "Consistent ordering",
      "A fixed array size of seven"
    ],
    "answer": 1,
    "why": "Ordering connects each comparison to every item on the eliminated side.",
    "objective": "Explain binary search correctness using an invariant and termination.",
    "misconception": "Binary search is not valid on an arbitrarily unordered array.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "theory-lost-update",
    "title": "Concurrent operations and lost updates",
    "level": "Research",
    "body": "A concurrent program can produce different results when operations from separate tasks interleave. Consider an increment implemented as read, add one, and write. If two tasks read the same initial value before either writes, both may calculate the same next value and one increment can be lost. The intended high-level operation is not necessarily atomic merely because it appears as one statement in source code. Synchronization, appropriately isolated transactions, atomic primitives or another justified coordination mechanism may prevent this anomaly. Correctness depends on the actual memory and storage model. Test interleavings and state invariants rather than assuming sequential examples prove concurrent behavior.",
    "example": "Starting counter 10, both tasks read 10 and both write 11. The intended result of two increments is 12.",
    "task": "Write an interleaving that loses an update and one that preserves both. Explain what an atomic increment must guarantee.",
    "question": "If both tasks read 10 then independently write 11, final counter is?",
    "options": [
      "12",
      "10",
      "11"
    ],
    "answer": 2,
    "why": "The later write overwrites the same value rather than applying a second increment.",
    "objective": "Trace a concurrency anomaly and specify an invariant.",
    "misconception": "A successful single-task test does not establish concurrent correctness.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "theory-collision-momentum",
    "title": "Momentum conservation and inelastic collisions",
    "level": "Applied",
    "body": "For an isolated system, total momentum is conserved when the net external impulse is zero. In one dimension, assign a consistent positive direction and use signed velocities. If two objects stick together after a collision, their common velocity follows from m₁u₁+m₂u₂=(m₁+m₂)v. Kinetic energy need not be conserved in an inelastic collision; some mechanical energy is transferred to deformation, internal energy or other modes. Total energy is conserved for an adequately defined isolated system. This calculation is an idealized point-mass model, not a design method for actual crash safety.",
    "example": "A 2 kg body moving at 3 m/s sticks to a stationary 1 kg body. Common speed is 2 m/s. Initial kinetic energy is 9 J and final kinetic energy is 6 J.",
    "task": "Calculate common velocity and kinetic energy change when a 2 kg body moves at +2 m/s and a 2 kg body moves at −2 m/s before sticking.",
    "question": "In the example with equal masses and opposite equal velocities, final velocity is?",
    "options": [
      "0 m/s",
      "2 m/s",
      "4 m/s"
    ],
    "answer": 0,
    "why": "The two signed momenta cancel; the joined mass has zero total momentum.",
    "objective": "Use signed momentum balance and distinguish kinetic energy conservation.",
    "misconception": "Momentum conservation does not require kinetic energy conservation.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "theory-rc-time-constant",
    "title": "RC charging and electrical time constants",
    "level": "Research",
    "body": "An ideal resistor-capacitor circuit driven by a constant voltage source has a characteristic charging time τ=RC. For an initially uncharged capacitor, the ideal voltage is V(t)=Vs[1−exp(−t/RC)]. The time constant has units of seconds because ohms times farads have that dimension. At one time constant, the voltage is approximately 63.2 percent of the source voltage, not fully charged. The charging current decays as the voltage difference across the resistor decreases. Actual components have tolerances, leakage and other departures from this simplified model. This lesson is theoretical and does not instruct work on energized circuits.",
    "example": "For stipulated R=1000 Ω and C=0.001 F, τ=1 s. With a hypothetical 5 V source, the ideal capacitor voltage after one second is about 3.16 V.",
    "task": "Find voltage fractions at t=0, τ, 2τ and 5τ. Explain why the ideal curve approaches the source value asymptotically.",
    "question": "What happens to τ if R doubles and C is unchanged?",
    "options": [
      "It halves",
      "It doubles",
      "It stays constant"
    ],
    "answer": 1,
    "why": "τ is directly proportional to resistance for fixed capacitance.",
    "objective": "Interpret the RC time constant and exponential charging.",
    "misconception": "One time constant is not a complete charging duration.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "theory-hardy-weinberg",
    "title": "Allele frequencies and Hardy–Weinberg expectations",
    "level": "Applied",
    "body": "For a simple two-allele diploid population model, let p and q be allele frequencies with p+q=1. Under random union of gametes with those frequencies, expected genotype frequencies are p², 2pq and q². The Hardy–Weinberg framework connects these expectations to population assumptions, including absence of forces that systematically change allele frequencies in the ideal equilibrium model. Genotype frequencies are not automatically phenotype frequencies; dominance and expression matter. Observed deviations can have several explanations, including population structure, sampling variation, genotyping errors or nonrandom mating. A discrepancy alone does not identify a specific evolutionary mechanism.",
    "example": "With p=0.7 and q=0.3, expected AA, Aa and aa frequencies are 0.49, 0.42 and 0.09.",
    "task": "Compute expectations for p=0.4 and q=0.6. For 1000 hypothetical individuals, convert proportions to expected counts and check their sum.",
    "question": "At p=q=0.5, expected heterozygote frequency is?",
    "options": [
      "0.25",
      "0.75",
      "0.5"
    ],
    "answer": 2,
    "why": "2pq=2×0.5×0.5=0.5.",
    "objective": "Calculate genotype expectations and discuss model assumptions.",
    "misconception": "A Hardy–Weinberg discrepancy does not uniquely establish natural selection.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "theory-homeostatic-regulation",
    "title": "Homeostasis and regulated biological variables",
    "level": "Applied",
    "body": "Homeostasis refers to processes that maintain physiological variables within ranges compatible with function despite changing conditions. A negative feedback mechanism detects a deviation and produces a response that tends to oppose it. The target need not be an exact constant, and delays, multiple regulatory signals and external conditions can affect the response. Positive feedback instead amplifies a change and can contribute to bounded biological events when terminated by another mechanism. A diagram should identify the regulated variable, sensing process, response and environmental disturbance. This conceptual model is not a diagnosis or a recommendation for manipulating physiological processes.",
    "example": "In a simplified thermoregulation model, rising body temperature can trigger mechanisms increasing heat loss, tending to oppose the deviation.",
    "task": "Draw a feedback diagram for a fictional organism regulating an internal variable. Identify the negative feedback path and one limitation.",
    "question": "What makes a feedback pathway negative?",
    "options": [
      "Its response tends to oppose the initial deviation",
      "It always lowers the variable",
      "It has no sensing step"
    ],
    "answer": 0,
    "why": "Negative feedback is defined by opposition to the deviation, not by whether a variable increases or decreases.",
    "objective": "Represent biological regulation as a feedback system.",
    "misconception": "Homeostasis does not mean every physiological measurement remains constant.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "theory-darcy-flow",
    "title": "Groundwater flux and hydraulic gradients",
    "level": "Applied",
    "body": "In an ideal saturated porous medium, Darcy's law relates volumetric flux per cross-sectional area to hydraulic conductivity and hydraulic-head gradient. In a one-dimensional homogeneous model, specific discharge is q=−K dh/dx, where the negative sign indicates flow toward lower hydraulic head. Hydraulic head combines elevation and pressure contributions under the usual water-flow assumptions. Specific discharge is not generally the actual average pore-water velocity; a porosity correction may be needed under further assumptions. Conductivity varies with material and conditions, and fractured or heterogeneous media can complicate the model. This is a theoretical calculation, not a site-specific groundwater assessment.",
    "example": "With K=0.01 m/s and head decreasing 0.2 m across 10 m in the positive direction, the ideal specific discharge is 0.0002 m/s.",
    "task": "Calculate discharge through a hypothetical 5 m² cross section using the example flux. Compare the result when the gradient doubles.",
    "question": "Which direction does the model predict?",
    "options": [
      "Toward higher hydraulic head",
      "Toward lower hydraulic head",
      "Always vertically downward"
    ],
    "answer": 1,
    "why": "The negative sign in Darcy's law directs flow down the hydraulic-head gradient.",
    "objective": "Interpret hydraulic gradient and distinguish flux from pore velocity.",
    "misconception": "Groundwater direction is not determined by elevation alone.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "theory-mixed-surface-albedo",
    "title": "Surface albedo and absorbed shortwave energy",
    "level": "Applied",
    "body": "Albedo is the fraction of incident shortwave radiation reflected by a specified surface under stated conditions. An ideal surface receiving incoming flux S and having albedo α absorbs (1−α)S if transmission is neglected. For a patchwork of surfaces receiving equal incident flux, area-weighted albedo gives a simple aggregate reflection fraction. When illumination varies between patches, weighting must account for incident energy as well as area. This shortwave balance does not by itself determine surface temperature: longwave emission, convection, evaporation, heat storage and atmospheric interactions also matter. State the illumination and boundary assumptions before comparing scenarios.",
    "example": "Equal areas with albedos 0.2 and 0.6 give mean albedo 0.4 under equal illumination. With incident flux 200 W/m², mean absorbed shortwave flux is 120 W/m².",
    "task": "Compare absorption when the lower-albedo surface covers 25%, 50% and 75% of the area under equal illumination.",
    "question": "At albedo 0.25 and incoming 200 W/m², ideal absorption is?",
    "options": [
      "50 W/m²",
      "200 W/m²",
      "150 W/m²"
    ],
    "answer": 2,
    "why": "(1−0.25)×200=150 W/m².",
    "objective": "Calculate shortwave absorption and separate it from temperature prediction.",
    "misconception": "A change in albedo alone does not specify the complete energy balance.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "theory-sunk-costs",
    "title": "Sunk costs and forward-looking decisions",
    "level": "Applied",
    "body": "A sunk cost is an expenditure already incurred that cannot be recovered through the available choice. In a forward-looking comparison, the same unavoidable past cost appears under each feasible alternative and cancels when their future net consequences are compared. This does not imply that past expenditure is always irrelevant to accounting, contractual duties, learning or emotional commitments. It means that an irrecoverable amount alone does not improve a future option's incremental benefits. Include avoidable future costs, opportunity costs, recoverable value and nonfinancial obligations in the decision. State the objective and assumptions rather than treating a simple monetary comparison as a universal rule.",
    "example": "A project has already spent 100 tokens. Completing it costs 40 more and yields 30 future tokens; stopping incurs no further cost. Under the toy monetary objective, stopping has the higher incremental value.",
    "task": "Compare completion and stopping if unused materials could be sold for 15 tokens only when stopping. Identify which amounts are relevant.",
    "question": "Which cost is sunk in the original example?",
    "options": [
      "The unrecoverable 100 already spent",
      "The 40 required to complete",
      "A future alternative's benefit"
    ],
    "answer": 0,
    "why": "The past 100 cannot be changed by either decision.",
    "objective": "Separate irrecoverable past costs from future incremental alternatives.",
    "misconception": "Money already spent does not by itself justify continuation.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "theory-adverse-selection",
    "title": "Asymmetric information and adverse selection",
    "level": "Research",
    "body": "Adverse selection describes a problem in which hidden information before a transaction affects who participates or which goods are offered. Consider a market where sellers know quality but buyers cannot distinguish high- and low-quality items. Buyers may offer a price based on expected quality; if that price is insufficient for high-quality sellers, their withdrawal changes the composition of the offered goods. This can lower expected quality further. Such dynamics depend on valuations, available information and market institutions; they are not inevitable in every market. Credible disclosure, inspection or other information mechanisms may change incentives and improve selection.",
    "example": "Two equally common fictional item types are valued by buyers at 100 and 40 tokens. A pooled expected value is 70. High-quality sellers require 90, so they may withdraw if only 70 is offered.",
    "task": "Calculate the remaining buyers' expected value if every high-quality seller exits. Propose an informative quality disclosure mechanism and a possible limitation.",
    "question": "What distinguishes adverse selection from moral hazard in the toy setting?",
    "options": [
      "It requires illegal conduct",
      "Hidden information affects participation before the transaction",
      "It concerns only changes after agreement"
    ],
    "answer": 1,
    "why": "Selection concerns hidden pre-contract characteristics or information; moral hazard concerns hidden actions under an arrangement.",
    "objective": "Explain how hidden information changes market composition.",
    "misconception": "Information asymmetry does not prove that every market will collapse.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "theory-multiple-testing",
    "title": "Multiple comparisons and false-positive opportunities",
    "level": "Research",
    "body": "A statistical testing procedure with a type-I error probability of α for one true null hypothesis can have a larger probability of at least one false rejection when many hypotheses are tested. Under independence and when all m null hypotheses are true, the probability of no false rejection is (1−α)^m, so the complement is 1−(1−α)^m. Dependence changes this exact formula. Bonferroni's inequality instead gives an upper bound on the probability of any false rejection by the sum of individual error probabilities, without requiring independence. Prespecification, appropriate correction and transparent reporting help distinguish confirmatory inference from exploration.",
    "example": "For ten independent true nulls tested at 0.05 each, the chance of at least one false rejection is 1−0.95^10, about 0.401.",
    "task": "Compare the independent family-wise probability for two and twenty tests. Find the Bonferroni per-test threshold for ten tests and family-wise target 0.05.",
    "question": "For ten tests, the Bonferroni threshold for a family-wise level of 0.05 is?",
    "options": [
      "0.05",
      "0.5",
      "0.005"
    ],
    "answer": 2,
    "why": "Divide the family-wise target by the number of tests.",
    "objective": "Explain family-wise error and distinguish exact assumptions from bounds.",
    "misconception": "One significant result among many unreported tests is not equivalent to one prespecified test.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "theory-missing-data-mechanisms",
    "title": "Missing observations and selection mechanisms",
    "level": "Research",
    "body": "Missing data can alter an analysis when the observed cases differ systematically from the intended population. Missing completely at random is a strong assumption that missingness does not depend on observed or unobserved study values. Missing at random, in its usual modeling sense, allows dependence on observed information while not depending on the missing values after conditioning on the observed information. Missing not at random allows remaining dependence on unobserved values. These mechanisms are assumptions about the data-generating process, not labels reliably determined by inspecting an incomplete table alone. Sensitivity analysis and transparent reporting are essential.",
    "example": "A fictional survey has ten respondents with scores 80 and ten invited learners with no response. The observed mean is 80, but the full-group mean is unknown.",
    "task": "Assume scores lie from 0 to 100. Calculate the possible full-group mean range with no further assumptions. Discuss what information might narrow it.",
    "question": "What can the observed mean alone establish?",
    "options": [
      "The mean of the respondents, not necessarily the whole invited group",
      "The exact mean of all invited learners",
      "That missingness is completely at random"
    ],
    "answer": 0,
    "why": "The unobserved scores are not supplied; population inference requires additional assumptions or data.",
    "objective": "Identify missing-data assumptions and construct a transparent sensitivity bound.",
    "misconception": "Missing values cannot be silently replaced with zeros or assumed representative.",
    "review": "original; independent review pending"
  }
];
const names={"reason":"Proof by cases and explanatory inference","systems":"State-dependent dynamics and dependencies","quant":"Linear algebra and numerical differentiation","science":"Chemical quantities and state equations","build":"Design margins and uncertainty","human":"Responsibility and cognitive evidence","compute":"Algorithmic invariants and concurrency","physical":"Momentum and electrical dynamics","bio":"Population genetics and biological regulation","earth":"Groundwater and surface energy","economics":"Incremental choice and information","research":"Multiplicity and incomplete evidence"};
LESSONS.push(...added);for(const d of globalThis.ORIGIN_ADVANCED_PATHS){const items=added.filter(l=>l.track===d.track);d.paths.push({id:d.track+'-theory',title:names[d.track],lessons:items.map(({id,title,level})=>({id,title,level}))})}})();

/* Original research foundations; independent academic review pending. */
(()=>{const added=[
  {
    "track": "reason",
    "id": "research-bayesian-evidence",
    "title": "Bayesian evidence and calibrated belief",
    "level": "Research",
    "body": "A claim may be plausible before a new observation arrives, but plausibility is not certainty. Represent a binary hypothesis H by a prior probability p between zero and one. Its odds are p/(1−p), the ratio of probability assigned to H and its complement. Odds make the multiplicative structure of updating easier to see. A prior should represent relevant background information before considering the particular observation being evaluated; using the same observation twice would overstate its evidential contribution. For an observation E with positive probability under both hypotheses, Bayes' rule says posterior odds equal prior odds multiplied by the likelihood ratio P(E|H)/P(E|not H). This follows by dividing the two conditional-probability expressions, which share the same normalizing probability P(E). A likelihood ratio of one leaves odds unchanged; above one supports H relative to its alternative, and below one supports the alternative. Convert posterior odds o back to probability by calculating o/(1+o).",
    "example": "Prior probability 0.1 gives odds 1:9. A likelihood ratio of 4 gives odds 4:9 and posterior 4/13.",
    "task": "Calculate the prior odds and likelihood ratio. Calculate posterior odds and convert them to probability. Recalculate if the prior is 0.50; explain why this does not establish document authenticity.",
    "question": "If a likelihood ratio is exactly one, what happens to prior odds?",
    "options": [
      "They double",
      "They remain unchanged",
      "They become zero"
    ],
    "answer": 1,
    "why": "Multiplication by one leaves the prior odds unchanged.",
    "objective": "Update prior odds with likelihood ratios and distinguish evidence from certainty.",
    "misconception": "A high probability of evidence under a hypothesis does not by itself imply a high posterior probability.",
    "review": "original; independent review pending"
  },
  {
    "track": "systems",
    "id": "research-fixed-point-stability",
    "title": "Fixed points and local stability",
    "level": "Research",
    "body": "A discrete dynamical system describes how a state x changes from one step to the next through a function F: x at time n+1 equals F(x at time n). A fixed point x* satisfies F(x*)=x*. This is an algebraic condition, not a statement about how the system behaves near that point. Identifying a fixed point tells us where a trajectory could remain if initialized exactly there; understanding robustness requires examining nearby trajectories and the particular update rule. Suppose F is differentiable near x*, and write x=x*+e, where e is a small disturbance. Taylor expansion gives F(x*+e)−x*≈F'(x*)e. The derivative is a local multiplier. When its absolute value is less than one, sufficiently small deviations contract; when it exceeds one, small deviations typically grow. A negative multiplier reverses the direction of the deviation at each step. At absolute value one this first-order argument is inconclusive, and higher-order terms or direct analysis are needed.",
    "example": "F(x)=10+0.6(x−10) gives 14→12.4→11.44, moving toward ten.",
    "task": "Verify that ten is a fixed point for all three rules. Compute the first two steps for each multiplier. Classify the behavior and explain why local linearization cannot settle all nonlinear cases.",
    "question": "Which multiplier contracts a small deviation while reversing its sign?",
    "options": [
      "1.2",
      "0.6",
      "−0.6"
    ],
    "answer": 2,
    "why": "Its magnitude is below one and its sign is negative.",
    "objective": "Find fixed points and assess local stability in a one-dimensional discrete system.",
    "misconception": "A system at equilibrium need not return there after a disturbance.",
    "review": "original; independent review pending"
  },
  {
    "track": "quant",
    "id": "research-least-squares",
    "title": "Least squares and projection",
    "level": "Research",
    "body": "Suppose paired observations (xᵢ,yᵢ) are modeled by y≈bx with a line constrained to pass through the origin. The residual is yᵢ−bxᵢ. Ordinary least squares chooses b to minimize the sum S(b)=Σ(yᵢ−bxᵢ)². Squaring treats positive and negative residuals symmetrically and gives larger residuals greater influence. The chosen objective and the forced origin are assumptions, not universal rules of modeling. If a nonzero intercept is scientifically plausible, compare a model that includes it. Expanding the square and differentiating with respect to b gives S'(b)=−2Σxᵢyᵢ+2bΣxᵢ². When at least one x is nonzero, setting this derivative to zero gives b=Σxᵢyᵢ/Σxᵢ². The second derivative is 2Σxᵢ², strictly positive, so the stationary point is the unique global minimum. If every x is zero, the sum is independent of b and no unique slope can be identified. This boundary case matters because a formula with zero denominator is not a legitimate fit.",
    "example": "At b=1.6, residuals are 0.4 and −0.2; their squared sum is 0.20.",
    "task": "Compute Σxy, Σx² and b. Calculate residuals and verify their dot product with x. Compare squared error with b=1.5; discuss a possible model limitation.",
    "question": "Which condition holds at the fitted slope when Σxᵢ² is positive?",
    "options": [
      "Σxᵢ residualᵢ=0",
      "Every residual is zero",
      "Every predicted value equals its observation"
    ],
    "answer": 0,
    "why": "The first-order condition is exactly orthogonality to the explanatory vector.",
    "objective": "Derive a one-parameter least-squares fit and interpret orthogonality of residuals.",
    "misconception": "A least-squares fit does not establish causal influence or guarantee good prediction.",
    "review": "original; independent review pending"
  },
  {
    "track": "science",
    "id": "research-buffer-equilibrium",
    "title": "Acid-base buffers and equilibrium ratios",
    "level": "Research",
    "body": "A weak acid HA can dissociate into H⁺ and its conjugate base A⁻. Under an ideal dilute approximation its acid dissociation constant is Ka≈[H⁺][A⁻]/[HA], with concentrations understood relative to a standard concentration when taking logarithms. The equilibrium involves a dynamic balance of forward and reverse processes. A buffer contains appreciable amounts of both weak acid and conjugate base. Its resistance to a disturbance comes from reversible chemical conversion between them, not from preventing reactions from occurring. Rearrange the approximate equilibrium expression to [H⁺]≈Ka[HA]/[A⁻]. Taking negative base-ten logarithms gives pH≈pKa+log₁₀([A⁻]/[HA]), where pKa=−log₁₀ Ka. The approximation is useful when activity corrections and other equilibria can reasonably be neglected. When the acid and base concentrations are equal, the logarithm is zero and pH≈pKa. A tenfold increase in base-to-acid ratio raises the predicted pH by one unit, provided the model assumptions still apply.",
    "example": "For pKa=5 and equal amounts, pH≈5; a ratio of ten predicts pH≈6.",
    "task": "Find the initial ideal pH. Calculate the new amounts and pH. Compare with a buffer initially containing 0.20 mol of each component under the same conversion.",
    "question": "Under the ideal approximation, equal acid and conjugate-base concentrations imply what?",
    "options": [
      "pH equals 7 in all cases",
      "pH≈pKa",
      "The acid is completely dissociated"
    ],
    "answer": 1,
    "why": "The logarithm of a ratio of one is zero.",
    "objective": "Derive and use the Henderson–Hasselbalch relation under its assumptions.",
    "misconception": "A buffer does not keep pH perfectly constant or absorb unlimited added acid or base.",
    "review": "original; independent review pending"
  },
  {
    "track": "build",
    "id": "research-design-tolerance-stack",
    "title": "Tolerance stacks and worst-case design",
    "level": "Research",
    "body": "An engineering design specifies dimensions, but physical parts vary. A nominal dimension is a target, while a tolerance specifies an allowed range under a stated convention. Consider a one-dimensional clearance C=A−B, where A is an opening and B is an inserted part. The minimum clearance comes from the smallest allowed opening and largest allowed inserted part. If a design needs positive clearance under all allowed combinations, this extreme combination is the relevant case, not merely the difference between nominal dimensions. For A in [A₀−tA,A₀+tA] and B in [B₀−tB,B₀+tB], subtraction gives minimum C=(A₀−B₀)−(tA+tB), and maximum C=(A₀−B₀)+(tA+tB). This is interval arithmetic: each extreme is attained if the two component extremes are jointly possible. A linear stack with additional terms can be bounded by adding absolute contributions to tolerance. If dimensions are physically linked, independent extreme combinations may be impossible, making a simple worst-case bound conservative but still requiring justification.",
    "example": "An opening 20±0.2 and insert 19.7±0.15 mm have clearance from −0.05 to 0.65 mm.",
    "task": "Calculate nominal and worst-case clearance bounds. Determine whether the current drawing guarantees the requirement. Find the minimum nominal opening if other tolerances and insert dimensions remain unchanged.",
    "question": "What determines minimum clearance for independently allowed extremes?",
    "options": [
      "Largest opening and smallest part",
      "Nominal dimensions alone",
      "Smallest opening and largest part"
    ],
    "answer": 2,
    "why": "Subtracting the largest part from the smallest opening minimizes clearance.",
    "objective": "Calculate worst-case dimensional bounds and distinguish them from statistical tolerances.",
    "misconception": "Nominal dimensions alone cannot guarantee assembly clearance.",
    "review": "original; independent review pending"
  },
  {
    "track": "human",
    "id": "research-moral-framing",
    "title": "Moral framing, consistency and reflective equilibrium",
    "level": "Research",
    "body": "Moral psychology asks how people actually form judgments: how framing, emotion, experience and social context affect responses. Normative ethics asks which judgments are justified and why. These questions interact but are not identical. Evidence that a framing effect occurs may reveal an unreliable decision process, but it does not directly determine which action is morally right. Conversely a coherent moral principle does not predict every person's response. A defensible investigation must identify whether it is describing behavior, evaluating reasons, or relating the two. A fictional committee chooses between two otherwise identical policies. One description emphasizes that eighty out of one hundred beneficiaries retain access; another emphasizes that twenty lose access. The numerical outcomes match, but the descriptions may evoke different emotional responses. A useful comparison holds relevant consequences, alternatives and uncertainties fixed while changing only wording. If judgments differ, the pattern invites examination of what the wording made salient. It does not establish that every response is biased, since real descriptions can also reveal genuinely relevant differences.",
    "example": "A gain frame and loss frame may highlight different aspects of the same 80/100 outcome.",
    "task": "Identify what differs and what remains fixed. State a principle for assessing the policy and apply it to both frames. Construct a changed case with a morally relevant difference and explain why it might alter judgment.",
    "question": "Which claim is normative rather than descriptive?",
    "options": [
      "A policy ought to treat relevantly similar learners equally",
      "Some readers prefer the gain frame",
      "The two descriptions use different wording"
    ],
    "answer": 0,
    "why": "It proposes a principle about what ought to be done.",
    "objective": "Distinguish descriptive judgment from normative justification and test principles across cases.",
    "misconception": "A consistent moral judgment is not automatically correct, and popular judgment is not proof of moral truth.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "research-dynamic-programming",
    "title": "Dynamic programming and optimal substructure",
    "level": "Research",
    "body": "A computational problem specifies inputs, feasible outputs and an objective. Consider a fictional route along positions zero through n. From each position a learner may move forward one or two positions, paying a specified cost upon arrival. The aim is the smallest total cost to reach n from zero. Exhaustively listing all paths repeats many calculations, because different path prefixes reach the same position. Dynamic programming becomes appropriate when an optimal solution can be constructed from correctly defined optimal solutions to smaller subproblems. Let D[i] be the minimum cost of reaching position i, and let c[i] be its arrival cost. Set D[0]=0. The first position has D[1]=c[1]. For i≥2, the final move came from either i−1 or i−2, so D[i]=c[i]+min(D[i−1],D[i−2]). This is not merely a pattern: each feasible route ends with one of these two moves, and any cheapest prefix can be extended by that final move. Those two observations establish the recurrence through induction.",
    "example": "For arrival costs (3,1,4,2), D=(0,3,1,5,3) and an optimal route is 0→2→4.",
    "task": "Derive the recurrence from the two possible predecessors. Compute D[2] through D[5] and reconstruct a cheapest route. Compare the result with a greedy rule that chooses the cheapest next arrival, and explain why local choices are not a proof of optimality.",
    "question": "Why must a new state variable be added if only one two-step move is permitted?",
    "options": [
      "Because every program must use two arrays",
      "Because future feasibility depends on whether the move allowance is used",
      "Because negative numbers cannot be stored"
    ],
    "answer": 1,
    "why": "The state must contain information affecting the remaining feasible decisions.",
    "objective": "Derive a recurrence for a bounded optimization problem and justify its correctness.",
    "misconception": "Memoization cannot make an incorrectly formulated recurrence correct.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "research-standing-wave-modes",
    "title": "Standing waves and boundary conditions",
    "level": "Research",
    "body": "A transverse wave on an ideal string can travel along it while its displacement is perpendicular to the direction of propagation. In a uniform ideal string under constant tension T with linear mass density μ, small-amplitude wave speed is v=√(T/μ). A string held fixed at both ends cannot have displacement at its endpoints. These boundary conditions constrain which standing-wave patterns can persist. The wave speed depends on the string properties, whereas the allowed wavelengths also depend on its length and boundary conditions. Combine sinusoidal waves traveling in opposite directions with the same frequency and wavelength. A standing pattern can have spatial dependence sin(kx), where k=2π/λ. The boundary at x=0 is satisfied automatically, while the boundary at x=L requires sin(kL)=0. Nontrivial modes therefore satisfy kL=nπ for positive integers n. It follows that λₙ=2L/n. Using v=fλ gives fₙ=nv/(2L). This derivation assumes fixed ends and a uniform ideal string, not every possible vibrating object.",
    "example": "L=0.8 m, v=16 m/s: modes 10,20,30 Hz.",
    "task": "Calculate all three wavelengths and frequencies. Locate the interior nodes for n=3. Calculate frequencies if tension is quadrupled at constant density and length.",
    "question": "For fixed ends, what happens to all modal frequencies when length doubles at constant speed?",
    "options": [
      "They double",
      "They stay the same",
      "They halve"
    ],
    "answer": 2,
    "why": "fₙ=nv/(2L) is inversely proportional to length.",
    "objective": "Derive the allowed wavelengths and frequencies for an ideal fixed-end string.",
    "misconception": "The fundamental frequency is not the only vibration possible on a string.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "research-population-logistic",
    "title": "Logistic population growth and carrying capacity",
    "level": "Research",
    "body": "If each individual contributes a constant net per-capita growth rate r, a continuous population model has dN/dt=rN. For positive r the solution grows exponentially in the absence of other constraints. The model is useful over limited ranges but cannot represent indefinite growth in a finite environment. Resource limits, density-dependent mortality and other mechanisms can alter per-capita growth. The logistic equation is one mathematical representation of such density dependence, not a universal description of every population or a claim that all populations are homogeneous. The logistic model dN/dt=rN(1−N/K) has positive parameters r and carrying capacity K. For N between zero and K the derivative is positive; at N=0 and N=K it is zero; above K the derivative is negative. These signs describe an ideal continuous model with fixed parameters. The per-capita rate r(1−N/K) decreases linearly with population size. A population below capacity can therefore grow while its per-capita growth rate declines. Separate total change per unit time from change per individual.",
    "example": "For r=0.2 and K=1000, N=500 gives modeled growth 50 per time unit.",
    "task": "Calculate modeled growth rates at the four states. Find the theoretical maximum rate and population. Explain what evidence would be needed before treating K as constant for an actual population.",
    "question": "What is the ideal logistic growth rate at N=K?",
    "options": [
      "Zero",
      "rK",
      "Maximum growth"
    ],
    "answer": 0,
    "why": "The density factor 1−N/K equals zero.",
    "objective": "Analyze the sign and maximum of the ideal logistic growth rate.",
    "misconception": "Carrying capacity is a model parameter, not an immutable universal population ceiling.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "research-reservoir-residence",
    "title": "Reservoir residence time and transient mass balance",
    "level": "Research",
    "body": "Consider an ideal reservoir with constant volume V, equal volumetric inflow and outflow Q, and a dissolved conservative tracer. A well-mixed approximation assumes the tracer concentration is uniform throughout the reservoir and equal to the outflow concentration. The tracer mass M equals VC. If inflow concentration is C_in, inflow mass rate is Q C_in and outflow mass rate is QC. Conservation gives dM/dt=Q(C_in−C), assuming no internal production, decay or additional transport pathways. Since volume is constant, dM/dt=V dC/dt. The concentration equation becomes dC/dt=(Q/V)(C_in−C). With constant inflow concentration, define the characteristic time τ=V/Q, which has units of time. The solution is C(t)=C_in+[C(0)−C_in]exp(−t/τ). At t=τ, the difference from inflow concentration is about 0.368 of its initial value. The time scale describes an exponential approach, not a deadline by which every tracer particle has left the reservoir.",
    "example": "V=1000 m³, Q=100 m³/day gives τ=10 days.",
    "task": "Write the concentration equation and compute τ. Calculate concentrations after 10 and 20 days. Explain why the final concentration is not zero and identify a mixing limitation.",
    "question": "In the clean-inflow ideal model, what fraction of initial concentration remains after one τ?",
    "options": [
      "Exactly zero",
      "About 0.368",
      "Exactly one half"
    ],
    "answer": 1,
    "why": "Exponential decay gives e⁻¹≈0.368.",
    "objective": "Derive a first-order well-mixed reservoir balance and interpret its time scale.",
    "misconception": "Constant reservoir volume does not mean that no material enters or leaves.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "research-game-best-responses",
    "title": "Best responses and strategic equilibrium",
    "level": "Research",
    "body": "In a strategic interaction, each participant's outcome depends not only on their own action but also on what other participants choose. A finite normal-form game represents players, available strategies and payoffs for every strategy profile. A payoff is a numerical representation of preferences within the model; it need not be money. In a two-player simultaneous game, neither player is assumed to observe the other's current choice before acting. The model's conclusions depend on what the payoff matrix includes and what information the players possess. A best response to another player's strategy is an available action that maximizes the responding player's payoff given that strategy. A pure-strategy Nash equilibrium is a profile in which every player's strategy is a best response to the others. No player can improve their own payoff by changing strategy alone while the others hold theirs fixed. A strictly dominant strategy is stronger: it is better than every alternative for every possible strategy of the other player. Games may have several pure equilibria or none.",
    "example": "Payoffs (3,3), (0,5), (5,0), (1,1) produce the unique pure equilibrium W,W.",
    "task": "Find each player's best responses. Identify the pure equilibrium and compare it with mutual cooperation. Recompute the result if withholding against a cooperator pays 3 instead of 6, and withholding against withholding still pays 2.",
    "question": "What defines a pure-strategy Nash equilibrium?",
    "options": [
      "It maximizes the sum of payoffs",
      "Every player is using a best response to the others",
      "Every player receives equal payoffs"
    ],
    "answer": 1,
    "why": "Equilibrium requires no profitable unilateral deviation, not equality or efficiency.",
    "objective": "Identify best responses, dominant strategies and pure-strategy Nash equilibria.",
    "misconception": "A Nash equilibrium need not maximize collective welfare.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "research-power-and-effects",
    "title": "Effect sizes, statistical power and precision",
    "level": "Research",
    "body": "A research question should identify an estimand: the population quantity that the investigation aims to learn. For a simple study it may be a mean difference between two defined groups. An effect size expresses the magnitude of that difference in meaningful units, or in standardized units with a specified denominator. A significance test instead addresses how a test statistic behaves under a specified null model. A small p-value is not a direct measurement of practical importance, and a large p-value does not prove that the effect is zero. For independent observations with finite common variance σ², the variance of their sample mean is σ²/n and the standard error is σ/√n. For two independent sample means with common variance and equal sample size n per group, the standard error of the difference is σ√(2/n). These are sampling-model formulas, not guarantees for clustered or dependent measurements. Doubling sample size reduces standard error by a factor of √2, while quadrupling sample size halves it. Precise measurement and good design can matter as much as increasing the count.",
    "example": "Known σ=10 and n=25 per group give SE≈2.83; at n=100 it falls to ≈1.41.",
    "task": "Compute both standard errors. Compute corresponding interval half-widths. Explain why sample size alone cannot establish a causal effect.",
    "question": "Under the stated independent equal-variance model, how does quadrupling both group sizes change the standard error?",
    "options": [
      "It halves it",
      "It doubles it",
      "It reduces it to zero"
    ],
    "answer": 0,
    "why": "Standard error scales as the reciprocal square root of n.",
    "objective": "Distinguish effect magnitude, uncertainty and statistical power; compare standard errors.",
    "misconception": "A nonsignificant result does not prove there is no meaningful effect.",
    "review": "original; independent review pending"
  }
],names={
  "reason": "Probabilistic reasoning and rational revision",
  "systems": "Dynamic stability and nonlinear systems",
  "quant": "Optimization and statistical modeling",
  "science": "Chemical thermodynamics and equilibrium",
  "build": "Engineering verification and robust design",
  "human": "Moral psychology and normative argument",
  "compute": "Algorithm design and computational complexity",
  "physical": "Wave mechanics and spectral structure",
  "bio": "Population dynamics and ecological inference",
  "earth": "Environmental transport and dynamic reservoirs",
  "economics": "Strategic interaction and institutional design",
  "research": "Research design and statistical inference"
};LESSONS.push(...added);for(const d of globalThis.ORIGIN_ADVANCED_PATHS){const items=added.filter(l=>l.track===d.track);d.paths.push({id:d.track+'-research-foundations',title:names[d.track],lessons:items.map(({id,title,level})=>({id,title,level}))})}})();

/* Original analytic methods; independent academic review pending. */
(()=>{const added=[
  {
    "track": "reason",
    "id": "analysis-mathematical-induction",
    "title": "Mathematical induction and recursive proof",
    "level": "Research",
    "body": "Mathematical induction proves a proposition P(n) for all integers at or above a stated starting point. A base case establishes the initial statement; an inductive step shows that P(k) implies P(k+1) for an arbitrary eligible k. Both components are essential. Verifying thousands of cases does not supply the general implication. The principle applies to integer-indexed propositions, not to arbitrary empirical patterns observed in an experiment. To prove 1+2+⋯+n=n(n+1)/2 for n≥1, first substitute n=1. Both sides equal one. Assume the formula holds for k. Adding k+1 yields k(k+1)/2+k+1=(k+1)(k+2)/2, exactly the next case. The assumption is used within the conditional argument, not to assert the result in advance. A proof beginning at n=3 would establish only n≥3 unless the earlier cases are proved separately.",
    "example": "Adding 2k+1 to k² gives (k+1)².",
    "task": "Verify the base case. Prove the conditional step algebraically. Explain the scope of a base case at n=3.",
    "question": "Which ingredient initiates the inductive chain?",
    "options": [
      "A verified base case",
      "A large sample",
      "A conclusion assumed true"
    ],
    "answer": 0,
    "why": "The base case establishes the first proposition.",
    "objective": "Construct and audit a proof with a base case and general transition.",
    "misconception": "Checking finitely many examples is not a proof of an unrestricted integer claim.",
    "review": "original; independent review pending"
  },
  {
    "track": "systems",
    "id": "analysis-markov-states",
    "title": "Markov transitions and stationary distributions",
    "level": "Research",
    "body": "A discrete-time Markov chain describes random transitions whose conditional next-state distribution depends only on the current state under the specified model. For two states A and B, let a denote the probability of A→B and b the probability of B→A during one step. Staying in the respective states has probabilities 1−a and 1−b. Distinguish the probability distribution of the population from the uncertain path of one individual. If pₙ is the probability of state A, then pₙ₊₁=(1−a)pₙ+b(1−pₙ)=b+(1−a−b)pₙ. Stationarity means p*=b+(1−a−b)p*, giving p*=b/(a+b) when a+b>0. Subtracting p* yields the exact recurrence pₙ−p*=(1−a−b)ⁿ(p₀−p*). This expression separates the equilibrium distribution from its rate of approach. It depends on fixed transition probabilities and does not mean individual states stop changing.",
    "example": "a=0.2,b=0.3,p₀=1 gives p*=0.6,p₁=0.8,p₂=0.7.",
    "task": "Calculate stationary probability. Calculate the first two updates. Explain whether stationarity fixes individual states.",
    "question": "For a=0.2,b=0.3, what is p*?",
    "options": [
      "0.2",
      "0.6",
      "0.5"
    ],
    "answer": 1,
    "why": "b/(a+b)=0.3/0.5.",
    "objective": "Derive stationary proportions and a convergence rate for a two-state model.",
    "misconception": "An aggregate stationary distribution does not mean individuals stop transitioning.",
    "review": "original; independent review pending"
  },
  {
    "track": "quant",
    "id": "analysis-constrained-optimization",
    "title": "Constrained optimization and feasible boundaries",
    "level": "Research",
    "body": "Optimization requires both an objective and a feasible set. Suppose a virtual rectangle has perimeter 20 units, with nonnegative sides x and y. The resource constraint 2x+2y=20 gives y=10−x and x in the interval from zero to ten. Area becomes A(x)=x(10−x), a one-variable objective. The constraint defines which choices are allowed; changing it can change the optimum even if the objective remains the same. Differentiating gives A′=10−2x, whose zero occurs at x=5. The second derivative is −2, and both endpoints give zero area. Completing the square independently gives A=25−(x−5)², proving the maximum is 25. A stationary point alone does not prove optimality for an arbitrary function; it must be feasible and compared with relevant boundaries. If integer choices or further restrictions apply, the continuous result may cease to be feasible.",
    "example": "Under 2x+y=12, A=12x−2x² is maximized at x=3,y=6.",
    "task": "Substitute and differentiate. Find the optimum and endpoint values. Verify by completing the square.",
    "question": "Under x+y=12, what maximizes xy?",
    "options": [
      "x=0,y=12",
      "x=2,y=10",
      "x=6,y=6"
    ],
    "answer": 2,
    "why": "xy=36−(x−6)².",
    "objective": "Reduce a constrained problem to one variable and verify the global maximum.",
    "misconception": "A zero derivative is not by itself proof of a feasible maximum.",
    "review": "original; independent review pending"
  },
  {
    "track": "science",
    "id": "analysis-hess-enthalpy",
    "title": "Hess's law and thermochemical cycles",
    "level": "Research",
    "body": "Enthalpy is a thermodynamic state function H=U+pV, where U is internal energy. Its change depends on the specified initial and final states, rather than the route used to connect them. Under suitable constant-pressure conditions with only pressure-volume work, transferred heat equals the change in enthalpy. Heat itself is not generally a state function. A thermochemical cycle combines changes with consistent endpoint states, quantities, phases and reference conditions. If A→B has stipulated enthalpy change ΔH₁ and B→C has ΔH₂, then A→C has change ΔH₁+ΔH₂ when the intermediate states match. Reversing a transformation reverses its change, and multiplying a balanced reaction by a factor multiplies its enthalpy change by that factor. These rules follow from differences of a state function. A negative change does not establish rapid reaction, spontaneity in every condition, or safety; mechanism and additional thermodynamic quantities matter.",
    "example": "A→B +40 kJ and B→C −90 kJ give A→C −50 kJ.",
    "task": "Calculate A→C. Calculate D→C. Explain why reaction rate is undetermined.",
    "question": "What happens to ΔH when a balanced reaction is reversed?",
    "options": [
      "It becomes zero",
      "Its sign reverses",
      "It is squared"
    ],
    "answer": 1,
    "why": "The state-function difference reverses sign.",
    "objective": "Combine stipulated enthalpy changes in a consistent cycle.",
    "misconception": "Exothermic enthalpy alone does not determine reaction rate or safety.",
    "review": "original; independent review pending"
  },
  {
    "track": "build",
    "id": "analysis-dimensional-similarity",
    "title": "Dimensional analysis and physical similarity",
    "level": "Research",
    "body": "Physical dimensions provide constraints on equations before numbers are introduced. Force has dimension ML/T² and speed has L/T. Terms added together must have compatible dimensions, and both sides of an equality must have the same dimension. These checks can expose missing factors, mistaken conversions and impossible expressions. Dimensional consistency is necessary but not sufficient: a formula may have the right units while omitting a relevant variable or containing a wrong numerical multiplier. Suppose an ideal pendulum's characteristic time is assumed to depend only on length ℓ and gravitational acceleration g. Try Cℓᵃgᵇ, with C dimensionless. Matching length exponents gives a+b=0; matching time gives −2b=1. Thus b=−1/2 and a=1/2, giving √(ℓ/g). Dimensional analysis cannot determine C; small-angle pendulum mechanics gives 2π under its own assumptions. Other mechanisms can introduce additional scales, and physical validation remains necessary.",
    "example": "Scaling length from 1 to 4 multiplies √(ℓ/g) by two.",
    "task": "Match exponents in ℓᵃgᵇ. Find the time-scale ratio. Explain why dimensions cannot determine C.",
    "question": "Which expression has dimension of time?",
    "options": [
      "ℓg",
      "√(ℓ/g)",
      "g/ℓ"
    ],
    "answer": 1,
    "why": "ℓ/g has dimension T².",
    "objective": "Derive a characteristic scale by matching dimensions.",
    "misconception": "Correct dimensions do not prove a physical model is accurate.",
    "review": "original; independent review pending"
  },
  {
    "track": "human",
    "id": "analysis-distributive-justice",
    "title": "Distributive justice and competing welfare criteria",
    "level": "Research",
    "body": "Distributive justice examines how benefits, burdens and opportunities should be allocated. A numerical example can clarify who receives what, but the choice of evaluative criterion is a normative judgment. Maximizing total benefit, improving the position of the least advantaged, respecting rights and prioritizing urgent needs may produce different recommendations. Specify eligible recipients and the meaning of comparable benefit units before using a quantitative model; do not treat a score as a complete measure of a person's moral standing. Compare fictional allocations A=(8,8,2) and B=(5,5,5). Their totals are eighteen and fifteen, while their minimum values are two and five. The additive criterion favors A; the maximum-minimum criterion favors B. Neither calculation settles the philosophical disagreement. Priority for worse-off individuals can take other forms, and a rights-based approach may forbid a choice despite its total. A defensible memorandum names its normative premises and examines relevant omitted needs, rights and uncertainties.",
    "example": "A totals 18 with minimum 2; B totals 15 with minimum 5.",
    "task": "Calculate each total and minimum. Rank the choices under both criteria. Identify a relevant omitted consideration.",
    "question": "Which statement is a normative criterion?",
    "options": [
      "A totals 18",
      "Choose the greatest minimum benefit",
      "B has three entries"
    ],
    "answer": 1,
    "why": "It specifies how outcomes ought to be evaluated.",
    "objective": "Compare allocation criteria and articulate a defensible normative premise.",
    "misconception": "A larger total does not automatically imply a fairer allocation.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "analysis-information-entropy",
    "title": "Shannon entropy and expected information",
    "level": "Research",
    "body": "Shannon entropy measures uncertainty in a discrete random variable with specified probabilities. An outcome of probability p>0 has surprise −log₂p bits. The expected surprise over all outcomes is H=−Σpᵢlog₂pᵢ, treating zero-probability terms as zero by continuity. A certain outcome has zero surprise in this mathematical sense; a rare outcome has larger surprise. Entropy describes a probability distribution rather than the semantic importance or moral value of an encoded message. For a binary source H(p)=−p log₂p−(1−p)log₂(1−p). At p=0.5, entropy equals one bit; at p=0.25 it is approximately 0.811 bits. Deterministic endpoints have zero entropy. The derivative inside the interval is log₂[(1−p)/p], so the maximum occurs at equal probabilities. For independent symbols, joint entropy adds across draws, whereas duplicated symbols do not provide independent information. Finite code lengths and overhead need separate examination.",
    "example": "H(0.25)≈0.811; H(0.5)=1 bit.",
    "task": "Calculate both entropies. Compare joint entropy of two independent draws and two copies. Explain why actual code length can differ.",
    "question": "What is entropy for a deterministic source?",
    "options": [
      "1 bit",
      "Infinite bits",
      "0 bits"
    ],
    "answer": 2,
    "why": "A certain outcome has zero surprise.",
    "objective": "Compute source entropy and distinguish it from actual encoded length.",
    "misconception": "A lower source entropy does not guarantee compression of every finite file.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "analysis-escape-energy",
    "title": "Gravitational potential and escape energy",
    "level": "Research",
    "body": "In an ideal Newtonian field outside a spherical body of mass M, a test mass m has gravitational potential energy U=−GMm/r when the zero is chosen at infinite separation. Here r is distance from the center and G is the gravitational constant. Negative potential energy under this convention indicates that separating a bound object to infinity requires energy. The near-surface expression mgh approximates a change over small height differences, not large radial changes. With no drag or further propulsion, mechanical energy is E=mv²/2−GMm/r. Zero total energy gives the ideal escape threshold v=√(2GM/r). The test mass cancels. Circular motion at the same radius instead satisfies v_c=√(GM/r) from centripetal acceleration balance. Thus the ratio of ideal escape speed to circular speed is √2. The energy threshold does not specify a complete trajectory, and the assumptions exclude other bodies, atmospheric effects and relativistic gravity.",
    "example": "Normalized GM=18, r=4 gives escape speed 3.",
    "task": "Compute circular and escape speeds at radius 4. Compute escape speed at radius 8. Explain why energy alone does not specify a trajectory.",
    "question": "Escape speed at a given radius is how many times circular speed?",
    "options": [
      "√2",
      "2",
      "1/2"
    ],
    "answer": 0,
    "why": "Their squared values differ by two.",
    "objective": "Derive escape energy and compare circular and escape speed scales.",
    "misconception": "Escape speed is not a full flight plan or the same as circular orbital speed.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "analysis-genetic-linkage",
    "title": "Genetic linkage and recombination frequencies",
    "level": "Research",
    "body": "Genetic linkage concerns loci on the same chromosome that may be inherited together more frequently than independent assortment predicts. In a simple two-locus heterozygote with arrangement AB/ab, the parental haplotypes are AB and ab, while Ab and aB are recombinant classes. Meiosis can produce new combinations through recombination. The recombination fraction is the probability of a recombinant gamete under the model; it is not directly a physical chromosome distance or an exact outcome for each offspring. Under a symmetric model with recombination fraction r between zero and one half, each parental class has probability (1−r)/2 and each recombinant class r/2. A hypothetical informative testcross may reveal these gamete categories if classification and other assumptions hold. Counts 42,38,11,9 imply an estimated fraction (11+9)/100=0.20. Under an independent Bernoulli approximation the standard error is √[r(1−r)/n]=0.04 using the estimate. Multiple crossovers can restore parental combinations, so distant linked loci may approach a fraction of one half.",
    "example": "42,38,11,9 give 20/100=0.20.",
    "task": "Estimate recombination fraction. Calculate expected class counts under fitted symmetry. Calculate approximate binomial standard error.",
    "question": "For r=0.10, each recombinant class has probability?",
    "options": [
      "0.45",
      "0.05",
      "0.10"
    ],
    "answer": 1,
    "why": "The total recombinant probability is split equally.",
    "objective": "Estimate recombination probability and discuss inference limits.",
    "misconception": "A recombination fraction of one half does not establish that loci lie on separate chromosomes.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "analysis-adiabatic-lapse",
    "title": "Adiabatic cooling and atmospheric stability",
    "level": "Research",
    "body": "A displaced dry unsaturated air parcel can be compared with its environment at the same pressure. Rising air expands as pressure falls; when the ideal parcel exchanges no heat, its temperature decreases. Under the usual dry ideal-gas and hydrostatic approximations, the dry adiabatic lapse rate is g/cp, about 9.8 kelvin per kilometer for typical terrestrial conditions. This provides a reference temperature change, rather than a universal measured environmental lapse rate. Define the environmental lapse rate Γe as positive cooling with height and the dry rate Γd≈9.8 K/km. A parcel displaced upward by z from an initially equal temperature has difference approximately (Γe−Γd)z relative to its environment. At equal pressure and comparable composition, a warmer parcel tends to be less dense and buoyant; a cooler parcel tends to experience restoring buoyancy. Humidity, condensation, entrainment, variable layers and other influences limit the dry approximation; it is not a complete weather prediction.",
    "example": "From 20°C, the parcel reaches 10.2°C and environment 14°C.",
    "task": "Find the parcel temperature. Find both environmental temperatures and differences. Classify the dry restoring or reinforcing tendency.",
    "question": "If Γe=12 K/km, a rising dry parcel is what relative to its surroundings?",
    "options": [
      "Warmer",
      "Always equal",
      "Cooler"
    ],
    "answer": 0,
    "why": "It cools more slowly than the environment.",
    "objective": "Compare a stipulated dry parcel with its environmental profile.",
    "misconception": "One lapse rate does not describe every atmospheric layer or moisture condition.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "analysis-social-marginal-cost",
    "title": "Marginal social cost and external effects",
    "level": "Research",
    "body": "A market activity may create costs for people outside the transaction. A simplified welfare model distinguishes marginal private cost from marginal social cost, which adds the stipulated marginal external damage. Marginal benefit measures the additional modeled benefit of one more unit. Under a competitive benchmark with no other distortions, private equilibrium equates marginal benefit with private marginal cost. A social benchmark equates benefit with social marginal cost, subject to feasibility and the chosen welfare accounting assumptions. For fictional MB(q)=20−q, MPC(q)=4+q and external damage four per unit, the private benchmark is q=8 and social benchmark q=6. The social marginal benefit minus cost is 12−2q, negative above six. Moving from six to eight therefore creates a modeled triangular welfare loss of 4 tokens. These calculations reveal the effect of omitting an external cost, but do not establish real-world damages, equitable outcomes or a universally appropriate policy.",
    "example": "MB=20−q, MPC=4+q, damage=4 gives private 8 and social 6.",
    "task": "Calculate private and social quantities. Find triangular welfare loss. Identify a missing institutional or distributional consideration.",
    "question": "What is MSC in the additive model?",
    "options": [
      "MPC minus damage",
      "MPC plus damage",
      "Total revenue"
    ],
    "answer": 1,
    "why": "The social accounting boundary includes the external cost.",
    "objective": "Derive private and social benchmark quantities and welfare loss.",
    "misconception": "A modeled efficient quantity does not automatically establish fairness or feasibility.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "analysis-randomization-inference",
    "title": "Randomization inference and sharp null hypotheses",
    "level": "Research",
    "body": "Randomization inference uses the known assignment mechanism of an experiment to construct a reference distribution for a chosen statistic under a specified sharp null. The sharp null of no treatment effect for every unit means each observed outcome remains fixed when hypothetical assignments vary. This differs from a null about only an average effect. The exact calculation depends on the assignment rule, statistic and hypothesis, rather than requiring a normal sampling distribution. For four fictional outcomes 1,2,3,4, assign exactly two units to treatment with all six pairs equally likely. Under the sharp null the treated-minus-control mean differences are −2,−1,0,0,1,2. If the observed treated pair is 3 and 4, the difference is two; two assignments are at least as extreme in absolute value, so the prespecified two-sided p-value is 2/6. The one-sided positive tail is 1/6. These probabilities condition on the null and assignment mechanism, not on the probability that the null is true.",
    "example": "Outcomes 1,2,3,4 with treated pair 3,4 give two-sided p=1/3.",
    "task": "Enumerate the six statistic values. Calculate the observed difference and exact p-value. Explain why the result does not give the probability of the null.",
    "question": "Under the sharp null, what remains fixed?",
    "options": [
      "The treatment labels",
      "Outcomes attached to units",
      "Every possible test statistic"
    ],
    "answer": 1,
    "why": "No individual treatment effect means the outcomes are unchanged across assignments.",
    "objective": "Enumerate exact assignments and interpret a sharp-null randomization p-value.",
    "misconception": "A p-value is not the posterior probability that the null hypothesis holds.",
    "review": "original; independent review pending"
  }
],names={
  "reason": "Formal proof and recursion",
  "systems": "Stochastic dynamics and equilibrium",
  "quant": "Optimization under explicit constraints",
  "science": "Thermodynamic states and energy accounting",
  "build": "Scaling and engineering verification",
  "human": "Ethical allocation and plural values",
  "compute": "Information theory and representation",
  "physical": "Orbital mechanics and conservation",
  "bio": "Genetic inference and chromosome structure",
  "earth": "Atmospheric thermodynamics",
  "economics": "Quantitative welfare analysis",
  "research": "Experimental design and exact inference"
};LESSONS.push(...added);for(const d of globalThis.ORIGIN_ADVANCED_PATHS){const items=added.filter(l=>l.track===d.track);d.paths.push({id:d.track+'-analytic-methods',title:names[d.track],lessons:items.map(({id,title,level})=>({id,title,level}))})}})();

/* Original disciplinary depth expansion; independent academic review pending. */
(()=>{const added=[
  {
    "track": "reason",
    "id": "depth-inclusion-exclusion",
    "title": "Inclusion–exclusion and overlapping evidence",
    "level": "Research",
    "body": "An inclusive logical disjunction is true when at least one of its propositions is true, including the case in which both are true. Counting the members of two finite sets therefore requires attention to their intersection. If every member of A and B is counted separately, the elements lying in both sets have been counted twice. Subtract the intersection once to recover the size of the union. This connects a logical distinction to a quantitative counting rule. For finite sets, |A∪B|=|A|+|B|−|A∩B|. In a fictional library, 24 learners use a mathematics module, 19 use a science module and 8 use both. Exactly 35 use at least one, not 43. With three sets, subtract all pairwise intersections from the sum of individual sizes, then add back the triple intersection. An element present in all three was counted three times and subtracted three times, so it must be restored once.",
    "example": "24+19−8=35 distinct learners.",
    "task": "Calculate the union size. Calculate how many members belong to A only. Explain why the triple intersection is added back.",
    "question": "If A contains 20 members, B contains 15 and their overlap is 5, what is the union size?",
    "options": [
      "30",
      "35",
      "40"
    ],
    "answer": 0,
    "why": "Subtract the five double-counted members.",
    "objective": "Distinguish inclusive disjunction from mutually exclusive categories and audit overlapping counts.",
    "misconception": "Adding category counts is valid only when their overlaps are appropriately accounted for.",
    "review": "original; independent review pending"
  },
  {
    "track": "systems",
    "id": "depth-queue-utilization",
    "title": "Queue utilization and nonlinear waiting",
    "level": "Research",
    "body": "A service system receives requests and processes them using limited capacity. In an ideal single-server M/M/1 model, arrivals follow a Poisson process with rate λ and independent service durations are exponentially distributed with mean 1/μ. The utilization ρ=λ/μ is dimensionless. A stationary distribution with finite mean queue length requires λ below μ. This is a highly specific stochastic model; a system with scheduled arrivals, batching or multiple servers need not obey the same waiting formula. Under those assumptions the stationary mean time in the system, including service, is W=1/(μ−λ). Mean waiting before service is Wq=W−1/μ. Consider a fictional server with μ=12 requests per hour and λ=8. Its mean total time is a quarter hour and its mean queue wait is one sixth hour. Raising λ to ten doubles total time to half an hour even though demand rises by only one quarter. This nonlinear relationship follows from the denominator approaching zero.",
    "example": "λ=8,μ=12 per hour yields W=15 minutes and Wq=10 minutes.",
    "task": "Calculate each utilization. Find total mean time and mean queue wait for each. Explain why the formula does not apply at λ=15.",
    "question": "Under M/M/1 assumptions, λ=9 and μ=12 give total mean time of what?",
    "options": [
      "5 minutes",
      "20 minutes",
      "45 minutes"
    ],
    "answer": 1,
    "why": "1/(12−9) hour equals 20 minutes.",
    "objective": "Calculate utilization and distinguish queue delay from total system time under stated assumptions.",
    "misconception": "Spare average capacity does not guarantee negligible waiting.",
    "review": "original; independent review pending"
  },
  {
    "track": "quant",
    "id": "depth-orthogonal-basis",
    "title": "Orthogonal bases and vector decomposition",
    "level": "Research",
    "body": "A basis of a finite-dimensional vector space is a set of linearly independent vectors spanning that space. Coordinates describe how a vector is written in the chosen basis, not a different underlying vector. In a Euclidean space, two vectors are orthogonal when their dot product equals zero. An orthonormal basis is both orthogonal and composed of unit vectors. These properties simplify coordinate calculation, because dotting a vector with one basis vector removes contributions from every other basis direction. For an orthonormal basis e₁,…,eₙ, any vector v has representation Σ(v·eᵢ)eᵢ. In the plane, take e₁=(3/5,4/5) and e₂=(−4/5,3/5). Their dot product is zero and both have norm one. For v=(5,0), the coefficients are 3 and −4. Reconstruction gives 3e₁−4e₂=(5,0). If an orthogonal basis is not normalized, the coefficient along u is (v·u)/(u·u), not simply v·u.",
    "example": "v=(5,0) has coefficients 3 and −4 in the stated rotated orthonormal basis.",
    "task": "Verify orthogonality. Compute the two expansion coefficients. Reconstruct v and compare its squared norm with coefficient contributions.",
    "question": "What is the dot product of distinct orthonormal basis vectors?",
    "options": [
      "1",
      "−1",
      "0"
    ],
    "answer": 2,
    "why": "Orthogonality means zero dot product.",
    "objective": "Compute coordinates in an orthogonal basis and verify reconstruction.",
    "misconception": "Orthogonal vectors need not have unit length.",
    "review": "original; independent review pending"
  },
  {
    "track": "science",
    "id": "depth-reaction-order",
    "title": "Reaction order and initial-rate inference",
    "level": "Research",
    "body": "A reaction-rate law describes how a measured rate depends on specified concentrations under a particular model and conditions. A simple empirical form is r=k[A]ᵐ[B]ⁿ, where the exponents are reaction orders. They are not automatically equal to stoichiometric coefficients; a proposed mechanism may imply a rate law, but empirical evidence is needed to evaluate it. The units of k depend on the total order and on the units used for concentration and rate. To infer an exponent from ideal initial-rate data, compare cases changing one concentration while holding other factors fixed. If doubling A at fixed B multiplies rate by four, the assumed power-law model gives 2ᵐ=4 and m=2. If doubling B at fixed A doubles rate, n=1. A third independent condition helps test the fitted relationship. This is a theoretical analysis of fictional rate measurements, not a procedure for preparing or conducting chemical reactions.",
    "example": "Doubling A and quadrupling rate gives m=2.",
    "task": "Find m and n. Determine k in the stipulated units. Predict the rate at A=2,B=3 and describe a needed independent check.",
    "question": "If tripling B triples rate at fixed A, what is its inferred order?",
    "options": [
      "1",
      "2",
      "3"
    ],
    "answer": 0,
    "why": "3ⁿ=3 implies n=1.",
    "objective": "Derive power-law orders from controlled hypothetical rate ratios.",
    "misconception": "Reaction order does not generally follow directly from the balanced chemical equation.",
    "review": "original; independent review pending"
  },
  {
    "track": "build",
    "id": "depth-elastic-deformation",
    "title": "Stress, strain and linear elastic models",
    "level": "Research",
    "body": "In a simplified uniform bar under axial loading, engineering stress is force F divided by the original cross-sectional area A. Engineering strain is change in length ΔL divided by original length L₀ and is dimensionless. In a uniaxial linear elastic idealization, stress σ=Eε, where E is Young's modulus. This relation describes a limited regime of reversible material response, not all possible loading conditions or material behavior. Geometry and boundary conditions affect whether the uniform approximation is appropriate. Combining the definitions yields ΔL=FL₀/(AE) within that idealized regime. For a fictional normalized bar with F=20, L₀=2, A=4 and E=1000 in consistent units, the extension is 0.01 length units. Doubling area at fixed force halves the predicted extension; doubling length doubles it. These proportionalities do not establish load capacity. Buckling, fracture, stress concentration, fatigue and nonlinearity are separate phenomena that the simplified equation does not represent.",
    "example": "F=20,L₀=2,A=4,E=1000 gives ΔL=0.01.",
    "task": "Calculate stress and strain for the first bar. Calculate extension for both bars. Explain why no safety conclusion follows.",
    "question": "What quantity is dimensionless?",
    "options": [
      "Stress",
      "Strain",
      "Young's modulus"
    ],
    "answer": 1,
    "why": "Strain is a ratio of lengths.",
    "objective": "Calculate stress and strain and explain the limits of linear elastic predictions.",
    "misconception": "A small calculated elastic extension does not certify a structure as safe.",
    "review": "original; independent review pending"
  },
  {
    "track": "human",
    "id": "depth-collective-ranking",
    "title": "Collective preference cycles and social choice",
    "level": "Research",
    "body": "An individual's ranking of alternatives can be complete and transitive while pairwise majority aggregation across individuals produces a cycle. Consider three fictional voters choosing among A, B and C. Voter one ranks A above B above C; voter two ranks B above C above A; voter three ranks C above A above B. Each individual ranking is internally consistent. A collective comparison applies a different decision rule, so its properties require separate analysis. Comparing A with B, voters one and three prefer A. Comparing B with C, voters one and two prefer B. Comparing C with A, voters two and three prefer C. The majority relation therefore cycles A over B over C over A. This does not mean every voting method fails or that actual voters are irrational. It shows that a particular aggregation rule need not produce a transitive collective ranking. Alternative rules make different normative and procedural trade-offs.",
    "example": "A beats B, B beats C, and C beats A in the specified profile.",
    "task": "Calculate the winner of each pairwise comparison. Calculate all three positional scores. Explain why choosing a tie-break or agenda rule involves additional procedural assumptions.",
    "question": "What does the majority cycle demonstrate?",
    "options": [
      "All voters are irrational",
      "Pairwise majority aggregation can be nontransitive",
      "No collective decision is possible"
    ],
    "answer": 1,
    "why": "The aggregation rule can generate a cycle despite individually transitive rankings.",
    "objective": "Identify a majority cycle and distinguish individual preferences from collective rankings.",
    "misconception": "Transitive individual rankings do not guarantee transitive pairwise majority outcomes.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "depth-topological-order",
    "title": "Topological sorting and dependency constraints",
    "level": "Research",
    "body": "A directed graph represents ordered relationships as edges from one vertex to another. In a dependency graph an edge u→v can mean that u must precede v. A topological ordering is a list of all vertices in which every directed edge points from an earlier vertex to a later one. Such an ordering exists exactly when the finite directed graph is acyclic. Multiple valid orderings may exist, so an algorithm should not assume there is a unique schedule. Kahn's algorithm begins with the vertices of indegree zero, meaning no remaining incoming dependencies. Remove one such vertex, append it to the ordering, and decrement the indegrees of its outgoing neighbors. Repeat until all vertices are removed or no eligible vertex remains. If vertices remain with no zero-indegree vertex, the remaining graph contains a directed cycle. With adjacency lists and a suitable queue, each vertex and edge is processed a constant number of times, giving O(V+E) time.",
    "example": "For A→C, B→C and C→D, both A,B,C,D and B,A,C,D are valid.",
    "task": "Track initial indegrees and each removal. Verify the resulting order against every edge. Add D→A and explain what changes.",
    "question": "Which vertex may Kahn's algorithm remove next?",
    "options": [
      "A remaining vertex of indegree zero",
      "Any vertex of maximum indegree",
      "Only a vertex with no outgoing edges"
    ],
    "answer": 0,
    "why": "It has no remaining prerequisites.",
    "objective": "Construct and verify a topological order or identify a cycle.",
    "misconception": "A topological ordering is not necessarily unique or a shortest path.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "depth-thermal-conduction",
    "title": "Thermal conduction and steady heat flux",
    "level": "Research",
    "body": "Thermal conduction transfers energy through a material in response to a temperature gradient. Fourier's law in one dimension writes heat flux q=−k dT/dx, with k the thermal conductivity. Heat flux is power per unit area, and the negative sign indicates transfer toward lower temperature. In a steady plane layer of uniform conductivity with fixed boundary temperatures and no internal heat generation, the temperature profile is linear under the idealized one-dimensional assumptions. For a layer of thickness L and area A, the magnitude of steady conductive power is kAΔT/L. It is convenient to define thermal resistance R=L/(kA), giving power ΔT/R. For two ideal layers in series with identical area and no contact resistance, the same steady power passes through both and their resistances add. The temperature difference across each is proportional to its resistance. This is a simplified transport model, not a complete building or equipment assessment.",
    "example": "R₁=2,R₂=3 K/W and ΔT=10 K yield power 2 W.",
    "task": "Calculate steady power. Calculate each layer's temperature drop and interface temperature from the hot side. Explain which assumptions would fail in transient heating.",
    "question": "In a series steady-state model, what is the total thermal resistance?",
    "options": [
      "R₁R₂",
      "R₁+R₂",
      "R₁−R₂"
    ],
    "answer": 1,
    "why": "The temperature drops add at common power.",
    "objective": "Calculate steady conductive power and series thermal resistance.",
    "misconception": "A higher conductivity does not necessarily mean a larger total heat transfer without considering geometry and boundary conditions.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "depth-diversity-index",
    "title": "Species diversity and effective species numbers",
    "level": "Research",
    "body": "Species richness counts the distinct species recorded in a sample, while evenness concerns how abundance is distributed among them. Two communities can contain the same number of species but differ strongly in dominance. A probability-based diversity measure uses relative abundances pᵢ, which sum to one when the sampled individuals are classified consistently. Shannon diversity with natural logarithms is H=−Σpᵢln pᵢ, with a zero term interpreted by continuity. The effective number of equally abundant species is exp(H). Four equally abundant species give H=ln4 and effective number four. A community with proportions 0.7,0.1,0.1,0.1 has the same richness but H≈0.9404 and effective number approximately 2.56. The transformation helps interpret an index as the number of equally abundant species that would produce the same entropy. It is not a direct measure of ecological health or the value of any species.",
    "example": "Equal proportions 0.25 give effective diversity four.",
    "task": "Calculate proportions and richness for both. Compute Shannon diversity using natural logarithms. Compute effective diversity and explain a sampling limitation.",
    "question": "Which community has maximum Shannon diversity among four species?",
    "options": [
      "All four equally abundant",
      "One overwhelmingly dominant",
      "Exactly one species present"
    ],
    "answer": 0,
    "why": "Uniform relative abundance maximizes entropy for fixed richness.",
    "objective": "Compare richness, evenness and effective diversity using synthetic abundances.",
    "misconception": "Equal richness does not establish equal diversity or ecological condition.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "depth-sediment-budget",
    "title": "Sediment continuity and channel storage",
    "level": "Research",
    "body": "A sediment budget tracks material entering, leaving and accumulating inside a specified control volume over a chosen period. If mass is conserved and all relevant source and sink terms are accounted for, change in stored mass equals inputs minus outputs. Erosion and deposition within the control volume redistribute material but do not create or destroy total sediment mass. Their effect on storage depends on whether the boundary is drawn around the whole system or just a particular compartment. For a fictional channel reach, upstream input is 120 mass units per day, tributary input 30 and downstream export 100. With no other sources or sinks, net storage increases by 50 per day. Over four days at constant rates the increase is 200 units. If the downstream export is only estimated, uncertainty in the difference can be large relative to the net change. A mass-balance residual indicates missing terms or measurement inconsistency, not automatically a specific transport mechanism.",
    "example": "120+30−100=50 mass units per day.",
    "task": "Calculate the predicted storage change. Find the residual measured minus predicted. Give two possible explanations without claiming a mechanism is established.",
    "question": "Which term belongs in the storage equation?",
    "options": [
      "Input minus output",
      "Input plus output regardless of direction",
      "Output divided by input"
    ],
    "answer": 0,
    "why": "Conservation uses signed boundary flows.",
    "objective": "Construct a sediment control-volume balance and diagnose unexplained residuals.",
    "misconception": "A change in storage does not uniquely identify where erosion or deposition occurred.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "depth-public-good",
    "title": "Public goods and voluntary contribution incentives",
    "level": "Research",
    "body": "A pure public good is characterized by nonrival consumption and nonexcludability within a specified model. Nonrival means one person's use does not reduce the available benefit to others; nonexcludability means withholding access from noncontributors is infeasible or costly. These properties can make private willingness to contribute differ from the collective benefit of provision. Real goods often exhibit partial rivalry or excludability, so the categories describe modeled properties rather than fixed labels. Consider two fictional individuals each choosing whether to contribute one token. Each token contributed generates 0.75 token of benefit for each person. A contributor pays one token and receives 0.75 from their own contribution, so the private marginal net change is −0.25, holding the other person's choice fixed. The combined benefit of a contribution is 1.5 and its cost is one, a net gain of 0.5. This difference illustrates an incentive problem, not a claim about every actual participant's motivations.",
    "example": "Private net −0.25 and collective net +0.5 per contribution.",
    "task": "Find the private net change from contributing. Find the combined net change per contribution. Compare total net benefit when zero versus all three contribute.",
    "question": "Which property means one person's use does not reduce another person's benefit?",
    "options": [
      "Nonrivalry",
      "Excludability",
      "Scarcity of every unit"
    ],
    "answer": 0,
    "why": "Nonrival consumption permits shared benefit.",
    "objective": "Distinguish private marginal incentive from collective surplus in a public-good model.",
    "misconception": "A socially beneficial contribution need not be individually profitable under a given incentive structure.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "depth-difference-in-differences",
    "title": "Difference-in-differences and comparison trends",
    "level": "Research",
    "body": "Difference-in-differences compares a change over time in a group exposed to an intervention with the change in a comparison group. In the simplest two-group, two-period setup, the estimate is (treated post minus treated pre) minus (comparison post minus comparison pre). The motivation is that a before–after change alone may include broader influences unrelated to the intervention. The method does not automatically remove every source of confounding, and its causal interpretation requires design assumptions. Suppose fictional treated group means are 50 before and 62 after, while comparison group means are 48 before and 55 after. The treated change is 12 and comparison change is 7, so the difference-in-differences contrast is 5. Under a suitable parallel-trends assumption for untreated potential outcomes, the comparison change approximates the treated group's counterfactual change. Without this assumption, the same arithmetic remains descriptive but need not identify an intervention effect.",
    "example": "(62−50)−(55−48)=5.",
    "task": "Compute both changes and the difference-in-differences contrast. Compare earlier pre-period trends. Explain why matching earlier changes cannot establish parallel counterfactual trends after treatment.",
    "question": "Which assumption is central to the simple causal interpretation?",
    "options": [
      "The groups have exactly equal initial means",
      "The untreated potential outcomes would follow parallel trends",
      "The treatment group never changes"
    ],
    "answer": 1,
    "why": "Parallel untreated trends support the counterfactual comparison.",
    "objective": "Calculate a two-period difference-in-differences contrast and identify its causal assumptions.",
    "misconception": "Subtracting a comparison trend does not prove causality without assumptions.",
    "review": "original; independent review pending"
  }
],names={
  "reason": "Counting and logical structure",
  "systems": "Capacity, variability and service systems",
  "quant": "Linear algebra and geometric reasoning",
  "science": "Kinetics and model discrimination",
  "build": "Material response and design limitations",
  "human": "Institutions, preference aggregation and fairness",
  "compute": "Graph algorithms and formal verification",
  "physical": "Transport physics and conservation",
  "bio": "Ecological measurement and interpretation",
  "earth": "Earth surface transport and mass balances",
  "economics": "Collective provision and institutional economics",
  "research": "Quasi-experimental causal reasoning"
};LESSONS.push(...added);for(const d of globalThis.ORIGIN_ADVANCED_PATHS){const items=added.filter(l=>l.track===d.track);d.paths.push({id:d.track+'-disciplinary-depth',title:names[d.track],lessons:items.map(({id,title,level})=>({id,title,level}))})}})();

/* Original inquiry methods expansion; independent academic review pending. */
(()=>{const added=[
  {
    "track": "reason",
    "id": "inquiry-conditional-independence",
    "title": "Conditional independence and evidence factorization",
    "level": "Research",
    "body": "Two events A and B are conditionally independent given C with positive probability when P(A∩B|C)=P(A|C)P(B|C). The condition matters: dependence can arise when a population combines distinct subgroups, even when events are independent within every subgroup. Conversely conditioning on a shared consequence can create an association. Independence is a property of the specified probability model and should not be confused with disjointness, which means two events cannot occur together. Consider two equally common fictional environments. In the first, events A and B independently have probability 0.8 each; in the second they independently have probability 0.2 each. The marginal probabilities of both events are 0.5, but the joint probability is (0.64+0.04)/2=0.34 rather than 0.25. They are conditionally independent within each environment but not marginally independent. Multiplying marginal probabilities would understate the chance of observing both in this mixture.",
    "example": "Marginal P(A)=P(B)=0.5, joint 0.34.",
    "task": "Compute each marginal probability. Compute the pooled joint probability. Compare with the marginal product and state what can be concluded.",
    "question": "What is P(A∩B|C) under conditional independence?",
    "options": [
      "P(A|C)+P(B|C)",
      "P(A|C)P(B|C)",
      "Always zero"
    ],
    "answer": 1,
    "why": "Conditional independence factorizes the conditional joint probability.",
    "objective": "Distinguish conditional from marginal independence through explicit factorization.",
    "misconception": "Independence within groups does not imply independence after pooling groups.",
    "review": "original; independent review pending"
  },
  {
    "track": "systems",
    "id": "inquiry-competing-time-scales",
    "title": "Competing time scales and coupled relaxation",
    "level": "Research",
    "body": "A system can approach equilibrium through several mechanisms operating at different characteristic rates. Consider two independent deviations x and y satisfying dx/dt=−ax and dy/dt=−by, where both rates are positive and have units of inverse time. Each deviation decays exponentially, x(t)=x₀e^(−at) and y(t)=y₀e^(−bt). The time constants are 1/a and 1/b. A single measured total can conceal these different contributions, so interpreting one observed decay rate requires a model of the components. Take x₀=y₀=1, a=2 and b=0.2 per time unit. At t=1, x≈0.1353 while y≈0.8187. Their sum is about 0.954, not the result of simply averaging the two rate constants. At late times the slower component dominates this particular positive sum. If initial amplitudes or measurement signs differ, cancellation or different apparent behavior can occur. Time-scale separation is an approximation with a stated range of validity, not a guarantee that fast components are always irrelevant.",
    "example": "Rates 2 and 0.2 give time constants 0.5 and 5.",
    "task": "Calculate time constants. Calculate x,y and total at t=4. Identify the dominant component and state why the approximation is conditional.",
    "question": "Which rate has the larger time constant?",
    "options": [
      "2 per unit time",
      "0.2 per unit time",
      "Both equal"
    ],
    "answer": 1,
    "why": "Time constant is the reciprocal of the positive decay rate.",
    "objective": "Compare exponential time constants and explain when a slow component dominates.",
    "misconception": "A sum of exponentials is generally not one exponential with the average rate.",
    "review": "original; independent review pending"
  },
  {
    "track": "quant",
    "id": "inquiry-covariance-correlation",
    "title": "Covariance, correlation and linear dependence",
    "level": "Research",
    "body": "Covariance measures the average product of two centered deviations. In a finite equally weighted population, cov(X,Y)=Σ(xᵢ−μx)(yᵢ−μy)/n. A positive value means large values tend to occur together in this centered product sense, while a negative value indicates opposite signs tend to occur together. Covariance has units equal to the product of the variables' units. Correlation standardizes it by dividing by both positive standard deviations, producing a dimensionless measure between −1 and 1. For x=(1,2,3), y=(2,4,6), the centered vectors are (−1,0,1) and (−2,0,2). Their population covariance is 4/3; their standard deviations are √(2/3) and √(8/3), giving correlation one. Adding a constant to a variable does not alter centered deviations. Multiplying one variable by a negative constant reverses the correlation sign. Zero correlation does not imply independence in general, because nonlinear dependence can leave the centered product average equal to zero.",
    "example": "x=(−1,0,1), y=x² gives covariance zero.",
    "task": "Compute both means. Compute population covariance. Explain why independence does not follow.",
    "question": "What happens to correlation when one nonconstant variable is multiplied by −2?",
    "options": [
      "Its sign reverses",
      "It doubles",
      "It becomes zero"
    ],
    "answer": 0,
    "why": "Standardization removes magnitude scaling, while the negative multiplier reverses the sign.",
    "objective": "Calculate and interpret population covariance and correlation, including nonlinear counterexamples.",
    "misconception": "Zero correlation does not generally establish independence.",
    "review": "original; independent review pending"
  },
  {
    "track": "science",
    "id": "inquiry-gibbs-equilibrium",
    "title": "Gibbs energy and reaction equilibrium",
    "level": "Research",
    "body": "At fixed temperature and pressure, the Gibbs energy G=H−TS is a thermodynamic potential. For a specified chemical reaction, the reaction Gibbs energy describes how the system Gibbs energy changes with reaction extent under the relevant conditions. In a simple model it is ΔrG=ΔrG°+RT ln Q, where Q is the dimensionless reaction quotient built from activities. The standard change and actual change are distinct: actual composition influences the thermodynamic driving force. At equilibrium under the stated assumptions, ΔrG=0 and Q=K, so ΔrG°=−RT ln K. Substituting gives ΔrG=RT ln(Q/K). With positive absolute temperature, Q<K implies negative reaction Gibbs energy for the forward direction, while Q>K implies positive. This predicts thermodynamic tendency in the represented model, not speed, practical yield under every condition or safety. Activities and reaction definitions must be consistent; this is a paper-only calculation.",
    "example": "Q/K=0.5 gives ΔrG/(RT)=ln(0.5)≈−0.693.",
    "task": "Calculate the three normalized Gibbs energy changes. Classify forward, equilibrium and reverse tendencies. Explain why the result does not specify reaction speed.",
    "question": "What is ΔrG when Q=K?",
    "options": [
      "RT",
      "Zero",
      "Always positive"
    ],
    "answer": 1,
    "why": "The logarithm of one is zero.",
    "objective": "Relate a reaction quotient to equilibrium through the sign of Gibbs energy.",
    "misconception": "Thermodynamic favorability is not a guarantee of rapid reaction or safe operation.",
    "review": "original; independent review pending"
  },
  {
    "track": "build",
    "id": "inquiry-fault-tree-common-cause",
    "title": "Fault trees and common-cause failure",
    "level": "Research",
    "body": "A fault tree describes combinations of modeled events that lead to an undesired system condition. An OR gate means at least one input event suffices, while an AND gate requires all its inputs. For independent events with probabilities p and q over the same specified mission, the probability of their AND is pq and their OR is p+q−pq. These formulas are not valid substitutions for dependence analysis: common environmental or shared resource failures can affect several components simultaneously. Suppose two redundant virtual modules fail independently with conditional probability 0.1 when a shared resource is available. A separate common-cause event with probability 0.02 disables both modules. If that event does not occur, redundancy fails only when both modules independently fail, giving total failure probability 0.02+0.98×0.01=0.0298. The naive value 0.01 omits the shared dependency. This is a stipulated mission model, not a real reliability certification, and the assumptions must be documented.",
    "example": "Common-cause probability 0.02 yields total modeled failure 0.0298.",
    "task": "Calculate the conditional redundant failure probability. Combine with the shared event. Compare with ignoring the shared event and explain the limitation.",
    "question": "For independent p=0.1 and q=0.2, what is their AND probability?",
    "options": [
      "0.3",
      "0.02",
      "0.28"
    ],
    "answer": 1,
    "why": "The joint probability is the product under independence.",
    "objective": "Calculate fault-tree event probabilities with an explicit common-cause term.",
    "misconception": "Redundancy does not automatically eliminate shared failure mechanisms.",
    "review": "original; independent review pending"
  },
  {
    "track": "human",
    "id": "inquiry-virtue-practical-wisdom",
    "title": "Virtue ethics and practical wisdom",
    "level": "Research",
    "body": "Virtue ethics evaluates action partly through the qualities of character and judgment involved in living well. In an Aristotelian framework, practical wisdom concerns deliberating well about what to do in particular circumstances. It is not merely technical skill at selecting effective means, because the worth of the ends and the morally relevant features of a situation also matter. Virtues are cultivated dispositions rather than single isolated performances, and their application cannot always be reduced to a mechanical rule. Consider a fictional team member who discovers an error in a shared report. Honesty supports acknowledging it; courage may be needed when disclosure is uncomfortable; care suggests explaining the error without needless humiliation. A virtuous response is not simply the arithmetic midpoint between silence and maximal disclosure. It requires attention to responsibilities, foreseeable effects and the people involved. Other ethical frameworks may justify similar actions through duties or consequences, but their reasoning need not be identical.",
    "example": "Correction can be honest, responsible and considerate without concealing the error.",
    "task": "Identify relevant virtues and competing considerations. Compare private correction before publication with knowingly leaving the error. Describe a changed circumstance that could require a different response.",
    "question": "What is practical wisdom chiefly concerned with?",
    "options": [
      "Deliberating well about action in concrete circumstances",
      "Maximizing a numerical score only",
      "Following every impulse"
    ],
    "answer": 0,
    "why": "Practical wisdom concerns good judgment about action and ends.",
    "objective": "Explain how practical wisdom integrates character, circumstances and ethical reasons.",
    "misconception": "Virtue is not a fixed numerical midpoint or a single successful act.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "inquiry-prefix-codes",
    "title": "Prefix codes and uniquely decodable representation",
    "level": "Research",
    "body": "A binary prefix code assigns a finite bit string to each symbol so that no assigned codeword is a prefix of another. This property permits immediate decoding by traversing a binary tree from the root until a leaf is reached, then returning to the root for the next symbol. Without a prefix condition, some codes may still be uniquely decodable, but immediate parsing is not guaranteed. Code validity must be checked separately from expected length and actual implementation overhead. Consider symbols A,B,C with probabilities 0.5,0.25,0.25 and codewords 0,10,11. Expected length is 0.5×1+0.25×2+0.25×2=1.5 bits. Its entropy is also 1.5 bits for this particular source, so it attains the usual lower bound. Encoding ABC produces 01011, which can be parsed unambiguously as 0|10|11. Changing probabilities can make the same code less efficient; finite encoded files also require information about codebook and framing.",
    "example": "A=0,B=10,C=11 gives ABC=01011.",
    "task": "Check that the code is prefix-free. Decode the received bits. Calculate expected code length.",
    "question": "Which proposed code is prefix-free?",
    "options": [
      "0,01,1",
      "0,10,11",
      "1,11,111"
    ],
    "answer": 1,
    "why": "No member of the second set begins another member.",
    "objective": "Check prefix validity, decode strings and calculate expected code length.",
    "misconception": "A code with short individual words is not automatically prefix-free.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "inquiry-polarization-intensity",
    "title": "Polarization and Malus's law",
    "level": "Research",
    "body": "Linear polarization describes a transverse electromagnetic wave whose electric field oscillates along a fixed direction in an ideal description. An ideal linear polarizer transmits the electric-field component along its transmission axis. For linearly polarized incident light at angle θ to that axis, the transmitted field amplitude is proportional to cos θ. Intensity is proportional to squared amplitude under the same propagation conditions, leading to Malus's law I=I₀ cos²θ for an ideal analyzer. At θ=0 degrees, ideal transmission equals incident intensity; at 90 degrees it is zero. At 60 degrees, cos θ=0.5, so transmitted intensity is one quarter of the incident value, not one half. An ideal first polarizer applied to unpolarized light transmits half on average under the standard isotropic polarization assumption. Subsequent polarizers act on the newly polarized transmitted light. Actual components have imperfect extinction and losses, so this mathematical law is a reference model.",
    "example": "At 60°, I/I₀=cos²60°=1/4.",
    "task": "Calculate all four transmitted intensities. Explain the difference between amplitude and intensity. Insert an ideal 45° polarizer between aligned input and a 90° analyzer; calculate final intensity.",
    "question": "At 45°, what is the ideal transmitted intensity fraction?",
    "options": [
      "0.5",
      "√2/2",
      "0.25"
    ],
    "answer": 0,
    "why": "Squaring cos 45° gives one half.",
    "objective": "Compute ideal polarization intensity and distinguish field amplitude from intensity.",
    "misconception": "Intensity does not generally scale linearly with the projected electric-field amplitude.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "inquiry-osmotic-potential",
    "title": "Osmosis and water potential",
    "level": "Research",
    "body": "Osmosis describes net movement of solvent across a selectively permeable boundary in response to differences in solvent chemical potential. For dilute aqueous systems, an idealized water potential combines a pressure contribution and a negative solute contribution. At the same temperature, adding impermeant dissolved solute can lower water potential relative to pure water. Water tends to move from higher to lower water potential through a suitable membrane, while pressure differences can oppose that tendency. In a simple ideal dilute model with negligible gravitational terms, the solute contribution is approximately −iCRT, where i describes the effective number of dissolved particles per formula unit, C is concentration and T absolute temperature. The pressure contribution can offset this term. A fictional pair of compartments has water potentials −0.2 and −0.5 in the same units; the initial tendency is from −0.2 toward −0.5 if the membrane permits water and the assumptions hold. This is not a description of every biological membrane.",
    "example": "Water potential −0.2 is higher than −0.5.",
    "task": "Calculate both total potentials. Determine the modeled initial direction. Find the pressure contribution in A that equalizes potentials.",
    "question": "When total water potentials are equal, what is the ideal net tendency?",
    "options": [
      "Always toward the more concentrated side",
      "No net water flow under the stated model",
      "Always outward from both compartments"
    ],
    "answer": 1,
    "why": "Equal water potentials remove the modeled driving gradient.",
    "objective": "Determine the direction of ideal water movement from combined pressure and solute contributions.",
    "misconception": "Water movement cannot always be predicted from solute concentration alone.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "inquiry-radiative-forcing-response",
    "title": "Radiative imbalance and climate response time",
    "level": "Research",
    "body": "A global energy-balance model represents temperature response through a simplified energy budget. Let T be a temperature anomaly, F a prescribed radiative forcing, λ a positive restoring coefficient and C an effective heat capacity per unit area. The linear model C dT/dt=F−λT describes storage of energy when forcing exceeds the modeled increase in outgoing flux. Its parameters summarize processes rather than resolve geographical variation, atmospheric circulation or ocean layers. For constant F and initial T=0, the model solution is T(t)=F/λ[1−exp(−λt/C)]. The equilibrium anomaly is F/λ and the characteristic time is C/λ. A hypothetical forcing of 2 W/m² and restoring coefficient 1 W/(m² K) give equilibrium 2 K. After one time constant the model reaches about 1.264 K. Increasing effective heat capacity delays the approach without changing equilibrium in this model, whereas changing λ alters both quantities.",
    "example": "F=2,λ=1 gives equilibrium 2 K; at one τ the anomaly is ≈1.264 K.",
    "task": "Find equilibrium anomaly for both. Calculate time constants. Compare anomalies at t=2 in each model.",
    "question": "Which parameter determines equilibrium together with F in this model?",
    "options": [
      "C only",
      "λ",
      "Time alone"
    ],
    "answer": 1,
    "why": "The stationary condition is F=λT.",
    "objective": "Distinguish modeled equilibrium warming from transient response and effective heat capacity.",
    "misconception": "A slower initial response does not necessarily imply a smaller modeled equilibrium change.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "inquiry-monopoly-markup",
    "title": "Monopoly output and marginal revenue",
    "level": "Research",
    "body": "A simple single-price monopoly model represents a seller facing a downward-sloping demand curve. Revenue is price times quantity, so increasing quantity can lower the price received on earlier units. Marginal revenue is the derivative of total revenue with respect to quantity, not generally the demand price. If price is P(q)=a−bq with b positive, total revenue is aq−bq² and marginal revenue is a−2bq. With constant marginal cost c and no additional binding constraint, an interior profit maximum satisfies a−2bq=c, giving q=(a−c)/(2b) when a>c. The competitive benchmark under the same simplified assumptions satisfies price equal to marginal cost, q=(a−c)/b. For a=20,b=1,c=4, monopoly output is 8 with price 12, while the benchmark quantity is 16 with price 4. These are stipulated model outcomes, not a forecast for actual firms or an assessment of market legality.",
    "example": "P=20−q implies MR=20−2q.",
    "task": "Calculate monopoly output and price. Calculate the competitive benchmark quantity. Find the triangular modeled welfare loss.",
    "question": "For P=30−2q, what is marginal revenue?",
    "options": [
      "30−4q",
      "30−2q",
      "30q−2q²"
    ],
    "answer": 0,
    "why": "Differentiate total revenue 30q−2q².",
    "objective": "Derive linear-demand marginal revenue and compare ideal output benchmarks.",
    "misconception": "Marginal revenue is not equal to price for a downward-sloping single-price demand curve.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "inquiry-interrater-agreement",
    "title": "Inter-rater agreement and chance correction",
    "level": "Research",
    "body": "When two raters classify the same units into categories, observed agreement is the proportion of units receiving the same label. This proportion can be high when a category is overwhelmingly common, even if the raters' classifications provide little independent information. Cohen's kappa compares observed agreement with an expected agreement calculated from the raters' marginal label frequencies under an independent-assignment reference model. For two categories, κ=(pₒ−pₑ)/(1−pₑ), when the denominator is positive. Suppose two fictional raters classify 100 items: both say positive for 40, both negative for 40, and disagree in each direction for 10. Observed agreement is 0.8. Each rater uses positive and negative labels equally, giving expected agreement 0.5²+0.5²=0.5. Kappa is (0.8−0.5)/(1−0.5)=0.6. Agreement is not validity; both raters may apply the same mistaken rule. Category prevalence, design and ambiguity affect interpretation.",
    "example": "80% observed, 50% chance-reference agreement gives κ=0.6.",
    "task": "Calculate observed agreement and both marginal positive rates. Compute expected agreement from marginal rates. Calculate kappa and identify a validity limitation.",
    "question": "When pₒ equals pₑ and pₑ<1, what is kappa?",
    "options": [
      "1",
      "0",
      "Undefined in all cases"
    ],
    "answer": 1,
    "why": "The numerator is zero and the denominator is positive.",
    "objective": "Calculate observed and chance-reference agreement and distinguish reliability from validity.",
    "misconception": "High agreement between raters does not prove accurate classification.",
    "review": "original; independent review pending"
  }
],names={
  "reason": "Dependence and probabilistic inference",
  "systems": "Dynamic response and model reduction",
  "quant": "Multivariate statistical structure",
  "science": "Thermodynamic driving forces",
  "build": "Reliability logic and dependency auditing",
  "human": "Character, judgment and ethical deliberation",
  "compute": "Algorithms and information representation",
  "physical": "Wave orientation and optical measurement",
  "bio": "Membrane transport and thermodynamic gradients",
  "earth": "Climate dynamics and energy storage",
  "economics": "Market structure and welfare benchmarks",
  "research": "Measurement reliability and coding protocols"
};LESSONS.push(...added);for(const d of globalThis.ORIGIN_ADVANCED_PATHS){const items=added.filter(l=>l.track===d.track);d.paths.push({id:d.track+'-inquiry-methods',title:names[d.track],lessons:items.map(({id,title,level})=>({id,title,level}))})}})();

/* Original research rigor expansion; independent academic review pending. */
(()=>{const added=[
  {
    "track": "reason",
    "id": "rigor-pigeonhole-bounds",
    "title": "The pigeonhole principle and unavoidable coincidences",
    "level": "Research",
    "body": "The pigeonhole principle states that if more objects are assigned to fewer boxes, at least one box contains at least two objects. It establishes existence without identifying which box is crowded. A generalized form says that assigning N objects among k nonempty or empty categories with k positive requires at least one category containing at least the ceiling of N/k objects. The result follows from a contradiction: if every category contained fewer than that integer, their total could not reach N. Imagine 37 fictional records classified into six mutually exclusive categories. At least one category contains seven or more records, since six categories with at most six each can hold only 36. The argument does not require uniform or random assignments. A distribution of 7,6,6,6,6,6 realizes the lower bound, so a guarantee of eight cannot be inferred from these totals alone. The bound relies on complete classification and exactly one assignment per object, not on any measured frequency model.",
    "example": "37/6 exceeds six, so the ceiling is seven.",
    "task": "Compute the guaranteed largest occupancy. Give a distribution achieving that bound. Explain why one cannot name the largest category from the total alone.",
    "question": "What is the guaranteed minimum for the most populated category among five categories containing 23 objects?",
    "options": [
      "4",
      "5",
      "6"
    ],
    "answer": 1,
    "why": "The ceiling of 23/5 is five.",
    "objective": "Derive a sharp occupancy lower bound and distinguish guarantees from predictions.",
    "misconception": "An existence guarantee does not identify the particular category or require uniform random assignments.",
    "review": "original; independent review pending"
  },
  {
    "track": "systems",
    "id": "rigor-branching-expectation",
    "title": "Branching processes and expected growth",
    "level": "Research",
    "body": "A simple branching process begins with a population of individuals, each of which independently produces a random number of descendants for the next generation according to the same stipulated distribution. If the mean number of descendants is m, the conditional expected size of the next generation given current size z is mz. Taking expectations gives expected generation size E[Zₙ]=Z₀mⁿ when the initial size is fixed. This is a statement about an ensemble mean, not a deterministic trajectory for any individual realization. Consider a hypothetical lineage in which each individual has either zero descendants with probability 0.4 or two with probability 0.6. The mean is 1.2. Starting with ten individuals, the expected size after two generations is 10×1.2²=14.4, even though realized sizes must be whole numbers. Starting with one individual, extinction in the very first generation has probability 0.4. Thus expected growth can coexist with a substantial chance of extinction; a mean above one does not guarantee survival.",
    "example": "Mean 1.2 and initial size ten give expected generation two size 14.4.",
    "task": "Find the mean offspring count. Calculate expected size at generations one and three. Find the probability of immediate extinction.",
    "question": "If m=0.5 and Z₀=16, what is E[Z₃]?",
    "options": [
      "2",
      "8",
      "16"
    ],
    "answer": 0,
    "why": "16×0.5³=2.",
    "objective": "Compute expected generation sizes and distinguish mean growth from survival.",
    "misconception": "A mean offspring count above one does not guarantee persistence.",
    "review": "original; independent review pending"
  },
  {
    "track": "quant",
    "id": "rigor-taylor-approximation",
    "title": "Taylor polynomials and approximation error",
    "level": "Research",
    "body": "A Taylor polynomial approximates a sufficiently differentiable function near a chosen expansion point using the function's value and derivatives there. For expansion around a, the first-order polynomial is f(a)+f′(a)(x−a); the second-order polynomial adds f″(a)(x−a)²/2. Higher powers describe progressively finer local variation when the required derivatives exist. Agreement at the expansion point does not establish accuracy far away, and Taylor series convergence to the function is a stronger property than the existence of derivatives. For f(x)=eˣ expanded at zero, the quadratic polynomial is 1+x+x²/2. At x=0.2 it gives 1.22, while the true value is about 1.22140. Taylor's theorem with a Lagrange remainder bounds the absolute error by M|x−a|³/6 if the third derivative has absolute value at most M on the interval between a and x, under the usual smoothness assumptions. Here M=e^0.2 is suitable; the bound is approximately 0.00163. It is a bound rather than an assertion that error equals that value.",
    "example": "For e^0.2, 1+0.2+0.02=1.22.",
    "task": "Compute the polynomial value. Compute the upper bound on absolute error. Explain why the bound is conditional on the interval.",
    "question": "What is the quadratic Taylor polynomial of eˣ at zero?",
    "options": [
      "1+x",
      "1+x+x²/2",
      "x²"
    ],
    "answer": 1,
    "why": "All derivatives of eˣ at zero equal one.",
    "objective": "Construct a Taylor approximation and calculate a justified remainder bound.",
    "misconception": "A polynomial matching several derivatives at one point need not be accurate everywhere.",
    "review": "original; independent review pending"
  },
  {
    "track": "science",
    "id": "rigor-partition-equilibrium",
    "title": "Partition equilibrium and material distribution",
    "level": "Research",
    "body": "A partition coefficient describes the equilibrium distribution of a specified dissolved chemical form between two phases under stated conditions. In a simple idealized dilute model, K=C₂/C₁, where concentrations use compatible units. The total amount in the two phases is N=C₁V₁+C₂V₂, where V₁ and V₂ are their volumes. If no material is created or destroyed, substitution of the partition relation gives C₁=N/(V₁+KV₂). The equation is an accounting model for stipulated phases, not a procedure for carrying out a chemical separation. Suppose a fictional solute has total amount 12 units, equal phase volumes of two volume units each, and K=2. The concentrations are C₁=2 and C₂=4, so the phase amounts are four and eight. A concentration ratio of two is not a general amount ratio: different volumes change how the mass is distributed. Actual distribution can depend on temperature, ionization, activity effects and the chemical forms present, so the simplified constant coefficient has a limited domain.",
    "example": "K=2 and equal volumes yield twice the amount in phase two.",
    "task": "Calculate equilibrium concentration in each phase. Calculate both phase amounts and verify conservation. Find the fraction of total amount in phase two.",
    "question": "If K=3 and V₂=V₁/3, what is the phase-two to phase-one amount ratio?",
    "options": [
      "3",
      "1",
      "1/3"
    ],
    "answer": 1,
    "why": "Amount ratio is KV₂/V₁=1.",
    "objective": "Combine equilibrium concentration ratios with total material conservation.",
    "misconception": "The phase concentration ratio alone does not determine the amount ratio unless volumes are known.",
    "review": "original; independent review pending"
  },
  {
    "track": "build",
    "id": "rigor-cumulative-fatigue",
    "title": "Cumulative fatigue damage as an ideal model",
    "level": "Research",
    "body": "Materials subjected to repeated loading may degrade even when a single loading event does not cause immediate failure. In one simplified cumulative damage model, a hypothetical reference cycle count Nᵢ is assigned to each load regime i, and nᵢ is the number of cycles experienced at that regime. The linear damage index is D=Σnᵢ/Nᵢ. Each ratio is dimensionless and represents a modeled fraction of the reference cycle count, not a directly measured crack size or a universal physical state variable. For two fictional regimes with reference counts 1000 and 5000 and stipulated exposure counts 200 and 1000, the index is 0.2+0.2=0.4. The linear rule ignores load sequence, interactions, environment and uncertainty in the reference values. A mathematical threshold of one in this toy model is not an actual component safety criterion. The index can be used to compare hypothetical histories when all assumptions are fixed, but it cannot certify an allowable load, remaining service life or physical design.",
    "example": "200/1000+1000/5000=0.4.",
    "task": "Calculate both linear damage indices. Compare the histories under this stipulated rule. Explain why the calculation cannot determine actual safety.",
    "question": "Which quantity is dimensionless?",
    "options": [
      "Reference cycle count divided by stress",
      "The sum of exposure/reference cycle ratios",
      "A force per area"
    ],
    "answer": 1,
    "why": "Each term compares counts in the same unit.",
    "objective": "Compute a cumulative index and explain why it is not a physical safety guarantee.",
    "misconception": "Equal linear damage indices do not establish equal real-world remaining life.",
    "review": "original; independent review pending"
  },
  {
    "track": "human",
    "id": "rigor-agency-judgment",
    "title": "Stoic agency, judgment and responsibility",
    "level": "Research",
    "body": "A central theme of Stoic ethical practice is the distinction between the judgments and choices for which a person can exercise agency and outcomes that depend partly on circumstances beyond that person's command. This distinction does not require indifference to other people or abandonment of practical action. A person can pursue a worthwhile outcome, consider consequences and fulfill responsibilities without treating the outcome as fully determined by personal intention. Ethical evaluation therefore includes how a judgment is formed and how an action is chosen. Consider a fictional learner who prepares carefully for a collaborative presentation but faces an unexpected interruption. Preparation, honest communication and the decision to adapt are matters of agency, while the interruption and other people's reactions cannot be guaranteed. The distinction is not always binary in everyday planning: one may influence a circumstance without controlling it completely. Responsible practical reasoning identifies what can be chosen now, what can be influenced through cooperation, and what must be accepted as uncertain.",
    "example": "Preparation and response are assessable choices; audience reaction is not guaranteed.",
    "task": "Separate choices, influence and uncertain outcomes. Explain how accepting uncertainty can coexist with corrective action. Identify a circumstance in which the team would still bear responsibility.",
    "question": "Which response best represents responsible agency?",
    "options": [
      "Ignore every external problem",
      "Act on available choices while recognizing uncertain outcomes",
      "Assume intention guarantees success"
    ],
    "answer": 1,
    "why": "The distinction supports action without claiming complete command over events.",
    "objective": "Separate chosen conduct, partial influence and uncertain outcomes in a philosophical case.",
    "misconception": "Acceptance of uncertain outcomes is not a reason to neglect responsibility or social action.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "rigor-disjoint-set-forests",
    "title": "Disjoint-set forests and connectivity queries",
    "level": "Research",
    "body": "A disjoint-set data structure maintains a partition of elements into nonoverlapping groups. Initially each element can belong to its own singleton group. A find operation returns a representative of an element's current group, while union merges two groups when their representatives differ. A common implementation stores parent pointers in a forest of rooted trees, with each root serving as a representative. Representatives are implementation details; two elements are connected exactly when their roots coincide under the modeled undirected connectivity relation. Path compression shortens a traversed chain by redirecting its members toward the root. Union by size or rank attaches one representative tree to another in a way that limits growth of depth. Together these heuristics achieve near-constant amortized operation cost in the standard analysis, expressed using an inverse-Ackermann factor. This does not mean every operation is literally constant-time. A simple disjoint-set structure supports merging and connectivity queries but does not directly support arbitrary edge deletions without additional techniques.",
    "example": "Union(A,B), union(C,D), union(B,C) connect A,B,C,D.",
    "task": "List partitions after each union. Answer both connectivity queries. Explain whether removing the B–C edge can be handled by ordinary union–find alone.",
    "question": "When are two elements in the same group?",
    "options": [
      "Their parent pointers are always identical",
      "Their find representatives coincide",
      "They were inserted at the same time"
    ],
    "answer": 1,
    "why": "A root represents the whole group, even when immediate parents differ.",
    "objective": "Trace union and find operations and distinguish connectivity from representative identity.",
    "misconception": "A representative can change after a union even though connected components are preserved.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "rigor-diffraction-grating",
    "title": "Diffraction gratings and angular interference",
    "level": "Research",
    "body": "A diffraction grating consists of regularly spaced transmitting or reflecting features that produce interference. For ideal normally incident monochromatic light and a far-field observation geometry, adjacent features separated by distance d contribute a path difference d sin θ in direction θ measured from the normal. Constructive interference occurs at integer multiples of the wavelength, giving d sin θ=mλ. The integer m is the diffraction order. The condition locates ideal principal maxima rather than describing their full widths, intensities or the efficiency of an actual grating. For a hypothetical spacing d=2 micrometers and wavelength λ=0.5 micrometers, the first-order sine is 0.25 and the second-order sine is 0.5, giving angles about 14.48 and 30 degrees. A proposed order with |mλ/d| greater than one cannot produce a real angle in this ideal geometry. An order exactly at one corresponds to a grazing boundary direction, not necessarily an observable practical peak. Real observations also depend on finite aperture, alignment and spectral resolution.",
    "example": "d=2 μm and λ=0.5 μm give sin θ=0.25 for first order.",
    "task": "Calculate the four sine values. Identify orders with a real angular solution. Explain why the condition does not specify intensity or detectability.",
    "question": "If d=3λ, what is sin θ for second order?",
    "options": [
      "1/3",
      "2/3",
      "3/2"
    ],
    "answer": 1,
    "why": "mλ/d=2/3.",
    "objective": "Calculate allowed ideal diffraction orders and distinguish path difference from measured intensity.",
    "misconception": "A larger integer order is not automatically possible or experimentally observable.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "rigor-cooperative-binding",
    "title": "Cooperative binding and saturation curves",
    "level": "Research",
    "body": "Binding curves describe how occupancy of a modeled molecular system changes with ligand availability. A simple phenomenological Hill expression is θ=Lʰ/(Kʰ+Lʰ), with positive K and exponent h, where L is a nonnegative ligand concentration and θ is a fractional response between zero and one. When L=K, the response is one half regardless of h. The exponent changes the steepness around that midpoint; it is not generally equal to the number of binding sites or a complete microscopic description of a molecule. For h=1 the expression reduces to L/(K+L), a simple saturating form. For h=2 and L=K/2, the fraction is 0.2 rather than the h=1 value of one third; at L=2K the corresponding fractions are 0.8 and two thirds. The steeper modeled response can represent an effective cooperative transition, but fitting the formula alone does not identify a mechanism. The comparison uses dimensionless concentration ratios and fictional parameters, without inferring actual physiological status or medical outcomes.",
    "example": "For h=2 and L=2K, θ=4/5.",
    "task": "Calculate the three responses for h=1. Calculate the three responses for h=2. Compare midpoint and steepness without inferring a microscopic mechanism.",
    "question": "At L=K, what is θ for h=3?",
    "options": [
      "1/3",
      "1/2",
      "3/4"
    ],
    "answer": 1,
    "why": "The equal powers in the denominator give one half.",
    "objective": "Compare normalized response curves and interpret the role of the Hill exponent.",
    "misconception": "A fitted Hill exponent is not automatically the number of molecular binding sites.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "rigor-isotope-mixing",
    "title": "Isotope fraction mixing and source accounting",
    "level": "Research",
    "body": "An ideal two-source tracer mixture can be analyzed by conserving the amount of an isotope rather than averaging source labels. Let f be the fraction of the total element amount supplied by source A, and let xA and xB be the isotope fractions in the two sources. If no isotope fractionation or other inputs occur, the mixture fraction is xM=fxA+(1−f)xB. The weight f refers to the amount of the relevant element, which need not equal the fraction of total water, rock or bulk material. For fictional isotope fractions xA=0.10 and xB=0.30, a mixture fraction of 0.25 gives f=(0.25−0.30)/(0.10−0.30)=0.25. Thus one quarter of the modeled element amount comes from A under the two-source assumptions. If both source fractions are equal, the denominator is zero and this tracer cannot distinguish their contributions. Real isotope work may use isotope ratios or delta notation, unequal concentrations and fractionation corrections; the simplified fraction equation should not be substituted uncritically for those models.",
    "example": "xA=0.10,xB=0.30,xM=0.25 implies f=0.25.",
    "task": "Calculate the modeled share from A. Calculate the share from B and reconstruct the mixture fraction. Explain why a third source could make the inference underdetermined.",
    "question": "If source fractions are identical, what can one tracer establish about their shares?",
    "options": [
      "A unique 50–50 mixture",
      "No unique source fraction",
      "Always all material came from A"
    ],
    "answer": 1,
    "why": "The mixing equation is independent of f when source fractions coincide.",
    "objective": "Use a conserved isotope fraction to estimate a two-source mixing weight.",
    "misconception": "A tracer-derived element fraction is not automatically a bulk material fraction.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "rigor-risk-pooling",
    "title": "Risk pooling and correlated losses",
    "level": "Research",
    "body": "Risk pooling combines uncertain losses across participants so that individual exposure can be redistributed under a specified agreement. For independent identically distributed losses with finite variance σ², the average loss of n participants has variance σ²/n. Its expected value equals the individual expected loss. Pooling can therefore reduce variability per participant under the model without eliminating the underlying expected resource cost. Correlated losses alter the result because simultaneous losses do not cancel across members as effectively as independent ones. Suppose two fictional participants each have a loss of ten tokens with probability one tenth, otherwise zero. Expected individual loss is one token, with variance nine. Under independence the variance of their average is 4.5, while under perfect positive dependence it remains nine. If the two participants have equal variance and correlation ρ, the variance of their average is σ²(1+ρ)/2. This comparison isolates a mathematical diversification mechanism, not an evaluation of any real insurance product or financial decision.",
    "example": "Two independent losses of variance nine give average-loss variance 4.5.",
    "task": "Find the expected average loss. Calculate its variance under independence. Compare with perfectly correlated losses and state a limitation.",
    "question": "For independent equal-variance losses, what is average-loss variance for n participants?",
    "options": [
      "nσ²",
      "σ²/n",
      "σ²+n"
    ],
    "answer": 1,
    "why": "Variance of the sum is nσ², divided by n² for the average.",
    "objective": "Calculate the mean and variance of pooled losses under stated dependence assumptions.",
    "misconception": "Pooling does not necessarily reduce expected loss or eliminate common shocks.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "rigor-cluster-design-effect",
    "title": "Clustered observations and the design effect",
    "level": "Research",
    "body": "Observations collected within the same school, household or other cluster may resemble one another more than observations from different clusters. Treating all recorded units as independent can then underestimate uncertainty. In a simplified equal-size cluster model with cluster size m, common variance σ² and within-cluster correlation ρ, observations from different clusters are assumed independent. The variance of the mean is multiplied relative to independent sampling by the design effect 1+(m−1)ρ under these assumptions. For a fictional sample of 200 observations in equal clusters of ten with within-cluster correlation 0.2, the design effect is 2.8. A heuristic independent-equivalent count is 200/2.8≈71.4 for the variance of the mean in this particular model. This does not mean observations should be discarded or that every analysis has an effective sample size of 71.4. Different estimands, unequal cluster sizes, weights and correlation structures require suitable variance methods. Design effects quantify uncertainty under assumptions, not the number of people actually observed.",
    "example": "m=10 and ρ=0.2 give design effect 2.8.",
    "task": "Calculate the design effect. Calculate the variance-equivalent independent count. Find the standard error multiplier and explain one scope limitation.",
    "question": "What is the design effect for m=5 and ρ=0.25?",
    "options": [
      "1",
      "2",
      "5"
    ],
    "answer": 1,
    "why": "1+4×0.25=2.",
    "objective": "Calculate a simple cluster design effect and distinguish recorded from variance-equivalent sample size.",
    "misconception": "A large number of observations does not automatically mean a large amount of independent information.",
    "review": "original; independent review pending"
  }
],names={
  "reason": "Combinatorial guarantees",
  "systems": "Stochastic propagation and extinction",
  "quant": "Local approximation and analytic bounds",
  "science": "Equilibrium models across phases",
  "build": "Repeated loading and model uncertainty",
  "human": "Philosophy of action and practical judgment",
  "compute": "Data structures and amortized reasoning",
  "physical": "Optical wave interference and measurement",
  "bio": "Quantitative biochemical response",
  "earth": "Environmental tracers and conservation",
  "economics": "Uncertainty, insurance and collective risk",
  "research": "Sampling design and uncertainty"
};LESSONS.push(...added);for(const d of globalThis.ORIGIN_ADVANCED_PATHS){const items=added.filter(l=>l.track===d.track);d.paths.push({id:d.track+'-research-rigor',title:names[d.track],lessons:items.map(({id,title,level})=>({id,title,level}))})}})();

/* Original academic mastery expansion; independent review pending. */
(()=>{const added=[
  {
    "track": "reason",
    "id": "mastery-de-morgan",
    "title": "De Morgan's laws and negated conditions",
    "level": "Research",
    "body": "A conjunction A∧B holds only when both propositions hold. Its negation holds whenever at least one fails. De Morgan's laws are ¬(A∧B)≡¬A∨¬B and ¬(A∨B)≡¬A∧¬B. A four-row truth table establishes these equivalences independently of the subject matter. An inclusive disjunction permits both alternatives to hold, so negating it requires that both be false. In the condition requiring an approved and complete record, failure means the record is unapproved, incomplete, or both. Applying an additional requirement without checking the intended policy changes the logical expression rather than merely rewriting it. Distinguish the formal equivalence from the real-world accuracy of the predicates.\n\nWorked example: Negating approved AND complete gives unapproved OR incomplete. Both disjuncts must fail for the inclusive disjunction to fail.",
    "example": "Negating approved AND complete gives unapproved OR incomplete.",
    "task": "Construct the four truth assignments. Compare ¬(A∧B) with ¬A∨¬B in each row. Explain why ¬A∧¬B is too restrictive.",
    "question": "Negate A or B.",
    "options": [
      "Not A and not B",
      "Not A or not B",
      "A and B"
    ],
    "answer": 0,
    "why": "Both disjuncts must fail for the inclusive disjunction to fail.",
    "objective": "Transform compound negations and verify logical equivalence.",
    "misconception": "Negating a conjunction does not require both constituents to be false.",
    "review": "original; independent review pending"
  },
  {
    "track": "reason",
    "id": "mastery-validity-soundness",
    "title": "Validity, soundness and the truth of premises",
    "level": "Research",
    "body": "Deductive validity concerns whether all premises could be true while the conclusion is false. A valid argument rules out such a counterexample; a sound argument is valid and has true premises. From all circles being polygons and a particular figure being a circle, the conclusion that it is a polygon follows in form, yet the first premise is false under ordinary geometric definitions. Conversely an invalid inference may accidentally reach a true conclusion. Testing validity therefore differs from checking facts. An argument using modus ponens preserves truth because P and P→Q jointly exclude ¬Q. Affirming the consequent does not preserve truth: Q may have other explanations.\n\nWorked example: All squares are rectangles; this figure is a square; therefore it is a rectangle. Soundness combines truth-preserving form and true premises.",
    "example": "All squares are rectangles; this figure is a square; therefore it is a rectangle.",
    "task": "Write the form of modus ponens. Construct a valid argument with a false premise. Construct an invalid argument with a true conclusion.",
    "question": "What does soundness require?",
    "options": [
      "A popular conclusion",
      "Validity and true premises",
      "A true conclusion alone"
    ],
    "answer": 1,
    "why": "Soundness combines truth-preserving form and true premises.",
    "objective": "Separate logical validity from the truth of premises.",
    "misconception": "A correct conclusion alone does not make an inference valid.",
    "review": "original; independent review pending"
  },
  {
    "track": "systems",
    "id": "mastery-renewal-reward",
    "title": "Renewal cycles and long-run average reward",
    "level": "Research",
    "body": "A renewal model describes successive cycles that reset a system to a comparable starting state. For independent identically distributed positive cycle lengths T and suitable cycle rewards R with finite means, the long-run reward per unit time is E[R]/E[T]. This differs from E[R/T], because longer cycles occupy more elapsed time. A hypothetical machine has two equally likely cycle types: two time units yielding six outputs, or eight time units yielding eight outputs. Mean output is seven and mean duration five, so the modeled long-run rate is 1.4. Averaging the two individual rates gives two, an inappropriate equal weighting of cycle-specific rates. The model requires a defensible renewal definition.\n\nWorked example: Equal probabilities of (reward,time)=(6,2),(8,8) give rate 7/5. The cumulative reward is divided by cumulative elapsed time.",
    "example": "Equal probabilities of (reward,time)=(6,2),(8,8) give rate 7/5.",
    "task": "Compute mean reward and duration for equally likely cycles (4,1) and (8,5). Find their long-run rate. Compare with the average of the two individual rates.",
    "question": "Which expression gives the long-run reward rate under the stated assumptions?",
    "options": [
      "E[R/T]",
      "E[R]/E[T]",
      "E[T]/E[R]"
    ],
    "answer": 1,
    "why": "The cumulative reward is divided by cumulative elapsed time.",
    "objective": "Compute a time-weighted long-run reward rate.",
    "misconception": "An unweighted mean of rates can differ from the rate per elapsed time.",
    "review": "original; independent review pending"
  },
  {
    "track": "systems",
    "id": "mastery-conservation-network",
    "title": "Flow conservation at junctions",
    "level": "Research",
    "body": "In a steady flow network, vertices are connected by edges carrying nonnegative rates. At an internal junction with no source, sink or storage change, the incoming rates sum to the outgoing rates. External supply and demand must appear explicitly in boundary balances. Summing the equations over several junctions cancels flows on edges internal to that chosen region, leaving only boundary flows and sources. This is a valuable method of auditing a ledger without knowing every internal process. If a fictional junction receives rates seven and five and sends nine through one outlet, another outlet must carry three under steady conditions. A residual may indicate missing flows, changing storage or inconsistent measurement rather than a unique fault.\n\nWorked example: Incoming 7+5 and outgoing 9+3 balance at 12. Both outputs must sum to 14.",
    "example": "Incoming 7+5 and outgoing 9+3 balance at 12.",
    "task": "Draw inputs 6 and 9 and outputs 4 and x. Solve for x under steady conditions. Explain how a storage increase of 2 per time unit changes the result.",
    "question": "A steady junction receives 14 and sends 8 through one of two outlets. Find the other outlet.",
    "options": [
      "22",
      "6",
      "14"
    ],
    "answer": 1,
    "why": "Both outputs must sum to 14.",
    "objective": "Construct and audit conservation equations at junctions.",
    "misconception": "A conservation residual does not identify a particular cause automatically.",
    "review": "original; independent review pending"
  },
  {
    "track": "quant",
    "id": "mastery-determinant-area",
    "title": "Determinants and signed area scaling",
    "level": "Research",
    "body": "For a real two-by-two matrix with rows (a,b) and (c,d), its determinant ad−bc measures signed area scaling of the corresponding planar linear transformation. The absolute value gives the area of the parallelogram formed by the images of the coordinate unit vectors. Negative determinant reverses orientation, while zero means the columns are dependent and the image is lower-dimensional. For rows (2,1) and (0,3), the determinant is six, so the transformation multiplies planar areas by six. It need not multiply every length by six or preserve angles. Swapping the columns changes the determinant's sign without changing its absolute value. A composition multiplies the area scale factors of its constituent linear transformations.\n\nWorked example: Rows (2,1),(0,3) give determinant 6. A lower-dimensional image prevents a unique inverse.",
    "example": "Rows (2,1),(0,3) give determinant 6.",
    "task": "Compute determinant for rows (3,2),(1,4). Find the image area of a unit square. Swap the columns and compare the signed and absolute results.",
    "question": "What does zero determinant imply for a planar linear transformation?",
    "options": [
      "Every length doubles",
      "The transformation is not invertible",
      "Orientation is reversed"
    ],
    "answer": 1,
    "why": "A lower-dimensional image prevents a unique inverse.",
    "objective": "Relate determinants to signed area and invertibility.",
    "misconception": "Area scaling is not uniform length scaling.",
    "review": "original; independent review pending"
  },
  {
    "track": "quant",
    "id": "mastery-partial-derivatives",
    "title": "Partial derivatives and local linear sensitivity",
    "level": "Research",
    "body": "A multivariable function may change differently in different input directions. A partial derivative with respect to x holds the other independent variables fixed. For f(x,y)=x²+3xy, the derivatives with respect to x and y are 2x+3y and 3x. At (2,1) they equal seven and six. For small changes, differentiability yields the first-order approximation Δf≈7Δx+6Δy. Higher-order terms can make the actual change differ. When the inputs must change together along a constraint, use the total derivative along that path rather than interpreting a partial derivative as the entire change. For y=2x, substitution gives f=7x² and total derivative 14x, illustrating how the constraint modifies the calculation.\n\nWorked example: At (2,1), Δx=0.1 with y fixed predicts a change of 0.7. Holding x fixed makes x² constant and 3xy linear in y.",
    "example": "At (2,1), Δx=0.1 with y fixed predicts a change of 0.7.",
    "task": "Find both partial derivatives at (2,1). Approximate change for Δx=0.1 and Δy=−0.1. Compute the exact change and compare it with the linear estimate.",
    "question": "For f=x²+3xy, what is ∂f/∂y?",
    "options": [
      "2x+3y",
      "3x",
      "3y"
    ],
    "answer": 1,
    "why": "Holding x fixed makes x² constant and 3xy linear in y.",
    "objective": "Compute local sensitivities and distinguish partial and total change.",
    "misconception": "A partial derivative does not automatically describe a constrained path.",
    "review": "original; independent review pending"
  },
  {
    "track": "science",
    "id": "mastery-colligative-model",
    "title": "Colligative properties and ideal freezing-point shifts",
    "level": "Research",
    "body": "In an ideal dilute solution, some equilibrium properties depend on the number of dissolved particles rather than their chemical identity alone. The ideal freezing-point depression relation ΔT_f=iK_fm uses molality m, a solvent-specific constant K_f and an effective particle factor i. Molality is the amount of solute per mass of solvent, not per volume of solution. For fictional K_f=2 temperature units per molal, i=1 and m=0.1, the depression is 0.2 temperature units. Doubling the ideal particle factor at fixed molality doubles the modeled depression. Association, interactions and concentrated mixtures can invalidate this simple expression. These are stipulated numerical data, not physical chemical preparation, handling or laboratory instructions.\n\nWorked example: K_f=2, i=1, m=0.1 gives ΔT_f=0.2. The ideal relation is linear in molality.",
    "example": "K_f=2, i=1, m=0.1 gives ΔT_f=0.2.",
    "task": "Use K_f=2.5, m=0.2, i=1. Repeat with i=2 and compare the values. Explain why the dilute approximation may fail.",
    "question": "At fixed K_f and i, what happens if molality doubles?",
    "options": [
      "Depression halves",
      "Depression doubles",
      "Depression becomes zero"
    ],
    "answer": 1,
    "why": "The ideal relation is linear in molality.",
    "objective": "Calculate ideal colligative shifts with consistent units.",
    "misconception": "Molality and molarity are distinct concentration measures.",
    "review": "original; independent review pending"
  },
  {
    "track": "science",
    "id": "mastery-phase-rule",
    "title": "Phase equilibrium and degrees of freedom",
    "level": "Research",
    "body": "A phase is a macroscopically homogeneous portion of a system. Components are the independent constituents needed to describe its composition under the specified equilibrium assumptions. For an ordinary nonreacting equilibrium with pressure and temperature variable, the Gibbs phase rule is F=C−P+2. Here F counts independent intensive variables that can vary locally while preserving the number of phases. A pure substance with one phase has two degrees of freedom, with two coexisting phases has one, and with three has zero. The phase rule does not give the fraction of material in each phase. Additional imposed constraints or special physical conditions modify the interpretation. This numerical phase-diagram exercise makes no claim about actual samples or chemical operations.\n\nWorked example: One component and three coexisting phases give F=0. F=1−2+2=1 under the stated rule.",
    "example": "One component and three coexisting phases give F=0.",
    "task": "Calculate F for C=1 and P=1,2,3. Calculate F for C=2 and P=2. Distinguish an intensive variable from the quantity of a phase.",
    "question": "How many degrees of freedom does a one-component two-phase equilibrium have?",
    "options": [
      "0",
      "1",
      "2"
    ],
    "answer": 1,
    "why": "F=1−2+2=1 under the stated rule.",
    "objective": "Interpret the equilibrium phase-rule count.",
    "misconception": "Degrees of freedom do not determine the amount of each phase.",
    "review": "original; independent review pending"
  },
  {
    "track": "build",
    "id": "mastery-buckling-scaling",
    "title": "Ideal column buckling and geometry dependence",
    "level": "Research",
    "body": "A slender compression member can lose stability through buckling before it reaches a simple material crushing limit. In the ideal Euler model for a straight elastic column, critical load is proportional to EI/L_eff², where E is elastic modulus, I is second moment of area and L_eff is effective length defined by the modeled end conditions. Comparing abstract members with equal EI and effective lengths in ratio two to one gives an ideal load-scale ratio of one quarter. The expression represents an ideal instability, not a real allowable load. Imperfections, material nonlinearity, load eccentricity and uncertain boundary conditions can change the result. These normalized comparisons are theoretical exercises, not instructions for dimensioning or using physical structures.\n\nWorked example: Doubling effective length with EI fixed reduces the ideal load scale by four. The expression scales with inverse squared effective length.",
    "example": "Doubling effective length with EI fixed reduces the ideal load scale by four.",
    "task": "Compare normalized lengths 1,2,3 with EI fixed. Compute the relative critical scales. Identify three omitted influences relevant to real model validity.",
    "question": "If effective length triples with EI fixed, the ideal scale becomes what fraction?",
    "options": [
      "1/3",
      "1/9",
      "3"
    ],
    "answer": 1,
    "why": "The expression scales with inverse squared effective length.",
    "objective": "Analyze a normalized stability scaling relation.",
    "misconception": "An ideal buckling equation does not certify an actual structure.",
    "review": "original; independent review pending"
  },
  {
    "track": "build",
    "id": "mastery-stress-concentration",
    "title": "Stress concentration and nominal-model limitations",
    "level": "Research",
    "body": "A nominal stress calculation may average force over a reference area while ignoring how geometry redistributes local stress. In a linear elastic model, a theoretical stress concentration factor K_t compares a specified local peak with the corresponding nominal stress for the chosen geometry and loading assumptions. If fictional nominal stress is four and the stipulated factor is 2.5, the modeled local peak is ten in the same units. This does not determine failure: strength, loading history, material response, residual stress and the actual geometry are separate considerations. A concentration factor is conditional on the definition of reference stress and should not be transferred automatically between models. No physical load limit follows from the exercise.\n\nWorked example: Nominal stress 4 and K_t=2.5 give modeled peak 10. It is a dimensionless factor for a specified model.",
    "example": "Nominal stress 4 and K_t=2.5 give modeled peak 10.",
    "task": "Calculate peaks for nominal 3 and factors 1,2,3. Compare the amplification ratios. Explain why no actual safety judgment follows.",
    "question": "What is K_t in the stated model?",
    "options": [
      "Ratio of peak to nominal stress",
      "Material strength",
      "Fatigue life"
    ],
    "answer": 0,
    "why": "It is a dimensionless factor for a specified model.",
    "objective": "Distinguish nominal averages and local stresses.",
    "misconception": "A nominal stress value does not guarantee a uniform stress field.",
    "review": "original; independent review pending"
  },
  {
    "track": "human",
    "id": "mastery-rawls-original-position",
    "title": "Rawls's original position and impartial justification",
    "level": "Research",
    "body": "Rawls's original position is a hypothetical device for reasoning about principles of justice. Parties choose principles without knowing many particular facts about their eventual social positions, including their class or individual talents. The veil of ignorance seeks to reduce bargaining based on arbitrary personal advantages while retaining general knowledge relevant to the decision. It is not a historical meeting or evidence that actual people reach identical conclusions. Rawls's theory gives basic liberties a distinctive priority and addresses inequalities through further principles, including fair equality of opportunity and the difference principle. A simple maximum-minimum numerical allocation can illustrate one aspect but cannot substitute for the complete theory. A thought experiment requires argument about its premises and implications.\n\nWorked example: A fictional rule-maker designs an access policy without knowing their future role. The device removes particular bargaining advantages.",
    "example": "A fictional rule-maker designs an access policy without knowing their future role.",
    "task": "Identify information withheld in the thought experiment. Compare two rules assuming each affected position could be your own. Explain why hypothetical agreement is not observed consensus.",
    "question": "What information is restricted by the veil of ignorance?",
    "options": [
      "Particular personal and social position",
      "All knowledge of society",
      "The capacity to reason"
    ],
    "answer": 0,
    "why": "The device removes particular bargaining advantages.",
    "objective": "Explain impartial justification and the role of a thought experiment.",
    "misconception": "Rawls's theory is not merely a maximum-minimum numerical rule.",
    "review": "original; independent review pending"
  },
  {
    "track": "human",
    "id": "mastery-kant-universalization",
    "title": "Kantian universalization and respect for persons",
    "level": "Research",
    "body": "Kantian moral reasoning examines maxims, subjective principles of action, rather than only comparing predicted consequences. One formulation of the categorical imperative asks whether the maxim could be willed as a universal law. Another calls for treating humanity always as an end and never merely as a means. This does not prohibit all cooperative use of another person's services; it challenges actions that disregard rational agency or depend on deception and coercion. A fictional researcher promises accurate reporting but conceals contrary observations. The deception depends on others trusting an assurance the researcher does not honor. Evaluating a particular maxim requires careful formulation and consideration of the reasoning, not a mechanical slogan.\n\nWorked example: A false promise relies on the existence of trustworthy promises. It emphasizes respect for persons as rational agents.",
    "example": "A false promise relies on the existence of trustworthy promises.",
    "task": "Formulate the proposed maxim. Consider its universal adoption. Explain the consequences of concealment for informed agency.",
    "question": "What is central to the humanity formulation?",
    "options": [
      "Maximize output regardless of consent",
      "Treat persons never merely as means",
      "Follow every social convention"
    ],
    "answer": 1,
    "why": "It emphasizes respect for persons as rational agents.",
    "objective": "Analyze a maxim through universalization and respect for agency.",
    "misconception": "Respecting persons does not prohibit mutually agreed cooperation.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "mastery-merge-sort",
    "title": "Merge sort and divide-and-conquer verification",
    "level": "Research",
    "body": "Merge sort divides a sequence into smaller subsequences, recursively sorts them and merges sorted subsequences by selecting the smallest remaining front element. A merge invariant states that the output is sorted, contains exactly the consumed elements and precedes every remaining key in sorted order. Balanced splitting gives the recurrence T(n)=2T(n/2)+O(n), yielding O(n log n) time under the usual comparison model. A conventional array implementation uses additional storage, so this time bound does not imply constant auxiliary memory. Stability can be preserved by selecting from the left subsequence first on equal keys. Verification checks the sortedness, preservation of all input records and tie handling separately, rather than relying on a single example.\n\nWorked example: Merging [1,4] and [2,3] gives [1,2,3,4]. Each selection consumes an element without revisiting consumed records.",
    "example": "Merging [1,4] and [2,3] gives [1,2,3,4].",
    "task": "Split [5,2,4,1] and sort both halves. Trace the merge through successive front selections. State the invariant and check preservation of every element.",
    "question": "Why is a merge linear in the combined input length?",
    "options": [
      "Each element is consumed once",
      "Every pair is compared",
      "Both inputs must have equal length"
    ],
    "answer": 0,
    "why": "Each selection consumes an element without revisiting consumed records.",
    "objective": "Trace stable merging and explain its complexity.",
    "misconception": "O(n log n) time does not imply O(1) auxiliary memory.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "mastery-heap-priority",
    "title": "Binary heaps and priority queue invariants",
    "level": "Research",
    "body": "A priority queue returns an element according to priority instead of insertion order. A binary min-heap is a complete binary tree where every parent key is no greater than its children's keys. This local invariant puts a minimum key at the root but does not sort the rest of the array. With zero-based indexing, children of index i occupy 2i+1 and 2i+2 when present. Insert at the next leaf and restore the invariant upward; after removing the root, replace it with the final leaf and restore downward. The complete tree has logarithmic height, bounding these standard operations. Searching for an arbitrary key can still require examining many nodes because sibling subtrees lack a full ordering.\n\nWorked example: Array [1,4,3,8,5] satisfies the min-heap invariant. Every root-to-descendant path is nondecreasing.",
    "example": "Array [1,4,3,8,5] satisfies the min-heap invariant.",
    "task": "Verify [1,4,3,8,5] against the parent–child rule. Insert key 2 and trace the upward swaps. Remove the minimum and trace the downward restoration.",
    "question": "What does the min-heap invariant guarantee?",
    "options": [
      "The whole array is sorted",
      "The root has a minimum key",
      "All leaves are equal"
    ],
    "answer": 1,
    "why": "Every root-to-descendant path is nondecreasing.",
    "objective": "Verify a heap invariant and trace priority operations.",
    "misconception": "A heap is not a globally sorted sequence.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "mastery-angular-momentum",
    "title": "Angular momentum and rotational conservation",
    "level": "Research",
    "body": "Angular momentum of a point particle about a specified origin is L=r×p, the cross product of displacement and linear momentum. Its time derivative equals net torque about the origin under standard inertial-frame assumptions. For rotation about a fixed principal axis, a simplified scalar relation is L=Iω, with moment of inertia I and angular speed ω. When external torque about that axis is zero, L stays constant. A virtual system changing I from four to two doubles angular speed from three to six. Rotational kinetic energy can change because internal work may be involved. This distinguishes conservation of angular momentum from a separate energy-accounting statement. The chosen axis and the modeled system boundary must remain consistent.\n\nWorked example: I=4, ω=3, I'=2 imply ω'=6 at constant L. Torque changes angular momentum.",
    "example": "I=4, ω=3, I'=2 imply ω'=6 at constant L.",
    "task": "Find L for I=6 and ω=2. Find ω after I changes to 3. Compare kinetic energies using Iω²/2.",
    "question": "What is conserved under zero net external torque about the modeled axis?",
    "options": [
      "Angular momentum",
      "Always rotational kinetic energy",
      "Moment of inertia"
    ],
    "answer": 0,
    "why": "Torque changes angular momentum.",
    "objective": "Compute rotational scaling and distinguish momentum from energy.",
    "misconception": "Conserved angular momentum does not automatically conserve rotational kinetic energy.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "mastery-snell-refraction",
    "title": "Refraction and the critical-angle condition",
    "level": "Research",
    "body": "Refraction describes a change of propagation direction across an interface between media with different wave speeds. For ideal isotropic transparent optical media, Snell's law is n₁ sin θ₁=n₂ sin θ₂, where angles are measured relative to the interface normal. When light enters a lower-index medium from a higher-index one, sufficiently large incident angles give no real transmitted propagating angle in the ideal model. The critical angle satisfies sin θ_c=n₂/n₁ when n₁>n₂. For a stipulated index pair 1.5 and 1.0 the angle is approximately 41.8 degrees. Actual interfaces may have absorption, imperfections and other effects. The angular equation does not describe the full reflected or transmitted intensity or an actual instrument's performance.\n\nWorked example: n₁=1.5,n₂=1 gives θ_c≈41.8°. The transmitted sine is smaller when n₂ exceeds n₁.",
    "example": "n₁=1.5,n₂=1 gives θ_c≈41.8°.",
    "task": "Use n₁=1.5,n₂=1 and incidence 30° to find sin θ₂. Find θ₂ and the critical angle. Compare with incidence 50° and interpret the boundary.",
    "question": "For oblique entry into a higher-index medium, the ray bends which way?",
    "options": [
      "Toward the normal",
      "Away from the normal",
      "Parallel to the interface"
    ],
    "answer": 0,
    "why": "The transmitted sine is smaller when n₂ exceeds n₁.",
    "objective": "Compute refraction and identify the critical-angle domain.",
    "misconception": "The stated critical-angle condition requires higher incident index.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "mastery-photosynthetic-limits",
    "title": "Photosynthesis and limiting-resource response",
    "level": "Research",
    "body": "Photosynthesis converts light energy into chemical energy through coupled biochemical processes. A simplified light-response curve can illustrate initial increase and eventual saturation of a modeled photosynthetic rate under otherwise fixed conditions. The expression P(I)=P_max I/(K+I) uses a nonnegative light index I and half-saturation index K. At I=K the predicted rate is half its maximum; at I=2K it is two thirds rather than one. Actual photosynthesis depends on carbon dioxide, temperature, water availability, photochemistry and regulation, and high light can sometimes inhibit processes. The illustrative curve cannot identify a real limiting factor from one observed rate or guarantee a plant-growth outcome. Comparing curves requires keeping their modeled conditions consistent.\n\nWorked example: I=2K gives P/P_max=2/3. Substitution yields K/(2K).",
    "example": "I=2K gives P/P_max=2/3.",
    "task": "Calculate normalized response at I/K=0.5,1,2. Compare the rate increase per unit index over both intervals. List other factors absent from the curve.",
    "question": "At I=K, what fraction of the modeled maximum is attained?",
    "options": [
      "1",
      "1/2",
      "1/4"
    ],
    "answer": 1,
    "why": "Substitution yields K/(2K).",
    "objective": "Interpret a saturating response and state its limits.",
    "misconception": "Doubling light does not necessarily double photosynthetic rate.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "mastery-predator-prey-model",
    "title": "Predator–prey interactions and coupled growth",
    "level": "Research",
    "body": "The classical Lotka–Volterra model represents prey X and predator Y through dX/dt=aX−bXY and dY/dt=cXY−dY for positive coefficients. Interaction terms depend on the product of population sizes in this idealization. Positive equilibrium occurs at X*=d/c and Y*=a/b, where both derivatives vanish. Equilibrium does not establish that real populations settle there; the classical equations can exhibit persistent cycles. Resource limitation, migration, age structure, environmental variation and chance can alter actual dynamics. A useful initial analysis identifies the sign of each population's derivative and checks the stated parameter units. This is a hypothetical mathematical system rather than a calibrated ecological forecast, and real management decisions need independent ecological evidence.\n\nWorked example: a=2,b=0.5,c=0.25,d=1 give X*=4,Y*=4. For positive Y, cX−d must vanish.",
    "example": "a=2,b=0.5,c=0.25,d=1 give X*=4,Y*=4.",
    "task": "Derive positive equilibrium with a=2,b=0.5,c=0.25,d=1. Evaluate both rates at X=8,Y=2. Interpret the signs without forecasting an actual ecosystem.",
    "question": "What is the positive prey equilibrium?",
    "options": [
      "a/b",
      "d/c",
      "c/d"
    ],
    "answer": 1,
    "why": "For positive Y, cX−d must vanish.",
    "objective": "Find positive equilibrium and assess coupled rate signs.",
    "misconception": "A mathematical equilibrium is not necessarily an attracting state.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "mastery-porosity-saturation",
    "title": "Porosity, saturation and stored-water accounting",
    "level": "Research",
    "body": "Porosity is the fraction of bulk material volume occupied by voids. If bulk volume is V and pore volume V_p, porosity is n=V_p/V. Water saturation S_w is the fraction of pore volume filled with water. In a simplified pore-space model, stored water volume equals S_w nV. Both fractions are dimensionless, while the stored amount has volume units. A virtual volume of 100 units with porosity 0.3 and saturation 0.5 contains 15 volume units of water. High porosity does not necessarily imply high permeability, because the connectivity and geometry of pores influence flow. A volume ledger cannot determine actual groundwater availability or flow rate without appropriate additional physical measurements.\n\nWorked example: n=0.3,S_w=0.5,V=100 yield water volume 15. Saturation is the water-filled fraction of available pore space.",
    "example": "n=0.3,S_w=0.5,V=100 yield water volume 15.",
    "task": "Use V=200,n=0.25,S_w=0.6 to find pore volume. Compute water and unfilled pore volumes. Explain why storage alone does not give flow rate.",
    "question": "Water volume divided by pore volume defines what?",
    "options": [
      "Porosity",
      "Water saturation",
      "Permeability"
    ],
    "answer": 1,
    "why": "Saturation is the water-filled fraction of available pore space.",
    "objective": "Calculate stored water from two distinct fractions.",
    "misconception": "Porosity and permeability are not interchangeable.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "mastery-isostatic-balance",
    "title": "Isostatic compensation and ideal density balance",
    "level": "Research",
    "body": "Isostasy concerns gravitational balance of crustal columns supported by denser underlying material over suitable spatial scales and times. A simplified Airy-type model allows thicker crust to have a deeper low-density root. Above a common compensation depth, elevation h with crustal density ρ_c adds mass ρ_c h per unit area. Root thickness r replacing mantle density ρ_m with crustal density reduces mass by (ρ_m−ρ_c)r. Equating the changes gives r=ρ_c h/(ρ_m−ρ_c) for positive density contrast. This is a conditional equal-column-mass model, excluding elastic support, lateral density variation and transient mantle dynamics. The result does not identify actual crustal structure from topography alone or establish a site-specific geological forecast.\n\nWorked example: Normalized densities 2.7 and 3.3 give r/h=4.5. Density contrast is in the denominator.",
    "example": "Normalized densities 2.7 and 3.3 give r/h=4.5.",
    "task": "Use normalized densities 2.8 and 3.4 with h=1. Compute r and verify the mass balance. Name two mechanisms absent from the simple compensation model.",
    "question": "What happens to the modeled root ratio if positive density contrast decreases with crustal density fixed?",
    "options": [
      "Decreases",
      "Increases",
      "Becomes zero"
    ],
    "answer": 1,
    "why": "Density contrast is in the denominator.",
    "objective": "Derive a compensation relation from equal modeled column mass.",
    "misconception": "Elevation alone does not uniquely establish crustal structure.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "mastery-consumer-producer-surplus",
    "title": "Consumer and producer surplus in a linear market",
    "level": "Research",
    "body": "In a simplified competitive market with comparable monetary units and no external effects, consumer surplus is the difference between willingness to pay and expenditure on purchased units. Producer surplus is revenue minus the modeled variable opportunity cost represented by supply, and need not equal profit if fixed costs exist. For inverse demand P_D=20−q and supply P_S=4+q, equilibrium quantity is eight and price twelve. The consumer surplus triangle has area 8×(20−12)/2=32, and the producer triangle also has area 32. These quantities are conditional on the specified partial-equilibrium model. They do not settle distributional questions, omitted external costs or the legitimacy of real institutions.\n\nWorked example: Demand 20−q and supply 4+q intersect at q=8,p=12. The area measures willingness to pay in excess of expenditure.",
    "example": "Demand 20−q and supply 4+q intersect at q=8,p=12.",
    "task": "Solve equilibrium for demand 30−q and supply 6+q. Calculate both surplus triangles. Explain the relevance of fixed costs to producer profit.",
    "question": "How is consumer surplus represented?",
    "options": [
      "Area below demand and above price for purchased units",
      "Seller revenue",
      "Total expenditure"
    ],
    "answer": 0,
    "why": "The area measures willingness to pay in excess of expenditure.",
    "objective": "Derive surplus areas and distinguish producer surplus from profit.",
    "misconception": "A larger total surplus does not automatically establish fairness.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "mastery-price-discrimination-model",
    "title": "Separated demand segments and pricing benchmarks",
    "level": "Research",
    "body": "A stylized third-degree price-discrimination model permits different uniform prices in separately identifiable segments, assuming resale is prevented and each segment has its own demand. For P_i=a_i−b_iq_i and constant marginal cost c, an interior segment optimum satisfies a_i−2b_iq_i=c. Fictional segments A with price 20−q and B with price 12−q and cost four have quantities eight and four, prices twelve and eight. These values maximize the stipulated segment profit expressions under their assumptions. They do not establish that real segmentation is lawful, ethical or profitable. Actual data privacy, consumer welfare, competitive conditions and institutional constraints require separate evaluation; the benchmark is an economic derivation, not business or investment advice.\n\nWorked example: A=20−q,B=12−q,c=4 give prices 12 and 8. The segment marginal revenue condition follows from the profit derivative.",
    "example": "A=20−q,B=12−q,c=4 give prices 12 and 8.",
    "task": "Use demand A=18−q,B=10−q,c=2. Calculate the modeled segment quantities and prices. Explain missing ethical, legal and competitive information.",
    "question": "What equals marginal cost at an interior segment optimum?",
    "options": [
      "Segment marginal revenue",
      "Segment demand price",
      "Total revenue"
    ],
    "answer": 0,
    "why": "The segment marginal revenue condition follows from the profit derivative.",
    "objective": "Derive segmented-demand benchmarks and explain their scope.",
    "misconception": "Revenue arithmetic alone cannot establish the appropriateness of segmentation.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "mastery-blinding-protocol",
    "title": "Blinding, outcome assessment and measurement bias",
    "level": "Research",
    "body": "Blinding means keeping specified people unaware of assigned conditions or relevant study information when feasible. Participants, intervention providers, assessors and analysts may have different information, so the term double-blind alone can be ambiguous. Outcome-assessor blinding can reduce opportunities for expectations about treatment to influence subjective scoring, but cannot eliminate every bias. In a fictional learning-interface comparison, independent assessors can score anonymized answers without knowing the interface label, while participants may know their interface. Allocation concealment before assignment addresses a distinct potential source of selection bias. A protocol should identify roles, information withheld, possible clues and how unblinding will be recorded. A proposed procedure is not evidence that blinding actually succeeded.\n\nWorked example: A fictional assessor scores anonymized answers without condition labels. Role-specific description identifies the actual mechanisms addressed.",
    "example": "A fictional assessor scores anonymized answers without condition labels.",
    "task": "List participants, providers, assessors and analysts separately. Propose a hypothetical role-specific blinded scoring workflow. Identify possible clues that could reveal assignment.",
    "question": "How should a report describe blinding?",
    "options": [
      "Name the roles and information withheld",
      "Use double-blind without elaboration",
      "Assume no bias remains"
    ],
    "answer": 0,
    "why": "Role-specific description identifies the actual mechanisms addressed.",
    "objective": "Distinguish blinding roles and allocation concealment.",
    "misconception": "A blinded assessor does not guarantee blinded participants or absence of bias.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "mastery-measurement-scales",
    "title": "Measurement scales and permissible comparisons",
    "level": "Research",
    "body": "A measurement scale determines which comparisons and transformations preserve the meaning of recorded values. Nominal categories distinguish labels without inherent ordering. Ordinal measurements establish order but not equal spacing between categories. An interval scale supports meaningful differences while allowing a change of origin, as in Celsius temperature under the usual linear conversion. A ratio scale also has a meaningful zero for ratio comparisons, as in ideal length measurements. A fictional survey coded one through five does not thereby establish equal latent differences between response categories. Numeric labels may be reordered or recoded in ways consistent with an underlying scale. Statistical summaries therefore require justification by the measurement model and intended inference.\n\nWorked example: 20°C is not twice 10°C on an absolute thermodynamic scale. Ordinal scale positions need not have equal distances.",
    "example": "20°C is not twice 10°C on an absolute thermodynamic scale.",
    "task": "Classify category labels, ranks, Celsius temperature and length. Explain permissible transformations for each. Describe one limitation of averaging ordered category codes.",
    "question": "Which scale guarantees order but not equal intervals?",
    "options": [
      "Nominal",
      "Ordinal",
      "Ratio"
    ],
    "answer": 1,
    "why": "Ordinal scale positions need not have equal distances.",
    "objective": "Identify scale assumptions before making arithmetic comparisons.",
    "misconception": "Numerical labels do not automatically define equal measurement intervals.",
    "review": "original; independent review pending"
  }
],names={
  "reason": "Logic, validity and formal inference",
  "systems": "Long-run dynamics and network conservation",
  "quant": "Linear transformations and multivariable calculus",
  "science": "Solution properties and phase equilibrium",
  "build": "Mechanical stability and model limitations",
  "human": "Justice, duty and moral agency",
  "compute": "Algorithmic decomposition and priority structures",
  "physical": "Rotational and optical mechanics",
  "bio": "Resource response and coupled ecology",
  "earth": "Earth material storage and gravitational balance",
  "economics": "Market welfare and pricing structures",
  "research": "Measurement design and bias control"
};LESSONS.push(...added);for(const d of globalThis.ORIGIN_ADVANCED_PATHS){const items=added.filter(l=>l.track===d.track);d.paths.push({id:d.track+'-academic-mastery',title:names[d.track],lessons:items.map(({id,title,level})=>({id,title,level}))})}})();

/* Original synthesis lessons; independent academic review pending. */
(()=>{const added=[
  {
    "track": "reason",
    "id": "synthesis-diagonal-argument",
    "title": "Diagonal arguments and limits of enumeration",
    "level": "Research",
    "body": "A diagonal argument constructs an object that differs from every entry in a proposed complete list. Suppose each row of an infinite list is an infinite binary sequence, and the nth entry of row n is either zero or one. Construct a new sequence by choosing its nth entry to be the opposite of that diagonal entry. It differs from row one at position one, from row two at position two, and generally from row n at position n. Therefore the proposed list cannot contain every infinite binary sequence. The proof uses an arbitrary alleged enumeration, not a finite experiment or an assumption that every collection must be listable. It establishes a specific impossibility concerning the set of all infinite binary sequences.",
    "example": "For the finite square of rows 001, 110, 101, flipping the diagonal 011 gives 100, which differs from each listed row in its own indexed position.",
    "task": "For rows 010, 111, 000, extract and flip the three diagonal bits. Verify the constructed sequence differs from each row at its corresponding position. Explain why the arbitrary-index argument extends to any proposed enumeration of infinite sequences.",
    "question": "Why is the newly constructed infinite sequence absent from the proposed list?",
    "options": [
      "It differs from each row at that row's index",
      "It contains more digits than any row",
      "The rows must all be identical"
    ],
    "answer": 0,
    "why": "For any natural-number index n, the constructed nth bit contradicts the nth bit of row n.",
    "objective": "Explain diagonal construction and the logical scope of its conclusion.",
    "misconception": "A finite demonstration is an illustration, not a proof that infinite sequences are uncountable.",
    "review": "original; independent review pending"
  },
  {
    "track": "systems",
    "id": "synthesis-discrete-convolution",
    "title": "Discrete impulse responses and convolution",
    "level": "Research",
    "body": "A causal discrete-time linear time-invariant model represents output as a weighted sum of present and past inputs. An impulse response h[k] describes how a unit input at time zero contributes to later outputs, with h[k]=0 for negative k in a causal model. If the system starts at rest and the response has three nonzero coefficients, its output is y[t]=h[0]x[t]+h[1]x[t−1]+h[2]x[t−2], taking unavailable past inputs as zero. This sum is a discrete convolution. In a virtual system with coefficients 1, 0.5 and 0.25, two unit inputs at successive times produce overlapping responses. Superposition is the assumption that permits adding these contributions; nonlinear saturation or changing response coefficients invalidate the same calculation.",
    "example": "For x=[1,1,0,0] and h=[1,0.5,0.25], the output is [1,1.5,0.75,0.25].",
    "task": "Use h=[2,1] and x=[1,3,0]. Compute y[0], y[1], and y[2] using the causal formula. Explain why clipping an output at a fixed maximum breaks the general superposition rule.",
    "question": "What allows separate input responses to be added in this model?",
    "options": [
      "Linearity and the specified initial state",
      "Every coefficient being one",
      "Output having the same length as input"
    ],
    "answer": 0,
    "why": "Linearity supplies superposition, and the starting state has no extra contribution.",
    "objective": "Compute discrete convolution and identify linearity and time-invariance assumptions.",
    "misconception": "Overlapping responses do not imply nonlinear interaction.",
    "review": "original; independent review pending"
  },
  {
    "track": "quant",
    "id": "synthesis-complex-rotation",
    "title": "Complex numbers and planar rotations",
    "level": "Research",
    "body": "A complex number z=a+bi combines two real coordinates with the defining relation i²=−1. Addition combines coordinates, while multiplication follows distributivity and that defining relation. Multiplication by i maps (a,b) to (−b,a), a counterclockwise quarter-turn in the standard plane. More generally, multiplying by cos θ+i sin θ rotates the vector by angle θ without changing its magnitude, because this multiplier has magnitude one. This representation connects algebraic multiplication to geometric transformations. For z=3+4i, multiplication by i gives −4+3i, whose magnitude is still five. Multipliers with magnitude other than one combine scaling and rotation. The zero complex number has no uniquely defined direction angle.",
    "example": "(1+i)(1−i)=1−i²=2, a positive real number.",
    "task": "Multiply 2−i by i and then by i again. Calculate magnitudes before and after each transformation. Explain the geometric result of multiplying by −1.",
    "question": "What is i(2+3i)?",
    "options": [
      "3+2i",
      "−3+2i",
      "2−3i"
    ],
    "answer": 1,
    "why": "Distribute i to obtain 2i+3i²=−3+2i.",
    "objective": "Connect complex multiplication with rotation and magnitude.",
    "misconception": "Multiplication by i is not a reflection across the imaginary axis.",
    "review": "original; independent review pending"
  },
  {
    "track": "science",
    "id": "synthesis-equilibrium-temperature",
    "title": "Temperature dependence of equilibrium constants",
    "level": "Research",
    "body": "The thermodynamic equilibrium constant depends on temperature for a specified reaction and consistent standard-state convention. The van 't Hoff relation is d ln K/dT=ΔrH°/(RT²), where T is absolute temperature, R is the gas constant and ΔrH° is the standard reaction enthalpy at that temperature. If the enthalpy is approximately constant over a stipulated interval, integration gives ln(K₂/K₁)=−ΔrH°/R(1/T₂−1/T₁). A positive enthalpy therefore predicts increasing K with increasing T under this approximation; a negative enthalpy predicts the opposite. The sign concerns equilibrium tendencies, not the speed of approach, and the constant-enthalpy approximation can deteriorate over wide temperature ranges. This is a paper-only relation using hypothetical thermodynamic values, not a physical reaction procedure.",
    "example": "For hypothetical ΔrH°/R=1200 K, T₁=300 K and T₂=400 K, ln(K₂/K₁)=1, so K₂/K₁=e.",
    "task": "Use ΔrH°/R=600 K and T₁=300 K,T₂=400 K. Find ln(K₂/K₁) and the ratio. Repeat after changing the enthalpy sign and explain why neither ratio predicts a reaction rate.",
    "question": "Under the stated approximation, what happens to K as absolute temperature increases when ΔrH° is positive?",
    "options": [
      "K increases",
      "K decreases",
      "K is necessarily unchanged"
    ],
    "answer": 0,
    "why": "The derivative of ln K with respect to T is positive for positive enthalpy.",
    "objective": "Determine the direction and magnitude of a modeled equilibrium shift.",
    "misconception": "A larger equilibrium constant does not establish a faster reaction.",
    "review": "original; independent review pending"
  },
  {
    "track": "build",
    "id": "synthesis-sampling-aliasing",
    "title": "Sampling frequency and aliasing",
    "level": "Research",
    "body": "Sampling records values of a continuous signal at discrete times. For ideal equally spaced samples at frequency f_s, sinusoidal frequencies separated by integer multiples of f_s can produce indistinguishable sample values. In particular, the real cosines at frequencies f and f_s−f have identical values at every integer sample index because cos(2πn−α)=cos α. Under appropriate band-limited conditions, sampling above twice the highest frequency supports ideal reconstruction; this statement is not a guarantee for arbitrary signals, finite records or noisy instruments. A virtual sampler running at ten samples per second cannot distinguish zero-phase cosines at three and seven cycles per second from their samples alone. Practical measurement design needs explicit bandwidth and appropriate filtering assumptions, not merely a fast-looking numerical rate.",
    "example": "At integer n, cos(2π·3n/10)=cos(2π·7n/10).",
    "task": "Compare the first four cosine samples at 2 Hz and 8 Hz using a 10 Hz sample rate. Explain the identity that makes the two sequences equal. State the ideal bandwidth assumption necessary before interpreting a reconstructed signal.",
    "question": "Which frequency can alias to 3 Hz at 10 samples per second for the stipulated cosine model?",
    "options": [
      "7 Hz",
      "4 Hz",
      "5 Hz"
    ],
    "answer": 0,
    "why": "7=10−3, so their zero-phase real cosine samples coincide.",
    "objective": "Explain aliasing and distinguish sampling from faithful reconstruction.",
    "misconception": "More recorded samples do not eliminate aliasing if the sampling assumptions remain inadequate.",
    "review": "original; independent review pending"
  },
  {
    "track": "human",
    "id": "synthesis-is-ought",
    "title": "Hume's is–ought distinction and normative premises",
    "level": "Research",
    "body": "David Hume famously draws attention to a transition in moral reasoning from descriptions of what is the case to statements about what ought to be the case. The central lesson for argument analysis is that a normative conclusion needs a defensible normative connection; descriptive premises alone should not silently be treated as sufficient justification. Suppose a fictional institute reports that a policy increases the average number of completed lessons. The additional conclusion that the policy ought to be adopted requires an evaluative premise, such as a commitment to educational benefit subject to fairness, accuracy and reasonable costs. Competing normative premises may change the conclusion without contradicting the empirical observation. This distinction does not make factual evidence irrelevant to moral reasoning; it clarifies how evidence and values work together.",
    "example": "A higher completion count is descriptive; prioritizing completion over every other consideration is normative.",
    "task": "Identify the descriptive premise and normative conclusion. Formulate a plausible bridging principle and a competing principle. Explain what additional evidence would matter under each principle.",
    "question": "What additional element is missing when an argument moves from a numerical benefit to a claim that a policy ought to be adopted?",
    "options": [
      "A longer spreadsheet",
      "A justified normative premise",
      "An assumption that facts never matter"
    ],
    "answer": 1,
    "why": "The evaluative connection must be defended rather than inferred silently from the number.",
    "objective": "Identify an implicit normative premise and distinguish its role from empirical evidence.",
    "misconception": "The is–ought distinction does not mean facts are irrelevant to ethics.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "synthesis-stable-matching",
    "title": "Stable matching and deferred acceptance",
    "level": "Research",
    "body": "A matching problem assigns members of two groups to one another under specified preferences. In the classical equal-size one-to-one model with complete strict rankings, a matching is stable when no unmatched pair prefer each other to their assigned partners. The deferred-acceptance procedure lets unmatched proposers approach their highest-ranked remaining option. Each receiver tentatively retains its preferred proposal so far and rejects others; rejected proposers continue down their lists. Since no proposer repeats a rejected proposal and there are finitely many pairs, the procedure terminates. A blocking pair cannot remain at termination: if a proposer prefers a receiver to the final partner, that receiver previously rejected the proposer or replaced them with a preferred option. Stability does not imply equal satisfaction, every kind of fairness or maximum total utility.",
    "example": "A prefers X then Y; B prefers X then Y; X prefers B then A; Y prefers A then B. Proposals from A and B to X leave B tentatively at X and A subsequently at Y.",
    "task": "Trace the supplied example with A and B as proposers. Check both unmatched pairs for blocking conditions. Explain why the algorithm's stability property does not determine whether its underlying preference data are fair.",
    "question": "What makes a pair blocking in the stated model?",
    "options": [
      "Both are unmatched to each other and both prefer each other to their assigned partners",
      "Their rankings have different lengths",
      "One participant alone prefers a change"
    ],
    "answer": 0,
    "why": "Both members must prefer the proposed reassignment to their current partners.",
    "objective": "Trace deferred acceptance and check for blocking pairs.",
    "misconception": "Stability is not a guarantee of equal welfare or universal fairness.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "synthesis-buoyancy",
    "title": "Buoyancy and displaced-fluid equilibrium",
    "level": "Research",
    "body": "In a static fluid under uniform gravitational acceleration, pressure increases with depth. The resulting net pressure force on a submerged object has an upward component equal to the weight of displaced fluid under the standard Archimedes model. For fluid density ρ, displaced volume V_d and gravitational acceleration g, the buoyant force is ρgV_d. An object floating at rest with no other vertical forces satisfies equality of its weight and buoyant force. If it has uniform average density ρ_o and total volume V, the submerged fraction is ρ_o/ρ when the object can float partially submerged. This simplified balance does not settle stability against tipping, the effects of currents, waves or actual load capacity. Those require geometry and further physical evidence.",
    "example": "A hypothetical object of average density 600 kg/m³ in fluid of density 1000 kg/m³ has an ideal submerged volume fraction of 0.6.",
    "task": "For normalized densities 0.75 and 1, find the submerged fraction. Repeat for object density 1.1 and explain why partial floating is impossible in the simple model. Distinguish vertical force balance from rotational stability.",
    "question": "What determines the ideal buoyant force for fixed fluid density and gravity?",
    "options": [
      "The displaced fluid volume",
      "The object's color",
      "Its total volume regardless of how much is submerged"
    ],
    "answer": 0,
    "why": "The modeled force equals the weight of displaced fluid.",
    "objective": "Derive a vertical force balance and distinguish floating equilibrium from stability.",
    "misconception": "Buoyant equilibrium alone does not prove an object is stable against tipping.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "synthesis-viability-selection",
    "title": "Viability selection and allele-frequency change",
    "level": "Research",
    "body": "In a simplified diploid population model, genotype frequencies before selection can be written p², 2pq and q² when random union of gametes with allele frequencies p and q=1−p is assumed. Let stipulated relative survival weights for AA, Aa and aa be w_AA, w_Aa and w_aa. After survival, each genotype frequency is multiplied by its weight and divided by the mean weight so the new frequencies sum to one, provided the mean is positive. The resulting allele A frequency is the AA frequency plus half the heterozygote frequency. Differential survival can change allele frequency even if reproduction before selection produced the Hardy–Weinberg proportions. This is a deterministic hypothetical population calculation; finite sampling, reproduction, environment and changing fitness may alter actual dynamics.",
    "example": "For p=q=0.5 and survival weights 1,1,0.5, the mean weight is 0.875 and post-selection A frequency is 4/7.",
    "task": "Start from p=q=0.5 and weights 1,0.5,1. Calculate the mean weight and normalize all three genotype frequencies. Compute the resulting A frequency and explain the symmetry.",
    "question": "How is the post-selection A frequency obtained from genotype frequencies?",
    "options": [
      "Frequency(AA)+0.5 frequency(Aa)",
      "Frequency(AA)+Frequency(Aa)",
      "Frequency(aa)"
    ],
    "answer": 0,
    "why": "Each AA individual contributes two A alleles, each Aa one, and each aa none.",
    "objective": "Calculate normalized genotype weights and infer allele frequency in a stipulated model.",
    "misconception": "Selection weights are not genotype frequencies and do not by themselves imply genetic health or value.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "synthesis-seismic-travel",
    "title": "Seismic travel times and layered velocity models",
    "level": "Research",
    "body": "Seismic travel-time reasoning relates a wave's arrival time to the propagation path and speed along that path. In a homogeneous region with constant speed v, a straight path of length L takes time L/v. In a stipulated piecewise homogeneous model with known segments, total time is the sum of segment travel times. A hypothetical direct path with three kilometers at 3 km/s followed by six kilometers at 6 km/s takes two seconds. Dividing total distance by total time gives an effective path speed of 4.5 km/s, not the unweighted average of local speeds in every case. Real seismic rays may bend at boundaries, and distinct internal structures can produce similar observed travel times. A simple time ledger is not a full inversion of Earth structure or an earthquake prediction.",
    "example": "Two specified path segments of 4 km at 2 km/s and 8 km at 4 km/s give total travel time 4 s.",
    "task": "Calculate time for segments 3 km at 3 km/s and 6 km at 6 km/s. Find the effective speed along the full path. Construct another two-segment hypothetical model with the same total length and time.",
    "question": "What is the travel time along known segments of different speeds?",
    "options": [
      "Sum of length divided by speed for each segment",
      "Total length divided by the sum of speeds",
      "Average of the segment speeds"
    ],
    "answer": 0,
    "why": "Travel times add along the prescribed path.",
    "objective": "Compute piecewise travel times and explain why inference of structure can be nonunique.",
    "misconception": "One arrival time does not uniquely determine a subsurface velocity structure.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "synthesis-certainty-equivalent",
    "title": "Expected utility and certainty-equivalent reasoning",
    "level": "Research",
    "body": "Expected utility represents preferences over uncertain outcomes under a specified utility function and probability model. It differs from the expected monetary or token payoff whenever utility is nonlinear. In a fictional model with utility u(w)=√w for nonnegative final wealth w, an equally likely lottery between 25 and 81 tokens has expected wealth 53 but expected utility (5+9)/2=7. The certainty equivalent is the certain wealth with utility seven, namely 49 tokens. The difference 53−49 is the risk premium for that stipulated preference and lottery. Concavity expresses risk aversion over wealth in this model; it does not describe every person's actual preferences, and changing initial wealth or the utility function can change the result. These are abstract economic choices, not advice about actual investments or gambling.",
    "example": "An equal chance of 25 and 81 tokens has expected wealth 53 and certainty equivalent 49 with square-root utility.",
    "task": "For equal outcomes 16 and 64 tokens, find expected wealth. Compute expected square-root utility and its certainty equivalent. Find the difference between expected wealth and certainty equivalent and explain its dependence on the utility assumption.",
    "question": "Which quantity is inverted through the utility function to obtain the certainty equivalent?",
    "options": [
      "Expected utility",
      "The maximum possible payoff",
      "The probability of the higher payoff"
    ],
    "answer": 0,
    "why": "The certain outcome is chosen to have the same utility as the lottery's expected utility.",
    "objective": "Distinguish expected payoff, expected utility and certainty equivalent.",
    "misconception": "Equal expected payoff does not imply equal expected utility under a nonlinear model.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "synthesis-bootstrap-resampling",
    "title": "Bootstrap resampling and sampling uncertainty",
    "level": "Research",
    "body": "The nonparametric bootstrap approximates a statistic's sampling variability by treating the empirical distribution of observed data as a stand-in for the unknown population distribution. In the simplest independent identically distributed setting, each bootstrap sample draws n observations with replacement from the original n observations. Recomputing a statistic across many such samples provides an empirical distribution of bootstrap statistics. Consider observed values 1, 3 and 5. A valid bootstrap sample is 1, 1, 5, whose mean is 7/3; repetition and omission of original values are allowed. The bootstrap does not create new independent observations, and its accuracy depends on the statistic, sample size and assumptions. Dependent data, complex designs and irregular statistics may require specialized methods or invalidate naive resampling. Monte Carlo repetition reduces simulation noise, not the original data's sampling bias.",
    "example": "From observations 1,3,5, sample [5,5,1] with replacement has mean 11/3.",
    "task": "Use observations 2 and 6 and enumerate the four ordered samples of size two drawn with replacement. Compute their means and probabilities. Find the mean of the bootstrap distribution and explain what it represents.",
    "question": "Which procedure defines a simple nonparametric bootstrap sample of size n?",
    "options": [
      "Draw n times with replacement from the observed sample",
      "Take n new participants automatically",
      "Permute all n values without replacement"
    ],
    "answer": 0,
    "why": "Replacement allows each observed value to recur or be omitted.",
    "objective": "Construct bootstrap replicates and distinguish resampling variation from new evidence.",
    "misconception": "Increasing bootstrap repetitions does not increase the number of originally observed independent units.",
    "review": "original; independent review pending"
  }
],names={
  "reason": "Constructive logical limits",
  "systems": "Dynamic input–output models",
  "quant": "Algebraic and geometric representations",
  "science": "Thermodynamic equilibrium and temperature",
  "build": "Measurement and signal fidelity",
  "human": "Empirical evidence and moral justification",
  "compute": "Matching algorithms and formal guarantees",
  "physical": "Fluid mechanics and force balances",
  "bio": "Population genetics and differential survival",
  "earth": "Geophysical signals and model inversion",
  "economics": "Uncertain outcomes and preference models",
  "research": "Resampling and uncertainty"
};LESSONS.push(...added);for(const d of globalThis.ORIGIN_ADVANCED_PATHS){const items=added.filter(l=>l.track===d.track);d.paths.push({id:d.track+'-academic-synthesis',title:names[d.track],lessons:items.map(({id,title,level})=>({id,title,level}))})}})();

/* Original integrated inquiry lessons; independent academic review pending. */
(()=>{const added=[
  {
    "track": "reason",
    "id": "integrated-equivalence-relations",
    "title": "Equivalence relations and partitions",
    "level": "Research",
    "body": "An equivalence relation on a set is reflexive, symmetric and transitive. Reflexivity means each element is related to itself. Symmetry means that if a is related to b, then b is related to a. Transitivity means that a relation from a to b and from b to c implies a relation from a to c. These properties ensure that the equivalence classes form a partition: every element belongs to exactly one class, and two classes are either identical or disjoint. Congruence of integers modulo three is an example, because two integers are related when their difference is divisible by three. Merely sharing a neighbor in a graph need not satisfy transitivity, so a similarity rule is not automatically an equivalence relation.",
    "example": "For integers 0 through 8, congruence modulo three gives classes {0,3,6}, {1,4,7}, and {2,5,8}.",
    "task": "Partition integers 0 through 11 by remainder modulo four. Prove transitivity using divisibility of differences. Give a counterexample to transitivity for the relation |a−b|≤1.",
    "question": "Which property requires a relation from a to c whenever a relates to b and b relates to c?",
    "options": [
      "Reflexivity",
      "Transitivity",
      "Symmetry"
    ],
    "answer": 1,
    "why": "Transitivity allows two successive relations to imply a third.",
    "objective": "Verify equivalence-relation axioms and reconstruct their partitions.",
    "misconception": "Symmetric similarity alone does not establish an equivalence relation.",
    "review": "original; independent review pending"
  },
  {
    "track": "systems",
    "id": "integrated-state-observability",
    "title": "State observability and hidden variables",
    "level": "Research",
    "body": "A dynamical system can contain internal state variables that are not directly measured. Observability asks whether the initial state can be recovered from a sequence of measured outputs when the model and relevant inputs are known. In a two-dimensional discrete linear model x(t+1)=Ax(t), y(t)=Cx(t), two successive measurements give y(0)=Cx(0) and y(1)=CAx(0). If the matrix formed by stacking C and CA has rank two, the initial state is uniquely recoverable from these two outputs. For a model measuring the first coordinate while the update transfers the second coordinate into the first, a later measurement reveals previously hidden information. A model with an isolated, unmeasured second coordinate does not have this property. Observability under exact arithmetic does not guarantee reliable estimation from noisy data.",
    "example": "For A with rows (1,1),(0,1) and C=(1,0), y(0)=3 and y(1)=8 imply initial coordinates (3,5).",
    "task": "Use A with rows (1,2),(0,1), C=(1,0), and outputs 4 and 10. Solve for both initial coordinates and verify the next measurement. Replace A with the identity and explain why the second coordinate becomes unrecoverable.",
    "question": "Which property ensures that two outputs uniquely determine two initial coordinates in this model?",
    "options": [
      "Both outputs are positive",
      "The stacked measurement matrix has rank two",
      "The state transition is constant"
    ],
    "answer": 1,
    "why": "Full column rank means no nonzero state difference produces the same two measurements.",
    "objective": "Recover a hidden state from successive exact observations and identify the model conditions.",
    "misconception": "A variable can be unmeasured directly yet recoverable from dynamics.",
    "review": "original; independent review pending"
  },
  {
    "track": "quant",
    "id": "integrated-rank-nullity",
    "title": "Matrix rank, null space and rank–nullity",
    "level": "Research",
    "body": "A linear map from an n-dimensional vector space sends input vectors into an image subspace. Its rank is the dimension of that image. Its null space is the set of vectors mapped to zero, and its nullity is the dimension of that subspace. The rank–nullity theorem states that rank plus nullity equals n for finite-dimensional linear maps. A matrix with two rows and three columns can have rank at most two, so its null space has dimension at least one. For rows (1,0,1) and (0,1,1), the homogeneous equations give x=-z and y=-z, producing a one-dimensional null space spanned by (-1,-1,1). The two independent image directions give rank two. This dimension accounting does not specify numerical conditioning or the behavior of nonlinear maps.",
    "example": "The matrix with rows (1,0,1),(0,1,1) has rank two, nullity one, and a three-dimensional domain.",
    "task": "Solve the homogeneous equations for rows (1,2,0),(0,1,1). Give a spanning vector for the null space and verify it by multiplication. Explain why the rank is two and check rank plus nullity.",
    "question": "A linear map from R⁵ has rank three. What is its nullity?",
    "options": [
      "2",
      "3",
      "5"
    ],
    "answer": 0,
    "why": "Rank plus nullity equals the dimension of the domain, five.",
    "objective": "Determine image and null-space dimensions and verify their relationship.",
    "misconception": "Rank–nullity uses the input dimension, not the number of output coordinates.",
    "review": "original; independent review pending"
  },
  {
    "track": "science",
    "id": "integrated-chemical-potential",
    "title": "Chemical potential and ideal mixture equilibrium",
    "level": "Research",
    "body": "Chemical potential is a partial molar Gibbs energy: it describes the change of a system's Gibbs energy when the amount of a component changes at fixed temperature, pressure and amounts of other components. In a simple ideal gas mixture, the chemical potential of component i has the form μ_i=μ_i°+RT ln(p_i/p°), with absolute temperature T and positive partial pressure p_i. The logarithm requires a dimensionless ratio. When the same component can move between two suitable regions at equal temperature, equilibrium requires equality of its chemical potential, not necessarily equality of its concentration across arbitrary phases. A difference in chemical potential provides a thermodynamic driving tendency, but does not determine a transport rate. The ideal gas expression is a bounded theoretical model rather than a procedure for handling any physical chemical substance.",
    "example": "In two hypothetical ideal gas regions at the same temperature and standard-state convention, a partial-pressure ratio of two gives a chemical-potential difference RT ln 2.",
    "task": "Use dimensionless partial pressures 1 and 4 at the same T. Find the chemical-potential difference in units of RT. Explain why this result does not establish the speed of equilibration.",
    "question": "At fixed temperature, what happens to the ideal gas chemical potential when partial pressure doubles?",
    "options": [
      "It rises by RT ln 2",
      "It doubles in absolute value",
      "It remains unchanged"
    ],
    "answer": 0,
    "why": "The difference follows from the logarithm of the pressure ratio.",
    "objective": "Interpret chemical potential differences under a specified ideal mixture model.",
    "misconception": "Equal concentrations across arbitrary phases do not necessarily imply equal chemical potentials.",
    "review": "original; independent review pending"
  },
  {
    "track": "build",
    "id": "integrated-quantization-resolution",
    "title": "Quantization, resolution and measurement error",
    "level": "Research",
    "body": "A digital measurement system commonly maps a continuous input into discrete representable levels. For an ideal uniform quantizer with step size Δ, rounding to the nearest representable level gives an error whose magnitude is at most Δ/2, provided the input is within the modeled non-saturating range and ties are handled consistently. Resolution describes the spacing of representable levels, not the full accuracy of the instrument. Calibration offset, gain error, drift, noise and clipping can add other discrepancies. A hypothetical quantizer with levels separated by 0.2 units maps an input of 1.13 to 1.2, producing a signed rounding error of +0.07. Increasing the number of levels over the same interval reduces the quantization spacing but does not necessarily eliminate systematic error.",
    "example": "With representable levels 0,0.25,0.50,0.75,1.00, a value of 0.62 rounds to 0.50, with signed error −0.12.",
    "task": "Round 0.13, 0.37 and 0.91 to the nearest level on a 0.2-unit grid. Calculate each signed rounding error and compare absolute errors with Δ/2. Explain how a fixed positive calibration offset would change the measurement model.",
    "question": "What is the maximum absolute rounding error for an ideal non-saturating uniform quantizer with step 0.4?",
    "options": [
      "0.4",
      "0.2",
      "0.8"
    ],
    "answer": 1,
    "why": "Nearest-level rounding stays within half a step.",
    "objective": "Calculate nearest-level errors and distinguish resolution from accuracy.",
    "misconception": "More resolution does not automatically correct systematic calibration error.",
    "review": "original; independent review pending"
  },
  {
    "track": "human",
    "id": "integrated-contractualism",
    "title": "Contractualism and reasonable rejection",
    "level": "Research",
    "body": "A contractualist approach to moral reasoning evaluates principles governing conduct by asking whether they could be reasonably rejected by people affected by them. In the influential account developed by T. M. Scanlon, interpersonal justification has a central role: the question is not merely whether an action produces the largest total benefit or whether everyone actually agrees. The reasons of individuals must be considered, including the burdens imposed by a proposed principle and the alternatives available. Suppose a fictional learning institution can save staff time by refusing every request for accessibility adjustments. The aggregate convenience is relevant, but the resulting burden on an excluded learner raises a distinct question of justification. Reasonable rejection is a normative standard, not an opinion poll, and disagreements about reasons require argument rather than a mechanical vote.",
    "example": "A rule's small benefit to many people does not automatically settle whether a severe burden on one person is justifiable.",
    "task": "State the competing scheduling principles precisely. Identify serious individual burdens and relevant reasons for each alternative. Explain why a majority vote does not by itself settle the moral question.",
    "question": "What is central to the contractualist approach described here?",
    "options": [
      "Actual unanimous agreement on every decision",
      "Principles that people could not reasonably reject",
      "Maximizing a numerical sum regardless of individual burdens"
    ],
    "answer": 1,
    "why": "The approach evaluates the justification of principles to individuals affected by them.",
    "objective": "Compare interpersonal justification with an aggregate-benefit argument.",
    "misconception": "Reasonable rejection is not equivalent to any expressed dislike.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "integrated-strongly-connected-components",
    "title": "Strongly connected components in directed graphs",
    "level": "Research",
    "body": "In a directed graph, vertex u reaches v when there is a directed path from u to v. Two vertices belong to the same strongly connected component if each reaches the other, allowing a zero-length path from a vertex to itself. Mutual reachability is an equivalence relation: reflexivity follows from the zero-length path, symmetry is built into the condition, and transitivity follows by concatenating directed paths in both directions. Contracting each component into a single vertex produces a condensation graph that is acyclic. A directed cycle among distinct contracted components would imply mutual reachability and therefore contradict their distinctness. Algorithms such as Kosaraju's and Tarjan's identify these components in linear time in the numbers of vertices and edges for standard adjacency-list representations. This structure differs from weak connectivity, which disregards edge direction.",
    "example": "Edges A→B, B→A, B→C and C→D give strongly connected components {A,B}, {C}, {D}.",
    "task": "Use edges A→B, B→C, C→A, C→D, D→E, E→D. List mutual-reachability classes and construct the condensation graph. Explain what changes after adding E→A.",
    "question": "Why is the condensation graph necessarily acyclic?",
    "options": [
      "All original graphs are acyclic",
      "A cycle between distinct components would make them mutually reachable",
      "Every vertex has only one outgoing edge"
    ],
    "answer": 1,
    "why": "A cycle would merge those components by the definition of mutual reachability.",
    "objective": "Find strongly connected components and reason about the condensation graph.",
    "misconception": "A directed path in only one direction does not establish strong connectivity.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "integrated-doppler-acoustic",
    "title": "Acoustic Doppler shifts and relative motion",
    "level": "Research",
    "body": "The acoustic Doppler effect concerns a change in observed frequency caused by motion of a source or receiver relative to the medium carrying sound. In a simplified one-dimensional model, let c be the sound speed in a stationary medium, v_o the observer's velocity toward the source and v_s the source's velocity toward the observer, with consistent signs and subsonic motion. The observed frequency is f_o=f_s(c+v_o)/(c−v_s). A moving observer encounters wavefronts at a different rate, whereas a moving source changes their spacing. These mechanisms give different expressions when only one object moves. The formula is not the relativistic Doppler equation for light. Real acoustic measurements can involve wind, reflected paths and changing geometry, which are absent from this idealized model.",
    "example": "With normalized c=100, source frequency 200, stationary observer and approaching source speed 20, the ideal observed frequency is 250.",
    "task": "Use c=100 and f_s=200 with an approaching observer speed of 20 and stationary source. Compare with a stationary observer and approaching source speed of 20. Explain why the two results differ despite equal closing speeds.",
    "question": "For a stationary source, what happens as the observer moves toward it in the stated ideal medium?",
    "options": [
      "Observed frequency increases",
      "Observed frequency decreases",
      "Observed frequency is always unchanged"
    ],
    "answer": 0,
    "why": "The numerator c+v_o increases when the signed observer velocity is positive.",
    "objective": "Distinguish moving-source and moving-observer effects and calculate ideal frequency ratios.",
    "misconception": "Equal closing speeds do not necessarily produce identical classical acoustic shifts.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "integrated-cell-cycle-checkpoints",
    "title": "Cell-cycle checkpoints and conditional progression",
    "level": "Research",
    "body": "The eukaryotic cell cycle includes periods of growth, DNA replication and cell division, commonly described as G1, S, G2 and M phases in cycling cells. Progression is regulated by networks of proteins and signals that coordinate events and respond to cellular conditions. Checkpoints can delay progression when relevant requirements are not satisfied, such as certain forms of DNA damage or problems in chromosome attachment. They are regulatory mechanisms, not conscious decisions or perfect guarantees against every error. Some cells enter noncycling states, and real regulation varies among organisms and cell types. A simplified state-transition diagram can distinguish whether a phase is allowed to advance from whether all relevant biological mechanisms have been measured. Losing one modeled gate may change progression without establishing the full behavior of a real cell.",
    "example": "In an abstract cycle G1→S→G2→M, a hypothetical gate delaying G2→M leaves the state at G2 until its specified condition is satisfied.",
    "task": "Draw the four principal cycling phases in sequence. Describe a hypothetical gate that delays entry into M phase. Explain why a simplified gate cannot represent all biological regulation.",
    "question": "Which phase is conventionally associated with DNA replication in the standard cycling-cell model?",
    "options": [
      "G1",
      "S",
      "M"
    ],
    "answer": 1,
    "why": "S phase is the DNA synthesis phase.",
    "objective": "Describe regulated cell-cycle transitions and distinguish checkpoints from perfect guarantees.",
    "misconception": "A checkpoint does not prove that every form of damage or error is detected.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "integrated-radiometric-decay",
    "title": "Radiometric dating and decay-model assumptions",
    "level": "Research",
    "body": "Radioactive decay provides a mathematical basis for some geological dating methods when an appropriate isotope system and its history are known. In an ideal closed parent-isotope model with decay constant λ, remaining parent amount is P(t)=P₀ exp(−λt). The half-life is ln 2/λ. If the initial parent amount is known, the elapsed time follows from t=ln(P₀/P)/λ. Real radiometric dating often uses measured parent and daughter isotopes and must address initial daughter content, mineral history, closure and analytical uncertainty. A parent fraction of one quarter represents two half-lives only under the stated ideal decay assumptions. It does not establish when a rock formed if the isotope system was reset or exchanged material. The following exercise uses fictional isotope fractions and does not involve actual radioactive materials.",
    "example": "A stipulated parent fraction of 1/8 and half-life of 10 time units give an elapsed time of 30 units in the ideal model.",
    "task": "Use a hypothetical half-life of 8 units and remaining fraction 1/4. Find the elapsed time and verify the exponential relation. Describe how parent loss after closure could undermine the interpretation.",
    "question": "How many half-lives correspond to a remaining parent fraction of 1/16?",
    "options": [
      "2",
      "4",
      "16"
    ],
    "answer": 1,
    "why": "Four successive halvings give 1/16.",
    "objective": "Calculate elapsed model time and identify the assumptions required for dating.",
    "misconception": "A mathematical decay age is not automatically the age of every geological event.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "integrated-binding-price-ceiling",
    "title": "Price ceilings and constrained market allocation",
    "level": "Research",
    "body": "A price ceiling sets an upper bound on the legal transaction price in a specified market. In a simple competitive partial-equilibrium model, a ceiling below the unconstrained equilibrium price can create excess quantity demanded over quantity supplied at that price. Suppose inverse demand is P_D=20−q and inverse supply is P_S=4+q. Equilibrium occurs at quantity eight and price twelve. At a ceiling of ten, quantity demanded is ten and quantity supplied is six, leaving a modeled excess demand of four. This does not determine who receives the six units or how actual sellers and buyers respond. Allocation rules, quality changes, search costs, enforcement and longer-run adjustments can matter. Welfare conclusions depend on how units are allocated and on the assumptions used; the numerical shortage is only a stylized benchmark.",
    "example": "At a ceiling of ten with the given linear demand and supply, the modeled difference Q_D−Q_S is four units.",
    "task": "Use demand P=30−q and supply P=6+q to find equilibrium. Find quantities demanded and supplied at a ceiling of 14. Calculate excess demand and explain why allocation remains unspecified.",
    "question": "When is a price ceiling binding in the elementary competitive model?",
    "options": [
      "When it is above the unconstrained equilibrium price",
      "When it is below the unconstrained equilibrium price",
      "Whenever it is written in a rule"
    ],
    "answer": 1,
    "why": "A lower ceiling prevents the model from reaching its unconstrained equilibrium price.",
    "objective": "Derive a binding-ceiling benchmark and separate excess demand from allocation.",
    "misconception": "A shortage calculation does not identify which individuals receive available units.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "integrated-factorial-design",
    "title": "Factorial experiments and interaction contrasts",
    "level": "Research",
    "body": "A two-factor experiment can vary two conditions simultaneously rather than studying each only in isolation. In a balanced two-by-two design with two levels of factors A and B, let the four population or fictional cell means be m00, m10, m01 and m11. The average effect contrast for A is [(m10−m00)+(m11−m01)]/2. The interaction contrast is (m11−m01)−(m10−m00), measuring how the effect of A differs across B levels on the chosen additive outcome scale. A nonzero contrast indicates nonadditivity in those means, not automatically statistical significance or a specific causal mechanism. Randomization, sampling uncertainty, protocol adherence and the outcome scale determine how observed contrasts may be interpreted. The example uses stipulated means, not experimental observations.",
    "example": "For cell means 10,14,12,20 in order 00,10,01,11, A effects are 4 and 8, average contrast 6, and interaction contrast 4.",
    "task": "Use cell means m00=8,m10=11,m01=10,m11=17. Compute both conditional effects of A and their average. Compute the interaction contrast and explain why cell means alone do not quantify its uncertainty.",
    "question": "What does the interaction contrast measure on the specified additive scale?",
    "options": [
      "The difference between the two conditional effects of A",
      "Only the average of all four means",
      "The sample size of the experiment"
    ],
    "answer": 0,
    "why": "It subtracts A's effect at B=0 from its effect at B=1.",
    "objective": "Compute factorial effect contrasts and distinguish interaction from significance.",
    "misconception": "An interaction contrast alone does not provide uncertainty or establish causation.",
    "review": "original; independent review pending"
  }
],names={
  "reason": "Relations and logical structure",
  "systems": "Hidden states and dynamic measurements",
  "quant": "Linear maps and dimension accounting",
  "science": "Thermodynamic potential and equilibrium",
  "build": "Digital measurement and error budgets",
  "human": "Interpersonal moral justification",
  "compute": "Directed networks and decomposition",
  "physical": "Wave propagation and motion",
  "bio": "Regulatory transitions in living systems",
  "earth": "Geological time and isotope models",
  "economics": "Market constraints and allocation",
  "research": "Experimental contrasts and interactions"
};LESSONS.push(...added);for(const d of globalThis.ORIGIN_ADVANCED_PATHS){const items=added.filter(l=>l.track===d.track);d.paths.push({id:d.track+'-integrated-inquiry',title:names[d.track],lessons:items.map(({id,title,level})=>({id,title,level}))})}})();

/* Original disciplinary frontier lessons; independent review pending. */
(()=>{const added=[
  {
    "track": "reason",
    "id": "frontier-contraposition",
    "title": "Contraposition and directional implication",
    "level": "Research",
    "body": "An implication P→Q excludes a case in which P is true and Q false. Its contrapositive ¬Q→¬P excludes exactly the same case. The converse Q→P and inverse ¬P→¬Q do not generally follow. Contraposition is particularly useful when negating the conclusion gives a simpler algebraic representation than the original premise. The technique proves a directional logical statement, not an assumption about the direction of causation. An argument that establishes the converse instead may be valid in its own right, but it does not establish the original claim.\n\nWorked example: If n² is odd then n must be odd: if n=2k is even, its square 4k² is even.\n\nCase analysis: A virtual proof checker examines the claim that every multiple of eight is even. Does every even integer have to be a multiple of eight? No; six is an even integer not divisible by eight. It is a counterexample to the converse, not to the original claim.",
    "example": "If n² is odd then n must be odd: if n=2k is even, its square 4k² is even.",
    "task": "Write the contrapositive of the multiple-of-eight claim. Prove it using divisibility. Give a counterexample to the converse.",
    "question": "What is the contrapositive of P→Q?",
    "options": [
      "Q→P",
      "¬Q→¬P",
      "¬P→¬Q"
    ],
    "answer": 1,
    "why": "The contrapositive excludes precisely the same assignment of truth values as the original implication.",
    "objective": "Distinguish equivalent and nonequivalent directional implications.",
    "misconception": "The converse is not the contrapositive.",
    "review": "original; independent review pending"
  },
  {
    "track": "reason",
    "id": "frontier-exclusive-disjunction",
    "title": "Exclusive disjunction and parity",
    "level": "Research",
    "body": "Exclusive disjunction XOR holds when exactly one of two propositions holds. Inclusive disjunction also permits both. For binary values XOR is addition modulo two, and it can be expressed as (A∨B)∧¬(A∧B). Iterating XOR gives a parity test: the result is one when an odd number of input bits are one. For more than two inputs, this differs from requiring exactly one true proposition. Boolean specifications therefore need to state the number of permitted true inputs rather than relying on ambiguous ordinary language.\n\nWorked example: For 1,1,1, repeated XOR equals one because there are three true bits. An exactly-one condition instead gives zero.\n\nCase analysis: A fictional rule system allows exactly one of two options. Does selecting both satisfy the rule? No. Inclusive OR would accept both options, but XOR rejects this combination because both propositions are true.",
    "example": "For 1,1,1, repeated XOR equals one because there are three true bits. An exactly-one condition instead gives zero.",
    "task": "Construct the two-input XOR truth table. Verify the compound Boolean expression in each case. Compute parity for 1,0,1,1.",
    "question": "For two true inputs what does XOR return?",
    "options": [
      "True",
      "False",
      "Undefined"
    ],
    "answer": 1,
    "why": "The two truth values must differ for exclusive disjunction to hold.",
    "objective": "Compare inclusive and exclusive disjunction with parity.",
    "misconception": "Repeated XOR over three inputs is not an exactly-one test.",
    "review": "original; independent review pending"
  },
  {
    "track": "systems",
    "id": "frontier-linear-controllability",
    "title": "Linear controllability and reachable states",
    "level": "Research",
    "body": "For a two-dimensional discrete linear system x(t+1)=Ax(t)+Bu(t), starting at zero, two inputs give x(2)=ABu(0)+Bu(1). The columns B and AB must span the plane for every two-coordinate target to be reachable with unconstrained real inputs. This is a structural property of the model rather than a guarantee that real actuators can provide arbitrary input magnitudes. Input bounds and uncertainty can restrict practical reachability. The same model can be controllable while individual operating points are inadmissible under external constraints.\n\nWorked example: If A swaps coordinates and B=(1,0)ᵀ, inputs u(0)=5 and u(1)=3 reach (3,5) in two steps.\n\nCase analysis: A virtual controller directly affects only the first of two coordinates. Can it reach a nonzero second coordinate? Yes. The swapping update transfers the first input to the second coordinate, producing two independent input directions.",
    "example": "If A swaps coordinates and B=(1,0)ᵀ, inputs u(0)=5 and u(1)=3 reach (3,5) in two steps.",
    "task": "Trace the two updates for target (3,5). Replace A by the identity. Identify the unreachable targets in the second model.",
    "question": "Which condition permits arbitrary two-coordinate targets?",
    "options": [
      "B and AB span the plane",
      "A has positive entries",
      "Both inputs are zero"
    ],
    "answer": 0,
    "why": "The two independent directions span the target space.",
    "objective": "Check reachability through independent input directions.",
    "misconception": "Unconstrained reachability is not a guarantee of physical feasibility.",
    "review": "original; independent review pending"
  },
  {
    "track": "systems",
    "id": "frontier-graph-diffusion",
    "title": "Graph diffusion and conserved network totals",
    "level": "Research",
    "body": "For two nodes with values a and b, consider simultaneous updates a'=a+α(b−a) and b'=b+α(a−b). Adding them preserves a+b, while subtracting yields a'−b'=(1−2α)(a−b). For 0<α<1 the difference decreases in magnitude, but at α>0.5 its sign alternates. Conservation of the total is compatible with changing local values. At α=0.5 the nodes become equal after one step. This ideal synchronous transfer model does not establish actual material transport rates in a physical network.\n\nWorked example: Starting at (10,0) with α=0.25 gives (7.5,2.5), then (6.25,3.75). Both updates retain a total of ten.\n\nCase analysis: A virtual two-node network starts with unequal stored amounts. Does symmetric transfer change their combined amount? No. The outgoing contribution at one node is exactly the incoming contribution at the other, so their sum remains fixed.",
    "example": "Starting at (10,0) with α=0.25 gives (7.5,2.5), then (6.25,3.75). Both updates retain a total of ten.",
    "task": "Start with (8,2) and α=0.25. Compute two updates and verify total conservation. Compare the sign of the difference at α=0.75.",
    "question": "Which quantity stays constant?",
    "options": [
      "First node value",
      "Sum of both values",
      "Difference"
    ],
    "answer": 1,
    "why": "The transfer terms cancel in the sum.",
    "objective": "Derive conserved and decaying quantities from coupled updates.",
    "misconception": "Conservation of a total does not imply constant individual values.",
    "review": "original; independent review pending"
  },
  {
    "track": "quant",
    "id": "frontier-integration-by-parts",
    "title": "Integration by parts and the product rule",
    "level": "Research",
    "body": "Integration by parts follows from integrating the product rule (uv)'=u'v+uv'. Rearrangement gives ∫u dv=uv−∫v du. A definite integral requires the boundary term evaluated at both endpoints. A useful choice of u becomes simpler on differentiation, while dv has a tractable antiderivative. A poor choice can make the new integral harder rather than easier. Indefinite integrals include an arbitrary integration constant, and differentiating a proposed answer is an independent check of whether the original integrand has been recovered.\n\nWorked example: For ∫x eˣ dx choose u=x and v=eˣ to obtain (x−1)eˣ+C. From zero to one the integral equals one.\n\nCase analysis: A virtual symbolic calculator proposes an antiderivative for x cos x. How can the formula be checked independently? Differentiate the proposed expression and compare with x cos x; an added constant does not change the derivative.",
    "example": "For ∫x eˣ dx choose u=x and v=eˣ to obtain (x−1)eˣ+C. From zero to one the integral equals one.",
    "task": "Choose u=x and dv=cos x dx. Find the antiderivative and differentiate it. Evaluate the integral from zero to π.",
    "question": "Which identity underlies integration by parts?",
    "options": [
      "Product rule",
      "Quotient rule only",
      "Variance identity"
    ],
    "answer": 0,
    "why": "Integrating the product rule gives the rearranged formula.",
    "objective": "Apply integration by parts and verify the result.",
    "misconception": "A definite integral requires its boundary terms.",
    "review": "original; independent review pending"
  },
  {
    "track": "quant",
    "id": "frontier-singular-values",
    "title": "Singular values and geometric stretching",
    "level": "Research",
    "body": "Singular values of a real matrix A are nonnegative square roots of eigenvalues of AᵀA, with the usual dimensional convention. Singular value decomposition expresses a linear map through orthogonal coordinate changes and nonnegative stretching factors. It applies to rectangular matrices as well as square ones. A zero stretching direction indicates a collapsed dimension. Small positive singular values can make inverse recovery sensitive because large input changes may produce small output changes. Singular values describe geometric stretching even when the original matrix lacks a useful orthogonal eigenvector representation.\n\nWorked example: For A=diag(4,2), AᵀA=diag(16,4), giving singular values four and two. A unit circle maps to an ellipse with those semiaxes.\n\nCase analysis: A fictional linear map sends a circular input region into a thin ellipse. What does the short semiaxis indicate? One direction has a small stretching factor, so recovering variation along that input direction may be sensitive to output errors.",
    "example": "For A=diag(4,2), AᵀA=diag(16,4), giving singular values four and two. A unit circle maps to an ellipse with those semiaxes.",
    "task": "Compute AᵀA for A=diag(5,0.5). Find its singular values and their ratio. Set the second entry to zero and interpret the null direction.",
    "question": "How are singular values obtained?",
    "options": [
      "Square roots of nonnegative eigenvalues of AᵀA",
      "Determinant alone",
      "Entries of A"
    ],
    "answer": 0,
    "why": "The quadratic form AᵀA represents squared output lengths.",
    "objective": "Connect singular values with rank and inverse sensitivity.",
    "misconception": "Eigenvalues of A and singular values need not coincide.",
    "review": "original; independent review pending"
  },
  {
    "track": "science",
    "id": "frontier-arrhenius-model",
    "title": "Arrhenius temperature dependence and activation scales",
    "level": "Research",
    "body": "The model k=A exp(−E_a/(RT)) relates a reaction rate constant to absolute temperature T, gas constant R, activation energy E_a and prefactor A. If A and E_a remain constant over a stipulated interval, plotting ln k against 1/T produces a line of slope −E_a/R. Positive E_a corresponds to an increasing rate constant with temperature. A mechanism change may invalidate the approximation. A kinetic rate constant differs from a thermodynamic equilibrium constant, and these numerical comparisons are theoretical only, not instructions for handling or performing chemical reactions.\n\nWorked example: For E_a/R=600 K and temperatures 300 K and 400 K, ln(k₂/k₁)=600(1/300−1/400)=0.5. The modeled ratio is exp(0.5).\n\nCase analysis: A fictional kinetics table gives two constants at different temperatures. What permits their comparison using the stated ratio? The activation parameter and prefactor must be assumed constant over that interval; a different mechanism could require a different expression.",
    "example": "For E_a/R=600 K and temperatures 300 K and 400 K, ln(k₂/k₁)=600(1/300−1/400)=0.5. The modeled ratio is exp(0.5).",
    "task": "Use E_a/R=1200 K and T=300,400 K. Compute the log ratio and its exponential. Describe why a mechanism change may invalidate the comparison.",
    "question": "What is the slope of ln k versus 1/T?",
    "options": [
      "−E_a/R",
      "E_a/R",
      "A"
    ],
    "answer": 0,
    "why": "Taking logarithms gives ln A−(E_a/R)/T.",
    "objective": "Compute hypothetical rate-constant ratios.",
    "misconception": "A larger rate constant does not determine equilibrium composition.",
    "review": "original; independent review pending"
  },
  {
    "track": "science",
    "id": "frontier-nernst-relation",
    "title": "Reversible electrochemical potential and reaction quotient",
    "level": "Research",
    "body": "For a specified electrochemical reaction transferring n electrons, reversible potential satisfies ΔrG=−nFE under the usual sign convention. Combining this with ΔrG=ΔrG°+RT ln Q yields E=E°−RT ln Q/(nF). The quotient Q is dimensionless and consistent with the reaction direction. This relation concerns the reversible thermodynamic potential rather than the voltage under load or rate of reaction. Activities, transport and electrical resistance need their own models. The exercise uses abstract normalized quantities, not an actual device or chemical operation.\n\nWorked example: When Q=1, the correction vanishes. With stipulated RT/(nF)=0.025 and Q=e², the correction is 0.05 potential units.\n\nCase analysis: A fictional electrochemical calculation compares two compositions. Does the quotient determine the loaded device's current? No. It gives a reversible potential under the specified assumptions; the current depends on additional electrical and kinetic information.",
    "example": "When Q=1, the correction vanishes. With stipulated RT/(nF)=0.025 and Q=e², the correction is 0.05 potential units.",
    "task": "Set E°=1 and coefficient RT/(nF)=0.025. Compute E at Q=1 and Q=e². Explain why current cannot be inferred.",
    "question": "What happens when Q increases with the other parameters fixed?",
    "options": [
      "E decreases",
      "E increases",
      "E always becomes zero"
    ],
    "answer": 0,
    "why": "A positive multiple of ln Q is subtracted.",
    "objective": "Relate dimensionless reaction quotient to reversible potential.",
    "misconception": "Reversible potential is not loaded-device performance.",
    "review": "original; independent review pending"
  },
  {
    "track": "build",
    "id": "frontier-control-charts",
    "title": "Statistical process charts and unusual variation",
    "level": "Research",
    "body": "A process chart compares time-ordered measurements against a baseline model. For independent individual observations with known stable mean μ and standard deviation σ, illustrative monitoring limits are μ±3σ. They describe expected variation rather than product requirements. A point beyond the band merits investigation but does not identify a specific cause. Stable normally distributed observations can occasionally cross the limits, while serial correlation or changing variance may alter interpretation. The monitoring protocol should define its measurement and reference model before inspecting the signal.\n\nWorked example: For μ=20 and σ=2, the reference band is [14,26]. A specification of [18,22] classifies 24 as outside requirements but inside the monitoring band.\n\nCase analysis: A virtual quality dashboard reports a point beyond its reference band. Does that establish a particular fault? No. It flags an inconsistency with the baseline that needs investigation, rather than proving a specific failure mechanism.",
    "example": "For μ=20 and σ=2, the reference band is [14,26]. A specification of [18,22] classifies 24 as outside requirements but inside the monitoring band.",
    "task": "Compute limits for μ=50,σ=3. Classify 41,50,60 relative to the inclusive band. Compare with a specification of [45,55].",
    "question": "What distinguishes monitoring limits and specification limits?",
    "options": [
      "Baseline variation versus product requirements",
      "They are always identical",
      "Specifications are always three standard deviations"
    ],
    "answer": 0,
    "why": "These limits answer different questions.",
    "objective": "Interpret monitoring bands without equating them with acceptance criteria.",
    "misconception": "An in-limit observation need not conform to specifications.",
    "review": "original; independent review pending"
  },
  {
    "track": "build",
    "id": "frontier-frequency-components",
    "title": "Fourier components and periodic signal representation",
    "level": "Research",
    "body": "A periodic signal can be represented by combinations of sinusoidal components under suitable mathematical conditions. For a finite sum, each component has amplitude, frequency and phase. Angular frequency in radians per time unit equals 2π times frequency in cycles per unit. Changing one phase may change the shape of the sum without changing component amplitudes. A finite sampled record does not automatically reveal an exact continuous spectrum because sampling, observation length and noise constrain interpretation. This example works with specified functions rather than measured sensor data.\n\nWorked example: For x(t)=2 cos(2πt)+0.5 sin(4πt), frequencies are one and two cycles per unit; x(0)=2 and x(0.25)=0.\n\nCase analysis: A virtual signal combines a low-frequency cosine and higher-frequency sine. Is the sum necessarily one sinusoid? No. Different frequencies generally yield a more complex waveform, although each specified component still contributes through linear addition.",
    "example": "For x(t)=2 cos(2πt)+0.5 sin(4πt), frequencies are one and two cycles per unit; x(0)=2 and x(0.25)=0.",
    "task": "Identify frequencies of 3cos(2πt)+sin(4πt). Evaluate at 0,0.25 and 0.5. Explain how changing a phase alters the sum.",
    "question": "What is the frequency of sin(6πt)?",
    "options": [
      "3",
      "6",
      "π"
    ],
    "answer": 0,
    "why": "Divide angular frequency by 2π to obtain cycles per time unit.",
    "objective": "Identify frequencies and reconstruct selected signal values.",
    "misconception": "Angular frequency is not frequency in cycles per unit.",
    "review": "original; independent review pending"
  },
  {
    "track": "human",
    "id": "frontier-hobbes-social-contract",
    "title": "Hobbes and the problem of political authority",
    "level": "Research",
    "body": "Hobbes's political philosophy in Leviathan examines insecurity and cooperation through a hypothetical condition lacking effective common authority. Reasons for self-preservation and peace help motivate authorization of a sovereign. The state of nature is a philosophical construction, not verified history of every society. A contract theory addresses the justification of authority rather than merely how a ruler acquired power. Different contract traditions disagree about rights, consent and the permissible scope of authority. Explaining the motivation for political institutions is not equivalent to defending every action those institutions undertake.\n\nWorked example: A stipulated community with recurring disputes may have reasons to authorize a common adjudicator without thereby resolving the limits of that authority.\n\nCase analysis: A fictional community has no agreed procedure for settling disputes. Why might its members support shared adjudication? An enforceable common procedure may reduce uncertainty and recurring conflict, although the scope of its authority requires further justification.",
    "example": "A stipulated community with recurring disputes may have reasons to authorize a common adjudicator without thereby resolving the limits of that authority.",
    "task": "Identify insecurity in the fictional community. Explain the proposed role of common authority. State a question about limits of authority that remains unresolved.",
    "question": "What problem is central to this account?",
    "options": [
      "Insecurity without common authority",
      "Market price calculation",
      "The impossibility of all cooperation"
    ],
    "answer": 0,
    "why": "The argument examines reasons for peace and political order.",
    "objective": "Distinguish philosophical justification from a historical origin story.",
    "misconception": "A hypothetical state of nature is not historical evidence.",
    "review": "original; independent review pending"
  },
  {
    "track": "human",
    "id": "frontier-mill-liberty",
    "title": "Mill's harm principle and liberty of conduct",
    "level": "Research",
    "body": "John Stuart Mill's On Liberty examines when social or political coercion over individual conduct can be justified. His harm principle gives prevention of harm to others a central role, rather than imposing a competent adult's own good merely because others consider it preferable. Interpreting the principle requires deliberation about what counts as harm, indirect consequences, evidence and scope. Disapproval alone does not automatically justify coercion. Neither does the principle settle every conflict between freedoms without further argument about the affected people and the proposed restriction.\n\nWorked example: A private reading choice and deliberate conduct preventing another learner's access raise different questions about the justification for interference.\n\nCase analysis: A fictional study space considers restricting harmless private reading choices. Does majority disapproval settle the moral justification? No. Under the harm principle a reason connected to harm to others needs to be defended; disapproval does not establish it.",
    "example": "A private reading choice and deliberate conduct preventing another learner's access raise different questions about the justification for interference.",
    "task": "Distinguish private choice from interference with another's access. Identify evidence relevant to a claim of harm. Compare a targeted response with a broad restriction.",
    "question": "What consideration is central to the stated principle?",
    "options": [
      "Preventing harm to others",
      "Enforcing every majority preference",
      "Equalizing productivity"
    ],
    "answer": 0,
    "why": "Mill distinguishes harm prevention from merely paternalistic interference.",
    "objective": "Apply the harm principle and identify contested definitions.",
    "misconception": "Disapproval alone does not establish harm.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "frontier-prefix-trie",
    "title": "Tries and prefix-based retrieval",
    "level": "Research",
    "body": "A trie stores strings as paths through a tree whose edges carry symbols. The root represents the empty prefix, and each traversed edge extends it by one symbol. A terminal marker distinguishes a complete stored key from a prefix that merely leads to longer keys. Shared initial symbols can share nodes. With efficient child lookup, traversal takes time proportional to query length, but enumerating matching keys also requires producing those outputs. Memory use depends on alphabet, branching and implementation, so a trie does not automatically minimize storage.\n\nWorked example: Words art, article and arc share the path ar. The art node is terminal and also has a descendant for article, while ar need not be terminal.\n\nCase analysis: A fictional dictionary stores art and article. How can it recognize art as a complete word without ending the longer path? Place a terminal marker on the art node while retaining its descendants; the complete key and prefix roles can coexist.",
    "example": "Words art, article and arc share the path ar. The art node is terminal and also has a descendant for article, while ar need not be terminal.",
    "task": "Draw the trie for art, article, arc. Mark all terminal nodes. Trace exact lookup and prefix enumeration for ar.",
    "question": "What marks a complete stored key?",
    "options": [
      "Terminal marker",
      "Total key count",
      "Presence of children"
    ],
    "answer": 0,
    "why": "The marker is independent of whether longer keys exist.",
    "objective": "Construct prefix structures and distinguish exact lookup.",
    "misconception": "A traversable prefix need not be stored as a complete key.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "frontier-finite-automata",
    "title": "Finite automata and regular-language recognition",
    "level": "Research",
    "body": "A deterministic finite automaton has a finite state set, alphabet, transition function, initial state and accepting states. It consumes one input symbol at a time and updates its current state. Acceptance depends on the state reached after the complete input. A two-state automaton can track parity of the number of ones: zero leaves the state unchanged while one switches it. The state summarizes relevant history, but finite memory limits the languages recognizable by this model. An invariant explains what each state means for every processed prefix, not just tested examples.\n\nWorked example: Starting in even, input 1011 gives odd, odd, even, odd, and is rejected by an even-parity recognizer.\n\nCase analysis: A fictional validator checks even parity of a binary message. Must it retain every earlier bit? No. Its two states summarize the parity of the prefix already read, and each transition preserves that interpretation.",
    "example": "Starting in even, input 1011 gives odd, odd, even, odd, and is rejected by an even-parity recognizer.",
    "task": "Draw transitions on zero and one for both states. Trace 0011 and 1110. Prove the state parity invariant by induction.",
    "question": "What determines acceptance?",
    "options": [
      "Final state after consuming the complete input",
      "First symbol alone",
      "All earlier tested strings"
    ],
    "answer": 0,
    "why": "The final state must belong to the accepting set.",
    "objective": "Design a finite-state recognizer and verify its invariant.",
    "misconception": "Finite automata do not retain unrestricted history.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "frontier-photoelectric-effect",
    "title": "Photoelectric energy balance and threshold frequency",
    "level": "Research",
    "body": "In the ideal photoelectric model a photon carries energy hf, with frequency f and Planck constant h. Emitting an electron requires overcoming the material's work function Φ. The maximum kinetic energy is K_max=hf−Φ for photons above threshold, and the threshold frequency is Φ/h. Increasing frequency changes energy per photon. Increasing intensity at fixed frequency can change photon arrival rate rather than automatically changing each electron's maximum energy. Surface properties and other physical effects can complicate measurements. This lesson is a symbolic comparison, not an apparatus procedure.\n\nWorked example: If photon energy is five units and work function two units, maximum modeled kinetic energy is three; a photon with energy one is below threshold.\n\nCase analysis: A virtual photon-energy model varies frequency while retaining the material. Why can maximum electron energy change? The energy per photon changes in proportion to frequency, while the stipulated work function remains fixed in this comparison.",
    "example": "If photon energy is five units and work function two units, maximum modeled kinetic energy is three; a photon with energy one is below threshold.",
    "task": "Compare photon energies 1,3,5 at work function 2. Identify possible emission and compute maximum energies. Explain the distinction between photon count and photon energy.",
    "question": "Which input changes maximum kinetic energy at fixed Φ?",
    "options": [
      "Photon frequency",
      "Only beam area",
      "Only photon count at the same frequency"
    ],
    "answer": 0,
    "why": "Energy per photon is hf.",
    "objective": "Apply the energy threshold and distinguish frequency from intensity.",
    "misconception": "More photons need not increase maximum energy per emitted electron.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "frontier-faraday-induction",
    "title": "Faraday induction and changing magnetic flux",
    "level": "Research",
    "body": "Faraday's law relates induced electromotive force around a closed path to the rate of change of magnetic flux. For a fixed orientation convention and N equivalent turns, emf=−N dΦ/dt. Flux depends on the field through the chosen surface, including its area and orientation. The negative sign expresses Lenz's law: the induced tendency opposes the change in flux rather than necessarily opposing the magnetic field itself. A constant nonzero flux yields zero induced emf in this formula. A circuit and material model are needed to predict current or heating.\n\nWorked example: One stipulated turn with flux increasing at 0.2 Wb/s has signed emf −0.2 V under the chosen orientation.\n\nCase analysis: A virtual loop experiences a rising magnetic flux. What does the negative sign represent? The induced orientation opposes the specified change in flux; reversing the convention reverses the signed representation consistently.",
    "example": "One stipulated turn with flux increasing at 0.2 Wb/s has signed emf −0.2 V under the chosen orientation.",
    "task": "Use N=2 and flux changing 0.1 to 0.4 Wb in three seconds. Calculate the average emf and repeat with constant flux. State what information is missing for inferring current.",
    "question": "What directly determines ideal emf for fixed turns?",
    "options": [
      "Rate of flux change",
      "Absolute flux alone",
      "Temperature alone"
    ],
    "answer": 0,
    "why": "The equation contains a time derivative of flux.",
    "objective": "Calculate symbolic emf and explain its orientation.",
    "misconception": "Strong constant flux need not produce emf.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "frontier-genetic-code-translation",
    "title": "Translation and the genetic code",
    "level": "Research",
    "body": "Translation uses RNA sequence information to assemble a polypeptide according to a genetic code. In the standard code a codon consists of three RNA nucleotides. Most codons specify amino acids, while stop codons normally signal termination. Transfer RNAs participate in matching codons to amino acids. Degeneracy means several codons can specify the same amino acid. A change in one nucleotide can be synonymous, alter an amino acid or affect termination depending on the reading frame. A codon table alone cannot predict the full biological consequences of a real variant.\n\nWorked example: GGU and GGC both specify glycine in the standard code; substituting one for the other retains that amino acid assignment.\n\nCase analysis: A fictional RNA segment changes between two glycine codons. Does its amino acid assignment necessarily change? No. Different codons can specify the same amino acid, although this does not establish identical expression or every other biological property.",
    "example": "GGU and GGC both specify glycine in the standard code; substituting one for the other retains that amino acid assignment.",
    "task": "Read AUG GGU UAA using Met, Gly and stop assignments. Replace GGU with GGC and compare assignments. Explain why the table cannot establish expression level.",
    "question": "What does code degeneracy mean?",
    "options": [
      "Several codons can specify one amino acid",
      "One codon always specifies three amino acids",
      "All proteins are identical"
    ],
    "answer": 0,
    "why": "The assignment is many-to-one for some codons.",
    "objective": "Interpret a small codon table without inferring phenotype.",
    "misconception": "A synonymous substitution does not rule out every biological effect.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "frontier-competitive-inhibition",
    "title": "Competitive inhibition in an ideal enzyme-rate model",
    "level": "Research",
    "body": "In the classical reversible competitive-inhibition model an inhibitor competes with substrate for mutually exclusive binding. Under standard Michaelis–Menten assumptions, the initial rate is v=V_max[S]/(αK_m+[S]) with α=1+[I]/K_i. Apparent half-saturation concentration increases while limiting V_max remains unchanged as substrate concentration grows. A fitted curve does not by itself establish a unique molecular mechanism: competing explanations and measurement uncertainty remain relevant. The normalized calculations below are fictional numerical comparisons, not a procedure for conducting an enzyme experiment or a medical recommendation.\n\nWorked example: At [S]/K_m=1 the modeled rate fraction is 1/2 for α=1 and 1/3 for α=2. Both approach one at very large substrate ratios.\n\nCase analysis: A virtual enzyme response shifts its half-saturation point but retains its asymptotic maximum. Is this consistent with the stipulated model? Yes, but other evidence is necessary to identify a real inhibition mechanism; a matching response shape is not proof.",
    "example": "At [S]/K_m=1 the modeled rate fraction is 1/2 for α=1 and 1/3 for α=2. Both approach one at very large substrate ratios.",
    "task": "Compute fractions at normalized substrate 1 and 4 for α=1. Repeat for α=2. Compare half-saturation and limiting values.",
    "question": "Which quantity changes in the ideal competitive model?",
    "options": [
      "Apparent half-saturation concentration",
      "V_max must double",
      "Substrate becomes zero"
    ],
    "answer": 0,
    "why": "The denominator contains αK_m while its asymptotic ratio is unchanged.",
    "objective": "Compare ideal enzyme-rate curves and their limits.",
    "misconception": "A curve fit is not proof of a biochemical mechanism.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "frontier-coriolis",
    "title": "Coriolis acceleration and rotating frames",
    "level": "Research",
    "body": "In a rotating reference frame the Coriolis acceleration is −2Ω×v, where Ω is frame angular velocity and v is relative velocity. It is perpendicular to v, so this term alone does not change speed through work. A local horizontal approximation for Earth's rotation uses f=2Ω sinφ, with latitude φ. Its sign differs across hemispheres and the magnitude vanishes at the equator in that approximation. Pressure gradients, friction and other processes also influence actual atmospheric or ocean motion, so the local parameter alone is insufficient for predicting real flow trajectories.\n\nWorked example: At latitude 30° the parameter f equals Ω; at −30° it equals −Ω and at the equator it is zero.\n\nCase analysis: A virtual rotating-frame model compares identical horizontal motion at different latitudes. Why can the modeled horizontal deflection differ? The local horizontal parameter depends on the sine of latitude, including its sign; the model omits other forces.",
    "example": "At latitude 30° the parameter f equals Ω; at −30° it equals −Ω and at the equator it is zero.",
    "task": "Calculate f/Ω at 0°,30°,90°. Repeat at −30° and compare signs. Identify two other influences on real geophysical flows.",
    "question": "What is the orientation of nonzero Coriolis acceleration relative to v?",
    "options": [
      "Perpendicular",
      "Parallel",
      "Always vertical"
    ],
    "answer": 0,
    "why": "The vector cross product is perpendicular to its operands.",
    "objective": "Interpret the rotation parameter and reference frame.",
    "misconception": "Coriolis alone does not determine actual flow direction or speed.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "frontier-pressure-scale-height",
    "title": "Atmospheric pressure and isothermal scale height",
    "level": "Research",
    "body": "Hydrostatic balance gives dP/dz=−ρg. For an ideal gas at constant absolute temperature T and molar mass M, density is MP/(RT). Substitution yields dP/dz=−P/H with H=RT/(Mg), assuming constant gravity. Integration gives P(z)=P₀ exp(−z/H). Scale height determines how quickly pressure declines, not a finite upper boundary. Real atmospheres vary in temperature, composition and motion, so the single exponential is a simplified reference profile rather than a local weather prediction. The pressure at a chosen height also depends on its reference value.\n\nWorked example: At one scale height pressure fraction is e⁻¹≈0.368; at two it is e⁻²≈0.135. Doubling H raises pressure fraction at a fixed positive altitude.\n\nCase analysis: A fictional planet has a warmer uniform atmosphere. Why does pressure decline more slowly in this model? At fixed gravity and molar mass, increasing absolute temperature increases scale height and reduces the magnitude of the exponent.",
    "example": "At one scale height pressure fraction is e⁻¹≈0.368; at two it is e⁻²≈0.135. Doubling H raises pressure fraction at a fixed positive altitude.",
    "task": "Compute pressure fractions at 0,H,2H. Compare a fixed altitude when H doubles. Explain why temperature varying with height alters the model.",
    "question": "How does H change when T doubles at fixed M and g?",
    "options": [
      "Doubles",
      "Halves",
      "Stays fixed"
    ],
    "answer": 0,
    "why": "Scale height is directly proportional to absolute temperature.",
    "objective": "Derive and interpret the hydrostatic exponential.",
    "misconception": "A scale height is not the physical top of an atmosphere.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "frontier-monopsony",
    "title": "Monopsony and upward-sloping factor supply",
    "level": "Research",
    "body": "A simple monopsony model describes a single buyer facing upward-sloping supply. If every unit is purchased at uniform price w(q)=a+bq, total expenditure is aq+bq² and marginal expenditure is a+2bq. With constant marginal benefit v>a, the interior modeled quantity is (v−a)/(2b). A competitive benchmark instead equates price with marginal benefit, yielding (v−a)/b. Actual labor and factor markets depend on institutions, bargaining, mobility and constraints, so these equations are theoretical comparisons and do not establish a real wage-setting recommendation or employer's market power.\n\nWorked example: For supply w=4+q and benefit v=12, modeled buyer quantity is four and price eight; the competitive benchmark is quantity eight and price twelve.\n\nCase analysis: A fictional buyer raises its uniform price to obtain an additional unit. Why can marginal expenditure exceed the new price? The higher price applies to earlier units too, so the expenditure change includes both the added unit and higher previous payments.",
    "example": "For supply w=4+q and benefit v=12, modeled buyer quantity is four and price eight; the competitive benchmark is quantity eight and price twelve.",
    "task": "Use w=6+2q and v=18. Find the modeled buyer quantity and price. Compare the competitive benchmark and identify omitted institutional factors.",
    "question": "What equals marginal benefit at the interior optimum?",
    "options": [
      "Marginal expenditure",
      "Always supply price",
      "Total expenditure"
    ],
    "answer": 0,
    "why": "The marginal decision compares additional benefit and additional expenditure.",
    "objective": "Derive marginal expenditure and distinguish it from price.",
    "misconception": "A benchmark does not identify real labor-market conditions.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "frontier-lorenz-curve",
    "title": "Lorenz curves and the Gini coefficient",
    "level": "Research",
    "body": "A Lorenz curve describes a distribution of nonnegative quantities by ordering units from smallest to largest and plotting cumulative quantity share against cumulative population share. Perfect equality gives the diagonal. The Gini coefficient is twice the area between diagonal and Lorenz curve in the usual positive-total definition. For finite equally weighted observations it also equals the mean absolute pairwise difference divided by twice the mean. A single scalar cannot identify where in the distribution inequalities occur, whether total resources increased or whether an allocation is morally justified.\n\nWorked example: For fictional values 1 and 3, the mean absolute ordered-pair difference is one and mean value is two, giving Gini 1/4; values 2 and 2 give zero.\n\nCase analysis: Two fictional distributions have identical total resources but different individual shares. Can their inequality coefficients differ? Yes. Equal aggregate totals do not imply equal distributions, and the Lorenz curve depends on relative cumulative shares.",
    "example": "For fictional values 1 and 3, the mean absolute ordered-pair difference is one and mean value is two, giving Gini 1/4; values 2 and 2 give zero.",
    "task": "Sort 1,1,4 and compute cumulative shares. Draw the piecewise linear Lorenz curve. Compare with 2,2,2 and explain what is omitted.",
    "question": "What does a Lorenz curve plot?",
    "options": [
      "Cumulative quantity share against ordered population share",
      "Prices over time",
      "Only extremes"
    ],
    "answer": 0,
    "why": "It tracks accumulated shares across ordered units.",
    "objective": "Construct a Lorenz curve and interpret its limitations.",
    "misconception": "Inequality arithmetic alone does not establish fairness.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "frontier-intention-to-treat",
    "title": "Intention-to-treat analysis and assignment effects",
    "level": "Research",
    "body": "Intention-to-treat analysis groups participants according to original randomized assignment rather than actual post-assignment behavior. Under suitable design and outcome assumptions it estimates effects of assignment and preserves the comparison created by randomization. Restricting analysis to adherent participants may introduce selection because adherence can relate to outcomes. Assignment effects are not automatically effects of receiving an intervention. Missing outcomes, interference and protocol departures still require explicit treatment. A study should define its estimand before analysis and report the actual extent of nonadherence rather than treating a named procedure as proof of validity.\n\nWorked example: In a fictional interface study someone assigned A who uses B remains in group A for an assignment-based contrast; an as-used analysis places them in B.\n\nCase analysis: A fictional randomized study has some participants switch interfaces. Why might assignment and as-used estimates differ? Switching may depend on characteristics associated with outcomes, changing the meaning of the comparison beyond the original randomized allocation.",
    "example": "In a fictional interface study someone assigned A who uses B remains in group A for an assignment-based contrast; an as-used analysis places them in B.",
    "task": "Define hypothetical assignment and receipt estimands. Explain where a switcher enters each descriptive comparison. Identify evidence needed for causal interpretation of receipt.",
    "question": "How does intention-to-treat group participants?",
    "options": [
      "Original assignment",
      "Final choice only",
      "Whether outcomes improve"
    ],
    "answer": 0,
    "why": "Grouping follows randomized allocation.",
    "objective": "Distinguish assignment effects from receipt effects.",
    "misconception": "Original grouping does not resolve missing outcomes.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "frontier-equivalence-testing",
    "title": "Equivalence testing and meaningful effect margins",
    "level": "Research",
    "body": "Failing to reject a conventional zero-difference null does not establish practical equivalence. Equivalence analysis defines a scientifically justified margin δ and asks whether an effect lies between −δ and δ. For a standard two one-sided tests procedure at level α, equivalence is concluded when the corresponding 100(1−2α)% two-sided confidence interval lies entirely inside the prespecified range, under appropriate assumptions. The margin must be defended before results are inspected. Both the measurement scale and the consequences of meaningful differences matter when choosing it.\n\nWorked example: With margin ±2, a suitable 90% interval [−0.8,1.5] supports equivalence by containment; [−3,1] does not despite containing zero.\n\nCase analysis: A fictional comparison gives a broad interval crossing zero and an equivalence margin. Does it support equivalence by the stated criterion? No. The interval is not wholly inside the prespecified range, so insufficient precision can prevent an equivalence conclusion.",
    "example": "With margin ±2, a suitable 90% interval [−0.8,1.5] supports equivalence by containment; [−3,1] does not despite containing zero.",
    "task": "Use margin ±3 and intervals [−2,2], [−4,1], [0.5,2.5]. Classify each using strict containment. Explain why margin choice needs scientific justification.",
    "question": "Does a nonsignificant conventional difference test establish equivalence?",
    "options": [
      "No",
      "Always yes",
      "Only for positive estimates"
    ],
    "answer": 0,
    "why": "Failure to reject a zero effect may simply reflect imprecision.",
    "objective": "Distinguish evidence of equivalence from absence of evidence of difference.",
    "misconception": "Nonsignificance is not proof of equivalence.",
    "review": "original; independent review pending"
  }
],names={
  "reason": "Formal proof and logical operators",
  "systems": "Dynamic reachability and coupled processes",
  "quant": "Analytic and algebraic methods",
  "science": "Kinetics and electrochemical thermodynamics",
  "build": "Signals and process measurement",
  "human": "Political legitimacy and liberty",
  "compute": "Formal languages and prefix structures",
  "physical": "Quantum and electromagnetic principles",
  "bio": "Molecular biological mechanisms",
  "earth": "Atmospheric dynamics and rotating frames",
  "economics": "Market power and distribution",
  "research": "Study estimands and equivalence"
};LESSONS.push(...added);for(const d of globalThis.ORIGIN_ADVANCED_PATHS){const items=added.filter(l=>l.track===d.track);d.paths.push({id:d.track+'-disciplinary-frontier',title:names[d.track],lessons:items.map(({id,title,level})=>({id,title,level}))})}})();

/* Further original disciplinary frontier lessons. */
(()=>{const added=[
  {
    "track": "reason",
    "id": "frontier-proof-contradiction",
    "title": "Proof by contradiction and inconsistent assumptions",
    "level": "Research",
    "body": "A classical proof by contradiction establishes P by assuming its negation and deriving an inconsistency using accepted premises. A surprising outcome or a low estimated probability is not a contradiction. The inconsistent consequence must actually follow from the assumptions through valid deductions. For an implication P→Q one can assume P and ¬Q and show they cannot coexist. This method is especially useful for impossibility results because a hypothetical counterexample supplies a starting point for reasoning.\n\nWorked example: Suppose there is a largest positive integer N. Then N+1 is positive and larger than N, contradicting the assumed maximality. No largest positive integer exists.\n\nCase analysis: A fictional mathematician asserts that there is a smallest positive rational number. What construction would contradict the claim? Half of any positive rational is a smaller positive rational, violating the assumed minimality.",
    "example": "Suppose there is a largest positive integer N. Then N+1 is positive and larger than N, contradicting the assumed maximality. No largest positive integer exists.",
    "task": "Assume a smallest positive rational r. Construct r/2 and verify positivity and rationality. Identify the contradictory inequality.",
    "question": "What is necessary for a contradiction proof?",
    "options": [
      "An unexpected observation",
      "An inconsistency derived from the negated claim and premises",
      "A numerical approximation"
    ],
    "answer": 1,
    "why": "An inconsistency rules out the assumed negation in classical logic.",
    "objective": "Identify the negated assumption and derive a contradiction.",
    "misconception": "Unlikelihood is not logical inconsistency.",
    "review": "original; independent review pending"
  },
  {
    "track": "systems",
    "id": "frontier-phase-locking",
    "title": "Phase difference and ideal synchronization",
    "level": "Research",
    "body": "The equation dφ/dt=Δω−K sinφ represents the phase difference of two ideal coupled oscillatory processes, with positive K and stipulated frequency mismatch Δω. A constant phase difference requires sinφ=Δω/K, which has a real solution only when |Δω|≤K. At a solution with positive cosine, the derivative of the right-hand side is negative and sufficiently small perturbations tend to decay. At the limiting equality the linear stability test is inconclusive. A fixed phase offset is compatible with synchronization; it need not equal zero. The scalar model does not encompass all real coupled oscillators.\n\nWorked example: For Δω=1 and K=2, φ=π/6 is a fixed point with derivative −√3; φ=5π/6 has derivative +√3 and different local stability.\n\nCase analysis: A fictional pair of periodic signals maintains a fixed nonzero offset. Could their phases lock despite unequal natural frequencies? Yes, the modeled coupling can compensate for a small enough mismatch.",
    "example": "For Δω=1 and K=2, φ=π/6 is a fixed point with derivative −√3; φ=5π/6 has derivative +√3 and different local stability.",
    "task": "Set Δω=0.5,K=1. Find the two solutions on [0,π] and evaluate derivative signs. Increase Δω to 1.5 and explain why no fixed point remains.",
    "question": "What is required for a fixed phase in this model?",
    "options": [
      "|Δω|≤K",
      "K=0",
      "Δω must equal zero"
    ],
    "answer": 0,
    "why": "A real sine has magnitude at most one.",
    "objective": "Find locking conditions and compare local stability.",
    "misconception": "Synchronization does not require identical phases.",
    "review": "original; independent review pending"
  },
  {
    "track": "quant",
    "id": "frontier-generating-functions",
    "title": "Generating functions and coefficient extraction",
    "level": "Research",
    "body": "An ordinary generating function encodes a sequence aₙ as a formal series Σaₙzⁿ. Formal power series can be manipulated by coefficients without first claiming convergence for every numerical z. Multiplying two such series gives a coefficient at degree n equal to the sum of a_k b_(n−k) over k from zero to n. When coefficients count independently selectable objects with additive sizes, this convolution counts the combinations having a specified total size. Restrictions must be included in the factors rather than ignored. A finite polynomial provides an accessible way to verify the relationship by expanding each product term.\n\nWorked example: In (1+z+z²)(1+z), coefficient two at z² counts the exponent pairs (1,1) and (2,0), one choice from each factor.\n\nCase analysis: A fictional inventory counts choices from two categories by combined size. Why multiply their counting polynomials? Each coefficient adds the contributions of all allowable pairs whose sizes sum to its degree.",
    "example": "In (1+z+z²)(1+z), coefficient two at z² counts the exponent pairs (1,1) and (2,0), one choice from each factor.",
    "task": "Multiply (1+z+z²)(1+z²). Find the coefficient of z² and enumerate the choices. Remove the constant term from the first factor and recalculate.",
    "question": "What is the coefficient of z² in (1+z)³?",
    "options": [
      "3",
      "2",
      "8"
    ],
    "answer": 0,
    "why": "There are three ways to select two of three distinguishable objects.",
    "objective": "Use coefficient extraction to count additive combinations.",
    "misconception": "A formal series need not converge for every numerical argument.",
    "review": "original; independent review pending"
  },
  {
    "track": "science",
    "id": "frontier-activity-coefficients",
    "title": "Activities and nonideal solution models",
    "level": "Research",
    "body": "Equilibrium relations commonly use activities to account for effects of interactions on chemical potential. In a specified concentration-based standard-state convention, a_i=γ_i c_i/c°, with dimensionless activity coefficient γ_i and reference concentration c°. Under an appropriate ideal dilute limit the coefficient approaches one. In nonideal systems it may differ from one and depend on composition. Equal concentration does not necessarily imply equal activity. A single fitted coefficient cannot establish the underlying molecular mechanism, and comparisons across standard-state conventions require careful definitions. This exercise uses stipulated numerical quantities rather than actual chemical preparations or experiments.\n\nWorked example: For normalized concentration 0.2 and coefficient 0.8, activity is 0.16. With coefficient one the same concentration gives activity 0.2.\n\nCase analysis: A fictional solution table assigns different coefficients at equal normalized concentration. Must the chemical-potential terms coincide? No, their logarithmic activity contributions differ under the common standard-state convention.",
    "example": "For normalized concentration 0.2 and coefficient 0.8, activity is 0.16. With coefficient one the same concentration gives activity 0.2.",
    "task": "Compare γ=0.5 and 1.2 at c/c°=0.4. Calculate both activities and their ratio. Explain why one coefficient should not be extrapolated without evidence.",
    "question": "Why is the activity dimensionless?",
    "options": [
      "Concentration is divided by a reference concentration",
      "Concentration has no units in general",
      "The coefficient has temperature units"
    ],
    "answer": 0,
    "why": "Both the concentration ratio and coefficient are dimensionless.",
    "objective": "Calculate stipulated activities and interpret nonideality.",
    "misconception": "Equal concentrations need not have equal activities.",
    "review": "original; independent review pending"
  },
  {
    "track": "build",
    "id": "frontier-finite-element-approximation",
    "title": "Finite element interpolation and mesh approximation",
    "level": "Research",
    "body": "Finite element models approximate spatial fields on subregions of a domain with simpler basis functions. On a unit interval, linear shape functions N₁=1−x and N₂=x interpolate nodal values through u_h=N₁u₁+N₂u₂. Their sum equals one and they reproduce constant and linear fields exactly. A curved exact field need not agree with the interpolant between nodes. Subdividing the interval can improve approximation of smooth functions, but actual numerical solutions also depend on equations, boundary conditions and element selection. Matching values at selected nodes alone is therefore not a validation of a physical simulation or a design safety assessment.\n\nWorked example: For u=x², endpoint values zero and one give u_h=x. At x=0.5 the exact value is 0.25 and the interpolation is 0.5.\n\nCase analysis: A virtual mesh matches the exact field at its two endpoints. Is the approximation necessarily exact between nodes? No. A linear interpolant can differ from a curved function in the interior.",
    "example": "For u=x², endpoint values zero and one give u_h=x. At x=0.5 the exact value is 0.25 and the interpolation is 0.5.",
    "task": "Interpolate x² on [0,1]. Find the midpoint error. Insert a node at 0.5 and compare interpolation at 0.25.",
    "question": "What lets the two shape functions reproduce constant data?",
    "options": [
      "Their sum equals one",
      "Both always vanish",
      "Their derivatives coincide"
    ],
    "answer": 0,
    "why": "Equal nodal values factor out of the interpolation sum.",
    "objective": "Construct linear interpolation and calculate its error.",
    "misconception": "Mesh refinement alone does not validate a real engineering simulation.",
    "review": "original; independent review pending"
  },
  {
    "track": "human",
    "id": "frontier-existential-choice",
    "title": "Existential freedom, situation and responsibility",
    "level": "Research",
    "body": "Existentialist philosophy examines relationships between human existence, choice and meaning. In Sartre's account, persons are not simply defined by a predetermined essence that removes responsibility for their projects. Their choices occur within situations involving social conditions, bodily limits, commitments and circumstances not selected by them. Recognizing situated agency does not imply equal opportunity or unlimited power to produce outcomes. Other existential thinkers develop distinct accounts of embodiment, freedom and responsibility. A philosophical analysis should identify which choices actually remain available rather than treating material constraints as imaginary or assuming that a person's social role settles every question about their future.\n\nWorked example: A fictional graduate choosing between employment and further study faces financial constraints while still considering the reasons for each genuinely available option.\n\nCase analysis: A fictional learner faces several difficult options after a setback. Does recognizing constraints make deliberation meaningless? No. Available choices and reasons for undertaking them remain relevant.",
    "example": "A fictional graduate choosing between employment and further study faces financial constraints while still considering the reasons for each genuinely available option.",
    "task": "Identify the constraints in the fictional situation. List genuinely available choices. Distinguish responsibility for a choice from control of all consequences.",
    "question": "Which claim fits situated agency?",
    "options": [
      "Every outcome is controllable",
      "Choices occur within constraints without being reducible to labels",
      "Circumstances never matter"
    ],
    "answer": 1,
    "why": "Agency and constraints can coexist.",
    "objective": "Analyze situated choice without minimizing material constraints.",
    "misconception": "Existential freedom is not unlimited practical power.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "frontier-bellman-ford",
    "title": "Bellman–Ford relaxation and negative edge weights",
    "level": "Research",
    "body": "A directed weighted graph may have negative edges without a reachable negative-weight cycle. Bellman–Ford initializes the source distance to zero and others to infinity. It repeatedly relaxes each edge u→v with weight w by considering d[u]+w as a candidate distance to v. Without a reachable negative cycle, a shortest simple path has at most V−1 edges, making V−1 complete rounds sufficient. An additional successful relaxation from a reachable vertex signals a reachable negative cycle under the standard algorithm. A negative edge alone does not imply such a cycle. The ordinary edge-list implementation takes O(VE) time.\n\nWorked example: Edges S→A=4, S→B=5 and A→B=−2 give a best route to B of weight two through A.\n\nCase analysis: A fictional route graph includes a negative adjustment on a directed edge. Can an ordinary finite shortest path still exist? Yes, unless a reachable negative cycle can reduce the relevant path weight without bound.",
    "example": "Edges S→A=4, S→B=5 and A→B=−2 give a best route to B of weight two through A.",
    "task": "Trace relaxation for the given three edges. Verify the best route to B by enumeration. Add B→A=1 and calculate the resulting cycle weight.",
    "question": "Why perform a further relaxation round?",
    "options": [
      "Detect a reachable negative cycle",
      "Make all weights positive",
      "Remove direction"
    ],
    "answer": 0,
    "why": "Further reachable improvement indicates a negative cycle.",
    "objective": "Trace edge relaxation and distinguish negative edges from cycles.",
    "misconception": "A negative edge does not establish a negative cycle.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "frontier-carnot-bound",
    "title": "Carnot efficiency and thermodynamic temperature",
    "level": "Research",
    "body": "A reversible cyclic heat engine between reservoirs at absolute temperatures T_h>T_c>0 has Carnot efficiency η=1−T_c/T_h. Under standard thermodynamic assumptions this provides an upper bound for ordinary heat engines operating between those reservoirs. It does not guarantee that real machinery reaches the bound at finite power. Temperature ratios must use an absolute scale; Celsius numbers cannot directly replace kelvin values. Increasing the cold temperature at fixed hot temperature decreases the reversible limit. An efficiency alone cannot give output power, because the rate of energy supplied and the actual operating characteristics are additional information.\n\nWorked example: With reservoirs at 600 K and 300 K, reversible efficiency is 0.5; raising the cold reservoir to 400 K gives one third.\n\nCase analysis: A fictional engine model changes the cold temperature while retaining the hot temperature. What happens as the cold temperature increases? The reversible bound decreases because the cold-to-hot ratio increases.",
    "example": "With reservoirs at 600 K and 300 K, reversible efficiency is 0.5; raising the cold reservoir to 400 K gives one third.",
    "task": "Compute efficiency for hot 600 K and cold 300,400 K. Compare the reversible rejected-heat fractions. Explain why neither result gives output power.",
    "question": "Which temperature scale belongs in the Carnot ratio?",
    "options": [
      "Absolute temperature",
      "Unconverted Celsius",
      "Temperature differences alone"
    ],
    "answer": 0,
    "why": "The formula uses absolute thermodynamic temperature.",
    "objective": "Calculate a reversible bound and distinguish it from performance.",
    "misconception": "An upper bound is not measured engineering efficiency.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "frontier-ecological-succession",
    "title": "Ecological succession and changing communities",
    "level": "Research",
    "body": "Ecological succession describes changes in community composition after habitat creation or disturbance. Primary succession begins on newly available substrate with little developed soil; secondary succession occurs where some soil and biological legacies remain. These descriptions do not imply a universal inevitable progression to a fixed endpoint. Colonization, environmental filtering, competition, facilitation, chance and further disturbances may influence the trajectory. Comparing communities requires understanding their starting conditions and observation methods rather than assuming that elapsed time alone determines composition. Species richness is also distinct from species identity, so equal counts need not indicate equal community structure.\n\nWorked example: Two fictional plots disturbed on the same date may follow different trajectories if one retains soil and seeds while the other starts on bare substrate.\n\nCase analysis: A fictional survey compares habitats with different retained soil and seed sources. Does equal time since disturbance imply equal community composition? No. Different initial conditions and ecological processes can lead to different trajectories.",
    "example": "Two fictional plots disturbed on the same date may follow different trajectories if one retains soil and seeds while the other starts on bare substrate.",
    "task": "Describe the two hypothetical initial substrates. Identify two mechanisms influencing colonization. Explain why final richness alone cannot establish a causal trajectory.",
    "question": "Which distinction helps separate primary and secondary succession?",
    "options": [
      "Retained soil or biological legacies",
      "Number of observers",
      "All species are identical"
    ],
    "answer": 0,
    "why": "Their starting substrates and legacies differ.",
    "objective": "Compare succession trajectories without assuming a fixed endpoint.",
    "misconception": "Succession is not a guaranteed progression toward one universal community.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "frontier-stratigraphic-order",
    "title": "Stratigraphic superposition and relative geological time",
    "level": "Research",
    "body": "Superposition states that in an undisturbed deposited sequence, lower strata generally formed before higher strata. A cross-cutting feature is younger than the material it cuts in the relevant event sequence. These principles constrain relative order rather than numerical age. Folding, overturning, erosion, redeposition and deformation complicate inference. An uncut overlying layer does not by itself establish that the earlier event predated its deposition: an appropriate contact and structural interpretation are needed. Multiple histories may fit partial evidence, so a geological account should distinguish established order constraints from events that remain unplaced.\n\nWorked example: In an ideal horizontal stack A below B below C, deposition follows A,B,C. An intrusion cutting A and B postdates both but needs more evidence to place it relative to C.\n\nCase analysis: A fictional fault cuts two strata beneath an uncut upper layer. What would help establish that the top layer postdates faulting? A contact showing deposition after faulting, rather than merely an uncut layer above the fault's termination.",
    "example": "In an ideal horizontal stack A below B below C, deposition follows A,B,C. An intrusion cutting A and B postdates both but needs more evidence to place it relative to C.",
    "task": "Order A and B by undisturbed superposition. Place a fault cutting both after deposition. Identify evidence needed to order the uncut layer C relative to faulting.",
    "question": "What can a suitable cross-cutting relation establish?",
    "options": [
      "Relative event order",
      "Exact age automatically",
      "Composition of all strata"
    ],
    "answer": 0,
    "why": "The cut feature must exist when the cutting event occurs.",
    "objective": "Construct partial event orders and state their assumptions.",
    "misconception": "Relative order does not establish elapsed duration.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "frontier-real-interest-rate",
    "title": "Real and nominal rates under changing prices",
    "level": "Research",
    "body": "Nominal growth describes change in a monetary amount, whereas real growth adjusts that change for a specified price index. If nominal growth is i and price growth π, the exact purchasing-power factor is (1+i)/(1+π); the real rate equals that ratio minus one. Subtraction i−π approximates it when rates are small but can differ materially when rates are large. A price index represents a particular basket and need not match every household's consumption. Real changes must therefore identify the relevant index and interval. This lesson uses fictional arithmetic rather than recommendations about an investment or actual account.\n\nWorked example: With nominal growth 20% and price growth 10%, the exact real growth is 1.2/1.1−1≈9.09%, not the approximate ten percent.\n\nCase analysis: A fictional token balance grows while the basket price increases. Does its nominal growth establish its purchasing-power change? No. The price-index change must also be included.",
    "example": "With nominal growth 20% and price growth 10%, the exact real growth is 1.2/1.1−1≈9.09%, not the approximate ten percent.",
    "task": "Find real growth when nominal growth is 12% and prices rise 8%. Compare with the subtraction approximation. Explain how a different basket could give a different result.",
    "question": "Which expression gives the exact real growth factor?",
    "options": [
      "(1+i)/(1+π)",
      "1+i+π",
      "i/π"
    ],
    "answer": 0,
    "why": "Money growth is divided by the price-level growth factor.",
    "objective": "Compute real changes under a specified index.",
    "misconception": "Subtracting price growth is an approximation.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "frontier-direct-standardization",
    "title": "Direct standardization and composition-adjusted comparisons",
    "level": "Research",
    "body": "Direct standardization combines stratum-specific rates using common reference weights to compare populations under the same specified composition. For two strata, the standardized rate is w₁r₁+w₂r₂, with nonnegative weights summing to one. A crude rate instead uses the population's actual composition. Standardized comparisons depend on the chosen reference distribution and strata; they do not automatically establish a causal effect or eliminate all confounding. Reporting the reference weights and stratum-specific rates makes the calculation reproducible. Changing the weights can change the standardized contrast even when the underlying rates are unchanged.\n\nWorked example: Fictional rates A=(0.1,0.4) and B=(0.2,0.3) give 0.25 each with equal weights. Their crude rates may differ if actual stratum proportions differ.\n\nCase analysis: A fictional survey compares groups with different age compositions. Could their crude difference reflect composition rather than within-stratum rates alone? Yes. Common weights help isolate the chosen composition adjustment.",
    "example": "Fictional rates A=(0.1,0.4) and B=(0.2,0.3) give 0.25 each with equal weights. Their crude rates may differ if actual stratum proportions differ.",
    "task": "Use A rates 0.1,0.5 and B rates 0.2,0.4. Calculate standardized rates using equal weights. Repeat with weights 0.75,0.25 and compare.",
    "question": "Why use the same reference weights?",
    "options": [
      "Compare under common composition",
      "Force equality",
      "Eliminate all uncertainty"
    ],
    "answer": 0,
    "why": "Common weights hold represented composition fixed.",
    "objective": "Calculate standardized rates and interpret their limits.",
    "misconception": "Standardized and crude rates are different quantities.",
    "review": "original; independent review pending"
  }
],titles={
  "reason": "Proof strategies and impossibility",
  "systems": "Coupling and phase dynamics",
  "quant": "Combinatorial algebra",
  "science": "Nonideal solution thermodynamics",
  "build": "Numerical field approximations",
  "human": "Existence and agency",
  "compute": "Weighted graph verification",
  "physical": "Thermodynamic bounds",
  "bio": "Community change and ecological history",
  "earth": "Relative geological event ordering",
  "economics": "Price-level adjustment",
  "research": "Composition-adjusted inference"
};LESSONS.push(...added);for(const d of globalThis.ORIGIN_ADVANCED_PATHS){const items=added.filter(l=>l.track===d.track);d.paths.push({id:d.track+'-frontier-completion',title:titles[d.track],lessons:items.map(({id,title,level})=>({id,title,level}))})}})();

/* Original applied reasoning lessons; independent review pending. */
(()=>{const added=[
  {
    "track": "reason",
    "id": "applied-case-exhaustion",
    "title": "Proof by exhaustive cases",
    "level": "Research",
    "body": "To prove a universal statement by cases, partition the allowed inputs into cases that together cover every possibility. Establish the desired conclusion separately under each case assumption. Cases can overlap without invalidating the proof, but gaps invalidate its claim to completeness. Parity is exhaustive for integers since division by two always leaves remainder zero or one. Considering only positive and negative real inputs, by contrast, overlooks zero. The method can prove a claim about infinitely many inputs without examining each separately, provided the argument in every case is general.\n\nWorked example: For integer n, n(n+1) is even: if n is even its first factor is even; otherwise the second factor is even.\n\nCase analysis: A fictional proof editor reads an argument covering only positive and negative numbers. Has every real number been covered? No. Zero remains unexamined; its omission leaves the universal conclusion unproved.",
    "example": "For integer n, n(n+1) is even: if n is even its first factor is even; otherwise the second factor is even.",
    "task": "Show the two parity cases for n(n+1). Explain why the cases cover all integers. Prove n²+n+2 is even using the earlier result.",
    "question": "What must the cases do?",
    "options": [
      "Cover every permissible input",
      "Have equal sizes",
      "Use different conclusions"
    ],
    "answer": 0,
    "why": "Every possible input must belong to at least one proven case.",
    "objective": "Show the two parity cases for n(n+1). Prove n²+n+2 is even using the earlier result.",
    "misconception": "Representative examples cannot replace exhaustive reasoning.",
    "review": "original; independent review pending"
  },
  {
    "track": "systems",
    "id": "applied-flow-cut",
    "title": "Flow networks and cut constraints",
    "level": "Research",
    "body": "A directed flow network specifies a nonnegative capacity for each edge and requires conservation at intermediate vertices. A source supplies flow and a sink receives it. A cut partitions vertices into a source side and a sink side. Because net throughput across the cut equals the network flow value, the sum of forward crossing capacities is an upper bound. Backward flow cannot increase that bound. In a finite standard single-source single-sink network, the maximum-flow minimum-cut theorem states that the maximum feasible flow equals the capacity of a minimum cut.\n\nWorked example: Two edge-disjoint routes with bottlenecks three and two can carry five units, and cutting their bottleneck edges proves no greater total is possible.\n\nCase analysis: A simulated distribution network has only one outgoing source link of capacity four. Can downstream routes deliver six units continuously? No. The cut around the source limits all feasible throughput to four units.",
    "example": "Two edge-disjoint routes with bottlenecks three and two can carry five units, and cutting their bottleneck edges proves no greater total is possible.",
    "task": "Draw two disjoint routes with capacities 4,3 and 2,5. Find a cut of capacity five. Construct a flow of five units.",
    "question": "Which quantity bounds feasible flow?",
    "options": [
      "Any source-sink cut capacity",
      "The largest single edge",
      "Number of vertices"
    ],
    "answer": 0,
    "why": "Conservation equates net flow through any separating cut to the total flow, bounded by forward capacity.",
    "objective": "Draw two disjoint routes with capacities 4,3 and 2,5. Construct a flow of five units.",
    "misconception": "A network's largest edge need not equal its maximum flow.",
    "review": "original; independent review pending"
  },
  {
    "track": "quant",
    "id": "applied-roots-unity",
    "title": "Roots of unity and equally spaced phases",
    "level": "Research",
    "body": "The nth roots of unity are complex numbers whose nth power is one, for a positive integer n. In polar form, multiplication multiplies moduli and adds arguments. Every such root must therefore have modulus one and argument θ satisfying nθ equal to an integer multiple of 2π. The n distinct solutions have angles 2πk/n for integers k from zero through n−1. They form a regular polygon on the unit circle. Multiplying by the root of smallest positive argument cycles around that polygon, returning to the initial point after n steps.\n\nWorked example: The fourth roots are 1, i, −1 and −i; each has fourth power one, and multiplication by i rotates them by ninety degrees.\n\nCase analysis: A fictional phase clock requires three equally spaced states. Would a ninety-degree increment close the three-state cycle? No. Three equal increments of one hundred and twenty degrees complete the full rotation.",
    "example": "The fourth roots are 1, i, −1 and −i; each has fourth power one, and multiplication by i rotates them by ninety degrees.",
    "task": "Draw six equally spaced points on the unit circle. Raise the root at sixty degrees to its sixth power. Identify the real roots.",
    "question": "What is the angular spacing of six roots?",
    "options": [
      "30 degrees",
      "60 degrees",
      "120 degrees"
    ],
    "answer": 1,
    "why": "Divide the full 360-degree circle by six to obtain sixty degrees.",
    "objective": "Draw six equally spaced points on the unit circle. Identify the real roots.",
    "misconception": "Angles are distinct modulo a full rotation.",
    "review": "original; independent review pending"
  },
  {
    "track": "science",
    "id": "applied-partial-pressures",
    "title": "Ideal gas mixtures and partial pressure",
    "level": "Research",
    "body": "For an ideal gas mixture the pressure contribution from species i equals nᵢRT/V, where nᵢ is its amount, T is absolute temperature, and V is the shared volume. Summing the contributions gives total pressure P, so partial pressure also equals xᵢP where xᵢ is mole fraction. The model neglects intermolecular interactions and is most appropriate for dilute gases away from condensation. Mole fraction generally differs from mass fraction because substances have different molar masses. Mixtures with the same total pressure can consequently have very different partial pressures and composition.\n\nWorked example: An ideal mixture of two moles nitrogen and one mole oxygen at ninety kilopascals has nitrogen and oxygen partial pressures of sixty and thirty kilopascals respectively.\n\nCase analysis: A virtual gas vessel doubles oxygen mole fraction while holding total pressure fixed. What happens to oxygen partial pressure? It doubles under the ideal model, because the pressure contribution is proportional to mole fraction.",
    "example": "An ideal mixture of two moles nitrogen and one mole oxygen at ninety kilopascals has nitrogen and oxygen partial pressures of sixty and thirty kilopascals respectively.",
    "task": "Find mole fractions for one mole helium and four moles argon. Calculate their partial pressures at 150 kPa. Verify their sum equals total pressure.",
    "question": "What is partial pressure at x=0.2 and P=100 kPa?",
    "options": [
      "5 kPa",
      "20 kPa",
      "80 kPa"
    ],
    "answer": 1,
    "why": "The ideal partial pressure is mole fraction times total pressure, so 0.2 × 100 = 20 kPa.",
    "objective": "Find mole fractions for one mole helium and four moles argon. Verify their sum equals total pressure.",
    "misconception": "Mass fraction cannot replace mole fraction in Dalton's ideal law.",
    "review": "original; independent review pending"
  },
  {
    "track": "build",
    "id": "applied-forced-resonance",
    "title": "Forced oscillation and mechanical resonance",
    "level": "Research",
    "body": "A linear oscillator of mass m, stiffness k and viscous damping c obeys m x″+c x′+kx=F₀ cos(ωt). Its steady displacement amplitude equals F₀ divided by √((k−mω²)²+(cω)²). The undamped natural angular frequency is √(k/m). Near this frequency, inertial and restoring terms nearly cancel and lightly damped systems may respond strongly. Damping dissipates energy and limits response. The frequency of maximum displacement is not necessarily exactly the undamped natural frequency. The model assumes linear behavior and cannot by itself predict structural damage or nonlinear failure.\n\nWorked example: For m=1 kg, k=100 N/m, c=2 N·s/m and force amplitude four newtons, the response at ten radians per second is 4/20=0.2 m.\n\nCase analysis: A fictional instrument mount vibrates near its undamped natural frequency. Does greater damping leave the response unchanged? No. Increasing damping raises the denominator and reduces amplitude at that frequency.",
    "example": "For m=1 kg, k=100 N/m, c=2 N·s/m and force amplitude four newtons, the response at ten radians per second is 4/20=0.2 m.",
    "task": "Compute amplitude at ω=10 for c=2. Repeat for c=4 with the same force. Compare and identify model assumptions.",
    "question": "For m=1 and k=100, what is the undamped angular frequency?",
    "options": [
      "100 rad/s",
      "1 rad/s",
      "10 rad/s"
    ],
    "answer": 2,
    "why": "The angular frequency is √(100/1)=10 radians per second.",
    "objective": "Compute amplitude at ω=10 for c=2. Compare and identify model assumptions.",
    "misconception": "Peak displacement frequency and undamped natural frequency can differ.",
    "review": "original; independent review pending"
  },
  {
    "track": "human",
    "id": "applied-epistemic-injustice",
    "title": "Epistemic injustice and credibility",
    "level": "Research",
    "body": "Miranda Fricker distinguishes injustices that affect people in their capacity as knowers. Testimonial injustice occurs when identity prejudice produces an unfair credibility deficit. Hermeneutical injustice concerns structural disadvantages in making significant experiences intelligible through shared interpretive resources. Not every disagreement or inaccurate credibility judgment qualifies as testimonial injustice: identity prejudice is central to this account. Similarly a missing technical term is not necessarily a hermeneutical injustice. Responsible evaluation considers evidence, recognizes possible prejudice, and remains open to correction without abandoning legitimate standards of reliability or accepting unsupported claims automatically.\n\nWorked example: In a hypothetical workshop, two equally supported reports receive different credibility solely because of prejudice against one speaker's social identity; this illustrates testimonial injustice.\n\nCase analysis: A fictional committee rejects a sound observation because the observer belongs to a stereotyped group. Would equal evidential standards help address the problem? Yes, although wider institutional practices may also require examination.",
    "example": "In a hypothetical workshop, two equally supported reports receive different credibility solely because of prejudice against one speaker's social identity; this illustrates testimonial injustice.",
    "task": "Identify evidence and irrelevant identity assumptions in the case. Design an alternative evaluation procedure. Contrast ordinary disagreement with this injustice.",
    "question": "What distinguishes testimonial injustice?",
    "options": [
      "Any disagreement",
      "Identity-prejudicial credibility deficit",
      "Any technical mistake"
    ],
    "answer": 1,
    "why": "Fricker's account requires an unfair credibility deficit attributable to identity prejudice.",
    "objective": "Identify evidence and irrelevant identity assumptions in the case. Contrast ordinary disagreement with this injustice.",
    "misconception": "Fair credibility does not require accepting every assertion.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "applied-disjoint-set",
    "title": "Disjoint-set structures and connectivity",
    "level": "Research",
    "body": "A disjoint-set structure represents a collection of elements partitioned into nonoverlapping components. Initially each element can belong to its own singleton component. Find returns a representative of a component; union merges two components when their representatives differ. Tree implementations often use roots as representatives. Path compression redirects visited nodes toward their root without changing component membership. Union by rank or size restricts tree growth by attaching appropriate smaller trees to larger ones. Together these techniques yield very small amortized operation costs. Standard union-find supports incremental connectivity but not arbitrary component splitting.\n\nWorked example: Beginning with four singletons A, B, C and D, union(A,B) followed by union(B,C) creates components {A,B,C} and {D}, with A and C sharing a representative.\n\nCase analysis: A virtual connectivity checker inserts links into an undirected graph. Can equal representatives establish connectivity after these insertions? Yes, in this insertion-only model equal representatives denote the same connected component.",
    "example": "Beginning with four singletons A, B, C and D, union(A,B) followed by union(B,C) creates components {A,B,C} and {D}, with A and C sharing a representative.",
    "task": "Draw four singleton trees. Trace A-B, C-D and then B-C unions. Check whether A and D share a root.",
    "question": "Which operation merges components?",
    "options": [
      "Find",
      "Union",
      "Path compression alone"
    ],
    "answer": 1,
    "why": "Union merges distinct sets; find and compression do not merge them.",
    "objective": "Draw four singleton trees. Check whether A and D share a root.",
    "misconception": "Representatives can change without losing component membership.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "applied-torque-equilibrium",
    "title": "Torque, moment arms and rotational equilibrium",
    "level": "Research",
    "body": "Torque about a chosen point is the vector cross product of displacement from that point to the force application point and the force. Its magnitude is rF sin θ, or force multiplied by the perpendicular moment arm. Planar problems assign opposite signs to clockwise and counterclockwise moments. A stationary rigid body in static equilibrium requires both zero net force and zero net torque; torque balance alone does not guarantee force balance. Taking moments about a support can eliminate an unknown reaction whose line of action passes through that support. The ideal rigid-body model neglects deformation.\n\nWorked example: A downward twenty-newton force 0.3 metres right of a pivot gives clockwise torque six newton metres. Ten newtons 0.6 metres left produces equal counterclockwise torque.\n\nCase analysis: A virtual balanced beam has unequal weights on opposite sides. Must the force magnitudes be equal? No. Opposing moments can balance unequal forces if their perpendicular moment arms differ appropriately.",
    "example": "A downward twenty-newton force 0.3 metres right of a pivot gives clockwise torque six newton metres. Ten newtons 0.6 metres left produces equal counterclockwise torque.",
    "task": "Calculate the two moments in the example. Find the upward support force neglecting beam weight. Explain why torque balance alone is insufficient.",
    "question": "What is the moment of a perpendicular 15 N force at 0.4 m?",
    "options": [
      "37.5 N·m",
      "6 N·m",
      "15.4 N·m"
    ],
    "answer": 1,
    "why": "A perpendicular moment is force times distance, 15 × 0.4 = 6 N·m.",
    "objective": "Calculate the two moments in the example. Explain why torque balance alone is insufficient.",
    "misconception": "The moment arm is perpendicular to the force's line of action.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "applied-allometric-scaling",
    "title": "Allometric scaling and biological proportions",
    "level": "Research",
    "body": "Allometry describes how a biological characteristic changes with another, commonly using a power relationship Y=aMᵇ. Logarithms transform this into a linear relationship log Y=log a+b log M when the model is appropriate. Under geometric similarity, length scales with the cube root of volume and surface area with the two-thirds power of volume. Constant density then gives a two-thirds surface-area exponent relative to mass. Actual organisms can change body shape, composition and behavior as size changes, so empirical exponents need not match geometric predictions. A fitted exponent is descriptive and cannot establish a mechanism alone.\n\nWorked example: Under geometric similarity an eightfold increase in mass doubles linear dimensions and quadruples surface area, cutting surface area per unit mass in half.\n\nCase analysis: A simulated collection compares geometrically similar organisms of differing sizes. Does the larger organism automatically have the same area per unit mass? No. Under the stated geometric and density assumptions, this ratio decreases with size.",
    "example": "Under geometric similarity an eightfold increase in mass doubles linear dimensions and quadruples surface area, cutting surface area per unit mass in half.",
    "task": "Draw cubes with sides one and two. Calculate their surface areas and volumes. Compare the ratios.",
    "question": "An eightfold volume increase produces what area factor?",
    "options": [
      "Eight",
      "Two",
      "Four"
    ],
    "answer": 2,
    "why": "A factor of eight in volume doubles lengths, so area grows by four.",
    "objective": "Draw cubes with sides one and two. Compare the ratios.",
    "misconception": "Empirical biological scaling is not automatically a universal mechanism.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "applied-critical-refraction",
    "title": "Critical refraction and layered seismic models",
    "level": "Research",
    "body": "In an ideal two-layer seismic model, Snell's law gives sin θ₁/v₁=sin θ₂/v₂ for a wave crossing a planar interface. Angles are measured from the normal. If the lower layer is faster, the refracted angle increases. The critical incident angle occurs when the refracted angle reaches ninety degrees, giving sin θc=v₁/v₂. Under suitable conditions a critically refracted head wave travels along the interface and returns energy toward the surface. Its arrival times can constrain layer velocities and depths. Interpretation must consider noise, geometry and alternative subsurface structures rather than treating the simplest model as unique.\n\nWorked example: With upper and lower velocities two and four kilometres per second respectively, the critical angle has sine one half and therefore equals thirty degrees.\n\nCase analysis: A hypothetical survey diagram labels an angle relative to the horizontal interface. Is that the standard angle for Snell's law? No. Measure the incident angle from the normal, perpendicular to the interface.",
    "example": "With upper and lower velocities two and four kilometres per second respectively, the critical angle has sine one half and therefore equals thirty degrees.",
    "task": "Draw an interface with its normal. Calculate the example's critical angle. Explain why a faster lower layer is required here.",
    "question": "What is the critical angle for velocities two and four?",
    "options": [
      "60 degrees",
      "30 degrees",
      "90 degrees"
    ],
    "answer": 1,
    "why": "The angle is arcsin(2/4), which equals thirty degrees.",
    "objective": "Draw an interface with its normal. Explain why a faster lower layer is required here.",
    "misconception": "A layered model is not a unique reconstruction of the subsurface.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "applied-segmented-pricing",
    "title": "Market segmentation and third-degree price discrimination",
    "level": "Research",
    "body": "Third-degree price discrimination involves charging different prices to identifiable customer groups for the same product when resale or arbitrage is limited. A seller with market power and common constant marginal cost can maximize profit under standard interior conditions by setting marginal revenue equal to marginal cost in each separated market. Different demand sensitivities may sustain different prices. Segmentation costs, substitution, fairness and applicable rules complicate the model. Price differences that merely reflect different costs are not necessarily discrimination in the economic sense. Welfare effects depend on total output, distribution and the chosen comparison benchmark.\n\nWorked example: For fictional inverse demands P₁=20−Q₁ and P₂=14−Q₂ and marginal cost four, interior quantities are eight and five, giving prices twelve and nine.\n\nCase analysis: A virtual seller cannot prevent high-price customers buying through the cheaper segment. Can the seller assume markets remain separate? No. Arbitrage can undermine the pricing arrangement and invalidate the separated-market model.",
    "example": "For fictional inverse demands P₁=20−Q₁ and P₂=14−Q₂ and marginal cost four, interior quantities are eight and five, giving prices twelve and nine.",
    "task": "Derive both marginal revenue expressions. Set each equal to marginal cost and solve. Calculate both prices.",
    "question": "What condition holds at each interior optimum?",
    "options": [
      "Price equals fixed cost",
      "Marginal revenue equals marginal cost",
      "Quantities must be equal"
    ],
    "answer": 1,
    "why": "At an interior profit maximum, the marginal contribution from another unit in each market is zero: marginal revenue equals marginal cost.",
    "objective": "Derive both marginal revenue expressions. Calculate both prices.",
    "misconception": "Different prices alone do not show whether total welfare rises.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "applied-regression-discontinuity",
    "title": "Regression discontinuity and local causal inference",
    "level": "Research",
    "body": "A sharp regression discontinuity design assigns treatment according to whether a running variable crosses a known threshold. Researchers estimate the discontinuity in the conditional mean outcome by comparing fitted trends immediately below and above that threshold. If potential outcome means would otherwise vary continuously there and treatment assignment changes sharply, the jump identifies a local causal effect under the model. Sorting near the threshold, simultaneous policy changes and inappropriate extrapolation threaten interpretation. Researchers should inspect assignment rules, report bandwidth and functional form choices, and examine sensitivity rather than treating a visible discontinuity as automatic proof of causation.\n\nWorked example: In a fictional program, applicants scoring at least fifty receive a service. Fitted local limits of sixty-two below and sixty-seven above give an estimated discontinuity of five units.\n\nCase analysis: A hypothetical eligibility administrator selectively revises scores around the cutoff. Is a visible outcome jump automatically causal? No. Manipulation can undermine continuity and comparability near the cutoff.",
    "example": "In a fictional program, applicants scoring at least fifty receive a service. Fitted local limits of sixty-two below and sixty-seven above give an estimated discontinuity of five units.",
    "task": "Define the running variable and assignment rule. Compute the fitted discontinuity. Describe two threats to continuity.",
    "question": "Where is the effect identified under standard assumptions?",
    "options": [
      "Across all applicants",
      "At the cutoff",
      "Only at the highest score"
    ],
    "answer": 1,
    "why": "The continuity argument identifies the contrast locally at the threshold.",
    "objective": "Define the running variable and assignment rule. Describe two threats to continuity.",
    "misconception": "A local estimate need not generalize to applicants far from the threshold.",
    "review": "original; independent review pending"
  }
],titles={
  "reason": "Proof by exhaustive cases",
  "systems": "Flow networks and cut constraints",
  "quant": "Roots of unity and equally spaced phases",
  "science": "Ideal gas mixtures and partial pressure",
  "build": "Forced oscillation and mechanical resonance",
  "human": "Epistemic injustice and credibility",
  "compute": "Disjoint-set structures and connectivity",
  "physical": "Torque, moment arms and rotational equilibrium",
  "bio": "Allometric scaling and biological proportions",
  "earth": "Critical refraction and layered seismic models",
  "economics": "Market segmentation and third-degree price discrimination",
  "research": "Regression discontinuity and local causal inference"
};LESSONS.push(...added);for(const d of globalThis.ORIGIN_ADVANCED_PATHS){const items=added.filter(l=>l.track===d.track);d.paths.push({id:d.track+'-applied-reasoning',title:titles[d.track],lessons:items.map(({id,title,level})=>({id,title,level}))})}})();

/* Original model and argument lessons; independent review pending. */
(()=>{const added=[
  {
    "track": "reason",
    "id": "models-burden-of-proof",
    "title": "Burden of proof and asymmetric evidential obligations",
    "level": "Research",
    "body": "A burden of proof identifies who must supply adequate reasons for a claim under a specified decision procedure. It is not a rule that unsupported claims are necessarily false. Standards vary by purpose: a conjecture may deserve investigation before it deserves acceptance, and a costly irreversible intervention may require stronger evidence than a reversible trial. Distinguish the initial burden of supporting a claim from the burden of responding to relevant counterevidence. An argument from ignorance incorrectly treats the absence of proof against a claim as sufficient proof for it. Absence of evidence can nevertheless be informative when a reliable test would probably detect the proposed phenomenon.\n\nWorked example: If a validated detector catches ninety-nine percent of true positives, repeated negative results under suitable conditions can weaken a hypothesis; an untested detector supplies no such guarantee.\n\nCase analysis: A fictional review panel receives a claim that an undetected process explains all failures. Does failure to disprove the process establish that it exists? No. The claimant still needs positive support, or a prediction that distinguishes the proposed process from alternatives.",
    "example": "If a validated detector catches ninety-nine percent of true positives, repeated negative results under suitable conditions can weaken a hypothesis; an untested detector supplies no such guarantee.",
    "task": "State the claim and the relevant decision standard. Identify evidence that would discriminate two explanations. Explain how detector reliability changes negative evidence.",
    "question": "What does a failure to disprove a claim establish by itself?",
    "options": [
      "The claim is necessarily false",
      "The claim is necessarily true",
      "Neither truth nor falsity"
    ],
    "answer": 2,
    "why": "A failure to disprove a claim does not by itself prove either truth or falsity; the evidential value depends on the test's capacity to discriminate.",
    "objective": "State the claim and the relevant decision standard. Explain how detector reliability changes negative evidence.",
    "misconception": "A burden of proof is not an automatic verdict on truth.",
    "review": "original; independent review pending"
  },
  {
    "track": "systems",
    "id": "models-reliability-parallel",
    "title": "Series and parallel reliability under independence",
    "level": "Research",
    "body": "Reliability is the probability that a specified function succeeds over a stated time interval and operating environment. A series system succeeds only when all required components succeed. With independent component events, its reliability is the product of their success probabilities. A parallel redundant system that needs at least one working component fails only when every component fails; independence gives the product of failure probabilities. Redundancy can therefore improve reliability, but common-cause failures can defeat independence assumptions. Shared power, environmental exposure or common software may make supposedly separate components fail together. Component probabilities must refer to compatible missions and operating conditions.\n\nWorked example: Two independent components each with reliability 0.9 yield series reliability 0.81 and at-least-one parallel reliability 1−0.1²=0.99.\n\nCase analysis: A hypothetical archive uses two servers connected to one shared power supply. Can the independent parallel formula automatically predict their overall reliability? No. A shared power loss can disable both simultaneously, introducing a common failure cause.",
    "example": "Two independent components each with reliability 0.9 yield series reliability 0.81 and at-least-one parallel reliability 1−0.1²=0.99.",
    "task": "Draw the two system arrangements. Compute success probabilities for component reliabilities 0.8 and 0.9. Explain the effect of a common power failure.",
    "question": "What is the series reliability of two independent 0.8 components?",
    "options": [
      "0.64",
      "0.96",
      "1.6"
    ],
    "answer": 0,
    "why": "Both independent components must succeed, so multiply 0.8 by 0.8 to get 0.64.",
    "objective": "Draw the two system arrangements. Explain the effect of a common power failure.",
    "misconception": "Physical redundancy alone does not guarantee statistical independence.",
    "review": "original; independent review pending"
  },
  {
    "track": "quant",
    "id": "models-newton-root",
    "title": "Newton's method and local root approximation",
    "level": "Research",
    "body": "Newton's method solves an equation f(x)=0 by replacing the function near a current estimate with its tangent line. The tangent crosses the horizontal axis at x−f(x)/f′(x), provided the derivative is nonzero. Iterating this rule can converge rapidly near a simple root when the function is sufficiently smooth and the initial estimate is suitable. Convergence is not guaranteed from arbitrary starting points: iterates may diverge, enter a cycle or encounter a zero derivative. Residual size and change between successive iterates are useful diagnostic quantities, though neither guarantees accuracy without additional conditions. A bracketing method can provide a more conservative alternative.\n\nWorked example: For f(x)=x²−2 and initial x=1, Newton updates to 1.5, then 17/12≈1.4167, approaching the positive square root of two.\n\nCase analysis: A fictional solver begins the same square-root problem at x=0. Can it compute the first Newton step? No. The derivative 2x is zero at that point, so the update formula is undefined.",
    "example": "For f(x)=x²−2 and initial x=1, Newton updates to 1.5, then 17/12≈1.4167, approaching the positive square root of two.",
    "task": "Derive the tangent-line update. Compute two iterations starting at x=2. Calculate the absolute residual after each iteration.",
    "question": "What is the next Newton estimate from x=2 for f(x)=x²−2?",
    "options": [
      "1.5",
      "2.5",
      "1"
    ],
    "answer": 0,
    "why": "The tangent update is 2−(4−2)/4=1.5.",
    "objective": "Derive the tangent-line update. Calculate the absolute residual after each iteration.",
    "misconception": "Fast local convergence does not mean global convergence.",
    "review": "original; independent review pending"
  },
  {
    "track": "science",
    "id": "models-solubility-product",
    "title": "Solubility product and precipitation thresholds",
    "level": "Research",
    "body": "For an idealized sparingly soluble ionic solid at equilibrium, the solubility product is the product of dissolved ion activities raised to their stoichiometric powers. In dilute introductory models, concentrations approximate activities. The reaction quotient Q uses the same expression at the current state. If Q exceeds Ksp, precipitation is thermodynamically favored; if Q is smaller, dissolution is favored when solid is present. The equilibrium expression does not establish the rate of precipitation, and complex formation, pH and nonideal behavior can alter the dissolved concentrations. When mixing solutions, calculate concentrations after dilution before comparing the quotient with the equilibrium constant.\n\nWorked example: For a hypothetical 1:1 salt with Ksp=10⁻⁸, concentrations 10⁻³ M for each ion give Q≈10⁻⁶, above Ksp.\n\nCase analysis: A virtual chemistry model mixes equal volumes of two dilute ion solutions. Can the unmixed concentrations be substituted directly into Q? No. Mixing changes concentrations; compute the final volume and diluted values first.",
    "example": "For a hypothetical 1:1 salt with Ksp=10⁻⁸, concentrations 10⁻³ M for each ion give Q≈10⁻⁶, above Ksp.",
    "task": "Write the Ksp expression for a 1:1 salt. Calculate Q for final concentrations 10⁻⁴ M each. Compare Q with Ksp=10⁻⁸.",
    "question": "What does Q>Ksp indicate in the ideal model?",
    "options": [
      "Precipitation is favored",
      "Precipitation is impossible",
      "The reaction must be instantaneous"
    ],
    "answer": 0,
    "why": "When Q exceeds Ksp, reducing dissolved ion activities through precipitation moves the system toward equilibrium, subject to kinetics.",
    "objective": "Write the Ksp expression for a 1:1 salt. Compare Q with Ksp=10⁻⁸.",
    "misconception": "Thermodynamic favorability does not specify reaction speed.",
    "review": "original; independent review pending"
  },
  {
    "track": "build",
    "id": "models-wheatstone-bridge",
    "title": "Resistive bridge balance and differential sensing",
    "level": "Research",
    "body": "A resistive Wheatstone bridge contains two voltage-divider branches connected across a common supply. Label the upper and lower resistors of one branch R1 and R2, and those of the other R3 and R4. With an ideal high-impedance measuring device, the two midpoint voltages relative to the lower rail are V R2/(R1+R2) and V R4/(R3+R4). Their difference vanishes when R1/R2=R3/R4. A small change to a sensing resistor can create a measurable differential signal. Real bridge measurements may require accounting for temperature drift, supply variation, resistor tolerances and amplifier loading.\n\nWorked example: With a five-volt supply and four equal one-kilohm resistors, both midpoints sit at 2.5 V, so the ideal differential output is zero.\n\nCase analysis: A simulated bridge has an unknown resistor and three calibrated resistors. Must the supply voltage be known exactly to infer the unknown from perfect balance? No. In the ideal ratio model the common nonzero supply cancels from the balance condition.",
    "example": "With a five-volt supply and four equal one-kilohm resistors, both midpoints sit at 2.5 V, so the ideal differential output is zero.",
    "task": "Draw both divider branches and label the midpoint nodes. Calculate the midpoint voltages for R1=R2=R3=1 kΩ and R4=2 kΩ at 6 V. Subtract the second midpoint from the first.",
    "question": "What is the differential voltage of a perfectly balanced bridge?",
    "options": [
      "The full supply",
      "Zero",
      "Half the supply"
    ],
    "answer": 1,
    "why": "Equal midpoint voltages have zero difference.",
    "objective": "Draw both divider branches and label the midpoint nodes. Subtract the second midpoint from the first.",
    "misconception": "Bridge balance is a ratio condition, not a requirement that every resistor be equal.",
    "review": "original; independent review pending"
  },
  {
    "track": "human",
    "id": "models-care-ethics",
    "title": "Care ethics and relational moral responsibility",
    "level": "Research",
    "body": "Care ethics emphasizes the moral significance of relationships, dependency, responsiveness and concrete needs. Work associated with Carol Gilligan and Nel Noddings challenged approaches that treat impartial principles as the sole lens for moral reasoning. Care is not merely a pleasant emotion: it can require attentive understanding, competent action and responsibility for how support affects another person. A relational perspective can reveal needs obscured by formally equal treatment, while uncritical preference for one's own circle can entrench unfairness or unequal burdens. Different care ethicists offer different accounts; the framework does not require abandoning rights or general principles in every case.\n\nWorked example: A fictional classroom gives every learner identical written instructions, but one learner needs accessible material. Responsive support can promote meaningful participation rather than merely identical treatment.\n\nCase analysis: A hypothetical support team assumes that offering the same help to everyone is always sufficient. What might a care-oriented analysis add? It would examine actual needs, relationships and whether the proposed help is responsive rather than simply uniform.",
    "example": "A fictional classroom gives every learner identical written instructions, but one learner needs accessible material. Responsive support can promote meaningful participation rather than merely identical treatment.",
    "task": "Describe the needs and dependencies in the classroom case. Compare identical treatment with responsive assistance. Identify a fairness constraint on assistance.",
    "question": "Which consideration is central to care ethics?",
    "options": [
      "Ignoring all relationships",
      "Responsiveness to concrete needs and dependency",
      "Measuring morality only by income"
    ],
    "answer": 1,
    "why": "Care ethics foregrounds relational needs and responsibilities rather than ignoring dependency.",
    "objective": "Describe the needs and dependencies in the classroom case. Identify a fairness constraint on assistance.",
    "misconception": "Care ethics is not a license for unlimited favoritism.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "models-prefix-sums",
    "title": "Prefix sums and constant-time range queries",
    "level": "Research",
    "body": "A prefix sum array stores cumulative totals so repeated range-sum queries can reuse earlier computation. For a sequence indexed from zero, define P[0]=0 and P[k+1]=P[k]+a[k]. The inclusive sum from index l through r is then P[r+1]−P[l]. Building the prefix array takes linear time and extra linear storage; each valid range query takes constant time after preprocessing. The cancellation works for negative as well as positive numbers. A simple static prefix array is less suitable when elements change often, because an update may require revising many cumulative entries. Dynamic alternatives include Fenwick trees and segment trees.\n\nWorked example: For values [3,−1,4,2], the prefix array is [0,3,2,6,8]. The sum at indices one through two is P[3]−P[1]=3.\n\nCase analysis: A virtual analytics dashboard repeatedly totals different contiguous slices of one fixed data sequence. Must every query scan all requested elements? No. Precomputed cumulative sums permit two lookups and one subtraction for each range.",
    "example": "For values [3,−1,4,2], the prefix array is [0,3,2,6,8]. The sum at indices one through two is P[3]−P[1]=3.",
    "task": "Build the prefix array by hand. Evaluate ranges [0,2] and [2,3]. Verify both answers by direct addition.",
    "question": "What is the sum of indices 1 through 2 in [3,−1,4,2]?",
    "options": [
      "3",
      "6",
      "8"
    ],
    "answer": 0,
    "why": "P[3]−P[1]=6−3=3, which is also −1+4.",
    "objective": "Build the prefix array by hand. Verify both answers by direct addition.",
    "misconception": "For inclusive ranges use r+1, not r, with this prefix convention.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "models-bernoulli-energy",
    "title": "Bernoulli's equation and ideal fluid energy",
    "level": "Research",
    "body": "Along a streamline in steady, incompressible, inviscid flow without added mechanical energy, Bernoulli's equation relates static pressure p, kinetic energy per unit volume ρv²/2, and gravitational potential energy per unit volume ρgz. Their sum remains constant under these assumptions. At equal elevation, an increase in speed corresponds to a decrease in static pressure when the model applies. Continuity additionally gives Av constant for incompressible flow through a closed streamtube. Real systems can lose energy through friction or turbulence, and pumps may add energy. The equation must therefore be applied with attention to its assumptions and the locations being compared.\n\nWorked example: For water of density 1000 kg/m³ accelerating from 1 to 3 m/s at the same elevation, the ideal pressure decreases by 1000(9−1)/2=4000 Pa.\n\nCase analysis: A fictional horizontal pipe narrows while carrying steady ideal incompressible flow. Does the reduced cross-section require slower fluid speed? No. With constant volume flow rate, reducing cross-section increases the average speed.",
    "example": "For water of density 1000 kg/m³ accelerating from 1 to 3 m/s at the same elevation, the ideal pressure decreases by 1000(9−1)/2=4000 Pa.",
    "task": "Use continuity to find speed after halving pipe area. Calculate the corresponding ideal pressure change from 2 m/s. List two real effects omitted by the equation.",
    "question": "What is the ideal pressure decrease in the example?",
    "options": [
      "400 Pa",
      "4000 Pa",
      "8000 Pa"
    ],
    "answer": 1,
    "why": "The pressure decrease is ρ(3²−1²)/2=4000 Pa under the stated ideal assumptions.",
    "objective": "Use continuity to find speed after halving pipe area. List two real effects omitted by the equation.",
    "misconception": "Bernoulli's ideal equation is not an unrestricted law of real pipe losses.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "models-island-biogeography",
    "title": "Island biogeography and dynamic species richness",
    "level": "Research",
    "body": "The classic equilibrium theory of island biogeography models species richness through the balance of immigration and extinction rates. Immigration often declines as more of the regional species pool becomes established, while extinction can increase with the number of species present. Larger islands may support larger populations and lower extinction, while more isolated islands may receive fewer immigrants. An equilibrium richness occurs where immigration and extinction rates match, even though individual species may continue to turn over. The model is a conceptual baseline rather than a complete account: habitat diversity, dispersal ability, evolutionary history and disturbance can modify predictions.\n\nWorked example: For illustrative rates I(S)=12−0.3S and E(S)=0.1S species per year, the intersection is S=30, at which both rates are three per year.\n\nCase analysis: A fictional island has stable species richness across several years. Does that prove that no species arrived or disappeared? No. Immigration and extinction may balance while the identities of species change.",
    "example": "For illustrative rates I(S)=12−0.3S and E(S)=0.1S species per year, the intersection is S=30, at which both rates are three per year.",
    "task": "Set the illustrative immigration and extinction rates equal. Calculate richness and both rates. Explain why equilibrium permits turnover.",
    "question": "What characterizes equilibrium richness in this model?",
    "options": [
      "Both rates are necessarily zero",
      "Immigration equals extinction",
      "Every species is permanent"
    ],
    "answer": 1,
    "why": "Equal immigration and extinction rates produce zero net change in expected richness.",
    "objective": "Set the illustrative immigration and extinction rates equal. Explain why equilibrium permits turnover.",
    "misconception": "Stable species richness does not imply a static species composition.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "models-stream-power",
    "title": "Stream power and river energy expenditure",
    "level": "Research",
    "body": "Stream power expresses the rate at which flowing water loses gravitational potential energy along a channel. In a simplified steady-flow description, total stream power per unit channel length is Ω=ρgQS, where ρ is water density, g is gravitational acceleration, Q is discharge and S is energy slope. Dividing by representative channel width gives unit stream power per bed area. These quantities can help compare hydraulic energy available for sediment transport and channel adjustment, but erosion is not determined by stream power alone. Sediment size, bank resistance, vegetation, flow variability and bedrock strength may strongly alter outcomes.\n\nWorked example: For water density 1000 kg/m³, g=9.81 m/s², discharge 10 m³/s and slope 0.01, stream power is 981 W per metre of channel.\n\nCase analysis: A hypothetical river doubles discharge while its energy slope stays fixed. Does the model predict twice the stream power? Yes. With all other terms unchanged the formula is linear in discharge.",
    "example": "For water density 1000 kg/m³, g=9.81 m/s², discharge 10 m³/s and slope 0.01, stream power is 981 W per metre of channel.",
    "task": "Calculate stream power for the example. Repeat with half the energy slope. Divide the original value by a channel width of five metres.",
    "question": "What is stream power for Q=10 and S=0.01 using the stated constants?",
    "options": [
      "98.1 W/m",
      "981 W/m",
      "9810 W/m"
    ],
    "answer": 1,
    "why": "Multiplying 1000×9.81×10×0.01 gives 981 watts per metre.",
    "objective": "Calculate stream power for the example. Divide the original value by a channel width of five metres.",
    "misconception": "Higher stream power does not automatically establish a particular erosion rate.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "models-present-value-annuity",
    "title": "Present value of level payment streams",
    "level": "Research",
    "body": "Present value expresses future cash flows in today's units under an assumed discount rate. For a constant per-period rate r and end-of-period payments C, the value of n payments is the sum of C/(1+r)^t for t from one through n. When r is nonzero this geometric series equals C[1−(1+r)⁻ⁿ]/r. At a zero discount rate the value is simply nC. The calculation requires consistent time units, an explicit payment timing convention and an appropriate rate. Real uncertainty, inflation and changing rates can complicate interpretation; the arithmetic does not determine what discount rate is ethically or economically appropriate.\n\nWorked example: Two end-of-year payments of 110 units discounted at ten percent have present value 100+90.909≈190.91 units.\n\nCase analysis: A fictional project analyst values two identical payments, one now and one next year. Should both payments be discounted for one full year? No. The immediate payment already has present timing and receives no one-year discount.",
    "example": "Two end-of-year payments of 110 units discounted at ten percent have present value 100+90.909≈190.91 units.",
    "task": "Calculate each payment's individual present value. Add them and compare with the annuity expression. Recalculate at a zero rate.",
    "question": "What is the present value of two end-of-year payments of 110 at 10%?",
    "options": [
      "220",
      "190.91 approximately",
      "110"
    ],
    "answer": 1,
    "why": "The discounted payments are 110/1.1=100 and 110/1.21≈90.91.",
    "objective": "Calculate each payment's individual present value. Recalculate at a zero rate.",
    "misconception": "A level-payment formula depends on payment timing and discount-rate units.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "models-negative-controls",
    "title": "Negative controls and diagnostic bias checks",
    "level": "Research",
    "body": "A negative control is an exposure or outcome selected because a causal effect of interest should be absent under a specified scientific model, yet important sources of bias may still operate. An association involving the control can therefore reveal potential confounding, selection bias or measurement artifacts. Choosing controls requires subject-matter knowledge: an apparently irrelevant outcome may actually be affected through an overlooked pathway. A null control result cannot establish that all biases are absent, and a nonnull control does not by itself identify exactly which bias occurred. Researchers should document the rationale, predicted null relationship and the ways a control could fail.\n\nWorked example: In a fictional study of a new study aid, an association between future aid use and test scores recorded before the aid existed could indicate selection or shared causes, rather than a causal effect of later use on earlier scores.\n\nCase analysis: A hypothetical investigator observes no association with one proposed negative-control outcome. Does this prove the primary estimated effect is unbiased? No. The control may be insensitive to other bias mechanisms or estimated imprecisely.",
    "example": "In a fictional study of a new study aid, an association between future aid use and test scores recorded before the aid existed could indicate selection or shared causes, rather than a causal effect of later use on earlier scores.",
    "task": "Draw a causal timeline for the study-aid example. Explain why later aid use cannot cause earlier recorded scores. Propose one shared cause of both variables.",
    "question": "What does a negative-control association primarily provide?",
    "options": [
      "A diagnostic warning about possible bias",
      "Proof of one particular confounder",
      "Proof that treatment never works"
    ],
    "answer": 0,
    "why": "An unexpected control association may indicate bias, but it does not uniquely diagnose its cause.",
    "objective": "Draw a causal timeline for the study-aid example. Propose one shared cause of both variables.",
    "misconception": "A null negative control is not a universal certificate of causal validity.",
    "review": "original; independent review pending"
  }
],titles={
  "reason": "Burden of proof and asymmetric evidential obligations",
  "systems": "Series and parallel reliability under independence",
  "quant": "Newton's method and local root approximation",
  "science": "Solubility product and precipitation thresholds",
  "build": "Resistive bridge balance and differential sensing",
  "human": "Care ethics and relational moral responsibility",
  "compute": "Prefix sums and constant-time range queries",
  "physical": "Bernoulli's equation and ideal fluid energy",
  "bio": "Island biogeography and dynamic species richness",
  "earth": "Stream power and river energy expenditure",
  "economics": "Present value of level payment streams",
  "research": "Negative controls and diagnostic bias checks"
};LESSONS.push(...added);for(const d of globalThis.ORIGIN_ADVANCED_PATHS){const items=added.filter(l=>l.track===d.track);d.paths.push({id:d.track+'-models-argument',title:titles[d.track],lessons:items.map(({id,title,level})=>({id,title,level}))})}})();

/* Original constraints and evidence lessons; independent review pending. */
(()=>{const added=[
  {
    "track": "reason",
    "id": "constraints-analogical-inference",
    "title": "Analogical inference and relevant similarity",
    "level": "Research",
    "body": "An analogical argument projects a feature from a familiar source case to a target case because of relevant similarities. Its strength depends not on the raw number of shared features but on whether those features support the projected conclusion through an appropriate mechanism or relation. A single relevant difference can defeat an otherwise attractive analogy. Unlike deductive entailment, analogy generally supplies defeasible support rather than certainty. A useful evaluation identifies the source, the target, the proposed correspondence, and the differences that matter to the inference. Competing analogies can help reveal assumptions hidden by a particularly persuasive comparison.\n\nWorked example: A water network can illustrate electrical current conservation at a junction, but a water reservoir is not automatically a valid model of every electrical component.\n\nCase analysis: A fictional planner compares a school to a factory because both organize schedules and use buildings. Do those similarities alone establish that factory productivity measures are appropriate for assessing learning? No. The purposes, measurement conditions and mechanisms of learning must also be considered.",
    "example": "A water network can illustrate electrical current conservation at a junction, but a water reservoir is not automatically a valid model of every electrical component.",
    "task": "Identify the source and target in the school analogy. Name two relevant differences for evaluating learning. Propose a narrower analogy and state its scope.",
    "question": "Which similarity most strengthens an analogical argument?",
    "options": [
      "A similarity relevant to the projected mechanism",
      "Any visual resemblance",
      "An unrelated shared label"
    ],
    "answer": 0,
    "why": "Relevant similarities support the proposed projection; superficial resemblance need not.",
    "objective": "Identify the source and target in the school analogy. Propose a narrower analogy and state its scope.",
    "misconception": "Analogy can guide investigation without proving a conclusion.",
    "review": "original; independent review pending"
  },
  {
    "track": "systems",
    "id": "constraints-betweenness-centrality",
    "title": "Betweenness centrality and network mediation",
    "level": "Research",
    "body": "Betweenness centrality measures the extent to which a vertex lies on shortest paths between other vertices. For each pair of distinct endpoints excluding the focal vertex, count the fraction of their shortest paths that pass through it, then sum those fractions. A vertex connecting otherwise separated communities can have high betweenness even if it has relatively few incident edges. The measure depends on whether the network is directed, how edge lengths are defined and how unreachable pairs are handled. Normalization conventions also differ. High betweenness in an abstract shortest-path model does not by itself establish actual traffic, influence or vulnerability.\n\nWorked example: In the undirected path A—B—C—D, B lies on the unique shortest paths from A to C and A to D, giving unnormalized betweenness two with unordered pairs.\n\nCase analysis: A fictional communication network connects two clusters through one intermediary node. Could that node have high betweenness despite modest degree? Yes. It can mediate many shortest paths between clusters without having many direct neighbors.",
    "example": "In the undirected path A—B—C—D, B lies on the unique shortest paths from A to C and A to D, giving unnormalized betweenness two with unordered pairs.",
    "task": "Draw the four-vertex path. List shortest paths between endpoint pairs excluding B. Compute unnormalized betweenness for B and C.",
    "question": "What is counted in standard vertex betweenness?",
    "options": [
      "Incident edges only",
      "Fractions of shortest paths through the vertex",
      "All possible walks including repetitions"
    ],
    "answer": 1,
    "why": "The measure sums shortest-path fractions, not raw degree or unrestricted walks.",
    "objective": "Draw the four-vertex path. Compute unnormalized betweenness for B and C.",
    "misconception": "High centrality does not prove real messages follow shortest paths.",
    "review": "original; independent review pending"
  },
  {
    "track": "quant",
    "id": "constraints-trapezoidal-integration",
    "title": "Composite trapezoidal integration and discretization",
    "level": "Research",
    "body": "Numerical quadrature estimates a definite integral using sampled function values. The trapezoidal rule approximates the graph on each subinterval by a straight line, giving area equal to interval width times the mean of its endpoint heights. For n equal intervals of width h, the composite rule sums h times the interior values plus half-weighted endpoints. Refining the grid can improve the estimate for sufficiently smooth functions. For a twice continuously differentiable function, a bound on the second derivative provides a standard error bound proportional to h². This guarantee does not directly apply to arbitrary discontinuous or singular integrands.\n\nWorked example: For f(x)=x² on [0,2], two unit-width trapezoids give (0+1)/2+(1+4)/2=3, while the exact integral is 8/3.\n\nCase analysis: A virtual measurement station estimates cumulative output using readings at equally spaced times. Does doubling the number of intervals guarantee an exact integral for every function? No. It can reduce error under smoothness assumptions but cannot guarantee exactness for arbitrary functions.",
    "example": "For f(x)=x² on [0,2], two unit-width trapezoids give (0+1)/2+(1+4)/2=3, while the exact integral is 8/3.",
    "task": "Write the four-interval trapezoidal formula for the example. Evaluate it at x=0,0.5,1,1.5,2. Compare its absolute error with the two-interval result.",
    "question": "What is the two-interval trapezoidal estimate in the example?",
    "options": [
      "8/3",
      "3",
      "4"
    ],
    "answer": 1,
    "why": "The two trapezoid areas are 0.5 and 2.5, summing to three.",
    "objective": "Write the four-interval trapezoidal formula for the example. Compare its absolute error with the two-interval result.",
    "misconception": "Grid refinement is not a substitute for checking regularity and error.",
    "review": "original; independent review pending"
  },
  {
    "track": "science",
    "id": "constraints-acid-base-titration",
    "title": "Acid-base titration and equivalence accounting",
    "level": "Research",
    "body": "An acid-base titration uses a solution of known concentration to estimate the amount of an acid or base through a balanced neutralization reaction. At equivalence, the supplied titrant amount matches the stoichiometric requirement of the analyte. For a monoprotic acid and monovalent strong base reacting one to one, equality of reacting moles gives CaVa=CbVb. Other stoichiometries require the balanced equation rather than this special formula. The equivalence point is a chemical accounting condition, whereas an observed endpoint is an experimental indication that may differ slightly. Equivalence pH is not always seven; weak acid or base equilibria influence it.\n\nWorked example: Twenty millilitres of a fictional monoprotic acid require twenty-five millilitres of 0.10 mol/L base at equivalence, giving acid concentration 0.125 mol/L.\n\nCase analysis: A simulated titration of a weak monoprotic acid reaches its stoichiometric equivalence. Must the resulting solution have pH seven? No. Conjugate-base hydrolysis can make the equivalence solution basic in a weak-acid strong-base titration.",
    "example": "Twenty millilitres of a fictional monoprotic acid require twenty-five millilitres of 0.10 mol/L base at equivalence, giving acid concentration 0.125 mol/L.",
    "task": "Convert both example volumes to litres. Compute the delivered moles and analyte concentration. Explain the difference between equivalence and endpoint.",
    "question": "How many moles of base are delivered in 25 mL at 0.10 mol/L?",
    "options": [
      "0.025",
      "0.0025",
      "0.25"
    ],
    "answer": 1,
    "why": "Convert 25 mL to 0.025 L and multiply by 0.10 mol/L.",
    "objective": "Convert both example volumes to litres. Explain the difference between equivalence and endpoint.",
    "misconception": "A one-to-one concentration equation requires one-to-one stoichiometry.",
    "review": "original; independent review pending"
  },
  {
    "track": "build",
    "id": "constraints-gear-ratio",
    "title": "Gear ratios, speed and ideal torque transfer",
    "level": "Research",
    "body": "A pair of meshing external gears transmits rotational motion through contacting teeth. In a simple ideal gear pair, tooth counts N₁ and N₂ give the magnitude of output angular speed relative to input speed as N₁/N₂. The gears rotate in opposite directions. Under lossless steady power transfer, torque magnitude changes inversely with angular speed, so output torque scales by N₂/N₁. This model neglects friction, backlash, tooth deformation and limits of material strength. A gear reduction trades speed for torque rather than creating energy. Real efficiency, duty cycle and loading constraints matter when choosing a transmission.\n\nWorked example: A twenty-tooth input gear drives a sixty-tooth output gear at 900 input revolutions per minute. The output speed is 300 rpm and ideal output torque is three times input torque.\n\nCase analysis: A fictional mechanism uses a larger driven gear to obtain increased output torque. Does the gear pair also increase output power above input power? No. Ideal power is conserved and real losses reduce output power.",
    "example": "A twenty-tooth input gear drives a sixty-tooth output gear at 900 input revolutions per minute. The output speed is 300 rpm and ideal output torque is three times input torque.",
    "task": "Draw and label the two meshing gears. Calculate output torque for an input of 2 N·m. Check ideal input and output power using angular speed.",
    "question": "What is output speed for the example gear pair?",
    "options": [
      "2700 rpm",
      "900 rpm",
      "300 rpm"
    ],
    "answer": 2,
    "why": "The speed ratio is twenty divided by sixty, so 900/3=300 rpm.",
    "objective": "Draw and label the two meshing gears. Check ideal input and output power using angular speed.",
    "misconception": "A gear ratio changes torque and speed, not the available ideal power.",
    "review": "original; independent review pending"
  },
  {
    "track": "human",
    "id": "constraints-moral-particularism",
    "title": "Moral particularism and context-sensitive reasons",
    "level": "Research",
    "body": "Moral particularism challenges the view that competent moral judgment always consists in applying a fixed set of universal moral principles. In a prominent formulation associated with Jonathan Dancy, a consideration that counts in favor of an action in one context may count differently or cease to count in another. For example, keeping a confidence may normally favor silence, yet the surrounding circumstances can alter its moral significance. Particularists need not claim that every action is permissible or that moral reasons are arbitrary. Critics ask how reliable judgment, public accountability and consistent treatment can be maintained without sufficiently general principles.\n\nWorked example: In a fictional committee, disclosing a colleague's private remark might normally be wrong, but a credible serious danger changes the reasons that bear on disclosure.\n\nCase analysis: A hypothetical decision maker treats every promise as having exactly the same moral force regardless of circumstances. Would a particularist necessarily accept this approach? No. Particularism permits the relevance or weight of a consideration to depend on its surrounding context.",
    "example": "In a fictional committee, disclosing a colleague's private remark might normally be wrong, but a credible serious danger changes the reasons that bear on disclosure.",
    "task": "Identify the reasons for confidentiality in the fictional committee. Explain which facts could change their relevance. Compare a strict rule approach with context-sensitive judgment.",
    "question": "Which claim is characteristic of moral particularism?",
    "options": [
      "No moral reasons exist",
      "Context can change the contribution of a moral reason",
      "All moral choices are equally justified"
    ],
    "answer": 1,
    "why": "Particularism allows the moral significance of considerations to vary with context.",
    "objective": "Identify the reasons for confidentiality in the fictional committee. Compare a strict rule approach with context-sensitive judgment.",
    "misconception": "Context sensitivity is not equivalent to moral arbitrariness.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "constraints-fenwick-tree",
    "title": "Fenwick trees and dynamic prefix totals",
    "level": "Research",
    "body": "A Fenwick tree, also called a binary indexed tree, stores overlapping partial sums so prefix queries and point additions take logarithmic time. In a one-indexed implementation, lowbit(i)=i & −i gives the length of the interval represented by tree[i], ending at index i. A prefix query adds tree[i] and repeatedly subtracts lowbit(i) until reaching zero. A point addition updates tree[i] and advances by lowbit(i) until exceeding the array length. The structure uses linear storage and is particularly useful for dynamic cumulative frequencies and range sums. Indexing conventions matter because updating index zero in this implementation would never advance.\n\nWorked example: For an eight-element array, an addition at index three updates tree entries three, four and eight; a prefix query at seven reads seven, six and four.\n\nCase analysis: A virtual inventory counter receives frequent single-item quantity changes and asks for cumulative totals. Must it rebuild an ordinary prefix array after every update? Not if it uses a Fenwick tree: point additions and prefix queries both require logarithmically many steps.",
    "example": "For an eight-element array, an addition at index three updates tree entries three, four and eight; a prefix query at seven reads seven, six and four.",
    "task": "Write binary forms for indices three, four and seven. Trace a point addition at index five in a tree of length eight. Trace the prefix query at index six.",
    "question": "Which index follows three during a one-indexed point update?",
    "options": [
      "Two",
      "Four",
      "Six"
    ],
    "answer": 1,
    "why": "Lowbit(3)=1, so the update advances to index four.",
    "objective": "Write binary forms for indices three, four and seven. Trace the prefix query at index six.",
    "misconception": "The stated update loop requires positive one-based indices.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "constraints-parallel-axis",
    "title": "Parallel-axis theorem and rotational inertia",
    "level": "Research",
    "body": "Moment of inertia describes a rigid body's resistance to changes in angular velocity about a specified axis. For discrete masses it is the sum of each mass multiplied by squared perpendicular distance from the axis. The parallel-axis theorem relates inertia about an axis through the center of mass to inertia about a parallel axis a distance d away: I=Icm+Md², where M is total mass. It follows from expanding squared distances and using the vanishing first mass moment about the center of mass. The theorem requires parallel axes and does not directly compare axes with different orientations.\n\nWorked example: A uniform thin rod of mass 3 kg and length 2 m has central perpendicular inertia ML²/12=1 kg·m². The parallel perpendicular axis at its end gives 1+3×1²=4 kg·m².\n\nCase analysis: A fictional rotating rod is moved from a central pivot to an end pivot without changing its mass. Does its moment of inertia about the perpendicular pivot stay the same? No. Moving the parallel axis away from the center of mass adds Md².",
    "example": "A uniform thin rod of mass 3 kg and length 2 m has central perpendicular inertia ML²/12=1 kg·m². The parallel perpendicular axis at its end gives 1+3×1²=4 kg·m².",
    "task": "Calculate the rod's central inertia. Apply the theorem for an offset of half the rod length. Compare the angular acceleration under the same net torque.",
    "question": "What is end-pivot inertia in the example?",
    "options": [
      "1 kg·m²",
      "4 kg·m²",
      "3 kg·m²"
    ],
    "answer": 1,
    "why": "Add the central value one to the shift contribution three.",
    "objective": "Calculate the rod's central inertia. Compare the angular acceleration under the same net torque.",
    "misconception": "Moment of inertia depends on the chosen axis.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "constraints-gene-flow",
    "title": "Gene flow and changing allele frequencies",
    "level": "Research",
    "body": "Gene flow occurs when genetic variants move between populations through successful migration and reproduction or through other genetic exchange mechanisms. A simple migration model assumes that a fraction m of the recipient gene pool comes from a source population with allele frequency psource. If the recipient previously has frequency p, its mixed frequency is p′=(1−m)p+m psource. This deterministic expression isolates mixing and does not include selection, drift or mutation. Continued exchange can reduce frequency differences, but natural selection and other processes can maintain divergence. Migration of individuals is not identical to gene flow unless their genetic material contributes to later populations.\n\nWorked example: A recipient allele frequency of 0.2 mixed with a source frequency of 0.8 at m=0.1 becomes 0.9×0.2+0.1×0.8=0.26.\n\nCase analysis: A fictional population receives newcomers who never reproduce with the resident population. Does their presence alone establish lasting gene flow into the resident gene pool? No. Their genetic material must contribute to the recipient gene pool.",
    "example": "A recipient allele frequency of 0.2 mixed with a source frequency of 0.8 at m=0.1 becomes 0.9×0.2+0.1×0.8=0.26.",
    "task": "Calculate the example's frequency change. Repeat one generation of mixing at the same source frequency. Explain why selection could counter the mixing effect.",
    "question": "What is the new frequency in the example?",
    "options": [
      "0.26",
      "0.8",
      "0.1"
    ],
    "answer": 0,
    "why": "The weighted average is 0.18+0.08=0.26.",
    "objective": "Calculate the example's frequency change. Explain why selection could counter the mixing effect.",
    "misconception": "Migration and successful genetic contribution are distinct concepts.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "constraints-geostrophic-wind",
    "title": "Geostrophic balance and ideal large-scale winds",
    "level": "Research",
    "body": "Geostrophic balance approximates large-scale horizontal atmospheric flow when pressure-gradient acceleration and Coriolis acceleration balance, with friction and other accelerations small. On a local constant-f plane, the geostrophic velocity is perpendicular to the horizontal pressure gradient and its magnitude is |∇p|/(ρ|f|), where ρ is air density and f=2Ω sin(latitude). The resulting flow follows pressure contours in this ideal model. Near the equator f approaches zero, so the approximation becomes unsuitable. Near the ground, friction and other forces can substantially alter direction and speed. Real atmospheric flows may also curve, accelerate or vary with height.\n\nWorked example: For a fictional horizontal pressure gradient magnitude 0.001 Pa/m, density 1 kg/m³ and |f|=0.0001 s⁻¹, the ideal geostrophic speed is 10 m/s.\n\nCase analysis: A virtual weather chart shows straight, parallel pressure contours in the midlatitudes above the frictional boundary layer. Should ideal geostrophic flow point directly across the contours toward lower pressure? No. The balanced velocity is parallel to the contours, with its direction dependent on hemisphere.",
    "example": "For a fictional horizontal pressure gradient magnitude 0.001 Pa/m, density 1 kg/m³ and |f|=0.0001 s⁻¹, the ideal geostrophic speed is 10 m/s.",
    "task": "Calculate geostrophic speed for the example. Repeat with twice the pressure gradient. Explain why the formula is unreliable near the equator.",
    "question": "What is the ideal speed for the stated example?",
    "options": [
      "1 m/s",
      "10 m/s",
      "100 m/s"
    ],
    "answer": 1,
    "why": "Divide 0.001 by the product 1×0.0001 to obtain ten metres per second.",
    "objective": "Calculate geostrophic speed for the example. Explain why the formula is unreliable near the equator.",
    "misconception": "The approximation does not describe all winds or near-surface friction.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "constraints-purchasing-power-parity",
    "title": "Purchasing power parity and basket-based comparisons",
    "level": "Research",
    "body": "Purchasing power parity compares currencies using the local prices of a common basket of goods and services. If the same basket costs A units of currency A and B units of currency B, the implied basket-based parity is A/B units of A per unit of B. This ratio can differ substantially from a market exchange rate because of nontraded goods, transport costs, taxes, trade barriers and capital flows. Broad international comparisons use much more extensive statistical price and expenditure data than a single basket. PPP-based measures are useful for comparing real purchasing power but do not establish how much foreign currency someone can obtain at a bank.\n\nWorked example: A hypothetical identical basket costs 120 currency units in country A and 30 in country B, giving an implied parity of four A units per B unit.\n\nCase analysis: A fictional trader sees a market rate of five A units per B unit but a basket-based parity of four. Can the trader automatically exchange currency at the parity rate? No. Purchasing power parity is a price-comparison measure, not a guaranteed executable currency quotation.",
    "example": "A hypothetical identical basket costs 120 currency units in country A and 30 in country B, giving an implied parity of four A units per B unit.",
    "task": "Calculate the example parity and its reciprocal. Compare it with the hypothetical market rate. Explain two reasons the rates could differ.",
    "question": "What is the implied parity in the example?",
    "options": [
      "Four A per B",
      "One quarter A per B",
      "Ninety A per B"
    ],
    "answer": 0,
    "why": "Divide the A-denominated basket price by the B-denominated price.",
    "objective": "Calculate the example parity and its reciprocal. Explain two reasons the rates could differ.",
    "misconception": "A basket-based parity is not a guaranteed market exchange rate.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "constraints-collider-selection",
    "title": "Collider bias and conditioning on common effects",
    "level": "Research",
    "body": "A collider is a variable that receives causal arrows from two other variables in a directed acyclic graph, as in X→C←Y. If X and Y have no other connecting path, this path is closed without conditioning on C. Conditioning on C, or on an appropriate descendant, can open the path and create a statistical association even when the causes are otherwise independent. Selection into a dataset is one common way such conditioning occurs. Adjusting for more variables is therefore not always beneficial in causal analysis. A defensible adjustment strategy depends on the assumed causal graph and the estimand, not only on predictive correlations.\n\nWorked example: Let independent fair binary variables X and Y both influence inclusion C, where C=1 exactly when at least one equals one. Among included cases, (1,0),(0,1),(1,1) are equally likely, so X and Y are negatively associated.\n\nCase analysis: A hypothetical study includes only applicants admitted through either of two independent qualifications. Could the qualifications become associated within the admitted group? Yes. Selection on admission, a common effect, can induce an association absent in the wider population.",
    "example": "Let independent fair binary variables X and Y both influence inclusion C, where C=1 exactly when at least one equals one. Among included cases, (1,0),(0,1),(1,1) are equally likely, so X and Y are negatively associated.",
    "task": "List all four equally likely binary pairs before selection. Remove (0,0) and calculate P(Y=1|X=0,C=1) and P(Y=1|X=1,C=1). Explain the induced association using the graph.",
    "question": "Which graph contains a collider at C?",
    "options": [
      "X←C→Y",
      "X→C→Y",
      "X→C←Y"
    ],
    "answer": 2,
    "why": "Both causal arrows point into C, defining the collider configuration.",
    "objective": "List all four equally likely binary pairs before selection. Explain the induced association using the graph.",
    "misconception": "Statistical adjustment can introduce rather than eliminate bias.",
    "review": "original; independent review pending"
  }
],titles={
  "reason": "Analogical inference and relevant similarity",
  "systems": "Betweenness centrality and network mediation",
  "quant": "Composite trapezoidal integration and discretization",
  "science": "Acid-base titration and equivalence accounting",
  "build": "Gear ratios, speed and ideal torque transfer",
  "human": "Moral particularism and context-sensitive reasons",
  "compute": "Fenwick trees and dynamic prefix totals",
  "physical": "Parallel-axis theorem and rotational inertia",
  "bio": "Gene flow and changing allele frequencies",
  "earth": "Geostrophic balance and ideal large-scale winds",
  "economics": "Purchasing power parity and basket-based comparisons",
  "research": "Collider bias and conditioning on common effects"
};LESSONS.push(...added);for(const d of globalThis.ORIGIN_ADVANCED_PATHS){const items=added.filter(l=>l.track===d.track);d.paths.push({id:d.track+'-constraints-evidence',title:titles[d.track],lessons:items.map(({id,title,level})=>({id,title,level}))})}})();

/* Original structure and explanation lessons; independent review pending. */
(()=>{const added=[
  {
    "track": "reason",
    "id": "structure-necessary-sufficient",
    "title": "Necessary and sufficient conditions",
    "level": "Research",
    "body": "A necessary condition must hold whenever the target claim holds, while a sufficient condition guarantees that target claim. If P implies Q, P is sufficient for Q and Q is necessary for P. Neither implication in the reverse direction follows automatically. A condition can be necessary without being sufficient, sufficient without being necessary, both, or neither. To establish equivalence, prove both directional implications separately. Counterexamples are especially useful when evaluating reversed implications, because a single case satisfying the proposed premise but not its conclusion disproves the universal implication. Natural-language expressions such as only if and if must be translated carefully before evaluating a proof.\n\nWorked example: Being divisible by four is sufficient for being even, but is not necessary: six is even without being divisible by four.\n\nCase analysis: A hypothetical admission rule requires a submitted form, but some submitted applications are rejected. Does submitting the form guarantee admission? No. The form is necessary under the rule, but additional requirements can make it insufficient.",
    "example": "Being divisible by four is sufficient for being even, but is not necessary: six is even without being divisible by four.",
    "task": "Express the admission rule symbolically. Construct a case where Q holds without P. Identify what additional implication would establish equivalence.",
    "question": "If P implies Q, which statement follows?",
    "options": [
      "Q is sufficient for P",
      "Q is necessary for P",
      "P and Q are always equivalent"
    ],
    "answer": 1,
    "why": "Whenever P holds, Q must hold; this makes Q necessary for P.",
    "objective": "Express the admission rule symbolically. Identify what additional implication would establish equivalence.",
    "misconception": "Do not confuse a necessary condition with a guarantee.",
    "review": "original; independent review pending"
  },
  {
    "track": "systems",
    "id": "structure-percolation",
    "title": "Network percolation and connectivity transitions",
    "level": "Research",
    "body": "Percolation studies how connected structures emerge when sites or bonds are randomly occupied. In bond percolation, edges of a specified underlying graph are independently retained with probability p in the simplest model. On large lattices, a critical probability separates regimes with and without an infinite connected component under standard definitions. Finite networks exhibit gradual probability changes rather than an exact infinite-system transition. The threshold depends on topology and the occupancy process. Correlated failures, directed connections and spatial constraints can alter connectivity substantially. Percolation illustrates why the existence of many functioning components does not automatically imply a functioning path across the whole system.\n\nWorked example: On a three-edge chain with independent retention probability 0.8, the probability that its endpoints remain connected is 0.8³=0.512.\n\nCase analysis: A virtual network retains most of its edges but loses the only bridge between two clusters. Must the two clusters remain connected because most edges survived? No. Connectivity depends on where the losses occur, not solely on the fraction of surviving edges.",
    "example": "On a three-edge chain with independent retention probability 0.8, the probability that its endpoints remain connected is 0.8³=0.512.",
    "task": "Draw the three-edge chain. Calculate its endpoint connectivity at p=0.5. Compare with two independent parallel single-edge routes between endpoints.",
    "question": "What is endpoint connectivity probability on a three-edge chain at p=0.8?",
    "options": [
      "0.8",
      "0.512",
      "0.24"
    ],
    "answer": 1,
    "why": "All three independent edges must survive, so multiply their retention probabilities.",
    "objective": "Draw the three-edge chain. Compare with two independent parallel single-edge routes between endpoints.",
    "misconception": "A finite-network connectivity probability is not itself an infinite-lattice threshold.",
    "review": "original; independent review pending"
  },
  {
    "track": "quant",
    "id": "structure-bisection",
    "title": "Bisection and certified root brackets",
    "level": "Research",
    "body": "The bisection method locates a zero of a continuous real function on an interval whose endpoint values have opposite signs. The intermediate value theorem guarantees at least one root in the interval. Evaluating the midpoint permits retaining a half-interval that still brackets a sign change, unless the midpoint itself is a root. Each iteration halves the interval width. After n halving steps, the width is the original width divided by 2ⁿ, and the midpoint's distance from some bracketed root is at most half that width. Bisection requires continuity and a valid initial bracket, but does not require a derivative or guarantee identification of every root.\n\nWorked example: For f(x)=x²−3 on [1,2], f(1.5)=−0.75, so the first retained bracket is [1.5,2].\n\nCase analysis: A virtual solver finds opposite signs on either side of a discontinuity. Does the sign change alone guarantee a zero? No. The intermediate value guarantee requires continuity throughout the interval.",
    "example": "For f(x)=x²−3 on [1,2], f(1.5)=−0.75, so the first retained bracket is [1.5,2].",
    "task": "Perform three bisection steps for x²−3. Calculate the final interval width. State a guaranteed midpoint error bound.",
    "question": "What is bracket width after four halvings of an interval of width two?",
    "options": [
      "0.5",
      "0.125",
      "0.25"
    ],
    "answer": 1,
    "why": "The width is 2/2⁴=0.125.",
    "objective": "Perform three bisection steps for x²−3. State a guaranteed midpoint error bound.",
    "misconception": "A sign-changing bracket for a discontinuous function need not contain a root.",
    "review": "original; independent review pending"
  },
  {
    "track": "science",
    "id": "structure-chromatography-retention",
    "title": "Chromatographic retention and relative migration",
    "level": "Research",
    "body": "Chromatography separates constituents through differences in their interactions with a mobile phase and a stationary phase. In a simple planar chromatographic experiment, the retention factor Rf is the distance traveled by a component spot from the origin divided by the distance traveled by the solvent front from that origin. Under ideal measurement conditions this ratio lies between zero and one. Components that interact differently with the phases can migrate different distances. Rf is conditional on the solvent composition, stationary phase and experimental conditions, rather than an invariant molecular identifier. Identical migration does not establish identical chemical identity, because different substances may co-migrate.\n\nWorked example: A fictional spot travels 3 cm while the solvent front moves 6 cm, giving Rf=0.50; another spot traveling 4.5 cm has Rf=0.75.\n\nCase analysis: A simulated chromatogram displays two substances at the same apparent retention factor. Does that prove they are chemically identical? No. Co-migration is possible, so identification requires additional supporting evidence.",
    "example": "A fictional spot travels 3 cm while the solvent front moves 6 cm, giving Rf=0.50; another spot traveling 4.5 cm has Rf=0.75.",
    "task": "Draw the origin, two spots and solvent front. Compute the two example retention factors. Explain why changing the mobile phase may change the factors.",
    "question": "What is Rf when a spot travels 2 cm and the front travels 8 cm?",
    "options": [
      "0.25",
      "4",
      "0.75"
    ],
    "answer": 0,
    "why": "Divide the spot distance by the solvent-front distance.",
    "objective": "Draw the origin, two spots and solvent front. Explain why changing the mobile phase may change the factors.",
    "misconception": "Retention factor depends on the experimental system.",
    "review": "original; independent review pending"
  },
  {
    "track": "build",
    "id": "structure-thermal-expansion",
    "title": "Thermal expansion and constrained thermal stress",
    "level": "Research",
    "body": "For small temperature changes in a homogeneous isotropic solid, linear thermal expansion can be approximated by ΔL=αLΔT, where α is the coefficient of linear expansion. An unconstrained member can change length without the axial stress associated with restraining that expansion. In the ideal one-dimensional linearly elastic model, fully preventing thermal expansion requires mechanical strain −αΔT, giving stress −EαΔT under a tensile-positive convention. Heating thus produces compressive stress in that ideal constrained case. Real structures may accommodate movement through joints, deformation or creep, and material coefficients can vary with temperature. Buckling and other failure modes require separate analysis.\n\nWorked example: A 2 m member with α=12×10⁻⁶ K⁻¹ heated by 50 K freely lengthens by 0.0012 m, or 1.2 mm.\n\nCase analysis: A hypothetical bridge member is heated while a movement joint allows its full free expansion. Does this ideal freely expanding member necessarily develop axial thermal stress? No. Free expansion is accommodated without the axial restraint stress predicted for a fully fixed member.",
    "example": "A 2 m member with α=12×10⁻⁶ K⁻¹ heated by 50 K freely lengthens by 0.0012 m, or 1.2 mm.",
    "task": "Compute the example free expansion. Calculate ideal restrained stress for E=200 GPa. Explain the sign of stress under heating.",
    "question": "What is the free expansion in the example?",
    "options": [
      "12 mm",
      "1.2 mm",
      "0.12 mm"
    ],
    "answer": 1,
    "why": "Multiply 2 by 12×10⁻⁶ and 50 to obtain 0.0012 m.",
    "objective": "Compute the example free expansion. Explain the sign of stress under heating.",
    "misconception": "The fully restrained stress equation assumes linear elasticity and complete axial restraint.",
    "review": "original; independent review pending"
  },
  {
    "track": "human",
    "id": "structure-akrasia",
    "title": "Akrasia and weakness of practical judgment",
    "level": "Research",
    "body": "Akrasia concerns acting against one's own better practical judgment, a problem discussed in ancient Greek philosophy and later philosophy of action. Aristotle's account in the Nicomachean Ethics investigates how someone can possess relevant knowledge yet fail to exercise it effectively in action under the influence of appetite or emotion. This differs from simply changing one's mind after receiving new reasons. Contemporary approaches distinguish judgment, motivation, intention and self-control, and disagree about whether genuinely contrary action is possible under particular definitions of rational agency. Understanding a failure of action requires attention to the agent's actual beliefs and circumstances rather than assuming every abandoned plan reflects weakness of will.\n\nWorked example: A fictional learner sincerely judges that completing a scheduled study session is better overall, yet knowingly abandons it for a tempting distraction without revising that judgment.\n\nCase analysis: A hypothetical learner stops studying after discovering that a family member urgently needs assistance. Does this necessarily exemplify akrasia? No. New relevant reasons may rationally change the learner's practical judgment.",
    "example": "A fictional learner sincerely judges that completing a scheduled study session is better overall, yet knowingly abandons it for a tempting distraction without revising that judgment.",
    "task": "Identify the learner's judgment and actual choice. Distinguish a revised judgment from contrary action. Compare two explanations involving motivation and attention.",
    "question": "What distinguishes the standard akrasia problem?",
    "options": [
      "Acting contrary to one's better practical judgment",
      "Revising judgment in light of new evidence",
      "Having no available action"
    ],
    "answer": 0,
    "why": "Akrasia concerns a conflict between action and the agent's better judgment, not merely a changed plan.",
    "objective": "Identify the learner's judgment and actual choice. Compare two explanations involving motivation and attention.",
    "misconception": "Not every failure to follow a plan constitutes akrasia.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "structure-segment-tree",
    "title": "Segment trees and range aggregation",
    "level": "Research",
    "body": "A segment tree recursively partitions an indexed sequence into intervals and stores an aggregate for each interval. For range sums, each parent stores the sum of its children's values, and the identity element for an empty interval is zero. Queries combine stored aggregates from disjoint covered segments without scanning every element. A point update changes a leaf and recomputes the aggregates along its path to the root. A conventional balanced segment tree supports construction in linear time, point updates and interval aggregation in logarithmic time, and linear storage. The aggregate operation must be associative for the usual decomposition to be valid; ordering also matters when the operation is not commutative.\n\nWorked example: For [2,5,1,4], the two child intervals have sums seven and five, and the root stores twelve. Changing index two from one to three increases the root to fourteen.\n\nCase analysis: A virtual dashboard requires both repeated interval totals and frequent changes to individual values. Must each update rebuild every stored interval? No. A point update only recomputes the affected leaf and its ancestors.",
    "example": "For [2,5,1,4], the two child intervals have sums seven and five, and the root stores twelve. Changing index two from one to three increases the root to fourteen.",
    "task": "Draw the binary interval tree for four values. Trace the update of index two. Evaluate the inclusive range from index one to three after the update.",
    "question": "What is the updated root sum in the example?",
    "options": [
      "12",
      "16",
      "14"
    ],
    "answer": 2,
    "why": "The changed leaf increases by two, so the full sum increases from twelve to fourteen.",
    "objective": "Draw the binary interval tree for four values. Evaluate the inclusive range from index one to three after the update.",
    "misconception": "An arbitrary nonassociative operation cannot be combined as though it were a sum.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "structure-capacitor-energy",
    "title": "Capacitance and stored electric field energy",
    "level": "Research",
    "body": "Capacitance relates the magnitude of charge stored on an ideal capacitor to its potential difference through Q=CV for a linear capacitor. In the parallel-plate approximation, capacitance is εA/d for uniform dielectric permittivity ε, plate area A and separation d, neglecting edge effects. Charging requires work because the voltage rises as charge accumulates. Integrating V=dW/dQ=Q/C gives stored energy U=Q²/(2C)=CV²/2. Whether charge or voltage remains fixed when the geometry changes depends on the circuit connection. A capacitor connected to an ideal voltage source behaves differently from an isolated charged capacitor.\n\nWorked example: For a 10 μF capacitor at 12 V, Q=120 μC and stored energy is 0.5×10×10⁻⁶×144=0.00072 J.\n\nCase analysis: A virtual isolated charged capacitor has its capacitance increased while charge remains fixed. Does its voltage increase? No. With fixed Q, V=Q/C decreases when capacitance increases.",
    "example": "For a 10 μF capacitor at 12 V, Q=120 μC and stored energy is 0.5×10×10⁻⁶×144=0.00072 J.",
    "task": "Calculate charge and energy for the given capacitor. Double capacitance while keeping charge fixed and recalculate voltage. Compare energy before and after in that ideal fixed-charge scenario.",
    "question": "What is stored energy in the example?",
    "options": [
      "0.72 J",
      "0.00072 J",
      "0.0072 J"
    ],
    "answer": 1,
    "why": "The energy is half the capacitance in farads multiplied by the squared voltage.",
    "objective": "Calculate charge and energy for the given capacitor. Compare energy before and after in that ideal fixed-charge scenario.",
    "misconception": "Fixed charge and fixed voltage are different constraints.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "structure-kin-selection",
    "title": "Kin selection and inclusive fitness reasoning",
    "level": "Research",
    "body": "Kin selection describes evolutionary processes in which genetic relatedness affects the selection of social traits. In a simplified additive model, Hamilton's rule rb>c gives a condition under which an actor's costly action that benefits a recipient can be favored, where r is the relevant genetic relatedness coefficient, b is the recipient's fitness benefit and c is the actor's fitness cost. The quantities refer to reproductive fitness consequences in a specified model, not moral worth or conscious intentions. Relatedness alone does not guarantee cooperation, because costs, benefits, local competition and ecological context can change selection. More complex social interactions require models that specify their assumptions explicitly.\n\nWorked example: With r=0.5, recipient benefit b=3 and actor cost c=1 in consistent fitness units, rb=1.5 exceeds the cost in the simple model.\n\nCase analysis: A fictional population contains relatives that compete intensely for limited local breeding opportunities. Can relatedness alone establish that a costly helping trait will spread? No. Net benefits, costs and the structure of competition must also be accounted for.",
    "example": "With r=0.5, recipient benefit b=3 and actor cost c=1 in consistent fitness units, rb=1.5 exceeds the cost in the simple model.",
    "task": "Compute the illustrative weighted benefit. Find the threshold benefit when r=0.25 and c=1. Discuss why local competition could alter the net effect.",
    "question": "Does the illustrative Hamilton inequality hold?",
    "options": [
      "Yes, because 1.5>1",
      "No, because 0.5<1",
      "Only if r equals one"
    ],
    "answer": 0,
    "why": "The relatedness-weighted benefit is 0.5×3=1.5, which exceeds the cost.",
    "objective": "Compute the illustrative weighted benefit. Discuss why local competition could alter the net effect.",
    "misconception": "An evolutionary explanation does not prescribe a moral obligation.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "structure-infiltration",
    "title": "Soil infiltration and runoff generation",
    "level": "Research",
    "body": "Infiltration is the entry of water into soil from the surface. Infiltration capacity is the maximum rate at which the soil can accept water under specified conditions. If rainfall intensity exceeds this capacity and surface storage is negligible, the excess may contribute to infiltration-excess runoff. Saturation-excess runoff can occur even when rainfall intensity is modest if the soil is already saturated and cannot accommodate additional water. Actual infiltration depends on soil texture, structure, antecedent moisture, vegetation, compaction and preferential flow. A constant-capacity model is useful for introductory water accounting but cannot reproduce every storm or soil profile.\n\nWorked example: In a hypothetical uniform one-hour storm at 20 mm/h over soil with constant capacity 12 mm/h, the model predicts 12 mm infiltration and 8 mm potential excess runoff.\n\nCase analysis: A fictional catchment receives a gentle storm after prolonged wet weather has saturated the soil. Does rainfall below a dry-soil infiltration capacity guarantee no runoff? No. Saturation can limit additional storage and generate runoff under different conditions.",
    "example": "In a hypothetical uniform one-hour storm at 20 mm/h over soil with constant capacity 12 mm/h, the model predicts 12 mm infiltration and 8 mm potential excess runoff.",
    "task": "Calculate the rainfall, infiltrated and excess depths. Repeat for two hours under identical assumed rates. Identify two processes omitted from this simple balance.",
    "question": "What is the potential excess depth in the example?",
    "options": [
      "8 mm",
      "12 mm",
      "20 mm"
    ],
    "answer": 0,
    "why": "Subtract the modeled infiltration depth of twelve from rainfall depth twenty.",
    "objective": "Calculate the rainfall, infiltrated and excess depths. Identify two processes omitted from this simple balance.",
    "misconception": "Infiltration-excess and saturation-excess runoff are distinct mechanisms.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "structure-deadweight-loss",
    "title": "Deadweight loss and foregone gains from trade",
    "level": "Research",
    "body": "Deadweight loss is a reduction in total economic surplus relative to a specified efficient benchmark. In a competitive market with no externalities and standard supply and demand assumptions, a per-unit tax creates a wedge between the price paid by buyers and the price received by sellers. Some mutually beneficial trades no longer occur. Tax revenue is a transfer in conventional surplus accounting, whereas the surplus lost from those foregone trades is deadweight loss. For linear curves and an interior equilibrium, the loss is half the tax wedge times the reduction in traded quantity. Taxes that correct external harms require a different welfare benchmark and can improve efficiency.\n\nWorked example: A fictional market trades 100 units before a tax and 80 afterward. A tax wedge of 4 monetary units gives a triangular deadweight loss of 0.5×4×20=40.\n\nCase analysis: A hypothetical analyst counts all tax revenue as destroyed social surplus. Is that correct in conventional competitive-market surplus accounting? No. Revenue is a transfer to government; deadweight loss measures the net gains from trade that disappear.",
    "example": "A fictional market trades 100 units before a tax and 80 afterward. A tax wedge of 4 monetary units gives a triangular deadweight loss of 0.5×4×20=40.",
    "task": "Draw linear supply and demand with a tax wedge. Calculate revenue and deadweight loss separately. Identify which trades no longer take place.",
    "question": "What is the modeled deadweight loss in the example?",
    "options": [
      "320",
      "40",
      "80"
    ],
    "answer": 1,
    "why": "The loss triangle has base twenty and height four, giving forty.",
    "objective": "Draw linear supply and demand with a tax wedge. Identify which trades no longer take place.",
    "misconception": "Revenue collected is not identical to deadweight loss.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "structure-attrition-bias",
    "title": "Differential attrition and missing follow-up outcomes",
    "level": "Research",
    "body": "Attrition occurs when participants leave a longitudinal study or do not supply follow-up measurements. Even after randomized assignment, analysis restricted to observed outcomes can be biased if retention depends on treatment, outcome-related characteristics or both. Equal dropout proportions across groups do not by themselves guarantee comparable retained populations. Investigators should report missingness by group, examine available baseline characteristics, describe assumptions behind their analyses and explore plausible sensitivity scenarios. Methods such as weighting or imputation can help under appropriate assumptions but cannot recover unobserved outcomes without limitations. The target estimand and the process producing missing measurements must remain explicit.\n\nWorked example: A hypothetical trial randomizes 100 people per group; twenty intervention participants and ten comparison participants lack follow-up. Retention is eighty versus ninety percent, but these rates do not identify the missing outcomes.\n\nCase analysis: A fictional study reports identical dropout percentages in both randomized arms. Does this alone establish an unbiased complete-case comparison? No. The characteristics and likely outcomes of missing participants may differ despite identical proportions.",
    "example": "A hypothetical trial randomizes 100 people per group; twenty intervention participants and ten comparison participants lack follow-up. Retention is eighty versus ninety percent, but these rates do not identify the missing outcomes.",
    "task": "Calculate both retention rates in the example. Describe one possible outcome-dependent dropout mechanism. Specify an extreme-case sensitivity calculation for a binary outcome.",
    "question": "What does a difference in retention rates establish by itself?",
    "options": [
      "The exact treatment effect",
      "A potential missingness concern",
      "The direction of all bias"
    ],
    "answer": 1,
    "why": "Differential retention flags a potential problem without identifying missing outcomes or the direction of bias.",
    "objective": "Calculate both retention rates in the example. Specify an extreme-case sensitivity calculation for a binary outcome.",
    "misconception": "Randomization does not automatically remove bias introduced by selective post-assignment missingness.",
    "review": "original; independent review pending"
  }
],titles={
  "reason": "Necessary and sufficient conditions",
  "systems": "Network percolation and connectivity transitions",
  "quant": "Bisection and certified root brackets",
  "science": "Chromatographic retention and relative migration",
  "build": "Thermal expansion and constrained thermal stress",
  "human": "Akrasia and weakness of practical judgment",
  "compute": "Segment trees and range aggregation",
  "physical": "Capacitance and stored electric field energy",
  "bio": "Kin selection and inclusive fitness reasoning",
  "earth": "Soil infiltration and runoff generation",
  "economics": "Deadweight loss and foregone gains from trade",
  "research": "Differential attrition and missing follow-up outcomes"
};LESSONS.push(...added);for(const d of globalThis.ORIGIN_ADVANCED_PATHS){const items=added.filter(l=>l.track===d.track);d.paths.push({id:d.track+'-structure-explanation',title:titles[d.track],lessons:items.map(({id,title,level})=>({id,title,level}))})}})();

/* Original dynamics and decision lessons; independent review pending. */
(()=>{const added=[
  {
    "track": "reason",
    "id": "dynamics-falsifiability",
    "title": "Falsifiability and discriminating predictions",
    "level": "Research",
    "body": "A testable empirical hypothesis constrains what observations would count against it. Falsifiability, associated with Karl Popper's philosophy of science, emphasizes the importance of exposing hypotheses to possible failure instead of accommodating every conceivable result. Actual tests often involve auxiliary assumptions about instruments, background conditions and the connection between theory and observation. Consequently, a surprising result need not uniquely identify which assumption failed. A productive investigation specifies competing explanations, states predictions in advance, and checks measurement reliability. Passing a demanding test may strengthen confidence, but does not logically prove a universal empirical hypothesis. Not every meaningful question is an empirical scientific hypothesis.\n\nWorked example: A fictional cooling model predicts that a specimen's temperature will fall by at least five degrees under specified conditions. A reliable observation of only one degree would conflict with that prediction.\n\nCase analysis: A virtual researcher explains every possible temperature change as confirmation of the same hypothesis. Does this strategy distinguish the hypothesis from its competitors? No. If every possible outcome is treated as confirmation, the stated test has no discriminating power.",
    "example": "A fictional cooling model predicts that a specimen's temperature will fall by at least five degrees under specified conditions. A reliable observation of only one degree would conflict with that prediction.",
    "task": "Specify a measurable prediction for the cooling model. Describe an observation that conflicts with it. Identify one instrument assumption that should be checked.",
    "question": "What improves the empirical testability of a hypothesis?",
    "options": [
      "Specifying observations that would count against it",
      "Treating every result as support",
      "Eliminating all alternative explanations by definition"
    ],
    "answer": 0,
    "why": "Predictions that exclude possible observations make empirical tests capable of challenging a hypothesis.",
    "objective": "Specify a measurable prediction for the cooling model. Identify one instrument assumption that should be checked.",
    "misconception": "An unsuccessful prediction can challenge auxiliary assumptions as well as a focal theory.",
    "review": "original; independent review pending"
  },
  {
    "track": "systems",
    "id": "dynamics-saddle-node",
    "title": "Saddle-node bifurcations and disappearing equilibria",
    "level": "Research",
    "body": "A bifurcation is a qualitative change in the dynamics of a system as a parameter varies. In the simple continuous-time model dx/dt=μ−x², equilibria satisfy x²=μ. For positive μ there are two equilibria, at positive and negative square roots of μ. The derivative of the right-hand side with respect to x is −2x, making the positive equilibrium locally attracting and the negative one locally repelling. At μ=0 the two equilibria meet; for negative μ neither remains real. This is a standard local saddle-node model. It illustrates how gradual parameter variation can eliminate an equilibrium, although actual complex systems require additional evidence before identifying such a transition.\n\nWorked example: At μ=4, the equilibria are x=2 and x=−2. The local derivatives are −4 and 4 respectively, so only x=2 is locally attracting.\n\nCase analysis: A simulated system follows its attracting equilibrium as μ decreases through zero. Can it continue following the same real equilibrium branch into negative μ? No. The equilibrium equation has no real solution for negative μ.",
    "example": "At μ=4, the equilibria are x=2 and x=−2. The local derivatives are −4 and 4 respectively, so only x=2 is locally attracting.",
    "task": "Solve the equilibrium equation for μ=9. Calculate the derivative at both equilibria. Sketch the equilibrium branches as μ approaches zero.",
    "question": "Which equilibrium is locally attracting when μ=9?",
    "options": [
      "x=−3",
      "x=3",
      "Both equilibria"
    ],
    "answer": 1,
    "why": "The derivative at x=3 equals −6, indicating local attraction.",
    "objective": "Solve the equilibrium equation for μ=9. Sketch the equilibrium branches as μ approaches zero.",
    "misconception": "Disappearing equilibria are distinct from every kind of instability or tipping behavior.",
    "review": "original; independent review pending"
  },
  {
    "track": "quant",
    "id": "dynamics-simpson-rule",
    "title": "Simpson's rule and quadratic quadrature",
    "level": "Research",
    "body": "Simpson's rule approximates a definite integral using a quadratic interpolating polynomial through three equally spaced points. For an interval [a,b] with midpoint m, the rule gives (b−a)[f(a)+4f(m)+f(b)]/6. The composite version applies the rule to consecutive pairs of equal-width subintervals and therefore requires an even number of subintervals. Despite being derived from quadratic interpolation, the rule integrates cubic polynomials exactly because of symmetry. For functions with a continuous bounded fourth derivative, composite Simpson error decreases proportionally to the fourth power of step size under standard assumptions. Discontinuities and singularities require different treatment or careful subdivision.\n\nWorked example: For f(x)=x⁴ on [0,2], one Simpson panel gives (2/6)(0+4×1+16)=20/3, whereas the exact integral is 32/5.\n\nCase analysis: A fictional numerical analyst uses three samples to estimate the integral of a highly irregular function. Does Simpson's rule guarantee exactness merely because three samples are available? No. Exactness depends on the function class; a general irregular integrand can have substantial error.",
    "example": "For f(x)=x⁴ on [0,2], one Simpson panel gives (2/6)(0+4×1+16)=20/3, whereas the exact integral is 32/5.",
    "task": "Evaluate f at the three nodes in the example. Compute the exact integral using the power rule. Compare absolute errors with a two-interval trapezoidal estimate.",
    "question": "What is the Simpson estimate in the worked example?",
    "options": [
      "32/5",
      "20/3",
      "8"
    ],
    "answer": 1,
    "why": "The weighted sum is twenty, multiplied by one third.",
    "objective": "Evaluate f at the three nodes in the example. Compare absolute errors with a two-interval trapezoidal estimate.",
    "misconception": "Composite Simpson quadrature requires an even number of equal subintervals in this formulation.",
    "review": "original; independent review pending"
  },
  {
    "track": "science",
    "id": "dynamics-langmuir-adsorption",
    "title": "Langmuir adsorption and finite surface capacity",
    "level": "Research",
    "body": "The ideal Langmuir adsorption model describes occupancy of equivalent independent surface sites by adsorbing particles. At equilibrium the fractional coverage θ can be expressed as KP/(1+KP) for a gas pressure P and a positive adsorption constant K at fixed temperature. The model assumes a single occupied layer, equivalent sites and negligible lateral interactions. At low KP, coverage is approximately proportional to pressure; at high KP, coverage approaches one because available sites become scarce. Half coverage occurs at KP=1. Actual surfaces can contain multiple site types, cooperative interactions or multilayer adsorption, so fitting this simple equation does not establish its microscopic assumptions.\n\nWorked example: If K=2 per bar and P=0.5 bar, KP=1 and predicted surface coverage is one half.\n\nCase analysis: A hypothetical adsorption experiment doubles pressure when a surface is already nearly saturated. Should the occupied fraction necessarily double? No. The ideal occupancy approaches a finite upper limit of one, so additional pressure has diminishing effect.",
    "example": "If K=2 per bar and P=0.5 bar, KP=1 and predicted surface coverage is one half.",
    "task": "Calculate coverage for KP=0.1,1 and 10. Compare the changes in coverage across these values. Identify two assumptions that real surfaces might violate.",
    "question": "What is fractional coverage when KP=3?",
    "options": [
      "0.25",
      "0.75",
      "3"
    ],
    "answer": 1,
    "why": "Substitute three into KP/(1+KP) to obtain three quarters.",
    "objective": "Calculate coverage for KP=0.1,1 and 10. Identify two assumptions that real surfaces might violate.",
    "misconception": "Adsorption capacity is finite in the single-layer model.",
    "review": "original; independent review pending"
  },
  {
    "track": "build",
    "id": "dynamics-cantilever-deflection",
    "title": "Cantilever beam deflection and bending stiffness",
    "level": "Research",
    "body": "In the small-deflection Euler–Bernoulli model, a slender homogeneous cantilever beam fixed at one end and carrying a transverse point load F at its free end has tip deflection FL³/(3EI), where L is length, E is Young's modulus and I is the second moment of cross-sectional area about the bending axis. The cubic length dependence means longer beams can deflect much more under the same load. The result assumes linear elasticity, an ideal fixed support, constant bending stiffness and negligible shear deformation. Short thick beams, large rotations, yielding and imperfect supports can require other models. Deflection alone does not determine whether a component is safe.\n\nWorked example: A fictional cantilever has F=10 N, L=1 m and EI=1000 N·m². Its ideal tip deflection is 10/3000 m, about 3.33 mm.\n\nCase analysis: A virtual designer doubles the length while keeping load and bending stiffness fixed. Does the ideal tip deflection merely double? No. It increases eightfold because length enters the formula cubed.",
    "example": "A fictional cantilever has F=10 N, L=1 m and EI=1000 N·m². Its ideal tip deflection is 10/3000 m, about 3.33 mm.",
    "task": "Compute the example deflection in millimetres. Repeat with length 0.5 m. Describe the assumptions behind the comparison.",
    "question": "By what factor does tip deflection change if length doubles?",
    "options": [
      "2",
      "4",
      "8"
    ],
    "answer": 2,
    "why": "The cubic length dependence gives 2³=8.",
    "objective": "Compute the example deflection in millimetres. Describe the assumptions behind the comparison.",
    "misconception": "The beam equation is not a complete structural safety assessment.",
    "review": "original; independent review pending"
  },
  {
    "track": "human",
    "id": "dynamics-higher-order-desires",
    "title": "Higher-order desires and autonomy",
    "level": "Research",
    "body": "In Harry Frankfurt's account of personhood and freedom of the will, a first-order desire concerns performing an action, whereas a second-order desire concerns having a particular first-order desire. A second-order volition is more specific: the person wants a certain first-order desire to become effective in action. This distinction helps describe inner conflicts in which someone has an impulse but does not identify with its governing role. Frankfurt's analysis is influential but contested; critics ask whether higher-order endorsement can itself result from manipulation, social pressures or further unexamined desires. The framework clarifies one dimension of autonomy without settling every question about responsibility or freedom.\n\nWorked example: A fictional learner wants to abandon a difficult study task, yet also wants the desire to understand the material to govern the eventual choice. These desires operate at different levels.\n\nCase analysis: A hypothetical agent experiences an impulse and immediately acts on it, without considering whether it should guide action. Does the impulse alone establish a second-order volition? No. A second-order volition concerns which first-order desire the agent wants to be effective.",
    "example": "A fictional learner wants to abandon a difficult study task, yet also wants the desire to understand the material to govern the eventual choice. These desires operate at different levels.",
    "task": "Identify the first-order desires in the learner case. Describe a possible second-order volition. Explain a limitation of treating endorsement alone as autonomy.",
    "question": "What distinguishes a second-order volition in Frankfurt's account?",
    "options": [
      "Wanting a particular desire to govern one's action",
      "Having no desires",
      "Acting on every immediate impulse"
    ],
    "answer": 0,
    "why": "The relevant higher-order commitment concerns which desire becomes effective as the will.",
    "objective": "Identify the first-order desires in the learner case. Explain a limitation of treating endorsement alone as autonomy.",
    "misconception": "Having a second-order desire is not necessarily the same as forming a second-order volition.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "dynamics-kruskal-mst",
    "title": "Kruskal's algorithm and minimum spanning trees",
    "level": "Research",
    "body": "A minimum spanning tree of a connected undirected weighted graph connects every vertex without cycles while minimizing total edge weight. Kruskal's algorithm sorts edges by nondecreasing weight and adds an edge whenever its endpoints belong to different components of the growing forest. A disjoint-set structure can track these components efficiently. The cut property justifies adding a lightest edge crossing a suitable cut that respects the current forest. Equal weights can produce multiple different minimum spanning trees with the same total weight. For a disconnected graph, the algorithm instead produces a minimum spanning forest. A spanning tree optimizes total connection cost, not necessarily individual shortest paths.\n\nWorked example: For a triangle with edge weights AB=1, BC=2 and AC=4, Kruskal selects AB and BC for total weight three and rejects AC because it would create a cycle.\n\nCase analysis: A virtual network planner adds the cheapest remaining edge even though its endpoints are already connected. Should that edge be accepted by Kruskal's algorithm? No. Its addition would create a cycle in the current forest.",
    "example": "For a triangle with edge weights AB=1, BC=2 and AC=4, Kruskal selects AB and BC for total weight three and rejects AC because it would create a cycle.",
    "task": "Sort the triangle edges by weight. Trace the component merges. Explain why the last edge is rejected.",
    "question": "What is the minimum spanning tree weight in the triangle example?",
    "options": [
      "3",
      "5",
      "7"
    ],
    "answer": 0,
    "why": "The two smallest edges connect all three vertices without a cycle, giving one plus two.",
    "objective": "Sort the triangle edges by weight. Explain why the last edge is rejected.",
    "misconception": "A minimum spanning tree is not a shortest-path tree in general.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "dynamics-lorentz-force",
    "title": "Magnetic Lorentz force and circular particle motion",
    "level": "Research",
    "body": "A charged particle moving in a magnetic field experiences the magnetic part of the Lorentz force q(v×B). The force magnitude is |q|vB sin θ, where θ is the angle between velocity and field. Because the magnetic force is perpendicular to velocity, it does no work on a point charge and cannot change its kinetic energy by itself. For perpendicular entry into a uniform magnetic field, with no other force and nonrelativistic motion, the particle follows a circle of radius mv/(|q|B). A velocity component parallel to the field produces a helical trajectory instead. The sign of the charge reverses the direction of magnetic deflection.\n\nWorked example: For a hypothetical particle with fixed mass and charge, doubling its perpendicular speed while keeping field strength constant doubles the radius of its circular path.\n\nCase analysis: A simulated charged particle moves exactly parallel to a uniform magnetic field. Does the magnetic field exert a nonzero Lorentz force on it? No. The cross product vanishes for parallel vectors.",
    "example": "For a hypothetical particle with fixed mass and charge, doubling its perpendicular speed while keeping field strength constant doubles the radius of its circular path.",
    "task": "State the perpendicular-entry force balance. Derive radius from centripetal acceleration. Explain why the magnetic force does no work.",
    "question": "What happens to the circular radius when field strength doubles at fixed speed?",
    "options": [
      "It doubles",
      "It halves",
      "It remains constant"
    ],
    "answer": 1,
    "why": "Radius is inversely proportional to magnetic field strength in the stated model.",
    "objective": "State the perpendicular-entry force balance. Explain why the magnetic force does no work.",
    "misconception": "Magnetic deflection alone does not accelerate a point charge in the sense of increasing speed.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "dynamics-founder-effect",
    "title": "Founder effects and sampling of genetic diversity",
    "level": "Research",
    "body": "A founder effect occurs when a newly established population begins with a limited subset of the genetic variation in its source population. If founders are a small sample, their allele frequencies can differ from the source simply by chance. For an idealized random independent sample of n allele copies from a source with frequency p, the count of a particular allele follows a binomial distribution. Its expected sampled frequency remains p, but sampling variance is p(1−p)/n. Related founders, nonrandom migration and subsequent selection can violate this ideal model. A founder effect is a demographic sampling mechanism, not evidence that an allele has adaptive value.\n\nWorked example: If the source frequency is 0.25 and four independent allele copies found a population, the probability that none carries the allele is 0.75⁴≈0.316.\n\nCase analysis: A fictional island population has an allele frequency very different from that of its source after a small founding event. Does the difference alone prove natural selection favored the allele? No. Random sampling at founding can produce a frequency difference without selection.",
    "example": "If the source frequency is 0.25 and four independent allele copies found a population, the probability that none carries the allele is 0.75⁴≈0.316.",
    "task": "Calculate the illustrative probability of absence. Repeat with eight independent allele copies. Explain how sampling size changes uncertainty.",
    "question": "What is the probability of missing a frequency-0.25 allele in four independent sampled copies?",
    "options": [
      "0.25",
      "0.316 approximately",
      "0.75"
    ],
    "answer": 1,
    "why": "Each copy misses the allele with probability 0.75, and independence gives the fourth power.",
    "objective": "Calculate the illustrative probability of absence. Explain how sampling size changes uncertainty.",
    "misconception": "A founder effect does not imply that a sampled allele is advantageous.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "dynamics-sediment-settling",
    "title": "Sediment settling and the Stokes regime",
    "level": "Research",
    "body": "A small isolated spherical particle settling slowly in a still Newtonian fluid reaches terminal speed when its submerged weight is balanced by viscous drag. In the creeping-flow Stokes regime, the settling speed is 2(ρp−ρf)gr²/(9μ), where particle and fluid densities are ρp and ρf, radius is r, and dynamic viscosity is μ. This model assumes a sufficiently small particle Reynolds number, a dilute suspension and negligible wall effects. It predicts a quadratic dependence on radius. Natural sediment grains may be irregular, aggregate, encounter turbulence or interact with neighboring particles, limiting the model's direct applicability.\n\nWorked example: Two hypothetical spherical grains with the same density settle in the same fluid under creeping-flow conditions. If one has twice the radius, its predicted terminal speed is four times greater.\n\nCase analysis: A virtual sediment model applies the Stokes formula to much larger grains moving in turbulent flow. Is the same quadratic radius scaling guaranteed? No. Outside the creeping-flow regime, drag behavior differs and the Stokes assumptions fail.",
    "example": "Two hypothetical spherical grains with the same density settle in the same fluid under creeping-flow conditions. If one has twice the radius, its predicted terminal speed is four times greater.",
    "task": "Write the balance of buoyancy-adjusted weight and drag. Compare settling speeds for radii r and 3r. Explain how viscosity influences speed.",
    "question": "By what factor does settling speed change when radius doubles within the model?",
    "options": [
      "2",
      "4",
      "8"
    ],
    "answer": 1,
    "why": "The formula contains r², so doubling radius multiplies speed by four.",
    "objective": "Write the balance of buoyancy-adjusted weight and drag. Explain how viscosity influences speed.",
    "misconception": "Stokes settling is not a general law for turbulent or interacting sediment grains.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "dynamics-laspeyres-index",
    "title": "Laspeyres price indices and fixed-basket weighting",
    "level": "Research",
    "body": "A Laspeyres price index compares the cost of a base-period basket at current prices with its cost at base-period prices. Its index value is 100 times the ratio of these two costs, holding base-period quantities fixed. This isolates the price change for that particular basket but does not account directly for consumers substituting away from goods that become relatively expensive. The Paasche index instead weights using current-period quantities, so the two measures can differ. Neither an arbitrary two-good example nor a fixed-basket index alone captures every change in welfare, product quality or availability. Interpretation requires explicit basket definitions and comparable price observations.\n\nWorked example: A fictional base basket has two units of A at price 5 and one unit of B at price 10. At new prices 6 and 12, the basket cost rises from 20 to 24, giving index 120.\n\nCase analysis: A hypothetical household replaces an expensive good with a cheaper substitute after relative prices change. Does a Laspeyres index immediately replace the base quantities with the household's new quantities? No. The Laspeyres calculation holds base-period quantities fixed.",
    "example": "A fictional base basket has two units of A at price 5 and one unit of B at price 10. At new prices 6 and 12, the basket cost rises from 20 to 24, giving index 120.",
    "task": "Compute both basket costs in the example. Change the current price of B to eight and recompute. Explain the difference between index points and percent change from the base.",
    "question": "What is the index in the worked example?",
    "options": [
      "100",
      "120",
      "24"
    ],
    "answer": 1,
    "why": "Divide the current basket cost twenty-four by the base cost twenty, then multiply by one hundred.",
    "objective": "Compute both basket costs in the example. Explain the difference between index points and percent change from the base.",
    "misconception": "Fixed-basket price change is not automatically a complete cost-of-living measure.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "dynamics-interrupted-time-series",
    "title": "Interrupted time series and intervention trends",
    "level": "Research",
    "body": "An interrupted time series evaluates whether an outcome's level or trend changes around a specified intervention time. A simple segmented regression models an existing time trend, an indicator for the post-intervention period and a term for elapsed time after intervention. With appropriate coding, the indicator coefficient represents the immediate level change and the elapsed-time coefficient represents a slope change. Serial correlation, seasonality, changes in measurement and concurrent events can undermine naive interpretations. A comparison series may improve the design if its assumptions are plausible. Estimating a discontinuity in time does not alone demonstrate that the intervention caused it.\n\nWorked example: A fictional program has an estimated pre-intervention trend of two units per month, an immediate increase of five and a slope change of minus one. The modeled post-intervention trend becomes one unit per month.\n\nCase analysis: A hypothetical school introduces a new curriculum on the same day that its assessment method changes. Can an observed level shift automatically be attributed solely to the curriculum? No. The assessment change is a competing explanation for the discontinuity.",
    "example": "A fictional program has an estimated pre-intervention trend of two units per month, an immediate increase of five and a slope change of minus one. The modeled post-intervention trend becomes one unit per month.",
    "task": "Define the time, post-intervention and elapsed-time variables. Calculate the new trend in the example. Identify one concurrent event and one time-series error concern.",
    "question": "What is the post-intervention slope in the worked example?",
    "options": [
      "−1 unit/month",
      "1 unit/month",
      "7 units/month"
    ],
    "answer": 1,
    "why": "The original slope two plus slope change minus one gives one unit per month.",
    "objective": "Define the time, post-intervention and elapsed-time variables. Identify one concurrent event and one time-series error concern.",
    "misconception": "A before-and-after trend model is not itself proof of causal identification.",
    "review": "original; independent review pending"
  }
],titles={
  "reason": "Falsifiability and discriminating predictions",
  "systems": "Saddle-node bifurcations and disappearing equilibria",
  "quant": "Simpson's rule and quadratic quadrature",
  "science": "Langmuir adsorption and finite surface capacity",
  "build": "Cantilever beam deflection and bending stiffness",
  "human": "Higher-order desires and autonomy",
  "compute": "Kruskal's algorithm and minimum spanning trees",
  "physical": "Magnetic Lorentz force and circular particle motion",
  "bio": "Founder effects and sampling of genetic diversity",
  "earth": "Sediment settling and the Stokes regime",
  "economics": "Laspeyres price indices and fixed-basket weighting",
  "research": "Interrupted time series and intervention trends"
};LESSONS.push(...added);for(const d of globalThis.ORIGIN_ADVANCED_PATHS){const items=added.filter(l=>l.track===d.track);d.paths.push({id:d.track+'-dynamics-decision',title:titles[d.track],lessons:items.map(({id,title,level})=>({id,title,level}))})}})();

/* Original mechanisms and measurement lessons; independent review pending. */
(()=>{const added=[
  {
    "track": "reason",
    "id": "mechanisms-inference-rule",
    "title": "Modus tollens and conditional reasoning",
    "level": "Research",
    "body": "Modus tollens is a deductively valid inference from the premises P implies Q and not Q to the conclusion not P. If P were true, the first premise would require Q to be true, contradicting the second premise. It is different from denying the antecedent, which takes not P and incorrectly infers not Q from the same conditional. A valid inference can still have a false conclusion if its premises are false. In empirical applications, a conditional often depends on background assumptions, so a failed prediction may challenge the combined assumptions rather than uniquely disprove one isolated hypothesis.\n\nWorked example: If a positive integer is divisible by six, it is divisible by three. Since fourteen is not divisible by three, fourteen cannot be divisible by six.\n\nCase analysis: A fictional examiner knows that every valid code in a toy system has even length. A candidate has odd length. Can the examiner infer that the candidate is invalid under this rule? Yes. The required consequence fails, so the candidate cannot satisfy the stated validity condition.",
    "example": "If a positive integer is divisible by six, it is divisible by three. Since fourteen is not divisible by three, fourteen cannot be divisible by six.",
    "task": "Express the toy rule as a conditional. Apply modus tollens to the odd-length candidate. Give a counterexample to denying the antecedent.",
    "question": "Which conclusion follows from P→Q and ¬Q?",
    "options": [
      "¬P",
      "P",
      "Q"
    ],
    "answer": 0,
    "why": "Assuming P would entail Q, contradicting ¬Q.",
    "objective": "Express the toy rule as a conditional. Give a counterexample to denying the antecedent.",
    "misconception": "Validity of an inference does not establish the truth of its premises.",
    "review": "original; independent review pending"
  },
  {
    "track": "systems",
    "id": "mechanisms-branching-process",
    "title": "Branching processes and extinction probability",
    "level": "Research",
    "body": "A Galton–Watson branching process describes a population of independent individuals, each producing a random number of descendants according to a common distribution. Starting with one individual, its eventual extinction probability q is the smallest solution in [0,1] of q=G(q), where G is the offspring probability generating function. The equation follows because extinction requires every descendant lineage to die out. The mean offspring number governs the usual subcritical and supercritical regimes, but the full distribution matters for the extinction probability. Under standard assumptions, mean greater than one allows survival with positive probability; it does not guarantee survival of any particular lineage.\n\nWorked example: If offspring number is zero with probability one third and two with probability two thirds, q=1/3+(2/3)q² has roots 0.5 and 1. The extinction probability is 0.5.\n\nCase analysis: A fictional colony has expected offspring count above one but begins with a single individual. Must the colony survive forever? No. Early generations can still produce no descendants, so extinction can occur despite expected growth.",
    "example": "If offspring number is zero with probability one third and two with probability two thirds, q=1/3+(2/3)q² has roots 0.5 and 1. The extinction probability is 0.5.",
    "task": "Write the offspring generating function. Solve the fixed-point equation. Explain why the smaller root is selected.",
    "question": "What is the extinction probability in the example?",
    "options": [
      "1",
      "0.5",
      "0"
    ],
    "answer": 1,
    "why": "The smaller fixed point of the generating function in the unit interval is one half.",
    "objective": "Write the offspring generating function. Explain why the smaller root is selected.",
    "misconception": "Expected growth is not certainty of survival.",
    "review": "original; independent review pending"
  },
  {
    "track": "quant",
    "id": "mechanisms-euler-integration",
    "title": "Forward Euler integration of differential equations",
    "level": "Research",
    "body": "Forward Euler's method approximates the solution to an initial-value differential equation y′=f(t,y) by the update yₙ₊₁=yₙ+h f(tₙ,yₙ), where h is the time step. The method uses the current derivative to approximate the change over the next step. For sufficiently smooth well-posed problems on a fixed interval, the local truncation error is generally of order h² and accumulated global error of order h. Stability imposes additional restrictions: even an equation with a decaying exact solution may yield oscillating or growing numerical approximations if the step is too large. Accuracy therefore requires checking both step refinement and stability.\n\nWorked example: For y′=−2y with y(0)=1 and h=0.1, the first two Euler values are 0.8 and 0.64. The exact value at t=0.2 is exp(−0.4), approximately 0.6703.\n\nCase analysis: A virtual numerical model of decay uses a step h=1.1 for y′=−2y. Will the computed values necessarily decay in magnitude? No. The update factor is 1−2h=−1.2, whose magnitude exceeds one.",
    "example": "For y′=−2y with y(0)=1 and h=0.1, the first two Euler values are 0.8 and 0.64. The exact value at t=0.2 is exp(−0.4), approximately 0.6703.",
    "task": "Calculate three Euler steps with h=0.1. Compare with the exact exponential solution. Repeat over the same time interval with h=0.05.",
    "question": "What is the first Euler approximation with h=0.1 in the example?",
    "options": [
      "0.2",
      "0.8",
      "1.2"
    ],
    "answer": 1,
    "why": "The initial value is reduced by 0.1 times twice its value.",
    "objective": "Calculate three Euler steps with h=0.1. Repeat over the same time interval with h=0.05.",
    "misconception": "A small local truncation error does not automatically ensure stability.",
    "review": "original; independent review pending"
  },
  {
    "track": "science",
    "id": "mechanisms-henry-law",
    "title": "Henry's law and dissolved gas equilibrium",
    "level": "Research",
    "body": "Henry's law describes a limiting relation between dissolved gas concentration and its partial pressure above a liquid at a specified temperature. Using the concentration-per-pressure convention, c=kH p, where kH has units of concentration divided by pressure. Other conventions define reciprocal or differently normalized constants, so their numerical values cannot be interchanged without checking units. The proportionality is most suitable for sufficiently dilute solutions and gases that do not substantially react with the solvent. Temperature, solvent composition and chemical reactions may affect actual solubility. An equilibrium concentration says nothing by itself about how rapidly gas enters or leaves a liquid.\n\nWorked example: In a hypothetical dilute system with kH=0.02 mol/(L·bar), a gas partial pressure of 0.5 bar gives an equilibrium concentration of 0.01 mol/L.\n\nCase analysis: A virtual sealed vessel doubles the gas partial pressure while holding temperature and solvent conditions fixed. Does the equilibrium dissolved concentration double under the stated law? Yes, in the dilute proportionality regime; the time required to approach equilibrium is a separate question.",
    "example": "In a hypothetical dilute system with kH=0.02 mol/(L·bar), a gas partial pressure of 0.5 bar gives an equilibrium concentration of 0.01 mol/L.",
    "task": "Identify the units of the given Henry constant. Calculate concentration at 0.25 bar. Explain why the law cannot predict equilibration time.",
    "question": "What is the concentration for the example?",
    "options": [
      "0.01 mol/L",
      "0.04 mol/L",
      "0.5 mol/L"
    ],
    "answer": 0,
    "why": "Multiply 0.02 mol/(L·bar) by 0.5 bar.",
    "objective": "Identify the units of the given Henry constant. Explain why the law cannot predict equilibration time.",
    "misconception": "Henry constants use different conventions; verify units before calculating.",
    "review": "original; independent review pending"
  },
  {
    "track": "build",
    "id": "mechanisms-heat-exchanger",
    "title": "Heat exchanger effectiveness and energy balance",
    "level": "Research",
    "body": "A steady heat exchanger transfers energy between fluid streams without requiring them to mix. For a stream with approximately constant specific heat, its heat-capacity rate C is mass flow rate times specific heat. Neglecting heat loss to the environment and phase change, the heat lost by the hot stream equals that gained by the cold stream. The maximum possible heat transfer in the standard two-stream effectiveness model is Cmin times the difference between hot and cold inlet temperatures. Effectiveness is actual heat transfer divided by this maximum. It depends on geometry, flow configuration and thermal conductance; a simple energy balance alone cannot determine actual effectiveness.\n\nWorked example: For hot and cold capacity rates of 200 and 100 W/K and inlet temperatures of 80 and 20 °C, maximum heat transfer is 6000 W. At effectiveness 0.5, actual transfer is 3000 W.\n\nCase analysis: A fictional exchanger has a cold stream with smaller heat-capacity rate than its hot stream. Can the maximum transfer be calculated using the larger rate instead? No. The smaller heat-capacity rate constrains the maximum under the specified model.",
    "example": "For hot and cold capacity rates of 200 and 100 W/K and inlet temperatures of 80 and 20 °C, maximum heat transfer is 6000 W. At effectiveness 0.5, actual transfer is 3000 W.",
    "task": "Calculate the maximum heat transfer. Compute both outlet temperatures assuming constant heat capacities. Check that hot-stream energy loss equals cold-stream gain.",
    "question": "What is actual heat transfer in the example?",
    "options": [
      "6000 W",
      "3000 W",
      "12000 W"
    ],
    "answer": 1,
    "why": "Multiply maximum heat transfer of 6000 W by effectiveness 0.5.",
    "objective": "Calculate the maximum heat transfer. Check that hot-stream energy loss equals cold-stream gain.",
    "misconception": "Effectiveness is not identical to an exchanger's energy conservation balance.",
    "review": "original; independent review pending"
  },
  {
    "track": "human",
    "id": "mechanisms-moral-disengagement",
    "title": "Moral disengagement and responsibility attribution",
    "level": "Research",
    "body": "Albert Bandura's account of moral disengagement examines how people can suspend ordinary self-regulatory moral constraints through cognitive and social mechanisms. Examples include euphemistic labeling, displacement of responsibility, diffusion of responsibility and minimizing harmful consequences. These mechanisms may help explain why a person participates in conduct that conflicts with previously expressed standards. An explanation of behavior is not a justification of it, and identifying a mechanism in a hypothetical case is different from diagnosing a real person's mental state. Accountability can be strengthened by making individual decisions traceable, describing consequences accurately and allowing people to challenge questionable group norms.\n\nWorked example: A fictional committee labels an unfair exclusion as routine optimization and assumes no member is personally responsible because the decision was collective.\n\nCase analysis: A hypothetical team distributes a questionable task among many participants so each believes someone else is accountable. Which possible mechanism does this illustrate? Diffusion of responsibility: perceived accountability is spread across the group, potentially weakening individual self-regulation.",
    "example": "A fictional committee labels an unfair exclusion as routine optimization and assumes no member is personally responsible because the decision was collective.",
    "task": "Identify the euphemistic description in the committee case. Explain the distinction between diffusion and displacement of responsibility. Propose a procedure for transparent accountability.",
    "question": "Which action most directly counters diffusion of responsibility?",
    "options": [
      "Assigning clear individual accountability",
      "Using less precise labels",
      "Concealing consequences"
    ],
    "answer": 0,
    "why": "Explicit responsibility makes it harder to treat collective action as exempt from individual scrutiny.",
    "objective": "Identify the euphemistic description in the committee case. Propose a procedure for transparent accountability.",
    "misconception": "Explaining a mechanism does not excuse harmful conduct.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "mechanisms-amortized-array",
    "title": "Dynamic arrays and amortized insertion cost",
    "level": "Research",
    "body": "A dynamic array maintains allocated capacity beyond its current number of stored elements. Appending typically writes one element, but when capacity is exhausted the implementation may allocate a larger array and copy existing elements. With geometric capacity growth, such as doubling, the total number of copies across many appends is bounded by a geometric series proportional to the number of elements inserted. Thus an individual append can cost linear time while the amortized cost per append is constant. Amortized analysis concerns a sequence of operations rather than probability or expected input distribution. Memory allocation costs and shrinking policies can affect practical performance.\n\nWorked example: Starting with capacity one, eight appends under doubling trigger copies of one, two and four existing elements, for seven copies in addition to eight new writes.\n\nCase analysis: A virtual data structure has one slow append that copies thousands of elements. Does that contradict the constant amortized bound? No. Occasional expensive operations are accounted for across the complete insertion sequence.",
    "example": "Starting with capacity one, eight appends under doubling trigger copies of one, two and four existing elements, for seven copies in addition to eight new writes.",
    "task": "Trace capacities for the first eight insertions. Count ordinary writes and copies separately. Explain why additive growth by one is less efficient.",
    "question": "How many existing elements are copied in the eight-append example?",
    "options": [
      "8",
      "7",
      "16"
    ],
    "answer": 1,
    "why": "Capacity grows at sizes one, two and four, so the copy count is 1+2+4=7.",
    "objective": "Trace capacities for the first eight insertions. Explain why additive growth by one is less efficient.",
    "misconception": "Amortized constant cost is not a worst-case bound for each operation.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "mechanisms-inductor-energy",
    "title": "Inductance and magnetic energy storage",
    "level": "Research",
    "body": "An ideal linear inductor relates its voltage to the rate of change of current through v=L di/dt under the passive sign convention. Inductance L depends on geometry and magnetic properties, and its SI unit is the henry. The instantaneous power absorbed is vi=L i di/dt, giving stored magnetic energy U=Li²/2 when integrating from zero current. A constant current through an ideal inductor produces zero voltage even while magnetic energy is stored. Real coils have resistance, parasitic capacitance and magnetic core losses; nonlinear magnetic materials can violate constant inductance assumptions. Current continuity under finite applied voltage follows directly from the ideal differential relation.\n\nWorked example: An ideal 0.2 H inductor carrying 3 A stores 0.5×0.2×9=0.9 J of magnetic energy.\n\nCase analysis: A simulated inductor carries a steady nonzero current. Must its ideal terminal voltage remain nonzero to maintain the stored energy? No. The ideal voltage depends on current change, which is zero for constant current.",
    "example": "An ideal 0.2 H inductor carrying 3 A stores 0.5×0.2×9=0.9 J of magnetic energy.",
    "task": "Compute the given stored energy. Double current and compute the energy ratio. Find the voltage for a current ramp of 5 A/s.",
    "question": "How much energy is stored in the example?",
    "options": [
      "0.9 J",
      "0.6 J",
      "1.8 J"
    ],
    "answer": 0,
    "why": "Apply one half times inductance times current squared.",
    "objective": "Compute the given stored energy. Find the voltage for a current ramp of 5 A/s.",
    "misconception": "Zero ideal voltage does not imply zero stored magnetic energy.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "mechanisms-bottleneck-sampling",
    "title": "Population bottlenecks and genetic diversity loss",
    "level": "Research",
    "body": "A population bottleneck is a substantial reduction in population size that can alter genetic diversity through sampling and genetic drift. Even if census size later recovers, alleles lost during the bottleneck do not automatically return. Under an ideal diploid Wright–Fisher model with constant effective size Ne and no mutation, migration or selection, expected heterozygosity declines by a factor 1−1/(2Ne) each generation. Effective population size is a modeling quantity that can differ from census size because of reproductive variation and demographic structure. Allelic richness and heterozygosity can respond differently, and observed low diversity alone does not uniquely identify a past bottleneck.\n\nWorked example: With effective size ten, initial expected heterozygosity 0.6 becomes 0.6×0.95=0.57 after one generation under the ideal model.\n\nCase analysis: A fictional population rebounds numerically after a brief bottleneck. Does the recovery in census size guarantee recovery of every lost allele? No. Lost variation requires sources such as mutation or migration to reappear; numerical growth alone does not restore it.",
    "example": "With effective size ten, initial expected heterozygosity 0.6 becomes 0.6×0.95=0.57 after one generation under the ideal model.",
    "task": "Compute the one-generation retention factor. Calculate expected heterozygosity after two generations at the same size. Explain why effective and census size can differ.",
    "question": "What is expected heterozygosity after one modeled generation?",
    "options": [
      "0.57",
      "0.6",
      "0.3"
    ],
    "answer": 0,
    "why": "The retention factor is 1−1/20=0.95; multiply by 0.6.",
    "objective": "Compute the one-generation retention factor. Explain why effective and census size can differ.",
    "misconception": "A demographic rebound is not necessarily a genetic recovery.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "mechanisms-unit-hydrograph",
    "title": "Unit hydrographs and linear runoff response",
    "level": "Research",
    "body": "A unit hydrograph represents the direct runoff discharge response of a catchment to one unit depth of effective rainfall distributed uniformly over a specified duration and area. Under the conventional linear time-invariant approximation, responses to successive equal-duration rainfall pulses can be scaled and superposed. The resulting discrete convolution estimates a direct runoff hydrograph. Integrating discharge over time gives runoff volume, which should correspond to the effective rainfall volume under consistent units. Real catchments may respond nonlinearly as antecedent moisture, storage and routing conditions change. Baseflow and rainfall losses must be treated separately when applying this simplified model.\n\nWorked example: A hypothetical unit response is [0,2,1,0] in discharge units for one rainfall unit. Two simultaneous rainfall units produce [0,4,2,0] under linear scaling.\n\nCase analysis: A virtual catchment receives a second equal rainfall pulse one time step later. Can the second response simply be added without shifting its timing? No. The response to the later pulse must be shifted by one time step before superposition.",
    "example": "A hypothetical unit response is [0,2,1,0] in discharge units for one rainfall unit. Two simultaneous rainfall units produce [0,4,2,0] under linear scaling.",
    "task": "Scale the unit response by two. Shift a single unit response by one time step. Add original and shifted responses elementwise.",
    "question": "What is the peak of the example response to two simultaneous units?",
    "options": [
      "2",
      "4",
      "6"
    ],
    "answer": 1,
    "why": "Linear scaling doubles the original peak of two discharge units.",
    "objective": "Scale the unit response by two. Add original and shifted responses elementwise.",
    "misconception": "Linear superposition assumes consistent catchment response conditions.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "mechanisms-income-substitution",
    "title": "Substitution and income effects of price changes",
    "level": "Research",
    "body": "A change in the price of a good changes relative prices and the purchasing power of a fixed nominal income. The Hicksian substitution effect compares choices before and after the price change while compensating income to maintain the original utility level. Under standard consumer optimization, a fall in a good's own price cannot reduce its compensated demand. The income effect instead captures the change associated with purchasing power. For a normal good, higher real purchasing power tends to increase demand; for an inferior good it can reduce demand. In an exceptional Giffen case, the adverse income effect outweighs the substitution effect so uncompensated demand rises with price.\n\nWorked example: In a hypothetical household budget, a fall in the price of a normal staple makes it relatively cheaper and increases real purchasing power, so both effects weakly favor greater consumption of that staple.\n\nCase analysis: A fictional inferior good becomes cheaper, and the household can afford a broader range of alternatives. Must its income and substitution effects point in the same direction? No. The compensated substitution effect favors the cheaper good, while the income effect can oppose it for an inferior good.",
    "example": "In a hypothetical household budget, a fall in the price of a normal staple makes it relatively cheaper and increases real purchasing power, so both effects weakly favor greater consumption of that staple.",
    "task": "Draw a budget constraint before and after a price decrease. Explain the compensated comparison verbally. Distinguish normal and inferior good income effects.",
    "question": "What does the Hicksian substitution effect hold fixed?",
    "options": [
      "Original utility level",
      "Original nominal income",
      "Original prices"
    ],
    "answer": 0,
    "why": "Compensation preserves the original utility level while relative prices change.",
    "objective": "Draw a budget constraint before and after a price decrease. Distinguish normal and inferior good income effects.",
    "misconception": "Inferior goods are not automatically Giffen goods.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "mechanisms-measurement-invariance",
    "title": "Measurement invariance and group comparisons",
    "level": "Research",
    "body": "Measurement invariance examines whether an instrument relates observed responses to an underlying construct comparably across groups or occasions. In a common factor-model framework, configural invariance concerns the same factor pattern, metric invariance concerns equality of factor loadings, and scalar invariance additionally concerns equality of intercepts for continuous indicators. Comparing latent means usually requires adequate scalar invariance or a defensible partial-invariance approach with identification conditions. Ordinal indicators use related but distinct threshold formulations. Good fit in each group separately does not prove comparability of measurement parameters. Researchers should examine model assumptions, substantive item interpretation and sensitivity to departures from invariance.\n\nWorked example: A fictional questionnaire item has the same relationship to an underlying skill in two groups but a systematically different intercept. The observed group mean difference can partly reflect that item offset rather than the latent skill.\n\nCase analysis: A hypothetical evaluator observes different raw questionnaire totals across two groups without checking how items function. Can the difference automatically be interpreted as a difference in the latent construct? No. Group-dependent item functioning or measurement parameters could contribute to the observed gap.",
    "example": "A fictional questionnaire item has the same relationship to an underlying skill in two groups but a systematically different intercept. The observed group mean difference can partly reflect that item offset rather than the latent skill.",
    "task": "Distinguish the three levels of invariance. Explain how an intercept difference can alter observed means. Propose a sensitivity check for a fictional questionnaire.",
    "question": "Which level adds equality of intercepts in the stated continuous factor-model framework?",
    "options": [
      "Configural",
      "Metric",
      "Scalar"
    ],
    "answer": 2,
    "why": "Scalar invariance adds intercept equality to the earlier factor-pattern and loading constraints.",
    "objective": "Distinguish the three levels of invariance. Propose a sensitivity check for a fictional questionnaire.",
    "misconception": "Reliable scores alone do not guarantee comparable measurement across groups.",
    "review": "original; independent review pending"
  }
],titles={
  "reason": "Modus tollens and conditional reasoning",
  "systems": "Branching processes and extinction probability",
  "quant": "Forward Euler integration of differential equations",
  "science": "Henry's law and dissolved gas equilibrium",
  "build": "Heat exchanger effectiveness and energy balance",
  "human": "Moral disengagement and responsibility attribution",
  "compute": "Dynamic arrays and amortized insertion cost",
  "physical": "Inductance and magnetic energy storage",
  "bio": "Population bottlenecks and genetic diversity loss",
  "earth": "Unit hydrographs and linear runoff response",
  "economics": "Substitution and income effects of price changes",
  "research": "Measurement invariance and group comparisons"
};LESSONS.push(...added);for(const d of globalThis.ORIGIN_ADVANCED_PATHS){const items=added.filter(l=>l.track===d.track);d.paths.push({id:d.track+'-mechanisms-measurement',title:titles[d.track],lessons:items.map(({id,title,level})=>({id,title,level}))})}})();

/* Completion series: foundations and analysis; independent review pending. */
(()=>{const added=[
  {
    "track": "reason",
    "id": "completion-modus-ponens",
    "title": "Modus ponens and valid detachment",
    "level": "Research",
    "body": "Modus ponens is the inference from P implies Q and P to Q. The conditional excludes the case where P holds and Q fails, so the two premises together force Q. The rule does not license affirming the consequent: observing Q does not establish P when other sufficient conditions exist. In ordinary arguments the conditional may be uncertain, underspecified or merely statistical. A deductively valid form therefore needs independently supported premises before it warrants accepting its conclusion.\n\nWorked example: Every multiple of ten is even. Thirty is a multiple of ten, so thirty is even.\n\nCase analysis: A fictional classifier marks every square as a rectangle, and a displayed figure is a rectangle. Must it be a square? No. The reverse implication fails because nonsquare rectangles exist.",
    "example": "Every multiple of ten is even. Thirty is a multiple of ten, so thirty is even.",
    "task": "Symbolize the multiples-of-ten argument. Construct a counterexample to affirming the consequent. Explain why validity and soundness differ.",
    "question": "What follows from P→Q and P?",
    "options": [
      "Q",
      "¬Q",
      "¬P"
    ],
    "answer": 0,
    "why": "The conditional requires Q whenever P holds.",
    "objective": "Symbolize the multiples-of-ten argument. Explain why validity and soundness differ.",
    "misconception": "Observing the consequent does not prove the antecedent.",
    "review": "original; independent review pending"
  },
  {
    "track": "reason",
    "id": "completion-scope-ambiguity",
    "title": "Scope ambiguity in ordinary language",
    "level": "Research",
    "body": "The scope of a logical operator determines which parts of a statement it governs. Ambiguity arises when natural language admits several structurally different interpretations. Negation, quantification and modal expressions are frequent sources of such ambiguity. A careful argument replaces the ambiguous sentence with explicit alternatives, then determines which interpretation is supported by context. Two sentences using the same words can have different truth conditions if the operators bind differently. Formal notation helps reveal the distinction but cannot determine intended meaning without contextual evidence.\n\nWorked example: Not every student passed means at least one student did not pass; it does not mean every student failed.\n\nCase analysis: A virtual report states that not all sensors are working. Does that establish that none are working? No. At least one fails, but others may work.",
    "example": "Not every student passed means at least one student did not pass; it does not mean every student failed.",
    "task": "Write two interpretations of a sentence containing all and not. Construct a mixed population separating them. Identify the interpretation supported by the report.",
    "question": "Which statement is equivalent to ¬∀x P(x) in classical logic?",
    "options": [
      "∀x ¬P(x)",
      "∃x ¬P(x)",
      "¬∃x P(x)"
    ],
    "answer": 1,
    "why": "Negating a universal yields an existential counterexample.",
    "objective": "Write two interpretations of a sentence containing all and not. Identify the interpretation supported by the report.",
    "misconception": "Negating all is not the same as negating each.",
    "review": "original; independent review pending"
  },
  {
    "track": "reason",
    "id": "completion-argument-mapping",
    "title": "Argument maps and linked premises",
    "level": "Research",
    "body": "An argument map represents claims as nodes and support or objection relations as connections. Linked premises support a conclusion jointly, so neither premise may be sufficient on its own. Convergent premises provide distinct lines of support that may remain informative if another line fails. The structure is not determined merely by the order in which sentences appear. Mapping helps identify missing warrants, circular support and objections directed at specific premises rather than the ultimate conclusion. A map records proposed relations; it does not establish that the represented reasoning is valid or factually sound.\n\nWorked example: A rule that all mammals breathe air and the claim that whales are mammals jointly support the conclusion that whales breathe air.\n\nCase analysis: A fictional reviewer rejects one of two independent records supporting an event. Must the other record become irrelevant? No. Convergent evidence can retain its own evidential contribution.",
    "example": "A rule that all mammals breathe air and the claim that whales are mammals jointly support the conclusion that whales breathe air.",
    "task": "Draw the mammal argument with two linked premises. Draw two independent reports as convergent support. Identify where a factual objection would attach.",
    "question": "Which structure requires premises to work together?",
    "options": [
      "Independent convergence",
      "An unsupported claim",
      "Linked support"
    ],
    "answer": 2,
    "why": "Linked premises jointly provide the intended inference.",
    "objective": "Draw the mammal argument with two linked premises. Identify where a factual objection would attach.",
    "misconception": "A visually elaborate argument map does not prove the claims.",
    "review": "original; independent review pending"
  },
  {
    "track": "reason",
    "id": "completion-base-rate-neglect",
    "title": "Base-rate neglect and diagnostic judgments",
    "level": "Research",
    "body": "Diagnostic evidence should be evaluated relative to the prior frequency of the relevant condition. A positive result from a test with high sensitivity and specificity may still leave substantial uncertainty when the condition is rare. Natural-frequency tables make the comparison transparent by counting expected true positives and false positives within the same reference population. The posterior probability depends on the prevalence and test characteristics, not sensitivity alone. Choosing a reference population matters because its prior rate may differ from the population in which a test was originally evaluated.\n\nWorked example: Among 1000 hypothetical cases, 10 have a condition. A test detects nine of them and falsely flags 99 of the other 990; nine of 108 flagged cases have the condition.\n\nCase analysis: A virtual screening tool detects ninety percent of true cases. Does that imply ninety percent of positive results are true cases? No. The number of false positives and the underlying prevalence also matter.",
    "example": "Among 1000 hypothetical cases, 10 have a condition. A test detects nine of them and falsely flags 99 of the other 990; nine of 108 flagged cases have the condition.",
    "task": "Construct the two-by-two frequency table. Compute the positive predictive proportion. Repeat with prevalence ten percent and unchanged test rates.",
    "question": "What is the positive predictive proportion in the example?",
    "options": [
      "9/108",
      "9/10",
      "99/990"
    ],
    "answer": 0,
    "why": "The denominator includes all positive results, both true and false.",
    "objective": "Construct the two-by-two frequency table. Repeat with prevalence ten percent and unchanged test rates.",
    "misconception": "Sensitivity reverses the conditioning direction of positive predictive value.",
    "review": "original; independent review pending"
  },
  {
    "track": "reason",
    "id": "completion-defeasible-defaults",
    "title": "Defeasible reasoning and exception handling",
    "level": "Research",
    "body": "A defeasible inference licenses a provisional conclusion that can be withdrawn when relevant new information appears. Defaults summarize typical relationships without treating them as exceptionless universal laws. Unlike classical monotonic consequence, where adding premises cannot invalidate an established entailment, a default reasoning system may revise conclusions when a more specific exception is learned. Such revision need not indicate irrationality; it can reflect the difference between a reasonable provisional inference and a guaranteed conclusion. Explicit exception rules and priorities help prevent incompatible defaults from being applied without explanation.\n\nWorked example: A default that birds fly supports expecting an unfamiliar bird to fly; identifying it as a penguin defeats that expectation.\n\nCase analysis: A fictional knowledge base learns a new exception to an earlier default. Must it preserve its earlier provisional conclusion? No. The exception can legitimately defeat the default.",
    "example": "A default that birds fly supports expecting an unfamiliar bird to fly; identifying it as a penguin defeats that expectation.",
    "task": "Write the bird default and its penguin exception. Distinguish the default from a universal implication. Describe how the conclusion changes after new evidence.",
    "question": "What distinguishes defeasible reasoning?",
    "options": [
      "Every inference is irreversible",
      "Relevant new information can withdraw a conclusion",
      "All defaults are universal laws"
    ],
    "answer": 1,
    "why": "Defaults are revisable when exceptions or stronger reasons arise.",
    "objective": "Write the bird default and its penguin exception. Describe how the conclusion changes after new evidence.",
    "misconception": "A default is not a deductive guarantee.",
    "review": "original; independent review pending"
  },
  {
    "track": "systems",
    "id": "completion-eulerian-network",
    "title": "Eulerian circuits and edge traversal",
    "level": "Research",
    "body": "An Eulerian circuit in a graph is a closed walk that uses each edge exactly once. For a finite undirected graph whose nonisolated vertices are connected, such a circuit exists exactly when every vertex has even degree. Each visit to an intermediate vertex pairs an incoming edge with an outgoing edge, explaining the parity requirement. The connectivity condition prevents separate edge-containing components from being traversed in one walk. This is an edge-coverage problem, unlike a Hamiltonian cycle which aims to visit vertices exactly once. Directed graphs require different degree-balance conditions.\n\nWorked example: A square with four edges has degree two at every vertex and admits a circuit around its perimeter.\n\nCase analysis: A fictional route inspector adds one diagonal to the square. Does the modified graph still admit a closed Eulerian circuit? No. The diagonal makes its two endpoints odd-degree vertices.",
    "example": "A square with four edges has degree two at every vertex and admits a circuit around its perimeter.",
    "task": "Draw the square and add a diagonal. Compute each degree. Find an open traversal beginning and ending at the odd vertices.",
    "question": "Which condition is required for an undirected Eulerian circuit?",
    "options": [
      "All edges have equal length",
      "Every vertex has degree one",
      "All nonisolated vertices have even degree"
    ],
    "answer": 2,
    "why": "A closed edge traversal pairs incident edges at each vertex.",
    "objective": "Draw the square and add a diagonal. Find an open traversal beginning and ending at the odd vertices.",
    "misconception": "Eulerian edge coverage is not Hamiltonian vertex coverage.",
    "review": "original; independent review pending"
  },
  {
    "track": "systems",
    "id": "completion-feedback-gain",
    "title": "Feedback sensitivity and closed-loop gain",
    "level": "Research",
    "body": "A simple negative feedback system compares an input reference with a fraction of the output, producing an error that drives a forward gain. In a static scalar model y=A(r−βy), solving gives closed-loop gain A/(1+Aβ). For positive A and β, increasing forward gain makes the closed-loop response less sensitive to proportional changes in A. This static result does not establish dynamical stability, because delays and frequency-dependent phase shifts can convert corrective feedback into amplification of disturbances. Real controllers also have saturation and measurement noise.\n\nWorked example: For A=10 and β=0.2, closed-loop gain is 10/3, approximately 3.33, compared with open-loop gain ten.\n\nCase analysis: A virtual controller increases gain while retaining a long delay. Does the static gain formula prove the controller remains stable? No. Stability requires analysis of the dynamic loop, including delay.",
    "example": "For A=10 and β=0.2, closed-loop gain is 10/3, approximately 3.33, compared with open-loop gain ten.",
    "task": "Solve the scalar feedback equation. Compute the closed-loop gain at A=10 and A=20. Explain how delay can invalidate a static stability inference.",
    "question": "What is the static closed-loop gain when A=4 and β=0.5?",
    "options": [
      "4/3",
      "4",
      "2"
    ],
    "answer": 0,
    "why": "The denominator is 1+4×0.5=3.",
    "objective": "Solve the scalar feedback equation. Explain how delay can invalidate a static stability inference.",
    "misconception": "Negative feedback is not an unconditional guarantee of stability.",
    "review": "original; independent review pending"
  },
  {
    "track": "systems",
    "id": "completion-renewal-residual",
    "title": "Residual waiting time and the inspection paradox",
    "level": "Research",
    "body": "When an observer samples a renewal process at a random time, longer intervals are more likely to contain the observation than shorter intervals. This length-biased sampling is the basis of the inspection paradox. For independent identically distributed positive interarrival times with finite second moment, the stationary mean residual waiting time in continuous time is E[T²]/(2E[T]). It need not equal half the mean interval because interval variability matters. The formula assumes a stationary observation regime; sampling specifically at renewal instants creates a different distribution.\n\nWorked example: For intervals of one and three minutes with equal probability, E[T]=2 and E[T²]=5, giving mean residual wait 1.25 minutes.\n\nCase analysis: A fictional passenger arrives at a stop at a random time rather than just after a departure. Are short and long intervals equally likely to contain that arrival? No. Longer intervals occupy more clock time and are more likely to be sampled.",
    "example": "For intervals of one and three minutes with equal probability, E[T]=2 and E[T²]=5, giving mean residual wait 1.25 minutes.",
    "task": "Compute the first two moments of the example intervals. Evaluate the residual-time formula. Compare with fixed intervals of two minutes.",
    "question": "What is mean residual waiting time for fixed intervals of four minutes?",
    "options": [
      "4 minutes",
      "2 minutes",
      "8 minutes"
    ],
    "answer": 1,
    "why": "With constant interval length, a random arrival is uniformly located within the interval.",
    "objective": "Compute the first two moments of the example intervals. Compare with fixed intervals of two minutes.",
    "misconception": "Sampling at random times differs from sampling at event boundaries.",
    "review": "original; independent review pending"
  },
  {
    "track": "systems",
    "id": "completion-network-assortativity",
    "title": "Degree assortativity and mixing patterns",
    "level": "Research",
    "body": "Degree assortativity measures the tendency of connected vertices to have similar degrees. In a standard undirected formulation it is the correlation between endpoint degrees across sampled edges, with endpoints treated symmetrically. Positive values indicate that high-degree vertices tend to connect to high-degree vertices and low-degree vertices to low-degree vertices; negative values indicate opposite-degree mixing. The statistic is undefined if the relevant endpoint degrees have no variation. It compresses a full topology into one number, so networks with identical assortativity can differ in clustering, component structure or resilience.\n\nWorked example: In an ideal star every edge joins the high-degree center to a degree-one leaf, producing perfectly negative degree mixing under the standard symmetric correlation convention when the center degree exceeds one.\n\nCase analysis: A virtual analyst measures positive assortativity in a network. Does that establish the network has one connected component? No. Mixing patterns do not determine the number of components.",
    "example": "In an ideal star every edge joins the high-degree center to a degree-one leaf, producing perfectly negative degree mixing under the standard symmetric correlation convention when the center degree exceeds one.",
    "task": "List endpoint degree pairs for a five-vertex star. Compare with a path graph. Explain why a regular graph can have undefined degree correlation.",
    "question": "What does negative degree assortativity describe?",
    "options": [
      "Absence of all hubs",
      "Identical degree at every vertex",
      "Tendency toward unlike endpoint degrees"
    ],
    "answer": 2,
    "why": "A negative correlation reflects unlike endpoint degree pairing.",
    "objective": "List endpoint degree pairs for a five-vertex star. Explain why a regular graph can have undefined degree correlation.",
    "misconception": "Assortativity alone does not characterize a network's topology.",
    "review": "original; independent review pending"
  },
  {
    "track": "systems",
    "id": "completion-inventory-bullwhip",
    "title": "Demand forecasting and the bullwhip effect",
    "level": "Research",
    "body": "The bullwhip effect describes amplification of order variability as information and ordering decisions propagate upstream through a supply chain. Forecast updating, batching, lead times and reactions to temporary shortages can cause orders to fluctuate more than final consumer demand. One simple diagnostic compares the variance of upstream orders with the variance of downstream demand measured over compatible intervals. A ratio exceeding one indicates amplification in that comparison. It does not identify which mechanism caused it. Information sharing and carefully designed replenishment rules may reduce amplification, while external disruptions and changing demand regimes complicate interpretation.\n\nWorked example: If downstream demand has variance four units squared and upstream orders have variance sixteen, the variance ratio is four.\n\nCase analysis: A fictional supplier observes nearly constant customer purchases but highly irregular retailer orders. Must the upstream pattern reflect equivalent volatility in actual customer demand? No. Replenishment decisions and aggregation can amplify fluctuations independently of purchases.",
    "example": "If downstream demand has variance four units squared and upstream orders have variance sixteen, the variance ratio is four.",
    "task": "Calculate the variance ratio. Identify one possible batching mechanism. Specify matched sampling intervals for a comparison.",
    "question": "What is the amplification ratio in the example?",
    "options": [
      "4",
      "12",
      "64"
    ],
    "answer": 0,
    "why": "Divide the upstream order variance by the downstream demand variance.",
    "objective": "Calculate the variance ratio. Specify matched sampling intervals for a comparison.",
    "misconception": "Order variability is not necessarily customer-demand variability.",
    "review": "original; independent review pending"
  },
  {
    "track": "quant",
    "id": "completion-euler-polynomial",
    "title": "Polynomial division and the remainder theorem",
    "level": "Research",
    "body": "For a polynomial p(x), division by x−a yields a quotient polynomial q(x) and a constant remainder r such that p(x)=(x−a)q(x)+r. Evaluating at x=a eliminates the product and gives r=p(a). The factor theorem follows: x−a divides p(x) exactly when p(a)=0. This identity avoids full polynomial division when only a remainder or factor check is required. It applies over ordinary polynomial coefficient fields, not to arbitrary nonpolynomial expressions. A root's multiplicity requires additional factorization or derivative information.\n\nWorked example: For p(x)=x³−2x+1, p(1)=0, so x−1 is a factor. At x=2 the remainder on division by x−2 is five.\n\nCase analysis: A virtual algebra checker finds p(3)=0. Does this alone prove that x−3 occurs twice as a factor? No. It establishes at least one factor, not its multiplicity.",
    "example": "For p(x)=x³−2x+1, p(1)=0, so x−1 is a factor. At x=2 the remainder on division by x−2 is five.",
    "task": "Evaluate the example at one and two. Divide the polynomial by x−1. Verify the quotient identity by multiplication.",
    "question": "What is the remainder when x²+1 is divided by x−2?",
    "options": [
      "3",
      "5",
      "0"
    ],
    "answer": 1,
    "why": "The remainder equals p(2)=4+1=5.",
    "objective": "Evaluate the example at one and two. Verify the quotient identity by multiplication.",
    "misconception": "A zero remainder does not determine root multiplicity.",
    "review": "original; independent review pending"
  },
  {
    "track": "quant",
    "id": "completion-gram-schmidt",
    "title": "Gram–Schmidt orthogonalization",
    "level": "Research",
    "body": "Gram–Schmidt converts a linearly independent list of vectors in an inner-product space into an orthogonal list spanning the same subspace. Beginning with the first vector, each later vector has its projections onto previously constructed orthogonal vectors subtracted. For a nonzero u, projection of v onto u is (v·u)/(u·u) times u in Euclidean space. Normalizing the resulting vectors gives an orthonormal basis. If the original list is dependent, a residual may be zero and cannot be normalized. Classical floating-point implementations can lose orthogonality for nearly dependent data.\n\nWorked example: For v₁=(1,1) and v₂=(1,0), subtracting half of (1,1) from v₂ produces (0.5,−0.5), orthogonal to v₁.\n\nCase analysis: A virtual procedure obtains a zero residual for a new vector. Can it normalize that residual to a unit vector? No. Zero has no direction and cannot be divided by its norm.",
    "example": "For v₁=(1,1) and v₂=(1,0), subtracting half of (1,1) from v₂ produces (0.5,−0.5), orthogonal to v₁.",
    "task": "Compute the projection coefficient. Verify the dot product is zero. Normalize both orthogonal vectors.",
    "question": "What is the dot product of the two orthogonal example vectors?",
    "options": [
      "1",
      "0.5",
      "0"
    ],
    "answer": 2,
    "why": "Their coordinate products sum to 0.5−0.5=0.",
    "objective": "Compute the projection coefficient. Normalize both orthogonal vectors.",
    "misconception": "Orthogonalization preserves span, not the original vector lengths.",
    "review": "original; independent review pending"
  },
  {
    "track": "quant",
    "id": "completion-conditional-expectation",
    "title": "Conditional expectation and partition averaging",
    "level": "Research",
    "body": "Conditional expectation is the mean of a random quantity given specified information. For discrete X and an event A with positive probability, E[X|A] sums each possible value weighted by its conditional probability. If events form a disjoint exhaustive partition, total expectation expresses E[X] as the sum of the conditional means weighted by the probabilities of those events. This allows complicated averages to be decomposed by regimes or subgroups. Conditional means are summaries of distributions rather than guarantees about individuals, and conditioning on a zero-probability event needs a more careful formal definition.\n\nWorked example: A fictional machine has mean output two in a mode occurring 25% of the time and six in its other mode. Overall mean output is 0.25×2+0.75×6=5.\n\nCase analysis: A virtual analyst averages the two mode means without weighting. Will this necessarily recover the overall mean? No. Modes with different probabilities must receive different weights.",
    "example": "A fictional machine has mean output two in a mode occurring 25% of the time and six in its other mode. Overall mean output is 0.25×2+0.75×6=5.",
    "task": "Calculate both weighted contributions. Compare with an unweighted mean. Repeat when the first mode occurs 50% of the time.",
    "question": "What is the overall mean in the example?",
    "options": [
      "5",
      "4",
      "8"
    ],
    "answer": 0,
    "why": "Weight the conditional means by 0.25 and 0.75.",
    "objective": "Calculate both weighted contributions. Repeat when the first mode occurs 50% of the time.",
    "misconception": "Conditional averages need the correct group probabilities.",
    "review": "original; independent review pending"
  },
  {
    "track": "quant",
    "id": "completion-chebyshev-bound",
    "title": "Chebyshev's inequality and distribution-free bounds",
    "level": "Research",
    "body": "Chebyshev's inequality bounds the probability that a random variable with finite mean μ and finite variance σ² differs from its mean by at least k standard deviations. For positive k, the probability is at most 1/k² when σ is positive. The result follows from applying Markov's inequality to the nonnegative squared deviation. It does not assume a normal distribution, making it useful when distributional shape is unknown. The resulting bound is often loose and may exceed one for small k, in which case the trivial probability bound is better. It is a guarantee under assumptions, not an estimated exact tail probability.\n\nWorked example: For mean 50 and standard deviation 4, the probability of deviation at least 12 is at most 1/9.\n\nCase analysis: A fictional analyst assumes the Chebyshev bound gives the exact probability of an extreme observation. Is this justified? No. The bound is an upper limit and may be far above the actual probability.",
    "example": "For mean 50 and standard deviation 4, the probability of deviation at least 12 is at most 1/9.",
    "task": "Convert a twelve-unit deviation into standard deviations. Calculate the bound. Compare with a three-point distribution having the stated mean and variance.",
    "question": "What is the bound for deviation at least two standard deviations?",
    "options": [
      "1/2",
      "1/4",
      "1/8"
    ],
    "answer": 1,
    "why": "Substitute k=2 into 1/k².",
    "objective": "Convert a twelve-unit deviation into standard deviations. Compare with a three-point distribution having the stated mean and variance.",
    "misconception": "An upper bound is not necessarily a sharp probability prediction.",
    "review": "original; independent review pending"
  },
  {
    "track": "quant",
    "id": "completion-power-series-radius",
    "title": "Power series and radius of convergence",
    "level": "Research",
    "body": "A power series centered at a has the form Σ cₙ(x−a)ⁿ. There is a radius of convergence R such that the series converges absolutely for distances less than R and diverges for distances greater than R. Endpoints at distance R must be considered separately. Ratio or root tests often determine the radius when their relevant limits exist. Within the open interval of convergence, power series can generally be differentiated and integrated term by term. The behavior at boundaries need not match behavior strictly inside the interval.\n\nWorked example: The geometric power series Σ xⁿ converges to 1/(1−x) for |x|<1; at x=1 and x=−1 the series does not converge.\n\nCase analysis: A virtual symbolic tool finds a radius of convergence equal to two. Does this determine convergence at both endpoints? No. Each endpoint requires a separate analysis.",
    "example": "The geometric power series Σ xⁿ converges to 1/(1−x) for |x|<1; at x=1 and x=−1 the series does not converge.",
    "task": "Identify the common ratio. Derive the open convergence interval. Check both boundary points.",
    "question": "What is the radius of Σ (x/3)ⁿ?",
    "options": [
      "1",
      "1/3",
      "3"
    ],
    "answer": 2,
    "why": "The geometric ratio must have magnitude less than one, so |x|<3.",
    "objective": "Identify the common ratio. Check both boundary points.",
    "misconception": "A radius does not settle endpoint convergence.",
    "review": "original; independent review pending"
  },
  {
    "track": "science",
    "id": "completion-raoult-law",
    "title": "Raoult's law and ideal solution vapor pressure",
    "level": "Research",
    "body": "For a liquid mixture that behaves ideally, Raoult's law relates the partial vapor pressure of component i to its liquid mole fraction xᵢ and pure-component saturation vapor pressure pᵢ*. The relation is pᵢ=xᵢpᵢ* at a specified temperature. Summing partial pressures gives the total vapor pressure under ideal gas assumptions. The vapor composition generally differs from the liquid composition because components can have different pure vapor pressures. Real mixtures may show positive or negative deviations due to intermolecular interactions, and ideal predictions need not describe azeotropes or highly nonideal systems.\n\nWorked example: A liquid mixture with equal mole fractions and pure vapor pressures 20 and 60 kPa has partial pressures 10 and 30 kPa, totaling 40 kPa.\n\nCase analysis: A fictional liquid contains equal amounts of two ideal components with unequal vapor pressures. Must the vapor contain equal mole fractions? No. The more volatile component contributes a larger fraction of the vapor.",
    "example": "A liquid mixture with equal mole fractions and pure vapor pressures 20 and 60 kPa has partial pressures 10 and 30 kPa, totaling 40 kPa.",
    "task": "Calculate both partial pressures. Compute total pressure and vapor fractions. Explain the difference between liquid and vapor composition.",
    "question": "What is the vapor mole fraction of the 60 kPa component in the example?",
    "options": [
      "0.75",
      "0.5",
      "0.25"
    ],
    "answer": 0,
    "why": "Its partial pressure is thirty of the total forty kilopascals.",
    "objective": "Calculate both partial pressures. Explain the difference between liquid and vapor composition.",
    "misconception": "Equal liquid mole fractions do not imply equal vapor mole fractions.",
    "review": "original; independent review pending"
  },
  {
    "track": "science",
    "id": "completion-beer-lambert",
    "title": "Beer–Lambert absorbance and calibration limits",
    "level": "Research",
    "body": "The Beer–Lambert relation models absorbance A as εlc for a dilute homogeneous absorbing solution, where ε is molar absorptivity, l is optical path length and c is concentration. Absorbance is defined as the negative base-ten logarithm of transmitted intensity relative to incident intensity. Under suitable conditions, plotting absorbance against concentration gives a linear calibration. Stray light, scattering, chemical association and instrumental limitations can produce deviations. A calibration should use a blank and suitable concentration range rather than assuming the theoretical linear relation is valid at every concentration.\n\nWorked example: For ε=100 L/(mol·cm), l=1 cm and c=0.002 mol/L, predicted absorbance is 0.2.\n\nCase analysis: A virtual spectrometer measures a solution well above its calibration range. Can the linear formula be used without checking for deviations? No. Extrapolation can be unreliable if the instrument or solution departs from the model.",
    "example": "For ε=100 L/(mol·cm), l=1 cm and c=0.002 mol/L, predicted absorbance is 0.2.",
    "task": "Calculate the example absorbance. Find the transmittance 10 raised to negative absorbance. Describe why a blank is useful.",
    "question": "What absorbance is predicted in the example?",
    "options": [
      "2",
      "0.2",
      "0.02"
    ],
    "answer": 1,
    "why": "Multiply absorptivity, path length and concentration.",
    "objective": "Calculate the example absorbance. Describe why a blank is useful.",
    "misconception": "Absorbance is logarithmic in transmittance, not a direct percent of light absorbed.",
    "review": "original; independent review pending"
  },
  {
    "track": "science",
    "id": "completion-electrolysis-charge",
    "title": "Faraday's laws of electrolysis and charge accounting",
    "level": "Research",
    "body": "Electrolysis links the amount of chemical transformation at an electrode to the electric charge transferred through an external circuit. For a constant current I over time t, charge is Q=It. Dividing charge by the Faraday constant, approximately 96485 coulombs per mole of electrons, gives the amount of electrons transferred. A balanced half-reaction specifies how many moles of electrons are required per mole of desired transformation. The ideal calculation assumes all charge drives that reaction; competing reactions reduce current efficiency. Charge accounting alone does not determine electrode kinetics, cell voltage or real product yield.\n\nWorked example: A hypothetical one-electron transformation receiving 964.85 C at perfect current efficiency corresponds to 0.01 mol of transformed species.\n\nCase analysis: A virtual electrochemical cell has competing reactions at the electrode. Does the total transferred charge uniquely determine the desired product amount? No. The fraction of current driving the desired reaction must also be known.",
    "example": "A hypothetical one-electron transformation receiving 964.85 C at perfect current efficiency corresponds to 0.01 mol of transformed species.",
    "task": "Compute electron amount for the example. Repeat for a two-electron transformation. Explain how current efficiency changes product yield.",
    "question": "How many moles of electrons correspond to 964.85 C?",
    "options": [
      "1",
      "100",
      "0.01"
    ],
    "answer": 2,
    "why": "Divide charge by approximately 96485 C/mol.",
    "objective": "Compute electron amount for the example. Explain how current efficiency changes product yield.",
    "misconception": "The ideal charge-to-product relation assumes a specified reaction and current efficiency.",
    "review": "original; independent review pending"
  },
  {
    "track": "science",
    "id": "completion-isotope-abundance",
    "title": "Isotopic abundance and average atomic mass",
    "level": "Research",
    "body": "An element's average atomic mass reflects the weighted mean of its isotope masses in a specified sample. Isotopes of the same element have the same proton number but differ in neutron number. For isotope masses mᵢ and abundance fractions fᵢ, the mean is Σfᵢmᵢ with fractions nonnegative and summing to one. Natural isotope abundances can vary between samples because of physical, chemical or nuclear processes. Mass numbers are integers counting nucleons, whereas precise isotope masses generally are not integers. Using rounded mass numbers can be suitable for an illustrative calculation but not for high-precision work.\n\nWorked example: A fictional element with isotopes of masses ten and twelve units at fractions 0.75 and 0.25 has average mass 10.5 units.\n\nCase analysis: A hypothetical sample has altered isotopic composition after separation. Must its average atomic mass match the original sample exactly? No. Changing isotope fractions can change the weighted average.",
    "example": "A fictional element with isotopes of masses ten and twelve units at fractions 0.75 and 0.25 has average mass 10.5 units.",
    "task": "Verify the fractions sum to one. Calculate their weighted mass contributions. Repeat using equal abundances.",
    "question": "What is the weighted mean in the example?",
    "options": [
      "10.5",
      "11",
      "12"
    ],
    "answer": 0,
    "why": "The contributions are 7.5 and 3, summing to 10.5.",
    "objective": "Verify the fractions sum to one. Repeat using equal abundances.",
    "misconception": "Atomic mass of a mixture is not generally an unweighted isotope average.",
    "review": "original; independent review pending"
  },
  {
    "track": "science",
    "id": "completion-chemical-rate-integral",
    "title": "Integrated second-order rate laws",
    "level": "Research",
    "body": "For a single-reactant reaction with disappearance rate −d[A]/dt=k[A]² and constant positive k, separating variables and integrating gives 1/[A]=1/[A]₀+kt. The reciprocal concentration is therefore linear in time under the stated kinetic model. Its half-life equals 1/(k[A]₀), so unlike ideal first-order decay the half-life depends on the initial concentration. The units of k depend on reaction order; here they are inverse concentration per unit time. Other reactions involving two reactants with unequal starting concentrations may require a different integrated expression.\n\nWorked example: For [A]₀=1 mol/L and k=0.5 L/(mol·s), the modeled concentration after two seconds is 1/(1+1)=0.5 mol/L.\n\nCase analysis: A virtual reaction begins at half the original reactant concentration with unchanged k. Does its second-order half-life remain unchanged? No. The half-life doubles because it is inversely proportional to initial concentration.",
    "example": "For [A]₀=1 mol/L and k=0.5 L/(mol·s), the modeled concentration after two seconds is 1/(1+1)=0.5 mol/L.",
    "task": "Derive the reciprocal concentration equation by separation. Calculate concentration after four seconds. Compare half-lives for two initial concentrations.",
    "question": "What is the half-life in the example?",
    "options": [
      "1 s",
      "2 s",
      "0.5 s"
    ],
    "answer": 1,
    "why": "Substitute the initial concentration and rate constant into 1/(k[A]₀).",
    "objective": "Derive the reciprocal concentration equation by separation. Compare half-lives for two initial concentrations.",
    "misconception": "Not every reaction involving two molecules follows this specific single-reactant rate law.",
    "review": "original; independent review pending"
  },
  {
    "track": "build",
    "id": "completion-strain-gauge",
    "title": "Strain gauges and resistance-based sensing",
    "level": "Research",
    "body": "A resistive strain gauge converts small mechanical deformation into a change in electrical resistance. The gauge factor GF relates fractional resistance change to axial strain ε through ΔR/R≈GF ε under its calibrated operating conditions. Strain is dimensionless, often reported in microstrain, where one microstrain is 10⁻⁶. Bridge circuits can detect the small resistance changes, but temperature dependence, bonding quality and transverse sensitivity may affect measurements. The gauge measures local deformation; inferring stress requires a material model and a suitable understanding of loading geometry.\n\nWorked example: A nominal 120 Ω gauge with factor two experiences 500 microstrain. Predicted resistance change is 120×2×0.0005=0.12 Ω.\n\nCase analysis: A fictional gauge reports local strain on a complex component. Can the reading alone determine the entire component's stress field? No. A local measurement and an appropriate constitutive and structural model are needed.",
    "example": "A nominal 120 Ω gauge with factor two experiences 500 microstrain. Predicted resistance change is 120×2×0.0005=0.12 Ω.",
    "task": "Convert 500 microstrain to a fraction. Calculate the resistance change. Identify two sources of measurement error.",
    "question": "What is the modeled resistance change in the example?",
    "options": [
      "12 Ω",
      "120 Ω",
      "0.12 Ω"
    ],
    "answer": 2,
    "why": "Convert microstrain to dimensionless strain and multiply by resistance and gauge factor.",
    "objective": "Convert 500 microstrain to a fraction. Identify two sources of measurement error.",
    "misconception": "A local strain reading is not a full structural stress analysis.",
    "review": "original; independent review pending"
  },
  {
    "track": "build",
    "id": "completion-pwm-average",
    "title": "Pulse-width modulation and average actuator voltage",
    "level": "Research",
    "body": "Pulse-width modulation controls the fraction of each period that a switching signal remains high. Its duty cycle D is the on-time divided by the total period. An ideal signal switching between zero and a fixed supply voltage V has time-average voltage DV over a complete period. Its root-mean-square voltage instead equals V√D, which matters for resistive heating. The response of a motor, filter or other load depends on its dynamics and switching frequency; an average voltage model may omit ripple and losses. Practical switching also involves finite transition times and electromagnetic effects.\n\nWorked example: A 12 V ideal pulse train with duty cycle 0.25 has average voltage 3 V and RMS voltage 6 V.\n\nCase analysis: A virtual engineer assumes a resistive load dissipates the same power at the PWM average as at the actual waveform. Is that generally correct? No. Resistive heating depends on mean squared voltage, so RMS voltage matters.",
    "example": "A 12 V ideal pulse train with duty cycle 0.25 has average voltage 3 V and RMS voltage 6 V.",
    "task": "Compute average and RMS voltage. Calculate mean power into a hypothetical 12 Ω resistor. Compare with constant 3 V operation.",
    "question": "What is the ideal average voltage in the example?",
    "options": [
      "3 V",
      "6 V",
      "12 V"
    ],
    "answer": 0,
    "why": "Multiply supply voltage by the duty cycle.",
    "objective": "Compute average and RMS voltage. Compare with constant 3 V operation.",
    "misconception": "Average voltage and RMS voltage characterize different effects.",
    "review": "original; independent review pending"
  },
  {
    "track": "build",
    "id": "completion-hydraulic-pascal",
    "title": "Hydraulic force multiplication and displacement",
    "level": "Research",
    "body": "Pascal's principle states that a pressure change applied to an enclosed fluid is transmitted throughout the fluid in ideal static conditions. For two pistons at similar elevation with negligible losses, applied pressure F₁/A₁ produces output force F₂=F₁A₂/A₁. If fluid volume is conserved, piston displacements satisfy A₁d₁=A₂d₂. Thus greater force is traded against shorter displacement; ideal work remains equal. Real hydraulic systems may include leakage, fluid compressibility, friction, height differences and pressure limitations. The simple area ratio is not a safe operating specification.\n\nWorked example: A fictional system with areas 2 and 10 cm² and input force 20 N gives ideal output force 100 N and output travel one fifth of input travel.\n\nCase analysis: A virtual designer increases the output piston area without increasing input work. Can the system deliver arbitrarily large output work? No. Ideal force multiplication is accompanied by reduced displacement.",
    "example": "A fictional system with areas 2 and 10 cm² and input force 20 N gives ideal output force 100 N and output travel one fifth of input travel.",
    "task": "Compute the output force. Find output displacement for 5 cm input travel. Compare ideal input and output work.",
    "question": "What is the ideal output force in the example?",
    "options": [
      "4 N",
      "100 N",
      "20 N"
    ],
    "answer": 1,
    "why": "The area ratio is five, multiplying input force by five.",
    "objective": "Compute the output force. Compare ideal input and output work.",
    "misconception": "Hydraulic force multiplication does not create energy.",
    "review": "original; independent review pending"
  },
  {
    "track": "build",
    "id": "completion-beam-section",
    "title": "Second moment of area and section orientation",
    "level": "Research",
    "body": "The second moment of area measures how cross-sectional area is distributed about a chosen bending axis. For a rectangle of width b and depth h measured perpendicular to its centroidal bending axis, I=bh³/12. In the linear Euler–Bernoulli model, bending stiffness is EI, so increasing depth can strongly increase stiffness without changing material modulus. Rotating a rectangular section changes its second moment even when its area remains identical. The geometric quantity has units of length to the fourth power and differs from mass moment of inertia. Strength and stability require further loading and material checks.\n\nWorked example: A rectangular cross-section 2 cm wide and 4 cm deep has I=128/12 cm⁴; rotating it gives I=32/12 cm⁴, four times smaller.\n\nCase analysis: A fictional designer rotates a rectangular beam ninety degrees while retaining identical material and area. Must bending stiffness remain unchanged? No. The section's geometric distribution about the bending axis changes.",
    "example": "A rectangular cross-section 2 cm wide and 4 cm deep has I=128/12 cm⁴; rotating it gives I=32/12 cm⁴, four times smaller.",
    "task": "Compute the two section moments. Check the length-to-fourth units. Explain why section orientation matters.",
    "question": "What is the stiffness ratio between the two example orientations at equal E?",
    "options": [
      "2",
      "1",
      "4"
    ],
    "answer": 2,
    "why": "The second moment ratio is 128/32=4.",
    "objective": "Compute the two section moments. Explain why section orientation matters.",
    "misconception": "Area alone does not determine bending stiffness.",
    "review": "original; independent review pending"
  },
  {
    "track": "build",
    "id": "completion-process-capability",
    "title": "Process capability and specification limits",
    "level": "Research",
    "body": "Process capability compares the variation of a stable manufacturing process with specified engineering tolerance limits. For a process with standard deviation σ and upper and lower specification limits USL and LSL, Cp=(USL−LSL)/(6σ) measures spread relative to tolerance width. Cpk additionally accounts for off-center mean μ by taking the smaller of (USL−μ)/(3σ) and (μ−LSL)/(3σ). These indices require reliable measurement and a stable process; interpreting them as defect probabilities generally needs additional distribution assumptions. Specification limits are design requirements, unlike control limits estimated from observed process behavior.\n\nWorked example: For fictional limits 9 and 11 mm, mean 10 mm and standard deviation 0.2 mm, Cp and Cpk both equal 2/1.2≈1.67.\n\nCase analysis: A virtual process drifts toward the upper specification while its variation is unchanged. Will Cp necessarily reveal the drift? No. Cp uses only specification width and variation; Cpk reflects mean displacement.",
    "example": "For fictional limits 9 and 11 mm, mean 10 mm and standard deviation 0.2 mm, Cp and Cpk both equal 2/1.2≈1.67.",
    "task": "Compute both indices for the centered example. Repeat for mean 10.4 mm. Explain the difference between specifications and control limits.",
    "question": "Which index accounts for mean position?",
    "options": [
      "Cpk",
      "Cp alone",
      "Neither"
    ],
    "answer": 0,
    "why": "Cpk uses the distance from the mean to the nearest specification boundary.",
    "objective": "Compute both indices for the centered example. Explain the difference between specifications and control limits.",
    "misconception": "Capability indices are not substitutes for establishing process stability.",
    "review": "original; independent review pending"
  },
  {
    "track": "human",
    "id": "completion-psychological-reactance",
    "title": "Psychological reactance and perceived autonomy",
    "level": "Research",
    "body": "Psychological reactance theory proposes that a perceived threat to a valued behavioral freedom can evoke motivation to restore that freedom. A person might resist a recommendation because it feels coercive rather than because its factual content is false. Reactance is a theoretical construct studied through self-reports, behavior and experimental manipulations; it should not be inferred from every disagreement. The perceived legitimacy of a restriction, importance of freedom and available alternatives can affect responses. Communicators can preserve meaningful choices and explain constraints while maintaining legitimate boundaries. Explaining resistance does not establish that every restriction is unjustified.\n\nWorked example: In a hypothetical learning experiment, two groups receive identical advice, but one receives controlling language and the other receives a choice-supportive explanation.\n\nCase analysis: A virtual tutor assumes every student who rejects a suggestion is experiencing reactance. Is this inference warranted? No. Students may disagree for evidential, practical or other reasons unrelated to perceived freedom.",
    "example": "In a hypothetical learning experiment, two groups receive identical advice, but one receives controlling language and the other receives a choice-supportive explanation.",
    "task": "Identify the manipulated feature in the learning example. Specify a possible measure of perceived freedom. List an alternative explanation for resistance.",
    "question": "What is central to reactance theory?",
    "options": [
      "Automatic agreement with authority",
      "Motivation to restore threatened freedom",
      "Inability to evaluate evidence"
    ],
    "answer": 1,
    "why": "A perceived threat to behavioral freedom can motivate restoration.",
    "objective": "Identify the manipulated feature in the learning example. List an alternative explanation for resistance.",
    "misconception": "Disagreement is not by itself a diagnosis of psychological reactance.",
    "review": "original; independent review pending"
  },
  {
    "track": "human",
    "id": "completion-virtue-epistemology",
    "title": "Virtue epistemology and intellectual character",
    "level": "Research",
    "body": "Virtue epistemology studies knowledge and justified belief through intellectual abilities or character traits of the knower. Different approaches emphasize reliable cognitive competences, responsible intellectual motivations, or both. Intellectual courage, humility and conscientiousness can support inquiry when they help people seek evidence and revise error. Yet a person's confidence in their own character does not guarantee that any particular belief is true or justified. Evaluating inquiry requires considering the relation between intellectual conduct, evidence, reliability and the epistemic goal. Excessive caution or misplaced courage can also undermine well-directed inquiry.\n\nWorked example: A fictional investigator publicly corrects a favored conclusion after discovering a measurement error, illustrating responsible intellectual revision rather than mere confidence.\n\nCase analysis: A virtual evaluator trusts a claim solely because its speaker appears intellectually courageous. Does that establish the claim's truth? No. Character may matter to inquiry, but the evidence and competence relevant to the claim still require evaluation.",
    "example": "A fictional investigator publicly corrects a favored conclusion after discovering a measurement error, illustrating responsible intellectual revision rather than mere confidence.",
    "task": "Identify the investigator's relevant intellectual trait. Explain why the corrected belief still needs evidence. Compare reliable competence and responsible motivation.",
    "question": "Which practice best illustrates intellectual conscientiousness?",
    "options": [
      "Ignoring counterevidence",
      "Equating confidence with truth",
      "Checking evidence that could overturn a favored belief"
    ],
    "answer": 2,
    "why": "Conscientious inquiry includes examining evidence against one's preferred conclusion.",
    "objective": "Identify the investigator's relevant intellectual trait. Compare reliable competence and responsible motivation.",
    "misconception": "Intellectual virtue is not infallibility.",
    "review": "original; independent review pending"
  },
  {
    "track": "human",
    "id": "completion-procedural-justice",
    "title": "Procedural justice and fair decision processes",
    "level": "Research",
    "body": "Procedural justice concerns the fairness of the processes through which decisions are made, not only the distribution of their outcomes. Common dimensions include consistency, opportunities for affected people to express their views, impartiality, accurate information and avenues for correction. A fair procedure may support legitimacy even when some participants dislike the result, but fair process does not automatically justify substantively unjust outcomes. Conversely, a favorable result does not demonstrate that its method was fair. Different institutional settings require attention to power, access, applicable rights and the consequences of decisions.\n\nWorked example: A fictional scholarship panel publishes criteria before review, evaluates applications consistently and provides a process for correcting factual mistakes.\n\nCase analysis: A virtual applicant receives a favorable decision made through undisclosed personal favoritism. Does the favorable outcome establish procedural fairness? No. The decision process can be unfair despite benefiting that applicant.",
    "example": "A fictional scholarship panel publishes criteria before review, evaluates applications consistently and provides a process for correcting factual mistakes.",
    "task": "Identify three safeguards in the panel example. Explain why outcomes and procedures differ. Propose a transparent appeal mechanism.",
    "question": "Which feature directly supports procedural fairness?",
    "options": [
      "An accessible mechanism to correct factual errors",
      "Secret criteria changed for each applicant",
      "Unreviewable personal favoritism"
    ],
    "answer": 0,
    "why": "Correction mechanisms help decisions reflect accurate information and accountable procedure.",
    "objective": "Identify three safeguards in the panel example. Propose a transparent appeal mechanism.",
    "misconception": "Fair outcomes and fair procedures are distinct evaluative dimensions.",
    "review": "original; independent review pending"
  },
  {
    "track": "human",
    "id": "completion-moral-responsibility-control",
    "title": "Control conditions and moral responsibility",
    "level": "Research",
    "body": "Philosophical accounts of moral responsibility often ask what kind of control an agent must possess to be appropriately praised or blamed. Some accounts emphasize the availability of alternative possibilities, while others focus on the actual mechanism by which the person acted and its responsiveness to reasons. Knowledge, coercion, incapacity and foreseeability may also influence assessments. There is no universally accepted single control condition; philosophical disagreement concerns both its necessity and interpretation. Evaluating a case therefore requires distinguishing causal involvement from moral responsibility and specifying the normative assumptions used in the judgment.\n\nWorked example: A fictional worker follows an instruction under a credible threat, raising questions about whether the action reflects sufficiently free and reason-responsive agency.\n\nCase analysis: A virtual assessor observes that a person causally contributed to an outcome. Does causal contribution alone establish full moral responsibility? No. Knowledge, control and coercion may alter responsibility under different accounts.",
    "example": "A fictional worker follows an instruction under a credible threat, raising questions about whether the action reflects sufficiently free and reason-responsive agency.",
    "task": "Identify the agent's options and constraints. Distinguish causation from responsibility. Compare alternative-possibility and reasons-responsive analyses.",
    "question": "Which question directly concerns a control condition?",
    "options": [
      "Was the outcome numerically large?",
      "Could the agent respond to relevant reasons under the account?",
      "Did someone else observe the event?"
    ],
    "answer": 1,
    "why": "Reasons-responsiveness is one influential approach to the relevant kind of control.",
    "objective": "Identify the agent's options and constraints. Compare alternative-possibility and reasons-responsive analyses.",
    "misconception": "Causal participation is not identical to full moral responsibility.",
    "review": "original; independent review pending"
  },
  {
    "track": "human",
    "id": "completion-cognitive-dissonance",
    "title": "Cognitive dissonance and belief revision",
    "level": "Research",
    "body": "Cognitive dissonance theory proposes that psychologically inconsistent cognitions can produce discomfort and motivate changes that reduce inconsistency. People may change behavior, revise beliefs, add justifying cognitions or reinterpret the importance of a conflict. The theory does not say that inconsistency always produces the same response, and the construct must be assessed through appropriate evidence rather than assumed from observed behavior alone. Belief revision motivated by discomfort may differ from revision driven by strong new evidence, although both mechanisms can coexist. A good inquiry design distinguishes these explanations through specific predictions.\n\nWorked example: A hypothetical learner values accuracy but submits an unchecked answer, then either corrects the error or rationalizes that checking never mattered.\n\nCase analysis: A virtual observer sees someone change an opinion after encountering reliable evidence. Must this be an attempt to reduce cognitive dissonance? No. Evidence-based revision can occur without the proposed dissonance mechanism.",
    "example": "A hypothetical learner values accuracy but submits an unchecked answer, then either corrects the error or rationalizes that checking never mattered.",
    "task": "Identify the potentially inconsistent cognitions. Describe two possible responses. Propose evidence distinguishing rationalization from evidence-based revision.",
    "question": "Which response could reduce dissonance in the learner example?",
    "options": [
      "Making the original contradiction logically necessary",
      "Eliminating all possible evidence",
      "Correcting the inconsistent behavior"
    ],
    "answer": 2,
    "why": "Changing behavior can reduce the conflict between behavior and an endorsed standard.",
    "objective": "Identify the potentially inconsistent cognitions. Propose evidence distinguishing rationalization from evidence-based revision.",
    "misconception": "Not all belief change reflects cognitive dissonance.",
    "review": "original; independent review pending"
  }
],labels={
  "reason": "Argument evaluation and intellectual revision",
  "systems": "Network structure and feedback dynamics",
  "quant": "Algebraic and probabilistic methods",
  "science": "Solution chemistry and quantitative measurement",
  "build": "Engineering measurement and design",
  "human": "Moral psychology and intellectual agency"
};LESSONS.push(...added);for(const d of globalThis.ORIGIN_ADVANCED_PATHS){const items=added.filter(l=>l.track===d.track);if(items.length)d.paths.push({id:d.track+'-completion-analysis',title:labels[d.track],lessons:items.map(({id,title,level})=>({id,title,level}))})}})();

/* Completion series: computation and physics; independent review pending. */
(()=>{const added=[
  {
    "track": "compute",
    "id": "completion-bloom-filter",
    "title": "Bloom filters and approximate membership",
    "level": "Research",
    "body": "A Bloom filter is a compact probabilistic data structure for testing whether a value might belong to a set. In its standard insertion-only form, it sets positions in a bit array using several hash functions. A query that finds an unset required position rules out membership, while a query finding all required positions can be a false positive. Its false-positive rate depends on array length, number of inserted keys, hash behavior and number of hash functions. Deleting individual bits is unsafe because different keys can share positions; a counting variant can support deletions under additional conditions.\n\nWorked example: An eight-bit toy filter has bits two and five set by key A. A new key B hashes to the same pair, giving a possible membership result even though B was never inserted.\n\nCase analysis: A fictional cache receives a positive filter result. Can it return the requested record without checking actual storage? No. A positive result can be false, so the underlying store must still be consulted.",
    "example": "An eight-bit toy filter has bits two and five set by key A. A new key B hashes to the same pair, giving a possible membership result even though B was never inserted.",
    "task": "Draw the bit array in the example. Trace an insertion and a negative query. Explain why clearing a shared bit is unsafe.",
    "question": "What can an unset required bit establish in the standard model?",
    "options": [
      "The key is absent",
      "The key is definitely present",
      "The entire set is empty"
    ],
    "answer": 0,
    "why": "An inserted key would have set all its required positions.",
    "objective": "Draw the bit array in the example. Explain why clearing a shared bit is unsafe.",
    "misconception": "A Bloom filter's positive result is not proof of membership.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "completion-avl-rotation",
    "title": "AVL trees and height-preserving rotations",
    "level": "Research",
    "body": "An AVL tree is a binary search tree that maintains a height-balance constraint: at every node, the heights of its left and right subtrees differ by at most one. Insertions or deletions can violate the constraint, requiring local rotations and height updates. A rotation rearranges pointers while preserving the in-order ordering of keys. For a left-left imbalance, a right rotation at the unbalanced node can restore balance. Other configurations may require two rotations. The height constraint yields logarithmic worst-case search time, but balancing operations impose maintenance overhead and require careful treatment of deletion.\n\nWorked example: Inserting keys 30, 20 and 10 into an initially empty AVL tree creates a left-left imbalance at 30. A right rotation makes 20 the root, with children 10 and 30.\n\nCase analysis: A virtual implementation rotates a subtree after insertion. Should the sorted order of its keys change? No. A correct rotation preserves the binary search ordering.",
    "example": "Inserting keys 30, 20 and 10 into an initially empty AVL tree creates a left-left imbalance at 30. A right rotation makes 20 the root, with children 10 and 30.",
    "task": "Draw the three nodes before rotation. Trace the pointer changes. Verify the in-order traversal.",
    "question": "Which key becomes the root in the example after balancing?",
    "options": [
      "10",
      "20",
      "30"
    ],
    "answer": 1,
    "why": "A right rotation promotes the left child, key twenty.",
    "objective": "Draw the three nodes before rotation. Verify the in-order traversal.",
    "misconception": "Balancing a search tree must not change its in-order key sequence.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "completion-b-tree",
    "title": "B-trees and block-oriented search",
    "level": "Research",
    "body": "A B-tree is a balanced multiway search tree that stores several ordered keys in a node and partitions child subtrees into key intervals. Large branching factors reduce the number of levels needed to index many records, which is valuable when fetching a storage block costs much more than comparing keys in memory. Nodes split when insertion exceeds their allowed capacity, and deletions may require redistribution or merging. All leaves have equal depth in the standard structure. Exact minimum and maximum occupancy conventions depend on the definition used; database implementations often use related B-plus tree designs.\n\nWorked example: A toy node with separators 20 and 50 directs key 35 into the middle child because 20<35<50.\n\nCase analysis: A virtual disk index stores more keys in each fetched node. Can greater branching reduce the number of block reads along a search path? Yes, provided the node fits the chosen block and maintains the indexing structure.",
    "example": "A toy node with separators 20 and 50 directs key 35 into the middle child because 20<35<50.",
    "task": "Draw a node with separators 20 and 50. Route keys 10, 35 and 70. Explain how a full node can split.",
    "question": "Which feature distinguishes a B-tree from a binary search tree?",
    "options": [
      "Unordered keys in every node",
      "No balancing requirement",
      "Multiple separators and potentially many children per node"
    ],
    "answer": 2,
    "why": "A B-tree partitions the key space into multiple intervals at each internal node.",
    "objective": "Draw a node with separators 20 and 50. Explain how a full node can split.",
    "misconception": "B-tree terminology and occupancy bounds vary by implementation.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "completion-breadth-first",
    "title": "Breadth-first search and unweighted distance",
    "level": "Research",
    "body": "Breadth-first search explores an unweighted graph in layers of increasing distance from a chosen start vertex. A queue stores discovered vertices whose outgoing neighbors remain to be processed. Marking a vertex when it is first enqueued avoids repeated insertion and establishes its first-discovery distance. In an unweighted graph, or one with identical positive edge costs, that distance is the minimum number of edges from the start. A predecessor recorded at discovery reconstructs one shortest path. With adjacency lists, the usual algorithm takes time proportional to vertices plus edges in the reachable search region.\n\nWorked example: In a graph with edges A–B, A–C and C–D, BFS from A discovers B and C at distance one and D at distance two.\n\nCase analysis: A fictional route graph gives edges different travel costs. Does ordinary BFS necessarily minimize total cost? No. Minimizing edge count and minimizing weighted cost are different objectives.",
    "example": "In a graph with edges A–B, A–C and C–D, BFS from A discovers B and C at distance one and D at distance two.",
    "task": "Trace the queue from A. Record distance and predecessor values. Reconstruct a shortest path to D.",
    "question": "What is D's unweighted distance from A in the example?",
    "options": [
      "2",
      "1",
      "3"
    ],
    "answer": 0,
    "why": "The route A–C–D has two edges and no direct A–D edge exists.",
    "objective": "Trace the queue from A. Reconstruct a shortest path to D.",
    "misconception": "Breadth-first search is not a general weighted shortest-path algorithm.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "completion-depth-first",
    "title": "Depth-first search and traversal forests",
    "level": "Research",
    "body": "Depth-first search explores a graph by following an unexplored neighbor as far as possible before backtracking. It can be implemented recursively or with an explicit stack. Discovery marks prevent endless revisiting of vertices in cyclic graphs. In a directed graph, a recursion-stack mark distinguishes a vertex whose exploration is still active from one already finished; an edge to an active ancestor reveals a directed cycle. A complete traversal may require restarting at undiscovered vertices, producing a forest rather than one tree. DFS order depends on neighbor ordering and does not generally yield shortest paths.\n\nWorked example: In a directed graph A→B, B→C and C→A, a DFS beginning at A sees C→A while A is still active, revealing a cycle.\n\nCase analysis: A virtual DFS encounters an edge to a previously finished vertex. Does that fact alone establish a directed cycle? No. The endpoint's active or finished state matters.",
    "example": "In a directed graph A→B, B→C and C→A, a DFS beginning at A sees C→A while A is still active, revealing a cycle.",
    "task": "Trace discovery and finish times for the example. Mark the active stack at each step. Explain why C→A proves a cycle.",
    "question": "Which edge establishes a directed cycle in the stated DFS method?",
    "options": [
      "Any edge to any discovered vertex",
      "An edge to an active ancestor",
      "An edge to a newly discovered child"
    ],
    "answer": 1,
    "why": "An active ancestor has an existing directed DFS path to the current vertex.",
    "objective": "Trace discovery and finish times for the example. Explain why C→A proves a cycle.",
    "misconception": "A visited mark alone cannot distinguish directed back edges from all other edges.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "completion-dijkstra-weighted",
    "title": "Dijkstra's greedy relaxation and nonnegative weights",
    "level": "Research",
    "body": "Dijkstra's algorithm computes single-source shortest path distances in graphs with nonnegative edge weights. It maintains tentative distances and repeatedly finalizes the unsettled vertex with the smallest current distance. Relaxation checks whether a route through that vertex improves a neighbor's tentative value. Nonnegative weights ensure no later route through a farther unsettled vertex can improve a finalized distance. Negative edges invalidate that argument, even when there is no negative cycle. A priority queue can efficiently select the next candidate; stale entries must be ignored when using a queue without decrease-key support.\n\nWorked example: With edges A→B cost 5, A→C cost 1 and C→B cost 2, relaxation through C improves B's tentative distance from five to three.\n\nCase analysis: A fictional graph includes an edge of negative cost. Can the nonnegative-weight correctness proof be used unchanged? No. A negative edge can make a later route unexpectedly cheaper.",
    "example": "With edges A→B cost 5, A→C cost 1 and C→B cost 2, relaxation through C improves B's tentative distance from five to three.",
    "task": "Initialize the tentative distances. Finalize A and C in order. Trace the improvement to B.",
    "question": "What is the shortest A-to-B cost in the example?",
    "options": [
      "5",
      "2",
      "3"
    ],
    "answer": 2,
    "why": "The route through C costs one plus two.",
    "objective": "Initialize the tentative distances. Trace the improvement to B.",
    "misconception": "Dijkstra requires nonnegative edge weights for its standard guarantee.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "completion-memoization",
    "title": "Memoization and overlapping subproblems",
    "level": "Research",
    "body": "Memoization stores results of previously evaluated function arguments so that repeated requests can reuse them. It is particularly helpful when a recursive computation has overlapping subproblems and results depend only on the cached key and relevant stable state. The cached function should be deterministic under that key, or the cache needs a policy accounting for changes. Memoization can reduce redundant computation but uses memory and does not remove recursion-depth limits. Bottom-up dynamic programming instead evaluates subproblems in a suitable order without requiring recursive calls.\n\nWorked example: Naive recursive Fibonacci repeatedly computes F(3) while finding larger terms. A memoized implementation evaluates each distinct index at most once, apart from constant-time cache lookups.\n\nCase analysis: A virtual function reads a changing configuration file but caches results using only its numeric argument. Can old cached values always be reused safely? No. The omitted configuration state may change the result.",
    "example": "Naive recursive Fibonacci repeatedly computes F(3) while finding larger terms. A memoized implementation evaluates each distinct index at most once, apart from constant-time cache lookups.",
    "task": "Draw the recursive call tree for F(5). Identify repeated indices. Compare distinct cached computations with recursive calls.",
    "question": "What makes memoization particularly useful?",
    "options": [
      "Repeated overlapping subproblems",
      "Every subproblem occurs only once",
      "Results are independent of arguments"
    ],
    "answer": 0,
    "why": "Caching avoids recomputing subproblems that recur.",
    "objective": "Draw the recursive call tree for F(5). Compare distinct cached computations with recursive calls.",
    "misconception": "A cache key must represent all relevant dependencies.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "completion-bipartite-color",
    "title": "Bipartite graphs and two-color feasibility",
    "level": "Research",
    "body": "An undirected graph is bipartite when its vertices can be partitioned into two sets such that every edge joins different sets. Equivalently, it admits a proper two-coloring and contains no cycle of odd length. A graph traversal can attempt to color each newly reached neighbor opposite to the current vertex. A conflict between already colored adjacent vertices establishes failure. Disconnected graphs require checking each component independently. The two-color condition describes graph structure; it does not itself find an optimal matching or solve a scheduling problem with additional restrictions.\n\nWorked example: A square can be colored red, blue, red, blue around its cycle. A triangle cannot be properly colored with only two colors.\n\nCase analysis: A virtual conflict graph contains one triangle and many isolated vertices. Can the isolated vertices make the whole graph bipartite? No. The odd cycle in the triangle already prevents a proper two-coloring.",
    "example": "A square can be colored red, blue, red, blue around its cycle. A triangle cannot be properly colored with only two colors.",
    "task": "Color a four-cycle. Attempt to color a triangle. Identify the exact conflicting edge.",
    "question": "Which cycle is incompatible with bipartiteness?",
    "options": [
      "A four-edge cycle",
      "A three-edge cycle",
      "A six-edge cycle"
    ],
    "answer": 1,
    "why": "Alternating two colors around an odd cycle returns to a conflicting color.",
    "objective": "Color a four-cycle. Identify the exact conflicting edge.",
    "misconception": "The absence of conflicts in one connected component does not certify every component.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "completion-kmp-prefix",
    "title": "Knuth–Morris–Pratt search and prefix reuse",
    "level": "Research",
    "body": "The Knuth–Morris–Pratt string search algorithm avoids repeating comparisons by using information about proper prefixes of a pattern that are also suffixes. A prefix table records the length of the longest proper prefix matching a suffix for each initial segment of the pattern. On a mismatch after several matched characters, the algorithm falls back to a shorter compatible prefix rather than restarting the text position. This supports linear-time matching in the combined text and pattern lengths under standard character-comparison assumptions. Prefix table indexing and fallback conventions must be implemented consistently.\n\nWorked example: For pattern ABAB, the longest proper prefix that is also a suffix of the full pattern is AB, of length two.\n\nCase analysis: A virtual search sees a mismatch immediately after matching ABAB's first three characters. Must it restart scanning the text from the original match position? No. The prefix table allows reuse of a compatible matched suffix.",
    "example": "For pattern ABAB, the longest proper prefix that is also a suffix of the full pattern is AB, of length two.",
    "task": "List the proper prefixes of ABAB. Identify their matching suffixes. Build the prefix-length table for A, AB, ABA and ABAB.",
    "question": "What is the longest proper border length of ABAB?",
    "options": [
      "1",
      "4",
      "2"
    ],
    "answer": 2,
    "why": "AB appears as both a proper prefix and suffix.",
    "objective": "List the proper prefixes of ABAB. Build the prefix-length table for A, AB, ABA and ABAB.",
    "misconception": "A proper prefix cannot be the entire string.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "completion-huffman-tree",
    "title": "Huffman coding and weighted path lengths",
    "level": "Research",
    "body": "Huffman coding constructs a binary prefix code that minimizes expected codeword length for a finite symbol distribution when binary codeword lengths are integral and the standard assumptions apply. It repeatedly combines two symbols or partial trees of smallest weight, assigning their combined weight to a parent. The final tree gives codewords from root-to-leaf paths. Frequent symbols typically receive shorter codes, while no codeword is a prefix of another leaf codeword. Equal weights may admit different optimal trees. Huffman coding is distinct from arithmetic coding, which represents sequences using a different model.\n\nWorked example: For symbol probabilities 0.5, 0.25 and 0.25, codewords 0, 10 and 11 have expected length 1.5 bits per symbol.\n\nCase analysis: A fictional encoding assigns one symbol code 0 and another code 01. Is that set prefix-free? No. Code 0 is a prefix of 01, which violates the prefix condition.",
    "example": "For symbol probabilities 0.5, 0.25 and 0.25, codewords 0, 10 and 11 have expected length 1.5 bits per symbol.",
    "task": "Combine the two least probable symbols. Draw the resulting binary tree. Compute its weighted average depth.",
    "question": "What is expected length for the example code?",
    "options": [
      "1.5 bits",
      "2 bits",
      "3 bits"
    ],
    "answer": 0,
    "why": "Weight lengths one, two and two by their symbol probabilities.",
    "objective": "Combine the two least probable symbols. Compute its weighted average depth.",
    "misconception": "Prefix-free coding is not equivalent to assigning every symbol a fixed-length code.",
    "review": "original; independent review pending"
  },
  {
    "track": "compute",
    "id": "completion-transaction-isolation",
    "title": "Transaction isolation and write skew",
    "level": "Research",
    "body": "Database isolation controls how concurrently executing transactions observe and modify shared data. Serializability requires the committed outcome to be equivalent to some serial execution of those transactions. Snapshot isolation can prevent many read anomalies by giving transactions consistent snapshots and checking certain conflicting writes, but it does not generally guarantee serializability. Write skew can arise when two transactions read the same invariant and modify different records, each believing the invariant remains satisfied. Correct handling may require serializable isolation, explicit locking or redesigning constraints. Exact behavior depends on the database implementation and configuration.\n\nWorked example: A fictional rota requires at least one of two workers to remain available. Two transactions each read both workers as available, then each marks a different worker unavailable; the combined result violates the invariant.\n\nCase analysis: A virtual database reports no direct same-row write conflict. Does this prove the business invariant survived? No. Different-row writes can jointly violate an invariant checked against earlier snapshots.",
    "example": "A fictional rota requires at least one of two workers to remain available. Two transactions each read both workers as available, then each marks a different worker unavailable; the combined result violates the invariant.",
    "task": "Trace both transactions' reads. Trace their separate writes. Check the availability invariant after both commit.",
    "question": "What does serializability require?",
    "options": [
      "Every operation completes simultaneously",
      "Equivalence to some serial transaction execution",
      "All transactions modify the same record"
    ],
    "answer": 1,
    "why": "Serializable outcomes preserve the effect of a valid serial ordering.",
    "objective": "Trace both transactions' reads. Check the availability invariant after both commit.",
    "misconception": "Absence of same-row write conflicts does not guarantee serializability.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "completion-elastic-spring-series",
    "title": "Equivalent stiffness of springs",
    "level": "Research",
    "body": "An ideal linear spring relates force magnitude to extension through F=kx. For two massless springs in series carrying the same force, extensions add, giving equivalent stiffness from 1/keq=1/k₁+1/k₂. For springs in parallel undergoing the same displacement, forces add and keq=k₁+k₂. These equations depend on the loading geometry and linear elastic range. Real springs can have preload, nonlinear response, damping and distributed mass. The equivalent stiffness describes the static relation for the selected configuration, not every dynamic vibration mode.\n\nWorked example: Two springs with stiffnesses 100 and 200 N/m have ideal series stiffness 200/3 N/m and parallel stiffness 300 N/m.\n\nCase analysis: A virtual assembly connects two identical springs in series. Does the total extension under a given force decrease compared with one spring? No. Both springs extend, so total extension doubles for identical springs.",
    "example": "Two springs with stiffnesses 100 and 200 N/m have ideal series stiffness 200/3 N/m and parallel stiffness 300 N/m.",
    "task": "Calculate the series equivalent stiffness. Find extension under a 20 N force. Compare with the parallel configuration.",
    "question": "What is the parallel stiffness in the example?",
    "options": [
      "200/3 N/m",
      "150 N/m",
      "300 N/m"
    ],
    "answer": 2,
    "why": "Parallel forces add at the same displacement, so the stiffnesses sum.",
    "objective": "Calculate the series equivalent stiffness. Compare with the parallel configuration.",
    "misconception": "Static equivalent stiffness does not determine every distributed dynamic mode.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "completion-rolling-motion",
    "title": "Rolling without slipping and energy partition",
    "level": "Research",
    "body": "For a rigid wheel rolling without slipping on a stationary surface, its center speed and angular speed satisfy v=ωR. Its kinetic energy includes translational energy mv²/2 and rotational energy Iω²/2 about its center of mass. Consequently, bodies of equal mass and radius can accelerate differently down an incline if their moments of inertia differ. In the ideal no-slip model, static friction can supply the required torque without dissipating energy at a stationary contact point. Slipping, rolling resistance and deformable surfaces change the energy balance and may require additional models.\n\nWorked example: A thin hoop has I=mR², so its rotational kinetic energy equals its translational kinetic energy when rolling without slipping.\n\nCase analysis: A virtual solid disk and thin hoop roll down the same ideal incline from rest. Must they acquire equal center speeds at a given vertical drop? No. Different rotational inertia partitions the available energy differently.",
    "example": "A thin hoop has I=mR², so its rotational kinetic energy equals its translational kinetic energy when rolling without slipping.",
    "task": "Write the hoop's total kinetic energy in terms of v. Repeat for a uniform solid disk. Compare the predicted speeds after the same drop.",
    "question": "What is the rolling constraint for a rigid wheel?",
    "options": [
      "v=ωR",
      "v=ω/R",
      "v=ω²R"
    ],
    "answer": 0,
    "why": "The contact point's rotational velocity cancels the translational velocity in no-slip rolling.",
    "objective": "Write the hoop's total kinetic energy in terms of v. Compare the predicted speeds after the same drop.",
    "misconception": "Rolling without slipping does not imply zero rotation or zero friction.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "completion-angular-impulse",
    "title": "Angular impulse and changing rotational momentum",
    "level": "Research",
    "body": "Angular impulse about a fixed inertial point is the time integral of net external torque about that point. For a constant torque, it is torque multiplied by duration and equals the change in angular momentum about the same point. Torque and angular momentum are vectors, so planar calculations must retain sign conventions. A large torque acting briefly can deliver the same angular impulse as a smaller torque acting for longer. The relation does not imply equal energy transfer because work depends on angular displacement and the evolving rotation. Internal torques cancel in an appropriately chosen closed-system balance.\n\nWorked example: A constant torque of 3 N·m acting for two seconds changes angular momentum by 6 kg·m²/s in its direction.\n\nCase analysis: A simulated rotor receives equal positive and negative torque impulses. Is its net angular momentum change necessarily nonzero? No. Equal opposite angular impulses cancel when evaluated about the same fixed axis.",
    "example": "A constant torque of 3 N·m acting for two seconds changes angular momentum by 6 kg·m²/s in its direction.",
    "task": "Compute the example impulse. Reverse torque for one additional second and find net impulse. Explain why torque impulse is not work.",
    "question": "What angular impulse does the example deliver?",
    "options": [
      "1.5 kg·m²/s",
      "6 kg·m²/s",
      "9 kg·m²/s"
    ],
    "answer": 1,
    "why": "Multiply the constant torque by two seconds.",
    "objective": "Compute the example impulse. Explain why torque impulse is not work.",
    "misconception": "Angular impulse and rotational work are different quantities.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "completion-electric-potential-energy",
    "title": "Electric potential energy and conservative work",
    "level": "Research",
    "body": "Electrostatic potential energy belongs to a charge configuration. Moving a test charge q between points of electrostatic potentials Va and Vb changes its potential energy by q(Vb−Va). The work done by the electrostatic field is the negative of that change. Electric potential is energy per unit positive test charge, while electric field describes force per unit charge and is related to the spatial gradient of potential. A negative charge can gain potential energy when moving toward lower electric potential. Only potential differences enter this work relation; the absolute zero is conventional.\n\nWorked example: A positive charge of 2 μC moving across a potential increase of 5 V gains 10 μJ of electrostatic potential energy.\n\nCase analysis: A virtual negative charge moves to a point of higher electrostatic potential. Must its potential energy increase? No. Its negative charge reverses the sign of the energy change.",
    "example": "A positive charge of 2 μC moving across a potential increase of 5 V gains 10 μJ of electrostatic potential energy.",
    "task": "Convert microcoulombs to coulombs. Compute energy change and field work. Repeat for a negative charge.",
    "question": "What is the energy change in the example?",
    "options": [
      "2.5 μJ",
      "−10 μJ",
      "10 μJ"
    ],
    "answer": 2,
    "why": "Multiply the positive charge by the five-volt increase.",
    "objective": "Convert microcoulombs to coulombs. Repeat for a negative charge.",
    "misconception": "Electric potential and charge potential energy are not interchangeable.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "completion-kirchhoff-loop",
    "title": "Kirchhoff's voltage law and circuit balance",
    "level": "Research",
    "body": "In a lumped circuit model without unaccounted time-varying magnetic flux linking a loop, the algebraic sum of voltage changes around a closed loop is zero. Kirchhoff's voltage law expresses this energy-accounting relation for an idealized circuit. Each resistor traversed in the direction of conventional current contributes a voltage drop IR, while a source contributes a rise or drop depending on traversal orientation. A consistent sign convention is essential. Induced electromotive forces must be included when applicable; a naive electrostatic loop argument cannot ignore changing magnetic flux. Real components can depart from ideal element models.\n\nWorked example: A fictional 12 V source drives two series resistors of 2 Ω and 4 Ω. Current is 2 A, producing voltage drops 4 and 8 V that sum to 12 V.\n\nCase analysis: A virtual circuit calculation finds a loop sum of 3 V after including all ideal sources and resistor drops. Can that satisfy the stated ideal voltage law? No. A nonzero sum indicates a sign, model or calculation inconsistency under the assumptions.",
    "example": "A fictional 12 V source drives two series resistors of 2 Ω and 4 Ω. Current is 2 A, producing voltage drops 4 and 8 V that sum to 12 V.",
    "task": "Choose a loop direction. Write the signed loop equation. Solve for current and both drops.",
    "question": "What is the drop across the 4 Ω resistor?",
    "options": [
      "8 V",
      "4 V",
      "12 V"
    ],
    "answer": 0,
    "why": "Current two amperes times four ohms gives eight volts.",
    "objective": "Choose a loop direction. Solve for current and both drops.",
    "misconception": "Loop equations require consistent orientation and all relevant electromotive forces.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "completion-transformer-ratios",
    "title": "Ideal transformers and alternating-flux coupling",
    "level": "Research",
    "body": "An ideal transformer uses changing magnetic flux to couple primary and secondary windings. For perfectly coupled windings under ideal assumptions, voltage magnitude ratio equals the turns ratio Ns/Np. Conservation of power gives the inverse ratio for current magnitudes when operating with a load. A transformer changes voltage and current levels rather than generating energy. Ordinary steady direct current does not sustain changing magnetic flux, so the simple alternating-current transformer relation does not apply to its steady state. Real devices have winding resistance, leakage flux, core losses and saturation limits.\n\nWorked example: An ideal transformer with 100 primary turns and 200 secondary turns has a secondary voltage twice the primary voltage and secondary current half the primary current for the stated power transfer.\n\nCase analysis: A virtual transformer receives a steady direct current after transients have ended. Can it sustain ordinary transformer action from that constant flux? No. Induction requires changing linked magnetic flux.",
    "example": "An ideal transformer with 100 primary turns and 200 secondary turns has a secondary voltage twice the primary voltage and secondary current half the primary current for the stated power transfer.",
    "task": "Calculate the voltage ratio. Compare currents under an ideal equal-power assumption. Explain why changing flux matters.",
    "question": "What is the ideal voltage ratio for the example?",
    "options": [
      "1/2",
      "2",
      "1"
    ],
    "answer": 1,
    "why": "The secondary-to-primary turns ratio is two hundred divided by one hundred.",
    "objective": "Calculate the voltage ratio. Explain why changing flux matters.",
    "misconception": "Transformer ratios assume ideal coupling and an appropriate varying input.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "completion-thermal-entropy",
    "title": "Reversible heat transfer and entropy change",
    "level": "Research",
    "body": "Thermodynamic entropy is a state function whose change between equilibrium states can be evaluated along a reversible path using dS=δQrev/T. For a reversible isothermal process at absolute temperature T, entropy change equals reversible heat received divided by T. Entropy is not generally equal to heat divided by an arbitrary temperature during an irreversible process. The second law requires nonnegative total entropy production for an isolated system. A subsystem may decrease its entropy while transferring entropy to its surroundings. Temperatures in these formulas must be expressed on an absolute scale.\n\nWorked example: A hypothetical system absorbs 600 J reversibly and isothermally at 300 K. Its entropy increases by 2 J/K.\n\nCase analysis: A virtual body releases heat while a refrigerator cools it. Does the body's entropy decrease necessarily violate the second law? No. The combined system and surroundings must be considered, including entropy production.",
    "example": "A hypothetical system absorbs 600 J reversibly and isothermally at 300 K. Its entropy increases by 2 J/K.",
    "task": "Compute the example entropy change. Reverse the reversible transfer and find its sign. Explain why system and total entropy differ.",
    "question": "What is the entropy increase in the example?",
    "options": [
      "180000 J/K",
      "0.5 J/K",
      "2 J/K"
    ],
    "answer": 2,
    "why": "Divide reversible heat received by the absolute temperature.",
    "objective": "Compute the example entropy change. Explain why system and total entropy differ.",
    "misconception": "Irreversible entropy changes cannot always be computed from actual heat divided by one temperature.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "completion-acoustic-standing-resonance",
    "title": "Acoustic impedance and wave reflection",
    "level": "Research",
    "body": "For a plane sound wave in a uniform medium, characteristic acoustic impedance is Z=ρc, the product of mass density and sound speed. At a planar boundary between ideal lossless fluids, a normally incident pressure wave has pressure reflection coefficient (Z₂−Z₁)/(Z₂+Z₁). Reflected intensity fraction is the square of that coefficient under these conditions. A negative pressure coefficient signifies a phase reversal in the reflected pressure wave. Oblique incidence, losses, solids and complex boundaries require more detailed analysis. Equal impedances eliminate normal-incidence reflection in the ideal model.\n\nWorked example: For impedances Z₂=3Z₁, the pressure reflection coefficient is 0.5 and reflected intensity fraction is 0.25.\n\nCase analysis: A virtual interface joins two ideal fluids with equal acoustic impedance. Does the model predict a reflected pressure wave at normal incidence? No. The numerator in the reflection coefficient is zero.",
    "example": "For impedances Z₂=3Z₁, the pressure reflection coefficient is 0.5 and reflected intensity fraction is 0.25.",
    "task": "Compute the amplitude coefficient. Square it for reflected intensity fraction. Reverse the media and compare coefficient sign.",
    "question": "What fraction of incident intensity is reflected in the example?",
    "options": [
      "0.25",
      "0.5",
      "0.75"
    ],
    "answer": 0,
    "why": "Square the pressure amplitude reflection coefficient of one half.",
    "objective": "Compute the amplitude coefficient. Reverse the media and compare coefficient sign.",
    "misconception": "Pressure amplitude fraction and reflected intensity fraction are not the same.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "completion-compton-shift",
    "title": "Compton scattering and photon momentum",
    "level": "Research",
    "body": "Compton scattering describes the change in photon wavelength when a photon scatters from a free electron initially at rest. Conservation of relativistic energy and momentum gives Δλ=(h/mec)(1−cos θ), where θ is the photon scattering angle. The coefficient h/mec is the electron Compton wavelength. The shift vanishes for forward scattering and reaches twice that coefficient for backscattering. This result illustrates photon momentum as well as quantized energy. Bound-electron effects, multiple interactions and detector resolution can complicate real spectra, so the ideal equation describes a specific scattering model.\n\nWorked example: At a scattering angle of ninety degrees, cos θ is zero, making the wavelength shift equal to one electron Compton wavelength.\n\nCase analysis: A virtual scattering model predicts a negative wavelength shift for a photon scattered by a free electron initially at rest. Does the stated Compton formula permit that result? No. Since cos θ≤1, the wavelength shift is nonnegative.",
    "example": "At a scattering angle of ninety degrees, cos θ is zero, making the wavelength shift equal to one electron Compton wavelength.",
    "task": "Evaluate the angle factor at zero and ninety degrees. Evaluate it at 180 degrees. Explain the significance of photon momentum.",
    "question": "What is the shift at 180 degrees?",
    "options": [
      "Zero",
      "Two Compton wavelengths",
      "One Compton wavelength"
    ],
    "answer": 1,
    "why": "The cosine of 180 degrees is minus one, making the factor two.",
    "objective": "Evaluate the angle factor at zero and ninety degrees. Explain the significance of photon momentum.",
    "misconception": "The formula assumes a free target electron initially at rest.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "completion-de-broglie",
    "title": "De Broglie wavelength and matter-wave scale",
    "level": "Research",
    "body": "The de Broglie relation assigns wavelength λ=h/p to a particle of momentum magnitude p, where h is Planck's constant. For nonrelativistic motion with mass m and speed v, this becomes h/(mv). Matter-wave behavior becomes experimentally important when this wavelength is comparable to relevant structural distances and coherence is maintained. The wavelength is not a literal geometric diameter of the particle. For relativistic motion, the momentum must be evaluated using the appropriate relation rather than simply mv. Wave-like interference and particle-like detection can coexist in quantum experiments.\n\nWorked example: For two hypothetical nonrelativistic particles of equal mass, doubling the speed doubles momentum and halves the de Broglie wavelength.\n\nCase analysis: A virtual microscope uses particles with shorter wavelength than before. Does wavelength alone guarantee that the instrument resolves every smaller detail? No. Coherence, optics, interactions and detector limitations also influence resolution.",
    "example": "For two hypothetical nonrelativistic particles of equal mass, doubling the speed doubles momentum and halves the de Broglie wavelength.",
    "task": "Write the nonrelativistic wavelength expression. Compare particles of equal speed and different masses. Identify why a relativistic correction can matter.",
    "question": "What happens to wavelength when momentum triples?",
    "options": [
      "It triples",
      "It remains unchanged",
      "It becomes one third as large"
    ],
    "answer": 2,
    "why": "Wavelength is inversely proportional to momentum.",
    "objective": "Write the nonrelativistic wavelength expression. Identify why a relativistic correction can matter.",
    "misconception": "Matter-wave wavelength is not a particle's physical diameter.",
    "review": "original; independent review pending"
  },
  {
    "track": "physical",
    "id": "completion-lorentz-time",
    "title": "Relativistic proper time and time dilation",
    "level": "Research",
    "body": "Special relativity distinguishes proper time measured along a clock's own worldline from coordinate time measured in a chosen inertial reference frame. For constant relative speed v between an inertial moving clock and a laboratory frame, elapsed laboratory coordinate time is γ times the moving clock's elapsed proper time, where γ=1/√(1−v²/c²). The relation compares specified events, not arbitrary simultaneous readings from distant clocks. At small speeds γ is close to one, while at relativistic speeds differences become substantial. Accelerated paths can be analyzed by integrating proper time rather than using a single constant-speed factor.\n\nWorked example: For v=0.6c, γ=1.25. A proper-time interval of four seconds corresponds to five seconds in the laboratory frame.\n\nCase analysis: A fictional analyst uses an everyday speed in the time-dilation formula. Should the difference generally be comparable to the elapsed time itself? No. For speeds much smaller than c, γ is extremely close to one.",
    "example": "For v=0.6c, γ=1.25. A proper-time interval of four seconds corresponds to five seconds in the laboratory frame.",
    "task": "Compute γ for 0.6c. Calculate laboratory elapsed time. Explain which clock measures proper time.",
    "question": "What is laboratory elapsed time in the example?",
    "options": [
      "5 s",
      "3.2 s",
      "4 s"
    ],
    "answer": 0,
    "why": "Multiply four seconds by the Lorentz factor 1.25.",
    "objective": "Compute γ for 0.6c. Explain which clock measures proper time.",
    "misconception": "Proper time refers to the events along the clock's worldline.",
    "review": "original; independent review pending"
  }
],labels={
  "compute": "Advanced data structures, algorithms and consistency",
  "physical": "Mechanics, fields, waves and modern physics"
};LESSONS.push(...added);for(const d of globalThis.ORIGIN_ADVANCED_PATHS){const items=added.filter(l=>l.track===d.track);if(items.length)d.paths.push({id:d.track+'-completion-analysis',title:labels[d.track],lessons:items.map(({id,title,level})=>({id,title,level}))})}})();

/* Completion series: biology and Earth science; independent review pending. */
(()=>{const added=[
  {
    "track": "bio",
    "id": "completion-mitosis-meiosis",
    "title": "Meiosis and chromosome-number reduction",
    "level": "Research",
    "body": "Meiosis generates haploid cells from a diploid precursor through two successive divisions after one round of DNA replication. During meiosis I, homologous chromosomes normally separate, reducing the chromosome-set number. During meiosis II, sister chromatids separate. Recombination between homologs and independent assortment contribute to genetic variation, although linked genes do not assort independently in every case. Chromosome number is conventionally counted by centromeres, whereas DNA content depends on replication and chromatid separation. Confusing these quantities can lead to incorrect interpretations of cell-cycle diagrams. Abnormal chromosome segregation can produce gametes with unexpected chromosome numbers.\n\nWorked example: In a hypothetical diploid species with 2n=6, a normal gamete has three chromosomes; each gamete carries one member of each homologous pair.\n\nCase analysis: A simulated cell has replicated all its chromosomes before meiosis I. Has its number of homologous chromosome sets doubled? No. Replication increases DNA content without doubling the number of chromosome sets.",
    "example": "In a hypothetical diploid species with 2n=6, a normal gamete has three chromosomes; each gamete carries one member of each homologous pair.",
    "task": "Draw three homologous pairs before replication. Represent homolog separation in meiosis I. Represent sister-chromatid separation in meiosis II.",
    "question": "How many chromosomes are in a normal gamete when 2n=6?",
    "options": [
      "6",
      "3",
      "12"
    ],
    "answer": 1,
    "why": "Meiosis reduces the diploid set number from two to one.",
    "objective": "Draw three homologous pairs before replication. Represent sister-chromatid separation in meiosis II.",
    "misconception": "DNA replication is not equivalent to a change in ploidy.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "completion-operon-control",
    "title": "Operon regulation and conditional gene expression",
    "level": "Research",
    "body": "An operon is a group of genes whose transcription can be coordinated by shared regulatory DNA in many bacteria. In the classic lac operon model, a repressor can bind an operator and inhibit transcription initiation. An inducer derived from lactose reduces the repressor's operator binding; glucose availability also affects activation through a separate regulatory pathway. Strong expression therefore depends on more than a single environmental input. The model demonstrates how regulatory proteins integrate information about available resources. Actual expression is graded and condition-dependent, rather than a perfectly digital switch, and other organisms use different regulatory architectures.\n\nWorked example: In a simplified lac model, abundant lactose and low glucose favor stronger transcription than conditions with abundant glucose and no lactose.\n\nCase analysis: A virtual bacterium has abundant lactose and abundant glucose. Must expression equal its maximum under lactose availability alone? No. Glucose-related regulation can affect the degree of activation even when repression is relieved.",
    "example": "In a simplified lac model, abundant lactose and low glucose favor stronger transcription than conditions with abundant glucose and no lactose.",
    "task": "Draw a promoter, operator and downstream genes. Compare four glucose-lactose conditions. Identify where repression and activation act.",
    "question": "What does operator-bound lac repressor primarily do?",
    "options": [
      "Copies DNA into protein",
      "Separates chromosomes",
      "Inhibits transcription initiation"
    ],
    "answer": 2,
    "why": "The repressor restricts expression by binding regulatory DNA.",
    "objective": "Draw a promoter, operator and downstream genes. Identify where repression and activation act.",
    "misconception": "The lac operon is not controlled by lactose alone.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "completion-membrane-potential",
    "title": "Membrane potential and ionic equilibrium",
    "level": "Research",
    "body": "A cell's membrane potential reflects unequal charge distributions across a membrane with selective ion permeability. For a single ion species at electrochemical equilibrium, the Nernst equation relates the inside-minus-outside potential to the concentration ratio: E=(RT/zF) ln(cout/cin), under an ideal activity approximation. The sign depends on ion charge and the concentration convention. When multiple species are permeable, the actual membrane potential generally differs from any one ion's equilibrium potential. Pumps maintain concentration gradients over time, whereas selective permeability allows those gradients to influence voltage. Equilibrium for one ion does not imply every membrane transport process has stopped.\n\nWorked example: At roughly 37 °C, a tenfold higher intracellular concentration of a monovalent positive ion corresponds to an ideal Nernst potential near −61 mV.\n\nCase analysis: A virtual cell has several ion channels open simultaneously. Must its voltage equal the equilibrium potential of one arbitrarily chosen ion? No. Relative permeabilities and other ion gradients affect the actual voltage.",
    "example": "At roughly 37 °C, a tenfold higher intracellular concentration of a monovalent positive ion corresponds to an ideal Nernst potential near −61 mV.",
    "task": "Identify the concentration ratio convention. Compute the logarithm for a tenfold ratio. Explain how reversing charge changes the sign.",
    "question": "What sign has the stated example's equilibrium potential?",
    "options": [
      "Negative",
      "Positive",
      "Necessarily zero"
    ],
    "answer": 0,
    "why": "The logarithm of outside-to-inside concentration is negative for a positive ion.",
    "objective": "Identify the concentration ratio convention. Explain how reversing charge changes the sign.",
    "misconception": "An individual equilibrium potential is not automatically the whole-cell membrane voltage.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "completion-antibody-affinity",
    "title": "Antibody affinity and equilibrium binding",
    "level": "Research",
    "body": "Affinity describes the strength of a particular binding interaction under specified conditions. For a simple one-to-one equilibrium between ligand L and binding site B, the dissociation constant Kd equals [L][B]/[LB]. When free ligand concentration is controlled and sites behave independently, the occupied fraction is [L]/(Kd+[L]). Lower Kd implies greater occupancy at the same free ligand concentration in this model. Avidity describes the combined effects of multiple interactions and can differ from single-site affinity. Binding affinity alone does not establish biological effectiveness, specificity against other targets or the kinetics of association and dissociation.\n\nWorked example: A hypothetical binding site with Kd=2 nM has fifty percent occupancy at free ligand concentration 2 nM.\n\nCase analysis: A virtual antibody binds one target more strongly than another in an equilibrium assay. Does affinity alone establish its effectiveness in a living organism? No. Biological function also depends on specificity, accessibility, kinetics and context.",
    "example": "A hypothetical binding site with Kd=2 nM has fifty percent occupancy at free ligand concentration 2 nM.",
    "task": "Write the equilibrium binding expression. Calculate occupancy at 2 and 6 nM for Kd=2 nM. Compare with Kd=6 nM at the same concentrations.",
    "question": "What is occupancy when free ligand equals Kd in the simple model?",
    "options": [
      "0.25",
      "0.5",
      "1"
    ],
    "answer": 1,
    "why": "The denominator is twice the numerator.",
    "objective": "Write the equilibrium binding expression. Compare with Kd=6 nM at the same concentrations.",
    "misconception": "Affinity and avidity are distinct binding concepts.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "completion-receptor-signaling",
    "title": "Signal amplification and receptor-mediated response",
    "level": "Research",
    "body": "A receptor can convert an extracellular binding event into intracellular changes through a signaling pathway. Amplification occurs when one activated component influences multiple downstream components, such as a catalytic enzyme modifying many substrate molecules. Cascades also contain feedback, degradation and inhibitory mechanisms that constrain output. A high extracellular signal does not necessarily produce a proportionally high response because receptors or downstream steps can saturate. Different cell types can respond differently to the same signal depending on receptor expression and pathway state. A simplified cascade diagram supports mechanistic reasoning, but must be checked against time-resolved measurements and intervention evidence.\n\nWorked example: In an illustrative two-step cascade, one activated component activates five intermediates and each intermediate modifies four substrates, yielding twenty modifications if all targets are available.\n\nCase analysis: A fictional cell's downstream targets are already nearly saturated. Must doubling the input signal double the final response? No. Finite target availability and other pathway constraints can limit amplification.",
    "example": "In an illustrative two-step cascade, one activated component activates five intermediates and each intermediate modifies four substrates, yielding twenty modifications if all targets are available.",
    "task": "Draw the two activation levels. Calculate output if each intermediate modifies three substrates. Identify one process that could limit amplification.",
    "question": "What is the illustrative total number of modifications?",
    "options": [
      "9",
      "5",
      "20"
    ],
    "answer": 2,
    "why": "Multiply five intermediates by four modifications per intermediate.",
    "objective": "Draw the two activation levels. Identify one process that could limit amplification.",
    "misconception": "Signal amplification does not imply unbounded or linear response.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "completion-oxygen-dissociation",
    "title": "Oxygen dissociation and cooperative transport",
    "level": "Research",
    "body": "Hemoglobin binds oxygen reversibly, and its oxygen saturation varies with oxygen partial pressure. Cooperative binding produces a sigmoidal equilibrium dissociation curve rather than a simple one-site hyperbola. A common descriptive measure is P50, the oxygen partial pressure at half saturation. A higher P50 generally indicates lower apparent oxygen affinity under comparable conditions. Temperature, pH, carbon dioxide and other factors can shift the curve. Saturation describes the fraction of binding sites occupied; oxygen content also depends on hemoglobin concentration and dissolved oxygen. An illustrative equilibrium curve is not a complete clinical or physiological transport model.\n\nWorked example: In a hypothetical curve with P50=26 pressure units, saturation is fifty percent at a partial pressure of 26 under the stated conditions.\n\nCase analysis: A virtual blood model doubles hemoglobin concentration while preserving the same saturation. Must its hemoglobin-bound oxygen content remain unchanged? No. The number of available binding sites has increased, even though the occupied fraction is unchanged.",
    "example": "In a hypothetical curve with P50=26 pressure units, saturation is fifty percent at a partial pressure of 26 under the stated conditions.",
    "task": "Identify P50 on a schematic sigmoid curve. Compare two curves with different P50 values. Distinguish oxygen saturation from bound oxygen amount.",
    "question": "What does P50 represent?",
    "options": [
      "Partial pressure at half saturation",
      "Maximum possible pressure",
      "Half the hemoglobin concentration"
    ],
    "answer": 0,
    "why": "P50 is defined by fifty percent equilibrium saturation.",
    "objective": "Identify P50 on a schematic sigmoid curve. Distinguish oxygen saturation from bound oxygen amount.",
    "misconception": "Saturation and oxygen content are different measurements.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "completion-life-table",
    "title": "Life tables and age-specific survival",
    "level": "Research",
    "body": "A life table summarizes survival and mortality across age intervals in a population or cohort. The quantity lₓ often denotes the proportion of an initial cohort surviving to age x. The conditional probability of dying before the next age boundary is qₓ=(lₓ−lₓ₊₁)/lₓ when lₓ is positive. This probability differs from the proportion of the original cohort dying in that interval. Cohort and period life tables have different interpretations, and changing environmental conditions can affect estimates. Life tables describe population-level patterns; they cannot predict the exact lifespan of an individual organism.\n\nWorked example: A fictional cohort begins with 100 individuals, of whom 80 reach age one and 60 reach age two. Conditional mortality between ages one and two is 20/80=0.25.\n\nCase analysis: A virtual analyst divides the deaths during the second interval by the initial cohort of 100. Does that give conditional mortality among those alive at age one? No. The conditional denominator must be the 80 individuals at risk at the interval's start.",
    "example": "A fictional cohort begins with 100 individuals, of whom 80 reach age one and 60 reach age two. Conditional mortality between ages one and two is 20/80=0.25.",
    "task": "Calculate both interval survival fractions. Find conditional mortality for each interval. Compare conditional deaths with deaths as a fraction of the original cohort.",
    "question": "What is conditional mortality in the second interval?",
    "options": [
      "0.2",
      "0.25",
      "0.4"
    ],
    "answer": 1,
    "why": "Twenty deaths among eighty survivors give one quarter.",
    "objective": "Calculate both interval survival fractions. Compare conditional deaths with deaths as a fraction of the original cohort.",
    "misconception": "Conditional mortality uses the population at risk at the interval's start.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "completion-metapopulation",
    "title": "Metapopulation occupancy and recolonization",
    "level": "Research",
    "body": "A metapopulation consists of local populations occupying habitat patches that can become extinct and recolonized. In a simple Levins model, the occupied fraction p changes according to dp/dt=cp(1−p)−ep, with positive colonization and extinction parameters c and e. The nonzero equilibrium p*=1−e/c exists when c exceeds e. Below that condition, the simple model predicts decline toward zero occupancy. It assumes equivalent patches, a large patch system and simplified dispersal; actual habitats may differ greatly in size, quality and connectivity. Occupancy measures the fraction of patches containing populations, not the number of individual organisms.\n\nWorked example: For c=0.4 and e=0.1 per time unit, the nonzero equilibrium occupancy is 0.75 in the ideal model.\n\nCase analysis: A virtual habitat landscape maintains seventy-five percent patch occupancy while local populations disappear and reappear. Does stable occupancy imply that every occupied patch is permanent? No. Recolonization and local extinction can balance while patch identities change.",
    "example": "For c=0.4 and e=0.1 per time unit, the nonzero equilibrium occupancy is 0.75 in the ideal model.",
    "task": "Solve the equilibrium equation. Compare equilibria at two extinction rates. Explain what occurs when e exceeds c.",
    "question": "What is the modeled nonzero equilibrium occupancy in the example?",
    "options": [
      "0.25",
      "1.33",
      "0.75"
    ],
    "answer": 2,
    "why": "Subtract the extinction-to-colonization ratio of one quarter from one.",
    "objective": "Solve the equilibrium equation. Explain what occurs when e exceeds c.",
    "misconception": "Stable patch occupancy need not imply stable occupancy of each patch.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "completion-phylogenetic-parsimony",
    "title": "Phylogenetic parsimony and character changes",
    "level": "Research",
    "body": "Phylogenetic parsimony evaluates candidate evolutionary trees by the minimum number of character-state changes needed to explain observed traits under a specified cost model. In simple unordered binary characters, a change from zero to one and its reversal receive equal cost. A tree grouping taxa with a shared derived character may require fewer changes than one scattering them across distant branches. Convergent evolution, reversals and unequal rates can complicate the interpretation, and different trees can have equal minimum scores. Parsimony is an inference criterion, not a guarantee that evolution literally followed the fewest possible changes. Modern phylogenetics also uses likelihood and Bayesian methods.\n\nWorked example: For four fictional taxa, A and B share state one while C and D share state zero. An unrooted tree with split AB|CD requires one change for this character, while AC|BD requires at least two.\n\nCase analysis: A virtual analyst has a single binary character favoring one tree. Does this establish that the inferred tree is certainly correct? No. Other characters and evolutionary models may favor alternatives.",
    "example": "For four fictional taxa, A and B share state one while C and D share state zero. An unrooted tree with split AB|CD requires one change for this character, while AC|BD requires at least two.",
    "task": "Draw both candidate splits. Assign internal states to minimize changes. Compare scores for the character.",
    "question": "How many changes are needed for AB|CD in the example?",
    "options": [
      "1",
      "2",
      "4"
    ],
    "answer": 0,
    "why": "The single edge separating the two state groups can carry one change.",
    "objective": "Draw both candidate splits. Compare scores for the character.",
    "misconception": "Minimum change count is a model-based criterion, not historical certainty.",
    "review": "original; independent review pending"
  },
  {
    "track": "bio",
    "id": "completion-competitive-exclusion",
    "title": "Niche overlap and competitive exclusion",
    "level": "Research",
    "body": "Competitive exclusion describes conditions under which species competing for the same limiting resource cannot coexist indefinitely at a stable equilibrium in a simple constant environment. Coexistence can instead arise from niche differences, spatial heterogeneity, temporal variation, trade-offs or interactions omitted from the simplest model. In two-species competition equations, each species' growth may depend on both its own density and its competitor's density. Whether each species can increase when rare provides a useful diagnostic of stable coexistence in common simple models. Observed overlap in resource use is not enough to determine whether competitive exclusion will occur.\n\nWorked example: In a hypothetical model with equal single-species carrying capacities and weak symmetric competition coefficients of 0.5, each species can invade the other's equilibrium and stable coexistence is possible.\n\nCase analysis: A virtual ecologist observes two species using one shared resource. Must one species inevitably disappear? No. Other resources, niche dimensions and population processes can permit coexistence.",
    "example": "In a hypothetical model with equal single-species carrying capacities and weak symmetric competition coefficients of 0.5, each species can invade the other's equilibrium and stable coexistence is possible.",
    "task": "Define a limiting resource and competitor density. Explain mutual invasibility. Identify one coexistence mechanism omitted from a constant homogeneous model.",
    "question": "What is a useful diagnostic of coexistence in the stated simple competition model?",
    "options": [
      "Both species have identical names",
      "Each species can increase when rare in the other's equilibrium",
      "The combined density is always zero"
    ],
    "answer": 1,
    "why": "Mutual invasibility is a diagnostic of stable coexistence in this simple setting.",
    "objective": "Define a limiting resource and competitor density. Identify one coexistence mechanism omitted from a constant homogeneous model.",
    "misconception": "Resource overlap alone does not establish inevitable exclusion.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "completion-soil-water-balance",
    "title": "Root-zone water balance and evapotranspiration",
    "level": "Research",
    "body": "A root-zone water balance accounts for changes in soil water storage over a chosen interval. With all flows expressed as equivalent water depths, a simplified balance is ΔS=P+I−ET−R−D, where precipitation P and irrigation I are inputs, evapotranspiration ET, runoff R and deep drainage D are outputs. Capillary rise or lateral flow may need additional terms. The balance cannot identify each unknown flux from storage measurements alone when several quantities are missing. Soil storage has physical limits that depend on root depth and water content. Time resolution and the boundary of the chosen soil volume determine what is included.\n\nWorked example: A hypothetical weekly balance has precipitation 30 mm, irrigation 10 mm, evapotranspiration 25 mm, runoff 5 mm and drainage 4 mm, giving storage increase 6 mm.\n\nCase analysis: A virtual soil model reports unchanged storage during a rainy week. Does that imply evapotranspiration was zero? No. Outputs can balance inputs while storage remains unchanged.",
    "example": "A hypothetical weekly balance has precipitation 30 mm, irrigation 10 mm, evapotranspiration 25 mm, runoff 5 mm and drainage 4 mm, giving storage increase 6 mm.",
    "task": "Sum the inputs and outputs separately. Compute the storage change. Identify one omitted flux that might matter.",
    "question": "What is the storage increase in the example?",
    "options": [
      "14 mm",
      "40 mm",
      "6 mm"
    ],
    "answer": 2,
    "why": "Total inputs are forty millimetres and outputs are thirty-four.",
    "objective": "Sum the inputs and outputs separately. Identify one omitted flux that might matter.",
    "misconception": "An unchanged storage volume does not imply absent water fluxes.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "completion-darcy-transmissivity",
    "title": "Aquifer transmissivity and integrated groundwater flow",
    "level": "Research",
    "body": "Transmissivity measures the capacity of a saturated aquifer to transmit water through its saturated thickness. For a homogeneous layer of hydraulic conductivity K and thickness b, transmissivity T=Kb. Under a simplified horizontal Darcy-flow model with uniform hydraulic gradient i, discharge per unit aquifer width is Ti in magnitude. Transmissivity has dimensions of area per time, whereas hydraulic conductivity has dimensions of length per time. Heterogeneous layering, changing saturated thickness and anisotropy can make effective transmissivity direction- or condition-dependent. Pumping and boundary conditions determine actual hydraulic gradients; transmissivity alone does not determine discharge.\n\nWorked example: A fictional aquifer with K=2 m/day and saturated thickness 10 m has T=20 m²/day; at gradient 0.01, flow per unit width is 0.2 m²/day.\n\nCase analysis: A virtual aquifer loses saturated thickness while conductivity stays constant. Must its transmissivity remain constant? No. Under the homogeneous model, transmissivity scales with saturated thickness.",
    "example": "A fictional aquifer with K=2 m/day and saturated thickness 10 m has T=20 m²/day; at gradient 0.01, flow per unit width is 0.2 m²/day.",
    "task": "Compute transmissivity. Calculate flow per unit width at the stated gradient. Repeat with half the saturated thickness.",
    "question": "What is transmissivity in the example?",
    "options": [
      "20 m²/day",
      "5 m/day",
      "0.2 m²/day"
    ],
    "answer": 0,
    "why": "Multiply conductivity by saturated thickness.",
    "objective": "Compute transmissivity. Repeat with half the saturated thickness.",
    "misconception": "Transmissivity is not the same quantity as hydraulic conductivity.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "completion-potential-temperature",
    "title": "Potential temperature and adiabatic comparison",
    "level": "Research",
    "body": "Potential temperature is the temperature a dry air parcel would attain if brought adiabatically and reversibly to a reference pressure p₀. For an ideal dry gas with approximately constant heat capacity, θ=T(p₀/p)^(R/cp). It provides a way to compare parcels at different pressures without confusing adiabatic temperature changes with heating or cooling by external energy exchange. In the dry ideal model, potential temperature is conserved along an adiabatic parcel trajectory. Moist processes and mixing require additional considerations. A potential-temperature profile can help diagnose dry static stability, but it is not identical to an ordinary temperature profile.\n\nWorked example: A hypothetical parcel at reference pressure p₀ has potential temperature equal to its actual absolute temperature because the pressure ratio is one.\n\nCase analysis: A virtual dry parcel rises adiabatically into lower pressure and cools. Must its potential temperature decrease by the same amount? No. Ideal dry adiabatic motion conserves potential temperature despite changes in actual temperature.",
    "example": "A hypothetical parcel at reference pressure p₀ has potential temperature equal to its actual absolute temperature because the pressure ratio is one.",
    "task": "Explain why temperatures must use kelvins. Calculate θ at the reference pressure. Compare two parcels at equal temperature but different pressure.",
    "question": "What happens to θ for ideal reversible dry adiabatic motion?",
    "options": [
      "It always doubles",
      "It stays constant",
      "It becomes zero"
    ],
    "answer": 1,
    "why": "Potential temperature is defined through a reversible dry adiabatic transformation to the reference pressure.",
    "objective": "Explain why temperatures must use kelvins. Compare two parcels at equal temperature but different pressure.",
    "misconception": "Actual temperature and potential temperature are distinct variables.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "completion-latent-heat-flux",
    "title": "Latent heat flux and surface evaporation",
    "level": "Research",
    "body": "Evaporation transfers energy because converting liquid water to vapor requires latent heat. If water mass flux E is expressed in kg per square metre per second, the associated latent heat flux is LvE, where Lv is the latent heat of vaporization at the relevant temperature. An upward evaporative flux removes energy from the surface in a conventional surface energy balance. Condensation reverses the phase change and releases latent heat. Evaporation rates depend on available energy, humidity gradients, turbulence and water supply, so latent heat alone cannot determine them. Sign conventions and averaging intervals must be made explicit.\n\nWorked example: A hypothetical evaporation of 1 kg/m² over 10000 seconds at Lv=2.5 million J/kg corresponds to mean latent heat flux 250 W/m².\n\nCase analysis: A virtual wet surface receives constant radiation but gradually dries. Must its evaporation remain constant? No. Water availability and other transfer constraints can alter the latent flux.",
    "example": "A hypothetical evaporation of 1 kg/m² over 10000 seconds at Lv=2.5 million J/kg corresponds to mean latent heat flux 250 W/m².",
    "task": "Convert evaporation depth or mass to mass flux. Calculate the latent energy transfer. Explain why surface drying can change the flux.",
    "question": "What is the mean latent heat flux in the example?",
    "options": [
      "25 W/m²",
      "2500 W/m²",
      "250 W/m²"
    ],
    "answer": 2,
    "why": "Divide the latent energy per square metre by the elapsed seconds.",
    "objective": "Convert evaporation depth or mass to mass flux. Explain why surface drying can change the flux.",
    "misconception": "Latent heat flux depends on phase-change rate, not temperature alone.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "completion-pressure-gradient-ocean",
    "title": "Hydrostatic balance and ocean pressure",
    "level": "Research",
    "body": "Hydrostatic balance describes a fluid whose vertical pressure gradient balances its weight per unit volume. Taking z positive upward gives dp/dz=−ρg. For constant density and gravitational acceleration, pressure increases linearly with depth by ρgh relative to surface pressure. In the ocean, density varies with temperature, salinity and pressure, so more detailed calculations integrate the density profile. Gauge pressure relative to the surface differs from absolute pressure, which includes atmospheric loading. Hydrostatic balance neglects significant vertical acceleration and does not by itself determine horizontal currents.\n\nWorked example: In a fictional constant-density water column with density 1000 kg/m³, a depth of ten metres gives a gauge pressure increase of about 98100 Pa.\n\nCase analysis: A virtual instrument displays gauge pressure at the water surface. Must its reading equal the atmospheric absolute pressure? No. Gauge pressure is measured relative to its reference, which can be the local atmosphere.",
    "example": "In a fictional constant-density water column with density 1000 kg/m³, a depth of ten metres gives a gauge pressure increase of about 98100 Pa.",
    "task": "Calculate gauge pressure at ten metres. Repeat at twenty metres. Explain the difference between gauge and absolute pressure.",
    "question": "What is the ideal gauge pressure increase at ten metres in the example?",
    "options": [
      "98100 Pa",
      "981 Pa",
      "9810000 Pa"
    ],
    "answer": 0,
    "why": "Multiply density, gravitational acceleration and depth.",
    "objective": "Calculate gauge pressure at ten metres. Explain the difference between gauge and absolute pressure.",
    "misconception": "Pressure-depth proportionality assumes constant density and gravity.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "completion-ocean-ekman",
    "title": "Ekman transport and wind-driven surface flow",
    "level": "Research",
    "body": "Wind stress can transfer horizontal momentum into the ocean's surface layer. In an ideal steady homogeneous Ekman model on a rotating Earth, the depth-integrated horizontal transport is perpendicular to the applied wind stress, with magnitude |τ|/(ρ|f|), where τ is stress, ρ is seawater density and f is the Coriolis parameter. The transport lies to the right of wind stress in the Northern Hemisphere and to the left in the Southern Hemisphere. Individual currents within the layer do not necessarily point in that integrated direction. Near-equatorial conditions, coastlines, stratification and time dependence can invalidate the ideal model.\n\nWorked example: For hypothetical stress 0.1 N/m², density 1000 kg/m³ and |f|=10⁻⁴ s⁻¹, transport magnitude is 1 m²/s.\n\nCase analysis: A virtual analyst observes a surface-current direction different from the depth-integrated Ekman transport direction. Does this alone contradict the ideal theory? No. The depth-integrated direction and individual layer currents are distinct.",
    "example": "For hypothetical stress 0.1 N/m², density 1000 kg/m³ and |f|=10⁻⁴ s⁻¹, transport magnitude is 1 m²/s.",
    "task": "Compute the transport magnitude. Draw the integrated direction in each hemisphere. Explain why the equatorial limit is problematic.",
    "question": "What is the transport magnitude in the example?",
    "options": [
      "10 m/s",
      "1 m²/s",
      "0.1 m²/s"
    ],
    "answer": 1,
    "why": "Divide stress by density times the Coriolis parameter magnitude.",
    "objective": "Compute the transport magnitude. Explain why the equatorial limit is problematic.",
    "misconception": "Ekman transport is a depth-integrated quantity, not a single surface velocity.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "completion-clausius-clapeyron",
    "title": "Saturation vapor pressure and temperature sensitivity",
    "level": "Research",
    "body": "The Clausius–Clapeyron relation describes how equilibrium vapor pressure varies with temperature. With ideal vapor behavior, negligible liquid volume and approximately constant latent heat of vaporization, its differential approximation is d ln es/dT=Lv/(Rv T²), where Rv is the specific gas constant for water vapor. Near ordinary terrestrial surface temperatures, this implies a fractional increase of roughly six to seven percent per kelvin in saturation vapor pressure. It does not directly predict relative humidity, which depends on actual vapor pressure as well. The fractional sensitivity changes with temperature, and precipitation depends on atmospheric dynamics and moisture transport.\n\nWorked example: At T=290 K, using Lv=2.5 million J/kg and Rv=461 J/(kg·K), the approximate fractional sensitivity is 0.064 per kelvin.\n\nCase analysis: A virtual air parcel warms while its actual vapor pressure remains constant. Must its relative humidity remain unchanged? No. Saturation vapor pressure rises, so the ratio of actual to saturation pressure falls.",
    "example": "At T=290 K, using Lv=2.5 million J/kg and Rv=461 J/(kg·K), the approximate fractional sensitivity is 0.064 per kelvin.",
    "task": "Calculate the derivative at 290 K. Repeat at 300 K. Explain how relative humidity depends on both vapor pressures.",
    "question": "What is the approximate fractional sensitivity in the example?",
    "options": [
      "64% per K",
      "0.064% per K",
      "6.4% per K"
    ],
    "answer": 2,
    "why": "Evaluate Lv/(RvT²), giving about 0.064 or 6.4 percent per kelvin.",
    "objective": "Calculate the derivative at 290 K. Explain how relative humidity depends on both vapor pressures.",
    "misconception": "Saturation vapor pressure is not a direct prediction of atmospheric water content.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "completion-radiative-emissivity",
    "title": "Emissivity and thermal radiative exchange",
    "level": "Research",
    "body": "An ideal blackbody emits thermal radiant power per area σT⁴, where σ is the Stefan–Boltzmann constant and T is absolute temperature. A graybody approximation multiplies this by emissivity ε between zero and one, giving εσT⁴. For a small gray surface exchanging radiation with large isothermal black surroundings, an idealized net outgoing flux is εσ(Ts⁴−Tsur⁴). This model assumes suitable geometry and effective spectral properties. Actual atmospheric and surface radiation is wavelength-dependent, and emissivity cannot be replaced by visible reflectivity without additional conditions. Net exchange must distinguish emitted radiation from absorbed incoming radiation.\n\nWorked example: Two fictional gray surfaces of equal temperature but emissivities 0.8 and 0.4 emit radiant fluxes in a ratio of two under the graybody approximation.\n\nCase analysis: A virtual surface has the same temperature as its surrounding black enclosure. Must its emitted radiation vanish? No. Emission continues, but incoming absorption balances it in the stated net-exchange model.",
    "example": "Two fictional gray surfaces of equal temperature but emissivities 0.8 and 0.4 emit radiant fluxes in a ratio of two under the graybody approximation.",
    "task": "Write the emitted flux expression. Compare the two emissivities. Distinguish emitted from net outgoing flux.",
    "question": "What is the emitted-flux ratio for the two example surfaces?",
    "options": [
      "2",
      "0.5",
      "4"
    ],
    "answer": 0,
    "why": "At equal temperature, emitted flux is proportional to emissivity.",
    "objective": "Write the emitted flux expression. Distinguish emitted from net outgoing flux.",
    "misconception": "Zero net radiation does not mean zero emission.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "completion-plate-motion",
    "title": "Plate kinematics and relative velocity",
    "level": "Research",
    "body": "Tectonic plate motion is commonly described through relative velocities between plates rather than absolute motion in a uniquely fixed global frame. Locally, a relative velocity vector can be resolved into components perpendicular and parallel to a plate boundary. Convergence or divergence relates to the signed perpendicular component; strike-parallel motion relates to the tangential component. In a spherical global model, plate rotations about Euler poles provide a more complete representation. Measured surface velocities can also include elastic deformation, local fault slip and other nonrigid effects. A kinematic description establishes how motion is represented, not all forces causing it.\n\nWorked example: A hypothetical relative motion of 5 cm/year perpendicular to a boundary and 12 cm/year parallel to it has magnitude 13 cm/year by the Pythagorean relation.\n\nCase analysis: A virtual boundary exhibits both convergence and strike-parallel motion. Must it be classified as purely convergent in a local kinematic description? No. Both components are relevant to describing oblique relative motion.",
    "example": "A hypothetical relative motion of 5 cm/year perpendicular to a boundary and 12 cm/year parallel to it has magnitude 13 cm/year by the Pythagorean relation.",
    "task": "Draw the perpendicular and tangential axes. Calculate the velocity magnitude. Determine the angle relative to one axis.",
    "question": "What is the relative speed magnitude in the example?",
    "options": [
      "17 cm/year",
      "13 cm/year",
      "7 cm/year"
    ],
    "answer": 1,
    "why": "The orthogonal components combine as the square root of 25+144.",
    "objective": "Draw the perpendicular and tangential axes. Determine the angle relative to one axis.",
    "misconception": "Relative velocity does not uniquely identify the driving forces.",
    "review": "original; independent review pending"
  },
  {
    "track": "earth",
    "id": "completion-sediment-shields",
    "title": "Shields parameter and sediment motion thresholds",
    "level": "Research",
    "body": "The Shields parameter expresses bed shear stress relative to the submerged weight scale of sediment grains: θ=τ/[(ρs−ρ)gd], where τ is bed shear stress, ρs and ρ are sediment and fluid densities, g is gravity and d is representative grain diameter. It is dimensionless and helps organize empirical thresholds for incipient grain motion. Critical values depend on grain Reynolds number, bed packing, shape, slope and other conditions. A single assumed threshold is therefore only an approximate model. Sediment transport rates also depend on factors beyond whether grains have begun moving, including sediment supply and flow variability.\n\nWorked example: In a hypothetical comparison with fixed stress and densities, doubling representative grain diameter halves the Shields parameter.\n\nCase analysis: A virtual river has the same Shields parameter in two different sediment beds. Must both have identical sediment transport rates? No. The parameter is a useful dimensionless ratio but does not capture all sediment and flow characteristics.",
    "example": "In a hypothetical comparison with fixed stress and densities, doubling representative grain diameter halves the Shields parameter.",
    "task": "Check the units of the numerator and denominator. Compare the parameter for two grain diameters. Explain why critical thresholds can vary.",
    "question": "How does θ change when d doubles with other inputs fixed?",
    "options": [
      "It doubles",
      "It quadruples",
      "It halves"
    ],
    "answer": 2,
    "why": "Grain diameter occurs in the denominator of the ratio.",
    "objective": "Check the units of the numerator and denominator. Explain why critical thresholds can vary.",
    "misconception": "An incipient-motion threshold is not a complete transport-rate equation.",
    "review": "original; independent review pending"
  }
],labels={
  "bio": "Cellular regulation, heredity and ecological dynamics",
  "earth": "Hydrology, atmosphere, ocean and geology"
};LESSONS.push(...added);for(const d of globalThis.ORIGIN_ADVANCED_PATHS){const items=added.filter(l=>l.track===d.track);if(items.length)d.paths.push({id:d.track+'-completion-analysis',title:labels[d.track],lessons:items.map(({id,title,level})=>({id,title,level}))})}})();

/* Completion series: economics and research methodology; independent review pending. */
(()=>{const added=[
  {
    "track": "economics",
    "id": "completion-cross-price-elasticity",
    "title": "Cross-price elasticity and related goods",
    "level": "Research",
    "body": "Cross-price elasticity measures how the quantity demanded of one good responds to a change in another good's price, holding relevant conditions fixed. A local elasticity can be written as the derivative of quantity with respect to the other price multiplied by that price divided by quantity. Positive cross-price elasticity is consistent with gross substitutes in this demand framework, while negative elasticity is consistent with gross complements. Estimates depend on the market boundary, time horizon and whether income is compensated. A raw correlation between two observed prices or sales quantities does not by itself identify this response.\n\nWorked example: In a hypothetical comparison, the price of good B rises by ten percent and demand for good A rises by five percent, giving an approximate cross-price elasticity of 0.5.\n\nCase analysis: A fictional analyst sees positive cross-price elasticity between two products. Does this establish that the products have identical functions? No. It indicates a demand response consistent with substitution, not physical identity.",
    "example": "In a hypothetical comparison, the price of good B rises by ten percent and demand for good A rises by five percent, giving an approximate cross-price elasticity of 0.5.",
    "task": "Calculate the approximate elasticity. Compare its sign with a hypothetical negative response. Identify one condition that must be held fixed.",
    "question": "What is the approximate elasticity in the example?",
    "options": [
      "0.5",
      "2",
      "−0.5"
    ],
    "answer": 0,
    "why": "Divide the percentage demand change by the percentage price change of the other good.",
    "objective": "Calculate the approximate elasticity. Identify one condition that must be held fixed.",
    "misconception": "Cross-price elasticity is a response measure rather than a simple correlation.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "completion-consumer-budget",
    "title": "Budget constraints and feasible consumption",
    "level": "Research",
    "body": "A consumer budget constraint specifies the bundles affordable at given prices and available expenditure. For two goods with positive prices p₁ and p₂ and budget M, feasible nonnegative quantities satisfy p₁x₁+p₂x₂≤M. The boundary has intercepts M/p₁ and M/p₂ and slope −p₁/p₂ when x₁ is horizontal. Changing income at fixed prices shifts the boundary in parallel; changing one price generally rotates it around the other intercept. A budget constraint identifies feasibility, not the consumer's preferences or chosen bundle. Indivisible goods, credit constraints and nonlinear prices can alter the simple geometry.\n\nWorked example: A fictional consumer has budget 60 and prices 3 and 6. The maximum individual quantities are twenty and ten, with boundary slope −0.5.\n\nCase analysis: A virtual household's income doubles while both prices stay fixed. Does the slope of its budget boundary change? No. Relative prices remain unchanged, although both intercepts double.",
    "example": "A fictional consumer has budget 60 and prices 3 and 6. The maximum individual quantities are twenty and ten, with boundary slope −0.5.",
    "task": "Find both intercepts. Check whether bundle (8,6) is affordable. Recompute the boundary if the first price doubles.",
    "question": "What is the maximum quantity of the second good in the example?",
    "options": [
      "20",
      "10",
      "360"
    ],
    "answer": 1,
    "why": "Divide the budget of sixty by the second price of six.",
    "objective": "Find both intercepts. Recompute the boundary if the first price doubles.",
    "misconception": "Affordability alone does not determine preferred consumption.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "completion-cournot-competition",
    "title": "Cournot competition and quantity best responses",
    "level": "Research",
    "body": "The Cournot model represents firms choosing quantities while market price depends on total output. Each firm evaluates how changing its own quantity affects revenue, treating its competitors' quantities as fixed. In a simple two-firm model with inverse demand P=a−b(q₁+q₂), positive b, and common constant marginal cost c<a, the interior best response of firm one is (a−c−bq₂)/(2b), constrained to nonnegative output. A symmetric equilibrium occurs when both best responses coincide. Predictions depend on simultaneous quantity choice, demand, cost and market assumptions; actual firms may instead compete on prices, capacity or differentiated products.\n\nWorked example: With a=100, b=1 and c=10, symmetric equilibrium quantities are thirty per firm, giving total output sixty and price forty.\n\nCase analysis: A fictional firm raises its competitor's assumed output while demand and marginal cost remain fixed. Does its interior Cournot best response increase? No. Greater competing quantity reduces its residual marginal-revenue opportunity in this model.",
    "example": "With a=100, b=1 and c=10, symmetric equilibrium quantities are thirty per firm, giving total output sixty and price forty.",
    "task": "Derive the first firm's marginal revenue. Solve the symmetric best-response equation. Compute equilibrium price and profit before fixed costs.",
    "question": "What is each firm's symmetric equilibrium quantity in the example?",
    "options": [
      "45",
      "90",
      "30"
    ],
    "answer": 2,
    "why": "The symmetric best-response equation is q=(90−q)/2, giving thirty.",
    "objective": "Derive the first firm's marginal revenue. Compute equilibrium price and profit before fixed costs.",
    "misconception": "Cournot quantity competition is not a universal description of strategic markets.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "completion-bertrand-competition",
    "title": "Bertrand pricing and homogeneous-product assumptions",
    "level": "Research",
    "body": "In the textbook Bertrand duopoly, firms simultaneously choose prices for an identical product, face identical constant marginal costs and can satisfy all demand. Customers purchase from the cheaper firm, with a specified split at equal prices. When a price exceeds marginal cost, a competitor can often profit by slightly undercutting it and capturing demand. Under the standard assumptions, pricing at marginal cost is a Nash equilibrium. Capacity constraints, product differentiation, repeated interaction and asymmetric costs can change the conclusion. The model illustrates how the chosen strategic variable and institutional assumptions shape predicted competition, rather than establishing that every two-firm market has competitive prices.\n\nWorked example: If both hypothetical firms have marginal cost ten and price at twelve, either can potentially profit by charging slightly less than twelve and serving the market.\n\nCase analysis: A virtual model has two sellers with distinct products and loyal customers. Does the homogeneous-good Bertrand conclusion automatically apply? No. Differentiation alters how customers respond to price differences.",
    "example": "If both hypothetical firms have marginal cost ten and price at twelve, either can potentially profit by charging slightly less than twelve and serving the market.",
    "task": "Describe a firm's incentive when both prices exceed cost. Explain why below-cost sales are unattractive in the standard model. Identify a capacity assumption.",
    "question": "What is the textbook equilibrium price with identical marginal cost ten?",
    "options": [
      "10",
      "12",
      "20"
    ],
    "answer": 0,
    "why": "Under the stated model, above-cost prices invite profitable undercutting.",
    "objective": "Describe a firm's incentive when both prices exceed cost. Identify a capacity assumption.",
    "misconception": "The marginal-cost result depends on restrictive model assumptions.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "completion-price-floor",
    "title": "Binding price floors and excess supply",
    "level": "Research",
    "body": "A price floor sets a minimum permitted transaction price in a market. In a basic competitive model with downward-sloping demand and upward-sloping supply, a floor above the unrestricted equilibrium price creates quantity supplied greater than quantity demanded. Unless another purchaser absorbs the excess or market rules differ, not every offered unit can be sold. A floor at or below equilibrium is nonbinding in that simple model. Welfare and distributional consequences depend on allocation, enforcement and the appropriate market benchmark. For example, labor markets with buyer power may respond differently from the perfectly competitive textbook case.\n\nWorked example: In a fictional market, demand is Qd=100−2P and supply is Qs=2P. Equilibrium price is 25; at a floor of 30, demand is forty and supply is sixty.\n\nCase analysis: A virtual regulator sets a floor of twenty in this market. Must the unrestricted equilibrium change? No. The minimum lies below the equilibrium price and is nonbinding under the model.",
    "example": "In a fictional market, demand is Qd=100−2P and supply is Qs=2P. Equilibrium price is 25; at a floor of 30, demand is forty and supply is sixty.",
    "task": "Solve the unrestricted equilibrium. Calculate quantities at the binding floor. Distinguish actual transactions from offered supply.",
    "question": "How much excess supply occurs at the floor of thirty?",
    "options": [
      "40",
      "20",
      "60"
    ],
    "answer": 1,
    "why": "Subtract demand forty from supply sixty.",
    "objective": "Solve the unrestricted equilibrium. Distinguish actual transactions from offered supply.",
    "misconception": "A price floor does not imply that all offered units are transacted.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "completion-fiscal-multiplier",
    "title": "Simple expenditure multipliers and model boundaries",
    "level": "Research",
    "body": "A simple fixed-price Keynesian expenditure model assumes output adjusts to planned spending, with consumption C=C₀+cY and marginal propensity to consume c between zero and one. In a closed economy without taxes, equilibrium Y=C₀+cY+I+G gives a change in output of ΔG/(1−c) for an exogenous spending change when other autonomous components remain fixed. The multiplier summarizes induced spending rounds in that stylized model. Taxes, imports, interest-rate responses, supply constraints and expectations can alter real-world multipliers. The algebra does not establish a universal causal estimate for a specific policy or economy.\n\nWorked example: For c=0.8, a hypothetical government-spending increase of ten units yields an equilibrium output increase of fifty in the specified fixed-price model.\n\nCase analysis: A virtual economy is already constrained by production capacity. Can the fixed-price multiplier be applied unchanged as a real output forecast? No. Capacity and price responses violate key simplifying assumptions.",
    "example": "For c=0.8, a hypothetical government-spending increase of ten units yields an equilibrium output increase of fifty in the specified fixed-price model.",
    "task": "Derive the equilibrium income equation. Calculate the example's output change. Repeat with c=0.5.",
    "question": "What is the simple multiplier when c=0.8?",
    "options": [
      "0.8",
      "1.8",
      "5"
    ],
    "answer": 2,
    "why": "Take the reciprocal of one minus the marginal propensity to consume.",
    "objective": "Derive the equilibrium income equation. Repeat with c=0.5.",
    "misconception": "A theoretical multiplier is not automatically an empirical policy effect.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "completion-money-velocity",
    "title": "Money velocity and the quantity identity",
    "level": "Research",
    "body": "The quantity identity MV=PY relates a defined money aggregate M, its income velocity V, the price level P and real output Y. Velocity is defined as nominal output divided by that money aggregate over a compatible period, so the identity holds by construction under consistent definitions. It does not by itself establish causal direction or a constant velocity. Institutional changes, financial conditions and payment practices can alter velocity, and real output may respond differently across time horizons. Growth-rate approximations can be useful for small changes, but exact comparisons use products of growth factors.\n\nWorked example: If hypothetical M=100 and nominal output PY=500 over a year, measured annual income velocity is five.\n\nCase analysis: A virtual economy doubles a money aggregate while nominal output remains unchanged. Must measured velocity remain fixed by the identity? No. Given unchanged nominal output, measured velocity halves.",
    "example": "If hypothetical M=100 and nominal output PY=500 over a year, measured annual income velocity is five.",
    "task": "Calculate velocity for the example. Repeat after money doubles at fixed nominal output. Explain why an identity is not a causal model.",
    "question": "What is measured velocity in the example?",
    "options": [
      "5",
      "0.2",
      "50000"
    ],
    "answer": 0,
    "why": "Divide nominal output by the defined money aggregate.",
    "objective": "Calculate velocity for the example. Explain why an identity is not a causal model.",
    "misconception": "MV=PY does not assume velocity is constant.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "completion-balance-of-payments",
    "title": "Balance of payments and accounting counterparts",
    "level": "Research",
    "body": "The balance of payments records economic transactions between residents of an economy and nonresidents over a period. Its accounts distinguish current transactions such as trade and income, capital transfers and transactions in financial assets and liabilities. Double-entry accounting creates counterpart entries for each transaction, while practical statistics can include errors and omissions. Sign conventions vary, especially between net financial acquisition and net financial inflow presentations. An external-account deficit is not automatically evidence of insolvency or poor welfare; its financing, composition and economic context matter. The balance-of-payments identity records accounting consistency, not a standalone causal mechanism.\n\nWorked example: A fictional resident imports goods worth one hundred units and pays by transferring a foreign financial deposit; the goods transaction has an offsetting financial counterpart.\n\nCase analysis: A virtual analyst counts the imported goods but omits the payment-side financial transaction. Is the resulting ledger a complete double-entry account? No. The import must have an accounting counterpart in the relevant financial or other account.",
    "example": "A fictional resident imports goods worth one hundred units and pays by transferring a foreign financial deposit; the goods transaction has an offsetting financial counterpart.",
    "task": "Identify the current-account transaction in the example. Describe its financial counterpart without imposing a sign convention. Explain why errors and omissions may be recorded.",
    "question": "What principle underlies the balance-of-payments accounts?",
    "options": [
      "Every country must export more than it imports",
      "Double-entry accounting",
      "All financial transactions are domestic"
    ],
    "answer": 1,
    "why": "Transactions are recorded with offsetting accounting entries.",
    "objective": "Identify the current-account transaction in the example. Explain why errors and omissions may be recorded.",
    "misconception": "A current-account balance alone does not establish economic health.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "completion-moral-hazard",
    "title": "Moral hazard and hidden action incentives",
    "level": "Research",
    "body": "Moral hazard describes incentive problems that arise when one party's actions after an agreement affect outcomes but are imperfectly observable or contractible by another party. Risk sharing or protection can change the private cost of risky actions. This differs from adverse selection, which concerns hidden information about relevant types before contracting in common textbook formulations. Moral hazard need not imply deliberate misconduct or moral character defects. Contracts can balance risk protection and incentives through monitoring, deductibles, performance measures or other mechanisms, though such devices may introduce costs and distortions.\n\nWorked example: In a fictional warranty arrangement, a user whose maintenance effort is unobservable may face weaker private incentives to prevent failures if all repair costs are covered.\n\nCase analysis: A virtual insurer faces uncertainty about applicants' existing risk characteristics before enrollment. Is that alone the standard hidden-action moral hazard problem? No. Pre-contract hidden type information is commonly analyzed as adverse selection.",
    "example": "In a fictional warranty arrangement, a user whose maintenance effort is unobservable may face weaker private incentives to prevent failures if all repair costs are covered.",
    "task": "Identify the hidden action in the warranty example. Describe the incentive change from full coverage. Propose one trade-off between protection and monitoring.",
    "question": "Which feature defines the standard hidden-action problem?",
    "options": [
      "Identical information about every action",
      "A fixed price by itself",
      "Unobservable or imperfectly contractible action after agreement"
    ],
    "answer": 2,
    "why": "Moral hazard concerns incentive-relevant actions that cannot be fully observed or contracted.",
    "objective": "Identify the hidden action in the warranty example. Propose one trade-off between protection and monitoring.",
    "misconception": "Moral hazard does not by itself imply a moral failing.",
    "review": "original; independent review pending"
  },
  {
    "track": "economics",
    "id": "completion-repeated-games",
    "title": "Repeated games and conditional cooperation",
    "level": "Research",
    "body": "A repeated game allows players to interact through multiple rounds, so current actions can affect future responses. In an indefinitely repeated stage game with discount factor δ between zero and one, future payoffs have present weights δᵗ. A strategy may condition later behavior on earlier observations. Cooperation can sometimes be sustained by the threat of future punishment when the discounted loss from deviating exceeds the immediate benefit, provided strategies and beliefs satisfy the relevant equilibrium conditions. Finite horizons, imperfect observation, uncertain continuation and credible punishments change the analysis. Repetition alone does not guarantee cooperation.\n\nWorked example: In a fictional repeated interaction, cooperation gives three per round and a one-time deviation gives five followed by one each later round. Comparing 3/(1−δ) with 5+δ/(1−δ) gives a cooperation condition δ≥0.5 for this deviation calculation.\n\nCase analysis: A virtual game has players who place almost no weight on future rounds. Will a distant future penalty necessarily prevent a profitable immediate deviation? No. Heavy discounting reduces the present value of future consequences.",
    "example": "In a fictional repeated interaction, cooperation gives three per round and a one-time deviation gives five followed by one each later round. Comparing 3/(1−δ) with 5+δ/(1−δ) gives a cooperation condition δ≥0.5 for this deviation calculation.",
    "task": "Compute the discounted cooperation payoff. Compute the deviation-and-punishment payoff. Solve their inequality.",
    "question": "What threshold does the example's deviation comparison give?",
    "options": [
      "δ≥0.5",
      "δ≥1.5",
      "δ=0"
    ],
    "answer": 0,
    "why": "Rearrange 3≥5(1−δ)+δ to obtain 4δ≥2.",
    "objective": "Compute the discounted cooperation payoff. Solve their inequality.",
    "misconception": "Deterring one deviation does not automatically verify every equilibrium requirement.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "completion-instrumental-variables",
    "title": "Instrumental variables and identification assumptions",
    "level": "Research",
    "body": "An instrumental-variable design uses a variable Z that shifts an exposure X to help estimate a causal effect on outcome Y under specified assumptions. Relevance requires the instrument to affect or predict the exposure in the appropriate model. Independence or exogeneity concerns its relation to unmeasured outcome causes, while the exclusion restriction rules out a direct effect on the outcome except through the exposure. With a binary instrument and treatment, a Wald ratio divides the instrument's outcome contrast by its treatment contrast. A local average treatment effect interpretation additionally requires assumptions such as monotonicity. Strong association with treatment alone does not validate the instrument.\n\nWorked example: In a hypothetical randomized encouragement, treatment uptake rises by 0.2 and mean outcome rises by 0.4. The Wald ratio is two outcome units per induced treatment unit under the applicable assumptions.\n\nCase analysis: A virtual encouragement directly changes the outcome even among people whose treatment is unchanged. Could this threaten the exclusion restriction? Yes. The instrument may affect outcomes through a pathway other than treatment.",
    "example": "In a hypothetical randomized encouragement, treatment uptake rises by 0.2 and mean outcome rises by 0.4. The Wald ratio is two outcome units per induced treatment unit under the applicable assumptions.",
    "task": "Draw the proposed instrument-exposure-outcome graph. Compute the Wald ratio. State one possible exclusion violation.",
    "question": "What is the Wald ratio in the example?",
    "options": [
      "0.08",
      "2",
      "0.5"
    ],
    "answer": 1,
    "why": "Divide the outcome contrast 0.4 by the treatment contrast 0.2.",
    "objective": "Draw the proposed instrument-exposure-outcome graph. State one possible exclusion violation.",
    "misconception": "Instrument relevance is necessary but not sufficient for causal identification.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "completion-matching-overlap",
    "title": "Matching, common support and causal comparisons",
    "level": "Research",
    "body": "Matching attempts to compare treated and untreated units that have similar measured pre-treatment covariates. Its usefulness depends on overlap: comparable units must exist in the relevant covariate region for the chosen causal estimand. Matching can improve observed covariate balance but does not automatically remove unmeasured confounding. Researchers should assess balance after matching, describe discarded units and consider how the matched sample changes the target population. Distance choices, exact matching variables and calipers can affect the comparison. Including post-treatment variables or inappropriate colliders can introduce bias instead of improving adjustment.\n\nWorked example: A fictional study finds that every treated unit in one age range has no comparable untreated unit. Matching without extrapolation cannot estimate that region's treatment contrast directly.\n\nCase analysis: A virtual analyst obtains excellent balance on measured age and baseline scores. Does this prove no unmeasured confounding remains? No. Balance diagnostics address measured variables, not every possible common cause.",
    "example": "A fictional study finds that every treated unit in one age range has no comparable untreated unit. Matching without extrapolation cannot estimate that region's treatment contrast directly.",
    "task": "Identify a region without comparison units. Describe one consequence of discarding it. Explain why balance is not an identification proof.",
    "question": "What does lack of common support mean here?",
    "options": [
      "Every recorded outcome is missing",
      "All covariates must be identical everywhere",
      "Comparable treatment groups are absent in part of covariate space"
    ],
    "answer": 2,
    "why": "Overlap requires suitable comparison units where the target contrast is estimated.",
    "objective": "Identify a region without comparison units. Explain why balance is not an identification proof.",
    "misconception": "Matching does not automatically establish exchangeability.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "completion-sensitivity-bounds",
    "title": "Sensitivity analysis and unmeasured confounding",
    "level": "Research",
    "body": "Sensitivity analysis evaluates how a result changes when uncertain assumptions or model inputs are varied. In causal inference, a sensitivity model can parameterize the possible influence of unmeasured confounders and determine how large that influence would need to be to change a conclusion. The parameter values are not automatically empirically verified; they should be justified or compared with relevant measured relationships when possible. Sensitivity analysis differs from arbitrary searching for a preferred result: the range and decision criterion should be transparent. Robustness within one assumed range does not establish robustness to every possible violation.\n\nWorked example: A fictional estimated contrast of five units is examined under a simplified additive bias assumption ranging from zero to three units. Adjusted contrasts range from two to five, conditional on that model.\n\nCase analysis: A virtual report finds its conclusion unchanged over a narrow chosen bias range. Does this prove the result is unaffected by all unmeasured confounding? No. The finding is conditional on the chosen range and sensitivity model.",
    "example": "A fictional estimated contrast of five units is examined under a simplified additive bias assumption ranging from zero to three units. Adjusted contrasts range from two to five, conditional on that model.",
    "task": "Write the simplified bias adjustment. Calculate both ends of the range. Find the bias value that would reduce the contrast to zero.",
    "question": "What is the smallest adjusted contrast in the example?",
    "options": [
      "2",
      "5",
      "8"
    ],
    "answer": 0,
    "why": "Subtract the largest assumed positive bias of three from the estimate of five.",
    "objective": "Write the simplified bias adjustment. Find the bias value that would reduce the contrast to zero.",
    "misconception": "Sensitivity analysis is conditional rather than a universal guarantee.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "completion-meta-analysis",
    "title": "Inverse-variance meta-analysis and study weighting",
    "level": "Research",
    "body": "A fixed-effect inverse-variance meta-analysis combines study estimates of a common underlying effect using weights equal to the reciprocal of their estimated variances. The combined estimate is the weighted mean, and under independent estimates with known or adequately estimated variances its variance is the reciprocal of the total weight. More precise studies therefore contribute more under this model. Different populations, interventions, outcome measures and biases can challenge the common-effect assumption. Random-effects approaches address a different model of effect variation but do not solve poor study quality or incompatibility automatically. The synthesis depends on comparable effect definitions and justified inclusion decisions.\n\nWorked example: Two independent fictional estimates are 2 and 5 with variances 1 and 4. Their weights are 1 and 0.25, giving pooled estimate (2+1.25)/1.25=2.6.\n\nCase analysis: A virtual synthesis includes studies of fundamentally different outcome scales without conversion. Can their numerical effect estimates be pooled directly as though they measured the same quantity? No. A common interpretable effect definition must be established first.",
    "example": "Two independent fictional estimates are 2 and 5 with variances 1 and 4. Their weights are 1 and 0.25, giving pooled estimate (2+1.25)/1.25=2.6.",
    "task": "Compute both inverse-variance weights. Calculate the weighted estimate. Compare with an unweighted average.",
    "question": "What is the pooled estimate in the example?",
    "options": [
      "3.5",
      "2.6",
      "7"
    ],
    "answer": 1,
    "why": "Use weights one and one quarter and divide their weighted sum by 1.25.",
    "objective": "Compute both inverse-variance weights. Compare with an unweighted average.",
    "misconception": "Inverse-variance precision weighting does not remove systematic bias.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "completion-publication-bias",
    "title": "Publication bias and selective evidence availability",
    "level": "Research",
    "body": "Publication bias occurs when the availability of completed studies depends on their results or related characteristics. A literature consisting mainly of statistically significant positive findings can exaggerate an effect if less striking findings are missing. Funnel plots compare study effect estimates with a precision measure and may reveal asymmetry, but asymmetry can also arise from heterogeneity, methodological differences or chance. Study registries, protocols and searches for unpublished work can help assess the evidence base. No diagnostic plot can reconstruct all missing studies without assumptions. Distinguish publication bias across studies from selective outcome reporting within a study.\n\nWorked example: A fictional field runs ten similar experiments but publishes only the three with the largest positive estimates. A synthesis of the visible subset can be systematically misleading.\n\nCase analysis: A virtual review finds an asymmetric funnel plot. Does the asymmetry uniquely establish publication bias? No. Other mechanisms can generate asymmetry, so supporting evidence is needed.",
    "example": "A fictional field runs ten similar experiments but publishes only the three with the largest positive estimates. A synthesis of the visible subset can be systematically misleading.",
    "task": "Describe the selection process in the fictional field. Explain why the visible mean may be biased. Identify a source of information about missing studies.",
    "question": "What process defines publication bias?",
    "options": [
      "Every study is published regardless of findings",
      "All studies use the same sample size",
      "Study availability depends on results or related characteristics"
    ],
    "answer": 2,
    "why": "Selective availability can distort the distribution of visible evidence.",
    "objective": "Describe the selection process in the fictional field. Identify a source of information about missing studies.",
    "misconception": "Funnel-plot asymmetry is not a unique diagnosis.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "completion-survival-censoring",
    "title": "Right censoring and Kaplan–Meier estimation",
    "level": "Research",
    "body": "Time-to-event studies may observe some individuals until an event occurs and others only until follow-up ends. Right censoring means the event has not been observed by the last known time; it does not mean the event never occurs. The Kaplan–Meier estimator multiplies conditional survival factors 1−dᵢ/nᵢ at observed event times, where dᵢ is the number of events and nᵢ the risk-set size immediately before the time. Censored individuals contribute information until censoring and then leave later risk sets. Standard interpretation requires appropriate censoring assumptions, and informative loss to follow-up can distort estimates. Competing events may require other estimands.\n\nWorked example: In a fictional risk set of five, one observed event gives factor four fifths. If one remaining individual is then censored before the next event, the next risk set contains three.\n\nCase analysis: A virtual analyst treats every censored individual as permanently event-free. Is that consistent with the meaning of right censoring? No. Future event status after the last observation is unknown.",
    "example": "In a fictional risk set of five, one observed event gives factor four fifths. If one remaining individual is then censored before the next event, the next risk set contains three.",
    "task": "Draw an event and censoring timeline. Compute the first risk-set factor. Compute the next factor if one of three has an event.",
    "question": "What is the first survival factor in the example?",
    "options": [
      "0.8",
      "0.2",
      "1"
    ],
    "answer": 0,
    "why": "Subtract the event proportion one fifth from one.",
    "objective": "Draw an event and censoring timeline. Compute the next factor if one of three has an event.",
    "misconception": "Censoring is not the same as absence of the event forever.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "completion-likelihood-profile",
    "title": "Profile likelihood and nuisance parameters",
    "level": "Research",
    "body": "Likelihood evaluates how a statistical model's parameters support the observed data through the probability or density assigned to those data. When interest centers on one parameter and other parameters are nuisance quantities, profile likelihood fixes the parameter of interest at a candidate value and maximizes the likelihood over the nuisance parameters. This produces a one-dimensional function without simply holding nuisance estimates fixed at their original optimum. Likelihood-ratio intervals can be constructed from differences in maximized log likelihood under suitable regularity conditions; small samples, boundaries and nonidentifiability can invalidate standard asymptotic thresholds.\n\nWorked example: A hypothetical model has parameters θ and η. To profile θ at two, maximize the likelihood over η conditional on θ=2, then repeat for other θ values.\n\nCase analysis: A virtual analyst fixes nuisance parameters at their global estimates for every θ value. Is this necessarily the profile likelihood? No. True profiling reoptimizes nuisance parameters at each candidate value of θ.",
    "example": "A hypothetical model has parameters θ and η. To profile θ at two, maximize the likelihood over η conditional on θ=2, then repeat for other θ values.",
    "task": "Identify the parameter of interest and nuisance parameter. Describe the constrained optimization for three candidate values. Explain one regularity limitation of likelihood-ratio thresholds.",
    "question": "What is done to nuisance parameters during profiling?",
    "options": [
      "They must be set to zero",
      "They are optimized at each fixed candidate",
      "They are treated as observed outcomes"
    ],
    "answer": 1,
    "why": "The profile is defined by constrained maximization over nuisance parameters.",
    "objective": "Identify the parameter of interest and nuisance parameter. Explain one regularity limitation of likelihood-ratio thresholds.",
    "misconception": "Profiling is not equivalent to integrating over nuisance parameters.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "completion-simulation-study",
    "title": "Simulation studies and Monte Carlo error",
    "level": "Research",
    "body": "A statistical simulation study evaluates a procedure using repeated datasets generated from specified data-generating mechanisms. It can measure bias, variance, interval coverage or decision errors because the relevant target is known under each simulated scenario. Results depend on the chosen mechanisms and do not automatically generalize to every real dataset. With R independent replicates and an estimated coverage proportion p, the approximate Monte Carlo standard error is √(p(1−p)/R). This uncertainty concerns the finite simulation estimate, distinct from the sampling uncertainty within each generated dataset. Reproducible simulation requires seeds or documented randomization, code and scenario definitions.\n\nWorked example: A fictional study estimates coverage 0.95 from 1000 independent replicates. Its approximate Monte Carlo standard error is √(0.95×0.05/1000), about 0.0069.\n\nCase analysis: A virtual simulation doubles its replicate count while retaining identical dataset sizes. Does this directly reduce the uncertainty inside each simulated study? No. It reduces uncertainty in the simulation's aggregate performance estimate, not the sampling variation of each generated study.",
    "example": "A fictional study estimates coverage 0.95 from 1000 independent replicates. Its approximate Monte Carlo standard error is √(0.95×0.05/1000), about 0.0069.",
    "task": "Calculate the example Monte Carlo error. Compare it at four thousand replicates. Describe two data-generating mechanisms worth testing.",
    "question": "What happens to Monte Carlo standard error if independent replicates quadruple?",
    "options": [
      "It quadruples",
      "It stays constant",
      "It halves"
    ],
    "answer": 2,
    "why": "The standard error scales as one over the square root of replicate count.",
    "objective": "Calculate the example Monte Carlo error. Describe two data-generating mechanisms worth testing.",
    "misconception": "Monte Carlo precision and real-world generalizability are distinct.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "completion-cross-validation-leakage",
    "title": "Cross-validation, preprocessing and information leakage",
    "level": "Research",
    "body": "Cross-validation estimates a model's predictive performance by repeatedly training on one subset of data and evaluating on held-out observations. Every data-dependent preprocessing step, including scaling, feature selection and imputation, must be fitted only on the training portion within each split when evaluating the complete pipeline. Fitting those steps on all observations can leak information about held-out data and produce optimistic estimates. Related observations, time ordering and group membership may require structured splits rather than ordinary random folds. Hyperparameter selection and final performance estimation may need separate or nested validation. Predictive performance does not automatically establish causal interpretation.\n\nWorked example: In a fictional study, feature selection uses outcome labels from all one hundred records before five-fold validation. The held-out labels have already influenced the selected features.\n\nCase analysis: A virtual analyst trains the classifier only on training folds but selects features using all outcome labels. Has the full evaluation pipeline avoided leakage? No. Feature selection has used held-out outcome information.",
    "example": "In a fictional study, feature selection uses outcome labels from all one hundred records before five-fold validation. The held-out labels have already influenced the selected features.",
    "task": "Draw a five-fold training and evaluation sequence. Locate the leakage in the example. Move feature selection inside the fold-specific pipeline.",
    "question": "Where should a data-dependent feature selection step be fitted?",
    "options": [
      "Only within each training fold",
      "On all outcomes before splitting",
      "Only on the held-out test outcomes"
    ],
    "answer": 0,
    "why": "The held-out fold must remain independent of fitted pipeline decisions.",
    "objective": "Draw a five-fold training and evaluation sequence. Move feature selection inside the fold-specific pipeline.",
    "misconception": "Splitting only the final estimator does not prevent preprocessing leakage.",
    "review": "original; independent review pending"
  },
  {
    "track": "research",
    "id": "completion-estimand-missingness",
    "title": "Estimands and intercurrent events",
    "level": "Research",
    "body": "An estimand specifies the precise quantity a study intends to estimate, including the population, treatment or exposure conditions, outcome variable and summary contrast. In longitudinal intervention studies, events after assignment such as discontinuation or use of another intervention can affect what outcomes mean. Different strategies address these intercurrent events through treatment-policy, hypothetical, composite or other defined approaches. The choice depends on the substantive question, not merely convenience of analysis. An estimator is a procedure for estimating the chosen quantity; missing-data assumptions concern whether the available observations identify it. A well-computed estimate may answer a different question from the one initially intended.\n\nWorked example: A fictional study compares learning programs. One question concerns assignment regardless of switching, while another concerns outcomes in a hypothetical setting where participants never switch programs.\n\nCase analysis: A virtual report excludes every participant who changes programs without explaining its target quantity. Does that automatically estimate the effect of initial assignment? No. Exclusion can alter the estimand and introduce selection bias.",
    "example": "A fictional study compares learning programs. One question concerns assignment regardless of switching, while another concerns outcomes in a hypothetical setting where participants never switch programs.",
    "task": "Define population, intervention and outcome for the example. Contrast assignment-policy and hypothetical no-switch questions. Explain one missing-data issue for each.",
    "question": "What is an estimand?",
    "options": [
      "A software command for calculation",
      "The target quantity defined by the scientific question",
      "The number of missing observations"
    ],
    "answer": 1,
    "why": "The estimand specifies what is being estimated rather than how the computation runs.",
    "objective": "Define population, intervention and outcome for the example. Explain one missing-data issue for each.",
    "misconception": "An estimator and an estimand are not interchangeable.",
    "review": "original; independent review pending"
  }
],labels={
  "economics": "Microeconomic, macroeconomic and strategic models",
  "research": "Identification, synthesis and reproducible evaluation"
};LESSONS.push(...added);for(const d of globalThis.ORIGIN_ADVANCED_PATHS){const items=added.filter(l=>l.track===d.track);if(items.length)d.paths.push({id:d.track+'-completion-analysis',title:labels[d.track],lessons:items.map(({id,title,level})=>({id,title,level}))})}})();
