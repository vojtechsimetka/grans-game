import { describe, expect, it } from 'vitest'

import {
  DAILY_HINTS,
  bloomedLevels,
  currentLevel,
  emptyProgress,
  getLevel,
  hintReward,
  isUnlocked,
  levelsOf,
  nextLevel,
  numberLevels,
  placeOf,
  progressSchema,
  recordHint,
  recordWord,
  topUpHints,
} from './progress'

/** Two areas of five levels */
const levels = numberLevels([Array(5).fill(0), Array(5).fill(0)])

describe('levels', () => {
  it('opens the next level with the first star', () => {
    const start = emptyProgress()
    expect([isUnlocked(start, 101), isUnlocked(start, 102), nextLevel(start, levels)]).toEqual([
      true,
      false,
      101,
    ])
    const starless = recordWord(start, 101, 'pes', 0)
    expect(isUnlocked(starless, 102)).toBe(false)
    const done = recordWord(starless, 101, 'kočka', 1)
    expect(isUnlocked(done, 102)).toBe(true)
    expect(nextLevel(done, levels)).toBe(102)
    expect(nextLevel(done, [101])).toBeUndefined()
  })

  it('gives every area a hundred numbers and opens its first level', () => {
    expect(levels).toEqual([101, 102, 103, 104, 105, 201, 202, 203, 204, 205])
    expect(levelsOf(levels, 1)).toEqual([201, 202, 203, 204, 205])
    expect([101, 110, 201, 2005].map(placeOf)).toEqual([
      { area: 0, position: 1 },
      { area: 0, position: 10 },
      { area: 1, position: 1 },
      { area: 19, position: 5 },
    ])
    const start = emptyProgress()
    expect([201, 202].map((level) => isUnlocked(start, level))).toEqual([true, false])
    // Finishing an area does not matter to the next one, and a star opens only the next level
    const played = recordWord(start, 201, 'pes', 1)
    expect([102, 202, 203].map((level) => isUnlocked(played, level))).toEqual([false, true, false])
  })

  it('continues where the player was last, then goes around', () => {
    const started = recordWord(emptyProgress(), 201, 'pes', 0)
    expect(nextLevel(started, levels)).toBe(201)
    let progress = recordWord(started, 201, 'kos', 1)
    expect(nextLevel(progress, levels)).toBe(202)
    for (const level of [202, 203, 204, 205]) progress = recordWord(progress, level, 'pes', 1)
    expect(nextLevel(progress, levels)).toBe(101)
  })

  it('remembers words, the longest one and the best stars', () => {
    let progress = recordWord(emptyProgress(), 101, 'kočka', 2)
    progress = recordWord(progress, 101, 'pes', 1)
    expect(getLevel(progress, 101)).toMatchObject({ found: ['kočka', 'pes'], stars: 2 })
    expect(progress).toMatchObject({ wordCount: 2, longestWord: 'kočka' })
  })

  it('stays on the flower last played until it is in full bloom', () => {
    const start = emptyProgress()
    expect(currentLevel(start, levels)).toBe(101)
    let progress = recordWord(start, 201, 'pes', 2)
    expect(currentLevel(progress, levels)).toBe(201)
    progress = recordWord(progress, 201, 'kos', 3)
    expect(currentLevel(progress, levels)).toBe(202)
    expect(bloomedLevels(progress, levels)).toEqual([201])
  })

  it('has a level to play even with a star on every one', () => {
    const three = [101, 102, 103]
    let progress = recordWord(emptyProgress(), 101, 'pes', 3)
    progress = recordWord(progress, 102, 'pes', 1)
    progress = recordWord(progress, 103, 'pes', 3)
    expect(currentLevel(progress, three)).toBe(102)
    expect(currentLevel(recordWord(progress, 102, 'kos', 3), three)).toBe(101)
  })
})

describe('saves', () => {
  const level = (word: string) => ({ stars: 1, found: [word], revealed: {} })

  it('moves the old numbers, 1-100 with five in an area, to the new ones', () => {
    const old = {
      ...emptyProgress(),
      levels: { 1: level('a'), 5: level('b'), 6: level('c'), 100: level('d') },
      lastLevel: 6,
    }
    const moved = progressSchema.parse(old)
    expect(moved.levels).toEqual({
      101: level('a'),
      105: level('b'),
      201: level('c'),
      2005: level('d'),
    })
    expect(moved.lastLevel).toBe(201)
  })

  it('leaves the new numbers alone', () => {
    const progress = recordWord(emptyProgress(), 110, 'pes', 1)
    expect(progressSchema.parse(progress)).toEqual(progress)
    expect(progressSchema.parse(emptyProgress())).toEqual(emptyProgress())
  })
})

describe('hints', () => {
  it('gives the same reward whichever way the stars were earned', () => {
    expect(hintReward(0, 3)).toBe(hintReward(0, 1) + hintReward(1, 2) + hintReward(2, 3))
    expect(hintReward(2, 2)).toBe(0)
  })

  it('uncovers letters until hints run out', () => {
    let progress = emptyProgress()
    for (let i = 0; i < DAILY_HINTS + 1; i++) progress = recordHint(progress, 101, 'tulipán')
    expect(progress.hints).toBe(0)
    expect(getLevel(progress, 101).revealed).toEqual({ tulipán: DAILY_HINTS })
  })

  it('tops up once a day and never takes hints away', () => {
    const used = { ...emptyProgress(), hints: 1, hintDay: '2026-12-30' }
    const topped = topUpHints(used, '2026-12-31')
    expect(topped.hints).toBe(DAILY_HINTS)
    expect(topUpHints({ ...topped, hints: 0 }, '2026-12-31').hints).toBe(0)
    expect(topUpHints({ ...used, hints: 12 }, '2026-12-31').hints).toBe(12)
  })
})
