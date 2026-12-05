import {personalProfiles} from '@/data/quiet';
import {Arrow} from './Icons';
import h from './Home.module.css';
const pick=(name:string)=>personalProfiles.find(p=>p.name===name)!;
/* Elsewhere: brand-coloured tiles with each profile's logo. Scrolls sideways on phones. */
const away=[
 {kind:'Code',...pick('GitHub'),tile:'#18181b',mark:'/logos/github.svg',tint:'brightness(0) invert(1)'},
 {kind:'Career',...pick('LinkedIn'),tile:'#0a66c2',mark:'/logos/linkedin.svg',tint:'none'},
 {kind:'Y2K Archive',...pick('Retro Terminal'),tile:'#261d14',mark:'/logos/terminal.svg',tint:'none'},
];
export default function AwayCards(){return <div className={h.cards}>{away.map(item=><a key={item.name} className={h.card} href={item.href} target="_blank" rel="noreferrer">
 <span className={h.tile} style={{'--tile':item.tile} as React.CSSProperties}>
  {/* eslint-disable-next-line @next/next/no-img-element */}
  <img src={item.mark} alt={item.name} className={h.tileMark} style={{filter:item.tint}}/>
 </span>
 <span className={h.cardKind}>{item.kind}</span>
 <span className={h.cardName}>{item.name}<Arrow size={12} className={h.cardArrow} aria-hidden="true"/></span>
 <span className={h.cardNote}>{item.note}</span>
</a>)}</div>}
