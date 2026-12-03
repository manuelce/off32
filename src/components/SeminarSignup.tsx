'use client'

import { useState, type FormEvent } from 'react'

type Status = 'idle' | 'loading' | 'success' | 'error'

type SeminarSignupProps = {
  dateLabel: string | null
  timeLabel: string | null
}

export default function SeminarSignup({ dateLabel, timeLabel }: SeminarSignupProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [status, setStatus] = useState<Status>('idle')

  const when = [dateLabel, timeLabel ? `ore ${timeLabel}` : null].filter(Boolean).join(', ')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!name.trim() || !email.includes('@') || !consent || status === 'loading') return
    setStatus('loading')
    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          contactType: 'seminario',
          subject: 'Iscrizione seminario Gaia Zuccaro',
          message: `Iscrizione al seminario con Gaia Zuccaro. ${when}.`,
          when,
        }),
      })
      if (!res.ok) throw new Error('send failed')
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <p className="seminar-signup-done">
        Iscrizione inviata. Ti scriviamo a {email.trim()} i dettagli per partecipare.
      </p>
    )
  }

  return (
    <form className="seminar-signup" onSubmit={submit}>
      <label>
        Nome
        <input
          name="name"
          type="text"
          autoComplete="name"
          required
          value={name}
          onChange={event => setName(event.target.value)}
        />
      </label>
      <label>
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={event => setEmail(event.target.value)}
        />
      </label>
      <label className="seminar-signup-consent">
        <input
          type="checkbox"
          checked={consent}
          onChange={event => setConsent(event.target.checked)}
          required
        />
        <span>
          Accetto il trattamento dei dati personali e ho letto la <a href="/privacy-policy">privacy policy</a>.
        </span>
      </label>
      <button type="submit" disabled={status === 'loading'}>
        {status === 'loading' ? 'Invio…' : 'Iscriviti al seminario'}
      </button>
      {status === 'error' ? (
        <p className="seminar-signup-error">Non è partita. Riprova o scrivi a connect@off32.it.</p>
      ) : null}
      <style>{`
        .seminar-signup {
          display: grid;
          gap: 12px;
          max-width: 420px;
          margin-top: 22px;
        }
        .seminar-signup label {
          display: grid;
          gap: 6px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.4px;
        }
        .seminar-signup input[type="text"],
        .seminar-signup input[type="email"] {
          width: 100%;
          box-sizing: border-box;
          border: 1px solid #0D0D0D;
          background: #fff;
          color: #1a1a1a;
          font: inherit;
          font-size: 15px;
          font-weight: 500;
          padding: 12px 14px;
        }
        .seminar-signup-consent {
          grid-template-columns: 18px 1fr;
          align-items: start;
          gap: 10px;
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0;
          line-height: 1.45;
        }
        .seminar-signup-consent input { margin-top: 2px; }
        .seminar-signup-consent a { color: #1a1a1a; }
        .seminar-signup button {
          border: 1px solid #0D0D0D;
          background: #0D0D0D;
          color: #F0EBE0;
          font: inherit;
          font-size: 14px;
          font-weight: 700;
          padding: 14px 16px;
          cursor: pointer;
          box-shadow: 3px 3px 0 #694aff;
        }
        .seminar-signup button:disabled { cursor: wait; opacity: 0.7; }
        .seminar-signup-error,
        .seminar-signup-done {
          margin: 18px 0 0;
          max-width: 42ch;
          font-size: 15px;
          line-height: 1.5;
        }
        .seminar-signup-error { color: #fe3812; }
      `}</style>
    </form>
  )
}
