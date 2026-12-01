import React, { useEffect, useRef, useState } from 'react';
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


function BrushworkCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let frame = 0;
    let resizeObserver;
    let seed = 31;
    const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    const stroke = (points, color, width, alpha=1) => {
      ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.lineWidth = width;
      ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
      ctx.moveTo(points[0][0],points[0][1]);
      for(let i=1;i<points.length;i++) ctx.quadraticCurveTo(points[i-1][0],points[i-1][1],points[i][0],points[i][1]);
      ctx.stroke(); ctx.restore();
    };
    const blob = (x,y,rx,ry,color) => { ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,rx,ry,rand()*.3,0,Math.PI*2);ctx.fill(); };
    const brushBand = (pathFn, base, palette, count, width) => {
      for(let i=0;i<count;i++){
        const t=i/(count-1), offset=(t-.5)*width;
        const pts=pathFn(offset);
        stroke(pts,palette[i%palette.length],Math.max(1,width/(count*1.25)),.32+rand()*.5);
      }
      for(let i=0;i<Math.floor(count*.7);i++){
        const off=(rand()-.5)*width*1.2;
        const pts=pathFn(off);
        const start=rand()*.75, end=Math.min(1,start+.08+rand()*.25);
        const p0=pts[0],p1=pts[1],p2=pts[2];
        const x=p0[0]*(1-start)+p1[0]*start, y=p0[1]*(1-start)+p1[1]*start;
        const ex=p1[0]*(1-end)+p2[0]*end, ey=p1[1]*(1-end)+p2[1]*end;
        stroke([[x,y],[x+(ex-x)*.55,y+(ey-y)*.55],[ex,ey]],palette[Math.floor(rand()*palette.length)],1+rand()*3,.4+rand()*.4);
      }
    };
    const draw = () => {
      const rect=canvas.getBoundingClientRect(), dpr=Math.min(window.devicePixelRatio||1,2);
      const w=Math.max(1,rect.width),h=Math.max(1,rect.height);
      canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
      ctx.fillStyle='#f6eddd';ctx.fillRect(0,0,w,h);
      const mobile=w<650;
      const scale=mobile?w/1600:Math.max(w/1600,h/900);
      const ox=mobile?0:(w-1600*scale)/2, oy=mobile?0:(h-900*scale)/2;
      ctx.save();ctx.translate(ox,oy);ctx.scale(scale,scale);
      seed=31;
      // Warm paper wash and subtle grain
      ctx.fillStyle='#f6eddd';ctx.fillRect(0,0,1600,900);
      const wash=ctx.createRadialGradient(420,390,30,420,390,650);wash.addColorStop(0,'#fff3dc');wash.addColorStop(1,'#f6eddd');ctx.fillStyle=wash;ctx.fillRect(0,0,1600,900);
      // Distant misty mountain ranges
      const mountain=(pts,color)=>{ctx.beginPath();ctx.moveTo(pts[0][0],900);pts.forEach(p=>ctx.lineTo(p[0],p[1]));ctx.lineTo(1600,900);ctx.closePath();ctx.fillStyle=color;ctx.fill();};
      mountain([[0,360],[90,250],[180,310],[300,205],[420,300],[560,210],[700,335],[850,225],[1010,350],[1190,245],[1370,345],[1510,260],[1600,300]],'#b5d0c6');
      mountain([[0,470],[130,345],[260,420],[430,300],[580,435],[740,315],[910,450],[1080,350],[1260,465],[1430,355],[1600,430]],'#82b3a8');
      mountain([[0,560],[160,440],[300,505],[500,390],[680,540],[850,410],[1040,545],[1210,425],[1400,550],[1600,450]],'#4f9387');
      // Atmospheric dry-brush ridges
      for(let i=0;i<120;i++){const x=rand()*1600,y=310+rand()*330;stroke([[x,y],[x+20+rand()*40,y-3+rand()*7],[x+50+rand()*70,y+rand()*5]],['#e5e6d3','#d4e3d7','#a6c9bc'][i%3],1+rand()*2,.18+rand()*.22);}
      // Sun, layered pigment rather than a flat circle
      const sun=ctx.createRadialGradient(390,420,15,390,420,205);sun.addColorStop(0,'#ffb84f');sun.addColorStop(.58,'#f8892d');sun.addColorStop(1,'#eb5b19');
      ctx.beginPath();ctx.arc(390,420,190,0,Math.PI*2);ctx.fillStyle=sun;ctx.fill();
      for(let i=0;i<950;i++){const a=rand()*Math.PI*2,r=Math.sqrt(rand())*184,x=390+Math.cos(a)*r,y=420+Math.sin(a)*r;blob(x,y,1+rand()*4,.7+rand()*3,['#ffd18a','#e85e1d','#fff0c8'][i%3]);}
      // Distant sunlit ridge
      stroke([[0,650],[180,625],[360,650],[520,610],[690,655],[860,610],[1050,665],[1260,620],[1460,665],[1600,640]],'#d7e3d7',34,.85);
      // Foreground cliff silhouette and painted planes
      mountain([[0,670],[120,640],[230,655],[345,705],[480,735],[610,825],[0,900]],'#0b302b');
      mountain([[0,730],[160,670],[300,700],[470,780],[620,900],[0,900]],'#123f38');
      stroke([[0,690],[130,650],[250,670],[365,710],[490,740]],'#d18a43',5,.75);
      stroke([[30,790],[170,735],[285,780],[390,750],[530,835]],'#4c8175',8,.55);
      // A tree with hand-drawn branching structure
      const branches=[[[115,700],[130,595],[118,510],[140,410]],[[126,570],[70,510],[35,445]],[[125,535],[190,475],[240,420]],[[135,485],[105,430],[90,365]],[[155,490],[210,440],[270,405]],[[120,610],[70,575],[25,540]],[[145,545],[220,510],[295,470]]];
      branches.forEach((p,i)=>stroke(p,'#102e28',i===0?15:5+rand()*5,.98));
      // Irregular canopy masses with small leaf marks
      const canopy=[[-10,400,110,75],[70,365,105,65],[165,375,115,70],[260,420,90,65],[15,455,85,55],[185,445,105,58]];
      canopy.forEach(([x,y,rx,ry],i)=>{blob(x,y,rx,ry,i%2?'#123c31':'#0d332b');});
      for(let i=0;i<620;i++){const x=rand()*390-35,y=330+rand()*175;const inside=canopy.some(([cx,cy,rx,ry])=>((x-cx)/rx)**2+((y-cy)/ry)**2<1);if(inside)blob(x,y,1+rand()*3,1+rand()*2,i%5===0?'#d58b32':i%3===0?'#2b7056':'#174b3d');}
      // Small figure looking out over the landscape
      blob(445,650,11,12,'#092d28');ctx.fillStyle='#092d28';ctx.beginPath();ctx.moveTo(435,665);ctx.lineTo(453,665);ctx.lineTo(460,713);ctx.lineTo(431,713);ctx.closePath();ctx.fill();stroke([[438,708],[426,741]],'#092d28',8);stroke([[451,708],[463,738]],'#092d28',8);
      // Sweeping teal brushwork across the upper edge and lower foreground
      brushBand(o=>[[-90+o,255],[40+o,10],[175+o,-70],[360+o,-80],[510+o,-35]],'#0e6259',['#0b554e','#176f65','#258b7e','#4e9c8d'],52,125);
      brushBand(o=>[[970+o,900],[1130+o,790],[1320+o,710],[1510+o,650],[1710+o,610]],'#0e6259',['#0b514a','#146b61','#2a8a7d','#64a99b'],55,120);
      // Broken dry-brush flicks around the painted strokes
      for(let i=0;i<150;i++){const top=i<75,x=top?rand()*490-80:1000+rand()*700,y=top?rand()*260-80:620+rand()*300;const len=10+rand()*95;stroke([[x,y],[x+len*.5,y-5-rand()*10],[x+len,y-8-rand()*16]],i%4===0?'#e8e4d5':i%3===0?'#75b6a7':'#0b514a',1+rand()*3,.25+rand()*.45);}
      // Birds
      const bird=(x,y,s)=>{stroke([[x-s,y],[x,y-s*.55],[x+s,y]],'#123d36',3.5);};
      bird(560,190,18);bird(625,210,13);bird(680,165,17);
      // Fine paper grain
      for(let i=0;i<2600;i++){const x=rand()*1600,y=rand()*900;ctx.fillStyle=rand()>.5?'rgba(80,67,42,.045)':'rgba(255,255,255,.16)';ctx.fillRect(x,y,1+rand()*1.2,1+rand()*1.2);}
      ctx.restore();
    };
    const observer=new ResizeObserver(()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(draw);});
    observer.observe(canvas);
    draw();
    return()=>{observer.disconnect();cancelAnimationFrame(frame);};
  },[]);
  return <canvas ref={canvasRef} className="entry-art entry-canvas" aria-label="An original generative painterly landscape in teal, orange and warm paper tones" role="img"/>;
}

function IntroScreen({ entering, onEnter }) {
  return <section className={entering ? 'entry-screen is-entering' : 'entry-screen'}>
    <div className="entry-paper"/>
    <BrushworkCanvas />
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