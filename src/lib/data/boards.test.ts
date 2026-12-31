import { describe, expect, it } from 'vitest'

import { CELL_COUNT, NEIGHBORS } from '$lib/engine/grid'
import { MAX_STARS, scoreWords, starTargets, starsFor } from '$lib/engine/scoring'
import { dictionaryIds } from '$lib/types'

import { boards } from './boards'

function canSpell(board: string[], word: string): boolean {
  function step(cell: number, position: number, used: number[]): boolean {
    if (used.includes(cell) || board[cell] !== word[position]) return false
    if (position === word.length - 1) return true
    return NEIGHBORS[cell].some((next) => step(next, position + 1, [...used, cell]))
  }
  return board.some((_, cell) => step(cell, 0, []))
}

it('has neighbours that are mutual', () => {
  NEIGHBORS.forEach((list, cell) => list.forEach((next) => expect(NEIGHBORS[next]).toContain(cell)))
})

describe.each(dictionaryIds)('%s boards', (id) => {
  const { levels, free } = boards[id]

  it('has eight areas of five levels', () => {
    expect(levels.length).toBe(40)
  })

  it('spells every listed word', () => {
    for (const { board, theme, words } of [...levels, ...free]) {
      expect(board.length).toBe(CELL_COUNT)
      expect(words).toEqual(expect.arrayContaining(theme))
      expect(words.filter((word) => !canSpell(board, word))).toEqual([])
    }
  })

  it('gives three stars for the hidden words, and also without them', () => {
    for (const { theme, words } of [...levels, ...free]) {
      const targets = starTargets(theme)
      expect(starsFor(scoreWords(theme, theme), targets)).toBe(MAX_STARS)
      const others = words.filter((word) => !theme.includes(word))
      expect(starsFor(scoreWords(others, theme), targets)).toBe(MAX_STARS)
    }
  })
})
