import { expect, it } from 'vitest'

import { CELL_COUNT, NEIGHBORS } from './engine/grid'
import { supportedLocales } from './locales'
import { tutorials } from './tutorial'

it.each(supportedLocales)('has a full %s board that spells its words', (locale) => {
  const { board, first, second, hidden } = tutorials[locale]
  expect(board.filter((letter) => letter.length === 1).length).toBe(CELL_COUNT)
  for (const { word, cells } of [first, second, hidden]) {
    expect(cells.map((cell) => board[cell]).join('')).toBe(word)
    cells.slice(1).forEach((cell, i) => expect(NEIGHBORS[cells[i]]).toContain(cell))
  }
})
