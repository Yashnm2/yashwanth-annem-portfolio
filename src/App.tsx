import { useMemo, useState } from 'react'
import {
  ArrowUpRight,
  AppWindowMac,
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  Database,
  Download,
  GraduationCap,
  Layers3,
  PanelsTopLeft,
  Search,
  ShieldCheck,
  Sparkles,
  SquareCode,
  TerminalSquare,
  Workflow,
} from 'lucide-react'
import './App.css'

type Project = {
  name: string
  shortName: string
  year: string
  role: string
  summary: string
  stack: string[]
  impact: string
  href: string
  accent: 'cyan' | 'coral' | 'lime' | 'ink'
  icon: typeof BrainCircuit
}

const projects: Project[] = [
  {
    name: 'Instagram Memory Vault',
    shortName: 'Memory Vault',
    year: '2026',
    role: 'Full-stack AI product',
    summary:
      'Authorized Instagram import, AI descriptions and tags, Postgres metadata, Pinecone vectors, and natural-language memory search.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Prisma', 'OpenAI', 'Pinecone'],
    impact:
      'Turns personal media into a searchable private archive with mock integrations for local demos and real service boundaries for production mode.',
    href: 'https://github.com/Yashnm2/ig_thingy',
    accent: 'cyan',
    icon: Search,
  },
  {
    name: 'eLearn Downloader',
    shortName: 'eLearn',
    year: '2026',
    role: 'Browser automation system',
    summary:
      'Python automation for SMU Brightspace/eLearn that connects to Chrome through CDP, walks course content trees, and downloads files.',
    stack: ['Python', 'Playwright', 'CDP', 'MCP', 'Automation'],
    impact:
      'Packages a real student workflow as both a CLI and an MCP server with course discovery, module listing, download tools, and deduplication.',
    href: 'https://github.com/Yashnm2/Elearn-downloader',
    accent: 'lime',
    icon: AppWindowMac,
  },
  {
    name: 'Cute Fusion Lab',
    shortName: 'Fusion Lab',
    year: '2026',
    role: 'Generative media app',
    summary:
      'Two-folder full-stack app with an aesthetic upload UI and a FastAPI backend for PhotoMaker V2 image-generation modes.',
    stack: ['FastAPI', 'Python', 'PhotoMaker V2', 'HTML/CSS/JS'],
    impact:
      'Explores prompt composition, visual presets, dummy-mode frontend testing, and GPU-heavy local inference setup.',
    href: 'https://github.com/Yashnm2/Lodge_project',
    accent: 'coral',
    icon: Sparkles,
  },
  {
    name: 'Ardor Dashboard',
    shortName: 'Ardor',
    year: '2026',
    role: 'Product UI implementation',
    summary:
      'TypeScript dashboard implementation from a Figma-origin code bundle for an internal operating interface.',
    stack: ['React', 'TypeScript', 'Vite', 'shadcn-style UI'],
    impact:
      'Shows taste for dense product surfaces: navigation, dashboard structure, component styling, and implementation-ready UI details.',
    href: 'https://github.com/Yashnm2/ardor_dashboard',
    accent: 'ink',
    icon: PanelsTopLeft,
  },
]

const stackGroups = [
  {
    title: 'Product interfaces',
    detail: 'React, Next.js, TypeScript, Vite, Tailwind, shadcn-style primitives',
    icon: Layers3,
  },
  {
    title: 'AI and data',
    detail: 'OpenAI, Pinecone, semantic search, Prisma, Supabase Postgres',
    icon: BrainCircuit,
  },
  {
    title: 'Automation',
    detail: 'Python, Playwright, Chrome DevTools Protocol, MCP tool surfaces',
    icon: Workflow,
  },
  {
    title: 'Backend craft',
    detail: 'FastAPI services, auth flows, local-first demos, validation scripts',
    icon: Database,
  },
]

const contactLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/Yashnm2',
    icon: SquareCode,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/yash-annem/',
    icon: BriefcaseBusiness,
  },
]

function App() {
  const [selectedProject, setSelectedProject] = useState(projects[0].name)
  const activeProject = useMemo(
    () => projects.find((project) => project.name === selectedProject) ?? projects[0],
    [selectedProject],
  )
  const ActiveIcon = activeProject.icon

  return (
    <main className="site-shell">
      <nav className="topbar" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Yashwanth Annem home">
          YA
        </a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#stack">Stack</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <h1>Yashwanth Annem</h1>
          <p className="lead">
            I build AI-backed tools that turn messy workflows into usable products.
          </p>
          <p className="profile-line">
            CS undergraduate at Singapore Management University, focused on full-stack apps,
            automation, semantic search, and systems that are genuinely useful.
          </p>
          <div className="hero-actions" aria-label="Primary links">
            <a className="button primary" href="#work">
              <span>View projects</span>
              <ArrowUpRight aria-hidden="true" size={18} />
            </a>
            <a className="button secondary" href="https://github.com/Yashnm2" target="_blank" rel="noreferrer">
              <SquareCode aria-hidden="true" size={18} />
              <span>GitHub</span>
            </a>
          </div>
          <dl className="hero-facts">
            <div>
              <dt>Mode</dt>
              <dd>builder</dd>
            </div>
            <div>
              <dt>Base</dt>
              <dd>Singapore</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>AI tools</dd>
            </div>
          </dl>
        </div>

        <div className="hero-visual" aria-label="Project workflow collage">
          <div className="visual-frame">
            <div className="window-bar">
              <span></span>
              <span></span>
              <span></span>
              <code>portfolio/workbench</code>
            </div>
            <div className="visual-grid">
              <div className="terminal-panel">
                <div className="panel-title">
                  <TerminalSquare aria-hidden="true" size={18} />
                  selected-work.ts
                </div>
                <pre>{`const focus = [
  "AI memory search",
  "browser automation",
  "full-stack demos"
];`}</pre>
              </div>
              <div className="search-panel">
                <div className="search-header">
                  <Search aria-hidden="true" size={18} />
                  semantic query
                </div>
                <p>“show me posts from the trip with neon signs”</p>
                <div className="result-row">
                  <span>0.92</span>
                  <strong>memory-vector-match</strong>
                </div>
                <div className="result-row muted">
                  <span>0.84</span>
                  <strong>caption-cluster</strong>
                </div>
              </div>
              <div className="automation-panel">
                <div className="rail done">
                  <ShieldCheck aria-hidden="true" size={16} />
                  auth check
                </div>
                <div className="rail active">
                  <Bot aria-hidden="true" size={16} />
                  list modules
                </div>
                <div className="rail">
                  <Download aria-hidden="true" size={16} />
                  download files
                </div>
              </div>
              <div className="profile-card">
                <img
                  src="https://avatars.githubusercontent.com/u/256546358?v=4"
                  alt="GitHub avatar for Yashnm2"
                />
                <div>
                  <strong>Yashnm2</strong>
                  <span>GitHub projects, curated</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="work-section" id="work" aria-labelledby="work-title">
        <div className="section-heading">
          <h2 id="work-title">Selected work</h2>
          <p>
            A tight edit of the strongest public projects: original repos with real architecture,
            workflows, or AI/product depth.
          </p>
        </div>

        <div className="work-layout">
          <div className="project-list" role="tablist" aria-label="Selected projects">
            {projects.map((project) => {
              const ProjectIcon = project.icon
              const isActive = project.name === activeProject.name
              return (
                <button
                  className={`project-row ${isActive ? 'is-active' : ''}`}
                  type="button"
                  key={project.name}
                  onClick={() => setSelectedProject(project.name)}
                  role="tab"
                  aria-selected={isActive}
                >
                  <span className={`project-mark ${project.accent}`}>
                    <ProjectIcon aria-hidden="true" size={18} />
                  </span>
                  <span>
                    <strong>{project.shortName}</strong>
                    <small>{project.role}</small>
                  </span>
                  <span className="project-year">{project.year}</span>
                </button>
              )
            })}
          </div>

          <article className={`project-detail ${activeProject.accent}`}>
            <div className="detail-kicker">
              <ActiveIcon aria-hidden="true" size={20} />
              <span>{activeProject.role}</span>
            </div>
            <h3>{activeProject.name}</h3>
            <p>{activeProject.summary}</p>
            <p className="impact">{activeProject.impact}</p>
            <div className="stack-row" aria-label={`${activeProject.name} stack`}>
              {activeProject.stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <a className="project-link" href={activeProject.href} target="_blank" rel="noreferrer">
              Open repository
              <ArrowUpRight aria-hidden="true" size={18} />
            </a>
          </article>
        </div>
      </section>

      <section className="stack-section" id="stack" aria-labelledby="stack-title">
        <div className="section-heading compact">
          <h2 id="stack-title">What I reach for</h2>
          <p>Tools and patterns that show up across the better projects.</p>
        </div>
        <div className="stack-grid">
          {stackGroups.map((group) => {
            const GroupIcon = group.icon
            return (
              <article className="stack-item" key={group.title}>
                <GroupIcon aria-hidden="true" size={22} />
                <h3>{group.title}</h3>
                <p>{group.detail}</p>
              </article>
            )
          })}
        </div>
      </section>

      <footer className="contact-section" id="contact">
        <div>
          <GraduationCap aria-hidden="true" size={24} />
          <h2>Builds with curiosity, ships with taste.</h2>
          <p>
            Best fit: AI product prototypes, workflow automation, full-stack systems, and tools
            that make technical work feel less clumsy.
          </p>
        </div>
        <div className="contact-links">
          {contactLinks.map((link) => {
            const LinkIcon = link.icon
            return (
              <a key={link.label} href={link.href} target={link.href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer">
                <LinkIcon aria-hidden="true" size={18} />
                {link.label}
              </a>
            )
          })}
        </div>
      </footer>
    </main>
  )
}

export default App
