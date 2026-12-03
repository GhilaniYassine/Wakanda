import { useState, type Ref } from 'react'
import { YEAR_END, type Content } from './content'
import type { Mode } from './state'
import { fill, type Strings } from './strings'

export function Start(props: { content: Content; s: Strings; headingRef: Ref<HTMLHeadingElement>; saved: boolean; onStart: (mode: Mode) => void; onResume: () => void }) {
  const { content, s, headingRef, saved, onStart, onResume } = props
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
  return (
    <main>
      <div className="start">
        <div className="stack" aria-hidden="true">
          <div className="colour-sky">{content.innovations[0]!.year}</div>
          <div className="colour-pink">{YEAR_END}</div>
          <div className="colour-sun">?</div>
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
      </div>
    </main>
  )
}
