import type {Metadata} from 'next';
import {Rows,SectionHead,rowStyles as r} from '@/components/quiet/Rows';
import AwayCards from '@/components/quiet/AwayCards';
import {certifications,education} from '@/data/profile';
import s from '@/components/quiet/Quiet.module.css';

export const metadata:Metadata={title:'About · Urveesh Dadhich',alternates:{canonical:'/about'}};

const background=[
 ...education.map(e=>({key:e.school,label:`${e.school} · ${e.degree}`,meta:`${e.date} · ${e.grade}`})),
 ...certifications.map(c=>({key:c.title,label:c.title,meta:c.issuer})),
];

export default function About(){return <>
 <header className={s.pageIntro}>
  <h1>About</h1>
  <p>I’m Urveesh Dadhich, a Computer Science engineer from India. I build AI-assisted developer workflows, full-stack web products, and small Linux utilities, with a soft spot for clean systems and y2k minimalism.</p>
 </header>
 <section className={r.section}><SectionHead title="Elsewhere"/><AwayCards/></section>
 <section className={r.section}><SectionHead title="Education & certifications"/><Rows items={background}/></section>
 </>}
