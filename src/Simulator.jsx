import { useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, Check, Clock3, MapPin, MessageCircle, MonitorPlay, RotateCcw, Workflow } from 'lucide-react'
import DemoLink from './DemoLink'
import TrialAccount from './TrialAccount'

const topics = ['hours', 'location']

export default function Simulator({ t, logo, preview = false }) {
  const [params, setParams] = useSearchParams()
  const live = params.get('panel') === 'live'
  const flowParams = new URLSearchParams(params)
  flowParams.delete('panel')

  function switchPanel(showLive) {
    if (showLive === live) return
    if (!showLive) return setParams(flowParams)
    const next = new URLSearchParams(params)
    next.set('panel', 'live')
    setParams(next)
  }

  return (
    <section className="flow" aria-label={t.sample}>
      <div className="flow-side" role="group" aria-label={t.sample}>
        <img src={logo} alt="S-BRO" width="138" height="45" />
        <p>{t.sample}</p>
        <button type="button" aria-pressed={live} aria-controls="workspace-panel" onClick={() => switchPanel(true)}>
          <MonitorPlay aria-hidden="true" />Live Demo
        </button>
        <button type="button" aria-pressed={!live} aria-controls="workspace-panel" onClick={() => switchPanel(false)}>
          <Workflow aria-hidden="true" />{t.flow}
        </button>
        <Link className="show-messages" to={{ search: flowParams.toString(), hash: '#messages' }}>
          <MessageCircle aria-hidden="true" />{t.messages}
        </Link>
      </div>
      {live ? (
        <div className="flow-main live-demo" id="workspace-panel">
          <div className="flow-head">
            <h2>Live Demo</h2>
            <MonitorPlay aria-hidden="true" />
            <span>stagingwabot.web.id</span>
          </div>
          <div className="live-access">
            <TrialAccount t={t.trial} heading />
            <DemoLink t={t} />
          </div>
        </div>
      ) : <ChatbotFlow t={t} preview={preview} />}
    </section>
  )
}

function ChatbotFlow({ t, preview }) {
  const [params, setParams] = useSearchParams()
  const firstChoice = useRef(null)
  const requested = params.get('topic')
  const selected = preview ? 'hours' : topics.includes(requested) ? requested : null
  const reply = t[selected]

  function reset() {
    setParams({})
    firstChoice.current?.focus()
  }

  return (
    <>
      <div className="flow-main" id="workspace-panel">
        <div className="flow-head">
          <h2>{t.flow}</h2>
          <Workflow aria-hidden="true" />
          <span id="pick">{t.choose}</span>
        </div>
        <div className="flow-map" role="group" aria-labelledby="pick">
          <div className="trigger">
            <MessageCircle aria-hidden="true" />
            <div><strong>{t.incoming}</strong><small>{t.trigger}</small></div>
          </div>
          <svg className="connectors" viewBox="0 0 100 200" preserveAspectRatio="none" aria-hidden="true">
            <path className={selected === 'hours' ? 'chosen' : ''} d="M0 100H29Q50 100 50 80V70Q50 50 70 50H100" />
            <path className={selected === 'location' ? 'chosen' : ''} d="M0 100H29Q50 100 50 120V130Q50 150 70 150H100" />
          </svg>
          {topics.map((key, i) => {
            const Icon = i === 0 ? Clock3 : MapPin
            const active = selected === key
            const content = (
              <>
                <Icon className="topic-icon" aria-hidden="true" />
                <span><strong>{t[key].title}</strong><small>{t[key].detail}</small></span>
                {active ? <Check className="tick" aria-hidden="true" /> : <ArrowRight className="branch-arrow" aria-hidden="true" />}
              </>
            )
            if (preview) return (
              <Link key={key} className="topic" data-example={active} to={'/demo?topic=' + key}>
                {content}
              </Link>
            )
            return (
              <button type="button" key={key} ref={i === 0 ? firstChoice : null}
                className="topic" aria-pressed={active} onClick={() => !active && setParams({ topic: key })}>
                {content}
              </button>
            )
          })}
        </div>
      </div>
      <div className="conversation" id="messages" tabIndex={-1}>
        <div className="flow-head">
          <h2><MessageCircle aria-hidden="true" />Simulator</h2>
          {!preview && reply && <button type="button" className="reset" onClick={reset}>{t.reset}<RotateCcw size={19} /></button>}
        </div>
        <div className="dialogue" role="status" aria-atomic="true">
          {reply ? (
            <div key={selected}>
              <p className="question">{reply.question}</p>
              <p className="answer">{reply.answer}</p>
              <small>{t.reply}</small>
            </div>
          ) : <div className="no-reply"><strong>{t.empty}</strong><p>{t.hint}</p></div>}
        </div>
        <p className="local">{t.local}</p>
      </div>
    </>
  )
}
