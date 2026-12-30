'use client';
import {useEffect,useRef,useState} from 'react';
import {normalizeTags,filterSaved,mergeImport,collectionsOf,exportData,collectionOf,sanitize} from '../lib/collections.mjs';
import Link from 'next/link';
import {SAMPLES} from '../lib/platforms.mjs';
import {Faq,Rights} from './faq';
import {Bookmark,Share2,Trash2,ExternalLink,Upload,FolderOpen,Tag,Keyboard,Search,Download,Copy,ShieldCheck,Link2,Sparkles,Loader2,Play,Heart,Repeat2,AtSign} from 'lucide-react';
const KEY='savereel-v1';
export default function Home(){
 const [url,setUrl]=useState(''); const [item,setItem]=useState(null); const [saved,setSaved]=useState([]); const [err,setErr]=useState(''); const [q,setQ]=useState(''); const [msg,setMsg]=useState(''); const [loading,setLoading]=useState(false); const [collection,setCollection]=useState('Inbox'); const [filter,setFilter]=useState('All'); const [tags,setTags]=useState(''); const urlRef=useRef(null); const searchRef=useRef(null); const fileRef=useRef(null);
 useEffect(()=>{try{const v=JSON.parse(localStorage.getItem(KEY)||'[]');setSaved(sanitize(v))}catch{} const u=new URLSearchParams(location.search).get('url'); if(u){setUrl(u); previewUrl(u)}},[]);
 useEffect(()=>{const h=e=>{const tag=document.activeElement?.tagName;if(e.key==='/'&&tag!=='INPUT'&&tag!=='TEXTAREA'){e.preventDefault();urlRef.current?.focus()}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();searchRef.current?.focus()}};addEventListener('keydown',h);return()=>removeEventListener('keydown',h)},[]);
 const persist=v=>{try{localStorage.setItem(KEY,JSON.stringify(v));setSaved(v);return true}catch{setErr('Storage full — export and delete some links');return false}};
 function preview(e){e.preventDefault();previewUrl(url)}
 async function previewUrl(u){setErr('');setMsg('');setItem(null);setLoading(true);window.mindcase?.start();
   try{const r=await fetch('/api/preview',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({url:u})});
   const d=await r.json(); if(!r.ok){setErr(d.error||'Could not preview');return} setItem(d);}catch{setErr('Network error — check connection and retry')}finally{setLoading(false);window.mindcase?.finish()}}
 function save(){ if(!item)return; if(saved.some(x=>x.url===item.url)){setMsg('Already saved');return} if(persist([{...item,collection:collection.trim()||'Inbox',tags:normalizeTags(tags)},...saved]))setMsg('Saved to your collection'); }
 function share(it){ const text=`Saved with SaveReel: ${it.title} ${it.url}`; window.open('https://twitter.com/intent/tweet?text='+encodeURIComponent(text),'_blank'); }
 function card(it){ const c=document.createElement('canvas');c.width=1200;c.height=630;const x=c.getContext('2d');
   x.fillStyle='#0f172a';x.fillRect(0,0,1200,630);x.fillStyle='#22c55e';x.font='bold 54px sans-serif';x.fillText('SaveReel',60,100);
   x.fillStyle='#fff';x.font='bold 42px sans-serif';
   const words=(it.title||'').split(' ');let line='',y=210; for(const w of words){if(y>470)break;if((line+w).length>42){x.fillText(line,60,y);y+=56;line=''}line+=w+' '} x.fillText(line,60,y);
   x.fillStyle='#94a3b8';x.font='28px sans-serif';x.fillText(it.platform+' · '+it.type+' · '+(it.author?'@'+it.author:''),60,540);x.fillText(it.url.slice(0,70),60,585);
   const a=document.createElement('a');a.download='savereel-card.png';a.href=c.toDataURL();a.click(); }
 const list=filterSaved(saved,q,filter); const cols=collectionsOf(saved);
 function doExport(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([exportData(saved)],{type:'application/json'}));a.download='savereel-collection.json';a.click();URL.revokeObjectURL(a.href)}
 async function doImport(e){const f=e.target.files?.[0];if(!f)return;try{const r=mergeImport(saved,JSON.parse(await f.text()));if(persist(r.list))setMsg(`Imported ${r.added} new links`)}catch(err){setErr(err.message||'Import failed')}e.target.value=''}
 return <main>
  <header><div className="logo"><Bookmark/> SaveReel</div><nav className="nav"><Link href="/instagram">Instagram</Link><Link href="/x">X</Link><Link href="/threads">Threads</Link></nav></header>
  <section className="hero"><h1>Save the post.<br/><em>Share the card.</em></h1>
   <p>Paste a public X, Instagram or Threads link. Preview it, save it to your collection, share a clean card back to the feed.</p>
   <form onSubmit={preview}><Link2/><input ref={urlRef} value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://x.com/user/status/… or instagram.com/reel/…" aria-label="Post link"/><button disabled={loading}>{loading?<><Loader2 className="spin" size={17}/> Previewing…</>:'Preview'}</button></form>
   {err&&<p className="err">{err}</p>}{msg&&<p className="ok">{msg}</p>}
   <div className="chips samples"><span className="muted">Try a sample:</span>{SAMPLES.map(s=><button key={s.url} type="button" className="sample" onClick={()=>{setUrl(s.url);previewUrl(s.url)}}><Play size={13}/> {s.label}</button>)}</div>
   <div className="chips"><span>X posts</span><span>Instagram reels</span><span>Threads posts</span><span><ShieldCheck size={14}/> Legal preview only</span><span><Keyboard size={14}/> Press / to paste, Ctrl+K to search</span></div>
  <div className="floaters" aria-hidden="true">
   <div className="fcard f1"><Play size={18}/><b>Reel</b><span>instagram.com/reel/…</span><Heart size={15}/></div>
   <div className="fcard f2"><AtSign size={18}/><b>Post</b><span>x.com/user/status/…</span><Repeat2 size={15}/></div>
   <div className="fcard f3"><Bookmark size={18}/><b>Saved</b><span>threads.net/@user/post/…</span><Share2 size={15}/></div>
  </div></section>
  <div className="marquee" aria-hidden="true"><div>{Array(2).fill(['Save the post','Share the card','X','Instagram','Threads','No account','Legal preview']).flat().map((w,i)=><span key={i}>{w} •</span>)}</div></div>
  {item&&<section className="card preview"><div className="meta">{item.platform} · {item.type} {item.author&&<>· @{item.author}</>} <small>via {item.source}</small></div>
   <h2>{item.title}</h2><a href={item.url} target="_blank" rel="noreferrer">{item.url} <ExternalLink size={14}/></a>
   <div className="row"><label className="search"><FolderOpen size={15}/><input value={collection} onChange={e=>setCollection(e.target.value)} placeholder="Collection" aria-label="Collection"/></label><label className="search"><Tag size={15}/><input value={tags} onChange={e=>setTags(e.target.value)} placeholder="tags, comma separated" aria-label="Tags"/></label></div><div className="row"><button onClick={save}><Bookmark size={16}/> Save</button><button className="ghost" onClick={()=>share(item)}><Share2 size={16}/> Share on X</button>
   <button className="ghost" onClick={()=>card(item)}><Download size={16}/> Card PNG</button>
   <button className="ghost" onClick={()=>{navigator.clipboard?navigator.clipboard.writeText(item.url).then(()=>setMsg('Link copied')).catch(()=>setErr('Copy failed')):setErr('Copy not available here')}}><Copy size={16}/> Copy</button></div></section>}
  <section className="card"><div className="row between"><h2>Your collection ({saved.length})</h2>
   <label className="search"><Search size={16}/><input ref={searchRef} value={q} onChange={e=>setQ(e.target.value)} placeholder="Search saved (Ctrl+K)"/></label></div>
   <div className="row">{['All',...cols].map(c=><button key={c} className={filter===c?'':'ghost'} onClick={()=>setFilter(c)}>{c}</button>)}
   <button className="ghost" onClick={doExport}><Download size={15}/> Export</button>
   <button className="ghost" onClick={()=>fileRef.current?.click()}><Upload size={15}/> Import</button>
   <input ref={fileRef} type="file" accept="application/json" hidden onChange={doImport}/></div>
   {list.length===0?<p className="muted">{saved.length?'No matches in this collection/search.':'Nothing saved yet. Paste a link above — your collection stays in this browser.'}</p>:
   list.map(it=><article key={it.url} className="saved"><div><b>{it.title}</b><small>{it.platform} · {it.type} {it.author&&'@'+it.author} · {collectionOf(it)}{it.tags?.length?' · '+it.tags.map(t=>'#'+t).join(' '):''}</small></div>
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
  <Faq/>
  <Rights/>
 </main>}
