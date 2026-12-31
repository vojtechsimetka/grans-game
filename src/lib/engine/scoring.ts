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
export const MAX_STARS = 3

/** Share of the hidden words' points each star needs, and the most it may ever need */
const STAR_SHARES = [0.35, 0.7, 1]
const STAR_LIMITS = [15, 30, 50]

/** Hidden words count twice */
export function wordPoints(word: string, theme: string[]): number {
  return (POINTS[word.length] ?? 0) * (theme.includes(word) ? 2 : 1)
}

export function scoreWords(words: string[], theme: string[]): number {
  return words.reduce((sum, word) => sum + wordPoints(word, theme), 0)
}

/**
 * Points needed for one, two and three stars. Finding all hidden words is always enough for
 * three, and any other words count towards them as well.
 */
export function starTargets(theme: string[]): number[] {
  const all = scoreWords(theme, theme)
  return STAR_SHARES.map((share, i) => Math.min(Math.ceil(all * share), STAR_LIMITS[i]))
}

export function starsFor(score: number, targets: number[]): number {
  return targets.filter((target) => score >= target).length
}
