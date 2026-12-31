/** Points for a word by its length; every further letter is worth more than the last */
const POINTS: Record<number, number> = {
  3: 1,
  4: 2,
  5: 3,
  6: 5,
  7: 8,
  8: 13,
  9: 21,
  10: 34,
  11: 55,
  12: 89,
}

export const MIN_WORD_LENGTH = 3
/** Points needed for one, two and three stars, the same on every board */
export const STAR_TARGETS = [15, 30, 45]
export const MAX_STARS = STAR_TARGETS.length

/** Hidden words count twice */
export function wordPoints(word: string, theme: string[]): number {
  return (POINTS[word.length] ?? 0) * (theme.includes(word) ? 2 : 1)
}

export function scoreWords(words: string[], theme: string[]): number {
  return words.reduce((sum, word) => sum + wordPoints(word, theme), 0)
}

export function starsFor(score: number): number {
  return STAR_TARGETS.filter((target) => score >= target).length
}
