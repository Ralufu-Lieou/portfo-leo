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
        {project.pilotNote && <div className="dialog-overview"><p className="eyebrow">Pilot context</p><p>{project.pilotNote}</p></div>}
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

function SharedWorldBackdrop() {
  return <div className="shared-world-backdrop" aria-hidden="true">
    <picture>
      <source media="(max-width: 760px)" srcSet="/images/ralph-leo-landscape-responsive.webp" />
      <img
        src="/images/ralph-leo-landscape-desktop-4k.webp"
        alt=""
        draggable="false"
        fetchPriority="high"
        decoding="async"
      />
    </picture>
  </div>;
}

function IntroScreen() {
  return <section className="entry-screen">
    <div className="entry-paper"/>
    <div className="entry-content"><motion.div initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.9,delay:.2,ease}}>
      <h1 className="entry-wordmark-heading"><img className="entry-wordmark" src="/images/ralph-leo-wordmark.svg" alt="Ralph Leo" /></h1>
      <p>PRODUCT DESIGNER</p>
      <button className="entry-scroll-prompt" type="button" onClick={()=>{const target=document.querySelector(".journey-stage");if(target){gsap.to(window,{duration:1.2,ease:"power3.inOut",scrollTo:{y:target,autoKill:true}});}}} aria-label="Scroll to explore">
        <span className="scroll-mouse" aria-hidden="true"><i/></span>
        <span className="scroll-prompt-copy">SCROLL TO EXPLORE</span>
      </button>
    </motion.div></div>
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
  const [selectedProject,setSelectedProject]=useState(null), [resumeOpen,setResumeOpen]=useState(false), [menuOpen,setMenuOpen]=useState(false), [copied,setCopied]=useState(false), [entering,setEntering]=useState(false), [hasEntered,setHasEntered]=useState(true);

  useEffect(()=>{
    const header=siteRef.current?.querySelector(".portal-header");
    if(!header) return;
    const updateHeader=()=>{header.classList.toggle("is-scrolled",window.scrollY>36);header.classList.toggle("is-before-landing",window.scrollY<window.innerHeight*.62);};
    updateHeader();
    window.addEventListener("scroll",updateHeader,{passive:true});
    return ()=>window.removeEventListener("scroll",updateHeader);
  },[]);

  // GSAP owns the portfolio motion system. Each chapter reveals as one
  // continuous narrative, and all animations are reverted when returning home.
  useEffect(()=>{
    const root=siteRef.current;
    if(!root || !hasEntered || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cleanups=[];
    const ctx=gsap.context(()=>{
      // Pin a full-viewport stage. The timeline uses non-overlapping chapters
      // so no narrative layer can leak into the next one.
      const journey=root.querySelector(".journey-stage");
      // Begin the camera move on the very first scroll, while the opening
      // identity is still on screen. The pinned chapter then continues that move.
      const artwork=document.querySelector(".shared-world-backdrop img");
      // The opening screen sits before .mind-site in the DOM, so it must
      // be queried from document (not root). This is the first-scroll camera move.
      const opening=document.querySelector(".entry-screen");
      if(artwork && opening){
        gsap.set(artwork,{scale:1.035,transformOrigin:"72% 57%"});
        // One camera move spans the opening and pinned story. A single
        // ScrollTrigger avoids competing scale tweens on the same fixed image.
        const journeyTrack=root.querySelector(".journey-track");
        if(journeyTrack){
          gsap.to(artwork,{
            scale:1.72,
            ease:"none",
            scrollTrigger:{
              trigger:opening,
              endTrigger:journeyTrack,
              start:"top top",
              end:"bottom bottom",
              scrub:0.35,
              invalidateOnRefresh:true
            }
          });
        }
        const openingCopy=opening.querySelector(".entry-content > div");
        if(openingCopy){
          // The opening identity fades away as the next scene reveals.
          gsap.set(openingCopy,{autoAlpha:1,y:0,scale:1});
          gsap.to(openingCopy,{
            y:-28,
            autoAlpha:0,
            scale:.94,
            ease:"none",
            scrollTrigger:{
              trigger:opening,
              start:"top 75%",
              end:"bottom top",
              scrub:0.45,
              invalidateOnRefresh:true
            }
          });
        }
      }

      if(journey){
        const artwork=document.querySelector(".shared-world-backdrop img");
        const intro=journey.querySelector(".journey-copy-intro");
        const thoughts=journey.querySelector(".journey-copy-thoughts");
        const pillars=journey.querySelector(".journey-copy-pillars");
        const progress=journey.querySelector(".journey-progress span");
        gsap.set(intro,{
          autoAlpha:0,y:0,scale:1,filter:"blur(0px)",
          clipPath:"circle(0% at 50% 50%)",transformOrigin:"50% 50%"
        });
        gsap.set([thoughts,pillars],{autoAlpha:0,y:0,scale:.97,filter:"blur(12px)",transformOrigin:"50% 50%"});
        gsap.set(progress,{scaleX:0,transformOrigin:"left center"});
        const isMobileJourney=window.matchMedia("(max-width:760px)").matches;
        if(isMobileJourney){
          // Mobile uses natural document scrolling and three readable story chapters.
          // Avoid a long scrubbed sticky scene, which can trap touch scrolling on phones.
          gsap.set([thoughts,pillars],{autoAlpha:1,y:0,clearProps:"transform"});
          gsap.fromTo(intro,
            {autoAlpha:0,y:0,scale:1,filter:"blur(0px)",clipPath:"circle(0% at 50% 50%)"},
            {autoAlpha:1,y:0,scale:1,filter:"blur(0px)",clipPath:"circle(150% at 50% 50%)",duration:1.25,ease:"power2.out",
              scrollTrigger:{trigger:journey.parentElement,start:"top top",end:"+=35%",scrub:.55,invalidateOnRefresh:true}}
          );
          gsap.set(progress,{autoAlpha:0});
          gsap.to(artwork,{scale:1.58,transformOrigin:"72% 57%",ease:"none",scrollTrigger:{trigger:journey.parentElement,start:"top top",end:"bottom bottom",scrub:.65,invalidateOnRefresh:true}});
          // Keep the shared landscape present; later sections transition over it.
        }else{
          const journeyTl=gsap.timeline({
            defaults:{ease:"none"},
            scrollTrigger:{
              trigger:journey.parentElement,start:"top top",end:"bottom bottom",
              scrub:0.65,anticipatePin:1,invalidateOnRefresh:true,refreshPriority:2
            }
          });
          const pillarCards=pillars.querySelectorAll(".journey-pillar-grid article");
          const thoughtHeading=thoughts.querySelector("h2");
          const thoughtBody=thoughts.querySelector("p");
          gsap.set(pillarCards,{autoAlpha:0,y:34,filter:"blur(8px)"});
          journeyTl.to(progress,{scaleX:1,duration:1.0},0)
            // Reveal the first hero copy from its centre; it never translates upward.
            .fromTo(intro,
              {autoAlpha:0,y:0,scale:1,filter:"blur(9px)",clipPath:"circle(0% at 50% 50%)"},
              {autoAlpha:1,y:0,scale:1,filter:"blur(0px)",clipPath:"circle(150% at 50% 50%)",duration:.42,ease:"power2.out"},
              0
            )
            // Finish the hero dissolve before the next chapter begins.
             .to(intro,{autoAlpha:0,y:0,filter:"blur(0px)",duration:.16,ease:"power2.inOut"},.48)
            // The next chapter starts only after the hero has fully cleared.
            .fromTo(thoughts,
              {autoAlpha:0,y:0,scale:.985,filter:"blur(0px)"},
              {autoAlpha:1,y:0,scale:1,filter:"blur(0px)",duration:.38,ease:"power2.out"},
              .64
            )
            // Let the thought heading breathe, then resolve the three cards in sequence.
            .to(thoughtHeading,{y:-18,scale:.94,transformOrigin:"left center",duration:.20,ease:"power2.inOut"},1.00)
            .to(thoughtBody,{autoAlpha:0,y:0,filter:"blur(0px)",duration:.16,ease:"power2.inOut"},1.12)
            .fromTo(pillars,
              {autoAlpha:0,y:0,scale:.985,filter:"blur(0px)"},
              {autoAlpha:1,y:0,scale:1,filter:"blur(0px)",duration:.34,ease:"power2.out"},
              1.14
            )
            .to(pillarCards,{autoAlpha:1,y:0,filter:"blur(0px)",stagger:.06,duration:.3,ease:"power2.out"},1.18)
            // Keep the final thought scene present until the sticky chapter naturally
            // releases into Selected Work. This avoids an empty landscape at the end.
        }
      }

      gsap.utils.toArray(root.querySelectorAll(".mind-section-head")).forEach((heading)=>{
        if(heading.closest(".mind-fragments")) return;
        gsap.from(heading,{y:28,autoAlpha:0,duration:.78,ease:"power3.out",scrollTrigger:{trigger:heading,start:"top 84%",once:true}});
      });

      gsap.from(root.querySelectorAll(".mind-work-intro > *"),{y:38,autoAlpha:0,duration:.85,ease:"power3.out",stagger:.12,scrollTrigger:{trigger:".mind-work-intro",start:"top 82%",once:true}});
      gsap.utils.toArray(root.querySelectorAll(".mind-project")).forEach((project)=>{gsap.from(project,{y:42,autoAlpha:0,duration:.85,ease:"power3.out",scrollTrigger:{trigger:project,start:"top 82%",once:true}});});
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
      setMenuOpen(false);
      if(window.lenis){
        window.lenis.scrollTo(target,{duration:1.15,lock:true});
      }else{
        gsap.killTweensOf(window);
        gsap.to(window,{duration:1.05,ease:"power3.inOut",scrollTo:{y:target,offsetY:0,autoKill:true}});
      }
    }else{
      setMenuOpen(false);
    }
  };
  const enterExperience=()=>{if(entering)return;window.scrollTo(0,0);setEntering(true);window.setTimeout(()=>{setHasEntered(true);setEntering(false);requestAnimationFrame(()=>{ScrollTrigger.refresh();window.scrollTo(0,0);});},850);};
  const returnToIntro=()=>{setMenuOpen(false);if(window.lenis){window.lenis.scrollTo(0,{immediate:true});}else{gsap.killTweensOf(window);gsap.to(window,{duration:.9,ease:"power3.inOut",scrollTo:{y:0,autoKill:true}});}};
  const copyEmail=async()=>{try{await navigator.clipboard.writeText(email);setCopied(true);window.setTimeout(()=>setCopied(false),1800);}catch{window.location.href=`mailto:${email}`;}};
  const featured=FEATURED_PROJECTS.slice(0,3);
  return <>
  <SharedWorldBackdrop />
  <IntroScreen />
  <div className="mind-site" ref={siteRef}>
    <header className="portal-header"><a href="#top" className="portal-brand" aria-label="Return to intro" onClick={event=>{event.preventDefault();returnToIntro();}}><img src="/images/ralph-leo-wordmark.svg" alt="Ralph Leo" /></a><nav className={menuOpen?"portal-nav is-open":"portal-nav"} aria-label="Main navigation"><button onClick={()=>scrollTo("work")}>Works</button><button onClick={()=>scrollTo("about")}>About</button><button className="portal-resume" onClick={()=>setResumeOpen(true)}>Resume <ArrowUpRight size={14}/></button></nav><button className="portal-menu" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen?<X/>:<Menu/>}</button></header>
    <main id="top">
      <div className="journey-track">
      <section id="journey" className="journey-stage" aria-label="A continuous journey through Ralph Leo’s world">
        <div className="journey-artwork" aria-hidden="true"><div className="journey-artwork-shade"/></div>
        <div className="journey-progress" aria-hidden="true"><span/></div>
        <div className="journey-copy journey-copy-intro">
          <div className="beyond-identity">RALPH LEO <span>/</span> PRODUCT DESIGNER <span>/</span> 9+ YEARS</div>
          <h1>What’s beyond<br/><em>my world?</em></h1>
          <p>Product Designer shaping complex problems into intuitive, meaningful digital experiences.</p>


        </div>
        <div className="journey-copy journey-copy-thoughts" style={{opacity:0,visibility:"hidden"}}>
          <h2>A world of <i>thoughts.</i></h2>
          <p>I look a little closer, ask better questions and connect what others might see as separate. That is where meaningful ideas begin.</p>
        </div>
        <div className="journey-copy journey-copy-pillars" style={{opacity:0,visibility:"hidden"}}>
          <div className="journey-pillar-grid">
            <article><h3>Look closer.</h3><p>Understand people, context and the small details that reveal what is really happening.</p></article>
            <article><h3>Challenge the obvious.</h3><p>Unpack assumptions, frame the right problem and explore what could work better.</p></article>
            <article><h3>Find the pattern.</h3><p>Bring user needs, business goals and connected workflows into one clearer experience.</p></article>
          </div>
          <span className="journey-side-note">THE THINKING BECOMES REAL — SELECTED WORK AHEAD</span>
        </div>
      </section>
      </div>

      <section id="work" className="mind-work">
        <div className="mind-work-intro"><h2>Ideas are good.<br/><i>Making them work</i><br/>is better.</h2><p>My work sits where product thinking meets visual clarity — designing experiences for complex workflows, enterprise platforms and the people who rely on them.</p></div>
        <div className="mind-projects">{featured.map((project,index)=><article key={project.id} className={`mind-project mind-project-${index+1}`}>
          <button className={`mind-project-visual project-preview project-preview-${index+1}`} onClick={()=>setSelectedProject(project)} aria-label={`Open ${project.title}`}>
            <span className="visual-index">0{index+1} — SELECTED CASE</span>
            {index===0&&<div className="preview-window tac-preview" aria-hidden="true">
              <div className="preview-topbar"><b>CONA <i>/ TRANSPORT ACCESS</i></b><span>FACILITY GATE · LIVE VIEW</span><em>● SYSTEM READY</em></div>
              <div className="tac-layout"><div className="tac-sidebar"><b>OVERVIEW</b><span>Gate activity</span><span>Vehicle queue</span><span>Load records</span><span>Administration</span></div>
                <div className="tac-main"><div className="preview-heading"><div><small>OPERATIONS / GATE 01</small><strong>Vehicle movement</strong></div><span>Today <b>⌄</b></span></div>
                  <div className="tac-stats"><div><small>INBOUND</small><b>Vehicle queue</b><i>Awaiting verification</i></div><div><small>VERIFICATION</small><b>QR scan</b><i>Driver check-in</i></div><div><small>GATE STATUS</small><b>Operational</b><i>Live activity</i></div></div>
                  <div className="tac-table"><div className="tac-table-head"><span>VEHICLE / LOAD</span><span>WORKFLOW</span><span>STATUS</span></div><div><b>Truck · Continuous</b><span>Entry check</span><i>Pending</i></div><div><b>Truck · Relay</b><span>QR verification</span><i className="approved">Verified</i></div><div><b>Shuttle vehicle</b><span>Exit check</span><i>In progress</i></div></div>
                </div>
                <div className="tac-qr"><small>DRIVER CHECK-IN</small><div className="qr-art"><span>▦</span></div><b>Scan to verify</b><i>QR-based gate access</i></div>
              </div>
            </div>}
            {index===1&&<div className="preview-window tip-preview" aria-hidden="true">
              <div className="preview-topbar"><b>TRADE INTELLIGENCE <i>/ PLATFORM</i></b><span>POLICY INTELLIGENCE SUITE</span><em>RL / WORKSPACE</em></div>
              <div className="tip-layout"><div className="tip-sidebar"><b>WORKSPACE</b><span className="active">Overview</span><span>Trade measures</span><span>Country profiles</span><span>Policy updates</span><span>Saved research</span></div>
                <div className="tip-main"><div className="preview-heading"><div><small>INTELLIGENCE / OVERVIEW</small><strong>Explore trade information</strong></div><span>⌕ Search</span></div>
                  <div className="tip-filters"><span>Region <b>All regions⌄</b></span><span>Measure type <b>All types⌄</b></span><span>Period <b>Latest⌄</b></span></div>
                  <div className="tip-panels"><div className="tip-map"><small>GLOBAL TRADE LANDSCAPE</small><div className="map-lines"><i/><i/><i/><i/><b>◎</b></div><span>Country and measure relationships</span></div><div className="tip-insights"><small>RESEARCH SNAPSHOT</small><strong>Policy signals</strong><div><i/><span>Trade measures</span></div><div><i/><span>Regulatory updates</span></div><div><i/><span>Country intelligence</span></div></div></div>
                  <div className="tip-list"><b>RECENT INTELLIGENCE</b><span>Measure overview <i>Explore →</i></span><span>Country profile <i>Explore →</i></span></div>
                </div>
              </div>
            </div>}
            {index===2&&<div className="preview-window qc-preview" aria-hidden="true">
              <div className="preview-topbar"><b>BRAND QC <i>/ REVIEW WORKSPACE</i></b><span>INTERNAL QUALITY REVIEW</span><em>WESTERN UNION</em></div>
              <div className="qc-layout"><div className="qc-sidebar"><small>REVIEW</small><b>Asset inspection</b><span>Brand library</span><span>Review history</span><span>Issue log</span><div className="qc-brand-mark">WU<span>Western Union</span></div></div>
                <div className="qc-main"><div className="preview-heading"><div><small>WESTERN UNION / EMAILER</small><strong>Creative quality review</strong></div><span className="qc-status">IN REVIEW</span></div>
                  <div className="qc-body"><div className="qc-artboard"><div className="qc-art-head">MOVE MONEY<br/><i>WITH CONFIDENCE.</i></div><div className="qc-art-shape"/><div className="qc-art-cta">SEND NOW ↗</div><small>EMAIL CAMPAIGN / 01</small></div>
                    <div className="qc-checks"><small>QUALITY CHECKS</small><div><b className="check-dot">✓</b><span>Brand consistency</span><em>Reviewed</em></div><div><b className="check-dot">✓</b><span>Content quality</span><em>Reviewed</em></div><div><b className="issue-dot">!</b><span>Accessibility</span><em className="needs-review">Review</em></div><div className="qc-issue"><small>ISSUE FOUND</small><b>Contrast needs attention</b><p>Check text visibility against the background.</p></div></div>
                  </div>
                </div>
              </div>
            </div>}
            <span className="visual-coordinate">ILLUSTRATIVE UI PREVIEW</span>
          </button>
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
        <div className="human-right"><p className="human-lead">I’m reserved until I’m not. Imaginative by instinct. Playful with ideas. Serious about making things matter.</p><p>Outside product design, I’m drawn to typography, handwritten words, poetry and music. I enjoy singing, bringing people together and mentoring designers. Different ways of expressing ideas, all driven by the same curiosity.</p><div className="human-stats"><div><strong>9+</strong><span>Years in design</span></div><div><strong>5–6</strong><span>Designers mentored</span></div><div><strong>10+</strong><span>Projects across my practice</span></div></div><button onClick={()=>setResumeOpen(true)}>The professional chapter <ArrowUpRight size={18}/></button></div>
      </section>

      <section className="mind-archive"><div className="mind-section-head"><Label>05 / OTHER CURIOSITIES</Label><p>Different briefs. Different worlds. Same instinct to explore.</p></div><div className="mind-archive-list">{ARCHIVE_PROJECTS.slice(0,6).map((item,index)=><button key={item.id} onClick={()=>setSelectedProject(item)}><span>0{index+1}</span><strong>{item.title}</strong><small>{item.type || item.tags?.[0] || 'Creative work'}</small><ArrowUpRight size={17}/></button>)}</div></section>

      <footer className="mind-footer"><Label>06 / THE NEXT THOUGHT</Label><p className="footer-whisper">Something on your mind?</p><a className="footer-big" href={`mailto:${email}`}>Let's make<br/><i>it mean something.</i><ArrowUpRight size={40}/></a><div className="mind-footer-bottom"><span>© {new Date().getFullYear()} RALPH LEO</span><span>CHENNAI, INDIA</span><div><button onClick={()=>setResumeOpen(true)}><Download size={14}/> RÉSUMÉ</button><a href={PORTFOLIO_INFO.linkedin} target="_blank" rel="noreferrer">LINKEDIN ↗</a><button onClick={copyEmail}>{copied?'COPIED ✓':'COPY EMAIL ↗'}</button></div></div></footer>
    </main>
    <CaseStudyDialog project={selectedProject} onClose={()=>setSelectedProject(null)}/><ResumeModal isOpen={resumeOpen} onClose={()=>setResumeOpen(false)}/>
  </div>
  </>;
}