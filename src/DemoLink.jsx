import { ArrowUpRight, Play } from 'lucide-react'

export default function DemoLink({ t }) {
  return (
    <a className="primary" href="https://stagingwabot.web.id/" target="_blank" rel="noopener noreferrer"
      aria-label={t.tryDemo + ' · ' + t.newTab}>
      <Play size={21} fill="currentColor" aria-hidden="true" />{t.tryDemo}
      <ArrowUpRight size={18} aria-hidden="true" />
    </a>
  )
}
