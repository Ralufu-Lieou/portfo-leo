import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Check, Copy, Download, Menu, X } from 'lucide-react';
import { PORTFOLIO_INFO, FEATURED_PROJECTS, ARCHIVE_PROJECTS, ABOUT_DATA } from './data/portfolioData';
import ResumeModal from './components/ResumeModal';

const ease = [0.22, 1, 0.36, 1];

function Eyebrow({ children, light = false }) {
  return <p className={`text-[11px] uppercase tracking-[.22em] font-semibold ${light ? 'text-emerald-700' : 'text-emerald-400'}`}>{children}</p>;
}

function ProjectVisual({ project, index = 0, compact = false }) {
  const labels = ['Overview', 'Workspace', 'Analytics', 'Activity'];
  return (
    <div className={`project-visual relative overflow-hidden ${compact ? 'aspect-[1.55]' : 'aspect-[1.42]'}`} aria-label={`Conceptual visual placeholder for ${project.title}`}>
      <div className="absolute inset-0 project-visual-grid" />
      <div className="relative h-full p-4 sm:p-6 flex flex-col">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
          <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-emerald-400"/><span className="text-[9px] sm:text-[10px] tracking-[.18em] uppercase text-white/55">Product interface concept</span></div>
          <span className="text-[9px] text-white/35 font-mono">0{index + 1} / PREVIEW</span>
        </div>
        <div className="flex flex-1 min-h-0 gap-3 pt-4">
          <div className="hidden sm:flex w-[23%] flex-col gap-2 border-r border-white/10 pr-3">
            <div className="h-5 w-4/5 rounded bg-white/10 mb-2"/>
            {labels.map((label, i) => <div key={label} className={`rounded-md px-2 py-2 text-[9px] ${i === index % 4 ? 'bg-emerald-400/15 text-emerald-200' : 'text-white/35'}`}>{label}</div>)}
            <div className="mt-auto h-10 rounded-md bg-white/[.04]"/>
          </div>
          <div className="flex-1 flex flex-col gap-3 min-w-0">
            <div className="flex items-center justify-between"><div className="space-y-2 flex-1"><div className="h-2 w-2/5 bg-white/20 rounded"/><div className="h-4 w-3/5 bg-white/80 rounded-sm"/></div><div className="w-8 h-8 rounded-full border border-emerald-300/30 bg-emerald-400/10"/></div>
            <div className="grid grid-cols-3 gap-2">
              {[0,1,2].map(i => <div key={i} className="rounded-lg border border-white/10 bg-white/[.045] p-2"><div className="h-1.5 w-1/2 bg-white/20 rounded mb-2"/><div className="h-4 w-3/4 bg-white/65 rounded-sm"/><div className="h-1 w-full bg-emerald-400/25 rounded mt-2"/></div>)}
            </div>
            <div className="flex-1 rounded-lg border border-white/10 bg-white/[.035] p-3 flex flex-col justify-between">
              <div className="flex justify-between"><div className="h-2 w-1/4 rounded bg-white/25"/><div className="h-2 w-1/6 rounded bg-white/10"/></div>
              <div className="flex items-end gap-2 h-[55%]">
                {[35,58,44,78,52,90,65,100,73,86,57,76].map((v,i)=><div key={i} className="flex-1 rounded-t-sm" style={{height:`${v}%`,background:i===7?'#36d399':'rgba(255,255,255,.16)'}}/>)}
              </div>
              <div className="flex justify-between"><div className="h-1 w-1/5 rounded bg-white/10"/><div className="h-1 w-1/4 rounded bg-white/10"/></div>
            </div>
          </div>
        </div>
        <div className="pt-3 flex items-center justify-between text-[9px] text-white/30"><span>Illustrative layout · Actual project screens to follow</span><span>RL / DESIGN</span></div>
      </div>
    </div>
  );
}

function SectionHeading({ kicker, title, copy, dark = false }) {
  return <div className="mb-10 md:mb-14 grid md:grid-cols-[1.15fr_.85fr] gap-5 md:items-end"><div><Eyebrow light={!dark}>{kicker}</Eyebrow><h2 className={`display-heading mt-4 text-3xl sm:text-4xl md:text-5xl leading-[1.08] ${dark ? 'text-[#101713]' : 'text-white'}`}>{title}</h2></div>{copy && <p className={`max-w-md text-sm md:text-base leading-relaxed ${dark ? 'text-black/60' : 'text-white/55'} md:justify-self-end`}>{copy}</p>}</div>;
}

function CaseStudyDialog({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = e => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [project, onClose]);
  return <AnimatePresence>{project && <motion.div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-5" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
    <button aria-label="Close case study" onClick={onClose} className="absolute inset-0 bg-black/80 backdrop-blur-sm"/>
    <motion.article initial={{y:35,opacity:0}} animate={{y:0,opacity:1}} exit={{y:25,opacity:0}} transition={{duration:.35,ease}} className="relative w-full max-w-5xl max-h-[94vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-[#101713] text-white border border-white/10">
      <div className="sticky top-0 z-10 flex justify-between items-center px-5 sm:px-8 py-4 bg-[#101713]/90 backdrop-blur border-b border-white/10"><Eyebrow>{project.category || project.type || 'Selected work'}</Eyebrow><button onClick={onClose} className="p-2 rounded-full hover:bg-white/10" aria-label="Close"><X size={20}/></button></div>
      <div className="p-5 sm:p-9 md:p-12">
        <div className="flex flex-wrap gap-3 text-[11px] uppercase tracking-wider text-white/40 mb-5"><span>{project.year}</span>{project.role && <span>· {project.role}</span>}{project.duration && <span>· {project.duration}</span>}</div>
        <h2 className="display-heading text-3xl sm:text-5xl leading-tight max-w-4xl">{project.title}</h2>
        {project.tagline && <p className="mt-4 text-lg text-emerald-300 max-w-3xl">{project.tagline}</p>}
        <div className="mt-9"><ProjectVisual project={project} index={0}/></div>
        <div className="mt-10 grid md:grid-cols-2 gap-8">
          <div><Eyebrow>Context & challenge</Eyebrow><p className="mt-3 text-sm sm:text-base leading-relaxed text-white/65">{project.challenge || project.description || project.summary}</p></div>
          <div><Eyebrow>Design approach</Eyebrow><p className="mt-3 text-sm sm:text-base leading-relaxed text-white/65">{project.solution || project.details || project.summary}</p></div>
        </div>
        {project.summary && <div className="mt-8 border-t border-white/10 pt-7"><Eyebrow>Overview</Eyebrow><p className="mt-3 text-sm sm:text-base leading-relaxed text-white/65 max-w-3xl">{project.summary}</p></div>}
        {project.features?.length > 0 && <div className="mt-8 border-t border-white/10 pt-7"><Eyebrow>Key focus areas</Eyebrow><div className="grid sm:grid-cols-2 gap-3 mt-4">{project.features.map(item=><div key={item} className="flex gap-3 text-sm text-white/70"><Check size={16} className="text-emerald-400 shrink-0 mt-0.5"/>{item}</div>)}</div></div>}
        <p className="mt-10 text-xs text-white/35 border-t border-white/10 pt-5">Selected work overview. Detailed process, original interface visuals and validated outcomes will be added to this case study.</p>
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
  const scrollTo = id => { document.getElementById(id)?.scrollIntoView({behavior:'smooth'}); setMenuOpen(false); };
  const copyEmail = async () => { try { await navigator.clipboard.writeText(email); setCopied(true); setTimeout(()=>setCopied(false),1800); } catch { window.location.href = `mailto:${email}`; } };
  return <div className="portfolio-shell min-h-screen bg-[#080d0a] text-white selection:bg-emerald-300 selection:text-[#07110c]">
    <header className="site-header fixed top-0 inset-x-0 z-50 border-b border-white/[.08] bg-[#080d0a]/85 backdrop-blur-xl">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between">
        <button onClick={()=>scrollTo('top')} className="flex items-center gap-3" aria-label="Back to top"><span className="w-9 h-9 rounded-full border border-emerald-400/50 flex items-center justify-center text-emerald-300 text-xs font-semibold tracking-tight">RL</span><span className="text-sm font-semibold tracking-[.08em]">RALPH LEO<span className="text-emerald-400">.</span></span></button>
        <nav className="hidden md:flex items-center gap-8 text-sm text-white/65"><button onClick={()=>scrollTo('work')} className="hover:text-white transition">Work</button><button onClick={()=>scrollTo('about')} className="hover:text-white transition">About</button><button onClick={()=>scrollTo('leadership')} className="hover:text-white transition">Leadership</button><button onClick={()=>setResumeOpen(true)} className="hover:text-white transition">Resume</button><a href={`mailto:${email}`} className="rounded-full bg-emerald-400 text-[#06110b] px-5 py-2.5 font-semibold hover:bg-emerald-300 transition">Let’s talk <ArrowUpRight className="inline ml-1" size={14}/></a></nav>
        <button className="md:hidden p-2" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen?<X/>:<Menu/>}</button>
      </div>
      <AnimatePresence>{menuOpen&&<motion.nav initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} className="md:hidden overflow-hidden border-t border-white/10 px-6 py-4 flex flex-col gap-4 text-sm"><button onClick={()=>scrollTo('work')} className="text-left">Work</button><button onClick={()=>scrollTo('about')} className="text-left">About</button><button onClick={()=>scrollTo('leadership')} className="text-left">Leadership</button><button onClick={()=>{setResumeOpen(true);setMenuOpen(false)}} className="text-left">Resume</button><a href={`mailto:${email}`}>Contact</a></motion.nav>}</AnimatePresence>
    </header>

    <main>
      <section id="top" className="hero-section relative min-h-[760px] lg:min-h-[850px] flex items-center pt-24 pb-20 px-5 sm:px-8 lg:px-12 overflow-hidden">
        <div className="hero-glow absolute inset-0 pointer-events-none"/>
        <div className="absolute inset-0 pointer-events-none opacity-[.16] hero-grid"/>
        <div className="relative max-w-[1440px] w-full mx-auto grid lg:grid-cols-[1.2fr_.8fr] gap-12 lg:gap-16 items-center">
          <motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.8,ease}}>
            <div className="flex items-center gap-3 mb-8"><span className="w-8 h-px bg-emerald-400"/><Eyebrow>Product design · Enterprise UX · Design systems</Eyebrow></div>
            <h1 className="display-heading text-[clamp(3.3rem,8vw,7.8rem)] leading-[.98] tracking-[-.075em]">Making<br/><span className="text-emerald-300">complexity</span><br/>feel simple.</h1>
            <p className="mt-8 max-w-2xl text-base sm:text-lg leading-relaxed text-white/60">I’m Ralph Leo, a Lead Product Designer with 9+ years of experience turning complex business challenges into clear, connected digital products.</p>
            <div className="mt-9 flex flex-wrap gap-3"><button onClick={()=>scrollTo('work')} className="rounded-full bg-emerald-400 text-[#06110b] px-6 py-3.5 text-sm font-semibold hover:bg-emerald-300 transition">Explore selected work <ArrowDown className="inline ml-2" size={15}/></button><button onClick={()=>setResumeOpen(true)} className="rounded-full border border-white/20 px-6 py-3.5 text-sm text-white hover:bg-white/10 transition">View resume <ArrowUpRight className="inline ml-2" size={15}/></button></div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-xs text-white/40"><span>Based in Chennai, India</span><span>Available for product design opportunities</span></div>
          </motion.div>
          <motion.div initial={{opacity:0,scale:.96,y:20}} animate={{opacity:1,scale:1,y:0}} transition={{duration:1,delay:.15,ease}} className="hero-side-card relative max-w-[520px] w-full justify-self-center lg:justify-self-end">
            <div className="absolute -inset-5 rounded-[2rem] border border-emerald-300/10 rotate-[-5deg]"/>
            <div className="relative rounded-2xl border border-white/10 bg-[#101914]/90 p-6 sm:p-8 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-5"><Eyebrow>Designing at system level</Eyebrow><span className="text-[10px] font-mono text-white/30">01—03</span></div>
              <div className="py-7 space-y-7">{[{n:'01',t:'Product thinking',d:'Find the real problem behind the brief.'},{n:'02',t:'Systems thinking',d:'Connect workflows, information and patterns.'},{n:'03',t:'Design leadership',d:'Help people and products move forward.'}].map(x=><div key={x.n} className="flex gap-5"><span className="font-mono text-xs text-emerald-400 pt-1">{x.n}</span><div><h3 className="text-lg font-medium">{x.t}</h3><p className="text-sm text-white/45 mt-1">{x.d}</p></div></div>)}</div>
              <div className="pt-5 border-t border-white/10 flex justify-between items-center"><span className="text-[10px] uppercase tracking-[.18em] text-white/35">Thoughtful by design</span><span className="text-emerald-300 text-xs">RL / 2026</span></div>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-7 left-5 sm:left-8 lg:left-12 flex items-center gap-3 text-[10px] uppercase tracking-[.18em] text-white/30"><span className="w-8 h-px bg-white/20"/>Scroll to explore</div>
      </section>

      <section id="work" className="section-light bg-[#e9eee9] text-[#101713] px-5 sm:px-8 lg:px-12 py-24 md:py-32">
        <div className="max-w-[1440px] mx-auto"><SectionHeading kicker="Selected work · 01—03" title="A few complex problems, made clearer." copy="A selection of enterprise products and systems work—where the challenge is as much about understanding the ecosystem as it is about designing the interface." dark/>
          <div className="grid lg:grid-cols-2 gap-5 lg:gap-7">
            {FEATURED_PROJECTS.map((project,index)=><motion.button key={project.id} onClick={()=>setSelectedProject(project)} initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.55,delay:index*.08,ease}} className={`project-card group text-left rounded-2xl overflow-hidden bg-[#f7f9f6] border border-black/[.07] ${index===0?'lg:col-span-2 lg:grid lg:grid-cols-[1.05fr_.95fr]':''}`}>
              <div className={index===0?'order-2':''}><ProjectVisual project={project} index={index} compact={index!==0}/></div>
              <div className={`p-6 sm:p-8 lg:p-9 flex flex-col justify-between ${index===0?'min-h-[300px]':''}`}><div><div className="flex items-center justify-between gap-3"><Eyebrow light>{project.category?.split('·')[0] || 'Product design'}</Eyebrow><span className="text-[10px] text-black/35 font-mono">{project.year}</span></div><h3 className="display-heading text-2xl sm:text-3xl leading-tight mt-5 tracking-[-.045em]">{project.title}</h3><p className="mt-4 text-sm leading-relaxed text-black/60 max-w-xl">{project.summary}</p></div><div className="mt-8 flex items-center justify-between border-t border-black/10 pt-5"><span className="text-xs font-semibold">Explore case study</span><span className="w-9 h-9 rounded-full border border-black/15 flex items-center justify-center group-hover:bg-[#0e5d3e] group-hover:text-white group-hover:border-[#0e5d3e] transition"><ArrowUpRight size={16}/></span></div></div>
            </motion.button>)}
          </div>
        </div>
      </section>

      <section id="about" className="bg-[#f7f8f5] text-[#101713] px-5 sm:px-8 lg:px-12 py-24 md:py-32 border-t border-black/5">
        <div className="max-w-[1440px] mx-auto"><SectionHeading kicker="How I think" title="Good design starts before the screen." copy="I look beyond individual interfaces to understand the people, decisions, information and constraints that shape a product." dark/>
          <div className="grid lg:grid-cols-[1.1fr_.9fr] gap-12 lg:gap-20">
            <div><p className="text-xl sm:text-2xl leading-relaxed tracking-[-.03em] text-black/75 max-w-3xl">{ABOUT_DATA?.statement?.split('\n\n')[0] || PORTFOLIO_INFO.bio}</p><p className="mt-6 text-base leading-relaxed text-black/55 max-w-2xl">{ABOUT_DATA?.statement?.split('\n\n')[1] || 'I connect user needs with business priorities through thoughtful product design.'}</p><button onClick={()=>setResumeOpen(true)} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold border-b border-emerald-700 pb-2 hover:text-emerald-800">More about my experience <ArrowUpRight size={15}/></button></div>
            <div className="grid grid-cols-3 gap-3 self-start">{[{v:'9+',l:'Years designing'},{v:'15+',l:'Connected tools'},{v:'5–6',l:'Designers mentored'}].map(x=><div key={x.l} className="border-l border-emerald-700/25 pl-3 sm:pl-5"><div className="display-heading text-2xl sm:text-4xl text-emerald-800">{x.v}</div><p className="mt-2 text-[10px] sm:text-xs leading-snug text-black/50">{x.l}</p></div>)}</div>
          </div>
          <div className="mt-20 grid md:grid-cols-3 border-t border-black/10">{ABOUT_DATA?.pillars?.map((p,i)=><article key={p.step} className="py-7 md:py-9 md:px-7 first:pl-0 border-b md:border-b-0 md:border-r last:border-r-0 border-black/10"><span className="text-[10px] uppercase tracking-[.18em] text-emerald-700">{p.step}</span><h3 className="display-heading text-xl mt-6">{p.title}</h3><p className="mt-3 text-sm text-black/55 leading-relaxed">{p.description}</p></article>)}</div>
        </div>
      </section>

      <section id="leadership" className="bg-[#0c1510] px-5 sm:px-8 lg:px-12 py-24 md:py-32">
        <div className="max-w-[1440px] mx-auto"><SectionHeading kicker="Beyond the pixels" title="I help teams do their best work." copy="Design leadership is part of the practice: creating clarity, supporting people and raising the quality of what ships."/>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 border-t border-white/15">{[{n:'01',t:'Mentoring',d:'Supporting 5–6 designers with feedback, craft guidance and day-to-day problem solving.'},{n:'02',t:'Prioritisation',d:'Allocating tasks and balancing workloads around changing priorities.'},{n:'03',t:'Quality',d:'Running design reviews and helping maintain consistent execution.'},{n:'04',t:'Alignment',d:'Clarifying requirements and bringing stakeholders together around decisions.'},{n:'05',t:'Direction',d:'Translating product needs into a clear design approach for the team.'}].map((x,i)=><motion.article key={x.n} initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.06}} className="py-8 md:px-5 first:pl-0 border-b sm:border-b-0 sm:border-r last:border-r-0 border-white/15"><span className="font-mono text-xs text-emerald-300">{x.n}</span><h3 className="mt-7 text-lg font-medium">{x.t}</h3><p className="mt-3 text-sm text-white/50 leading-relaxed">{x.d}</p></motion.article>)}</div>
        </div>
      </section>

      <section id="more-work" className="bg-[#080d0a] px-5 sm:px-8 lg:px-12 py-24 md:py-28">
        <div className="max-w-[1440px] mx-auto"><SectionHeading kicker="Also explored" title="More work across different contexts." copy="A broader mix of digital experiences, workflow tools and internal innovation concepts."/>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">{ARCHIVE_PROJECTS.map((item,index)=><button key={item.id} onClick={()=>setSelectedProject(item)} className="archive-card text-left p-6 sm:p-7 rounded-xl border border-white/10 bg-white/[.025] hover:bg-white/[.055] hover:border-emerald-300/30 transition group"><div className="flex justify-between items-center"><span className="font-mono text-xs text-emerald-300">{item.num || `0${index+1}`}</span><ArrowUpRight size={16} className="text-white/30 group-hover:text-emerald-300 transition"/></div><h3 className="mt-8 text-xl font-medium">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-white/45">{item.description}</p><div className="mt-6 flex flex-wrap gap-2">{(item.tags||[]).slice(0,2).map(tag=><span key={tag} className="text-[10px] text-white/45 border border-white/10 rounded-full px-2.5 py-1">{tag}</span>)}</div></button>)}</div>
        </div>
      </section>

      <footer className="bg-[#e9eee9] text-[#101713] px-5 sm:px-8 lg:px-12 pt-20 pb-8">
        <div className="max-w-[1440px] mx-auto"><div className="grid md:grid-cols-[1fr_auto] gap-10 items-end pb-16 border-b border-black/10"><div><Eyebrow light>Have a meaningful problem to solve?</Eyebrow><h2 className="display-heading text-4xl sm:text-6xl md:text-7xl mt-5 leading-[1.04] tracking-[-.06em]">Let’s make<br/>something matter.</h2><a href={`mailto:${email}`} className="inline-flex items-center gap-3 mt-8 text-lg font-medium border-b border-emerald-800 pb-2">{email}<ArrowUpRight size={18}/></a></div><div className="flex md:flex-col gap-4 md:items-end text-sm"><button onClick={()=>setResumeOpen(true)} className="inline-flex items-center gap-2 hover:text-emerald-800"><Download size={15}/> Resume</button><a href={PORTFOLIO_INFO.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-emerald-800"><span className="w-4 h-4 rounded-sm border border-current inline-flex items-center justify-center text-[9px] font-bold">in</span> LinkedIn</a><button onClick={copyEmail} className="inline-flex items-center gap-2 hover:text-emerald-800">{copied?<Check size={15}/>:<Copy size={15}/>} {copied?'Copied':'Copy email'}</button></div></div><div className="pt-6 flex flex-col sm:flex-row gap-3 justify-between text-[10px] uppercase tracking-[.15em] text-black/40"><span>© {new Date().getFullYear()} Ralph Leo · Lead Product Designer</span><span>Chennai, India · Designed with intent</span></div></div>
      </footer>
    </main>
    <CaseStudyDialog project={selectedProject} onClose={()=>setSelectedProject(null)}/>
    <ResumeModal isOpen={resumeOpen} onClose={()=>setResumeOpen(false)}/>
  </div>;
}
