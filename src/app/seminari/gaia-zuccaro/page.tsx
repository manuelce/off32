import { PARTICIPATION_NOTE, WHATSAPP_INVITE_URL } from '@/lib/community'
import { eventBySlug, eventWhen } from '@/lib/events'

export default function GaiaSeminarPage() {
  const event = eventBySlug('seminario-gaia-zuccaro')
  if (!event) return null

  return (
    <main className="seminar">
      <a className="seminar-back" href="/officina32">← Officina32</a>
      <article className="seminar-sheet">
        <div className="seminar-photo">
          <img src={event.image ?? '/officina32/gaia-zuccaro.webp'} alt={event.imageAlt ?? 'Gaia Zuccaro sul palco'} />
        </div>
        <div className="seminar-copy">
          <p className="seminar-kicker">Seminario</p>
          <h1>Gaia Zuccaro</h1>
          <p className="seminar-role">UI design / interaction design</p>
          <p className="seminar-when">{eventWhen(event)}</p>
          <p>{event.summary}</p>
          <p>{PARTICIPATION_NOTE}</p>
          <a className="seminar-join" href={WHATSAPP_INVITE_URL} target="_blank" rel="noreferrer">
            Entra nella community
          </a>
        </div>
      </article>
      <style>{`
        .seminar {
          min-height: 100vh;
          background: #F0EBE0;
          color: #0D0D0D;
          font-family: 'Axiforma', 'Helvetica Neue', sans-serif;
          padding: 28px 5% 80px;
        }
        .seminar-back {
          display: inline-block;
          margin-bottom: 22px;
          color: #0D0D0D;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.4px;
          text-transform: uppercase;
          text-decoration: none;
        }
        .seminar-sheet {
          display: grid;
          grid-template-columns: 1fr;
          background: #fff;
          border: 1px solid #0D0D0D;
          box-shadow: 10px 10px 0 #0D0D0D;
        }
        .seminar-photo img {
          display: block;
          width: 100%;
          height: 320px;
          object-fit: cover;
          object-position: right 28%;
        }
        .seminar-copy { padding: 28px 22px 32px; }
        .seminar-kicker {
          margin: 0 0 10px;
          color: #fe3812;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.8px;
          text-transform: uppercase;
        }
        .seminar h1 {
          margin: 0;
          font-family: 'Canela', Georgia, serif;
          font-weight: 300;
          font-size: clamp(48px, 8vw, 84px);
          letter-spacing: -2px;
          line-height: 0.92;
        }
        .seminar-role {
          margin: 12px 0 0;
          font-family: 'Canela', Georgia, serif;
          font-weight: 300;
          font-size: clamp(22px, 3vw, 32px);
          letter-spacing: -0.4px;
        }
        .seminar-when {
          margin: 18px 0 0;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.4px;
        }
        .seminar-copy p:not(.seminar-kicker):not(.seminar-role):not(.seminar-when) {
          margin: 16px 0 0;
          max-width: 62ch;
          font-size: 16px;
          line-height: 1.7;
          color: #3a3a3a;
        }
        .seminar-join {
          display: inline-block;
          margin-top: 28px;
          background: #0D0D0D;
          color: #9fff00;
          border: 1px solid #0D0D0D;
          box-shadow: 3px 3px 0 #694aff;
          text-decoration: none;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          padding: 14px 18px;
        }
        @media (min-width: 900px) {
          .seminar-sheet { grid-template-columns: minmax(280px, 0.9fr) 1.1fr; }
          .seminar-photo img { height: 100%; min-height: 520px; }
          .seminar-copy { padding: 48px 40px; }
        }
      `}</style>
    </main>
  )
}
