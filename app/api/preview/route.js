import {parseLink} from '../../../lib/links.mjs';
export async function POST(req){
  const {url}=await req.json().catch(()=>({}));
  const p=parseLink(url||'');
  if(!p.ok) return Response.json({error:p.error},{status:400});
  let title=`${p.platform} ${p.type}${p.author?' by @'+p.author:''}`, author=p.author, html='', source='link';
  if(p.platform==='X'&&p.type==='post'){
    try{
      const r=await fetch(`https://publish.twitter.com/oembed?url=${encodeURIComponent(p.url)}&omit_script=true`,{signal:AbortSignal.timeout(6000)});
      if(r.ok){ const d=await r.json(); author=d.author_name||author; html=d.html||''; source='x-oembed';
        const m=html.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim(); if(m) title=m.slice(0,180); }
    }catch{}
  }
  return Response.json({...p,title,author,html,source,savedAt:new Date().toISOString()});
}
export async function GET(){return Response.json({ok:true,service:'savereel-preview',legal:'oEmbed/public metadata only, no download circumvention'})}
