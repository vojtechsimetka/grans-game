import { beforeEach, describe, expect, it } from 'vitest'

import { withBoardStore } from './game-board.svelte'

const letters = [
  'a',
  'b',
  'c',
  'd',
  'e',
  'f',
  'g',
  'h',
  'i',
  'j',
  'l',
  'm',
  'n',
  'o',
  'p',
  'q',
  'r',
  's',
  't',
]

const words: string[] = ['abc', 'def', 'ghi', 'jkl', 'mno', 'pqr', 'stu', 'vwx', 'yz']

describe('withBoardStore', () => {
  it('should create a board with 19 cells', () => {
    const board = withBoardStore(letters, words)
    expect(board.cells.length).toBe(19)
  })
  it('should throw exception if amount of letters is less than 19', () => {
    expect(() => withBoardStore(['1', '2'], [])).toThrowError()
  })
  it('should throw exception if amount of letters is more than 19', () => {
    expect(() =>
      withBoardStore(
        [
          '1',
          '2',
          '3',
          '4',
          '5',
          '6',
          '7',
          '8',
          '9',
          '10',
          '11',
          '12',
          '13',
          '14',
          '15',
          '16',
          '17',
          '18',
          '19',
          '20',
        ],
        [],
      ),
    ).toThrowError()
  })
})

describe('.checkCell', () => {
  let board: ReturnType<typeof withBoardStore>
  beforeEach(() => {
    board = withBoardStore(letters, words)
  })
  it('should return an empty list of selected cells', () => {
    expect(board.selectedCells.length).toBe(0)
  })
  it('should add one cell and return a list with one cell', () => {
    board.checkCell(board.cells[0])
    expect(board.selectedCells.length).toBe(1)
    expect(board.selectedCells).toEqual(expect.arrayContaining([board.cells[0]]))
  })
  it('should add two cells and return a list with two cells', () => {
    board.checkCell(board.cells[0])
    board.checkCell(board.cells[1])
    expect(board.selectedCells.length).toBe(2)
    expect(board.selectedCells).toEqual(expect.arrayContaining([board.cells[0], board.cells[1]]))
  })
  it('should add two cells and remove one cell and return a list with one cell', () => {
    board.checkCell(board.cells[0])
    board.checkCell(board.cells[1])
    board.checkCell(board.cells[0])
    expect(board.selectedCells.length).toBe(1)
    expect(board.selectedCells[0] === board.cells[0])
  })
})

describe('entering words', () => {
  // Cells 0-1-2 spell "abc"; 0 and 2 do not touch
  function board(options = {}) {
    return withBoardStore(letters, ['abc', 'adh'], options)
  }
  function tap(game: ReturnType<typeof board>, ...indexes: number[]) {
    for (const index of indexes) {
      game.press(game.cells[index])
      game.release()
    }
  }

  it('submits a dragged word on release', () => {
    const game = board()
    game.press(game.cells[0])
    game.drag(game.cells[1])
    game.drag(game.cells[2])
    game.release()
    expect(game.foundWords).toEqual(['abc'])
    expect(game.score).toBe(1)
  })

  it('keeps tapped letters until the last one is tapped again', () => {
    const game = board()
    tap(game, 0, 1, 2)
    expect(game.foundWords).toEqual([])
    expect(game.selectedCells.map((cell) => cell.value).join('')).toBe('abc')
    tap(game, 2)
    expect(game.foundWords).toEqual(['abc'])
    expect(game.selectedCells).toEqual([])
  })

  it('keeps the word when a letter that does not touch is tapped', () => {
    const game = board()
    tap(game, 0, 2)
    expect(game.result).toEqual({ kind: 'apart' })
    expect(game.selectedCells.length).toBe(1)
  })

  it('does not count a word twice, nor an unknown or short one', () => {
    const game = board({ foundWords: ['abc'] })
    tap(game, 0, 1, 2, 2)
    expect(game.result?.kind).toBe('found')
    tap(game, 0, 1, 4, 4)
    expect(game.result?.kind).toBe('unknown')
    tap(game, 0, 1)
    game.finalizeSelection()
    expect(game.result?.kind).toBe('short')
    expect(game.foundWords).toEqual(['abc'])
  })

  it('counts hidden words twice', () => {
    const game = board({ theme: ['abc'] })
    tap(game, 0, 1, 2, 2)
    expect(game.score).toBe(2)
  })
})
