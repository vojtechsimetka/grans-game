import { CELL_COUNT } from '#lib/engine/grid.ts'

const HALF_WIDTH = 30
const RADIUS = HALF_WIDTH / Math.cos(Math.PI / 6)
const ROWS = [3, 4, 5, 4, 3]
const MARGIN = 3

/** The board is drawn around the origin, in a view of this size */
export const VIEW_WIDTH = 2 * (5 * HALF_WIDTH + MARGIN)
export const VIEW_HEIGHT = 2 * (4 * RADIUS + MARGIN)

interface Point {
  x: number
  y: number
}

/** Middle of every cell, in the order the engine numbers them */
export const centers: Point[] = ROWS.flatMap((count, row) =>
  Array.from({ length: count }, (_, column) => ({
    x: (2 * column - count + 1) * HALF_WIDTH,
    y: (row - 2) * RADIUS * 1.5,
  })),
)

export const paths: string[] = centers.map(({ x, y }) => {
  const corners = Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 3) * i + Math.PI / 6
    return `${(x + RADIUS * Math.cos(angle)).toFixed(2)},${(y + RADIUS * Math.sin(angle)).toFixed(2)}`
  })
  return `M${corners.join(' L')} z`
})

/** The cell whose middle is within `reach` of the point */
export function cellAt(point: Point, reach: number): number | undefined {
  for (let index = 0; index < CELL_COUNT; index++) {
    const { x, y } = centers[index]
    if (Math.hypot(point.x - x, point.y - y) <= reach) return index
  }
}
