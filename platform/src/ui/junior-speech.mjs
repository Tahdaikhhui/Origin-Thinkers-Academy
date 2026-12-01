// Shared local-first speech policy for the main academy and standalone exports.
export const VOICE_KEY="origin-device-voice",ONLINE_KEY="origin-junior-online-voice";
const female=/\b(jenny|aria|emma|ava|samantha|allison|susan|karen|moira|tessa|fiona|serena|sara|sarah|hazel|natasha|sonia|female|salli|joanna|kendra|kimberly|victoria|kate|libby|maisie|michelle)\b/i;
const excluded=/espeak|mbrola|festival|flite|robot|compact|microsoft zira|microsoft david|\b(david|mark|guy|ryan|george|daniel|alex|fred|male|steffan)\b/i;
const natural=/natural|neural|enhanced|premium|studio/i;
export function eligibleVoice(v,online=false){return !!v&&typeof v.name==="string"&&/^en(?:[-_]|$)/i.test(v.lang)&&!excluded.test(v.name)&&(v.localService===true||online&&natural.test(v.name))}
export function eligibleVoices(list,online=false){return list.filter(v=>eligibleVoice(v,online)).sort((a,b)=>Number(natural.test(b.name))*10+Number(female.test(b.name))-Number(natural.test(a.name))*10-Number(female.test(a.name)))}
export function chooseVoice(list,preference="",online=false){const vs=eligibleVoices(list,online);return vs.find(v=>v.voiceURI===preference)||vs.find(v=>natural.test(v.name)&&female.test(v.name))}
export function preference(key){try{return localStorage.getItem(key)||""}catch{return ""}}
function synth(){return typeof window!=="undefined"?window.speechSynthesis:undefined}
export function getVoices(){try{return eligibleVoices(synth()?.getVoices()||[],preference(ONLINE_KEY)==="yes")}catch{return []}}
export function getSelectedVoice(list){return chooseVoice(list,preference(VOICE_KEY),preference(ONLINE_KEY)==="yes")}
let generation=0,cleanup=()=>{},notify=null,utterance=null;
export function stopSpeech(){generation++;cleanup();cleanup=()=>{};const cb=notify;notify=null;utterance=null;try{synth()?.cancel()}catch{}if(cb)cb("Stopped.")}
export function speakText(text,status,override,slow=false){
 stopSpeech();const engine=synth();if(!engine||typeof window.SpeechSynthesisUtterance!=="function"){status("Audio is unavailable. Ask a grown-up to read aloud.");return}
 const normalized=String(text).replace(/\s+/g," ").trim();if(!normalized){status("There is no text to read.");return}
 const token=generation;notify=status;
 function finish(message){if(token!==generation)return;cleanup();cleanup=()=>{};notify=null;utterance=null;status(message)}
 function play(){if(token!==generation)return;cleanup();cleanup=()=>{};const online=preference(ONLINE_KEY)==="yes";const voice=eligibleVoice(override,online)?override:getSelectedVoice(getVoices());if(!voice){finish("No suitable natural voice found. Open Voice studio to preview an English voice.");return}try{const u=new window.SpeechSynthesisUtterance(normalized);utterance=u;u.voice=voice;u.lang=voice.lang;u.rate=slow ? .8 : .95;u.pitch=1;u.volume=1;u.onend=()=>finish("Ready to listen again.");u.onerror=()=>finish("This voice could not play. Try a different voice in Voice studio.");status("Listening with "+voice.name);engine.speak(u)}catch{finish("This voice could not play.")}}
 try{if(getVoices().length||engine.getVoices().length){play();return}}catch{finish("Unable to load device voices.");return}
 status("Finding installed voices…");let timer;const ready=()=>{if(token===generation)play()};cleanup=()=>{clearTimeout(timer);engine.removeEventListener?.("voiceschanged",ready)};engine.addEventListener?.("voiceschanged",ready);timer=setTimeout(ready,1500);
}
