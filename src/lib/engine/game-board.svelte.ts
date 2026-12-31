import type { Cell } from '#lib/types.ts'

import { CELL_COUNT, NEIGHBORS } from './grid'
import { MIN_WORD_LENGTH, scoreWords, wordPoints } from './scoring'

export type Result =
  | { kind: 'new'; word: string; points: number; hidden: boolean }
  | { kind: 'found' | 'unknown' | 'short'; word: string }
  | { kind: 'apart' }

interface Options {
  /** Hidden words, worth double */
  theme?: string[]
  /** Words found earlier, when a saved level is opened again */
  foundWords?: string[]
}

export type BoardStore = ReturnType<typeof withBoardStore>

/**
 * A word is entered either by dragging over the letters, which submits it on release, or by
 * tapping them one by one, which submits it on a second tap of the last letter or through
 * `finalizeSelection`. `press`, `drag` and `release` are the pointer events of both.
 */
export function withBoardStore(letters: string[], words: string[], options: Options = {}) {
  if (letters.length !== CELL_COUNT) {
    throw new Error(`Board must have ${CELL_COUNT} cells`)
  }

  const theme = options.theme ?? []
  const cells = $state<Cell[]>(
    letters.map((value, index) => ({
      index,
      value,
      checked: false,
      correct: false,
      wrong: false,
      alreadyFound: false,
    })),
  )
  const foundWords = $state<string[]>([...(options.foundWords ?? [])])
  let selected = $state<number[]>([])
  let result = $state<Result>()
  const selectedWord = $derived(selected.map((index) => cells[index].value).join(''))
  const score = $derived(scoreWords(foundWords, theme))

  let dragged = false
  let pressedLast = false

  function clearMarks() {
    for (const cell of cells) {
      cell.checked = false
      cell.correct = false
      cell.wrong = false
      cell.alreadyFound = false
    }
  }

  function clearSelection() {
    clearMarks()
    selected = []
    result = undefined
  }

  /** Adds a touching cell, or steps back when it is the one before last. Tells if it did. */
  function checkCell({ index }: Cell): boolean {
    const last = selected.at(-1)
    if (last !== undefined && selected.at(-2) === index) {
      cells[last].checked = false
      selected.pop()
      return true
    }
    if (selected.includes(index)) return false
    if (last === undefined) clearSelection()
    else if (!NEIGHBORS[last].includes(index)) return false
    cells[index].checked = true
    selected.push(index)
    return true
  }

  function finalizeSelection() {
    if (selected.length === 0) return
    const word = selectedWord
    let mark: 'correct' | 'wrong' | 'alreadyFound' | undefined

    if (word.length < MIN_WORD_LENGTH) {
      result = { kind: 'short', word }
    } else if (!words.includes(word)) {
      result = { kind: 'unknown', word }
      mark = 'wrong'
    } else if (foundWords.includes(word)) {
      result = { kind: 'found', word }
      mark = 'alreadyFound'
    } else {
      result = {
        kind: 'new',
        word,
        points: wordPoints(word, theme),
        hidden: theme.includes(word),
      }
      mark = 'correct'
      foundWords.push(word)
    }

    clearMarks()
    if (mark) for (const index of selected) cells[index][mark] = true
    selected = []
  }

  function press(cell: Cell) {
    dragged = false
    pressedLast = selected.at(-1) === cell.index
    if (!pressedLast && !checkCell(cell)) result = { kind: 'apart' }
    else if (selected.length > 0) result = undefined
  }

  function drag(cell: Cell) {
    if (selected.at(-1) !== cell.index && checkCell(cell)) dragged = true
  }

  function release() {
    if (dragged) finalizeSelection()
    else if (pressedLast && selected.length < MIN_WORD_LENGTH) clearSelection()
    else if (pressedLast) finalizeSelection()
    dragged = false
    pressedLast = false
  }

  return {
    get cells() {
      return cells
    },
    get selectedCells() {
      return selected.map((index) => cells[index])
    },
    /** The word being entered; empty when there is none */
    get word() {
      return selectedWord
    },
    get score() {
      return score
    },
    get foundWords() {
      return foundWords
    },
    get result() {
      return result
    },
    checkCell,
    finalizeSelection,
    clearSelection,
    press,
    drag,
    release,
  }
}
