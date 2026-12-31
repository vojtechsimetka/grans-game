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
  placeOf,
  recordHint,
  recordWord,
  topUpHints,
} from './progress'

describe('levels', () => {
  it('opens the next level with the first star', () => {
    const start = emptyProgress()
    expect([isUnlocked(start, 1), isUnlocked(start, 2), nextLevel(start, 40)]).toEqual([
      true,
      false,
      1,
    ])
    const starless = recordWord(start, 1, 'pes', 0)
    expect(isUnlocked(starless, 2)).toBe(false)
    const done = recordWord(starless, 1, 'kočka', 1)
    expect(isUnlocked(done, 2)).toBe(true)
    expect(nextLevel(done, 40)).toBe(2)
    expect(nextLevel(done, 1)).toBeUndefined()
  })

  it('numbers every area from one and opens its first level', () => {
    expect([1, 5, 6, 80].map(placeOf)).toEqual([
      { area: 0, position: 1 },
      { area: 0, position: 5 },
      { area: 1, position: 1 },
      { area: 15, position: 5 },
    ])
    const start = emptyProgress()
    expect([6, 7, 76, 77].map((level) => isUnlocked(start, level))).toEqual([
      true,
      false,
      true,
      false,
    ])
    // Finishing an area does not matter to the next one, and a star opens only the next level
    const played = recordWord(start, 6, 'pes', 1)
    expect([2, 7, 8].map((level) => isUnlocked(played, level))).toEqual([false, true, false])
  })

  it('continues where the player was last, then goes around', () => {
    const started = recordWord(emptyProgress(), 6, 'pes', 0)
    expect(nextLevel(started, 10)).toBe(6)
    let progress = recordWord(started, 6, 'kos', 1)
    expect(nextLevel(progress, 10)).toBe(7)
    for (const level of [7, 8, 9, 10]) progress = recordWord(progress, level, 'pes', 1)
    expect(nextLevel(progress, 10)).toBe(1)
  })

  it('remembers words, the longest one and the best stars', () => {
    let progress = recordWord(emptyProgress(), 1, 'kočka', 2)
    progress = recordWord(progress, 1, 'pes', 1)
    expect(getLevel(progress, 1)).toMatchObject({ found: ['kočka', 'pes'], stars: 2 })
    expect(progress).toMatchObject({ wordCount: 2, longestWord: 'kočka' })
  })

  it('stays on the flower last played until it is in full bloom', () => {
    const start = emptyProgress()
    expect(currentLevel(start, 10)).toBe(1)
    let progress = recordWord(start, 6, 'pes', 2)
    expect(currentLevel(progress, 10)).toBe(6)
    progress = recordWord(progress, 6, 'kos', 3)
    expect(currentLevel(progress, 10)).toBe(7)
    expect(bloomedLevels(progress, 10)).toEqual([6])
  })

  it('has a level to play even with a star on every one', () => {
    let progress = recordWord(emptyProgress(), 1, 'pes', 3)
    progress = recordWord(progress, 2, 'pes', 1)
    progress = recordWord(progress, 3, 'pes', 3)
    expect(currentLevel(progress, 3)).toBe(2)
    expect(currentLevel(recordWord(progress, 2, 'kos', 3), 3)).toBe(1)
  })

  it('lists the levels of an area', () => {
    expect(levelsOf(1)).toEqual([6, 7, 8, 9, 10])
  })
})

describe('hints', () => {
  it('gives the same reward whichever way the stars were earned', () => {
    expect(hintReward(0, 3)).toBe(hintReward(0, 1) + hintReward(1, 2) + hintReward(2, 3))
    expect(hintReward(2, 2)).toBe(0)
  })

  it('uncovers letters until hints run out', () => {
    let progress = emptyProgress()
    for (let i = 0; i < DAILY_HINTS + 1; i++) progress = recordHint(progress, 1, 'tulipán')
    expect(progress.hints).toBe(0)
    expect(getLevel(progress, 1).revealed).toEqual({ tulipán: DAILY_HINTS })
  })

  it('tops up once a day and never takes hints away', () => {
    const used = { ...emptyProgress(), hints: 1, hintDay: '2026-12-30' }
    const topped = topUpHints(used, '2026-12-31')
    expect(topped.hints).toBe(DAILY_HINTS)
    expect(topUpHints({ ...topped, hints: 0 }, '2026-12-31').hints).toBe(0)
    expect(topUpHints({ ...used, hints: 12 }, '2026-12-31').hints).toBe(12)
  })
})
