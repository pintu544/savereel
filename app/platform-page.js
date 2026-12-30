import Link from 'next/link';
import {Bookmark,Play,CheckCircle2,ArrowRight} from 'lucide-react';
import {Faq,Rights} from './faq';
export default function PlatformPage({p}){return <main>
 <header><Link className="logo" href="/"><Bookmark/> SaveReel</Link><nav className="nav"><Link href="/instagram">Instagram</Link><Link href="/x">X</Link><Link href="/threads">Threads</Link></nav></header>
 <section className="hero"><h1>{p.h1}</h1><p>{p.intro}</p>
  <div className="row center"><Link className="cta" href={'/?url='+encodeURIComponent(p.sample.url)}><Play size={17}/> Try a sample — {p.sample.label}</Link>
  <Link className="cta ghost" href="/">Paste your own link <ArrowRight size={16}/></Link></div>
 </section>
 <section className="card"><h2>What you can save from {p.name}</h2>
  <ul className="kinds">{p.kinds.map(k=><li key={k}><CheckCircle2 size={16}/> {k}</li>)}</ul>
  <p className="muted">Preview is legal metadata only — SaveReel never downloads media. Your collection lives in your browser, organised with collections and tags, and every item links back to the original {p.name} post.</p>
 </section>
 <Faq/>
 <Rights/>
</main>}
