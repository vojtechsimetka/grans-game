import { browser } from '$app/env'

import type { SupportedLocale } from '$lib/locales'
import storageKeys from '$lib/storage-keys'

interface Lesson {
  word: string
  /** The cells that spell it */
  cells: number[]
}

export interface Tutorial {
  board: string[]
  tap: Lesson
  drag: Lesson
  hidden: Lesson
}

const TAP = [3, 4, 5]
const DRAG = [12, 13, 14]
const HIDDEN = [8, 9, 10, 6]

/** Puts the words on their cells and fills the other ones, row by row */
function tutorial(tap: string, drag: string, hidden: string, others: string): Tutorial {
  const lessons = [
    { word: tap, cells: TAP },
    { word: drag, cells: DRAG },
    { word: hidden, cells: HIDDEN },
  ]
  const rest = [...others]
  const board = Array.from({ length: 19 }, (_, cell) => {
    const lesson = lessons.find(({ cells }) => cells.includes(cell))
    return lesson ? lesson.word[lesson.cells.indexOf(cell)] : (rest.shift() ?? '')
  })
  return { board, tap: lessons[0], drag: lessons[1], hidden: lessons[2] }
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
