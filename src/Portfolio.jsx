import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, Briefcase as Linkedin, Code2, Code2 as Github, Database, Download, Layers3, Mail, Menu, X } from 'lucide-react'
import portrait from './assets/govardhan-portrait-new.jpg'
import './styles.css'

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

const focusAreas = ['Python', 'SQL', 'DBMS', 'Computer Networks', 'HTML', 'CSS', 'AI-assisted learning']

function SectionHeading({ index, title, caption }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className="section-heading"
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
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

  const handlePortraitPointerMove = event => {
    if (reduceMotion || event.pointerType === 'touch') return
    const visual = event.currentTarget.closest('.hero-visual')
    if (visual) visual.dataset.photoHover = 'true'
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height
    event.currentTarget.style.setProperty('--tilt-x', `${(0.5 - y) * 12}deg`)
    event.currentTarget.style.setProperty('--tilt-y', `${(x - 0.5) * 16}deg`)
  }

  const handlePortraitPointerLeave = event => {
    const visual = event.currentTarget.closest('.hero-visual')
    if (visual) visual.dataset.photoHover = 'false'
    event.currentTarget.style.setProperty('--tilt-x', '0deg')
    event.currentTarget.style.setProperty('--tilt-y', '0deg')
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
                  <Download size={16} /> Download Resume
                </a>
              </div>
              <button className="hero-scroll" onClick={() => scrollTo('about')}>
                <span>SCROLL TO EXPLORE</span><ArrowDown size={15} />
              </button>
            </motion.div>

            <motion.div
              className="hero-visual"
              data-photo-hover="false"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.1 }}
            >
              <div className="portrait-backdrop" aria-hidden="true">
                <span className="backdrop-wordmark">V.</span>
                <span className="backdrop-light light-one" />
                <span className="backdrop-light light-two" />
                <span className="backdrop-light light-three" />
                <span className="backdrop-orbit orbit-one" />
                <span className="backdrop-orbit orbit-two" />
              </div>
              <div
                className="portrait-card"
                onPointerMove={handlePortraitPointerMove}
                onPointerLeave={handlePortraitPointerLeave}
              >
                <img src={portrait} alt="Portrait of Veesam Govardhan Reddy" />
              </div>
              <div className="visual-label label-top"><Code2 size={15} /> BUILDING WITH PURPOSE</div>
              <div className="visual-label label-bottom"><span className="live-dot" /> CURIOUS BY DESIGN</div>
              <span className="visual-index">01 — 04</span>
            </motion.div>
          </div>
        </section>

        <section className="focus-ribbon" aria-labelledby="focus-title">
          <h2 className="focus-label" id="focus-title">Areas of interest</h2>
          <div className="focus-window">
            <div className="focus-track">
              {focusAreas.map(area => <span className="focus-item" key={area}>{area}</span>)}
            </div>
            <div className="focus-track" aria-hidden="true">
              {focusAreas.map(area => <span className="focus-item" key={area}>{area}</span>)}
            </div>
          </div>
        </section>

        <section id="about" className="section about-section">
          <SectionHeading index="01" caption="A LITTLE ABOUT ME" title="Ideas into interfaces." />
          <motion.div
            className="about-layout"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="about-lead">
              I’m <strong>Veesam Govardhan Reddy</strong>—a developer who enjoys turning practical ideas into thoughtful, working software.
            </p>
            <div className="about-detail">
              <p>
                My current work spans data workflows and AI-assisted learning. I care about making technology feel clear, useful, and easy to explore.
              </p>
              <p>
                Take a look at the live projects below, or open my resume for more detail about my background.
              </p>
              <a className="text-link" href="/resume.pdf" target="_blank" rel="noreferrer">
                View Resume <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        </section>

        <section id="toolkit" className="section toolkit-section">
          <SectionHeading index="02" caption="WHAT I WORK WITH" title="A practical toolkit." />
          <div className="toolkit-grid">
            <motion.article
              className="toolkit-card"
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0 }}
              whileHover={reduceMotion ? undefined : { y: -5 }}
            >
              <span className="toolkit-number">01</span><Code2 size={23} />
              <h3>Python</h3><p>Building purposeful tools and application logic.</p>
            </motion.article>
            <motion.article
              className="toolkit-card"
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              whileHover={reduceMotion ? undefined : { y: -5 }}
            >
              <span className="toolkit-number">02</span><Database size={23} />
              <h3>SQL & data</h3><p>Working with queries, transformations, and data workflows.</p>
            </motion.article>
            <motion.article
              className="toolkit-card"
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              whileHover={reduceMotion ? undefined : { y: -5 }}
            >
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
                initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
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
          <motion.div
            className="contact-inner"
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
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
          </motion.div>
        </section>
      </main>

      <motion.footer
        className="site-footer"
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.5 }}
      >
        <a className="brand" href="#home" aria-label="Back to top">V<span>.</span></a>
        <p>Thoughtful work. Built with curiosity.</p>
        <small>© {new Date().getFullYear()} Veesam Govardhan Reddy</small>
      </motion.footer>
    </div>
  )
}
