import './globals.css';
import MindcaseBadge from './mindcase-badge';
export const metadata={title:'SaveReel — Save the post. Share the card.',description:'Paste a public X, Instagram or Threads link, preview it, save it, share a clean card.'};
export default function Root({children}){return <html lang="en"><body>{children}<MindcaseBadge/></body></html>}
