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
  return <section className="question-hero" aria-labelledby="question-hero-title">
    <div className="question-hero-atmosphere" aria-hidden="true"/><div className="question-hero-grain" aria-hidden="true"/>
    <div className="question-hero-copy">
      <div className="question-hero-kicker"><span>01</span> / THE ENTRANCE</div>
      <h1 id="question-hero-title">Every world<br/>begins <em>somewhere<span>.</span></em></h1>
      <div className="question-hero-role">PRODUCT DESIGNER <i/> CHENNAI, INDIA</div>
      <p>9+ years shaping enterprise products and turning complex problems into meaningful digital experiences.</p>
      <button className="question-hero-cta" onClick={onExplore}>Enter My World <ArrowRight size={18}/></button>
    </div>
    <div className="question-hero-visual" aria-hidden="true">
      <div className="question-hero-haze"/><div className="question-floor"/>
      <div className="question-monolith question-monolith-back"/><div className="question-monolith question-monolith-front"/>
      <div className="question-aperture"/><div className="question-beam"/><div className="question-shadow">?</div>
      <div className="question-observer"><span className="observer-hair"/><span className="observer-head"/><span className="observer-glasses"/><span className="observer-body"/><span className="observer-arm"/><span className="observer-pants"/><span className="observer-shoe observer-shoe-one"/><span className="observer-shoe observer-shoe-two"/></div>
      <svg className="question-orbit" viewBox="0 0 900 520" preserveAspectRatio="none"><path d="M10 380 C180 360 230 315 350 300 S610 270 700 175 S790 85 880 100"/><circle cx="10" cy="380" r="5"/><circle cx="880" cy="100" r="5"/></svg>
    </div>
    <div className="question-hero-foot"><span>RALPH LEO / PRODUCT DESIGNER</span><span>SCROLL TO QUESTION <b>↓</b></span><span>01 — 07</span></div>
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
      // Scene 01: the environment, observer and question reveal as one composition.
      const heroTl=gsap.timeline({defaults:{ease:"power3.out"}});
      heroTl.from(".question-hero-kicker",{y:12,autoAlpha:0,duration:.55})
        .from(".question-hero h1",{y:34,autoAlpha:0,duration:.9},"-=.2")
        .from(".question-hero-role, .question-hero-copy > p",{y:16,autoAlpha:0,duration:.65,stagger:.1},"-=.42")
        .from(".question-hero-cta",{y:12,autoAlpha:0,duration:.55},"-=.28")
        .from(".question-monolith",{y:22,autoAlpha:0,duration:1,stagger:.12},"-=.9")
        .from(".question-observer",{y:12,autoAlpha:0,duration:.7},"-=.48")
        .from(".question-shadow",{scale:.88,autoAlpha:0,transformOrigin:"center",duration:1.2,ease:"power2.out"},"-=.7")
        .from(".question-beam",{scaleY:0,transformOrigin:"bottom",duration:1.1,ease:"power2.out"},"-=.85")
        .from(".question-hero-foot",{autoAlpha:0,y:8,duration:.5},"-=.45");
      gsap.to(".question-orbit path",{strokeDashoffset:0,duration:2.8,ease:"power2.inOut",delay:.8});
      gsap.to(".question-aperture",{opacity:.82,duration:2.2,yoyo:true,repeat:-1,ease:"sine.inOut"});

      // Let the mountain layer drift more slowly than the page.
      const landscape=root.querySelector(".beyond-landscape");
      if(landscape) gsap.to(landscape,{yPercent:-4,ease:"none",scrollTrigger:{trigger:".beyond-screen",start:"top top",end:"bottom top",scrub:1}});

      gsap.utils.toArray(root.querySelectorAll(".mind-section-head")).forEach((heading)=>{
        if(heading.closest(".mind-fragments")) return;
        gsap.from(heading,{y:28,autoAlpha:0,duration:.78,ease:"power3.out",scrollTrigger:{trigger:heading,start:"top 84%",once:true}});
      });

      // Scene 02: the first question opens the monolith into a series of layers.
      const discoveryTl=gsap.timeline({scrollTrigger:{trigger:".question-scene",start:"top 72%",once:true}});
      discoveryTl.from(".question-scene-kicker",{y:14,autoAlpha:0,duration:.45,ease:"power3.out"})
        .from(".question-scene-title",{y:30,autoAlpha:0,duration:.75,ease:"power3.out"},"-=.18")
        .from(".question-scene-intro",{y:18,autoAlpha:0,duration:.58,ease:"power3.out"},"-=.38")
        .from(".question-layer",{x:36,autoAlpha:0,duration:.9,stagger:.16,ease:"power3.out"},"-=.22")
        .from(".question-scene-mark",{scale:.7,autoAlpha:0,transformOrigin:"center",duration:.8,ease:"back.out(1.5)"},"-=.48")
        .from(".question-scene-note",{y:18,autoAlpha:0,duration:.58,ease:"power3.out"},"-=.35");
      gsap.to(".question-scene-light",{xPercent:22,ease:"none",scrollTrigger:{trigger:".question-scene",start:"top bottom",end:"bottom top",scrub:1}});
      gsap.to(".question-scene-line",{strokeDashoffset:0,ease:"none",scrollTrigger:{trigger:".question-scene",start:"top 70%",end:"bottom 55%",scrub:1}});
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
      <section id="notes" ref={fragmentsRef} className="mind-fragments question-scene" aria-labelledby="question-scene-title">
        <div className="question-scene-copy">
          <div className="question-scene-kicker"><span>02</span> / THE QUESTION</div>
          <h2 id="question-scene-title" className="question-scene-title">Why is it<br/><em>this way?</em></h2>
          <p className="question-scene-intro">The first answer is rarely the whole story. Look closer, challenge what feels familiar, and discover what might be missing.</p>
          <div className="question-scene-prompts"><span><b>01</b> Observe what is there.</span><span><b>02</b> Question why it exists.</span><span><b>03</b> Imagine what could change.</span></div>
          <p className="question-scene-note">Curiosity is not a detour. It is where better experiences begin.</p>
        </div>
        <div className="question-scene-stage" aria-hidden="true">
          <div className="question-scene-glow"/><div className="question-layer question-layer-one"/><div className="question-layer question-layer-two"/><div className="question-layer question-layer-three"/>
          <div className="question-scene-aperture"/><div className="question-scene-mark">?</div><div className="question-scene-light"/>
          <svg className="question-scene-connectors" viewBox="0 0 760 560" preserveAspectRatio="none"><path className="question-scene-line" d="M42 430 C160 410 185 300 300 315 S465 360 520 230 S640 125 720 100"/><circle cx="42" cy="430" r="4"/><circle cx="300" cy="315" r="4"/><circle cx="520" cy="230" r="4"/><circle cx="720" cy="100" r="4"/></svg>
          <div className="question-scene-caption"><span>LOOK CLOSER</span><span>THERE IS MORE THAN ONE WAY THROUGH</span></div>
        </div>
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