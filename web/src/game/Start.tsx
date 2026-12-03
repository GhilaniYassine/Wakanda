import { useState, type ReactNode, type Ref } from 'react'
import { Artwork } from './Artwork'
import { YEAR_END, type Content } from './content'
import type { Mode } from './state'
import { fill, type Strings } from './strings'
import { Icon } from './ui'

export function Start(props: { content: Content; s: Strings; headingRef: Ref<HTMLHeadingElement>; saved: boolean; onStart: (mode: Mode) => void; onResume: () => void; children: ReactNode }) {
  const { content, s, headingRef, saved, onStart, onResume, children } = props
  // Starting again erases the saved game, so it takes a second press.
  const [confirming, setConfirming] = useState<Mode | null>(null)
  const button = (mode: Mode, label: string, className: string) => (
    <button
      type="button"
      className={`chunky ${className}`}
      onClick={() => (saved && confirming !== mode ? setConfirming(mode) : onStart(mode))}
    >
      {confirming === mode ? s.confirm : label}
    </button>
  )
  const first = content.innovations[0]!
  const last = content.innovations.at(-1)!
  return (
    <main>
      <div className="start">
        <div className="stack" aria-hidden="true">
          <div className={`colour-${first.colour}`}>
            <Artwork art={first.artwork} />
            <b>{first.year}</b>
          </div>
          <div className={`colour-${last.colour}`}>
            <Artwork art={last.artwork} />
            <b>{last.year}</b>
          </div>
          <div className="faces">
            <span className="face harm">
              <Icon name="harm" />
            </span>
            <span className="face help">
              <Icon name="help" />
            </span>
            <b>{YEAR_END}</b>
          </div>
        </div>
        <h1 tabIndex={-1} ref={headingRef}>
          {s.tagline}
        </h1>
        <p>{s.intro}</p>
        {saved ? (
          <button type="button" className="chunky help" onClick={onResume}>
            {s.resume}
          </button>
        ) : null}
        {button('all', fill(s.playAll, { n: content.innovations.length }), saved ? '' : 'help')}
        {content.shortVisit.length > 0 ? button('short', fill(s.playShort, { n: content.shortVisit.length }), '') : null}
        {children}
      </div>
    </main>
  )
}
