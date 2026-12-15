import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowLeft, ArrowRight, Download, Maximize2, Minus, Network, Plus, Printer, X } from 'lucide-react'

import './requirements.css'
import sizes from './assets/diagrams/sizes.json'

const documents = import.meta.glob('./documents/{BRD,PRD}-{id,en}.md', { eager: true, import: 'default', query: '?raw' })
const gallery = import.meta.glob('./assets/diagrams/{id,en}-{1,2,3,4}.svg', { eager: true, import: 'default', query: '?url' })
const sectionNumbers = { 1: '3.1', 2: '3.3', 3: '3.6.2', 4: '3.7' }
const sources = {
  4: { fr: 'FR-03', tests: 'TC-MSG-01' },
  1: { fr: 'FR-19', tests: 'TC-OPT-01' },
  2: { fr: 'FR-12', tests: 'TC-UI-03' },
  3: { fr: 'FR-25', tests: 'TC-AUTH-03, TC-AUTH-04' },
}

const keys = ['brd', 'prd', 'srs', 'diagrams']
const diagramsByRequirement = { 4: [2, 3], 1: [3, 4], 2: [4], 3: [1, 2] }
const requirements = [4, 1, 2, 3]
const diagrams = [1, 2, 3, 4]

function code(key, number) {
  if (key === 'diagrams') return 'D' + number
  return key[0].toUpperCase() + 'R-0' + number
}

// Keep existing portfolio deep links while displaying the original SDLC references.
function reference(key, number) {
  if (key === 'diagrams') return sectionNumbers[number]
  if (key === 'srs') return sources[number].fr
  return code(key, number)
}

function DocList({ p }) {
  return (
    <div className="doc-list">
      {keys.map(key => (
        <Link key={key} to={'/project/' + key}>
          <span>{key === 'diagrams' ? <Network aria-hidden="true" /> : key.toUpperCase()}</span>
          {p.docs[key][0]}
          <ArrowRight aria-hidden="true" />
        </Link>
      ))}
    </div>
  )
}

export function ProjectIntro({ p }) {
  return (
    <section className="project-intro">
      <div>
        <h2>{p.teaser}</h2>
        <p>{p.question}</p>
        <Link to="/project">{p.storyLink} <ArrowRight aria-hidden="true" /></Link>
      </div>
      <div>
        <h3>{p.index}</h3>
        <DocList p={p} />
      </div>
    </section>
  )
}

export function ProjectStory({ p, t }) {
  return (
    <article className="project-story">
      <p className="byline">{t.project}</p>
      <h1 tabIndex={-1}>{p.storyTitle}</h1>
      <Link to="#docs">{p.index} <ArrowDown aria-hidden="true" /></Link>
      {p.story.map(line => <p key={line}>{line}</p>)}
      <section id="docs" tabIndex={-1}>
        <h2>{p.index}</h2>
        <p>{p.intro}</p>
        <DocList p={p} />
        <p>{p.scenario} {p.detail}</p>
        <Link to="/case-study">{p.studyLink} <ArrowRight aria-hidden="true" /></Link>
      </section>
    </article>
  )
}

function Diagram({ p, number, language }) {
  const dialog = useRef(null)
  const viewport = useRef(null)
  const [zoom, setZoom] = useState(100)
  const [title, summary] = p.diagrams[number]
  const key = language + '-' + number
  const url = gallery['./assets/diagrams/' + key + '.svg']
  const [width, height] = sizes[key]

  function open() {
    setZoom(100)
    dialog.current.showModal()
    viewport.current.scrollTo(0, 0)
  }

  return (
    <>
      <p>{summary}</p>
      <figure className="doc-diagram">
        <button type="button" aria-haspopup="dialog" onClick={open} aria-label={p.zoom + ' · ' + title}>
          <img src={url} alt={title} width={width} height={height} loading="lazy" />
          <span><Maximize2 size={18} aria-hidden="true" />{p.zoom}</span>
        </button>
      </figure>
      <dialog ref={dialog} className="diagram-zoom" aria-label={title}>
        <form method="dialog">
          <strong>{title}</strong>
          <button type="submit" aria-label={p.close}><X aria-hidden="true" /></button>
        </form>
        <div className="zoom-tools">
          <button type="button" aria-label={p.zoomOut} disabled={zoom <= 25}
            onClick={() => setZoom(Math.max(25, zoom - 25))}><Minus aria-hidden="true" /></button>
          <output>{zoom}%</output>
          <button type="button" aria-label={p.zoomIn} disabled={zoom >= 300}
            onClick={() => setZoom(Math.min(300, zoom + 25))}><Plus aria-hidden="true" /></button>
          <button type="button" className="fit" onClick={() => {
            setZoom(Math.min(300, Math.floor(viewport.current.clientWidth * 100 / width)))
          }}>{p.fit}</button>
        </div>
        <div ref={viewport} className="diagram-scroll" tabIndex={0} role="region" aria-label={title}>
          <img src={url} alt={title} width={width} height={height} loading="lazy" style={{ width: width * zoom / 100 }} />
        </div>
      </dialog>
    </>
  )
}

function TraceLinks({ p, kind, number }) {
  const links = kind === 'diagrams'
    ? requirements.filter(n => diagramsByRequirement[n].includes(number)).map(n => ['srs', n])
    : [...keys.slice(0, 3).filter(key => key !== kind && (key !== 'srs' || sources[number])).map(key => [key, number]),
      ...(diagramsByRequirement[number] || []).map(n => ['diagrams', n])]
  return (
    <div className="trace-links">
      <span>{p.related}</span>
      {links.map(([key, n]) => {
        const id = code(key, n)
        return <Link key={id} to={'/project/' + key + '#' + id}>{reference(key, n)}<ArrowRight size={16} aria-hidden="true" /></Link>
      })}
    </div>
  )
}

// Use the downloadable Markdown as the single source for both readers.
// Chapters contain plain paragraphs, subheadings and flat lists. Render text only.
function chapters(markdown) {
  const [header, ...parts] = markdown.trim().replaceAll('\r\n', '\n').split('\n## ')
  const [, edition, intro] = header.split('\n\n')
  const rows = parts.map((part, i) => {
    const [title, ...blocks] = part.trim().split('\n\n')
    const label = title.match(/^(?:BR|PR)-\d{2}/)?.[0]
    return {
      id: label || (i === 0 ? 'overview' : 'evaluation'),
      name: label ? title.slice(label.length + 1) : title,
      label, number: label && Number(label.slice(3)), blocks,
    }
  })
  return { edition, intro, rows }
}

function DocumentText({ blocks }) {
  return blocks.map(block => {
    if (block.startsWith('### ')) return <h3 key={block}>{block.slice(4)}</h3>
    if (block.startsWith('- ')) return (
      <ul key={block}>{block.slice(2).split('\n- ').map(item => {
        const ac = item.match(/^AC-\d{2}[A-Z]\. /)?.[0]
        return <li key={item}>{ac && <strong>{ac}</strong>}{item.slice(ac?.length || 0)}</li>
      })}</ul>
    )
    if (/^(Rujukan|Reference) /.test(block)) return <p className="requirement-source" key={block}>{block}</p>
    return <p key={block}>{block}</p>
  })
}

export function ProjectReader({ p, kind, language }) {
  const index = keys.indexOf(kind)
  const [title, summary] = p.docs[kind]
  const filename = kind.toUpperCase() + '-' + language + '.md'
  const markdown = documents['./documents/' + filename]
  const doc = markdown && chapters(markdown)
  const isDiagram = kind === 'diagrams'
  const rows = doc?.rows ?? (isDiagram ? diagrams : requirements).map(n => ({
    number: n, id: code(kind, n), label: reference(kind, n),
    name: isDiagram ? p.diagrams[n][0] : p.srs[n][0],
  }))
  const date = new Intl.DateTimeFormat(language, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date('2026-12-15'))
  return (
    <article className={doc ? 'reader requirements' : 'reader'}>
      <Link to="/project#docs"><ArrowLeft size={19} aria-hidden="true" />{p.index}</Link>
      <p className="byline">{doc ? <>{kind.toUpperCase()} · {doc.edition}</> : <>{isDiagram ? p.diagramsLabel : kind.toUpperCase()} · {p.edition} · <time dateTime="2026-12-15">{date}</time></>}</p>
      <h1 tabIndex={-1}>{title}</h1>
      <p className="intro">{doc?.intro ?? summary}</p>
      {doc && <div className="document-actions">
        <a href={'data:text/markdown;charset=utf-8,' + encodeURIComponent(markdown)} download={'S-BRO-' + filename}>
          <Download size={18} aria-hidden="true" />{p.download}
        </a>
        <button type="button" onClick={() => window.print()}><Printer size={18} aria-hidden="true" />{p.print}</button>
      </div>}
      <div className="reader-body">
        <aside aria-label={p.contents}>
          <strong>{p.contents}</strong>
          {rows.map(({ id, name, label }) => <Link key={id} to={'#' + id}>{label && <span>{label}</span>}{name}</Link>)}
        </aside>
        <div>
          {isDiagram && <p className="doc-example">{p.sourceNote}</p>}
          {rows.map(({ id, name, label, number, blocks }) => (
            <section key={id} id={id} tabIndex={-1}>
              <h2 data-code={label}>{label && <Link to={'#' + id}>{label}</Link>}{name}</h2>
              {doc ? <DocumentText blocks={blocks} /> : isDiagram ? <Diagram p={p} number={number} language={language} /> : (
                <>
                  {kind === 'srs' && <div className="source-ref">{p.priority} · {p.testRef} {sources[number].tests}</div>}
                  <p>{p.srs[number][1]}</p>
                  <h3>{p.exampleTest}</h3>
                  <p>{p.srs[number][2]}</p>
                </>
              )}
              {number && <TraceLinks kind={kind} number={number} p={p} />}
            </section>
          ))}
          <Link className="reader-next" to={isDiagram ? '/case-study' : '/project/' + keys[index + 1]}>
            {isDiagram ? p.studyLink : p.docs[keys[index + 1]][0]} <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  )
}
