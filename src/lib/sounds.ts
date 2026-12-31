import { gainOf, runningAudio } from '#lib/audio.ts'

/** Notes of a sound: frequency in Hz, start and length in seconds, and loudness from 0 to 1 */
interface Note {
  pitch: number
  at: number
  length: number
  volume: number
}

const C4 = 261.63
/** Steps of a scale in which any notes sound well together, in semitones from C */
const SCALE = [0, 2, 4, 7, 9]

/** The note that many steps up the scale from middle C */
function step(index: number): number {
  const semitones = 12 * Math.floor(index / SCALE.length) + SCALE[index % SCALE.length]
  return C4 * 2 ** (semitones / 12)
}

function tune(steps: number[], gap: number, length: number, volume: number): Note[] {
  return steps.map((index, i) => ({ pitch: step(index), at: i * gap, length, volume }))
}

const tunes = {
  /** A new word */
  word: tune([5, 7, 10], 0.08, 0.35, 0.5),
  hidden: tune([5, 7, 8, 10, 12], 0.08, 0.5, 0.55),
  star: tune([10, 12, 13, 15], 0.09, 0.7, 0.5),
  /** All stars of a level */
  bloom: tune([5, 7, 8, 10, 8, 10, 12, 15], 0.13, 0.9, 0.55),
  /** Already found, not a word, too short or letters apart: quiet, so that it does not scold */
  miss: tune([2, 0], 0.1, 0.25, 0.3),
  hint: tune([12, 10], 0.1, 0.4, 0.4),
}

export type Sound = keyof typeof tunes

/** `level` is the volume the player chose, from 0 to 100 */
function playNotes(notes: Note[], level: number) {
  const context = runningAudio()
  if (!context) return
  for (const { pitch, at, length, volume } of notes) {
    const start = context.currentTime + at
    const tone = new OscillatorNode(context, { type: 'triangle', frequency: pitch })
    const gain = new GainNode(context, { gain: 0 })
    // Struck like a wooden bar: loud at once, then fading
    gain.gain.setValueAtTime(0, start)
    gain.gain.linearRampToValueAtTime(volume * 0.4 * gainOf(level), start + 0.008)
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length)
    tone.connect(gain).connect(context.destination)
    tone.start(start)
    tone.stop(start + length)
  }
}

export function playSound(sound: Sound, level: number) {
  playNotes(tunes[sound], level)
}

/** The tone of a letter; it rises as the word gets longer */
export function playLetter(position: number, level: number) {
  playNotes([{ pitch: step(position + 2), at: 0, length: 0.18, volume: 0.35 }], level)
}
