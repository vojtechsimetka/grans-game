import { describe, expect, it } from 'vitest'

import { boardStats } from './stats'

const words = ['les', 'pes', 'lesa', 'kasino', 'broukal', 'oblékal']

describe('boardStats', () => {
  it('counts the words by their length, the long ones together', () => {
    expect(boardStats(words, ['les', 'kasino']).lengths).toEqual([
      { length: 3, orMore: false, found: 1, total: 2 },
      { length: 4, orMore: false, found: 0, total: 1 },
      { length: 6, orMore: true, found: 1, total: 3 },
    ])
  })

  it('compares the longest word found with the longest on the board', () => {
    expect(boardStats(words, ['les', 'kasino'])).toMatchObject({
      found: 2,
      total: 6,
      longest: 'kasino',
      longestLength: 7,
      longestFound: false,
    })
  })

  it.each(['broukal', 'oblékal'])('takes any of the longest words: %s', (word) => {
    expect(boardStats(words, ['les', word])).toMatchObject({ longest: word, longestFound: true })
  })

  it('has no longest word before the first one is found', () => {
    expect(boardStats(words, [])).toMatchObject({ found: 0, longest: '', longestFound: false })
  })
})
