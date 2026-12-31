import { browser } from '$app/env'

import { DEFAULT_VOLUME, readVolume, unlockAudio } from '#lib/audio.ts'
import { startMusic } from '#lib/music.ts'
import { type SongName, songs } from '#lib/songs.ts'
import storageKeys from '#lib/storage-keys.ts'

type Music = SongName | 'all'

function isSong(value: string | null): value is SongName {
  return value !== null && Object.hasOwn(songs, value)
}

function withMusicStore() {
  const stored = browser ? localStorage.getItem(storageKeys.MUSIC) : null
  const storedVolume = browser ? localStorage.getItem(storageKeys.MUSIC_VOLUME) : null
  let choice = $state<Music>(isSong(stored) ? stored : 'all')
  // Silent until turned up: music nobody asked for would startle
  let volume = $state(storedVolume === null ? 0 : readVolume(storedVolume))
  let playing: ReturnType<typeof startMusic> | undefined

  /** Starts the music unless it plays or is silent; browsers allow it only from a click or tap */
  function start() {
    if (volume > 0) playing ??= startMusic(unlockAudio(), choice, volume)
  }

  function stop() {
    playing?.stop()
    playing = undefined
  }

  function setVolume(next: number) {
    volume = next
    localStorage.setItem(storageKeys.MUSIC_VOLUME, String(next))
    if (next === 0) stop()
    else if (playing) playing.setLevel(next)
    else start()
  }

  return {
    get choice() {
      return choice
    },
    set choice(next: Music) {
      if (next !== choice) stop()
      choice = next
      localStorage.setItem(storageKeys.MUSIC, next)
      // Who picks a piece wants to hear it
      if (volume === 0) setVolume(DEFAULT_VOLUME)
      else start()
    },
    /** From 0, which is silent, to 100 */
    get volume() {
      return volume
    },
    set volume(next: number) {
      setVolume(next)
    },
    start,
  }
}

export const musicStore = withMusicStore()
