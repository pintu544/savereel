'use client';
import {useEffect,useState} from 'react';
// Mindcase badge frame CSP (frame-ancestors) only allows the registered
// origins savereelsx.xyz / www.savereelsx.xyz (+ localhost). On any other
// origin (e.g. the *.vercel.app URL) the iframe is blocked and shows as a
// broken/blank badge, so there we render the same badge as a plain link and
// skip loading badge.js. On allowed origins the real badge.js runs and
// window.mindcase.start()/finish() count normally.
const ALLOWED=new Set(['savereelsx.xyz','www.savereelsx.xyz','localhost','127.0.0.1']);
export default function MindcaseBadge(){
 const [fallback,setFallback]=useState(false);
 useEffect(()=>{
  if(ALLOWED.has(location.hostname)){
   const s=document.createElement('script');
   s.src='https://api.mindcase.co/badge.js';
   s.dataset.key='85c71b6b5b1a47e5b9525ff3c57e9644';
   s.defer=true;
   document.body.append(s);
  }else{
   window.mindcase=window.mindcase||{start(){},finish(){}};
   setFallback(true);
  }
 },[]);
 if(!fallback)return null;
 return <a href="https://mindcase.co/?ref=badge" target="_blank" rel="noopener" aria-label="Built with Mindcase"
  style={{position:'fixed',right:12,bottom:12,zIndex:2147483000,width:156,height:34,display:'flex',alignItems:'center',justifyContent:'center',background:'#0000c6',color:'#fff',font:'600 13px system-ui,sans-serif',textDecoration:'none'}}>Built with Mindcase</a>;
}
