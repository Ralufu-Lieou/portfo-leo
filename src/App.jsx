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
  const siteRef=useRef(null);
  const fragmentsRef=useRef(null);
  const [selectedProject,setSelectedProject]=useState(null), [resumeOpen,setResumeOpen]=useState(false), [menuOpen,setMenuOpen]=useState(false), [copied,setCopied]=useState(false), [entering,setEntering]=useState(false), [hasEntered,setHasEntered]=useState(false);

  // GSAP owns the portfolio motion system. Each chapter reveals as one
  // continuous narrative, and all animations are reverted when returning home.
  useEffect(()=>{
    const root=siteRef.current;
    if(!root || !hasEntered || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cleanups=[];
    const ctx=gsap.context(()=>{
      // Scene 2 waits until Scene 1 has cleared, then reveals as one thought.
      const heroTl=gsap.timeline({defaults:{ease:"power3.out"}});
      heroTl.from(".beyond-identity",{y:16,autoAlpha:0,duration:.55})
        .from(".beyond-copy h1",{y:38,autoAlpha:0,duration:.9},"-=.18")
        .from(".beyond-copy > p",{y:16,autoAlpha:0,duration:.62},"-=.38")
        .from(".beyond-cta",{y:12,autoAlpha:0,duration:.52},"-=.3");

      // Pin Scene 02 as a scroll-led passage; the next chapter rises into view.
      const beyond=root.querySelector(".beyond-screen");
      const landscape=root.querySelector(".beyond-landscape");
      if(beyond && landscape){
        const passage=gsap.timeline({scrollTrigger:{trigger:beyond,start:"top top",end:"+=85%",pin:true,pinSpacing:true,scrub:1,anticipatePin:1,invalidateOnRefresh:true}});
        passage.to(landscape,{scale:1.12,yPercent:-5,ease:"none"},0)
          .to(".beyond-copy",{yPercent:-22,autoAlpha:0,ease:"none"},0.18)
          .to(".beyond-coordinate",{autoAlpha:0,y:12,ease:"none"},0.12);
      }

      // Scene 03 enters with layered depth as the visitor scrolls forward.
      const world=root.querySelector(".mind-fragments");
      if(world){
        const worldTl=gsap.timeline({scrollTrigger:{trigger:world,start:"top bottom",end:"top top",scrub:1}});
        worldTl.fromTo(".world-scene-heading",{y:90,autoAlpha:.35},{y:0,autoAlpha:1,ease:"none"},0)
          .fromTo(".world-scene-stage",{y:110,scale:1.06},{y:0,scale:1,ease:"none"},0)
          .fromTo(".world-stage-caption",{y:18,autoAlpha:0},{y:0,autoAlpha:1,ease:"none"},0.25);
        gsap.to(".world-hills-far",{yPercent:-9,ease:"none",scrollTrigger:{trigger:world,start:"top bottom",end:"bottom top",scrub:1}});
        gsap.to(".world-path",{yPercent:-13,ease:"none",scrollTrigger:{trigger:world,start:"top bottom",end:"bottom top",scrub:1}});
      }

      gsap.utils.toArray(root.querySelectorAll(".mind-section-head")).forEach((heading)=>{
        if(heading.closest(".mind-fragments")) return;
        gsap.from(heading,{y:28,autoAlpha:0,duration:.78,ease:"power3.out",scrollTrigger:{trigger:heading,start:"top 84%",once:true}});
      });

      // Scene 3: the visitor arrives in a clearing and discovers its first landmarks.
      const discoveryTl=gsap.timeline({scrollTrigger:{trigger:".mind-fragments",start:"top 74%",once:true}});
      discoveryTl.from(".world-scene-kicker",{y:14,autoAlpha:0,duration:.45,ease:"power3.out"})
        .from(".world-scene-title",{y:30,autoAlpha:0,duration:.75,ease:"power3.out"},"-=.18")
        .from(".world-scene-intro",{y:18,autoAlpha:0,duration:.58,ease:"power3.out"},"-=.38")
        .from(".world-sun",{scale:.7,autoAlpha:0,transformOrigin:"center",duration:1.1,ease:"back.out(1.5)"},"-=.22")
        .from(".world-signpost",{y:28,autoAlpha:0,duration:.7,ease:"power3.out"},"-=.58")
        .from(".world-discovery",{y:28,autoAlpha:0,rotate:1.2,duration:.72,ease:"power3.out",stagger:.14,clearProps:"transform"},"-=.28");
      gsap.to(".world-hills-far",{yPercent:-5,ease:"none",scrollTrigger:{trigger:".mind-fragments",start:"top bottom",end:"bottom top",scrub:1}});
      gsap.to(".world-path",{yPercent:-7,ease:"none",scrollTrigger:{trigger:".mind-fragments",start:"top bottom",end:"bottom top",scrub:1}});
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
  },[hasEntered]);
  const email=PORTFOLIO_INFO.email || 'ralfhleo@gmail.com';
  const scrollTo=id=>{
    const target=document.getElementById(id);
    if(target){
      gsap.killTweensOf(window);
      gsap.to(window,{duration:1.12,ease:"power3.inOut",scrollTo:{y:target,offsetY:0,autoKill:true}});
    }
    setMenuOpen(false);
  };
  const enterExperience=()=>{if(entering)return;window.scrollTo(0,0);setEntering(true);window.setTimeout(()=>{setHasEntered(true);setEntering(false);requestAnimationFrame(()=>{ScrollTrigger.refresh();window.scrollTo(0,0);});},850);};
  const returnToIntro=()=>{gsap.killTweensOf(window);setEntering(false);setHasEntered(false);setMenuOpen(false);if(window.lenis){window.lenis.scrollTo(0,{immediate:true});}else{window.scrollTo(0,0);}};
  const copyEmail=async()=>{try{await navigator.clipboard.writeText(email);setCopied(true);window.setTimeout(()=>setCopied(false),1800);}catch{window.location.href=`mailto:${email}`;}};
  const featured=FEATURED_PROJECTS.slice(0,3);
  return <>
  <div className="mind-site" ref={siteRef}>
    <header className="portal-header"><a href="#top" className="portal-brand" aria-label="Return to intro" onClick={event=>{event.preventDefault();returnToIntro();}}><img src="/images/ralph-leo-wordmark.svg" alt="Ralph Leo" /></a><nav className={menuOpen?"portal-nav is-open":"portal-nav"} aria-label="Main navigation"><button onClick={()=>scrollTo("work")}>Works</button><button onClick={()=>scrollTo("about")}>About</button><button className="portal-resume" onClick={()=>setResumeOpen(true)}>Resume <ArrowUpRight size={14}/></button></nav><button className="portal-menu" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen?<X/>:<Menu/>}</button></header>
    <main id="top">
      <BeyondScreen entering={entering} onExplore={()=>scrollTo("notes")}/>
      <section id="notes" ref={fragmentsRef} className="mind-fragments world-scene" aria-labelledby="world-scene-title">
        <div className="world-scene-heading">
          <div className="world-scene-kicker"><span>01</span> / FIRST DISCOVERIES</div>
          <h2 id="world-scene-title" className="world-scene-title">A world of <i>thoughts.</i></h2>
          <p className="world-scene-intro">Step a little further. This is where ideas gather, curiosity takes the lead, and familiar things begin to look different.</p>
        </div>
        <div className="world-scene-stage" aria-label="An illustrated valley with a winding path and signpost">
          <svg className="world-landscape-svg" viewBox="0 0 1440 650" preserveAspectRatio="xMidYMid slice" role="img" aria-labelledby="world-landscape-title">
            <title id="world-landscape-title">A winding path through a quiet green valley</title>
            <defs>
              <linearGradient id="worldSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#e9e2d3"/><stop offset="100%" stopColor="#f5ead8"/></linearGradient>
              <linearGradient id="worldFarHill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#a7c4a9"/><stop offset="100%" stopColor="#d0d7bd"/></linearGradient>
              <linearGradient id="worldNearHill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#527e68"/><stop offset="100%" stopColor="#214d40"/></linearGradient>
              <linearGradient id="worldPath" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#e6d6b8"/><stop offset="100%" stopColor="#bba987"/></linearGradient>
              <radialGradient id="worldGlow"><stop offset="0%" stopColor="#f7d99b" stopOpacity=".85"/><stop offset="100%" stopColor="#f7d99b" stopOpacity="0"/></radialGradient>
            </defs>
            <rect width="1440" height="650" fill="url(#worldSky)"/>
            <circle className="world-sun" cx="1090" cy="150" r="160" fill="url(#worldGlow)"/>
            <circle cx="1090" cy="150" r="43" fill="#e7b86e" opacity=".8"/>
            <path className="world-hills-far" d="M0 330 Q130 210 270 285 T550 280 Q700 170 850 260 T1160 250 Q1300 200 1440 275 L1440 650 L0 650Z" fill="url(#worldFarHill)" opacity=".9"/>
            <path d="M0 405 Q160 280 320 355 T620 330 Q790 255 960 340 T1250 320 Q1360 290 1440 350 L1440 650 L0 650Z" fill="#91b49a" opacity=".8"/>
            <path d="M0 465 Q180 330 390 420 T760 400 Q950 325 1110 405 T1440 390 L1440 650 L0 650Z" fill="#719b7f"/>
            <path d="M0 520 Q190 390 390 475 T760 465 Q980 370 1150 470 T1440 455 L1440 650 L0 650Z" fill="url(#worldNearHill)"/>
            <path className="world-path" d="M690 650 C650 570 770 545 770 485 C770 430 670 420 710 370 C760 305 930 330 1015 285 C1075 252 1040 220 1090 195" fill="none" stroke="url(#worldPath)" strokeWidth="62" strokeLinecap="round" opacity=".96"/>
            <path d="M690 650 C650 570 770 545 770 485 C770 430 670 420 710 370 C760 305 930 330 1015 285 C1075 252 1040 220 1090 195" fill="none" stroke="#f4e8d1" strokeWidth="2" strokeDasharray="5 14" strokeLinecap="round" opacity=".8"/>
            <g opacity=".85" fill="#234f40">
              <path d="M130 520l28-92 28 92h-18l25 42h-70l25-42z"/><path d="M230 480l22-72 22 72h-14l20 34h-56l20-34z"/>
              <path d="M1190 485l31-104 31 104h-20l26 45h-74l26-45z"/><path d="M1300 520l24-80 24 80h-16l22 36h-56l22-36z"/>
            </g>
            <g fill="#d4ad70" opacity=".9"><circle cx="360" cy="472" r="4"/><circle cx="385" cy="458" r="3"/><circle cx="1060" cy="420" r="4"/><circle cx="1080" cy="430" r="3"/><circle cx="520" cy="520" r="3"/></g>
            <g className="world-signpost" transform="translate(360 350)">
              <path d="M0 0v178" stroke="#654f39" strokeWidth="12" strokeLinecap="round"/>
              <path d="M-4 18h154l-18 38H-4z" fill="#f2e6d1" stroke="#725d43" strokeWidth="3"/>
              <path d="M-4 67h-118l18 38H-4z" fill="#d5a46d" stroke="#725d43" strokeWidth="3"/>
              <text x="18" y="43" fontSize="16" letterSpacing="2" fill="#315342" fontFamily="Georgia,serif">IDEAS</text>
              <text x="-94" y="92" fontSize="14" letterSpacing="1.5" fill="#fff8e9" fontFamily="Georgia,serif">WONDER</text>
            </g>
            <g opacity=".8" fill="#fff8e9"><path d="M180 190q28-24 55 0q24-18 47 4q-18 5-33 3q-28 9-69-7z"/><path d="M650 125q22-20 44 0q20-14 38 3q-15 5-28 3q-23 8-54-6z"/></g>
          </svg>
          <div className="world-stage-caption"><span>FOLLOW THE PATH</span><span>THERE'S MORE AROUND THE BEND <b>↗</b></span></div>
        </div>
        <div className="world-discoveries-intro"><span>THREE THINGS TO NOTICE</span><p>Take your time. Every discovery offers a different way of seeing.</p></div>
        <div className="fragment-grid world-discoveries">
          <article className="fragment fragment-large world-discovery"><span className="fragment-index">DISCOVERY / 01</span><p>Not everything<br/>needs to be<br/><em>obvious.</em></p><span className="fragment-foot">Sometimes the interesting part is what you discover.</span></article>
          <article className="fragment fragment-dark world-discovery"><span className="fragment-index">DISCOVERY / 02</span><div className="fragment-hand">What if<br/>we looked<br/><i>again?</i></div><span className="fragment-foot">Curiosity is a useful design tool.</span></article>
          <article className="fragment fragment-note world-discovery"><span className="fragment-index">DISCOVERY / 03</span><p>I like ideas that arrive unexpectedly, stay a little longer, and make you see something familiar differently.</p><span className="fragment-foot">IMAGINATION → EXPRESSION → CONNECTION</span></article>
        </div>
        <div className="world-scene-exit"><span>THE PATH CONTINUES</span><span>UP AHEAD — THINGS I'VE MADE</span><span className="world-exit-mark">↘</span></div>
      </section>

      <section id="work" className="mind-work">
        <div className="mind-section-head"><Label>02 / SELECTED WORK</Label><p>Real problems. Connected systems. Thoughtful outcomes.</p></div>
        <div className="mind-work-intro"><h2>Ideas are good.<br/><i>Making them work</i><br/>is better.</h2><p>My work sits where product thinking meets visual clarity — designing experiences for complex workflows, enterprise platforms and the people who rely on them.</p></div>
        <div className="mind-projects">{featured.map((project,index)=><article key={project.id} className={`mind-project mind-project-${index+1}`}>
          <button className="mind-project-visual" onClick={()=>setSelectedProject(project)} aria-label={`Open ${project.title}`}><span className="visual-index">0{index+1} — SELECTED CASE</span><span className={`visual-symbol visual-symbol-${index+1}`}>{index===0?'P':index===1?'↗':'T'}</span><span className="visual-coordinate">RL / 2026</span></button>
          <div className="mind-project-info"><div><Label>{project.category || 'PRODUCT DESIGN'} / {project.year || '2026'}</Label><h3>{project.title}</h3><p>{project.tagline || project.summary}</p></div><button onClick={()=>setSelectedProject(project)} aria-label={`Read ${project.title}`}>Explore the thinking <ArrowUpRight size={19}/></button></div>
        </article>)}</div>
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