import type {Metadata} from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Greeting from '@/components/quiet/Greeting';
import PreviewLink from '@/components/quiet/PreviewLink';
import ProjectViews from '@/components/quiet/ProjectViews';
import GithubActivity from '@/components/quiet/GithubActivity';
import {Rows,SectionHead,rowStyles as r} from '@/components/quiet/Rows';
import posts from '@/data/blog';
import {experience,profile} from '@/data/profile';
import {featuredProjects} from '@/data/quiet';
import h from '@/components/quiet/Home.module.css';

export const metadata:Metadata={
 title:'Urveesh Dadhich · Software & AI engineer',
 description:'Software & AI engineer. I build LLM-powered developer tools, full-stack web applications, and reliable systems.',
 alternates:{canonical:'/'},
};

const project=(slug:string)=>featuredProjects.find(p=>p.slug===slug)!;
const ext={target:'_blank',rel:'noreferrer'};

/* "Sep 2026 to Dec 2026" → "September to December 2026". */
const MONTHS:Record<string,string>={Jan:'January',Feb:'February',Mar:'March',Apr:'April',May:'May',Jun:'June',Jul:'July',Aug:'August',Sep:'September',Oct:'October',Nov:'November',Dec:'December'};
const full=(d:string)=>d.replace(/^([A-Z][a-z]{2})\b/,m=>MONTHS[m]??m);
const years=(date:string)=>{const [a,b]=date.split(' to ');if(b==='Present')return `${full(a)} to present`;if(!b)return full(a);const [am,ay]=a.split(' '),[bm,by]=b.split(' ');return ay===by?`${full(am)} to ${full(bm)} ${by}`:`${full(a)} to ${full(b)}`};

const collections=[
 {key:'writing',label:'Writing',meta:'Engineering notes on AI & tooling',href:'/blog'},
 {key:'craft',label:'Craft',meta:'Stack, tools & certifications',href:'/craft'},
 {key:'about',label:'About',meta:'Background, education & links',href:'/about'},
 {key:'resume',label:'Résumé',meta:'PDF · Experience & projects',href:profile.resume},
];

const latest=[...posts].sort((a,b)=>new Date(b.date).getTime()-new Date(a.date).getTime()).slice(0,4);

export default function Home(){return <>
 <section className={h.hero}>
  <div className={h.identity}>
   <span className={h.avatar}><Image src="/avatar.jpg" alt="Urveesh Dadhich" fill sizes="56px" priority/></span>
   <div>
    <Greeting className={h.greeting}/>
    <h1 className={h.name}>{profile.name}</h1>
    <p className={h.role}>Software &amp; AI engineer</p>
   </div>
  </div>
  <div className={h.about}>
   <p>I build LLM-powered developer tools, full-stack web apps, and Linux utilities like <PreviewLink {...project('code-review-ai')}/>, <PreviewLink {...project('clipowl')}/> and <PreviewLink {...project('playpace')}/>.</p>
   <p>You can find me on <a href={profile.github} {...ext}>GitHub</a>, <a href={profile.linkedin} {...ext}>LinkedIn</a> or reach out by <a href={`mailto:${profile.email}`}>email</a>.</p>
  </div>
 </section>
 <section className={r.section}><SectionHead title="Collections"/><Rows items={collections}/></section>
 <section className={r.section}><ProjectViews title="Projects" storageKey="view-featured" projects={featuredProjects} more={<Link className={r.more} href="/projects">All</Link>}/></section>
 <section className={r.section}><SectionHead title="Experience"/><Rows items={experience.map(job=>({key:job.company,label:job.company,meta:`${job.role.split(' · ')[0]} · ${years(job.date)}`,href:job.href}))}/></section>
 <section className={r.section}><SectionHead title="Latest writing" more={<Link className={r.more} href="/blog">All</Link>}/><Rows items={latest.map(p=>({key:p.slug,label:p.title,meta:new Date(p.date).toLocaleDateString('en-US',{month:'short',year:'numeric',timeZone:'UTC'}),href:p.link??`/blog/${p.slug}`}))}/></section>
 <GithubActivity className={r.section} head={<SectionHead title="Activity" more={<a className={r.more} href={profile.github} {...ext}>@{profile.githubHandle}</a>}/>}/>
 </>}
