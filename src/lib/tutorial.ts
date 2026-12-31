import { browser } from '$app/env'

import type { SupportedLocale } from '#lib/locales/index.ts'
import storageKeys from '#lib/storage-keys.ts'

interface Lesson {
  word: string
  /** The cells that spell it */
  cells: number[]
}

export interface Tutorial {
  board: string[]
  first: Lesson
  second: Lesson
  hidden: Lesson
}

const FIRST = [3, 4, 5]
const SECOND = [12, 13, 14]
const HIDDEN = [8, 9, 10, 6]

/** Puts the words on their cells and fills the other ones, row by row */
function tutorial(first: string, second: string, hidden: string, others: string): Tutorial {
  const lessons = [
    { word: first, cells: FIRST },
    { word: second, cells: SECOND },
    { word: hidden, cells: HIDDEN },
  ]
  const rest = [...others]
  const board = Array.from({ length: 19 }, (_, cell) => {
    const lesson = lessons.find(({ cells }) => cells.includes(cell))
    return lesson ? lesson.word[lesson.cells.indexOf(cell)] : (rest.shift() ?? '')
  })
  return { board, first: lessons[0], second: lessons[1], hidden: lessons[2] }
}

export const tutorials: Record<SupportedLocale, Tutorial> = {
  cs: tutorial('les', 'dům', 'květ', 'aoniaoray'),
  de: tutorial('hut', 'tor', 'baum', 'einselier'),
  en: tutorial('sun', 'hat', 'leaf', 'oertiydog'),
}

/** Finished or skipped */
export function isTutorialOver(): boolean {
  return browser && localStorage.getItem(storageKeys.TUTORIAL) !== null
}

export function endTutorial() {
  localStorage.setItem(storageKeys.TUTORIAL, 'over')
}
