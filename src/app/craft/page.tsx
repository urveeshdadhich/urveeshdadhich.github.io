import type {Metadata} from 'next';
import Tool from '@/components/quiet/Tool';
import {Rows,SectionHead,rowStyles as r} from '@/components/quiet/Rows';
import {certifications,stack} from '@/data/profile';
import s from '@/components/quiet/Quiet.module.css';

export const metadata:Metadata={title:'Craft · Urveesh Dadhich',alternates:{canonical:'/craft'}};

export default function Craft(){return <>
 <header className={s.pageIntro}><h1>Craft</h1><p>Languages, frameworks, AI tooling, and infrastructure I build with.</p></header>
 <section className={r.section}><SectionHead title="Toolkit"/><Rows wrapMeta items={stack.map(group=>({key:group.title,label:group.title,meta:group.tools.map(([name,logo])=><Tool name={name} logo={logo} key={name}/>)}))}/></section>
 <section className={r.section}><SectionHead title="Certifications"/><Rows items={certifications.map(c=>({key:c.title,label:c.title,meta:c.issuer}))}/></section>
 </>}
