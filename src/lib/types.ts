export interface Cell {
  index: number
  value: string
  checked: boolean
  correct: boolean
  wrong: boolean
  alreadyFound: boolean
}

export const dictionaryIds = ['cs', 'de', 'en'] as const
export type DictionaryId = (typeof dictionaryIds)[number]

export interface Board {
  board: string[]
  /** The hidden words the player is looking for; also part of `words` */
  theme: string[]
  /** Every word that can be spelled on the board */
  words: string[]
}

export interface Boards {
  /** The levels of every area */
  levels: Board[][]
  free: Board[]
}
