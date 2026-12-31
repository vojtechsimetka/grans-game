import { describe, expect, it } from 'vitest'

import { CELL_COUNT, NEIGHBORS } from '#lib/engine/grid.ts'
import { MAX_STARS, scoreWords, starsFor } from '#lib/engine/scoring.ts'
import { LEVELS_PER_AREA } from '#lib/progress.ts'
import { dictionaryIds } from '#lib/types.ts'

import { boards } from './boards'
import { flowers } from './flowers'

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

  it('has sixteen areas of five levels, each with a flower of its own', () => {
    expect(levels.length).toBe(16 * LEVELS_PER_AREA)
    expect(flowers.length).toBe(levels.length)
    expect(new Set(flowers.map((flower) => flower.text[id].name)).size).toBe(levels.length)
  })

  it('spells every listed word', () => {
    for (const { board, theme, words } of [...levels, ...free]) {
      expect(board.length).toBe(CELL_COUNT)
      expect(words).toEqual(expect.arrayContaining(theme))
      expect(words.filter((word) => !canSpell(board, word))).toEqual([])
    }
  })

  it('gives three stars even without the hidden words', () => {
    for (const { theme, words } of [...levels, ...free]) {
      const others = words.filter((word) => !theme.includes(word))
      expect(starsFor(scoreWords(others, theme))).toBe(MAX_STARS)
    }
  })
})
