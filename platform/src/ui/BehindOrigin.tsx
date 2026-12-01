import {base} from "../catalog/client";
import "./behind-origin.css";

export default function BehindOrigin(){
 return <section className="behind-origin" aria-labelledby="behind-origin-title">
   <a className="button behind-back" href="#network">← Origin Network</a>
   <article className="founder-editorial" aria-labelledby="behind-origin-title">
     <figure className="founder-portrait"><img src={base+"/origin-founder.webp?v=2"} alt="Mongwoiching Marma in a dark T-shirt against softly faded hills, looking upward" width={640} height={800} decoding="async"/><figcaption>Mongwoiching Marma</figcaption></figure>
     <div className="founder-copy"><h1 id="behind-origin-title" className="founder-eyebrow">Behind Origin</h1><h2>Founder &amp;<br/>Origin Architect</h2><p className="founder-name">Mongwoiching Marma</p><p className="founder-subtitle">Knowledge should transcend the circumstances of birth.</p>
     <section aria-labelledby="founder-inspiration"><h3 id="founder-inspiration">Inspiration</h3><p>First-generation graduate from a remote village. He walked nearly three hours a day to attend school and supported his education through hardship, day labor, factory work, teaching, and private tuition. After losing both parents during his university years, he continued learning and became the first in his family and village to earn a university degree. Origin grows from that journey: a belief that knowledge should awaken curiosity, strengthen independent thought, and help others transform hardship into wisdom.</p></section></div>
   </article>
   <section className="behind-circle" aria-labelledby="circle-heading"><p className="eyebrow">INTELLECTUAL COMPANIONSHIP</p><h2 id="circle-heading">The Origin Circle</h2><p className="behind-lead">Independent minds. Shared curiosity. A common pursuit of wisdom.</p><p>A circle of minds united by friendship, curiosity and the belief that meaningful ideas grow through encouragement.</p>
   <div className="behind-members"><h3>Origin Fellows</h3><p>Individuals whose encouragement, perspectives and creative spirit enrich the journey of Origin.</p></div>
   <article className="fellow-editorial" aria-labelledby="suin-name"><figure className="fellow-portrait"><img src={base+"/origin-suin.webp?v=2"} width={768} height={946} alt="Portrait of Suin Chakma in a dark suit and blue tie" decoding="async"/><figcaption>THE ORIGIN CIRCLE · 01</figcaption></figure><div className="fellow-copy"><p className="eyebrow">ORIGIN FELLOW</p><h3 id="suin-name">Suin Chakma</h3><p className="fellow-role">Art, Philosophy &amp; Creative Learning</p><p className="fellow-subtitle">The courage to begin is sometimes awakened by someone who believes an idea is worth pursuing.</p><h4>The creative mind</h4><p>An artist, thinker and educator inspired by Stoicism and Marcus Aurelius, Suin Chakma bridges philosophy, Japanese language education and creative technology. His interests span game development, motion graphics, manga and animation. Through friendship and encouragement, he has helped nurture the spirit of Origin: the courage to turn ideas into action.</p></div></article>
   </section>
   <footer className="behind-close"><p>Knowledge is an inheritance. Understanding is an achievement.</p><a href="#academy" className="button">Explore the academy →</a></footer>
 </section>
}
