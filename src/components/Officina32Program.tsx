'use client'

import { useState } from 'react'
import Image from 'next/image'
import {
  EVENT_KIND_LABEL,
  detailsInCommunity,
  eventWhen,
  events,
  type EventKind,
  type Off32Event,
} from '@/lib/events'

const FILTERS = ['Tutti', 'Seminari', 'Meet-up', 'Workshop'] as const
type Filter = (typeof FILTERS)[number]
type GroupId = Exclude<Filter, 'Tutti'>

const GROUPS: { id: GroupId; kind: EventKind }[] = [
  { id: 'Seminari', kind: 'seminario' },
  { id: 'Meet-up', kind: 'meet-up' },
  { id: 'Workshop', kind: 'workshop' },
]

function focusFor(event: Off32Event) {
  return event.slug === 'brand-identity-ai' ? 'center 42%' : 'center center'
}

function eventsFor(kind: EventKind) {
  return events.filter(event => event.kind === kind)
}

function isPast(event: Off32Event) {
  if (event.status === 'past') return true
  if (!event.date) return false
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Rome' })
  return event.date < today
}

export default function Officina32Program() {
  const [filter, setFilter] = useState<Filter>('Tutti')
  const visible = GROUPS.filter(group => filter === 'Tutti' || group.id === filter)
  const pieces = visible.flatMap(group => cardsFor(group))
  const future = pieces.filter(piece => !piece.past)
  const past = pieces.filter(piece => piece.past)

  return (
    <section className="officina32-calendar" aria-labelledby="officina32-calendario">
      <div className="officina32-calendar-head">
        <p className="officina32-kicker">Calendario</p>
        <h2 id="officina32-calendario">In calendario</h2>
        <p className="officina32-lead">
          Workshop, meet-up e seminari. Il calendario della community OFF32. Per partecipare, entra nella community: lì arrivano i dettagli.
        </p>
        <div className="officina32-filters" role="tablist" aria-label="Filtra il calendario">
          {FILTERS.map(item => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={filter === item}
              className={filter === item ? 'officina32-filter is-on' : 'officina32-filter'}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {future.length > 0 ? (
        <div className="officina32-era">
          <h3>Eventi futuri</h3>
          <div className="officina32-board">
            {future.map(piece => piece.node)}
          </div>
        </div>
      ) : null}

      {past.length > 0 ? (
        <div className="officina32-era">
          <h3>Eventi passati</h3>
          <div className="officina32-board">
            {past.map(piece => piece.node)}
          </div>
        </div>
      ) : null}
    </section>
  )
}

function cardsFor(group: { kind: EventKind }) {
  if (group.kind === 'workshop') {
    return [{ key: 'workshop-placeholder', past: false, node: <WorkshopPlaceholder key="workshop-placeholder" /> }]
  }
  if (group.kind === 'seminario') {
    const event = events.find(item => item.kind === 'seminario')
    if (!event) return []
    return [{ key: 'seminario-gaia', past: isPast(event), node: <GaiaSeminar key="seminario-gaia" /> }]
  }
  return eventsFor(group.kind).map(event => ({
    key: event.slug,
    past: isPast(event),
    node: <EventPiece key={event.slug} event={event} />,
  }))
}

function WorkshopPlaceholder() {
  return (
    <article className="officina32-card">
      <div className="officina32-card-body">
        <p className="officina32-card-kicker officina32-slab">Workshop</p>
        <h3 className="officina32-slab">In arrivo</h3>
        <p className="officina32-card-summary">Presto il prossimo workshop.</p>
      </div>
    </article>
  )
}

function GaiaSeminar() {
  const event = events.find(item => item.kind === 'seminario')
  if (!event) return null
  return (
    <article className="officina32-card">
      <div className="officina32-card-photo">
        <Image
          src={event.image ?? '/officina32/gaia-zuccaro.webp'}
          alt={event.imageAlt ?? 'Gaia Zuccaro sul palco'}
          fill
          sizes="(max-width: 900px) 90vw, 30vw"
          style={{ objectFit: 'cover', objectPosition: 'right 28%' }}
        />
        <span className="officina32-slab">Seminario</span>
      </div>
      <div className="officina32-card-body">
        <p className="officina32-card-kicker">{event.dateLabel}</p>
        <h3 className="officina32-slab">Gaia Zuccaro</h3>
        <p className="officina32-card-summary">UI design / interaction design</p>
        <p className="officina32-card-summary">{event.summary}</p>
        <ul className="officina32-meta">
          <li>Quando: {eventWhen(event)}</li>
        </ul>
        {event.href ? (
          <div className="officina32-card-foot">
            <span />
            <a href={event.href}>{event.cta ?? 'Scopri il seminario'}</a>
          </div>
        ) : null}
      </div>
    </article>
  )
}

function EventPiece({ event }: { event: Off32Event }) {
  const external = Boolean(event.href?.startsWith('http'))
  const when = eventWhen(event)
  const open = event.status === 'upcoming'
  return (
    <article className="officina32-card">
      <div className="officina32-card-photo">
        {event.image ? (
          <Image
            src={event.image}
            alt={event.imageAlt ?? event.title}
            fill
            sizes="(max-width: 900px) 90vw, 30vw"
            style={{ objectFit: 'cover', objectPosition: focusFor(event) }}
          />
        ) : null}
        <span className="officina32-slab">{EVENT_KIND_LABEL[event.kind]}</span>
      </div>
      <div className="officina32-card-body">
        <p className="officina32-card-kicker">{event.dateLabel ?? event.duration ?? 'Senza data'}</p>
        <h3 className="officina32-slab">{event.title}</h3>
        <p className="officina32-card-summary">{event.summary}</p>
        <ul className="officina32-meta">
          {event.duration && !open ? <li>Durata: {event.duration}</li> : null}
          {event.format ? <li>Formato: {event.format}</li> : null}
          {event.audience ? <li>Per: {event.audience}</li> : null}
          {when ? <li>Quando: {when}</li> : null}
          {detailsInCommunity(event) ? <li>{event.outcomes?.[0]}</li> : null}
        </ul>
        {!open && event.outcomes && event.outcomes.length > 0 && !detailsInCommunity(event) ? (
          <ul className="officina32-outcomes">
            {event.outcomes.map(item => <li key={item}>{item}</li>)}
          </ul>
        ) : null}
        {open && event.href ? (
          <div className="officina32-card-foot">
            <span>{event.price ?? ''}</span>
            <a href={event.href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
              {event.cta ?? 'Partecipa'}
            </a>
          </div>
        ) : null}
      </div>
    </article>
  )
}
