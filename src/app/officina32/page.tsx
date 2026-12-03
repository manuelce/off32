import Image from 'next/image'
import Officina32Bar from '@/components/Officina32Bar'
import Officina32Program from '@/components/Officina32Program'
import { EventsJsonLd } from '@/components/ServiceJsonLd'
import {
  COMMUNITY_BIO_MENTION,
  COMMUNITY_BOARD,
  COMMUNITY_GROUP,
  COMMUNITY_NAME,
  INSTAGRAM_HANDLE,
  INSTAGRAM_LINE,
  INSTAGRAM_URL,
  WHATSAPP_INVITE_URL,
} from '@/lib/community'
import { events } from '@/lib/events'
import { OFFICINA_POLAROIDS } from '@/lib/officina32-polaroids'
import { SITE_URL } from '@/lib/seo'

const CREAM = '#F0EBE0'
const INK = '#0D0D0D'
const RED = '#fe3812'
const PURPLE = '#694aff'
const LIME = '#9fff00'
const PAPER = '#fff'

export default function Officina32Page() {
  const pageLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Officina32 · OFF32 community',
    url: `${SITE_URL}/officina32`,
    description: INSTAGRAM_LINE,
    isPartOf: { '@type': 'WebSite', name: 'OFF32', url: SITE_URL },
  }

  return (
    <main className="officina32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageLd) }} />
      <EventsJsonLd events={events.filter(event => event.kind === 'meet-up' || event.kind === 'seminario')} />

      <Officina32Bar showLogo={false} />

      <section className="officina32-stage" aria-label="Officina32">
        <span className="officina32-shape is-plus" aria-hidden="true" />
        <span className="officina32-shape is-disc" aria-hidden="true" />
        <span className="officina32-shape is-burst" aria-hidden="true" />
        <p className="officina32-tag is-left">Community</p>
        <p className="officina32-tag is-workshop">workshop</p>
        <p className="officina32-tag is-right">meet-up</p>
        <img className="officina32-word" src="/officina32/logo.svg" alt="Officina32" />
      </section>

      <section className="officina32-hero">
        <div className="officina32-hero-copy">
          <p className="officina32-kicker">Community</p>
          <h1 className="officina32-line">{INSTAGRAM_LINE}</h1>
          <p className="officina32-members">
            Organizziamo meet-up, seminari e workshop, sia online che offline. Valorizziamo la condivisione, lo stare insieme e i rapporti umani.
          </p>
          <a className="officina32-join" href={WHATSAPP_INVITE_URL} target="_blank" rel="noreferrer">
            Entra nella community
          </a>
        </div>
        <figure className="officina32-hero-figure">
          <div className="officina32-slate" aria-hidden="true" />
          <ul className="officina32-polaroids">
            {OFFICINA_POLAROIDS.map(item => (
              <li
                key={item.src}
                className={item.mobileTop == null ? 'officina32-polaroid is-wide' : 'officina32-polaroid'}
                style={{
                  top: `${item.top}%`,
                  left: `${item.left}%`,
                  zIndex: item.z,
                  ['--rot' as string]: `${item.rotate}deg`,
                  ['--mt' as string]: item.mobileTop == null ? undefined : `${item.mobileTop}%`,
                  ['--ml' as string]: item.mobileLeft == null ? undefined : `${item.mobileLeft}%`,
                }}
              >
                <Image
                  src={item.src}
                  alt={`Segnaposto: ritratto di fantasia, ${item.name}.`}
                  width={420}
                  height={560}
                  sizes="(max-width: 900px) 28vw, 12vw"
                />
                <span>{item.name}</span>
              </li>
            ))}
          </ul>
          <span className="officina32-sticker">community</span>
        </figure>
      </section>

      <Officina32Program />

      <section className="officina32-community" aria-labelledby="officina32-manifesto">
        <div className="officina32-community-head">
          <p className="officina32-kicker">Manifesto</p>
          <h2 id="officina32-manifesto">{INSTAGRAM_LINE}</h2>
        </div>
        <div className="officina32-grid">
          <article>
            <p className="officina32-card-kicker">Per chi è</p>
            <h3>Uno spazio per conoscersi</h3>
            <p>Per chi vuole uno spazio di confronto, dove le idee diventano progetti. Facciamo seminari, workshop e meet-up con professionisti, e vogliamo creare connessioni sane.</p>
          </article>
          <article>
            <p className="officina32-card-kicker">Come si entra</p>
            <h3>Instagram e WhatsApp</h3>
            <p>Scrivici su Instagram {INSTAGRAM_HANDLE}. Nella bio trovi {COMMUNITY_BIO_MENTION}. L’invito alla community WhatsApp «{COMMUNITY_NAME}» è qui sotto.</p>
            <div className="officina32-actions">
              <a className="officina32-back" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram</a>
              <a className="officina32-join is-compact" href={WHATSAPP_INVITE_URL} target="_blank" rel="noreferrer">Entra nella community</a>
            </div>
          </article>
          <article>
            <p className="officina32-card-kicker">Cosa c’è dentro</p>
            <h3>{COMMUNITY_BOARD}</h3>
            <p>La bacheca della community {COMMUNITY_NAME}.</p>
            <p className="officina32-group"><strong>Gruppo. </strong>«{COMMUNITY_GROUP}»</p>
          </article>
        </div>
      </section>

      <section className="officina32-close">
        <div>
          <p className="officina32-kicker is-light">community</p>
          <img className="officina32-close-logo" src="/officina32/logo.svg" alt="Officina32" />
          <p>Officina32 è la community di OFF32. Organizziamo meet-up, seminari e workshop, sia online che offline. Valorizziamo la condivisione, lo stare insieme e i rapporti umani.</p>
        </div>
        <a className="officina32-back is-on-dark" href="/">Scopri OFF32</a>
      </section>

      <style>{`
        .officina32 {
          min-height: 100vh;
          background: ${CREAM};
          color: ${INK};
          font-family: 'Axiforma', 'Helvetica Neue', sans-serif;
          overflow-x: clip;
        }
        .officina32 > .officina32-bar {
          background: ${PURPLE};
        }
        .officina32 > .officina32-bar .officina32-back {
          background: ${CREAM};
          box-shadow: 3px 3px 0 ${RED};
        }
        .officina32-stage {
          position: relative;
          overflow: hidden;
          background: ${PURPLE};
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 9vh 0 10vh;
        }
        .officina32-word {
          position: relative;
          z-index: 2;
          display: block;
          width: min(1320px, 108%);
          height: auto;
        }
        .officina32-shape { position: absolute; z-index: 3; }
        .officina32-shape.is-plus {
          top: 22%;
          left: 4%;
          width: 88px;
          height: 88px;
          background:
            linear-gradient(${CREAM}, ${CREAM}) center / 26px 100% no-repeat,
            linear-gradient(${CREAM}, ${CREAM}) center / 100% 26px no-repeat;
          transform: rotate(-18deg);
        }
        .officina32-shape.is-disc {
          top: 14%;
          right: 8%;
          width: 108px;
          height: 108px;
          border-radius: 50%;
          background: ${LIME};
        }
        .officina32-shape.is-burst {
          right: 6%;
          bottom: 12%;
          width: 92px;
          height: 92px;
          background: ${LIME};
          clip-path: polygon(50% 0, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);
        }
        .officina32-tag {
          position: absolute;
          z-index: 4;
          margin: 0;
          background: ${LIME};
          color: ${INK};
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.2px;
          padding: 8px 14px;
          box-shadow: 4px 4px 0 ${INK};
        }
        .officina32-tag.is-left {
          left: 7%;
          bottom: 16%;
          transform: rotate(-12deg);
        }
        .officina32-tag.is-workshop {
          right: 16%;
          bottom: 18%;
          transform: rotate(10deg);
        }
        .officina32-tag.is-right {
          right: 8%;
          top: 18%;
          background: ${CREAM};
          transform: rotate(14deg);
        }
        .officina32-back {
          display: inline-block;
          border: 1px solid ${INK};
          color: ${INK};
          text-decoration: none;
          font-size: 12px;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          padding: 14px 22px;
          background: transparent;
          box-shadow: 3px 3px 0 ${PURPLE};
        }
        .officina32-back.is-on-dark {
          background: ${CREAM};
          border-color: ${INK};
          color: ${INK};
          box-shadow: 3px 3px 0 ${RED};
        }
        .officina32-kicker {
          margin: 0 0 10px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          color: ${RED};
        }
        .officina32-kicker.is-light { color: ${LIME}; }
        .officina32-hero {
          display: grid;
          grid-template-columns: 1fr;
          gap: 28px;
          padding: 72px 5% 36px;
          align-items: end;
        }
        .officina32-line {
          margin: 0;
          max-width: 16ch;
          font-family: 'Canela', Georgia, serif;
          font-weight: 300;
          font-size: clamp(28px, 7vw, 40px);
          line-height: 1.08;
          letter-spacing: -0.6px;
        }
        .officina32-members {
          margin: 14px 0 0;
          max-width: 42ch;
          font-size: 16px;
          line-height: 1.55;
          color: #3a3a3a;
        }
        .officina32-join {
          display: inline-block;
          margin-top: 20px;
          background: ${INK};
          color: ${LIME};
          text-decoration: none;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.6px;
          text-transform: uppercase;
          padding: 16px 18px;
          border: 2px solid ${INK};
          box-shadow: 6px 6px 0 ${PURPLE};
        }
        .officina32-join.is-compact { margin-top: 0; font-size: 12px; padding: 14px 16px; }
        @font-face {
          font-family: 'Caveat';
          src: url('/fonts/Caveat-Regular.woff2') format('woff2');
          font-weight: 400 700;
          font-style: normal;
          font-display: swap;
        }
        .officina32-hero-figure {
          position: relative;
          margin: 0;
          aspect-ratio: 1 / 1;
          border: 1px solid ${INK};
          box-shadow: 10px 10px 0 ${PURPLE};
          background: #242424;
          overflow: hidden;
        }
        .officina32-slate {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse at 18% 0%, rgba(255,255,255,0.07), transparent 42%),
            radial-gradient(ellipse at 90% 100%, rgba(0,0,0,0.35), transparent 46%),
            repeating-linear-gradient(0deg, rgba(255,255,255,0.025) 0 1px, transparent 1px 4px),
            #2a2a2a;
        }
        .officina32-polaroids {
          position: absolute;
          inset: 0;
          margin: 0;
          padding: 0;
          list-style: none;
        }
        .officina32-polaroid {
          position: absolute;
          width: 30%;
          margin: 0;
          padding: 5px 5px 0;
          background: #f6f3ec;
          box-shadow: 0 10px 18px rgba(0,0,0,0.38);
          transform: rotate(var(--rot));
        }
        .officina32-polaroid img {
          display: block;
          width: 100%;
          height: auto;
          aspect-ratio: 3 / 4;
          object-fit: cover;
        }
        .officina32-polaroid span {
          display: block;
          padding: 1px 4px 7px;
          font-family: 'Caveat', cursive;
          font-size: 18px;
          line-height: 1;
          text-align: center;
          color: #1c1c1c;
        }
        .officina32-sticker {
          position: absolute;
          z-index: 30;
          top: 14px;
          right: 14px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          background: ${RED};
          color: ${CREAM};
          padding: 10px 14px;
          border: 2px solid ${INK};
          box-shadow: 5px 5px 0 ${INK};
          transform: rotate(6deg);
          font-size: 16px;
          font-weight: 800;
          letter-spacing: 0.2px;
          text-transform: none;
        }
        .officina32-calendar,
        .officina32-community { padding: 56px 5% 8px; }
        .officina32-calendar-head,
        .officina32-community-head { max-width: 46rem; }
        .officina32 h2 {
          margin: 0;
          font-family: 'Canela', Georgia, serif;
          font-weight: 300;
          font-size: clamp(40px, 6vw, 72px);
          letter-spacing: -1.6px;
          line-height: 0.96;
        }
        .officina32-lead {
          margin: 16px 0 0;
          max-width: 62ch;
          font-size: 16px;
          line-height: 1.65;
          color: #3a3a3a;
        }
        .officina32-filters { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 22px; }
        .officina32-filter {
          border: 1px solid ${INK};
          background: transparent;
          color: ${INK};
          padding: 8px 12px;
          font-family: inherit;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          cursor: pointer;
        }
        .officina32-filter.is-on { background: ${PURPLE}; border-color: ${PURPLE}; color: ${CREAM}; }
        .officina32-era { margin-top: 36px; }
        .officina32-era h3 {
          margin: 0;
          font-family: 'Canela', Georgia, serif;
          font-weight: 300;
          font-size: clamp(32px, 4vw, 48px);
          letter-spacing: -1px;
          line-height: 1;
        }
        .officina32-board {
          display: grid;
          grid-template-columns: 1fr;
          gap: 16px;
          margin-top: 28px;
          align-items: stretch;
        }
        .officina32-empty {
          margin: 0;
          padding: 18px 20px;
          border: 1px solid ${INK};
          background: ${PAPER};
          box-shadow: 6px 6px 0 ${PURPLE};
          font-size: 15px;
          line-height: 1.5;
          color: #3a3a3a;
        }
        .officina32-card,
        .officina32-sheet,
        .officina32-grid article {
          background: ${PAPER};
          border: 1px solid ${INK};
          box-shadow: 7px 7px 0 ${INK};
          min-width: 0;
        }
        .officina32-card { display: flex; flex-direction: column; height: 100%; }
        .officina32-board .officina32-slab {
          position: relative;
          align-self: flex-start;
          width: fit-content;
          max-width: 100%;
          margin: 0 12px 12px 0;
          background: ${CREAM};
          color: ${INK};
          border: 1px solid ${INK};
          padding: 8px 14px 10px;
          line-height: 0.95;
        }
        .officina32-board .officina32-slab::before,
        .officina32-board .officina32-slab::after {
          content: '';
          position: absolute;
          pointer-events: none;
          border: 1px solid ${INK};
        }
        .officina32-board .officina32-slab::before {
          left: calc(100% + 1px);
          top: -1px;
          width: 10px;
          height: calc(100% + 9px);
          background: #e4dcd0;
          clip-path: polygon(0 0, 0 calc(100% - 8px), 100% 100%, 100% 8px);
        }
        .officina32-board .officina32-slab::after {
          left: -1px;
          top: calc(100% + 1px);
          width: calc(100% + 10px);
          height: 9px;
          background: #d4cbbd;
          clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 100%, 8px 100%);
        }
        .officina32-sheet {
          display: grid;
          grid-template-columns: 1fr;
          margin-top: 20px;
        }
        .officina32-card-photo {
          position: relative;
          overflow: hidden;
          height: 220px;
          display: flex;
          align-items: flex-end;
          padding: 16px;
          border-bottom: 1px solid ${INK};
          background: ${INK};
        }
        .officina32-card-photo::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, rgba(13, 13, 13, 0.45) 0%, rgba(13, 13, 13, 0.12) 42%, rgba(13, 13, 13, 0.62) 100%);
          z-index: 1;
        }
        .officina32-card-photo .officina32-slab { align-self: flex-end; }
        .officina32-card-photo span {
          position: relative;
          z-index: 2;
          color: ${INK};
          font-weight: 800;
          font-size: clamp(28px, 4vw, 40px);
          letter-spacing: -1px;
          line-height: 0.95;
          text-transform: uppercase;
        }
        .officina32-card-body {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding: 20px 18px 18px;
          flex: 1;
        }
        .officina32-card-kicker {
          margin: 0;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.2px;
          text-transform: uppercase;
        }
        .officina32-card h3,
        .officina32-sheet h3,
        .officina32-grid h3 {
          margin: 0;
          font-family: 'Canela', Georgia, serif;
          font-weight: 300;
          font-size: clamp(28px, 3vw, 40px);
          letter-spacing: -0.6px;
          line-height: 1.05;
        }
        .officina32-card-summary,
        .officina32-grid p {
          margin: 0;
          font-size: 15px;
          line-height: 1.6;
          color: #3a3a3a;
        }
        .officina32-meta,
        .officina32-outcomes {
          margin: 0;
          padding: 12px 0 0;
          border-top: 1px solid ${INK};
          display: flex;
          flex-direction: column;
          gap: 6px;
          font-size: 13px;
          line-height: 1.45;
          list-style: none;
        }
        .officina32-outcomes { list-style: disc; padding-left: 18px; }
        .officina32-card-foot {
          margin-top: auto;
          padding-top: 8px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
        }
        .officina32-card-foot span {
          font-weight: 800;
          font-size: 22px;
          letter-spacing: -0.3px;
        }
        .officina32-card-foot a {
          background: ${INK};
          color: ${CREAM};
          border: 1px solid ${INK};
          box-shadow: 3px 3px 0 ${PURPLE};
          text-decoration: none;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          padding: 12px 14px;
        }
        .officina32-kinds {
          margin: 20px 0 0;
          padding: 0;
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .officina32-kinds li {
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding: 18px 20px;
          border: 1px solid ${INK};
          background: ${PAPER};
          box-shadow: 6px 6px 0 ${PURPLE};
        }
        .officina32-kinds strong {
          font-size: 12px;
          letter-spacing: 1.2px;
          text-transform: uppercase;
        }
        .officina32-kinds span { font-size: 14px; line-height: 1.5; color: #3a3a3a; }
        .officina32-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 16px;
          margin-top: 28px;
        }
        .officina32-grid article {
          display: flex;
          flex-direction: column;
          gap: 12px;
          min-height: 240px;
          padding: 28px 22px;
          box-shadow: 6px 6px 0 ${PURPLE};
        }
        .officina32-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: auto;
        }
        .officina32-group { margin-top: auto; color: ${INK}; }
        .officina32-group strong { color: ${INK}; }
        .officina32-close {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 22px;
          margin-top: 12px;
          padding: 48px 5% 64px;
          background: ${PURPLE};
          color: ${CREAM};
        }
        .officina32-close-logo {
          display: block;
          width: min(420px, 82%);
          height: auto;
          margin-top: 10px;
        }
        .officina32-close p:last-child {
          margin: 12px 0 0;
          max-width: 46ch;
          font-size: 16px;
          line-height: 1.6;
        }
        @media (min-width: 900px) {
          .officina32-hero {
            grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
            gap: 48px;
            padding: 96px 5% 56px;
            align-items: stretch;
          }
          .officina32-hero-copy { display: flex; flex-direction: column; align-items: flex-start; }
          .officina32-hero-copy .officina32-join { margin-top: auto; }
          .officina32-line { font-size: clamp(32px, 2.4vw, 44px); max-width: 14ch; }
          .officina32-hero-figure { aspect-ratio: 5 / 4; min-height: 420px; }
          .officina32-polaroid { width: 22%; }
          .officina32-polaroid span { font-size: 22px; padding-bottom: 8px; }
          .officina32-calendar,
          .officina32-community { padding: 80px 5% 12px; }
          .officina32-board { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
          .officina32-card-photo { height: 200px; }
          .officina32-sheet {
            grid-template-columns: minmax(280px, 0.9fr) 1.2fr;
            margin-top: 28px;
          }
          .officina32-sheet .officina32-card-photo {
            height: 100%;
            min-height: 320px;
            border-bottom: none;
            border-right: 1px solid ${INK};
          }
          .officina32-sheet .officina32-card-body { padding: 28px; }
          .officina32-grid { grid-template-columns: repeat(3, 1fr); gap: 18px; }
          .officina32-grid article { min-height: 300px; }
          .officina32-close {
            flex-direction: row;
            align-items: flex-end;
            justify-content: space-between;
            gap: 40px;
            padding: 64px 5% 72px;
          }
          .officina32-close .officina32-back { flex: 0 0 auto; }
        }
        @media (max-width: 899px) {
          .officina32-stage { min-height: 420px; padding: 56px 4% 64px; }
          .officina32-word { width: 96%; }
          .officina32-shape.is-plus,
          .officina32-shape.is-burst { width: 56px; height: 56px; }
          .officina32-shape.is-plus { background:
            linear-gradient(${CREAM}, ${CREAM}) center / 16px 100% no-repeat,
            linear-gradient(${CREAM}, ${CREAM}) center / 100% 16px no-repeat;
          }
          .officina32-shape.is-disc { width: 64px; height: 64px; }
          .officina32-polaroid.is-wide { display: none; }
          .officina32-polaroid { top: var(--mt); left: var(--ml); width: 26%; }
        }
      `}</style>
    </main>
  )
}
