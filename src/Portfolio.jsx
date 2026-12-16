import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowRight, ArrowUp, ArrowUpRight, Moon, Sun } from 'lucide-react'
import { copy } from './copy'
import { projectCopy } from './projectCopy'
import { ProjectIntro, ProjectReader, ProjectStory } from './Project'
import Simulator from './Simulator'
import DemoLink from './DemoLink'
import TrialAccount from './TrialAccount'
import ArchitectureStack from './ArchitectureStack'
import lightLogo from './assets/logo-light.svg'
import darkLogo from './assets/logo-dark.svg'
import './portfolio.css'
import './simulator.css'
import './project.css'

const scheme = window.matchMedia('(prefers-color-scheme: dark)')
function watchScheme(notify) {
  scheme.addEventListener('change', notify)
  return () => scheme.removeEventListener('change', notify)
}

function usePreference(name, values) {
  const key = 'sbro-portfolio-' + name
  const [value, update] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      if (values.includes(saved)) return saved
    } catch { /* Storage is optional. */ }
    return values[0]
  })
  function change(next) {
    update(next)
    try { localStorage.setItem(key, next) } catch { /* Keep the in-memory preference. */ }
  }
  return [value, change]
}

function GitHub() {
  return <a href="https://github.com/mtijan">GitHub <ArrowUpRight aria-hidden="true" /></a>
}

const STACK_LABELS = {
  '01': 'React UI',
  '02': 'Express API + SQLite',
  '03': 'Sessions & Workers',
}

function Architecture({ t, dark }) {
  const [hovered, setHovered] = useState(null)
  const [pinned, setPinned] = useState(null)
  const active = hovered || pinned
  const toggle = layer => setPinned(current => (current === layer ? null : layer))
  const bindLayer = layer => ({
    className: active === layer ? 'is-active' : undefined,
    'aria-pressed': pinned === layer,
    onMouseEnter: () => setHovered(layer),
    onMouseLeave: () => setHovered(null),
    onFocus: () => setHovered(layer),
    onBlur: () => setHovered(null),
    onClick: () => toggle(layer),
  })

  const technologies = [
    ['Frontend', 'React + Vite', t.techRoles.frontend],
    ['Backend', 'Node.js + Express', t.techRoles.backend],
    [t.storage, 'SQLite', t.techRoles.storage],
    [t.messaging, 'Baileys', t.techRoles.messaging],
  ]
  return (
    <>
      <section className="architecture" id="architecture" tabIndex={-1}>
        <div>
          <h2>{t.inside}</h2>
          <p>{t.explanation}</p>
          <div className="arch-links">
            <Link to="/case-study#architecture">{t.explore} <ArrowRight aria-hidden="true" /></Link>
            <Link to="/project/diagrams#D2">{t.viewDiagram} <ArrowRight aria-hidden="true" /></Link>
          </div>
        </div>
        <figure className={active ? 'layers has-active' : 'layers'} aria-label={t.architecture}>
          <ArchitectureStack dark={dark} active={active} onHover={setHovered} onToggle={toggle} />
          <figcaption>
            {t.archLayers.map(([step]) => (
              <button key={step} type="button" {...bindLayer(step)}>
                {STACK_LABELS[step]}
              </button>
            ))}
          </figcaption>
        </figure>
      </section>
      <ol className={active ? 'arch-layers has-active' : 'arch-layers'} aria-label={t.architecture}>
        {t.archLayers.map(([step, title, stack, description]) => (
          <li key={step}>
            <button type="button" {...bindLayer(step)}>
              <span className="arch-layer-head">
                <span className="arch-step">{step}</span>
                <span className="arch-stack">{stack}</span>
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </button>
          </li>
        ))}
      </ol>
      <dl className="technologies">
        {technologies.map(([label, value, role]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              <strong>{value}</strong>
              <small>{role}</small>
            </dd>
          </div>
        ))}
      </dl>
      <section className="notes">
        <h2>{t.notes}</h2>
        <div>{t.sections.slice(1, 3).map(([id, title]) => (
          <Link to={'/case-study#' + id} key={id}>{title}<ArrowRight /></Link>
        ))}</div>
      </section>
    </>
  )
}

function Home({ t, dark, logo, p }) {
  return (
    <>
      <div className="hero">
        <p className="byline">{t.project}</p>
        <h1 tabIndex={-1}>{t.title}<br />{t.subtitle}</h1>
        <p className="intro">{t.intro}</p>
        <div className="actions">
          <DemoLink t={t} />
          <Link to="/case-study">{t.read} <ArrowUpRight /></Link>
        </div>
      </div>
      <ProjectIntro p={p} />
      <div className="preview"><Simulator preview t={t} logo={logo} /></div>
      <Architecture t={t} dark={dark} />
    </>
  )
}

function Study({ t }) {
  return (
    <article className="study">
      <p className="byline">{t.study} / S-BRO</p>
      <h1 tabIndex={-1}>{t.heading}</h1>
      <p className="intro">{t.problem}</p>
      {t.sections.map(([id, title, paragraph]) => (
        <section key={id} id={id} tabIndex={-1}>
          <h2>{title}</h2>
          <p>{paragraph}</p>
        </section>
      ))}
      <div className="actions">
        <DemoLink t={t} />
        <Link to="/">{t.overview} <ArrowRight /></Link>
      </div>
      <TrialAccount t={t.trial} />
      <Link className="study-docs" to="/project#docs">{t.docs} <ArrowRight aria-hidden="true" /></Link>
    </article>
  )
}

function PublicSite() {
  const [language, setLanguage] = usePreference('language', ['en', 'id'])
  const [theme, setTheme] = usePreference('theme', ['system', 'light', 'dark'])
  const systemDark = useSyncExternalStore(watchScheme, () => scheme.matches)
  const dark = theme === 'system' ? systemDark : theme === 'dark'
  const logo = dark ? darkLogo : lightLogo
  const t = copy[language]
  const p = projectCopy[language]
  const { pathname, hash } = useLocation()
  const path = pathname.replace(/\/+$/, '') || '/'
  const previous = useRef(null)
  const projectTitles = Object.fromEntries(Object.entries(p.docs).map(([key, [title]]) => ['/project/' + key, title]))
  const title = { '/': t.title, '/demo': t.simulator, '/case-study': t.study, '/project': p.storyTitle, ...projectTitles }[path] || t.notFound

  useLayoutEffect(() => {
    document.documentElement.lang = language
    document.title = 'S-BRO · ' + title
  }, [language, title])

  useEffect(() => {
    const changed = previous.current !== null && previous.current !== path + hash
    previous.current = path + hash
    const target = hash && document.getElementById(hash.slice(1))
    if (changed) (target || document.querySelector('h1')).focus({ preventScroll: true })
    if (target) target.scrollIntoView()
    else if (changed) window.scrollTo(0, 0)
  }, [path, hash])

  const links = [['/', t.overview], ['/demo', t.demo], ['/#architecture', t.architecture], ['/project#docs', t.docs], ['/case-study', t.study]]
  const activeRoute = path === '/project' || projectTitles[path] ? '/project#docs'
    : path === '/' && hash === '#architecture' ? '/#architecture' : path

  return (
    <div className="portfolio" data-theme={dark ? 'dark' : 'light'}>
      <a className="skip" href="#main">{t.skip}</a>
      <header id="top" tabIndex={-1}>
        <Link className="logo" to="/" aria-label={'S-BRO · ' + t.overview}><img src={logo} width="150" height="49" alt="S-BRO" /></Link>
        <nav aria-label={t.nav}>
          {links.map(([url, label]) => <Link key={url} to={url} aria-current={activeRoute === url ? 'page' : undefined}>{label}</Link>)}
        </nav>
        <div className="preferences">
          <button type="button" className="scheme" onClick={() => setTheme(dark ? 'light' : 'dark')}
            aria-label={dark ? t.toggleLight : t.toggleDark} title={dark ? t.toggleLight : t.toggleDark}>
            {dark ? <Sun /> : <Moon />}
          </button>
          <button type="button" className="language" aria-label={'EN / ID · ' + t.language}
            onClick={() => setLanguage(language === 'en' ? 'id' : 'en')}>
            <span aria-current={language === 'en'}>EN</span> / <span aria-current={language === 'id'}>ID</span>
          </button>
          <GitHub />
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home t={t} logo={logo} dark={dark} p={p} />} />
          <Route path="/demo" element={
            <div className="demo">
              <h1 tabIndex={-1}>{t.simulator}</h1>
              <p className="intro">{t.guide}</p>
              <Simulator t={t} logo={logo} />
              <Link to="/">{t.back} <ArrowRight /></Link>
            </div>
          } />
          <Route path="/project" element={<ProjectStory p={p} t={t} />} />
          {Object.keys(p.docs).map(kind => (
            <Route key={kind} path={'/project/' + kind} element={<ProjectReader p={p} kind={kind} language={language} />} />
          ))}
          <Route path="/case-study" element={<Study t={t} />} />
          <Route path="*" element={
            <div className="demo">
              <h1 tabIndex={-1}>{t.notFound}</h1>
              <Link to="/">{t.back} <ArrowRight /></Link>
            </div>
          } />
        </Routes>
      </main>
      <footer>
        <img src={logo} width="128" height="42" alt="S-BRO" />
        <span>{t.by}</span>
        <Link to="/project#docs">{t.docs}</Link>
        <GitHub />
        <label>{t.theme}
          <select value={theme} onChange={e => setTheme(e.target.value)}>
            <option value="system">{t.system}</option>
            <option value="light">{t.light}</option>
            <option value="dark">{t.dark}</option>
          </select>
        </label>
        <a href="#top">{t.top} <ArrowUp /></a>
      </footer>
    </div>
  )
}

export default function Portfolio() {
  return <BrowserRouter><PublicSite /></BrowserRouter>
}
