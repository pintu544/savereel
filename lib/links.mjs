export function parseLink(input){
  let u; try{ u=new URL(String(input).trim()) }catch{ return {ok:false,error:'Paste a valid link'} }
  const host=u.hostname.replace(/^(www|m|mobile)\./,'').toLowerCase();
  const parts=u.pathname.split('/').filter(Boolean);
  if(host==='x.com'||host==='twitter.com'||host==='twitter.com'){
    const i=parts.indexOf('status');
    if(i>=1&&/^\d+$/.test(parts[i+1]||'')) return {ok:true,platform:'X',author:parts[i-1],id:parts[i+1],type:'post',url:`https://x.com/${parts[i-1]}/status/${parts[i+1]}`};
    if(parts[0]&&!['home','explore','search','notifications','messages','i','settings'].includes(parts[0])) return {ok:true,platform:'X',author:parts[0],id:parts[0],type:'profile',url:`https://x.com/${parts[0]}`};
  }
  if(host==='instagram.com'){
    const kinds=Object.assign(Object.create(null),{p:'post',reel:'reel',reels:'reel',tv:'video'});
    if(kinds[parts[0]]&&parts[1]) return {ok:true,platform:'Instagram',author:'',id:parts[1],type:kinds[parts[0]],url:`https://www.instagram.com/${parts[0]==='reels'?'reel':parts[0]}/${parts[1]}/`};
    if(kinds[parts[1]]&&parts[2]) return {ok:true,platform:'Instagram',author:parts[0],id:parts[2],type:kinds[parts[1]],url:`https://www.instagram.com/${parts[1]==='reels'?'reel':parts[1]}/${parts[2]}/`};
    if(parts[0]&&!['explore','stories','reels','direct','accounts'].includes(parts[0])) return {ok:true,platform:'Instagram',author:parts[0],id:parts[0],type:'profile',url:`https://www.instagram.com/${parts[0]}/`};
  }
  if(host==='threads.net'||host==='threads.com'){
    const i=parts.indexOf('post');
    const author=(parts[0]||'').replace(/^@/,'');
    if(i>=1&&parts[i+1]) return {ok:true,platform:'Threads',author,id:parts[i+1],type:'post',url:`https://www.threads.net/@${author}/post/${parts[i+1]}`};
    if(author&&author!=='post') return {ok:true,platform:'Threads',author,id:author,type:'profile',url:`https://www.threads.net/@${author}`};
  }
  return {ok:false,error:'Only public X, Instagram or Threads links'};
}
export function shareText(item){ return `Saved with SaveReel: ${item.title||item.platform+' '+item.type} ${item.url}` }
export function dedupe(list){ const seen=new Set(); return list.filter(x=>!seen.has(x.url)&&seen.add(x.url)) }
