import {FAQ,RIGHTS} from '../lib/platforms.mjs';
import {ShieldCheck,HelpCircle} from 'lucide-react';
export function Faq(){return <section className="card faq"><h2><HelpCircle size={20}/> Frequently asked questions</h2>
 {FAQ.map(f=><details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',mainEntity:FAQ.map(f=>({'@type':'Question',name:f.q,acceptedAnswer:{'@type':'Answer',text:f.a}}))})}}/>
</section>}
export function Rights(){return <footer><ShieldCheck size={16}/><span>{RIGHTS}</span></footer>}
