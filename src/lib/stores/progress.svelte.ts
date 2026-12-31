import { z } from 'zod'

import { browser } from '$app/env'

import { boards } from '#lib/data/boards.ts'
import {
  type Progress,
  countWord,
  emptyProgress,
  numberLevels,
  placeOf,
  progressSchema,
  recordHint,
  recordWord,
  topUpHints,
} from '#lib/progress.ts'
import storageKeys from '#lib/storage-keys.ts'
import { type Board, type DictionaryId, dictionaryIds } from '#lib/types.ts'

const DEFAULT_DICTIONARY: DictionaryId = 'cs'

const savedSchema = z.partialRecord(z.enum(dictionaryIds), progressSchema)

function readSaved(): z.infer<typeof savedSchema> {
  if (!browser) return {}
  try {
    const saved = savedSchema.safeParse(
      JSON.parse(localStorage.getItem(storageKeys.PROGRESS) ?? '{}'),
    )
    return saved.success ? saved.data : {}
  } catch {
    return {}
  }
}

function readDictionary(): DictionaryId {
  const stored = browser ? localStorage.getItem(storageKeys.DICTIONARY) : undefined
  return dictionaryIds.find((id) => id === stored) ?? DEFAULT_DICTIONARY
}

function today(): string {
  const now = new Date()
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()]
    .map((part) => String(part).padStart(2, '0'))
    .join('-')
}

/** The chosen dictionary and the progress made in it. Each dictionary has its own progress. */
function withProgressStore() {
  let dictionary = $state<DictionaryId>(readDictionary())
  let saved = $state.raw(readSaved())
  const levels = $derived(numberLevels(boards[dictionary].levels))
  const progress = $derived(saved[dictionary] ?? emptyProgress())

  function save(next: Progress) {
    saved = { ...saved, [dictionary]: next }
    localStorage.setItem(storageKeys.PROGRESS, JSON.stringify(saved))
  }

  return {
    get dictionary() {
      return dictionary
    },
    set dictionary(next: DictionaryId) {
      dictionary = next
      localStorage.setItem(storageKeys.DICTIONARY, next)
    },
    get boards() {
      return boards[dictionary]
    },
    /** The numbers of all levels, in the order they are played */
    get levels() {
      return levels
    },
    /** The board of a level, or `undefined` when there is no such level */
    boardOf(level: number): Board | undefined {
      const { area, position } = placeOf(level)
      return boards[dictionary].levels[area]?.[position - 1]
    },
    get progress() {
      return progress
    },
    /** Progress in any dictionary, for comparing them */
    progressIn(id: DictionaryId) {
      return saved[id] ?? emptyProgress()
    },
    /** Whether a word was ever found, in any dictionary */
    get hasPlayed() {
      return Object.values(saved).some((item) => item.wordCount > 0)
    },
    /** Call when a game opens */
    topUpHints() {
      save(topUpHints(progress, today()))
    },
    /** `level` is undefined in free play, which only counts the words */
    recordWord(level: number | undefined, word: string, stars: number) {
      save(
        level === undefined ? countWord(progress, word) : recordWord(progress, level, word, stars),
      )
    },
    recordHint(level: number | undefined, word: string) {
      save(recordHint(progress, level, word))
    },
  }
}

export const progressStore = withProgressStore()
