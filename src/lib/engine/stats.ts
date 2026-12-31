import { MIN_WORD_LENGTH } from './scoring'

/** Words of this many letters or more are counted together */
const LONG_LENGTH = 6

export interface LengthStats {
  length: number
  /** Longer words are counted here too */
  orMore: boolean
  found: number
  total: number
}

export interface BoardStats {
  found: number
  total: number
  /** The longest word found, the first of them when there are more; empty when there is none */
  longest: string
  /** Letters in the longest word that can be spelled on the board */
  longestLength: number
  /** Whether a word of that length was found */
  longestFound: boolean
  lengths: LengthStats[]
}

function longestOf(words: string[]): string {
  return words.reduce((best, word) => (word.length > best.length ? word : best), '')
}

/** How much of a board was found. It never tells a word that was not. */
export function boardStats(words: string[], found: string[]): BoardStats {
  const longest = longestOf(found)
  const longestLength = longestOf(words).length
  const lengths = Array.from({ length: LONG_LENGTH - MIN_WORD_LENGTH + 1 }, (_, i) => {
    const length = MIN_WORD_LENGTH + i
    const orMore = length === LONG_LENGTH
    const fits = (word: string) => (orMore ? word.length >= length : word.length === length)
    return { length, orMore, found: found.filter(fits).length, total: words.filter(fits).length }
  })
  return {
    found: found.length,
    total: words.length,
    longest,
    longestLength,
    longestFound: longestLength > 0 && longest.length === longestLength,
    lengths: lengths.filter(({ total }) => total > 0),
  }
}
