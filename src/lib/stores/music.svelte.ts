import { browser } from '$app/env'

import { unlockAudio } from '#lib/audio.ts'
import { startMusic } from '#lib/music.ts'
import { type SongName, songs } from '#lib/songs.ts'
import storageKeys from '#lib/storage-keys.ts'

type Music = SongName | 'all' | 'off'

function isMusic(value: string | null): value is Music {
  return value === 'all' || value === 'off' || (value !== null && Object.hasOwn(songs, value))
}

function withMusicStore() {
  const stored = browser ? localStorage.getItem(storageKeys.MUSIC) : null
  // Off until chosen: music nobody asked for would startle
  let choice = $state<Music>(isMusic(stored) ? stored : 'off')
  let stop: (() => void) | undefined

  /** Starts the chosen music unless it plays; browsers allow it only from a click or tap */
  function start() {
    if (choice !== 'off') stop ??= startMusic(unlockAudio(), choice)
  }

  return {
    get choice() {
      return choice
    },
    set choice(next: Music) {
      if (next === choice) return
      choice = next
      localStorage.setItem(storageKeys.MUSIC, next)
      stop?.()
      stop = undefined
      start()
    },
    start,
  }
}

export const musicStore = withMusicStore()
