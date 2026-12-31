import { browser } from '$app/env'

import { readVolume } from '#lib/audio.ts'
import { type Sound, playLetter, playSound } from '#lib/sounds.ts'
import storageKeys from '#lib/storage-keys.ts'

function withSoundStore() {
  let volume = $state(readVolume(browser ? localStorage.getItem(storageKeys.SOUND) : null))

  return {
    /** From 0, which is silent, to 100 */
    get volume() {
      return volume
    },
    set volume(next: number) {
      volume = next
      localStorage.setItem(storageKeys.SOUND, String(next))
    },
    play(sound: Sound) {
      if (volume > 0) playSound(sound, volume)
    },
    /** The letter that is the `position`th of the word, from 1 */
    letter(position: number) {
      if (volume > 0) playLetter(position, volume)
    },
  }
}

export const soundStore = withSoundStore()
