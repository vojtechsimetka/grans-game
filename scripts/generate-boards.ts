// Builds src/lib/data/boards.<dictionary>.json: `pnpm generate-boards`.
// A board whose hidden words did not change keeps its letters, so saved games stay valid; only its
// list of words is found anew. Delete the JSON files to build everything from scratch.
import * as fs from 'fs'

import { CELL_COUNT, NEIGHBORS } from '../src/lib/engine/grid'
import { Random } from '../src/lib/random'
import { type Board, type Boards, type DictionaryId, dictionaryIds } from '../src/lib/types'
import { themes } from './themes'
import { readWords } from './word-lists'

const OUTPUT_DIR = 'src/lib/data'
const FREE_BOARDS = 80
const LAYOUTS = 12
const FILLS = 8
const MIN_LENGTH = 3
const MAX_LENGTH = 12

function shuffle<T>(items: readonly T[], random: Random): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random.next() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

/** Writes the word along a random path, reusing cells that already hold the right letter */
function placeWord(board: string[], word: string, random: Random): boolean {
  function step(cell: number, position: number, used: Set<number>): boolean {
    if (used.has(cell) || (board[cell] !== '' && board[cell] !== word[position])) return false
    const before = board[cell]
    board[cell] = word[position]
    used.add(cell)
    if (position === word.length - 1) return true
    for (const next of shuffle(NEIGHBORS[cell], random)) {
      if (step(next, position + 1, used)) return true
    }
    board[cell] = before
    used.delete(cell)
    return false
  }
  return shuffle([...board.keys()], random).some((cell) => step(cell, 0, new Set()))
}

function layOut(theme: string[], random: Random): string[] {
  const words = [...theme].sort((a, b) => b.length - a.length)
  for (let attempt = 0; attempt < 20000; attempt++) {
    const board = Array<string>(CELL_COUNT).fill('')
    if (words.every((word) => placeWord(board, word, random))) return board
  }
  throw new Error(`These words do not fit on one board: ${theme.join(', ')}`)
}

/** All words on the board, found by narrowing a range of the sorted dictionary letter by letter */
function solve(board: string[], sorted: string[]): string[] {
  const found = new Set<string>()

  function lowerBound(prefix: string, from: number, to: number): number {
    while (from < to) {
      const middle = (from + to) >> 1
      if (sorted[middle] < prefix) from = middle + 1
      else to = middle
    }
    return from
  }

  function visit(cell: number, prefix: string, from: number, to: number, used: number) {
    const word = prefix + board[cell]
    const start = lowerBound(word, from, to)
    const end = lowerBound(word + '\uffff', start, to)
    if (start === end) return
    if (sorted[start] === word) found.add(word)
    for (const next of NEIGHBORS[cell]) {
      if (!(used & (1 << next))) visit(next, word, start, end, used | (1 << next))
    }
  }

  for (let cell = 0; cell < CELL_COUNT; cell++) visit(cell, '', 0, sorted.length, 1 << cell)
  return [...found].sort()
}

/** Tries several layouts and keeps the one with the most words, so there is always plenty to find */
function buildBoard(theme: string[], sorted: string[], letters: string, random: Random): Board {
  let best: Board | undefined
  for (let layout = 0; layout < LAYOUTS; layout++) {
    const base = layOut(theme, random)
    for (let fill = 0; fill < FILLS; fill++) {
      const board = base.map((v) => v || letters[Math.floor(random.next() * letters.length)])
      const words = solve(board, sorted)
      if (!best || words.length > best.words.length) best = { board, theme, words }
    }
  }
  if (!best) throw new Error('No board was built')
  return best
}

/** The same letters with the words of the current dictionary */
function refresh(kept: Board, sorted: string[]): Board {
  return { ...kept, words: solve(kept.board, sorted) }
}

function readBoards(id: DictionaryId): Boards {
  const file = `${OUTPUT_DIR}/boards.${id}.json`
  return fs.existsSync(file)
    ? (JSON.parse(fs.readFileSync(file, 'utf8')) as Boards)
    : { levels: [], free: [] }
}

for (const id of dictionaryIds) {
  const before = readBoards(id)
  const random = new Random(1)
  const levelThemes = themes[id]
  const pool = levelThemes.flat(2)
  const dictionary = await readWords(id, MIN_LENGTH, MAX_LENGTH)
  for (const word of pool) {
    if (!dictionary.has(word)) console.warn(`${id}: "${word}" is not in the dictionary, added`)
    dictionary.add(word)
  }
  const sorted = [...dictionary].sort()
  // Letters are drawn as often as they occur in the hand-picked words
  const letters = pool.join('')

  const levels = levelThemes.map((area, a) =>
    area.map((theme, i) => {
      const kept = before.levels[a]?.[i]
      return kept?.theme.join() === theme.join()
        ? refresh(kept, sorted)
        : buildBoard(theme, sorted, letters, random)
    }),
  )
  const free = Array.from({ length: FREE_BOARDS }, (_, i) => {
    if (before.free[i]) return refresh(before.free[i], sorted)
    const theme: string[] = []
    for (const word of shuffle(pool, random)) {
      const length = theme.join('').length + word.length
      if (word.length >= 4 && length <= 16) theme.push(word)
      if (theme.length === 3) break
    }
    return buildBoard(theme, sorted, letters, random)
  })

  const boards: Boards = { levels, free }
  fs.writeFileSync(`${OUTPUT_DIR}/boards.${id}.json`, JSON.stringify(boards))
  const counts = [...levels.flat(), ...free].map((board) => board.words.length)
  console.log(
    `${id}: ${sorted.length} words, ${counts.length} boards with ${Math.min(...counts)}-${Math.max(...counts)} words each`,
  )
}
