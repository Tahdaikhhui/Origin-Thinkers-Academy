/* Authored scenario banks with deterministic level-specific variants; not 1100 independently authored lessons. */
function buildExpansion(){
const areas=[
{id:"science",title:"Discovery Lab",mark:"☀",target:100,desc:"Safe experiments and scientific reasoning."},
{id:"explore",title:"Young Explorers",mark:"◎",target:100,desc:"Observation, questions and evidence journals."},
{id:"create",title:"Creation Studio",mark:"▦",target:100,desc:"Design, construct, test and improve."},
{id:"reading",title:"Reading Library",mark:"Aa",target:200,desc:"Progressive short reading passages and comprehension."},
{id:"math",title:"Mathematics Studio",mark:"123",target:300,desc:"Visual quantities, measures and practical problems."},
{id:"language",title:"Language & Communication",mark:"✎",target:300,desc:"Words, sentences, meaning and expression."}
];
const levels=["Genesis","Discovery","Explorer","Architect"];
// Each row is a different safe investigation with a control, two conditions, a measurable outcome and a bounded explanation.
const science=[
["Paper bridge","two equal paper sheets, two books, identical large blocks","paper shape","flat sheet","folded accordion sheet","same paper, book gap and block type","number of blocks supported before bending","Folds can increase stiffness by changing the cross-section."],
["Ramp and roll","toy car, cardboard ramp, books, ruler","ramp height","one book high","two books high","same car, ramp length and release point","distance travelled after leaving ramp","A higher starting point can provide more gravitational energy; friction matters."],
["Surface friction","toy car, smooth card, cloth, ruler","surface","smooth card","cloth","same car and ramp release point","distance travelled","Rougher or softer surfaces can change rolling resistance."],
["Paper helicopters","two identical paper strips, ruler, stopwatch with adult","wing length","shorter wings","longer wings","same paper width, body and drop height","time to reach the floor","Wing shape affects drag and rotation."],
["Paper fans","paper, tissue strip, ruler","fan size","small folded fan","large folded fan","same distance and number of gentle strokes","distance the hanging tissue moves","Moving air exerts forces; fan size can affect airflow."],
["Light and distance","battery flashlight, opaque card, wall, ruler","distance from light to card","near card","farther card","same flashlight, wall and card","shadow width on wall","Shadow size changes with the geometry of the light source and object."],
["Shadow shape","battery flashlight, cardboard rectangle, wall","card orientation","face toward light","edge toward light","same light position and distance","width of shadow","The projected outline depends on orientation."],
["Reflection","unbreakable mirror, paper target, flashlight","mirror angle","small turn","larger turn","same incident beam and mirror location","position of reflected light spot","Light reflects in a direction related to the mirror angle."],
["Light transmission","battery flashlight, clear plastic, opaque card, white paper","material","clear plastic","opaque card","same light, target distance and room lighting","whether a bright patch appears","Transparent materials transmit more visible light than opaque materials."],
["Absorbent paper","two equal-size paper samples, tray, water, spoon","paper type","tissue","printer paper","equal sample size and water amount","wet area after the same interval","Material structure affects water absorption and spreading."],
["Water on surfaces","tray, spoon, water, wax paper, plain paper","surface","wax paper","plain paper","same water volume and time","shape of water patch","Surface interactions influence whether water beads or spreads."],
["Water filtration model","adult, clean water with a little clean sand, funnel, paper filter, cup","filter","no paper filter","paper filter","same sand-water mix and funnel","visible sand in collected water","A filter can trap particles; filtered water is not necessarily safe to drink."],
["Evaporation","two shallow dishes, small amounts of water","exposed surface area","narrow dish","wide dish","same starting volume, room and observation time","water remaining after several hours","A larger exposed area can increase evaporation under comparable conditions."],
["Dissolving sugar","two clear cups, room-temperature water, equal sugar portions, spoon","stirring","no stirring","gentle stirring","same sugar, water volume and temperature","time until crystals are no longer visible","Stirring can speed mixing and dissolving; it need not change final solubility."],
["Dissolving grain size","two cups, water, same mass of coarse and fine sugar","grain size","coarse sugar","fine sugar","same water, temperature and stirring","time until visible crystals disappear","Smaller grains expose more surface area per unit mass."],
["Floating clay","non-toxic modeling clay, basin of water, towel","shape","compact ball","wide hollow boat","same clay mass and water depth","whether the clay floats","A hollow shape can displace more water before sinking."],
["Boat cargo","foil boat, water tray, identical large blocks","cargo position","centered","near one edge","same boat, cargo mass and water","whether boat tilts or takes on water","Load distribution affects stability."],
["Air resistance","two equal paper sheets","paper shape","flat","crumpled ball","same paper and drop height","which reaches the floor first","Shape affects drag even when mass is unchanged."],
["Balance point","ruler, eraser fulcrum, two identical blocks","block position","equal distances from fulcrum","unequal distances","same ruler, fulcrum and blocks","which end tips","Turning effects depend on force and distance from the pivot."],
["Lever distance","ruler, eraser fulcrum, identical blocks","effort position","near fulcrum","far from fulcrum","same load and load position","number of blocks needed to balance load","A longer effort arm can balance a load with less force."],
["Stack stability","identical large blocks on a flat surface","base arrangement","narrow tower base","wider tower base","same block count and surface","whether stack survives a gentle equal nudge","A wider base can improve stability, depending on mass distribution."],
["Seed germination","adult, two sets of same seeds, paper towels, shallow trays","water availability","moist towel","dry towel","same seed type, number, temperature and light","number of seeds germinated after equal days","Many seeds need water to germinate; other conditions also matter."],
["Plant light","two similar established seedlings, adult, water","light exposure","bright indirect light","dimmer indirect light","same species, pots, water and observation period","change in height and leaf condition","Light influences plant growth; height alone is not a full health measure."],
["Sound and distance","quiet handbell or gentle tapping source, adult listener","distance","near","farther","same sound source and quiet room","listener's relative loudness report","Sound often becomes less intense with distance; reports are subjective."],
["Cup and string model","adult, two paper cups joined by a string","string tension","slack","gently taut","same cups, string length and quiet speaking voice","how clearly words are heard","Vibrations can travel along a taut string; keep string away from necks."]
];
// Independent observation topics: question, method, evidence, limitation.
const explore=[
["Leaf shapes","How do leaves differ?","Compare fallen leaves from three plants without picking living leaves.","Draw the outline and record edge shape.","A few leaves cannot represent every plant."],
["Cloud diary","How does the sky change?","Observe the sky from a safe shaded place at three times; never look at the sun.","Sketch cloud cover and note the time.","One day does not describe climate."],
["Bird visits","Which birds visit a familiar place?","Watch quietly from a safe location for equal intervals; do not approach or feed wildlife.","Tally visits and describe visible features without guessing species.","The same bird may visit more than once."],
["Insect observation","Where do small insects appear?","Observe from a distance with a grown-up; do not touch insects or nests.","Record location and movement.","Visibility affects the count."],
["Tree bark","How do tree surfaces differ?","Observe three accessible trees without damaging them.","Sketch patterns and describe texture.","Age and species may both matter."],
["Weather journal","How does local weather vary?","Record sky, wind and comfortable temperature descriptions at the same time for three days.","Compare daily entries.","Descriptions are not calibrated measurements."],
["Sound map","Where do ordinary sounds come from?","Sit in a safe quiet place and note non-private everyday sounds for two short periods.","Draw a map of sound directions.","Sound can reflect from walls."],
["Shadow diary","How do shadows change over a day?","Observe a stationary object's shadow with adult help at different times; avoid direct sun viewing.","Mark direction and approximate length.","Clouds and surface angle affect observations."],
["Household materials","What properties help objects serve a purpose?","Compare safe paper, cloth and plastic items.","Record flexibility, texture and intended use.","One object may not represent its material."],
["Shape hunt","Where are shapes used?","Find rectangles, circles and triangles in a safe room.","Draw examples and describe their function.","Objects may only approximate geometric shapes."],
["Patterns in nature","What repeats in natural objects?","Observe safe fallen leaves, pinecones or adult-approved pictures.","Draw repeated features and describe a rule if one fits.","A pattern need not follow an exact mathematical rule."],
["Water use","Which daily tasks use water?","With a grown-up, list ordinary household tasks that use water without collecting personal details.","Group tasks by purpose and suggest one conservation idea.","A list does not measure actual water volumes."],
["Food groups","How can everyday foods be grouped?","Use adult-approved pictures or labels rather than tasting unfamiliar food.","Sort by type and explain your categories.","Foods can belong to more than one useful category."],
["Book structure","How are books organized?","Compare three suitable books.","Record titles, headings, illustrations and page order.","Different genres use different structures."],
["Transport observation","How do vehicles serve different needs?","Use pictures or observe from a safe place away from traffic with an adult.","Compare capacity, purpose and number of wheels.","Appearance alone cannot show fuel use or safety."],
["Packaging","How does packaging protect an item?","Inspect clean empty packaging with no sharp edges.","Sketch shape and identify protective features.","Protection also depends on material and handling."],
["Room organization","What makes objects easy to find?","Compare two arrangements of the same safe set of objects.","Count steps needed to locate one item.","Familiarity may affect search time."],
["Measurement tools","Why use different measuring tools?","Compare a ruler, measuring cup and clock with adult guidance.","Record what each measures and its units.","Tools have limits and measurement uncertainty."],
["Recycling labels","What information is printed on packaging?","Look at clean packaging with a grown-up.","Record symbols and distinguish known from unknown meanings.","Local recycling rules vary."],
["Plant needs","What conditions are visible around different plants?","Observe three safe plants without touching unfamiliar species.","Record light, soil appearance and leaf condition.","Observation alone does not establish a cause."],
["Accessibility audit","What makes a sign easy to understand?","Compare adult-approved signs without photographing people or private information.","Record contrast, symbol clarity and text size.","Different readers may need different supports."],
["Map symbols","How do maps represent places?","Compare two fictional or public maps.","List symbols and the things they represent.","Maps simplify reality."],
["Time routine","How long do simple tasks take?","Time a safe activity such as sorting blocks, without recording personal routines.","Repeat and compare approximate durations.","Practice can change duration."],
["Object classification","Can the same objects be grouped in different ways?","Sort a collection of safe large objects by shape, then by material.","Record group counts and exceptions.","Categories depend on chosen criteria."],
["Design evidence","Which paper model stands most steadily?","Observe two adult-approved paper structures without adding heavy loads.","Record base shape and response to a gentle equal push.","A single trial is not conclusive."]
];
const create=[
["Paper tower","paper, card, tape","stand upright for ten seconds","compare wide and narrow bases"],
["Bridge model","card, two books, large lightweight blocks","span a small gap safely","compare two fold designs"],
["Sorting tray","cardboard, paper labels","separate six safe large objects","test how quickly items can be found"],
["Book stand","cardboard, tape, lightweight book","support the book at a readable angle","check tipping and sliding"],
["Picture frame","card, paper, tape","display a drawing without covering it","check the drawing stays in place"],
["Mini shelter","paper, cardboard, tape","cover a small toy from above","compare roof shapes"],
["Board game","paper, pencil, large tokens","make clear and fair rules","ask a grown-up to try two turns"],
["Pattern quilt","colored paper shapes","show a repeating rule","ask someone to predict the next shape"],
["Sign design","paper, markers","communicate a simple instruction","compare readability from two distances"],
["Story map","paper, pencil","show a story beginning, middle and end","ask someone to retell it from the map"],
["Paper boat","foil, shallow water tray, adult","float with a light cargo","compare where cargo is placed"],
["Pencil organizer","cardboard, paper cups","keep pencils separate and accessible","compare two layouts"],
["Toy ramp","cardboard, books, toy car","guide the car to a marked area","vary ramp height safely"],
["Maze","paper, pencil, large token","create a route from start to finish","verify that at least one path works"],
["Memory aid","paper, markers","help recall a three-step task","test the aid without giving answers"],
["Calendar wheel","card, pencil, adult-approved fastener","show the order of weekdays","check each day follows the previous one"],
["Shape puzzle","paper shapes, card","make a picture using several shapes","check if another person can rebuild it"],
["Seed observation chart","paper, pencil","record changes in a plant model or safe seed activity","compare entries over time"],
["Weather display","card, markers","show today's observed sky and wind","check that symbols match observations"],
["Container divider","cardboard, clean box","separate objects without mixing","gently tilt and check the compartments"],
["Paper chain","paper strips, tape","make a chain with a visible pattern","test whether the rule can be continued"],
["Desk layout","paper floor plan, large tokens","arrange a study space with clear paths","compare reach and space use"],
["Measurement strip","paper strip, ruler, pencil","make consistent centimeter marks","compare with a real ruler"],
["Instruction booklet","paper, pencil","explain a safe craft in order","ask someone to follow the instructions"],
["Reused-material model","clean cardboard and paper scraps","make a useful holder from leftovers","compare stability and material use"]
];
// 50 authored narrative seeds: named character, setting, object, problem, action, outcome.
const stories=[
["Mina","garden","seed","the soil was dry","poured a little water with a grown-up","the soil became moist"],
["Ari","library","book","the book was on the wrong shelf","checked its label","the book returned to its place"],
["Noor","classroom","pencil","a friend needed one","offered a spare pencil","both could write"],
["Lina","park","kite","the string was tangled","set the kite down and untangled it with help","the kite was ready"],
["Sam","workshop","paper bridge","the bridge bent","folded a new sheet","the new bridge stood more firmly"],
["Tari","kitchen","cup","water spilled on the table","wiped the spill with a grown-up","the table was dry"],
["Ira","school","map","the route was confusing","followed the marked arrows","the correct room was found"],
["Ravi","garden","leaf","two leaves looked different","compared their outlines","two shapes were recorded"],
["Nila","reading corner","picture","the picture was hard to see","moved the book near a lamp","the details became clearer"],
["Jo","playroom","blocks","a tower tipped over","built a wider base","the new tower stood"],
["Kai","desk","ruler","the marks did not line up","started measuring at zero","the length was measured again"],
["Zia","yard","shadow","the shadow moved","marked its position at two times","the marks showed a change"],
["Mina","classroom","chart","the groups were mixed up","made clear labels","each group had a place"],
["Ari","garden","flower","the flower had a new bud","drew what was visible","the drawing preserved the observation"],
["Noor","library","story","the ending was unfamiliar","read the last page carefully","the ending made sense"],
["Lina","art room","pattern","one shape was missing","looked at the repeating rule","the pattern was completed"],
["Sam","playroom","toy car","the car stopped too soon","tested another smooth surface","the travel distance changed"],
["Tari","desk","notebook","the pages were out of order","checked the page numbers","the pages were in order"],
["Ira","garden","bird","a bird landed nearby","watched quietly without approaching","the bird continued its visit"],
["Ravi","classroom","clock","the activity time was unclear","checked the start and end times","the duration was recorded"],
["Nila","home","box","small items were hard to find","made labeled sections","the items were easier to find"],
["Jo","art room","paper","the paper tore","tried a gentler fold","the next paper stayed intact"],
["Kai","school","sign","the letters were too small","made larger letters","the sign became easier to read"],
["Zia","reading corner","word","the word was unfamiliar","read the nearby sentences","the meaning became clearer"],
["Mina","workshop","model boat","the boat leaned to one side","moved the cargo to the center","the boat became steadier"],
["Ari","garden","plant","one leaf looked different","recorded it without guessing why","the note kept evidence separate from a guess"],
["Noor","classroom","story card","the events were mixed","put the beginning first","the events followed a clear order"],
["Lina","playroom","puzzle","a piece did not fit","turned it gently","the piece fit"],
["Sam","desk","collection","there were too many items to count easily","made groups of five","the total was easier to count"],
["Tari","library","index","the topic was hard to locate","looked up the keyword","the relevant page was found"],
["Ira","art room","drawing","the lines were uneven","used a straight edge","the next line was straighter"],
["Ravi","yard","sound","a sound was heard from a distance","listened quietly with an adult","its direction was noted"],
["Nila","classroom","question","the answer was uncertain","asked for evidence","a clearer explanation was offered"],
["Jo","garden","seedling","a new leaf appeared","compared it with an earlier sketch","the change was recorded"],
["Kai","workshop","paper ramp","the toy missed its target","adjusted the ramp position","the next run reached the mark"],
["Zia","playroom","game","the rules seemed unfair","suggested equal turns","both players had a chance"],
["Mina","desk","instruction card","one step was missing","tested the instructions with help","the missing step was added"],
["Ari","classroom","number line","a number was misplaced","counted from the previous mark","the position was corrected"],
["Noor","art room","shape","the two designs looked similar","compared their edges","one difference was found"],
["Lina","library","title","the topic was not obvious","read the heading and opening line","the subject became clearer"],
["Sam","home","clean container","its lid was difficult to identify","compared shapes and sizes","the matching lid was found"],
["Tari","garden","cloud sketch","the sky looked different later","made another sketch","two observations could be compared"],
["Ira","school","poster","the message was crowded","removed unnecessary words","the message was easier to understand"],
["Ravi","desk","paper strip","the ruler marks were uneven","compared each interval with a ruler","the inaccurate marks were corrected"],
["Nila","playroom","maze","the first path was blocked","tried a different path","the token reached the end"],
["Jo","classroom","table","the entries were missing units","wrote the units beside the numbers","the measurements became clearer"],
["Kai","workshop","holder","the base was unstable","made it broader","the holder stayed upright"],
["Zia","reading corner","sentence","two words were reversed","read the sentence aloud","the order made sense"],
["Mina","school","observation journal","a guess was written as a fact","labeled it as a possible explanation","the record became more accurate"],
["Ari","art room","model","the first design did not work","tested a smaller change","the result gave a useful clue"]
];
const words=[
["cat","animal","dog","chair","cup"],["apple","fruit","pear","shoe","desk"],["bus","vehicle","train","leaf","pen"],["chair","furniture","table","fish","coat"],["pencil","school supply","ruler","goat","plate"],["sock","clothing","hat","boat","book"],["rose","flower","tulip","car","spoon"],["bowl","container","cup","bird","shirt"],["oak","tree","pine","clock","bike"],["salmon","fish","trout","pencil","hat"],["sparrow","bird","duck","desk","cup"],["carrot","vegetable","potato","shoe","train"],["hammer","tool","screwdriver","pear","bird"],["violin","instrument","drum","chair","leaf"],["circle","shape","triangle","milk","pen"],["rain","weather","snow","book","plate"],["river","water feature","lake","shoe","chair"],["mug","container","jar","dog","bus"],["bread","food","rice","pencil","sock"],["rabbit","animal","goat","desk","plate"],["jacket","clothing","scarf","tree","ruler"],["boat","vehicle","truck","leaf","cup"],["notebook","school supply","eraser","fish","chair"],["bed","furniture","sofa","pear","hat"],["mango","fruit","plum","bus","sock"]
];
const activities=[];
function add(area,level,number,data){activities.push({id:area+"-"+level+"-"+String(number).padStart(3,"0"),area,level,source:"structured-practice",...data})}
for(let l=1;l<=4;l++){
science.forEach(([title,materials,variable,a,b,control,measure,principle],i)=>{
const steps=l===1?["Gather the materials with a grown-up.","Predict which condition will change the result.","Try condition A, then condition B with help.","Describe what you saw."]:l===2?["Set up condition A and record "+measure+".","Change only "+variable+" to condition B.","Keep "+control+".","Compare the two observations."]:l===3?["Write a prediction and explain why.","Repeat each condition three times where practical, resetting between trials.","Record "+measure+" for every trial.","Compare the results, including differences between repeated trials."]:["State a testable question and prediction.","Plan the comparison so only "+variable+" changes; keep "+control+".","Collect repeated observations and note uncertainty or uncontrolled factors.","Explain what the result supports and propose a follow-up test."];
add("science",l,i+1,{title,kind:"journal",intro:"Investigate how "+variable+" affects "+measure+".",materials,conditionA:a,conditionB:b,control,steps,fields:l===1?["My prediction","What I observed"]:l===2?["Prediction","Condition A result","Condition B result","Comparison"]:["Hypothesis","Condition A observations","Condition B observations","Conclusion and limitations"],feedback:principle,safety:"Use adult supervision, safe household materials and small quantities. No heat, mains electricity, tasting, sharp tools, or looking at the sun. Stop if anything is unsafe."})});
explore.forEach(([title,q,method,evidence,limit],i)=>add("explore",l,i+1,{title,kind:"journal",intro:q,steps:l===1?[method,"Tell a grown-up what you saw.",evidence]:l===2?[method,evidence,"Compare two observations and describe a difference."]:l===3?[method,evidence,"Repeat an observation using the same method.","Explain which evidence supports your conclusion."]:[method,evidence,"Write a testable follow-up question.","Separate direct observations from explanations and identify uncertainty."],fields:l===1?["I noticed","I wonder"]:l===2?["Observation 1","Observation 2","Comparison"]:["Question","Evidence","Interpretation","Limitations"],feedback:limit,safety:"Observe from a safe place with an adult. Do not collect personal information, approach traffic or touch unfamiliar plants or animals."}));
create.forEach(([title,materials,goal,test],i)=>add("create",l,i+1,{title,kind:"journal",intro:"Your design challenge: "+goal+".",materials,steps:l===1?["Sketch or describe an idea.","Build a small model with adult help.","Show how it works."]:l===2?["Sketch a first design and choose materials.","Build the model.","Test it: "+test+".","Describe one improvement."]:l===3?["Propose two designs.","Compare the materials and likely weaknesses.","Choose one, build it and "+test+".","Revise using evidence from the test."]:["Define the goal and a measurable success criterion.","Sketch two designs with a material limit.","Build a safe model and "+test+" twice where practical.","Record failures, trade-offs and a justified revision."],fields:l===1?["My idea","What happened"]:["Design plan","Test result","Improvement"],feedback:"Review the goal, safe materials and test evidence. Many designs can work; there is no automatic correctness score.",safety:"Use clean lightweight materials and adult help. No sharp tools, heavy loads, heat, mains electricity or climbing."}));
stories.forEach(([name,place,obj,problem,action,outcome],i)=>{
const lines=l===1?[name+" had "+(/s$/.test(obj)?"some ":/^[aeiou]/i.test(obj)?"an ":"a ")+obj+".",name+" was in the "+place+"."]:l===2?[name+" was in the "+place+" with "+(/s$/.test(obj)?"some ":/^[aeiou]/i.test(obj)?"an ":"a ")+obj+".", "There was a problem: "+problem+".",name+" "+action+"."]:l===3?[name+" was in the "+place+" with "+(/s$/.test(obj)?"some ":/^[aeiou]/i.test(obj)?"an ":"a ")+obj+".","There was a problem: "+problem+".","Rather than ignoring it, "+name+" "+action+".","Afterward, "+outcome+"."]:["In the "+place+", "+name+" was working with "+(/s$/.test(obj)?"some ":/^[aeiou]/i.test(obj)?"an ":"a ")+obj+".","The first difficulty was that "+problem+".",name+" "+action+".","Afterward, "+outcome+".","The experience shows how observing a problem and trying a response can lead to a useful change. It does not show that the same response will work in every situation."];
const options=l===1?[obj,"balloon","drum"]:l===2?[action,"ignored the problem","left without doing anything"]:l===3?[outcome,"nothing changed at all","the problem was never noticed"]:[action+"; then check the outcome.","Assume the first solution always works.","Ignore the evidence after a change."];
add("reading",l,i+1,{title:name+" and the "+obj,kind:"reading",intro:l===1?"Read with a grown-up if needed.":"Read the passage and find evidence for your answer.",passage:lines.join(" "),prompt:l===1?"What did "+name+" have?":l===2?"What did "+name+" do?":l===3?"What happened afterward?":"Which response and follow-up are supported by the passage?",options:options.slice((i+l)%options.length).concat(options.slice(0,(i+l)%options.length)),answer:options[0],feedback:l===1?"The first sentence names the object.":l===2?"Find the sentence describing the action.":l===3?"The final sentence states what happened.":"The passage describes a problem, response and observed change, not a universal rule."})});
for(let i=0;i<75;i++){let family=Math.floor(i/25),n=i%25+1,a,b,question,answer,feedback,visual=[];
 if(l===1){a=1+(n-1)%5;b=1+Math.floor((n-1)/5);if(family===0){question="Count all the dots. How many are there?";a=n;answer=a;visual=["●".repeat(a)];feedback="Count each dot once."}else if(family===1){question="How many dots are in both groups together?";answer=a+b;visual=["●".repeat(a),"●".repeat(b)];feedback=a+" + "+b+" = "+answer+"."}else{question="There are "+n+" blocks. Take away one. How many remain?";answer=n-1;visual=["●".repeat(n)];feedback=n+" − 1 = "+answer+"."}}
 if(l===2){a=n+5;b=2+n%7;if(family===0){question="A box holds "+a+" pencils. Add "+b+" more. How many pencils?";answer=a+b;feedback=a+" + "+b+" = "+answer+"."}else if(family===1){question="You have "+a+" stickers and give away "+b+". How many remain?";answer=a-b;feedback=a+" − "+b+" = "+answer+"."}else{a=2+n%5;b=2+Math.floor((n-1)/5);question=a+" rows have "+b+" objects each. What is the total?";answer=a*b;visual=Array.from({length:a},()=> "●".repeat(b));feedback=a+" × "+b+" = "+answer+"."}}
 if(l===3){a=n+3;b=2+n%6;if(family===0){question="A rectangle is "+a+" cm long and "+b+" cm wide. What is its perimeter in cm?";answer=2*(a+b);feedback="Add all four sides: 2 × ("+a+" + "+b+") = "+answer+" cm."}else if(family===1){question="There are "+a*b+" counters shared equally among "+b+" groups. How many in each?";answer=a;feedback=a*b+" ÷ "+b+" = "+answer+"."}else{question="A rectangle is "+a+" cm long and "+b+" cm wide. Find its area in square cm.";answer=a*b;feedback=a+" × "+b+" = "+answer+" square cm."}}
 if(l===4){a=n+12;b=2+n%8;if(family===0){question="You buy "+b+" notebooks at "+a+" tokens each and pay with "+(a*b+5+n)+". How much change?";answer=5+n;feedback="Cost = "+a*b+". Subtract that from the amount paid."}else if(family===1){question="Four measurements are "+a+", "+(a+2)+", "+(a+4)+" and "+(a+6)+" cm. What is their mean in cm?";answer=a+3;feedback="Add all four values and divide by 4."}else{question="A tank model has "+(a*b)+" liters. Use one "+b+"th of the water. How many liters remain?";answer=a*b-a;question="A tank model has "+(a*b)+" liters. Use 1/"+b+" of the water. How many liters remain?";feedback="1/"+b+" of "+a*b+" is "+a+" liters; subtract "+a+" from "+a*b+"."}}
 add("math",l,i+1,{title:["Count and calculate","Apply the rule","Solve a practical problem"][family],kind:"number",intro:"Enter a number, then check the explanation.",prompt:question,answer:String(answer),feedback,visual});
}
for(let i=0;i<75;i++){let family=Math.floor(i/25),[w,group,match,wrong1,wrong2]=words[i%25];let prompt,options,answer,feedback,kind="choice";
if(l===1){if(family===0){prompt="Which word belongs with "+w+"?";options=[match,wrong1,wrong2];answer=match;feedback=w+" and "+match+" belong to the same group."}else if(family===1){prompt="What is the first letter of "+w+"?";answer=w[0];options=[answer,...["b","c","d","m","s","t","p","r"].filter(x=>x!==answer).slice(0,2)];feedback=w+" begins with "+answer+"."}else{prompt="Which word matches the spelling: "+w+"?";answer=w;options=[w,w+"s",w.split("").reverse().join("")];feedback="Compare the letters in order."}}
if(l===2){if(family===0){prompt="Which category includes "+w+"?";answer=group;options=[group,"number","action"];feedback=w+" belongs to the "+group+" group."}else if(family===1){prompt="Which word does not belong with "+w+" and "+match+"?";answer=wrong1;options=[wrong1,w,match];feedback=w+" and "+match+" belong together."}else{prompt="Choose the spelling of this word: "+w+".";kind="choice";answer=w;options=[w,w.slice(1)+w[0],w+w[0]];feedback="The spelling is "+w+"."}}
if(l===3){if(family===0){prompt="Arrange these words in alphabetical order.";kind="order";options=[w,match,wrong1,wrong2];answer=[...options].sort();feedback="Compare the first letter, then later letters if needed."}else if(family===1){prompt="Which sentence gives an example of the category "+group+"?";answer="A "+w+" is one example.";options=[answer,"Every object is a "+w+".","Nothing belongs to that category."];feedback="An example is not a claim about every object."}else{kind="journal";prompt="Explain one similarity and one difference between "+w+" and "+match+".";feedback="Use specific features; explain how they support your comparison."}}
if(l===4){if(family===0){kind="journal";prompt="Write clear instructions to identify or locate a "+w+" without simply naming it.";feedback="Use ordered clues, precise language and a check that the instructions work."}else if(family===1){kind="journal";prompt="Describe a situation where "+w+" and "+match+" serve different purposes, then justify your choice.";feedback="State the purpose, compare alternatives and support your choice with a reason."}else{kind="journal";prompt="Explain why the statement 'Every "+group+" is a "+w+"' is too broad. Use "+match+" as a counterexample.";feedback="A counterexample shows that a universal statement is not true in every case."}}
if(kind==="choice"){options=[...new Set(options)];const offset=(i+l)%options.length;options=options.slice(offset).concat(options.slice(0,offset))}
add("language",l,i+1,{title:["Word connections","Language structure","Express an idea"][family],kind,intro:kind==="journal"?prompt:"Read or listen with a grown-up if needed.",...(kind==="journal"?{fields:["My explanation"],steps:["Think about the words.","Write or dictate an explanation.","Read it again and improve it."]}:{prompt,options,answer}),feedback});
}
}
return {areas,levels,activities};
}
export const {areas,levels,activities}=buildExpansion();
export function listActivities(area,level){return activities.filter(x=>x.area===area&&x.level===level)}
export function checkAnswer(activity,value){if(activity.kind==='journal')return null;if(activity.kind==='order')return Array.isArray(value)&&value.length===activity.answer.length&&activity.answer.every((v,i)=>v===value[i]);if(activity.kind==='number')return typeof value==='string'&&value.trim()!==''&&Number.isFinite(Number(value))&&Number(value)===Number(activity.answer);return value===activity.answer}
