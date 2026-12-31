import { z } from 'zod'

import { MAX_STARS } from '#lib/engine/scoring.ts'

export const DAILY_HINTS = 5
const LEVEL_HINTS = 2
const STAR_HINTS = 1
/** Every area has a hundred numbers of its own, so it can grow without moving the others */
const AREA_NUMBERS = 100

const levelSchema = z.object({
  stars: z.number().int().min(0).max(MAX_STARS),
  found: z.array(z.string()),
  /** How many leading letters of a hidden word hints have uncovered */
  revealed: z.record(z.string(), z.number().int()),
})

const savedProgressSchema = z.object({
  hints: z.number().int().min(0),
  /** The day hints were last topped up, as YYYY-MM-DD */
  hintDay: z.string(),
  levels: z.record(z.string(), levelSchema),
  wordCount: z.number().int().min(0),
  longestWord: z.string(),
  /** The level a word was last found on; older saves have none */
  lastLevel: z.number().int().optional(),
})

/** Reads saves with the old numbers too */
export const progressSchema = savedProgressSchema.transform(renumber)

export type LevelProgress = z.infer<typeof levelSchema>
export type Progress = z.infer<typeof savedProgressSchema>

/** Levels used to be numbered 1-100 through all areas, five in each; no level has such a number now */
function renumber(progress: Progress): Progress {
  const OLD_COUNT = 100
  const OLD_PER_AREA = 5
  const move = (level: number) =>
    level > OLD_COUNT
      ? level
      : levelAt(Math.floor((level - 1) / OLD_PER_AREA), ((level - 1) % OLD_PER_AREA) + 1)
  const levels = Object.fromEntries(
    Object.entries(progress.levels).map(([level, saved]) => [move(Number(level)), saved]),
  )
  const { lastLevel } = progress
  return { ...progress, levels, ...(lastLevel !== undefined && { lastLevel: move(lastLevel) }) }
}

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
    lastLevel: level,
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

/** Levels are saved and addressed by one number: 101, 102, ... in the first area, then 201, ... */
function levelAt(area: number, position: number): number {
  return (area + 1) * AREA_NUMBERS + position
}

/** The area, from 0, and the number that players see: the position in it, from 1 */
export function placeOf(level: number): { area: number; position: number } {
  return { area: Math.floor(level / AREA_NUMBERS) - 1, position: level % AREA_NUMBERS }
}

/** The numbers of all levels, in the order they are played, for a list of areas with their levels */
export function numberLevels(areas: readonly (readonly unknown[])[]): number[] {
  return areas.flatMap((levels, area) => levels.map((_, i) => levelAt(area, i + 1)))
}

/** The levels of an area, in order */
export function levelsOf(levels: number[], area: number): number[] {
  return levels.filter((level) => placeOf(level).area === area)
}

/** The first level of every area is open; one star on a level opens the next one of the area */
export function isUnlocked(progress: Progress, level: number): boolean {
  return placeOf(level).position === 1 || getLevel(progress, level - 1).stars > 0
}

/**
 * The level "Play" opens: the first one without a star from the last played on, starting over at
 * the end, or `undefined` when all are done
 */
export function nextLevel(progress: Progress, levels: number[]): number | undefined {
  const first = Math.max(0, levels.indexOf(progress.lastLevel ?? levels[0]))
  return [...levels.slice(first), ...levels.slice(0, first)].find(
    (level) => getLevel(progress, level).stars === 0,
  )
}

/**
 * The level on the title page: the one last played until it is in full bloom, then the next one
 * without a star. With a star on every level it is the first that can still bloom.
 */
export function currentLevel(progress: Progress, levels: number[]): number {
  const last = progress.lastLevel
  const canBloom = (level: number) => getLevel(progress, level).stars < MAX_STARS
  if (last !== undefined && levels.includes(last) && canBloom(last)) return last
  return nextLevel(progress, levels) ?? levels.find(canBloom) ?? levels[0]
}

/** Levels in full bloom, which have told their message */
export function bloomedLevels(progress: Progress, levels: number[]): number[] {
  return levels.filter((level) => getLevel(progress, level).stars === MAX_STARS)
}
