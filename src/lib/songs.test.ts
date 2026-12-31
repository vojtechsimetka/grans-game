import { describe, expect, it } from 'vitest'

import { Random } from './random'
import { type SongName, barsOf, songs } from './songs'

describe.each(Object.keys(songs) as SongName[])('song %s', (name) => {
  const written = barsOf(name)
  const rounds = Array.from({ length: 200 }, (_, seed) => {
    const random = new Random(seed)
    return barsOf(name, () => random.next())
  })
  const bars = [written, ...rounds].flat()

  it('has a chord of three and at least one note in every bar', () => {
    for (const bar of bars) {
      expect(bar.chord).toHaveLength(3)
      expect(bar.notes.length).toBeGreaterThan(0)
    }
  })

  it('keeps every note inside its bar and in a pleasant range', () => {
    for (const bar of bars) {
      for (const { pitch, at } of bar.notes) {
        expect(at).toBeLessThan(bar.length)
        expect(pitch).toBeGreaterThan(150)
        expect(pitch).toBeLessThan(1200)
      }
    }
  })

  it('plays for about two minutes', () => {
    const length = written.reduce((sum, bar) => sum + bar.length, 0)
    expect(length).toBeGreaterThan(100)
    expect(length).toBeLessThan(160)
  })

  it('changes from round to round but keeps its chords and length', () => {
    const shape = (round: typeof written) => round.map(({ chord, length }) => ({ chord, length }))
    for (const round of rounds) expect(shape(round)).toEqual(shape(written))
    // A few of the many rounds may come out alike
    expect(new Set(rounds.map((round) => JSON.stringify(round))).size).toBeGreaterThan(190)
  })

  it('always has the melody in the first and the last phrase', () => {
    for (const round of rounds) {
      for (const i of [0, 12]) {
        const ratio = written[i].notes[0].pitch / round[i].notes[0].pitch
        expect([1, 2]).toContain(ratio)
      }
    }
  })
})

it('reads the notes at concert pitch', () => {
  // The second bar of the meadow opens with A5 over A2
  const [, bar] = barsOf('meadow')
  expect(bar.notes[0].pitch).toBeCloseTo(880)
  expect(bar.chord[0]).toBeCloseTo(110)
})
