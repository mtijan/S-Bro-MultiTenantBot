import { useEffect, useState } from 'react'
import { Check, Copy, Eye, EyeOff, KeyRound } from 'lucide-react'
import './trial.css'

// Public demo credentials only. Vite includes these values in the browser build.
const user = import.meta.env.VITE_PUBLIC_TRIAL_USER
const password = import.meta.env.VITE_PUBLIC_TRIAL_PASSWORD

export default function TrialAccount({ t, heading = false }) {
  const [visible, setVisible] = useState(false)
  const [notice, setNotice] = useState(null)

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(null), 3000)
    return () => clearTimeout(timer)
  }, [notice])

  if (!user || !password) return null

  async function copyField(field) {
    try {
      await navigator.clipboard.writeText(field === 'user' ? user : password)
      setNotice({ field })
    } catch {
      if (field === 'password') setVisible(true)
      setNotice({ error: true })
    }
  }

  function copyButton(field, label) {
    const Icon = notice?.field === field ? Check : Copy
    return (
      <button type="button" onClick={() => copyField(field)} aria-label={label} title={label}>
        <Icon size={17} aria-hidden="true" />
      </button>
    )
  }

  const EyeIcon = visible ? EyeOff : Eye
  const toggle = visible ? t.hide : t.show
  return (
    <div className="trial" role="group" aria-label={t.account}>
      {heading && <h3>{t.account}</h3>}
      <div className="trial-fields">
        <div className="trial-field">
          <div><span>{t.username}</span><strong dir="ltr">{user}</strong></div>
          {copyButton('user', t.copyUser)}
        </div>
        <div className="trial-field">
          <div><span>{t.password}</span><strong dir="ltr">{visible ? password : '••••••••••'}</strong></div>
          <button className="trial-eye" type="button" aria-label={toggle} title={toggle}
            onClick={() => setVisible(!visible)}><EyeIcon size={18} aria-hidden="true" /></button>
          {copyButton('password', t.copyPassword)}
        </div>
      </div>
      <p role="status">
        <KeyRound size={15} aria-hidden="true" />
        {notice?.error ? t.copyError : notice ? t.copied[notice.field] : t.note}
      </p>
    </div>
  )
}
