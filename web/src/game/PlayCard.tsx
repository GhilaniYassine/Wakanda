import type { Ref } from 'react'
import type { Lang } from '../i18n/dict'
import { Artwork } from './Artwork'
import type { Card } from './content'
import type { Strings } from './strings'

export function Sources({ card, s }: { card: Card; s: Strings }) {
  return (
    <details className="sources">
      <summary>{s.sources}</summary>
      <ul>
        {card.sources.map((src) => (
          <li key={src.label}>
            {src.url ? (
              <a href={src.url} target="_blank" rel="noreferrer">
                {src.label}
              </a>
            ) : (
              src.label
            )}
            {src.status === 'a-verifier' ? <em> ({s.unverified})</em> : null}
          </li>
        ))}
      </ul>
    </details>
  )
}

export function PlayCard(props: { card: Card; lang: Lang; s: Strings; easy: boolean; headingRef: Ref<HTMLHeadingElement> }) {
  const { card, lang, s, easy, headingRef } = props
  const text = card[lang]
  return (
    <article className={`play colour-${card.colour}`} data-card={card.id}>
      <Artwork art={card.artwork} />
      <p className="year">{card.year}</p>
      <h1 tabIndex={-1} ref={headingRef}>
        {text.title}
      </h1>
      <h2 className="small">{s.happened}</h2>
      <p>{easy ? (text.easy ?? text.happened) : text.happened}</p>
      <p className="dilemma">{text.dilemma}</p>
      <p className="hint">{s.dragHint}</p>
      <Sources card={card} s={s} />
    </article>
  )
}
