import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, Copy, Download, Menu, X } from 'lucide-react';
import { PORTFOLIO_INFO, FEATURED_PROJECTS, ARCHIVE_PROJECTS, ABOUT_DATA } from './data/portfolioData';
import ResumeModal from './components/ResumeModal';

const ease = [0.22, 1, 0.36, 1];
function Label({ children }) { return <span className="mind-label">{children}</span>; }
function CaseStudyDialog({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = event => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [project, onClose]);
  return <AnimatePresence>{project && <motion.div className="dialog-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
    <button className="dialog-scrim" aria-label="Close case study" onClick={onClose}/>
    <motion.article className="case-dialog" initial={{y:28,opacity:0}} animate={{y:0,opacity:1}} exit={{y:18,opacity:0}} transition={{duration:.32,ease}}>
      <div className="dialog-bar"><p className="eyebrow">{project.category || project.type || 'Selected work'}</p><button className="icon-button" onClick={onClose} aria-label="Close"><X size={19}/></button></div>
      <div className="dialog-content"><div className="dialog-meta">{project.year}{project.role ? ` / ${project.role}` : ''}</div><h2>{project.title}</h2>
        {project.tagline && <p className="dialog-tagline">{project.tagline}</p>}<div className="dialog-rule"/>
        <div className="dialog-columns"><div><p className="eyebrow">Context & challenge</p><p>{project.challenge || project.description || project.summary}</p></div><div><p className="eyebrow">Design approach</p><p>{project.solution || project.details || project.summary}</p></div></div>
        {project.summary && <div className="dialog-overview"><p className="eyebrow">Overview</p><p>{project.summary}</p></div>}
        {project.features?.length > 0 && <div className="dialog-overview"><p className="eyebrow">Key focus areas</p><ul>{project.features.map(item=><li key={item}><Check size={15}/>{item}</li>)}</ul></div>}
      </div>
    </motion.article>
  </motion.div>}</AnimatePresence>;
}


function SpatialArtwork() {
  const ref = useRef(null);
  const reset = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
    el.style.setProperty('--shift-x', '0px');
    el.style.setProperty('--shift-y', '0px');
  };
  const move = event => {
    if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - .5;
    const ny = (event.clientY - rect.top) / rect.height - .5;
    el.style.setProperty('--tilt-y', `${nx * 2.2}deg`);
    el.style.setProperty('--tilt-x', `${-ny * 1.6}deg`);
    el.style.setProperty('--shift-x', `${nx * -7}px`);
    el.style.setProperty('--shift-y', `${ny * -5}px`);
  };
  return <div ref={ref} className="spatial-artwork" onPointerMove={move} onPointerLeave={reset}>
    <img src="/images/scene-01-landscape.webp" alt="" draggable="false" />
  </div>;
}

function IntroScreen({ entering, onEnter }) {
  return <section className={entering ? 'entry-screen is-entering' : 'entry-screen'}>
    <div className="entry-paper"/>
    <SpatialArtwork />
    <div className="entry-content"><motion.div initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.9,delay:.2,ease}}><h1 className="entry-wordmark-heading"><img className="entry-wordmark" src="/images/ralph-leo-wordmark.svg" alt="Ralph Leo" /></h1><p>PRODUCT DESIGNER</p><button className="entry-cta" onClick={onEnter} disabled={entering}><span>{entering ? 'Entering…' : 'See What’s Beyond'}</span><b><ArrowUpRight size={20}/></b></button></motion.div></div>
    <div className="entry-wipe"/>
  </section>;
}


function BeyondScreen({ onExplore, entering }) {
  return <section className={entering ? "beyond-screen is-revealing" : "beyond-screen"} aria-labelledby="beyond-title">
    <div className="beyond-landscape" aria-hidden="true"><img src="/images/scene-02-landscape.webp" alt="" draggable="false" /></div>
    <div className="beyond-wash" aria-hidden="true" />
    <div className="beyond-copy">
      <div className="beyond-identity">RALPH LEO <span>/</span> PRODUCT DESIGNER <span>/</span> 9+ YEARS</div>
      <h1 id="beyond-title">What’s beyond<br/><em>my world?</em></h1>
      <p>Product Designer shaping complex problems into intuitive, meaningful digital experiences.</p>
      <button className="beyond-cta" onClick={onExplore}>Explore My World <ArrowRight size={19} strokeWidth={1.7}/></button>
    </div>
    <span className="beyond-coordinate" aria-hidden="true">A LITTLE FURTHER IN</span>
  </section>;
}

export default function App() {
  const fragmentsRef=useRef(null);
  useEffect(()=>{
    const root=fragmentsRef.current;
    if(!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx=gsap.context(()=>{
      const intro=root.querySelector('.mind-section-head');
      const cards=gsap.utils.toArray(root.querySelectorAll('.fragment'));
      const thread=root.querySelector('.fragment-thread-path');
      const bridge=root.querySelector('.fragment-bridge');
      gsap.from(intro,{y:28,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:root,start:'top 78%',once:true}});
      gsap.from(cards,{y:42,opacity:0,duration:1.1,ease:'power3.out',stagger:.2,clearProps:'transform',scrollTrigger:{trigger:root,start:'top 70%',once:true}});
      if(thread){
        const length=thread.getTotalLength();
        gsap.set(thread,{strokeDasharray:length,strokeDashoffset:length});
        gsap.to(thread,{strokeDashoffset:0,duration:2.2,ease:'power2.inOut',scrollTrigger:{trigger:root,start:'top 68%',once:true}});
      }
      gsap.from(bridge,{y:22,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:bridge,start:'top 88%',once:true}});
    },root);
    return ()=>ctx.revert();
  },[]);
  const [selectedProject,setSelectedProject]=useState(null), [resumeOpen,setResumeOpen]=useState(false), [menuOpen,setMenuOpen]=useState(false), [copied,setCopied]=useState(false), [entering,setEntering]=useState(false), [hasEntered,setHasEntered]=useState(false);
  const email=PORTFOLIO_INFO.email || 'ralfhleo@gmail.com';
  const scrollTo=id=>{document.getElementById(id)?.scrollIntoView({behavior:'smooth'});setMenuOpen(false);};
  const enterExperience=()=>{if(entering)return;setEntering(true);window.setTimeout(()=>{setHasEntered(true);setEntering(false);},850);};
  const copyEmail=async()=>{try{await navigator.clipboard.writeText(email);setCopied(true);window.setTimeout(()=>setCopied(false),1800);}catch{window.location.href=`mailto:${email}`;}};
  const featured=FEATURED_PROJECTS.slice(0,3);
  return <>
  <div className="mind-site">
    <header className="portal-header"><a href="#top" className="portal-brand" aria-label="Ralph Leo home"><img src="/images/ralph-leo-wordmark.svg" alt="Ralph Leo" /></a><nav className={menuOpen?"portal-nav is-open":"portal-nav"} aria-label="Main navigation"><button onClick={()=>scrollTo("work")}>Works</button><button onClick={()=>scrollTo("about")}>About</button><button className="portal-resume" onClick={()=>setResumeOpen(true)}>Resume <ArrowUpRight size={14}/></button></nav><button className="portal-menu" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen?<X/>:<Menu/>}</button></header>
    <main id="top">
      <BeyondScreen entering={entering} onExplore={()=>scrollTo("notes")}/>
      <section id="notes" ref={fragmentsRef} className="mind-fragments">
        <div className="fragment-opening">
          <div className="mind-section-head"><Label>01 / A FEW FRAGMENTS</Label><p>Before the work takes shape, there is a moment of noticing.</p></div>
          <p className="fragment-opening-line">A thought. A question.<br/><em>A different way of seeing.</em></p>
          <span className="fragment-opening-note">A FEW THINGS THAT SHAPE HOW I THINK <span>↓</span></span>
        </div>
        <div className="fragment-grid">
          <svg className="fragment-thread" viewBox="0 0 1200 420" preserveAspectRatio="none" aria-hidden="true">
            <path className="fragment-thread-path" d="M-30 310 C110 310 130 260 250 278 S430 365 560 270 S770 175 900 250 S1080 340 1230 150"/>
            <circle cx="250" cy="278" r="5"/><circle cx="560" cy="270" r="5"/><circle cx="900" cy="250" r="5"/>
          </svg>
          <article className="fragment fragment-large"><span className="fragment-index">THOUGHT / 01</span><p>Not everything<br/>needs to be<br/><em>obvious.</em></p><span className="fragment-foot">Sometimes the interesting part is what you discover.</span></article>
          <article className="fragment fragment-dark"><span className="fragment-index">OBSERVATION / 02</span><div className="fragment-hand">What if<br/>we looked<br/><i>again?</i></div><span className="fragment-foot">Curiosity is a useful design tool.</span></article>
          <article className="fragment fragment-note"><span className="fragment-index">A NOTE TO SELF / 03</span><p>I like ideas that arrive unexpectedly, stay a little longer, and make you see something familiar differently.</p><span className="fragment-foot">IMAGINATION → EXPRESSION → CONNECTION</span></article>
        </div>
        <div className="fragment-bridge"><span>AND THAT'S WHERE THE WORK BEGINS</span><p>Ideas are good.<br/><em>Making them work</em> is better.</p><button onClick={()=>scrollTo("work")}>Follow the thread <ArrowDownRight size={17}/></button></div>
      </section>

      <section id="work" className="mind-work">
        <div className="mind-section-head"><Label>02 / SELECTED WORK</Label><p>Real problems. Connected systems. Thoughtful outcomes.</p></div>
        <div className="mind-work-intro"><h2>Ideas are good.<br/><i>Making them work</i><br/>is better.</h2><p>My work sits where product thinking meets visual clarity — designing experiences for complex workflows, enterprise platforms and the people who rely on them.</p></div>
        <div className="mind-projects">{featured.map((project,index)=><motion.article key={project.id} className={`mind-project mind-project-${index+1}`} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.55,ease}}>
          <button className="mind-project-visual" onClick={()=>setSelectedProject(project)} aria-label={`Open ${project.title}`}><span className="visual-index">0{index+1} — SELECTED CASE</span><span className={`visual-symbol visual-symbol-${index+1}`}>{index===0?'P':index===1?'↗':'T'}</span><span className="visual-coordinate">RL / 2026</span></button>
          <div className="mind-project-info"><div><Label>{project.category || 'PRODUCT DESIGN'} / {project.year || '2026'}</Label><h3>{project.title}</h3><p>{project.tagline || project.summary}</p></div><button onClick={()=>setSelectedProject(project)} aria-label={`Read ${project.title}`}>Explore the thinking <ArrowUpRight size={19}/></button></div>
        </motion.article>)}</div>
      </section>

      <section id="about" className="mind-method">
        <div className="mind-section-head"><Label>03 / HOW I THINK</Label><p>My process isn't a straight line. It is a way of finding the right question.</p></div>
        <div className="method-heading"><h2>Curiosity first.<br/><i>Clarity follows.</i></h2><p>{ABOUT_DATA?.statement?.split('\n\n')[0] || PORTFOLIO_INFO.bio}</p></div>
        <div className="method-steps">{(ABOUT_DATA?.pillars || []).slice(0,3).map((item,index)=><article key={item.step || item.title}><span>0{index+1}</span><h3>{item.title}</h3><p>{item.description}</p><b>↗</b></article>)}</div>
      </section>

      <section className="mind-human">
        <div className="human-left"><Label>04 / THE HUMAN SIDE</Label><h2>More than<br/>the work<span>.</span></h2></div>
        <div className="human-right"><p className="human-lead">I’m reserved until I’m not. Imaginative by instinct. Playful with ideas. Serious about making things matter.</p><p>I write to make sense of thoughts. I make letters because form can carry feeling. I enjoy bringing people together, mentoring designers and turning ambiguity into a direction a team can believe in.</p><div className="human-stats"><div><strong>9+</strong><span>Years in design</span></div><div><strong>5–6</strong><span>Designers mentored</span></div><div><strong>15+</strong><span>Connected product tools</span></div></div><button onClick={()=>setResumeOpen(true)}>The professional chapter <ArrowUpRight size={18}/></button></div>
      </section>

      <section className="mind-archive"><div className="mind-section-head"><Label>05 / OTHER CURIOSITIES</Label><p>Different briefs. Different worlds. Same instinct to explore.</p></div><div className="mind-archive-list">{ARCHIVE_PROJECTS.slice(0,6).map((item,index)=><button key={item.id} onClick={()=>setSelectedProject(item)}><span>0{index+1}</span><strong>{item.title}</strong><small>{item.type || item.tags?.[0] || 'Creative work'}</small><ArrowUpRight size={17}/></button>)}</div></section>

      <footer className="mind-footer"><Label>06 / THE NEXT THOUGHT</Label><p className="footer-whisper">Something on your mind?</p><a className="footer-big" href={`mailto:${email}`}>Let's make<br/><i>it mean something.</i><ArrowUpRight size={40}/></a><div className="mind-footer-bottom"><span>© {new Date().getFullYear()} RALPH LEO</span><span>CHENNAI, INDIA</span><div><button onClick={()=>setResumeOpen(true)}><Download size={14}/> RÉSUMÉ</button><a href={PORTFOLIO_INFO.linkedin} target="_blank" rel="noreferrer">LINKEDIN ↗</a><button onClick={copyEmail}>{copied?'COPIED ✓':'COPY EMAIL ↗'}</button></div></div></footer>
    </main>
    <CaseStudyDialog project={selectedProject} onClose={()=>setSelectedProject(null)}/><ResumeModal isOpen={resumeOpen} onClose={()=>setResumeOpen(false)}/>
  </div>
  {!hasEntered && <IntroScreen entering={entering} onEnter={enterExperience}/>}
  </>;
}