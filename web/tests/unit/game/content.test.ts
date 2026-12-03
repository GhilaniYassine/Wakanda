import { execFileSync } from 'node:child_process'
import { describe, expect, it } from 'vitest'
import { parseContent } from '../../../src/game/content'
import { CONTENT } from '../../../src/game/data'
import shipped from '../../../src/content/innovations.json'
import { rawFixture } from './fixture'

const errorsOf = (raw: unknown) => {
  const parsed = parseContent(raw)
  return parsed.ok ? [] : parsed.errors
}

describe('content validator', () => {
  it('accepts the shipped file', () => {
    expect(errorsOf(shipped)).toEqual([])
    expect(CONTENT.innovations.length).toBeGreaterThan(0)
  })

  it('sorts by year, drops unknown short-visit ids and falls back for unknown colour', () => {
    const parsed = parseContent(rawFixture())
    if (!parsed.ok) throw new Error('fixture invalid')
    expect(parsed.content.innovations.map((c) => c.year)).toEqual([2010, 2020, 2030])
    expect(parsed.content.shortVisit).toEqual(['card-b'])
    expect(parsed.content.innovations[2]!.colour).not.toBe('nope')
    expect(parsed.warnings).toEqual(['card "card-b": source to verify: To check'])
  })

  type Raw = ReturnType<typeof rawFixture>
  const cases: [string, (r: Raw) => void, RegExp][] = [
    ['a repeated id', (r) => { r.innovations[1]!.id = r.innovations[0]!.id }, /id: repeated/],
    ['a repeated year', (r) => { r.innovations[1]!.year = r.innovations[0]!.year }, /already has a card/],
    ['a year out of range', (r) => { r.innovations[0]!.year = 2005 }, /year: 2006 to 2046/],
    ['a missing language field', (r) => { r.innovations[0]!.en.dilemma = '' }, /card "card-c"\.en\.dilemma: missing/],
    ['a text over its length', (r) => { r.innovations[0]!.fr.title = 'x'.repeat(61) }, /card "card-c"\.fr\.title: 61 characters/],
    ['an effect out of range', (r) => { r.innovations[0]!.effects.helpful.sharing = 4 }, /from -3 to 3/],
    ['no source', (r) => { r.innovations[0]!.sources = [] }, /at least one entry/],
    ['a checked source without https', (r) => { r.innovations[0]!.sources[0]!.url = 'http://example.org' }, /https/],
    ['a script link', (r) => { Object.assign(r.innovations[0]!.sources[0]!, { url: 'javascript:alert(1)', status: 'a-verifier' }) }, /https/],
    ['no cards', (r) => { r.innovations = [] }, /at least one card/],
    ['a missing gauge', (r) => { r.gauges.pop() }, /exactly one "sharing"/],
    ['a wrong version', (r) => { r.schemaVersion = 2 }, /schemaVersion/],
  ]
  it.each(cases)('refuses %s', (_name, change, expected) => {
    const raw = rawFixture()
    change(raw)
    expect(errorsOf(raw).join('\n')).toMatch(expected)
  })

  it('refuses things that are not a content file', () => {
    for (const bad of [null, 3, [], {}]) expect(errorsOf(bad).length).toBeGreaterThan(0)
  })

  it('the build script passes the shipped file and fails an unreadable one', () => {
    const run = (...args: string[]) => execFileSync('node', ['scripts/validate-content.mjs', ...args], { stdio: 'pipe' }).toString()
    expect(run()).toContain('content ok')
    expect(() => run('package.json')).toThrow()
  })
})
