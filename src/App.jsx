import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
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



function BeyondScreen({ onExplore }) {
  return <section className="clarity-hero" aria-labelledby="clarity-title">
    <div className="clarity-hero-top"><span className="clarity-index">INDEPENDENT DESIGN PRACTICE <i/> CHENNAI, INDIA</span><span className="clarity-edition">PORTFOLIO / 2026</span></div>
    <div className="clarity-hero-main"><div className="clarity-copy">
      <p className="clarity-overline"><span/> PRODUCT DESIGNER &amp; PRODUCT SOLUTIONIST</p>
      <h1 id="clarity-title">I make<br/>complex things<br/><em>make sense.</em></h1>
      <p className="clarity-intro">I turn ambiguity into clear, useful digital experiences — connecting business needs, people and technology.</p>
      <div className="clarity-actions"><button className="clarity-primary" onClick={onExplore}>Explore selected work <ArrowDownRight size={17}/></button><span className="clarity-scroll-note">SCROLL TO EXPLORE <span>↓</span></span></div>
    </div>
    <div className="clarity-art" aria-hidden="true"><div className="clarity-art-label clarity-art-label-top">A DIFFERENT WAY<br/>OF LOOKING AT IT</div>
      <div className="clarity-object"><div className="clarity-object-back"/><div className="clarity-object-face"/><div className="clarity-object-cut"/><div className="clarity-object-orbit"/><div className="clarity-object-dot"/><span className="clarity-object-number">01</span></div>
      <div className="clarity-art-label clarity-art-label-bottom">QUESTION THE OBVIOUS <span>↗</span></div></div></div>
    <div className="clarity-proof"><div className="clarity-proof-intro">THOUGHTFUL BY DESIGN.<br/>PRACTICAL BY NATURE.</div><div><strong>9+</strong><span>YEARS IN DESIGN</span></div><div><strong>15+</strong><span>CONNECTED PRODUCT TOOLS</span></div><div><strong>01</strong><span>FOCUS: MAKING COMPLEXITY CLEAR</span></div></div>
  </section>;
}

export default function App() {
  const siteRef=useRef(null);
  const fragmentsRef=useRef(null);
  const [selectedProject,setSelectedProject]=useState(null), [resumeOpen,setResumeOpen]=useState(false), [menuOpen,setMenuOpen]=useState(false), [copied,setCopied]=useState(false);

  // GSAP owns the portfolio motion system. Each chapter reveals as one
  // continuous narrative, and all animations are reverted when returning home.
  useEffect(()=>{
    const root=siteRef.current;
    if(!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cleanups=[];
    const ctx=gsap.context(()=>{
      // Scene 01: curiosity through a single visual idea, confidence through evidence.
      const heroTl=gsap.timeline({defaults:{ease:"power3.out"}});
      heroTl.from(".clarity-hero-top",{y:12,autoAlpha:0,duration:.5})
        .from(".clarity-overline",{y:12,autoAlpha:0,duration:.5},"-=.15")
        .from(".clarity-copy h1",{y:38,autoAlpha:0,duration:.9},"-=.15")
        .from(".clarity-intro",{y:18,autoAlpha:0,duration:.6},"-=.4")
        .from(".clarity-actions",{y:14,autoAlpha:0,duration:.55},"-=.25")
        .from(".clarity-object",{scale:.92,rotate:-3,autoAlpha:0,duration:1.1,ease:"power3.out"},"-=.8")
        .from(".clarity-proof > *",{y:12,autoAlpha:0,duration:.5,stagger:.1},"-=.45");
      gsap.to(".clarity-object-orbit",{rotate:360,duration:38,ease:"none",repeat:-1,transformOrigin:"center"});


      gsap.utils.toArray(root.querySelectorAll(".mind-section-head")).forEach((heading)=>{
        if(heading.closest(".mind-fragments")) return;
        gsap.from(heading,{y:28,autoAlpha:0,duration:.78,ease:"power3.out",scrollTrigger:{trigger:heading,start:"top 84%",once:true}});
      });

      // Scene 02: the thinking behind the work, revealed in three deliberate steps.
      gsap.from(".clarity-chapter-head > *",{y:26,autoAlpha:0,duration:.75,stagger:.12,ease:"power3.out",scrollTrigger:{trigger:".clarity-chapter",start:"top 72%",once:true}});
      gsap.from(".clarity-principles article",{y:30,autoAlpha:0,duration:.7,stagger:.15,ease:"power3.out",scrollTrigger:{trigger:".clarity-principles",start:"top 78%",once:true}});
      gsap.from(root.querySelectorAll(".mind-work-intro > *"),{y:38,autoAlpha:0,duration:.85,ease:"power3.out",stagger:.12,scrollTrigger:{trigger:".mind-work-intro",start:"top 82%",once:true}});
      gsap.from(root.querySelectorAll(".mind-project"),{y:48,autoAlpha:0,duration:.9,ease:"power3.out",stagger:.16,scrollTrigger:{trigger:".mind-projects",start:"top 82%",once:true}});
      gsap.from(root.querySelectorAll(".method-heading > *"),{y:36,autoAlpha:0,duration:.85,ease:"power3.out",stagger:.12,scrollTrigger:{trigger:".method-heading",start:"top 82%",once:true}});
      gsap.from(root.querySelectorAll(".method-steps article"),{y:42,autoAlpha:0,duration:.8,ease:"power3.out",stagger:.14,scrollTrigger:{trigger:".method-steps",start:"top 84%",once:true}});
      gsap.from(root.querySelectorAll(".human-left, .human-right > *"),{y:32,autoAlpha:0,duration:.8,ease:"power3.out",stagger:.1,scrollTrigger:{trigger:".mind-human",start:"top 82%",once:true}});
      gsap.from(root.querySelectorAll(".mind-archive-list button"),{x:-24,autoAlpha:0,duration:.65,ease:"power3.out",stagger:.08,scrollTrigger:{trigger:".mind-archive-list",start:"top 84%",once:true}});
      gsap.from(root.querySelectorAll(".mind-footer .footer-big"),{y:42,autoAlpha:0,duration:1,ease:"power3.out",scrollTrigger:{trigger:".mind-footer",start:"top 82%",once:true}});

      // Gentle magnetic response on project artwork — no tilt or 3D library.
      gsap.utils.toArray(root.querySelectorAll(".mind-project-visual")).forEach((visual)=>{
        const moveX=gsap.quickTo(visual,"x",{duration:.35,ease:"power3.out"});
        const moveY=gsap.quickTo(visual,"y",{duration:.35,ease:"power3.out"});
        const onMove=(event)=>{
          const rect=visual.getBoundingClientRect();
          moveX(((event.clientX-rect.left)/rect.width-.5)*8);
          moveY(((event.clientY-rect.top)/rect.height-.5)*8);
        };
        const onLeave=()=>{moveX(0);moveY(0);gsap.to(visual,{scale:1,duration:.35,ease:"power3.out"});};
        const onEnter=()=>gsap.to(visual,{scale:1.012,duration:.35,ease:"power3.out"});
        visual.addEventListener("pointermove",onMove);
        visual.addEventListener("pointerenter",onEnter);
        visual.addEventListener("pointerleave",onLeave);
        cleanups.push(()=>{visual.removeEventListener("pointermove",onMove);visual.removeEventListener("pointerenter",onEnter);visual.removeEventListener("pointerleave",onLeave);});
      });
    },root);
    return ()=>{cleanups.forEach(cleanup=>cleanup());ctx.revert();};
  },[]);
  const email=PORTFOLIO_INFO.email || 'ralfhleo@gmail.com';
  const scrollTo=id=>{
    const target=document.getElementById(id);
    if(target){
      gsap.killTweensOf(window);
      gsap.to(window,{duration:1.12,ease:"power3.inOut",scrollTo:{y:target,offsetY:0,autoKill:true}});
    }
    setMenuOpen(false);
  };
  const copyEmail=async()=>{try{await navigator.clipboard.writeText(email);setCopied(true);window.setTimeout(()=>setCopied(false),1800);}catch{window.location.href=`mailto:${email}`;}};
  const featured=FEATURED_PROJECTS.slice(0,3);
  return <>
  <div className="mind-site" ref={siteRef}>
    <header className="portal-header"><a href="#top" className="portal-brand" aria-label="Return to top" onClick={event=>{event.preventDefault();scrollTo("top");}}><img src="/images/ralph-leo-wordmark.svg" alt="Ralph Leo" /></a><nav className={menuOpen?"portal-nav is-open":"portal-nav"} aria-label="Main navigation"><button onClick={()=>scrollTo("work")}>Works</button><button onClick={()=>scrollTo("about")}>About</button><button className="portal-resume" onClick={()=>setResumeOpen(true)}>Resume <ArrowUpRight size={14}/></button></nav><button className="portal-menu" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen?<X/>:<Menu/>}</button></header>
    <main id="top">
      <BeyondScreen onExplore={()=>scrollTo("notes")}/>
      <section id="notes" ref={fragmentsRef} className="mind-fragments clarity-chapter" aria-labelledby="clarity-chapter-title">
        <div className="clarity-chapter-head"><div><span className="clarity-chapter-index">01 / THE WAY I THINK</span><h2 id="clarity-chapter-title">Good design starts<br/>before the screen.</h2></div><p>It starts by understanding what is difficult, who it affects, and what a better outcome should look like.</p></div>
        <div className="clarity-principles">
          <article><span>01</span><div className="clarity-principle-shape shape-observe"><i/><b/></div><h3>Look closer.</h3><p>Understand the real problem, not just the request on the surface.</p></article>
          <article><span>02</span><div className="clarity-principle-shape shape-connect"><i/><b/><em/></div><h3>Connect the dots.</h3><p>Bring business goals, user needs and system constraints together.</p></article>
          <article><span>03</span><div className="clarity-principle-shape shape-simplify"><i/><b/></div><h3>Make it make sense.</h3><p>Turn complexity into experiences people can navigate with confidence.</p></article>
        </div><div className="clarity-chapter-foot"><span>THE QUESTION IS THE STARTING POINT.</span><span>THE OUTCOME IS WHAT MATTERS. <b>↓</b></span></div>
      </section>

      <section id="work" className="mind-work">
        <div className="mind-section-head"><Label>03 / SELECTED WORK</Label><p>Real problems. Connected systems. Thoughtful outcomes.</p></div>
        <div className="mind-work-intro"><h2>Ideas are good.<br/><i>Making them work</i><br/>is better.</h2><p>My work sits where product thinking meets visual clarity — designing experiences for complex workflows, enterprise platforms and the people who rely on them.</p></div>
        <div className="mind-projects">{featured.map((project,index)=><article key={project.id} className={`mind-project mind-project-${index+1}`}>
          <button className="mind-project-visual" onClick={()=>setSelectedProject(project)} aria-label={`Open ${project.title}`}><span className="visual-index">0{index+1} — SELECTED CASE</span><span className={`visual-symbol visual-symbol-${index+1}`}>{index===0?'P':index===1?'↗':'T'}</span><span className="visual-coordinate">RL / 2026</span></button>
          <div className="mind-project-info"><div><Label>{project.category || 'PRODUCT DESIGN'} / {project.year || '2026'}</Label><h3>{project.title}</h3><p>{project.tagline || project.summary}</p></div><button onClick={()=>setSelectedProject(project)} aria-label={`Read ${project.title}`}>Explore the thinking <ArrowUpRight size={19}/></button></div>
        </article>)}</div>
      </section>

      <section id="about" className="mind-method">
        <div className="mind-section-head"><Label>04 / HOW I THINK</Label><p>My process isn't a straight line. It is a way of finding the right question.</p></div>
        <div className="method-heading"><h2>Curiosity first.<br/><i>Clarity follows.</i></h2><p>{ABOUT_DATA?.statement?.split('\n\n')[0] || PORTFOLIO_INFO.bio}</p></div>
        <div className="method-steps">{(ABOUT_DATA?.pillars || []).slice(0,3).map((item,index)=><article key={item.step || item.title}><span>0{index+1}</span><h3>{item.title}</h3><p>{item.description}</p><b>↗</b></article>)}</div>
      </section>

      <section className="mind-human">
        <div className="human-left"><Label>06 / THE HUMAN SIDE</Label><h2>More than<br/>the work<span>.</span></h2></div>
        <div className="human-right"><p className="human-lead">I’m reserved until I’m not. Imaginative by instinct. Playful with ideas. Serious about making things matter.</p><p>I write to make sense of thoughts. I make letters because form can carry feeling. I enjoy bringing people together, mentoring designers and turning ambiguity into a direction a team can believe in.</p><div className="human-stats"><div><strong>9+</strong><span>Years in design</span></div><div><strong>5–6</strong><span>Designers mentored</span></div><div><strong>15+</strong><span>Connected product tools</span></div></div><button onClick={()=>setResumeOpen(true)}>The professional chapter <ArrowUpRight size={18}/></button></div>
      </section>

      <section className="mind-archive"><div className="mind-section-head"><Label>05 / OTHER CURIOSITIES</Label><p>Different briefs. Different worlds. Same instinct to explore.</p></div><div className="mind-archive-list">{ARCHIVE_PROJECTS.slice(0,6).map((item,index)=><button key={item.id} onClick={()=>setSelectedProject(item)}><span>0{index+1}</span><strong>{item.title}</strong><small>{item.type || item.tags?.[0] || 'Creative work'}</small><ArrowUpRight size={17}/></button>)}</div></section>

      <footer className="mind-footer"><Label>07 / THE NEXT QUESTION</Label><p className="footer-whisper">Something on your mind?</p><a className="footer-big" href={`mailto:${email}`}>Let's make<br/><i>it mean something.</i><ArrowUpRight size={40}/></a><div className="mind-footer-bottom"><span>© {new Date().getFullYear()} RALPH LEO</span><span>CHENNAI, INDIA</span><div><button onClick={()=>setResumeOpen(true)}><Download size={14}/> RÉSUMÉ</button><a href={PORTFOLIO_INFO.linkedin} target="_blank" rel="noreferrer">LINKEDIN ↗</a><button onClick={copyEmail}>{copied?'COPIED ✓':'COPY EMAIL ↗'}</button></div></div></footer>
    </main>
    <CaseStudyDialog project={selectedProject} onClose={()=>setSelectedProject(null)}/><ResumeModal isOpen={resumeOpen} onClose={()=>setResumeOpen(false)}/>
  </div>
  </>;
}