import './globals.css';
import MindcaseBadge from './mindcase-badge';
import Pwa from './pwa';
const url='https://savereelsx.xyz';
export const metadata={metadataBase:new URL(url),title:'SaveReel — Save the post. Share the card.',description:'Paste a public X, Instagram or Threads link, preview it, save it to collections with tags, share a clean card. No account needed.',keywords:['save reel','save post','instagram saver','x saver','threads saver','bookmark'],manifest:'/manifest.webmanifest',openGraph:{title:'SaveReel — Save the post. Share the card.',description:'Save public X, Instagram and Threads links into collections. Share clean cards back to the feed.',url,siteName:'SaveReel',type:'website'},twitter:{card:'summary_large_image',title:'SaveReel',description:'Save the post. Share the card.'},robots:{index:true,follow:true}};
export const viewport={themeColor:'#070d1a'};
export default function Root({children}){return <html lang="en"><body>{children}<MindcaseBadge/><Pwa/></body></html>}
