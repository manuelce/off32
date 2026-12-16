'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'

type Status = 'idle' | 'loading' | 'success' | 'error'

type SeminarSignupProps = {
  dateLabel: string | null
  timeLabel: string | null
}

export default function SeminarSignup({ dateLabel, timeLabel }: SeminarSignupProps) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [source, setSource] = useState('')
  const [consent, setConsent] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const dialogRef = useRef<HTMLDialogElement>(null)

  const when = [dateLabel, timeLabel ? `ore ${timeLabel}` : null].filter(Boolean).join(', ')

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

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
          source: source.trim(),
        }),
      })
      if (!res.ok) throw new Error('send failed')
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      {status === 'success' ? (
        <p className="seminar-signup-done">
          Iscrizione inviata. Ti scriviamo a {email.trim()} i dettagli per partecipare.
        </p>
      ) : (
        <button type="button" className="seminar-signup-open" onClick={() => setOpen(true)}>
          Iscriviti al seminario
        </button>
      )}

      <dialog
        ref={dialogRef}
        className="seminar-signup-dialog"
        onClose={() => setOpen(false)}
        onClick={event => {
          if (event.target === dialogRef.current) setOpen(false)
        }}
      >
        <div className="seminar-signup-panel">
          <button type="button" className="seminar-signup-close" onClick={() => setOpen(false)}>
            Chiudi
          </button>
          {status === 'success' ? (
            <p className="seminar-signup-done">
              Iscrizione inviata. Ti scriviamo a {email.trim()} i dettagli per partecipare.
            </p>
          ) : (
            <form className="seminar-signup" onSubmit={submit}>
              <p className="seminar-signup-when">{when}</p>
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
              <label>
                Come hai scoperto l&apos;evento?
                <input
                  name="source"
                  type="text"
                  maxLength={200}
                  value={source}
                  onChange={event => setSource(event.target.value)}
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
            </form>
          )}
        </div>
      </dialog>

      <style>{`
        .seminar-signup-open {
          display: inline-block;
          margin-top: 22px;
          border: 1px solid #0D0D0D;
          background: #0D0D0D;
          color: #F0EBE0;
          font: inherit;
          font-size: 14px;
          font-weight: 700;
          padding: 14px 18px;
          cursor: pointer;
          box-shadow: 3px 3px 0 #694aff;
        }
        .seminar-signup-dialog {
          position: fixed;
          inset: 0;
          margin: auto;
          height: fit-content;
          border: 1px solid #0D0D0D;
          background: #fff;
          color: #1a1a1a;
          padding: 0;
          max-width: 440px;
          width: calc(100% - 32px);
          box-shadow: 10px 10px 0 #694aff;
        }
        .seminar-signup-dialog::backdrop { background: rgba(13, 13, 13, 0.45); }
        .seminar-signup-panel { position: relative; padding: 28px 22px 22px; }
        .seminar-signup-close {
          position: absolute;
          top: 12px;
          right: 12px;
          border: 0;
          background: transparent;
          color: #1a1a1a;
          font: inherit;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.4px;
          cursor: pointer;
        }
        .seminar-signup { display: grid; gap: 12px; }
        .seminar-signup-when {
          margin: 0 28px 4px 0;
          font-size: 15px;
          font-weight: 800;
          line-height: 1.35;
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
        .seminar-signup-dialog .seminar-signup-done { margin: 8px 28px 0 0; }
        .seminar-signup-error { color: #fe3812; }
      `}</style>
    </>
  )
}
