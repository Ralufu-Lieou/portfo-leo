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
        <filter id="dryBrush" x="-15%" y="-15%" width="130%" height="130%">
          <feTurbulence type="fractalNoise" baseFrequency=".018 .055" numOctaves="2" seed="17" result="grain"/>
          <feDisplacementMap in="SourceGraphic" in2="grain" scale="13" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="paperGrain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="3" seed="8"/>
          <feColorMatrix type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="table" tableValues="0 .13"/></feComponentTransfer>
        </filter>
        <clipPath id="topBrushClip"><path d="M-90 250 C-15 55 58 -72 180 -130 C275 -175 376 -154 495 -122 C391 -71 334 -5 277 78 C204 180 140 283 61 370 L-90 380Z"/></clipPath>
        <clipPath id="bottomBrushClip"><path d="M960 930 C1090 805 1212 718 1358 665 C1450 630 1568 612 1700 588 L1710 760 C1550 766 1434 805 1335 861 C1220 925 1115 982 1000 1010Z"/></clipPath>
      </defs>
      <g className="entry-back-brush">
        <g clipPath="url(#topBrushClip)" filter="url(#dryBrush)">
          <path d="M-100 300 C-5 62 82 -85 198 -126 C300 -160 397 -145 500 -116" fill="none" stroke="#0b5d54" strokeWidth="132" strokeLinecap="butt"/>
          <path d="M-80 280 C15 70 102 -65 213 -108 C305 -145 387 -130 470 -112" fill="none" stroke="#287f73" strokeWidth="66" opacity=".85"/>
          <path d="M-75 245 C15 50 116 -70 220 -95 C300 -120 365 -115 430 -103" fill="none" stroke="#55a095" strokeWidth="13" opacity=".78"/>
          <path d="M-60 340 C38 140 100 20 190 -70 M5 350 C90 160 155 40 250 -45 M75 360 C145 190 212 78 300 -10 M150 350 C218 205 280 100 360 25 M220 320 C282 195 340 112 415 48" fill="none" stroke="#d0e2d6" strokeWidth="4" strokeDasharray="38 13 8 17" opacity=".82"/>
          <path d="M-30 285 C70 65 170 -60 285 -112 M55 300 C135 90 230 -35 340 -90 M145 305 C220 115 300 5 405 -65" fill="none" stroke="#073d39" strokeWidth="7" strokeDasharray="72 11 24 19" opacity=".8"/>
        </g>
        <g clipPath="url(#bottomBrushClip)" filter="url(#dryBrush)">
          <path d="M950 940 C1110 790 1220 700 1370 650 C1490 610 1600 600 1720 590" fill="none" stroke="#0c6259" strokeWidth="140"/>
          <path d="M960 925 C1125 790 1245 715 1385 675 C1500 642 1610 630 1715 620" fill="none" stroke="#287f73" strokeWidth="72" opacity=".9"/>
          <path d="M1000 940 C1150 825 1270 750 1410 710 C1530 675 1630 665 1720 655" fill="none" stroke="#70a99c" strokeWidth="14" opacity=".85"/>
          <path d="M1010 930 C1140 820 1260 745 1390 700 M1080 940 C1200 840 1310 775 1440 730 M1160 950 C1280 855 1385 800 1515 760 M1260 950 C1370 875 1470 825 1580 790" fill="none" stroke="#e8e3d2" strokeWidth="5" strokeDasharray="44 15 9 17" opacity=".86"/>
          <path d="M980 900 C1110 780 1230 710 1370 670 M1050 915 C1180 805 1300 735 1440 695 M1150 930 C1270 835 1390 770 1520 735" fill="none" stroke="#073d39" strokeWidth="8" strokeDasharray="68 14 20 22" opacity=".8"/>
        </g>
      </g>
      <g className="entry-horizon" filter="url(#dryBrush)"><path d="M-50 650 L80 520 210 585 340 485 470 570 610 500 760 600 910 520 1060 615 1200 540 1390 640 1650 540 V900 H-50Z" fill="url(#entryMountain)" opacity=".72"/><path d="M-80 720 L150 590 300 655 490 555 660 670 840 570 1030 680 1240 575 1450 690 1690 600 V900 H-80Z" fill="#7ea9a0" opacity=".55"/><path d="M-20 650 C110 555 205 590 330 525 S550 535 650 605 S870 610 1000 580 S1240 600 1390 630 S1540 620 1660 570" fill="none" stroke="#e6eee0" strokeWidth="8" strokeDasharray="55 24 11 18" opacity=".55"/><path d="M40 710 C180 625 270 670 390 615 S620 650 760 700 S990 665 1130 630 S1390 680 1580 630" fill="none" stroke="#3c8278" strokeWidth="6" strokeDasharray="38 19 8 16" opacity=".38"/></g>
      <g className="entry-sun-wrap"><circle cx="390" cy="435" r="198" fill="#f47b24" opacity=".2" filter="url(#entryGlow)"/><circle cx="390" cy="435" r="190" fill="url(#entrySun)"/><circle cx="390" cy="435" r="183" fill="none" stroke="#ffd08b" strokeWidth="2" opacity=".28"/></g>
      <g className="entry-ground"><path d="M-70 730 C130 650 300 680 480 735 C650 785 800 770 960 720 C1130 665 1310 670 1680 740 V930 H-70Z" fill="#e4e1d0"/><path d="M-80 760 C100 680 250 710 420 755 C610 810 790 790 960 745 C1160 690 1360 705 1680 770" fill="none" stroke="#1a7167" strokeWidth="80" opacity=".92"/><path d="M-70 760 C130 700 265 735 425 772 C620 818 790 795 980 755 C1170 715 1390 720 1670 780" fill="none" stroke="#d4e1d4" strokeWidth="24" opacity=".95"/></g>
      <g className="entry-cliff"><path d="M-40 700 C70 650 145 635 250 660 C330 680 390 680 500 730 L650 850 H-40Z" fill="url(#entryRock)"/><path d="M-20 698 C90 654 170 652 255 677 C340 705 390 700 500 746" fill="none" stroke="#b96b31" strokeWidth="5" opacity=".65"/><path d="M30 750 L170 690 270 730 365 710 500 790" fill="none" stroke="#4c8171" strokeWidth="8" opacity=".5"/></g>
      <g className="entry-tree"><path d="M110 700 C130 615 100 570 122 515 C135 475 122 438 140 395 M130 550 C90 505 75 470 45 445 M126 525 C170 485 190 455 220 430 M132 475 C110 440 95 415 92 380 M150 485 C180 450 215 435 250 420 M122 570 C65 540 35 500 8 470 M140 520 C205 500 255 475 292 450" fill="none" stroke="#102e28" strokeWidth="11" strokeLinecap="round"/><path d="M-12 435 C-5 365 65 345 115 365 C145 300 220 325 230 365 C300 335 350 390 320 440 C360 485 300 520 250 492 C205 535 145 505 130 485 C65 525 5 495 -12 435Z" fill="#153c2e" filter="url(#dryBrush)"/><g fill="#d78a2f" opacity=".95"><circle cx="28" cy="392" r="7"/><circle cx="70" cy="365" r="6"/><circle cx="112" cy="386" r="7"/><circle cx="165" cy="355" r="6"/><circle cx="210" cy="390" r="7"/><circle cx="266" cy="410" r="6"/><circle cx="300" cy="445" r="5"/><circle cx="75" cy="455" r="6"/><circle cx="180" cy="465" r="7"/><circle cx="48" cy="475" r="5"/><circle cx="238" cy="370" r="5"/></g><g fill="#2b6a4e"><circle cx="45" cy="420" r="25"/><circle cx="105" cy="405" r="29"/><circle cx="170" cy="415" r="31"/><circle cx="245" cy="430" r="26"/><circle cx="290" cy="465" r="21"/></g><g fill="none" stroke="#c6d3b7" strokeWidth="2" strokeDasharray="2 8" opacity=".35"><path d="M-5 410 Q55 340 110 365 T225 365 T325 430"/><path d="M5 465 Q90 515 150 480 T290 475"/></g></g>
      <g className="entry-birds" fill="#123d36"><path d="M555 190 q18 -17 35 0 q-17 -8 -35 0Z"/><path d="M620 205 q14 -14 28 0 q-14 -7 -28 0Z"/><path d="M680 172 q16 -16 32 0 q-16 -7 -32 0Z"/></g>
      <g className="entry-person" fill="#092b27"><circle cx="438" cy="652" r="12"/><path d="M429 666 Q440 655 451 669 L456 704 L429 704Z"/><path d="M432 700 L420 735 L431 738 L445 708 L456 737 L467 735 L452 699Z"/></g><rect width="1600" height="900" filter="url(#paperGrain)" opacity=".25" pointerEvents="none"/>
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
    <main id="top">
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