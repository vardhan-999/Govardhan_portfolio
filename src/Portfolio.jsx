import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, Briefcase as Linkedin, Code2, Code2 as Github, Database, Download, Layers3, Mail, Menu, X } from 'lucide-react'
import portrait from './assets/govardhan-portrait-new.jpg'
import './styles.css'

const HeroScene = lazy(() => import('./HeroScene.jsx'))

const projects = [
  {
    number: '01',
    name: 'ETL SQL Translator',
    description: 'A practical tool for translating SQL across database dialects and simplifying data workflow changes.',
    url: 'https://etl-sql-translator-v6qgveqzbncqiwaqrxmuul.streamlit.app/',
    label: 'Open live project',
    icon: Database,
    tags: ['Python', 'SQL', 'ETL'],
  },
  {
    number: '02',
    name: 'Sentinel Nine',
    description: 'An AI-powered revision assistant built to make focused study and learning more approachable.',
    url: 'https://sen-tinal-nine.vercel.app/',
    label: 'Open live project',
    icon: BrainCircuit,
    tags: ['AI', 'Learning', 'Web app'],
  },
]

const navigation = [
  ['About', 'about'],
  ['Toolkit', 'toolkit'],
  ['Projects', 'projects'],
  ['Contact', 'contact'],
]

function SectionHeading({ index, title, caption }) {
  return (
    <motion.div
      className="section-heading"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
    >
      <p className="section-kicker"><span>{index}</span>{caption}</p>
      <h2>{title}</h2>
    </motion.div>
  )
}

export default function Portfolio() {
  const reduceMotion = useReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const interactionRef = useRef({ x: 0, y: 0, hovered: false })

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => entry.isIntersecting && setActiveSection(entry.target.id)),
      { rootMargin: '-35% 0px -55%' },
    )
    ;['home', ...navigation.map(([, id]) => id)].forEach(id => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])

  const scrollTo = id => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
    setMenuOpen(false)
  }

  const handleVisualPointerMove = event => {
    if (reduceMotion) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1
    const y = 1 - ((event.clientY - bounds.top) / bounds.height) * 2
    const hovered = true
    interactionRef.current = { x, y, hovered }
    event.currentTarget.dataset.visualHover = 'true'
    event.currentTarget.style.setProperty('--pointer-x', `${x * 9}deg`)
    event.currentTarget.style.setProperty('--pointer-y', `${y * -8}deg`)
  }

  const handleVisualPointerLeave = event => {
    interactionRef.current = { x: 0, y: 0, hovered: false }
    event.currentTarget.dataset.visualHover = 'false'
    event.currentTarget.style.setProperty('--pointer-x', '0deg')
    event.currentTarget.style.setProperty('--pointer-y', '0deg')
  }

  return (
    <div className="app-shell">
      <nav className="navbar" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)} aria-label="Veesam Govardhan Reddy home">
          V<span>.</span>
        </a>
        <div className={`nav-links${menuOpen ? ' open' : ''}`}>
          {navigation.map(([label, id]) => (
            <button key={id} onClick={() => scrollTo(id)} className={activeSection === id ? 'active' : ''}>
              {label}
            </button>
          ))}
          <a className="nav-resume" href="/resume.pdf" download="Veesam-Govardhan-Reddy-Resume.pdf">
            Resume <Download size={14} />
          </a>
        </div>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(open => !open)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      <main>
        <section id="home" className="hero-section">
          <div className="hero-grid">
            <motion.div
              className="hero-copy"
              initial={reduceMotion ? false : { opacity: 0, x: -28 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <p className="hero-kicker"><span /> PORTFOLIO <span className="kicker-divider">/</span> SOFTWARE & AI</p>
              <h1>Veesam<br /><span>Govardhan</span><br />Reddy<span className="name-period">.</span></h1>
              <p className="hero-role">Developer <span>—</span> curious by design.</p>
              <p className="hero-intro">
                I build useful digital experiences, from data tools to AI-powered ideas. Here are a few projects I’m proud to share.
              </p>
              <div className="hero-actions">
                <button className="button button-primary" onClick={() => scrollTo('projects')}>
                  Explore projects <ArrowRight size={17} />
                </button>
                <a className="button button-quiet" href="/resume.pdf" download="Veesam-Govardhan-Reddy-Resume.pdf">
                  <Download size={16} /> Download résumé
                </a>
              </div>
              <button className="hero-scroll" onClick={() => scrollTo('about')}>
                <span>SCROLL TO EXPLORE</span><ArrowDown size={15} />
              </button>
            </motion.div>

            <motion.div
              className="hero-visual"
              data-visual-hover="false"
              onPointerMove={handleVisualPointerMove}
              onPointerLeave={handleVisualPointerLeave}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.1 }}
            >
              <div className="visual-glow" />
              <div className="visual-ring ring-one" />
              <div className="visual-ring ring-two" />
              <div className="hero-canvas" aria-hidden="true">
                <Suspense fallback={null}><HeroScene active={!reduceMotion} interactionRef={interactionRef} /></Suspense>
              </div>
              <div className="portrait-card">
                <img src={portrait} alt="Portrait of Veesam Govardhan Reddy" />
              </div>
              <div className="visual-label label-top"><Code2 size={15} /> BUILDING WITH PURPOSE</div>
              <div className="visual-label label-bottom"><span className="live-dot" /> MOVE TO INTERACT</div>
              <span className="visual-index">01 — 04</span>
            </motion.div>
          </div>
        </section>

        <section id="about" className="section about-section">
          <SectionHeading index="01" caption="A LITTLE ABOUT ME" title="Ideas into interfaces." />
          <div className="about-layout">
            <p className="about-lead">
              I’m <strong>Veesam Govardhan Reddy</strong>—a developer who enjoys turning practical ideas into thoughtful, working software.
            </p>
            <div className="about-detail">
              <p>
                My current work spans data workflows and AI-assisted learning. I care about making technology feel clear, useful, and easy to explore.
              </p>
              <p>
                Take a look at the live projects below, or open my résumé for more detail about my background.
              </p>
              <a className="text-link" href="/resume.pdf" target="_blank" rel="noreferrer">
                View résumé <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>

        <section id="toolkit" className="section toolkit-section">
          <SectionHeading index="02" caption="WHAT I WORK WITH" title="A practical toolkit." />
          <div className="toolkit-grid">
            <motion.article className="toolkit-card" whileHover={reduceMotion ? undefined : { y: -5 }}>
              <span className="toolkit-number">01</span><Code2 size={23} />
              <h3>Python</h3><p>Building purposeful tools and application logic.</p>
            </motion.article>
            <motion.article className="toolkit-card" whileHover={reduceMotion ? undefined : { y: -5 }}>
              <span className="toolkit-number">02</span><Database size={23} />
              <h3>SQL & data</h3><p>Working with queries, transformations, and data workflows.</p>
            </motion.article>
            <motion.article className="toolkit-card" whileHover={reduceMotion ? undefined : { y: -5 }}>
              <span className="toolkit-number">03</span><Layers3 size={23} />
              <h3>AI experiences</h3><p>Exploring ways to make learning tools more helpful.</p>
            </motion.article>
          </div>
        </section>

        <section id="projects" className="section projects-section">
          <SectionHeading index="03" caption="SELECTED WORK" title="Made to be explored." />
          <div className="projects-grid">
            {projects.map(({ number, name, description, url, label, icon: Icon, tags }) => (
              <motion.article
                className={`project-card project-${number}`}
                key={number}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55 }}
              >
                <div className="project-art">
                  <span className="project-number">{number} / 02</span>
                  <div className="project-orbit orbit-a" />
                  <div className="project-orbit orbit-b" />
                  <div className="project-icon"><Icon size={38} strokeWidth={1.35} /></div>
                  <span className="project-art-label">{number === '01' ? 'DATA / TRANSFORM' : 'AI / LEARN'}</span>
                </div>
                <div className="project-info">
                  <div className="project-meta"><span>FEATURED PROJECT</span><ArrowUpRight size={16} /></div>
                  <h3>{name}</h3>
                  <p>{description}</p>
                  <div className="project-tags">{tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                  <a className="project-link" href={url} target="_blank" rel="noreferrer">
                    {label} <ArrowUpRight size={16} />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="contact-inner">
            <div>
              <p className="section-kicker"><span>04</span> SAY HELLO</p>
              <h2>Let’s make<br />something <em>matter.</em></h2>
              <p className="contact-copy">Have an idea or opportunity in mind? I’d love to hear from you.</p>
            </div>
            <div className="contact-actions">
              <a className="button button-primary" href="mailto:veesamgovardhanreddy@gmail.com">
                <Mail size={17} /> Email me <ArrowUpRight size={16} />
              </a>
              <div className="social-links">
                <a href="https://github.com/vardhan-999" target="_blank" rel="noreferrer" aria-label="GitHub">
                  <Github size={18} /> GitHub <ArrowUpRight size={14} />
                </a>
                <a href="https://www.linkedin.com/in/govardhan-reddy-veesam-b2241b327" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <Linkedin size={18} /> LinkedIn <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand" href="#home" aria-label="Back to top">V<span>.</span></a>
        <p>Thoughtful work. Built with curiosity.</p>
        <small>© {new Date().getFullYear()} Veesam Govardhan Reddy</small>
      </footer>
    </div>
  )
}
