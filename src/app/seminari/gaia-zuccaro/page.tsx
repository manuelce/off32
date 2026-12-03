import Officina32Bar from '@/components/Officina32Bar'
import SeminarSignup from '@/components/SeminarSignup'
import { eventBySlug } from '@/lib/events'

const works = [
  {
    title: 'DatoBello',
    text: 'Un dato al giorno, raccontato con una visualizzazione diversa ogni volta.',
    href: 'https://datobello.vercel.app/landing',
    image: '/officina32/gaia/datobello.webp',
  },
  {
    title: 'Padel Weather',
    text: 'Meteo e calendario, per scegliere quando giocare a padel.',
    href: 'https://padelweather.xyz/',
    image: '/officina32/gaia/padel-weather.webp',
  },
  {
    title: 'Padel Score',
    text: 'Il punteggio del padel, su Apple Watch.',
    href: 'https://padelscore.framer.website/',
    image: '/officina32/gaia/padel-score.webp',
  },
  {
    title: 'Branding folio',
    text: 'Una brand identity con un’anima anni ’70.',
    href: 'https://www.figma.com/proto/LQqrWbARIx0UXI0pVEpxdI/Brand-Portfolio?node-id=1-51&scaling=scale-down&starting-point-node-id=1%3A5',
    image: '/officina32/gaia/branding.webp',
  },
]

export default function GaiaSeminarPage() {
  const event = eventBySlug('seminario-gaia-zuccaro')
  if (!event) return null

  return (
    <main className="seminar">
      <Officina32Bar logoHref="/officina32" />
      <div className="seminar-body">
        <figure className="seminar-hero">
          <img
            src={event.image ?? '/officina32/gaia-zuccaro.webp'}
            alt={event.imageAlt ?? 'Gaia Zuccaro sul palco'}
          />
        </figure>

        <div className="seminar-grid">
          <header className="seminar-head">
            <p className="seminar-kicker">Seminario</p>
            <h1>Gaia Zuccaro</h1>
            <p className="seminar-by">di Officina32</p>
            <p className="seminar-role">UI design / interaction design</p>
            <p className="seminar-when">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3.5" y="5" width="17" height="15.5" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                <path d="M3.5 9.5h17M8 3.5v3M16 3.5v3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
              </svg>
              <span>
                {event.dateLabel}
                {event.timeLabel ? <><br />ore {event.timeLabel}</> : null}
              </span>
            </p>
          </header>

          <aside className="seminar-ticket">
            <p className="seminar-ticket-when">{event.dateLabel}</p>
            {event.timeLabel ? <p className="seminar-ticket-zone">ore {event.timeLabel}</p> : null}
            <SeminarSignup dateLabel={event.dateLabel} timeLabel={event.timeLabel} />
            <p className="seminar-ticket-note">
              Sarà un seminario gratuito, online su Google Meet. Basta iscriversi.
            </p>
          </aside>

          <section className="seminar-summary">
            <h2>Descrizione</h2>
            <p>
              <strong>Gaia Zuccaro</strong> è interaction designer. Progetta interfacce utente e nuove
              brand identity, e da <strong>più di 20 anni</strong> si occupa di formazione nel design.
            </p>
            <p>
              Da <strong>8 anni</strong> coordina il <strong>Master UI di Talent Garden Innovation School</strong>.
              Ha creato un <strong>corso su Learnn</strong> per chi vuole avvicinarsi alla progettazione
              di interfacce digitali.
            </p>
            <p>
              Si trova a <strong>Roma</strong> e lavora in remoto. Ai <strong>Digital Design Days 2025</strong>,
              a Palermo, è stata intervistata su design digitale e AI.
            </p>
          </section>
        </div>

        <section className="seminar-works">
          <h2>Lavori</h2>
          <ul>
            {works.map(work => (
              <li key={work.href}>
                <a href={work.href} target="_blank" rel="noreferrer">
                  <img src={work.image} alt="" />
                  <span>
                    <strong>{work.title}</strong>
                    {work.text}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <style>{`
        .seminar {
          min-height: 100vh;
          background: #F0EBE0;
          color: #1e1e1e;
          font-family: 'Axiforma', 'Helvetica Neue', sans-serif;
        }
        .seminar-body { padding: 8px 5% 96px; }
        .seminar-hero { margin: 0 0 4px; box-shadow: 10px 10px 0 #694aff; }
        .seminar-hero img {
          display: block;
          width: 100%;
          aspect-ratio: 2.15 / 1;
          object-fit: cover;
          object-position: right 28%;
          background: #0D0D0D;
        }
        .seminar-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 28px;
          margin-top: 28px;
        }
        .seminar-kicker {
          margin: 0 0 10px;
          color: #fe3812;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.2px;
        }
        .seminar h1 {
          margin: 0;
          color: #1a1a1a;
          font-size: clamp(34px, 4vw, 44px);
          font-weight: 800;
          letter-spacing: -0.8px;
          line-height: 1.05;
        }
        .seminar-by {
          margin: 14px 0 0;
          font-size: 15px;
          font-weight: 700;
        }
        .seminar-role {
          margin: 4px 0 0;
          color: #3d3d3d;
          font-size: 15px;
          line-height: 1.45;
        }
        .seminar-when {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          margin: 18px 0 0;
          color: #1a1a1a;
          font-size: 15px;
          line-height: 1.45;
        }
        .seminar-when svg {
          flex: none;
          width: 20px;
          height: 20px;
          margin-top: 1px;
        }
        .seminar-ticket {
          background: #fff;
          border: 1px solid #e4ddd2;
          box-shadow: 0 10px 28px rgba(13, 13, 13, 0.08);
          padding: 20px;
        }
        .seminar-ticket-when {
          margin: 0;
          font-size: 18px;
          font-weight: 800;
          letter-spacing: -0.3px;
          line-height: 1.3;
        }
        .seminar-ticket-zone {
          margin: 6px 0 0;
          color: #1a1a1a;
          font-size: 15px;
        }
        .seminar-ticket .seminar-signup-open {
          display: block;
          width: 100%;
          margin-top: 18px;
          text-align: center;
        }
        .seminar-ticket-note {
          margin: 14px 0 0;
          color: #5c564e;
          font-size: 13px;
          line-height: 1.5;
        }
        .seminar-summary h2 {
          margin: 8px 0 0;
          font-size: 22px;
          font-weight: 800;
          letter-spacing: -0.3px;
        }
        .seminar-summary p {
          margin: 14px 0 0;
          max-width: 68ch;
          font-size: 16px;
          line-height: 1.65;
          color: #2a2a2a;
        }
        .seminar-summary strong { font-weight: 800; color: #1a1a1a; }
        .seminar-works { margin-top: 56px; }
        .seminar-works h2 {
          margin: 0;
          font-size: 22px;
          font-weight: 800;
          letter-spacing: -0.3px;
        }
        .seminar-works ul {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
          margin: 16px 0 0;
          padding: 0;
          list-style: none;
        }
        .seminar-works a {
          display: flex;
          flex-direction: column;
          height: 100%;
          background: #fff;
          border: 1px solid #e4ddd2;
          color: inherit;
          text-decoration: none;
        }
        .seminar-works a:hover { box-shadow: 4px 4px 0 #694aff; }
        .seminar-works img {
          display: block;
          width: 100%;
          aspect-ratio: 1;
          object-fit: cover;
          background: #0D0D0D;
        }
        .seminar-works a span {
          display: flex;
          flex-direction: column;
          gap: 6px;
          padding: 14px 14px 16px;
          font-size: 13px;
          line-height: 1.45;
          color: #5c564e;
        }
        .seminar-works strong {
          color: #1a1a1a;
          font-size: 15px;
          font-weight: 800;
          letter-spacing: -0.2px;
        }
        @media (min-width: 900px) {
          .seminar-grid {
            grid-template-columns: minmax(0, 1fr) 300px;
            column-gap: 56px;
            row-gap: 36px;
            align-items: start;
          }
          .seminar-head { grid-column: 1; grid-row: 1; }
          .seminar-summary { grid-column: 1; grid-row: 2; }
          .seminar-ticket {
            grid-column: 2;
            grid-row: 1 / span 2;
            position: sticky;
            top: 24px;
          }
          .seminar-works ul {
            grid-template-columns: repeat(4, 1fr);
            gap: 16px;
          }
        }
      `}</style>
    </main>
  )
}
