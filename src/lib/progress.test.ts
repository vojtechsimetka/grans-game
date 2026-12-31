import { describe, expect, it } from 'vitest'

import {
  DAILY_HINTS,
  emptyProgress,
  getLevel,
  hintReward,
  isAreaDone,
  isUnlocked,
  nextLevel,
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

  it('remembers words, the longest one and the best stars', () => {
    let progress = recordWord(emptyProgress(), 1, 'kočka', 2)
    progress = recordWord(progress, 1, 'pes', 1)
    expect(getLevel(progress, 1)).toMatchObject({ found: ['kočka', 'pes'], stars: 2 })
    expect(progress).toMatchObject({ wordCount: 2, longestWord: 'kočka' })
  })

  it('finishes an area with a star on each of its five levels', () => {
    let progress = emptyProgress()
    for (const level of [6, 7, 8, 9]) progress = recordWord(progress, level, 'pes', 1)
    expect(isAreaDone(progress, 1)).toBe(false)
    progress = recordWord(progress, 10, 'pes', 1)
    expect(isAreaDone(progress, 1)).toBe(true)
    expect(isAreaDone(progress, 0)).toBe(false)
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
