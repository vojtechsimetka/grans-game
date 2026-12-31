import { describe, expect, it } from 'vitest'

import { NEIGHBORS, rotateBoard } from './grid'

// Every cell holds its own number, so a turned board tells where each cell went
const board = NEIGHBORS.map((_, cell) => String(cell))

describe('rotateBoard', () => {
  it('moves the corners clockwise and keeps the middle', () => {
    const turned = rotateBoard(board, 1)
    expect([0, 2, 11, 18, 16, 7].map((cell) => turned[cell])).toEqual([
      '7',
      '0',
      '2',
      '11',
      '18',
      '16',
    ])
    expect(turned[9]).toBe('9')
  })

  it.each([0, 1, 2, 3, 4, 5])('keeps the same letters touching after %i sixths', (sixths) => {
    const turned = rotateBoard(board, sixths)
    turned.forEach((letter, cell) => {
      const touching = NEIGHBORS[cell].map((next) => Number(turned[next]))
      expect(touching.sort((a, b) => a - b)).toEqual(NEIGHBORS[Number(letter)])
    })
  })

  it('is back where it was after a full turn', () => {
    expect(rotateBoard(board, 6)).toEqual(board)
  })
})
