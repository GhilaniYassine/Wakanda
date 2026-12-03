'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useI18n } from '../i18n/I18n'
import type { Content } from './content'
import { CONTENT } from './data'
import { Ending } from './Ending'
import { PlayCard } from './PlayCard'
import { Bloom, Crack } from './Result'
import { parseRoute, type Route } from './route'
import { EMPTY_GAME, aim, gaugeValues, nextCard, play, repair, sequence, unplay, type ChoiceSide, type Gauges, type Mode } from './state'
import { useDeltas } from './useDeltas'
import { STRINGS, fill } from './strings'
import { GaugeStrip, Icon, Rail, describeEffects } from './ui'

function useRoute(): Route {
  const [route, setRoute] = useState(() => parseRoute(window.location.hash))
  useEffect(() => {
    const read = () => setRoute(parseRoute(window.location.hash))
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [])
  return route
}

const go = (hash: string) => {
  window.location.hash = hash
}

export function Game({ content = CONTENT }: { content?: Content }) {
  const { lang, setLang } = useI18n()
  const s = STRINGS[lang]
  const route = useRoute()
  const [game, setGame] = useState(EMPTY_GAME)
  const [preview, setPreview] = useState<ChoiceSide | null>(null)
  const [said, setSaid] = useState('')

  const card = route.name === 'year' ? content.innovations.find((c) => c.year === route.year) : undefined
  const choice = card ? game.choices[card.id] : undefined
  const values = gaugeValues(content, game.choices)
  const deltas = useDeltas(values)
  // The card chosen on this visit reveals its harm step by step.
  const [fresh, setFresh] = useState<string | null>(null)
  const ghost = useMemo<Gauges | null>(
    () => (card && preview && !choice ? gaugeValues(content, play(game, card.id, preview).choices) : null),
    [content, card, preview, choice, game],
  )

  // Moving to another screen moves the focus to its heading. The first render does not.
  const heading = useRef<HTMLHeadingElement>(null)
  const screen = `${route.name}:${card?.id ?? ''}:${choice?.side ?? ''}`
  const shown = useRef(screen)
  useEffect(() => {
    if (shown.current === screen) return
    shown.current = screen
    setPreview(null)
    heading.current?.focus({ preventScroll: true })
  }, [screen])

  const start = (mode: Mode) => {
    setGame({ mode, choices: {} })
    const first = sequence(content, mode)[0]!
    go(`#/year/${first.year}`)
  }
  const replay = () => {
    setGame(EMPTY_GAME)
    setFresh(null)
    go('#/')
  }
  const choose = (side: ChoiceSide) => {
    if (!card) return
    setGame(play(game, card.id, side))
    setFresh(card.id)
    const effects = side === 'help' ? card.effects.helpful : card.effects.harmful
    setSaid(`${side === 'help' ? s.helpedTitle : s.harmedTitle}. ${describeEffects(content, lang, s, effects)}.`)
  }
  const fix = (safeguard: string) => {
    if (!card) return
    setGame(repair(game, card.id, safeguard))
    const gauge = content.safeguards.find((g) => g.id === safeguard)!.gauge
    setSaid({ good: s.goodAim, elsewhere: s.elsewhere, missed: s.missed }[aim(card, gauge)])
  }
  const upcoming = nextCard(content, game, card?.id)
  const nextLabel = upcoming ? s.next : s.toEnd
  const next = () => {
    setFresh(null)
    go(upcoming ? `#/year/${upcoming.year}` : '#/2046')
  }
  const label = (side: ChoiceSide) =>
    `${side === 'help' ? s.help : s.harm}. ${describeEffects(content, lang, s, side === 'help' ? card!.effects.helpful : card!.effects.harmful)}.`
  const button = (side: ChoiceSide) => (
    <button
      type="button"
      className={`chunky ${side}`}
      data-side={side}
      aria-label={label(side)}
      onClick={() => choose(side)}
      onMouseEnter={() => setPreview(side)}
      onMouseLeave={() => setPreview(null)}
      onFocus={() => setPreview(side)}
      onBlur={() => setPreview(null)}
    >
      {side === 'harm' ? <Icon name="harm" /> : null}
      {side === 'help' ? s.help : s.harm}
      {side === 'help' ? <Icon name="help" /> : null}
    </button>
  )

  // Arrows only move the focus to a side; they never commit.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const side = e.key === 'ArrowLeft' ? 'harm' : e.key === 'ArrowRight' ? 'help' : null
      if (!side || e.altKey || e.ctrlKey || e.metaKey) return
      const target = document.querySelector<HTMLButtonElement>(`button[data-side="${side}"]`)
      if (!target) return
      e.preventDefault()
      target.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className={['game', card && 'with-gauges', choice?.side === 'help' && 'helped', choice?.side === 'harm' && 'harmed'].filter(Boolean).join(' ')}>
      {card ? (
        <button type="button" className="skip" onClick={() => document.querySelector<HTMLButtonElement>('.choices button')?.focus()}>
          {s.skip}
        </button>
      ) : null}
      <header className="top">
        <a className="brand" href="#/">
          {s.name}
        </a>
        <a className="button" href="#/2046" aria-current={route.name === 'end' ? 'page' : undefined}>
          {s.my2046}
        </a>
        <button type="button" onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')} lang={lang === 'fr' ? 'en' : 'fr'}>
          {s.language}
        </button>
      </header>
      {content.placeholder ? <p className="provisional">{s.placeholder}</p> : null}
      <p className="sr" role="status">
        {said}
      </p>

      {route.name === 'end' ? (
        <Ending content={content} lang={lang} s={s} choices={game.choices} headingRef={heading} onReplay={replay} />
      ) : !card ? (
        <main>
          <div className="start">
            <div className="stack" aria-hidden="true">
              <div className="colour-sky">{content.innovations[0]!.year}</div>
              <div className="colour-pink">2046</div>
              <div className="colour-sun">?</div>
            </div>
            <h1 tabIndex={-1} ref={heading}>
              {s.tagline}
            </h1>
            <p>{s.intro}</p>
            <button type="button" className="chunky help" onClick={() => start('all')}>
              {fill(s.playAll, { n: content.innovations.length })}
            </button>
            {content.shortVisit.length > 0 ? (
              <button type="button" className="chunky" onClick={() => start('short')}>
                {fill(s.playShort, { n: content.shortVisit.length })}
              </button>
            ) : null}
          </div>
        </main>
      ) : (
        <>
          <Rail content={content} lang={lang} s={s} choices={game.choices} current={card} />
          <GaugeStrip content={content} lang={lang} s={s} values={values} ghost={ghost} deltas={deltas} />
          <main>
            {!choice ? (
              <>
                <PlayCard key={card.id} card={card} lang={lang} s={s} easy={false} headingRef={heading} />
                <div className="choices">
                  {button('harm')}
                  {button('help')}
                </div>
              </>
            ) : choice.side === 'help' ? (
              <>
                <Bloom key={card.id} content={content} card={card} lang={lang} s={s} easy={false} headingRef={heading} />
                <div className="choices">
                  <button type="button" className="chunky" onClick={() => choose('harm')}>
                    {s.other}
                  </button>
                  <button type="button" className="chunky help" onClick={next}>
                    {nextLabel}
                  </button>
                </div>
              </>
            ) : (
              <>
                <Crack
                  key={card.id}
                  content={content}
                  card={card}
                  lang={lang}
                  s={s}
                  easy={false}
                  headingRef={heading}
                  choice={choice}
                  fresh={fresh === card.id}
                  onRepair={fix}
                />
                <div className="choices">
                  <button type="button" className="chunky" onClick={() => setGame(unplay(game, card.id))}>
                    {s.change}
                  </button>
                  <button type="button" className="chunky" onClick={next}>
                    {nextLabel}
                  </button>
                </div>
              </>
            )}
          </main>
        </>
      )}
    </div>
  )
}
