import { browser } from '$app/env'

import { type Sound, playLetter, playSound } from '#lib/sounds.ts'
import storageKeys from '#lib/storage-keys.ts'

function withSoundStore() {
  let on = $state(!browser || localStorage.getItem(storageKeys.SOUND) !== 'off')

  return {
    get on() {
      return on
    },
    set on(next: boolean) {
      on = next
      localStorage.setItem(storageKeys.SOUND, next ? 'on' : 'off')
    },
    play(sound: Sound) {
      if (on) playSound(sound)
    },
    /** The letter that is the `position`th of the word, from 1 */
    letter(position: number) {
      if (on) playLetter(position)
    },
  }
}

export const soundStore = withSoundStore()
