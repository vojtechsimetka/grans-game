import { describe, expect, it } from 'vitest'

import { CELL_COUNT, NEIGHBORS } from '#lib/engine/grid.ts'
import { MAX_STARS, scoreWords, starsFor } from '#lib/engine/scoring.ts'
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
  const areas = boards[id].levels
  const all = [...areas.flat(), ...boards[id].free]

  it('has twenty areas of ten levels, each with a flower of its own', () => {
    expect(areas.map((levels) => levels.length)).toEqual(Array(20).fill(10))
    expect(flowers.map((area) => area.length)).toEqual(areas.map((levels) => levels.length))
    const texts = flowers.flat().map((flower) => flower.text[id])
    expect(new Set(texts.map(({ name }) => name)).size).toBe(200)
    expect(new Set(texts.map(({ message }) => message)).size).toBe(200)
  })

  it('hides every word only once', () => {
    const words = areas.flat().flatMap(({ theme }) => theme)
    expect(words.filter((word, i) => words.indexOf(word) !== i)).toEqual([])
  })

  it('spells every listed word', () => {
    for (const { board, theme, words } of all) {
      expect(board.length).toBe(CELL_COUNT)
      expect(words).toEqual(expect.arrayContaining(theme))
      expect(words.filter((word) => !canSpell(board, word))).toEqual([])
    }
  })

  it('gives three stars even without the hidden words', () => {
    for (const { theme, words } of all) {
      const others = words.filter((word) => !theme.includes(word))
      expect(starsFor(scoreWords(others, theme))).toBe(MAX_STARS)
    }
  })
})
