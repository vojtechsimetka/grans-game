import { z } from 'zod'

import { MAX_STARS } from '$lib/engine/scoring'

export const DAILY_HINTS = 5
export const LEVELS_PER_AREA = 5
const LEVEL_HINTS = 2
const STAR_HINTS = 1

const levelSchema = z.object({
  stars: z.number().int().min(0).max(MAX_STARS),
  found: z.array(z.string()),
  /** How many leading letters of a hidden word hints have uncovered */
  revealed: z.record(z.string(), z.number().int()),
})

export const progressSchema = z.object({
  hints: z.number().int().min(0),
  /** The day hints were last topped up, as YYYY-MM-DD */
  hintDay: z.string(),
  levels: z.record(z.string(), levelSchema),
  wordCount: z.number().int().min(0),
  longestWord: z.string(),
})

export type LevelProgress = z.infer<typeof levelSchema>
export type Progress = z.infer<typeof progressSchema>

export function emptyProgress(): Progress {
  return { hints: DAILY_HINTS, hintDay: '', levels: {}, wordCount: 0, longestWord: '' }
}

export function getLevel(progress: Progress, level: number): LevelProgress {
  return progress.levels[level] ?? { stars: 0, found: [], revealed: {} }
}

/** Every new day starts with at least `DAILY_HINTS` hints; saved-up ones are kept */
export function topUpHints(progress: Progress, today: string): Progress {
  if (progress.hintDay === today) return progress
  return { ...progress, hintDay: today, hints: Math.max(progress.hints, DAILY_HINTS) }
}

export function countWord(progress: Progress, word: string): Progress {
  const longestWord = word.length > progress.longestWord.length ? word : progress.longestWord
  return { ...progress, wordCount: progress.wordCount + 1, longestWord }
}

/** Hints earned by going from `before` to `after` stars */
export function hintReward(before: number, after: number): number {
  if (after <= before) return 0
  return (before === 0 ? LEVEL_HINTS : 0) + (after - Math.max(before, 1)) * STAR_HINTS
}

export function recordWord(
  progress: Progress,
  level: number,
  word: string,
  stars: number,
): Progress {
  const current = getLevel(progress, level)
  const next = {
    ...current,
    found: [...current.found, word],
    stars: Math.max(current.stars, stars),
  }
  return {
    ...countWord(progress, word),
    hints: progress.hints + hintReward(current.stars, next.stars),
    levels: { ...progress.levels, [level]: next },
  }
}

export function recordHint(progress: Progress, level: number | undefined, word: string): Progress {
  if (progress.hints === 0) return progress
  const next = { ...progress, hints: progress.hints - 1 }
  if (level === undefined) return next
  const current = getLevel(progress, level)
  const revealed = { ...current.revealed, [word]: (current.revealed[word] ?? 0) + 1 }
  return { ...next, levels: { ...progress.levels, [level]: { ...current, revealed } } }
}

/** One star on a level opens the next one */
export function isUnlocked(progress: Progress, level: number): boolean {
  return level === 1 || getLevel(progress, level - 1).stars > 0
}

/** The level "Play" opens: the first unfinished one, or `undefined` when all are done */
export function nextLevel(progress: Progress, levelCount: number): number | undefined {
  for (let level = 1; level <= levelCount; level++) {
    if (getLevel(progress, level).stars === 0) return level
  }
}

export function isAreaDone(progress: Progress, area: number): boolean {
  return Array.from(
    { length: LEVELS_PER_AREA },
    (_, i) => getLevel(progress, area * LEVELS_PER_AREA + i + 1).stars,
  ).every((stars) => stars > 0)
}
