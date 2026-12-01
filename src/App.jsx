import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Check, Copy, Download, Menu, X } from 'lucide-react';
import { PORTFOLIO_INFO, FEATURED_PROJECTS, ARCHIVE_PROJECTS, ABOUT_DATA } from './data/portfolioData';
import ResumeModal from './components/ResumeModal';

const ease = [0.22, 1, 0.36, 1];

function Eyebrow({ children, dark = false }) {
  return <p className={`eyebrow ${dark ? 'eyebrow-dark' : ''}`}>{children}</p>;
}

function ProjectArtwork({ index }) {
  const themes = [
    { name: 'SYSTEM / 01', mark: 'PIS', shape: 'artwork-orbit' },
    { name: 'OPERATIONS / 02', mark: 'TAC', shape: 'artwork-gate' },
    { name: 'INTELLIGENCE / 03', mark: 'TIP', shape: 'artwork-grid' },
  ];
  const item = themes[index % themes.length];
  return (
    <div className={`project-artwork ${item.shape}`} aria-hidden="true">
      <div className="artwork-top"><span>{item.name}</span><span>RL — 26</span></div>
      <div className="artwork-center">
        {index === 0 && <><span className="orbit orbit-one"/><span className="orbit orbit-two"/><span className="orbit-core">P</span><span className="orbit-node node-one"/><span className="orbit-node node-two"/><span className="orbit-node node-three"/></>}
        {index === 1 && <><span className="gate-line gate-left"/><span className="gate-line gate-right"/><span className="gate-scan"/><span className="gate-code">QR<br/>/ VERIFY</span></>}
        {index === 2 && <><span className="data-panel panel-one"/><span className="data-panel panel-two"/><span className="data-panel panel-three"/><span className="data-line line-one"/><span className="data-line line-two"/></>}
      </div>
      <div className="artwork-bottom"><span>{item.mark}</span><span>THOUGHTFUL BY DESIGN</span></div>
    </div>
  );
}

function SectionLabel({ number, children }) {
  return <div className="section-label"><span>{number}</span><span>{children}</span></div>;
}

function CaseStudyDialog({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = event => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [project, onClose]);

  return <AnimatePresence>{project && <motion.div className="dialog-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <button className="dialog-scrim" aria-label="Close case study" onClick={onClose}/>
    <motion.article className="case-dialog" initial={{ y: 28, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 18, opacity: 0 }} transition={{ duration: .32, ease }}>
      <div className="dialog-bar"><Eyebrow>{project.category || project.type || 'Selected work'}</Eyebrow><button className="icon-button" onClick={onClose} aria-label="Close"><X size={19}/></button></div>
      <div className="dialog-content">
        <div className="dialog-meta">{project.year}{project.role ? `  /  ${project.role}` : ''}{project.duration ? `  /  ${project.duration}` : ''}</div>
        <h2>{project.title}</h2>
        {project.tagline && <p className="dialog-tagline">{project.tagline}</p>}
        <div className="dialog-rule"/>
        <div className="dialog-columns">
          <div><Eyebrow>Context & challenge</Eyebrow><p>{project.challenge || project.description || project.summary}</p></div>
          <div><Eyebrow>Design approach</Eyebrow><p>{project.solution || project.details || project.summary}</p></div>
        </div>
        {project.summary && <div className="dialog-overview"><Eyebrow>Overview</Eyebrow><p>{project.summary}</p></div>}
        {project.features?.length > 0 && <div className="dialog-overview"><Eyebrow>Key focus areas</Eyebrow><ul>{project.features.map(item => <li key={item}><Check size={15}/>{item}</li>)}</ul></div>}
        <p className="dialog-note">A concise project overview. Detailed process, original interface visuals and validated outcomes can be added as each case study is developed.</p>
      </div>
    </motion.article>
  </motion.div>}</AnimatePresence>;
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const email = PORTFOLIO_INFO.email || 'ralfhleo@gmail.com';
  const scrollTo = id => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false); };
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
    catch { window.location.href = `mailto:${email}`; }
  };

  return <div className="portfolio-shell">
    <header className="site-header">
      <div className="header-inner">
        <a href="#top" className="wordmark" aria-label="Ralph Leo, back to top">RL<span>↗</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <button onClick={() => scrollTo('work')}>The work</button>
          <button onClick={() => scrollTo('about')}>A little context</button>
          <button onClick={() => setResumeOpen(true)}>Résumé <ArrowUpRight size={13}/></button>
          <a className="nav-contact" href={`mailto:${email}`}>Say hello <ArrowUpRight size={14}/></a>
        </nav>
        <button className="mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
      </div>
      <AnimatePresence>{menuOpen && <motion.nav className="mobile-nav" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
        <button onClick={() => scrollTo('work')}>The work</button><button onClick={() => scrollTo('about')}>A little context</button><button onClick={() => { setResumeOpen(true); setMenuOpen(false); }}>Résumé</button><a href={`mailto:${email}`}>Say hello</a>
      </motion.nav>}</AnimatePresence>
    </header>

    <main>
      <section id="top" className="hero-section">
        <div className="hero-inner">
          <motion.div className="hero-copy" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, ease }}>
            <Eyebrow>Well, this is a little different.</Eyebrow>
            <h1>Not quite<br/><em>the usual.</em></h1>
            <div className="hero-lower">
              <p>There's a person behind this. I'm <strong>Ralph Leo</strong> — a product designer who likes making complicated things feel surprisingly simple.</p>
              <div className="hero-actions"><button className="text-link" onClick={() => scrollTo('work')}>Curious? Have a look <ArrowDownRight size={17}/></button><button className="quiet-link" onClick={() => setResumeOpen(true)}>Or go straight to my résumé <ArrowUpRight size={15}/></button></div>
            </div>
          </motion.div>
          <motion.div className="hero-signature" initial={{ opacity: 0, scale: .94, rotate: 4 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, delay: .12, ease }} aria-label="Abstract editorial composition">
            <span className="hero-orbit hero-orbit-one"/><span className="hero-orbit hero-orbit-two"/><span className="hero-shape hero-shape-one"/><span className="hero-shape hero-shape-two"/><span className="hero-shape hero-shape-three"/>
            <span className="hero-art-note">A STUDY IN<br/>MAKING SENSE</span><span className="hero-art-index">01—26</span>
          </motion.div>
        </div>
        <div className="hero-foot"><span>PRODUCT DESIGNER&nbsp; / &nbsp;9+ YEARS</span><span>THERE'S MORE BELOW <span className="scroll-line"/></span></div>
      </section>

      <section id="work" className="work-section section-wrap">
        <div className="section-intro">
          <SectionLabel number="01">THE WORK, OF COURSE</SectionLabel>
          <div className="section-intro-copy"><h2>So, what have<br/><em>you been making?</em></h2><p>A selection of product and systems work shaped around real workflows, connected experiences and thoughtful decisions.</p></div>
        </div>
        <div className="projects-list">
          {FEATURED_PROJECTS.slice(0, 3).map((project, index) => <motion.article className={`project-row project-row-${index + 1}`} key={project.id} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .55, ease }}>
            <button className="project-art-button" onClick={() => setSelectedProject(project)} aria-label={`Explore ${project.title}`}><ProjectArtwork index={index}/></button>
            <div className="project-info">
              <div className="project-meta"><span>0{index + 1} / {project.category?.split('·')[0]?.trim() || 'PRODUCT DESIGN'}</span><span>{project.year}</span></div>
              <h3>{project.title}</h3>
              <p>{project.tagline || project.summary}</p>
              <button className="project-open" onClick={() => setSelectedProject(project)}>Take a closer look <ArrowUpRight size={16}/></button>
            </div>
          </motion.article>)}
        </div>
      </section>

      <section id="about" className="about-section">
        <div className="section-wrap">
          <SectionLabel number="02">A LITTLE CONTEXT</SectionLabel>
          <div className="about-main">
            <h2>What makes<br/>things <em>click?</em></h2>
            <div className="about-copy"><p>{ABOUT_DATA?.statement?.split('\n\n')[0] || PORTFOLIO_INFO.bio}</p><p>{ABOUT_DATA?.statement?.split('\n\n')[1] || 'I connect user needs with business priorities through thoughtful product design.'}</p><button className="text-link" onClick={() => setResumeOpen(true)}>A little more about my experience <ArrowUpRight size={16}/></button></div>
          </div>
          <div className="principles">
            {(ABOUT_DATA?.pillars || []).slice(0, 3).map((item, index) => <article key={item.step}><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.description}</p></article>)}
          </div>
        </div>
      </section>

      <section className="leadership-section">
        <div className="section-wrap leadership-inner">
          <div><SectionLabel number="03">THE PEOPLE PART</SectionLabel><h2>Good work<br/>doesn't happen<br/><em>alone.</em></h2></div>
          <div className="leadership-copy"><p>I enjoy helping people find clarity in the work — from shaping a direction and making space for good ideas to mentoring designers and bringing teams together.</p><div className="leadership-facts"><div><strong>5–6</strong><span>Designers mentored</span></div><div><strong>15+</strong><span>Connected product tools</span></div><div><strong>9+</strong><span>Years of experience</span></div></div></div>
        </div>
      </section>

      <section className="archive-section section-wrap">
        <div className="archive-heading"><SectionLabel number="04">A FEW MORE THINGS</SectionLabel><p>Different contexts. The same curiosity.</p></div>
        <div className="archive-list">{ARCHIVE_PROJECTS.slice(0, 5).map((item, index) => <button key={item.id} className="archive-item" onClick={() => setSelectedProject(item)}><span className="archive-number">0{index + 1}</span><span className="archive-title">{item.title}</span><span className="archive-type">{item.type || item.tags?.[0] || 'Selected project'}</span><ArrowUpRight size={17}/></button>)}</div>
      </section>

      <footer className="site-footer">
        <div className="section-wrap">
          <SectionLabel number="05">ONE LAST THING</SectionLabel>
          <div className="footer-main"><h2>Well, shall we<br/><em>make something?</em></h2><a href={`mailto:${email}`} className="footer-email">Let's talk <ArrowUpRight size={19}/></a></div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} Ralph Leo</span><span>Chennai, India</span><div><button onClick={() => setResumeOpen(true)}><Download size={14}/> Résumé</button><a href={PORTFOLIO_INFO.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13}/></a><button onClick={copyEmail}>{copied ? <Check size={14}/> : <Copy size={14}/>} {copied ? 'Copied' : 'Copy email'}</button></div></div>
        </div>
      </footer>
    </main>
    <CaseStudyDialog project={selectedProject} onClose={() => setSelectedProject(null)}/>
    <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)}/>
  </div>;
}
