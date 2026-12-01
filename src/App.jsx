import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Check, Copy, Download, Menu, X } from 'lucide-react';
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

function IntroScreen({ entering, onEnter }) {
  const moveCanvas = event => {
    if (event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', (((event.clientX-rect.left)/rect.width-.5)*2).toFixed(3));
    event.currentTarget.style.setProperty('--my', (((event.clientY-rect.top)/rect.height-.5)*2).toFixed(3));
  };
  const resetCanvas = event => { event.currentTarget.style.setProperty('--mx','0'); event.currentTarget.style.setProperty('--my','0'); };
  return <section className={entering ? 'entry-screen is-entering' : 'entry-screen'} onPointerMove={moveCanvas} onPointerLeave={resetCanvas}>
    <div className="entry-paper"/>
    <svg className="entry-art" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Painterly landscape with a tree, orange sun, distant mountains and teal brushstrokes">
      <defs>
        <linearGradient id="entryMountain" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8bbab0"/><stop offset="1" stopColor="#d7e2d6"/></linearGradient>
        <linearGradient id="entryRock" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#164c45"/><stop offset=".55" stopColor="#0b302c"/><stop offset="1" stopColor="#071f20"/></linearGradient>
        <radialGradient id="entrySun"><stop offset="0" stopColor="#ffb34d"/><stop offset=".78" stopColor="#f47721"/><stop offset="1" stopColor="#e85c19"/></radialGradient>
        <filter id="entryGlow"><feGaussianBlur stdDeviation="24"/></filter>
      </defs>
      <g className="entry-back-brush"><path d="M-100 250 C90 -80 260 -150 420 -110 C300 20 180 135 80 340" fill="none" stroke="#0e6259" strokeWidth="110" strokeLinecap="round" opacity=".92"/><path d="M-80 220 C100 -70 250 -120 390 -95" fill="none" stroke="#2b887b" strokeWidth="22" strokeLinecap="round" opacity=".65"/><path d="M1000 880 C1210 730 1370 690 1700 610" fill="none" stroke="#0d6259" strokeWidth="115" strokeLinecap="round" opacity=".92"/><path d="M1030 870 C1280 740 1450 700 1680 635" fill="none" stroke="#4b9b8d" strokeWidth="17" strokeLinecap="round" opacity=".65"/></g>
      <g className="entry-horizon"><path d="M-50 650 L80 520 210 585 340 485 470 570 610 500 760 600 910 520 1060 615 1200 540 1390 640 1650 540 V900 H-50Z" fill="url(#entryMountain)" opacity=".72"/><path d="M-80 720 L150 590 300 655 490 555 660 670 840 570 1030 680 1240 575 1450 690 1690 600 V900 H-80Z" fill="#7ea9a0" opacity=".55"/></g>
      <g className="entry-sun-wrap"><circle cx="390" cy="435" r="198" fill="#f47b24" opacity=".2" filter="url(#entryGlow)"/><circle cx="390" cy="435" r="190" fill="url(#entrySun)"/><circle cx="390" cy="435" r="183" fill="none" stroke="#ffd08b" strokeWidth="2" opacity=".28"/></g>
      <g className="entry-ground"><path d="M-70 730 C130 650 300 680 480 735 C650 785 800 770 960 720 C1130 665 1310 670 1680 740 V930 H-70Z" fill="#e4e1d0"/><path d="M-80 760 C100 680 250 710 420 755 C610 810 790 790 960 745 C1160 690 1360 705 1680 770" fill="none" stroke="#1a7167" strokeWidth="80" opacity=".92"/><path d="M-70 760 C130 700 265 735 425 772 C620 818 790 795 980 755 C1170 715 1390 720 1670 780" fill="none" stroke="#d4e1d4" strokeWidth="24" opacity=".95"/></g>
      <g className="entry-cliff"><path d="M-40 700 C70 650 145 635 250 660 C330 680 390 680 500 730 L650 850 H-40Z" fill="url(#entryRock)"/><path d="M-20 698 C90 654 170 652 255 677 C340 705 390 700 500 746" fill="none" stroke="#b96b31" strokeWidth="5" opacity=".65"/><path d="M30 750 L170 690 270 730 365 710 500 790" fill="none" stroke="#4c8171" strokeWidth="8" opacity=".5"/></g>
      <g className="entry-tree"><path d="M110 700 C130 615 100 570 122 515 C135 475 122 438 140 395 M130 550 C90 505 75 470 45 445 M126 525 C170 485 190 455 220 430 M132 475 C110 440 95 415 92 380 M150 485 C180 450 215 435 250 420" fill="none" stroke="#102e28" strokeWidth="13" strokeLinecap="round"/><path d="M-10 435 C-5 365 65 345 115 365 C145 300 220 325 230 365 C300 335 350 390 320 440 C360 485 300 520 250 492 C205 535 145 505 130 485 C65 525 5 495 -10 435Z" fill="#153c2e"/><g fill="#d78a2f" opacity=".95"><circle cx="28" cy="392" r="10"/><circle cx="70" cy="365" r="8"/><circle cx="112" cy="386" r="9"/><circle cx="165" cy="355" r="8"/><circle cx="210" cy="390" r="10"/><circle cx="266" cy="410" r="8"/><circle cx="300" cy="445" r="7"/><circle cx="75" cy="455" r="8"/><circle cx="180" cy="465" r="9"/></g><g fill="#2b6a4e"><circle cx="45" cy="420" r="28"/><circle cx="105" cy="405" r="32"/><circle cx="170" cy="415" r="35"/><circle cx="245" cy="430" r="30"/><circle cx="290" cy="465" r="24"/></g></g>
      <g className="entry-birds" fill="#123d36"><path d="M555 190 q18 -17 35 0 q-17 -8 -35 0Z"/><path d="M620 205 q14 -14 28 0 q-14 -7 -28 0Z"/><path d="M680 172 q16 -16 32 0 q-16 -7 -32 0Z"/></g>
      <g className="entry-person" fill="#092b27"><circle cx="438" cy="652" r="12"/><path d="M429 666 Q440 655 451 669 L456 704 L429 704Z"/><path d="M432 700 L420 735 L431 738 L445 708 L456 737 L467 735 L452 699Z"/></g>
    </svg>
    <div className="entry-content"><motion.div initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.9,delay:.2,ease}}><h1>Ralph Leo<span>.</span></h1><p>PRODUCT DESIGNER <i>•</i> PRODUCT SOLUTIONIST</p><button className="entry-cta" onClick={onEnter} disabled={entering}><span>{entering ? 'Entering…' : 'Enter My World'}</span><b><ArrowUpRight size={20}/></b></button></motion.div></div>
    <div className="entry-hint">MOVE AROUND. TAKE A MOMENT.</div><div className="entry-wipe"/>
  </section>;
}

export default function App() {
  const [selectedProject,setSelectedProject]=useState(null), [resumeOpen,setResumeOpen]=useState(false), [menuOpen,setMenuOpen]=useState(false), [copied,setCopied]=useState(false), [entering,setEntering]=useState(false), [hasEntered,setHasEntered]=useState(false);
  const email=PORTFOLIO_INFO.email || 'ralfhleo@gmail.com';
  const scrollTo=id=>{document.getElementById(id)?.scrollIntoView({behavior:'smooth'});setMenuOpen(false);};
  const enterExperience=()=>{if(entering)return;setEntering(true);window.setTimeout(()=>{setHasEntered(true);setEntering(false);window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});},1250);};
  const copyEmail=async()=>{try{await navigator.clipboard.writeText(email);setCopied(true);window.setTimeout(()=>setCopied(false),1800);}catch{window.location.href=`mailto:${email}`;}};
  const featured=FEATURED_PROJECTS.slice(0,3);
  if (!hasEntered) return <IntroScreen entering={entering} onEnter={enterExperience}/>;
  return <div className="mind-site">
    <header className="portal-header"><a href="#top" className="portal-brand">Ralph Leo<span>.</span></a><nav className={menuOpen?'portal-nav is-open':'portal-nav'}><button onClick={()=>scrollTo('work')}>Works</button><button onClick={()=>scrollTo('about')}>Process</button><button onClick={()=>scrollTo('notes')}>Playlab</button><button onClick={()=>scrollTo('about')}>About</button><button onClick={()=>setResumeOpen(true)}>Résumé ↗</button></nav><button className="portal-menu" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen?<X/>:<Menu/>}</button></header>
    <main>
      <section id="top" className={entering?'portal-hero is-entering':'portal-hero'}>
        <div className="portal-grain"/>
        <div className="portal-canopy" aria-hidden="true"><span/><span/><span/><span/></div>
        <div className="portal-copy">
          <p className="portal-kicker"><span/> A DESIGN EXPERIENCE</p>
          <h1>An Experience<br/>Called <em>Ralph.</em></h1>
          <p className="portal-roles">PRODUCT DESIGNER <i>/</i> VISUAL THINKER <i>/</i> WRITER</p>
          <button className="portal-enter" onClick={enterExperience} disabled={entering}><span>{entering?'Entering…':'Walk Through'}</span><b><ArrowUpRight size={19}/></b></button>
          <p className="portal-caption">A curious mind. A world of ideas. Come in.</p>
        </div>
        <div className="portal-world" aria-label="A monumental architectural R forms a glowing doorway">
          <div className="portal-disc"/>
          <div className="portal-letter">
            <div className="portal-r-stem"/>
            <div className="portal-r-bowl"/>
            <div className="portal-r-leg"/>
            <div className="portal-opening">
              <div className="portal-arch arch-one"/><div className="portal-arch arch-two"/><div className="portal-arch arch-three"/>
              <div className="portal-destination"><span className="portal-horizon"/></div>
              <div className="portal-walker"><i/><b/><span/></div>
            </div>
          </div>
          <div className="portal-floor"><span className="portal-light-trail"/></div>
          <span className="portal-orbit orbit-one"/><span className="portal-orbit orbit-two"/>
        </div>
        <div className="portal-side-index"><span className="active"/><i/><i/><i/></div>
        <button className="portal-scroll" onClick={()=>scrollTo('notes')}><span className="scroll-mouse"><i/></span> SCROLL TO EXPLORE <ArrowDownRight size={14}/></button>
        <div className="portal-footnote"><span>01 — THE BEGINNING</span><span>CHENNAI, INDIA&nbsp; · &nbsp;9+ YEARS IN DESIGN</span></div>
        <div className="portal-transition-wash"/>
      </section>
      <section id="notes" className="mind-fragments">
        <div className="mind-section-head"><Label>01 / A FEW FRAGMENTS</Label><p>Some things make more sense when you don't explain them too quickly.</p></div>
        <div className="fragment-grid">
          <article className="fragment fragment-large"><span className="fragment-index">THOUGHT / 01</span><p>Not everything<br/>needs to be<br/><em>obvious.</em></p><span className="fragment-foot">Sometimes the interesting part is what you discover.</span></article>
          <article className="fragment fragment-dark"><span className="fragment-index">OBSERVATION / 02</span><div className="fragment-hand">What if<br/>we looked<br/><i>again?</i></div><span className="fragment-foot">Curiosity is a useful design tool.</span></article>
          <article className="fragment fragment-note"><span className="fragment-index">A NOTE TO SELF / 03</span><p>I like ideas that arrive unexpectedly, stay a little longer, and make you see something familiar differently.</p><span className="fragment-foot">IMAGINATION → EXPRESSION → CONNECTION</span></article>
        </div>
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
  </div>;
}