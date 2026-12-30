'use client';
import {useEffect,useState} from 'react';
import {Bookmark,Share2,Trash2,ExternalLink,Search,Download,Copy,ShieldCheck,Link2,Sparkles,Loader2,Play,Heart,Repeat2,AtSign} from 'lucide-react';
const KEY='savereel-v1';
export default function Home(){
 const [url,setUrl]=useState(''); const [item,setItem]=useState(null); const [saved,setSaved]=useState([]); const [err,setErr]=useState(''); const [q,setQ]=useState(''); const [msg,setMsg]=useState(''); const [loading,setLoading]=useState(false);
 useEffect(()=>{try{setSaved(JSON.parse(localStorage.getItem(KEY)||'[]'))}catch{}},[]);
 const persist=v=>{setSaved(v);localStorage.setItem(KEY,JSON.stringify(v))};
 async function preview(e){e.preventDefault();setErr('');setMsg('');setLoading(true);window.mindcase?.start();
   const r=await fetch('/api/preview',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({url})});
   const d=await r.json(); setLoading(false); if(!r.ok){setErr(d.error||'Could not preview');return} setItem(d);window.mindcase?.finish();}
 function save(){ if(!item)return; if(saved.some(x=>x.url===item.url)){setMsg('Already saved');return} persist([item,...saved]); setMsg('Saved to your collection'); }
 function share(it){ const text=`Saved with SaveReel: ${it.title} ${it.url}`; window.open('https://twitter.com/intent/tweet?text='+encodeURIComponent(text),'_blank'); }
 function card(it){ const c=document.createElement('canvas');c.width=1200;c.height=630;const x=c.getContext('2d');
   x.fillStyle='#0f172a';x.fillRect(0,0,1200,630);x.fillStyle='#22c55e';x.font='bold 54px sans-serif';x.fillText('SaveReel',60,100);
   x.fillStyle='#fff';x.font='bold 42px sans-serif';
   const words=(it.title||'').split(' ');let line='',y=210; for(const w of words){if((line+w).length>42){x.fillText(line,60,y);y+=56;line=''}line+=w+' '} x.fillText(line,60,y);
   x.fillStyle='#94a3b8';x.font='28px sans-serif';x.fillText(it.platform+' · '+it.type+' · '+(it.author?'@'+it.author:''),60,540);x.fillText(it.url.slice(0,70),60,585);
   const a=document.createElement('a');a.download='savereel-card.png';a.href=c.toDataURL();a.click(); }
 const list=saved.filter(x=>(x.title+x.platform+x.author).toLowerCase().includes(q.toLowerCase()));
 return <main>
  <header><div className="logo"><Bookmark/> SaveReel</div><span>Break the Feed</span></header>
  <section className="hero"><h1>Save the post.<br/><em>Share the card.</em></h1>
   <p>Paste a public X, Instagram or Threads link. Preview it, save it to your collection, share a clean card back to the feed.</p>
   <form onSubmit={preview}><Link2/><input value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://x.com/user/status/… or instagram.com/reel/…" aria-label="Post link"/><button disabled={loading}>{loading?<><Loader2 className="spin" size={17}/> Previewing…</>:'Preview'}</button></form>
   {err&&<p className="err">{err}</p>}{msg&&<p className="ok">{msg}</p>}
   <div className="chips"><span>X posts</span><span>Instagram reels</span><span>Threads posts</span><span><ShieldCheck size={14}/> Legal preview only</span></div>
  <div className="floaters" aria-hidden="true">
   <div className="fcard f1"><Play size={18}/><b>Reel</b><span>instagram.com/reel/…</span><Heart size={15}/></div>
   <div className="fcard f2"><AtSign size={18}/><b>Post</b><span>x.com/user/status/…</span><Repeat2 size={15}/></div>
   <div className="fcard f3"><Bookmark size={18}/><b>Saved</b><span>threads.net/@user/post/…</span><Share2 size={15}/></div>
  </div></section>
  <div className="marquee" aria-hidden="true"><div>{Array(2).fill(['Save the post','Share the card','X','Instagram','Threads','No account','Legal preview']).flat().map((w,i)=><span key={i}>{w} •</span>)}</div></div>
  {item&&<section className="card preview"><div className="meta">{item.platform} · {item.type} {item.author&&<>· @{item.author}</>} <small>via {item.source}</small></div>
   <h2>{item.title}</h2><a href={item.url} target="_blank" rel="noreferrer">{item.url} <ExternalLink size={14}/></a>
   <div className="row"><button onClick={save}><Bookmark size={16}/> Save</button><button className="ghost" onClick={()=>share(item)}><Share2 size={16}/> Share on X</button>
   <button className="ghost" onClick={()=>card(item)}><Download size={16}/> Card PNG</button>
   <button className="ghost" onClick={()=>{navigator.clipboard.writeText(item.url);setMsg('Link copied')}}><Copy size={16}/> Copy</button></div></section>}
  <section className="card"><div className="row between"><h2>Your collection ({saved.length})</h2>
   <label className="search"><Search size={16}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search saved"/></label></div>
   {list.length===0?<p className="muted">Nothing saved yet. Paste a link above — your collection stays in this browser.</p>:
   list.map(it=><article key={it.url} className="saved"><div><b>{it.title}</b><small>{it.platform} · {it.type} {it.author&&'@'+it.author}</small></div>
    <div className="row"><a href={it.url} target="_blank" rel="noreferrer" aria-label="Open original"><ExternalLink size={17}/></a>
    <button className="icon" onClick={()=>share(it)} aria-label="Share"><Share2 size={17}/></button>
    <button className="icon" onClick={()=>card(it)} aria-label="Card"><Download size={17}/></button>
    <button className="icon" onClick={()=>persist(saved.filter(x=>x.url!==it.url))} aria-label="Delete"><Trash2 size={17}/></button></div></article>)}
  </section>
  <section className="grid3">
   <div><Sparkles/><h3>1. Paste</h3><p>Any public X, Instagram or Threads link.</p></div>
   <div><Bookmark/><h3>2. Save</h3><p>Build a searchable collection, no account needed.</p></div>
   <div><Share2/><h3>3. Share</h3><p>Post a clean card back to X — output is distribution.</p></div>
  </section>
  <footer><ShieldCheck size={16}/> SaveReel previews public links with oEmbed/public metadata and links back to the original. It does not download or copy anyone's media. Built for Mindcase Break the Feed.</footer>
 </main>}
