/**
 * The board is a hexagon of 19 cells in rows of 3, 4, 5, 4 and 3, numbered row by row.
 * `NEIGHBORS[i]` lists the cells that touch cell `i`.
 */
export const CELL_COUNT = 19

export const NEIGHBORS: readonly (readonly number[])[] = [
  [1, 3, 4],
  [0, 2, 4, 5],
  [1, 5, 6],
  [0, 4, 7, 8],
  [0, 1, 3, 5, 8, 9],
  [1, 2, 4, 6, 9, 10],
  [2, 5, 10, 11],
  [3, 8, 12],
  [3, 4, 7, 9, 12, 13],
  [4, 5, 8, 10, 13, 14],
  [5, 6, 9, 11, 14, 15],
  [6, 10, 15],
  [7, 8, 13, 16],
  [8, 9, 12, 14, 16, 17],
  [9, 10, 13, 15, 17, 18],
  [10, 11, 14, 18],
  [12, 13, 17],
  [13, 14, 16, 18],
  [14, 15, 17],
]

/** Column and row of every cell from the middle one, along two of the three axes of the hexagon */
const POSITIONS = [-2, -1, 0, 1, 2].flatMap((row) =>
  Array.from({ length: 5 - Math.abs(row) }, (_, i) => ({
    column: Math.max(-2, -2 - row) + i,
    row,
  })),
)

/** For every cell, the cell a sixth of a turn clockwise from it */
const TURNED = POSITIONS.map(({ column, row }) =>
  POSITIONS.findIndex((next) => next.column === -row && next.row === column + row),
)

/** Turns the board clockwise by sixths, so the same letters keep touching */
export function rotateBoard(letters: string[], sixths: number): string[] {
  let board = letters
  for (let i = 0; i < sixths; i++) {
    const turned = [...board]
    board.forEach((letter, cell) => (turned[TURNED[cell]] = letter))
    board = turned
  }
  return board
}
