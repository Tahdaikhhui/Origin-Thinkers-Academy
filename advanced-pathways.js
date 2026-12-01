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
