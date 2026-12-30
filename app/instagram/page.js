import PlatformPage from '../platform-page';
import {PLATFORMS} from '../../lib/platforms.mjs';
const p=PLATFORMS['instagram'];
export const metadata={title:p.title,description:p.description,alternates:{canonical:'https://savereelsx.xyz/'+p.slug},openGraph:{title:p.title,description:p.description,url:'https://savereelsx.xyz/'+p.slug,siteName:'SaveReel',type:'website'}};
export default function Page(){return <PlatformPage p={p}/>}
